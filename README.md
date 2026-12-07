# IFPASP-W — déploiement Cloudflare

Ce dépôt est réservé au site institutionnel IFPASP-W. Il ne doit pas être mélangé avec Africa Rewards ni avec les projets AQUI NET.

## Déploiement automatique

Le Worker cible est **ifpasp-w** et son URL publique reste :
https://ifpasp-w.aquinetpro.workers.dev/

Le fichier `wrangler.jsonc` publie le contenu du dossier `public/` comme assets statiques.

### Contenu du site

Déposer l'archive du portail final à la racine du dépôt sous le nom :

`IFPASP-Ws-portail-final(2).zip`

Dans Cloudflare > Workers & Pages > ifpasp-w > Settings > Builds, utiliser :

- Build command: `mkdir -p public && unzip -o 'IFPASP-Ws-portail-final(2).zip' -d public && mv public/assets/affiche-formations.jpg public/assets/affiche-formations.webp && mv public/assets/affiche-filieres.jpg public/assets/affiche-filieres.webp && sed -i 's/affiche-formations\\.jpg/affiche-formations.webp/g; s/affiche-filieres\\.jpg/affiche-filieres.webp/g' public/index.html`
- Deploy command: `npx wrangler deploy`

Le fichier ZIP contient `index.html` et le dossier `assets/`. Ne pas déployer le ZIP seul sans l'étape d'extraction.

## Sécurité

La clé Supabase publishable peut être utilisée dans le navigateur. Ne jamais ajouter de clé Supabase `service_role`, de mot de passe, ni de jeton Cloudflare dans ce dépôt.

<!-- Commit de déclenchement du build Cloudflare : 7 décembre 2026 -->
