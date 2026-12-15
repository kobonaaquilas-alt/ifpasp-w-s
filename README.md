# IFPASP-W — déploiement Cloudflare

Ce dépôt est réservé au site institutionnel IFPASP-W. Il ne doit pas être mélangé avec Africa Rewards ni avec les projets AQUI NET.

## Déploiement automatique

Le Worker cible est **ifpasp-w** et son URL publique reste :
https://ifpasp-w.aquinetpro.workers.dev/

Le fichier `wrangler.jsonc` publie le contenu du dossier `public/` comme assets statiques.

### Construction du site

L'archive `IFPASP-Ws-portail-final(2).zip` contient le site institutionnel et ses images.
Le script `build.sh` extrait le site, corrige les textes et les métadonnées, améliore l’accessibilité (libellés, textes alternatifs, chargement différé), prépare les variantes responsives des images Unsplash et ajoute les modules d’inscription, de connexion et de gestion pédagogique. Il génère aussi `public/_headers` pour appliquer les en-têtes HTTP de sécurité.

Dans Cloudflare > Workers & Pages > ifpasp-w > Settings > Builds, utiliser :

- Build command: `bash build.sh`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

Ne pas déployer le ZIP seul sans l'étape d'extraction.

## Portail étudiant

Le module `auth-portal.js` ajoute l'accès « Inscription / Connexion » comme troisième bouton de la page d'accueil et comme entrée du menu mobile. Il utilise Supabase Auth et enregistre les informations du dossier via les métadonnées d'inscription et le déclencheur sécurisé `handle_new_user()`.

## Sécurité

La clé Supabase publishable peut être utilisée dans le navigateur. Ne jamais ajouter de clé Supabase `service_role`, de mot de passe, ni de jeton Cloudflare dans ce dépôt.
