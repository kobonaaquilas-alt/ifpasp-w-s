import { chromium } from "playwright";
import fs from "node:fs/promises";

const baseURL = process.env.SITE_URL || "https://ifpasp-w.aquinetpro.workers.dev/";
const errors = [];
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on("pageerror", error => errors.push("PAGEERROR: " + error.message));
page.on("console", message => { if (message.type() === "error") errors.push("CONSOLE: " + message.text()); });

try {
  const response = await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 60000 });
  if (!response || !response.ok()) throw new Error("Site HTTP non valide : " + (response?.status() ?? "aucune réponse"));
  assert((response.headers()["cache-control"] || "").includes("no-store"), "La page d’accueil doit empêcher la réutilisation d’une ancienne version mise en cache.");
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  const trackedHome = await page.goto(baseURL + "?utm_source=chatgpt.com", { waitUntil: "domcontentloaded", timeout: 60000 });
  assert(trackedHome && trackedHome.ok(), "La page d’accueil renvoie une erreur avec le paramètre de suivi du lien partagé : " + (trackedHome?.status() ?? "aucune réponse"));
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  assert((await page.title()).includes("IFPASP-W"), "Le lien partagé n’affiche pas le site officiel IFPASP-W.");
  await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  const expectedVersion = (process.env.GITHUB_SHA || "").slice(0, 7);
  if (expectedVersion) {
    const deadline = Date.now() + 180000;
    let deployed = false;
    while (Date.now() < deadline) {
      const live = await page.request.get(baseURL);
      const source = await live.text();
      if (source.includes("institutional-content.js?v=" + expectedVersion)) { deployed = true; break; }
      await page.waitForTimeout(5000);
    }
    assert(deployed, "La version " + expectedVersion + " n'est pas encore publiée sur le site.");
    await page.goto(baseURL, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  }
  await page.waitForTimeout(1500);
  assert(await page.locator('script[src^="/quality-enhancements.js"]').count() === 1, "Le module d’accessibilité et d’optimisation des médias est absent");
  const accessibility = await page.evaluate(() => ({
    unlabeled: [...document.querySelectorAll('input:not([type="hidden"]),select,textarea')].filter(el => !el.labels?.length && !el.hasAttribute("aria-label") && !el.hasAttribute("aria-labelledby")).length,
    imagesWithoutAlt: [...document.images].filter(img => !img.hasAttribute("alt")).length,
    informativeImagesWithoutDescription: [...document.images].filter(img => !img.hasAttribute("alt") || (!img.alt.trim() && img.getAttribute("role") !== "presentation" && img.getAttribute("aria-hidden") !== "true" && !img.hasAttribute("data-decorative"))).length,
    language: document.documentElement.lang,
    mainId: document.querySelector("main")?.id || "",
    unsplashResponsive: [...document.querySelectorAll("#ifpasp-public-site img[src*='images.unsplash.com']")].every(img => !!img.getAttribute("srcset"))
  }));
  assert(accessibility.unlabeled === 0, "Des champs de formulaire n’ont pas de libellé accessible : " + accessibility.unlabeled);
  assert(accessibility.imagesWithoutAlt === 0 && accessibility.informativeImagesWithoutDescription === 0, "Des images informatives n’ont pas de texte alternatif descriptif.");
  assert(accessibility.language === "fr" && accessibility.mainId === "main-content", "La langue française ou le repère du contenu principal est absent.");
  assert(accessibility.unsplashResponsive, "Les images distantes ne disposent pas de variantes responsives.");

  const documentScroll = await page.evaluate(() => ({
    rootOverflow: getComputedStyle(document.documentElement).overflowY,
    rootBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    bodyPosition: getComputedStyle(document.body).position,
    bodyTouch: getComputedStyle(document.body).touchAction
  }));
  assert(documentScroll.rootOverflow === "auto", "Le document ne permet pas le défilement vertical.");
  assert(documentScroll.rootBehavior === "auto", "Le défilement animé est désactivé pour éviter les blocages mobiles.");
  assert(documentScroll.bodyPosition === "static", "Le corps de page est fixé et bloque le défilement.");
  assert(documentScroll.bodyTouch !== "none", "Les gestes tactiles sont désactivés sur la page.");

  assert(await page.locator("#atouts").count() === 1, "Section Présentation absente");
  assert(await page.locator("#formations").count() === 1, "Section Formations absente");
  assert(await page.locator("#inscription").count() === 1, "Section Inscription absente");
  assert(await page.locator(".domain").count() === 11, "Le nombre de domaines de formation n'est pas égal à 11");
  assert(await page.locator(".modules li").count() === 47, "Le nombre de modules n'est pas égal à 47");
  assert(await page.locator(".price-wrap tbody tr").count() === 47, "Le tableau tarifaire ne contient pas les 47 lignes attendues");
  assert(await page.locator("#ifpasp-application").count() === 1, "Formulaire d'inscription absent");
  assert(await page.locator("#inscription").evaluate(el => el.hidden), "Le formulaire doit être masqué avant inscription");
  await page.locator("#ifpasp-public-site .hero a").last().click();
  const formAccessibility = await page.evaluate(() => [...document.querySelectorAll("#ifpasp-public-site input:not([type=hidden]),#ifpasp-public-site select,#ifpasp-public-site textarea")].filter(el => !el.labels?.length && !el.hasAttribute("aria-label") && !el.hasAttribute("aria-labelledby")).map(el => el.name || el.id || el.type));
  assert(formAccessibility.length === 0, "Des champs de formulaire n’ont pas de libellé accessible : " + formAccessibility.join(", "));
  assert(!(await page.locator("#inscription").evaluate(el => el.hidden)), "Le formulaire ne s’affiche pas après le clic sur Inscription");
  let signupRequests = 0;
  page.on("request", request => { if (request.url().includes("/auth/v1/signup")) signupRequests++; });
  await page.locator('#ifpasp-account-step input[name="account_email"]').fill("test-etape1@example.com");
  await page.locator('#ifpasp-account-step input[name="account_password"]').fill("TestEtape1!2026");
  await page.locator('#ifpasp-account-step input[name="account_password_confirm"]').fill("TestEtape1!2026");
  await page.locator('#ifpasp-account-step button[type="submit"]').click();
  assert(await page.locator("#ifpasp-account-step").evaluate(el => el.hidden), "L’étape des identifiants ne se ferme pas après validation");
  assert(!(await page.locator("#ifpasp-application").evaluate(el => el.hidden)), "Le formulaire complet ne s’ouvre pas après la première étape");
  assert(signupRequests === 0, "Un compte est créé avant l’envoi complet du formulaire d’inscription");
  assert(await page.locator("#ifpasp-domain option").count() === 12, "Les 11 domaines ne sont pas proposés dans le formulaire");
  assert(await page.locator("#espace").count() === 1, "Espace étudiant/administration absent");
  assert(await page.locator("#authBox").count() === 1, "Interface de connexion/inscription non trouvée");
  assert(await page.locator("#ifpasp-public-site .hero #authBox").count() === 1, "Connexion/inscription absente de la première page");
  assert(await page.locator("#ifpasp-public-site .brand img.institution-logo").getAttribute("src") === "/assets/logo-ifpaspw.jpg", "Logo officiel absent");
  assert((await page.locator("#ifpasp-public-site #atouts").evaluate(el => getComputedStyle(el).backgroundImage)).includes("linear-gradient") || (await page.locator("#ifpasp-public-site #atouts").evaluate(el => getComputedStyle(el).backgroundImage)).includes("/assets/affiche-filieres.webp"), "Fond graphique de la section Présentation absent");
  assert(await page.locator("#ifpasp-public-site .domain img").count() === 11, "Les images des domaines ont été supprimées");
  const privateDashboard = await page.locator("#ifpasp-private-dashboard-template").evaluate(el => ({
    isTemplate: el instanceof HTMLTemplateElement,
    containsDashboard: !!el.content.querySelector("#dashboard")
  }));
  assert(privateDashboard.isTemplate && privateDashboard.containsDashboard, "Le tableau de bord privé doit rester dans un modèle inerte avant connexion");
  assert(await page.locator("#dashboard").count() === 0, "Le tableau de bord ne doit pas être présent dans la page publique avant authentification");
  assert(!(await page.locator("body").evaluate(el => el.classList.contains("ifpasp-portal-only"))), "La page publique doit rester active avant connexion");

  // Vérifier que les portails privés sont montés même si le tableau de bord
  // est injecté dans le DOM seulement après l'authentification.
  await page.evaluate(() => {
    const template = document.querySelector("#ifpasp-private-dashboard-template");
    const space = document.querySelector("#espace");
    window.testPaymentStatus = "unpaid";
    window.supabase = { createClient: () => ({
      auth: { getUser: async () => ({ data: { user: { id: "00000000-0000-4000-8000-000000000099", email: "test@example.com" } }, error: null }) },
      rpc: async () => ({ data: [], error: null }),
      from: () => {
        const query = {
          select() { return this; }, is() { return this; }, eq() { return this; },
          order() { return this; }, limit() { return this; }, in() { return this; },
          maybeSingle: async () => ({ data: { id: "00000000-0000-4000-8000-000000000099", payment_status: window.testPaymentStatus, enrollment_status: "validated", filiere: "Test" }, error: null }),
          then(resolve) { resolve({ data: [], error: null }); }
        };
        return query;
      }
    }) };
    space.appendChild(template.content.cloneNode(true));
    template.remove();
    const dashboard = document.querySelector("#dashboard");
    dashboard.classList.remove("hidden");
    document.querySelector("#adminView").classList.remove("hidden");
    document.querySelector("#studentView").classList.add("hidden");
  });
  await page.waitForSelector("#ifpaspLmsAdmin .lms-admin-tile", { timeout: 10000 });
  assert(await page.locator("#ifpaspLmsAdmin .lms-admin-tile").count() >= 8, "Les options du compte administrateur ne sont pas restaurées après l’injection du tableau de bord.");
  await page.evaluate(() => document.querySelector("#dashboard").classList.add("hidden"));
  await page.waitForTimeout(100);
  await page.evaluate(() => {
    document.querySelector("#adminView").classList.add("hidden");
    document.querySelector("#studentView").classList.remove("hidden");
    document.querySelector("#dashboard").classList.remove("hidden");
  });
  await page.waitForSelector("#ifpaspLmsStudent .lms-student-option", { timeout: 10000 });
  assert(await page.locator("#ifpaspLmsStudent .lms-student-option").count() === 1, "Un étudiant non payé doit uniquement voir Inscription et paiement.");
  assert((await page.locator("#ifpaspLmsStudent .lms-student-option").innerText()).includes("Inscription et paiement"), "La rubrique Inscription et paiement doit rester accessible avant validation du paiement.");
  await page.evaluate(() => document.querySelector("#dashboard").classList.add("hidden"));
  await page.waitForTimeout(100);
  await page.evaluate(() => {
    window.testPaymentStatus = "paid";
    document.querySelector("#studentView").classList.add("hidden");
    document.querySelector("#dashboard").classList.remove("hidden");
    document.querySelector("#studentView").classList.remove("hidden");
  });
  await page.waitForFunction(() => document.querySelectorAll("#ifpaspLmsStudent .lms-student-option").length === 8, { timeout: 10000 });
  await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("#ifpasp-public-site", { timeout: 30000 });
  await page.locator("#ifpasp-public-site .hero a").last().click();
  await page.locator('#ifpasp-account-step input[name="account_email"]').fill("test-portail-restaure@example.com");
  await page.locator('#ifpasp-account-step input[name="account_password"]').fill("TestPortail!2026");
  await page.locator('#ifpasp-account-step input[name="account_password_confirm"]').fill("TestPortail!2026");
  await page.locator('#ifpasp-account-step button[type="submit"]').click();

  assert(await page.locator('script[src^="/auth-portal.js"]').count() === 1, "Module de connexion absent");
  assert(await page.locator('script[src^="/lms-portal.js"]').count() === 1, "Module de formation en ligne absent");
  const lmsResponse = await page.request.get(new URL("/lms-portal.js", baseURL).toString());
  assert(lmsResponse.ok(), "Le module LMS n'est pas accessible");
  const lmsSource = await lmsResponse.text();
  const authResponse = await page.request.get(new URL("/auth-portal.js", baseURL).toString());
  assert(authResponse.ok(), "Le module d’authentification n'est pas accessible");
  const authSource = await authResponse.text();
  const institutionalResponse = await page.request.get(new URL("/institutional-content.js", baseURL).toString());
  assert(institutionalResponse.ok(), "Le formulaire d’inscription n’est pas accessible");
  const institutionalSource = await institutionalResponse.text();
  assert(institutionalSource.includes('id="ifpasp-account-step"') && institutionalSource.includes('id="ifpasp-application"'), "L’inscription en deux étapes est absente");
  assert(institutionalSource.includes('name="account_email"') && institutionalSource.includes('name="account_password"') && institutionalSource.includes('name="account_password_confirm"'), "Les identifiants du compte étudiant sont incomplets");
  assert(["identite","sexe","naissance","lieu_naissance","nationalite","matrimoniale","adresse","telephone","urgence","tel_urgence","diplome","annee_diplome","etablissement","profession","employeur","situation","domaine","module","specialite","objectif","format","modalite","horaire","carte","duree_carte","heures_carte"].every(name => institutionalSource.includes('name="'+name+'"')), "Le formulaire ne reprend pas toutes les rubriques de la fiche officielle");
  assert(institutionalSource.includes('ifpasp:student-registration') && institutionalSource.includes('pendingCredentials'), "La validation finale du dossier avant création du compte est absente");
  assert(authSource.includes('c.auth.signUp({email,password') && authSource.includes('student_application:application'), "Les données du formulaire ne sont pas transmises à la création du compte étudiant");
  assert(authSource.includes('enrollment_status!=="validated"'), "L’accès étudiant n’est pas bloqué tant que le dossier n’est pas validé");
  assert(!["Profil de l’étudiant","Mes cours en ligne","Aucun cours n’est programmé","Aucun examen n’est programmé","Mon dossier","Mes matières","Cours en ligne","Examens en ligne"].some(label => authSource.includes(label)), "Les anciens raccourcis ou panneaux étudiants sont encore présents dans le module d’authentification");
  assert(authSource.includes('if(!admin){const studentView=$("studentView"),studentRoot=$("ifpaspLmsStudent")') && authSource.includes("studentView.replaceChildren(...(studentRoot?[studentRoot]:[]))"), "L’ancien tableau de bord étudiant n’est pas remplacé par le seul nouveau portail");

  assert(lmsSource.includes("submit_training_assessment") && lmsSource.includes("submit_final_assessment"), "Les soumissions des évaluations et de l'examen final ne sont pas intégrées");
  assert(lmsSource.includes("get_student_diploma_status") && lmsSource.includes("answer.required"), "La validation du diplôme sur toutes les matières ou le contrôle des bonnes réponses est absent");
  assert(lmsSource.includes("downloadDiploma") && lmsSource.includes("Télécharger mon diplôme") && lmsSource.includes("Toutes les matières de la filière ont été validées"), "Le téléchargement du diplôme soumis à validation de toute la filière est absent");
  assert(lmsSource.includes("uploadStudentFile") && lmsSource.includes("ifpasp-student-work") && lmsSource.includes("createSignedUrl"), "Le dépôt sécurisé et la consultation des travaux pratiques sont absents");
  assert(lmsSource.includes("Ma progression scolaire") && lmsSource.includes("Programmer les matières"), "La progression scolaire ou le catalogue des matières par filière est absent");
  assert(lmsSource.includes("start_paper_exam") && lmsSource.includes("submit_paper_exam") && lmsSource.includes("paper_time_limit_minutes") && lmsSource.includes("Temps restant"), "Les épreuves papier chronométrées ne sont pas intégrées");
  assert(lmsSource.includes("Une seule tentative") && lmsSource.includes("La séance suivante est débloquée") && lmsSource.includes("toutes les matières de votre filière"), "La tentative unique, la progression automatique ou la règle du diplôme est absente");
  assert(lmsSource.includes("semester_number") && lmsSource.includes("Semestre ") && lmsSource.includes("filiere_curricula"), "La répartition des matières par semestre est absente");
  assert(lmsSource.includes("downloadTranscript") && lmsSource.includes("RELEVÉ PROVISOIRE DE NOTES"), "Le relevé provisoire PDF est absent");
  assert(lmsSource.includes("accept:'application/pdf,.pdf'") && lmsSource.includes("Format obligatoire : PDF uniquement"), "Le dépôt PDF obligatoire des épreuves est absent");
  assert(lmsSource.includes("Examens rendus") && lmsSource.includes("Évaluations de formation") && lmsSource.includes("Donner la note à l’étudiant"), "Les files de correction des examens et évaluations ne sont pas intégrées");
  assert(lmsSource.includes("review_training_attempt_score") && lmsSource.includes("review_final_exam_attempt_score") && lmsSource.includes("Note définitive sur 20"), "La saisie administrative de la note finale sur 20 est absente");
  assert(lmsSource.includes("const jumpTo=target") && lmsSource.includes("jumpTo(view)") && lmsSource.includes("jumpTo(workspace)"), "L’accès direct aux informations après sélection d’une fonctionnalité est absent");
  assert(lmsSource.includes("subject_end") && lmsSource.includes("semester_end") && lmsSource.includes("Examen de fin d’une matière") && lmsSource.includes("Examen de fin de semestre"), "La distinction entre examen de matière et examen de semestre est absente");
  assert(lmsSource.includes("assessment_formats") && lmsSource.includes("Sujet en PDF ou image") && lmsSource.includes("QCM — une seule bonne réponse") && lmsSource.includes("QCM — plusieurs bonnes réponses") && lmsSource.includes("Vrai / Faux") && lmsSource.includes("Questions à réponses rédigées"), "Le configurateur multi-formats des examens est incomplet");
  assert(lmsSource.includes("Créer et enregistrer tout l’examen") && lmsSource.includes("Enregistrer les modifications") && lmsSource.includes("admin_upsert_final_question"), "La configuration complète des questions sur une seule page ou sa modification est absente");
  assert(lmsSource.includes("const groups=new Map()") && lmsSource.includes("const studentsMap") && lmsSource.includes("entry.items.length+' copie(s)'") && lmsSource.includes("studentDetails"), "Les copies rendues ne sont pas regroupées par filière puis par étudiant avec compteur");
  assert(["Mon profil","Ma vie scolaire","Mes matières","Mes examens","Réclamations"].every(label => lmsSource.includes(label)), "Le menu étudiant ne présente pas exactement les cinq espaces demandés");
  assert(lmsSource.includes("lms-student-home") && lmsSource.includes("lms-student-section") && lmsSource.includes("showHome"), "La navigation étudiante par écran et le retour aux options sont absents");
  assert(lmsSource.includes("template_image_path") && lmsSource.includes("accept:'image/png,image/jpeg,.png,.jpg,.jpeg'") && lmsSource.includes("transcript-template/model-image."), "Le modèle de relevé image téléversable par l’administration est absent");
  assert(lmsSource.includes("pdf.addImage(dataUrl") && lmsSource.includes("createSignedUrl(templatePath"), "Le modèle image n'est pas intégré au relevé PDF de l'étudiant");
  assert(lmsSource.includes("Progression de la formation :") && lmsSource.includes("await renderDiplomaCenter(diplomaPage)"), "La progression du cursus ou le chargement du centre des diplômes est incomplet");
  assert(lmsSource.includes("Attestations et diplômes") && lmsSource.includes("issue_program_diploma") && lmsSource.includes("Demander le diplôme physique"), "Le parcours de délivrance et de demande du diplôme est incomplet");
  assert(lmsSource.includes("Télécharger ma fiche d’inscription'") && lmsSource.includes("Mon inscription — renseignements enregistrés"), "La consultation en lecture seule et le téléchargement PDF de la fiche d’inscription sont absents");
  assert(lmsSource.includes("const enrollmentChoices=node('div',{class:'lms-enrollment-choices'})") && lmsSource.includes("enrollmentChoices.append(viewEnrollment,downloadEnrollment,openPaymentButton,receiptButton)") && lmsSource.includes("Faire mon paiement") && lmsSource.includes("Télécharger ma fiche de paiement") && lmsSource.includes("preview.hidden=true"), "La rubrique Inscription et paiement doit afficher les quatre options prévues.");
  assert(lmsSource.includes("submit_ifpasp_payment") && lmsSource.includes("payment-proofs/") && lmsSource.includes("Paiement direct par numéro") && lmsSource.includes("+228 90 00 54 72") && lmsSource.includes("TMoney / Flooz — Bientôt disponible") && lmsSource.includes("Carte bancaire — Bientôt disponible"), "Le parcours de paiement direct et les moyens de paiement désactivés sont incomplets.");
  assert(lmsSource.includes("subjectFeeManager") && lmsSource.includes("paymentReviewManager") && lmsSource.includes("ifpasp_enrollment_fees") && lmsSource.includes("ifpasp_subject_fees") && lmsSource.includes("downloadPaymentReceipt"), "La configuration des tarifs, la validation administrative ou la fiche PDF de paiement est absente.");
  assert(lmsSource.includes("filiere_curricula") && lmsSource.includes("lms-fee-track-grid") && lmsSource.includes("← Retour aux filières"), "Le choix initial des filières et le retour à la liste ne sont pas intégrés dans les tarifs.");
  assert(lmsSource.includes("Tarification des matières") && lmsSource.includes("Frais d’inscription") && lmsSource.includes("Autres frais de paiement") && lmsSource.includes("ifpasp_other_fees"), "Les rubriques de tarification par filière sont incomplètes.");
  assert(["Secrétariat et administration","Pharmacie et services de santé","Musique et musicologie","Arts, mode, beauté et spectacle"].every(track => lmsSource.includes(track)), "Le catalogue complet des filières n’est pas chargé dans la gestion des tarifs.");
  assert(lmsSource.includes("missingSemesters") && lmsSource.includes("La programmation n’est pas encore complète") && lmsSource.includes("+ Ajouter un frais"), "Le verrouillage avant alignement des matières ou l’ajout multiple de frais supplémentaires est absent.");
  assert(lmsSource.includes("otherTotal") && lmsSource.includes("TOTAL À PAYER") && lmsSource.includes("other_fee"), "Le calcul automatique du total étudiant ou l’inclusion des frais supplémentaires est absent.");
  assert(lmsSource.includes("const viewEnrollment=button('Voir mon inscription',()=>{enrollmentChoices.hidden=true;preview.hidden=false;") && !lmsSource.includes("viewEnrollment=button('Voir mon inscription',()=>downloadEnrollmentPdf"), "Voir mon inscription doit ouvrir les renseignements en lecture seule sans déclencher le PDF");
  assert(lmsSource.includes("const downloadEnrollment=button('Télécharger ma fiche d’inscription',()=>downloadEnrollmentPdf()"), "Le téléchargement PDF doit rester exclusivement lié à son option");
   assert(lmsSource.includes("lms-enrollment-readonly") && lmsSource.includes("lms-enrollment-data") && lmsSource.includes("Ces renseignements sont ceux transmis lors de votre inscription") && lmsSource.includes("A. État civil") && lmsSource.includes("B. Niveau d’études et situation professionnelle"), "La consultation en lecture seule des renseignements complets du formulaire d’inscription est absente");
   assert(lmsSource.includes("pdf.save(") && lmsSource.includes("Fiche-inscription-IFPASP-W-") && lmsSource.includes("downloadEnrollmentPdf"), "La génération et le téléchargement du PDF de la fiche d’inscription sont absents");
   assert(lmsSource.includes("lms-life-hero") && lmsSource.includes("Ma progression scolaire") && lmsSource.includes("lms-life-ring"), "La progression visuelle de la vie scolaire est absente");
   assert(lmsSource.includes("Revoir mes leçons") && lmsSource.includes("lms-review-lessons") && lmsSource.includes("Mode révision"), "L’espace de révision des leçons terminées est absent");
   assert(lmsSource.includes("mark_training_session_viewed") && lmsSource.includes("training_session_views"), "Le suivi automatique des leçons consultées est absent");
   assert(lmsSource.includes("completedProgramDirectory") && lmsSource.includes("pastExamDirectory") && lmsSource.includes("Voir les formations déjà faites") && lmsSource.includes("Voir les examens passés"), "Les archives administrateur des formations et examens sont absentes");
   assert(lmsSource.includes("archived_at") && lmsSource.includes("showPastProgram") && lmsSource.includes("showPastExam"), "Le classement et la consultation des contenus archivés sont absents");
   assert(lmsSource.includes("Les examens déjà soumis ont été retirés de cette liste") && lmsSource.includes("completedExamIds"), "Les examens déjà soumis ne sont pas retirés du compte étudiant");
  assert(lmsSource.includes("verify_ifpasp_diploma") && lmsSource.includes("new QRCode") && lmsSource.includes("Scanner pour vérifier"), "Le QR code et la vérification publique du diplôme sont absents");
  assert(lmsSource.includes("Valider le dossier d’inscription") && lmsSource.includes("update({enrollment_status:'validated'})"), "La validation manuelle des dossiers étudiants par l’administration est absente");


  // Le test d'authentification dépend de la disponibilité de Supabase ;
  // le contrôle des interactions publiques est effectué indépendamment.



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
    scrollHeight: document.documentElement.scrollHeight,
    viewportHeight: window.innerHeight
  }));
  assert(!["hidden", "clip"].includes(scrollStyles.htmlOverflow), "Le défilement vertical est bloqué sur html");
  assert(scrollStyles.bodyPosition !== "fixed", "Le corps de page est fixé et bloque le défilement");
  assert(!["hidden", "clip"].includes(scrollStyles.bodyOverflow), "Le corps de page interdit le défilement vertical");
  assert(scrollStyles.touchAction.includes("pan-y"), "Les gestes tactiles verticaux ne sont pas autorisés sur le corps de page");
  assert(scrollStyles.scrollHeight > scrollStyles.viewportHeight, "La page mobile ne possède pas de hauteur défilable");
  await page.evaluate(() => window.scrollTo(0, 0));
  const touch = await page.context().newCDPSession(page);
  await touch.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 1 });
  await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 190, y: 760, id: 1 }] });
  await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 190, y: 300, id: 1 }] });
  await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(500);
  assert(await page.evaluate(() => window.scrollY > 0), "Un vrai geste tactile vertical ne fait pas défiler la page mobile");
  await touch.detach();
  const blockers = await page.evaluate(() => Array.from(document.querySelectorAll("body *")).filter(el => {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    return cs.position === "fixed" && cs.pointerEvents !== "none" && Number(cs.opacity || 1) > 0.05 && r.width >= innerWidth * 0.85 && r.height >= innerHeight * 0.85;
  }).map(el => ({tag:el.tagName,id:el.id,className:String(el.className).slice(0,100),z:getComputedStyle(el).zIndex})));
  assert(blockers.length === 0, "Un élément fixe invisible bloque les interactions : " + JSON.stringify(blockers));
  const publicAnchors = await page.locator('#ifpasp-public-site a[href^="#"]').evaluateAll(nodes => nodes.map(a => a.getAttribute("href")).filter(h => h && h.length > 1));
  for (const href of [...new Set(publicAnchors)]) {
    const link = page.locator('#ifpasp-public-site a[href="' + href + '"]:visible').first();
    if (await link.count()) {
      await link.click({ timeout: 5000 });
      await page.waitForTimeout(100);
      const state = await page.evaluate(() => ({ overflow:getComputedStyle(document.documentElement).overflowY, bodyPosition:getComputedStyle(document.body).position, scrollHeight:document.documentElement.scrollHeight, y:window.scrollY }));
      assert(!["hidden","clip"].includes(state.overflow), "Le défilement est verrouillé après le clic " + href);
      assert(state.bodyPosition !== "fixed", "Le corps devient fixe après le clic " + href);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
  }
  await page.locator("#ifpasp-public-site .menu").click();
  assert(await page.locator("#ifpasp-public-site nav").evaluate(el => el.classList.contains("open")), "Le menu mobile ne s'ouvre pas");
  assert(await page.locator("#ifpasp-public-site .menu").getAttribute("aria-expanded") === "true", "L’état du menu mobile n’est pas annoncé aux lecteurs d’écran");
  await page.locator('#ifpasp-public-site nav a[href="#formations"]').click();
  assert(!(await page.locator("#ifpasp-public-site nav").evaluate(el => el.classList.contains("open"))), "Le menu mobile ne se referme pas après sélection");
  await page.locator('#ifpasp-public-site .hero a[href="#inscription"]').click();
  assert(!(await page.locator("#inscription").evaluate(el => el.hidden)), "Le formulaire d'inscription reste masqué après le clic");
  assert(!(await page.locator("#ifpasp-account-step").evaluate(el => el.hidden)), "La première étape d'inscription n'est pas visible sur mobile");
  await page.locator('#ifpasp-account-step input[name="account_email"]').fill("test-mobile-inscription@example.com");
  await page.locator('#ifpasp-account-step input[name="account_password"]').fill("TestMobile!2026");
  await page.locator('#ifpasp-account-step input[name="account_password_confirm"]').fill("TestMobile!2026");
  await page.locator('#ifpasp-account-step button[type="submit"]').click();
  assert(!(await page.locator("#ifpasp-application").evaluate(el => el.hidden)), "Le formulaire complet ne s'ouvre pas sur mobile après la première étape");
  await page.locator('#ifpasp-application input[name="identite"]').fill("Test mobile");
  assert(await page.locator('#ifpasp-application input[name="identite"]').inputValue() === "Test mobile", "La saisie de texte est bloquée dans le formulaire mobile");
  await page.locator("#loginTab").click();
  await page.locator("#loginEmail").fill("connexion-mobile@example.com");
  await page.locator("#loginPassword").fill("MotDePasseTest123");
  assert(await page.locator("#loginEmail").inputValue() === "connexion-mobile@example.com", "Le champ e-mail de connexion est bloqué sur mobile");
  assert(await page.locator("#loginPassword").inputValue() === "MotDePasseTest123", "Le champ mot de passe de connexion est bloqué sur mobile");
  assert(await page.locator("#signupTab").evaluate(el => el.classList.contains("hidden")), "L'ancien onglet de création de compte doit rester masqué : l'inscription utilise désormais le formulaire en deux étapes dédié");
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
