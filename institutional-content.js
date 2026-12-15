(() => {
const oldRoot=document.getElementById("ifpasp-public-site");
const oldPortal=document.getElementById("espace");
const oldAuth=document.getElementById("authBox");
const oldDash=document.getElementById("dashboard");
if(oldRoot) oldRoot.remove();
const legacy=Array.from(document.body.children).filter(e=>!["SCRIPT","STYLE"].includes(e.tagName));
const D=[
["Secrétariat et comptabilité","📊","photo-1454165804606-c3d57bc86b40","Organisation administrative, gestion comptable, fiscalité et fonctions de direction.",["Secrétariat de Direction","Secrétariat-Comptabilité","Comptabilité-Fiscalité","Secrétariat juridique et administratif","Comptabilité bancaire et financière","Comptabilité et Gestion des Entreprises"]],
["Informatique, IA, communication et technologies numériques","💻","photo-1516321318423-f06f85e504b3","Technologies, intelligence artificielle, données, communication digitale et création multimédia.",["Informatique, Développement et Maintenance","Intelligence artificielle, Data et Technologies numériques","Communication digitale, Marketing et Médias","Audiovisuel, Design graphique et Création numérique"]],
["Gestion et finances des collectivités locales","🏛️","photo-1497366754035-f200968a6e72","Administration territoriale, finances locales, développement communautaire et gestion urbaine.",["Administration et Gestion des Collectivités Locales","Finances, Budget et Fiscalité des Collectivités Locales","Développement Local et Gestion des Projets Communautaires","Aménagement du Territoire, Foncier et Gestion Urbaine"]],
["Sciences politiques, gouvernance et affaires publiques","🌍","photo-1529107386315-e1a2ed48a620","Gouvernance, politiques publiques, relations internationales et coopération.",["Administration publique et Gouvernance territoriale","Analyse politique, Géopolitique et Relations internationales","Management des projets de développement et Coopération internationale","Décentralisation, Citoyenneté et Participation démocratique","Communication politique, Stratégie électorale et Gestion des campagnes"]],
["Langues professionnelles des affaires et de la communication","🌐","photo-1543269865-cbf427effbad","Compétences linguistiques pour les affaires et les échanges internationaux.",["Anglais professionnel des affaires et de la communication","Espagnol professionnel des affaires et de la communication","Allemand professionnel des affaires et de la communication","Chinois professionnel des affaires et de la communication"]],
["Journalisme","🎙️","photo-1504711434969-e33886168f5c","Presse écrite, journalisme numérique, radio, télévision et médias web.",["Journalisme et Techniques de Presse","Journalisme numérique, Radio, Télévision et Web"]],
["Gestion et pratiques juridiques","⚖️","photo-1589829545856-d10d557cf95f","Droit appliqué, pratiques commerciales, administration publique et relations professionnelles.",["Droit et Pratiques Juridiques","Droit des Affaires et Pratiques Commerciales","Droit Administratif et Gestion des Services Publics","Droit du Travail, Relations Professionnelles et Protection Sociale"]],
["Musique et musicologie","🎼","photo-1516280440614-37939bbacd81","Pédagogie musicale, pratique instrumentale, production et patrimoine culturel.",["Musique et Musicologie","Éducation musicale et Pédagogie musicale","Production musicale, MAO et Techniques de studio","Pratique instrumentale, Chant et Direction chorale","Musicologie, Patrimoine et Médiation culturelle"]],
["Métiers de consultant et d’expertise","🧭","photo-1556761175-b413da4baf72","Conseil, management, stratégie et accompagnement des organisations.",["Consulting, Conseil et Expertise professionnelle","Consulting en Management et Gestion des Organisations","Consulting en Projets, Développement et Organisations","Consulting en Communication, Marketing et Stratégie"]],
["Immobilier, BTP et aménagement","🏗️","photo-1503387762-592deb58ef4e","Construction, immobilier, topographie, urbanisme et conduite de projets.",["Immobilier, Gestion foncière et Gestion locative","Bâtiment, Construction et Travaux publics (BTP)","Topographie, Géodésie et Géomatique","Urbanisme, Aménagement du territoire et DAO","Gestion de projets BTP et Aménagement"]],
["Arts, mode, beauté et spectacle","🎨","photo-1513364776144-60967b0f800f","Créativité, expression artistique, stylisme, esthétique et arts de la scène.",["Arts plastiques","Couture et Stylisme","Coiffure et Esthétique","Arts de la scène (Théâtre, Slam et Danse)"]]
];
const F=[
["Secrétariat de Direction",70000,110000,170000,50000,300000,410000],["Secrétariat-Comptabilité",80000,120000,180000,60000,320000,440000],["Comptabilité-Fiscalité",80000,130000,190000,60000,340000,470000],["Secrétariat juridique et administratif",70000,110000,170000,50000,300000,410000],["Comptabilité bancaire et financière",90000,140000,210000,70000,380000,520000],["Comptabilité et Gestion des Entreprises",80000,130000,200000,60000,350000,490000],
["Informatique, Développement et Maintenance",90000,150000,220000,70000,400000,550000],["Intelligence artificielle, Data et Technologies numériques",100000,160000,230000,80000,430000,590000],["Communication digitale, Marketing et Médias",80000,130000,190000,60000,340000,470000],["Audiovisuel, Design graphique et Création numérique",90000,150000,220000,70000,400000,550000],
["Administration et Gestion des Collectivités Locales",70000,110000,170000,50000,300000,410000],["Finances, Budget et Fiscalité des Collectivités Locales",80000,130000,190000,60000,340000,470000],["Développement Local et Gestion des Projets Communautaires",80000,130000,190000,60000,340000,470000],["Aménagement du Territoire, Foncier et Gestion Urbaine",90000,140000,210000,70000,380000,520000],
["Administration publique et Gouvernance territoriale",70000,110000,170000,50000,300000,410000],["Analyse politique, Géopolitique et Relations internationales",80000,130000,190000,60000,340000,470000],["Management des projets de développement et Coopération internationale",80000,130000,200000,60000,350000,490000],["Décentralisation, Citoyenneté et Participation démocratique",70000,110000,170000,50000,300000,410000],["Communication politique, Stratégie électorale et Gestion des campagnes",90000,140000,210000,70000,380000,520000],
["Anglais professionnel des affaires et de la communication",60000,100000,150000,50000,260000,360000],["Espagnol professionnel des affaires et de la communication",60000,100000,150000,50000,260000,360000],["Allemand professionnel des affaires et de la communication",70000,110000,160000,50000,280000,390000],["Chinois professionnel des affaires et de la communication",80000,120000,180000,60000,320000,440000],
["Journalisme et Techniques de Presse",80000,130000,190000,60000,340000,470000],["Journalisme numérique, Radio, Télévision et Web",90000,150000,220000,70000,400000,550000],
["Droit et Pratiques Juridiques",70000,110000,170000,50000,300000,410000],["Droit des Affaires et Pratiques Commerciales",80000,130000,190000,60000,340000,470000],["Droit Administratif et Gestion des Services Publics",80000,120000,180000,60000,320000,440000],["Droit du Travail, Relations Professionnelles et Protection Sociale",80000,120000,180000,60000,320000,440000],
["Musique et Musicologie",70000,110000,170000,50000,300000,410000],["Éducation musicale et Pédagogie musicale",70000,120000,180000,50000,320000,440000],["Production musicale, MAO et Techniques de studio",100000,160000,230000,80000,430000,590000],["Pratique instrumentale, Chant et Direction chorale",80000,130000,200000,60000,350000,490000],["Musicologie, Patrimoine et Médiation culturelle",70000,110000,170000,50000,300000,410000],
["Consulting, Conseil et Expertise professionnelle",80000,130000,190000,60000,340000,470000],["Consulting en Management et Gestion des Organisations",80000,130000,190000,60000,340000,470000],["Consulting en Projets, Développement et Organisations",80000,130000,200000,60000,350000,490000],["Consulting en Communication, Marketing et Stratégie",90000,140000,210000,70000,380000,520000],
["Immobilier, Gestion foncière et Gestion locative",80000,130000,190000,60000,340000,470000],["Bâtiment, Construction et Travaux publics (BTP)",100000,160000,230000,80000,430000,590000],["Topographie, Géodésie et Géomatique",100000,160000,230000,80000,430000,590000],["Urbanisme, Aménagement du territoire et DAO",90000,150000,220000,70000,400000,550000],["Gestion de projets BTP et Aménagement",90000,140000,210000,70000,380000,520000],
["Arts plastiques",70000,110000,170000,50000,300000,410000],["Couture et Stylisme",90000,140000,210000,70000,380000,520000],["Coiffure et Esthétique",80000,130000,190000,60000,340000,470000],["Arts de la scène (Théâtre, Slam et Danse)",70000,110000,170000,50000,300000,410000]
];
const money=n=>new Intl.NumberFormat("fr-FR").format(n)+" FCFA";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const image=id=>"https://images.unsplash.com/"+id+"?auto=format&fit=crop&w=1000&q=85";
const style=document.createElement("style");
style.textContent=`
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');
html{overflow-x:hidden!important;overflow-y:auto!important;scroll-behavior:auto!important}body{position:static!important;height:auto!important;min-height:100vh!important;max-height:none!important;overflow:visible!important;touch-action:pan-y pinch-zoom!important}body.ifpasp-modern-site{position:static!important;height:auto!important;min-height:100vh!important;max-height:none!important;overflow:visible!important;touch-action:pan-y pinch-zoom!important;margin:0;background:#fff;color:#1c2d40;font-family:'DM Sans',Arial,sans-serif}
#ifpasp-public-site{--navy:#102d4d;--gold:#c4a36a;--muted:#68798b;--line:#e4e9ef;font-family:'DM Sans',Arial,sans-serif;color:#1d2e42;background:#fff}
#ifpasp-public-site *{box-sizing:border-box}#ifpasp-public-site a{color:inherit;text-decoration:none}#ifpasp-public-site .wrap{width:min(1160px,calc(100% - 40px));margin:auto}
#ifpasp-public-site .top{background:#102d4d;color:#eaf0f7;font-size:12px;padding:10px 0}#ifpasp-public-site .top .wrap{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
#ifpasp-public-site header{position:relative;top:auto;z-index:30;background:#fff;border-bottom:1px solid var(--line);box-shadow:0 5px 24px #102d4d0b}
#ifpasp-public-site .nav{min-height:78px;display:flex;align-items:center;justify-content:space-between;gap:20px}
#ifpasp-public-site .brand{display:flex;align-items:center;gap:12px;color:var(--navy);font-weight:800}.seal{width:46px;height:46px;border:2px solid var(--gold);border-radius:50%;display:grid;place-items:center;font-family:Georgia;font-size:19px;color:var(--gold)}
#ifpasp-public-site .brand small{display:block;font-size:9px;letter-spacing:1.1px;color:var(--muted);font-weight:700;margin-top:4px}
#ifpasp-public-site nav{display:flex;gap:24px;align-items:center;font-size:13px;font-weight:700}#ifpasp-public-site nav a:hover{color:#a17e43}
#ifpasp-public-site .btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 19px;border-radius:4px;background:var(--navy);color:white!important;font-weight:700;font-size:13px;border:1px solid var(--navy);cursor:pointer}
#ifpasp-public-site .btn.gold{background:var(--gold);border-color:var(--gold);color:#142b43!important}#ifpasp-public-site .menu{display:none;border:0;background:none;font-size:25px;color:var(--navy)}
#ifpasp-public-site .hero{min-height:520px;display:flex;align-items:center;color:#fff;background:linear-gradient(90deg,#0b2239ed 0%,#102d4dc9 55%,#102d4d44 100%),url('${image("photo-1523050854058-8df90110c9f1")}') center/cover}
#ifpasp-public-site .hero .wrap{padding:84px 0}#ifpasp-public-site .eyebrow{text-transform:uppercase;letter-spacing:2px;color:var(--gold);font-size:11px;font-weight:800}
#ifpasp-public-site h1,#ifpasp-public-site h2,#ifpasp-public-site h3{font-family:'Playfair Display',Georgia,serif}
#ifpasp-public-site h1{font-size:clamp(38px,5vw,62px);line-height:1.08;max-width:760px;margin:18px 0}
#ifpasp-public-site .hero p{font-size:17px;line-height:1.8;max-width:670px;color:#e5edf5}#ifpasp-public-site .actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
#ifpasp-public-site .section{padding:78px 0;scroll-margin-top:90px}#ifpasp-public-site .soft{background:#f5f7f9}
#ifpasp-public-site .section-head{max-width:760px;margin-bottom:32px}#ifpasp-public-site h2{font-size:clamp(30px,4vw,43px);color:var(--navy);margin:10px 0 14px}
#ifpasp-public-site .lead{color:var(--muted);line-height:1.8;font-size:15px}
#ifpasp-public-site .strengths{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:30px}
#ifpasp-public-site .strength{border:1px solid var(--line);padding:22px;background:#fff;border-radius:7px;min-height:170px}
#ifpasp-public-site .strength .ico{font-size:25px}#ifpasp-public-site .strength h3{font-size:18px;color:var(--navy);margin:12px 0 8px}#ifpasp-public-site .strength p{font-size:13px;line-height:1.65;color:var(--muted);margin:0}
#ifpasp-public-site .two{display:grid;grid-template-columns:1fr 1fr;gap:35px;margin-top:45px}
#ifpasp-public-site .panel{padding:28px;background:#fff;border:1px solid var(--line);border-radius:7px}
#ifpasp-public-site .panel h3{font-size:24px;color:var(--navy);margin-top:0}#ifpasp-public-site .checks{padding:0;list-style:none;display:grid;gap:12px;color:#526477;font-size:14px}
#ifpasp-public-site .checks li:before{content:'✓';color:#a27f45;font-weight:900;margin-right:10px}
#ifpasp-public-site .cta-band{background:var(--navy);color:#fff;padding:32px;border-radius:7px;margin-top:32px;display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap}
#ifpasp-public-site .cta-band h3{font-size:26px;margin:0 0 8px}#ifpasp-public-site .cta-band p{color:#d6e0ea;margin:0;line-height:1.6}
#ifpasp-public-site .domain-list{display:grid;gap:22px}
#ifpasp-public-site .domain{display:grid;grid-template-columns:290px 1fr;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:#fff;box-shadow:0 8px 24px #102d4d09}
#ifpasp-public-site .domain img{width:100%;height:100%;min-height:260px;object-fit:cover}
#ifpasp-public-site .domain-body{padding:23px;min-width:0}#ifpasp-public-site .domain-title{display:flex;gap:12px;align-items:center;margin-bottom:12px}
#ifpasp-public-site .domain-title .emoji{font-size:27px}#ifpasp-public-site .domain h3{font-size:23px;color:var(--navy);margin:0}
#ifpasp-public-site .modules{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px;padding:0;list-style:none;margin:14px 0 18px}
#ifpasp-public-site .modules li{font-size:13px;line-height:1.5;color:#526477;padding-left:17px;position:relative}#ifpasp-public-site .modules li:before{content:'›';position:absolute;left:0;color:#a27f45;font-weight:900}
#ifpasp-public-site .price-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:5px}
#ifpasp-public-site table{width:100%;border-collapse:collapse;min-width:690px;font-size:12px}#ifpasp-public-site th{background:#102d4d;color:#fff;text-align:left;padding:10px 9px;font-size:11px}#ifpasp-public-site td{padding:9px;border-top:1px solid var(--line);color:#46576a;white-space:nowrap}
#ifpasp-public-site td:first-child{white-space:normal;min-width:210px;font-weight:600;color:#243950}#ifpasp-public-site .fee-note{font-size:12px;color:var(--muted);margin:10px 0 0}
#ifpasp-public-site .duration-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-top:25px}
#ifpasp-public-site .duration{padding:20px;border:1px solid var(--line);border-radius:6px;background:#fff}#ifpasp-public-site .duration b{font-size:22px;color:var(--gold);display:block}#ifpasp-public-site .duration strong{display:block;color:var(--navy);margin:8px 0}#ifpasp-public-site .duration p{font-size:12px;line-height:1.6;color:var(--muted);margin:0}
#ifpasp-public-site .form-shell{max-width:950px;margin:auto;background:#fff;border:1px solid var(--line);border-radius:8px;padding:30px;box-shadow:0 12px 40px #102d4d0b}
#ifpasp-public-site fieldset{border:0;border-top:1px solid var(--line);padding:24px 0 8px;margin:0}#ifpasp-public-site legend{font-family:'Playfair Display',Georgia;font-size:22px;color:var(--navy);font-weight:700;padding:0 12px 0 0}
#ifpasp-public-site .fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
#ifpasp-public-site label{display:grid;gap:7px;font-size:13px;font-weight:700;color:#34485e}#ifpasp-public-site input,#ifpasp-public-site select,#ifpasp-public-site textarea{width:100%;padding:12px;border:1px solid #d4dde6;border-radius:4px;background:#fff;font:inherit;color:#1d2e42;min-height:44px}
#ifpasp-public-site textarea{min-height:88px}#ifpasp-public-site .wide{grid-column:1/-1}#ifpasp-public-site .radio-row{display:flex;flex-wrap:wrap;gap:15px;padding:8px 0}#ifpasp-public-site .radio-row label{display:flex;align-items:center;gap:7px;font-weight:500}#ifpasp-public-site .radio-row input{width:auto;min-height:0}
#ifpasp-public-site .form-note{font-size:12px;color:var(--muted);line-height:1.6}#ifpasp-public-site footer{background:#0b2036;color:#dce5ed;padding:40px 0}
#ifpasp-public-site footer .foot{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}#ifpasp-public-site footer strong{color:#fff}#ifpasp-public-site .portal-slot{padding:30px 0;background:#f5f7f9}
@media(max-width:900px){#ifpasp-public-site .strengths{grid-template-columns:repeat(2,1fr)}#ifpasp-public-site .duration-grid{grid-template-columns:repeat(2,1fr)}#ifpasp-public-site .domain{grid-template-columns:220px 1fr}}
@media(max-width:680px){#ifpasp-public-site .wrap{width:min(100% - 28px,1160px)}#ifpasp-public-site .menu{display:block}#ifpasp-public-site nav{display:none;position:absolute;top:78px;left:0;right:0;background:#fff;padding:20px;flex-direction:column;align-items:flex-start;border-bottom:1px solid var(--line)}#ifpasp-public-site nav.open{display:flex}#ifpasp-public-site .nav .btn{display:none}#ifpasp-public-site .hero{min-height:490px}#ifpasp-public-site .hero .wrap{padding:55px 0}#ifpasp-public-site .section{padding:55px 0}#ifpasp-public-site .strengths{grid-template-columns:1fr}#ifpasp-public-site .two{grid-template-columns:1fr}#ifpasp-public-site .domain{grid-template-columns:1fr}#ifpasp-public-site .domain img{height:190px;min-height:0}#ifpasp-public-site .modules{grid-template-columns:1fr}#ifpasp-public-site .duration-grid{grid-template-columns:1fr 1fr}#ifpasp-public-site .form-shell{padding:18px}#ifpasp-public-site .fields{grid-template-columns:1fr}#ifpasp-public-site .wide{grid-column:auto}}
`;
style.textContent += `
/* Accueil avec identité visuelle d'origine et accès immédiat */
#ifpasp-public-site .brand{gap:13px}
#ifpasp-public-site .brand .institution-logo{width:58px;height:58px;object-fit:contain;flex:none}
#ifpasp-public-site .brand .seal{display:none}
#ifpasp-public-site .hero{min-height:650px;background:linear-gradient(90deg,rgba(8,29,51,.88),rgba(8,29,51,.58)),url("/assets/affiche-filieres.jpg") center/cover no-repeat}
#ifpasp-public-site .hero .wrap{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(320px,.88fr);align-items:center;gap:42px;padding:58px 0}
#ifpasp-public-site .hero-copy{min-width:0}
#ifpasp-public-site #authBox{display:block!important;visibility:visible!important;position:relative;z-index:2;width:100%;max-width:470px;margin:0 auto;padding:28px;background:rgba(255,255,255,.97);color:#1c2d40;border:1px solid rgba(255,255,255,.7);border-radius:9px;box-shadow:0 22px 65px rgba(0,0,0,.25)}
#ifpasp-public-site #authBox h1,#ifpasp-public-site #authBox h2,#ifpasp-public-site #authBox h3{color:#102d4d}
#ifpasp-public-site #authBox .portal-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#ifpasp-public-site #authBox .portal-tab{padding:12px 8px;border-radius:4px}
#ifpasp-public-site #authBox .portal-tab.active{background:#102d4d;color:white}
#ifpasp-public-site #authBox .portal-form button[type=submit],#ifpasp-public-site #authBox button[type=submit]{min-height:46px;padding:12px 18px;border:0;border-radius:4px;background:#c4a36a;color:#142b43;font-weight:800}
#ifpasp-public-site #authBox .portal-message{font-size:13px;line-height:1.5}
#ifpasp-public-site #inscription[hidden]{display:none!important}
@media(max-width:800px){#ifpasp-public-site .hero .wrap{grid-template-columns:1fr;gap:26px;padding:44px 0}#ifpasp-public-site .hero{min-height:0}#ifpasp-public-site #authBox{max-width:560px;padding:22px}}
@media(max-width:680px){#ifpasp-public-site .hero .wrap{padding:42px 0}#ifpasp-public-site .brand .institution-logo{width:48px;height:48px}#ifpasp-public-site #authBox{padding:18px}}
`;
style.textContent += "\n#ifpasp-public-site #atouts{background:linear-gradient(135deg,#f1f6fb 0%,#f8fafc 100%)}\n#ifpasp-public-site #formations{background:linear-gradient(135deg,#f7f3ea 0%,#fbfaf7 100%)}\n#ifpasp-public-site #inscription{background:linear-gradient(135deg,#eaf3f1 0%,#f4f8f7 100%)}\n#ifpasp-public-site .strength{border-top:3px solid #c4a36a;box-shadow:0 8px 24px rgba(16,45,77,.045);transition:transform .2s ease,box-shadow .2s ease}\n#ifpasp-public-site .strength:nth-child(4n+2){border-top-color:#4c8b9b}\n#ifpasp-public-site .strength:nth-child(4n+3){border-top-color:#78966c}\n#ifpasp-public-site .strength:nth-child(4n){border-top-color:#8976a9}\n#ifpasp-public-site .strength:hover,#ifpasp-public-site .domain:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(16,45,77,.10)}\n#ifpasp-public-site .panel{box-shadow:0 10px 28px rgba(16,45,77,.055);border-left:4px solid #4c8b9b}\n#ifpasp-public-site .duration{border-top:3px solid #4c8b9b;box-shadow:0 8px 22px rgba(16,45,77,.04)}\n#ifpasp-public-site .duration:nth-child(2n){border-top-color:#c4a36a}\n#ifpasp-public-site .domain{box-shadow:0 10px 28px rgba(16,45,77,.06);transition:transform .2s ease,box-shadow .2s ease}\n#ifpasp-public-site .domain img{display:block;filter:none;opacity:1;object-position:center}\n#ifpasp-public-site .domain-body{background:#fff}\n#ifpasp-public-site .domain-title .emoji{width:48px;height:48px;display:grid;place-items:center;background:#edf3f7;border-radius:50%;flex:none}\n#ifpasp-public-site .domain:nth-child(3n+2) .domain-title .emoji{background:#f7f0e4}\n#ifpasp-public-site .domain:nth-child(3n) .domain-title .emoji{background:#eaf3ef}\n#ifpasp-public-site .price-wrap tbody tr:nth-child(even){background:#f4f7fa}\n#ifpasp-public-site .price-wrap tbody tr:hover{background:#eaf2f7}\n#ifpasp-public-site .form-shell{border-top:5px solid #4c8b9b;box-shadow:0 16px 42px rgba(16,45,77,.09)}\n#ifpasp-public-site fieldset legend{color:#174b67}\n#ifpasp-public-site input:focus,#ifpasp-public-site select:focus,#ifpasp-public-site textarea:focus{outline:3px solid rgba(76,139,155,.18);border-color:#4c8b9b}\n#ifpasp-public-site .cta-band{background:linear-gradient(110deg,#102d4d,#1c5267);border-left:5px solid #c4a36a}\n#ifpasp-public-site .photo-stories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:36px 0 8px}\n#ifpasp-public-site .photo-story{position:relative;min-height:210px;border-radius:8px;overflow:hidden;background:#dce5eb;box-shadow:0 10px 26px rgba(16,45,77,.10);margin:0}\n#ifpasp-public-site .photo-story img{width:100%;height:100%;min-height:210px;object-fit:cover;display:block;filter:none;opacity:1}\n#ifpasp-public-site .photo-story figcaption{position:absolute;left:0;right:0;bottom:0;padding:30px 16px 15px;color:#fff;font-weight:800;font-size:15px;background:linear-gradient(transparent,rgba(8,29,51,.88))}\n#ifpasp-public-site footer{background:linear-gradient(120deg,#0b2036,#173e57)}\n#ifpasp-public-site .portal-slot{background:linear-gradient(135deg,#edf3f8,#f6f8fa);border-top:1px solid #dce5ed}\n@media(max-width:680px){#ifpasp-public-site .photo-stories{grid-template-columns:1fr}#ifpasp-public-site .photo-story,#ifpasp-public-site .photo-story img{min-height:180px}}\n";

/* Direction artistique immersive — édition premium */
style.textContent += `
#ifpasp-public-site{--navy:#071d35;--gold:#f5b942;--teal:#087e8b;--coral:#f06b4f;--violet:#6654a3;--muted:#52677d;--line:#dce6ee}
#ifpasp-public-site .top{background:linear-gradient(100deg,#06182c,#123d59 55%,#087e8b);border-bottom:1px solid rgba(255,255,255,.12)}
#ifpasp-public-site header{background:rgba(255,255,255,.94);backdrop-filter:blur(16px);border-bottom:1px solid rgba(7,29,53,.08);box-shadow:0 8px 35px rgba(7,29,53,.10)}
#ifpasp-public-site .brand{color:#071d35}
#ifpasp-public-site .brand .institution-logo{filter:drop-shadow(0 5px 9px rgba(7,29,53,.15))}
#ifpasp-public-site nav a{position:relative;padding:10px 0}
#ifpasp-public-site nav a:after{content:"";position:absolute;left:0;bottom:2px;width:0;height:3px;border-radius:4px;background:linear-gradient(90deg,#f5b942,#f06b4f);transition:width .25s}
#ifpasp-public-site nav a:hover:after{width:100%}
#ifpasp-public-site .btn{border-radius:7px;background:linear-gradient(115deg,#087e8b,#07516d);border:0;box-shadow:0 8px 22px rgba(8,126,139,.22);transition:transform .22s,box-shadow .22s}
#ifpasp-public-site .btn:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(8,126,139,.3)}
#ifpasp-public-site .btn.gold{background:linear-gradient(115deg,#ffd36b,#f5a623);color:#152b40!important;box-shadow:0 9px 24px rgba(245,185,66,.25)}
#ifpasp-public-site .hero{position:relative;isolation:isolate;min-height:690px;overflow:hidden;background:linear-gradient(105deg,rgba(4,20,39,.97) 0%,rgba(5,43,67,.88) 48%,rgba(5,85,94,.38) 100%),url("/assets/affiche-filieres.jpg") center/cover no-repeat}
#ifpasp-public-site .hero:before{content:"";position:absolute;z-index:-1;width:520px;height:520px;right:-100px;top:-170px;border-radius:50%;background:radial-gradient(circle,rgba(240,107,79,.42),rgba(240,107,79,0) 68%);animation:ifpaspFloat 9s ease-in-out infinite alternate}
#ifpasp-public-site .hero:after{content:"";position:absolute;z-index:-1;width:480px;height:480px;left:28%;bottom:-340px;border-radius:50%;background:radial-gradient(circle,rgba(8,126,139,.55),rgba(8,126,139,0) 70%);animation:ifpaspFloat 12s ease-in-out infinite alternate-reverse}
#ifpasp-public-site .hero .wrap{min-height:690px}
#ifpasp-public-site .hero-copy{animation:ifpaspRise .8s both}
#ifpasp-public-site .hero .eyebrow{display:inline-block;padding:10px 14px;border:1px solid rgba(255,211,107,.38);border-radius:30px;background:rgba(255,255,255,.08);color:#ffd36b;letter-spacing:1.5px}
#ifpasp-public-site .hero h1{font-size:clamp(44px,6vw,76px);letter-spacing:-1.8px;line-height:1.02;text-shadow:0 8px 35px rgba(0,0,0,.22)}
#ifpasp-public-site .hero h1:after{content:"";display:block;width:112px;height:5px;margin-top:24px;border-radius:8px;background:linear-gradient(90deg,#f5b942,#f06b4f,#087e8b)}
#ifpasp-public-site .hero p{font-size:17px;max-width:620px;color:#e7f3f7}
#ifpasp-public-site #authBox{border-radius:16px!important;border:1px solid rgba(255,255,255,.65)!important;box-shadow:0 28px 90px rgba(0,0,0,.34)!important;animation:ifpaspRise .95s .12s both}
#ifpasp-public-site .section{position:relative;padding:94px 0}
#ifpasp-public-site #atouts{background:linear-gradient(140deg,#f3f8fb 0%,#fff 48%,#eef7f4 100%)}
#ifpasp-public-site #formations{background:linear-gradient(135deg,#071d35 0%,#103c58 52%,#087e8b 130%);color:#fff}
#ifpasp-public-site #formations h2{color:#fff}
#ifpasp-public-site #formations .lead{color:#d6e7ee}
#ifpasp-public-site #formations .eyebrow{color:#ffd36b}
#ifpasp-public-site #formations .duration{background:rgba(255,255,255,.96);border:0;border-top:4px solid #f5b942;border-radius:10px;box-shadow:0 15px 35px rgba(0,0,0,.15)}
#ifpasp-public-site #formations .duration:nth-child(2){border-top-color:#f06b4f}
#ifpasp-public-site #formations .duration:nth-child(3){border-top-color:#36a6a0}
#ifpasp-public-site #formations .duration:nth-child(4){border-top-color:#8d7bd0}
#ifpasp-public-site #formations .duration:nth-child(5){border-top-color:#e58c42}
#ifpasp-public-site .domain{border:0;border-radius:13px;overflow:hidden;box-shadow:0 16px 42px rgba(0,0,0,.20);transition:transform .3s,box-shadow .3s}
#ifpasp-public-site .domain:hover{transform:translateY(-6px);box-shadow:0 25px 55px rgba(0,0,0,.28)}
#ifpasp-public-site .domain img{min-height:300px}
#ifpasp-public-site .domain-body{padding:28px;background:linear-gradient(145deg,#fff,#f4f8fb)}
#ifpasp-public-site .domain:nth-child(3n+2) .domain-body{background:linear-gradient(145deg,#fff,#fff5ed)}
#ifpasp-public-site .domain:nth-child(3n) .domain-body{background:linear-gradient(145deg,#fff,#eef8f5)}
#ifpasp-public-site .domain-title .emoji{background:linear-gradient(135deg,#fff0cb,#ffe2a0);color:#17324b;box-shadow:0 5px 15px rgba(245,185,66,.18)}
#ifpasp-public-site .domain:nth-child(3n+2) .domain-title .emoji{background:linear-gradient(135deg,#ffe2d8,#ffc2ad)}
#ifpasp-public-site .domain:nth-child(3n) .domain-title .emoji{background:linear-gradient(135deg,#d9f1ed,#a9ded4)}
#ifpasp-public-site .price-wrap{border-radius:9px;box-shadow:0 5px 18px rgba(7,29,53,.06)}
#ifpasp-public-site .price-wrap th{background:linear-gradient(100deg,#0b2946,#087e8b)}
#ifpasp-public-site #inscription{background:radial-gradient(ellipse at 0% 10%,rgba(8,126,139,.13),transparent 38%),radial-gradient(ellipse at 100% 90%,rgba(240,107,79,.12),transparent 35%),#f7f5ef}
#ifpasp-public-site #inscription .form-shell{border:0;border-radius:16px;border-top:6px solid #f5b942;box-shadow:0 24px 65px rgba(7,29,53,.12)}
#ifpasp-public-site #inscription fieldset{border-color:#e4eaf0}
#ifpasp-public-site #inscription input,#ifpasp-public-site #inscription select,#ifpasp-public-site #inscription textarea{border-radius:7px;background:#fbfdff}
#ifpasp-public-site #inscription input:focus,#ifpasp-public-site #inscription select:focus,#ifpasp-public-site #inscription textarea:focus{outline:3px solid rgba(8,126,139,.16);border-color:#087e8b}
#ifpasp-public-site .strength{border:0;border-radius:12px;padding:25px;background:linear-gradient(145deg,#fff,#f2f7fa);box-shadow:0 12px 30px rgba(7,29,53,.07);border-bottom:4px solid #087e8b}
#ifpasp-public-site .strength:nth-child(4n+2){background:linear-gradient(145deg,#fff,#fff2eb);border-bottom-color:#f06b4f}
#ifpasp-public-site .strength:nth-child(4n+3){background:linear-gradient(145deg,#fff,#eff8f3);border-bottom-color:#48a58d}
#ifpasp-public-site .strength:nth-child(4n){background:linear-gradient(145deg,#fff,#f4f0fb);border-bottom-color:#8874c4}
#ifpasp-public-site .strength .ico{width:52px;height:52px;display:grid;place-items:center;border-radius:14px;background:#dff1f2;font-size:27px}
#ifpasp-public-site .strength:nth-child(4n+2) .ico{background:#ffe5da}
#ifpasp-public-site .strength:nth-child(4n+3) .ico{background:#dff2e8}
#ifpasp-public-site .strength:nth-child(4n) .ico{background:#ebe5f8}
#ifpasp-public-site .photo-story{border-radius:13px;min-height:245px}
#ifpasp-public-site .photo-story img{min-height:245px;transition:transform .6s}
#ifpasp-public-site .photo-story:hover img{transform:scale(1.07)}
#ifpasp-public-site .photo-story figcaption{font-size:16px;padding:45px 19px 18px}
#ifpasp-public-site .panel{border:0;border-radius:12px;background:linear-gradient(145deg,#fff,#f3f8fb);box-shadow:0 12px 30px rgba(7,29,53,.07);border-left:5px solid #087e8b}
#ifpasp-public-site .panel:nth-child(2){border-left-color:#f06b4f;background:linear-gradient(145deg,#fff,#fff5ef)}
#ifpasp-public-site .cta-band{border:0;border-radius:14px;background:linear-gradient(110deg,#071d35,#07516d 58%,#087e8b);box-shadow:0 18px 40px rgba(7,29,53,.18);padding:38px}
#ifpasp-public-site footer{background:linear-gradient(115deg,#06172a,#0c3550 55%,#075a62);border-top:5px solid #f5b942}
#ifpasp-public-site .portal-slot{background:linear-gradient(120deg,#e9f2f6,#f4f0e8);border-top:1px solid #d4e0e8}
@keyframes ifpaspFloat{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-35px,45px,0) scale(1.12)}}
@keyframes ifpaspRise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:680px){#ifpasp-public-site .hero,#ifpasp-public-site .hero .wrap{min-height:unset}#ifpasp-public-site .hero{background-position:58% center}#ifpasp-public-site .hero .wrap{grid-template-columns:1fr;gap:28px;padding:62px 0}#ifpasp-public-site .hero h1{font-size:43px}#ifpasp-public-site #authBox{padding:22px}#ifpasp-public-site .section{padding:65px 0}#ifpasp-public-site .domain img{height:220px;min-height:220px}}
@media(prefers-reduced-motion:reduce){#ifpasp-public-site *,#ifpasp-public-site *:before,#ifpasp-public-site *:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`;

document.head.appendChild(style);
const root=document.createElement("div");root.id="ifpasp-public-site";
const strengths=[
["🎓","Diversité des formations","11 domaines couvrant les sciences, la gestion, le numérique, les langues, les arts et les métiers techniques."],
["🧭","Parcours adaptés","Formats courts, parcours avec stage, formations à la carte et cycles longs selon les programmes autorisés."],
["🛠️","Apprentissage pratique","Exercices, études de cas et activités pratiques orientés vers les réalités professionnelles."],
["💻","Modalités flexibles","Présentiel, formation en ligne ou formule hybride selon la formation."],
["🚀","Métiers d’avenir","Technologies, intelligence artificielle, communication, gestion de projets et entrepreneuriat."],
["🤝","Insertion professionnelle","Préparation à l’emploi, développement des compétences et stages selon les parcours."],
["🎓","Soutien à la formation","Possibilité de demander une bourse totale ou partielle, après étude du dossier."],
["🌍","Vision pluridisciplinaire","Connaissances, savoir-faire, créativité, discipline et résolution de problèmes."]
];
const fees=F.map(f=>({name:f[0],v:f.slice(1),domain:D.findIndex(d=>d[4].includes(f[0]))}));
const feeRows=i=>fees.filter(x=>x.domain===i).map(x=>'<tr><td>'+esc(x.name)+'</td>'+x.v.map(v=>'<td>'+money(v)+'</td>').join("")+'</tr>').join("");
root.innerHTML=`
<div class="top"><div class="wrap"><span>📍 Kara–Tomdè · Préfecture de la Kozah</span><span>☎ +228 90 00 54 72</span></div></div>
<header><div class="wrap nav"><a class="brand" href="#presentation"><img class="institution-logo" src="/assets/logo-ifpaspw.jpg" alt="Logo officiel IFPASP-W"><span>IFPASP-W<small>INSTITUT DE FORMATION PROFESSIONNELLE</small></span></a><button class="menu" aria-label="Menu">☰</button><nav><a href="#presentation">L’Institut</a><a href="#formations">Formations</a><a href="#inscription">Admission</a></nav><a class="btn" href="#inscription">Candidater　→</a></div></header>
<main>
<section class="hero" id="presentation"><div class="wrap"><div class="eyebrow">Institut de Formation Professionnelle en Arts et Sciences Pluridisciplinaires</div><h1>11 domaines pour développer vos compétences professionnelles.</h1><p>L’IFPASP-W propose des parcours en gestion, numérique, sciences humaines, langues, journalisme, droit, arts et métiers techniques. Découvrez les spécialités et choisissez celle qui correspond à votre projet.</p><div class="actions"><a class="btn gold" href="#formations">Découvrir les formations</a><a class="btn" href="#inscription">S’inscrire à l’Institut</a></div></div></section>
<section class="section" id="atouts"><div class="wrap"><div class="section-head"><div class="eyebrow">L’Institut</div><h2>Pourquoi choisir l’IFPASP-W ?</h2><p class="lead">Un cadre de formation pluridisciplinaire qui associe compétences professionnelles, pratique, innovation et accompagnement. Notre ambition : vous aider à construire un projet professionnel solide et réaliste.</p></div><div class="strengths">${strengths.map(x=>'<article class="strength"><div class="ico">'+x[0]+'</div><h3>'+x[1]+'</h3><p>'+x[2]+'</p></article>').join("")}</div>

<div class="photo-stories" aria-label="La vie et les apprentissages à l’IFPASP-W">
<figure class="photo-story"><img src="${image("photo-1523580494863-6f3031224c94")}" alt="Étudiants en formation" loading="lazy"><figcaption>Apprendre et progresser ensemble</figcaption></figure>
<figure class="photo-story"><img src="${image("photo-1521737711867-e3b97375f902")}" alt="Travail collaboratif et projets" loading="lazy"><figcaption>Développer des compétences concrètes</figcaption></figure>
<figure class="photo-story"><img src="${image("photo-1516321318423-f06f85e504b3")}" alt="Apprentissage des outils numériques" loading="lazy"><figcaption>Se préparer aux métiers de demain</figcaption></figure>
</div>
<div class="two"><article class="panel"><h3>Nos engagements</h3><ul class="checks"><li>Favoriser l’accès à des formations adaptées aux besoins des apprenants.</li><li>Encourager la pratique, la créativité et l’innovation.</li><li>Promouvoir le développement des compétences professionnelles.</li><li>Valoriser l’initiative personnelle et l’esprit entrepreneurial.</li><li>Accompagner chaque apprenant dans son projet professionnel.</li><li>Contribuer au développement économique, social et culturel.</li></ul></article><article class="panel"><h3>À qui s’adressent nos formations ?</h3><ul class="checks"><li>Nouveaux bacheliers et jeunes en quête de qualification.</li><li>Étudiants souhaitant acquérir des compétences complémentaires.</li><li>Travailleurs souhaitant se perfectionner ou se reconvertir.</li><li>Demandeurs d’emploi.</li><li>Entrepreneurs et porteurs de projets.</li><li>Toute personne motivée par l’apprentissage d’un métier.</li></ul></article></div>
<div class="cta-band"><div><h3>Trouvez la formation qui correspond à votre projet.</h3><p>Explorez les domaines proposés, comparez les spécialités et préparez votre candidature.</p></div><a class="btn gold" href="#inscription">Commencer mon inscription →</a></div>
</div></section>
<section class="section soft" id="formations"><div class="wrap"><div class="section-head"><div class="eyebrow">Programmes et spécialités</div><h2>Formations professionnelles</h2><p class="lead">Des parcours adaptés à vos objectifs. Les formations sont proposées en formats courts, à la carte ou en cycles longs, avec des modalités pédagogiques définies selon chaque programme.</p></div>
<div class="duration-grid"><article class="duration"><b>03 mois</b><strong>Formation courte</strong><p>Acquisition rapide de compétences pratiques et spécialisées.</p></article><article class="duration"><b>06 mois</b><strong>Formation avec stage</strong><p>Enseignements théoriques et pratiques, suivis d’un stage professionnel.</p></article><article class="duration"><b>9 + 3 mois</b><strong>Parcours approfondi</strong><p>Formation suivie de trois mois de stage professionnel.</p></article><article class="duration"><b>À la carte</b><strong>Programme personnalisé</strong><p>Module ciblé et perfectionnement selon vos besoins.</p></article><article class="duration"><b>2 à 3 ans</b><strong>Cycle long</strong><p>Parcours structuré selon les formations autorisées.</p></article></div>
<p class="lead" style="margin:18px 0 30px"><b>Modalités :</b> présentiel, en ligne ou hybride, selon le programme. <b>Frais d’inscription :</b> de 5 000 à 20 000 FCFA selon le format.</p>
<div class="domain-list">${D.map((d,i)=>'<article class="domain"><img src="'+image(d[2])+'" alt="Illustration du domaine '+esc(d[0])+'" loading="lazy"><div class="domain-body"><div class="domain-title"><span class="emoji">'+d[1]+'</span><h3>'+esc(d[0])+'</h3></div><p class="lead">'+esc(d[3])+'</p><ul class="modules">'+d[4].map(m=>'<li>'+esc(m)+'</li>').join("")+'</ul><div class="price-wrap"><table><thead><tr><th>Module / Tarifs FCFA</th><th>3 mois</th><th>6 mois</th><th>9 mois + stage</th><th>À la carte</th><th>2 ans</th><th>3 ans</th></tr></thead><tbody>'+feeRows(i)+'</tbody></table></div><p class="fee-note">Frais d’inscription à ajouter : 5 000 FCFA (3 mois et à la carte) · 10 000 FCFA (6 mois) · 15 000 FCFA (9 mois + stage et 2 ans) · 20 000 FCFA (3 ans).</p></div></article>').join("")}</div>
<p class="form-note">Les montants indiqués sont les frais de formation en FCFA. Les frais d’inscription sont ajoutés séparément. Les frais éventuels de stage, de matériel ou d’équipement sont précisés par l’administration selon la formation.</p>
</div></section>
<section class="section" id="inscription"><div class="wrap"><div class="section-head"><div class="eyebrow">Admission et inscription</div><h2>Fiche de renseignements du candidat</h2><p class="lead">Après la création de vos identifiants, complétez le formulaire ci-dessous. Votre compte étudiant sera créé à la validation de toutes les informations obligatoires et vous pourrez accéder à votre espace de formation.</p></div>
<form class="form-shell" id="ifpasp-account-step">
<fieldset><legend>Étape 1 · Création du compte étudiant</legend><div class="fields">
<label>Adresse e-mail *<input name="account_email" type="email" required autocomplete="email"></label>
<label>Mot de passe *<input name="account_password" type="password" minlength="8" required autocomplete="new-password"></label>
<label>Confirmer le mot de passe *<input name="account_password_confirm" type="password" minlength="8" required autocomplete="new-password"></label>
</div></fieldset>
<button class="btn" type="submit">Continuer vers le formulaire d’inscription →</button>
<p class="form-note">Aucun compte ni dossier n’est enregistré à cette étape. La création du compte intervient uniquement après l’envoi complet du formulaire d’inscription.</p>
</form>
<form class="form-shell" id="ifpasp-application" hidden>
<fieldset><legend>Pièce 2 · État civil</legend><div class="fields">
<label>Nom(s) et prénom(s) *<input name="identite" required autocomplete="name"></label>
<label>Sexe *<select name="sexe" required><option value="">Choisir</option><option>Masculin</option><option>Féminin</option></select></label>
<label>Date de naissance *<input type="date" name="naissance" required></label><label>Lieu de naissance<input name="lieu_naissance"></label>
<label>Nationalité<input name="nationalite"></label><label>Situation matrimoniale<input name="matrimoniale"></label>
<label class="wide">Adresse de résidence<input name="adresse" required></label><label>Téléphone / WhatsApp *<input name="telephone" type="tel" required></label>
<label>Personne à contacter en cas d’urgence<input name="urgence"></label><label>Téléphone de la personne à contacter<input name="tel_urgence" type="tel"></label>
</div></fieldset>
<fieldset><legend>Niveau d’études et situation professionnelle</legend><div class="fields">
<label>Dernier diplôme obtenu<input name="diplome"></label><label>Année d’obtention<input name="annee_diplome" type="number" min="1950" max="2100" inputmode="numeric"></label>
<label>Établissement fréquenté<input name="etablissement"></label><label>Profession actuelle<input name="profession"></label>
<label>Employeur, le cas échéant<input name="employeur"></label>
<div class="wide"><label>Situation actuelle *</label><div class="radio-row">${["Étudiant","Salarié","Indépendant","Sans emploi","Autre"].map(x=>'<label><input type="radio" name="situation" value="'+x+'" required> '+x+'</label>').join("")}</div></div>
</div></fieldset>
<fieldset><legend>Pièce 3 · Choix de la formation</legend><div class="fields">
<label class="wide">Domaine principal *<select id="ifpasp-domain" name="domaine" required><option value="">Sélectionner un seul domaine</option>${D.map((d,i)=>'<option value="'+i+'">'+(i+1)+'. '+esc(d[0])+'</option>').join("")}</select></label>
<label class="wide">Intitulé précis du module *<select id="ifpasp-module" name="module" required disabled><option value="">Choisissez d’abord un domaine</option></select></label>
<label>Spécialité ou option<input name="specialite"></label><label class="wide">Objectif professionnel du candidat *<textarea name="objectif" required placeholder="Décrivez votre projet ou l’objectif visé par cette formation."></textarea></label>
</div></fieldset>
<fieldset><legend>Pièce 4 · Durée et modalités de formation</legend><div class="fields">
<label class="wide">Format de formation *<select name="format" required><option value="">Choisir un format</option><option>Formation courte de 3 mois</option><option>Formation de 6 mois</option><option>Formation de 9 mois + 3 mois de stage</option><option>Formation à la carte</option><option>Cycle long de 2 ans</option><option>Cycle long de 3 ans</option></select></label>
<label>Modalité pédagogique *<select name="modalite" required><option value="">Choisir</option><option>Présentiel</option><option>En ligne</option><option>Hybride</option></select></label>
<label>Horaire souhaité *<select name="horaire" required><option value="">Choisir</option><option>Cours en matinée</option><option>Cours dans l’après-midi</option><option>Cours en soirée</option><option>Cours le week-end</option></select></label>
<label class="wide">Pour une formation à la carte : module ou compétence recherchée<textarea name="carte"></textarea></label>
<label>Durée souhaitée (à la carte)<input name="duree_carte"></label><label>Nombre d’heures souhaité<input name="heures_carte" inputmode="numeric"></label>
</div><p class="form-note">Les horaires et modalités retenus dépendent de l’organisation de la formation choisie.</p></fieldset>
<label style="display:flex;align-items:flex-start;gap:10px;font-weight:500;margin:20px 0"><input type="checkbox" name="exactitude" required style="width:auto;min-height:0;margin-top:3px"> Je certifie l’exactitude des renseignements fournis et confirme mon choix de formation. Je comprends que mon espace étudiant sera activé après l’envoi complet du formulaire.</label>
<button class="btn" type="submit">Valider mon inscription et créer mon espace étudiant　→</button><p class="form-note">Le compte étudiant sera créé et le dossier enregistré uniquement après validation complète de ce formulaire. Une confirmation par e-mail peut être nécessaire.</p>
</form></div></section>
</main>
<footer><div class="wrap foot"><div><strong>IFPASP-W</strong><p>Institut de Formation Professionnelle<br>en Arts et Sciences Pluridisciplinaires</p><p>Des formations pluridisciplinaires pour développer des compétences utiles et construire votre parcours professionnel.</p></div><div><strong>Renseignements et inscriptions</strong><p>📍 Kara–Tomdè, route de Kétao, ancien JVA,<br>villa collée à la mosquée Aladji-Ankou.</p><p>📱 WhatsApp : +228 90 00 54 72</p><p>Agréments : arrêtés N°2025/158 et N°2025/163/METFPA/CAB/SE-CCCS</p></div></div></footer>
<div class="portal-slot" id="espace"><div class="wrap"><h2>Espace étudiant et administration</h2><p class="lead">Connectez-vous à votre espace personnel.</p></div></div>
`;

// Placer le panneau de connexion/inscription directement sur la première page.
const hero=root.querySelector(".hero .wrap");
const heroCopy=document.createElement("div");heroCopy.className="hero-copy";
if(hero){while(hero.firstChild)heroCopy.appendChild(hero.firstChild);hero.appendChild(heroCopy);if(oldAuth)hero.appendChild(oldAuth);}
const registration=root.querySelector("#inscription");
if(registration)registration.hidden=true;
root.querySelectorAll('a[href="#inscription"]').forEach(link=>link.addEventListener("click",event=>{
 event.preventDefault();if(registration){registration.hidden=false;registration.scrollIntoView({behavior:"auto",block:"start"});}
}));
document.body.appendChild(root);
document.title="IFPASP-W | Institut de formation professionnelle à Kara";
let descriptionMeta=document.querySelector('meta[name="description"]');
if(!descriptionMeta){descriptionMeta=document.createElement("meta");descriptionMeta.name="description";document.head.appendChild(descriptionMeta);}
descriptionMeta.content="Découvrez l’Institut de Formation Professionnelle en Arts et Sciences Pluridisciplinaires (IFPASP-W), ses formations et les modalités d’admission à Kara-Tomdè, Togo.";
legacy.forEach(el=>el.remove());
document.body.classList.add("ifpasp-modern-site");
const slot=root.querySelector("#espace");
if(oldDash){const privateDashboard=document.createElement("template");privateDashboard.id="ifpasp-private-dashboard-template";privateDashboard.content.appendChild(oldDash);slot.appendChild(privateDashboard);}
if(oldPortal&&oldPortal!==slot){oldPortal.hidden=true;oldPortal.style.display="none";}
const menu=root.querySelector(".menu"),nav=root.querySelector("nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const domain=root.querySelector("#ifpasp-domain"),module=root.querySelector("#ifpasp-module");
domain.addEventListener("change",()=>{module.innerHTML='<option value="">Sélectionner un module</option>';module.disabled=!domain.value;if(domain.value!=="")D[Number(domain.value)][4].forEach(m=>{const o=document.createElement("option");o.value=m;o.textContent=m;module.appendChild(o);});});
let pendingCredentials=null;
const accountStep=root.querySelector("#ifpasp-account-step"),applicationForm=root.querySelector("#ifpasp-application");
accountStep.addEventListener("submit",e=>{
 e.preventDefault();if(!accountStep.reportValidity())return;
 const fd=new FormData(accountStep),email=String(fd.get("account_email")||"").trim(),password=String(fd.get("account_password")||"");
 if(password.length<8){alert("Le mot de passe doit contenir au moins 8 caractères.");return;}
 if(password!==String(fd.get("account_password_confirm")||"")){alert("Les deux mots de passe ne correspondent pas.");return;}
 pendingCredentials={email,password};
 accountStep.hidden=true;applicationForm.hidden=false;
 applicationForm.scrollIntoView({behavior:"auto",block:"start"});
});
applicationForm.addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget;if(!pendingCredentials){alert("Commencez par créer vos identifiants à l’étape 1.");return;}if(!form.reportValidity())return;
 const fd=new FormData(form),application={};
 for(const [key,value] of fd.entries()){if(key!=="exactitude")application[key]=String(value).trim();}
 application.domaine=D[Number(application.domaine)]?.[0]||application.domaine;
 const submit=form.querySelector('[type="submit"]');if(submit)submit.disabled=true;
 const status=form.querySelector("#ifpasp-registration-status");if(status)status.textContent="Validation de votre dossier et création du compte…";
 window.dispatchEvent(new CustomEvent("ifpasp:student-registration",{detail:{email:pendingCredentials.email,password:pendingCredentials.password,application}}));
});
root.querySelector("#ifpasp-application").insertAdjacentHTML("beforeend",'<p id="ifpasp-registration-status" class="form-note" role="status" aria-live="polite"></p>');
window.addEventListener("ifpasp:registration-status",e=>{const status=root.querySelector("#ifpasp-registration-status"),button=root.querySelector('#ifpasp-application [type="submit"]');if(status)status.textContent=e.detail?.message||"";if(button)button.disabled=!!e.detail?.pending;if(e.detail?.completed){pendingCredentials=null;applicationForm.reset();applicationForm.hidden=true;accountStep.reset();accountStep.hidden=false;}});
const authLink=document.createElement("a");authLink.href="#espace";authLink.className="btn";authLink.textContent="Connexion étudiant / administration";root.querySelector(".nav").appendChild(authLink);
/* Correctif ciblé Android/WebView : restaurer les gestes tactiles natifs.
   Le document reste défilable même si le navigateur mobile applique ses propres styles. */
const mobileScrollFix=document.createElement("style");
mobileScrollFix.id="ifpasp-mobile-scroll-fix";
mobileScrollFix.textContent=`
html,body{
  overflow-x:hidden!important;
  overflow-y:auto!important;
  height:auto!important;
  min-height:100%!important;
  touch-action:pan-y pinch-zoom!important;
  overscroll-behavior-y:auto!important;
}
body{
  -webkit-overflow-scrolling:touch!important;
}
#ifpasp-public-site{
  touch-action:pan-y pinch-zoom!important;
  overflow:visible!important;
  min-height:100vh;
}
#ifpasp-public-site .hero,
#ifpasp-public-site .section,
#ifpasp-public-site footer,
#ifpasp-public-site .portal-slot{
  touch-action:pan-y pinch-zoom!important;
}
`;
document.head.appendChild(mobileScrollFix);

// La nouvelle page est entièrement reconstruite : afficher maintenant le contenu.
document.documentElement.classList.remove("ifpasp-booting");
})();