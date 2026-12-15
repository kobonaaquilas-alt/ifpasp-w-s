(() => {
'use strict';
const SUPABASE_URL='https://jmdcvzxapdhabxbmwhqs.supabase.co', KEY='sb_publishable_DQZYINNjPavIma-kAw-iQA_x6mDVs3e';
let db, admin=false;
const $=id=>document.getElementById(id);const safeUrl=v=>{try{const u=new URL(v);return ['https:','http:'].includes(u.protocol)?u.href:null;}catch{return null;}};
const node=(tag,attrs={},children=[])=>{const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>{if(k==='text')n.textContent=v;else if(k==='class')n.className=v;else if(k==='style')n.style.cssText=v;else if(k.startsWith('on')&&typeof v==='function')n.addEventListener(k.slice(2),v);else if(v!==null&&v!==undefined)n.setAttribute(k,String(v));});(Array.isArray(children)?children:[children]).filter(Boolean).forEach(c=>n.append(c));return n;};
const button=(text,fn,kind='primary')=>node('button',{type:'button',class:'lms-btn '+kind,onclick:fn},text);
const jumpTo=target=>{if(!target)return;requestAnimationFrame(()=>{const top=target.getBoundingClientRect().top+window.scrollY-14;window.scrollTo({top:Math.max(0,top),behavior:'auto'});});};
const note=(text,bad=false)=>node('p',{class:'lms-note'+(bad?' bad':''),text});
const field=(label,control,full=false)=>node('label',{class:'lms-field'+(full?' full':'')},[node('span',{text:label}),control]);
const input=(type='text',placeholder='',value='')=>node('input',{type,placeholder,value});
const area=(placeholder='',value='')=>node('textarea',{placeholder,rows:'4'},value);
const select=(items,placeholder='Choisir')=>{const s=node('select');s.append(node('option',{value:'',text:placeholder}));items.forEach(x=>s.append(node('option',{value:x.value,text:x.label})));return s;};
function message(host,text,bad=false){let n=host.querySelector('.lms-feedback');if(!n){n=note('');n.classList.add('lms-feedback');host.append(n);}n.textContent=text;n.classList.toggle('bad',bad);}
async function client(){if(db)return db;if(!window.supabase?.createClient)throw Error('Service de connexion indisponible. Rechargez la page.');db=window.supabase.createClient(SUPABASE_URL,KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});return db;}
function styles(){if($('ifpaspLmsStyles'))return;const s=node('style',{id:'ifpaspLmsStyles'});s.textContent='.lms-panel{border:1px solid #dfe7ef;border-radius:12px;background:#fff;padding:16px;margin:18px 0}.lms-panel>summary{cursor:pointer;font-weight:800;color:#173a5c;padding:4px}.lms-section-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin:22px 0 12px}.lms-count{font-size:12px;color:#65758a;background:#f0f4f8;padding:7px 10px;border-radius:30px}.lms-table-wrap{overflow-x:auto;border:1px solid #e3eaf1;border-radius:12px;background:#fff}.lms-admin-table{width:100%;border-collapse:collapse;min-width:760px;font-size:13px}.lms-admin-table th{text-align:left;background:#f3f6fa;color:#52657a;font-size:11px;text-transform:uppercase;letter-spacing:.04em;padding:13px 12px}.lms-admin-table td{padding:13px 12px;border-top:1px solid #edf1f5;vertical-align:middle}.lms-admin-table tbody tr:hover{background:#f8fafc}.lms-table-sub{display:block;color:#718198;font-size:11px;margin-top:4px}.lms-create{border-left:4px solid #b18a48}body{touch-action:pan-y!important}#ifpaspLmsAdmin,#ifpaspLmsStudent{margin:28px 0;padding:24px;background:#fff;border:1px solid #e4eaf1;border-radius:16px;box-shadow:0 12px 30px rgba(15,38,66,.05);color:#18324e}#ifpaspLmsAdmin h2,#ifpaspLmsStudent h2,#ifpaspLmsAdmin h3,#ifpaspLmsStudent h3{font-family:Georgia,serif;color:#102f50}.lms-intro{color:#65758a;line-height:1.6}.lms-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.lms-field{display:grid;gap:7px;color:#344b65;font-size:13px;font-weight:700}.lms-field.full{grid-column:1/-1}.lms-field input,.lms-field textarea,.lms-field select{width:100%;box-sizing:border-box;border:1px solid #d8e1eb;border-radius:9px;padding:11px 12px;font:inherit;color:#18324e;background:#fff}.lms-field textarea{min-height:90px}.lms-check{display:flex;align-items:center;gap:9px}.lms-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:14px}.lms-btn{border:1px solid #12395f;border-radius:8px;padding:10px 15px;font-weight:700;cursor:pointer;margin:4px 5px 4px 0}.lms-btn.primary{background:#12395f;color:#fff}.lms-btn.secondary{background:#eef3f8;color:#1a3d60;border-color:#d4dfeb}.lms-btn.danger{background:#fff1f1;color:#9d2828;border-color:#f0cccc}.lms-note{margin:12px 0;color:#087b68;font-weight:700;font-size:13px}.lms-note.bad{color:#a32222}.lms-card{padding:16px;border:1px solid #e5ebf2;border-radius:12px;background:#fbfcfe;margin:12px 0}.lms-card h4{margin:0 0 7px;color:#173a5c}.lms-meta,.lms-small{font-size:12px;color:#738399;margin:5px 0 10px}.lms-status{display:inline-block;padding:5px 9px;border-radius:20px;background:#fff3df;color:#8a5b11;font-size:11px;font-weight:800}.lms-status.good{background:#e5f5ef;color:#087b68}.lms-lock{opacity:.7;background:#f3f5f8}.lms-content{line-height:1.75;color:#344b65;white-space:pre-wrap}.lms-question{padding:15px 0;border-bottom:1px solid #e9eef4}.lms-option{display:flex;gap:9px;align-items:flex-start;margin:9px 0;color:#334b65}.lms-progress{height:8px;background:#e8edf3;border-radius:99px;overflow:hidden;margin:12px 0}.lms-progress span{display:block;height:100%;background:#168a79}.lms-divider{height:1px;background:#e7edf3;margin:24px 0}@media(max-width:680px){#ifpaspLmsAdmin,#ifpaspLmsStudent{padding:16px}.lms-grid{grid-template-columns:1fr}.lms-field.full{grid-column:auto}}';
/* Refonte premium des espaces administrateur et étudiant */
s.textContent += `
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:310px!important;padding:clamp(24px,4vw,52px)!important;border-radius:4px!important;margin:0 0 22px!important;background:#102d4b!important;box-shadow:0 18px 42px rgba(14,35,58,.13)!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero img{filter:saturate(.82) contrast(1.04)}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero:after{background:linear-gradient(90deg,rgba(8,27,47,.96),rgba(8,27,47,.78) 54%,rgba(8,27,47,.16))!important}
body.ifpasp-portal-only #dashboard .ifpasp-hero-copy{max-width:660px}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero h2{font-size:clamp(30px,4.2vw,50px)!important;line-height:1.06!important;max-width:650px!important}
body.ifpasp-portal-only #dashboard .ifpasp-visual-hero p{font-size:15px!important;max-width:570px!important}
body.ifpasp-portal-only #ifpaspLmsAdmin{margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:1px!important;background:#dce3eb;border:1px solid #dce3eb;margin:0 0 30px!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile{min-height:160px!important;padding:22px!important;border:0!important;border-radius:0!important;background:#fff!important;box-shadow:none!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:hover{background:#f8fafc!important;transform:translateY(-2px);box-shadow:0 12px 26px rgba(16,44,77,.08)!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile .tile-icon{width:46px;height:46px;border-radius:50%;background:#f1eee6!important;color:#8d7545!important;box-shadow:none!important;font-size:21px;margin-bottom:16px}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile strong{font:500 18px Georgia,'Times New Roman',serif!important;color:#132f4d!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile small{font-size:12px!important;color:#718095!important;line-height:1.5}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile .tile-count{background:#f3f5f7;color:#53677d;border-radius:2px}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-view{border:1px solid #e1e6ec!important;border-radius:3px!important;box-shadow:0 12px 30px rgba(16,44,77,.045)!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-view-head{align-items:flex-start}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-view-head h3{font:500 25px Georgia,serif!important;color:#102f50!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-student-group{border-radius:3px!important}
body.ifpasp-portal-only #ifpaspLmsAdmin .lms-student-group summary{background:#f4f6f8!important}
body.ifpasp-portal-only #ifpaspLmsStudent{margin:0!important;padding:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important}
body.ifpasp-portal-only #ifpaspLmsStudent>.lms-intro{margin:0 0 24px!important;padding:17px 20px!important;background:#fff!important;border-left:3px solid #b99b5b!important;color:#5d6f83!important}
body.ifpasp-portal-only #ifpaspLmsStudent h2{font:500 29px Georgia,'Times New Roman',serif!important;color:#102f50!important;border-bottom:1px solid #dce3eb;padding-bottom:13px}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-card{border:1px solid #e1e7ed!important;border-radius:3px!important;background:#fff!important;box-shadow:0 8px 22px rgba(16,44,77,.04)}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-card h4{font:500 20px Georgia,serif!important;color:#173653!important}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-status{border-radius:2px!important}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-btn{border-radius:3px!important}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-progress{height:7px;border-radius:0}
body.ifpasp-portal-only #ifpaspLmsStudent .lms-progress span{background:linear-gradient(90deg,#12395f,#b99b5b)!important}
@media(max-width:760px){
 body.ifpasp-portal-only #dashboard .ifpasp-visual-hero{min-height:245px!important;padding:22px!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile{min-height:142px!important;padding:15px!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile strong{font-size:15px!important}
}
@media(max-width:420px){
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-grid{grid-template-columns:1fr 1fr!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile small{font-size:11px!important}
}
`;
document.head.append(s);}
function mount(isAdmin){admin=!!isAdmin;document.body.classList.toggle('ifpasp-admin-clean',admin);document.body.classList.toggle('ifpasp-student-clean',!admin);const view=$(admin?'adminView':'studentView');if(!view)return;const legacy=admin?['courseForm','examForm','ifpaspAdminCourses','ifpaspAdminExams']:['ifpaspStudentCourses','ifpaspStudentExams'];legacy.forEach(id=>{const n=$(id);if(n&&!n.hidden){n.hidden=true;if(admin&&n.tagName==='FORM'&&n.previousElementSibling&&!n.previousElementSibling.hidden)n.previousElementSibling.hidden=true;}});let root=$(admin?'ifpaspLmsAdmin':'ifpaspLmsStudent');if(!root)root=node('section',{id:admin?'ifpaspLmsAdmin':'ifpaspLmsStudent'});view.replaceChildren(root);root.replaceChildren();if(!admin)root.append(node('h2',{text:'Mon parcours de formation'}),node('p',{class:'lms-intro',text:'Consultez les cours et réalisez les évaluations selon le mode défini par l’administration.'}));(admin?renderAdmin(root):renderStudent(root)).catch(e=>message(root,e.message||'Chargement impossible.',true));}
async function renderAdmin(root){
 const [pr,studentResult]=await Promise.all([
  db.from('training_programs').select('*').is('archived_at',null).order('created_at',{ascending:false}),
  db.from('profiles').select('*').eq('role','student').order('last_name')
 ]);
 if(pr.error)throw pr.error;if(studentResult.error)throw studentResult.error;
 const programs=pr.data||[],students=studentResult.data||[];
 root.replaceChildren();
 const style=node('style');style.textContent=`
 body.ifpasp-admin-clean #dashboard:before,body.ifpasp-admin-clean #dashboard #welcomeName,body.ifpasp-admin-clean #dashboard #welcomeEmail,body.ifpasp-student-clean #dashboard #welcomeName,body.ifpasp-student-clean #dashboard #welcomeEmail,body.ifpasp-student-clean #dashboard .ifpasp-visual-hero{display:none!important}
body.ifpasp-admin-clean #dashboard #adminView{margin-top:0!important}
#ifpaspLmsAdmin{background:linear-gradient(145deg,#f4f7fb,#edf2f8);border:0;padding:clamp(16px,3vw,30px);border-radius:22px}
 .lms-admin-top{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;padding:8px 0 22px}
 .lms-admin-brand{display:flex;align-items:center;gap:14px}.lms-admin-mark{width:48px;height:48px;border-radius:15px;background:linear-gradient(135deg,#12395f,#287c88);color:#fff;display:grid;place-items:center;font-size:23px;box-shadow:0 8px 18px #12395f30}
 .lms-admin-top h2{margin:0;font:700 23px Georgia,serif;color:#102f50}.lms-admin-top p{margin:5px 0 0;color:#687b91;font-size:13px}
 .lms-admin-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;margin:8px 0 20px}
 .lms-admin-tile{position:relative;min-height:130px;border:1px solid #e3eaf2;border-radius:18px;background:#fff;padding:20px;text-align:left;cursor:pointer;box-shadow:0 8px 22px #18324e0b;transition:.18s}
 .lms-admin-tile:hover{transform:translateY(-3px);box-shadow:0 14px 30px #18324e18;border-color:#b7cadb}
 .lms-admin-tile .tile-icon{width:42px;height:42px;display:grid;place-items:center;border-radius:13px;color:#fff;font-size:21px;margin-bottom:14px}
 .lms-admin-tile strong{display:block;color:#173653;font-size:15px}.lms-admin-tile small{display:block;color:#718198;margin-top:5px;line-height:1.45}
 .lms-admin-tile .tile-count{position:absolute;right:17px;top:18px;font-weight:800;color:#6d8094;background:#f1f5f9;padding:5px 9px;border-radius:30px;font-size:11px}
 .tile-blue .tile-icon{background:linear-gradient(135deg,#245b91,#438bc4)}.tile-teal .tile-icon{background:linear-gradient(135deg,#087d79,#42aaa0)}.tile-violet .tile-icon{background:linear-gradient(135deg,#6250a7,#9380d5)}.tile-amber .tile-icon{background:linear-gradient(135deg,#a96b17,#d9a342)}.tile-rose .tile-icon{background:linear-gradient(135deg,#a43e62,#d66c8c)}
 .lms-admin-view{background:#fff;border:1px solid #e3eaf2;border-radius:18px;padding:clamp(14px,2.5vw,24px);box-shadow:0 10px 25px #18324e0a}
 .lms-view-head{display:flex;align-items:center;gap:12px;border-bottom:1px solid #e9eef4;padding-bottom:15px;margin-bottom:18px}
 .lms-view-head h3{margin:0;font:700 20px Georgia,serif;color:#173653}.lms-view-head p{margin:4px 0 0;color:#718198;font-size:12px}
 .lms-back{border:1px solid #dce5ee;background:#f5f8fb;color:#244b6d;border-radius:10px;padding:9px 12px;font-weight:700;cursor:pointer}
 .lms-student-group{border:1px solid #e4eaf1;border-radius:13px;margin:10px 0;overflow:hidden}.lms-student-group summary{padding:15px 17px;background:#f7f9fc;cursor:pointer;font-weight:800;color:#254762}
 .lms-student-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;border-top:1px solid #edf1f5;cursor:pointer}.lms-student-row:hover{background:#f6fafc}
 .lms-profile-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}.lms-profile-item{padding:12px;border-radius:10px;background:#f5f8fb}.lms-profile-item small{display:block;color:#7b8ba0;font-size:11px}.lms-profile-item strong{display:block;color:#23425f;font-size:13px;margin-top:4px;overflow-wrap:anywhere}
 .lms-portal-hero{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:245px;margin:0 0 24px;padding:clamp(24px,4vw,42px);border-radius:22px;color:#fff;background-size:cover;background-position:center;box-shadow:0 18px 38px rgba(15,35,60,.16)}
 .lms-portal-hero:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(9,27,49,.96),rgba(9,27,49,.78) 56%,rgba(9,27,49,.22))}
 .lms-admin-hero{background-image:url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85')}
 .lms-portal-hero-copy{max-width:690px}.lms-hero-kicker{display:inline-flex;padding:7px 11px;border:1px solid rgba(255,255,255,.3);border-radius:30px;background:rgba(255,255,255,.12);font-size:10px;font-weight:800;letter-spacing:.14em}
 .lms-portal-hero h2{margin:17px 0 10px!important;color:#fff!important;font:700 clamp(28px,4vw,43px)/1.12 Georgia,serif!important;max-width:620px}
 .lms-portal-hero p{max-width:590px;margin:0;color:rgba(255,255,255,.88);font-size:14px;line-height:1.7}
 .lms-hero-tag{display:inline-block;margin-top:18px;color:#f5d89a;font-size:11px;font-weight:800;letter-spacing:.08em}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-grid{gap:12px!important;background:transparent!important;border:0!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile{position:relative;overflow:hidden;min-height:168px!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:17px!important;box-shadow:0 10px 25px rgba(17,39,67,.08)!important;transition:transform .2s,box-shadow .2s!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:after{content:'';position:absolute;width:100px;height:100px;right:-35px;bottom:-42px;border-radius:50%;background:rgba(255,255,255,.3);pointer-events:none}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+1){background:linear-gradient(135deg,#eaf3ff,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+2){background:linear-gradient(135deg,#e5f7f3,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+3){background:linear-gradient(135deg,#f0ecff,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+4){background:linear-gradient(135deg,#fff3e4,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+5){background:linear-gradient(135deg,#ffeaf0,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+6){background:linear-gradient(135deg,#eaf4fb,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile .tile-icon{width:48px;height:48px;border-radius:15px;background:linear-gradient(135deg,#275d91,#5798cb)!important;color:#fff!important;box-shadow:0 7px 16px rgba(30,78,124,.18)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+2) .tile-icon{background:linear-gradient(135deg,#087d79,#42aaa0)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+3) .tile-icon{background:linear-gradient(135deg,#6250a7,#9380d5)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+4) .tile-icon{background:linear-gradient(135deg,#a96b17,#d9a342)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+5) .tile-icon{background:linear-gradient(135deg,#a43e62,#d66c8c)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile:nth-child(6n+6) .tile-icon{background:linear-gradient(135deg,#245b91,#438bc4)!important}
 body.ifpasp-portal-only #ifpaspLmsAdmin .lms-admin-tile strong{font-family:Inter,Arial,sans-serif!important;font-weight:800!important}
 @media(max-width:600px){.lms-portal-hero{min-height:215px;padding:22px;border-radius:16px}.lms-portal-hero h2{font-size:27px!important}.lms-portal-hero p{font-size:12px}}
 @media(max-width:600px){.lms-admin-grid{grid-template-columns:1fr 1fr;gap:10px}.lms-admin-tile{padding:14px;min-height:120px}.lms-admin-tile strong{font-size:13px}.lms-admin-view{padding:13px}.lms-student-row{align-items:flex-start;flex-direction:column}}
 `;root.append(style);
 const hero=node('section',{class:'lms-portal-hero lms-admin-hero'},[node('div',{class:'lms-portal-hero-copy'},[node('span',{class:'lms-hero-kicker',text:'IFPASP-W · ESPACE ADMINISTRATION'}),node('h2',{text:'Pilotez la vie académique avec clarté.'}),node('p',{text:'Un espace centralisé pour accompagner les étudiants, organiser les formations et suivre les évaluations.'}),node('span',{class:'lms-hero-tag',text:'Excellence · Organisation · Réussite'})])]);
 const dashboard=node('div',{class:'lms-admin-grid'});
 const view=node('section',{class:'lms-admin-view'});view.hidden=true;root.append(hero,dashboard,view);
 const menu=[
  {id:'students',icon:'♙',title:'Informations des étudiants',desc:'Dossiers classés par filière et parcours.',count:students.length,cls:'blue'},
  {id:'fees',icon:'₣',title:'Tarifs des matières',desc:'Définir les frais par matière et par filière.',count:null,cls:'teal'},
  {id:'payments',icon:'▣',title:'Paiements à valider',desc:'Consulter les justificatifs et valider les règlements.',count:null,cls:'amber'},
  {id:'subjects',icon:'▦',title:'Programmer les matières',desc:'Créer le catalogue des matières par filière.',count:null,cls:'blue'},
  {id:'programs',icon:'▤',title:'Formation',desc:'Programmer une formation ou consulter les formations programmées.',count:programs.length,cls:'teal'},
  {id:'exams',icon:'▣',title:'Examen',desc:'Programmer un examen indépendant ou consulter les examens programmés.',count:null,cls:'violet'},
  {id:'claims',icon:'✉',title:'Réclamations',desc:'Consulter et traiter les demandes des étudiants.',count:null,cls:'rose'},
  {id:'reviews',icon:'✓',title:'Copies à corriger',desc:'Évaluations nécessitant une correction manuelle.',count:null,cls:'amber'},
  {id:'transcript',icon:'▤',title:'Modèle de relevé provisoire',desc:'Configurer le document PDF remis aux étudiants.',count:null,cls:'teal'},
  {id:'diplomas',icon:'🏅',title:'Diplômes délivrés',desc:'Consulter les diplômes émis et leurs numéros uniques.',count:null,cls:'amber'}
 ];
 const goHome=()=>{view.hidden=true;dashboard.hidden=false;view.replaceChildren();};
 async function openView(id){
  dashboard.hidden=true;view.hidden=false;view.replaceChildren();
  const meta=menu.find(x=>x.id===id);
  const body=node('div');
  view.append(node('div',{class:'lms-view-head'},[
   button('← Tableau de bord',goHome,'secondary'),
   node('div',{},[node('h3',{text:meta.title}),node('p',{text:meta.desc})])
  ]),body);
  try{
   if(id==='students')await studentDirectory(body);
   if(id==='subjects')await subjectManager(body);
   if(id==='programs'||id==='exams'){
    const isExam=id==='exams',plural=isExam?'examens':'formations',workspace=node('div'),actions=node('div',{class:'lms-actions'});
    actions.append(button(isExam?'＋ Programmer un examen':'＋ Programmer une formation',async()=>{workspace.replaceChildren();await (isExam?standaloneExamManager:programManager)(workspace,'create');jumpTo(workspace);},'primary'));
    actions.append(button('Voir les '+plural+' programmés',async()=>{workspace.replaceChildren();await (isExam?examDirectory:programManager)(workspace,'list');jumpTo(workspace);},'secondary'));
    actions.append(button(isExam?'Voir les examens passés':'Voir les formations déjà faites',async()=>{workspace.replaceChildren();await (isExam?pastExamDirectory:completedProgramDirectory)(workspace);jumpTo(workspace);},'secondary'));
    actions.append(button(isExam?'Examens rendus':'Évaluations de formation',async()=>{workspace.replaceChildren();await submissionQueue(workspace,isExam?'exam':'training');jumpTo(workspace);},'secondary'));
    body.append(actions,workspace);
   }
   if(id==='fees')await subjectFeeManager(body);
   if(id==='payments')await paymentReviewManager(body);
   if(id==='claims')await claimManager(body);
   if(id==='reviews')await reviewQueue(body);
   if(id==='transcript')await transcriptTemplateManager(body);
   if(id==='diplomas')await diplomaDirectory(body);
   jumpTo(view);
  }catch(e){body.append(note(e.message||'Chargement impossible.',true));jumpTo(view);}
 }
 menu.forEach(m=>{const b=node('button',{type:'button',class:'lms-admin-tile tile-'+m.cls,onclick:()=>openView(m.id)},[
  node('span',{class:'tile-icon',text:m.icon}),
  m.count===null?null:node('span',{class:'tile-count',text:String(m.count)}),
  node('strong',{text:m.title}),node('small',{text:m.desc})
 ]);dashboard.append(b);});

 async function subjectFeeManager(host){
  host.replaceChildren();
  const catalog=[
   'Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité','Pharmacie et services de santé',
   'Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques',
   'Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise',
   'Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle'
  ];
  const [sr,fr,er,or,pr,cr]=await Promise.all([
   db.from('training_subjects').select('id,name,filiere,semester_number').eq('is_active',true).order('filiere').order('semester_number').order('name'),
   db.from('ifpasp_subject_fees').select('subject_id,amount_xof'),
   db.from('ifpasp_enrollment_fees').select('filiere,amount_xof'),
   db.from('ifpasp_other_fees').select('id,filiere,label,amount_xof,sort_order,is_active').eq('is_active',true).order('sort_order').order('created_at'),
   db.from('profiles').select('filiere').eq('role','student'),
   db.from('filiere_curricula').select('filiere,semester_count').order('filiere')
  ]);
  for(const r of [sr,fr,er,or,pr,cr])if(r.error)throw r.error;
  const subjects=sr.data||[],fees=new Map((fr.data||[]).map(x=>[x.subject_id,Number(x.amount_xof)])),enrollmentFees=new Map((er.data||[]).map(x=>[x.filiere,Number(x.amount_xof)])),curricula=new Map((cr.data||[]).map(x=>[x.filiere,Number(x.semester_count)])),otherFees=or.data||[];
  const tracks=[...new Set([...catalog,...(pr.data||[]).map(x=>x.filiere),...subjects.map(x=>x.filiere),...(cr.data||[]).map(x=>x.filiere)])].filter(Boolean).sort((a,b)=>a.localeCompare(b,'fr'));
  host.append(node('p',{class:'lms-intro',text:'Toutes les filières de l’Institut sont affichées. La configuration financière s’ouvre uniquement lorsque le programme de matières est complet pour chaque semestre.'}));
  const chooser=node('section',{class:'lms-fee-track-grid'}),workspace=node('section',{class:'lms-fee-workspace'});workspace.hidden=true;
  const style=node('style');style.textContent='.lms-fee-track-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:13px;margin:18px 0}.lms-fee-track{display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;padding:18px;border:1px solid #dce6ef;border-radius:14px;background:linear-gradient(135deg,#edf5ff,#fff);color:#173a5c;cursor:pointer;font-weight:800;min-height:76px;box-shadow:0 7px 18px #18324e0a}.lms-fee-track:nth-child(3n+2){background:linear-gradient(135deg,#e9f7f3,#fff)}.lms-fee-track:nth-child(3n){background:linear-gradient(135deg,#f2edff,#fff)}.lms-fee-track:hover{border-color:#8caac5;transform:translateY(-2px)}.lms-fee-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.lms-fee-tabs button{border:1px solid #d8e2ec;border-radius:8px;padding:10px 14px;background:#f4f7fa;color:#244764;font-weight:800;cursor:pointer}.lms-fee-tabs button[aria-pressed=true]{background:#12395f;color:#fff;border-color:#12395f}.lms-fee-workspace{padding:18px;border:1px solid #e1e8ef;border-radius:14px;background:#fbfcfe}.lms-fee-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(130px,190px) auto;gap:12px;align-items:end;margin:10px 0}.lms-fee-row .lms-field{margin:0}@media(max-width:560px){.lms-fee-track-grid{grid-template-columns:1fr 1fr;gap:9px}.lms-fee-track{padding:13px;font-size:12px;min-height:70px}.lms-fee-row{grid-template-columns:1fr 1fr}.lms-fee-row button{grid-column:1/-1}}';
  const heading=node('h4',{text:'Choisir une filière'});host.append(style,heading,chooser,workspace);
  const openTrack=track=>{
   const items=subjects.filter(x=>x.filiere===track||!x.filiere),semCount=curricula.get(track)||curricula.get('__all__')||0,semesters=[...new Set(items.map(x=>Number(x.semester_number)))].sort((a,b)=>a-b),missingSemesters=semCount?Array.from({length:semCount},(_,i)=>i+1).filter(n=>!semesters.includes(n)):[],aligned=semCount>0&&items.length>0&&missingSemesters.length===0;
   chooser.hidden=true;heading.hidden=true;workspace.hidden=false;workspace.replaceChildren();
   workspace.append(button('← Retour aux filières',()=>{workspace.hidden=true;chooser.hidden=false;heading.hidden=false;jumpTo(heading);},'secondary'),node('h3',{text:track}),node('p',{class:'lms-intro',text:items.length+' matière(s) active(s) · '+(semCount||'Nombre de')+' semestre(s) programmé(s)'}));
   const tabs=node('div',{class:'lms-fee-tabs','aria-label':'Catégories de tarifs'}),content=node('div');workspace.append(tabs,content);
   const show=id=>{content.replaceChildren();tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute('data-category')===id)));if(!aligned){content.append(note(!semCount?'Le nombre de semestres n’est pas encore défini pour cette filière.':!items.length?'Aucune matière n’est encore programmée pour cette filière.':'La programmation n’est pas encore complète : ajoutez au moins une matière dans chaque semestre ('+missingSemesters.map(n=>'S'+n).join(', ')+'). Les tarifs et paiements restent verrouillés jusque-là.',true));if(items.length){const list=node('div',{class:'lms-card'});list.append(node('strong',{text:'Matières déjà programmées'}));items.forEach(x=>list.append(node('p',{class:'lms-meta',text:'Semestre '+x.semester_number+' · '+x.name})));content.append(list);}return;}if(id==='subjects')renderSubjects();else if(id==='enrollment')renderEnrollment();else renderOther();};
   [['subjects','Matières'],['enrollment','Frais d’inscription'],['other','Autres frais']].forEach(([id,label])=>tabs.append(node('button',{type:'button',text:label,'data-category':id,'aria-pressed':id==='subjects'?'true':'false',onclick:()=>show(id)})));
   function renderSubjects(){
    content.append(node('h4',{text:'Tarification des matières'}),node('p',{class:'lms-intro',text:items.length+' matière(s) à tarifer dans cette filière.'}));
    for(const sub of items){
     const row=node('div',{class:'lms-fee-row lms-card'}),amount=input('number','Montant en FCFA',fees.has(sub.id)?String(fees.get(sub.id)):'');amount.min='0';amount.step='1';amount.required=true;
     const save=button('Enregistrer',async()=>{const n=Number(amount.value);if(!Number.isSafeInteger(n)||n<0)return message(row,'Montant invalide.',true);save.disabled=true;try{const me=await db.auth.getUser(),q=await db.from('ifpasp_subject_fees').upsert({subject_id:sub.id,amount_xof:n,updated_at:new Date().toISOString(),updated_by:me.data?.user?.id},{onConflict:'subject_id'});if(q.error)throw q.error;fees.set(sub.id,n);message(row,'Tarif enregistré.');}catch(e){message(row,e.message,true);}finally{save.disabled=false;}});
     row.append(node('div',{},[node('strong',{text:sub.name}),node('p',{class:'lms-meta',text:'Semestre '+sub.semester_number})]),field('Frais (FCFA)',amount),save);content.append(row);
    }
   }
   function renderEnrollment(){
    content.append(node('h4',{text:'Frais d’inscription'}),node('p',{class:'lms-intro',text:'Montant appliqué une seule fois à chaque étudiant inscrit dans cette filière.'}));
    const row=node('div',{class:'lms-fee-row lms-card'}),amount=input('number','Frais d’inscription (FCFA)',enrollmentFees.has(track)?String(enrollmentFees.get(track)):'');amount.min='0';amount.step='1';amount.required=true;
    const save=button('Enregistrer',async()=>{const n=Number(amount.value);if(!Number.isSafeInteger(n)||n<0)return message(row,'Montant invalide.',true);save.disabled=true;try{const me=await db.auth.getUser(),q=await db.from('ifpasp_enrollment_fees').upsert({filiere:track,amount_xof:n,updated_at:new Date().toISOString(),updated_by:me.data?.user?.id},{onConflict:'filiere'});if(q.error)throw q.error;enrollmentFees.set(track,n);message(row,'Frais d’inscription enregistrés.');}catch(e){message(row,e.message,true);}finally{save.disabled=false;}});
    row.append(field('Montant (FCFA)',amount),save);content.append(row);
   }
   function renderOther(){
    content.append(node('h4',{text:'Autres frais de paiement'}),node('p',{class:'lms-intro',text:'Ajoutez autant de frais que nécessaire. Chaque ligne comporte un motif et un montant.'}));
    const list=node('div');const current=()=>otherFees.filter(x=>x.filiere===track&&x.is_active);
    const draw=()=>{list.replaceChildren();const rows=current();if(!rows.length)list.append(note('Aucun frais supplémentaire pour cette filière.'));rows.forEach(item=>{const row=node('div',{class:'lms-fee-row lms-card'}),label=input('text','Motif du frais',item.label),amount=input('number','Montant en FCFA',String(item.amount_xof));amount.min='0';amount.step='1';amount.required=true;label.required=true;const save=button('Enregistrer',async()=>{const n=Number(amount.value);if(label.value.trim().length<2||!Number.isSafeInteger(n)||n<0)return message(row,'Précisez un motif et un montant valide.',true);save.disabled=true;try{const me=await db.auth.getUser(),q=await db.from('ifpasp_other_fees').update({label:label.value.trim(),amount_xof:n,updated_at:new Date().toISOString(),updated_by:me.data?.user?.id}).eq('id',item.id);if(q.error)throw q.error;item.label=label.value.trim();item.amount_xof=n;message(row,'Frais enregistré.');}catch(e){message(row,e.message,true);}finally{save.disabled=false;}}),remove=button('Supprimer',async()=>{if(!confirm('Supprimer ce frais supplémentaire ?'))return;remove.disabled=true;try{const q=await db.from('ifpasp_other_fees').delete().eq('id',item.id);if(q.error)throw q.error;otherFees.splice(otherFees.findIndex(x=>x.id===item.id),1);draw();}catch(e){message(row,e.message,true);}finally{remove.disabled=false;}},'danger');row.append(field('Motif',label),field('Montant (FCFA)',amount),save,remove);list.append(row);});};
    const addForm=node('div',{class:'lms-card'}),newLabel=input('text','Motif du frais supplémentaire'),newAmount=input('number','Montant en FCFA');newAmount.min='0';newAmount.step='1';
    const add=button('+ Ajouter un frais',async()=>{const n=Number(newAmount.value);if(newLabel.value.trim().length<2||newAmount.value===''||!Number.isSafeInteger(n)||n<0)return message(addForm,'Renseignez le motif et un montant valide.',true);add.disabled=true;try{const me=await db.auth.getUser(),q=await db.from('ifpasp_other_fees').insert({filiere:track,label:newLabel.value.trim(),amount_xof:n,sort_order:current().length,updated_by:me.data?.user?.id}).select('id,filiere,label,amount_xof,sort_order,is_active').single();if(q.error)throw q.error;otherFees.push(q.data);newLabel.value='';newAmount.value='';draw();message(addForm,'Frais supplémentaire ajouté.');}catch(e){message(addForm,e.message,true);}finally{add.disabled=false;}});
    addForm.append(field('Motif',newLabel),field('Montant (FCFA)',newAmount),add);content.append(addForm,list);draw();
   }
   show('subjects');jumpTo(workspace);
  };
  tracks.forEach(track=>{const count=subjects.filter(x=>x.filiere===track||!x.filiere).length;chooser.append(node('button',{type:'button',class:'lms-fee-track',onclick:()=>openTrack(track)},[node('span',{text:track}),node('span',{text:count+' matière(s) →',style:'font-size:11px;color:#657b91;white-space:nowrap'})]));});
  host.append(note('Aucun frais ne peut être configuré tant que la programmation des matières de la filière n’est pas complète. Le montant total sera calculé automatiquement pour chaque étudiant.'));
 }
 async function paymentReviewManager(host){
  host.replaceChildren();const r=await db.from('ifpasp_payment_submissions').select('*').order('submitted_at',{ascending:false});if(r.error)throw r.error;const rows=r.data||[];if(!rows.length){host.append(note('Aucun paiement soumis.'));return;}
  const ids=[...new Set(rows.map(x=>x.student_id))],pr=await db.from('profiles').select('id,last_name,first_names,email,filiere').in('id',ids);if(pr.error)throw pr.error;const people=new Map((pr.data||[]).map(x=>[x.id,x]));
  for(const pay of rows){const p=people.get(pay.student_id)||{},card=node('article',{class:'lms-card'}),name=[p.first_names,p.last_name].filter(Boolean).join(' ')||p.email||'Étudiant';
   card.append(node('div',{style:'display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap'},[node('h4',{text:name}),node('span',{class:'lms-status'+(pay.status==='approved'?' good':''),text:({pending:'En attente',approved:'Validé',rejected:'Rejeté'})[pay.status]||pay.status})]));
   card.append(node('p',{class:'lms-meta',text:(p.filiere||pay.filiere)+' · '+pay.subject_count+' matière(s) · '+Number(pay.amount_total_xof).toLocaleString('fr-FR')+' FCFA · '+new Date(pay.submitted_at).toLocaleString('fr-FR')}));
   const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(pay.proof_path,3600);if(!signed.error){card.append(node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Ouvrir le justificatif'}));if(!/\.pdf$/i.test(pay.proof_path))card.append(node('img',{src:signed.data.signedUrl,alt:'Justificatif de paiement',style:'display:block;max-width:100%;max-height:320px;object-fit:contain;margin-top:10px'}));}
   const detail=node('details',{class:'lms-panel'});detail.append(node('summary',{text:'Détail des frais'}));(Array.isArray(pay.subject_snapshot)?pay.subject_snapshot:[]).forEach(x=>detail.append(node('p',{class:'lms-meta',text:(x.kind==='enrollment'?'Frais d’inscription':x.kind==='other_fee'?x.name:'Semestre '+x.semester+' · '+x.name)+' · '+Number(x.amount_xof).toLocaleString('fr-FR')+' FCFA'})));card.append(detail);
   if(pay.status==='pending'){const reason=input('text','Motif du rejet (facultatif)'),actions=node('div',{class:'lms-actions'});
    actions.append(button('Valider le paiement',async()=>{const me=await db.auth.getUser(),u=await db.from('ifpasp_payment_submissions').update({status:'approved',reviewed_by:me.data?.user?.id}).eq('id',pay.id).eq('status','pending');if(u.error)return message(card,u.error.message,true);await paymentReviewManager(host);}));
    actions.append(field('Motif du rejet',reason),button('Rejeter',async()=>{const me=await db.auth.getUser(),u=await db.from('ifpasp_payment_submissions').update({status:'rejected',rejection_reason:reason.value.trim()||null,reviewed_by:me.data?.user?.id}).eq('id',pay.id).eq('status','pending');if(u.error)return message(card,u.error.message,true);await paymentReviewManager(host);},'danger'));card.append(actions);
   }else if(pay.status==='approved')card.append(note('Reçu : '+pay.receipt_number+' · validation : '+(pay.reviewed_at?new Date(pay.reviewed_at).toLocaleString('fr-FR'):'—')));else if(pay.rejection_reason)card.append(note('Motif : '+pay.rejection_reason,true));host.append(card);
  }
 }
 async function diplomaDirectory(host){
  host.replaceChildren();
  const result=await db.from('student_diplomas').select('certificate_number,issued_at,profiles(first_names,last_name,email),training_programs(title,domain)').order('issued_at',{ascending:false});
  if(result.error)throw result.error;
  if(!result.data?.length){host.append(note('Aucun diplôme n’a encore été délivré.'));return;}
  const wrap=node('div',{class:'lms-table-wrap'}),table=node('table',{class:'lms-admin-table'}),head=node('tr');
  ['Numéro unique','Étudiant','Formation','Date de délivrance','Vérification'].forEach(x=>head.append(node('th',{text:x})));
  const thead=node('thead');thead.append(head);table.append(thead);const body=node('tbody');
  for(const item of result.data){
   const tr=node('tr'),name=[item.profiles?.first_names,item.profiles?.last_name].filter(Boolean).join(' ')||item.profiles?.email||'Étudiant';
   tr.append(node('td',{text:item.certificate_number}),node('td',{text:name}),node('td',{text:item.training_programs?.title||'Formation'}),node('td',{text:new Date(item.issued_at).toLocaleDateString('fr-FR')}));
   const verify=node('td');verify.append(node('a',{href:location.origin+'/?verifier-diplome='+encodeURIComponent(item.certificate_number),target:'_blank',rel:'noopener noreferrer',text:'Vérifier'}),button('PDF à imprimer',()=>downloadIssuedProgramDiploma({title:item.training_programs?.title||'Formation',domain:item.training_programs?.domain||'Formation professionnelle'},{certificate_number:item.certificate_number,issued_at:item.issued_at},name).catch(e=>message(host,e.message,true)),'secondary'));tr.append(verify);body.append(tr);
  }
  table.append(body);wrap.append(table);host.append(wrap,note('Les demandes de remise physique sont reçues et traitées dans la rubrique « Réclamations ».'));
 }
 async function transcriptTemplateManager(host){
  host.replaceChildren();
  const id='00000000-0000-4000-8000-000000000001';
  const current=await db.from('transcript_templates').select('template_image_path').eq('id',id).maybeSingle();if(current.error)throw current.error;
  const form=node('form',{class:'lms-panel'}),upload=node('input',{type:'file',accept:'image/png,image/jpeg,.png,.jpg,.jpeg'}),preview=node('div',{class:'lms-card'});
  if(current.data?.template_image_path){const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(current.data.template_image_path,3600);if(!signed.error)preview.append(node('img',{src:signed.data.signedUrl,alt:'Modèle actuel du relevé',style:'display:block;width:100%;max-height:620px;object-fit:contain;border:1px solid #dce4ed;border-radius:8px'}));}
  else preview.append(note('Aucun modèle image n’est encore enregistré.'));
  form.append(node('h4',{text:'Modèle image du relevé provisoire'}),node('p',{class:'lms-intro',text:'Téléversez une image PNG ou JPG du modèle officiel. Elle servira de fond au relevé PDF de chaque étudiant ; les informations scolaires et les notes seront ajoutées automatiquement.'}),field('Choisir l’image du modèle (PNG ou JPG)',upload,true),preview);
  form.append(button('Enregistrer le modèle image',async()=>{
   const file=upload.files?.[0];if(!file)return message(form,'Sélectionnez d’abord une image du modèle.',true);
   if(!['image/png','image/jpeg'].includes(file.type))return message(form,'Format accepté : PNG ou JPG uniquement.',true);
   if(file.size>10*1024*1024)return message(form,'L’image dépasse la limite de 10 Mo.',true);
   const user=await db.auth.getUser();if(user.error||!user.data.user)throw Error('Session administrateur introuvable.');
   const path='transcript-template/model-image.'+(file.type==='image/png'?'png':'jpg');
   const uploaded=await db.storage.from('ifpasp-student-work').upload(path,file,{contentType:file.type,upsert:true});if(uploaded.error)return message(form,uploaded.error.message,true);
   const saved=await db.from('transcript_templates').upsert({id,template_image_path:path,updated_by:user.data.user.id,updated_at:new Date().toISOString()},{onConflict:'id'});if(saved.error)return message(form,saved.error.message,true);
   message(form,'Modèle image enregistré. Il sera utilisé pour les prochains relevés.');
   const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(path,3600);if(!signed.error)preview.replaceChildren(node('img',{src:signed.data.signedUrl,alt:'Modèle du relevé enregistré',style:'display:block;width:100%;max-height:620px;object-fit:contain;border:1px solid #dce4ed;border-radius:8px'}));
  },'primary'));
  host.append(form);
 }
 async function submissionQueue(host,kind){
  host.replaceChildren();
  const isExam=kind==='exam';
  const [paperResult,manualResult]=await Promise.all([
   db.from('paper_exam_attempts').select('*').in('status',['pending_review','passed','failed']).not(isExam?'final_exam_id':'session_id','is',null).order('submitted_at',{ascending:true}),
   db.from(isExam?'final_exam_attempts':'training_attempts').select('*').in('status',['pending_review','passed','failed']).order('submitted_at',{ascending:true})
  ]);
  if(paperResult.error||manualResult.error)throw (paperResult.error||manualResult.error);
  const all=[...(paperResult.data||[]).map(x=>({...x,kind:'paper'})),...(manualResult.data||[]).map(x=>({...x,kind:'manual'}))];
  const ids=[...new Set(all.map(x=>x.student_id))],profiles=await db.from('profiles').select('id,last_name,first_names,email,filiere,parcours').eq('role','student');
  if(profiles.error)throw profiles.error;
  const byId=new Map((profiles.data||[]).map(x=>[x.id,x]));
  const groups=new Map();
  const catalog=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle','Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité'];
  [...catalog,...(profiles.data||[]).map(x=>x.filiere).filter(Boolean)].forEach(t=>{if(!groups.has(t))groups.set(t,new Map());});
  for(const item of all){const profile=byId.get(item.student_id)||{},track=profile.filiere||'Filière non renseignée';if(!groups.has(track))groups.set(track,new Map());const studentsMap=groups.get(track);if(!studentsMap.has(item.student_id))studentsMap.set(item.student_id,{profile,items:[]});studentsMap.get(item.student_id).items.push(item);}
  for(const [track,studentMap] of [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0],'fr'))){
   const total=[...studentMap.values()].reduce((n,x)=>n+x.items.length,0);
   const group=node('details',{class:'lms-panel'});group.addEventListener('toggle',()=>{if(group.open)jumpTo(group);});
   group.append(node('summary',{text:track+' · '+total+' copie(s) rendue(s) · '+studentMap.size+' étudiant(s)'}));
   if(!studentMap.size){group.append(note('Aucune copie rendue dans cette filière.'));host.append(group);continue;}
   for(const [studentId,entry] of [...studentMap.entries()].sort((a,b)=>(a[1].profile.last_name||'').localeCompare(b[1].profile.last_name||'','fr'))){
    const who=[entry.profile.first_names,entry.profile.last_name].filter(Boolean).join(' ')||entry.profile.email||studentId;
    const studentDetails=node('details',{class:'lms-student-group'});studentDetails.addEventListener('toggle',()=>{if(studentDetails.open)jumpTo(studentDetails);});
    studentDetails.append(node('summary',{text:who+' · '+entry.items.length+' copie(s)'}));
    for(const item of entry.items){
     const parent=isExam?await db.from('final_exams').select('id,title,exam_type').eq('id',item.final_exam_id).maybeSingle():await db.from('training_sessions').select('title,order_index').eq('id',item.session_id).maybeSingle();
     const card=node('article',{class:'lms-card'});
     card.append(node('h4',{text:parent.data?.title||'Épreuve'}),node('p',{class:'lms-meta',text:(entry.profile.parcours||'')+' · Rendu le '+new Date(item.submitted_at).toLocaleString('fr-FR')+' · '+(item.status==='pending_review'?'À corriger':'Corrigée')}));
     let linkedSubjects=[];
     if(isExam&&parent.data?.exam_type==='semester_end'){
      const sr=await db.from('final_exam_subjects').select('subject_id,min_score,training_subjects(name)').eq('final_exam_id',item.final_exam_id);
      if(sr.error)throw sr.error;linkedSubjects=(sr.data||[]).map(x=>({id:x.subject_id,name:x.training_subjects?.name||'Matière',min_score:Number(x.min_score)}));
     }
     if(item.kind==='paper'){
      if(item.answers&&Object.keys(item.answers).length){const aq=await db.from('final_exam_questions').select('id,prompt').eq('final_exam_id',item.final_exam_id).order('order_index');if(!aq.error)for(const q of aq.data||[]){const val=item.answers[q.id];if(val!==undefined)card.append(node('p',{text:q.prompt+' : '+(Array.isArray(val)?val.join(', '):String(val))}));}}
      if(item.submission_path){
       const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(item.submission_path,3600);
       if(signed.error)card.append(note('PDF inaccessible : '+signed.error.message,true));
       else card.append(node('p',{},node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Ouvrir / télécharger la copie PDF ↗'})));
      }
     }else{
      const table=isExam?'final_exam_questions':'training_questions',fk=isExam?'final_exam_id':'session_id';
      const qs=await db.from(table).select('id,prompt,question_type,points').eq(fk,isExam?item.final_exam_id:item.session_id).in('question_type',['short_answer','file_upload']);
      if(qs.error)throw qs.error;
      for(const q of qs.data){
       const val=String(item.answers?.[q.id]??'');card.append(node('p',{text:q.prompt}));
       if(val.startsWith('storage:')){const bits=val.split(':');const signed=await db.storage.from(bits[1]).createSignedUrl(bits.slice(2).join(':'),3600);if(signed.error)card.append(note('Fichier inaccessible : '+signed.error.message,true));else card.append(node('p',{},node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Ouvrir / télécharger la copie ↗'})));}
       else card.append(node('p',{class:'lms-meta',text:'Réponse : '+(Array.isArray(item.answers?.[q.id])?item.answers[q.id].join(', '):val)}));
      }
     }
     if(item.status==='pending_review'){
      if(linkedSubjects.length){
       const grades=linkedSubjects.map(sub=>{const g=input('number','Note /20','0');g.min='0';g.max='20';g.step='.25';return {subject_id:sub.id,control:g,subject:sub};});
       grades.forEach(g=>card.append(field(g.subject.name+' — note /20 (minimum '+g.subject.min_score+')',g.control)));
       card.append(button('Enregistrer les notes de toutes les matières',async()=>{
        const payload=grades.map(g=>({subject_id:g.subject_id,score:Number(g.control.value)}));
        if(payload.some(x=>!Number.isFinite(x.score)||x.score<0||x.score>20))return message(card,'Chaque note doit être comprise entre 0 et 20.',true);
        const reviewed=await db.rpc('review_semester_exam_attempt',{p_attempt_id:item.id,p_subject_scores:payload,p_paper:item.kind==='paper'});
        if(reviewed.error)message(card,reviewed.error.message,true);else{message(card,'Notes enregistrées. Moyenne : '+reviewed.data.score+'/20. '+(reviewed.data.passed?'Toutes les matières sont validées.':'Au moins une matière reste non validée.'));await submissionQueue(host,kind);}
       },'primary'));
      }else{
       const grade=input('number','Note définitive sur 20','0');grade.min='0';grade.max='20';grade.step='.25';card.append(field('Donner la note définitive',grade),note('Donner la note à l’étudiant après vérification de sa copie.'));
       card.append(button('Donner la note à l’étudiant',async()=>{
        const fn=item.kind==='paper'?'review_paper_exam_attempt':(isExam?'review_final_exam_attempt_score':'review_training_attempt_score');
        const args=item.kind==='paper'?{p_attempt_id:item.id,p_score:Number(grade.value)}:{p_attempt_id:item.id,p_score:Number(grade.value)};
        const reviewed=await db.rpc(fn,args);if(reviewed.error)message(card,reviewed.error.message,true);else{message(card,'Note définitive : '+reviewed.data.score+'/20 — '+(reviewed.data.passed?'validé':'non validé'));await submissionQueue(host,kind);}
       },'primary'));
      }
     }else{
      card.append(note('Copie corrigée · '+(item.score??'—')+'/20 · '+(item.status==='passed'||item.passed?'Validée':'Non validée')));
      if(linkedSubjects.length){const scores=item.subject_scores||{};linkedSubjects.forEach(sub=>{const mark=scores[sub.id];card.append(note(sub.name+' : '+(mark?.score??'—')+'/20 — '+(mark?.passed?'validée':'non validée')));});}
     }
     studentDetails.append(card);
    }
    group.append(studentDetails);
   }
   host.append(group);
  }
}
 async function studentDirectory(host){
  const r=await db.from('profiles').select('*').eq('role','student').order('filiere').order('last_name');
  if(r.error)throw r.error;const list=r.data||[];
  if(!list.length){host.append(note('Aucun étudiant inscrit.'));return;}
  const groups=new Map();list.forEach(x=>{const k=x.filiere||'Filière non renseignée';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);});
  const directory=node('div');
  const detail=node('div');detail.hidden=true;
  const showStudent=x=>{
   directory.hidden=true;detail.hidden=false;detail.replaceChildren(button('← Retour à la liste des filières',()=>{detail.hidden=true;directory.hidden=false;jumpTo(directory);},'secondary'));
   detail.append(node('h4',{text:[x.first_names,x.last_name].filter(Boolean).join(' ')||'Étudiant'}),node('p',{class:'lms-meta',text:x.email||'Adresse e-mail non renseignée'}));
   const fields=[['Nom',x.last_name],['Prénoms',x.first_names],['E-mail',x.email],['Téléphone',x.phone],['WhatsApp',x.whatsapp],['Date de naissance',x.birth_date],['Lieu de naissance',x.birth_place],['Genre',x.gender],['Nationalité',x.nationality],['Adresse',x.address],['Filière',x.filiere],['Parcours',x.parcours],['Niveau',x.study_level],['Année académique',x.academic_year],['Dernier diplôme',x.last_diploma],['Année du diplôme',x.diploma_year],['Établissement fréquenté',x.previous_establishment],['Situation matrimoniale',x.marital_status],['Personne à contacter en urgence',x.emergency_contact_name],['Téléphone urgence',x.emergency_contact_phone],['Profession actuelle',x.current_profession],['Employeur',x.employer],['Situation professionnelle',x.current_situation],['Spécialité choisie',x.selected_specialty],['Objectif professionnel',x.career_objective],['Format de formation',x.training_format],['Modalité pédagogique',x.teaching_mode],['Horaire souhaité',x.preferred_schedule],['Module à la carte',x.custom_module],['Durée souhaitée',x.desired_duration],['Nombre d’heures',x.desired_hours],['Statut d’inscription',x.enrollment_status],['Date d’inscription',x.created_at?new Date(x.created_at).toLocaleDateString('fr-FR'):null]];
   const grid=node('div',{class:'lms-profile-grid'});fields.filter(z=>z[1]!==null&&z[1]!==undefined&&String(z[1]).trim()!=='').forEach(z=>grid.append(node('div',{class:'lms-profile-item'},[node('small',{text:z[0]}),node('strong',{text:String(z[1])})])));detail.append(grid);
   const enrollmentStatus=note(x.enrollment_status==='validated'?'Inscription validée.':'Inscription en attente de validation.');
   detail.append(enrollmentStatus);
   if(x.enrollment_status!=='validated'){
    const approve=button('Valider le dossier d’inscription',async()=>{
     approve.disabled=true;
     try{
      const {error}=await db.from('profiles').update({enrollment_status:'validated'}).eq('id',x.id);
      if(error)throw error;
      x.enrollment_status='validated';
      enrollmentStatus.textContent='Inscription validée. L’étudiant peut maintenant se connecter.';
      approve.remove();
     }catch(error){approve.disabled=false;message(detail,error.message||'Validation impossible.',true);}
    });
    detail.append(approve);
   }
   jumpTo(detail);
  };
  [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0],'fr')).forEach(([f,arr])=>{
   const d=node('details',{class:'lms-student-group'});d.addEventListener('toggle',()=>{if(d.open)jumpTo(d);});d.append(node('summary',{text:f+' · '+arr.length+' étudiant(s)'}));
   arr.forEach(x=>{const row=node('div',{class:'lms-student-row',onclick:()=>showStudent(x)},[node('strong',{text:[x.last_name,x.first_names].filter(Boolean).join(' ')||'Nom non renseigné'}),node('span',{class:'lms-meta',text:(x.parcours||'Parcours non renseigné')+' · '+(x.email||'Sans e-mail')})]);d.append(row);});directory.append(d);
  });
  host.append(directory,detail);
 }
 async function subjectManager(host){
  host.replaceChildren();
  const catalog=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle','Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité'];
  const tracks=[...new Set([...catalog,...students.map(s=>s.filiere).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'fr'));
  const [curriculaResult,list]=await Promise.all([db.from('filiere_curricula').select('*'),db.from('training_subjects').select('*').order('filiere').order('semester_number').order('name')]);
  if(curriculaResult.error)throw curriculaResult.error;if(list.error)throw list.error;
  const curricula=new Map((curriculaResult.data||[]).map(x=>[x.filiere,x.semester_count]));
  const form=node('form',{class:'lms-panel lms-grid'});
  const filiere=select([{value:'__all__',label:'Matières communes à toutes les filières'},...tracks.map(x=>({value:x,label:x}))],'Choisir la filière');
  const semesters=input('number','Nombre de semestres pour cette filière','2');semesters.min='1';semesters.max='20';semesters.step='1';semesters.required=true;
  const blocks=node('div',{class:'lms-grid'}),generate=button('Préparer les matières par semestre',()=>{
   blocks.replaceChildren();
   const n=Math.max(1,Math.min(20,Number(semesters.value)||1));
   for(let sem=1;sem<=n;sem++){
    const group=node('section',{class:'lms-card'}),count=input('number','Nombre de matières du semestre '+sem,'1');count.min='0';count.max='100';count.step='1';
    const names=node('div',{class:'lms-grid'}),make=button('Préparer les noms des matières',()=>{
     names.replaceChildren();const total=Math.max(0,Math.min(100,Number(count.value)||0));
     for(let i=1;i<=total;i++){const f=input('text','Nom de la matière '+i+' — Semestre '+sem);f.required=true;f.dataset.subject='1';names.append(field('Matière '+i,f));}
    },'secondary');
    count.addEventListener('change',()=>make.click());
    group.append(node('h4',{text:'Semestre '+sem}),field('Nombre de matières',count),make,names);blocks.append(group);make.click();
   }
  });
  filiere.addEventListener('change',()=>{semesters.value=String(curricula.get(filiere.value)||curricula.get('__all__')||2);generate.click();});
  semesters.value=String(curricula.get('__all__')||2);
  const save=node('button',{type:'submit',class:'lms-btn primary',text:'Enregistrer le programme semestriel et les matières'});
  form.append(field('Filière',filiere),field('Nombre de semestres',semesters),generate,blocks,save);host.append(form);generate.click();
  form.addEventListener('submit',async e=>{
   e.preventDefault();save.disabled=true;
   try{
    const n=Math.max(1,Math.min(20,Number(semesters.value)||1)),f=filiere.value==='__all__'?'__all__':filiere.value;
    const rows=[];
    for(let sem=1;sem<=n;sem++){
     const group=blocks.children[sem-1],inputs=[...(group?.querySelectorAll('[data-subject]')||[])];
     if(inputs.some(x=>!x.value.trim()))throw Error('Renseignez tous les noms des matières du semestre '+sem+'.');
     inputs.forEach(x=>rows.push({name:x.value.trim(),filiere:f==='__all__'?null:f,semester_number:sem,is_active:true}));
    }
    const config=await db.from('filiere_curricula').upsert({filiere:f,semester_count:n,updated_at:new Date().toISOString()},{onConflict:'filiere'});
    if(config.error)throw config.error;
    if(rows.length){const ins=await db.from('training_subjects').insert(rows);if(ins.error)throw ins.error;}
    message(form,rows.length+' matière(s) répartie(s) sur '+n+' semestre(s) enregistrée(s).');
    await subjectManager(host);
   }catch(err){message(form,err.message,true);}finally{save.disabled=false;}
  });
  const edit=node('section');edit.append(node('h3',{text:'Matières existantes — modification à tout moment'}));
  const grouped=new Map();(list.data||[]).forEach(x=>{const k=(x.filiere||'__all__')+'|'+(x.semester_number||1);if(!grouped.has(k))grouped.set(k,[]);grouped.get(k).push(x);});
  for(const [key,arr] of grouped){
   const [track,sem]=key.split('|'),box=node('details',{class:'lms-panel'});box.append(node('summary',{text:(track==='__all__'?'Matières communes':track)+' · Semestre '+sem+' · '+arr.length+' matière(s)'}));
   for(const x of arr){
    const row=node('div',{class:'lms-grid lms-card'}),name=input('text','Nom de la matière',x.name),semSelect=select(Array.from({length:Math.max(1,curricula.get(track)||curricula.get('__all__')||Number(sem))},(_,i)=>({value:String(i+1),label:'Semestre '+(i+1)})),'Semestre');semSelect.value=String(x.semester_number||1);
    row.append(field('Intitulé',name),field('Semestre',semSelect));
    row.append(button('Enregistrer la modification',async()=>{const u=await db.from('training_subjects').update({name:name.value.trim(),semester_number:Number(semSelect.value)}).eq('id',x.id);if(u.error)message(row,u.error.message,true);else subjectManager(host);},'secondary'));
    row.append(button('Supprimer',async()=>{const used=await db.from('training_programs').select('id',{count:'exact',head:true}).eq('subject_id',x.id);if(used.error)throw used.error;if(used.count)throw Error('Cette matière est déjà liée à une formation.');const del=await db.from('training_subjects').delete().eq('id',x.id);if(del.error)message(row,del.error.message,true);else subjectManager(host);},'danger'));
    box.append(row);
   }
   edit.append(box);
  }
  if(!(list.data||[]).length)edit.append(note('Aucune matière enregistrée pour le moment.'));
  host.append(edit);
 }
 async function programManager(host,viewMode='all'){
  const [sr,pr]=await Promise.all([db.from('training_subjects').select('*').order('filiere').order('name'),db.from('training_programs').select('*').is('archived_at',null).order('created_at',{ascending:false})]);
  if(sr.error)throw sr.error;if(pr.error)throw pr.error;
  const subjects=sr.data||[],programList=pr.data||[];const catalog=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle','Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité'];const tracks=[...new Set([...catalog,...students.map(s=>s.filiere).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'fr'));
  if(viewMode!=='list'){
   const create=node('details',{class:'lms-panel lms-create',open:viewMode==='create'}),summary=node('summary',{text:'＋ Programmer une formation'}),form=node('form',{class:'lms-grid'});
   const filiere=select([{value:'__all__',label:'Toutes les filières — matières communes'},...tracks.map(x=>({value:x,label:x}))],'Choisir une filière');
   const subject=select([],'Choisir une matière'),title=input('text','Intitulé de la formation'),domain=input('text','Domaine de formation','Formation professionnelle'),parcours=input('text','Parcours facultatif'),level=input('text','Niveau facultatif'),desc=area('Présentation et objectifs'),count=input('number','Nombre total de séances','5'),mode=select([{value:'per_session',label:'Évaluation après chaque séance'},{value:'final_only',label:'Évaluation finale après toutes les séances'}]),published=node('input',{type:'checkbox'});
   title.required=true;title.readOnly=true;subject.required=true;count.required=true;count.min='1';count.max='100';count.step='1';mode.value='per_session';
   const refreshSubjects=()=>{const f=filiere.value;const available=subjects.filter(x=>f==='__all__'?!x.filiere:x.filiere===f);subject.replaceChildren(node('option',{value:'',text:available.length?'Choisir une matière':'Aucune matière programmée pour cette sélection'}));available.forEach(x=>subject.append(node('option',{value:x.id,text:'Semestre '+(x.semester_number||1)+' — '+x.name})));subject.value='';title.value='';};
   filiere.value='__all__';refreshSubjects();filiere.addEventListener('change',refreshSubjects);subject.addEventListener('change',()=>{const s=subjects.find(x=>x.id===subject.value);title.value=s?.name||'';});
   form.append(field('Filière concernée',filiere),field('Matière à programmer',subject),field('Intitulé de la formation',title),field('Domaine',domain),field('Parcours',parcours),field('Niveau',level),field('Nombre de séances',count),field('Mode d’évaluation',mode),field('Description',desc,true),field('Publication',node('span',{class:'lms-check'},[published,node('span',{text:'Visible par les étudiants après préparation'})]),true));
   const save=node('button',{type:'submit',class:'lms-btn primary',text:'Créer et configurer les séances'});form.append(node('div',{class:'lms-actions full'},save));create.append(summary,form);host.append(create);
   form.addEventListener('submit',async e=>{e.preventDefault();save.disabled=true;try{
    const n=Number(count.value),s=subjects.find(x=>x.id===subject.value);if(!s)throw Error('Choisissez une matière dans le catalogue.');if(!Number.isInteger(n)||n<1||n>100)throw Error('Le nombre de séances doit être compris entre 1 et 100.');
    const made=await db.from('training_programs').insert({subject_id:s.id,title:s.name,domain:domain.value.trim()||'Formation professionnelle',filiere:s.filiere,parcours:parcours.value.trim()||null,study_level:level.value.trim()||null,description:desc.value.trim()||null,is_published:published.checked,session_count:n,evaluation_mode:mode.value}).select().single();if(made.error)throw made.error;
    const cr=await db.from('training_sessions').insert(Array.from({length:n},(_,i)=>({program_id:made.data.id,order_index:i+1,title:'Séance '+(i+1),is_published:false})));if(cr.error)throw cr.error;
    create.open=false;host.replaceChildren();await manageProgram(host,made.data);message(host,'Formation créée. Configurez maintenant chaque séance.');
   }catch(x){message(form,x.message,true);}finally{save.disabled=false;}});
  }
  const section=node('section');section.append(node('div',{class:'lms-section-head'},[node('h4',{text:'Formations programmées'}),node('span',{class:'lms-count',text:programList.length+' formation(s)'})]));if(viewMode!=='create')host.append(section);
  const workspace=node('div',{id:'lmsProgramWorkspace'});host.append(workspace);
  if(!programList.length){if(viewMode!=='create')section.append(note('Aucune formation programmée.'));return;}
  if(viewMode==='create')return;
  const wrap=node('div',{class:'lms-table-wrap'}),table=node('table',{class:'lms-admin-table'}),h=node('tr');['Formation / matière','Filière','Séances','Évaluation','Statut',''].forEach(t=>h.append(node('th',{text:t})));const th=node('thead');th.append(h);table.append(th);const tb=node('tbody');
  programList.forEach(p=>{const tr=node('tr');tr.append(node('td',{},[node('strong',{text:p.title}),node('span',{class:'lms-table-sub',text:p.domain||'Formation générale'})]),node('td',{text:p.filiere||'Toutes les filières'}),node('td',{text:String(p.session_count||0)}),node('td',{text:p.evaluation_mode==='final_only'?'Évaluation finale':'Après chaque séance'}),node('td',{},node('span',{class:'lms-status'+(p.is_published?' good':''),text:p.is_published?'Publié':'Brouillon'})));const a=node('td');a.append(button('Ouvrir',async()=>{await manageProgram(workspace,p);jumpTo(workspace);},'secondary'));tr.append(a);tb.append(tr);});
  table.append(tb);wrap.append(table);section.append(wrap);
 }
 async function examDirectory(host){
  const [r,sr,linksResult]=await Promise.all([db.from('final_exams').select('*').is('archived_at',null).order('scheduled_at',{ascending:false}),db.from('training_subjects').select('id,name'),db.from('final_exam_subjects').select('final_exam_id,subject_id,scheduled_at,duration_minutes,training_subjects(name)')]);if(r.error)throw r.error;if(sr.error)throw sr.error;if(linksResult.error)throw linksResult.error;
  if(!r.data?.length){host.append(note('Aucun examen programmé.'));return;}
  const subjectNames=new Map((sr.data||[]).map(x=>[x.id,x.name])),subjectsByExam=new Map();for(const link of linksResult.data||[]){if(!subjectsByExam.has(link.final_exam_id))subjectsByExam.set(link.final_exam_id,[]);subjectsByExam.get(link.final_exam_id).push(link);}
  const wrap=node('div',{class:'lms-table-wrap'}),table=node('table',{class:'lms-admin-table'}),h=node('tr');['Examen','Type','Matière / formation liée','Ouverture','Clôture','Statut',''].forEach(t=>h.append(node('th',{text:t})));const th=node('thead');th.append(h);table.append(th);const tb=node('tbody');
  for(const ex of r.data){const p=programs.find(x=>x.id===ex.program_id),slots=subjectsByExam.get(ex.id)||[],times=slots.filter(x=>x.scheduled_at).map(x=>({start:new Date(x.scheduled_at).getTime(),end:new Date(x.scheduled_at).getTime()+Math.max(1,Number(x.duration_minutes)||Number(ex.duration_minutes)||60)*60000})),now=Date.now(),opens=ex.scheduled_at?new Date(ex.scheduled_at).getTime():(times.length?Math.min(...times.map(x=>x.start)):0),closes=ex.ends_at?new Date(ex.ends_at).getTime():(times.length?Math.max(...times.map(x=>x.end)):Infinity),status=!ex.is_published?'Brouillon':now<opens?'À venir':now>=closes?'Terminé':'Ouvert',subjectText=p?.title||(slots.length?slots.map(x=>(x.training_subjects?.name||subjectNames.get(x.subject_id)||'Matière')+(x.scheduled_at?' — '+new Date(x.scheduled_at).toLocaleString('fr-FR'):'')+(x.duration_minutes?' ('+x.duration_minutes+' min)':'')).join(' ; '):subjectNames.get(ex.subject_id)||'Examen indépendant');const tr=node('tr');tr.append(node('td',{},node('strong',{text:ex.title})),node('td',{text:({weekend:'Fin de semaine',fin_formation:'Fin de formation',autre:'Autre',subject_end:'Fin de matière',semester_end:'Fin de semestre'})[ex.exam_type]||'Examen'}),node('td',{text:subjectText}),node('td',{text:ex.scheduled_at?new Date(ex.scheduled_at).toLocaleString('fr-FR'):times.length?new Date(opens).toLocaleString('fr-FR'):'Dès publication'}),node('td',{text:ex.ends_at?new Date(ex.ends_at).toLocaleString('fr-FR'):times.length?new Date(closes).toLocaleString('fr-FR'):'Sans limite'}),node('td',{},node('span',{class:'lms-status'+(status==='Ouvert'?' good':''),text:status})));const a=node('td');a.append(button('Modifier',async()=>{await standaloneExamManager(host,'edit',ex);jumpTo(host);},'secondary'));tr.append(a);tb.append(tr);}
  table.append(tb);wrap.append(table);host.append(wrap);
 }

 async function completedProgramDirectory(host){
  host.replaceChildren();
  const result=await db.from('training_programs').select('*').not('archived_at','is',null).order('archived_at',{ascending:false});
  if(result.error)throw result.error;
  if(!result.data?.length){host.append(note('Aucune formation n’a encore été terminée par tous les étudiants concernés.'));return;}
  const groups=new Map();for(const p of result.data){const key=p.filiere||'Toutes les filières';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p);}
  for(const [track,items] of groups){const group=node('details',{class:'lms-panel'});group.append(node('summary',{text:track+' · '+items.length+' formation(s) terminée(s)'}));for(const p of items){const row=node('div',{class:'lms-student-row'},[node('strong',{text:p.title}),node('span',{class:'lms-meta',text:'Terminée le '+new Date(p.archived_at).toLocaleDateString('fr-FR')})]);row.append(button('Voir le contenu',()=>showPastProgram(host,p),'secondary'));group.append(row);}host.append(group);}
 }
 async function showPastProgram(host,p){
  host.replaceChildren(button('← Retour aux formations déjà faites',()=>completedProgramDirectory(host),'secondary'),node('h3',{text:p.title}),node('p',{class:'lms-meta',text:(p.filiere||'Toutes les filières')+' · '+(p.parcours||'Tous parcours')+' · '+(p.study_level||'Tous niveaux')}));
  if(p.description)host.append(node('p',{class:'lms-content',text:p.description}));
  const result=await db.from('training_sessions').select('*').eq('program_id',p.id).order('order_index');if(result.error)throw result.error;
  for(const session of result.data||[]){const card=node('article',{class:'lms-card'});card.append(node('h4',{text:'Séance '+session.order_index+' — '+session.title}));if(session.content)card.append(node('div',{class:'lms-content',text:session.content}));if(session.duration_hours)card.append(node('p',{class:'lms-meta',text:'Durée : '+session.duration_hours+' '+(session.duration_unit==='minutes'?'minute(s)':'heure(s)')}));
   for(const [path,label] of [[session.pdf_path,'support PDF'],[session.audio_path,'audio du cours'],[session.video_path,'vidéo du cours'],[session.paper_path,'épreuve papier']]){if(!path)continue;const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(path,3600);if(!signed.error)card.append(node('p',{},node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Consulter '+label+' ↗'})));}
   for(const path of (Array.isArray(session.image_paths)?session.image_paths:[])){const image=await db.storage.from('ifpasp-student-work').createSignedUrl(path,3600);if(!image.error)card.append(node('img',{src:image.data.signedUrl,alt:'Illustration de la séance',style:'display:block;width:100%;max-height:360px;object-fit:contain;margin:10px 0'}));}
   if(session.image_url&&safeUrl(session.image_url))card.append(node('img',{src:safeUrl(session.image_url),alt:session.title,style:'display:block;width:100%;max-height:360px;object-fit:contain;margin:10px 0'}));
   for(const [url,label] of [[session.video_url,'Vidéo en ligne'],[session.material_url,'Document complémentaire'],[session.platform_url,'Plateforme du cours']])if(url&&safeUrl(url))card.append(node('p',{},node('a',{href:safeUrl(url),target:'_blank',rel:'noopener noreferrer',text:'Ouvrir '+label+' ↗'})));
   const questions=await db.from('training_questions').select('order_index,prompt,question_type,options,points').eq('session_id',session.id).order('order_index');if(!questions.error&&(questions.data||[]).length){card.append(node('h5',{text:'Évaluation proposée'}));for(const q of questions.data){card.append(node('p',{text:q.order_index+'. '+q.prompt+' · '+q.points+' point(s)'}));if(q.options?.length)card.append(node('p',{class:'lms-meta',text:q.options.join(' · ')}));}}host.append(card);}
  jumpTo(host);
 }
 async function pastExamDirectory(host){
  host.replaceChildren();
  const [result,programResult]=await Promise.all([db.from('final_exams').select('*').not('archived_at','is',null).order('archived_at',{ascending:false}),db.from('training_programs').select('id,title,filiere')]);
  if(result.error)throw result.error;if(programResult.error)throw programResult.error;if(!result.data?.length){host.append(note('Aucun examen n’a encore été soumis par tous les étudiants concernés.'));return;}
  const programsById=new Map((programResult.data||[]).map(x=>[x.id,x])),groups=new Map();for(const ex of result.data){const key=ex.filiere||programsById.get(ex.program_id)?.filiere||'Toutes les filières';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(ex);}
  for(const [track,items] of groups){const group=node('details',{class:'lms-panel'});group.append(node('summary',{text:track+' · '+items.length+' examen(s) passé(s)'}));for(const ex of items){const row=node('div',{class:'lms-student-row'},[node('strong',{text:ex.title}),node('span',{class:'lms-meta',text:'Archivé le '+new Date(ex.archived_at).toLocaleDateString('fr-FR')})]);row.append(button('Voir le déroulé',()=>showPastExam(host,ex),'secondary'));group.append(row);}host.append(group);}
 }
 async function showPastExam(host,ex){
  host.replaceChildren(button('← Retour aux examens passés',()=>pastExamDirectory(host),'secondary'),node('h3',{text:ex.title}),node('p',{class:'lms-meta',text:({weekend:'Fin de semaine',fin_formation:'Fin de formation',autre:'Autre',subject_end:'Fin de matière',semester_end:'Fin de semestre'})[ex.exam_type]||'Examen'}),node('p',{class:'lms-meta',text:(ex.scheduled_at?'Programmé le '+new Date(ex.scheduled_at).toLocaleString('fr-FR')+' · ':'')+(ex.duration_minutes?ex.duration_minutes+' minutes · ':'')+'Note minimale : '+ex.min_score+'/20'}));
  if(ex.instructions)host.append(node('p',{class:'lms-content',text:ex.instructions}));
  if(ex.paper_path){const paper=await db.storage.from('ifpasp-student-work').createSignedUrl(ex.paper_path,3600);if(!paper.error)host.append(node('p',{},node('a',{href:paper.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Consulter le sujet original (PDF / image) ↗'})));}
  const [links,questions]=await Promise.all([db.from('final_exam_subjects').select('scheduled_at,duration_minutes,instructions,training_subjects(name)').eq('final_exam_id',ex.id),db.from('final_exam_questions').select('order_index,prompt,question_type,options,points,subject_id').eq('final_exam_id',ex.id).order('order_index')]);
  if(links.error)throw links.error;if(questions.error)throw questions.error;
  if(links.data?.length){const timetable=node('section',{class:'lms-card'});timetable.append(node('h4',{text:'Matières et programmation'}));for(const item of links.data)timetable.append(node('p',{class:'lms-meta',text:(item.training_subjects?.name||'Matière')+(item.scheduled_at?' — '+new Date(item.scheduled_at).toLocaleString('fr-FR'):'')+(item.duration_minutes?' — '+item.duration_minutes+' min':'')+(item.instructions?' — '+item.instructions:'')}));host.append(timetable);}
  const body=node('section',{class:'lms-card'});body.append(node('h4',{text:'Déroulé et questions proposées'}));if(!(questions.data||[]).length)body.append(note('Aucune question enregistrée pour cet examen.'));
  for(const q of questions.data||[]){body.append(node('p',{text:q.order_index+'. '+q.prompt+' · '+q.question_type+' · '+q.points+' point(s)'}));if(q.options?.length)body.append(node('p',{class:'lms-meta',text:'Propositions : '+q.options.join(' · ')}));}host.append(body);
  const [a,b]=await Promise.all([db.from('final_exam_attempts').select('id',{count:'exact',head:true}).eq('final_exam_id',ex.id),db.from('paper_exam_attempts').select('id',{count:'exact',head:true}).eq('final_exam_id',ex.id)]);host.append(note('Copies reçues : '+((a.count||0)+(b.count||0))));jumpTo(host);
 }

 async function standaloneExamManager(host,viewMode='create',editing=null){
 if(viewMode==='list'){await examDirectory(host);return;}
 const sr=await db.from('training_subjects').select('*').order('filiere').order('semester_number').order('name');if(sr.error)throw sr.error;
 const subjects=sr.data||[];
 const catalog=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle','Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité'];
 const tracks=[...new Set([...catalog,...students.map(s=>s.filiere).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'fr'));
 const form=node('form',{class:'lms-grid lms-panel lms-create'});
 const title=input('text','Intitulé de l’examen'),kind=select([{value:'subject_end',label:'Examen de fin d’une matière'},{value:'semester_end',label:'Examen de fin de semestre (plusieurs matières)'}],'Type d’examen');
 const filiere=select([{value:'__all__',label:'Toutes les filières — matières communes'},...tracks.map(x=>({value:x,label:x}))],'Choisir une filière');
 const singleSubject=select([],'Choisir une matière'),subjectPicker=node('div',{class:'lms-grid'}),subjectChecks=node('div',{class:'lms-grid'}),subjectSchedulePanel=node('div',{class:'lms-grid'}),subjectScheduleInputs=new Map();
 const parcours=input('text','Parcours (facultatif)'),level=input('text','Niveau (facultatif)'),instructions=area('Consignes, contexte et informations complémentaires'),duration=input('number','Durée globale en minutes','60'),min=input('number','Note minimale /20','12'),start=input('datetime-local'),end=input('datetime-local');
 const formats=node('div',{class:'lms-card'}),paper=node('input',{type:'file',accept:'application/pdf,image/jpeg,image/png,image/webp'}),paperMinutes=input('number','Temps de composition après ouverture (minutes)','60'),paperBlock=node('div',{class:'lms-grid'}),questionBlocks=node('div',{class:'lms-grid'}),questionRows=[];
 const published=node('input',{type:'checkbox'});
 title.required=true;duration.min='1';duration.required=true;min.min='0';min.max='20';paperMinutes.min='1';
 const formatDefs=[
  {id:'paper',label:'Sujet en PDF ou image',desc:'L’étudiant télécharge/consulte le sujet et rend une copie PDF.'},
  {id:'multiple_choice',label:'QCM — une seule bonne réponse',desc:'L’étudiant sélectionne une réponse.'},
  {id:'multiple_select',label:'QCM — plusieurs bonnes réponses',desc:'L’étudiant peut sélectionner plusieurs propositions.'},
  {id:'true_false',label:'Vrai / Faux',desc:'Questions corrigées automatiquement.'},
  {id:'short_answer',label:'Questions à réponses rédigées',desc:'Réponses corrigées par l’administration.'}
 ];
 const formatInputs={};
 formatDefs.forEach(x=>{const c=node('input',{type:'checkbox',value:x.id});formatInputs[x.id]=c;formats.append(node('label',{class:'lms-option'},[c,node('span',{},[node('strong',{text:x.label}),node('small',{text:x.desc})])]));});
 const refreshSubjectSchedule=()=>{
  subjectSchedulePanel.replaceChildren();if(kind.value!=='semester_end')return;
  const selected=[...subjectChecks.querySelectorAll('input:checked')];if(!selected.length)return;
  subjectSchedulePanel.append(node('p',{class:'lms-intro',text:'Définissez pour chaque matière son heure de composition, sa durée et ses consignes particulières.'}));
  for(const c of selected){const sub=subjects.find(x=>x.id===c.value);if(!sub)continue;let row=subjectScheduleInputs.get(c.value);if(!row){row={scheduled:input('datetime-local'),duration:input('number','Durée (minutes)','60'),instructions:area('Consignes propres à cette matière')};row.duration.min='1';subjectScheduleInputs.set(c.value,row);}
   const card=node('section',{class:'lms-card'});card.append(node('h4',{text:sub.name+' — Semestre '+(sub.semester_number||1)}),field('Date et heure de composition',row.scheduled),field('Durée (minutes)',row.duration),field('Consignes particulières',row.instructions,true));subjectSchedulePanel.append(card);
  }
 };
 const refreshSubjects=()=>{
  const f=filiere.value,available=subjects.filter(x=>f==='__all__'?!x.filiere:x.filiere===f);
  singleSubject.replaceChildren(node('option',{value:'',text:available.length?'Choisir une matière':'Aucune matière programmée'}));
  available.forEach(x=>singleSubject.append(node('option',{value:x.id,text:'Semestre '+(x.semester_number||1)+' — '+x.name})));
  subjectChecks.replaceChildren();
  available.forEach(x=>{const c=node('input',{type:'checkbox',value:x.id});c.dataset.subjectChoice='1';c.addEventListener('change',refreshSubjectSchedule);subjectChecks.append(node('label',{class:'lms-option'},[c,node('span',{text:'Semestre '+(x.semester_number||1)+' — '+x.name})]));});
  refreshSubjectMode();refreshSubjectSchedule();
  const availableIds=new Set(available.map(x=>x.id));for(const row of questionRows){const prior=row.subject.value;row.subject.replaceChildren();available.forEach(x=>row.subject.append(node('option',{value:x.id,text:x.name})));if(availableIds.has(prior))row.subject.value=prior;}
 };
 const refreshSubjectMode=()=>{
  const semester=kind.value==='semester_end';
  subjectPicker.replaceChildren(semester?field('Matières comprises dans cet examen de semestre',subjectChecks,true):field('Matière concernée',singleSubject,true));
  for(const row of questionRows){if(semester&&!row.subjectField.isConnected)row.card.insertBefore(row.subjectField,row.card.firstChild);else if(!semester&&row.subjectField.isConnected)row.subjectField.remove();}
  subjectSchedulePanel.replaceChildren();if(semester)refreshSubjectSchedule();
 };
 kind.value='subject_end';filiere.value='__all__';refreshSubjects();
 kind.addEventListener('change',refreshSubjectMode);filiere.addEventListener('change',refreshSubjects);
 const makeQuestion=(type)=>{
  const card=node('section',{class:'lms-card'}),prompt=area('Énoncé de la question'),points=input('number','Points','1'),options=area('Une proposition par ligne'),answer=area('Bonne réponse (une par ligne pour plusieurs réponses)'),tf=select([{value:'true',label:'Vrai'},{value:'false',label:'Faux'}],'Bonne réponse'),subject=select([],'Associer à une matière');
  points.min='.1';points.step='.1';prompt.required=true;
  const available=subjects.filter(x=>filiere.value==='__all__'?!x.filiere:x.filiere===filiere.value);
  available.forEach(x=>subject.append(node('option',{value:x.id,text:x.name})));
  const subjectField=field('Matière de cette question',subject);if(kind.value==='semester_end')card.append(subjectField);
  if(type==='multiple_choice'||type==='multiple_select')card.append(field('Propositions (une par ligne)',options,true),field(type==='multiple_select'?'Bonnes réponses (une par ligne)':'Bonne réponse exacte',answer,true));
  else if(type==='true_false')card.append(field('Bonne réponse',tf));
  card.append(field('Énoncé',prompt,true),field('Points',points),button('Retirer cette question',()=>{card.remove();const idx=questionRows.findIndex(x=>x.card===card);if(idx>=0)questionRows.splice(idx,1);},'danger'));
  questionRows.push({type,card,prompt,points,options,answer,tf,subject,subjectField});
  questionBlocks.append(card);jumpTo(card);
 };
 const questionAdders=node('div',{class:'lms-actions'});
 const refreshFormats=()=>{
  paperBlock.replaceChildren();questionAdders.replaceChildren();
  if(formatInputs.paper.checked)paperBlock.append(field('Téléverser le sujet (PDF ou image)',paper,true),field('Temps accordé après ouverture du sujet (minutes)',paperMinutes));
  const labels={multiple_choice:'Ajouter une question QCM',multiple_select:'Ajouter une question à réponses multiples',true_false:'Ajouter une question Vrai/Faux',short_answer:'Ajouter une question rédigée'};
  ['multiple_choice','multiple_select','true_false','short_answer'].forEach(t=>{if(formatInputs[t].checked)questionAdders.append(button(labels[t],()=>makeQuestion(t),'secondary'));});
  questionRows.forEach(row=>{row.card.hidden=!formatInputs[row.type].checked;});
 };
 Object.values(formatInputs).forEach(c=>c.addEventListener('change',refreshFormats));
 form.append(field('Type d’examen',kind),field('Filière concernée',filiere),subjectPicker,subjectSchedulePanel,field('Intitulé de l’examen',title),field('Parcours (facultatif)',parcours),field('Niveau (facultatif)',level),field('Durée globale (minutes)',duration),field('Note minimale /20',min),field('Date et heure d’ouverture',start),field('Date et heure de clôture',end),field('Consignes et contexte',instructions,true),node('div',{class:'lms-field full'},[node('span',{text:'Modalités de l’épreuve — choisissez une ou plusieurs options'}),formats]),paperBlock,questionAdders,questionBlocks,field('Publication',node('span',{class:'lms-check'},[published,node('span',{text:'Rendre visible aux étudiants concernés'})]),true));
 const save=node('button',{type:'submit',class:'lms-btn primary',text:editing?'Enregistrer les modifications':'Créer et enregistrer tout l’examen'});form.append(node('div',{class:'lms-actions full'},save));host.replaceChildren(form);refreshFormats();
 let hasAttempts=false,originalQuestionIds=[];
 if(editing){
  const attemptCheck=await Promise.all([db.from('final_exam_attempts').select('id',{count:'exact',head:true}).eq('final_exam_id',editing.id),db.from('paper_exam_attempts').select('id',{count:'exact',head:true}).eq('final_exam_id',editing.id)]);if(attemptCheck.some(x=>x.error))throw (attemptCheck.find(x=>x.error).error);hasAttempts=attemptCheck.some(x=>(x.count||0)>0);
  title.value=editing.title||'';kind.value=editing.exam_type==='semester_end'?'semester_end':'subject_end';filiere.value=editing.filiere||'__all__';refreshSubjects();parcours.value=editing.parcours||'';level.value=editing.study_level||'';instructions.value=editing.instructions||'';duration.value=editing.duration_minutes||60;min.value=editing.min_score||12;start.value=editing.scheduled_at?new Date(editing.scheduled_at).toISOString().slice(0,16):'';end.value=editing.ends_at?new Date(editing.ends_at).toISOString().slice(0,16):'';published.checked=!!editing.is_published;
  const linked=await db.from('final_exam_subjects').select('subject_id,scheduled_at,duration_minutes,instructions').eq('final_exam_id',editing.id);if(linked.error)throw linked.error;
  if(kind.value==='subject_end')singleSubject.value=linked.data?.[0]?.subject_id||editing.subject_id||'';
  else (linked.data||[]).forEach(x=>{const c=subjectChecks.querySelector('input[value="'+x.subject_id+'"]');if(c)c.checked=true;});if(kind.value==='semester_end'){refreshSubjectSchedule();(linked.data||[]).forEach(x=>{let row=subjectScheduleInputs.get(x.subject_id);if(row){row.scheduled.value=x.scheduled_at?new Date(x.scheduled_at).toISOString().slice(0,16):'';row.duration.value=x.duration_minutes||60;row.instructions.value=x.instructions||'';}})}
  (editing.assessment_formats||[]).forEach(x=>{if(formatInputs[x])formatInputs[x].checked=true;});const existing=await db.from('final_exam_questions').select('*').eq('final_exam_id',editing.id).order('order_index');if(existing.error)throw existing.error;if(!editing.assessment_formats?.length){if(editing.paper_path)formatInputs.paper.checked=true;(existing.data||[]).forEach(q=>{if(formatInputs[q.question_type])formatInputs[q.question_type].checked=true;});}refreshFormats();
  originalQuestionIds=(existing.data||[]).map(q=>q.id);
  const keys=await db.rpc('admin_get_final_question_keys',{p_final_exam_id:editing.id});if(keys.error)throw keys.error;const keyMap=keys.data||{};
  for(const q of (existing.data||[])){if(!formatInputs[q.question_type]?.checked)continue;makeQuestion(q.question_type);const row=questionRows[questionRows.length-1];row.existingId=q.id;row.prompt.value=q.prompt;row.points.value=q.points;row.options.value=(q.options||[]).join('\n');const correct=keyMap[q.id];if(q.question_type==='true_false')row.tf.value=correct===true?'true':'false';else if(correct!==undefined)row.answer.value=Array.isArray(correct)?correct.join('\n'):String(correct);if(q.subject_id)row.subject.value=q.subject_id;}
  if(hasAttempts){form.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=true);questionAdders.replaceChildren(note('La configuration de cet examen est verrouillée car des étudiants ont déjà composé. Vous pouvez consulter les copies et leurs corrections.'));}
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();save.disabled=true;
  try{
   const examKind=kind.value,selected=examKind==='semester_end'?[...subjectChecks.querySelectorAll('input:checked')].map(x=>x.value):[singleSubject.value].filter(Boolean);
   if(!title.value.trim())throw Error('Saisissez le titre de l’examen.');
   if(!selected.length)throw Error(examKind==='semester_end'?'Sélectionnez au moins une matière pour cet examen de semestre.':'Choisissez la matière concernée.');
   if(examKind==='semester_end'&&selected.some(id=>{const row=subjectScheduleInputs.get(id);return !row?.scheduled.value||Number(row.duration.value)<1;}))throw Error('Renseignez une date, une heure et une durée pour chaque matière du semestre.');
   const selectedFormats=Object.keys(formatInputs).filter(x=>formatInputs[x].checked),activeRows=questionRows.filter(row=>formatInputs[row.type]?.checked);
   if(!selectedFormats.length)throw Error('Choisissez au moins une modalité d’épreuve.');
   for(const t of ['multiple_choice','multiple_select','true_false','short_answer'])if(selectedFormats.includes(t)&&!activeRows.some(q=>q.type===t))throw Error('Ajoutez au moins une question pour la modalité '+t+'.');
   if(selectedFormats.includes('paper')&&!paper.files[0]&&!editing?.paper_path)throw Error('Téléversez le sujet PDF ou image.');
   if(start.value&&end.value&&new Date(end.value)<=new Date(start.value))throw Error('La clôture doit être postérieure à l’ouverture.');
   if(activeRows.some(q=>!q.prompt.value.trim()))throw Error('Renseignez tous les énoncés de questions.');
   if(examKind==='semester_end'&&selectedFormats.some(x=>x!=='paper')){if(activeRows.some(q=>!selected.includes(q.subject.value)))throw Error('Associez chaque question à une matière sélectionnée.');if(selected.some(id=>!activeRows.some(q=>q.subject.value===id)))throw Error('Chaque matière de cet examen doit comporter au moins une question.');}
   for(const row of activeRows){if(['multiple_choice','multiple_select'].includes(row.type)){const opts=row.options.value.split('\n').map(x=>x.trim()).filter(Boolean);if(opts.length<2)throw Error('Chaque QCM doit comporter au moins deux propositions.');if(row.type==='multiple_choice'&&!opts.includes(row.answer.value.trim()))throw Error('Indiquez une bonne réponse présente dans les propositions.');if(row.type==='multiple_select'){const answers=row.answer.value.split('\n').map(x=>x.trim()).filter(Boolean);if(!answers.length||answers.some(x=>!opts.includes(x)))throw Error('Indiquez les bonnes réponses parmi les propositions.');}}}
   const filiereValue=filiere.value==='__all__'?null:filiere.value;
   const payload={program_id:null,subject_id:examKind==='subject_end'?selected[0]:null,title:title.value.trim(),exam_type:examKind,filiere:filiereValue,parcours:parcours.value.trim()||null,study_level:level.value.trim()||null,instructions:instructions.value.trim()||null,duration_minutes:Number(duration.value)||null,min_score:Number(min.value),scheduled_at:start.value?new Date(start.value).toISOString():null,ends_at:end.value?new Date(end.value).toISOString():null,is_published:published.checked,assessment_formats:selectedFormats};
   let examId=editing?.id;
   if(editing){const upd=await db.from('final_exams').update({...payload,...(!selectedFormats.includes('paper')?{paper_path:null,paper_time_limit_minutes:null}:{})}).eq('id',examId);if(upd.error)throw upd.error;}
   else{const made=await db.from('final_exams').insert(payload).select().single();if(made.error)throw made.error;examId=made.data.id;}
   if(!editing||!hasAttempts){const oldLinks=await db.from('final_exam_subjects').delete().eq('final_exam_id',examId);if(oldLinks.error)throw oldLinks.error;
   const links=await db.from('final_exam_subjects').insert(selected.map(subject_id=>{const row=examKind==='semester_end'?subjectScheduleInputs.get(subject_id):null;return {final_exam_id:examId,subject_id,min_score:Number(min.value),scheduled_at:row?.scheduled.value?new Date(row.scheduled.value).toISOString():null,duration_minutes:row?.duration.value?Number(row.duration.value):null,instructions:row?.instructions.value.trim()||null};}));if(links.error)throw links.error;}
   if(editing&&!hasAttempts){const keepIds=activeRows.map(q=>q.existingId).filter(Boolean),removeIds=originalQuestionIds.filter(id=>!keepIds.includes(id));if(removeIds.length){const removed=await db.from('final_exam_questions').delete().in('id',removeIds);if(removed.error)throw removed.error;}}
   if(selectedFormats.includes('paper')&&paper.files[0]){const path=await uploadAdminPaper(paper.files[0],examId);const upd=await db.from('final_exams').update({paper_path:path,paper_time_limit_minutes:Number(paperMinutes.value)||60}).eq('id',examId);if(upd.error)throw upd.error;}
   for(let i=0;i<activeRows.length;i++){
    const row=activeRows[i];if(hasAttempts&&row.existingId)continue;const opts=['multiple_choice','multiple_select'].includes(row.type)?row.options.value.split('\n').map(x=>x.trim()).filter(Boolean):[];
    let correct='manual_review';if(row.type==='multiple_choice')correct=row.answer.value.trim();if(row.type==='multiple_select')correct=row.answer.value.split('\n').map(x=>x.trim()).filter(Boolean);if(row.type==='true_false')correct=row.tf.value==='true';
    const saved=await db.rpc('admin_upsert_final_question',{p_question_id:row.existingId||null,p_final_exam_id:examId,p_prompt:row.prompt.value.trim(),p_question_type:row.type,p_options:opts,p_points:Number(row.points.value)||1,p_correct_answer:correct,p_explanation:null});
    if(saved.error)throw saved.error;
    const updated=await db.from('final_exam_questions').update({order_index:i+1,subject_id:examKind==='subject_end'?selected[0]:(row.subject?.value||null)}).eq('id',saved.data);if(updated.error)throw updated.error;
   }
   message(form,editing?'Examen et modalités mis à jour.':'Examen, matières, modalités, questions et programmation enregistrés.');
   const back=button('Voir les examens programmés',async()=>{await examDirectory(host);jumpTo(host);},'secondary');form.append(back);
  }catch(x){message(form,x.message,true);}finally{save.disabled=false;}
 });
}
 async function claimManager(host){
  const r=await db.from('student_claims').select('*').order('created_at',{ascending:false});if(r.error)throw r.error;
  if(!r.data?.length){host.append(note('Aucune réclamation reçue.'));return;}
  for(const c of r.data){const student=students.find(x=>x.id===c.student_id),card=node('article',{class:'lms-card'});card.append(node('h4',{text:c.subject}),node('p',{class:'lms-meta',text:(student?[student.first_names,student.last_name].filter(Boolean).join(' '):'Étudiant')+' · '+(student?.filiere||'Filière non précisée')+' · '+new Date(c.created_at).toLocaleString('fr-FR')}),node('p',{class:'lms-content',text:c.message}));const status=select([{value:'pending',label:'En attente'},{value:'in_review',label:'En cours de traitement'},{value:'resolved',label:'Résolue'}]);status.value=c.status;const response=area('Réponse de l’administration',c.admin_response||'');card.append(field('État du dossier',status),field('Réponse',response,true),button('Enregistrer le traitement',async()=>{const u=await db.from('student_claims').update({status:status.value,admin_response:response.value.trim()||null,updated_at:new Date().toISOString()}).eq('id',c.id);if(u.error)message(card,u.error.message,true);else message(card,'Réclamation mise à jour.');}));host.append(card);}
 }
}
async function manageProgram(host,p){
 host.replaceChildren();
 if(!p)return;
 const heading=node('div',{class:'lms-card'},[
  node('h4',{text:p.title}),
  node('p',{class:'lms-meta',text:(p.domain||'Formation générale')+' · '+(p.filiere||'Toutes les filières')+' · '+(p.parcours||'Tous parcours')}),
  node('p',{class:'lms-small',text:'Sélectionnez une séance ci-dessous pour ouvrir son espace de configuration.'}),
  button(p.is_published?'Dépublier la formation':'Publier la formation',async()=>{const r=await db.from('training_programs').update({is_published:!p.is_published}).eq('id',p.id);if(r.error)message(host,r.error.message,true);else manageProgram(host,{...p,is_published:!p.is_published});},'secondary'),
  button('Supprimer la formation',async()=>{if(!confirm('Supprimer cette formation, ses séances, questions et résultats ?'))return;const r=await db.from('training_programs').delete().eq('id',p.id);if(r.error)message(host,r.error.message,true);else mount(true);},'danger')
 ]);
 host.append(heading);
 const sessionsResult=await db.from('training_sessions').select('*').eq('program_id',p.id).order('order_index');
 if(sessionsResult.error)throw sessionsResult.error;
 const sessions=sessionsResult.data||[];
 const chooser=node('section');
 chooser.append(node('div',{class:'lms-section-head'},[
  node('div',{},[node('h4',{text:'Plan des séances'}),node('p',{class:'lms-intro',text:sessions.length+' séance(s) à configurer sur '+(p.session_count||sessions.length)+'. Appuyez sur une séance pour modifier son contenu.'})])
 ]));
 const tiles=node('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px'});
 const editor=node('section',{class:'lms-card'});
 editor.append(note('Choisissez une séance pour afficher son formulaire de configuration.'));
 host.append(chooser,tiles,editor);
 let selected=null;
 const upload=async(file,sessionId,kind)=>{
  if(!file)return null;
  const allowed={
   pdf:['application/pdf'],
   image:['image/jpeg','image/png','image/webp','image/gif'],
   audio:['audio/mpeg','audio/mp3','audio/wav','audio/ogg','audio/mp4','audio/aac','audio/webm'],
   video:['video/mp4','video/webm','video/quicktime']
  };
  if(!allowed[kind].includes(file.type))throw Error('Format de fichier non accepté pour '+kind+'.');
  const max=kind==='video'?50:kind==='audio'?25:kind==='image'?12:20;
  if(file.size>max*1024*1024)throw Error('Fichier trop volumineux. Limite : '+max+' Mo.');
  const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'-').slice(-90)||kind;
  const path='course-materials/'+p.id+'/'+sessionId+'/'+kind+'-'+crypto.randomUUID()+'-'+safe;
  const {error}=await db.storage.from('ifpasp-student-work').upload(path,file,{contentType:file.type,upsert:false});
  if(error)throw error;
  return path;
 };
 const renderEditor=(s)=>{
  selected=s;
  editor.replaceChildren(node('h4',{text:'Configuration — Séance '+s.order_index}));
  const form=node('form',{class:'lms-grid'});
  const title=input('text','Titre de la séance',s.title||'');
  const hours=input('number','Durée',s.duration_hours??'');
  const durationUnit=select([{value:'hours',label:'Heures'},{value:'minutes',label:'Minutes'}],'Unité');
  durationUnit.value=s.duration_unit||'hours';
  const content=area('Objectifs, résumé du cours, consignes et activités',s.content||'');
  const pdf=node('input',{type:'file',accept:'.pdf,application/pdf'});
  const images=node('input',{type:'file',accept:'image/jpeg,image/png,image/webp,image/gif',multiple:true});
  const audio=node('input',{type:'file',accept:'audio/*'});
  const video=node('input',{type:'file',accept:'video/mp4,video/webm,video/quicktime'});
  const platform=select([{value:'',label:'Choisir une plateforme'},{value:'Zoom',label:'Zoom'},{value:'Google Meet',label:'Google Meet'},{value:'Microsoft Teams',label:'Microsoft Teams'},{value:'Telegram',label:'Telegram'},{value:'WhatsApp',label:'WhatsApp'},{value:'YouTube',label:'YouTube'},{value:'Autre',label:'Autre plateforme'}],'Plateforme');
  platform.value=s.platform_name||'';
  const platformUrl=input('url','Lien de la salle ou du groupe',s.platform_url||'');
  const videoUrl=input('url','Ou lien vidéo externe (facultatif)',s.video_url||'');
  const min=input('number','Note minimale /20',String(s.min_score??12));
  const paper=node('input',{type:'file',accept:'application/pdf,image/jpeg,image/png,image/webp'});
  const paperMinutes=input('number','Temps imparti après ouverture (minutes)',String(s.paper_time_limit_minutes||60));paperMinutes.min='1';paperMinutes.required=true;
  const pub=node('input',{type:'checkbox'});pub.checked=!!s.is_published;
  hours.min='0.01';hours.step='0.01';min.min='0';min.max='20';min.step='.5';title.required=true;
  const fileHint=(text)=>node('p',{class:'lms-small',text});
  form.append(
   field('Titre de la séance',title),
   field('Durée',hours),
   field('Unité de durée',durationUnit),
   field('Contenu pédagogique / objectifs',content,true),
   field('Document PDF de la séance',pdf,true),
   fileHint(s.pdf_path?'Un PDF est déjà enregistré. Vous pouvez le remplacer.':'Aucun PDF ajouté.'),
   field('Images de la séance (plusieurs possibles)',images,true),
   fileHint((s.image_paths||[]).length+' image(s) déjà enregistrée(s).'),
   field('Fichier audio',audio),
   fileHint(s.audio_path?'Un audio est déjà enregistré. Vous pouvez le remplacer.':'Formats audio : MP3, WAV, OGG, M4A ou WEBM.'),
   field('Plateforme de cours en ligne',platform),
   field('Lien Zoom, Telegram, Meet ou autre',platformUrl,true),
   field('Fichier vidéo',video,true),
   field('Lien vidéo externe',videoUrl,true),
   field('Note minimale /20',min),
   field('Insérer une épreuve (PDF ou image)',paper,true),
   fileHint(s.paper_path?'Une épreuve est déjà enregistrée. Vous pouvez la remplacer.':'Aucune épreuve papier ajoutée.'),
   field('Temps accordé à partir de « Voir mon épreuve » (minutes)',paperMinutes),
   field('Publication aux étudiants',node('span',{class:'lms-check'},[pub,node('span',{text:'Rendre cette séance accessible dans le compte étudiant'})]),true)
  );
  const save=node('button',{type:'submit',class:'lms-btn primary',text:'Enregistrer la séance'});
  form.append(node('div',{class:'lms-actions full'},save));
  form.addEventListener('submit',async e=>{
   e.preventDefault();save.disabled=true;save.textContent='Enregistrement…';
   try{
    if(!title.value.trim())throw Error('Le titre de la séance est obligatoire.');
    if(hours.value&&Number(hours.value)<=0)throw Error('La durée doit être supérieure à zéro.');
    let pdfPath=s.pdf_path||null,audioPath=s.audio_path||null,videoPath=s.video_path||null,paperPath=s.paper_path||null;
    let imagePaths=Array.isArray(s.image_paths)?s.image_paths:[];
    if(pdf.files[0])pdfPath=await upload(pdf.files[0],s.id,'pdf');
    if(paper.files[0])paperPath=await uploadAdminPaper(paper.files[0],s.id);
    if(audio.files[0])audioPath=await upload(audio.files[0],s.id,'audio');
    if(video.files[0])videoPath=await upload(video.files[0],s.id,'video');
    if(images.files.length){for(const file of images.files){const path=await upload(file,s.id,'image');imagePaths.push(path);}}
    const payload={
     title:title.value.trim(),duration_hours:hours.value?Number(hours.value):null,duration_unit:durationUnit.value||'hours',
     content:content.value.trim()||null,pdf_path:pdfPath,image_paths:imagePaths,
     audio_path:audioPath,platform_name:platform.value||null,platform_url:platformUrl.value.trim()||null,
     video_path:videoPath,video_url:videoUrl.value.trim()||null,
     min_score:p.evaluation_mode==='per_session'?Number(min.value):12,paper_path:paperPath,paper_time_limit_minutes:paperPath?Number(paperMinutes.value):null,is_published:pub.checked,
     updated_at:new Date().toISOString()
    };
    const saved=await db.from('training_sessions').update(payload).eq('id',s.id);
    if(saved.error)throw saved.error;
    message(editor,'Séance enregistrée. Les contenus publiés seront visibles dans les comptes étudiants.');
    await manageProgram(host,p);
   }catch(err){message(form,err.message||'Enregistrement impossible.',true);}
   finally{save.disabled=false;save.textContent='Enregistrer la séance';}
  });
  editor.append(form);
  if(p.evaluation_mode==='per_session')editor.append(button('Configurer les questions de cette séance',()=>questionManager(host,s,false),'secondary'));
 };
 sessions.forEach(s=>{
  const tile=button('Séance '+s.order_index+' — '+(s.title||'À configurer'),()=>renderEditor(s),'secondary');
  tile.style.cssText='display:block;width:100%;min-height:82px;text-align:left;padding:16px;border:1px solid #dce5ee;border-radius:12px;background:'+(s.is_published?'#edf8f3':'#fff')+';white-space:normal';
  tiles.append(tile);
 });
 if(!sessions.length)editor.replaceChildren(note('Aucune séance créée pour cette formation.'));
 if(p.evaluation_mode==='final_only'){
  const er=await db.from('final_exams').select('*').eq('program_id',p.id).maybeSingle();if(er.error)throw er.error;
  const exam=er.data,examPanel=node('details',{class:'lms-panel'});
  examPanel.append(node('summary',{text:'Examen final de synthèse'+(exam?' — '+exam.title:' — à programmer')}));
  const ef=node('form',{class:'lms-grid'}),et=input('text','Titre de l’examen',exam?.title||''),ei=area('Consignes',exam?.instructions||''),em=input('number','Note minimale /20',String(exam?.min_score??12)),epaper=node('input',{type:'file',accept:'application/pdf,image/jpeg,image/png,image/webp'}),etime=input('number','Temps imparti après ouverture (minutes)',String(exam?.paper_time_limit_minutes||60));etime.min='1';etime.required=true;
  const ep=node('input',{type:'checkbox'});ep.checked=!!exam?.is_published;
  ef.append(field('Titre',et),field('Note minimale /20',em),field('Consignes',ei,true),field('Insérer une épreuve (PDF ou image)',epaper,true),field('Temps accordé après « Voir mon épreuve » (minutes)',etime),field('Publication',node('span',{class:'lms-check'},[ep,node('span',{text:'Visible par les étudiants après les séances'})]),true));
  const es=node('button',{type:'submit',class:'lms-btn primary',text:exam?'Mettre à jour':'Créer l’examen'});ef.append(es);
  ef.addEventListener('submit',async e=>{e.preventDefault();es.disabled=true;try{const v={program_id:p.id,subject_id:p.subject_id||null,title:et.value.trim(),instructions:ei.value.trim()||null,min_score:Number(em.value),is_published:ep.checked};const r=exam?await db.from('final_exams').update(v).eq('id',exam.id).select().single():await db.from('final_exams').insert(v).select().single();if(r.error)throw r.error;let savedExam=r.data;if(epaper.files[0]){const path=await uploadAdminPaper(epaper.files[0],savedExam.id);const up=await db.from('final_exams').update({paper_path:path,paper_time_limit_minutes:Number(etime.value)}).eq('id',savedExam.id);if(up.error)throw up.error;savedExam={...savedExam,paper_path:path};}else if(savedExam.paper_path){const up=await db.from('final_exams').update({paper_time_limit_minutes:Number(etime.value)}).eq('id',savedExam.id);if(up.error)throw up.error;}await manageProgram(host,p);}catch(err){message(ef,err.message,true);}finally{es.disabled=false;}});
  examPanel.append(ef);if(exam)examPanel.append(button('Gérer les questions de l’examen final',()=>questionManager(host,exam,true),'secondary'));host.append(examPanel);
 }
}

async function questionManager(host,parent,final){
 const table=final?'final_exam_questions':'training_questions',fk=final?'final_exam_id':'session_id';const r=await db.from(table).select('*').eq(fk,parent.id).order('order_index');if(r.error){message(host,r.error.message,true);return;}
 const panel=node('section',{class:'lms-card'});panel.append(node('h4',{text:final?'Questions de l’examen final':'Évaluation de la séance '+parent.order_index}));
 const form=node('form',{class:'lms-grid'}),qid=input('hidden'),order=input('number','1',String((r.data||[]).length+1)),type=select([{value:'multiple_choice',label:'QCM — une réponse'},{value:'multiple_select',label:'QCM — plusieurs réponses'},{value:'true_false',label:'Vrai / Faux — automatique'},{value:'short_answer',label:'Réponse rédigée — correction manuelle'},{value:'file_upload',label:'Copie PDF — correction manuelle'}]),prompt=area('Énoncé de la question'),opts=area('Une proposition par ligne'),answer=area('Réponse exacte (une par ligne pour les réponses multiples)'),points=input('number','1','1'),explain=area('Explication facultative');prompt.required=true;points.min='.1';points.step='.1';
 form.append(field('Ordre',order),field('Type',type),field('Énoncé',prompt,true),field('Propositions QCM',opts,true),field('Bonne réponse',answer),field('Points',points),field('Explication',explain,true));type.addEventListener('change',()=>{opts.closest('label').style.display=['multiple_choice','multiple_select'].includes(type.value)?'grid':'none';answer.closest('label').style.display=['short_answer','file_upload'].includes(type.value)?'none':'grid';answer.required=['multiple_choice','multiple_select','true_false'].includes(type.value);answer.placeholder=type.value==='true_false'?'true, false, vrai ou faux':type.value==='multiple_select'?'Une bonne réponse par ligne':'Réponse exacte';});type.dispatchEvent(new Event('change'));
 const save=node('button',{type:'submit',class:'lms-btn primary',text:'Ajouter la question'});form.append(node('div',{class:'lms-actions full'},save));form.addEventListener('submit',async e=>{e.preventDefault();save.disabled=true;try{const t=type.value,options=['multiple_choice','multiple_select'].includes(t)?opts.value.split('\n').map(x=>x.trim()).filter(Boolean):[];if(t==='multiple_choice'&&(options.length<2||!options.includes(answer.value.trim())))throw Error('Ajoutez au moins deux propositions et indiquez exactement la bonne réponse.');if(t==='multiple_select'){const keys=answer.value.split('\n').map(x=>x.trim()).filter(Boolean);if(options.length<2||!keys.length||keys.some(x=>!options.includes(x)))throw Error('Indiquez les bonnes réponses parmi les propositions.');}let correct='manual_review';if(t==='multiple_choice')correct=answer.value.trim();if(t==='multiple_select')correct=answer.value.split('\n').map(x=>x.trim()).filter(Boolean);if(t==='true_false'){if(!['true','false','vrai','faux'].includes(answer.value.trim().toLowerCase()))throw Error('Indiquez true, false, vrai ou faux.');correct=['true','vrai'].includes(answer.value.trim().toLowerCase());}const rpc=final?'admin_upsert_final_question':'admin_upsert_training_question',args=final?{p_question_id:qid.value||null,p_final_exam_id:parent.id,p_prompt:prompt.value.trim(),p_question_type:t,p_options:options,p_points:Number(points.value),p_correct_answer:correct,p_explanation:explain.value.trim()||null}:{p_question_id:qid.value||null,p_session_id:parent.id,p_prompt:prompt.value.trim(),p_question_type:t,p_options:options,p_points:Number(points.value),p_correct_answer:correct,p_explanation:explain.value.trim()||null};const saved=await db.rpc(rpc,args);if(saved.error)throw saved.error;const updated=await db.from(table).update({order_index:Number(order.value)}).eq('id',saved.data);if(updated.error)throw updated.error;await questionManager(host,parent,final);}catch(x){message(form,x.message,true);}finally{save.disabled=false;}});
 panel.append(button(parent.program_id?'← Retour au programme':'← Retour aux examens programmés',async()=>{if(!parent.program_id){await examDirectory(host);return;}const pr=await db.from('training_programs').select('*').eq('id',parent.program_id).single();if(pr.error)message(panel,pr.error.message,true);else manageProgram(host,pr.data);},'secondary'),form);(r.data||[]).forEach(q=>{const c=node('div',{class:'lms-card'},[node('p',{class:'lms-meta',text:'Question '+q.order_index+' · '+q.question_type+' · '+q.points+' point(s)'}),node('p',{text:q.prompt})]);c.append(button('Modifier',()=>{qid.value=q.id;order.value=q.order_index;type.value=q.question_type;prompt.value=q.prompt;opts.value=(q.options||[]).join('\n');points.value=q.points;answer.value='';explain.value='';type.dispatchEvent(new Event('change'));save.textContent='Mettre à jour la question';jumpTo(form);},'secondary'),button('Supprimer',async()=>{if(!confirm('Supprimer cette question ?'))return;const d=await db.from(table).delete().eq('id',q.id);if(d.error)message(panel,d.error.message,true);else questionManager(host,parent,final);},'danger'));panel.append(c);});host.replaceChildren(panel);
}

async function reviewQueue(host){
 host.replaceChildren();
 const [a,b,papers]=await Promise.all([
  db.from('training_attempts').select('*').eq('status','pending_review').order('submitted_at'),
  db.from('final_exam_attempts').select('*').eq('status','pending_review').order('submitted_at'),
  db.from('paper_exam_attempts').select('*').eq('status','pending_review').order('submitted_at')
 ]);
 if(a.error||b.error||papers.error){host.append(note((a.error||b.error||papers.error).message,true));return;}
 const all=[...(a.data||[]).map(x=>({...x,kind:'session'})),...(b.data||[]).map(x=>({...x,kind:'final'})),...(papers.data||[]).map(x=>({...x,kind:'paper'}))];
 if(!all.length){host.append(note('Aucune copie en attente de correction.'));return;}
 for(const item of all){
  if(item.kind==='paper'){
   const parent=item.session_id?await db.from('training_sessions').select('title,order_index').eq('id',item.session_id).maybeSingle():await db.from('final_exams').select('title').eq('id',item.final_exam_id).maybeSingle();
   const title=parent.data?.title||'Épreuve papier';
   const c=node('div',{class:'lms-card'},[node('h4',{text:title}),node('p',{class:'lms-meta',text:'Copie papier · Étudiant '+item.student_id+' · Soumise le '+new Date(item.submitted_at).toLocaleString('fr-FR')})]);
   if(item.submission_path){const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(item.submission_path,3600);if(signed.error)c.append(note('Copie inaccessible : '+signed.error.message,true));else c.append(node('p',{},node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Ouvrir / télécharger la copie de l’étudiant ↗'})));}
   const grade=input('number','Note sur 20','0');grade.min='0';grade.max='20';grade.step='.25';c.append(field('Note attribuée /20',grade));
   c.append(button('Valider la correction',async()=>{const r=await db.rpc('review_paper_exam_attempt',{p_attempt_id:item.id,p_score:Number(grade.value)});if(r.error)message(c,r.error.message,true);else{message(c,'Note : '+r.data.score+'/20 — '+(r.data.passed?'validé':'non validé'));await reviewQueue(host);}}));
   host.append(c);continue;
  }
  const table=item.kind==='session'?'training_questions':'final_exam_questions',fk=item.kind==='session'?'session_id':'final_exam_id',parent=item.session_id||item.final_exam_id;
  const qs=await db.from(table).select('id,prompt,question_type,points').eq(fk,parent).in('question_type',['short_answer','file_upload']);
  const max=(qs.data||[]).reduce((n,q)=>n+Number(q.points),0);
  const c=node('div',{class:'lms-card'},[node('h4',{text:item.kind==='session'?'Évaluation de séance':'Examen final'}),node('p',{class:'lms-meta',text:'Étudiant '+item.student_id+' · points automatiques '+item.auto_points+'/'+item.max_points})]);
  for(const q of (qs.data||[])){
   const val=String(item.answers?.[q.id]??'');c.append(node('p',{text:q.prompt+' — '+(val.startsWith('storage:')?'Fichier joint :':'Réponse :')}));
   if(val.startsWith('storage:')){const bits=val.split(':');const signed=await db.storage.from(bits[1]).createSignedUrl(bits.slice(2).join(':'),3600);if(signed.error)c.append(note('Fichier inaccessible : '+signed.error.message,true));else c.append(node('p',{},node('a',{href:signed.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Ouvrir / télécharger le travail joint ↗'})));}
   else c.append(node('p',{class:'lms-content',text:val}));
  }
  const grade=input('number','Note définitive sur 20','0');grade.min='0';grade.max='20';grade.step='.25';c.append(field('Donner la note définitive',grade));
  c.append(button('Valider la correction',async()=>{const fn=item.kind==='session'?'review_training_attempt_score':'review_final_exam_attempt_score';const r=await db.rpc(fn,{p_attempt_id:item.id,p_score:Number(grade.value)});if(r.error)message(c,r.error.message,true);else{message(c,'Note finale : '+r.data.score+'/20 — '+(r.data.passed?'réussi':'non validé'));await reviewQueue(host);}}));
  host.append(c);
 }
}
async function loadPdfLibrary(){
 if(window.jspdf?.jsPDF)return window.jspdf.jsPDF;
 await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js';s.onload=resolve;s.onerror=()=>reject(Error('La bibliothèque PDF est indisponible. Vérifiez votre connexion Internet.'));document.head.append(s);});
 if(!window.jspdf?.jsPDF)throw Error('Impossible de préparer le document PDF.');
 return window.jspdf.jsPDF;
}
async function downloadTranscript(records,student,semesterCount){
 const {data:{user},error}=await db.auth.getUser();if(error||!user)throw Error('Session étudiant introuvable.');
 const pr=await db.from('profiles').select('last_name,first_names,academic_year,filiere').eq('id',user.id).maybeSingle();if(pr.error)throw pr.error;
 const name=[pr.data?.first_names,pr.data?.last_name].filter(Boolean).join(' ').trim()||user.email||'Étudiant';
 const templateResult=await db.from('transcript_templates').select('template_image_path').eq('id','00000000-0000-4000-8000-000000000001').maybeSingle();if(templateResult.error)throw templateResult.error;
 const templatePath=templateResult.data?.template_image_path||null;
 const pdf= new (await loadPdfLibrary())({orientation:'portrait',unit:'mm',format:'a4'}),w=210;
 let y=18;
 if(templatePath){
  const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(templatePath,3600);if(signed.error)throw signed.error;
  const response=await fetch(signed.data.signedUrl);if(!response.ok)throw Error('Impossible de charger le modèle image du relevé.');
  const blob=await response.blob();
  const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Lecture du modèle image impossible.'));reader.readAsDataURL(blob);});
  pdf.addImage(dataUrl,templatePath.toLowerCase().endsWith('.png')?'PNG':'JPEG',0,0,210,297);
  y=78;pdf.setFont('times','bold');pdf.setFontSize(14);pdf.setTextColor(20,55,87);pdf.text('RELEVÉ PROVISOIRE DE NOTES',w/2,y,{align:'center'});y+=9;
  pdf.setFont('helvetica','normal');pdf.setFontSize(9);pdf.text(name,w/2,y,{align:'center'});y+=5;
  pdf.text('Filière : '+(pr.data?.filiere||'—')+'  ·  Année académique : '+(pr.data?.academic_year||'—'),w/2,y,{align:'center'});y+=8;
 }else{
  const lines=['INSTITUT DE FORMATION PROFESSIONNELLE EN ARTS ET SCIENCES PLURIDISCIPLINAIRES — IFPASP-W','RELEVÉ PROVISOIRE DE NOTES',name,'Filière : '+(pr.data?.filiere||'—'),'Année académique : '+(pr.data?.academic_year||'—')];
 pdf.setFont('times','bold');pdf.setFontSize(13);pdf.setTextColor(20,55,87);
 for(const line of lines){if(line.includes('{{subjects_table}}'))break;const clean=line.replace(/<[^>]*>/g,'').trim();if(!clean)continue;const wrapped=pdf.splitTextToSize(clean,180);pdf.text(wrapped,w/2,y,{align:'center'});y+=wrapped.length*6+2;}
 y+=4;
 }
pdf.setFont('helvetica','bold');pdf.setFontSize(9);pdf.setTextColor(20,55,87);
 pdf.text('SEMESTRE',15,y);pdf.text('MATIÈRE',43,y);pdf.text('NOTE /20',145,y,{align:'center'});pdf.text('RÉSULTAT',180,y,{align:'center'});
 y+=3;pdf.setDrawColor(150,165,180);pdf.line(14,y,196,y);y+=6;
 for(let sem=1;sem<=semesterCount;sem++){
  const rows=records.filter(r=>r.semester===sem);if(!rows.length)continue;
  if(y>270){pdf.addPage();y=18;}
  pdf.setFont('helvetica','bold');pdf.setFontSize(9);pdf.text('Semestre '+sem,15,y);y+=6;
  for(const r of rows){
   const nameLines=pdf.splitTextToSize(r.subject.name,94),height=Math.max(6,nameLines.length*4.5);
   if(y+height>278){pdf.addPage();y=18;}
   pdf.setFont('helvetica','normal');pdf.setFontSize(8.5);pdf.text('S'+sem,15,y);pdf.text(nameLines,43,y);
   pdf.text(r.score===null||r.score===undefined?'—':Number(r.score).toFixed(2),145,y,{align:'center'});
   pdf.setTextColor(r.validated?20:150,r.validated?110:55,r.validated?65:55);pdf.text(r.validated?'VALIDÉE':r.pending?'NON VALIDÉE (CORRECTION)':'NON VALIDÉE',180,y,{align:'center'});pdf.setTextColor(35,45,55);
   y+=height+2;pdf.setDrawColor(225,230,235);pdf.line(14,y-1,196,y-1);
  }
 }
 if(y>270){pdf.addPage();y=18;}else y+=8;
 pdf.setFont('helvetica','italic');pdf.setFontSize(8);pdf.setTextColor(90,100,110);
 pdf.text('Document provisoire généré automatiquement par l’IFPASP-W.',15,Math.min(y,278));
 pdf.setFontSize(7);pdf.text('Relevé provisoire · Généré le '+new Date().toLocaleDateString('fr-FR'),15,287);
 pdf.save('Releve-provisoire-IFPASP-W-'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-')+'.pdf');
}
async function downloadDiploma(program,score){
 const eligibility=await db.rpc('get_student_diploma_status');if(eligibility.error)throw eligibility.error;if(!eligibility.data?.eligible)throw Error('Le diplôme est accessible uniquement après validation de toutes les matières de votre filière.');
 const {data:{user},error}=await db.auth.getUser();if(error||!user)throw Error('Session étudiant introuvable.');
 const pr=await db.from('profiles').select('last_name,first_names').eq('id',user.id).maybeSingle();if(pr.error)throw pr.error;
 const name=[pr.data?.first_names,pr.data?.last_name].filter(Boolean).join(' ').trim()||user.user_metadata?.first_names||user.user_metadata?.last_name||user.email;
 const JsPDF=await loadPdfLibrary(),pdf=new JsPDF({orientation:'landscape',unit:'mm',format:'a4'});
 const w=297,h=210;
 pdf.setFillColor(250,250,247);pdf.rect(0,0,w,h,'F');
 pdf.setDrawColor(20,55,87);pdf.setLineWidth(1.4);pdf.rect(9,9,w-18,h-18);
 pdf.setLineWidth(.35);pdf.rect(13,13,w-26,h-26);
 pdf.setTextColor(20,55,87);pdf.setFont('times','bold');pdf.setFontSize(17);pdf.text('INSTITUT DE FORMATION PROFESSIONNELLE',w/2,30,{align:'center'});
 pdf.setFontSize(14);pdf.text('EN ARTS ET SCIENCES PLURIDISCIPLINAIRES — IFPASP-W',w/2,39,{align:'center'});
 pdf.setDrawColor(181,143,67);pdf.setLineWidth(.8);pdf.line(55,47,w-55,47);
 pdf.setFontSize(29);pdf.setTextColor(153,116,45);pdf.text('DIPLÔME DE FORMATION',w/2,66,{align:'center'});
 pdf.setFont('times','italic');pdf.setFontSize(15);pdf.setTextColor(55,65,75);pdf.text('Il est décerné à',w/2,83,{align:'center'});
 pdf.setFont('times','bold');pdf.setFontSize(25);pdf.setTextColor(20,55,87);pdf.text(name,w/2,101,{align:'center',maxWidth:235});
 pdf.setFont('times','normal');pdf.setFontSize(14);pdf.setTextColor(55,65,75);pdf.text('pour avoir suivi et validé avec succès le programme de formation :',w/2,116,{align:'center'});
 pdf.setFont('times','bold');pdf.setFontSize(19);pdf.setTextColor(20,55,87);pdf.text(program.title,w/2,130,{align:'center',maxWidth:235});
 pdf.setFont('times','normal');pdf.setFontSize(12);pdf.setTextColor(65,75,85);pdf.text('Domaine : '+(program.domain||'Formation générale'),w/2,142,{align:'center'});
 pdf.text('Toutes les matières de la filière ont été validées.',w/2,151,{align:'center'});
 pdf.text('Délivré le '+new Date().toLocaleDateString('fr-FR'),w/2,164,{align:'center'});
 pdf.setDrawColor(20,55,87);pdf.line(35,180,105,180);pdf.line(192,180,262,180);
 pdf.setFontSize(10);pdf.text('La Direction',70,186,{align:'center'});pdf.text('Le/la titulaire',227,186,{align:'center'});
 pdf.setFontSize(8);pdf.setTextColor(100,100,100);pdf.text('Document généré automatiquement par le portail IFPASP-W · Référence : '+user.id.slice(0,8).toUpperCase()+'-'+program.id.slice(0,8).toUpperCase(),w/2,197,{align:'center'});
 pdf.save('Diplome-IFPASP-W-'+name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-')+'.pdf');
}
async function uploadStudentFile(file,userId,folder){
 if(!file)throw Error('Joignez le fichier demandé.');
 if(file.size>15*1024*1024)throw Error('Le fichier dépasse la limite de 15 Mo.');
 const allowed=['application/pdf'];
 if(!allowed.includes(file.type))throw Error('La copie doit obligatoirement être fournie au format PDF.');
 const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'-').slice(-100)||'travail';
 const path=userId+'/'+folder+'/'+crypto.randomUUID()+'-'+safe;
 const {error}=await db.storage.from('ifpasp-student-work').upload(path,file,{contentType:file.type,upsert:false});
 if(error)throw error;
 return 'storage:ifpasp-student-work:'+path;
}

async function uploadAdminPaper(file,ownerId){
 if(!file)return null;
 const allowed=['application/pdf','image/jpeg','image/png','image/webp'];
 if(!allowed.includes(file.type))throw Error('L’épreuve doit être un fichier PDF ou une image JPG, PNG ou WEBP.');
 if(file.size>20*1024*1024)throw Error('L’épreuve ne doit pas dépasser 20 Mo.');
 const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'-').slice(-90)||'epreuve';
 const path='exam-papers/'+ownerId+'/'+crypto.randomUUID()+'-'+safe;
 const {error}=await db.storage.from('ifpasp-student-work').upload(path,file,{contentType:file.type,upsert:false});
 if(error)throw error;return path;
}
async function renderStudent(root){
 root.replaceChildren();
 const me0=await db.auth.getUser(),u0=me0.data?.user,access0=u0?await db.from('profiles').select('payment_status').eq('id',u0.id).maybeSingle():{data:null};if(access0.error)throw access0.error;const paymentLocked=access0.data?.payment_status!=='paid';
 const nav=node('div',{class:'lms-student-home'}),sections=node('div',{class:'lms-student-sections'}),pages=new Map();
 const definitions=[
  {id:'profile',icon:'♙',title:'Mon profil',desc:'Mes informations personnelles et scolaires.'},
  {id:'school',icon:'▤',title:'Ma vie scolaire',desc:'Mon parcours, ma progression et mon diplôme.'},
  {id:'subjects',icon:'▦',title:'Mes matières',desc:'Les matières et leçons à suivre.'},
  {id:'lessons',icon:'▣',title:'Revoir mes leçons',desc:'Retrouver les matières déjà étudiées.'},
  {id:'exams',icon:'▣',title:'Mes examens',desc:'Mes examens programmés et mes compositions.'},
  {id:'claims',icon:'✉',title:'Réclamations',desc:'Envoyer une demande et suivre son traitement.'},
  {id:'enrollment-sheet',icon:'▧',title:'Inscription et paiement',desc:'Consulter votre dossier, payer les frais et télécharger vos fiches.'},
  {id:'diplomas',icon:'🏅',title:'Attestations et diplômes',desc:'Suivre mon admissibilité et obtenir mon diplôme.'}
 ];
 const hero=node('section',{class:'lms-portal-hero lms-student-hero'},[node('div',{class:'lms-portal-hero-copy'},[node('span',{class:'lms-hero-kicker',text:'IFPASP-W · ESPACE ÉTUDIANT'}),node('h2',{text:'Votre avenir se construit ici.'}),node('p',{text:'Retrouvez votre parcours, vos cours et vos résultats dans un espace pensé pour apprendre et progresser à votre rythme.'}),node('span',{class:'lms-hero-tag',text:'Apprendre · Progresser · Réussir'})])]);
 const style=node('style');style.textContent=`
 .lms-portal-hero{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:245px;margin:0 0 24px;padding:clamp(24px,4vw,42px);border-radius:22px;color:#fff;background-size:cover;background-position:center;box-shadow:0 18px 38px rgba(15,35,60,.16)}
 .lms-portal-hero:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(9,27,49,.96),rgba(9,27,49,.78) 56%,rgba(9,27,49,.18))}
 .lms-student-hero{background-image:url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=85')}
 .lms-portal-hero-copy{max-width:690px}.lms-hero-kicker{display:inline-flex;padding:7px 11px;border:1px solid rgba(255,255,255,.3);border-radius:30px;background:rgba(255,255,255,.12);font-size:10px;font-weight:800;letter-spacing:.14em}
 .lms-portal-hero h2{margin:17px 0 10px!important;color:#fff!important;font:700 clamp(28px,4vw,43px)/1.12 Georgia,serif!important;max-width:620px}
 .lms-portal-hero p{max-width:590px;margin:0;color:rgba(255,255,255,.88);font-size:14px;line-height:1.7}
 .lms-hero-tag{display:inline-block;margin-top:18px;color:#f5d89a;font-size:11px;font-weight:800;letter-spacing:.08em}
 #ifpaspLmsStudent .lms-student-home{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:8px 0 24px}
 #ifpaspLmsStudent .lms-student-option{min-height:138px;padding:20px;text-align:left;border:1px solid #e0e7ef;border-radius:14px;background:#fff;cursor:pointer;box-shadow:0 8px 22px rgba(16,44,77,.06);transition:transform .18s,box-shadow .18s}
 #ifpaspLmsStudent .lms-student-option:hover{transform:translateY(-2px);box-shadow:0 13px 28px rgba(16,44,77,.11)}
 body.ifpasp-portal-only #dashboard #ifpaspLmsStudent .lms-student-option{background:#fff!important;color:#173d60!important;border:1px solid #e0e7ef!important;padding:20px!important;text-align:left!important;min-height:138px!important}
 body.ifpasp-portal-only #dashboard #ifpaspLmsStudent .lms-student-option .student-icon{background:#edf2f7!important;color:#173d60!important}

 #ifpaspLmsStudent .lms-student-option .student-icon{display:grid;place-items:center;width:42px;height:42px;margin-bottom:13px;border-radius:12px;background:#edf2f7;color:#173d60;font-size:21px}
 #ifpaspLmsStudent .lms-student-option strong{display:block;color:#153653;font:600 17px Georgia,serif}
 #ifpaspLmsStudent .lms-student-option small{display:block;margin-top:6px;color:#718198;line-height:1.45;font-size:12px}
 #ifpaspLmsStudent .lms-student-section{border:1px solid #e2e8ef;background:#fff;border-radius:14px;padding:clamp(14px,2.5vw,24px);box-shadow:0 10px 26px rgba(16,44,77,.05)}
 #ifpaspLmsStudent .lms-student-section-head{display:flex;align-items:center;gap:13px;padding-bottom:15px;margin-bottom:18px;border-bottom:1px solid #e8edf2}
 #ifpaspLmsStudent .lms-student-section-head h3{margin:0;font:500 24px Georgia,serif;color:#153653}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option{position:relative;overflow:hidden;min-height:158px!important;border:1px solid rgba(255,255,255,.85)!important;border-radius:17px!important;box-shadow:0 10px 24px rgba(16,44,77,.075)!important;transition:transform .2s,box-shadow .2s!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+1){background:linear-gradient(135deg,#eaf3ff,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+2){background:linear-gradient(135deg,#e5f7f3,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+3){background:linear-gradient(135deg,#f0ecff,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+4){background:linear-gradient(135deg,#fff3e4,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+5){background:linear-gradient(135deg,#ffeaf0,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+6){background:linear-gradient(135deg,#eaf4fb,#fff)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option .student-icon{width:46px!important;height:46px!important;border-radius:15px!important;background:linear-gradient(135deg,#245b91,#438bc4)!important;color:#fff!important;box-shadow:0 7px 16px rgba(30,78,124,.15)}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+2) .student-icon{background:linear-gradient(135deg,#087d79,#42aaa0)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+3) .student-icon{background:linear-gradient(135deg,#6250a7,#9380d5)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+4) .student-icon{background:linear-gradient(135deg,#a96b17,#d9a342)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+5) .student-icon{background:linear-gradient(135deg,#a43e62,#d66c8c)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option:nth-child(6n+6) .student-icon{background:linear-gradient(135deg,#245b91,#438bc4)!important}
 body.ifpasp-portal-only #ifpaspLmsStudent .lms-student-option strong{font-family:Inter,Arial,sans-serif!important;font-weight:800!important}
 @media(max-width:600px){.lms-portal-hero{min-height:215px;padding:22px;border-radius:16px}.lms-portal-hero h2{font-size:27px!important}.lms-portal-hero p{font-size:12px}}
 @media(max-width:520px){#ifpaspLmsStudent .lms-student-home{grid-template-columns:1fr 1fr;gap:9px}#ifpaspLmsStudent .lms-student-option{padding:14px;min-height:125px}#ifpaspLmsStudent .lms-student-option strong{font-size:15px}#ifpaspLmsStudent .lms-student-option small{font-size:11px}}
 `;
 root.append(hero,style,nav,sections);
 const showHome=()=>{sections.replaceChildren();nav.hidden=false;jumpTo(root);};
 const openPage=id=>{nav.hidden=true;sections.replaceChildren();const def=definitions.find(x=>x.id===id),page=pages.get(id)||node('div');const section=node('section',{class:'lms-student-section'});section.append(node('div',{class:'lms-student-section-head'},[button('← Options',showHome,'secondary'),node('h3',{text:def.title})]),page);sections.append(section);jumpTo(section);};
 definitions.filter(def=>!paymentLocked||def.id==='enrollment-sheet').forEach(def=>nav.append(node('button',{type:'button',class:'lms-student-option',onclick:()=>openPage(def.id)},[node('span',{class:'student-icon',text:def.icon}),node('strong',{text:def.title}),node('small',{text:def.desc})])));
 const staging=node('div');if(!paymentLocked)await renderStudentContent(staging);
 const profilePage=node('div'),schoolPage=node('div'),subjectsPage=node('div'),lessonsPage=node('div'),examsPage=node('div'),claimsPage=node('div');
 const me=await db.auth.getUser(),user=me.data?.user;
 const pr=user?await db.from('profiles').select('last_name,first_names,email,filiere,parcours,study_level,enrollment_status,academic_year,payment_status').eq('id',user.id).maybeSingle():{data:null};if(pr.error)throw pr.error;
 const p=pr.data||{},profileGrid=node('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px'});
 [['Nom et prénoms',[p.first_names,p.last_name].filter(Boolean).join(' ')||'—'],['Adresse e-mail',p.email||user?.email||'—'],['Filière',p.filiere||'—'],['Parcours',p.parcours||'—'],['Niveau d’étude',p.study_level||'—'],['Année académique',p.academic_year||'—'],['Statut du dossier',p.enrollment_status==='validated'?'Inscription validée':p.enrollment_status==='pending'?'En attente de validation':p.enrollment_status||'—']].forEach(([label,value])=>profileGrid.append(node('div',{class:'lms-card',style:'margin:0'},[node('span',{class:'lms-small',text:label}),node('strong',{text:String(value),style:'display:block;color:#1c3e5d;margin-top:5px;overflow-wrap:anywhere'})])));
 profilePage.append(profileGrid);
 for(const item of [...staging.children]){
   if(item.classList?.contains('lms-panel')&&item.classList.contains('lms-active-subjects'))subjectsPage.append(item);
   else if(item.classList?.contains('lms-panel')&&item.classList.contains('lms-review-lessons'))lessonsPage.append(item);
   else if(item.tagName==='DETAILS'&&item.querySelector('summary')?.textContent?.toLowerCase().includes('réclamations')){item.open=true;claimsPage.append(item);}
   else if(item.classList?.contains('lms-panel')&&item.querySelector('h3')?.textContent?.includes('Examens programmés'))examsPage.append(item);
   else schoolPage.append(item);
  }
  if(!subjectsPage.childNodes.length)subjectsPage.append(note('Aucune matière n’est encore programmée pour votre profil.'));
  if(!lessonsPage.childNodes.length)lessonsPage.append(note('Aucune leçon terminée pour le moment.'));
  if(!examsPage.childNodes.length)examsPage.append(note('Aucun examen n’est actuellement programmé pour votre profil.'));
  if(!claimsPage.childNodes.length)claimsPage.append(note('Aucune réclamation enregistrée.'));

 const enrollmentPage=node('div'),diplomaPage=node('div'),application=user?.user_metadata?.student_application||{};
 const escHtml=v=>String(v??'—').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const val=(k,f='—')=>application[k]!==undefined&&application[k]!==''?application[k]:f;
 const rows=items=>items.map(([k,v])=>'<tr><th>'+escHtml(k)+'</th><td>'+escHtml(v||'—')+'</td></tr>').join('');
 const domains=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle'];
 const rawDomain=val('domaine',p.filiere||'—'),domain=/^\d+$/.test(String(rawDomain))?domains[Number(rawDomain)]||rawDomain:rawDomain;
 const identity=val('identite',[p.first_names,p.last_name].filter(Boolean).join(' ')||user?.email||'—');
 const makeSheet=()=>{
  const html='<!doctype html><html lang="fr"><head><meta charset="utf-8"><base href="'+location.origin+'/"><title>Fiche d’inscription IFPASP-W</title><style>*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#172b40;max-width:850px;margin:24px auto;padding:0 20px}header{display:flex;align-items:center;gap:18px;border-bottom:3px solid #c5a45d;padding-bottom:14px;margin-bottom:18px}header img{width:92px;height:76px;object-fit:contain}h1{font-size:19px;margin:0 0 5px;color:#12395f}header p{margin:3px 0;color:#52657a;font-size:10px}.meta{display:flex;justify-content:space-between;gap:12px;margin:12px 0 18px;font-size:11px}h2{font-size:13px;background:#edf2f6;padding:8px;margin:16px 0 7px;color:#12395f}table{width:100%;border-collapse:collapse;margin-bottom:8px}th,td{border:1px solid #aeb9c4;padding:6px 8px;text-align:left;vertical-align:top}th{width:34%;background:#f8fafc}.sign{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:34px}.sign div{border-top:1px solid #68798a;padding-top:7px;text-align:center;min-height:54px}.foot{border-top:1px solid #c8d0d8;margin-top:20px;padding-top:8px;text-align:center;color:#52657a;font-size:9px}@page{size:A4;margin:14mm}@media print{body{margin:0;padding:0;max-width:none}}</style></head><body>'+
  '<header><img src="/assets/logo-ifpaspw.jpg" alt="Logo IFPASP-W"><div><h1>IFPASP-W’s</h1><p>INSTITUT DE FORMATION PROFESSIONNELLE EN ARTS ET SCIENCES PLURIDISCIPLINAIRES</p><p>Kara–Tomdè, route de Kétao, ancien JVA, villa collée à la mosquée Aladji-Ankou</p><p>WhatsApp : +228 90 00 54 72 · institutaliama.tg@gmail.com</p></div></header>'+
  '<div class="meta"><strong>FICHE OFFICIELLE DE RENSEIGNEMENTS ET D’INSCRIPTION</strong><strong>N° : '+escHtml(user?.id?.slice(0,8)?.toUpperCase()||'À ATTRIBUER')+'</strong></div><div class="meta"><span>Étudiant : <b>'+escHtml(identity)+'</b></span><span>Éditée le : '+new Date().toLocaleDateString('fr-FR')+'</span></div>'+
  '<h2>PIÈCE 2 — A. ÉTAT CIVIL</h2><table>'+rows([['Nom(s) et prénom(s)',identity],['Sexe',val('sexe')],['Date de naissance',val('naissance')],['Lieu de naissance',val('lieu_naissance')],['Nationalité',val('nationalite')],['Situation matrimoniale',val('matrimoniale')],['Adresse de résidence',val('adresse')],['Téléphone / WhatsApp',val('telephone')],['Adresse e-mail',val('email',user?.email||'—')],['Personne à contacter en cas d’urgence',val('urgence')],['Téléphone de la personne à contacter',val('tel_urgence')]])+'</table>'+
  '<h2>PIÈCE 2 — B. NIVEAU D’ÉTUDES ET SITUATION PROFESSIONNELLE</h2><table>'+rows([['Dernier diplôme obtenu',val('diplome')],['Année d’obtention',val('annee_diplome')],['Établissement fréquenté',val('etablissement')],['Profession actuelle',val('profession')],['Employeur, le cas échéant',val('employeur')],['Situation actuelle',val('situation')]])+'</table>'+
  '<h2>PIÈCE 3 — CHOIX DE LA FORMATION</h2><table>'+rows([['Domaine sélectionné',domain],['Intitulé de la formation / module',val('module',p.parcours||'—')],['Spécialité ou option',val('specialite')],['Objectif professionnel du candidat',val('objectif')]])+'</table>'+
  '<h2>PIÈCE 4 — DURÉE, FORMAT ET MODALITÉS DE FORMATION</h2><table>'+rows([['Format de formation',val('format')],['Modalité pédagogique',val('modalite')],['Horaire souhaité',val('horaire')],['Module / compétence recherchée (à la carte)',val('carte')],['Durée souhaitée (à la carte)',val('duree_carte')],['Nombre d’heures souhaité',val('heures_carte')]])+'</table>'+
  '<div class="sign"><div>Signature de l’étudiant</div><div>Réservé à l’administration<br>Visa, signature et cachet</div></div><div class="foot">IFPASP-W’s · Des formations professionnelles accessibles pour construire votre avenir · Document généré depuis l’espace étudiant.</div></body></html>';
  return html;
 };
 const downloadEnrollmentPdf=async()=>{
  const JsPDF=await loadPdfLibrary(),pdf=new JsPDF({orientation:'portrait',unit:'mm',format:'a4'}),left=14,right=196,width=182,labelW=58,valueW=120;
  let y=15;
  const addHeader=()=>{
   pdf.setTextColor(18,55,88);pdf.setFont('times','bold');pdf.setFontSize(15);pdf.text('IFPASP-W’s',left+30,y+5);
   pdf.setFont('helvetica','bold');pdf.setFontSize(8);pdf.text('INSTITUT DE FORMATION PROFESSIONNELLE EN ARTS ET SCIENCES PLURIDISCIPLINAIRES',left+30,y+11);
   pdf.setFont('helvetica','normal');pdf.setFontSize(7);pdf.text('Kara–Tomdè, route de Kétao, ancien JVA, villa collée à la mosquée Aladji-Ankou',left+30,y+16);
   pdf.text('WhatsApp : +228 90 00 54 72 · institutaliama.tg@gmail.com',left+30,y+21);
   pdf.setDrawColor(181,143,67);pdf.setLineWidth(.7);pdf.line(left,y+26,right,y+26);y+=32;
  };
  try{const response=await fetch('/assets/logo-ifpaspw.jpg');if(response.ok){const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});pdf.addImage(data,'JPEG',left,y-3,24,22);}}catch{}
  addHeader();
  pdf.setFont('helvetica','bold');pdf.setFontSize(11);pdf.setTextColor(18,55,88);pdf.text('FICHE OFFICIELLE DE RENSEIGNEMENTS ET D’INSCRIPTION',left,y);y+=6;
  pdf.setFont('helvetica','normal');pdf.setFontSize(8);pdf.text('N° étudiant : '+String(user?.id||'').slice(0,8).toUpperCase()+'     Éditée le : '+new Date().toLocaleDateString('fr-FR'),left,y);y+=7;
  const section=(title,items)=>{
   if(y>267){pdf.addPage();y=18;}
   pdf.setFillColor(237,242,247);pdf.setTextColor(18,55,88);pdf.rect(left,y,width,7,'F');pdf.setFont('helvetica','bold');pdf.setFontSize(9);pdf.text(title,left+2,y+4.8);y+=8;
   for(const [label,value] of items){
    const l=pdf.splitTextToSize(String(label),labelW-4),v=pdf.splitTextToSize(String(value||'—'),valueW-4),height=Math.max(7,Math.max(l.length,v.length)*3.7+3);
    if(y+height>280){pdf.addPage();y=16;}
    pdf.setDrawColor(175,187,198);pdf.setLineWidth(.2);pdf.rect(left,y,labelW,height);pdf.rect(left+labelW,y,valueW,height);
    pdf.setFont('helvetica','bold');pdf.setFontSize(7.5);pdf.setTextColor(35,54,73);pdf.text(l,left+2,y+4.5);
    pdf.setFont('helvetica','normal');pdf.setTextColor(35,54,73);pdf.text(v,left+labelW+2,y+4.5);y+=height;
   }
   y+=4;
  };
  section('PIÈCE 2 — A. ÉTAT CIVIL',[['Nom(s) et prénom(s)',identity],['Sexe',val('sexe')],['Date de naissance',val('naissance')],['Lieu de naissance',val('lieu_naissance')],['Nationalité',val('nationalite')],['Situation matrimoniale',val('matrimoniale')],['Adresse de résidence',val('adresse')],['Téléphone / WhatsApp',val('telephone')],['Adresse e-mail',user?.email||'—'],['Personne à contacter en cas d’urgence',val('urgence')],['Téléphone de la personne à contacter',val('tel_urgence')]]);
  section('PIÈCE 2 — B. NIVEAU D’ÉTUDES ET SITUATION PROFESSIONNELLE',[['Dernier diplôme obtenu',val('diplome')],['Année d’obtention',val('annee_diplome')],['Établissement fréquenté',val('etablissement')],['Profession actuelle',val('profession')],['Employeur, le cas échéant',val('employeur')],['Situation actuelle',val('situation')]]);
  section('PIÈCE 3 — CHOIX DE LA FORMATION',[['Domaine sélectionné',domain],['Intitulé précis du module choisi',val('module',p.parcours||'—')],['Spécialité ou option',val('specialite')],['Objectif professionnel du candidat',val('objectif')]]);
  section('PIÈCE 4 — DURÉE, FORMAT ET MODALITÉS DE FORMATION',[['Format de formation',val('format')],['Modalité pédagogique',val('modalite')],['Horaire souhaité',val('horaire')],['Module ou compétence recherchée (à la carte)',val('carte')],['Durée souhaitée',val('duree_carte')],['Nombre d’heures souhaité',val('heures_carte')]]);
  if(y>250){pdf.addPage();y=22;}
  y+=8;pdf.setDrawColor(70,85,100);pdf.line(left+8,y,left+70,y);pdf.line(right-70,y,right-8,y);pdf.setFont('helvetica','normal');pdf.setFontSize(8);pdf.text('Signature de l’étudiant',left+39,y+5,{align:'center'});pdf.text('Visa, signature et cachet de l’établissement',right-39,y+5,{align:'center'});
  pdf.setFontSize(7);pdf.setTextColor(100,110,120);pdf.text('IFPASP-W’s · Document généré depuis l’espace étudiant.',105,289,{align:'center'});
  pdf.save('Fiche-inscription-IFPASP-W-'+String(identity).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9]+/g,'-')+'.pdf');
 };
 const enrollmentChoices=node('div',{class:'lms-enrollment-choices'});
 const preview=node('div',{class:'lms-card'});preview.hidden=true;
 const backToEnrollment=button('← Retour aux options',()=>{preview.hidden=true;enrollmentChoices.hidden=false;jumpTo(enrollmentPage);},'secondary');
 const viewEnrollment=button('Voir mon inscription',()=>{enrollmentChoices.hidden=true;preview.hidden=false;jumpTo(preview);},'primary');
 const downloadEnrollment=button('Télécharger ma fiche d’inscription',()=>downloadEnrollmentPdf().catch(e=>message(enrollmentPage,e.message||'Téléchargement impossible.',true)),'primary');
 const paymentPanel=node('div',{class:'lms-card'});paymentPanel.hidden=true;
 const receiptButton=button('Télécharger ma fiche de paiement',()=>{},'secondary');receiptButton.disabled=true;
 const openPaymentButton=button('Faire mon paiement',()=>{enrollmentChoices.hidden=true;preview.hidden=true;paymentPanel.hidden=false;jumpTo(paymentPanel);},'primary');
 enrollmentChoices.append(viewEnrollment,downloadEnrollment,openPaymentButton,receiptButton);
 const enrollmentStyle=node('style');enrollmentStyle.textContent=`
 #ifpaspLmsStudent .lms-enrollment-choices{display:flex;flex-direction:column;align-items:stretch;gap:10px;margin:0 0 16px}
 #ifpaspLmsStudent .lms-enrollment-choices button{width:100%;min-height:48px;text-align:left;justify-content:flex-start}
 `;
 enrollmentPage.append(enrollmentStyle,enrollmentChoices,preview);
 preview.append(node('div',{class:'lms-actions'},backToEnrollment));
 const previewTitle=node('h4',{text:'Mon inscription — renseignements enregistrés'});preview.append(previewTitle);
 const readOnlyIntro=node('p',{class:'lms-meta',text:'Ces renseignements sont ceux transmis lors de votre inscription. Ils sont consultables uniquement et ne peuvent pas être modifiés depuis cette page.'});preview.append(readOnlyIntro);
 const readOnlyTable=node('div',{class:'lms-enrollment-readonly'});
 const addReadOnlySection=(title,items)=>{
  const section=node('section',{class:'lms-enrollment-readonly-section'});
  section.append(node('h5',{text:title}));
  const table=node('table',{class:'lms-enrollment-data'});
  items.forEach(([label,value])=>{const tr=node('tr');tr.append(node('th',{text:label}),node('td',{text:String(value??'—')||'—'}));table.append(tr);});
  section.append(table);readOnlyTable.append(section);
 };
 addReadOnlySection('A. État civil',[
  ['Nom(s) et prénom(s)',identity],['Sexe',val('sexe')],['Date de naissance',val('naissance')],['Lieu de naissance',val('lieu_naissance')],['Nationalité',val('nationalite')],['Situation matrimoniale',val('matrimoniale')],['Adresse de résidence',val('adresse')],['Téléphone / WhatsApp',val('telephone')],['Adresse e-mail',val('email',user?.email||'—')],['Personne à contacter en cas d’urgence',val('urgence')],['Téléphone de la personne à contacter',val('tel_urgence')]
 ]);
 addReadOnlySection('B. Niveau d’études et situation professionnelle',[
  ['Dernier diplôme obtenu',val('diplome')],['Année d’obtention',val('annee_diplome')],['Établissement fréquenté',val('etablissement')],['Profession actuelle',val('profession')],['Employeur, le cas échéant',val('employeur')],['Situation actuelle',val('situation')]
 ]);
 addReadOnlySection('Pièce 3 — Choix de la formation',[
  ['Domaine sélectionné',domain],['Intitulé précis de la formation / module',val('module',p.parcours||'—')],['Spécialité ou option',val('specialite')],['Objectif professionnel du candidat',val('objectif')]
 ]);
 addReadOnlySection('Pièce 4 — Durée, format et modalités de formation',[
  ['Format de formation',val('format')],['Modalité pédagogique',val('modalite')],['Horaire souhaité',val('horaire')],['Module ou compétence recherchée (formation à la carte)',val('carte')],['Durée souhaitée',val('duree_carte')],['Nombre d’heures souhaité',val('heures_carte')]
 ]);
 preview.append(readOnlyTable);
 const readOnlyStyle=node('style');readOnlyStyle.textContent=`
 #ifpaspLmsStudent .lms-enrollment-readonly-section{margin:18px 0}
 #ifpaspLmsStudent .lms-enrollment-readonly-section h5{margin:0;padding:10px 12px;background:#edf2f6;color:#173b5c;font-size:14px}
 #ifpaspLmsStudent .lms-enrollment-data{width:100%;border-collapse:collapse;font-size:13px}
 #ifpaspLmsStudent .lms-enrollment-data th,#ifpaspLmsStudent .lms-enrollment-data td{border:1px solid #cbd4dd;padding:9px 11px;text-align:left;vertical-align:top;overflow-wrap:anywhere}
 #ifpaspLmsStudent .lms-enrollment-data th{width:38%;background:#f8fafc;color:#344b65}
 #ifpaspLmsStudent .lms-enrollment-data td{color:#1c334b;background:#fff}
 @media(max-width:520px){#ifpaspLmsStudent .lms-enrollment-data{font-size:12px}#ifpaspLmsStudent .lms-enrollment-data th,#ifpaspLmsStudent .lms-enrollment-data td{padding:7px}}
 `;
 preview.append(readOnlyStyle);
 enrollmentPage.append(paymentPanel);
 await renderStudentPayment(paymentPanel,user,p,receiptButton);

 pages.set('profile',profilePage);pages.set('school',schoolPage);pages.set('subjects',subjectsPage);pages.set('lessons',lessonsPage);pages.set('exams',examsPage);pages.set('claims',claimsPage);
 pages.set('enrollment-sheet',enrollmentPage);
 pages.set('diplomas',diplomaPage);
 await renderDiplomaCenter(diplomaPage);
}


async function renderStudentPayment(host,user,profile,receiptButton){
 host.replaceChildren();
 const back=button('← Retour aux options',()=>{host.hidden=true;const choices=document.querySelector('#ifpaspLmsStudent .lms-enrollment-choices');if(choices)choices.hidden=false;jumpTo(choices);},'secondary');
 host.append(back,node('h4',{text:'Paiement des frais de formation'}));
 const sr=await db.from('training_subjects').select('id,name,semester_number,filiere').eq('is_active',true).order('semester_number').order('name');if(sr.error)throw sr.error;
 const subjects=(sr.data||[]).filter(x=>!x.filiere||x.filiere===profile.filiere),fr=subjects.length?await db.from('ifpasp_subject_fees').select('subject_id,amount_xof').in('subject_id',subjects.map(x=>x.id)):{data:[],error:null},er=await db.from('ifpasp_enrollment_fees').select('amount_xof').eq('filiere',profile.filiere||'').maybeSingle(),otherResult=await db.from('ifpasp_other_fees').select('id,label,amount_xof').eq('filiere',profile.filiere||'').eq('is_active',true).order('sort_order').order('created_at');if(fr.error||er.error||otherResult.error)throw(fr.error||er.error||otherResult.error);
 const fees=new Map((fr.data||[]).map(x=>[x.subject_id,Number(x.amount_xof)])),missing=subjects.filter(x=>!fees.has(x.id)),otherFees=otherResult.data||[],enrollmentFeeConfigured=!!er.data,enrollmentFee=Number(er.data?.amount_xof||0),subjectTotal=subjects.reduce((n,x)=>n+(fees.get(x.id)||0),0),otherTotal=otherFees.reduce((n,x)=>n+Number(x.amount_xof||0),0),total=enrollmentFee+subjectTotal+otherTotal;
 const summary=node('section',{class:'lms-card'});summary.append(node('p',{class:'lms-meta',text:'Filière : '+(profile.filiere||'Non renseignée')}),node('h4',{text:subjects.length+' matière(s) programmée(s)'}));
 const line=(label,amount)=>summary.append(node('div',{style:'display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #e7edf3;padding:8px 0'},[node('span',{text:label}),node('strong',{text:amount.toLocaleString('fr-FR')+' FCFA'})]));
 line('Frais d’inscription',enrollmentFeeConfigured?enrollmentFee:0);
 subjects.forEach(x=>summary.append(node('div',{style:'display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #e7edf3;padding:8px 0'},[node('span',{text:'Semestre '+x.semester_number+' · '+x.name}),node('strong',{text:fees.has(x.id)?fees.get(x.id).toLocaleString('fr-FR')+' FCFA':'Tarif non défini'})])));
 if(otherFees.length){summary.append(node('h4',{text:'Autres frais'}));otherFees.forEach(x=>line(x.label,Number(x.amount_xof||0)));}
 summary.append(node('div',{style:'display:flex;justify-content:space-between;gap:12px;padding:14px 0;font-size:18px'},[node('strong',{text:'TOTAL À PAYER'}),node('strong',{text:total.toLocaleString('fr-FR')+' FCFA'})]));
 if(!enrollmentFeeConfigured)summary.append(note('Les frais d’inscription de cette filière ne sont pas encore configurés.',true));if(missing.length)summary.append(note('Le tarif de '+missing.length+' matière(s) n’est pas encore défini par l’administration.',true));
 if(!subjects.length)summary.append(note('Aucune matière active n’est programmée pour votre filière.',true));host.append(summary);
 const latest=await db.from('ifpasp_payment_submissions').select('*').eq('student_id',user.id).order('submitted_at',{ascending:false}).limit(1);if(latest.error)throw latest.error;let payment=latest.data?.[0]||null;
 const statusBox=node('section',{class:'lms-card'});host.append(statusBox);
 const refreshStatus=async()=>{
  statusBox.replaceChildren(node('h4',{text:'État de votre paiement'}));
  if(!payment){statusBox.append(note('Aucun paiement soumis.'));return;}
  statusBox.append(node('span',{class:'lms-status'+(payment.status==='approved'?' good':''),text:({pending:'En attente de validation',approved:'Paiement validé',rejected:'Paiement rejeté'})[payment.status]||payment.status}),node('p',{class:'lms-meta',text:Number(payment.amount_total_xof).toLocaleString('fr-FR')+' FCFA · '+payment.subject_count+' matière(s) · '+new Date(payment.submitted_at).toLocaleString('fr-FR')}));
  if(payment.status==='rejected'&&payment.rejection_reason)statusBox.append(note('Motif du rejet : '+payment.rejection_reason,true));
  if(payment.status==='pending'){const proof=await db.storage.from('ifpasp-student-work').createSignedUrl(payment.proof_path,3600);if(!proof.error){if(/\.pdf$/i.test(payment.proof_path))statusBox.append(node('a',{href:proof.data.signedUrl,target:'_blank',rel:'noopener noreferrer',text:'Consulter le justificatif envoyé'}));else statusBox.append(node('img',{src:proof.data.signedUrl,alt:'Votre justificatif de paiement',style:'display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:8px'}));}statusBox.append(note('Votre espace pédagogique sera débloqué dès que l’administration aura validé le paiement.'));}
  if(payment.status==='approved'){statusBox.append(note('Votre paiement est validé. Toutes les fonctionnalités de votre compte étudiant sont maintenant accessibles.'));receiptButton.disabled=false;receiptButton.onclick=()=>downloadPaymentReceipt(payment,profile,user).catch(e=>message(statusBox,e.message||'Génération du reçu impossible.',true));}else receiptButton.disabled=true;
 };
 await refreshStatus();
 const options=node('section',{class:'lms-card'});options.append(node('h4',{text:'Choisissez votre moyen de paiement'}));
 const tmoney=button('TMoney / Flooz — Bientôt disponible',()=>{},'secondary');tmoney.disabled=true;
 const bank=button('Carte bancaire — Bientôt disponible',()=>{},'secondary');bank.disabled=true;
 const directPanel=node('div',{class:'lms-panel'});directPanel.hidden=true;
 const direct=button('Paiement direct par numéro',()=>{directPanel.hidden=false;jumpTo(directPanel);},'primary');
 options.append(node('div',{class:'lms-grid'},[tmoney,bank,direct]));host.append(options);
 directPanel.append(node('h4',{text:'Paiement direct'}),node('p',{class:'lms-intro',text:'Envoyez exactement le montant affiché au numéro officiel ci-dessous, puis téléversez la capture d’écran ou le reçu de transaction.'}));
 directPanel.append(node('div',{class:'lms-card',style:'text-align:center'},[node('span',{class:'lms-meta',text:'NUMÉRO DE PAIEMENT IFPASP-W'}),node('h2',{text:'+228 90 00 54 72'}),node('strong',{text:total.toLocaleString('fr-FR')+' FCFA'})]));
 directPanel.append(button('Copier le numéro',async()=>{try{await navigator.clipboard.writeText('+22890005472');message(directPanel,'Numéro copié.');}catch{message(directPanel,'Numéro : +228 90 00 54 72');}},'secondary'));
 const file=node('input',{type:'file',accept:'image/jpeg,image/png,image/webp,application/pdf'});
 const send=button('Envoyer le justificatif',async()=>{
  const selected=file.files?.[0];if(!selected)return message(directPanel,'Ajoutez la capture d’écran ou le reçu du paiement.',true);
  if(!['image/jpeg','image/png','image/webp','application/pdf'].includes(selected.type))return message(directPanel,'Formats acceptés : JPG, PNG, WEBP ou PDF.',true);
  if(selected.size>8*1024*1024)return message(directPanel,'Le fichier ne doit pas dépasser 8 Mo.',true);
  if(!subjects.length||missing.length||!enrollmentFeeConfigured||total<=0)return message(directPanel,'Les frais d’inscription et tous les tarifs des matières doivent être configurés avant le paiement.',true);
  if(payment?.status==='pending')return message(directPanel,'Un justificatif est déjà en attente de validation.',true);
  send.disabled=true;
  try{const ext=selected.type==='application/pdf'?'pdf':selected.type==='image/png'?'png':selected.type==='image/webp'?'webp':'jpg',path='payment-proofs/'+user.id+'/'+crypto.randomUUID()+'.'+ext;
   const upload=await db.storage.from('ifpasp-student-work').upload(path,selected,{contentType:selected.type,upsert:false});if(upload.error)throw upload.error;
   const submitted=await db.rpc('submit_ifpasp_payment',{p_proof_path:path});if(submitted.error)throw submitted.error;
   const fresh=await db.from('ifpasp_payment_submissions').select('*').eq('id',submitted.data.id).single();if(fresh.error)throw fresh.error;
   payment=fresh.data;file.value='';directPanel.hidden=true;options.hidden=true;await refreshStatus();message(statusBox,'Justificatif transmis. Votre paiement attend la validation de l’administration.');
  }catch(e){message(directPanel,e.message||'Envoi impossible.',true);}finally{send.disabled=false;}
 });
 directPanel.append(field('Capture d’écran ou reçu de transaction',file,true),send);host.append(directPanel);
 if(payment?.status==='pending'||payment?.status==='approved')options.hidden=true;
}
async function downloadPaymentReceipt(payment,profile,user){
 const JsPDF=await loadPdfLibrary(),pdf=new JsPDF({orientation:'portrait',unit:'mm',format:'a4'}),left=16,right=194,name=[profile.first_names,profile.last_name].filter(Boolean).join(' ')||user.email||'Étudiant';let y=20;
 pdf.setTextColor(18,55,88);pdf.setFont('times','bold');pdf.setFontSize(18);pdf.text('IFPASP-W',left,y);pdf.setFont('helvetica','bold');pdf.setFontSize(9);pdf.text('INSTITUT DE FORMATION PROFESSIONNELLE EN ARTS ET SCIENCES PLURIDISCIPLINAIRES',left,y+7);pdf.setFont('helvetica','normal');pdf.setFontSize(8);pdf.text('Kara–Tomdè, Togo · +228 90 00 54 72 · institutaliama.tg@gmail.com',left,y+13);pdf.setDrawColor(181,143,67);pdf.setLineWidth(1);pdf.line(left,y+18,right,y+18);y+=30;
 pdf.setFont('helvetica','bold');pdf.setFontSize(14);pdf.text('FICHE OFFICIELLE DE PAIEMENT',left,y);y+=10;pdf.setFontSize(9);
 [['N° de reçu',payment.receipt_number||'—'],['Étudiant',name],['Adresse e-mail',user.email||profile.email||'—'],['Filière',profile.filiere||payment.filiere],['Date de validation',payment.reviewed_at?new Date(payment.reviewed_at).toLocaleDateString('fr-FR'):'—'],['Mode de paiement','Paiement direct au +228 90 00 54 72'],['Statut','PAYÉ ET VALIDÉ']].forEach(([k,v])=>{pdf.setFont('helvetica','bold');pdf.text(k+':',left,y);pdf.setFont('helvetica','normal');pdf.text(String(v),left+43,y);y+=7;});
 y+=5;pdf.setFont('helvetica','bold');pdf.text('DÉTAIL DES FRAIS DE FORMATION',left,y);y+=7;pdf.setFillColor(237,242,247);pdf.rect(left,y,right-left,8,'F');pdf.setFontSize(8);pdf.text('TYPE',left+2,y+5);pdf.text('MOTIF / DÉTAIL',left+30,y+5);pdf.text('MONTANT (FCFA)',right-2,y+5,{align:'right'});y+=8;
 for(const item of (Array.isArray(payment.subject_snapshot)?payment.subject_snapshot:[])){if(y>270){pdf.addPage();y=20;}pdf.setDrawColor(210,218,226);pdf.line(left,y,right,y);pdf.setFont('helvetica','normal');pdf.text(item.kind==='enrollment'?'Inscription':item.kind==='other_fee'?'Autre frais':String(item.semester),left+2,y+6);pdf.text(String(item.name).slice(0,65),left+30,y+6);pdf.text(Number(item.amount_xof).toLocaleString('fr-FR'),right-2,y+6,{align:'right'});y+=9;}
 y+=4;pdf.setDrawColor(181,143,67);pdf.line(left,y,right,y);y+=9;pdf.setFont('helvetica','bold');pdf.setFontSize(12);pdf.text('TOTAL PAYÉ',left,y);pdf.text(Number(payment.amount_total_xof).toLocaleString('fr-FR')+' FCFA',right,y,{align:'right'});y+=16;pdf.setFont('helvetica','normal');pdf.setFontSize(8);pdf.text('Ce document confirme la réception et la validation du paiement par l’administration de l’IFPASP-W.',left,y,{maxWidth:right-left});y+=24;pdf.line(left+8,y,left+70,y);pdf.line(right-70,y,right-8,y);pdf.text('Signature de l’étudiant',left+39,y+5,{align:'center'});pdf.text('Visa et cachet de l’administration',right-39,y+5,{align:'center'});pdf.setFontSize(7);pdf.setTextColor(110,120,130);pdf.text('Document généré depuis la plateforme officielle IFPASP-W.',105,289,{align:'center'});pdf.save('Fiche-paiement-'+(payment.receipt_number||payment.id.slice(0,8))+'.pdf');
}

async function renderDiplomaCenter(host){
 host.replaceChildren();
 host.append(node('p',{class:'lms-intro',text:'Chaque diplôme est délivré après validation de toutes les séances de la formation et réussite de son examen final de synthèse.'}));
 const me=await db.auth.getUser(),user=me.data?.user;if(!user){host.append(note('Session étudiant introuvable.',true));return;}
 const pr=await db.from('profiles').select('filiere,parcours,study_level,enrollment_status').eq('id',user.id).maybeSingle();if(pr.error)throw pr.error;
 const student=pr.data;if(student?.enrollment_status!=='validated'){host.append(note('Terminez et validez votre inscription avant de suivre votre admissibilité au diplôme.',true));return;}
 const result=await db.from('training_programs').select('*').eq('is_published',true).order('created_at',{ascending:false});if(result.error)throw result.error;
 const programs=(result.data||[]).filter(x=>(!x.filiere||x.filiere===student.filiere)&&(!x.parcours||x.parcours===student.parcours)&&(!x.study_level||x.study_level===student.study_level));
 if(!programs.length){host.append(note('Aucune formation publiée ne correspond à votre inscription.'));return;}
 for(const program of programs){
  const progress=await db.rpc('get_training_program_progress',{p_program_id:program.id});if(progress.error)throw progress.error;
  const sessions=(progress.data?.sessions||[]).filter(x=>x.is_published),passed=sessions.filter(x=>x.passed).length,total=sessions.length,pct=total?Math.round(passed/total*100):0;
  const final=await db.from('final_exams').select('id,title').eq('program_id',program.id).eq('is_published',true).order('created_at',{ascending:false}).limit(1);if(final.error)throw final.error;
  let finalPassed=false,certificate=null;
  if(final.data?.[0]){
   const examId=final.data[0].id;
   const [a,b,cert]=await Promise.all([
    db.from('final_exam_attempts').select('passed,status').eq('final_exam_id',examId).eq('student_id',user.id),
    db.from('paper_exam_attempts').select('status').eq('final_exam_id',examId).eq('student_id',user.id),
    db.from('student_diplomas').select('certificate_number,issued_at').eq('program_id',program.id).eq('student_id',user.id).maybeSingle()
   ]);
   if(a.error)throw a.error;if(b.error)throw b.error;if(cert.error)throw cert.error;
   finalPassed=(a.data||[]).some(x=>x.passed===true||x.status==='passed')||(b.data||[]).some(x=>x.status==='passed');certificate=cert.data;
  }
  const allSessions=total>0&&passed===total,eligible=allSessions&&finalPassed&&!!final.data?.[0];
  const card=node('article',{class:'lms-card'});
  card.append(node('h4',{text:program.title}),node('p',{class:'lms-meta',text:(program.domain||'Formation professionnelle')+' · '+passed+'/'+total+' séances validées · '+pct+' %'}),node('div',{class:'lms-progress'},node('span',{style:'width:'+pct+'%'})));
  if(!allSessions)card.append(note('Terminez et validez les '+Math.max(0,total-passed)+' séance(s) restante(s) avant de demander le diplôme.'));
  else if(!final.data?.[0])card.append(note('L’examen final de synthèse n’est pas encore publié par l’administration.'));
  else if(!finalPassed)card.append(note('Toutes les séances sont validées. Vous devez encore réussir : '+final.data[0].title+'.'));
  else card.append(note('Conditions remplies : toutes les séances et l’examen final sont validés.'));
  if(eligible){
   if(certificate)card.append(note('Diplôme délivré · N° '+certificate.certificate_number));
   card.append(button(certificate?'Télécharger mon diplôme PDF':'Générer et télécharger mon diplôme PDF',async()=>{
    try{
     const issued=await db.rpc('issue_program_diploma',{p_program_id:program.id});if(issued.error)throw issued.error;
     await downloadIssuedProgramDiploma(program,issued.data);
     message(card,'Diplôme généré. Numéro : '+issued.data.certificate_number);
    }catch(e){message(card,e.message||'Génération impossible.',true);}
   },'primary'));
   card.append(button('Demander le diplôme physique',async()=>{
    try{
     const issued=await db.rpc('issue_program_diploma',{p_program_id:program.id});if(issued.error)throw issued.error;
     const saved=await db.from('student_claims').insert({student_id:user.id,subject:'Demande de diplôme physique — '+program.title,message:'Je demande l’impression et la remise de mon diplôme physique. Numéro du diplôme : '+issued.data.certificate_number});
     if(saved.error)throw saved.error;message(card,'Votre demande de diplôme physique a été transmise à l’administration.');
    }catch(e){message(card,e.message,true);}
   },'secondary'));
  }
  host.append(card);
 }
}
async function loadQrLibrary(){
 if(window.QRCode)return;
 await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';s.onload=resolve;s.onerror=()=>reject(Error('Bibliothèque QR indisponible.'));document.head.append(s);});
}
async function downloadIssuedProgramDiploma(program,certificate,recipientName=null){
 let name=recipientName||'';
 if(!name){
  const {data:{user},error}=await db.auth.getUser();if(error||!user)throw Error('Session étudiant introuvable.');
  const pr=await db.from('profiles').select('last_name,first_names').eq('id',user.id).maybeSingle();if(pr.error)throw pr.error;
  name=[pr.data?.first_names,pr.data?.last_name].filter(Boolean).join(' ').trim()||user.email||'Étudiant';
 }
 const JsPDF=await loadPdfLibrary(),pdf=new JsPDF({orientation:'landscape',unit:'mm',format:'a4'}),w=297,h=210;
 pdf.setFillColor(250,250,247);pdf.rect(0,0,w,h,'F');
 try{const response=await fetch('/assets/logo-ifpaspw.jpg');if(response.ok){const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob);});pdf.addImage(data,'JPEG',18,15,30,25);}}catch{}
 pdf.setDrawColor(20,55,87);pdf.setLineWidth(1.4);pdf.rect(9,9,w-18,h-18);pdf.setLineWidth(.35);pdf.rect(13,13,w-26,h-26);
 pdf.setTextColor(20,55,87);pdf.setFont('times','bold');pdf.setFontSize(17);pdf.text('INSTITUT DE FORMATION PROFESSIONNELLE',w/2,30,{align:'center'});pdf.setFontSize(14);pdf.text('EN ARTS ET SCIENCES PLURIDISCIPLINAIRES — IFPASP-W',w/2,39,{align:'center'});
 pdf.setDrawColor(181,143,67);pdf.setLineWidth(.8);pdf.line(55,47,w-55,47);pdf.setFontSize(29);pdf.setTextColor(153,116,45);pdf.text('DIPLÔME DE FORMATION',w/2,66,{align:'center'});
 pdf.setFont('times','italic');pdf.setFontSize(15);pdf.setTextColor(55,65,75);pdf.text('Il est décerné à',w/2,83,{align:'center'});pdf.setFont('times','bold');pdf.setFontSize(25);pdf.setTextColor(20,55,87);pdf.text(name,w/2,101,{align:'center',maxWidth:235});
 pdf.setFont('times','normal');pdf.setFontSize(14);pdf.setTextColor(55,65,75);pdf.text('pour avoir suivi et validé avec succès le programme de formation :',w/2,116,{align:'center'});pdf.setFont('times','bold');pdf.setFontSize(19);pdf.setTextColor(20,55,87);pdf.text(program.title,w/2,130,{align:'center',maxWidth:235});
 pdf.setFont('times','normal');pdf.setFontSize(12);pdf.setTextColor(65,75,85);pdf.text('Domaine : '+(program.domain||'Formation générale'),w/2,142,{align:'center'});pdf.text('Toutes les séances et l’examen final de synthèse ont été validés.',w/2,151,{align:'center'});pdf.text('Délivré le '+new Date(certificate.issued_at||Date.now()).toLocaleDateString('fr-FR'),w/2,164,{align:'center'});
 pdf.setFont('helvetica','bold');pdf.setFontSize(10);pdf.text('N° '+certificate.certificate_number,w/2,174,{align:'center'});pdf.setDrawColor(20,55,87);pdf.line(35,188,105,188);pdf.line(192,188,262,188);pdf.setFontSize(10);pdf.text('La Direction',70,194,{align:'center'});pdf.text('Le/la titulaire',227,194,{align:'center'});
 try{await loadQrLibrary();const holder=document.createElement('div');holder.style.cssText='position:fixed;left:-10000px;top:-10000px';document.body.append(holder);const verifyUrl=location.origin+'/?verifier-diplome='+encodeURIComponent(certificate.certificate_number);new QRCode(holder,{text:verifyUrl,width:180,height:180,correctLevel:QRCode.CorrectLevel.M});await new Promise(resolve=>setTimeout(resolve,180));const canvas=holder.querySelector('canvas');if(canvas)pdf.addImage(canvas.toDataURL('image/png'),'PNG',252,145,27,27);holder.remove();pdf.setFontSize(7);pdf.text('Scanner pour vérifier',265.5,176,{align:'center'});}catch(e){console.warn('QR diploma',e);}
 pdf.save('Diplome-IFPASP-W-'+certificate.certificate_number+'.pdf');
}
async function verifyDiplomaLink(){
 const params=new URLSearchParams(location.search),number=(params.get('verifier-diplome')||'').trim();if(!number)return;
 const panel=document.createElement('section');panel.id='ifpasp-public-diploma-verification';panel.style.cssText='position:relative;z-index:100000;max-width:760px;margin:clamp(24px,8vh,80px) auto;padding:clamp(22px,4vw,38px);background:#fff;border:1px solid #dce5ef;border-radius:16px;box-shadow:0 18px 55px rgba(15,38,66,.14);font:15px/1.65 Arial,sans-serif;color:#173653';
 panel.innerHTML='<div style="font-size:11px;font-weight:800;letter-spacing:.16em;color:#8a754b;text-transform:uppercase">IFPASP-W · SERVICE PUBLIC</div><h1 style="margin:12px 0 8px;font:600 clamp(25px,4vw,34px) Georgia,serif;color:#12365d">Vérification d’un diplôme</h1><p style="margin:0 0 20px;color:#64748b">Contrôle d’authenticité du document à partir de sa référence officielle.</p><div style="padding:14px 16px;background:#f3f6fa;border-radius:10px"><div style="font-size:11px;color:#64748b;text-transform:uppercase;letter-spacing:.08em">Référence vérifiée</div><strong style="display:block;overflow-wrap:anywhere;font-size:17px"></strong></div><div role="status" aria-live="polite" style="margin-top:20px;padding:16px;border:1px solid #e3e9f0;border-radius:10px">Vérification en cours…</div><p style="margin:18px 0 0;color:#64748b;font-size:13px">Cette page confirme uniquement l’authenticité et la date de délivrance. Aucune identité ni formation du titulaire n’est publiée.</p><a href="/" style="display:inline-block;margin-top:22px;color:#12365d;font-weight:700">Retour au site de l’IFPASP-W</a>';
 panel.querySelector('strong').textContent=number;
 const style=document.createElement('style');style.id='ifpasp-public-verification-style';style.textContent='body.ifpasp-public-verification{background:#f3f6fa!important;min-height:100vh}body.ifpasp-public-verification>*:not(#ifpasp-public-diploma-verification){display:none!important}#ifpasp-public-diploma-verification{display:block!important}';document.head.append(style);document.body.classList.add('ifpasp-public-verification');document.body.replaceChildren(panel);
 try{const c=await client(),r=await c.rpc('verify_ifpasp_diploma',{p_certificate_number:number});if(r.error)throw r.error;const d=r.data||{},status=panel.querySelector('[role=status]');if(d.valid){status.innerHTML='<strong style="display:block;color:#087443;font-size:17px">✓ DIPLÔME AUTHENTIQUE</strong><span>Document délivré par l’IFPASP-W.</span><br><span>Date de délivrance : '+(d.issued_at?new Date(d.issued_at).toLocaleDateString('fr-FR'):'Non renseignée')+'</span>';}else{status.innerHTML='<strong style="display:block;color:#a32222">✕ RÉFÉRENCE NON RECONNUE</strong><span>Aucun diplôme authentique ne correspond à cette référence.</span>';}}catch(e){panel.querySelector('[role=status]').textContent='Service de vérification momentanément indisponible. Veuillez réessayer ultérieurement.';}
}

async function renderStudentContent(root){
 const me=await db.auth.getUser(),user=me.data?.user;if(!user)throw Error('Session étudiant introuvable.');
 const profile=await db.from('profiles').select('filiere,parcours,study_level,enrollment_status,academic_year,last_name,first_names').eq('id',user.id).maybeSingle();if(profile.error)throw profile.error;const student=profile.data;
 const [subjectsResult,programResult,viewsResult]=await Promise.all([
  db.from('training_subjects').select('*').order('filiere').order('semester_number').order('name'),
  db.from('training_programs').select('*').eq('is_published',true).order('created_at',{ascending:false}),
  db.from('training_session_views').select('session_id').eq('student_id',user.id)
 ]);
 if(subjectsResult.error)throw subjectsResult.error;if(programResult.error)throw programResult.error;if(viewsResult.error)throw viewsResult.error;
 const subjects=(subjectsResult.data||[]).filter(x=>x.is_active!==false&&(!x.filiere||x.filiere===student?.filiere));
 const programs=(programResult.data||[]).filter(p=>student?.enrollment_status==='validated'&&(!p.filiere||p.filiere===student.filiere)&&(!p.parcours||p.parcours===student.parcours)&&(!p.study_level||p.study_level===student.study_level));
 const viewedIds=new Set((viewsResult.data||[]).map(x=>x.session_id)),progressByProgram=new Map();
 for(const p of programs){
  const result=await db.rpc('get_training_program_progress',{p_program_id:p.id});if(result.error)throw result.error;
  const data=result.data||{},sessions=(data.sessions||[]).filter(x=>x.is_published),viewed=sessions.filter(x=>viewedIds.has(x.id)).length;
  let finalDone=false,finalPassed=false;
  if(data.evaluation_mode==='final_only'){
   const ex=await db.from('final_exams').select('id').eq('program_id',p.id).maybeSingle();if(ex.error)throw ex.error;
   if(ex.data){const [a,b]=await Promise.all([db.from('final_exam_attempts').select('status,passed').eq('final_exam_id',ex.data.id).eq('student_id',user.id),db.from('paper_exam_attempts').select('status').eq('final_exam_id',ex.data.id).eq('student_id',user.id)]);if(a.error)throw a.error;if(b.error)throw b.error;const attempts=[...(a.data||[]),...(b.data||[])];finalDone=attempts.some(x=>x.status!=='started');finalPassed=attempts.some(x=>x.passed===true||x.status==='passed');}
  }
  const assessmentsDone=data.evaluation_mode==='final_only'?finalDone:(sessions.length>0&&sessions.every(x=>Number(x.attempt_count)>0&&x.last_status!=='started'));
  const completed=sessions.length>0&&viewed===sessions.length&&assessmentsDone;
  progressByProgram.set(p.id,{data,sessions,viewed,total:sessions.length,passed:sessions.filter(x=>x.passed).length,completed:completed||!!p.archived_at,finalDone,finalPassed});
 }
 const records=[];
 for(const subject of subjects){
  const p=programs.find(x=>x.subject_id===subject.id)||null,state=p?progressByProgram.get(p.id):null;
  let composed=false,validated=false,pending=false,inProgress=false,score=null,detail='Formation non encore programmée';
  if(state){const sessions=state.sessions;composed=state.data.evaluation_mode==='final_only'?state.finalDone:(sessions.length>0&&sessions.every(x=>Number(x.attempt_count)>0&&x.last_status!=='started'));pending=sessions.some(x=>x.last_status==='pending_review');inProgress=sessions.some(x=>x.last_status==='started');validated=state.data.evaluation_mode==='final_only'?state.finalPassed:(sessions.length>0&&sessions.every(x=>x.passed===true));const scores=sessions.map(x=>Number(x.last_score)).filter(Number.isFinite);if(scores.length)score=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length*100)/100;detail=validated?'Matière validée':pending?'Composée — correction en attente':composed?'Composée — non validée':inProgress?'Épreuve en cours':'À suivre';}
  const subjectLink=await db.from('final_exam_subjects').select('final_exam_id,created_at').eq('subject_id',subject.id).order('created_at',{ascending:false}).limit(1).maybeSingle();if(subjectLink.error)throw subjectLink.error;
  const subjectExam=subjectLink.data?await db.from('final_exams').select('id').eq('id',subjectLink.data.final_exam_id).maybeSingle():await db.from('final_exams').select('id').is('program_id',null).eq('subject_id',subject.id).order('created_at',{ascending:false}).limit(1).maybeSingle();if(subjectExam.error)throw subjectExam.error;
  if(subjectExam.data){const [a,b]=await Promise.all([db.from('final_exam_attempts').select('status,passed,score,subject_scores').eq('final_exam_id',subjectExam.data.id).eq('student_id',user.id),db.from('paper_exam_attempts').select('status,score,deadline_at,subject_scores').eq('final_exam_id',subjectExam.data.id).eq('student_id',user.id)]);if(a.error)throw a.error;if(b.error)throw b.error;const attempts=[...(a.data||[]),...(b.data||[]).map(x=>({...x,status:x.status==='started'&&new Date(x.deadline_at).getTime()<=Date.now()?'expired':x.status}))],examAttempt=attempts.find(x=>x.status!=='started'),mark=examAttempt?.subject_scores?.[subject.id],examPassed=mark?mark.passed===true:(examAttempt?.passed===true||examAttempt?.status==='passed');if(examAttempt){composed=true;pending=pending||examAttempt.status==='pending_review';validated=p?validated&&examPassed:examPassed;score=mark?.score??examAttempt.score??score;detail=validated?'Matière validée':pending?'Composée — correction en attente':'Composée — non validée';}}
  records.push({subject,program:p,completed:!!state?.completed,semester:Number(subject.semester_number)||1,composed,validated,pending,inProgress,score,detail});
 }
 const totalLessons=[...progressByProgram.values()].reduce((n,x)=>n+x.total,0),viewedLessons=[...progressByProgram.values()].reduce((n,x)=>n+x.viewed,0),overall=Math.round(viewedLessons/Math.max(1,totalLessons)*100);
 const validatedCount=records.filter(x=>x.validated).length,pendingCount=records.filter(x=>x.pending).length,remainingCount=records.filter(x=>!x.completed).length;
 const life=node('section',{class:'lms-panel lms-life-panel'}),lifeStyle=node('style');
 lifeStyle.textContent="#ifpaspLmsStudent .lms-life-hero{display:grid;grid-template-columns:145px 1fr;gap:22px;align-items:center;padding:24px;margin:8px 0 20px;border-radius:16px;background:linear-gradient(125deg,#102f50,#1c5870);color:#fff;box-shadow:0 15px 35px rgba(16,47,80,.16)}#ifpaspLmsStudent .lms-life-ring{width:132px;height:132px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#d6b66f var(--pct),rgba(255,255,255,.16) 0);position:relative}#ifpaspLmsStudent .lms-life-ring:before{content:'';position:absolute;inset:9px;border-radius:50%;background:#143b5a}#ifpaspLmsStudent .lms-life-ring-inner{position:relative;text-align:center}#ifpaspLmsStudent .lms-life-ring-inner strong{display:block;font-size:30px;color:#fff}#ifpaspLmsStudent .lms-life-ring-inner small{font-size:10px;text-transform:uppercase;color:#d9e5ed}#ifpaspLmsStudent .lms-life-copy h3{margin:0 0 8px;color:#fff!important;font:500 23px Georgia,serif}#ifpaspLmsStudent .lms-life-copy p{margin:0;color:#dce8ef;line-height:1.6;font-size:13px}#ifpaspLmsStudent .lms-life-track{height:8px;margin-top:15px;background:rgba(255,255,255,.18);overflow:hidden;border-radius:20px}#ifpaspLmsStudent .lms-life-track span{display:block;height:100%;background:linear-gradient(90deg,#d6b66f,#f2d99b)}#ifpaspLmsStudent .lms-life-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;margin:14px 0}#ifpaspLmsStudent .lms-life-metric{padding:14px;border:1px solid #e4eaf0;background:#fff;border-radius:10px}#ifpaspLmsStudent .lms-life-metric strong{display:block;font-size:23px;color:#153c5c}#ifpaspLmsStudent .lms-life-metric span{font-size:11px;color:#6b7c8f}#ifpaspLmsStudent .lms-subject-line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 14px;border:1px solid #e4eaf0;border-radius:9px;background:#fff;margin:8px 0}#ifpaspLmsStudent .lms-subject-line .subject-main{min-width:0;flex:1}#ifpaspLmsStudent .lms-subject-line strong{display:block;color:#183b59;font-size:14px}#ifpaspLmsStudent .lms-subject-line small{display:block;color:#728195;font-size:11px;margin-top:4px}#ifpaspLmsStudent .lms-review-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 14px;border:1px solid #e1e8ef;border-radius:8px;background:#fff;margin:8px 0}#ifpaspLmsStudent .lms-review-row strong{color:#173b5b}@media(max-width:540px){#ifpaspLmsStudent .lms-life-hero{grid-template-columns:1fr;text-align:center;justify-items:center;padding:20px}#ifpaspLmsStudent .lms-life-ring{width:120px;height:120px}#ifpaspLmsStudent .lms-subject-line,#ifpaspLmsStudent .lms-review-row{align-items:flex-start;flex-direction:column}}";
 life.append(lifeStyle,node('h3',{text:'Ma progression scolaire'}),node('p',{class:'lms-intro',text:'Votre parcours se met à jour au fur et à mesure que vous consultez les leçons et soumettez vos évaluations.'}));
 const hero=node('section',{class:'lms-life-hero'});hero.append(node('div',{class:'lms-life-ring',style:'--pct:'+overall+'%'},node('div',{class:'lms-life-ring-inner'},[node('strong',{text:overall+' %'}),node('small',{text:'Progression'})])));
 hero.append(node('div',{class:'lms-life-copy'},[node('h3',{text:'Votre parcours, étape par étape'}),node('p',{text:viewedLessons+' leçon(s) consultée(s) sur '+totalLessons+'. '+validatedCount+' matière(s) validée(s), '+pendingCount+' en correction et '+remainingCount+' matière(s) à terminer.'}),node('div',{class:'lms-life-track'},node('span',{style:'width:'+overall+'%'}))]));life.append(hero);
 const metrics=node('div',{class:'lms-life-metrics'});[[records.length,'Matières au programme'],[viewedLessons,'Leçons consultées'],[validatedCount,'Matières validées'],[pendingCount,'En correction'],[remainingCount,'À terminer']].forEach(([n,label])=>metrics.append(node('div',{class:'lms-life-metric'},[node('strong',{text:String(n)}),node('span',{text:label})])));life.append(metrics);
 const curriculumResult=await db.from('filiere_curricula').select('semester_count').eq('filiere',student?.filiere||'').maybeSingle();if(curriculumResult.error)throw curriculumResult.error;const semesterCount=Math.max(Number(curriculumResult.data?.semester_count||1),1,...records.map(x=>x.semester));
 for(let sem=1;sem<=semesterCount;sem++){const items=records.filter(x=>x.semester===sem),section=node('section',{class:'lms-card'}),done=items.filter(x=>x.composed).length,passed=items.filter(x=>x.validated).length;section.append(node('h4',{text:'Semestre '+sem+' · '+items.length+' matière(s)'}));if(!items.length)section.append(note('Aucune matière programmée pour ce semestre.'));for(const r of items)section.append(node('div',{class:'lms-subject-line'},[node('div',{class:'subject-main'},[node('strong',{text:r.subject.name}),node('small',{text:r.detail+(r.score===null?'':' · Note : '+r.score+'/20')})]),node('span',{class:'lms-status'+(r.validated?' good':''),text:r.validated?'✓ Validée':r.pending?'En correction':r.composed?'Non validée':r.inProgress?'En cours':'À suivre'})]));if(items.length)section.append(node('p',{class:'lms-meta',text:done+'/'+items.length+' matière(s) composée(s) · '+passed+' validée(s)'}));life.append(section);}
 life.append(note('Le diplôme reste soumis à la validation de toutes les séances et à la réussite de l’examen final.'));root.append(life);
 const activeSubjects=node('section',{class:'lms-panel lms-active-subjects'});activeSubjects.append(node('h3',{text:'Matières à suivre'}),node('p',{class:'lms-intro',text:'Les matières disparaissent de cette liste lorsque leurs leçons et évaluations sont terminées.'}));
 const activeRecords=records.filter(x=>!x.completed);if(!activeRecords.length)activeSubjects.append(note('Toutes les matières actuellement programmées ont été suivies. Retrouvez vos leçons dans « Revoir mes leçons ».'));
 for(const r of activeRecords){const row=node('div',{class:'lms-subject-line'},[node('div',{class:'subject-main'},[node('strong',{text:r.subject.name}),node('small',{text:'Semestre '+r.semester+' · '+r.detail})]),node('span',{class:'lms-status'+(r.validated?' good':''),text:r.validated?'Validée':r.pending?'Correction en attente':'En cours'})]);if(r.program)row.append(button('Ouvrir',()=>{const detail=node('article',{class:'lms-card'});activeSubjects.append(detail);showProgram(detail,r.program,false);},'secondary'));activeSubjects.append(row);}
 root.append(activeSubjects);
 const review=node('section',{class:'lms-panel lms-review-lessons'});review.append(node('h3',{text:'Revoir mes leçons'}),node('p',{class:'lms-intro',text:'Vos matières terminées sont conservées ici pour réviser librement. Les évaluations ne sont pas réactivées.'}));
 const completedPrograms=programs.filter(p=>progressByProgram.get(p.id)?.completed);if(!completedPrograms.length)review.append(note('Aucune matière terminée pour le moment. Les leçons suivies apparaîtront ici.'));
 for(const p of completedPrograms){const state=progressByProgram.get(p.id),row=node('div',{class:'lms-review-row'}),detail=node('div');detail.hidden=true;row.append(node('div',{},[node('strong',{text:p.title}),node('p',{class:'lms-meta',text:(p.filiere||'Toutes filières')+' · '+state.total+' leçon(s) conservée(s)'})]),button('Réviser',async()=>{detail.hidden=!detail.hidden;if(!detail.hidden){detail.replaceChildren();await showProgram(detail,p,true);jumpTo(detail);}},'secondary'));review.append(row,detail);}
 root.append(review);
 const activePrograms=programs.filter(p=>!p.archived_at&&!progressByProgram.get(p.id)?.completed);
 if(activePrograms.length){const programPanel=node('section',{class:'lms-panel'});programPanel.append(node('h3',{text:'Formations en cours'}));for(const p of activePrograms){const state=progressByProgram.get(p.id),pct=state.total?Math.round(state.viewed/state.total*100):0,card=node('article',{class:'lms-card'});card.append(node('h4',{text:p.title}),node('p',{class:'lms-meta',text:(p.domain||'Formation générale')+' · '+(p.filiere||'Toutes les filières')}),node('p',{class:'lms-meta',text:'Progression : '+state.viewed+'/'+state.total+' leçons consultées — '+pct+' %'}),node('div',{class:'lms-progress'},node('span',{style:'width:'+pct+'%'})),button('Afficher le détail de ma formation',()=>showProgram(card,p,false)));programPanel.append(card);}root.append(programPanel);}
 const [independent,programExams,finalAttempts,paperAttempts]=await Promise.all([
  db.from('final_exams').select('*').is('program_id',null).eq('is_published',true).is('archived_at',null).order('scheduled_at',{ascending:true}),
  db.from('final_exams').select('*').not('program_id','is',null).eq('is_published',true).is('archived_at',null).order('scheduled_at',{ascending:true}),
  db.from('final_exam_attempts').select('final_exam_id').eq('student_id',user.id),
  db.from('paper_exam_attempts').select('final_exam_id,status').eq('student_id',user.id).not('final_exam_id','is',null)
 ]);
 if(independent.error)throw independent.error;if(programExams.error)throw programExams.error;if(finalAttempts.error)throw finalAttempts.error;if(paperAttempts.error)throw paperAttempts.error;
 const completedExamIds=new Set((finalAttempts.data||[]).map(x=>x.final_exam_id));(paperAttempts.data||[]).filter(x=>x.status!=='started').forEach(x=>completedExamIds.add(x.final_exam_id));
 const eligibleIndependent=(independent.data||[]).filter(ex=>!completedExamIds.has(ex.id)&&student?.enrollment_status==='validated'&&(!ex.filiere||ex.filiere===student.filiere)&&(!ex.parcours||ex.parcours===student.parcours)&&(!ex.study_level||ex.study_level===student.study_level));
 const eligibleProgramExams=(programExams.data||[]).filter(ex=>!completedExamIds.has(ex.id)&&student?.enrollment_status==='validated'&&programs.some(p=>p.id===ex.program_id));
 const examPanel=node('section',{class:'lms-panel'});examPanel.append(node('h3',{text:'Examens programmés'}));
 const showExam=async(ex,card)=>{const links=await db.from('final_exam_subjects').select('scheduled_at,duration_minutes,instructions,training_subjects(name)').eq('final_exam_id',ex.id);if(links.error)throw links.error;const names=(links.data||[]).map(x=>(x.training_subjects?.name||'Matière')+(x.scheduled_at?' — '+new Date(x.scheduled_at).toLocaleString('fr-FR'):'')+(x.duration_minutes?' — '+x.duration_minutes+' min':''));card.append(node('p',{class:'lms-meta',text:(ex.scheduled_at?new Date(ex.scheduled_at).toLocaleString('fr-FR'):'Date à venir')+' · '+(ex.duration_minutes||'—')+' min'}));if(names.length)card.append(node('p',{class:'lms-meta',text:'Matières : '+names.join(' · ')}));if(ex.instructions)card.append(node('p',{class:'lms-content',text:ex.instructions}));card.append(button(ex.paper_path?'Voir mon épreuve':'Commencer l’examen',()=>openFinal(card,ex)));};
 for(const ex of eligibleIndependent){const card=node('article',{class:'lms-card'});card.append(node('h4',{text:ex.title}),node('p',{class:'lms-meta',text:({weekend:'Examen de fin de semaine',fin_formation:'Examen de fin de formation',autre:'Autre examen',subject_end:'Examen de fin de matière',semester_end:'Examen de fin de semestre'})[ex.exam_type]+' · '+(ex.filiere||'Toutes les filières')}));await showExam(ex,card);examPanel.append(card);}
 for(const ex of eligibleProgramExams){const card=node('article',{class:'lms-card'});card.append(node('h4',{text:ex.title}),node('p',{class:'lms-meta',text:'Examen final · '+(ex.scheduled_at?new Date(ex.scheduled_at).toLocaleString('fr-FR'):'Date à venir')}));if(ex.instructions)card.append(node('p',{class:'lms-content',text:ex.instructions}));card.append(button(ex.paper_path?'Voir mon épreuve':'Commencer l’examen',()=>openFinal(card,ex)));examPanel.append(card);}
 if(!eligibleIndependent.length&&!eligibleProgramExams.length)examPanel.append(note('Aucun examen à composer. Les examens déjà soumis ont été retirés de cette liste.'));root.append(examPanel);
 const claim=node('details',{class:'lms-panel'}),form=node('form',{class:'lms-grid'}),claimSubject=input('text','Objet de la réclamation'),body=area('Décrivez clairement votre difficulté ou votre demande');claim.addEventListener('toggle',()=>{if(claim.open)jumpTo(claim);});claimSubject.required=true;body.required=true;form.append(field('Objet',claimSubject),field('Votre message',body,true));const send=node('button',{type:'submit',class:'lms-btn primary',text:'Envoyer la réclamation'});form.append(node('div',{class:'lms-actions full'},send));claim.append(node('summary',{text:'✉  Mes réclamations et demandes'}),form);root.append(claim);
 form.addEventListener('submit',async e=>{e.preventDefault();send.disabled=true;try{const u=await db.auth.getUser();if(u.error||!u.data.user)throw Error('Session étudiant introuvable.');const saved=await db.from('student_claims').insert({student_id:u.data.user.id,subject:claimSubject.value.trim(),message:body.value.trim()});if(saved.error)throw saved.error;form.reset();message(form,'Votre réclamation a été envoyée à l’administration.');}catch(x){message(form,x.message,true);}finally{send.disabled=false;}});
 const mine=await db.from('student_claims').select('subject,status,admin_response,created_at').order('created_at',{ascending:false});if(!mine.error&&(mine.data||[]).length){const list=node('div');mine.data.forEach(c=>list.append(node('article',{class:'lms-card'},[node('strong',{text:c.subject}),node('p',{class:'lms-meta',text:(c.status==='resolved'?'Résolue':c.status==='in_review'?'En cours de traitement':'En attente')+' · '+new Date(c.created_at).toLocaleDateString('fr-FR')}),c.admin_response?node('p',{class:'lms-content',text:'Réponse : '+c.admin_response}):null])));claim.append(list);}
}
async function showProgram(card,p,revision=false){
 card.querySelector('.lms-program-detail')?.remove();
 const d=node('div',{class:'lms-program-detail'});card.append(d);jumpTo(d);
 const r=await db.rpc('get_training_program_progress',{p_program_id:p.id});
 if(r.error){d.append(note(r.error.message,true));return;}
 const allSessions=r.data.sessions||[],ss=allSessions.filter(s=>s.is_published),passed=ss.filter(s=>s.passed).length,total=ss.length;
 const percentage=total?Math.round(passed/total*100):0;
 d.append(node('p',{class:'lms-meta',text:revision?'Mode révision · '+total+' leçon(s) disponibles':'Progression de la formation : '+passed+' / '+total+' séance(s) validée(s) — '+percentage+' %'}),node('div',{class:'lms-progress'},node('span',{style:'width:'+percentage+'%'})));
 for(const s of ss){
  const row=node('div',{class:'lms-card'+(!revision&&!s.is_unlocked?' lms-lock':'')});
  const state=s.passed?'Validée · '+(s.best_score??'')+'/20':s.attempt_count>0?(s.last_status==='pending_review'?'Correction en attente':s.last_status==='started'?'Épreuve en cours':'Non validée'):s.is_unlocked?'À suivre':'Verrouillée';
  row.append(node('h4',{text:'Séance '+s.order_index+' — '+s.title}),node('span',{class:'lms-status'+(s.passed?' good':''),text:state}));
  if(revision)row.append(button('Revoir cette leçon',()=>openSession(row,s,'per_session',true),'secondary'));
  else if(s.is_unlocked&&(!s.passed||r.data.evaluation_mode==='final_only'))row.append(button(s.last_status==='started'?'Reprendre mon épreuve':s.attempt_count>0?'Voir mon résultat':'Consulter la séance',()=>openSession(row,s,r.data.evaluation_mode)));
  if(!revision&&!s.is_unlocked)row.append(node('p',{class:'lms-small',text:'Composez d’abord la séance précédente pour débloquer celle-ci.'}));
  if(!s.passed&&s.attempt_count>0){
   const detail=s.last_status==='pending_review'?'Votre copie est en attente de correction. La séance suivante est débloquée.':s.last_status==='started'?'Votre épreuve est en cours. Reprenez-la avant la fin du compte à rebours.':s.last_status==='expired'?'Le délai est dépassé. La séance suivante est débloquée, mais la matière reste non validée.':'Dernier résultat : '+(s.last_score??'—')+'/20. La séance suivante est débloquée, mais cette matière reste non validée.';
   row.append(node('p',{class:'lms-small',text:detail}));
  }
  if(s.passed)row.append(node('p',{class:'lms-small',text:'Séance validée. Vous pouvez poursuivre.'}));
  d.append(row);
 }
 if(!revision&&r.data.final_exam_available){
  const ex=await db.from('final_exams').select('*').eq('program_id',p.id).eq('is_published',true).maybeSingle();if(ex.error){d.append(note(ex.error.message,true));return;}
  if(ex.data){
   const me=await db.auth.getUser(),uid=me.data?.user?.id;
   const [attemptA,attemptB]=await Promise.all([db.from('final_exam_attempts').select('id').eq('final_exam_id',ex.data.id).eq('student_id',uid),db.from('paper_exam_attempts').select('id,status').eq('final_exam_id',ex.data.id).eq('student_id',uid)]);
   if(attemptA.error)throw attemptA.error;if(attemptB.error)throw attemptB.error;
   if((attemptA.data||[]).length||(attemptB.data||[]).some(x=>x.status!=='started'))return;
   const c=node('div',{class:'lms-card'},[node('h3',{text:'Examen final : '+ex.data.title}),node('p',{class:'lms-meta',text:'Note minimale : '+ex.data.min_score+'/20'})]);jumpTo(c);
   if(ex.data.instructions)c.append(node('p',{class:'lms-content',text:ex.data.instructions}));
   const status=node('p',{class:'lms-note'}),actions=node('div',{class:'lms-actions'});c.append(status,actions);
   const refreshExamWindow=()=>{const now=Date.now(),opens=ex.data.scheduled_at?new Date(ex.data.scheduled_at).getTime():0,closes=ex.data.ends_at?new Date(ex.data.ends_at).getTime():Infinity;actions.replaceChildren();if(now<opens){status.textContent='Examen verrouillé — ouverture le '+new Date(opens).toLocaleString('fr-FR');status.classList.add('bad');}else if(now>=closes){status.textContent='Examen terminé — les réponses ne sont plus acceptées.';status.classList.add('bad');}else{status.textContent='Examen ouvert'+(Number.isFinite(closes)?' jusqu’au '+new Date(closes).toLocaleString('fr-FR'):'')+'.';status.classList.remove('bad');actions.append(button(ex.data.paper_path?'Voir mon épreuve':'Commencer l’examen',()=>openFinal(c,ex.data)));}};
   refreshExamWindow();const examClock=setInterval(()=>{if(!c.isConnected){clearInterval(examClock);return;}refreshExamWindow();},1000);d.append(c);
  }
 }
}

async function refreshStudentAfterAttempt(text,bad=false){
 const root=$('ifpaspLmsStudent');if(!root)return;
 root.replaceChildren();await renderStudent(root);root.prepend(note(text,bad));
}
async function openPaperExam(host,target,kind){
 const id=target.id,session=kind==='session',minutes=Number(target.paper_time_limit_minutes||0),path=target.paper_path;
 const qr=kind==='final'&&(target.assessment_formats||[]).some(x=>x!=='paper')?await db.from('final_exam_questions').select('id,prompt,question_type,options,points,subject_id').eq('final_exam_id',id).order('order_index'):{data:[]};if(qr.error)throw qr.error;
 const subjectNames=kind==='final'&&qr.data.length?new Map(((await db.from('training_subjects').select('id,name').in('id',[...new Set(qr.data.map(x=>x.subject_id).filter(Boolean))])).data||[]).map(x=>[x.id,x.name])):new Map();
 const scheduleResult=kind==='final'?await db.from('final_exam_subjects').select('subject_id,scheduled_at,duration_minutes,instructions,training_subjects(name)').eq('final_exam_id',id):{data:[]};if(scheduleResult.error)throw scheduleResult.error;const slotBySubject=new Map((scheduleResult.data||[]).map(x=>[x.subject_id,x]));
 if(!session){host.replaceChildren(button('← Retour au parcours',()=>mount(false),'secondary'),node('h4',{text:target.title||'Épreuve à composer'}));if(scheduleResult.data?.length){const timetable=node('section',{class:'lms-card'});timetable.append(node('h4',{text:'Planning des matières'}));[...scheduleResult.data].sort((a,b)=>new Date(a.scheduled_at||0)-new Date(b.scheduled_at||0)).forEach(x=>timetable.append(node('p',{class:'lms-meta',text:(x.training_subjects?.name||'Matière')+(x.scheduled_at?' — '+new Date(x.scheduled_at).toLocaleString('fr-FR'):'')+(x.duration_minutes?' — '+x.duration_minutes+' min':'')+(x.instructions?' — '+x.instructions:'')})));host.append(timetable);}}jumpTo(host);
 const userResult=await db.auth.getUser(),user=userResult.data?.user;if(userResult.error||!user)throw Error('Session étudiant introuvable.');
 if(!path||minutes<1){host.append(note('Épreuve non configurée correctement par l’administration.',true));return;}
 const existing=await db.from('paper_exam_attempts').select('*').eq(session?'session_id':'final_exam_id',id).eq('student_id',user.id).order('created_at',{ascending:false}).limit(1);
 if(existing.error)throw existing.error;
 const showClosed=(a)=>{host.append(note(a.status==='expired'?'Délai dépassé : épreuve non validée. La séance suivante est débloquée si elle existe.':a.status==='pending_review'?'Épreuve soumise. Votre copie est en attente de correction.':a.status==='passed'?'Épreuve validée : '+a.score+'/20.':'Épreuve non validée : '+(a.score??'—')+'/20.',a.status==='expired'||a.status==='failed'));host.append(button('Actualiser mon parcours',()=>mount(false),'primary'));};
 const start=async()=>{
  const args=session?{p_session_id:id,p_final_exam_id:null}:{p_session_id:null,p_final_exam_id:id};
  const started=await db.rpc('start_paper_exam',args);if(started.error)throw started.error;
  const a=started.data;
  if(a.status!=='started'){showClosed(a);return;}
  await renderActive(a);
 };
 const renderActive=async a=>{
  host.replaceChildren(button('← Retour au parcours',()=>mount(false),'secondary'),node('h4',{text:target.title||'Épreuve à composer'}));
  const warn=node('p',{class:'lms-note',text:'Votre temps de composition est de '+minutes+' minute(s). Le compte à rebours a commencé dès que vous avez choisi « Voir mon épreuve ». Vous devez déposer votre copie avant la fin du délai.'});host.append(warn);
  const signed=await db.storage.from('ifpasp-student-work').createSignedUrl(path,3600);if(signed.error)throw signed.error;
  const url=signed.data.signedUrl;
  if(['.png','.jpg','.jpeg','.webp'].some(ext=>path.toLowerCase().endsWith(ext)))host.append(node('img',{src:url,alt:'Épreuve à composer',style:'display:block;width:100%;max-height:650px;object-fit:contain;margin:14px 0;border:1px solid #dce5ee;border-radius:10px'}));
  else if(path.toLowerCase().endsWith('.pdf'))host.append(node('iframe',{src:url,title:'Épreuve PDF à consulter',style:'display:block;width:100%;height:70vh;min-height:420px;margin:14px 0;border:1px solid #dce5ee;border-radius:10px;background:#fff'}));
  host.append(node('p',{},node('a',{href:url,target:'_blank',rel:'noopener noreferrer',download:'epreuve',text:'Télécharger / enregistrer mon épreuve ↗'})));
  const clock=node('h3',{class:'lms-note',text:'Temps restant : --:--'});clock.style.cssText='font-size:24px;text-align:center;padding:16px;background:#fff6e5;border-radius:10px;color:#8a5b11';host.append(clock);
  const form=node('form',{class:'lms-panel lms-grid'}),submission=node('input',{type:'file',accept:'application/pdf,.pdf'});submission.required=true;
  for(const [i,q] of (qr.data||[]).entries()){
   const block=node('div',{class:'lms-question'});const slot=slotBySubject.get(q.subject_id);block.append(node('strong',{text:(i+1)+'. '+(subjectNames.get(q.subject_id)?subjectNames.get(q.subject_id)+' — ':'')+q.prompt+' ('+q.points+' pt(s))'+(slot?.scheduled_at?' — '+new Date(slot.scheduled_at).toLocaleString('fr-FR')+(slot.duration_minutes?' ('+slot.duration_minutes+' min)':''):'')}));
   if(q.question_type==='multiple_choice')(q.options||[]).forEach(o=>{const z=node('input',{type:'radio',name:q.id,value:o,required:true,'data-q':q.id});block.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
   else if(q.question_type==='multiple_select')(q.options||[]).forEach(o=>{const z=node('input',{type:'checkbox',value:o,'data-q':q.id,'data-kind':'multi'});block.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
   else if(q.question_type==='true_false'){const z=select([{value:'true',label:'Vrai'},{value:'false',label:'Faux'}]);z.required=true;z.dataset.q=q.id;z.dataset.kind='boolean';block.append(z);}
   else{const z=area('Votre réponse');z.required=true;z.dataset.q=q.id;block.append(z);}
   form.append(block);
  }
  form.append(field('Déposer votre copie au format PDF',submission,true),note('Format obligatoire : PDF uniquement. Taille maximale : 20 Mo.'));
  const send=node('button',{type:'submit',class:'lms-btn primary',text:'Soumettre mon épreuve'});form.append(send);host.append(form);
  let expired=false,timer=null;const tick=async()=>{if(!clock.isConnected)return;const remaining=new Date(a.deadline_at).getTime()-Date.now();if(remaining<=0){clock.textContent='Temps écoulé';if(!expired){expired=true;if(timer)clearInterval(timer);await db.rpc('expire_paper_exam',{p_attempt_id:a.attempt_id});await refreshStudentAfterAttempt('Délai écoulé : épreuve non validée. Votre cursus a été actualisé.');}return;}const total=Math.floor(remaining/1000);clock.textContent='Temps restant : '+String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0');};
  await tick();if(!expired)timer=setInterval(tick,1000);
  form.addEventListener('submit',async e=>{e.preventDefault();if(expired||Date.now()>=new Date(a.deadline_at).getTime()){await tick();return;}send.disabled=true;try{
   const file=submission.files[0];if(!file)throw Error('Choisissez votre copie.');if(file.size>20*1024*1024)throw Error('La copie dépasse 20 Mo.');if(file.type!=='application/pdf'||!file.name.toLowerCase().endsWith('.pdf'))throw Error('La copie doit obligatoirement être un fichier PDF.');
   const safe=file.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zA-Z0-9._-]+/g,'-').slice(-90)||'copie';
   const dest='paper-submissions/'+user.id+'/'+a.attempt_id+'/'+crypto.randomUUID()+'-'+safe;
   const up=await db.storage.from('ifpasp-student-work').upload(dest,file,{contentType:file.type,upsert:false});if(up.error)throw up.error;
   const answers={};if(kind==='final'){for(const z of form.querySelectorAll('[data-q]')){if(z.type==='radio'){if(z.checked)answers[z.dataset.q]=z.value;}else if(z.dataset.kind==='multi'){if(!Array.isArray(answers[z.dataset.q]))answers[z.dataset.q]=[];if(z.checked)answers[z.dataset.q].push(z.value);}else answers[z.dataset.q]=z.dataset.kind==='boolean'?z.value==='true':z.value;}if(qr.data.some(q=>q.question_type==='multiple_select'&&!(answers[q.id]||[]).length)||Object.keys(answers).length!==qr.data.length)throw Error('Répondez à toutes les questions et sélectionnez au moins une réponse pour chaque QCM multiple.');}
   const sent=kind==='final'?await db.rpc('submit_paper_exam_with_answers',{p_attempt_id:a.attempt_id,p_submission_path:dest,p_answers:answers}):await db.rpc('submit_paper_exam',{p_attempt_id:a.attempt_id,p_submission_path:dest});if(sent.error)throw sent.error;
   clearInterval(timer);await refreshStudentAfterAttempt('Votre épreuve a été soumise dans le délai. Votre copie attend la correction.');
  }catch(err){message(form,err.message,true);}finally{send.disabled=false;}});
 };
 if(existing.data?.length){const a=existing.data[0];if(a.status==='started'){if(Date.now()>=new Date(a.deadline_at).getTime()){await db.rpc('expire_paper_exam',{p_attempt_id:a.id});await refreshStudentAfterAttempt('Délai écoulé : épreuve non validée. Votre cursus a été actualisé.');}else await renderActive({attempt_id:a.id,status:a.status,deadline_at:a.deadline_at});}else showClosed(a);return;}
 host.append(node('p',{class:'lms-note',text:'Attention : dès que vous appuyez sur « Voir mon épreuve », le compte à rebours de '+minutes+' minute(s) démarre immédiatement. Vous pourrez télécharger l’épreuve, puis déposer votre copie avant l’expiration.'}));
 host.append(button('Voir mon épreuve',()=>start().catch(e=>message(host,e.message,true)),'primary'));
}
async function openSession(host,s,evaluationMode='per_session',revision=false){
 host.replaceChildren(button('← Retour au programme',()=>mount(false),'secondary'),node('h4',{text:'Séance '+s.order_index+' — '+s.title}));jumpTo(host);
 if(!revision){const viewed=await db.rpc('mark_training_session_viewed',{p_session_id:s.id});if(viewed.error)throw viewed.error;}
 const r=await db.from('training_sessions').select('*').eq('id',s.id).single();if(r.error){host.append(note(r.error.message,true));return;}const x=r.data;
 const signed=async path=>{if(!path)return null;const {data,error}=await db.storage.from('ifpasp-student-work').createSignedUrl(path,3600);if(error)throw error;return data.signedUrl;};
 if(x.duration_hours)host.append(node('p',{class:'lms-meta',text:'Durée : '+x.duration_hours+' '+(x.duration_unit==='minutes'?'minute(s)':'heure(s)')}));
 if(x.content)host.append(node('div',{class:'lms-content'},x.content));
 if(x.pdf_path){try{const url=await signed(x.pdf_path);host.append(node('p',{},node('a',{href:url,target:'_blank',rel:'noopener noreferrer',text:'📄 Télécharger le support PDF ↗'})));}catch(e){host.append(note('Support PDF indisponible : '+e.message,true));}}
 for(const path of (Array.isArray(x.image_paths)?x.image_paths:[])){try{const url=await signed(path);host.append(node('img',{src:url,alt:'Illustration de la séance',style:'display:block;width:100%;max-height:420px;object-fit:contain;border-radius:12px;margin:12px 0'}));}catch(e){host.append(note('Une image de la séance est indisponible.',true));}}
 if(x.image_url&&safeUrl(x.image_url))host.append(node('img',{src:safeUrl(x.image_url),alt:x.title||'Illustration de la séance',style:'display:block;width:100%;max-height:420px;object-fit:contain;border-radius:12px;margin:12px 0'}));
 if(x.audio_path){try{const url=await signed(x.audio_path);host.append(node('div',{class:'lms-card'},[node('strong',{text:'Écouter le cours audio'}),node('audio',{controls:'controls',src:url,style:'width:100%;margin-top:10px'})]));}catch(e){host.append(note('Audio indisponible : '+e.message,true));}}
 if(x.platform_url&&safeUrl(x.platform_url))host.append(node('p',{},node('a',{href:safeUrl(x.platform_url),target:'_blank',rel:'noopener noreferrer',text:'Rejoindre le cours sur '+(x.platform_name||'la plateforme en ligne')+' ↗'})));
 if(x.video_path){try{const url=await signed(x.video_path);host.append(node('video',{controls:'controls',preload:'metadata',src:url,style:'width:100%;max-height:460px;border-radius:12px;margin:12px 0;background:#101820'}));}catch(e){host.append(note('Vidéo indisponible : '+e.message,true));}}
 if(x.video_url&&safeUrl(x.video_url))host.append(node('p',{},node('a',{href:safeUrl(x.video_url),target:'_blank',rel:'noopener noreferrer',text:'Regarder la vidéo en ligne ↗'})));
 if(x.material_url&&safeUrl(x.material_url))host.append(node('p',{},node('a',{href:safeUrl(x.material_url),target:'_blank',rel:'noopener noreferrer',text:'Consulter le document ↗'})));
 if(revision){host.append(note('Mode révision : cette leçon est consultable librement. Aucune évaluation ni tentative ne sera enregistrée.'));return;}
 if(evaluationMode==='final_only'){host.append(note('Cette formation prévoit une seule évaluation à la fin de toutes les séances.'));return;}
 const prior=await db.from('training_attempts').select('*').eq('session_id',s.id).order('submitted_at',{ascending:false}).limit(1);if(prior.error)throw prior.error;if(prior.data?.length){const a=prior.data[0];host.append(note(a.status==='pending_review'?'Votre copie a été soumise et attend la correction.':'Résultat définitif : '+(a.score??'—')+'/20 — '+(a.passed?'Séance validée.':'Séance non validée. La séance suivante est débloquée, mais cette matière reste non validée. Aucune deuxième tentative n’est autorisée.'),!a.passed&&a.status!=='pending_review'));host.append(button('Actualiser mon parcours',()=>mount(false),'primary'));return;}
 if(x.paper_path){await openPaperExam(host,{id:s.id,title:x.title,paper_path:x.paper_path,paper_time_limit_minutes:x.paper_time_limit_minutes},'session');return;}
 const paperPrior=await db.from('paper_exam_attempts').select('*').eq('session_id',s.id).order('created_at',{ascending:false}).limit(1);if(paperPrior.error)throw paperPrior.error;if(paperPrior.data?.length){const a=paperPrior.data[0];host.append(note(a.status==='pending_review'?'Votre copie papier attend la correction.':a.status==='expired'?'Délai dépassé : séance non validée.':'Épreuve terminée : '+(a.score??'—')+'/20 — '+(a.status==='passed'?'validée':'non validée'),a.status==='expired'||a.status==='failed'));host.append(button('Actualiser mon parcours',()=>mount(false),'primary'));return;}
 const qr=await db.from('training_questions').select('id,prompt,question_type,options,points').eq('session_id',s.id).order('order_index');if(qr.error){host.append(note(qr.error.message,true));return;}if(!qr.data?.length){host.append(note('Évaluation de cette séance en préparation.',true));return;}
 const form=node('form');form.append(node('h4',{text:'Évaluation obligatoire — note minimale '+x.min_score+'/20'}));
 qr.data.forEach((q,i)=>{const b=node('div',{class:'lms-question'});b.append(node('strong',{text:(i+1)+'. '+q.prompt+' ('+q.points+' pt(s))'}));
  if(q.question_type==='multiple_choice')(q.options||[]).forEach(o=>{const z=node('input',{type:'radio',name:q.id,value:o,required:true,'data-q':q.id});b.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
  else if(q.question_type==='multiple_select')(q.options||[]).forEach(o=>{const z=node('input',{type:'checkbox',value:o,'data-q':q.id,'data-kind':'multi'});b.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
  else if(q.question_type==='true_false'){const z=select([{value:'true',label:'Vrai'},{value:'false',label:'Faux'}]);z.required=true;z.dataset.q=q.id;z.dataset.kind='boolean';b.append(z);}
  else if(q.question_type==='file_upload'){const z=node('input',{type:'file',accept:'application/pdf,.pdf',required:true});z.dataset.q=q.id;z.dataset.kind='file';b.append(z,node('p',{class:'lms-small',text:'Déposez votre travail au format PDF uniquement (15 Mo maximum).'}));}
  else{const z=area('Votre réponse');z.required=true;z.dataset.q=q.id;b.append(z);}
  form.append(b);
 });
 const send=node('button',{type:'submit',class:'lms-btn primary',text:'Soumettre l’évaluation'});form.append(send);
 form.addEventListener('submit',async e=>{e.preventDefault();send.disabled=true;try{
  const {data:{user},error:userError}=await db.auth.getUser();if(userError||!user)throw Error('Session étudiant introuvable.');
  const answers={};for(const z of form.querySelectorAll('[data-q]')){if(z.type==='radio'){if(z.checked)answers[z.dataset.q]=z.value;}else if(z.dataset.kind==='file'){answers[z.dataset.q]=await uploadStudentFile(z.files[0],user.id,s.id);}else answers[z.dataset.q]=z.dataset.kind==='boolean'?z.value==='true':z.value;}
  if(Object.keys(answers).length!==qr.data.length||qr.data.some(q=>q.question_type==='multiple_select'&&!(answers[q.id]||[]).length))throw Error('Répondez à toutes les questions et joignez les fichiers demandés.');
  const out=await db.rpc('submit_training_assessment',{p_session_id:s.id,p_answers:answers});if(out.error)throw out.error;
  const resultText=out.data.status==='pending_review'?'Évaluation et pièces jointes envoyées. Correction manuelle en attente.':'Résultat : '+out.data.score+'/20 — '+(out.data.passed?'Séance validée. La séance suivante est maintenant accessible.':'Séance non validée. La séance suivante est maintenant accessible ; cette matière reste non validée.');
  await refreshStudentAfterAttempt(resultText,!out.data.passed&&out.data.status!=='pending_review');
 }catch(err){message(form,err.message,true);}finally{send.disabled=false;}});
 host.append(form);
}

async function openFinal(host,exam){
 const schedule=await db.from('final_exam_subjects').select('subject_id,scheduled_at,duration_minutes,instructions,training_subjects(name)').eq('final_exam_id',exam.id);if(schedule.error)throw schedule.error;
 const subjectSlots=(schedule.data||[]).filter(x=>x.scheduled_at).map(x=>({subject_id:x.subject_id,name:x.training_subjects?.name||'Matière',instructions:x.instructions,start:new Date(x.scheduled_at).getTime(),end:new Date(x.scheduled_at).getTime()+Math.max(1,Number(x.duration_minutes)||Number(exam.duration_minutes)||60)*60000,duration:Number(x.duration_minutes)||Number(exam.duration_minutes)||60})),slotBySubject=new Map(subjectSlots.map(x=>[x.subject_id,x]));
 const now=Date.now(),opens=exam.scheduled_at?new Date(exam.scheduled_at).getTime():(subjectSlots.length?Math.min(...subjectSlots.map(x=>x.start)):0),closes=exam.ends_at?new Date(exam.ends_at).getTime():(subjectSlots.length?Math.max(...subjectSlots.map(x=>x.end)):Infinity);
 if(now<opens||now>=closes){host.replaceChildren(button('← Retour aux examens',()=>mount(false),'secondary'),note(now<opens?'Cet examen n’est pas encore ouvert. Première matière programmée : '+new Date(opens).toLocaleString('fr-FR'):'La période de composition de cet examen est terminée.',now>=closes));jumpTo(host);return;}
 const prior=await db.from('final_exam_attempts').select('*').eq('final_exam_id',exam.id).order('submitted_at',{ascending:false}).limit(1);if(prior.error)throw prior.error;if(prior.data?.length){const a=prior.data[0];host.replaceChildren(button('← Retour aux examens',()=>mount(false),'secondary'),node('h3',{text:exam.title}),note(a.status==='pending_review'?'Votre copie est en attente de correction.':'Résultat définitif : '+(a.score??'—')+'/20 — '+(a.passed?'Examen validé.':'Examen non validé. Une seule tentative est autorisée.'),!a.passed&&a.status!=='pending_review'),button('Actualiser mon parcours',()=>mount(false),'primary'));jumpTo(host);return;}
 const paperPrior=await db.from('paper_exam_attempts').select('*').eq('final_exam_id',exam.id).order('created_at',{ascending:false}).limit(1);if(paperPrior.error)throw paperPrior.error;if(paperPrior.data?.length&&!exam.paper_path){const a=paperPrior.data[0];host.replaceChildren(button('← Retour aux examens',()=>mount(false),'secondary'),note(a.status==='pending_review'?'Votre copie papier attend la correction.':a.status==='expired'?'Délai dépassé : examen non validé.':'Épreuve terminée : '+(a.score??'—')+'/20',a.status==='expired'||a.status==='failed'),button('Actualiser mon parcours',()=>mount(false),'primary'));jumpTo(host);return;}
 if(exam.paper_path){await openPaperExam(host,exam,'final');return;}
 host.replaceChildren(button(exam.program_id?'← Retour au programme':'← Retour aux examens',()=>mount(false),'secondary'),node('h3',{text:exam.title}),node('p',{class:'lms-content',text:exam.instructions||'Examen de synthèse'}));if(subjectSlots.length){const timetable=node('section',{class:'lms-card'});timetable.append(node('h4',{text:'Planning des matières'}));subjectSlots.sort((a,b)=>a.start-b.start).forEach(slot=>timetable.append(node('p',{class:'lms-meta',text:slot.name+' — '+new Date(slot.start).toLocaleString('fr-FR')+' — '+slot.duration+' minutes'+(slot.instructions?' — '+slot.instructions:'')})));host.append(timetable);}jumpTo(host);
 const qr=await db.from('final_exam_questions').select('id,prompt,question_type,options,points,subject_id').eq('final_exam_id',exam.id).order('order_index');if(qr.error){host.append(note(qr.error.message,true));return;}if(!qr.data?.length){host.append(note('Examen non prêt.',true));return;}
 const subjectResult=await db.from('training_subjects').select('id,name').in('id',[...new Set(qr.data.map(q=>q.subject_id).filter(Boolean))]);if(subjectResult.error)throw subjectResult.error;const questionSubjectNames=new Map((subjectResult.data||[]).map(x=>[x.id,x.name]));
 const form=node('form');qr.data.forEach((q,i)=>{const b=node('div',{class:'lms-question'});const slot=slotBySubject.get(q.subject_id);b.append(node('strong',{text:(i+1)+'. '+(questionSubjectNames.get(q.subject_id)?questionSubjectNames.get(q.subject_id)+' — ':'')+q.prompt+' ('+q.points+' pt(s))'+(slot?' — '+new Date(slot.start).toLocaleString('fr-FR')+' ('+slot.duration+' min)':'' )}));
  if(q.question_type==='multiple_choice')(q.options||[]).forEach(o=>{const z=node('input',{type:'radio',name:q.id,value:o,required:true,'data-q':q.id});b.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
  else if(q.question_type==='multiple_select')(q.options||[]).forEach(o=>{const z=node('input',{type:'checkbox',value:o,'data-q':q.id,'data-kind':'multi'});b.append(node('label',{class:'lms-option'},[z,node('span',{text:o})]));});
  else if(q.question_type==='true_false'){const z=select([{value:'true',label:'Vrai'},{value:'false',label:'Faux'}]);z.required=true;z.dataset.q=q.id;z.dataset.kind='boolean';b.append(z);}
  else if(q.question_type==='file_upload'){const z=node('input',{type:'file',accept:'.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.webp,.zip,.txt',required:true});z.dataset.q=q.id;z.dataset.kind='file';b.append(z,node('p',{class:'lms-small',text:'Joignez votre travail au format PDF uniquement (15 Mo maximum).'}));}
  else{const z=area('Votre réponse');z.required=true;z.dataset.q=q.id;b.append(z);}
  form.append(b);
 });
 const send=node('button',{type:'submit',class:'lms-btn primary',text:'Soumettre l’examen'});form.append(send);
 form.addEventListener('submit',async e=>{e.preventDefault();send.disabled=true;try{
  const {data:{user},error:userError}=await db.auth.getUser();if(userError||!user)throw Error('Session étudiant introuvable.');
  const answers={};for(const z of form.querySelectorAll('[data-q]')){if(z.type==='radio'){if(z.checked)answers[z.dataset.q]=z.value;}else if(z.dataset.kind==='multi'){if(!Array.isArray(answers[z.dataset.q]))answers[z.dataset.q]=[];if(z.checked)answers[z.dataset.q].push(z.value);}else if(z.dataset.kind==='file'){answers[z.dataset.q]=await uploadStudentFile(z.files[0],user.id,exam.id);}else answers[z.dataset.q]=z.dataset.kind==='boolean'?z.value==='true':z.value;}
  if(Object.keys(answers).length!==qr.data.length||qr.data.some(q=>q.question_type==='multiple_select'&&!(answers[q.id]||[]).length))throw Error('Répondez à toutes les questions et joignez les fichiers demandés.');
  const out=await db.rpc('submit_final_assessment',{p_final_exam_id:exam.id,p_answers:answers});if(out.error)throw out.error;
  const resultText=out.data.status==='pending_review'?'Examen et pièces jointes envoyés. Correction manuelle en attente.':'Résultat : '+out.data.score+'/20 — '+(out.data.passed?'Examen réussi. Votre cursus et votre admissibilité au diplôme sont actualisés.':'Examen non validé.');
  await refreshStudentAfterAttempt(resultText,out.data.status!=='pending_review'&&!out.data.passed);
 }catch(x){message(form,x.message,true);}finally{send.disabled=false;}});
 host.append(form);
}
let mountedMode=null,observer=null;async function detectPortal(){const d=$('dashboard'),a=$('adminView'),s=$('studentView');if(!d)return;if(d.classList.contains('hidden')){mountedMode=null;return;}const av=!!a&&!a.classList.contains('hidden'),sv=!!s&&!s.classList.contains('hidden');if(!av&&!sv)return;const legacy=av?['courseForm','examForm','ifpaspAdminCourses','ifpaspAdminExams']:['ifpaspStudentCourses','ifpaspStudentExams'];legacy.forEach(id=>{const n=$(id);if(n&&!n.hidden){n.hidden=true;if(av&&n.tagName==='FORM'&&n.previousElementSibling&&!n.previousElementSibling.hidden)n.previousElementSibling.hidden=true;}});const mode=av;if(mountedMode===mode)return;mountedMode=mode;try{await client();mount(mode);}catch(x){mountedMode=null;console.error('IFPASP-W LMS',x);const host=$(av?'adminView':'studentView');if(host)host.append(note('Le chargement de cet espace a échoué. Rechargez la page.',true));}}function watchPortal(){if(observer||!document.body)return;observer=new MutationObserver(()=>detectPortal());observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});detectPortal();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchPortal,{once:true});else watchPortal();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',styles);else styles();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',verifyDiplomaLink,{once:true});else verifyDiplomaLink();
})();