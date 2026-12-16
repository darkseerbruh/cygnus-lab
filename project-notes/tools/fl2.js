const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:640,height:760}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1000);
const done={};"1-1 1-2 1-3 1-4 1-5 2-1 2-B 2-2 2-3 2-4 3-1 3-B 3-2 3-3 3-4 4-1 4-B 4-2 4-3 4-4 5-1 5-B 5-2 5-3 5-4 5-5 6-1 6-B 6-2 6-3 6-4 7-1 7-B 7-2 7-3 7-4".split(" ").forEach(k=>done[k]=1);
await p.evaluate(d=>{localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, flipped:true, station:"Nova", specimen:"Pebble", xp:500, done:d, ach:{}, hints:{}, sound:false, virtual:true}));},done);
await p.reload();await p.waitForTimeout(1200);const W=ms=>p.waitForTimeout(ms);
require('fs').writeFileSync('painting.ino', await p.evaluate(()=>flSketchText(flStarter()).text));
await p.evaluate(()=>{ showMap(); }); await W(300); await p.click('#flBtn'); await W(300);
await p.evaluate(()=>{const b=document.querySelector('[data-cn]'); b&&b.click();}); await W(400);
await p.screenshot({path:'fl2-top.png'});
await p.evaluate(()=>document.querySelector('#flSvg [data-arc="3"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))); await W(200);
await p.evaluate(()=>document.querySelector('[data-sw="7"]').click()); await W(100); await p.evaluate(()=>document.querySelector('.fl2').scrollIntoView()); await p.screenshot({path:'fl2-tap.png'});
for(let m=0;m<6;m++){
  await p.evaluate(()=>document.querySelector('#flMis').scrollIntoView());
  if(await p.$('#flPre')) await p.click('#flPre');
  if(await p.$('#flCk')){ await p.click('#flCk'); await W(m===2?9000:5500); }
  if(await p.$('#flEyes')){ await p.click('#flEyes'); await W(300); await p.click('[data-ey="walk"]'); await W(200); }
  if(await p.$('#flOwn')){ await p.click('#flOwn'); await W(200); }
  const r=await p.evaluate(()=>document.querySelector('#flMr').innerText.slice(0,80)); console.log('mission',m+1,r.replace(/\n/g,' '));
  if(m===2) await p.screenshot({path:'fl2-m3.png'});
  if(await p.$('#flNext')) await p.click('#flNext'); await W(200);
}
await p.evaluate(()=>{document.querySelector('#flPasteBox').open=true; document.querySelector('#flPaste').value=flSketchText({frames:2,speed:200,art:[flStarter().art[0], flStarter().art[0].map((c,i)=>i===5?[0,220,60]:c)]}).text; document.querySelector('#flPv').click();}); await W(500);
await p.evaluate(()=>document.querySelector('#flPvOut').scrollIntoView()); await p.screenshot({path:'fl2-paste.png'});
console.log('artist',await p.evaluate(()=>!!S.ach.artist),'done',JSON.stringify(await p.evaluate(()=>S.fl2.done)),'height',await p.evaluate(()=>(document.documentElement.scrollHeight/innerHeight).toFixed(1)));
console.log('ERR',JSON.stringify(errs)); await b.close();})();
