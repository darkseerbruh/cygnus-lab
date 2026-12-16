// Recheck every screen (Days 1-7, stretch, day ends, final report, shift, Free Lab) at 640px.
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:640,height:760}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{const done={};["1-1","1-2","1-3","1-4","1-5"].forEach(k=>done[k]=1);localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, station:"Nova", specimen:"Pebble", xp:500, done, ach:{}, hints:{}, sound:false, callie:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}));});
await p.reload();await p.waitForTimeout(1200);
const out=await p.evaluate(async()=>{
 const wait=ms=>new Promise(r=>setTimeout(r,ms)); const res=[];
 const lum=c=>{const m=c.match(/[\d.]+/g); if(!m) return null; const [r,g,bb]=m.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}); return .2126*r+.7152*g+.0722*bb;};
 const bgOf=e=>{ for(let x=e;x;x=x.parentElement){ const st=getComputedStyle(x); const gi=st.backgroundImage.match(/rgba?\([^)]*\)/); if(gi) return gi[0]; const c=st.backgroundColor; const m=c.match(/[\d.]+/g); if(m && (m.length<4||+m[3]>.5)) return c; } return "rgb(10,3,32)"; };
 const measure=(id,title)=>{
  const root=document.querySelector('#stp .stepbody')||document.querySelector('#bossArea')||document.querySelector('#view .panel')||document.querySelector('#view');
  const w=document.createTreeWalker(root,NodeFilter.SHOW_ALL); let before=0,total=0,hit=false;
  while(w.nextNode()){const n=w.currentNode;
   if(n.nodeType===1&&n.matches('button:not(.callie):not(.small),input,select,textarea,summary')&&n.offsetParent) hit=true;
   if(n.nodeType===3&&n.parentElement&&n.parentElement.offsetParent&&!n.parentElement.closest('pre,svg,.codewrap')){const k=n.textContent.trim().split(/\s+/).filter(Boolean).length; total+=k; if(!hit) before+=k;}}
  const els=[...document.querySelectorAll('#view *')].filter(e=>e.offsetParent&&!e.closest('svg')&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim()));
  const small=els.filter(e=>parseFloat(getComputedStyle(e).fontSize)<13).map(e=>e.textContent.trim().slice(0,20));
  const lowc=els.filter(e=>{const a=lum(getComputedStyle(e).color),bg=lum(bgOf(e)); if(a==null||bg==null) return false; const r=(Math.max(a,bg)+.05)/(Math.min(a,bg)+.05); return r<4.5;}).map(e=>e.textContent.trim().slice(0,24));
  const glowHead=[...document.querySelectorAll('#view h1,#view h2,#view h3')].filter(e=>e.offsetParent&&getComputedStyle(e).textShadow!=='none').map(e=>e.textContent.trim().slice(0,24));
  const fonts=[...new Set(els.map(e=>getComputedStyle(e).fontFamily.split(',')[0].replace(/"/g,'')))];
  res.push({id,title,before,total,small:small.length,smallEx:small.slice(0,2),lowc:lowc.length,lowcEx:lowc.slice(0,3),glowHead,fonts,
   overflow:document.documentElement.scrollWidth>innerWidth+1, preScroll:[...root.querySelectorAll('pre')].filter(x=>x.scrollWidth>x.clientWidth+2).length,
   screens:+(document.documentElement.scrollHeight/innerHeight).toFixed(1), copy:root.querySelectorAll('.codewrap button').length, prim:[...document.querySelectorAll('#view button.primary')].filter(e=>e.offsetParent&&!e.disabled).length});
 };
 for(const d of DAYS) for(const id of [...d.levels,d.stretch].filter(Boolean)){ const L=LEVELS[id]; showLevel(id); await wait(140); document.querySelector('#modalRoot').innerHTML='';
  if(L.type==='seq'){ const ctx={id,L,pass(){},next(){}}; const n=L.pages(ctx).length; for(let i=0;i<n;i++){ stepper(document.querySelector('#stp'),L.pages(ctx),()=>{},i); await wait(90); measure(id,L.pages(ctx)[i].title);} }
  else { measure(id,L.type); if(L.type==='boss2'&&document.querySelector('#enter')){ document.querySelector('#enter').click(); await wait(150); measure(id,'briefing'); } } }
 for(const d of [1,2,3,4,5]){ showDayComplete(d); await wait(150); measure('end'+d,'day end'); }
 S.seenCliff=true; showDayComplete(6); await wait(150); measure('end6','day end');
 showShift('2-3'); await wait(100); measure('shift','shift'); showFreeLab(); await wait(150); measure('free','Free Lab');
 S.flipped=true; showFinalReport(); await wait(300); measure('final','final report');
 return res;});
require('fs').writeFileSync('recheck.json',JSON.stringify(out,null,1));
const r=out; const L=(n,a)=>console.log(n.padEnd(26),a.length?a.join(' | '):'none');
console.log('screens checked',r.length,'errors',JSON.stringify(errs));
L('words before action >120',r.filter(x=>x.before>120).map(x=>`${x.id} ${x.title} (${x.before})`));
L('taller than 2 screens',r.filter(x=>x.screens>2).map(x=>`${x.id} ${x.title} (${x.screens})`));
L('text under 13px',r.filter(x=>x.small).map(x=>`${x.id} ${x.smallEx}`));
L('low contrast (<4.5:1)',r.filter(x=>x.lowc).map(x=>`${x.id} ${JSON.stringify(x.lowcEx)}`));
L('glowing headlines',r.filter(x=>x.glowHead.length).map(x=>`${x.id} ${x.glowHead}`));
L('more than 1 lime button',r.filter(x=>x.prim>1).map(x=>`${x.id} ${x.title} (${x.prim})`));
L('sideways page',r.filter(x=>x.overflow).map(x=>x.id)); L('code scrolls sideways',r.filter(x=>x.preScroll).map(x=>x.id));
console.log('fonts used', JSON.stringify([...new Set(r.flatMap(x=>x.fonts))]), ' copy buttons', r.reduce((a,x)=>a+x.copy,0));
await b.close();})();
