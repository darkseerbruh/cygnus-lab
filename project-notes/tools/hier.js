// Order & hierarchy audit (rules R1-R8): every screen at 640 and 1280.
const {chromium}=require('playwright');(async()=>{
const W=+(process.argv[2]||640);
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:800}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{const done={};["1-1","1-2","1-3","1-4","1-5"].forEach(k=>done[k]=1);localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, station:"Nova", specimen:"Pebble", xp:500, done, ach:{}, hints:{}, sound:false, callie:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}));});
await p.reload();await p.waitForTimeout(1200);
const CONN=process.argv[3]==='conn';
const out=await p.evaluate(async(CONN)=>{
 if(CONN){ S.virtual=true; await Device.connect(); }
 const wait=ms=>new Promise(r=>setTimeout(r,ms)); const res=[];
 const vis=e=>e.offsetParent!==null && e.getBoundingClientRect().width>0;
 const measure=(id,title)=>{
  const v=document.querySelector('#view');
  const prim=[...document.querySelectorAll('#view button.primary')].filter(vis);
  const primOn=prim.filter(e=>!e.disabled).map(e=>e.textContent.trim().slice(0,22));
  const primOff=prim.filter(e=>e.disabled).map(e=>e.textContent.trim().slice(0,22));
  const progress=[...document.querySelectorAll('.stepdots, header .xpwrap, .xpbar, [class*=progress]')].filter(vis).map(e=>e.className||e.tagName);
  const glow=[...v.querySelectorAll('*')].filter(e=>vis(e)&&!e.closest('svg')&&(getComputedStyle(e).animationName!=='none')).map(e=>(e.className&&e.className.baseVal===undefined?e.className:e.tagName)+'').slice(0,6);
  const texts={};[...v.querySelectorAll('*')].filter(e=>vis(e)&&!e.closest('svg,pre')&&e.children.length===0).forEach(e=>{const t=e.textContent.trim().replace(/\s+/g,' ');if(t.length>18){texts[t]=(texts[t]||0)+1}});
  const dup=Object.entries(texts).filter(([t,n])=>n>1).map(([t])=>t.slice(0,40));
  const actions=[...v.querySelectorAll('button:not(.small):not(.callie):not(#stBack):not(#stNext):not(.back),input:not([type=checkbox]),select,textarea')].filter(vis).filter(e=>!e.closest('.dock,#lvDone,.crew,#skipBox,details,.modal,.glitchbox'));
  const groups=new Set(actions.map(e=>e.closest('.row,.opts,.choices,.quiz,label,li')||e.parentElement)).size;
  const stepI=+(document.querySelector('.stepdots')?.dataset.step||0);
  const sb=document.querySelector('#skipBox');const skipLate=!!(sb&&!sb.hidden&&sb.querySelector('button'))&&stepI>1;
  res.push({id,title,step:stepI,primOn,primOff,progress:progress.length,glow:glow.length,dup,actions:/^(map|free|final|end\d|shift)$/.test(id)?0:groups,numbered:!!v.querySelector('.act'),skipLate});
 };
 const walk=async(id)=>{const L=LEVELS[id]; showLevel(id); await wait(140); document.querySelector('#modalRoot').innerHTML='';
  if(L.type==='seq'){ const ctx={id,L,pass(){},next(){}}; const n=L.pages(ctx).length; for(let i=0;i<n;i++){ if(S.done[id]) stepper(document.querySelector('#stp'),L.pages(ctx),()=>{},i); else { S.stepAt=S.stepAt||{}; S.stepAt[id]=i; showLevel(id); document.querySelector('#modalRoot').innerHTML=''; } await wait(90); measure(id,L.pages(ctx)[i].title);} }
  else { measure(id,L.type); if(L.type==='boss2'&&document.querySelector('#enter')){ document.querySelector('#enter').click(); await wait(150); measure(id,'fight'); } } };
 showMap(); await wait(150); measure('map','map');
 for(const d of DAYS) for(const id of [...d.levels,d.stretch].filter(Boolean)) await walk(id);
 for(const d of [1,2,3,4,5]){ showDayComplete(d); await wait(150); measure('end'+d,'day end'); }
 S.seenCliff=true; showDayComplete(6); await wait(150); measure('end6','day end');
 showShift('2-3'); await wait(100); measure('shift','shift'); showFreeLab(); await wait(150); measure('free','Free Lab');
 S.flipped=true; showFinalReport(); await wait(300); measure('final','final report');
 return res;},CONN);
require('fs').writeFileSync('hier-'+W+(CONN?'c':'')+'.json',JSON.stringify(out,null,1));
const r=out; const L=(n,a)=>console.log(('\n'+n+' ('+a.length+')').padEnd(34),a.length?a.join(' | '):'none');
console.log('screens',r.length,'errors',JSON.stringify(errs));
L('R1 >1 lime button',r.filter(x=>x.primOn.length>1).map(x=>`${x.id}:${x.title}[${x.primOn.join('/')}]`));
L('R4 disabled lime button',r.filter(x=>x.primOff.length).map(x=>`${x.id}:${x.title}[${x.primOff.join('/')}]`));
L('R2 >1 progress marker',r.filter(x=>x.progress>1).map(x=>`${x.id}:${x.title}(${x.progress})`));
L('R5 >1 moving thing',r.filter(x=>x.glow>1).map(x=>`${x.id}:${x.title}(${x.glow})`));
L('R6 repeated text',r.filter(x=>x.dup.length).map(x=>`${x.id}:${x.title}[${x.dup.join(' / ')}]`));
L('R3 >1 action, not numbered',r.filter(x=>x.actions>1&&!x.numbered).map(x=>`${x.id}:${x.title}(${x.actions})`));
L('R7 skip box after step 1',r.filter(x=>x.skipLate).map(x=>`${x.id}:${x.title}`));
await b.close();})();
