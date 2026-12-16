const {chromium}=require('playwright');(async()=>{
const W=640,H=760;
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:W,height:H}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
await p.setContent(`<style>body{margin:0}</style><iframe src="http://localhost:8765/index.html" style="border:0;width:${W}px;height:${H}px"></iframe>`);
await p.waitForTimeout(1200);let f=p.frames()[1];
await f.evaluate(()=>{localStorage.clear(); localStorage.setItem("cygnus-save-v1", JSON.stringify({seenIntro:true, seenRP:true, station:"Nova", xp:500, done:{"1-1":1,"1-2":1,"1-3":1,"1-4":1,"1-5":1}, ach:{}, hints:{}, sound:false}));});
await f.evaluate(()=>location.reload());await p.waitForTimeout(1500);f=p.frames()[1];
const D='/tmp/claude-0/s/014534361041/scratchpad/gd/d';let k=0;const snap=async n=>p.screenshot({path:D+String(k++).padStart(2,'0')+'-'+n+'.png'});
const W8=ms=>p.waitForTimeout(ms);
const has=async s=>!!(await f.$(s));
const vis=async s=>f.evaluate(s=>{const e=document.querySelector(s); return !!(e&&e.offsetParent&&!e.disabled);},s);
const clickJS=async s=>{ await f.evaluate(s=>document.querySelector(s)?.click(), s); await W8(250); };
const connect=async()=>{ await f.evaluate(()=>{const b=document.querySelector('[data-cn]'); if(b&&!b.disabled) b.click();}); await W8(400); };
const closeM=async()=>{ if(await has('#mClose')){ await clickJS('#mClose'); } };
const callies=async()=>{ const n=await f.evaluate(()=>{const c=[...document.querySelectorAll('[data-callie]')]; c.forEach(x=>x.click()); return c.length;}); if(n) console.log('  callie found'); };
const patch=async(g,v)=>{ await W8(400); if(await has('#p'+g)){ await f.fill('#p'+g,v); await clickJS('#p'+g+'b'); console.log('  patched',g, await f.evaluate(g=>!!(S.glitches||{})[g],g)); } else console.log('  NO PATCH BOX',g); };
const done=id=>f.evaluate(id=>!!S.done[id],id);
async function seq(id, extra){
  for(let step=0; step<20; step++){
    await callies();
    if(extra) await extra(step);
    await f.evaluate(()=>document.querySelectorAll('[data-ck]').forEach(c=>{ if(!c.checked){ c.click(); } }));
    if(await has('#spIn')){ await f.fill('#spIn','Pebble'); }
    if(await has('[data-pr="0"]:not([disabled])')){ await clickJS('[data-pr="1"]'); await snap('predict-'+id); }
    if(await has('.fadebox input')){ await f.fill('.fadebox input','nope'); await clickJS('.fadebox .fgo'); const w=await f.evaluate(()=>document.querySelector('.fadebox .fm')?.innerText); await snap('fade-'+id); console.log('  fade wrong msg:',w);
       const ans={"4-2":"3 - step","4-3":"words.indexOf('|')","5-2":"random(ARC_LIGHTS)","5-3":"!wasTouched && touched"}[id]; if(ans){ await f.fill('.fadebox input',ans); await clickJS('.fadebox .fgo'); console.log('  fade ok', !(await has('.fadebox'))); } }
    if(await has('.fadebox .fshow')){ await snap('fadew-'+id); await clickJS('.fadebox .fshow'); }
    if(await has('.concept') && !(await has('#cshot-'+id))){ await snap('concept-'+id); await f.evaluate(id=>document.body.insertAdjacentHTML('beforeend','<i id="cshot-'+id+'"></i>'),id); }
    if(await has('[data-q]')) await f.evaluate(()=>document.querySelectorAll('[data-q][data-k="0"]').forEach(b=>b.click()));
    if(await has('#pet')) for(let i=0;i<5;i++) await clickJS('#pet');
    if(await has('#ckBtn')){ await connect(); await clickJS('#ckBtn');
      if(await has('#sayIn')){ await W8(300); await f.fill('#sayIn','HELLO NOVA'); await clickJS('#sayGo'); }
      if(await has('#vTap')) for(let i=0;i<5;i++){ await clickJS('#vTap'); await W8(150); }
      await W8(id==='3-3'?3500:900); if(await has('[data-pk]')){ const k=await f.evaluate(id=>LEVEL_KIND[id]||DAY_KIND[+id[0]],id); await clickJS(`[data-pk="${k}"]`); await W8(700); } }
    if(await has('#vTap')){ await connect(); for(let i=0;i<5;i++){ await clickJS('#vTap'); await W8(150); } await snap('modes'); }
    if(await has('#hBtn')){ await connect(); await clickJS('#hBtn'); await W8(600); }
    if(await done(id) && !(await has('#stNext'))) break;
    if(await vis('#stNext')) await clickJS('#stNext'); else if(!(await done(id))) { console.log('  stuck on',id,'step',step, await f.evaluate(()=>document.querySelector('#stp h2')?.textContent)); await snap('stuck-'+id); break; }
    if(await done(id)) break;
  }
}
async function quiz(id){ for(let i=0;i<12 && !(await done(id));i++){ await clickJS('#quiz [data-i="0"]'); await clickJS('#qn'); } }
async function boss(id, pre){
  await clickJS('#enter'); if(pre) await pre(); await connect(); await callies(); await clickJS('#fightBtn');
  for(let i=0;i<120;i++){ await W8(500); await callies(); if(await f.evaluate(()=>!!document.querySelector('#bres')?.innerHTML)) break; }
  await snap('boss-'+id); console.log('  result', await f.evaluate(()=>document.querySelector('#bres')?.innerText.slice(0,90).replace(/\n/g,' ')));
}
const pre={
  "2-4":async()=>{}, };
const PLAN={
 "2-1":()=>seq("2-1"), "2-B":()=>quiz("2-B"), "2-2":()=>seq("2-2"), "2-3":()=>seq("2-3"),
 "2-4":async()=>{ await f.fill('#thIn','-300'); await clickJS('#thGo'); await W8(900); await snap('g1'); await patch('g1','-273'); await boss('2-4'); },
 "3-1":()=>seq("3-1"),"3-B":()=>quiz("3-B"),"3-2":()=>seq("3-2"),
 "3-3":()=>seq("3-3", async s=>{ if(await has('#pcm') && !(await f.evaluate(()=>!!(S.glitches||{}).g2))){ for(let i=0;i<5;i++) await clickJS('#pcm'); await snap('g2'); await patch('g2','>'); } }),
 "3-4":()=>boss("3-4"),
 "4-1":()=>seq("4-1"),"4-B":()=>quiz("4-B"),"4-2":()=>seq("4-2"),"4-3":()=>seq("4-3"),
 "4-4":async()=>{ await snap('percy'); await f.fill('#spdIn','1000'); await clickJS('#spdGo'); await W8(1400); await snap('g3'); await patch('g3','100'); await boss('4-4'); },
 "5-1":()=>seq("5-1"),"5-B":()=>quiz("5-B"),"5-2":()=>seq("5-2"),"5-3":()=>seq("5-3"),
 "5-4":()=>seq("5-4", async s=>{ if(await has('#brIn') && !(await f.evaluate(()=>!!(S.glitches||{}).g4))){ await f.fill('#brIn','300'); await clickJS('#brGo'); await snap('g4'); await patch('g4','255');
     await f.evaluate(()=>{Device.vHeat=9}); await connect(); await clickJS('#hBtn'); await W8(700); await snap('arson'); await f.evaluate(()=>{Device.vHeat=7}); } }),
 "5-5":()=>boss("5-5"),
 "6-1":()=>seq("6-1"),"6-B":()=>quiz("6-B"),"6-2":()=>seq("6-2"),
 "6-3":()=>seq("6-3", async s=>{ if(await has('#szIn') && !(await f.evaluate(()=>!!(S.glitches||{}).g5))){ await f.fill('#szIn','0'); await clickJS('#szGo'); await snap('g5'); await patch('g5','>'); } }),
 "6-4":()=>boss("6-4"),
 "7-1":()=>seq("7-1", async s=>{ if(s===0){ await clickJS('[data-ts]'); await W8(300); await snap('g6'); await closeM(); } }),
 "7-B":()=>quiz("7-B"),"7-2":()=>seq("7-2"),"7-3":()=>boss("7-3"),
 "7-4":async()=>{ for(let i=0;i<80 && !(await has('#finNext'));i++){ await W8(500); if(i===6){ await clickJS('#fin'); await W8(300); console.log('  finale paras after tap', await f.evaluate(()=>document.querySelectorAll('#fp p').length)); } if(i===12) await snap('finale-mid'); } await snap('finale'); await clickJS('#finNext'); },
};
await f.evaluate(()=>showLevel('1-1')); await W8(300); await callies(); await snap('day1-callie');
for(const day of [2,3,4,5,6,7]){
  await f.evaluate(()=>showMap()); await closeM(); if(day===2||day===6||day===7) await snap('map-day'+day);
  const lv=await f.evaluate(d=>DAYS[d-1].levels,day);
  for(const id of lv){
    await f.evaluate(id=>showLevel(id),id); await W8(300); await closeM();
    if(['2-2','3-2','4-3','5-4','6-1','7-2'].includes(id)) await snap('lv-'+id);
    await PLAN[id](); await W8(300); await closeM();
    console.log(id, (await done(id))?'DONE':'NOT DONE', 'xp', await f.evaluate(()=>S.xp));
  }
  await f.evaluate(d=>showDayComplete(d),day); await W8(day===6?6800:800); await snap('end-day'+day); await closeM();
}
await W8(2500); await snap('final-patchlog'); await closeM();
await f.evaluate(()=>window.scrollTo(0,9999)); await W8(300); await snap('final-bottom');
console.log('glitches',JSON.stringify(Object.keys(await f.evaluate(()=>S.glitches||{}))),'callie',JSON.stringify(Object.keys(await f.evaluate(()=>S.callie||{}))));
console.log('medals',JSON.stringify(await f.evaluate(()=>S.medals)),'ach',Object.keys(await f.evaluate(()=>S.ach)).join(','));
console.log('specimen',await f.evaluate(()=>S.specimen),'status',await f.evaluate(()=>labStatus()));
// stretch
await f.evaluate(()=>showLevel('3-S')); await W8(300); await clickJS('#stNext'); console.log('3-S',await done('3-S')); await snap('stretch');
// curry goat on the real pad
await f.evaluate(async()=>{ const g=[200,200,600,200,200]; Device.emit("MODE:SOLID"); for(const x of g){ await new Promise(r=>setTimeout(r,x)); Device.emit("MODE:GAS"); } });
console.log('headchef',await f.evaluate(()=>!!S.ach.headchef));
await f.evaluate(()=>showMap()); await W8(400); await snap('map-final');
// shift change + welcome back + free lab
await f.evaluate(()=>{ showLevel('2-2'); }); await W8(300); await f.evaluate(()=>{ document.querySelector('#lvDone').innerHTML=continueButtons('2-2'); }); await W8(200); await clickJS('#contBtn'); await snap('shift'); await clickJS('#shEnd'); await snap('shift-end');
await f.evaluate(()=>{ S.last.t=Date.now()-3600e3; welcomed=false; showMap(); }); await W8(400); await snap('welcome');
console.log('ERR',JSON.stringify(errs));await b.close();})();
