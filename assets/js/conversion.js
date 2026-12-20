// Conversion helpers. No network tracking: events are local CustomEvents only.
export const WHATSAPP_NUMBER = '94788470610';
export const INDUSTRIES = [
  { id:'salon', label:'Salon / barber', sample:'Conceptual Site for Saloon.html', title:'Saloon', page:'/industries/salon', benefit:'Services, prices, photos and one-tap WhatsApp booking messages.' },
  { id:'cafe', label:'Cafe / bakery', sample:'Conceptual Site for Cafe.html', title:'Cafe', page:'/industries/cafe-bakery', benefit:'Menu, photos, location and WhatsApp orders or inquiries.' },
  { id:'dental', label:'Dental / clinic', sample:'Conceptual_Site_for_Dental_Studio.html', title:'Dental Studio', page:'/industries/dental-clinic', benefit:'Treatments, trust details, location and appointment inquiries.' },
  { id:'realtor', label:'Realtor / property', sample:'Conceptual Site for Realtors.html', title:'Realtors', page:'/industries/realtor', benefit:'Listings, areas served and fast WhatsApp viewing inquiries.' },
  { id:'car-detailing', label:'Car detailing', sample:'Conceptual_Site_for_Car_Detailing_Studio.html', title:'Car Detailing Studio', page:'/industries/car-detailing', benefit:'Packages, before/after photos and WhatsApp booking inquiries.' },
  { id:'bakery', label:'Bakery', sample:'Conceptual Site for Bakery.html', title:'Bakery', page:'/industries/cafe-bakery', benefit:'Menu, custom cake photos and WhatsApp orders.' },
  { id:'trainer', label:'Personal trainer', sample:'Conceptual Site for Personal Trainer.html', title:'Personal Trainer', page:'/projects', benefit:'Programs, results you can evidence, and consultation inquiries.' },
  { id:'hotel', label:'Boutique hotel', sample:'Conceptual_Site_for_Boutique_Hotel.html', title:'Boutique Hotel', page:'/projects', benefit:'Rooms, photos, location and direct booking inquiries.' },
  { id:'spa', label:'Spa / wellness', sample:'Conceptual_Site_for_Luxury_Spa_Sauna.html', title:'Luxury Spa Sauna', page:'/projects', benefit:'Treatments, prices and WhatsApp appointment messages.' },
  { id:'photographer', label:'Photography studio', sample:'Conceptual_Site_for_Photography_Studio.html', title:'Photography Studio', page:'/projects', benefit:'Portfolio, packages and date inquiries.' },
  { id:'pet', label:'Pet grooming / vet', sample:'Conceptual_Site_for_Pet_Grooming.html', title:'Pet Grooming', page:'/projects', benefit:'Services, prices and appointment inquiries.' },
  { id:'yoga', label:'Yoga studio', sample:'Conceptual_Site_for_Yoga_Studio.html', title:'Yoga Studio', page:'/projects', benefit:'Classes, timetable and trial inquiries.' },
];
export function whatsappUrl(text){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;}
export function shareUrls(url,text){
  const u=encodeURIComponent(url),t=encodeURIComponent(text);
  return { whatsapp:`https://wa.me/?text=${t}%20${u}`, facebook:`https://www.facebook.com/sharer/sharer.php?u=${u}`, x:`https://x.com/intent/tweet?text=${t}&url=${u}` };
}
export function industryById(id){return INDUSTRIES.find(i=>i.id===id)||null;}
export function shouldShowPrompt({seen=false,elapsedMs=0,scrollRatio=0,exitIntent=false}={}){
  if(seen) return false;
  return Boolean(exitIntent && elapsedMs>=15000) || scrollRatio>=0.7;
}
export function remember(storage,key,value){try{if(!storage)return false;storage.setItem(key,String(value).slice(0,80));return true;}catch{return false;}}
export function recall(storage,key){try{return storage?.getItem(key)||'';}catch{return '';}}
function emit(name,detail={}){document.dispatchEvent(new CustomEvent('ravana:conversion',{detail:{name,...detail}}));}
function el(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;}
function init(){
  const path=location.pathname;
  // Final CTA (not on 404; it has its own static path)
  if(!document.querySelector('.cv-final-cta') && !/404/.test(document.title) && !document.body.classList.contains('deck-app-body') && !document.body.classList.contains('services-standalone-body') && !document.body.classList.contains('archive-screen-body')){ // deck/app-shell pages have their own CTA screens; injecting here squeezes the hero
    const cta=el('section','','cv-final-cta');cta.setAttribute('aria-label','Start your project');
    cta.append(el('h2','Start without risk'),el('p','Free blueprint first, written estimate before you commit, and source-code transfer on full payment. Business websites from $590; typical delivery 7–10 days once content is ready.','cv-note'));
    const actions=el('div','','cv-actions');
    const a=el('a','Get my free website blueprint','cv-btn');a.href='/?blueprint=open';
    const w=el('a','Chat on WhatsApp','cv-btn cv-btn--wa');w.href=whatsappUrl('Hello Ravana Tech, I would like a free website blueprint and written estimate.');w.target='_blank';w.rel='noopener noreferrer';
    const t=el('a','Try free tools','cv-btn cv-btn--ghost');t.href='/tools';
    actions.append(a,w,t);cta.append(actions);
    const footer=document.querySelector('footer');(footer?.parentNode||document.body).insertBefore(cta,footer||null);
  }
  // Sticky mobile CTA
  const sticky=el('nav','','cv-sticky');sticky.setAttribute('aria-label','Quick actions');
  const b=el('a','Free blueprint','cv-btn');b.href='/?blueprint=open';
  const w=el('a','WhatsApp','cv-btn cv-btn--wa');w.href=whatsappUrl('Hello Ravana Tech, I would like to discuss a website for my business.');w.target='_blank';w.rel='noopener noreferrer';
  sticky.append(b,w);document.body.append(sticky);
  const started=Date.now();
  const updateSticky=()=>{
    const botOpen=document.querySelector('.ravana-assistant__panel:not([hidden])');
    const modalOpen=document.querySelector('.blueprint-modal[aria-hidden="false"],.gallery-preview-modal.is-open');
    const show=innerWidth<=760 && Date.now()-started>5000 && !botOpen && !modalOpen;
    sticky.classList.toggle('is-visible',show);document.body.classList.toggle('cv-sticky-visible',show);
  };
  setInterval(updateSticky,1000);addEventListener('resize',updateSticky,{passive:true});
  // Return-visitor industry memory + selector result
  const select=document.getElementById('industry-select');const result=document.getElementById('industry-result');
  function renderIndustry(id){
    const ind=industryById(id);if(!ind||!result)return;
    remember(localStorage,'rt-industry',id);emit('industry_selected',{industry:id});
    result.replaceChildren(el('h3',`${ind.title} conceptual blueprint`),el('p',`${ind.benefit} This is a conceptual blueprint, not client work. Your version would use your name, photos, services and prices.`,'cv-note'),el('p','Business Website from $590 · Landing Page from $390 · 7–10 days once content is ready.'));
    const actions=el('div','','cv-actions');
    const sample=el('a','Open sample','cv-btn');sample.href=`/conceptual%20projects/${encodeURIComponent(ind.sample)}`;sample.target='_blank';sample.rel='noopener noreferrer';
    const page=el('a','Industry page','cv-btn cv-btn--ghost');page.href=ind.page;
    const chat=el('a','Use this style for my business','cv-btn cv-btn--wa');chat.href=whatsappUrl(`Hello Ravana Tech, I run a ${ind.label} business and liked the ${ind.title} conceptual blueprint. Please send me a free blueprint and written estimate.`);chat.target='_blank';chat.rel='noopener noreferrer';
    actions.append(sample,page,chat);result.append(actions);
  }
  if(select){const saved=recall(localStorage,'rt-industry');if(saved&&industryById(saved)){select.value=saved;renderIndustry(saved);}select.addEventListener('change',()=>renderIndustry(select.value));}
  document.querySelectorAll('[data-package]').forEach(n=>n.addEventListener('click',()=>{remember(localStorage,'rt-package',n.dataset.package);emit('package_click',{package:n.dataset.package});}));
  // Share buttons
  document.querySelectorAll('[data-share]').forEach(box=>{
    const url=box.dataset.shareUrl||location.href;const text=box.dataset.shareText||document.title;const urls=shareUrls(url,text);
    for(const [name,href] of Object.entries(urls)){const a=el('a',`Share on ${name}`);a.href=href;a.target='_blank';a.rel='noopener noreferrer';box.append(a);}
    const copy=el('button','Copy link');copy.type='button';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url);copy.textContent='Link copied';}catch{copy.textContent=url;}});box.append(copy);
  });
  // Ethical once-only prompt
  let promptShown=false;
  function showPrompt(){
    if(promptShown||recall(localStorage,'rt-blueprint-prompt-seen'))return;promptShown=true;remember(localStorage,'rt-blueprint-prompt-seen','1');
    const box=el('aside','','cv-prompt');box.setAttribute('role','dialog');box.setAttribute('aria-label','Free website blueprint offer');
    const close=el('button','×','cv-prompt__close');close.type='button';close.setAttribute('aria-label','Close offer');
    const link=el('a','Get my free blueprint','cv-btn');link.href='/?blueprint=open';
    box.append(close,el('strong','Want a clear plan first?'),el('p','Get a free website blueprint and written estimate. No obligation, no countdown, no pressure.','cv-note'),link);
    document.body.append(box);close.focus();
    const dismiss=()=>box.remove();close.addEventListener('click',dismiss);box.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss();});
    emit('blueprint_prompt_shown');
  }
  document.addEventListener('mouseleave',e=>{if(e.clientY<=0&&shouldShowPrompt({seen:!!recall(localStorage,'rt-blueprint-prompt-seen'),elapsedMs:Date.now()-started,exitIntent:true}))showPrompt();});
  addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;const ratio=max>0?scrollY/max:0;if(shouldShowPrompt({seen:!!recall(localStorage,'rt-blueprint-prompt-seen'),elapsedMs:Date.now()-started,scrollRatio:ratio}))showPrompt();},{passive:true});
  // Before/after slider
  document.querySelectorAll('[data-before-after]').forEach(box=>{const range=box.querySelector('input[type="range"]');const after=box.querySelector('.cv-after');range?.addEventListener('input',()=>after?.style.setProperty('--split',`${range.value}%`));});
}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();}
