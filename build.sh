#!/usr/bin/env bash
set -euo pipefail
node patch-lms.js
node --check auth-portal.js
node --check institutional-content.js
node --check lms-portal.js
mkdir -p public
unzip -o 'IFPASP-Ws-portail-final(2).zip' -d public
mv public/assets/affiche-formations.jpg public/assets/affiche-formations.webp
mv public/assets/affiche-filieres.jpg public/assets/affiche-filieres.webp
sed -i 's/affiche-formations\\.jpg/affiche-formations.webp/g; s/affiche-filieres\\.jpg/affiche-filieres.webp/g' public/index.html
cp auth-portal.js public/auth-portal.js
cp lms-portal.js public/lms-portal.js
cp institutional-content.js public/institutional-content.js
VERSION="$(git rev-parse --short HEAD)"
sed -i "s#</body>#<script defer src=\\\"/institutional-content.js?v=${VERSION}\\\"></script><script defer src=\\\"/auth-portal.js?v=${VERSION}\\\"></script><script defer src=\\\"/lms-portal.js?v=${VERSION}\\\"></script></body>#" public/index.html
