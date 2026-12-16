const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:640,height:900}});
await ctx.addInitScript(()=>{Object.defineProperty(Navigator.prototype,'platform',{get:()=>'MacIntel',configurable:true});Object.defineProperty(Navigator.prototype,'userAgentData',{get:()=>({platform:'macOS'}),configurable:true});});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);
const done={};["1-1","1-2","1-3","1-4","1-5","2-1","2-B"].forEach(k=>done[k]=1);
await p.evaluate(d=>localStorage.setItem("cygnus-save-v1",JSON.stringify({seenIntro:true,seenRP:true,seenMap:true,station:"Nova",xp:300,done:d,ach:{},hints:{},sound:false})),done);
await p.reload();await p.waitForTimeout(700);
const out=[];
for(const [id,n] of [["1-4",99],["2-2",99],["2-3",99],["3-2",99],["4-2",99],["5-2",99]]){
  await p.evaluate(id=>{document.body.classList.remove('signedout');document.querySelector('#modalRoot').innerHTML='';S.stepAt=S.stepAt||{};delete S.done[id];showLevel(id);},id);
  await p.waitForTimeout(400);
  for(let i=0;i<14;i++){
    const info=await p.evaluate(()=>{const h=document.querySelector('#stp h2');const tags=[...document.querySelectorAll('#stp .where')].map(x=>x.textContent);return h?h.textContent+' | '+[...new Set(tags)].join(', '):'(none)';});
    out.push(id+' p'+(i+1)+': '+info);
    if(i<3||/Wire|Test|Check|Prove|library|code/i.test(info)) await p.screenshot({path:`d1/tag-${id}-${i+1}.png`});
    const nx=await p.$('#stNext:not([hidden])'); if(!nx) { // try ticking checkboxes
      await p.evaluate(()=>document.querySelectorAll('#stp [data-ck]').forEach(c=>{c.checked=true;c.dispatchEvent(new Event('change'))}));
      await p.waitForTimeout(100); }
    await p.evaluate(()=>{const c=document.querySelector("#stp [data-pr]"); if(c) c.click();}); await p.waitForTimeout(150); const nx2=await p.$("#stNext:not([hidden])"); if(!nx2) break; await nx2.click(); await p.waitForTimeout(250);
  }
}
console.log(out.join('\n')); console.log('ERR',errs); await b.close();})();
