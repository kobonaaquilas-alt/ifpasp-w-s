(() => {
  "use strict";
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const ensureMeta = (name, content) => {
    let node = $('meta[name="'+name+'"]');
    if (!node) { node=document.createElement("meta"); node.name=name; document.head.append(node); }
    if (!node.content) node.content=content;
  };
  if (!document.documentElement.lang) document.documentElement.lang="fr";
  if (!document.title || document.title.trim()==="") document.title="IFPASP-W | Institut de formation professionnelle à Kara";
  ensureMeta("description","Institut de Formation Professionnelle en Arts et Sciences Pluridisciplinaires à Kara-Tomdè : présentation, formations et admission.");
  ensureMeta("theme-color","#102d4d");
  if (!$('meta[name="viewport"]')) {
    const m=document.createElement("meta"); m.name="viewport"; m.content="width=device-width, initial-scale=1"; document.head.append(m);
  }
  const style=document.createElement("style");
  style.textContent=`
    .ifpasp-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
    .ifpasp-skip-link{position:fixed;z-index:10000;top:8px;left:8px;padding:12px 16px;background:#102d4d;color:#fff;border-radius:8px;transform:translateY(-160%);transition:transform .15s}
    .ifpasp-skip-link:focus{transform:translateY(0)}
    :focus-visible{outline:3px solid #b68d4c!important;outline-offset:3px!important}
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
  `;
  document.head.append(style);
  if (!$("#ifpasp-skip-link")) {
    const a=document.createElement("a"); a.id="ifpasp-skip-link"; a.className="ifpasp-skip-link"; a.href="#main-content"; a.textContent="Aller au contenu principal"; document.body.prepend(a);
  }
  const main=$("main");
  if(main&&!main.id) main.id="main-content";
  let generatedFieldId=0;
  const labelControls = root => {
    $$('input:not([type="hidden"]),select,textarea',root).forEach(el=>{
      if(el.labels?.length || el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby")) return;
      if(!el.id) {
        do { generatedFieldId+=1; el.id="ifpasp-field-"+generatedFieldId; }
        while($("#"+el.id) && $("#"+el.id)!==el);
      }
      const label=document.createElement("label");
      label.className="ifpasp-sr-only"; label.htmlFor=el.id;
      const fieldName=el.getAttribute("name") || el.id;
      const readable=fieldName.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/\s+/g," ").trim();
      const type=el.getAttribute("type");
      label.textContent=el.getAttribute("aria-label") || el.getAttribute("placeholder") || readable || (type==="checkbox"?"Case à cocher":"Champ de saisie");
      (el.closest("form")||el.parentElement).insertBefore(label,el);
    });
  };
  const enhance = root => {
    labelControls(root);
    $$("img",root).forEach(img=>{
      const src=img.getAttribute("src")||"";
      const decorative=img.getAttribute("role")==="presentation" || img.getAttribute("aria-hidden")==="true" || img.hasAttribute("data-decorative");
      if(!img.hasAttribute("alt") || (!img.alt.trim() && !decorative)){
        const caption=img.closest("figure")?.querySelector("figcaption")?.textContent?.trim();
        const card=img.closest(".domain,.domain-card,article,.hero,header");
        const heading=card?.querySelector("h1,h2,h3,h4")?.textContent?.trim();
        const path=src.split("?")[0].split("/").pop()?.replace(/[-_]+/g," ").replace(/\.(jpe?g|png|webp|avif|svg)$/i,"").trim();
        img.alt=decorative?"":caption || (img.classList.contains("institution-logo")?"Logo officiel de l’IFPASP-W":heading?"Illustration : "+heading:src.includes("affiche")?"Affiche des formations de l’IFPASP-W":path?"Illustration : "+path:"Illustration de l’établissement et de ses formations");
      }
      img.decoding="async";
      const isHero=!!img.closest(".hero");
      const isLogo=img.classList.contains("institution-logo");
      if(isHero||isLogo){img.loading="eager";img.fetchPriority="high";} else if(!img.loading) img.loading="lazy";
      if(src.includes("images.unsplash.com") && /[?&]w=1000(?:&|$)/.test(src) && !img.hasAttribute("srcset")){
        img.srcset=[480,800,1200].map(w=>src.replace(/([?&])w=1000(?:&|$)/,"$1w="+w)+" "+w+"w").join(", ");
        img.sizes=isHero?"(max-width: 700px) 100vw, 50vw":"(max-width: 700px) 100vw, 33vw";
      }
    });
    $$('a[target="_blank"]',root).forEach(a=>{
      const rel=new Set((a.getAttribute("rel")||"").split(/\s+/).filter(Boolean));
      rel.add("noopener"); rel.add("noreferrer"); a.setAttribute("rel",[...rel].join(" "));
    });
    const nav=$("header nav",root);
    if(nav&&!nav.hasAttribute("aria-label")) nav.setAttribute("aria-label","Navigation principale");
    const menu=$("button.menu",root);
    if(menu&&!menu.hasAttribute("aria-expanded")) menu.setAttribute("aria-expanded","false");
  };
  enhance(document);
  const observer=new MutationObserver(records=>{
    for(const record of records) record.addedNodes.forEach(node=>{
      if(node.nodeType===1) enhance(node);
    });
  });
  observer.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener("click",event=>{
    const menu=event.target.closest("button.menu");
    if(menu) menu.setAttribute("aria-expanded",menu.getAttribute("aria-expanded")==="true"?"false":"true");
  });
  // Révéler la version reconstruite après l’exécution des scripts defer précédents.
  document.documentElement.classList.remove("ifpasp-booting");
})();