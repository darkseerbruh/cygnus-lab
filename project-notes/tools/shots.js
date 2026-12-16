const {chromium}=require('playwright');
const OUT='/tmp/claude-0/s/014534361041/scratchpad/d1/';
const OS=process.argv[2]||'mac', W=+(process.argv[3]||640);
(async()=>{const b=await chromium.launch();const errs=[];
const ctx=await b.newContext({viewport:{width:W,height:900},deviceScaleFactor:1});
await ctx.addInitScript(os=>{const plat=os==='mac'?'macOS':'Windows';Object.defineProperty(Navigator.prototype,'platform',{get:()=>os==='mac'?'MacIntel':'Win32',configurable:true});
 Object.defineProperty(Navigator.prototype,'userAgentData',{get:()=>({platform:plat}),configurable:true});},OS);
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(700);
await p.evaluate(()=>{localStorage.setItem("cygnus-save-v1",JSON.stringify({seenIntro:false,seenRP:false,station:"",xp:0,done:{},ach:{},hints:{},sound:false}));});
await p.reload();await p.waitForTimeout(700);
await p.evaluate(()=>{document.body.classList.remove('signedout');document.querySelector('#modalRoot').innerHTML='';showIntro();});
let n=0;const shot=async(name)=>{await p.waitForTimeout(350);await p.evaluate(()=>{document.querySelector('#modalRoot').innerHTML='';document.querySelectorAll('.toast,#toasts > *').forEach(t=>t.remove())});await p.screenshot({path:OUT+`${OS}-${String(++n).padStart(2,'0')}-${name}.png`,fullPage:true});};
await shot('wake');
await p.click('#wakeYes');await p.waitForTimeout(1400);await shot('alert');
await p.click('#introNext');await shot('map-first');
await p.click('#nextBtn');await p.waitForTimeout(4500);await shot('1-1-log');
await p.click('#stNext');await shot('1-1-missive');
await p.click('#stNext');await shot('1-2-name');
await p.fill('#stName','Nova');await p.click('#stNext');
for(let i=2;i<=10;i++){ if(i===10){ await shot('1-2-p10'); await p.evaluate(()=>{Device.connected=true;renderHeader();document.querySelectorAll('[data-cn]').forEach(syncConnect);}); await p.waitForTimeout(500); await shot('1-2-p10-linked'); await p.evaluate(()=>{Device.connected=false;renderHeader();document.querySelectorAll('[data-cn]').forEach(syncConnect);}); await p.waitForTimeout(500); await shot('1-2-p10-unlinked'); await p.click('#stNext'); continue; } await shot('1-2-p'+i); if(i===4){ /* test browser back */ await p.goBack(); await p.waitForTimeout(400); const t=await p.textContent('#stp h2'); console.log('after browser back:',t); await p.click('#stNext'); }
 await p.click('#stNext');}
await p.waitForTimeout(1500);await shot('1-2-done');
await p.click('#contBtn');await p.waitForTimeout(500);console.log('after continue:',await p.textContent('#stp h2'));
for(let i=1;i<=5;i++){ await shot('1-3-p'+i); if(i===3){ await p.reload(); await p.waitForTimeout(1200); await p.evaluate(()=>{document.body.classList.remove('signedout');document.querySelector('#modalRoot').innerHTML='';showLevel('1-3');}); await p.waitForTimeout(500); console.log('after reload on p3:',await p.textContent('#stp h2').catch(()=>'(no stepper)')); } if(i<5) await p.click('#stNext');}
await p.goBack();await p.waitForTimeout(400);console.log('back from 1-3 p5 ->',await p.textContent('#stp h2'));
await p.evaluate(()=>showMap());await shot('map-second');
// button order audit: any .row where a .primary is not the rightmost visible button
const bad=await p.evaluate(()=>{const out=[];document.querySelectorAll('.row').forEach(r=>{const bs=[...r.querySelectorAll(':scope > button')].filter(x=>x.offsetParent);const pr=bs.find(x=>x.classList.contains('primary'));if(pr&&bs.length>1){const right=Math.max(...bs.map(x=>x.getBoundingClientRect().right));if(pr.getBoundingClientRect().right<right-1)out.push(r.textContent.trim().slice(0,60))}});return out;});
console.log('rows with primary not rightmost:',JSON.stringify(bad));
console.log('ERRORS',JSON.stringify(errs));await b.close();})();
