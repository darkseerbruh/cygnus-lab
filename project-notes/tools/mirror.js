const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:640,height:760}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1000);
const done={};["1-1","1-2","1-3","1-4","1-5","2-1","2-B","2-2",].forEach(k=>done[k]=1);
await p.evaluate(d=>{localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, station:"Nova", specimen:"Pebble", xp:500, done:d, ach:{}, hints:{}, sound:false, virtual:true}));},done);
await p.reload();await p.waitForTimeout(1200);
const D='mr-';const W=ms=>p.waitForTimeout(ms);
const goPage=async(id,title)=>p.evaluate(([id,title])=>{ showLevel(id); const L=LEVELS[id]; const ctx={id,L,pass(){window._passed=id},next(){}}; const pg=L.pages(ctx); const i=pg.findIndex(x=>x.title===title); stepper(document.querySelector('#stp'),L.pages(ctx),()=>{},i); return [i,pg.map(x=>x.title)]; },[id,title]);
console.log(await goPage('2-2','Try it: lines and lights')); await W(200); await p.click('[data-cl="2"]'); await p.screenshot({path:D+'lines.png'});
console.log(await goPage('2-2','Wire the strand')); await W(200); await p.evaluate(()=>document.querySelector('.wrec').scrollIntoView()); await p.selectOption('[data-wr="strand|data"]','yellow'); await p.screenshot({path:D+'wires.png'});
console.log(await goPage('2-3','Check it')); await W(200); await p.evaluate(()=>{ const b=document.querySelector('[data-cn]'); b&&b.click(); }); await W(300);
await p.click('#ckBtn'); await W(1500); console.log(await p.evaluate(()=>[Device.connected, document.querySelector('#ck').innerText, document.querySelector('#ck2').innerHTML.slice(0,200)])); await p.evaluate(()=>document.querySelector('#ck2').scrollIntoView()); await p.screenshot({path:D+'pick.png'});
await p.click('[data-pk="dark"]'); await W(300); await p.evaluate(()=>document.querySelector('#lkM').scrollIntoView()); await p.screenshot({path:D+'trouble.png'});
await p.evaluate(()=>document.querySelector('#ckMirror').scrollIntoView()); await p.screenshot({path:D+'mirror.png'});
await p.evaluate(()=>{ document.querySelector('#ckTs').closest('details').open=true; document.querySelector('[data-sym="some"]').click(); }); await W(500); await p.evaluate(()=>document.querySelector('#symOut').scrollIntoView()); await p.screenshot({path:D+'some.png'});
await p.evaluate(()=>showLevel('3-4')); await W(300); await p.evaluate(()=>{ document.querySelector('#modalRoot').innerHTML=''; document.querySelector('#rcGo').scrollIntoView(); document.querySelector('#rcGo').click(); }); await W(2300); await p.screenshot({path:D+'roll.png'});
await p.evaluate(()=>document.querySelector('#enter').click()); await W(300); await p.evaluate(()=>{const b=document.querySelector('[data-cn]'); b&&!b.disabled&&b.click();}); await W(300); await p.click('#fightBtn'); await W(2500); await p.evaluate(()=>document.querySelector('#bossMirror').scrollIntoView()); await p.screenshot({path:D+'boss.png'});
console.log('ERR',JSON.stringify(errs)); await b.close();})();
