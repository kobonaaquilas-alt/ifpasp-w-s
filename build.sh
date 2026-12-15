#!/usr/bin/env bash
set -euo pipefail
node patch-lms.js
node --check auth-portal.js
node --check institutional-content.js
node --check lms-portal.js
node --check quality-enhancements.js
node --check patch-public.js
mkdir -p public
unzip -o 'IFPASP-Ws-portail-final(2).zip' -d public
node patch-public.js
cp auth-portal.js public/auth-portal.js
cp lms-portal.js public/lms-portal.js
cp institutional-content.js public/institutional-content.js
cp quality-enhancements.js public/quality-enhancements.js
VERSION="$(git rev-parse --short HEAD)"
sed -i "s#</body>#<script defer src=\\"/institutional-content.js?v=${VERSION}\\"></script><script defer src=\\"/auth-portal.js?v=${VERSION}\\"></script><script defer src=\\"/lms-portal.js?v=${VERSION}\\"></script></body>#" public/index.html
sed -i "s#</body>#<script defer src=\\\"/quality-enhancements.js?v=${VERSION}\\\"></script></body>#" public/index.html
