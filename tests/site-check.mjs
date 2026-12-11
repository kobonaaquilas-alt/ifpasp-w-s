import { chromium } from "playwright";
import fs from "node:fs/promises";

const baseURL = process.env.SITE_URL || "https://ifpasp-w.aquinetpro.workers.dev/";
const errors = [];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on("pageerror", error => errors.push("PAGEERROR: " + error.message));
page.on("console", message => { if (message.type() === "error") errors.push("CONSOLE: " + message.text()); });

try {
  const response = await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 60000 });
  if (!response || !response.ok()) throw new Error("Site HTTP non valide : " + (response?.status() ?? "aucune réponse"));
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  await page.waitForTimeout(2500);

  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  assert(await page.locator("#atouts").count() === 1, "Section Présentation absente");
  assert(await page.locator("#formations").count() === 1, "Section Formations absente");
  assert(await page.locator("#inscription").count() === 1, "Section Inscription absente");
  assert(await page.locator(".domain").count() === 11, "Le nombre de domaines de formation n'est pas égal à 11");
  assert(await page.locator(".modules li").count() === 47, "Le nombre de modules n'est pas égal à 47");
  assert(await page.locator(".price-wrap tbody tr").count() === 47, "Le tableau tarifaire ne contient pas les 47 lignes attendues");
  assert(await page.locator("#ifpasp-application").count() === 1, "Formulaire d'inscription absent");
  assert(await page.locator("#inscription").evaluate(el => el.hidden), "Le formulaire doit être masqué avant inscription");
  await page.locator("#ifpasp-public-site .hero a").last().click();
  assert(!(await page.locator("#inscription").evaluate(el => el.hidden)), "Le formulaire ne s’affiche pas après le clic sur Inscription");
  assert(await page.locator("#ifpasp-domain option").count() === 12, "Les 11 domaines ne sont pas proposés dans le formulaire");
  assert(await page.locator("#espace").count() === 1, "Espace étudiant/administration absent");
  assert(await page.locator("#authBox").count() === 1, "Interface de connexion/inscription non trouvée");
  assert(await page.locator("#ifpasp-public-site .hero #authBox").count() === 1, "Connexion/inscription absente de la première page");
  assert(await page.locator("#ifpasp-public-site .brand img.institution-logo").getAttribute("src") === "/assets/logo-ifpaspw.jpg", "Logo officiel absent");
  assert((await page.locator("#ifpasp-public-site #atouts").evaluate(el => getComputedStyle(el).backgroundImage)).includes("linear-gradient") || (await page.locator("#ifpasp-public-site #atouts").evaluate(el => getComputedStyle(el).backgroundImage)).includes("/assets/affiche-filieres.webp"), "Fond graphique de la section Présentation absent");
  assert(await page.locator("#ifpasp-public-site .domain img").count() === 11, "Les images des domaines ont été supprimées");
  assert(await page.locator("#dashboard").count() === 1, "Conteneur du tableau de bord non trouvé");
  assert(await page.locator("#dashboard").evaluate(el => el.classList.contains("hidden")), "Le tableau de bord ne doit pas s'ouvrir automatiquement");
  assert(!(await page.locator("body").evaluate(el => el.classList.contains("ifpasp-portal-only"))), "La page publique doit rester active avant connexion");

  assert(await page.locator('script[src="/auth-portal.js"]').count() === 1, "Module de connexion absent");
  assert(await page.locator('script[src="/lms-portal.js"]').count() === 1, "Module de formation en ligne absent");
  const lmsResponse = await page.request.get(new URL("/lms-portal.js", baseURL).toString());
  assert(lmsResponse.ok(), "Le module LMS n'est pas accessible");
  const lmsSource = await lmsResponse.text();
  assert(lmsSource.includes("submit_training_assessment") && lmsSource.includes("submit_final_assessment"), "Les soumissions des évaluations et de l'examen final ne sont pas intégrées");
  assert(lmsSource.includes("diploma_eligible") && lmsSource.includes("answer.required"), "La validation du diplôme ou le contrôle des bonnes réponses est absent");
  assert(lmsSource.includes("downloadDiploma") && lmsSource.includes("Télécharger mon diplôme PDF"), "Le téléchargement du diplôme PDF est absent");
  assert(lmsSource.includes("uploadStudentFile") && lmsSource.includes("ifpasp-student-work") && lmsSource.includes("createSignedUrl"), "Le dépôt sécurisé et la consultation des travaux pratiques sont absents");

  // Vérifier l’échec de connexion dans une page isolée : les réponses HTTP 400
  // attendues de Supabase ne doivent pas être confondues avec des erreurs du site.
  const authPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  authPage.on("pageerror", error => errors.push("AUTH PAGEERROR: " + error.message));
  await authPage.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await authPage.waitForSelector("#loginForm", { timeout: 30000 });
  await authPage.locator("#loginEmail").fill("ifpasp-playwright-inexistant@example.com");
  await authPage.locator("#loginPassword").fill("MotDePasse-Invalide-2026!");
  await authPage.locator("#loginForm [type=submit]").click();
  await authPage.waitForFunction(() => {
    const message = document.querySelector("#portalMessage")?.textContent || "";
    return /incorrect|impossible|vérifi|connexion/i.test(message) && !/Connexion en cours/i.test(message);
  }, undefined, { timeout: 20000 });
  assert(!(await authPage.locator("#ifpasp-public-site").evaluate(el => el.hidden)), "La page publique a été masquée après un échec de connexion");
  assert(await authPage.locator("#dashboard").evaluate(el => el.classList.contains("hidden")), "Le tableau de bord doit rester masqué après un échec de connexion");
  assert(!(await authPage.locator("body").evaluate(el => el.classList.contains("ifpasp-portal-only"))), "Le mode privé doit être désactivé après un échec de connexion");
  await authPage.close();


  await page.locator("#ifpasp-domain").selectOption("0");
  assert(await page.locator("#ifpasp-module").isEnabled(), "Le choix du module ne s'active pas après le choix du domaine");
  assert(await page.locator("#ifpasp-module option").count() === 7, "Les 6 modules du premier domaine ne sont pas chargés");

  await page.screenshot({ path: "artifacts/ifpasp-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  await page.waitForTimeout(1500);
  const scrollStyles = await page.evaluate(() => ({
    htmlOverflow: getComputedStyle(document.documentElement).overflowY,
    bodyOverflow: getComputedStyle(document.body).overflowY,
    bodyPosition: getComputedStyle(document.body).position,
    touchAction: getComputedStyle(document.body).touchAction,
    scrollHeight: document.documentElement.scrollHeight
  }));
  assert(!["hidden", "clip"].includes(scrollStyles.htmlOverflow), "Le défilement vertical est bloqué sur html");
  assert(scrollStyles.bodyPosition !== "fixed", "Le corps de page est fixé et bloque le défilement");
  assert(scrollStyles.scrollHeight > window.innerHeight, "La page mobile ne possède pas de hauteur défilable");
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(400);
  assert(await page.evaluate(() => window.scrollY > 0), "Le défilement vertical ne fonctionne pas sur mobile");
  await page.locator("#ifpasp-public-site .menu").click();
  assert(await page.locator("#ifpasp-public-site nav").evaluate(el => el.classList.contains("open")), "Le menu mobile ne s'ouvre pas");
  await page.locator('#ifpasp-public-site nav a[href="#formations"]').click();
  assert(!(await page.locator("#ifpasp-public-site nav").evaluate(el => el.classList.contains("open"))), "Le menu mobile ne se referme pas après sélection");
  await page.locator('#ifpasp-public-site .hero a[href="#inscription"]').click();
  assert(!(await page.locator("#inscription").evaluate(el => el.hidden)), "Le formulaire d'inscription reste masqué après le clic");
  await page.locator('#ifpasp-application input[name="identite"]').fill("Test mobile");
  assert(await page.locator('#ifpasp-application input[name="identite"]').inputValue() === "Test mobile", "La saisie de texte est bloquée dans le formulaire mobile");
  await page.locator("#signupTab").click();
  await page.locator("#contactEmail").fill("test-mobile@example.com");
  assert(await page.locator("#contactEmail").inputValue() === "test-mobile@example.com", "La saisie dans le formulaire de création de compte est bloquée");
  await page.screenshot({ path: "artifacts/ifpasp-mobile.png", fullPage: true });

  if (errors.length) throw new Error("Erreurs JavaScript détectées :\n" + errors.join("\n"));
  console.log("RÉUSSITE : site accessible, 3 sections, 11 domaines, 47 modules et tarifs, formulaire dynamique, espace de connexion et menu mobile.");
} catch (error) {
  await page.screenshot({ path: "artifacts/ifpasp-failure.png", fullPage: true }).catch(() => {});
  console.error(error.stack || error);
  if (errors.length) console.error(errors.join("\n"));
  process.exitCode = 1;
} finally {
  await browser.close();
}
