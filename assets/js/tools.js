// Free client-side tools. Nothing is sent anywhere until the visitor taps WhatsApp/email/share.
import { whatsappUrl, shareUrls } from './conversion.js';
export const BASE_PRICES={landing:390,business:590,redesign:490,care:49};
export function estimatePrice({packageType='business',pages=5,features=0,contentReady=true}={}){
  const base=BASE_PRICES[packageType]??BASE_PRICES.business;
  const extraPages=Math.max(0,Number(pages||0)-(packageType==='landing'?1:5))*60;
  const extraFeatures=Math.max(0,Number(features||0))*75;
  const content=contentReady?0:100;
  const low=base+extraPages+extraFeatures+content;
  return {low,high:Math.round(low*1.25/10)*10,base,extraPages,extraFeatures,content};
}
export function recommendPackage({goal='inquiries',hasSite=false,budget=590}={}){
  if(hasSite&&goal==='refresh')return{packageType:'redesign',name:'Website Redesign',from:490,reasons:['You already have a site to improve','Redesign keeps what works and fixes what loses customers']};
  if(goal==='campaign'||Number(budget)<500)return{packageType:'landing',name:'Landing Page',from:390,reasons:['One focused offer converts better than many pages','Lowest starting price']};
  return{packageType:'business',name:'Business Website',from:590,reasons:['Best fit for most small businesses','Services, photos, trust details and WhatsApp inquiries in one place']};
}
export function scoreWebsite(answers={}){
  const checks=[['mobile','Mobile-friendly layout'],['contact','One-tap WhatsApp/call contact'],['prices','Clear services and prices'],['trust','Reviews or real proof'],['speed','Fast loading'],['seo','Search-ready titles and descriptions'],['location','Location and opening details'],['cta','Clear next step on every page']];
  const passed=checks.filter(([k])=>answers[k]);const missing=checks.filter(([k])=>!answers[k]);
  return {score:Math.round(passed.length/checks.length*100),passed:passed.map(([,l])=>l),missing:missing.map(([,l])=>l)};
}
export function buildBlueprint({businessType='small business',goal='more WhatsApp inquiries',packageType='business',contentReady=true}={}){
  const rec=recommendPackage({goal:goal.includes('campaign')?'campaign':'inquiries',hasSite:packageType==='redesign'});
  const est=estimatePrice({packageType:rec.packageType,contentReady});
  const pages=rec.packageType==='landing'?['One focused offer page','Proof and FAQ','WhatsApp inquiry button']:['Home','Services and prices','About and trust details','Photos/gallery','Contact with WhatsApp inquiries'];
  return {businessType,goal,recommendation:rec,pages,estimate:est,timeline:'7–10 days once content is ready',nextStep:'Send this blueprint to Ravana Tech for a free written estimate.'};
}
export function blueprintText(plan){
  return `Ravana Tech free website blueprint\nBusiness: ${plan.businessType}\nGoal: ${plan.goal}\nRecommended: ${plan.recommendation.name} (from $${plan.recommendation.from})\nPages: ${plan.pages.join(', ')}\nEstimate range: $${plan.estimate.low}–$${plan.estimate.high} (final written estimate before you commit)\nTimeline: ${plan.timeline}\nNext step: ${plan.nextStep}`;
}
function value(id){return document.getElementById(id)?.value?.trim()||'';}
function checked(id){return Boolean(document.getElementById(id)?.checked);}
function render(id,text,shareText){
  const box=document.getElementById(id);if(!box)return;box.replaceChildren();
  const pre=document.createElement('pre');pre.className='cv-result';pre.textContent=text;box.append(pre);
  const actions=document.createElement('div');actions.className='cv-actions';
  const wa=document.createElement('a');wa.className='cv-btn cv-btn--wa';wa.textContent='Send to Ravana Tech on WhatsApp';wa.href=whatsappUrl(`Hello Ravana Tech, here is my free tool result:\n\n${text}`);wa.target='_blank';wa.rel='noopener noreferrer';
  const dl=document.createElement('button');dl.className='cv-btn cv-btn--ghost';dl.type='button';dl.textContent='Download result';
  dl.addEventListener('click',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download='ravana-tech-result.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
  actions.append(wa,dl);box.append(actions);
  const share=document.createElement('div');share.className='cv-share';const urls=shareUrls(location.href,shareText||'Free website tools by Ravana Tech');
  for(const [name,href] of Object.entries(urls)){const a=document.createElement('a');a.textContent=`Share on ${name}`;a.href=href;a.target='_blank';a.rel='noopener noreferrer';share.append(a);}
  const copy=document.createElement('button');copy.type='button';copy.textContent='Copy result';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);copy.textContent='Copied';}catch{copy.textContent='Copy failed';}});share.append(copy);box.append(share);
}
function init(){
  document.getElementById('blueprint-tool')?.addEventListener('submit',e=>{e.preventDefault();const plan=buildBlueprint({businessType:value('bp-business')||'small business',goal:value('bp-goal'),packageType:value('bp-package'),contentReady:value('bp-content')==='yes'});render('blueprint-result',blueprintText(plan),'I made a free website blueprint with Ravana Tech');});
  document.getElementById('score-tool')?.addEventListener('submit',e=>{e.preventDefault();const answers={};for(const k of ['mobile','contact','prices','trust','speed','seo','location','cta'])answers[k]=checked(`score-${k}`);const r=scoreWebsite(answers);const url=value('score-url');render('score-result',`Website checklist score: ${r.score}/100${url?`\nSite: ${url}`:''}\nWorking: ${r.passed.join(', ')||'none selected'}\nFix next: ${r.missing.join(', ')||'keep improving content and proof'}\nNote: this is a self-check based on your answers. It does not fetch or audit your live site.`,'I checked my website score with Ravana Tech');});
  document.getElementById('estimator-tool')?.addEventListener('submit',e=>{e.preventDefault();const est=estimatePrice({packageType:value('est-package'),pages:Number(value('est-pages')),features:Number(value('est-features')),contentReady:value('est-content')==='yes'});render('estimator-result',`Transparent estimate range: $${est.low}–$${est.high}\nStarting package: $${est.base}\nExtra pages allowance: $${est.extraPages}\nExtra features allowance: $${est.extraFeatures}\nContent preparation allowance: $${est.content}\nDomain/hosting, if any, are stated separately. Final price is confirmed in a free written estimate before you commit.`,'I estimated my website price with Ravana Tech');});
  document.getElementById('quiz-tool')?.addEventListener('submit',e=>{e.preventDefault();const rec=recommendPackage({goal:value('quiz-goal'),hasSite:value('quiz-site')==='yes',budget:Number(value('quiz-budget'))});render('quiz-result',`Recommended: ${rec.name} (from $${rec.from})\nWhy: ${rec.reasons.join('; ')}.\nTypical delivery: 7–10 days once content is ready. Get a free blueprint and written estimate before you commit.`,'Ravana Tech recommended a website package for my business');});
}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();}
