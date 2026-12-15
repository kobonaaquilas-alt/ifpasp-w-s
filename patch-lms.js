const fs = require('node:fs');
const file = 'lms-portal.js';
let source = fs.readFileSync(file, 'utf8');
const start = source.indexOf(' async function subjectManager(host){');
const end = source.indexOf(' async function programManager(host,viewMode=', start);
if (start < 0 || end < 0) throw new Error('Bloc subjectManager introuvable : aucun fichier modifié.');
const replacement = ` async function subjectManager(host){
  host.replaceChildren();
  const catalog=['Secrétariat et comptabilité','Informatique, IA, communication et technologies numériques','Gestion et finances des collectivités locales','Sciences politiques, gouvernance et affaires publiques','Langues professionnelles des affaires et de la communication','Journalisme','Gestion et pratiques juridiques','Musique et musicologie','Métiers de consultant et d’expertise','Immobilier, BTP et aménagement','Arts, mode, beauté et spectacle','Secrétariat et administration','Comptabilité, gestion et administration territoriale','Informatique et technologies numériques','Banque, finance et fiscalité'];
  const tracks=[...new Set([...catalog,...students.map(s=>s.filiere).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,'fr'));
  const [curriculaResult,listResult]=await Promise.all([
   db.from('filiere_curricula').select('*'),
   db.from('training_subjects').select('*').order('filiere').order('semester_number').order('name')
  ]);
  if(curriculaResult.error)throw curriculaResult.error;if(listResult.error)throw listResult.error;
  const curricula=new Map((curriculaResult.data||[]).map(x=>[x.filiere,x.semester_count]));
  const subjects=listResult.data||[];
  const setup=node('section',{class:'lms-panel lms-create'});
  const form=node('form',{class:'lms-grid'});
  const filiere=select(tracks.map(x=>({value:x,label:x})),'Choisir la filière');
  const semesters=input('number','Nombre de semestres','2');semesters.min='1';semesters.max='20';semesters.step='1';semesters.required=true;
  const validate=node('button',{type:'submit',class:'lms-btn primary',text:'Valider'});
  form.append(field('Filière',filiere),field('Nombre de semestres',semesters),node('div',{class:'lms-actions full'},validate));
  setup.append(form);host.append(setup);
  const editor=node('section');editor.hidden=true;host.append(editor);
  const saved=node('section');saved.hidden=true;host.append(saved);
  const listFor=f=>subjects.filter(x=>x.filiere===f);
  function showSaved(f,n,rows){
   editor.hidden=true;saved.hidden=false;saved.replaceChildren();
   const card=node('article',{class:'lms-card'});
   card.append(node('h4',{text:'Programme semestriel enregistré'}),node('p',{class:'lms-meta',text:f+' · '+n+' semestre(s) · '+rows.length+' matière(s)'}));
   for(let sem=1;sem<=n;sem++){
    const names=rows.filter(x=>Number(x.semester_number)===sem).map(x=>x.name);
    card.append(node('p',{class:'lms-content',text:'Semestre '+sem+' : '+(names.length?names.join(' · '):'Aucune matière renseignée')}));
   }
   card.append(button('Modifier le programme',()=>openEditor(f,n,rows),'secondary'));
   saved.append(card);
  }
  function openEditor(f,n,existing=[]){
   saved.hidden=true;editor.hidden=false;editor.replaceChildren();
   const panel=node('section',{class:'lms-panel'});
   const heading=node('div',{class:'lms-section-head'},[
    node('div',{},[node('h4',{text:'Matières par semestre'}),node('p',{class:'lms-intro',text:f+' · '+n+' semestre(s). Ajoutez, modifiez ou retirez les matières avant l’enregistrement.'})]),
    button('← Retour',()=>{editor.hidden=true;saved.hidden=false;},'secondary')
   ]);
   const semesterBlocks=node('div',{class:'lms-grid'});
   const rowsBySemester=new Map();
   for(let sem=1;sem<=n;sem++){
    const group=node('section',{class:'lms-card'});
    const inputs=node('div',{class:'lms-grid'});
    const addRow=(value='')=>{
     const line=node('div',{class:'lms-grid',style:'grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:8px'});
     const name=input('text','Nom de la matière',value);name.required=true;name.dataset.subject='1';
     line.append(field('Matière',name),button('Retirer',()=>{line.remove();},'danger'));
     inputs.append(line);
    };
    const current=existing.filter(x=>Number(x.semester_number)===sem);
    current.forEach(x=>addRow(x.name));
    if(!current.length)addRow();
    group.append(node('h4',{text:'Semestre '+sem}),inputs,button('＋ Ajouter une matière',()=>addRow(),'secondary'));
    semesterBlocks.append(group);rowsBySemester.set(sem,inputs);
   }
   const save=node('button',{type:'button',class:'lms-btn primary',text:'Enregistrer les matières'});
   const actions=node('div',{class:'lms-actions'},[save,button('Annuler',()=>{editor.hidden=true;saved.hidden=false;},'secondary')]);
   panel.append(heading,semesterBlocks,actions);editor.append(panel);
   save.addEventListener('click',async()=>{
    save.disabled=true;
    try{
     const rows=[];
     for(let sem=1;sem<=n;sem++){
      const names=[...rowsBySemester.get(sem).querySelectorAll('[data-subject]')];
      const values=names.map(x=>x.value.trim()).filter(Boolean);
      if(names.some(x=>!x.value.trim()))throw Error('Complétez ou retirez chaque ligne vide du semestre '+sem+'.');
      values.forEach(name=>rows.push({name,filiere:f,semester_number:sem,is_active:true}));
     }
     if(!rows.length)throw Error('Ajoutez au moins une matière avant d’enregistrer.');
     const config=await db.from('filiere_curricula').upsert({filiere:f,semester_count:n,updated_at:new Date().toISOString()},{onConflict:'filiere'});
     if(config.error)throw config.error;
     let del=db.from('training_subjects').delete();
     del=f==='__all__'?del.is('filiere',null):del.eq('filiere',f);
     const removed=await del;if(removed.error)throw removed.error;
     const inserted=await db.from('training_subjects').insert(rows);
     if(inserted.error)throw inserted.error;
     subjects.splice(0,subjects.length,...subjects.filter(x=>x.filiere!==f),...rows);
     showSaved(f,n,rows);
    }catch(err){message(panel,err.message||'Enregistrement impossible.',true);}
    finally{save.disabled=false;}
   });
   jumpTo(editor);
  }
  form.addEventListener('submit',e=>{
   e.preventDefault();
   const f=filiere.value,n=Number(semesters.value);
   if(!f)return message(setup,'Choisissez une filière.',true);
   if(!Number.isInteger(n)||n<1||n>20)return message(setup,'Le nombre de semestres doit être compris entre 1 et 20.',true);
   openEditor(f,n,listFor(f));
  });
 }`;
source = source.slice(0,start) + replacement + source.slice(end);
source = source.replaceAll("IFPASP-W’s", "IFPASP-W").replaceAll("IFPASP-W's", "IFPASP-W");
source = source.replaceAll("Votre avenir se construit ici.", "Votre espace de suivi pédagogique.")
  .replaceAll("Retrouvez votre parcours, vos cours et vos résultats dans un espace pensé pour apprendre et progresser à votre rythme.", "Consultez vos informations d’inscription, les enseignements publiés, vos évaluations et l’avancement de votre cursus.")
  .replaceAll("Apprendre · Progresser · Réussir", "Inscription · Enseignements · Évaluations")
  .replaceAll("Pilotez la vie académique avec clarté.", "Gestion des dossiers et des activités pédagogiques.");
fs.writeFileSync(file,source);
console.log('subjectManager remplacé.');
