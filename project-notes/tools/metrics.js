const {chromium}=require('playwright');(async()=>{
const W=640,H=760;
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:W,height:H}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setContent(`<style>body{margin:0}</style><iframe src="http://localhost:8765/index.html" style="border:0;width:${W}px;height:${H}px"></iframe>`);
await p.waitForTimeout(1200);let f=p.frames()[1];
await f.evaluate(()=>{localStorage.clear(); const done={}; ["1-1","1-2","1-3","1-4","1-5"].forEach(k=>done[k]=1); localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, station:"Nova", specimen:"Pebble", xp:500, done, ach:{}, hints:{}, sound:false, callie:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}));});
await f.evaluate(()=>location.reload());await p.waitForTimeout(1500);f=p.frames()[1];
const out=await f.evaluate(async()=>{
  const res=[]; const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const measure=(id,i,title)=>{
    const root=document.querySelector('#stp .stepbody')||document.querySelector('#bossArea')||document.querySelector('#view .panel');
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_ALL); let before=0, total=0, hitAction=false;
    while(walker.nextNode()){ const n=walker.currentNode;
      if(n.nodeType===1 && n.matches('button:not(.callie):not([id^=c]):not(.small),input,select,textarea') && n.offsetParent){ hitAction=true; }
      if(n.nodeType===3 && n.parentElement && n.parentElement.offsetParent && !n.parentElement.closest('pre,svg,.codewrap')){ const w=n.textContent.trim().split(/\s+/).filter(Boolean).length; total+=w; if(!hitAction) before+=w; } }
    const code=[...root.querySelectorAll('pre')].reduce((a,p)=>a+p.textContent.split('\n').length,0);
    const small=[...root.querySelectorAll('*')].filter(e=>e.offsetParent && e.childNodes.length && [...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize)<13).length;
    const overflow=document.documentElement.scrollWidth>innerWidth+1;
    const wide=[...root.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+1 && !e.closest('pre,.codewrap')).length;
    const screens=+(document.documentElement.scrollHeight/innerHeight).toFixed(1);
    const preScroll=[...root.querySelectorAll('pre')].filter(p=>p.scrollWidth>p.clientWidth+2).length; const copyBtns=root.querySelectorAll('.codewrap button').length; res.push({id,i,title,before,total,code,small,overflow,wide,screens,preScroll,copyBtns});
  };
  for(const d of DAYS.slice(1)) for(const id of [...d.levels, d.stretch]){
    const L=LEVELS[id]; showLevel(id); await wait(150); document.querySelector('#modalRoot').innerHTML='';
    if(L.type==='seq'){ const ctx={id,L,pass(){},next(){},el:()=>document.querySelector('#stp')}; const pages=L.pages(ctx);
      for(let i=0;i<pages.length;i++){ stepper(document.querySelector('#stp'), L.pages(ctx), ()=>{}, i); await wait(120); measure(id,i,pages[i].title); } }
    else measure(id,0,L.type);
  }
  const msgs=[...new Set(Object.values(S.tlog||{}).map(m=>m.text))];
  return {res,msgs};
});
require('fs').writeFileSync('./metrics.json',JSON.stringify(out,null,1));
console.log('pages',out.res.length,'errs',JSON.stringify(errs));await b.close();})();
