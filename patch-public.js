const fs = require("node:fs");
const file = "public/index.html";
let html = fs.readFileSync(file, "utf8");

html = html
  .replaceAll("IFPASP-W’s", "IFPASP-W")
  .replaceAll("IFPASP-W's", "IFPASP-W")
  .replaceAll("IFPASP-WINSTITUT", "IFPASP-W — INSTITUT")
  .replaceAll("AdresseKara-Tomdè", "Adresse : Kara-Tomdè")
  .replaceAll("Téléphone / WhatsApp+228", "Téléphone / WhatsApp : +228")
  .replaceAll("E-mailinstitutaliama.tg@gmail.com", "Coordonnées de contact à confirmer")
  .replaceAll("institutaliama.tg@gmail.com", "")
  .replaceAll("✉", "");

const title = "<title>IFPASP-W | Institut de formation professionnelle à Kara</title>";
const titleStart = html.indexOf("<title>");
if (titleStart >= 0) {
  const titleEnd = html.indexOf("</title>", titleStart);
  if (titleEnd >= 0) html = html.slice(0, titleStart) + title + html.slice(titleEnd + 8);
} else {
  html = html.replace("</head>", title + "</head>");
}

const description = "Découvrez l’Institut de Formation Professionnelle en Arts et Sciences Pluridisciplinaires (IFPASP-W), ses formations et les modalités d’admission à Kara-Tomdè, Togo.";
const descriptionMeta = '<meta name="description" content="' + description + '">';
const oldDescription = html.match(/<meta name="description"[^>]*>/i);
if (oldDescription) html = html.replace(oldDescription[0], descriptionMeta);
else html = html.replace("</head>", descriptionMeta + "</head>");

html = html.replace(/<img[^>]*>/gi, tag => {
  if (!tag.includes(" alt=")) tag = tag.replace("<img", '<img alt=""');
  if (!tag.includes(" decoding=")) tag = tag.replace("<img", '<img decoding="async"');
  if (!tag.includes(" loading=")) tag = tag.replace("<img", '<img loading="lazy"');
  return tag;
});
// Masquer la maquette source du ZIP jusqu’à la fin de l’initialisation.
html = html.replace("</head>", `
<style id="ifpasp-first-paint">html.ifpasp-booting body{visibility:hidden!important}</style>
<script>document.documentElement.classList.add("ifpasp-booting");document.addEventListener("DOMContentLoaded",()=>document.documentElement.classList.remove("ifpasp-booting"),{once:true});</script>
<style>:focus-visible{outline:3px solid #b68d4c!important;outline-offset:3px!important}</style></head>`);

// En-têtes HTTP de sécurité pour toutes les ressources statiques Cloudflare Workers.
// Pas de CSP strict afin de préserver Supabase Auth et les médias externes.
fs.writeFileSync("public/_headers", [
  "/",
  "  Cache-Control: no-store, max-age=0, must-revalidate",
  "/index.html",
  "  Cache-Control: no-store, max-age=0, must-revalidate",
  "/*",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "  X-Frame-Options: DENY",
  "  Permissions-Policy: camera=(), microphone=(), geolocation=()",
  "  Strict-Transport-Security: max-age=31536000; includeSubDomains",
  ""
].join("\n"));

fs.writeFileSync(file, html);
console.log("Corrections éditoriales, SEO et accessibilité appliquées à index.html.");
