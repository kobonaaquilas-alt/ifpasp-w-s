const fs = require("node:fs");
const file = "public/index.html";
let html = fs.readFileSync(file, "utf8");
html = html
  .replaceAll("IFPASP-W’s", "IFPASP-W")
  .replaceAll("IFPASP-W's", "IFPASP-W")
  .replaceAll("IFPASP-WINSTITUT", "IFPASP-W — INSTITUT")
  .replaceAll("AdresseKara-Tomdè", "Adresse : Kara-Tomdè")
  .replaceAll("Téléphone / WhatsApp+228", "Téléphone / WhatsApp : +228")
  .replaceAll("E-mailinstitutaliama.tg@gmail.com", "Contact par WhatsApp : +228 90 00 54 72")
  .replaceAll("institutaliama.tg@gmail.com", "")
  .replaceAll("✉", "")
  .replaceAll("© IFPASP-W. Tous droits réservés.", "© IFPASP-W. Tous droits réservés.");
html = html.replace(/<title>[\\s\\S]*?<\\/title>/i, "<title>IFPASP-W | Institut de formation professionnelle à Kara</title>");
if (!/<title>/i.test(html)) html = html.replace("</head>", "<title>IFPASP-W | Institut de formation professionnelle à Kara</title></head>");
const description = "Découvrez l’Institut de Formation Professionnelle en Arts et Sciences Pluridisciplinaires (IFPASP-W), ses formations et les modalités d’admission à Kara-Tomdè, Togo.";
if (/<meta\\s+name=[\"']description[\"'][^>]*>/i.test(html)) {
  html = html.replace(/<meta\\s+name=[\"']description[\"'][^>]*>/i, '<meta name="description" content="' + description + '">');
} else {
  html = html.replace("</head>", '<meta name="description" content="' + description + '"></head>');
}
html = html.replace(/<img\\b(?![^>]*\\balt=)([^>]*)>/gi, '<img alt=""$1>');
html = html.replace(/<img\\b(?![^>]*\\bdecoding=)([^>]*)>/gi, '<img decoding="async"$1>');
html = html.replace(/<img\\b(?![^>]*\\bloading=)([^>]*)>/gi, '<img loading="lazy"$1>');
html = html.replace("</head>", '<style>:focus-visible{outline:3px solid #b68d4c!important;outline-offset:3px!important}</style></head>');
fs.writeFileSync(file, html);
console.log("Corrections éditoriales, SEO et accessibilité appliquées à index.html.");