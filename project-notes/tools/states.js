const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:640,height:900},deviceScaleFactor:2});
await ctx.addInitScript(()=>{Object.defineProperty(Navigator.prototype,'platform',{get:()=>'MacIntel',configurable:true});Object.defineProperty(Navigator.prototype,'userAgentData',{get:()=>({platform:'macOS'}),configurable:true});});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(600);
await p.evaluate(()=>localStorage.setItem("cygnus-save-v1",JSON.stringify({seenIntro:true,seenRP:true,seenMap:true,station:"Nova",xp:120,done:{"1-1":1,"1-2":1},ach:{},hints:{},sound:false,stepAt:{"1-3":4}})));
await p.reload();await p.waitForTimeout(600);
await p.evaluate(()=>{document.body.classList.remove('signedout');document.querySelector('#modalRoot').innerHTML='';showLevel('1-3');});await p.waitForTimeout(400);
const set=async(f)=>{await p.evaluate(f);await p.waitForTimeout(150);};
const shots=[["0-first",()=>{BOARD.known=false;BOARD.plugged=false;BOARD.busy=false;Device.connected=false;renderHeader();}],
 ["1-unplugged",()=>{BOARD.known=true;BOARD.plugged=false;renderHeader();}],
 ["2-plugged",()=>{BOARD.plugged=true;renderHeader();}],
 ["3-busy",()=>{BOARD.busy=true;renderHeader();const m=document.querySelector('[id^="cn"][id$="m"]');if(m)m.textContent="The cable is busy. Close the Serial Monitor in Arduino IDE, then click Link to board again.";}],
 ["4-linked",()=>{BOARD.busy=false;Device.connected=true;renderHeader();document.querySelectorAll('[data-cn]').forEach(syncConnect);const m=document.querySelector('[id^="cn"][id$="m"]');if(m)m.textContent="";}]];
for(const [n,f] of shots){ await set(f); await p.screenshot({path:`d1/st-${n}.png`,clip:{x:0,y:0,width:640,height:60}}); if(n==="3-busy"){ const r=await p.evaluate(()=>{const e=document.querySelector('[data-cn]').closest('.row').getBoundingClientRect();return {y:e.top+scrollY}}); await p.screenshot({path:'d1/st-busy-msg.png',fullPage:true,clip:{x:0,y:r.y-10,width:640,height:185}}); } }
console.log(errs);await b.close();})();
