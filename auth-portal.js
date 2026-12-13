(() => {
const URL="https://jmdcvzxapdhabxbmwhqs.supabase.co", KEY="sb_publishable_DQZYINNjPavIma-kAw-iQA_x6mDVs3e";
const TRACKS={
"Secrétariat et comptabilité":["Secrétariat de Direction","Secrétariat-Comptabilité","Comptabilité-Fiscalité","Secrétariat juridique et administratif","Comptabilité bancaire et financière","Comptabilité et Gestion des Entreprises"],
"Informatique, IA, communication et technologies numériques":["Informatique, Développement et Maintenance","Intelligence artificielle, Data et Technologies numériques","Communication digitale, Marketing et Médias","Audiovisuel, Design graphique et Création numérique"],
"Gestion et finances des collectivités locales":["Administration et Gestion des Collectivités Locales","Finances, Budget et Fiscalité des Collectivités Locales","Développement Local et Gestion des Projets Communautaires","Aménagement du Territoire, Foncier et Gestion Urbaine"],
"Sciences politiques, gouvernance et affaires publiques":["Administration publique et Gouvernance territoriale","Analyse politique, Géopolitique et Relations internationales","Management des projets de développement et Coopération internationale","Décentralisation, Citoyenneté et Participation démocratique","Communication politique, Stratégie électorale et Gestion des campagnes"],
"Langues professionnelles des affaires et de la communication":["Anglais professionnel des affaires et de la communication","Espagnol professionnel des affaires et de la communication","Allemand professionnel des affaires et de la communication","Chinois professionnel des affaires et de la communication"],
"Journalisme":["Journalisme et Techniques de Presse","Journalisme numérique, Radio, Télévision et Web"],
"Gestion et pratiques juridiques":["Droit et Pratiques Juridiques","Droit des Affaires et Pratiques Commerciales","Droit Administratif et Gestion des Services Publics","Droit du Travail, Relations Professionnelles et Protection Sociale"],
"Musique et musicologie":["Musique et Musicologie","Éducation musicale et Pédagogie musicale","Production musicale, MAO et Techniques de studio","Pratique instrumentale, Chant et Direction chorale","Musicologie, Patrimoine et Médiation culturelle"],
"Métiers de consultant et d’expertise":["Consulting, Conseil et Expertise professionnelle","Consulting en Management et Gestion des Organisations","Consulting en Projets, Développement et Organisations","Consulting en Communication, Marketing et Stratégie"],
"Immobilier, BTP et aménagement":["Immobilier, Gestion foncière et Gestion locative","Bâtiment, Construction et Travaux publics (BTP)","Topographie, Géodésie et Géomatique","Urbanisme, Aménagement du territoire et DAO","Gestion de projets BTP et Aménagement"],
"Arts, mode, beauté et spectacle":["Arts plastiques","Couture et Stylisme","Coiffure et Esthétique","Arts de la scène (Théâtre, Slam et Danse)"]
};
function init(){
if(document.getElementById("ifpasp-auth-ready"))return;
const mark=document.createElement("i");mark.id="ifpasp-auth-ready";mark.hidden=true;document.body.appendChild(mark);
const css=document.createElement("style");
css.textContent='.ifpasp-auth-cta{display:inline-flex!important;align-items:center;justify-content:center;gap:8px}#authBox .portal-tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}#authBox .portal-tab{cursor:pointer;border:1px solid #d8e0e9;background:#f4f7fa;color:#183653;border-radius:7px;padding:12px 18px;font:inherit;font-weight:700}#authBox .portal-tab.active{background:#102f59;color:#fff;border-color:#102f59}#authBox .portal-form{display:grid;gap:16px}#authBox .portal-form.hidden,#dashboard.hidden{display:none!important}#authBox label{display:grid;gap:7px;font-weight:600;color:#26384d}#authBox input,#authBox select{width:100%;min-height:44px;padding:10px 12px;border:1px solid #ccd6e1;border-radius:6px;font:inherit;background:#fff}#authBox .form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}#authBox .form-grid .full{grid-column:1/-1}#authBox .filiere-choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:9px;margin:8px 0}#authBox .filiere-choice{border:1px solid #d5dee8;background:#fff;border-radius:7px;padding:12px;text-align:left;cursor:pointer;color:#25384d;font:inherit}#authBox .filiere-choice[aria-pressed=true]{border-color:#173f70;background:#edf4fb;box-shadow:inset 0 0 0 1px #173f70}#authBox .portal-message{margin-top:14px;font-weight:600;color:#173f70}#authBox .portal-message.error{color:#a32222}#authBox .form-hint{font-size:13px;color:#657386}@media(max-width:640px){#authBox .form-grid{grid-template-columns:1fr}#authBox .form-grid .full{grid-column:auto}}';

/* Tableau de bord institutionnel — identité universitaire premium */
css.textContent += `
body.ifpasp-portal-only{background:#f3f5f8!important;color:#17263b!important;font-family:Inter,"Segoe UI",Arial,sans-serif}
body.ifpasp-portal-only #dashboard{width:min(1440px,calc(100% - 40px));margin:34px auto 70px!important;padding:0!important;background:transparent!important;color:#17263b}
body.ifpasp-portal-only #dashboard.hidden{display:none!important}
body.ifpasp-portal-only #dashboard h1,body.ifpasp-portal-only #dashboard h2,body.ifpasp-portal-only #dashboard h3{font-family:Georgia,"Times New Roman",serif;color:#102c4d;letter-spacing:-.025em}
body.ifpasp-portal-only #dashboard h1{font-size:clamp(28px,3vw,42px);line-height:1.12;margin:0 0 8px}
body.ifpasp-portal-only #dashboard h2{font-size:clamp(21px,2vw,28px);margin:0 0 18px}
body.ifpasp-portal-only #dashboard p{color:#64748b;line-height:1.65}
body.ifpasp-portal-only #dashboard #welcomeName{font-weight:700;color:#102c4d}
body.ifpasp-portal-only #dashboard #welcomeEmail{color:#718096;font-size:14px}
body.ifpasp-portal-only #dashboard #adminView,body.ifpasp-portal-only #dashboard #studentView{background:#fff;border:1px solid #e4e9f0;border-radius:18px;padding:clamp(20px,3vw,36px);box-shadow:0 12px 36px rgba(15,38,66,.055);margin-top:22px}
body.ifpasp-portal-only #dashboard #adminView.hidden,body.ifpasp-portal-only #dashboard #studentView.hidden{display:none!important}
body.ifpasp-portal-only #dashboard button,body.ifpasp-portal-only #dashboard a.button,body.ifpasp-portal-only #dashboard input[type=submit]{border-radius:8px;min-height:42px;font-weight:650;transition:transform .18s ease,box-shadow .18s ease}
body.ifpasp-portal-only #dashboard button:hover,body.ifpasp-portal-only #dashboard a.button:hover{transform:translateY(-1px);box-shadow:0 7px 18px rgba(16,44,77,.12)}
body.ifpasp-portal-only #dashboard button:not(#logoutBtn){background:#12365d;color:#fff;border:1px solid #12365d;padding:10px 17px}
body.ifpasp-portal-only #dashboard #logoutBtn{float:right;background:#fff;color:#28415f;border:1px solid #dbe3ec;padding:9px 15px}
body.ifpasp-portal-only #dashboard input,body.ifpasp-portal-only #dashboard select,body.ifpasp-portal-only #dashboard textarea{border:1px solid #d9e1ea;border-radius:8px;padding:11px 13px;background:#fff;color:#17263b;max-width:100%}
body.ifpasp-portal-only #dashboard table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #e6ebf1;border-radius:12px;overflow:hidden}
body.ifpasp-portal-only #dashboard th{background:#f2f5f9;color:#334b67;text-transform:uppercase;font-size:11px;letter-spacing:.07em}
body.ifpasp-portal-only #dashboard th,body.ifpasp-portal-only #dashboard td{padding:13px 15px;border-bottom:1px solid #e9edf2;text-align:left}
body.ifpasp-portal-only #dashboard .card,body.ifpasp-portal-only #dashboard .stat-card,body.ifpasp-portal-only #dashboard [class*="card"]{border-radius:13px}
body.ifpasp-portal-only #dashboard #studentView{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
body.ifpasp-portal-only #dashboard #studentView h2,body.ifpasp-portal-only #dashboard #studentView h3{grid-column:1/-1}
body.ifpasp-portal-only #dashboard #studentView p,body.ifpasp-portal-only #dashboard #studentView .info-item{background:#f7f9fc;border:1px solid #e8edf3;border-radius:10px;padding:16px;margin:0}
body.ifpasp-portal-only #dashboard #studentView strong{display:block;color:#6b7b90;font-size:11px;text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px}
body.ifpasp-portal-only #dashboard #studentView #studentFiliere,body.ifpasp-portal-only #dashboard #studentView #studentTrack,body.ifpasp-portal-only #dashboard #studentView #studentLevel,body.ifpasp-portal-only #dashboard #studentView #studentStatus{font-weight:700;color:#16385f}
@media(max-width:700px){body.ifpasp-portal-only #dashboard{width:calc(100% - 24px);margin:18px auto 42px!important}body.ifpasp-portal-only #dashboard #studentView{grid-template-columns:1fr}body.ifpasp-portal-only #dashboard #studentView h2,body.ifpasp-portal-only #dashboard #studentView h3{grid-column:auto}body.ifpasp-portal-only #dashboard #adminView,body.ifpasp-portal-only #dashboard #studentView{padding:18px;border-radius:14px}body.ifpasp-portal-only #dashboard table{display:block;overflow-x:auto}}
`;

/* Refonte visuelle des espaces privés : bandeaux illustrés et navigation rapide */
css.textContent += `
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{position:relative;isolation:isolate;display:flex;align-items:flex-end;min-height:220px;padding:28px 30px;margin:0 0 22px;border-radius:16px;overflow:hidden;background:#102f50;color:#fff}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,25,46,.94),rgba(7,25,46,.66) 52%,rgba(7,25,46,.12));z-index:-1}
body.ifpasp-portal-only #dashboard .ifpasp-hero-copy{max-width:650px}
body.ifpasp-portal-only #dashboard .ifpasp-hero-kicker{display:inline-flex;color:#d8e8f8;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;margin-bottom:12px}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero h2{color:#fff!important;font-family:Georgia,serif;font-size:clamp(25px,3vw,36px);margin:0 0 8px!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero p{color:#e4edf6!important;margin:0;max-width:560px}
body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:0 0 26px}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card{display:flex;flex-direction:column;gap:9px;min-height:122px;padding:18px;border:1px solid #e5ebf2;border-radius:13px;background:linear-gradient(145deg,#fff,#f7f9fc);text-align:left;color:#173653;cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:hover{transform:translateY(-3px);border-color:#b9cce0;box-shadow:0 12px 26px rgba(15,38,66,.09)}
body.ifpasp-portal-only #dashboard .ifpasp-quick-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:#eaf1f8;color:#173f70;font-size:19px}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card strong{font-size:14px;color:#163452}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card small{font-size:12px;line-height:1.45;color:#718096}
body.ifpasp-portal-only #dashboard #adminView{display:block}
body.ifpasp-portal-only #dashboard #studentView{display:block}
body.ifpasp-portal-only #dashboard #studentView>p{display:block}
@media(max-width:900px){body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:205px;padding:20px}.ifpasp-quick-grid{gap:10px!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-card{min-height:110px;padding:14px}}
`;
function addPortalVisual(view,kind){
 if(!view||view.querySelector(".ifpasp-visual-hero"))return;
 const admin=kind==="admin";
 const hero=document.createElement("div");hero.className="ifpasp-visual-hero";
 const img=document.createElement("img");img.alt=admin?"Équipe en réunion pédagogique":"Étudiants sur un campus universitaire";img.loading="lazy";
 img.src=admin?"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1500&q=85":"https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1500&q=85";
 const copy=document.createElement("div");copy.className="ifpasp-hero-copy";
 copy.innerHTML=admin?'<span class="ifpasp-hero-kicker">IFPASP-W · ESPACE DE GESTION</span><h2>Le pilotage académique, en un seul espace.</h2><p>Suivez les dossiers, organisez les enseignements et coordonnez les activités pédagogiques de l’Institut.</p>':'<span class="ifpasp-hero-kicker">IFPASP-W · ESPACE ÉTUDIANT</span><h2>Votre parcours. Vos objectifs. Votre avenir.</h2><p>Retrouvez les informations de votre dossier et accédez à vos activités pédagogiques depuis votre espace personnel.</p>';
 hero.append(img,copy);view.insertBefore(hero,view.firstChild);
 const cards=document.createElement("div");cards.className="ifpasp-quick-grid";
 const entries=admin?[
  ["users","Étudiants inscrits","Consulter les dossiers et les inscriptions","Étudiants inscrits"],
  ["book","Matières","Organiser les matières et les affectations","Ajouter une matière"],
  ["play","Cours en ligne","Programmer les contenus pédagogiques","Programmer un cours en ligne"],
  ["check","Examens","Préparer les évaluations en ligne","Programmer un examen en ligne"]
 ]:[
  ["user","Mon dossier","Consulter les informations de votre inscription","Bienvenue"],
  ["book","Mes matières","Retrouver les matières à composer","Matières à composer"],
  ["play","Cours en ligne","Accéder aux cours programmés","Cours en ligne"],
  ["check","Examens","Retrouver les évaluations disponibles","Examens en ligne"]
 ];
 const iconPaths={
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h7"/>',
  play:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  check:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3V1m8 2V1M8 11h8M8 15l2 2 5-5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/>'
 };
 const iconSvg=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(iconPaths[name]||iconPaths.book)+'</g></svg>';
 entries.forEach(([icon,title,desc,target])=>{
  const card=document.createElement("button");card.type="button";card.className="ifpasp-quick-card";
  card.innerHTML='<span class="ifpasp-quick-icon">'+iconSvg(icon)+'</span><strong>'+title+'</strong><small>'+desc+'</small>';
  card.addEventListener("click",()=>{
   const headings=Array.from(view.querySelectorAll("h2,h3,h4,strong"));
   const found=headings.find(el=>(el.textContent||"").trim().toLowerCase().includes(target.toLowerCase()));
   (found||view).scrollIntoView({behavior:"auto",block:"start"});
  });
  cards.appendChild(card);
 });
 hero.insertAdjacentElement("afterend",cards);
}


/* Identité visuelle renforcée — référence universitaire internationale */
css.textContent += `
body.ifpasp-portal-only{background:#eef1f5!important;color:#172b43!important;font-family:Inter,"Segoe UI",Arial,sans-serif!important}
body.ifpasp-portal-only #dashboard{max-width:1500px!important;width:calc(100% - 56px)!important;margin:30px auto 72px!important}
body.ifpasp-portal-only #dashboard:before{content:"INSTITUT DE FORMATION PROFESSIONNELLE EN ARTS ET SCIENCES PLURIDISCIPLINAIRES";display:block;padding:0 0 17px;margin-bottom:22px;border-bottom:1px solid #d6dde6;color:#64758a;font-size:10px;font-weight:800;letter-spacing:.19em}
body.ifpasp-portal-only #dashboard #welcomeName{font-family:Georgia,"Times New Roman",serif!important;font-size:clamp(25px,3vw,38px)!important;font-weight:500!important;letter-spacing:-.04em;color:#102d4b!important}
body.ifpasp-portal-only #dashboard #welcomeEmail{display:block;margin-top:5px;color:#748397!important}
body.ifpasp-portal-only #dashboard #logoutBtn{float:right;margin-top:4px;border-radius:3px!important;text-transform:uppercase;font-size:10px;letter-spacing:.1em}
body.ifpasp-portal-only #dashboard #adminView,body.ifpasp-portal-only #dashboard #studentView{border:0!important;border-radius:2px!important;padding:0!important;margin-top:26px!important;background:transparent!important;box-shadow:none!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:290px!important;border-radius:2px!important;padding:clamp(24px,4vw,48px)!important;margin-bottom:24px!important;background:#102d4b!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero:after{background:linear-gradient(90deg,rgba(8,28,49,.96) 0%,rgba(8,28,49,.79) 48%,rgba(8,28,49,.18) 100%)!important}
body.ifpasp-portal-only #dashboard .ifpasp-hero-kicker{color:#d5b56c!important;font-size:10px!important;letter-spacing:.22em!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero h2{font-family:Georgia,"Times New Roman",serif!important;font-size:clamp(30px,4vw,48px)!important;font-weight:400!important;line-height:1.08!important;max-width:640px;letter-spacing:-.035em!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero p{font-size:15px!important;max-width:560px!important;color:#e4eaf0!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:1px!important;background:#dce2e9!important;border:1px solid #dce2e9!important;margin:0 0 36px!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card{position:relative;min-height:155px!important;padding:22px!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:after{content:"↗";position:absolute;right:18px;top:18px;color:#a58a51;font-size:18px}
body.ifpasp-portal-only #dashboard .ifpasp-quick-icon{width:42px!important;height:42px!important;border-radius:50%!important;background:#f2eee4!important;color:#8b713d!important;font-size:19px!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card strong{font-family:Georgia,"Times New Roman",serif!important;font-size:18px!important;font-weight:500!important;color:#132f4d!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card small{font-size:12px!important;color:#738195!important}
body.ifpasp-portal-only #dashboard #adminView>h2,body.ifpasp-portal-only #dashboard #studentView>h2{font-family:Georgia,"Times New Roman",serif!important;font-size:29px!important;font-weight:400!important;border-bottom:1px solid #dce2e9;padding:0 0 15px!important;margin:28px 0 20px!important}
body.ifpasp-portal-only #dashboard #adminView>*,body.ifpasp-portal-only #dashboard #studentView>*{max-width:100%}
body.ifpasp-portal-only #dashboard #studentView>p{background:#fff!important;border:1px solid #e0e5eb!important;border-left:3px solid #b99b5b!important;border-radius:0!important;padding:20px!important;min-height:84px}
body.ifpasp-portal-only #dashboard #studentView strong{color:#8a754b!important;letter-spacing:.13em!important;font-size:10px!important}
body.ifpasp-portal-only #dashboard button:not(#logoutBtn){background:#12365d!important;border:1px solid #12365d!important;border-radius:2px!important}
body.ifpasp-portal-only #dashboard table{border:1px solid #dfe5ec!important;border-radius:2px!important;box-shadow:0 8px 24px rgba(17,42,69,.035)}
body.ifpasp-portal-only #dashboard th{background:#f1f3f6!important;color:#52657c!important;font-size:10px!important;letter-spacing:.12em!important}
body.ifpasp-portal-only #dashboard th,body.ifpasp-portal-only #dashboard td{padding:16px!important}
@media(max-width:800px){body.ifpasp-portal-only #dashboard{width:calc(100% - 28px)!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:245px!important}}
@media(max-width:480px){body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{grid-template-columns:1fr 1fr!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-card{min-height:140px!important;padding:14px!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-card strong{font-size:15px!important}body.ifpasp-portal-only #dashboard .ifpasp-visual-hero h2{font-size:29px!important}}
`;


/* Interface privée modernisée : palette académique contemporaine */
css.textContent += `
body.ifpasp-portal-only{background:linear-gradient(135deg,#f4f7fb 0%,#edf2f8 55%,#f8fafc 100%)!important;color:#172b45!important}
body.ifpasp-portal-only #dashboard{font-family:Inter,"Segoe UI",Arial,sans-serif!important}
body.ifpasp-portal-only #dashboard:before{color:#637a94!important;border-color:#dce5ef!important}
body.ifpasp-portal-only #dashboard #welcomeName{color:#123b63!important}
body.ifpasp-portal-only #dashboard #logoutBtn{border-radius:9px!important;background:#fff!important;color:#36516e!important;border:1px solid #dbe5ef!important;padding:10px 16px!important;box-shadow:0 3px 10px rgba(25,55,90,.05)}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{border-radius:18px!important;min-height:270px!important;box-shadow:0 18px 45px rgba(17,47,80,.16);background:#12395f!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero:after{background:linear-gradient(100deg,rgba(7,28,51,.96),rgba(12,51,82,.78) 55%,rgba(8,37,63,.22))!important}
body.ifpasp-portal-only #dashboard .ifpasp-hero-kicker{display:inline-flex;align-items:center;gap:9px;color:#a9e5df!important;letter-spacing:.18em!important}
body.ifpasp-portal-only #dashboard .ifpasp-hero-kicker:before{content:"";width:25px;height:2px;background:#49c6b5;display:inline-block}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero h2{color:#fff!important;font-family:Inter,"Segoe UI",sans-serif!important;font-weight:750!important;letter-spacing:-.04em!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{gap:14px!important;background:transparent!important;border:0!important;margin-bottom:32px!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card{min-height:160px!important;padding:21px!important;border:1px solid #e1e9f2!important;border-radius:15px!important;background:#fff!important;box-shadow:0 5px 18px rgba(22,48,78,.045)!important;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:hover{transform:translateY(-4px)!important;border-color:#b9d7df!important;box-shadow:0 14px 28px rgba(22,48,78,.10)!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:after{content:"↗";right:17px;top:17px;color:#8ba2ba!important;font-size:17px}
body.ifpasp-portal-only #dashboard .ifpasp-quick-icon{width:48px!important;height:48px!important;border-radius:13px!important;background:linear-gradient(145deg,#e5f4f3,#eaf0fb)!important;color:#147c82!important;font-size:20px!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-icon svg{width:23px;height:23px;display:block}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:nth-child(2) .ifpasp-quick-icon{background:#edf0ff!important;color:#5965bd!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:nth-child(3) .ifpasp-quick-icon{background:#fff1e8!important;color:#c66c38!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card:nth-child(4) .ifpasp-quick-icon{background:#eaf7ef!important;color:#24845a!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card strong{font-family:Inter,"Segoe UI",sans-serif!important;font-size:15px!important;font-weight:750!important;color:#183b5d!important}
body.ifpasp-portal-only #dashboard .ifpasp-quick-card small{font-size:12px!important;line-height:1.55!important;color:#71839a!important}
body.ifpasp-portal-only #dashboard #adminView>h2,body.ifpasp-portal-only #dashboard #studentView>h2{font-family:Inter,"Segoe UI",sans-serif!important;font-weight:750!important;color:#173b5e!important;border-color:#e2eaf2!important}
body.ifpasp-portal-only #dashboard #studentView>p{border:1px solid #e2eaf2!important;border-left:0!important;border-radius:12px!important;background:linear-gradient(145deg,#fff,#f8fbfd)!important;box-shadow:0 4px 14px rgba(22,48,78,.035)}
body.ifpasp-portal-only #dashboard #studentView strong{color:#71869d!important}
body.ifpasp-portal-only #dashboard #studentFiliere,body.ifpasp-portal-only #dashboard #studentTrack,body.ifpasp-portal-only #dashboard #studentLevel,body.ifpasp-portal-only #dashboard #studentStatus{color:#126f78!important}
body.ifpasp-portal-only #dashboard button:not(#logoutBtn){background:linear-gradient(135deg,#174b70,#126f78)!important;border:1px solid #17677a!important;border-radius:9px!important;box-shadow:0 4px 12px rgba(18,87,111,.12)}
body.ifpasp-portal-only #dashboard input,body.ifpasp-portal-only #dashboard select,body.ifpasp-portal-only #dashboard textarea{border-radius:10px!important;border-color:#d8e3ed!important;min-height:44px}
body.ifpasp-portal-only #dashboard input:focus,body.ifpasp-portal-only #dashboard select:focus,body.ifpasp-portal-only #dashboard textarea:focus{outline:3px solid rgba(39,155,161,.14);border-color:#26999d!important}
body.ifpasp-portal-only #dashboard table{border-radius:12px!important;border-color:#e2eaf2!important}
body.ifpasp-portal-only #dashboard th{background:#edf3f8!important;color:#526d87!important}
body.ifpasp-portal-only #dashboard td{color:#405873!important}
body.ifpasp-portal-only #dashboard section[id^="ifpaspAdmin"],body.ifpasp-portal-only #dashboard section[id^="ifpaspStudent"]{border:1px solid #e1e9f2!important;border-radius:14px!important;box-shadow:0 7px 22px rgba(22,48,78,.045)!important}
@media(max-width:800px){body.ifpasp-portal-only #dashboard .ifpasp-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:520px){body.ifpasp-portal-only #dashboard{width:calc(100% - 24px)!important}body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:230px!important;padding:22px!important;border-radius:14px!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-card{min-height:145px!important;padding:15px!important}body.ifpasp-portal-only #dashboard .ifpasp-quick-card strong{font-size:14px!important}}
`;

document.head.appendChild(css);
const makeAccessLink=(id,cls="")=>{let a=document.getElementById(id);if(!a){a=document.createElement("a");a.id=id;a.href="#espace";a.textContent="Inscription / Connexion";a.className=cls;}return a;};
document.getElementById("studentAccessTop")?.remove();
const actions=document.querySelector(".hero-actions");
if(actions&&!document.getElementById("studentAccessHero")){const a=makeAccessLink("studentAccessHero","btn-outline ifpasp-auth-cta");actions.appendChild(a);}
const menu=document.querySelector("header nav,header .nav-links,header .links,header [role='menu'],.mobile-menu,.menu-panel,.dropdown-menu");
if(menu&&!document.getElementById("studentAccessMenu")){const a=makeAccessLink("studentAccessMenu");a.style.cssText="display:block;padding:12px 16px;font-weight:700;color:inherit;text-decoration:none;";menu.appendChild(a);}
document.addEventListener("click",e=>{if(e.target.closest("#studentAccessMenu")){document.querySelectorAll("header nav.open,header .nav-links.open,header .links.open,.mobile-menu.open,.menu-panel.open,.dropdown-menu.open").forEach(x=>x.classList.remove("open"));}});
const $=id=>document.getElementById(id), setText=(id,value)=>{const el=$(id);if(el)el.textContent=value;}, loginTab=$("loginTab"), signupTab=$("signupTab"), loginForm=$("loginForm"), signupForm=$("signupForm"), box=$("authBox"), dash=$("dashboard"), msg=$("portalMessage");
const say=(s,bad=false)=>{if(msg){msg.textContent=s;msg.classList.toggle("error",bad);}};
const tab=mode=>{const s=mode==="signup";loginTab?.classList.toggle("active",!s);signupTab?.classList.toggle("active",s);loginForm?.classList.toggle("hidden",s);signupForm?.classList.toggle("hidden",!s);say("");};
loginTab?.addEventListener("click",()=>tab("login"));signupTab?.addEventListener("click",()=>tab("signup"));
const fb=$("filiereChoices"), fi=$("filiere"), ps=$("parcours"), tp=$("trackPanel");
if(fb&&fi&&!fb.dataset.ready){fb.dataset.ready="1";Object.keys(TRACKS).forEach(name=>{const b=document.createElement("button");b.type="button";b.className="filiere-choice";b.textContent=name;b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>{fi.value=name;fb.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));if(ps){ps.innerHTML='<option value="">Choisissez votre parcours</option>';TRACKS[name].forEach(t=>{const o=document.createElement("option");o.value=t;o.textContent=t;ps.appendChild(o);});}tp?.classList.remove("hidden");});fb.appendChild(b);});}
let clientPromise;
const client=()=>clientPromise||(clientPromise=new Promise((resolve,reject)=>{const opts={auth:{flowType:"implicit",detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}};if(window.supabase?.createClient)return resolve(window.supabase.createClient(URL,KEY,opts));const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";s.onload=()=>window.supabase?.createClient?resolve(window.supabase.createClient(URL,KEY,opts)):reject(Error("Service d’authentification indisponible."));s.onerror=()=>reject(Error("Impossible de charger le service de connexion."));document.head.appendChild(s);}));

function scheduleFeedback(form,text,bad=false){
 let node=form.querySelector(".ifpasp-schedule-feedback");
 if(!node){node=document.createElement("p");node.className="ifpasp-schedule-feedback";node.setAttribute("role","status");node.style.cssText="grid-column:1/-1;margin:8px 0;font-weight:700;color:#087b68";form.appendChild(node);}
 node.textContent=text;node.style.color=bad?"#a32222":"#087b68";
}
function bindScheduleForm(id,kind){
 const form=$(id);if(!form||form.dataset.ifpaspScheduleBound)return;
 form.dataset.ifpaspScheduleBound="1";
 form.addEventListener("submit",async e=>{
  e.preventDefault();e.stopImmediatePropagation();
  const button=form.querySelector('[type="submit"]');if(button)button.disabled=true;
  try{
   const c=await client(),{data:{user}}=await c.auth.getUser();
   if(!user)throw Error("Connectez-vous avec le compte administrateur.");
   const {data:p,error:profileError}=await c.from("profiles").select("role").eq("id",user.id).maybeSingle();
   if(profileError)throw profileError;
   if(p?.role!=="admin")throw Error("Seul l’administrateur peut programmer un cours ou un examen.");
   let record;
   if(kind==="course"){
    record={title:$("courseTitle").value.trim(),filiere:$("courseFiliere").value||null,study_level:$("courseLevel").value.trim()||null,scheduled_at:$("courseDate").value?new Date($("courseDate").value).toISOString():null,meeting_url:$("courseUrl").value.trim()||null,description:$("courseDescription").value.trim()||null,is_published:$("coursePublish").checked};
   }else{
    record={title:$("examTitle").value.trim(),filiere:$("examFiliere").value||null,study_level:$("examLevel").value.trim()||null,scheduled_at:$("examDate").value?new Date($("examDate").value).toISOString():null,duration_minutes:Number($("examDuration").value)||null,instructions:$("examInstructions").value.trim()||null,is_published:$("examPublish").checked};
   }
   const table=kind==="course"?"online_courses":"online_exams";
   const {error}=await c.from(table).insert(record);if(error)throw error;
   form.reset();scheduleFeedback(form,kind==="course"?"Cours enregistré. Il apparaît maintenant dans la programmation.":"Examen enregistré. Il apparaît maintenant dans la programmation.");
   await loadAcademicActivities(c,p,true);
  }catch(err){scheduleFeedback(form,err.message||"Enregistrement impossible.",true);}
  finally{if(button)button.disabled=false;}
 },true);
}
bindScheduleForm("courseForm","course");
bindScheduleForm("examForm","exam");

const recoveryParams=new URLSearchParams(location.search), recoveryHash=new URLSearchParams(location.hash.slice(1));
const recoveryMode=recoveryParams.has("recovery")||recoveryParams.has("code")||recoveryHash.get("type")==="recovery"||recoveryHash.has("access_token");
function isolateRecoveryPage(target){if(!recoveryMode||!target)return;let node=target;while(node&&node!==document.body){const parent=node.parentElement;if(!parent)break;Array.from(parent.children).forEach(sibling=>{if(sibling!==node){sibling.hidden=true;sibling.setAttribute("data-ifpasp-recovery-hidden","1");}});node=parent;}target.hidden=false;target.classList.remove("hidden");document.body.classList.add("ifpasp-recovery-only");}
async function ensureRecoverySession(c){let {data:{session}}=await c.auth.getSession();if(session)return session;const code=recoveryParams.get("code");if(code){const {data,error}=await c.auth.exchangeCodeForSession(code);if(error)throw error;if(data.session)return data.session;}const access_token=recoveryHash.get("access_token"),refresh_token=recoveryHash.get("refresh_token");if(access_token&&refresh_token){const {data,error}=await c.auth.setSession({access_token,refresh_token});if(error)throw error;if(data.session)return data.session;}throw Error("Lien de récupération invalide ou expiré. Demandez un nouveau lien.");}

function activityDate(value){
 if(!value)return "Date et heure à préciser";
 const d=new Date(value);
 return Number.isNaN(d.getTime())?String(value):d.toLocaleString("fr-FR",{dateStyle:"long",timeStyle:"short"});
}
function renderAcademicList(view,id,title,items,type,isAdmin,error){
 if(!view)return;
 let panel=document.getElementById(id);
 if(!panel){panel=document.createElement("section");panel.id=id;panel.style.cssText="margin:26px 0;padding:22px;background:#fff;border:1px solid #e1e7ef;border-radius:10px";view.appendChild(panel);}
 panel.replaceChildren();
 const heading=document.createElement("h3");heading.textContent=title;heading.style.cssText="font:600 22px Georgia,serif;color:#173653;margin:0 0 16px";panel.appendChild(heading);
 if(error){const p=document.createElement("p");p.textContent="Impossible de charger ces informations : "+error;panel.appendChild(p);return;}
 if(!items?.length){const p=document.createElement("p");p.textContent=type==="course"?"Aucun cours n’est programmé pour le moment.":"Aucun examen n’est programmé pour le moment.";p.style.cssText="margin:0;padding:14px;background:#f6f8fb;color:#64748b";panel.appendChild(p);return;}
 const list=document.createElement("div");list.style.cssText="display:grid;gap:12px";
 items.forEach(item=>{
  const card=document.createElement("article");card.style.cssText="padding:16px;border:1px solid #e6ebf1;background:#fbfcfe;border-left:3px solid #b99b5b";
  const name=document.createElement("h4");name.textContent=item.title|| (type==="course"?"Cours sans titre":"Examen sans titre");name.style.cssText="margin:0 0 7px;color:#163653;font-size:16px";
  const meta=document.createElement("p");meta.textContent="Programmé le "+activityDate(item.scheduled_at)+(item.filiere?" · "+item.filiere:"")+(item.study_level?" · "+item.study_level:"");meta.style.cssText="margin:0 0 8px;color:#64748b;font-size:13px";
  card.append(name,meta);
  if(type==="exam"&&item.duration_minutes){const d=document.createElement("p");d.textContent="Durée : "+item.duration_minutes+" minutes";d.style.cssText="margin:0 0 8px;color:#475569;font-size:13px";card.appendChild(d);}
  if(item.description||item.instructions){const desc=document.createElement("p");desc.textContent=item.description||item.instructions;desc.style.cssText="margin:0 0 8px;color:#475569;font-size:13px;white-space:pre-wrap";card.appendChild(desc);}
  if(type==="course"&&item.meeting_url){const link=document.createElement("a");link.href=item.meeting_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Accéder au cours en ligne →";link.style.cssText="display:inline-block;margin-top:5px;color:#174a83;font-weight:700";card.appendChild(link);}
  if(isAdmin){const status=document.createElement("p");status.textContent=item.is_published?"Publié aux étudiants":"Brouillon — non publié";status.style.cssText="margin:9px 0 0;color:"+(item.is_published?"#087b68":"#9a6700")+";font-size:12px;font-weight:700";card.appendChild(status);}
  list.appendChild(card);
 });
 panel.appendChild(list);
}
async function loadAcademicActivities(c,profile,isAdmin){
 const studentView=$("studentView"),adminView=$("adminView"),view=isAdmin?adminView:studentView;
 if(!isAdmin)studentView?.querySelector(".extra-tiles")?.remove();
 const [courses,exams]=await Promise.all([
  c.from("online_courses").select("id,title,filiere,study_level,scheduled_at,meeting_url,description,is_published").order("scheduled_at",{ascending:true}),
  c.from("online_exams").select("id,title,filiere,study_level,scheduled_at,duration_minutes,instructions,is_published").order("scheduled_at",{ascending:true})
 ]);
 renderAcademicList(view,isAdmin?"ifpaspAdminCourses":"ifpaspStudentCourses",isAdmin?"Cours programmés":"Mes cours en ligne",courses.data||[],"course",isAdmin,courses.error?.message);
 renderAcademicList(view,isAdmin?"ifpaspAdminExams":"ifpaspStudentExams",isAdmin?"Examens programmés":"Mes examens",exams.data||[],"exam",isAdmin,exams.error?.message);
}

async function dashboard(user){try{const c=await client();const {data,error}=await c.from("profiles").select("email,role,last_name,first_names,filiere,parcours,study_level,enrollment_status").eq("id",user.id).maybeSingle();if(error)throw error;const p=data||{};const metadata=user.user_metadata||{};box?.classList.add("hidden");const legacyPortalIds=["courseForm","examForm","ifpaspAdminCourses","ifpaspAdminExams","ifpaspStudentCourses","ifpaspStudentExams"];legacyPortalIds.forEach(id=>{const n=$(id);if(n&&!n.hidden){n.hidden=true;if(n.tagName==="FORM"&&n.previousElementSibling&&!n.previousElementSibling.hidden)n.previousElementSibling.hidden=true;}});$("dashboard")?.classList.remove("hidden");document.body.classList.add("ifpasp-portal-only");window.__ifpaspHidden=[];let portalNode=$("espace");while(portalNode&&portalNode!==document.body){const portalParent=portalNode.parentElement;if(!portalParent)break;Array.from(portalParent.children).forEach(child=>{if(child!==portalNode){window.__ifpaspHidden.push([child,child.hidden]);child.hidden=true;}});portalNode=portalParent;}setText("welcomeName","Bienvenue, "+([p.first_names,p.last_name].filter(Boolean).join(" ")||user.email));setText("welcomeEmail",user.email||"");const admin=p.role==="admin";$("adminView")?.classList.toggle("hidden",!admin);$("studentView")?.classList.toggle("hidden",admin);setText("studentFiliere",p.filiere||"À compléter");setText("studentTrack",p.parcours||"À compléter");setText("studentLevel",p.study_level||"À compléter");setText("studentStatus",p.enrollment_status==="validated"?"Inscription validée":"Dossier enregistré — en attente de vérification");
const application=metadata.student_application||{};
let profile=document.getElementById("ifpaspStudentProfile");
if(!profile){profile=document.createElement("section");profile.id="ifpaspStudentProfile";profile.style.cssText="grid-column:1/-1;margin-top:18px;padding:22px;background:#fff;border:1px solid #e3e9f0;border-radius:12px";$("studentView")?.appendChild(profile);}
const profileLabels={identite:"Nom complet",sexe:"Sexe",naissance:"Date de naissance",lieu_naissance:"Lieu de naissance",nationalite:"Nationalité",matrimoniale:"Situation matrimoniale",adresse:"Adresse",telephone:"Téléphone",email:"E-mail",urgence:"Personne à contacter en cas d’urgence",tel_urgence:"Téléphone d’urgence",diplome:"Dernier diplôme",annee_diplome:"Année d’obtention",etablissement:"Établissement",profession:"Profession",employeur:"Employeur",situation:"Situation actuelle",domaine:"Domaine de formation",module:"Module choisi",specialite:"Spécialité",objectif:"Objectif professionnel",format:"Format",modalite:"Modalité",horaire:"Horaire",carte:"Module à la carte",duree_carte:"Durée souhaitée",heures_carte:"Nombre d’heures"};
profile.replaceChildren();
const profileTitle=document.createElement("h2");profileTitle.textContent="Profil de l’étudiant";profile.appendChild(profileTitle);
const profileGrid=document.createElement("div");profileGrid.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px";
Object.entries(profileLabels).forEach(([key,label])=>{const value=application[key];if(!value)return;const item=document.createElement("div");item.style.cssText="padding:13px;background:#f6f8fb;border:1px solid #e8edf3;border-radius:8px";const heading=document.createElement("strong");heading.textContent=label;heading.style.cssText="display:block;font-size:11px;color:#6b7b90;text-transform:uppercase;margin-bottom:6px";const content=document.createElement("div");content.textContent=String(value);content.style.cssText="color:#173653;overflow-wrap:anywhere";item.append(heading,content);profileGrid.appendChild(item);});
profile.appendChild(profileGrid);
if(!Object.keys(application).length){const empty=document.createElement("p");empty.textContent="Vos renseignements détaillés apparaîtront ici après votre inscription.";profile.appendChild(empty);}
await loadAcademicActivities(c,p,admin);addPortalVisual($("adminView"),"admin");addPortalVisual($("studentView"),"student");$("espace")?.scrollIntoView({behavior:"smooth",block:"start"});}catch(error){restorePublicPortal();throw error;}}
function restorePublicPortal(){dash?.classList.add("hidden");(window.__ifpaspHidden||[]).forEach(entry=>{const [el,wasHidden]=entry||[];if(el)el.hidden=!!wasHidden;});window.__ifpaspHidden=[];document.body.classList.remove("ifpasp-portal-only");box?.classList.remove("hidden");}
loginForm?.addEventListener("submit",async e=>{e.preventDefault();e.stopPropagation();const btn=loginForm.querySelector('[type=submit]');if(btn)btn.disabled=true;say("Connexion en cours…");try{const c=await client();const {data,error}=await c.auth.signInWithPassword({email:$("loginEmail")?.value.trim(),password:$("loginPassword")?.value});if(error)throw error;if(!data?.user)throw Error("Connexion non confirmée. Réessayez.");await dashboard(data.user);}catch(err){restorePublicPortal();const message=String(err.message||"").toLowerCase();say(message.includes("email not confirmed")||message.includes("email_not_confirmed")?"Votre adresse e-mail n’est pas encore vérifiée. Cliquez sur « Renvoyer l’e-mail de vérification » puis ouvrez le lien reçu.":(message.includes("invalid login credentials")?"Identifiants incorrects. Vérifiez votre e-mail et votre mot de passe, ou utilisez « Mot de passe oublié ».":(err.message||"Connexion impossible. Vérifiez vos identifiants.")),true);}finally{if(btn)btn.disabled=false;}});

// Récupération du mot de passe
if(box && !document.getElementById("ifpaspForgotPassword")){
  const panel=document.createElement("div");
  panel.id="ifpaspForgotPassword";
  panel.style.cssText="display:grid;gap:10px;margin-top:14px";
  panel.innerHTML='<button type="button" id="ifpaspForgotLink" style="background:none;border:0;color:#173f70;text-decoration:underline;text-align:left;padding:6px 0;cursor:pointer">Mot de passe oublié ?</button><button type="button" id="ifpaspResendVerification" style="background:none;border:0;color:#173f70;text-decoration:underline;text-align:left;padding:6px 0;cursor:pointer">Renvoyer l’e-mail de vérification</button><div id="ifpaspRecoveryForm" class="hidden" style="display:grid;gap:10px"><label>Adresse e-mail<input id="ifpaspRecoveryEmail" type="email" required autocomplete="email" placeholder="Votre adresse e-mail"></label><button type="button" id="ifpaspSendRecovery">Envoyer le lien</button></div><div id="ifpaspNewPasswordForm" class="hidden" style="display:grid;gap:10px"><label>Nouveau mot de passe<input id="ifpaspNewPassword" type="password" minlength="8" autocomplete="new-password" required></label><label>Confirmer le mot de passe<input id="ifpaspConfirmPassword" type="password" minlength="8" autocomplete="new-password" required></label><button type="button" id="ifpaspSavePassword">Enregistrer le nouveau mot de passe</button></div>';
  if(loginForm) loginForm.insertAdjacentElement("afterend",panel); else box.appendChild(panel);
  isolateRecoveryPage(box);
  if(recoveryMode){loginForm?.classList.add("hidden");signupForm?.classList.add("hidden");loginTab?.classList.add("hidden");signupTab?.classList.add("hidden");$("ifpaspForgotLink").classList.add("hidden");$("ifpaspNewPasswordForm").classList.remove("hidden");say("Choisissez votre nouveau mot de passe.");}
  $("ifpaspForgotLink").addEventListener("click",()=>{$("ifpaspRecoveryForm").classList.remove("hidden");$("ifpaspNewPasswordForm").classList.add("hidden");$("ifpaspRecoveryEmail").value=$("loginEmail")?.value.trim()||"";say("Saisissez l’adresse e-mail de votre compte.");});
  $("ifpaspResendVerification").addEventListener("click",async()=>{const email=$("loginEmail")?.value.trim();if(!email){say("Saisissez d’abord l’adresse e-mail du compte étudiant dans le champ E-mail.",true);$("loginEmail")?.focus();return;}const btn=$("ifpaspResendVerification");btn.disabled=true;try{const c=await client();const {error}=await c.auth.resend({type:"signup",email,options:{emailRedirectTo:location.origin+"/#espace"}});if(error)throw error;say("E-mail de vérification renvoyé. Consultez la boîte de réception et les courriers indésirables.");}catch(err){say(err.message||"Impossible de renvoyer l’e-mail de vérification.",true);}finally{btn.disabled=false;}});
  $("ifpaspSendRecovery").addEventListener("click",async()=>{const email=$("ifpaspRecoveryEmail").value.trim();if(!email){say("Saisissez votre adresse e-mail.",true);return;}try{const c=await client();const {error}=await c.auth.resetPasswordForEmail(email,{redirectTo:location.origin+"/?recovery=1"});if(error)throw error;$("ifpaspRecoveryForm").classList.add("hidden");say("Lien envoyé. Consultez votre boîte e-mail.");}catch(err){say(err.message||"Envoi impossible.",true);}});
  $("ifpaspSavePassword").addEventListener("click",async()=>{const p=$("ifpaspNewPassword").value;if(p.length<8){say("Le mot de passe doit contenir au moins 8 caractères.",true);return;}if(p!==$("ifpaspConfirmPassword").value){say("Les deux mots de passe ne correspondent pas.",true);return;}try{const c=await client();await ensureRecoverySession(c);const {data:{session}}=await c.auth.getSession();if(!session)throw Error("La session de récupération est absente. Demandez un nouveau lien.");const {error}=await c.auth.updateUser({password:p});if(error)throw error;await c.auth.signOut();say("Mot de passe modifié avec succès. Vous pouvez maintenant vous connecter.");$("ifpaspNewPasswordForm").classList.add("hidden");loginForm?.classList.remove("hidden");loginTab?.classList.remove("hidden");signupTab?.classList.remove("hidden");history.replaceState(null,"",location.pathname+location.search);}catch(err){say(err.message||"Modification impossible.",true);}});
  if(recoveryMode){$("ifpaspForgotLink").classList.add("hidden");$("ifpaspNewPasswordForm").classList.remove("hidden");}
}
window.addEventListener("ifpasp:student-registration",async event=>{
 const form=document.getElementById("ifpasp-application");
 const button=form?.querySelector('[type="submit"]');
 const {email,password,application}=event.detail||{};
 const notify=(message,pending=false)=>window.dispatchEvent(new CustomEvent("ifpasp:registration-status",{detail:{message,pending}}));
 if(!email||!password||!application){notify("Informations d’inscription incomplètes.");say("Informations d’inscription incomplètes.",true);return;}
 if(button)button.disabled=true;
 notify("Création du compte et enregistrement du dossier…",true);
 say("Création du compte et enregistrement de votre profil étudiant…");
 try{
  const c=await client();
  const identity=String(application.identite||"").trim().split(/\\s+/);
  const metadata={
   last_name:identity[0]||"",first_names:identity.slice(1).join(" "),
   birth_date:application.naissance||"",birth_place:application.lieu_naissance||"",
   gender:application.sexe||"",phone:application.telephone||"",whatsapp:application.telephone||"",
   address:application.adresse||"",nationality:application.nationalite||"",
   email_contact:email,last_diploma:application.diplome||"",
   diploma_year:application.annee_diplome||"",filiere:application.domaine||"",
   parcours:application.module||"",study_level:application.diplome||"",
   student_application:application
  };
  const {data,error}=await c.auth.signUp({email,password,options:{data:metadata,emailRedirectTo:location.origin+"/#espace"}});
  if(error){const message=String(error.message||"").toLowerCase();if(error.code==="user_already_exists"||message.includes("already registered")||message.includes("already been registered"))throw new Error("Cette adresse e-mail est déjà associée à un compte. Utilisez Connexion ou « Mot de passe oublié ». Pour créer un compte étudiant distinct de l’administration, utilisez une autre adresse e-mail.");throw error;}
  if(data.user?.identities?.length===0)throw new Error("Cette adresse e-mail est déjà associée à un compte. Utilisez Connexion ou « Mot de passe oublié ». Pour créer un compte étudiant distinct de l’administration, utilisez une autre adresse e-mail.");
  if(data.session&&data.user){await dashboard(data.user);notify("Inscription réussie. Votre profil étudiant est enregistré.");say("Inscription réussie. Votre profil étudiant est enregistré.");}
  else{notify("Compte créé et dossier enregistré. Consultez votre e-mail pour confirmer votre adresse, puis connectez-vous à votre espace étudiant.");say("Compte créé. Confirmez votre adresse e-mail pour vous connecter.");}
  form?.reset();
 }catch(err){restorePublicPortal();notify(err.message||"La création du compte a échoué.");say(err.message||"La création du compte a échoué.",true);}
 finally{if(button)button.disabled=false;}
});
signupForm?.addEventListener("submit",async e=>{e.preventDefault();if(!signupForm.reportValidity())return;const btn=signupForm.querySelector('[type=submit]');btn.disabled=true;say("Création du compte et enregistrement du dossier…");try{if(!fi?.value)throw Error("Veuillez choisir une filière.");if(!ps?.value)throw Error("Veuillez choisir un parcours.");const c=await client(),email=$("contactEmail").value.trim();const metadata={last_name:$("lastName").value.trim(),first_names:$("firstNames").value.trim(),birth_date:$("birthDate").value,birth_place:$("birthPlace").value.trim(),gender:$("gender").value,phone:$("phone").value.trim(),whatsapp:$("whatsapp").value.trim(),address:$("address").value.trim(),nationality:$("nationality").value.trim(),email_contact:email,last_diploma:$("diploma").value.trim(),diploma_year:$("diplomaYear").value,filiere:fi.value,parcours:ps.value,study_level:$("studyLevel").value,academic_year:$("academicYear").value.trim()};const {data,error}=await c.auth.signUp({email,password:$("signupPassword").value,options:{data:metadata,emailRedirectTo:location.origin+"/#espace"}});if(error)throw error;if(data.session&&data.user){await dashboard(data.user);say("Compte créé. Votre dossier étudiant est enregistré.");}else{say("Compte créé. Consultez votre e-mail pour confirmer votre adresse avant de vous connecter.");tab("login");}}catch(err){restorePublicPortal();say(err.message||"La création du compte a échoué.",true);}finally{btn.disabled=false;}});
const logoutButton=$("logoutBtn");if(logoutButton){logoutButton.type="button";logoutButton.addEventListener("click",async event=>{event.preventDefault();event.stopPropagation();if(logoutButton.dataset.loggingOut==="1")return;logoutButton.dataset.loggingOut="1";logoutButton.disabled=true;const label=logoutButton.textContent;logoutButton.textContent="Déconnexion…";try{const c=await client();const {error}=await c.auth.signOut({scope:"local"});if(error)throw error;dash?.classList.add("hidden");(window.__ifpaspHidden||[]).forEach(entry=>{const [el,wasHidden]=entry||[];if(el)el.hidden=!!wasHidden;});window.__ifpaspHidden=[];document.body.classList.remove("ifpasp-portal-only");box?.classList.remove("hidden");tab("login");const password=$("loginPassword");if(password)password.value="";say("Vous êtes déconnecté.");}catch(err){say(err.message||"Déconnexion impossible.",true);}finally{logoutButton.disabled=false;logoutButton.textContent=label||"Déconnecter";delete logoutButton.dataset.loggingOut;}});}
client().then(async c=>{if(recoveryMode){try{await ensureRecoverySession(c);isolateRecoveryPage(box);say("Lien vérifié. Choisissez votre nouveau mot de passe.");}catch(err){isolateRecoveryPage(box);say(err.message||"Lien de récupération invalide.",true);}return;}/* Ne pas ouvrir automatiquement un espace privé au chargement du site public. La connexion se fait uniquement après action explicite de l’utilisateur. */
}).catch(err=>{if(recoveryMode)say(err.message||"Service de récupération indisponible.",true);});
document.querySelectorAll('a[href="#espace"]').forEach(a=>a.addEventListener("click",()=>{if(a.id==="studentAccessHero"||a.id==="studentAccessMenu")tab("signup");}));
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();