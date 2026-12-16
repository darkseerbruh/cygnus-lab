/* =========================================================
   CYGNUS LAB — Days 2–7
   Loaded after the main game script (index.html) and before it boots.
   Uses the main script's helpers: S, save, $, esc, toast, award, addRP, completeLevel, markDone,
   stepper, learn, codeBlock, connectRow, Device, catSVG, sfx, soundButton, logMsg, giveMedal, showOff…

   Level types added here:
     seq    – a level made of short steps (story, build or code). Pages come from L.pages().
     boss2  – a boss where Cygnus Lab sends commands and checks the board's replies.
   ========================================================= */

// ---------- styles for Days 2–7 ----------
document.head.insertAdjacentHTML("beforeend", `<style>
.cage{width:100%;max-width:300px;display:block;margin:8px auto}
.cage path{cursor:default;transition:stroke .15s}
.cage.pick path{cursor:pointer}
.callie{position:absolute;background:none;border:none;padding:0;cursor:pointer;opacity:.92;line-height:0;z-index:2}
.callie:hover{opacity:1;transform:scale(1.08)}
.scene{position:relative;background:#070a18;border:1px solid var(--line);border-radius:12px;padding:10px;margin:8px 0 12px;max-width:520px}
.gauge{position:relative;height:22px;border-radius:11px;background:#0f0628;border:1px solid var(--line);overflow:hidden;margin:8px 0}
.gauge i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--pink),#ff5f5f);transition:width .3s}
.gauge b{position:absolute;top:0;bottom:0;width:3px;background:#ff3b3b;box-shadow:0 0 8px #ff3b3b}
.gauge span{position:absolute;right:8px;top:1px;font:800 13px var(--mono)}
.glitchbox{border:1px dashed #6a2b3a;border-radius:12px;padding:10px 14px;margin:12px 0;background:#12070c}
.glitchbox .gl{font:800 12px var(--mono);color:#ff8a8a;letter-spacing:.1em}
.glitchfound{animation:glitchy .5s steps(4) 2}
@keyframes glitchy{25%{transform:translate(2px,-1px);filter:hue-rotate(90deg)}50%{transform:translate(-2px,1px)}75%{filter:invert(.2)}}
.patch{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font:700 15px var(--mono);margin-top:8px}
.patch input{width:7.5em;font:700 15px var(--mono);padding:5px 8px}
.flood{font:700 12px var(--mono);color:#ff5f7e;max-height:90px;overflow:hidden;background:#08021a;border:1px solid #6a2b3a;border-radius:8px;padding:6px;margin-top:6px;white-space:pre}
.printout{white-space:pre-line;font:700 15px/1.7 var(--mono);color:#ff8a8a;background:#08021a;border:1px solid #6a2b3a;border-radius:10px;padding:12px 16px;animation:blink 1s steps(2) 4}
.bench{display:flex;justify-content:center;align-items:flex-end;gap:4px;padding:14px 0 0;margin:10px 0;border-bottom:8px solid #5a3a20;border-radius:0 0 6px 6px}
.ts{font:700 12px var(--mono);color:var(--dim);cursor:pointer;border-bottom:1px dotted var(--dim)}
.finale{background:#000;border-color:#000;min-height:70vh}
.finale .hdr{font:800 12px var(--mono);letter-spacing:.14em;color:var(--cyan)}
.sigline{font:italic 20px Georgia,serif;min-height:1.6em;margin-top:16px}
.caret{display:inline-block;width:2px;height:1em;background:#fff;margin-left:2px;vertical-align:-2px;animation:blink 1s steps(2) infinite}
.patchlog .row{margin:0}
.patchlog div.pl{background:#0f0628;border:1px solid var(--line);border-radius:10px;padding:8px 12px;margin:6px 0;font-size:14px}
.patchlog code{font-size:13px}
.author{font:800 12px var(--mono);color:var(--lime)}
.waves{display:flex;gap:6px;margin-top:6px}.waves i{flex:1;height:6px;border-radius:3px;background:var(--line)}.waves i.d{background:var(--good)}.waves i.c{background:var(--pink)}
</style>`);

// ---------- the specimen's name ----------
const SPEC = (cap=true) => S.specimen ? "The "+S.specimen : (cap?"The specimen":"the specimen");
const T = txt => String(txt).replace(/\{SPEC\}/g, ()=>SPEC()).replace(/\{spec\}/g, ()=>SPEC(false)).replace(/\{NAME\}/g, PLAYER);
// A Director message in the house style. Text is plain; {SPEC} becomes the specimen's name.
function dir(text, opts={}){
  return mailHTML(T(text), {loc:opts.loc, locHtml:opts.locHtml, when:/ALERT/.test(opts.from||"")?"⚠ Alert":""});
}

// ---------- pictures ----------
// The cage seen from above: outer ring = arcs 1–6, inner ring = arcs 7–12, core in the middle.
// Arc number colour: readable on whatever the arc is painted (4.5:1 or better).
function labelInk(c){ if(!c||c==="#2a1d5a"||c==="#1a1236") return "#d9d0ff"; const m=c.match(/^#(..)(..)(..)$/); if(!m) return "#0a0320";
  const L=[m[1],m[2],m[3]].map(h=>{ let v=parseInt(h,16)/255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); }); const lum=.2126*L[0]+.7152*L[1]+.0722*L[2];
  return lum>.18?"#0a0320":"#ffffff"; }
function cageSVG(o={}){
  const col=o.colors||[], core=o.core||"#16234a", id=o.id||"cage";
  let out=`<svg viewBox="0 0 240 240" class="cage ${o.pick?"pick":""}" id="${id}" role="img" aria-label="The containment cage seen from above: 6 outer arcs, 6 inner arcs and the core">`;
  for(let i=0;i<12;i++){
    const outer=i<6, r=outer?100:64, k=outer?i:i-6;
    const a0=(-90+k*60+4)*Math.PI/180, a1=(-90+(k+1)*60-4)*Math.PI/180;
    const p=(a,R)=>`${(120+R*Math.cos(a)).toFixed(1)},${(120+R*Math.sin(a)).toFixed(1)}`;
    out+=`<path data-arc="${i+1}" d="M${p(a0,r)} A${r},${r} 0 0 1 ${p(a1,r)}" stroke="${col[i]||"#2a1d5a"}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
    if(o.labels!==false){ const am=(-90+k*60+30)*Math.PI/180; out+=`<text x="${(120+r*Math.cos(am)).toFixed(0)}" y="${(124+r*Math.sin(am)).toFixed(0)}" font-size="10" font-weight="800" text-anchor="middle" fill="${labelInk(col[i])}" pointer-events="none">${i+1}</text>`; }
  }
  out+=`<circle cx="120" cy="120" r="${o.coreR||32}" fill="${core}" stroke="#3b2478"/>`;
  if(o.ring) out+=`<circle cx="120" cy="120" r="${o.ring}" fill="none" stroke="#ffdc42" stroke-width="3" opacity=".9"/>`;
  return out+`</svg>`;
}
// An Uno's pin header with the pins used today lit up.
function wiringSVG(pins, note){
  const ALL=["GND","5V","A4","A5","2","6"], C={GND:"#9aa0c8","5V":"#ff5f5f",A4:"#5ef1ff",A5:"#b2f16a","2":"#ffdc42","6":"#ff5fd2"};
  return `<svg viewBox="0 0 340 120" class="pic" role="img" aria-label="Board pins to use: ${pins.map(p=>p[0]+" to "+p[1]).join(", ")}">
    <rect width="340" height="120" fill="#070a18"/><rect x="20" y="20" width="300" height="80" rx="8" fill="#0f6e93" stroke="#5ef1ff"/>
    <text x="34" y="92" font-size="11" font-weight="800" fill="#cfe9ff">ARDUINO UNO</text>
    ${ALL.map((n,i)=>{ const on=pins.find(p=>p[0]===n); const x=48+i*46;
      return `<rect x="${x-14}" y="28" width="28" height="18" rx="3" fill="${on?C[n]:"#11314a"}" stroke="${on?"#fff":"#2a5a7a"}"/><text x="${x}" y="41" font-size="10" font-weight="800" text-anchor="middle" fill="${on?"#0a0320":"#5c86a6"}">${n}</text>
      ${on?`<text x="${x}" y="64" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">${esc(on[1])}</text>`:""}`; }).join("")}
    ${note?`<text x="170" y="114" font-size="10" text-anchor="middle" fill="#d9c6ff">${esc(note)}</text>`:""}
  </svg>`;
}
function gauge(val, max, red, label){
  return `<div class="gauge" role="img" aria-label="${esc(label||"")} ${val} of ${max}"><i style="width:${Math.max(0,Math.min(100,100*val/max))}%"></i>${red!=null?`<b style="left:${100*red/max}%"></b>`:""}<span>${esc(label||"")}</span></div>`;
}

// ---------- Where's Callie? one hiding spot per day ----------
const CALLIE_LINES=["mrrp. you found me. ok. I'm going back to sleep now.","how did you see me, I was being so invisible","this is my spot. you can have it tomorrow. no you can't.","shh. I'm doing science. the science is napping.","oh hi. is it pets time. it's always pets time.","the envelope was warm ok","I came out to watch the ring. don't tell anyone."];
function callie(day, style){
  if(S.callie && S.callie[day]) return "";
  return `<button class="callie" data-callie="${day}" style="${style}" title="?" aria-label="Something small is hiding here">${catSVG("callie",30)}</button>`;
}
document.addEventListener("click", e=>{
  const b=e.target.closest("[data-callie]"); if(!b) return;
  const d=b.dataset.callie; S.callie=S.callie||{}; if(S.callie[d]) return;
  S.callie[d]=Date.now(); save(); b.remove();
  const n=Object.keys(S.callie).length; addRP(10);
  toast("FOUND CALLIE", `🐾 <b>${n} of 7</b> · +10 RP<br><span class="dim">"${CALLIE_LINES[(+d-1)%7]}"</span>`);
  if(n>=7) award("callie");
});

// ---------- glitches: one hidden in each day. Find it, then patch it. ----------
const GLITCHES = {
  g1:{day:2, name:"Colder than absolute zero", where:"2-4", patch:"if (t < ____) reject;", ok:v=>["-273","-273.15","−273","−273.15"].includes(v.replace(/\s/g,"")), code:v=>`if (t < ${v}) reject;`,
      msg:"The thermometer believes impossible things. Patch it.", wrong:"Hint: what's the coldest anything can ever be? It has a name: absolute zero."},
  g2:{day:3, name:"Negative particles", where:"3-3", patch:"if (count ____ 0) count--;", ok:v=>v.trim()===">"||v.trim()==="!=", code:v=>`if (count ${v.trim()} 0) count--;`,
      msg:"Unknown particle. Not Astrophage. We checked. You can't have fewer than zero of anything.", wrong:"Hint: only count down if there's something left to count."},
  g3:{day:4, name:"Message flood", where:"4-4", patch:"if (now - lastReading >= ____) send();", ok:v=>{ const n=+v; return n>=10&&n<=1000; }, code:v=>`if (now - lastReading >= ${+v}) send();`,
      msg:"1000 readings a second jammed the line. Give the sensor a speed limit, in milliseconds.", wrong:"Hint: how many milliseconds should it wait between readings? Anything from 10 to 1000 works."},
  g4:{day:5, name:"Brightness overflow", where:"5-4", patch:"b = constrain(b, 0, ____);", ok:v=>v.trim()==="255", code:v=>`b = constrain(b, 0, 255);`,
      msg:"300 doesn't fit in one byte, so it wrapped round to 44. Keep it inside the byte.", wrong:"Hint: one byte holds 0 up to…?"},
  g5:{day:6, name:"Divide by zero", where:"6-3", patch:"if (size ____ 0) strength = mass / size;", ok:v=>v.trim()===">"||v.trim()==="!=", code:v=>`if (size ${v.trim()} 0) strength = mass / size;`,
      msg:"Nothing can be divided by zero. The preview tried, and got infinity.", wrong:"Hint: only divide if size is bigger than zero."},
  g6:{day:7, name:"Messages from the past", where:"7-1", patch:null,
      msg:"Message arrived before it was sent."},
};
function glitchCount(){ return Object.keys(S.glitches||{}).filter(k=>GLITCHES[k]).length; }
// Show the "found it" panel inside el, with a patch box. done() runs after a correct patch.
function glitchFound(gid, el, done){
  const G=GLITCHES[gid]; S.glitches=S.glitches||{};
  if(S.glitches[gid]){ el.innerHTML=`<div class="status good">✓ Patched: <code>${esc(S.glitches[gid].code)}</code></div>`; done&&done(); return; }
  sfx("miss");
  const panel=el.closest(".panel"); if(panel){ panel.classList.remove("glitchfound"); void panel.offsetWidth; panel.classList.add("glitchfound"); }
  if(!G.patch){
    S.glitches[gid]={at:Date.now(), code:"// can't fix this one. it's not a bug."}; save(); addRP(40);
    el.innerHTML=`<div class="status warn">GLITCH FOUND · ${glitchCount()} of 6\n${esc(G.msg)}</div>
      <div class="patch"><span>Patch:</span><code>// can't fix this one. it's not a bug.</code></div>
      <div class="status">Patch declined. Author: Director.\nNote: time runs slowly near a black hole. Messages from close to one can reach you strangely.</div>
      ${learn("Time near a black hole",`<p>Near something this heavy, time itself slows down. A clock beside a black hole ticks slower than yours.</p><p><b>Real world:</b> GPS satellites are farther from Earth's gravity than we are, so their clocks run about 38 microseconds a day fast. Engineers correct for it every day, or your map would drift by kilometres.</p><p class="dim">Only the station's messages do this. The specimen on your desk is far too small to bend time.</p>`)}`;
    toast("GLITCH FOUND", `${G.name} · +40 RP`); if(glitchCount()>=6) award("bughunter"); done&&done(); return;
  }
  const iid="p"+gid;
  el.innerHTML=`<div class="status warn">GLITCH FOUND · ${glitchCount()+1} of 6\n${esc(G.msg)}</div>
    <div class="patch"><span>Patch:</span>${esc(G.patch).replace("____",`<input id="${iid}" aria-label="Patch value" autocomplete="off">`)}<button class="small primary" id="${iid}b">Apply patch</button></div><div id="${iid}m"></div>`;
  const go=()=>{ const v=$("#"+iid).value;
    if(G.ok(v)){ S.glitches[gid]={at:Date.now(), code:G.code(v)}; save(); addRP(40); sfx("win");
      toast("PATCH ACCEPTED", `Author: Director · +40 RP`);
      el.innerHTML=`<div class="status good">PATCH ACCEPTED · Author: Director.\n<code>${esc(G.code(v))}</code>\nGlitches found: ${glitchCount()} of 6</div>`;
      if(glitchCount()>=6) award("bughunter"); done&&done(); }
    else $("#"+iid+"m").innerHTML=`<div class="status bad">Patch rejected. ${esc(G.wrong)}</div>`; };
  $("#"+iid+"b").onclick=go; $("#"+iid).onkeydown=e=>{ if(e.key==="Enter") go(); };
}
function openPatchLog(flip){
  const rows=Object.entries(GLITCHES).map(([k,G])=>{ const f=(S.glitches||{})[k];
    return `<div class="pl"><b>${f?esc(G.name):"??? Not found yet"}</b> <span class="dim">· Day ${G.day}</span><br>${f?`<code>${esc(f.code)}</code> <span class="author" data-k="${k}">Author: ${S.done["7-4"]&&!flip?"M. Stoneson":"Director"}</span>`:`<span class="dim">Hidden somewhere in level ${G.where}.</span>`}</div>`; }).join("");
  modal(`<h2>🐛 Glitch log</h2><p class="dim" style="margin-top:0">Glitches found: ${glitchCount()} of 6. Every patch in the lab, and who wrote it.</p><div class="patchlog">${rows}</div>`);
  if(flip){ [...document.querySelectorAll(".author")].forEach((a,i)=>setTimeout(()=>{ a.textContent="Author: M. Stoneson"; a.style.color="var(--pink)"; sfx("ding"); }, 1200+i*700)); }
}

// ---------- new achievements ----------
Object.assign(ACH, {
  thaw:     {icon:"🧊", name:"Cold Case", desc:"Held the line against The Thaw."},
  leak:     {icon:"💧", name:"Not a Drop", desc:"Sealed every leak."},
  pressure: {icon:"🎈", name:"Under Pressure", desc:"Survived the Pressure Spike. (It was Percy.)"},
  flare:    {icon:"☀️", name:"Sunscreen", desc:"Shielded the lab from a solar flare."},
  collapse: {icon:"🫀", name:"Heartbeat", desc:"Held the collapse with an inward pulse."},
  horizon:  {icon:"🕳️", name:"Event Horizon", desc:"Held the horizon. The lab is yours."},
  bughunter:{icon:"🐛", name:"Bug Hunter", desc:"Found every glitch in the lab. (Secret)", secret:true},
  callie:   {icon:"🛏️", name:"Hide and Seek Champion", desc:"Found Callie every single day. (Secret)", secret:true},
  headchef: {icon:"👨‍🍳", name:"Head Chef", desc:"Tapped curry goat rice and peas on the real touch pad. (Secret)", secret:true},
});

// =========================================================
//  ENGINE 1 · seq: a level made of short steps
//  L.pages(ctx) returns stepper pages. ctx.pass() clears the level; ctx.next() goes straight on (story levels).
// =========================================================
document.head.insertAdjacentHTML("beforeend", `<style>.nodots .stepdots{display:none}</style>`);
RENDER.seq = {
  html:(id,L)=>`<div id="stp" class="${L.noDots?"nodots":""}"></div><div id="skipBox"></div>`,
  wire:(id,L)=>{
    const ctx={id, L, passed:false,
      pass(msg){ if(ctx.passed) return; ctx.passed=true; document.querySelector("#stp .dock")?.remove(); sfx("win");
        document.querySelectorAll("#stp button.primary").forEach(b=>b.classList.remove("primary")); document.querySelectorAll("#stp [data-main]").forEach(b=>b.removeAttribute("data-main"));
        if(L.after){ completeLevel(id); $("#lvDone").innerHTML=`<div class="status good">✓ ${esc(msg||L.doneMsg||"Stretch complete.")}</div><div class="row"><button class="primary" id="snBack">Back to lab map</button></div>`; $("#snBack").onclick=showMap; }
        else markDone(id, msg||L.doneMsg);
        if(L.ach) award(L.ach); },
      next(){ completeLevel(id); const {day,next}=nextOf(id); next ? showLevel(next) : showDayComplete(day.id); },
      el:()=>$("#stp")};
    const pages=L.pages(ctx); const fin=()=>{ if(L.story) return ctx.next(); ctx.pass(); };
    // Resume at the step he was on if the tab closed mid-level (W3).
    const at=S.done[id]?0:((S.stepAt||{})[id]||0);
    stepper($("#stp"), pages, fin, at, i=>{ const sb=$("#skipBox"); if(sb) sb.hidden=i>0; if(S.done[id]) return; S.stepAt=S.stepAt||{}; if(S.stepAt[id]!==i){ S.stepAt[id]=i; save(); } });
    if(L.skip && !S.done[id]) skipBox(ctx, L.skip, ()=>{ $("#skipBox").innerHTML=""; stepper($("#stp"), pages, fin, pages.length-1); window.scrollTo(0,0); });
    if(S.done[id] && !L.story && !L.after) { $("#lvDone").innerHTML=`<div class="status good">✓ Already cleared. Replay it, or skip ahead.</div>${continueButtons(id)}`; $("#contBtn")?.classList.remove("primary"); }
  }};
// A page that only shows a Director message (and optional extras).
const msgPage=(title, text, extra="", opt={})=>({title, nextLabel:opt.next||"Continue →",
  html:()=>{ logMsg(opt.key||title, opt.from||"INCOMING · THE DIRECTOR", T(text)); return (opt.pre||"")+dir(text,opt)+extra; }, wire:opt.wire, ready:opt.ready});

// ---------- checks: the last page of a code level, where the lab tests his real board ----------
const status=(cls,txt)=>{ const s=$("#ck"); if(s){ s.className="status "+cls; s.textContent=txt; } };
const needDevice=()=>{ if(Device.connected) return true; status("bad","Link board to Cygnus Lab first: click 🔌 Link board to Cygnus Lab."); return false; };
// Ask the board one thing and expect one exact answer. o.then(ctx) runs after a right answer (default: level clear).
function askCheck(ctx, o){
  return {title:o.title||"Check it", ready:()=>false,
    html:()=>`${o.intro||""}${acts([["Upload your code, then link board to Cygnus Lab",connectRow()],
      [o.act2||"Ask your board",`<div class="row"><button id="ckBtn" data-main>${o.label}</button></div><div class="status" id="ck"></div><div id="ckTip"></div>`],
      [o.then?"Look at your desk":"Compare with your desk",`<div id="ckMirror"></div><div id="ck2"></div>`]],{conn:1})}`,
    wire:()=>{ $("#ckBtn").onclick=async()=>{
      if(!needDevice()) return;
      status("", `SENT: ${o.send}\nWaiting for an answer...`);
      const r=await Device.ask(o.send, l=>o.match.test(l), 300, 1600);
      if(!$("#ck")) return;
      if(r===o.expect){ status("good", `SENT: ${o.send}\nGOT:  ${r}\n${o.ok||"Correct."}`); if($("#ckTip")) $("#ckTip").innerHTML=""; actAt(3); o.then ? o.then(ctx) : ctx.pass(); }
      else if(r){ status("warn", `SENT: ${o.send}\nGOT:  ${r}\n${o.close||"Close. The lab wanted "+o.expect+"."}`); openHints(ctx.id); }
      else { status("bad", `SENT: ${o.send}\nNo answer.`); openHints(ctx.id); if($("#ckTip")) $("#ckTip").innerHTML=(typeof noAnswerFix==="function"?noAnswerFix(o.send):bugTip(2)); }
    }; }};
}
// After a check passes: "look at your desk" and a button.
function lookAtDesk(ctx, question, yes, no){
  $("#ck2").innerHTML=`<p class="action">${question}</p><div class="row"><button class="primary" id="lkY" data-main>${yes}</button><button id="lkN">${no||"Not yet"}</button></div><div id="lkM"></div>`;
  $("#lkY").onclick=()=>ctx.pass();
  $("#lkN").onclick=()=>{ $("#lkM").innerHTML=`<div class="status warn">The board answered, so the code is running. Look at the crew's hints for the lights: the first cat knows the usual problem.</div>`; openHints(ctx.id); };
}
// 10 pings while the field animates: every answer under 250 ms.
function pingCheck(ctx, o={}){
  return {title:o.title||"Check it", ready:()=>false,
    html:()=>`${o.intro||""}${acts([["Upload your code, then link board to Cygnus Lab",connectRow()],
      ["Ping your board while the field moves",`<div class="row"><button id="ckBtn" data-main>📡 Send 10 pings</button></div><div class="status" id="ck"></div>`],
      ["Watch your desk",`<div id="ckMirror"></div>`]],{conn:1})}`,
    wire:()=>{ $("#ckBtn").onclick=async()=>{
      if(!needDevice()) return; $("#ckBtn").disabled=true; const times=[]; let lost=0;
      for(let i=0;i<10;i++){ const n=String(1000+Math.floor(Math.random()*9000)); const t=performance.now();
        const r=await Device.ask(`PING ${n}`, l=>l===`PONG ${n}`, 400, 1200); if(!$("#ck")) return;
        const ms=Math.round(performance.now()-t); if(!r||ms>250) lost++; else times.push(ms);
        status("", `Ping ${i+1} of 10 · ${r?ms+" ms":"no answer"}`); await new Promise(r=>setTimeout(r,120)); }
      $("#ckBtn").disabled=false;
      if(!lost){ actAt(3); status("good", `10 of 10 answered. Average ${Math.round(times.reduce((a,b)=>a+b,0)/times.length)} ms.\nThe field moves and your board still answers every time.`); ctx.pass(); }
      else { status("bad", `${lost} of 10 were slow or lost.\nSomething in your loop is making the board wait, or it redraws too often. Only call show() when the picture changes.`); openHints(ctx.id); }
    }; }};
}
// The board writes on its screen; he types what it says.
function sayCheck(ctx){
  const word=(S.station||PLAYER).toUpperCase().replace(/[^A-Z0-9 ]/g,"").slice(0,16)||"MORGAN";
  return {title:"Check it", ready:()=>false,
    html:()=>acts([["Upload your code, then link board to Cygnus Lab",connectRow()],
      ["Send a message",`<div class="row"><button id="ckBtn" data-main>📟 Send a message to your screen</button></div>`],
      ["Type what your screen says",`<div class="row"><input type="text" id="sayIn" placeholder="type both lines" autocomplete="off" style="max-width:320px"><button id="sayGo" data-main>Check</button></div><div class="status" id="ck"></div><div id="ckMirror"></div>`]],{conn:1}),
    wire:()=>{
      $("#ckBtn").onclick=async()=>{ if(!needDevice()) return; await Device.send(`SAY:HELLO|${word}`); actAt(3); $("#sayIn").focus(); };
      const go=()=>{ const got=$("#sayIn").value.toUpperCase().replace(/[^A-Z0-9]/g,""); const want=("HELLO"+word).replace(/[^A-Z0-9]/g,"");
        if(got===want){ status("good", `Your screen says HELLO / ${word}.\nThe lab can talk to you now.`); ctx.pass(); }
        else { status("warn", `Not quite what Cygnus Lab sent. Lit but no letters? Turn the little screw on the back. Only one line? Check setCursor(0, 1).`); openHints(ctx.id); } };
      $("#sayGo").onclick=go; $("#sayIn").onkeydown=e=>{ if(e.key==="Enter") go(); };
    }};
}
// Tap the real pad through every state.
function modesCheck(ctx, states){
  return {title:"Check it", ready:()=>false,
    html:()=>acts([["Upload your code, then link board to Cygnus Lab",connectRow()],
      ["Tap the pad all the way round",`<p style="margin:0">Watch the screen on your base after each tap.</p>
      <div class="row" id="mchips">${states.map(s=>`<span class="pill" data-m="${s}">${s}</span>`).join("")}</div>
      <div class="status" id="ck"></div>${Device.virtual||S.virtual?`<div class="row"><button class="small" id="vTap">Preview only: tap the pad</button></div>`:""}<div id="ckMirror"></div>`]],{conn:1}),
    wire:()=>{
      const seen=new Set();
      const off=Device.onLine(l=>{ const m=l.trim().match(/^MODE:(\w+)/); if(!m||!$("#ck")) return;
        seen.add(m[1]); document.querySelectorAll("[data-m]").forEach(c=>c.classList.toggle("on", seen.has(c.dataset.m)));
        status("", `GOT: MODE:${m[1]}  (${seen.size} of ${states.length} states)`);
        if(states.every(s=>seen.has(s))){ status("good", "Every state, one tap at a time."); off(); actAt(3); ctx.pass(); } });
      cleanup.push(off);
      const vt=$("#vTap"); if(vt) vt.onclick=()=>{ if(!Device.connected) return status("bad","Link board to Cygnus Lab first."); Device.send("TAP"); };
    }};
}

// =========================================================
//  ENGINE 2 · boss2: the lab sends commands, his board must answer right and fast
//  Each round: {send:[cmds], expect:[exact replies], none:true (expect silence), free:true (not scored), ms, gap, wave}
// =========================================================
RENDER.boss2 = {
  html:()=>`<div id="bossArea"></div>`,
  wire:(id,L)=>{
    const area=$("#bossArea"); let running=false;
    cleanup.push(()=>{ running=false; });
    const day=+id[0];
    // Briefing in steps (L2, L9, L10, L12): the message, the new code, how the fight works (+ try-it), then the fight.
    // Boss = Modify (notes section 15): practice with the code you have, learn the trick, change your own code, practice again, fight.
    const BM=(typeof BOSS!=="undefined"&&BOSS[id])||{};
    const steps=[["msg","The message"],["practice","Practice run"]]; if(L.concept) steps.push(["code","The trick"]); if(BM.mission) steps.push(["change","Change your code"]); steps.push(["rules","How the fight works"]);
    const N=steps.length+1;
    const brief=(at=0)=>{
      const [k]=steps[at]; const extra=L.briefExtra?L.briefExtra():null;
      let body="";
      if(k==="msg"){ logMsg(id+"-brief", "⚠ ALERT · THE DIRECTOR", T(L.brief));
        body=`${L.pre?L.pre():""}${dir(L.brief,{from:"⚠ ALERT · THE DIRECTOR", loc:L.loc, locHtml:L.locHtml})}`; }
      else if(k==="code") body=`${typeof RO!=="undefined"?RO:""}${L.concept().replace('<div class="ct">NEW IDEA</div>','')}${BM.mission?`<div class="see"><b class="k">YOUR TURN NEXT</b>On the next page you'll use this to change your own code.</div>`:""}`;
      else if(k==="practice") body=`<p class="why">${BM.mission?"Try the fight with the code that's on your board right now. It doesn't know the new command yet, so expect misses. That's the point: you'll see what's missing.":"Try the fight with the code that's on your board right now."} It's only practice: nothing counts, and you can't lose.</p>
          <ol class="do"><li>${AT.web}Link your board to Cygnus Lab. ${connectRow()}</li><li>${AT.web}Start the practice run. ${practiceBox("p1")}</li></ol>`;
      else if(k==="change") body=`<p class="why">Your turn. ${BM.mission}</p>
          <ol class="do"><li>${AT.web}Unlink, so Arduino IDE can use the cable. ${unlinkRow()}</li>
          <li>${AT.ide}Change your code in your sketch. Stuck? Open the hints one at a time.
            <details class="hintd"><summary>💡 Hint 1: where it goes</summary><div>${BM.hint1}</div></details>
            <details class="hintd"><summary>💡 Hint 2: the new code</summary><div>${walkHTML(id,BM)}</div></details>
            <details class="hintd"><summary>🔓 Show me the whole answer</summary><div>It's fine to use it. The new lines are green.${fullCodeHTML(id)}</div></details></li>
          <li>${AT.ide}Click <b>→ Upload</b> and wait for <b>Done uploading.</b> ${errHelp()}</li>
          <li>${AT.web}Link your board again. ${connectRow()}</li>
          <li>${AT.web}Practice run to test your change. ${practiceBox("p2")}</li></ol>
`;
      else body=`<ol class="vlist">${L.rules.map(r=>`<li><span>${r}</span></li>`).join("")}</ol>${extra&&extra.html?extra.html:""}`;
      const last=at===steps.length-1, gated=last&&extra&&extra.gate&&!S.done[id];
      const nextName=last?"":steps[at+1][1].toLowerCase();
      const back=at===0?`<button id="bkBtn">← Back to lab map</button>`:`<button id="bkBtn">← Back: ${steps[at-1][1].toLowerCase()}</button>`;
      const fwd=!last?`<button class="primary" id="fwBtn">Continue: ${nextName} →</button>`
        : gated?`<span id="gate"><button class="lockbtn" disabled><span class="t">Enter the fight →</span><small>🔒 ${extra.gate}</small></button></span>`
        : `<button class="primary danger" id="enter">Enter the fight →</button>`;
      area.innerHTML=`<div class="pgdots">STEP ${at+1} OF ${N} · ${steps[at][1].toUpperCase()}</div>${body}<div class="navrow">${back}${fwd}</div>`;
      $("#bkBtn").onclick=()=>{ if(at===0) showMap(); else { brief(at-1); window.scrollTo(0,0); } };
      if(!last) $("#fwBtn").onclick=()=>{ brief(at+1); window.scrollTo(0,0); };
      const unlock=()=>{ const g=$("#gate"); if(g){ g.outerHTML=`<button class="primary danger" id="enter">Enter the fight →</button>`; $("#enter").onclick=fight; } };
      if(k==="msg"&&extra&&extra.mailWire) extra.mailWire();
      if(k==="rules"&&extra&&extra.wire) extra.wire(unlock);
      ["p1","p2"].forEach(t=>{ const b=$("#pr"+t); if(b) b.onclick=()=>practice(t); });
      const pf2=$("#pretendFix2"); if(pf2) pf2.onclick=()=>{ Device.vFast=true; pf2.textContent="Pretend change applied. Run the practice again."; pf2.disabled=true; };
      if($("#enter")) $("#enter").onclick=fight; };
    const practiceBox=(tag)=>`<div class="practice"><div class="row"><button class="${tag==="p1"?"primary":""}" id="pr${tag}">▶ Practice run: 6 rounds</button><span class="dim" style="font-size:14px">Nothing counts. Run it as often as you like.</span></div><div class="log" id="pl${tag}"><span class="dim">Practice log appears here.</span></div><div id="pr${tag}o"></div></div>`;
    const practice=async(tag)=>{ const lg=$("#pl"+tag), out=$("#pr"+tag+"o"), btn=$("#pr"+tag); if(!lg) return;
      if(!Device.connected){ out.innerHTML=`<div class="status bad">Your board isn't linked. Link it in step 1 first.</div>`; return; }
      btn.disabled=true; lg.innerHTML=""; out.innerHTML=""; let ok=0, n=0; const bad=new Set();
      for(const R of L.rounds()){ if(n>=6||!$("#pl"+tag)) break;
        await new Promise(r=>setTimeout(r, R.gap!=null?R.gap:(L.gap!=null?L.gap:320)));
        if(R.free){ for(const c of R.send) await Device.send(c); continue; }
        n++; const r=await doRound(R); const sent=esc(R.send.join(" + "));
        if(r.ok){ ok++; lg.insertAdjacentHTML("beforeend",`<span class="ok">${sent} → ${R.none?"ignored, no crash":esc((R.expect||[]).join(" + "))} ✓</span><br>`); }
        else { bad.add(R.send[0].split(":")[0]); lg.insertAdjacentHTML("beforeend",`<span class="no">${sent} → ${r.wrong?`got ${esc(r.wrong)}, wanted ${esc((R.expect||[]).join(" + ")||"no answer")}`:`no answer`} ✗</span><br>`); } }
      if(!$("#pl"+tag)) return; btn.disabled=false;
      out.innerHTML = ok===n ? `<div class="see"><b class="k">READY</b>${ok} of ${n} right. Your code is ready for the real fight.</div>`
        : `<div class="see"><b class="k">WHAT HAPPENED</b>${ok} of ${n} right. Trouble with: <code>${[...bad].map(esc).join("</code>, <code>")}</code>. ${tag==="p1"&&BM.mission?"That's expected: your code doesn't know that yet. The next pages show how.":"Check that part of your code, upload, and practice again."}</div>`; };
    const fight=()=>{
      area.innerHTML=`${L.fightTitle?`<h2>${esc(L.fightTitle)}</h2>`:""}${acts([["Upload your code, then link board to Cygnus Lab",connectRow()],[S.done[id]?"Rematch":"Start the fight",`
        <div class="meters"><div class="meter"><label>${esc(L.enemy||"Specimen")}</label><div class="bar" id="stormbar"><i style="width:100%"></i></div></div>
        <div class="meter"><label>Lab Shields</label><div class="bar" id="shieldbar"><i style="width:100%"></i></div></div></div>
        ${L.waves?`<div class="waves" id="waves">${Array.from({length:L.waves},()=>"<i></i>").join("")}</div>`:""}
        <div id="bvis">${L.vis?L.vis({}):""}</div>
        <div class="row"><button class="danger" id="fightBtn" data-main>${S.done[id]?"⚔ Rematch":"⚔ Start the fight"}</button><button id="rebrief">Read the rules again</button>${soundButton()}</div>
        <div class="log" id="blog" aria-live="polite"><span class="dim">The fight log will appear here.</span></div><div id="bres"></div>`]],{conn:1})}`;
      $("#rebrief").onclick=()=>{ brief(steps.length-1); window.scrollTo(0,0); }; $("#fightBtn").onclick=run; window.scrollTo(0,0); };
    const log=h=>{ const b=$("#blog"); if(!b) return; b.insertAdjacentHTML("beforeend",h+"<br>"); b.scrollTop=b.scrollHeight; };
    const fx=(sel,txt,color)=>{ const m=$(sel)?.closest(".meter"); if(!m) return; m.classList.remove("shake"); void m.offsetWidth; m.classList.add("shake");
      const p=document.createElement("span"); p.className="hitpop"; p.textContent=txt; if(color) p.style.color=color; m.appendChild(p); setTimeout(()=>p.remove(),850); };
    const flash=()=>{ const pn=area.closest(".panel"); pn.classList.remove("flashred"); void pn.offsetWidth; pn.classList.add("flashred"); };
    let stale=new Set();
    // One round: send the commands, collect replies until every expected one has come back (or time runs out).
    const doRound=R=>new Promise(res=>{
      const want=[...(R.expect||[])], t0=performance.now(); let wrong=null, done=false, heard=false;
      const fam=L.family;
      const finish=()=>{ if(done) return; done=true; clearTimeout(to); clearTimeout(re); off(); stale=new Set(R.expect||[]);
        res({ok:!wrong&&!want.length, wrong, missing:want, ms:performance.now()-t0}); };
      const off=Device.onLine(raw=>{ const l=raw.trim(); if(!fam.test(l)) return; heard=true;
        const i=want.indexOf(l);
        if(i>=0){ want.splice(i,1); if(!want.length&&!R.none) finish(); }
        else if(stale.has(l)) { /* a late echo of the round before: ignore */ }
        else { wrong=l; finish(); } });
      const to=setTimeout(finish, R.ms||L.ms||600);
      // A message can get lost while the lights redraw: if nothing at all has come back, send once more.
      const re=setTimeout(()=>{ if(!heard&&!done&&!R.none) (async()=>{ for(const c of R.send) await Device.send(c); })(); }, 240);
      (async()=>{ for(const c of R.send) await Device.send(c); })();
    });
    const run=async()=>{
      if(!Device.connected){ $("#bres").innerHTML=`<div class="status bad">Link board to Cygnus Lab first: click 🔌 Link board to Cygnus Lab.</div>`; return; }
      if(running) return; running=true; $("#fightBtn").disabled=true; $("#bres").innerHTML=""; $("#blog").innerHTML="";
      const rounds=L.rounds(); const scored=rounds.filter(r=>!r.free).length; const LIVES=L.lives||3;
      let hits=0, miss=0; const times=[], fails={}; const st={}; const lastFails=[];
      $("#stormbar i").style.width="100%"; $("#shieldbar i").style.width="100%";
      if($("#bvis")&&L.vis) $("#bvis").innerHTML=L.vis(st);
      for(const R of rounds){
        if(!running||miss>=LIVES) break;
        if(R.wave){ document.querySelectorAll("#waves i").forEach((w,i)=>{ w.className= i<R.wave-1?"d": i===R.wave-1?"c":""; }); log(`<span class="y">— WAVE ${R.wave} —</span>`); }
        await new Promise(r=>setTimeout(r, R.gap!=null?R.gap:(L.gap!=null?L.gap:320)));
        if(!running) return;
        if(R.free){ for(const c of R.send) await Device.send(c); log(`<span class="dim">SENT ${esc(R.send.join(" + "))} (no answer needed)</span>`); continue; }
        const r=await doRound(R); if(!running) return;
        const sent=esc(R.send.join(" + "));
        if(r.ok){ hits++; if(!R.none) times.push(r.ms);
          log(`<span class="ok">${sent} → ${R.none?"ignored, no crash":esc((R.expect||[]).join(" + "))} ✓ ${R.none?"":Math.round(r.ms)+" ms"}</span>`); fx("#stormbar", R.none?"✓":`${Math.round(r.ms)} ms ✓`); sfx("hit"); }
        else { miss++; lastFails.push(r.wrong); const key=R.send[0].split(":")[0]; fails[key]=(fails[key]||0)+1;
          log(`<span class="no">${sent} → ${r.wrong?`got ${esc(r.wrong)}, wanted ${esc((R.expect||[]).join(" + ")||"no answer")}`:`no answer for ${esc(r.missing.join(" + "))}`} ✗</span>`);
          fx("#shieldbar","✗ hit","var(--bad)"); flash(); sfx("miss"); }
        L.onRound&&L.onRound(R, r, st, hits, scored); if($("#bvis")&&L.vis) $("#bvis").innerHTML=L.vis(st);
        $("#stormbar i").style.width=(100*(1-hits/scored))+"%"; $("#shieldbar i").style.width=(100*(1-miss/LIVES))+"%";
      }
      running=false; if(!$("#bres")) return; $("#fightBtn").disabled=false;
      const avg=times.length?Math.round(times.reduce((a,b)=>a+b,0)/times.length):null;
      if(miss<LIVES && hits>=scored){
        const first=!S.done[id];
        completeLevel(id); if(L.ach) award(L.ach); if(!(S.hints[id]>0)) award("nocats"); sfx("win");
        // The real lab celebrates too.
        if(L.winSay) Device.send(`SAY:${L.winSay[0]}|${L.winSay[1]}`);
        if(day>=5) setTimeout(()=>Device.send("FLARE:ALL"), 150);
        const [g,sv]=L.medal||[60,150];
        const medal= avg<g ? "gold" : avg<sv ? "silver" : "bronze";
        const {best,better}=giveMedal(id, medal);
        const next= medal==="gold" ? "Nothing in your code is wasting time." : medal==="silver" ? `Gold needs an average under ${g} ms.` : `Silver needs under ${sv} ms, gold under ${g} ms. Is something in your loop waiting?`;
        $("#bres").innerHTML=`<div class="celebrate" style="margin-top:14px"><div class="burst" style="font-size:28px">${esc(L.winWord||"CONTAINED")}</div></div>
          ${L.emotes?`<p class="dim" style="text-align:center">${esc(L.emotes)}</p>`:""}
          <div class="medal"><div class="mi">${MEDAL_ICON[medal]}</div><div><b>${medal[0].toUpperCase()+medal.slice(1)} · ${avg} ms average</b><small>${next}${better?" New best!":best!==medal?` Your best: ${MEDAL_ICON[best]}`:""}</small></div></div>${typeof learnedHTML==="function"?learnedHTML(id):""}
          <div class="row"><button class="primary" id="toNext">Continue →</button>${medal!=="gold"?`<span class="dim" style="font-size:14px">Or improve your code and press Rematch.</span>`:""}</div>`;
        $("#fightBtn").textContent="⚔ Rematch"; $("#fightBtn").removeAttribute("data-main"); actAt(3);
        $("#toNext").onclick=()=>{ const {day:d,next:n}=nextOf(id); n ? showLevel(n) : showDayComplete(d.id); };
        $("#bres").scrollIntoView({behavior:"smooth", block:"start"});
      } else {
        const worst=Object.entries(fails).sort((a,b)=>b[1]-a[1])[0];
        S.losses=S.losses||{}; S.losses[id]=(S.losses[id]||0)+1; save();
        const silent=lastFails.every(w=>!w);
        $("#bres").innerHTML=`<div class="status bad">${esc(L.loseWord||"SHIELDS DOWN.")} ${hits} of ${scored} answered right.${worst?`\nMost trouble with: ${worst[0]}. Check that part of your code in the Serial Monitor.`:""}\nNo progress lost. Fix it, upload, click Link board to Cygnus Lab again, and fight again.</div>${bugTip(silent?2:(S.losses[id]%2?1:5))}${typeof L.loseLearn==="function"?L.loseLearn(S.losses[id]):(L.loseLearn||"")}`;
        openHints(id); $("#bres").scrollIntoView({behavior:"smooth", block:"start"});
      }
    };
    brief();
  }};
// Random helpers for building rounds.
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

// =========================================================
//  LEVEL CONTENT · shared pieces
// =========================================================
const BH_BANK=[
  {q:"What makes something a black hole?", a:["Its gravity is so strong that nothing, not even light, can escape","It's a hole in space with nothing inside","It's a star that ran out of light","It's a planet made of dark rock"], c:0, why:"A black hole packs a huge amount of mass into a tiny space. Close enough, even light can't move fast enough to get away."},
  {q:"What is the event horizon?", a:["The edge where escape becomes impossible","The surface of a black hole you could stand on","The ring of stars around a galaxy","The moment a star explodes"], c:0, why:"It isn't a surface. It's a boundary. Outside it you can still escape. Inside it, nothing can."},
  {q:"Which stars can become black holes when they die?", a:["Only stars many times heavier than the Sun","Every star, including the Sun","Only the smallest, coolest stars","Only stars with planets"], c:0, why:"The Sun will end as a white dwarf. It takes a star roughly 20 times heavier to collapse all the way into a black hole."},
  {q:"If the Sun were swapped for a black hole with exactly the same mass, what would happen to Earth's orbit?", a:["Nothing. Earth would keep orbiting the same way","Earth would be pulled in","Earth would fly off into space","Earth would orbit faster and faster"], c:0, why:"Gravity depends on mass and distance. Same mass, same distance, same orbit. It would get very dark and very cold, though."},
  {q:"If light can't escape a black hole, how did astronomers find Cygnus X-1?", a:["Gas falling into it from a companion star gets so hot it glows in X-rays","It blocks out stars behind it in photos","It makes a sound you can hear in space","Someone flew a spacecraft to it"], c:0, why:"Cygnus X-1 pulls gas off a giant blue star next to it. That gas heats up to millions of degrees as it spirals in, and shines in X-rays."},
  {q:"About how far away is Cygnus X-1?", a:["About 7,200 light-years","About 7 light-minutes, like the Sun","About 72 light-years","About 7 billion light-years"], c:0, why:"That's around 68 thousand trillion kilometres. Light leaving it today won't reach Earth until the year 9226 or so."},
  {q:"What happens to time near a black hole?", a:["It runs slower than time far away","It stops everywhere in the universe","It runs backwards","Nothing: time is the same everywhere"], c:0, why:"Strong gravity slows time down. A clock near a black hole would tick slower than one on Earth. The Director knows."},
  {q:"Stephen Hawking worked out that tiny black holes do something surprising. What?", a:["They slowly give off radiation and shrink away","They grow until they swallow their galaxy","They turn back into stars","They become wormholes"], c:0, why:"This glow is called Hawking radiation. The smaller the black hole, the faster it fades. Which is lucky for your desk."},
];
const pickQ=keys=>keys.map(k=>BRIEFING_BANK.find(q=>q.q.includes(k))).filter(Boolean);
const briefing=(intro, questions)=>({title:"Daily Briefing", type:"quiz", xp:60, rpEach:true, need:5, rpRight:10, rpStreak:5, intro, questions});

// A code page: what to add, the code, and Learn It cards.
const codePage=(title, html, code, learns=[], extra="", fade)=>({title, html:()=>`${html}${fade?fadeCode(code,fade):codeBlock(code)}${learns.map(l=>learn(l[0],`<p>${l[1]}</p>`)).join("")}${extra}`});
// A checklist page: every box ticked before Next works.
const checklist=(title, items, lead)=>({title, html:()=>`<p>${lead||"Tick each one. The steps unlock when they're all done."}</p>
  <div class="checks">${items.map((t,i)=>`<label class="chk"><input type="checkbox" data-ck="${i}"> <span>${t}</span></label>`).join("")}</div>`,
  wire:upd=>document.querySelectorAll("[data-ck]").forEach(c=>c.onchange=upd),
  ready:()=>[...document.querySelectorAll("[data-ck]")].every(c=>c.checked)});
const libPage=(name, by)=>({title:"Install the library", html:()=>`<p>A library is code someone else wrote that you can use in your sketch.</p>
  <p class="action">In Arduino IDE, press <kbd>${MOD}</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> to open the Library Manager. Search for <b>${name}</b>${by?` by <b>${by}</b>`:""} and click <b>Install</b>.</p>
  <p class="dim">If it asks about installing other libraries it needs, click <b>Install All</b>.</p>`});
const fieldLine=state=>`<p>Your board still answers <code>FIELD?</code>. Today's state is <b>${state}</b>, so change the answer:</p>${codeBlock(`else if (msg == "FIELD?") {\n  Serial.println("FIELD:${state}");\n}`)}`;
document.head.insertAdjacentHTML("beforeend", `<style>
.checks{display:grid;gap:8px;margin:10px 0}.chk{display:flex;gap:10px;align-items:center;font-size:17px;background:#0f0628;border:1px solid var(--line);border-radius:10px;padding:10px 12px;cursor:pointer}
.chk input{width:22px;height:22px}
.mq{background:#0f0628;border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0}.mq .choices{margin-top:6px}
.pounce{animation:pounce .9s ease-out 1}@keyframes pounce{0%{transform:translate(-60px,20px)}50%{transform:translate(0,-30px)}100%{transform:none}}
.shrink{animation:shrinkit 6s linear infinite}@keyframes shrinkit{from{transform:scale(1)}to{transform:scale(.55)}}
.stillnow{animation:none}
.bshake{animation:glitchy .4s steps(4) 3}
.horizonring{transition:r .5s}
</style>`);
// A small set of multiple-choice questions inside a page. Ready once all are right.
function miniQuiz(qs, onWrong){
  const done=new Set();
  const stage=()=>{ let k=0; while(done.has(k)) k++; return k+1; };
  return {html:()=>acts(qs.map((q,i)=>[q.q,`<div class="mq" id="mq${i}"><div class="choices">${shuffle(q.a.map((a,k)=>[a,k])).map(([a,k])=>`<button data-q="${i}" data-k="${k}">${esc(a)}</button>`).join("")}</div><div class="mqe"></div></div>`])),
    wire:upd=>document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
      const i=+b.dataset.q, k=+b.dataset.k, box=$("#mq"+i);
      if(k===0){ done.add(i); box.querySelectorAll("button").forEach(x=>x.disabled=true); b.classList.add("right"); box.querySelector(".mqe").innerHTML=`<div class="explain"><b style="color:var(--good)">Yes.</b> ${esc(qs[i].why)}</div>`; sfx("ding"); actAt(stage(),box.closest(".acts")); upd(); }
      else { b.classList.add("wrong"); b.disabled=true; box.querySelector(".mqe").innerHTML=`<div class="explain"><b style="color:var(--bad)">Not that one.</b> Try again.</div>`; onWrong&&onWrong(); }
    }), ready:()=>done.size===qs.length};
}
// A self-check stretch: the idea, the starter code, then "I did it".
const stretchLevel=(title, after, from, said, task, code, ach)=>({title:"Stretch: "+title, type:"seq", xp:30, after, ach, doneMsg:"Stretch complete. Nobody asked you to do that. Good.",
  pages:ctx=>[{title, nextLabel:"✓ I did it", html:()=>{ logMsg(ctx.id, from, said);
    return `<p><b>Optional.</b> Nothing depends on this one.</p>${(f=>mailHTML(said,{from:f.name, sub:f.sub}))(senderOf(from))}<p class="action">${task}</p>${code?`<p class="dim">A place to start:</p>${codeBlock(code)}`:""}<p class="dim">No lab check for this one. You'll know when it works. Press the button when you've seen it on your desk.</p>`; }}]});

// ---------- pictures for the story ----------
function boxSVG(){
  return `<svg viewBox="0 0 340 180" class="pic" role="img" aria-label="The opened box: the specimen in foam, two crown clips, a bag of hole plugs, and the manifest">
    <rect width="340" height="180" fill="#070a18"/><path d="M20 60 L170 30 L320 60 L320 170 L20 170 Z" fill="#3a2a18" stroke="#6b4c2a"/>
    <rect x="34" y="70" width="272" height="92" rx="6" fill="#1b1430"/>
    <ellipse cx="96" cy="118" rx="44" ry="30" fill="#251b40"/>
    <path d="M96 88 L108 104 L122 100 L112 118 L124 134 L104 130 L96 148 L88 130 L68 134 L80 118 L70 100 L84 104 Z" fill="#bfefff" stroke="#5ef1ff" stroke-width="2"/>
    <text x="96" y="172" text-anchor="middle" font-size="10" fill="#9aa0c8">specimen</text>
    <circle cx="178" cy="100" r="14" fill="none" stroke="#d9c6ff" stroke-width="4"/><circle cx="178" cy="136" r="14" fill="none" stroke="#d9c6ff" stroke-width="4"/>
    <text x="178" y="166" text-anchor="middle" font-size="10" fill="#9aa0c8">2 crown clips</text>
    <rect x="214" y="80" width="76" height="34" rx="4" fill="#e8eaf6" opacity=".9"/>${Array.from({length:12},(_,i)=>`<circle cx="${222+(i%6)*12}" cy="${90+Math.floor(i/6)*14}" r="4" fill="#9aa0c8"/>`).join("")}
    <text x="252" y="128" text-anchor="middle" font-size="10" fill="#9aa0c8">24 hole plugs</text>
    <g transform="rotate(-8 260 40)"><rect x="210" y="14" width="96" height="52" rx="3" fill="#f4efe1"/><text x="258" y="32" text-anchor="middle" font-size="9" font-weight="800" fill="#222">SHIPPING MANIFEST</text>
    <rect x="220" y="40" width="70" height="4" fill="#bbb"/><rect x="220" y="50" width="56" height="4" fill="#bbb"/></g></svg>`;
}
function baseSVG(percy){
  return `<svg viewBox="0 0 340 170" class="pic" role="img" aria-label="Your containment base, with Percy asleep on top of it and a blanket beside it">
    <rect width="340" height="170" fill="#070a18"/><ellipse cx="150" cy="150" rx="110" ry="14" fill="#1a1236"/>
    <path d="M60 150 Q150 30 240 150 Z" fill="none" stroke="#ff5fd2" stroke-width="5" opacity=".8"/><path d="M90 150 Q150 70 210 150 Z" fill="none" stroke="#a13cff" stroke-width="5" opacity=".8"/>
    <circle cx="150" cy="128" r="16" fill="#e9a0ff" opacity=".7"/>
    ${percy?`<text x="214" y="64" font-size="16" fill="#d9c6ff" font-weight="800">z z z</text>`:""}
    <path d="M250 150 Q270 112 318 120 Q332 136 322 152 Z" fill="#3b6ea8"/><path d="M262 140 Q280 128 300 136" stroke="#2a4f80" stroke-width="3" fill="none"/></svg>`;
}

const TEMP_CODE=`else if (msg.startsWith("TEMP:")) {
  // 1. READ: pull the number out of the message
  int t = msg.substring(5).toInt();
  // 2. DECIDE: which side of the line is it on?
  if (t > -200) {
    // 3. ANSWER: tell the lab
    Serial.println("THAW");
  } else {
    Serial.println("HOLD");
  }
}`;
// =========================================================
//  DAY 2 · SOLID
// =========================================================
Object.assign(LEVELS, {
  "2-1": {title:"Delivery", type:"seq", xp:0, story:true, pages:ctx=>[
    msgPage("The box", `{NAME},

It's here. Somewhere in your kit is a sealed box marked DO NOT OPEN UNTIL DAY 2. It's Day 2.

Open it slowly. Inside is the specimen, a shipping manifest from the observatory, and the last parts for your containment field. The specimen is colder than anything you've ever touched, so don't. Not with bare hands. That's a rule, not a suggestion.

Read the manifest. Then put the specimen on the pedestal, flat side down.`, "", {key:"2-1", next:"I opened the box →"}),
    {title:"What's inside", nextLabel:"It's on the pedestal →", html:()=>`<div class="scene">${boxSVG()}${callie(2,"right:16%;top:6%")}</div>
      <ul><li>The specimen</li><li>2 crown clips (they hold the arcs where they cross)</li><li>24 hole plugs</li><li>The shipping manifest</li></ul>
      <p class="action">Read the manifest. Then put the specimen on the pedestal, flat side down.</p>`},
    {title:"Name the specimen", nextLabel:"Enter the Lab →", html:()=>`${dir("Every specimen gets a name. Pick a thing, a noun, like The Marble or The Comet. You'll be saying it a lot.")}
      <div class="prefixed"><span>The</span><input id="spIn" maxlength="18" autocomplete="off" placeholder="Marble" value="${esc(S.specimen||"")}"></div><div id="spMsg"></div>`,
      wire:upd=>{ const i=$("#spIn"); i.oninput=()=>{ $("#spMsg").innerHTML=""; upd(); };
        i.onblur=()=>{ if(i.value.trim() && !okNoun(i.value)) $("#spMsg").innerHTML=`<div class="hint">${catSVG("cocoa",52)}<div><b>Cocoa Bean</b>Is that a THING? It has to be a thing. Like me. I'm a thing.</div></div>`; }; },
      ready:()=>okNoun($("#spIn")?.value||""),
      onNext:()=>{ const v=$("#spIn").value.trim().replace(/^the\s+/i,""); S.specimen=v.charAt(0).toUpperCase()+v.slice(1); save(); toast("SPECIMEN NAMED", `${esc(SPEC())}`); }},
  ]},
  "2-B": briefing("Before the cage goes up: what do you know about solids and the coldest things there are?",
    pickQ(["What is absolute zero","one giant atom","Why does ice float","Dry ice is the frozen","gives off heat into","coldest natural place"])),
  "2-2": {title:"Build the Cage", type:"seq", xp:80, doneMsg:"The cage is built. Nothing lights yet. That's on purpose.",
    hints:[
      "Cookie lies down across the strand in a perfectly straight line, then looks at you. (Lay the whole strand out straight before you start, so it doesn't tangle.)",
      "Count the lights on each arc before you clip the crown. Four. Always four. The spell fails at three.",
      "Shaw! That arc is in the wrong hole! Outer dome goes on the outside ring, inner dome on the deck. Pets for fixing it.",
      "um the light at the very top is the one that's wrong, there shouldn't be one at the top, the clip goes there, I'm not looking, I'm in bed"],
    pages:()=>{
      const steps=[
        ["Bottom cover off", "Turn the base over and take the bottom cover off. Keep the screws in a cup.", 0],
        ["Strand in", "Feed the strand in from the Uno side, starting with the end that has the plug.", 0],
        ["Outer dome: 6 arcs", "Push 6 arcs into the rim holes. Spread each arc's 4 lights evenly: 2 on each side of the peak, none at the very top.", 6],
        ["Outer crown clip", "Snap the first crown clip on top, where the outer wires cross. It holds them in place.", 6],
        ["Inner dome: 6 arcs", "Push the next 6 arcs into the deck holes. Each one sits in a gap of the outer dome.", 12],
        ["Inner crown clip", "Snap the second crown clip where the inner wires cross.", 12],
        ["The core", "Coil the rest of the strand into the white core cup.", 13],
        ["Hole plugs", "Push a hole plug into every empty hole.", 13],
        ["Specimen in", "Set the specimen on the pedestal, flat side down.", 13],
        ["Bottom cover back on", "Put the bottom cover back and screw it in. Not too tight.", 13]];
      const art=n=>cageSVG({colors:Array.from({length:12},(_,i)=>i<Math.min(n,12)?(i<6?"#5ef1ff":"#a13cff"):"#2a1d5a"), core:n>12?"#3d5a80":"#16234a", labels:false});
      return [
        checklist("Safety first", ["Your board is unplugged","Nothing metal is under the base","Your hands are dry","A grown-up is nearby for the first plug-in"], "This is the first wiring day. Tick each one before you start."),
        ...steps.map(([t,b,n],i)=>({title:`${i+1}. ${t}`, html:()=>`${art(n)}<p class="action">${b}</p>`})),
        {title:"Wire the strand", nextLabel:"The cage is built ✓", html:()=>`${wiringSVG([["GND","white or black"],["5V","red"],["6","data"]])}
          <p class="action">Strand data wire → pin <b>6</b>. Red → <b>5V</b>. White or black → <b>GND</b>.</p><p class="dim">Nothing lights up yet. You haven't told it to.</p>`}];
    }},
  "2-3": {title:"First Light", type:"seq", xp:80, doneMsg:"First light. Lab status: Solid contained.",
    hints:[
      "Cookie stares at the core cup, then at you, then at the core cup. (If the colors look wrong, like orange instead of blue, your strand wants NEO_GRB instead of NEO_RGB.)",
      "If nothing lights at all, the spell never reached the strand. Check the data wire is on pin 6, and that you called field.show().",
      "Only some lights on? ALL_LIGHTS has to match your strand. Count them. I'll wait. Pet me while you count.",
      ["ok here's the whole setup part, put it after Serial.begin, I'm going back to bed", `  field.begin();
  field.setBrightness(MAX_BRIGHT);
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));
  }
  field.show();`]],
    pages:ctx=>[
      libPage("Adafruit NeoPixel"),
      codePage("Add the field", `<p>Add this to the <b>top</b> of your sketch, above <code>setup()</code>:</p>`, `#include <Adafruit_NeoPixel.h>
const int FIELD_PIN  = 6;    // the strand's data wire
const int ARC_LIGHTS = 48;   // 12 arcs × 4 lights
const int ALL_LIGHTS = 86;   // arcs + core. Count yours!
const int MAX_BRIGHT = 30;   // USB can't power more. Keep it low.
Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);`, [], `<p>Then put this <b>inside</b> <code>setup()</code>, after <code>Serial.begin</code>:</p>${codeBlock(`  field.begin();
  field.setBrightness(MAX_BRIGHT);
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));   // icy blue
  }
  field.show();`)}${learn("for loops",`<p>A for loop is a countdown that counts up. Start at 48, stop before 86, add 1 each time. Every light from the first core light to the last gets the same color.</p>`)}
  ${learn("Why so dim?",`<p>MAX_BRIGHT is 30 out of 255. USB can't power the whole strand at full white, so the code keeps it low.</p>`)}`),
      {title:"Answer Cygnus Lab", html:()=>`<p>Cygnus Lab needs to know what state your field is holding. Add one more command to your loop, right after the PING part:</p>${codeBlock(`else if (msg == "FIELD?") {
  Serial.println("FIELD:SOLID");
}`)}<p class="dim">Upload. Then come back and click Link board to Cygnus Lab.</p>`},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:SOLID", label:"❄ Ask for the field", ok:"Field reading: SOLID.", then:c=>lookAtDesk(c,"Look at your desk.","✨ It's glowing","It's not")})]},
  "2-4": {title:"BOSS: The Thaw", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"thaw", ms:500, lives:3, family:/^(THAW|HOLD)$/,
    enemy:"The Thaw", winWord:"FROZEN SOLID", loseWord:"IT'S MELTING.",
    brief:"{SPEC} is trying to thaw. Its core sits at −240 °C, and it has to stay colder than −200, or the field goes soft.\n\nFrom tonight Cygnus Lab reads its temperature over and over, and your board has to decide every time: hold, or raise the alarm. That's a new kind of code. Your board looks at a number and picks an answer on its own.\n\nNext page: how to write that. Then the rules. Then we see if it holds.\n\nP.S. The lab thermometer came from the lowest bidder. It will believe anything you tell it. You shouldn't.",
    rules:["Cygnus Lab sends TEMP: and a number, like <code>TEMP:-231</code>.","Warmer than −200: answer <code>THAW</code>. −200 or colder: answer <code>HOLD</code>.","20 readings. Half a second each.","3 wrong answers and it melts early. No progress lost."],
    briefExtra:()=>({gate:"Try one reading first", html:`<div class="tryit"><span class="gl">🌡️ LAB THERMOMETER · TRY IT</span> <span class="fine">(budget model)</span>
      <p style="margin:6px 0">Type a temperature. The lab shows what your board should answer.</p>
      <div class="row"><input id="thIn" style="width:7em" placeholder="−199" autocomplete="off"><span>°C</span><button class="small" id="thGo">Read</button></div><div id="thOut"></div></div>`,
      wire:unlock=>{ const go=()=>{ const v=parseFloat($("#thIn").value.replace("−","-")); if(isNaN(v)) return; unlock();
        if(S.glitches&&S.glitches.g1&&v<-273.15){ $("#thOut").innerHTML=`<div class="status good">${v} °C ✗ REJECTED. Colder than absolute zero. Patch working.</div>`; return; }
        const a=v>-200?"THAW":"HOLD";
        $("#thOut").innerHTML=`<div class="status good">${v} °C → your board answers <code>${a}</code> ${v>-200?"(warmer than −200)":"(−200 or colder)"}</div>`;
        if(v<-273.15) setTimeout(()=>{ const d=document.createElement("div"); $("#thOut")?.appendChild(d); glitchFound("g1", d); }, 700); };
        $("#thGo").onclick=go; $("#thIn").onkeydown=e=>{ if(e.key==="Enter") go(); }; }}),
    rounds:()=>[-251,-238,-226,-219,-211,-204,-201,-200,-199,-196,-203,-188,-207,-200,-174,-199,-215,-160,-201,-142].map(t=>({send:["TEMP:"+t], expect:[t>-200?"THAW":"HOLD"], t})),
    onRound:(R,r,st)=>{ st.t=R.t; },
    vis:st=>gauge((st.t||-240)+273, 140, 73, `${st.t||"−240"} °C`),
    loseLearn:learn("toInt()",`<p>The lab sends words. <code>toInt()</code> turns the number part into a real number your code can compare.</p>${codeBlock(TEMP_CODE)}`),
    emotes:"Percy does a slow victory lap around the base. Cocoa Bean headbutts the screen. Callie's tail waves from under the blanket. Cookie refuses.",
    hints:[
      "Cookie puts one paw on the ice-cold side of the desk and one on the warm side. (Above the line is THAW, below is HOLD.)",
      "Numbers in a message are still letters until you transform them. The transformation spell is toInt().",
      "SHAW! −199 is warmer than −200! Minus numbers go backwards! Pets!",
      ["here's the whole thing, it goes with your other else ifs", TEMP_CODE]]},
  "2-S": stretchLevel("Breathing Core", "2-3", "FROM · PERCY · HEAD OF DEFENSE", "A frozen thing should still breathe. Slowly. Like me, when I'm asleep, which is now.",
    "Make the core glow brighter and dimmer, over and over, without delay().", `int glow = (millis() / 20) % 200;          // 0 up to 199, then again
if (glow > 100) glow = 200 - glow;          // up, then back down
// paint the core with field.Color(0, glow, glow * 2) and show()
// (only when glow changes!)`),
});
const okNoun=v=>{ v=v.trim().replace(/^the\s+/i,""); return v.length>=2 && /^[A-Za-z][A-Za-z' -]*$/.test(v) && !/ly$/i.test(v); };

// =========================================================
//  DAY 3 · LIQUID
// =========================================================
const RIPPLE_CODE=`int lastStep = -1;
unsigned long labTalking = 0;           // when Cygnus Lab last sent a message

// inside the "if (Serial.available() > 0)" part, first line:
  labTalking = millis();

// inside loop():
  int step = (millis() / 150) % 4;      // 0,1,2,3,0,1,2,3...
  bool quiet = millis() - labTalking > 20;   // the quiet rule
  if (step != lastStep && quiet) {      // only redraw when it changes
    for (int arc = 0; arc < 6; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == step) field.setPixelColor(i, field.Color(0, 140, 255));
        else           field.setPixelColor(i, field.Color(0, 15, 50));
      }
    }
    field.show();
    lastStep = step;
  }`;
const LEAK_CODE=`else if (msg.startsWith("LEAK:")) {
  // 1. READ: which arc? The lab counts from 1
  int n = msg.substring(5).toInt();
  // 2. DO: light that arc red. Your code counts from 0
  int arc = n - 1;
  for (int k = 0; k < 4; k++) {
    field.setPixelColor(arc * 4 + k, field.Color(255, 0, 0));
  }
  field.show();
  // 3. ANSWER: the same number back
  Serial.println("SEALED:" + String(n));
}`;
// A little animated preview of the cage (outer ripple, inner counter-spin, crackle…).
function cagePreview(holder, kind){
  let t=0; const el=$(holder); if(!el) return;
  const iv=setInterval(()=>{ if(!document.body.contains(el)) return clearInterval(iv); t++;
    const col=Array.from({length:12},(_,i)=>{
      if(kind==="ripple") return i<6 ? ((t+i)%4===0?"#4aa8ff":"#13305a") : "#2a1d5a";
      if(kind==="spin") return i<6 ? ((t+i)%4===0?"#4aa8ff":"#13305a") : ((t-i+40)%4===0?"#a13cff":"#2a1050");
      if(kind==="crackle") return Math.random()<.3?"#ffd6ff":"#3a0a5a";
      if(kind==="pulse") { const s=t%3; return (s===0&&i<6)||(s===1&&i>=6)?"#ffffff":"#1a1236"; }
      if(kind==="horizon") { const ORB=[1,7,2,8,3,9,4,10,5,11,6,12]; const p=t%12; return i+1===ORB[p]?"#ffffff":i+1===ORB[(p+11)%12]?"#3c1460":"#0a0618"; }
      return "#2a1d5a"; });
    const core= kind==="pulse"&&t%3===2 ? "#ffffff" : kind==="horizon" ? "#000" : "#3d5a80";
    el.innerHTML=cageSVG({colors:col, core, labels:false, ring:kind==="horizon"?44:0});
  }, kind==="crackle"?120:kind==="horizon"?110:300);
  cleanup.push(()=>clearInterval(iv));
}
Object.assign(LEVELS, {
  "3-1": {title:"Meltdown", type:"seq", xp:0, story:true, noDots:true, pages:()=>[
    msgPage("3:40 a.m.", `{NAME}, wake up. Something happened in the night.

{SPEC} melted. On the outside it still looks the same. On the inside, its particles broke loose from the places they were locked into. They slide past each other now. That's what a liquid is.

A still field can't hold something that moves. Today your outer dome comes online, and it ripples, like water does.

Keep an eye on the particle counter today. Whatever happens, it should never count less than nothing.

Your crew has been... supervising. Cookie hasn't left the core cup since you went to bed.`, `<div class="row">${stateArt("liquid")}</div>`, {key:"3-1", pre:`<div class="printout" style="animation:none">02:14  CORE −181 °C\n03:40  CORE −12 °C\n03:41  STATE: LIQUID</div>`, loc:"Location: unkn0wn", next:"Enter the Lab →"})]},
  "3-B": briefing("A liquid keeps its volume but not its shape. Today's briefing is about liquids.",
    pickQ(["While ice melts","Why does sweating","church windows","Very pure water","surface of Mars","Which metal is a liquid"])),
  "3-2": {title:"Arc Map", type:"seq", xp:60, doneMsg:"Arc map learned. You know which light is which.",
    hints:[
      "Cookie sits on arc 1 and counts nothing. (Counting starts at 0, not 1.)",
      "Arc number times four, plus the position. But the arc's number is one less than its name. The spell is old and strange.",
      "Arc 1 is number 0! Computers start at zero! Weird, but they do!",
      ["ok this lights arc 1 green, put it in setup() after the core, then field.show()", `for (int k = 0; k < 4; k++) {
  field.setPixelColor(0 * 4 + k, field.Color(0, 255, 80));   // arc 1 = number 0
}
field.show();`]],
    pages:()=>{ const mq=miniQuiz([
        {q:"Which light is the very first light of arc 1?", a:["0","1","4","3"], why:"Arc 1 is number 0, position 0: 0 × 4 + 0 = 0."},
        {q:"Which light is the top of arc 5? (The top is position 3.)", a:["19","23","20","15"], why:"Arc 5 is number 4: 4 × 4 + 3 = 19."},
        {q:"Arc 7 is the first arc of the inner dome. What's its first light?", a:["24","28","7","21"], why:"Arc 7 is number 6: 6 × 4 + 0 = 24. The inner dome is lights 24 to 47."},
        {q:"Light 14 belongs to which arc?", a:["Arc 4","Arc 3","Arc 14","Arc 5"], why:"14 ÷ 4 is 3, with 2 left over. Number 3 is arc 4, and it's position 2 on that arc."}], ()=>openHints("3-2"));
      return [
        {title:"Which light is which?", html:()=>`<p>Your strand is one long line of lights. Your board only knows them by number, starting at <b>0</b>. Tap an arc to see its numbers.</p>
          <div id="amap">${cageSVG({pick:true})}</div><div class="status" id="ainfo">Tap an arc.</div>
          ${learn("The arc rule",`<p><b>light = arc number × 4 + position</b></p><p>Arcs are numbered from 0 in code, so arc 1 is number 0, and arc 4 is number 3. Position 0 is the bottom light, 3 is the top. Arc 4, position 2 is light 3 × 4 + 2 = <b>14</b>.</p>`)}`,
          wire:()=>{ document.querySelectorAll("#amap [data-arc]").forEach(p=>p.onclick=()=>{ const a=+p.dataset.arc, n=a-1;
            document.querySelectorAll("#amap [data-arc]").forEach(q=>q.setAttribute("stroke", q===p?"#b2f16a":"#2a1d5a"));
            $("#ainfo").textContent=`Arc ${a} · number ${n} in code · ${a<=6?"outer":"inner"} dome\nLights ${n*4}, ${n*4+1}, ${n*4+2}, ${n*4+3}  (bottom to top)`; sfx("ding"); }); }},
        {title:"Quick check", html:mq.html, wire:mq.wire, ready:mq.ready},
        {title:"Prove it on your desk", nextLabel:"✓ Arc 1 is green", html:()=>`<p class="action">Light arc 1 green on your real cage. Put this in <code>setup()</code>, after the core:</p>${codeBlock(`for (int k = 0; k < 4; k++) {
  field.setPixelColor(0 * 4 + k, field.Color(0, 255, 80));   // arc 1 = number 0
}
field.show();`)}<p>Upload, then look. Is it arc 1, on the outer dome, right next to the Uno side?</p>`}];
    }},
  "3-3": {title:"Ripple", type:"seq", xp:100, doneMsg:"The outer dome ripples, and your board still answers every time.",
    hints:[
      "Cookie watches the ripple go round and round, then falls asleep. (It's supposed to loop. Good.)",
      "If PINGs start failing, you're redrawing too often. Only call show() when step changes.",
      "Two for loops, one inside the other! Outside picks the arc, inside picks the light! Shaw!",
      ["the whole ripple. the green arc 1 from before can go now, the ripple paints over it anyway", RIPPLE_CODE]],
    pages:ctx=>[
      {title:"Make it ripple", html:()=>`<p>One bright light runs up every outer arc together, over and over, like a ripple. No <code>delay()</code> allowed. The Signal Storm taught you why.</p>
        <div class="row" style="align-items:flex-start"><div id="rprev" style="width:200px"></div>
        <div class="glitchbox" style="flex:1;min-width:200px"><span class="gl">PARTICLES ESCAPING THE FIELD</span><div class="row"><button class="small" id="pcm">−</button><b id="pcn" style="font:800 22px var(--mono)">${S.glitches&&S.glitches.g2?0:3}</b><button class="small" id="pcp">+</button></div><div id="pcg"></div></div></div>
        ${codeBlock(RIPPLE_CODE)}
        ${learn("% (remainder)",`<p><code>%</code> gives what's left over after dividing. Anything % 4 is always 0, 1, 2 or 3, so it loops forever.</p>`)}
        ${learn("Only redraw when something changes",`<p>While <code>field.show()</code> is talking to the lights, your board can't read messages from Cygnus Lab. Redraw only when the picture changes, and it'll never miss a message.</p>`)}`,
        wire:()=>{ cagePreview("#rprev","ripple"); let n=+$("#pcn").textContent;
          $("#pcp").onclick=()=>{ n++; $("#pcn").textContent=n; };
          $("#pcm").onclick=()=>{ if(S.glitches&&S.glitches.g2){ if(n>0) n--; $("#pcn").textContent=n; return; }
            n--; $("#pcn").textContent=n; if(n<0 && !$("#pcg").innerHTML) glitchFound("g2", $("#pcg")); }; }},
      {title:"The quiet rule", html:()=>`${learn("The quiet rule",`<p>Pilots and air traffic control never talk over each other. Before a pilot speaks, they wait for the radio to be clear.</p><p>The lab does the same: it sends one blank space first, like clearing its throat, and your board waits until Cygnus Lab has been silent for 20 ms before it redraws.</p><p><b>New word: buffer.</b> Your board's tiny inbox for letters that arrive while it's busy. It only holds a couple at a time while the lights are being drawn.</p>`)}
        <p>That's what <code>labTalking</code> and <code>quiet</code> do in your ripple.</p>${fieldLine("LIQUID")}`},
      pingCheck(ctx, {intro:`<p>Upload, link board to Cygnus Lab, and leave the ripple running. Cygnus Lab will ping it 10 times.</p>`})]},
  "3-4": {title:"BOSS: The Leak", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"leak", ms:600, lives:3, family:/^SEALED:\d+$/,
    enemy:"The Leak", winWord:"SEALED", loseWord:"IT'S LEAKING.",
    brief:"Liquids find gaps. {SPEC} is pushing against the outer dome, and every time it tries a different spot.\n\nWhen it finds a weak arc, your board has to seal it fast and tell Cygnus Lab exactly which one it sealed. Drips don't wait.\n\nNext page: how your board puts a number into a message. Then the rules.",
    rules:["Cygnus Lab sends <code>LEAK:4</code>. Light arc 4 red and answer <code>SEALED:4</code>.","15 leaks. Later ones come two at a time.","600 ms each.","3 misses and it gets out. No progress lost."],
    rounds:()=>{ const R=[]; for(let i=0;i<7;i++){ const a=rnd(1,6); R.push({send:["LEAK:"+a], expect:["SEALED:"+a], arcs:[a]}); }
      for(let i=0;i<4;i++){ const a=rnd(1,6); let b=rnd(1,6); while(b===a) b=rnd(1,6); R.push({send:["LEAK:"+a,"LEAK:"+b], expect:["SEALED:"+a,"SEALED:"+b], arcs:[a,b], ms:850, gap:200}); }
      return R; },
    onRound:(R,r,st)=>{ st.arcs=R.arcs; },
    vis:st=>`<div class="scene" style="max-width:300px;margin:auto">${cageSVG({colors:Array.from({length:12},(_,i)=>i>=6?"#2a1050":(st.arcs||[]).includes(i+1)?"#ff3b3b":"#13305a")})}${callie(3,"left:61%;top:62%")}</div>`,
    loseLearn:learn("Off by one",`<p>The lab counts arcs from 1. Your code counts from 0. So <code>LEAK:4</code> is number 3 in your code.</p>${codeBlock(LEAK_CODE)}`),
    emotes:"Percy chases the last red light around the dome. Cocoa Bean yells \"SEALED!\" at nobody. Callie: \"amaze, amaze, amaze\" (muffled). Cookie refuses.",
    hints:[
      "Cookie puts a paw on the wrong arc, then moves it one arc over. (Off by one: Cygnus Lab says arc 4, your code calls it 3.)",
      "String(n) turns a number back into letters, so you can glue it onto SEALED:.",
      "If the red goes away too fast, it's your ripple painting over it. That's fine! The lab only checks your answer!",
      ["the whole block, it goes with the other else ifs", LEAK_CODE]]},
  "3-S": stretchLevel("Rainbow Ripple", "3-3", "FROM · COCOA BEAN · LAB MANAGER", "Every arc is the same blue. Boring. I want a different color on every arc. I want a party.",
    "Give each outer arc its own color in the ripple.", `uint32_t colors[] = {
  field.Color(255, 0, 0),   field.Color(255, 120, 0), field.Color(255, 255, 0),
  field.Color(0, 255, 80),  field.Color(0, 140, 255), field.Color(160, 60, 255)
};
// in the ripple: the bright light uses colors[arc] instead of blue`),
});

// =========================================================
//  DAY 4 · GAS
// =========================================================
const SPIN_CODE=`// add inside the "if (step != lastStep ...)" block, after the outer dome:
    for (int arc = 6; arc < 12; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == 3 - step) field.setPixelColor(i, field.Color(160, 60, 255));
        else               field.setPixelColor(i, field.Color(25, 5, 45));
      }
    }`;
const SAY_CODE=`else if (msg.startsWith("SAY:")) {
  // 1. READ: everything after SAY:
  String words = msg.substring(4);
  // 2. SPLIT: find the |
  int bar = words.indexOf('|');
  // 3. SHOW: line 1, then line 2
  screen.clear();
  screen.print(words.substring(0, bar));
  screen.setCursor(0, 1);
  screen.print(words.substring(bar + 1));
}`;
const PRESSURE_CODE=`else if (msg.startsWith("PRESSURE:")) {
  // 1. READ: the pressure number
  int p = msg.substring(9).toInt();
  // 2. DECIDE: smallest limit first
  int level;
  if (p < 30)      level = 1;
  else if (p < 60) level = 2;
  else if (p < 85) level = 3;
  else             level = 4;
  // 3. SHOW and ANSWER
  screen.setCursor(0, 1);
  screen.print("FIELD LEVEL " + String(level));
  Serial.println("LEVEL:" + String(level));
}`;
const blankPressure=PRESSURE_CODE.replace(/  if \(p < 30\)[\s\S]*?level = 4;/, "  // ???  four lines: under 30 → 1, under 60 → 2, under 85 → 3, else 4");
Object.assign(LEVELS, {
  "4-1": {title:"Pressure", type:"seq", xp:0, story:true, noDots:true, pages:()=>[
    msgPage("Don't open the lid", `Don't open the lid yet, {NAME}.

{SPEC} boiled overnight. It's a gas now. Its particles have stopped sliding past each other and started flying apart, fast, in every direction. A gas fills whatever space it's given, and the hotter it gets, the harder it pushes.

Today the inner dome comes online and spins against the outer one. Two layers moving opposite ways are much harder to slip through than one.

You'll also get a screen, so the field can tell you what it's doing.

One more thing. The pressure is going to spike today, and it's going to feel like the field can't take it. It can. Trust me. I've done this before.

...I mean I've seen it done.`, `<div class="row">${stateArt("gas")}</div>`, {key:"4-1", pre:`<div class="printout" style="animation:none">PRESSURE ▲▲▲\nLID SEAL: HOLDING\nSTATE: GAS</div>`, next:"Enter the Lab →"})]},
  "4-B": briefing("A gas has no fixed shape and no fixed size. It pushes on everything. Today's briefing is about gases and pressure.",
    pickQ(["Mount Everest","balloon in the freezer","5 times normal air pressure","squeeze a lot of gas","frost forms","Heat and squeeze carbon dioxide"])),
  "4-2": {title:"Counter-Spin", type:"seq", xp:80, doneMsg:"Two domes, spinning opposite ways. Lab status: Gas contained.",
    hints:[
      "Cookie walks clockwise around the base, then counterclockwise, then lies down.",
      "Same spell, cast backwards. Where the outer dome says step, the inner dome says three minus step.",
      "Inner dome starts at arc 7, which is number 6! Zero! Again! Pets!",
      ["the inner dome, ok, it goes right after the outer dome's loops, before field.show(). I left one bit as ____. it counts 3, 2, 1, 0 while step counts 0, 1, 2, 3. you can do that", SPIN_CODE.replace("3 - step","____")]],
    pages:ctx=>[
      {title:"Spin the inner dome", html:()=>`<p>The inner dome (arcs 7 to 12, lights 24 to 47) runs the same ripple, but backwards: top to bottom while the outer dome goes bottom to top. Violet instead of blue.</p>
        <div id="sprev" style="max-width:220px;margin:auto"></div>${fadeCode(SPIN_CODE,{blank:"3 - step", ok:["3 - step"], hint:"It should count 3, 2, 1, 0 while step counts 0, 1, 2, 3."})}
        ${learn("3 − step",`<p>When <code>step</code> counts 0, 1, 2, 3, then <code>3 - step</code> counts 3, 2, 1, 0. Same loop, other direction.</p>`)}${fieldLine("GAS")}`,
        wire:()=>cagePreview("#sprev","spin")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:GAS", label:"💨 Ask for the field", ok:"Field reading: GAS.", then:c=>lookAtDesk(c,"Look at your desk. Are both domes moving, opposite ways?","🌀 Both domes spinning")})]},
  "4-3": {title:"Status Screen", type:"seq", xp:100, doneMsg:"The lab can write on your screen now.",
    hints:[
      "Cookie sits in front of the blank screen and blinks very slowly. (Screen lit but no letters? Turn the little screw on the back to change the contrast.)",
      "If nothing shows at all, your screen may answer to a different address. Try 0x3F instead of 0x27.",
      "indexOf finds where the | is! Everything before it is line 1, everything after is line 2! SHAW!",
      ["the SAY part, it goes with the other else ifs. the ____ is where the | is. which String thing finds stuff?", SAY_CODE.replace("words.indexOf('|')","____")]],
    pages:ctx=>[
      checklist("Safety first", ["Your board is unplugged","I can see the 4 pins on the back of the screen: GND, VCC, SDA, SCL"]),
      {title:"Wire the screen", html:()=>`${wiringSVG([["GND","screen GND"],["5V","screen VCC"],["A4","screen SDA"],["A5","screen SCL"],["6","strand"]])}
        <p class="action">Screen <b>GND</b> → GND. <b>VCC</b> → 5V. <b>SDA</b> → A4. <b>SCL</b> → A5.</p><p>Slide the screen into the window on the base.</p>`},
      libPage("LiquidCrystal I2C", "Frank de Brabander"),
      codePage("Say something", `<p>At the top of your sketch:</p>`, `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C screen(0x27, 16, 2);   // 16 letters, 2 lines`, [], `<p>Inside <code>setup()</code>:</p>${codeBlock(`  screen.init();
  screen.backlight();
  screen.print("STATE: GAS");
  screen.setCursor(0, 1);                // column 0, line 2
  screen.print("FIELD LEVEL 1");`)}`),
      codePage("Let Cygnus Lab write on your screen", `<p>A new command: <code>SAY:HELLO|MORGAN</code> puts HELLO on line 1 and MORGAN on line 2. Split the message at the <code>|</code> with <code>indexOf()</code>.</p>`, SAY_CODE,
        [["indexOf()","<code>indexOf('|')</code> tells you where the | is. <code>substring(0, bar)</code> is everything before it, <code>substring(bar + 1)</code> is everything after."]], "", {blank:"words.indexOf('|')", ok:["words.indexOf('|')",'words.indexOf("|")'], hint:"Which String tool finds where the | is? Use it on words."}),
      sayCheck(ctx)]},
  "4-4": {title:"BOSS: Pressure Spike", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"pressure", ms:600, lives:3, family:/^LEVEL:\d+$/,
    enemy:"Pressure", winWord:"PRESSURE STABLE", loseWord:"IT BURST.", winSay:["PRESSURE","STABLE"],
    pre:()=>{ setTimeout(()=>sfx("miss"),400); return `<div class="scene" style="text-align:center"><div class="pounce" style="display:inline-block">${catSVG("percy",70)}</div>
      <p style="margin:4px 0">Percy has been chasing the gas flickers on the inner dome all morning. He pounces. ${esc(SPEC())} hisses. The pressure gauge leaps.</p></div>`; },
    brief:`Percy. Of course it was Percy.

The pressure is climbing, and not in a straight line. Some readings are small, some are huge, and the field needs a different strength for each. Two choices aren't enough any more. Your board needs four.

Next page: how to write that. Then the rules.

P.S. Don't crank the sensor speed. The monitor panics if you talk to it too fast. Ask me how I know.`,
    rules:["Cygnus Lab sends <code>PRESSURE:47</code>.","Under 30 → <code>LEVEL:1</code>. Under 60 → <code>LEVEL:2</code>. Under 85 → <code>LEVEL:3</code>. Higher → <code>LEVEL:4</code>.","Show the level on your screen too.","20 readings, 600 ms each. 3 wrong and it bursts."],
    briefExtra:()=>({gate:"Try one reading first", html:`<div class="tryit"><span class="gl">📟 PRESSURE MONITOR · TRY IT</span>
      <p style="margin:6px 0">Type a pressure. The lab shows the level your board should answer.</p>
      <div class="row"><input id="prIn" style="width:6em" placeholder="47" autocomplete="off"><button class="small" id="prGo">Read</button></div><div id="prOut"></div>
      <div class="row" style="margin-top:10px"><span class="fine">Sensor speed</span><input id="spdIn" style="width:6em" value="10" autocomplete="off"><span class="fine">readings a second</span><button class="small" id="spdGo">Set</button></div><div id="spdOut"></div></div>`,
      wire:unlock=>{ const pr=()=>{ const v=parseFloat($("#prIn").value); if(isNaN(v)) return; unlock();
          const lv=v<30?1:v<60?2:v<85?3:4; $("#prOut").innerHTML=`<div class="status good">PRESSURE:${v} → your board answers <code>LEVEL:${lv}</code></div>`; };
        $("#prGo").onclick=pr; $("#prIn").onkeydown=e=>{ if(e.key==="Enter") pr(); };
        $("#spdGo").onclick=()=>{ const v=+$("#spdIn").value; if(!(v>0)) return; const out=$("#spdOut");
        if(S.glitches&&S.glitches.g3){ out.innerHTML=`<div class="status good">Speed limit active. The line stays clear at any setting.</div>`; return; }
        if(v<500){ out.innerHTML=`<div class="status good">${v} readings a second. The line is clear.</div>`; return; }
        out.innerHTML=`<div class="flood" id="fl"></div>`; let n=0; const iv=setInterval(()=>{ const f=$("#fl"); if(!f) return clearInterval(iv); n++;
          f.textContent=Array.from({length:8},(_,k)=>`PRESSURE:${(n*7+k*13)%100}  PRESSURE:${(n*11+k)%100}  PRESSURE:${(n+k*29)%100}`).join("\n");
          if(n>14){ clearInterval(iv); f.style.color="#ff3b3b"; f.insertAdjacentHTML("afterend",`<div id="g3b"></div>`); glitchFound("g3",$("#g3b")); } }, 60);
        cleanup.push(()=>clearInterval(iv)); }; }}),
    rounds:()=>[12,25,31,28,47,59,60,44,72,84,85,63,90,29,86,99,58,30,84,100].map(p=>({send:["PRESSURE:"+p], expect:["LEVEL:"+(p<30?1:p<60?2:p<85?3:4)], p})),
    onRound:(R,r,st)=>{ st.p=R.p; },
    vis:st=>`<div class="scene" style="max-width:420px">${gauge(st.p||10,100,85,"PRESSURE "+(st.p||10))}${callie(4,"left:46%;top:2px;transform:scale(.7)")}</div>`,
    loseLearn:n=>learn("else if chains",`<p>Your board checks from the top and stops at the first one that's true. Put the smallest number first.</p>${n>=3?codeBlock(PRESSURE_CODE):`<pre class="code">${esc(blankPressure)}</pre><p class="dim">The whole thing shows here after 3 losses.</p>`}`),
    emotes:"Percy pretends the pounce was the plan all along. Cocoa Bean flops on the gauge. Callie peeks out, sees Percy, goes back in. Cookie refuses.",
    hints:[
      "Cookie stacks himself on the lowest step of the cat tree and won't go higher. (Check the smallest number first.)",
      "I did NOT start this. Anyway: else if, else if, else. The last else catches everything that's left.",
      "Your screen still says LEVEL 4 when it drops? Print a space after the number to wipe the old one! Pets!",
      ["ok here it is but I hid the important part, you can do the staircase, it's four lines, smallest first", blankPressure]]},
  "4-S": stretchLevel("Lab Clock", "4-3", "FROM · COOKIE · CHIEF SCIENTIST", "Cookie sits in front of the screen and stares at the bottom line for a long time. He wants to know how long the field has been running.",
    "Make the bottom line of your screen count the seconds since the board turned on. Update it only when the number changes.", `unsigned long lastSecond = 0;
// inside loop():
  if (millis() / 1000 != lastSecond) {
    lastSecond = millis() / 1000;
    screen.setCursor(0, 1);
    screen.print("UP " + String(lastSecond) + "s   ");
  }`),
});

// =========================================================
//  DAY 5 · PLASMA
// =========================================================
const CRACKLE_CODE=`unsigned long lastCrackle = 0;

// inside loop(), when the field is in plasma mode:
  if (millis() - lastCrackle >= 60) {
    lastCrackle = millis();
    for (int i = 0; i < ARC_LIGHTS; i++) {
      field.setPixelColor(i, field.Color(30, 0, 50));
    }
    for (int n = 0; n < 6; n++) {
      int i = random(ARC_LIGHTS);          // a random light from 0 to 47
      field.setPixelColor(i, field.Color(255, random(80, 200), 255));
    }
    field.show();
  }`;
const SWITCH_CODE=`const int TOUCH_PIN = 2;
const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA"};
int mode = 3;                // start in plasma
bool wasTouched = false;

// inside setup():
  pinMode(TOUCH_PIN, INPUT);

// inside loop():
  bool touched = digitalRead(TOUCH_PIN) == HIGH;
  if (touched && !wasTouched) {           // only the moment you touch
    mode = (mode + 1) % 4;
    screen.setCursor(0, 0);
    screen.print("STATE: ");
    screen.print(STATES[mode]);
    screen.print("   ");
    Serial.println("MODE:" + String(STATES[mode]));
  }
  wasTouched = touched;`;
const FLARE_CODE=`unsigned long flareUntil[12];     // when each arc's flare ends (at the top)

else if (msg.startsWith("FLARE:")) {
  // 1. READ: an arc number, or ALL
  String what = msg.substring(6);
  // 2. DECIDE: start one timer, or all twelve
  if (what == "ALL") {
    for (int a = 0; a < 12; a++) flareUntil[a] = millis() + 300;
  } else {
    flareUntil[what.toInt() - 1] = millis() + 300;
  }
  // 3. ANSWER
  Serial.println("SHIELD:" + what);
}

// in loop(), after the crackle: paint every arc that's still flaring
  for (int a = 0; a < 12; a++) {
    if (millis() < flareUntil[a]) {
      for (int k = 0; k < 4; k++) field.setPixelColor(a * 4 + k, field.Color(255, 255, 255));
    }
  }`;
const blankFlare=FLARE_CODE.replace("    flareUntil[what.toInt() - 1] = millis() + 300;","    // ???  start the timer for this one arc");
Object.assign(LEVELS, {
  "5-1": {title:"Fourth State", type:"seq", xp:0, story:true, noDots:true, pages:()=>[
    msgPage("Overnight", `{NAME},

It happened. {SPEC} is plasma. Its atoms got so hot that their electrons tore loose, and now there are charged particles everywhere. That's why plasma glows, and why it carries electricity.

Nothing solid can touch plasma. The hottest plasma on Earth is held inside fusion reactors with magnetic fields, because no wall would survive. Your field is doing the same job.

Small problem. Percy found the warmest spot in the lab, which is your base, and he's asleep on it. We tried to move him. We're working around him now.`,
      `<div class="scene" style="max-width:360px">${baseSVG(true)}<div style="position:absolute;left:44%;top:14%">${catSVG("percy",56)}</div>${callie(5,"left:83%;top:60%;transform:scale(.6)")}</div>`, {key:"5-1", next:"Enter the Lab →"})]},
  "5-B": briefing("Plasma is the most common state of matter in the universe. Today's briefing is about plasma.",
    pickQ(["Plasma carries electricity","Sun's core","NOT plasma","heated into plasma","northern lights","neon sign","Fusion reactors","lightning bolt"])),
  "5-2": {title:"Crackle", type:"seq", xp:100, doneMsg:"It crackles. Lab status: Plasma contained.",
    hints:[
      "Cookie bats at one light, which goes out, then another one, which goes out.",
      "...random of forty-eight... zero to forty-seven... never forty-eight... (Percy is asleep. He is still helping.)",
      "Too slow? Make 60 smaller! Too blinky? Make it bigger! Pets either way!",
      ["the crackle. it goes in loop() instead of the ripple for now. tomorrow you can switch between them. ____ picks a random light. 0 to 47. you know the word", CRACKLE_CODE.replace("random(ARC_LIGHTS)","____")]],
    pages:ctx=>[
      {title:"Crackle", html:()=>`<p>Plasma doesn't ripple. It crackles. Every 60 ms, all 48 arc lights drop to a dim violet, and 6 random ones flash bright pink-white.</p>
        <div id="cprev" style="max-width:220px;margin:auto"></div>${fadeCode(CRACKLE_CODE,{blank:"random(ARC_LIGHTS)", ok:["random(ARC_LIGHTS)","random(48)"], hint:"Pick a random light from 0 to 47. Which tool picks random numbers?"})}
        ${learn("random()",`<p><code>random(48)</code> picks a whole number from 0 to 47. Every crackle is different, and it never repeats exactly.</p>`)}${fieldLine("PLASMA")}`,
        wire:()=>cagePreview("#cprev","crackle")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:PLASMA", label:"⚡ Ask for the field", ok:"Field reading: PLASMA.", then:c=>lookAtDesk(c,"Look at your desk. Is it crackling?","⚡ It's crackling")})]},
  "5-3": {title:"State Switch", type:"seq", xp:120, doneMsg:"One tap, one state. All four.",
    hints:[
      "Cookie taps the pad once. Just once. Then looks at the screen. (One tap should be one step.)",
      "...wasTouched... remember the last moment... (Percy is still asleep. On the pad.)",
      "Screen shows PLASMAD? Leftover letters! Print spaces after the name! SHAW!",
      ["the whole switch. and change your FIELD? answer to \"FIELD:\" + String(STATES[mode]) so Cygnus Lab knows which one. ____ is the moment you touch: touched now AND not touched before", SWITCH_CODE.replace("touched && !wasTouched","____")]],
    pages:ctx=>[
      {title:"Wire the touch pad", html:()=>`${wiringSVG([["GND","pad GND"],["5V","pad VCC"],["2","pad SIG"],["A4","screen"],["A5","screen"],["6","strand"]])}
        <p class="action"><b>Unplug the USB cable first.</b> Then: touch pad <b>VCC</b> → 5V. <b>GND</b> → GND. <b>SIG</b> → pin 2.</p><p>It fits in the slot on the base, under Percy, who does not move.</p>`},
      codePage("Switch states", `<p>Each tap switches the field to the next state: SOLID → LIQUID → GAS → PLASMA → SOLID. The screen shows the name.</p>`, SWITCH_CODE,
        [["arrays","An array is a numbered list. <code>STATES[0]</code> is SOLID, <code>STATES[3]</code> is PLASMA. Your strand is an array too: one long list of lights."],
         ["The moment of touching","If you only check \"is it touched?\", one tap counts hundreds of times. Check \"touched now, and wasn't a moment ago.\""]],
        "", {blank:"touched && !wasTouched", ok:["touched && !wasTouched","!wasTouched && touched"], hint:"Two things must both be true: touched now, AND not touched a moment ago. && means AND, ! means NOT."}),
      {title:"A pattern for each state", html:()=>`<p>Now make each state use its own pattern, and make <code>FIELD?</code> tell the truth:</p>${codeBlock(`// inside loop():
  if (mode == 1) {
    // your ripple from Day 3
  } else if (mode == 2) {
    // ripple + counter-spin from Day 4
  } else if (mode == 3) {
    // the crackle
  }
  // mode 0 is SOLID: arcs dark, core icy blue

else if (msg == "FIELD?") {
  Serial.println("FIELD:" + String(STATES[mode]));
}`)}<p class="dim">When you switch, paint the arcs dark once so the old pattern doesn't stick around.</p>`},
      modesCheck(ctx, ["SOLID","LIQUID","GAS","PLASMA"])]},
  "5-4": {title:"Stress Test", type:"seq", xp:80, doneMsg:"Field limit found: 7.",
    hints:[
      "Cookie sits exactly on the red line of the gauge. Not before it. Not after it.",
      "The board says its heat when it wakes up. Upload, then ask it.",
      "Change the 1 in int plasmaHeat = 1; and upload again. Up, up, up, until the red line! Not past it! SHAW!",
      ["ok here's the heat part. the crackle's bright color uses plasmaHeat now", `int plasmaHeat = 1;    // at the top

// inside setup(), after Serial.begin:
  Serial.println("HEAT:" + String(plasmaHeat));

// in the crackle: hotter = whiter
  field.setPixelColor(i, field.Color(255, 40 + plasmaHeat * 25, 160 + plasmaHeat * 12));

// with the other commands:
else if (msg == "HEAT?") {
  Serial.println("HEAT:" + String(plasmaHeat));
}`]],
    pages:ctx=>[
      msgPage("Before the flare", `Before the flare hits, we need to know how much heat the field can take.

And no, turning the brightness past the top won't make it brighter. Try it if you don't believe me.

Do not set the lab on fire.`, "", {key:"5-4"}),
      codePage("Turn up the heat", `<p>Add a heat setting. Higher heat makes the crackle hotter: violet, then pink, then white.</p>`, `int plasmaHeat = 1;    // at the top

// inside setup(), after Serial.begin:
  Serial.println("HEAT:" + String(plasmaHeat));

// in the crackle: hotter = whiter
  field.setPixelColor(i, field.Color(255, 40 + plasmaHeat * 25, 160 + plasmaHeat * 12));

// with the other commands:
else if (msg == "HEAT?") {
  Serial.println("HEAT:" + String(plasmaHeat));
}`),
      {title:"Find the limit", ready:()=>false, html:()=>`<p>Find the highest <code>plasmaHeat</code> the field can hold. Stop at the red line.</p>
        ${acts([["Raise plasmaHeat, upload, then link board to Cygnus Lab",connectRow()],["Read the heat",`<div id="hg">${gauge(0,10,7,"HEAT ?")}</div>
        <div class="row"><button id="hBtn" data-main>🌡 Read the heat</button>${Device.virtual||S.virtual?`<button class="small" id="vh">Preview only: heat +1</button><button class="small" id="vhm">−1</button>`:""}</div>
        <div class="status" id="ck"></div><div id="ck2"></div>`]],{conn:1})}
        <div class="glitchbox"><span class="gl">FIELD PREVIEW · BRIGHTNESS</span><div class="row"><input id="brIn" style="width:5em" value="30" autocomplete="off"><button class="small" id="brGo">Set</button>
        <svg width="46" height="46" aria-label="preview light"><circle id="brDot" cx="23" cy="23" r="18" fill="#ffd6ff" opacity=".12"/></svg><span id="brTxt" class="dim">30</span></div><div id="brOut"></div></div>`,
        wire:()=>{
          const show=n=>{ $("#hg").innerHTML=gauge(n,10,7,"HEAT "+n);
            if(n===7){ status("good",`HEAT:7\nField limit found: 7.`); ctx.pass(); }
            else if(n<7) status("",`HEAT:${n}\nThe field is holding. Raise it, upload, and read again.`);
            else { status("bad",`HEAT:${n}\n⚠ PAST THE RED LINE`); Device.send("FLARE:ALL"); setTimeout(()=>Device.send("SAY:FIRE IN|CYGNUS LAB"),120); sfx("miss");
              $("#ck2").innerHTML=`<div class="printout">🔥 FIRE IN CYGNUS LAB 🔥</div><p>Cookie gets up and walks out of the room. Percy, woken at last, casts a fire spell at the fire. Cocoa Bean yells "SHAW! SHAW! SHAW!". Callie is already in bed.</p><p class="dim">No RP lost. Set it back to 7 and upload.</p>`;
              award("arson"); } };
          const off=Device.onLine(l=>{ const m=l.trim().match(/^HEAT:(\d+)/); if(m&&$("#hg")) show(+m[1]); }); cleanup.push(off);
          $("#hBtn").onclick=async()=>{ if(!needDevice()) return; const r=await Device.ask("HEAT?", l=>/^HEAT:/.test(l), 300, 1500); if(!r&&$("#ck")){ status("bad","No answer to HEAT?. Is the HEAT? part in with your other commands?"); openHints(ctx.id); } };
          if($("#vh")){ $("#vh").onclick=()=>{ Device.vHeat=Math.min(10,(Device.vHeat||7)+1); }; $("#vhm").onclick=()=>{ Device.vHeat=Math.max(1,(Device.vHeat||7)-1); }; }
          const br=()=>{ const v=Math.round(+$("#brIn").value); if(isNaN(v)||v<0) return;
            const patched=S.glitches&&S.glitches.g4; const eff=patched?Math.min(v,255):v%256;
            $("#brDot").setAttribute("opacity", (.05+.95*eff/255).toFixed(2)); $("#brTxt").textContent=eff;
            if(v>255&&!patched&&!$("#brOut").innerHTML){ $("#brOut").innerHTML=`${learn("One byte",`<p>An LED's brightness is stored in one byte: 0 to 255. Go past 255 and it starts again at 0, like a car's odometer rolling over. ${v} became ${eff}.</p>`)}<div id="g4b"></div>`;
              glitchFound("g4",$("#g4b"),()=>{ if($("#g4b")) $("#g4b").insertAdjacentHTML("beforeend", dir("And keep yours at MAX_BRIGHT. USB can't power a star.")); }); } };
          $("#brGo").onclick=br; $("#brIn").onkeydown=e=>{ if(e.key==="Enter") br(); };
        }}]},
  "5-5": {title:"BOSS: Solar Flare", type:"boss2", xp:200, boss:true, hintsAfterFail:true, ach:"flare", ms:650, lives:3, gap:260, family:/^SHIELD:(\d+|ALL)$/,
    enemy:"Solar Flare", winWord:"SHIELDS HELD", loseWord:"FLARE BREACH.", winSay:["FLARE","SHIELDED"],
    brief:"Here it comes. Plasma surges in flares, and they hit the dome in different places, sometimes two at once.\n\nYour board can't stop and wait for one flare to fade before it catches the next. It has to keep track of the time for every arc, all at once.\n\nNext page: how to do that. Then the rules.",
    rules:["Cygnus Lab sends <code>FLARE:7</code>. Flash arc 7 white and answer <code>SHIELD:7</code>.","Twice it sends <code>FLARE:ALL</code>. Answer <code>SHIELD:ALL</code>.","25 flares, faster and overlapping.","3 misses and the shields fail. No progress lost."],
    rounds:()=>{ const R=[], pick=n=>{ const s=new Set(); while(s.size<n) s.add(rnd(1,12)); return [...s]; };
      const add=(arcs,gap,ms)=>R.push({send:arcs.map(a=>"FLARE:"+a), expect:arcs.map(a=>"SHIELD:"+a), arcs, gap, ms});
      for(let i=0;i<6;i++) add(pick(1),360);
      add(["ALL"],300);
      for(let i=0;i<4;i++) add(pick(2),220,900);
      for(let i=0;i<3;i++) add(pick(1),160);
      add(["ALL"],200);
      for(let i=0;i<2;i++) add(pick(3),160,1100);
      return R; },
    onRound:(R,r,st)=>{ st.arcs=R.arcs; },
    vis:st=>`<div style="max-width:280px;margin:auto">${cageSVG({colors:Array.from({length:12},(_,i)=>(st.arcs||[]).includes("ALL")||(st.arcs||[]).includes(i+1)?"#ffffff":"#3a0a5a"), core:"#e9a0ff"})}</div>`,
    loseLearn:n=>learn("12 timers",`<p>One timer per arc, so each flare fades on its own time. An array holds all twelve. The lab only checks your answers, so a simple version can win too, but this one looks much better.</p>${n>=3?codeBlock(FLARE_CODE):`<pre class="code">${esc(blankFlare)}</pre><p class="dim">The whole thing shows here after 3 losses.</p>`}`),
    emotes:"Percy goes straight back to sleep on the base. Cocoa Bean does zoomies. Callie: \"amaze, amaze, amaze.\" Cookie refuses.",
    hints:[
      "Cookie watches twelve flares at once without moving his head.",
      "One timer per arc. Twelve arcs, twelve timers. An array holds them all. (Percy is awake now. Annoyed.)",
      "If you use delay(300) you freeze! Remember the storm! SHAW!",
      ["the flare part, with one line missing. it's the one that starts the timer for ONE arc. arcs count from 1, the array from 0", blankFlare]]},
  "5-S": stretchLevel("Lightning", "5-3", "FROM · PERCY · HEAD OF DEFENSE", "Plasma is lightning. Lightning should strike. Every few seconds, at random. Wake me when it does.",
    "Every few seconds, at a random moment, flash every arc white for a blink.", `unsigned long nextStrike = 0;
// inside loop(), in plasma mode:
  if (millis() > nextStrike) {
    for (int a = 0; a < 12; a++) flareUntil[a] = millis() + 80;
    nextStrike = millis() + random(2000, 6000);
  }`),
});

// =========================================================
//  DAY 6 · COLLAPSE
// =========================================================
const FUNC_CODE=`void setArc(int arc, uint32_t color) {       // arc is 1 to 12
  for (int k = 0; k < 4; k++) {
    field.setPixelColor((arc - 1) * 4 + k, color);
  }
}

void setCore(uint32_t color) {
  for (int i = ARC_LIGHTS; i < field.numPixels(); i++) {
    field.setPixelColor(i, color);
  }
}`;
const PULSE_CODE=`int pulseTime = 900;                       // one full heartbeat, in ms
int lastStage = -1;                        // at the top, with the other variables

// inside loop():
  int stage = (millis() / (pulseTime / 3)) % 3;   // 0, 1 or 2
  if (stage != lastStage) {
    lastStage = stage;
    uint32_t off = field.Color(0, 0, 0);
    uint32_t on  = field.Color(255, 255, 255);
    for (int a = 1; a <= 12; a++) setArc(a, off);
    setCore(off);
    if (stage == 0) for (int a = 1; a <= 6; a++)  setArc(a, on);
    if (stage == 1) for (int a = 7; a <= 12; a++) setArc(a, on);
    if (stage == 2) setCore(on);
    field.show();
  }`;
const GRAVITY_CODE=`else if (msg.startsWith("GRAVITY:")) {
  // 1. READ: the pull
  int g = msg.substring(8).toInt();
  // 2. DECIDE: never divide by nothing
  if (g > 0) {
    // 3. DO and ANSWER
    pulseTime = 900 / g;
    Serial.println("PULL:" + String(g));
  }
}`;
Object.assign(LEVELS, {
  "6-1": {title:"Containment Failure", type:"seq", xp:0, story:true, pages:()=>[
    {title:"⚠ ALARM", nextLabel:"I opened it →", html:()=>{ setTimeout(()=>sfx("miss"),200);
      return `<div class="printout">STATE: UNKNOWN\nMODEL: ERROR\nMASS: INCREASING\nSIZE: DECREASING</div>
      <div id="f6" style="max-width:200px;margin:10px auto"></div>
      ${(logMsg("6-1","INCOMING · THE DIRECTOR",T(D6_MSG)),dir(D6_MSG,{loc:"Location: unkn0wn"}))}`; },
      wire:()=>{ cagePreview("#f6","crackle"); }},
    {title:"Cocoa Bean", nextLabel:"Continue →", html:()=>`<div class="scene" style="text-align:center;max-width:360px">
      <svg viewBox="0 0 200 90" width="200" role="img" aria-label="The empty envelope"><rect x="20" y="10" width="160" height="70" rx="4" fill="#efe6cf"/><path d="M20 10 L100 50 L180 10" fill="none" stroke="#c9b88a" stroke-width="3"/><text x="100" y="74" text-anchor="middle" font-size="9" font-weight="800" fill="#8a2a2a">SEALED</text></svg>
      ${callie(6,"left:42%;top:8%;transform:scale(.8)")}
      <div>${catSVG("cocoa",84)}</div></div>
      <p>Cocoa Bean has planted herself in front of the device. She won't move until she gets pets.</p>
      <div class="row"><button class="primary" id="pet">🐾 Pet Cocoa Bean</button><b id="petN">0 of 5</b></div><div id="petM"></div>`,
      wire:upd=>{ let n=0; $("#pet").onclick=()=>{ if(n>=5) return; n++; $("#petN").textContent=`${n} of 5`; sfx("ding");
        if(n>=5){ $("#pet").disabled=true; $("#petM").innerHTML=`<div class="hint">${catSVG("cocoa",52)}<div><b>Cocoa Bean</b>Shaw.</div></div><p>Read the note from the envelope. Then go to work.</p>`; upd(); } };
        $("#stNext").dataset.n="0"; LEVELS["6-1"]._pets=()=>n; },
      ready:()=>(LEVELS["6-1"]._pets||(()=>0))()>=5}]},
  "6-B": briefing("Nothing in our models does what {spec} is doing. Today's briefing goes past the edge of the models.",
    [...pickQ(["What does temperature actually measure","ordinary matter","Gravity is constantly"]), ...BH_BANK.slice(0,3)]),
  "6-2": {title:"Functions", type:"seq", xp:100, doneMsg:"Same flare, fewer lines.",
    hints:[
      "Cookie sits in a box. Then a smaller box. (A function is a box with a name.)",
      "Name the spell once. Cast it forever.",
      "Function names go OUTSIDE loop()! Not inside! SHAW!",
      "both functions go above setup(). setArc has a loop of 4 inside, light (arc - 1) * 4 + k. setCore loops from ARC_LIGHTS to the end. then in the flare painting it's one line: if (millis() < flareUntil[a]) setArc(a + 1, field.Color(255, 255, 255)); the page has a Show button if you're stuck stuck"],
    pages:ctx=>[
      codePage("Make functions", `<p>Your sketch has grown long. Before the new pattern, pack the code you keep repeating into two functions. Put them <b>above</b> <code>setup()</code>, outside everything else.</p>`, FUNC_CODE,
        [["functions","A function is a recipe with a name. Write it once, then say its name whenever you need it. <code>setArc(3, blue)</code> is shorter, and if it's wrong you fix it in one place."]], "",
        {words:["Make <code>void setArc(int arc, uint32_t color)</code>. Inside, a loop of 4 that colours light <code>(arc - 1) * 4 + k</code>.","Make <code>void setCore(uint32_t color)</code>. Inside, a loop from <code>ARC_LIGHTS</code> to the last light."]}),
      {title:"Use one", html:()=>`<p>Rewrite the flare painting from yesterday with <code>setArc</code>. Before:</p>${codeBlock(`  for (int a = 0; a < 12; a++) {
    if (millis() < flareUntil[a]) {
      for (int k = 0; k < 4; k++) field.setPixelColor(a * 4 + k, field.Color(255, 255, 255));
    }
  }`)}<p>After:</p>${codeBlock(`  for (int a = 0; a < 12; a++) {
    if (millis() < flareUntil[a]) setArc(a + 1, field.Color(255, 255, 255));
  }`)}<div class="status good">5 lines → 3 lines. Same result.</div><p class="dim">Careful: <code>setArc</code> counts arcs from 1, and <code>flareUntil</code> counts from 0. That's why it's <code>a + 1</code>.</p>`},
      askCheck(ctx,{send:"FLARE:3", match:/^SHIELD:/, expect:"SHIELD:3", label:"☀ Send FLARE:3", ok:"Arc 3 flared. Same result, tidier code."})]},
  "6-3": {title:"Inward Pulse", type:"seq", xp:120, doneMsg:"It stopped shrinking. Lab status: holding.",
    hints:[
      "Cookie lies on the outside of the cage, then the inside, then the core. Then again. (Outside, inside, core. A heartbeat.)",
      "Divide the beat in three. Each stage gets one third.",
      "Change FIELD:PLASMA to FIELD:COLLAPSE! Well, add COLLAPSE to your STATES! Five now! SHAW!",
      "add \"COLLAPSE\" to STATES and make it % 5. then the pulse: stage is millis() divided by a third of pulseTime, % 3. when stage changes, everything off, then light stage 0 = arcs 1 to 6, stage 1 = 7 to 12, stage 2 = the core. the page has a Show button if you're stuck stuck"],
    pages:ctx=>[
      {title:"Pulse inward", html:()=>`<p>The new field: a white pulse that starts on the outer dome, moves to the inner dome, then lands in the core, over and over. Each stage lasts a third of the beat.</p>
        <p>📡 <i>"Whatever you do, don't let it shrink to nothing. The maths can't survive that."</i> <span class="dim">— The Director</span></p>
        <div class="row" style="align-items:flex-start"><div id="pprev" style="width:200px"></div>
        <div class="glitchbox" style="flex:1;min-width:210px"><span class="gl">SQUEEZE PREVIEW · strength = mass ÷ size</span><div class="row"><span>mass 120 ÷ size</span><input id="szIn" style="width:4em" value="6" autocomplete="off"><button class="small" id="szGo">Go</button></div><div id="szOut" class="status">strength = 20</div><div id="g5b"></div></div></div>
        ${fadeCode(PULSE_CODE,{words:["Work out <code>stage = (millis() / (pulseTime / 3)) % 3</code>.","Only when <code>stage</code> changes: turn everything off with <code>setArc</code> and <code>setCore</code>.","Stage 0 lights arcs 1–6, stage 1 arcs 7–12, stage 2 the core. Then <code>field.show()</code>."]})}
        <p>Add <code>"COLLAPSE"</code> as a fifth state in <code>STATES</code>, change <code>% 4</code> to <code>% 5</code>, and use the pulse when <code>mode == 4</code>. Start in mode 4.</p>`,
        wire:()=>{ cagePreview("#pprev","pulse"); const go=()=>{ const v=+$("#szIn").value; if(isNaN(v)) return;
          if(v===0 && !(S.glitches&&S.glitches.g5)){ $("#szOut").className="status bad"; $("#szOut").textContent="strength = inf inf inf inf inf inf inf inf inf\ninf inf inf inf inf inf inf inf inf inf inf"; $("#pprev").classList.add("bshake");
            if(!$("#g5b").innerHTML){ $("#g5b").innerHTML=`${learn("Divide by zero",`<p>Nothing can be divided by zero. A computer that tries either crashes or gets "infinity". Real physics has the same problem: squeeze something to size zero and the maths breaks.</p>`)}<div id="g5c"></div>`;
              glitchFound("g5",$("#g5c"),()=>{ if($("#g5c")) $("#g5c").insertAdjacentHTML("beforeend",dir("That might be the most important bug you'll ever fix.")); }); } return; }
          $("#szOut").className="status"; $("#szOut").textContent= v===0 ? "size 0: skipped. Nothing to divide." : `strength = ${+(120/v).toFixed(2)}`; };
          $("#szGo").onclick=go; $("#szIn").onkeydown=e=>{ if(e.key==="Enter") go(); }; }},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:COLLAPSE", label:"🫀 Ask for the field", ok:"Field reading: COLLAPSE.",
        intro:`<div style="text-align:center"><svg width="120" height="120" viewBox="0 0 120 120" aria-label="The specimen, shrinking"><circle id="spDot" cx="60" cy="60" r="40" fill="#3a0a5a" class="shrink" style="transform-origin:60px 60px"/></svg></div>`,
        then:c=>{ $("#spDot")?.classList.add("stillnow"); lookAtDesk(c,"It stopped shrinking. Look at your desk: is the pulse moving inward?","🫀 Pulsing inward"); }})]},
  "6-4": {title:"BOSS: Collapse", type:"boss2", xp:250, boss:true, hintsAfterFail:true, ach:"collapse", ms:600, lives:3, gap:380, family:/^PULL:-?\d+$/,
    enemy:"Collapse", winWord:"COLLAPSE HELD", loseWord:"IT'S PULLING IN.", winSay:["COLLAPSE","HELD"],
    brief:"The pull is getting stronger. {SPEC} is collapsing, and the field's heartbeat has to keep up with it. The stronger the gravity, the faster the beat. Gravity 1 is slow. Gravity 9 is a hummingbird.\n\nUp to now your numbers stayed put. This time one has to change while the code runs.\n\nNext page: how. Then the rules.",
    loc:"Location: unkn0wn",
    rules:["Cygnus Lab sends <code>GRAVITY:4</code>. Set <code>pulseTime = 900 / 4</code> and answer <code>PULL:4</code>.","Somewhere in there is <code>GRAVITY:0</code>. Don't answer it. Don't crash.","13 pulls, rising, with a few dips.","3 misses and it pulls in. No progress lost."],
    rounds:()=>[1,2,3,2,4,5,4,6,0,7,8,6,9].map(g=>g? {send:["GRAVITY:"+g], expect:["PULL:"+g], g} : {send:["GRAVITY:0"], expect:[], none:true, ms:700, g}),
    onRound:(R,r,st)=>{ st.g=R.g; st.hits=(st.hits||0)+(r.ok?1:0); },
    vis:st=>{ const g=st.g||1, dark=st.g===9; return `<div style="text-align:center" class="${dark?"bshake":""}"><svg width="140" height="140" viewBox="0 0 140 140" aria-label="The specimen">
      <circle cx="70" cy="70" r="${dark?14:50-g*3}" fill="${dark?"#000":"#e9a0ff"}" opacity="${dark?1:(.25+g*.08).toFixed(2)}" stroke="${dark?"#a13cff":"none"}" stroke-width="2"/></svg>
      <div class="dim" style="font:700 13px var(--mono)">GRAVITY ${st.g==null?"—":st.g} · pulse ${st.g?Math.round(900/st.g)+" ms":"—"}</div></div>`; },
    loseLearn:n=>learn("Never divide by nothing",`<p><code>pulseTime</code> has to be a variable you can change. And <code>GRAVITY:0</code> must be ignored, or <code>900 / 0</code> breaks everything.</p>${n>=2?codeBlock(GRAVITY_CODE):`<ol><li><b>READ</b> the number after GRAVITY: with toInt().</li><li><b>DECIDE:</b> only if it's bigger than 0…</li><li>…set pulseTime to 900 divided by it, and answer PULL: and the same number.</li><li>If it's 0, do nothing. Don't answer.</li></ol><p class="dim">Lose once more and Cygnus Lab shows the code.</p>`}`),
    emotes:"Cocoa Bean finally gets her pets. Percy puts out a small fire nobody asked about. Callie: \"amaze, amaze, amaze.\" Cookie flops down next to your keyboard and asks for cuddles. The only time he does.",
    hints:[
      "Cookie watches the pulse get faster and faster, and doesn't blink.",
      "Divide the beat by the pull. Never by nothing.",
      "pulseTime needs to be a variable, not a const! You're changing it! SHAW!",
      "um ok, words first: read the number. if it's bigger than zero, pulseTime is 900 divided by it, and you say PULL and the number. if it's zero you say nothing. if you lose twice Cygnus Lab shows the code, I checked"]},
  "6-S": stretchLevel("Fading Heartbeat", "6-3", "FROM · COCOA BEAN · LAB MANAGER", "The pulse just snaps from place to place. A real heartbeat fades. Make it fade. Then pets.",
    "Instead of jumping straight to black, let each stage fade out over its third of the beat.", `int part = millis() % (pulseTime / 3);              // how far into this stage
int glow = 255 - part * 255 / (pulseTime / 3);      // 255 down to 0
// paint the lit stage with field.Color(glow, glow, glow)
// (redraw a few times per stage, not every loop)`),
});
const D6_MSG=`{NAME}. Listen carefully.

It's getting heavier and smaller at the same time. Nothing in our models does that. The plasma field is pushing out as hard as it can, and it isn't helping.

Go to your kit. Find the envelope marked OPEN ONLY IF CONTAINMENT FAILS. Open it now.`;

// =========================================================
//  DAY 7 · EVENT HORIZON
// =========================================================
// Every Director message today arrives an hour before it was sent. Click the times to flag it.
function tsLoc(){
  const now=new Date(), sent=new Date(now.getTime()+3600e3), f=d=>d.toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});
  return `Location: unkn0wn · <span class="ts" data-ts>Sent ${f(sent)} · Received ${f(now)}</span>`;
}
document.addEventListener("click", e=>{
  if(!e.target.closest("[data-ts]")) return;
  modal(`<h2>⚠ Timestamp check</h2><p>Received is earlier than Sent.</p><div id="g6m"></div>`);
  glitchFound("g6", $("#g6m"));
});
const ORBIT_CODE=`const int ORBIT[] = {1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 6, 12};
int lastPos = -1;

// inside loop():
  int pos = (millis() / 100) % 12;
  if (pos != lastPos) {
    lastPos = pos;
    for (int a = 1; a <= 12; a++) setArc(a, field.Color(0, 0, 0));
    setCore(field.Color(0, 0, 0));                           // the black hole
    setArc(ORBIT[pos], field.Color(255, 255, 255));          // the ring
    setArc(ORBIT[(pos + 11) % 12], field.Color(60, 20, 90)); // its tail
    field.show();
  }`;
// The final boss: everything he's answered all week.
function finalRounds(){
  const one=()=>{ const k=rnd(0,5);
    if(k===0){ const n=String(rnd(1000,9999)); return {send:["PING "+n], expect:["PONG "+n]}; }
    if(k===1){ const t=rnd(-260,-150); return {send:["TEMP:"+t], expect:[t>-200?"THAW":"HOLD"]}; }
    if(k===2){ const a=rnd(1,6); return {send:["LEAK:"+a], expect:["SEALED:"+a]}; }
    if(k===3){ const p=rnd(0,100); return {send:["PRESSURE:"+p], expect:["LEVEL:"+(p<30?1:p<60?2:p<85?3:4)]}; }
    if(k===4){ const a=rnd(1,12); return {send:["FLARE:"+a], expect:["SHIELD:"+a]}; }
    const g=rnd(1,9); return {send:["GRAVITY:"+g], expect:["PULL:"+g]}; };
  const pair=()=>{ let a=one(), b=one(); let tries=0; while((b.send[0].split(":")[0]===a.send[0].split(":")[0] || b.expect[0]===a.expect[0]) && tries++<20) b=one();
    return {send:[...a.send,...b.send], expect:[...a.expect,...b.expect], ms:1000}; };
  const R=[{send:["SAY:WAVE 1|INCOMING"], free:true, wave:1, gap:200}];
  for(let i=0;i<8;i++) R.push({...one(), gap:450});
  R.push({send:["SAY:WAVE 2|HOLD ON"], free:true, wave:2, gap:600});
  for(let i=0;i<10;i++) R.push({...one(), gap:250});
  R.push({send:["GRAVITY:0"], expect:[], none:true, ms:600, gap:250});
  R.push({send:["SAY:WAVE 3|EVERYTHING"], free:true, wave:3, gap:600});
  for(let i=0;i<10;i++) R.push({...(i%2?one():pair()), gap:130});
  return R;
}
Object.assign(LEVELS, {
  "7-1": {title:"Black Hole", type:"seq", xp:0, story:true, noDots:true, pages:()=>[
    msgPage("Incoming", `{NAME},

You've seen it. Your specimen collapsed until it was so dense that nothing, not even light, can climb out of it. That's a black hole.

The edge, the point where light can't escape any more, is called the event horizon. Anything inside it is gone. Your field has to hold everything outside that line.

It's tiny. Tiny black holes are strange: they glow, and slowly shrink away. Yours will fade on its own. You just have to keep it contained until it does.

Check your clocks today. Out here, they lie.`, "", {key:"7-1", locHtml:tsLoc()}),
    msgPage("Cygnus X-1", `Big ones are different. The first one anyone ever confirmed is called Cygnus X-1. It's about 21 times heavier than the Sun, about 7,200 light-years away, in the constellation of the Swan. Look it up tonight. You'll know why I named the lab after it.`,
      `<div class="row">${stateArt("horizon")}</div>`, {key:"7-1b", locHtml:tsLoc(), next:"Enter the Lab →"})]},
  "7-B": briefing("Black holes. The last briefing. These are the questions the Director still asks.", BH_BANK.slice(3)),
  "7-2": {title:"The Horizon", type:"seq", xp:120, doneMsg:"A ring of light around the dark. Lab status: holding the horizon.",
    hints:[
      "Cookie walks in a slow circle around the dark core and lies down where he started.",
      "Around and around, and never in.",
      "Tail at minus one?! It crashes! Use plus eleven! SHAW!",
      "add \"HORIZON\" to STATES, make it % 6. the orbit is a list of arcs to visit, 1, 7, 2, 8 and so on. every 100 ms go to the next one, light it white, and the one before it dim purple. the page has a Show button if you're stuck stuck"],
    pages:ctx=>[
      {title:"The ring", html:()=>`<p>The last pattern: the core goes completely dark. A single bright ring of white light orbits around it, one arc at a time, alternating outer and inner dome, with a fading tail behind it.</p>
        <div class="scene" style="max-width:240px;margin:auto"><div id="hprev"></div>${callie(7,"left:43%;top:42%;transform:scale(.7)")}</div>${fadeCode(ORBIT_CODE,{words:["Make <code>ORBIT[]</code>: the order to visit the arcs, 1, 7, 2, 8 … 6, 12.","<code>pos = (millis() / 100) % 12</code>. Only redraw when <code>pos</code> changes.","Everything black. <code>ORBIT[pos]</code> white. The arc one step back, <code>ORBIT[(pos + 11) % 12]</code>, dim purple."]})}
        ${learn("% again",`<p><code>(pos + 11) % 12</code> is "one step back, wrapping round". 0 minus one step lands on 11, not −1. Same trick as a clock.</p>`)}
        <p>Add <code>"HORIZON"</code> as the sixth state, change <code>% 5</code> to <code>% 6</code>, and start in mode 5.</p>`,
        wire:()=>cagePreview("#hprev","horizon")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:HORIZON", label:"🕳 Ask for the field", ok:"Field reading: HORIZON.", then:c=>lookAtDesk(c,"Look at your desk. Is the ring going round the dark core?","🕳 The ring is orbiting")})]},
  "7-3": {title:"FINAL BOSS: Hold the Horizon", type:"boss2", xp:400, boss:true, hintsAfterFail:true, ach:"horizon", ms:650, lives:4, waves:3,
    family:/^(PONG.*|THAW|HOLD|SEALED:\d+|LEVEL:\d+|SHIELD:(\d+|ALL)|PULL:-?\d+)$/,
    enemy:"Event Horizon", fightTitle:"Hold the Horizon", winWord:"HORIZON HELD", winSay:["CONTAINED","CYGNUS LAB"],
    loseWord:"Containment slipping. Try again, {NAME}. I know you can, because you did.",
    brief:"Everything at once now. Everything you've written this week will be tested. Don't add anything new. Trust your code.",
    briefExtra:()=>({html:"", mailWire:()=>{ const l=document.querySelector("#bossArea .loc"); if(l) l.innerHTML=tsLoc(); }}),
    rules:["Three waves. Every command from this week: PING, TEMP, LEAK, PRESSURE, FLARE, GRAVITY.","Cygnus Lab writes on your screen between waves. No answer needed.","Wave 3 is fast and sends two at once.","4 misses and containment slips. No progress lost."],
    rounds:finalRounds,
    onRound:(R,r,st,hits,scored)=>{ st.f=hits/scored; },
    vis:st=>{ const f=st.f||0; return `<div style="text-align:center"><svg width="150" height="150" viewBox="0 0 150 150" aria-label="The horizon">
      <circle cx="75" cy="75" r="${(60-f*44).toFixed(1)}" fill="none" stroke="#fff" stroke-width="4" opacity="${(1-f*.8).toFixed(2)}" class="horizonring"/>
      <circle cx="75" cy="75" r="${(14-f*12).toFixed(1)}" fill="#000" stroke="#a13cff" stroke-width="2" opacity="${(1-f).toFixed(2)}"/></svg></div>`; },
    loseLearn:learn("Find the one that broke",`<p>Open the Serial Monitor (after you click Unlink here) and type the command that failed. Each one was taught on its own day:</p><ul><li>PING: Day 1 · TEMP: Day 2 · LEAK: Day 3</li><li>PRESSURE: Day 4 · FLARE: Day 5 · GRAVITY: Day 6</li></ul>`),
    emotes:"All four cats at once. Cookie still refuses, but sits closer than usual.",
    hints:[
      "Cookie points at the command you got wrong in the fight log.",
      "Every spell you need, you already cast.",
      "Check the Serial Monitor! Which one didn't answer? THEN pets! SHAW!",
      "PING was Day 1 (Echo Protocol). TEMP was Day 2 (The Thaw). LEAK was Day 3 (The Leak). PRESSURE was Day 4 (Pressure Spike). FLARE was Day 5 (Solar Flare). GRAVITY was Day 6 (Collapse). Each boss shows its code when you lose, and Echo Protocol has the PING code. ok bye"]},
  "7-4": {title:"The Final Transmission", type:"finale", xp:0},
  "7-S": stretchLevel("Your Own Field", "7-4", "FROM · ALL FOUR CATS", "The crew has seen every field in the book. They want one that isn't in the book.",
    "Invent a seventh state. Give it a name, add it to STATES, and design its pattern with setArc and setCore. Nobody can check this one but you.", `const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA", "COLLAPSE", "HORIZON", "?????"};
// % 7 now. What does your new state look like?`),
});
// The 7-3 loss line uses the player's name.
LEVELS["7-3"].loseWord=T(LEVELS["7-3"].loseWord);

// =========================================================
//  THE FINALE (7-4)
// =========================================================
const FINAL_MSG=`{NAME},

You did it. The thing nobody could name was a black hole being born, and it landed on your desk because I knew you'd catch it. I knew because I remember catching it.

Out here, next to the real Cygnus X-1, time runs slow. Slow enough that if I aim a message just right, it lands in the past. That's how I've been talking to you all week. Every message, every hint, every "trust me": I've done this before. You just hadn't yet.

I still study it. The thing the computer couldn't name. I live up close to one now, and I still don't know everything about it. That's the best part.

Keep building. Keep asking what comes after. The lab is yours.`;
RENDER.finale={
  html:()=>`<div id="fin" aria-live="polite"></div>`,
  wire:(id)=>{
    const panel=$("#fin").closest(".panel"); panel.classList.add("finale"); panel.querySelector("h1").hidden=true;
    // Every step is scheduled from t0. A tap jumps ahead: all paragraphs show at once, the signature still animates.
    const t0=Date.now(), jobs=[]; const run=j=>{ j.done=true; if($("#fin")) j.fn(); };
    const at=(ms,fn)=>{ const j={ms,fn}; j.t=setTimeout(()=>run(j),ms); jobs.push(j); };
    cleanup.push(()=>jobs.forEach(j=>clearTimeout(j.t)));
    let sped=false; const speedUp=()=>{ if(sped) return; const el=Date.now()-t0, shift=Math.max(0,tSig-el-800); if(shift<=0) return; sped=true;
      jobs.filter(j=>!j.done).sort((a,b)=>a.ms-b.ms).forEach(j=>{ clearTimeout(j.t); const w=j.ms-el-shift; if(w<=0) run(j); else j.t=setTimeout(()=>run(j),w); }); };
    const fin=$("#fin"); const paras=T(FINAL_MSG).split("\n\n");
    logMsg("7-4","TRANSMISSION FROM RESEARCH STATION CYGNUS",T(FINAL_MSG));
    fin.innerHTML=`<div style="min-height:40vh"></div>`;
    at(1400,()=>{ fin.innerHTML=`<div class="hdr">TRANSMISSION FROM RESEARCH STATION CYGNUS · ORBIT: CYGNUS X-1</div><div class="loc">Sent: 27 DEC 2051 · Received: today</div><div id="fp" style="white-space:pre-wrap;font-size:18px;line-height:1.6;margin-top:14px"></div><div class="sigline" id="sig"></div><div id="fcal"></div><div id="fnext"></div>`; sfx("ding"); });
    paras.forEach((p,i)=>at(2400+i*2600,()=>{ $("#fp").insertAdjacentHTML("beforeend",`<p style="animation:fadein 1.2s">${esc(p)}</p>`); }));
    const tSig=2400+paras.length*2600+600;
    at(tSig,()=>{ $("#sig").innerHTML=`<span id="sigT">— The Director</span><span class="caret"></span>`; });
    // Hold 2 seconds, delete letter by letter, then type the new signature.
    const oldSig="— The Director", newSig="— Morgan Stoneson\n   Director, Cygnus Lab";
    for(let k=0;k<oldSig.length-2;k++) at(tSig+2000+k*90,()=>{ $("#sigT").textContent=oldSig.slice(0,oldSig.length-1-k); });
    const tType=tSig+2000+oldSig.length*90+500;
    at(tType,()=>{ if(Device.connected) Device.send("FLARE:ALL"); completeLevel(id); sfx("win"); });
    for(let k=2;k<=newSig.length;k++) at(tType+(k-2)*110,()=>{ const t=$("#sigT"); t.style.whiteSpace="pre"; t.textContent=newSig.slice(0,k); });
    const tEnd=tType+newSig.length*110+1200;
    at(tEnd,()=>{ $("#fcal").innerHTML=`<div style="text-align:center;margin-top:24px;animation:fadein 1.5s">${catSVG("callie",76)}<p class="dim">Callie comes out from hiding for the first time all week, and sits in front of the device to watch the ring.</p></div>`; });
    at(tEnd+2200,()=>{ $("#fnext").innerHTML=`<div class="row" style="justify-content:center"><button class="primary" id="finNext">Final report →</button></div>`; $("#finNext").onclick=()=>showDayComplete(7); });
    fin.addEventListener("click",speedUp); fin.insertAdjacentHTML("afterend",`<p class="dim" id="finTap" style="text-align:center;font-size:13px">Reading faster than the message? Tap it.</p>`); at(tSig,()=>{ const t=$("#finTap"); if(t) t.remove(); });
    if(S.done[id]) fin.insertAdjacentHTML("afterend",`<div class="row"><button class="small" id="finSkip">Skip to the final report</button></div>`), $("#finSkip").onclick=()=>showDayComplete(7);
  }};
document.head.insertAdjacentHTML("beforeend", `<style>@keyframes fadein{from{opacity:0}to{opacity:1}}</style>`);

// =========================================================
//  END OF EACH DAY
// =========================================================
const DAY_END={
  2:{text:`{SPEC} is contained. Solid, cold, and glowing on your desk like it belongs there.

It won't stay solid. Tonight it starts to melt. A liquid doesn't sit still. It flows, it fills the bottom of whatever holds it, and it looks for gaps. Tomorrow your field has to move.

Rest at the bench. You earned it.`, next:["liquid","DAY 3 · STATE 2","Liquid","{SPEC} starts to melt. Your field has to move with it."]},
  3:{text:`Not a drop lost. The outer dome is holding a liquid that wants to be everywhere at once.

Tonight it boils. A gas doesn't flow, it spreads. Every particle flies off on its own, as far as it can get, and pushes on anything in its way. One dome won't be enough.

Get some sleep. Callie's already asleep. Wherever she is.`, next:["gas","DAY 4 · STATE 3","Gas","Particles everywhere. Containment gets harder."]},
  4:{text:`Two domes, spinning opposite ways, and a screen that talks back. That's a real containment field, {NAME}.

Tonight the gas gets so hot that its atoms start losing their electrons. When that happens, it stops being a gas. It becomes plasma, the fourth state of matter. Lightning is plasma. So are the stars.

You're going to be holding a tiny piece of a star tomorrow. Sleep well.`, next:["plasma","DAY 5 · STATE 4","Plasma","The fourth state of matter. Electrons, torn loose."]},
  5:{text:`Solid. Liquid. Gas. Plasma. Four states, four days, and the field held every one.

This is where the models stop, {NAME}. The computer was asked what comes after plasma, and it returned ERROR. I won't pretend to know more than it does.

...Mostly.

Rest. Tomorrow will be strange. If anything goes wrong, check your kit. You'll know which box.`, next:[null,"DAY 6 · STATE ???","???","The models say ERROR. You're on your own."]},
  6:{text:`You held it. It stopped shrinking. It's tiny now, smaller than a grain of sand, and heavier than a mountain.

It's gone dark. Not because it's off. Because light can't get out anymore.

By every equation I know, something this small should be blinding, and gone in a second. Your field is holding that in too. I don't fully understand how. Yet.

You know what that means. Tomorrow I'll tell you everything. Including where I've been this whole time.`, loc:"Location: unkn0wn", next:["horizon","DAY 7 · FINAL","???","Light can't get out. Hold the line."]},
};
const GLITCH_NUDGE={
  g1:["cocoa","Cocoa Bean sits on the thermometer in The Thaw (the “How the fight works” step) and refuses to move."],
  g2:["percy","Percy keeps pressing the − button next to the ripple in Ripple. Over and over."],
  g3:["cookie","Cookie stares at the sensor speed in Pressure Spike (the “How the fight works” step). Then at you."],
  g4:["callie","Callie, from under the blanket: \"what happens if the brightness goes past 255...\""],
  g5:["cookie","Cookie sits in the specimen size box in Inward Pulse. Size: zero cats."],
  g6:["cocoa","Cocoa Bean taps on the times at the top of today's messages. Tap. Tap."],
};
// A P.S. built from what he actually did today. Rotates so the same kind doesn't come every night.
function dayPS(dayId){
  const boss=DAYS[dayId-1].levels.slice(-1)[0], gid=Object.keys(GLITCHES).find(k=>GLITCHES[k].day===dayId);
  const c=[];
  if(dayId===5 && S.ach.arson) c.push("P.S. Cookie has asked me to tell you he is not angry about the fire. Only disappointed.");
  if(gid && (S.glitches||{})[gid]) c.push(`P.S. I read your glitch log. "${GLITCHES[gid].name}." That one has been in the lab since the day I built it. Nobody else ever noticed.`);
  if((S.medals||{})[boss]==="gold") c.push(`P.S. Gold on ${LEVELS[boss].title.replace(/^(FINAL )?BOSS: /,"")}. I watched the readings come in. Not one slipped.`);
  if((S.callie||{})[dayId]) c.push(["P.S. Callie says you found her today. She says it doesn't count because she sneezed. It counts.","P.S. Callie wants it on the record that she was hiding somewhere much harder before you came in.","P.S. I don't know how Callie keeps getting into the lab. I've stopped asking."][dayId%3]);
  return c.length ? "\n\n"+c[dayId % c.length] : "";
}
function bench(){ return `<div class="bench" aria-label="The crew on the bench">${HINT_ORDER.map(k=>catSVG(k,64)).join("")}</div>`; }
function showDayEnd(dayId){
  if(dayId===6 && !S.seenCliff){ S.seenCliff=true; save();
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){ if(Device.connected) Device.send("SAY:EVENT HORIZON|DETECTED"); return showDayEnd(6); }
    const o=document.createElement("div"); o.style.cssText="position:fixed;inset:0;background:#000;z-index:99"; document.body.appendChild(o);
    if(Device.connected) setTimeout(()=>Device.send("SAY:EVENT HORIZON|DETECTED"), 3000);
    setTimeout(()=>{ o.innerHTML=`<div style="position:absolute;inset:0;display:grid;place-items:center;font:800 22px var(--mono);color:#a13cff;text-align:center">EVENT HORIZON<br>DETECTED</div>`; }, 3000);
    setTimeout(()=>{ o.remove(); showDayEnd(6); }, 6000); return; }
  if(dayId===7) return showFinalReport();
  const E=DAY_END[dayId];
  renderDayEnd(dayId, {text:E.text+dayPS(dayId), loc:E.loc});
}
function showFinalReport(){
  clearView(); const first=!S.flipped; S.flipped=true; save();
  const cal=Object.keys(S.callie||{}).length;
  $("#view").innerHTML=`<div class="panel daydone">
    <div class="dim" style="font-family:var(--mono);font-size:13px;letter-spacing:.1em">FINAL REPORT · CYGNUS LAB</div>
    <div class="loc" style="margin-top:6px">Location: Cygnus X-1</div>
    <h1 class="bigalert" style="margin-top:10px">Lab status: <span class="statusword">${STATUS[7]}</span></h1>
    <div class="daystats"><div><b>${S.xp}</b><span>Research Points</span></div><div><b>${Object.keys(S.ach).length}</b><span>achievements</span></div><div><b>${glitchCount()} of 6</b><span>glitches found</span></div><div><b>${cal} of 7</b><span>times you found Callie</span></div>
      <div><b>${Object.values(S.medals||{}).map(m=>MEDAL_ICON[m]).join("")||"—"}</b><span>boss medals</span></div></div>
    ${bench()}<p style="text-align:center;margin:6px 0 0"><b>Seven days. The whole crew is on the bench.</b></p>
    <div class="row"><button id="plBtn">🐛 Open the glitch log</button></div>
    <p class="dim">Every level stays open to replay. Any glitch you missed can still be found.</p>
    <div class="panel" style="margin:18px 0 0;padding:16px 18px;border-color:var(--warn);text-align:left">
      <b>📓 The last page of the Lab Notebook</b><p style="margin:.4em 0">What do you think comes next?</p>
      <span class="dim">Save your final sketch there too. It's the whole week in one file.</span>
      <div class="row"><button class="primary" id="dcNb">Open Lab Notebook</button></div></div>
    <div class="hint">${catSVG("cocoa",52)}<div><b>Cocoa Bean</b>The lab has a pad now. You know what to do with a pad. To the BEAT.</div></div>
    <div class="row"><button id="dcMap">Back to lab map</button></div></div>`;
  $("#plBtn").onclick=()=>openPatchLog(false); $("#dcNb").onclick=()=>openNotebook("What comes next?"); $("#dcMap").onclick=showMap;
  toast("✓ Progress saved",""); window.scrollTo(0,0);
  if(first) setTimeout(()=>openPatchLog(true), 1500);
}

// =========================================================
//  THE MAP
// =========================================================
function beforeMap(){
  DAYS[2].blurb=T("{SPEC} starts to melt. Your field has to move with it.");
  DAYS[5].name = S.done["6-4"] ? "Collapse" : "???";
  DAYS[6].name = dayDone(DAYS[5]) ? "Event Horizon" : "???";
  DAYS[6].blurb = dayDone(DAYS[5]) ? "Light can't get out. Hold the line." : "???";
}
function afterMap(){
  const list=$("#glList"); if(!list) return; $("#glN").textContent=`${glitchCount()} of 6 found`;
  // Today's day (2..7) may hide a glitch; every other unfound one stays a mystery.
  const ti=DAYS.findIndex(d=>d.levels && !dayDone(d)), today= ti<0 ? 99 : ti+1;
  list.innerHTML=Object.entries(GLITCHES).map(([k,G])=>{ const f=(S.glitches||{})[k];
    if(f) return `<li><div class="gl"><span class="ic">✓</span><span><b>${esc(G.name)}</b><span class="d">Day ${G.day} · <code>${esc(f.code)}</code></span></span></div></li>`;
    const now = G.day===today;
    return `<li><div class="gl miss ${now?"today":""}"><span class="ic">?</span><span><b>???</b><span class="d">Day ${G.day} · ${now?"Hiding today":G.day<today?"Missed. Replay to find it":"Locked"}</span></span></div></li>`; }).join("");
  if(dayDone(DAYS[5]) && !S.done["7-4"]) $("#nextCard").insertAdjacentHTML("afterend",`<p class="mapnote">⚠ Station clock drift detected. Cause unknown.</p>`);
}

// =========================================================
//  WIRING IT IN
// =========================================================
[["2-1","2-B","2-2","2-3","2-4"],["3-1","3-B","3-2","3-3","3-4"],["4-1","4-B","4-2","4-3","4-4"],
 ["5-1","5-B","5-2","5-3","5-4","5-5"],["6-1","6-B","6-2","6-3","6-4"],["7-1","7-B","7-2","7-3","7-4"]].forEach((lv,i)=>{
  const d=DAYS[i+1]; d.levels=lv; d.stretch=`${i+2}-S`; delete d.locked; });
// Day 1: Callie behind the telescope on the first transmission.
{ const h=RENDER.story.html; RENDER.story.html=(id,L)=> id==="1-1" && !(S.callie||{})[1]
    ? `<div class="scene" style="max-width:300px"><svg viewBox="0 0 300 110" class="pic" role="img" aria-label="The observatory telescope at night"><rect width="300" height="110" fill="#070a18"/>${Array.from({length:22},(_,i)=>`<circle cx="${(i*53)%300}" cy="${(i*37)%80}" r="1.2" fill="#dfe"/>`).join("")}
      <path d="M90 96 L130 60 L136 66 L96 102 Z" fill="#3b2478"/><rect x="118" y="30" width="110" height="26" rx="8" transform="rotate(-24 118 30)" fill="#5a4a9a"/><rect x="104" y="92" width="60" height="10" fill="#2a1d5a"/></svg>${callie(1,"left:46%;top:46%;transform:scale(.75)")}</div>`+h(id,L) : h(id,L); }

// =========================================================
//  SECRET: curry goat rice and peas, on the real touch pad (after the ending)
//  cur·ry·GOAT (quick, quick, pause) RICE·and·PEAS: 6 taps, gaps short, short, long, short, short.
// =========================================================
{ const tapAt=[];
  Device.onLine(l=>{
    if(!/^MODE:/.test(l.trim()) || !S.done["7-4"] || (S.ach||{}).headchef) return;
    tapAt.push(performance.now()); while(tapAt.length>6) tapAt.shift();
    if(tapAt.length<6) return;
    const g=tapAt.slice(1).map((t,i)=>t-tapAt[i]); const others=[g[0],g[1],g[3],g[4]];
    if(g.every(x=>x<1500) && g[2]>1.6*Math.max(...others)){
      tapAt.length=0; award("headchef"); Device.send("SAY:CURRY GOAT|RICE AND PEAS");
      setTimeout(()=>toast("CREW CHATTER",`<b>Cocoa Bean:</b> ON THE REAL PAD. To the beat. You are the head chef now. Pets are the payment.`),900);
    }
  });
}

// =========================================================
//  TEACHING LAYER (best-practice fixes, Dec 14)
//  Concept cards · new words in the Glossary · Predict · "Already know this?" · fading help · Bug Checklist
// =========================================================
document.head.insertAdjacentHTML("beforeend", `<style>
.concept{background:linear-gradient(180deg,#1a0f3e,#10082a);border:1.5px solid var(--violet);border-radius:14px;padding:12px 16px;margin:12px 0}
.concept .ct{font:800 12px var(--mono);letter-spacing:.12em;color:var(--pink);margin-bottom:4px}
.concept h3{margin:0 0 6px;font-size:19px}.concept p{margin:.35em 0}
.concept .rw{background:#0b0620;border-left:3px solid var(--lime);border-radius:8px;padding:6px 10px;margin:8px 0;font-size:15px}
.concept .rw b{color:var(--lime)}
.concept svg{display:block;max-width:100%;margin:6px auto;max-height:150px}
.words{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.wchip{font-size:13px;background:#0f0628;border:1px solid var(--line);border-radius:99px;padding:3px 10px}.wchip b{font-family:var(--mono);color:var(--cyan);margin-right:5px}
.skipbox{border:1.5px dashed var(--cyan);border-radius:12px;padding:8px 12px;margin:0 0 10px}
.fadebox{background:#0b0620;border:1px dashed var(--line);border-radius:12px;padding:10px 12px;margin:8px 0}
.fadebox ol{margin:4px 0;padding-left:22px}
.bugstep{background:#12070c;border:1px solid #6a2b3a;border-radius:10px;padding:8px 12px;margin:8px 0}
@media (max-width:900px){pre.code{white-space:pre-wrap;overflow-wrap:anywhere}}
</style>`);

// ---------- concept cards: the new idea, a real-world example, a picture, the new words ----------
S.words=S.words||{};
function addWords(words){ S.words=S.words||{}; let n=0; for(const [t,d] of words) if(!S.words[t]){ S.words[t]=d; n++; } if(n) save(); }
function concept(c){
  addWords(c.words||[]);
  return `<div class="concept"><div class="ct">NEW IDEA</div><h3>${c.t}</h3>${c.b.split("\n\n").map(p=>`<p>${p}</p>`).join("")}${c.pic||""}
    ${c.rw?`<div class="rw"><b>Real world:</b> ${c.rw}</div>`:""}
    ${c.words&&c.words.length?`<div class="words">${c.words.map(([t,d])=>`<span class="wchip"><b>${esc(t)}</b>${esc(d)}</span>`).join("")}</div>`:""}</div>`;
}
const PIC={
  circuit:`<svg viewBox="0 0 300 120" aria-label="A circuit: power goes out on 5V, through the lights, and back on GND. Messages travel on the data wire."><rect x="10" y="35" width="70" height="50" rx="6" fill="#0f6e93"/><text x="45" y="64" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">UNO</text>
    ${[0,1,2,3].map(i=>`<circle cx="${140+i*40}" cy="60" r="11" fill="#5ef1ff" opacity="${1-i*.15}"/>`).join("")}
    <path d="M80 42 H280 V22 H120" stroke="#ff5f5f" stroke-width="3" fill="none"/><text x="200" y="16" font-size="10" fill="#ff8a8a" text-anchor="middle">5V: the push</text>
    <path d="M80 78 H280 V98 H120" stroke="#9aa0c8" stroke-width="3" fill="none"/><text x="200" y="114" font-size="10" fill="#c9cde8" text-anchor="middle">GND: the way home</text>
    <path d="M80 60 H129 M151 60 H169 M191 60 H209 M231 60 H249" stroke="#ff5fd2" stroke-width="2" stroke-dasharray="4 3"/><text x="104" y="55" font-size="9" fill="#ff9be3" text-anchor="middle">data</text></svg>`,
  rgb:`<svg viewBox="0 0 300 90" aria-label="Red 80, green 180 and blue 255 mix into icy blue"><circle cx="50" cy="45" r="26" fill="rgb(80,0,0)"/><circle cx="120" cy="45" r="26" fill="rgb(0,180,0)"/><circle cx="190" cy="45" r="26" fill="rgb(0,0,255)"/><circle cx="262" cy="45" r="28" fill="rgb(80,180,255)"/>
    <text x="50" y="88" font-size="10" fill="#fff" text-anchor="middle">R 80</text><text x="120" y="88" font-size="10" fill="#fff" text-anchor="middle">G 180</text><text x="190" y="88" font-size="10" fill="#fff" text-anchor="middle">B 255</text><text x="226" y="50" font-size="16" fill="#fff">=</text></svg>`,
  power:`<svg viewBox="0 0 300 96" aria-label="Power budget: USB gives 500 milliamps. All lights full white would need 5000. At brightness 30 it's about 600, and patterns never light everything at once.">
    <text x="4" y="20" font-size="10" fill="#fff">USB gives</text><rect x="90" y="10" width="30" height="14" fill="#b2f16a"/><text x="126" y="21" font-size="10" fill="#b2f16a">500 mA</text>
    <text x="4" y="48" font-size="10" fill="#fff">All white</text><rect x="90" y="38" width="200" height="14" fill="#ff5f5f"/><text x="240" y="49" font-size="10" fill="#fff">5,000 mA</text>
    <text x="4" y="76" font-size="10" fill="#fff">MAX_BRIGHT 30</text><rect x="90" y="66" width="36" height="14" fill="#ffdc42"/><text x="132" y="77" font-size="10" fill="#ffdc42">~600 mA, less in practice</text></svg>`,
  clock:`<svg viewBox="0 0 300 100" aria-label="A clock: 13 o'clock is 1 o'clock because 13 % 12 is 1"><circle cx="55" cy="50" r="40" fill="#0f0628" stroke="#5ef1ff" stroke-width="2"/>${Array.from({length:12},(_,i)=>{const a=(i*30-60)*Math.PI/180;return `<text x="${(55+30*Math.cos(a)).toFixed(0)}" y="${(54+30*Math.sin(a)).toFixed(0)}" font-size="9" fill="#fff" text-anchor="middle">${i+1}</text>`}).join("")}<path d="M55 50 L70 26" stroke="#ff5fd2" stroke-width="3"/>
    <text x="120" y="40" font-size="13" fill="#fff" font-weight="800">13 % 12 = 1</text><text x="120" y="62" font-size="13" fill="#fff" font-weight="800">millis()/150 % 4</text><text x="120" y="82" font-size="11" fill="#d9c6ff">0, 1, 2, 3, 0, 1, 2, 3…</text></svg>`,
  numline:`<svg viewBox="0 0 300 70" aria-label="Number line: −231 and −200 are HOLD, −199 and above are THAW"><path d="M10 35 H290" stroke="#fff" stroke-width="2"/><rect x="10" y="22" width="170" height="26" fill="#5ef1ff" opacity=".18"/><rect x="180" y="22" width="110" height="26" fill="#ff5f5f" opacity=".2"/>
    <line x1="180" y1="14" x2="180" y2="56" stroke="#ffdc42" stroke-width="3"/><text x="180" y="11" font-size="10" fill="#ffdc42" text-anchor="middle">−200</text>
    <circle cx="70" cy="35" r="5" fill="#5ef1ff"/><text x="70" y="64" font-size="10" fill="#fff" text-anchor="middle">−231 HOLD</text><circle cx="186" cy="35" r="5" fill="#ff8a8a"/><text x="222" y="64" font-size="10" fill="#fff" text-anchor="middle">−199 THAW</text><text x="12" y="10" font-size="9" fill="#d9c6ff">← colder</text><text x="288" y="10" font-size="9" fill="#d9c6ff" text-anchor="end">warmer →</text></svg>`,
  mail:`<svg viewBox="0 0 300 90" aria-label="I2C: one road with numbered mailboxes. The screen lives at 0x27."><rect x="6" y="30" width="50" height="34" rx="5" fill="#0f6e93"/><text x="31" y="51" font-size="10" fill="#fff" text-anchor="middle" font-weight="800">UNO</text>
    <path d="M56 40 H290 M56 54 H290" stroke="#5ef1ff" stroke-width="2"/><text x="80" y="36" font-size="8" fill="#5ef1ff">SDA</text><text x="80" y="66" font-size="8" fill="#b2f16a">SCL</text>
    ${[["0x27","screen",150],["0x3F","?",215],["0x68","?",270]].map(([a,n,x])=>`<rect x="${x-22}" y="4" width="44" height="22" rx="3" fill="${n==="screen"?"#ff5fd2":"#2a1d5a"}"/><text x="${x}" y="19" font-size="10" fill="#fff" text-anchor="middle">${a}</text><line x1="${x}" y1="26" x2="${x}" y2="40" stroke="#fff"/><text x="${x}" y="84" font-size="9" fill="#d9c6ff" text-anchor="middle">${n}</text>`).join("")}</svg>`,
  grid:`<svg viewBox="0 0 300 70" aria-label="The screen is 16 columns by 2 rows. setCursor(0, 1) is the start of row 2.">${Array.from({length:32},(_,i)=>`<rect x="${10+(i%16)*17.5}" y="${10+Math.floor(i/16)*26}" width="15" height="22" rx="2" fill="${i===16?"#ff5fd2":"#1a3a1a"}"/>`).join("")}<text x="18" y="68" font-size="9" fill="#ff9be3">setCursor(0, 1)</text></svg>`,
  stairs:`<svg viewBox="0 0 300 90" aria-label="else if staircase: under 30 is level 1, under 60 level 2, under 85 level 3, else level 4">${[["< 30","1"],["< 60","2"],["< 85","3"],["else","4"]].map(([c,l],i)=>`<rect x="${10+i*72}" y="${66-i*18}" width="70" height="${18+i*18}" fill="#2a1d5a" stroke="#a13cff"/><text x="${45+i*72}" y="${80-i*18}" font-size="11" fill="#fff" text-anchor="middle">${c} → ${l}</text>`).join("")}</svg>`,
  edge:`<svg viewBox="0 0 300 80" aria-label="Touch signal: low, then high while held. Only the rising edge counts as a tap."><path d="M10 60 H90 V20 H220 V60 H290" stroke="#5ef1ff" stroke-width="3" fill="none"/><circle cx="90" cy="40" r="7" fill="#ff5fd2"/><text x="100" y="14" font-size="10" fill="#ff9be3">the edge: count once here</text><text x="150" y="76" font-size="10" fill="#d9c6ff" text-anchor="middle">held: loop() runs thousands of times, but nothing new happens</text></svg>`,
  odo:`<svg viewBox="0 0 300 60" aria-label="A byte rolls over: 254, 255, then 0, 1">${["254","255","0","1"].map((n,i)=>`<rect x="${14+i*70}" y="10" width="58" height="34" rx="5" fill="${i===2?"#ff5f5f":"#0f0628"}" stroke="#fff"/><text x="${43+i*70}" y="33" font-size="15" font-weight="800" fill="#fff" text-anchor="middle">${n}</text>`).join("")}</svg>`,
  recipe:`<svg viewBox="0 0 300 80" aria-label="A function: setArc takes an arc and a colour, runs its recipe, and lights come out"><rect x="10" y="22" width="70" height="36" rx="6" fill="#2a1d5a"/><text x="45" y="38" font-size="10" fill="#fff" text-anchor="middle">arc = 3</text><text x="45" y="51" font-size="10" fill="#fff" text-anchor="middle">color = red</text>
    <path d="M80 40 H110" stroke="#fff" stroke-width="2"/><rect x="110" y="14" width="90" height="52" rx="8" fill="#a13cff"/><text x="155" y="38" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">setArc()</text><text x="155" y="54" font-size="9" fill="#fff" text-anchor="middle">the recipe</text>
    <path d="M200 40 H230" stroke="#fff" stroke-width="2"/>${[0,1,2,3].map(i=>`<circle cx="${242+i*15}" cy="40" r="6" fill="#ff3b3b"/>`).join("")}</svg>`,
};
const CONCEPTS={
  circuit:{t:"A circuit is a loop", b:"Electricity only flows if it has a complete path: out from the board, through the lights, and back again. <b>5V</b> is the push. <b>GND</b> (ground) is the way home. The <b>data</b> wire doesn't power anything. It only carries messages.", pic:PIC.circuit,
    rw:"Water in a garden hose. The tap is 5V, the hose is the wire, and the water has to drain somewhere (GND). Kink the hose anywhere and nothing comes out. That's why one loose GND wire makes the whole strand go dark.",
    words:[["circuit","a complete loop electricity can flow around"],["5V","5 volts, the push from the board"],["GND","ground, the path back"],["data wire","carries messages, not power"]]},
  address:{t:"Every light has an address", b:"Each pebble has a tiny chip inside. Your board sends one long message down the data wire. The first light keeps the first colour and passes the rest along, the second keeps the next, and so on. That's how 86 lights get 86 colours from one wire.",
    rw:"Passing a stack of notes down a row of desks: each person takes the top note and passes the stack on. It's also why one broken pebble darkens every light after it: the notes stop there.",
    words:[["NeoPixel","a light with a tiny chip that can be told its own colour"],["addressable","each light can be set on its own"],["strand","lights joined in a chain"]]},
  vars:{t:"Libraries, variables and constants", b:"<code>#include</code> loads a library: code someone else wrote. A <b>variable</b> is a labelled box that holds a value. A <b>const</b> is a box that's taped shut. <code>int</code> says the box holds whole numbers, like 48 or −200.\n\nIf you write <code>FIELD_PIN = 7</code> by accident, the upload fails and tells you why. A constant protects you from your own typos.",
    rw:"A scoreboard. The score changes all game: that's a variable. The team names painted on top don't: those are constants.",
    words:[["#include","load a library"],["variable","a named box holding a value"],["const","a box that can't change"],["int","a whole number"]]},
  rgb:{t:"Colours are three numbers", b:"Every colour is a mix of red, green and blue light, each from 0 (off) to 255 (full). <code>field.Color(80, 180, 255)</code> is a little red, lots of green and full blue: icy blue.", pic:PIC.rgb,
    rw:"Look at a phone screen through a drop of water. Every pixel is three tiny lights: red, green and blue.",
    words:[["RGB","red, green, blue"],["0–255","the range of each colour number"]]},
  forloop:{t:"for loops, and the power budget", b:"<code>for (int i = 48; i &lt; 86; i++)</code> reads: start at 48. While i is less than 86, do this, then add 1. One line colours 38 lights.\n\nA pebble at full white uses about 60 mA. A laptop's USB port gives about 500 mA. All 86 at full white would need about 5,000: ten times too much. That's why MAX_BRIGHT is 30.", pic:PIC.power,
    rw:"Handing out cards at a party: start with seat 1, give a card, move to the next seat, stop when you run out of seats. And a space heater, a kettle and a hair dryer on one socket trip the breaker. USB has its own tiny breaker.",
    words:[["for loop","repeat while counting"],["i++","add 1 to i"],["current (mA)","how much electricity is flowing, in milliamps"],["setBrightness()","one dial for the whole strand"]]},
  ifelse:{t:"if / else, and minus numbers", b:"<code>if / else</code> picks one of two paths. Minus numbers are the tricky part: −199 is <b>bigger</b> (warmer) than −200. <code>toInt()</code> turns the text \"−231\" into a number you can compare.", pic:PIC.numline,
    rw:"A thermostat: if the room is colder than 20 °C, heat on, else heat off.",
    words:[["if / else","do this, or that"],["toInt()","text → number"],["absolute zero","−273.15 °C, the coldest anything can be"]]},
  zero:{t:"Computers count from zero", b:"The lab calls the arcs 1–12. Your code calls them 0–11. Each arc has 4 lights, so <b>light = arc index × 4 + position</b>. Arc 4 is index 3.",
    rw:"In the UK the ground floor is floor 0, and the next one up is floor 1. Same building, two ways to count.",
    words:[["index","a position counted from 0"],["off by one","the bug of counting from 1 when the computer counts from 0"]]},
  modulo:{t:"Animation is a flipbook, and % loops it", b:"A cartoon is lots of still pictures shown quickly. Your ripple is 4 pictures (frames) shown one after another, forever. <code>millis()</code> says what time it is, and <code>%</code> turns a number that keeps growing into one that loops: anything % 4 is 0, 1, 2 or 3.\n\nA <b>nested loop</b> is a loop inside a loop: the outside one picks the arc, the inside one picks each light on it.", pic:PIC.clock,
    rw:"A clock: 13:00 is 1 o'clock because 13 % 12 = 1. A movie shows 24 frames a second, Minecraft about 60. Your ripple shows about 7.",
    words:[["frame","one still picture in an animation"],["% (modulo)","the remainder after dividing"],["nested loop","a loop inside a loop"],["redraw","sending a new picture to the lights"],["buffer","the board's tiny inbox for letters that arrive while it's busy"]]},
  string:{t:"Numbers and text are different", b:"To your board, 4 (a number) and \"4\" (a letter) are different things. <code>String(n)</code> turns a number into text so it can be glued onto a message: <code>\"SEALED:\" + String(4)</code> → <code>SEALED:4</code>. <code>toInt()</code> does the opposite.",
    rw:"A jersey number is printed text. You can't add two jerseys to get a score, but you can read one to find the player.",
    words:[["String()","number → text"]]},
  countdown:{t:"Counting backwards: 3 − step", b:"When <code>step</code> counts 0, 1, 2, 3, then <code>3 - step</code> counts 3, 2, 1, 0. Same loop, other direction.",
    rw:"A rocket countdown is the same count read backwards: T-minus is the total minus the time so far.", words:[]},
  i2c:{t:"I2C: two wires, many devices", b:"The screen talks over <b>I2C</b> (say \"I-squared-C\"): two wires shared by many devices. <b>SDA</b> carries the data, <b>SCL</b> is a clock that keeps both sides in step. Every device has an <b>address</b>. Your screen's is probably 0x27.", pic:PIC.mail,
    rw:"Mailboxes on one street. The mail carrier (your board) walks one road and delivers by house number. If the screen doesn't answer at 0x27, it may live at 0x3F: the wrong house number.",
    words:[["I2C","a two-wire way for chips to talk"],["SDA / SCL","data / clock"],["address","a device's number on the wires"],["0x","a number written in hex (counting in 16s)"],["LCD","liquid crystal display"]]},
  grid:{t:"The screen is a grid, and indexOf() splits a message", b:"16 columns, 2 rows, both counted from 0. <code>setCursor(0, 1)</code> moves to the start of row 2. Old letters stay until something writes over them.\n\n<code>indexOf('|')</code> finds where the | is. Everything before it is line 1, everything after it is line 2.", pic:PIC.grid,
    rw:"\"Stoneson, Morgan\" on a class list: find the comma, and the surname is before it, the first name after. Spreadsheet files (CSV) work exactly like this.",
    words:[["setCursor()","move the pen: column, row"],["indexOf()","where something first appears"],["substring(a, b)","the letters from a up to (not including) b"]]},
  elseif:{t:"else if: a staircase of checks", b:"Your board checks each condition from the top and stops at the first one that's true. Order matters: put the smallest limit first.", pic:PIC.stairs,
    rw:"Hurricane categories: Category 1 if winds are under 96 mph, else Category 2 if under 111, and so on.", words:[["else if","otherwise, check this"]]},
  random:{t:"random() isn't really random", b:"<code>random(48)</code> picks a whole number from 0 to 47. Computers can't roll dice, so they use a formula that only looks random. Restart the board and the crackle repeats exactly.",
    rw:"A company called Cloudflare films a wall of about 100 lava lamps and uses the blobs to help make truly random numbers. Speedrunners \"manipulate RNG\" because game randomness is a formula.",
    words:[["random()","a pseudo-random whole number"],["pseudo-random","looks random, comes from a formula"],["RNG","random number generator"]]},
  input:{t:"Inputs: the board can feel", b:"Until now the board only did things. A <b>digital input</b> lets it sense. <code>digitalRead(2)</code> is HIGH (touched) or LOW (not). <code>pinMode(2, INPUT)</code> tells pin 2 to listen.\n\n<code>loop()</code> runs thousands of times a second, so \"is it touched?\" counts one tap hundreds of times. Ask \"touched now, and not a moment ago?\" That instant is the <b>edge</b>.", pic:PIC.edge,
    rw:"A doorbell rings once per press however long you hold it. Holding jump doesn't make Mario jump 500 times.",
    words:[["input / output","sensing vs doing"],["digitalRead()","is this pin HIGH or LOW?"],["HIGH / LOW","on (5V) / off (0V)"],["pinMode()","set a pin to listen or talk"],["bool","a box that holds true or false"],["edge","the moment a signal changes"],["&&","and: both must be true"],["!","not"]]},
  array:{t:"Arrays: numbered lists", b:"An <b>array</b> is one name for a row of boxes. <code>STATES[0]</code> is the first box, <code>STATES[3]</code> the fourth. Your strand is an array too: lights numbered from 0.",
    rw:"A row of school lockers: one hallway, numbered doors. A playlist: track 0, track 1, track 2.", words:[["array","a numbered list of boxes"],["[ ]","which box"]]},
  timers:{t:"Many timers at once", b:"Each flare needs its own \"turn off at\" time. An array of 12 times, checked every loop, lets 12 flares fade on their own schedules without anything freezing.",
    rw:"A cook with 12 pots and 12 kitchen timers doesn't stare at one pot (that's delay()). They glance at all the timers and deal with whichever went off.",
    words:[["unsigned long","a box for very big positive numbers, like millis() times"]]},
  func:{t:"Functions: recipes with names", b:"A <b>function</b> is a chunk of code with a name. Write it once, use it by name. Its <b>parameters</b> are the blanks you fill in each time: <code>setArc(3, red)</code>.", pic:PIC.recipe,
    rw:"Ordering \"a burger, no pickles\". The kitchen already has the recipe; you only give the details.",
    words:[["function","named, reusable code"],["parameter","a blank you fill in when you use it"],["void","this function doesn't hand anything back"],["uint32_t","a box big enough for a whole colour"]]},
  intdiv:{t:"Whole-number division", b:"Whole numbers divide into whole numbers: <code>900 / 7</code> is 128, not 128.57. The leftover is thrown away (and <code>%</code> is what's left over).",
    rw:"9 slices of pizza shared by 4 people: everyone gets 2 (9 / 4 = 2) and 1 slice is left (9 % 4 = 1).", words:[["integer division","whole-number dividing; the remainder is dropped"]]},
  changing:{t:"Variables that change while running", b:"In this fight <code>pulseTime</code> changes every time Cygnus Lab sends GRAVITY. That's why it can't be a const. The code reads the box fresh every loop, so the heartbeat speeds up straight away.",
    rw:"A treadmill's speed setting: you change it while running, and the belt follows at once.", words:[]},
  lookup:{t:"A lookup table, and stepping back round", b:"<code>ORBIT[]</code> stores the <b>order</b> to visit the arcs in. The loop counts 0–11, and the array turns each count into the right arc.\n\nOne step back from position 0 should be 11, not −1. <code>(pos + 11) % 12</code> steps back without going below zero.",
    rw:"A seating chart turns \"seat 0, seat 1\" into names. And what time was it 2 hours before 1 o'clock? Not −1 o'clock: 11.", words:[["lookup table","an array that turns one number into another"]]},
  byte:{t:"A byte rolls over at 255", b:"Brightness lives in one <b>byte</b>: 8 on/off switches (<b>bits</b>) that count from 0 to 255. Ask for 256 and it rolls back to 0.", pic:PIC.odo,
    rw:"Pac-Man's level counter was one byte, so level 256 breaks the game. In 1996 the Ariane 5 rocket blew up 37 seconds after launch because a number was too big for its box.",
    words:[["bit","one on/off switch"],["byte","8 bits, 0 to 255"],["overflow","a number too big for its box wraps round"],["constrain()","keeps a number between a minimum and a maximum"]]},
};
const conceptPage=(keys, title)=>({title:title||"New idea", html:()=>keys.map(k=>concept(CONCEPTS[k])).join("")});
function insertPages(id, at, make){ const L=LEVELS[id], orig=L.pages; L.pages=ctx=>{ const p=orig(ctx); const add=make(ctx); p.splice(at<0?p.length+at:at,0,...add); return p; }; }

// ---------- Predict: read the code, guess what the desk will do (+10 RP either way) ----------
S.pred=S.pred||{};
function predictPage(id, P){
  return {title:"Predict", nextLabel:"Next →", html:()=>`<p>Read this before you type it. <b>What will happen?</b> Any answer earns +10 RP. Guessing is the point.</p>
    <pre class="code">${esc(P.code)}</pre><p class="action">${P.q}</p>
    <div class="choices">${shuffle(P.a.map((a,k)=>[a,k])).map(([a,k])=>`<button data-pr="${k}">${esc(a)}</button>`).join("")}</div><div id="prEx"></div>`,
    wire:upd=>document.querySelectorAll("[data-pr]").forEach(b=>b.onclick=()=>{
      const k=+b.dataset.pr; document.querySelectorAll("[data-pr]").forEach(x=>{ x.disabled=true; if(x.dataset.pr==="0") x.classList.add("right"); }); if(k) b.classList.add("wrong");
      S.pred=S.pred||{}; if(!S.pred[id]){ S.pred[id]=k===0?"right":"wrong"; save(); addRP(10); }
      $("#prEx").innerHTML=`<div class="explain"><b style="color:${k?"var(--warn)":"var(--good)"}">${k?"Good guess. Here's what really happens:":"Exactly right."}</b> ${esc(P.why)}<br><span class="dim">Now type it in, upload, and see if your desk agrees.</span></div>`;
      sfx("ding"); upd(); }),
    ready:()=>!!document.querySelector("[data-pr].right")};
}
// ---------- "Already know this?": one hard tracing question. Right → skip to the check (+20 RP) ----------
function skipBox(ctx, Q, jump){
  const box=$("#skipBox"); if(!box) return;
  box.innerHTML=`<div class="skipbox"><button class="small" id="skBtn">⚡ Already know this? Prove it and skip ahead</button><div id="skQ"></div></div>`;
  $("#skBtn").onclick=()=>{ $("#skBtn").remove();
    $("#skQ").innerHTML=`<p style="margin:.3em 0"><b>${esc(Q.q)}</b></p><div class="choices">${shuffle(Q.a.map((a,k)=>[a,k])).map(([a,k])=>`<button data-sk="${k}">${esc(a)}</button>`).join("")}</div><div id="skM"></div>`;
    document.querySelectorAll("[data-sk]").forEach(b=>b.onclick=()=>{ document.querySelectorAll("[data-sk]").forEach(x=>x.disabled=true);
      if(b.dataset.sk==="0"){ b.classList.add("right"); if(!(S.skipped||{})[ctx.id]){ S.skipped=S.skipped||{}; S.skipped[ctx.id]=1; save(); addRP(20); }
        $("#skM").innerHTML=`<div class="status good">Correct. ${esc(Q.why)}\nSkipping to the check. The code is still there if you need it: press Back.</div>`; sfx("win"); setTimeout(jump, 900); }
      else { b.classList.add("wrong"); $("#skM").innerHTML=`<div class="status warn">Not quite. ${esc(Q.why)}\nDo the level. It'll make sense by the end.</div>`; } }); };
}

// ---------- fading help: Days 4–5 fill in a blank, Days 6–7 try it from words first ----------
function fadeCode(code, o){
  const id="fd"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const el=document.getElementById(id); if(!el) return;
    const reveal=()=>{ el.outerHTML=codeBlock(code); };
    if(o.blank){ const go=()=>{ const v=el.querySelector("input").value.replace(/\s/g,""); if(o.ok.some(a=>a.replace(/\s/g,"")===v)){ sfx("ding"); reveal(); } else el.querySelector(".fm").innerHTML=`<div class="status warn">Not that. ${esc(o.hint)}</div>`; };
      el.querySelector(".fgo").onclick=go; el.querySelector("input").onkeydown=e=>{ if(e.key==="Enter") go(); }; }
    el.querySelector(".fshow").onclick=reveal; });
  if(o.blank) return `<div class="fadebox" id="${id}"><b>Fill in the blank.</b> <span class="dim">The full code (with Copy) appears when you get it.</span><pre class="code">${esc(code.replace(o.blank,"____"))}</pre>
    <div class="row"><code>____</code> = <input style="width:12em" autocomplete="off" aria-label="The missing part"><button class="small fgo">Check</button><button class="small fshow">Show me</button></div><div class="fm"></div></div>`;
  return `<div class="fadebox" id="${id}"><b>Try writing it yourself first.</b><ol>${o.words.map(w=>`<li>${w}</li>`).join("")}</ol><div class="row"><button class="small fshow">Show the lab's code</button></div></div>`;
}

// ---------- Bug Checklist (the card in the kit) ----------
const BUGS=[["Say what you expected, and what actually happened.","Half of all bugs are found here."],
  ["Check the Serial Monitor.","Is the board saying anything at all? If it's silent, the problem is the upload or the cable, not your idea. (Click Unlink here first.)"],
  ["Check the wires.","Unplug first. Data on the right pin? 5V and GND the right way round?"],
  ["Change one thing at a time.","Then upload and look again."],
  ["Explain it to a cat.","Read your code out loud, line by line, to a cat (or anyone). Programmers do this with a rubber duck. Saying it slowly makes you notice what the code really says."]];
function openBugs(){ modal(`<h2>🐞 The Lab's Bug Checklist</h2><p class="dim" style="margin-top:0">Same as the card in your kit. Every bug in this lab has been found with it.</p>${BUGS.map(([a,b],i)=>`<div class="bugstep"><b>${i+1}. ${a}</b><br><span class="dim">${b}</span></div>`).join("")}`); }
const bugTip=(n)=>`<div class="bugstep"><b>Bug Checklist, step ${n}: ${BUGS[n-1][0]}</b><br><span class="dim">${BUGS[n-1][1]}</span><div class="row" style="margin-top:6px"><button class="small" onclick="openBugs()">🐞 Open the whole checklist</button></div></div>`;
// The Glossary now holds every word taught so far, and the Bug Checklist.
$("#glossBtn").onclick=()=>modal(`<h2>📖 Lab Glossary</h2><div class="row" style="margin-top:0"><button class="small" id="gBugs">🐞 Bug Checklist</button></div><p class="dim">Every word the lab has taught you so far.</p>
  <dl class="gloss">${[...GLOSSARY, ...Object.entries(S.words||{})].map(([t,d])=>`<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>`, ()=>{ $("#gBugs").onclick=openBugs; });

// ---------- where each piece goes ----------
const TEACH={
  "2-2":{concepts:[[-1,["circuit","address"],"How the strand works"]]},
  "2-3":{concepts:[[1,["forloop"],"New ideas: loops and power"],[1,["vars","rgb"],"New ideas: the field"]],
    predict:{code:`for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {\n  field.setPixelColor(i, field.Color(80, 180, 255));\n}\nfield.show();`, q:"With this code, what will your desk do?",
      a:["Only the core glows icy blue. The arcs stay dark.","Every light glows icy blue.","The arcs glow blue and the core stays dark.","Nothing, until Cygnus Lab sends a command."], why:"The loop starts at ARC_LIGHTS (48), the first core light. Lights 0 to 47 are the arcs, and nothing tells them to turn on."},
    skip:{q:"for (int i = 48; i < 86; i++) — how many lights does this loop colour?", a:["38","86","48","37"], why:"From 48 up to 85: 86 − 48 = 38."}},
  "3-2":{concepts:[[0,["zero"]]]},
  "3-3":{concepts:[[0,["modulo"]]],
    predict:{code:`int step = (millis() / 150) % 4;\n...\nif (k == step) /* bright */ else /* dim */`, q:"What will your outer dome do?",
      a:["One bright light runs up every outer arc together, over and over","The arcs light one at a time around the dome","Everything blinks on and off together","The whole dome slowly fades in"], why:"step counts 0, 1, 2, 3 and loops. On every arc, the light at position step is bright, so all six arcs climb together."},
    skip:{q:"millis() is 1000. What is (1000 / 150) % 4?", a:["2","6","0","1"], why:"1000 / 150 = 6 whole frames, and 6 % 4 = 2."}},
  "4-2":{concepts:[[0,["countdown"]]],
    predict:{code:`if (k == 3 - step) /* bright */`, q:"While the outer dome climbs, what does the inner dome do?",
      a:["Runs the same ripple top to bottom","Climbs bottom to top with the outer dome","Stays dark","Spins around the core"], why:"3 − step counts 3, 2, 1, 0 while step counts up, so the bright light moves down."},
    skip:{q:"step is 1. Which position is bright on the inner dome, if k == 3 - step?", a:["2","1","3","0"], why:"3 − 1 = 2."}},
  "4-3":{concepts:[[1,["i2c"]],[4,["grid"]]],
    predict:{code:`String words = msg.substring(4);\nint bar = words.indexOf('|');\n...\nscreen.print(words.substring(bar + 1));`, q:"The lab sends SAY:HI|NOVA. What's on line 2?",
      a:["NOVA","HI","HI|NOVA","|NOVA"], why:"substring(bar + 1) starts one past the |, so line 2 gets everything after it."},
    skip:{q:"words is \"GAS|LEVEL 2\". What is words.indexOf('|')?", a:["3","4","2","-1"], why:"G is 0, A is 1, S is 2, | is 3."}},
  "5-2":{concepts:[[0,["random"]]],
    predict:{code:`for (int n = 0; n < 6; n++) {\n  int i = random(ARC_LIGHTS);\n  field.setPixelColor(i, /* bright */);\n}`, q:"What will your arcs do?",
      a:["Dim violet, with 6 random lights flashing bright, changing every 60 ms","The same 6 lights flash every time","Every light flashes white at once","The lights go out one by one"], why:"Every 60 ms everything goes dim, then 6 random lights get bright. A new random 6 each time."},
    skip:{q:"random(ARC_LIGHTS) — what's the biggest number it can give?", a:["47","48","255","86"], why:"random(48) gives 0 up to 47. Never 48."}},
  "5-3":{concepts:[[1,["input","array"]]],
    predict:{code:`bool touched = digitalRead(TOUCH_PIN) == HIGH;\nif (touched && !wasTouched) {\n  mode = (mode + 1) % 4;\n}\nwasTouched = touched;`, q:"You press and hold the pad for 2 seconds. How many times does the state change?",
      a:["Once","About 2,000 times","Twice","Never, until you let go"], why:"Only the moment it goes from not-touched to touched counts. Holding it changes nothing."},
    skip:{q:"mode is 3 (PLASMA) and he taps. What is (mode + 1) % 4?", a:["0","4","3","1"], why:"(3 + 1) % 4 = 0: back to SOLID."}},
  "6-2":{concepts:[[0,["func"]]],
    predict:{code:`void setArc(int arc, uint32_t color) {\n  for (int k = 0; k < 4; k++) {\n    field.setPixelColor((arc - 1) * 4 + k, color);\n  }\n}\n\nsetArc(3, field.Color(255, 0, 0));`, q:"Which lights turn red?",
      a:["8, 9, 10, 11","3, 4, 5, 6","12, 13, 14, 15","0, 1, 2, 3"], why:"(3 − 1) × 4 = 8, then 8 + 0 up to 8 + 3."},
    skip:{q:"setArc(12, c) — which light does it start at?", a:["44","48","12","40"], why:"(12 − 1) × 4 = 44. Arc 12 is lights 44 to 47."}},
  "6-3":{concepts:[[0,["intdiv"]]],
    predict:{code:`int stage = (millis() / (pulseTime / 3)) % 3;`, q:"pulseTime is 900. How long does each stage last?",
      a:["300 ms","900 ms","3 ms","100 ms"], why:"900 / 3 = 300. Three stages of 300 ms make one 900 ms heartbeat."},
    skip:{q:"pulseTime is 900 and millis() is 1000. What is (1000 / 300) % 3?", a:["0","1","2","3"], why:"1000 / 300 = 3 (whole numbers), and 3 % 3 = 0: the outer dome."}},
  "7-2":{concepts:[[0,["lookup"]]],
    predict:{code:`const int ORBIT[] = {1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 6, 12};\nint pos = 0;\nsetArc(ORBIT[(pos + 11) % 12], tail);`, q:"pos is 0. Which arc gets the tail?",
      a:["Arc 12","Arc 1","Arc 11","None: it crashes"], why:"(0 + 11) % 12 = 11, and ORBIT[11] is 12."},
    skip:{q:"pos is 5. Which arc is bright, if it's ORBIT[pos]?", a:["9","5","6","3"], why:"ORBIT[5] is the sixth box: 1, 7, 2, 8, 3, 9."}},
};
for(const [id,c] of Object.entries(TEACH)){
  // Insert from the back so earlier positions stay right.
  [...(c.concepts||[])].sort((a,b)=>(b[0]<0?99:b[0])-(a[0]<0?99:a[0])).forEach(([at,keys,title])=>insertPages(id, at, ()=>keys.map(k=>conceptPage([k],title))));
  // Predict pages removed Dec 16 (user: no guessing questions before an upload/type-in). predictPage() kept unused.
  if(false && c.predict){ const L=LEVELS[id], orig=L.pages; L.pages=ctx=>{ const p=orig(ctx); const i=p.findIndex(x=>x.title==="New idea"||/^New ideas/.test(x.title)); const last=[...p.keys()].filter(k=>/^New idea/.test(p[k].title)).pop(); p.splice((last!=null?last:i)+1,0,predictPage(id,c.predict)); return p; }; }
  if(c.skip) LEVELS[id].skip=c.skip;
}
// Concepts for the bosses go in their briefings.
Object.assign(LEVELS["2-4"],{concept:()=>concept(CONCEPTS.ifelse)});
Object.assign(LEVELS["3-4"],{concept:()=>concept(CONCEPTS.string)});
Object.assign(LEVELS["4-4"],{concept:()=>concept(CONCEPTS.elseif)});
Object.assign(LEVELS["5-5"],{concept:()=>concept(CONCEPTS.timers)});
Object.assign(LEVELS["6-4"],{concept:()=>concept(CONCEPTS.changing)});

// =========================================================
//  STOPPING POINTS: break screen, welcome back, snack time
// =========================================================
const SHIFT_BEFORE=new Set(["1-3","1-5","2-3","2-4","3-4","4-3","4-4","5-3","5-5","6-2","6-4","7-3"]);
{ const orig=continueButtons;
  continueButtons=function(id){ const html=orig(id); const {next}=nextOf(id);
    if(next && SHIFT_BEFORE.has(next) && !S.done[next]) setTimeout(()=>{ const c=$("#contBtn"); if(c) c.onclick=()=>showShift(next); });
    return html; }; }
function showShift(next){
  clearView(); const L=LEVELS[next];
  $("#view").innerHTML=`<div class="panel daydone" id="shiftPanel">
    ${dir(`Good place for a break. Your progress is saved.\n\nNext up: ${L.title}.`)}
    <div class="row" style="justify-content:center"><button id="shEnd">Stop for now</button><button class="primary" id="shGo">Keep going →</button></div></div>`;
  $("#shGo").onclick=()=>showLevel(next);
  $("#shEnd").onclick=()=>{ clearView(); $("#view").innerHTML=`<div class="panel daydone">
    <h1 class="bigalert">See you next time</h1>${bench()}
    <p style="text-align:center">The crew settles on the bench. Next time, you start at <b>${esc(L.title)}</b>.</p>
    <p class="dim" style="text-align:center">Saving today's sketch in the Lab Notebook means it'll be waiting next time, on any computer.</p>
    <div class="row" style="justify-content:center"><button class="primary" id="shNb">📓 Lab Notebook</button><button id="shMap">Back to lab map</button></div></div>`;
    $("#shNb").onclick=()=>openNotebook(next); $("#shMap").onclick=showMap; toast("✓ Progress saved",""); window.scrollTo(0,0); };
  window.scrollTo(0,0);
}
{ const orig=completeLevel;
  completeLevel=function(id){ const r=orig(id); S.last={id, t:Date.now()}; save(); return r; }; }
let welcomed=false;
function welcomeBack(){
  if(welcomed) return; welcomed=true;
  if(!S.last || !LEVELS[S.last.id] || Date.now()-S.last.t < 20*60*1000) return;
  $("#view").insertAdjacentHTML("afterbegin",`<div class="panel" id="wBack" style="border-color:var(--warn);padding:12px 16px">
    <b>Welcome back, ${esc(PLAYER)}.</b> Last time you finished Day ${S.last.id.split("-")[0]} · ${esc(LEVELS[S.last.id].title)}. Pick up where you left off with the big button.
    <div class="row" style="margin-top:6px"><button class="small" id="wbNb">📓 Open the Lab Notebook</button><button class="small" id="wbX">Got it</button></div></div>`);
  $("#wbNb").onclick=()=>openNotebook(S.last.id); $("#wbX").onclick=()=>$("#wBack").remove();
}
setTimeout(()=>{ if(!document.hidden) toast("🐈 COOKIE","Cookie thinks it's snack time. A break counts as lab work."); }, 45*60*1000);

{ const prev=afterMap;
  afterMap=function(){ prev(); welcomeBack();
    if(S.done["7-4"] && !$("#flBtn")) { const gb=document.querySelector(".glitchbar"); if(gb) gb.insertAdjacentHTML("afterend",`<div class="panel" style="border-color:#ffdc42;padding:12px 16px"><b style="color:#ffdc42">🎨 Free Lab is open</b> <span class="dim">Paint the cage with code. Six missions, then your own patterns.</span><div class="row"><button class="primary" id="flBtn">Open Free Lab</button></div></div>`), $("#flBtn").onclick=showFreeLab; } }; }
// Small caps labels were 12px. The checklist floor is 13px (the 7-1 timestamps are a clue, so they must be readable).
document.head.insertAdjacentHTML("beforeend", `<style>:is(#view,#modalRoot,body) :is(.ct,.loc,.lt,.gl,.ts,kbd){font-size:13px}
/* white on the red fight button was 3.4:1; dark text passes */
button.primary.danger{color:#1b0306;font-weight:800}</style>`);

// =========================================================
//  SCREEN ↔ DESK: the desk mirror, the message strip, "which one is your desk?",
//  the troubleshooter (code or wires?), wiring records, arc roll-call, tap-a-line lights
// =========================================================
document.head.insertAdjacentHTML("beforeend", `<style>
.mirror{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:start;background:#08021a;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:10px 0}
@media(max-width:520px){.mirror{grid-template-columns:1fr}}
.mirror .mt{font:800 13px var(--mono);letter-spacing:.1em;color:var(--pink);margin-bottom:4px}
.mlcd{background:#0b3a1a;color:#b2f16a;font:700 14px/1.35 var(--mono);border-radius:6px;padding:5px 8px;white-space:pre;border:2px solid #1f5a2c;margin-top:6px;overflow:hidden}
.mpad{display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:13px;color:var(--dim)}
.mpad i{width:22px;height:22px;border-radius:50%;background:#2a1d5a;border:2px solid #5ef1ff;display:inline-block}
.mpad i.on{background:#5ef1ff;box-shadow:0 0 14px #5ef1ff}
.mstrip{font:13px/1.5 var(--mono);background:#0f0628;border:1px solid var(--line);border-radius:10px;padding:6px 10px;margin-top:8px;min-height:2.6em;max-height:9.5em;overflow:auto}
.mstrip .o{color:#5ef1ff}.mstrip .i{color:#b2f16a}.mstrip .h{color:var(--dim)}
.pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin:8px 0}
.pick button{padding:8px;display:grid;justify-items:center;gap:4px;font-size:14px}
.pick button .pc{width:110px;height:110px}
.sym{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.fixlist{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:10px 14px;margin-top:8px}
.fixlist li{margin:4px 0}
.wrec{display:grid;grid-template-columns:minmax(0,1fr) 9em;gap:6px 10px;align-items:center;margin-top:8px;font-size:15px}
.wrec select{background:#0f0628;color:var(--text);border:1px solid var(--line);border-radius:8px;padding:6px}
.cl{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;align-items:start}
@media(max-width:560px){.cl{grid-template-columns:1fr}}
.cl .ln{display:block;width:100%;text-align:left;font:13px/1.5 var(--mono);background:#0f0628;border:1px solid var(--line);border-radius:8px;padding:6px 8px;margin:0 0 6px;white-space:pre-wrap;color:#cfe9ff}
.cl .ln.on{border-color:var(--yellow);background:#2a2208}
.rollnum{font:900 56px/1 var(--mono);color:#ff5f5f;text-align:center;margin:6px 0}
</style>`);

// ---- what the desk should be doing: one frame of a pattern ----
const KIND_OF_STATE={SOLID:"solid",LIQUID:"ripple",GAS:"spin",PLASMA:"crackle",COLLAPSE:"pulse",HORIZON:"horizon"};
const DAY_KIND={2:"solid",3:"ripple",4:"spin",5:"crackle",6:"pulse",7:"horizon"};
const LEVEL_KIND={"2-3":"solid","3-3":"ripple","4-2":"spin","4-3":"spin","5-2":"crackle","5-3":"crackle","5-4":"hot","6-2":"crackle","6-3":"pulse","7-2":"horizon"};
const DECOY={solid:"allblue",ripple:"solid",spin:"ripple",crackle:"spin",hot:"crackle",pulse:"crackle",horizon:"pulse",allblue:"solid"};
const KIND_WORDS={walk:"One white arc walking round",solid:"Icy blue core, arcs dark",allblue:"Everything icy blue",ripple:"Outer dome ripples blue",spin:"Two domes, spinning opposite ways",crackle:"Violet crackle",hot:"Crackle, hotter and whiter",pulse:"White pulse: outside, inside, core",horizon:"A ring orbiting a dark core",dark:"Nothing lit"};
const OFF="#1a1236";
function deskFrame(kind,t){
  const col=Array.from({length:12},(_,i)=>{
    switch(kind){
      case "allblue": return "#50b4ff";
      case "ripple": return i<6 ? ((t+i)%4===0?"#4aa8ff":"#13305a") : OFF;
      case "spin": return i<6 ? ((t+i)%4===0?"#4aa8ff":"#13305a") : ((t-i+40)%4===0?"#a13cff":"#2a1050");
      case "crackle": return Math.random()<.3?"#ffd6ff":"#3a0a5a";
      case "hot": return Math.random()<.35?"#ffffff":"#7a2a8a";
      case "pulse": { const s=t%3; return (s===0&&i<6)||(s===1&&i>=6)?"#ffffff":OFF; }
      case "horizon": { const ORB=[1,7,2,8,3,9,4,10,5,11,6,12]; const p=t%12; return i+1===ORB[p]?"#ffffff":i+1===ORB[(p+11)%12]?"#3c1460":"#0a0618"; }
      case "walk": return i===t%12?"#ffffff":OFF;
      default: return OFF; } });
  const core = kind==="dark"||kind==="walk"?"#0a0618" : kind==="pulse" ? (t%3===2?"#ffffff":OFF) : kind==="horizon"?"#000" : "#50b4ff";
  return {colors:col, core};
}
const kindMs=k=>k==="crackle"||k==="hot"?120:k==="horizon"?110:300;
function animCage(el, kindRef, o={}){
  let t=0; const iv=setInterval(()=>{ if(!document.body.contains(el)) return clearInterval(iv); t++;
    const k=typeof kindRef==="function"?kindRef():kindRef; const f=deskFrame(k,t);
    if(o.overlay) o.overlay(f.colors);
    el.innerHTML=cageSVG({colors:f.colors, core:f.core, labels:false, ring:k==="horizon"?44:0, id:"c"+Math.random().toString(36).slice(2,6)}); }, typeof kindRef==="string"?kindMs(kindRef):110);
  cleanup.push(()=>clearInterval(iv));
}

// ---- everything the lab sends, everyone can hear ----
const SENT_HOOKS=new Set();
{ const orig=Device.send; Device.send=function(line){ SENT_HOOKS.forEach(f=>{ try{ f(line); }catch(e){} }); return orig.call(this,line); }; }
const onSent=fn=>{ SENT_HOOKS.add(fn); cleanup.push(()=>SENT_HOOKS.delete(fn)); };
const onHeard=fn=>{ const off=Device.onLine(fn); cleanup.push(off); };

// ---- the message strip: lab → board, board → lab ----
function startStrip(el){
  if(!el) return; const add=(cls,txt)=>{ if(!document.body.contains(el)) return;
    if(el.querySelector(".h0")) el.innerHTML=""; el.insertAdjacentHTML("beforeend",`<div class="${cls}">${esc(txt)}</div>`); while(el.children.length>14) el.firstChild.remove(); el.scrollTop=el.scrollHeight; };
  el.innerHTML=`<span class="h h0">Messages between Cygnus Lab and your board appear here.</span>`;
  onSent(l=>{ l=l.trim(); if(l) add("o","lab → board   "+l); });
  onHeard(l=>{ l=l.trim(); if(!l||l==="LAB:HELLO") return; add("i","board → lab   "+l); });
}

// ---- the desk mirror ----
function deskMirror(holder, kind, o={}){
  const el=typeof holder==="string"?$(holder):holder; if(!el) return;
  const day=o.day||+(CUR||"2")[0]; let k=kind;
  const lcd = day>=5 ? ["STATE: "+(Object.keys(KIND_OF_STATE).find(s=>KIND_OF_STATE[s]===kind)||"PLASMA"),"FIELD LEVEL 1"] : day===4 ? ["STATE: GAS","FIELD LEVEL 1"] : null;
  const flash={}; const sid="ms"+Math.random().toString(36).slice(2,6);
  el.innerHTML=`<div class="mirror"><div><div class="mt">YOUR DESK SHOULD LOOK LIKE THIS</div><div class="mcage"></div>
    ${lcd?`<div class="mlcd" aria-label="What your screen should say"></div>`:""}${day>=5?`<div class="mpad"><i></i> touch pad</div>`:""}</div>
    <div><b class="mk"></b><div class="mstrip" id="${sid}"></div>${o.after||""}</div></div>`;
  const cage=el.querySelector(".mcage"), lcdEl=el.querySelector(".mlcd"), pad=el.querySelector(".mpad i");
  const drawLcd=()=>{ if(lcdEl) lcdEl.textContent=lcd.map(s=>(s+"                ").slice(0,16)).join("\n"); };
  const setKind=nk=>{ k=nk; el.querySelector(".mk").textContent=KIND_WORDS[k]||""; };
  setKind(k); drawLcd(); startStrip(el.querySelector(".mstrip"));
  animCage(cage, ()=>k, {overlay:cols=>{ const now=Date.now(); for(const a in flash){ if(flash[a].until>now) cols[a-1]=flash[a].c; else delete flash[a]; } }});
  onSent(l=>{ let m; l=l.trim();
    if((m=l.match(/^LEAK:(\d+)$/))) flash[+m[1]]={c:"#ff2a2a",until:Date.now()+600};
    else if((m=l.match(/^FLARE:(\d+)$/))) flash[+m[1]]={c:"#ffffff",until:Date.now()+300};
    else if(l==="FLARE:ALL") for(let a=1;a<=12;a++) flash[a]={c:"#ffffff",until:Date.now()+300};
    else if((m=l.match(/^SAY:(.*)$/))&&lcd){ const [a,b=""]=m[1].split("|"); lcd[0]=a; lcd[1]=b; drawLcd(); }
    else if((m=l.match(/^PRESSURE:(-?\d+)$/))&&lcd){ const p=+m[1]; lcd[1]="FIELD LEVEL "+(p<30?1:p<60?2:p<85?3:4); drawLcd(); } });
  onHeard(l=>{ let m; l=l.trim();
    if((m=l.match(/^(?:MODE|FIELD):(\w+)$/)) && KIND_OF_STATE[m[1]]){ setKind(KIND_OF_STATE[m[1]]); if(lcd&&day>=5){ lcd[0]="STATE: "+m[1]; drawLcd(); } }
    if(/^MODE:/.test(l) && pad){ pad.classList.add("on"); setTimeout(()=>pad.classList.remove("on"),250); } });
}

// ---- the troubleshooter: what do you see? ----
S.wires=S.wires||{};
const WIRE_SETS={
  strand:{title:"Strand",day:2,rows:[["Strand data → pin 6","data"],["Strand red → 5V","5V"],["Strand white or black → GND","GND"]]},
  screen:{title:"Screen",day:4,rows:[["Screen SDA → A4","SDA"],["Screen SCL → A5","SCL"],["Screen VCC → 5V","VCC"],["Screen GND → GND","GND"]]},
  pad:{title:"Touch pad",day:5,rows:[["Pad SIG → pin 2","SIG"],["Pad VCC → 5V","VCC"],["Pad GND → GND","GND"]]}};
const WIRE_COLOURS=["","red","black","white","yellow","green","blue","orange","brown","purple","grey"];
function wireRecordHTML(key, bare){ const W=WIRE_SETS[key], r=S.wires[key]||{};
  return `${bare?`<p class="dim" style="margin:0">If something breaks later, Cygnus Lab shows you this.</p>`:`<div class="learn"><div class="lt">YOUR WIRING RECORD · ${W.title}</div><p style="margin:0">Which colour wire did you use for each? If something breaks later, Cygnus Lab shows you this.</p>`}
    <div class="wrec">${W.rows.map(([label,k])=>`<span>${label}</span><select data-wr="${key}|${k}" aria-label="${esc(label)}">${WIRE_COLOURS.map(c=>`<option ${r[k]===c?"selected":""} value="${c}">${c||"choose…"}</option>`).join("")}</select>`).join("")}</div>${bare?"":"</div>"}`; }
function wireRecordWire(){ document.querySelectorAll("[data-wr]").forEach(s=>s.onchange=()=>{ const [k,w]=s.dataset.wr.split("|"); S.wires[k]=S.wires[k]||{}; S.wires[k][w]=s.value; save(); }); }
function wireRecordSummary(day){ const out=Object.entries(WIRE_SETS).filter(([k,W])=>W.day<=day && S.wires[k]).map(([k,W])=>`<b>${W.title}:</b> `+W.rows.map(([l,w])=>`${l.split(" → ")[1]} ← ${S.wires[k][w]||"?"} wire`).join(" · "));
  return out.length?`<div class="fixlist"><b>Your wiring record</b><br>${out.join("<br>")}</div>`:`<p class="dim">Tip: you can note which colour wire went where on the wiring pages. Then it shows up here.</p>`; }
const SYMPTOMS=[
  {k:"none",d:2,label:"Nothing lights up",wire:true,fix:["Unplug the USB cable first.","The strand's data wire goes to pin 6, and <code>FIELD_PIN</code> is 6.","The strand has an IN end and an OUT end (look for the arrow on the first pebble). Data must go into the IN end.","5V to 5V and GND to GND. Swapped, nothing lights.","Then plug in and upload again."]},
  {k:"some",d:2,label:"Only some lights work",wire:true,status:true,fix:["Count your pebbles. <code>ALL_LIGHTS</code> must be that number.","If the dark part starts at the same pebble every time, the joint just before it is loose. Wiggle gently with the USB unplugged, then reconnect."]},
  {k:"colours",d:2,label:"Colours are wrong (red looks green)",fix:["Some strands want their colours in a different order. In the <code>Adafruit_NeoPixel field(…)</code> line, change <code>NEO_RGB</code> to <code>NEO_GRB</code> and upload again."]},
  {k:"flicker",d:2,label:"Flickers or random colours",wire:true,status:true,fix:["GND from the strand must go to your board's GND.","Keep <code>MAX_BRIGHT</code> at 30 or lower. USB can't power more.","Try a different USB port or cable."]},
  {k:"pattern",d:2,label:"Lights work, but the pattern is different",code:true,fix:["Your wires are fine: the lights obey your code. So it's the code.","Did the upload say <b>Done uploading</b>?","Is the new pattern inside <code>loop()</code>, not inside the <code>if (Serial.available() > 0)</code> part?","Compare your code line by line with the lab's (Show me on the code page)."]},
  {k:"lcdtext",d:4,label:"Screen lights up but shows no text",wire:true,fix:["Turn the small screw on the blue box on the back of the screen, slowly, while it's on. That's the contrast.","Some screens use address <code>0x3F</code> instead of <code>0x27</code>. Change it in the <code>LiquidCrystal_I2C screen(…)</code> line."]},
  {k:"lcdbox",d:4,label:"Screen shows a row of boxes",fix:["Boxes mean the screen has power but your code never set it up. Check <code>screen.init();</code> and <code>screen.backlight();</code> are in <code>setup()</code>.","Then try the contrast screw."]},
  {k:"lcddark",d:4,label:"Screen stays completely dark",wire:true,fix:["Screen VCC to 5V, GND to GND.","SDA to A4 and SCL to A5. Swapped, the screen stays blank."]},
  {k:"pad",d:5,label:"Touching the pad does nothing",wire:true,fix:["Pad SIG goes to pin 2, and <code>TOUCH_PIN</code> is 2.","Pad VCC to 5V, GND to GND. A small light on the pad should glow when you touch it.","If the pad's light works but Cygnus Lab sees nothing, it's the code: check <code>pinMode(TOUCH_PIN, INPUT);</code> in <code>setup()</code>."]}];
function troubleshoot(el, day){
  if(!el) return; day=day||+(CUR||"2")[0];
  el.innerHTML=`<div class="fixlist"><b>What do you see on your desk?</b><div class="sym">${SYMPTOMS.filter(s=>s.d<=day).map(s=>`<button class="small" data-sym="${s.k}">${s.label}</button>`).join("")}</div><div id="symOut"></div></div>`;
  el.querySelectorAll("[data-sym]").forEach(b=>b.onclick=async()=>{ const s=SYMPTOMS.find(x=>x.k===b.dataset.sym); const out=$("#symOut");
    out.innerHTML=`<p class="dim">${s.code?"🧩 This one is the <b>code</b>.":s.wire?"🔌 Your board answered Cygnus Lab, so the code is running. This is almost always a <b>wire</b>.":"⚙ One line of setup code."}</p><ol>${s.fix.map(f=>`<li>${f}</li>`).join("")}</ol>${s.wire?wireRecordSummary(day):""}<div id="stOut"></div>${bugTip(s.code?4:3)}`;
    if(s.status && Device.connected){ const r=await Device.ask("STATUS?", l=>/^STATUS:/.test(l), 300, 1500); const so=$("#stOut"); if(!so) return;
      if(!r) so.innerHTML=`<p class="dim">(Cygnus Lab asked your board <code>STATUS?</code> and got no answer. That part of your code is from Day 2's "Answer Cygnus Lab" page.)</p>`;
      else { const [n,br]=r.slice(7).split(",").map(Number); so.innerHTML=`<div class="status ${br>30?"warn":"good"}">Your board says: ${n} lights, brightness ${br}. ${br>30?"Brightness over 30 can flicker on USB. Set MAX_BRIGHT back to 30.":`Count your pebbles: are there exactly ${n}?`}</div>`; } } });
}

// ---- "Which one is your desk doing?" (replaces the old yes/no) ----
const _shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
lookAtDesk=function(ctx, question){
  const kind=LEVEL_KIND[ctx.id]||DAY_KIND[+ctx.id[0]]||"solid"; const opts=_shuffle([kind, DECOY[kind], "dark"]);
  $("#ck2").innerHTML=`<p class="action">Your board answered. Now look up at your desk. Which one looks most like it?</p>
    <div class="pick">${opts.map((k,i)=>`<button data-pk="${k}"><div class="pc" id="pk${i}"></div><span>${KIND_WORDS[k]}</span></button>`).join("")}</div>
    <div class="row"><button class="small" id="pkNone">None of these</button></div><div id="lkM"></div>`;
  opts.forEach((k,i)=>animCage($("#pk"+i), k));
  document.querySelectorAll("[data-pk]").forEach(b=>b.onclick=()=>{ const k=b.dataset.pk;
    if(k===kind){ sfx("ding"); $("#lkM").innerHTML=`<div class="status good">That's the one. Screen and desk agree.</div>`; setTimeout(()=>ctx.pass(),500); return; }
    if(k==="dark"){ $("#lkM").innerHTML=`<div class="status warn">The board answered, so your code runs. If nothing lights, it's almost always a wire.</div><div id="tsh"></div>`; troubleshoot($("#tsh")); $("#tsh [data-sym=none]")?.click(); return; }
    $("#lkM").innerHTML=`<div class="status warn">Your lights work, but they're running a different pattern from the working code on Cygnus Lab.</div><div id="tsh"></div>`; troubleshoot($("#tsh")); $("#tsh [data-sym=pattern]")?.click(); });
  $("#pkNone").onclick=()=>{ $("#lkM").innerHTML=`<div id="tsh"></div>`; troubleshoot($("#tsh")); };
};

// ---- mirror + strip on every check page, mirror in every fight ----
{ const origAsk=askCheck; askCheck=function(ctx,o){ const pg=origAsk(ctx,o); const h=pg.html, w=pg.wire;
    pg.html=()=>{ const x=h(); return x+(x.includes('id="ckMirror"')?"":`<div id="ckMirror"></div>`)+`<details style="margin-top:6px"><summary class="dim" style="cursor:pointer">Something's wrong on my desk</summary><div id="ckTs"></div></details>`; };
    pg.wire=(...a)=>{ w&&w(...a); const day=+ctx.id[0]; if(day>=2) deskMirror("#ckMirror", LEVEL_KIND[ctx.id]||DAY_KIND[day]||"solid"); else startStripOnly("#ckMirror"); troubleshoot($("#ckTs"), day); };
    return pg; }; }
function startStripOnly(sel){ const el=$(sel); if(!el) return; el.innerHTML=`<div class="mstrip"></div>`; startStrip(el.firstChild); }
{ const B=RENDER.boss2, w=B.wire; B.wire=(id,L)=>{ w(id,L);
    const area=$("#bossArea"); const mo=new MutationObserver(()=>{ const bv=$("#bvis"); if(bv && !$("#bossMirror")){ bv.insertAdjacentHTML("afterend",`<details id="bossMirror" open><summary class="dim" style="cursor:pointer">🪞 Desk mirror</summary><div id="bmIn"></div></details>`); deskMirror("#bmIn", DAY_KIND[+id[0]]||"solid", {after:`<p class="dim" style="font-size:13px;margin:6px 0 0">Your desk should do what this does. If it doesn't, the fight log shows whether your board answered.</p>`}); } });
    mo.observe(area,{childList:true}); cleanup.push(()=>mo.disconnect()); }; }

// ---- wiring records on the three wiring pages ----
Object.entries(LEVELS).forEach(([id,L])=>{ if(L.type!=="seq"||!L.pages) return; const orig=L.pages;
  L.pages=ctx=>orig(ctx).map(p=>{ const key=p.title==="Wire the strand"?"strand":p.title==="Wire the screen"?"screen":p.title==="Wire the touch pad"?"pad":null; if(!key) return p;
    // R3: ① wire it (one button to say so) ② note the colours. Next appears once ① is done.
    const h=p.html, w=p.wire; let wired=false;
    return Object.assign({},p,{ready:()=>wired,
      html:()=>acts([["Wire it", h()+`<div class="row"><button id="wiredBtn" data-main>✓ It's wired</button></div>`],
        [`Write down your wire colours <span class="dim" style="font-weight:400">(optional)</span>`, wireRecordHTML(key,true)]]),
      wire:upd=>{ w&&w(upd); wireRecordWire(); const go=()=>{ $("#wiredBtn")?.remove(); actAt(2); upd(); };
        if(wired) go(); else { actAt(1); $("#wiredBtn").onclick=()=>{ wired=true; go(); }; } }}); }); });

// ---- STATUS?: taught on Day 2, answered by the simulator ----
{ const v=Device.virtualReceive; Device.virtualReceive=function(line){ if(line.trim()==="STATUS?") return setTimeout(()=>this.emit("STATUS:86,30"),20); return v.call(this,line); }; }
const STATUS_CODE=`else if (msg == "STATUS?") {
  Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
}`;
insertPages("2-3", -1, ()=>[{title:"Let Cygnus Lab check your board", html:()=>`<p>One more command. When something looks wrong on your desk, Cygnus Lab will ask your board how many lights it thinks it has, and how bright. Add this after the <code>FIELD?</code> part:</p>${codeBlock(STATUS_CODE)}
  ${learn("Why ask the board?",`<p>If the board's answer is right but the desk looks wrong, the code isn't the problem. It must be a wire. That's how you tell them apart.</p>`)}`}]);

// ---- arc roll-call before The Leak: does arc 1 light when the lab says 1? ----
LEVELS["3-4"].briefExtra=()=>({html:`<div class="tryit"><span class="gl">📣 ARC ROLL-CALL · TRY IT</span> <span class="fine">(optional)</span>
  <p style="margin:4px 0">Once your LEAK code is in: Cygnus Lab calls arcs 1 to 12, one at a time. Watch your desk. The red arc should match the number.</p>
  <div class="row"><button class="small" id="rcGo">📣 Start roll-call</button></div><div id="rcOut"></div></div>`,
  wire:()=>{ $("#rcGo").onclick=async()=>{ if(!needDeviceRC()) return; $("#rcGo").disabled=true; const out=$("#rcOut");
    for(let a=1;a<=12;a++){ if(!$("#rcOut")) return; out.innerHTML=`<div class="rollnum">${a}</div><div id="rcCage" style="max-width:150px;margin:auto"></div>`;
      const col=Array(12).fill(OFF); col[a-1]="#ff2a2a"; $("#rcCage").innerHTML=cageSVG({colors:col,core:"#50b4ff",labels:true});
      Device.send("LEAK:"+a); await new Promise(r=>setTimeout(r,900)); }
    if(!$("#rcOut")) return;
    out.innerHTML=`<p class="action">Did every red arc match its number?</p><div class="row"><button class="small primary" id="rcY">Yes, all 12</button><button class="small" id="rcS">Each one was one arc off</button><button class="small" id="rcM">Some were in the wrong place</button><button class="small" id="rcN">Nothing lit</button></div><div id="rcM2"></div>`;
    $("#rcY").onclick=()=>{ $("#rcM2").innerHTML=`<div class="status good">Wiring and arc map agree. Ready for the fight.</div>`; };
    $("#rcS").onclick=()=>{ $("#rcM2").innerHTML=`<div class="status warn">Every arc shifted by the same amount means the wires are fine and it's the <b>code</b>. Read the fight rules again: Cygnus Lab counts arcs from 1. What does your code count from?</div>`; };
    $("#rcM").onclick=()=>{ $("#rcM2").innerHTML=`<div class="status warn">Scrambled arcs mean the code is fine but the strand goes round the cage in a different order from the map. That's <b>wiring</b>. Check where the strand enters each arc against the cage page on Day 2.</div>${wireRecordSummary(3)}`; };
    $("#rcN").onclick=()=>{ $("#rcM2").innerHTML=`<div id="rcTs"></div>`; troubleshoot($("#rcTs"),3); };
    $("#rcGo").disabled=false; }; }});
const needDeviceRC=()=>{ if(Device.connected) return true; $("#rcOut").innerHTML=`<div class="status bad">Link board to Cygnus Lab first, on the fight screen.</div>`; return false; };

// ---- tap a line of code, see the lights it touches ----
function pixCageSVG(lit){
  let out=`<svg viewBox="0 0 240 240" class="cage" role="img" aria-label="Every light in the cage, numbered from 0">`;
  for(let a=0;a<12;a++){ const outer=a<6, r=outer?100:64, k=outer?a:a-6;
    for(let j=0;j<4;j++){ const ang=(-90+k*60+8+44*(j+.5)/4)*Math.PI/180, n=a*4+j, on=lit.has(n);
      out+=`<circle cx="${(120+r*Math.cos(ang)).toFixed(1)}" cy="${(120+r*Math.sin(ang)).toFixed(1)}" r="${on?8:6}" fill="${on?"#ffdc42":"#2a1d5a"}" stroke="#3b2478"><title>light ${n}</title></circle>`; } }
  const rings=[[0,1],[9,6],[18,12],[27,19]]; let n=48;
  rings.forEach(([R,c])=>{ for(let i=0;i<c;i++){ const ang=(i/c)*2*Math.PI-Math.PI/2; const on=lit.has(n);
    out+=`<circle cx="${(120+R*Math.cos(ang)).toFixed(1)}" cy="${(120+R*Math.sin(ang)).toFixed(1)}" r="${on?4:3.2}" fill="${on?"#ffdc42":"#16234a"}"><title>light ${n}</title></circle>`; n++; } });
  return out+`</svg>`;
}
const range=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
function codeLightsPage(title, lead, rows){ return {title, html:()=>`<p>${lead}</p><div class="cl"><div id="clCage"></div><div>${rows.map((r,i)=>`<button class="ln" data-cl="${i}">${esc(r[0])}</button>`).join("")}<p class="dim" id="clSay" style="font-size:14px">Tap a line.</p></div></div>`,
  wire:()=>{ const draw=s=>$("#clCage").innerHTML=pixCageSVG(new Set(s)); draw([]);
    document.querySelectorAll("[data-cl]").forEach(b=>b.onclick=()=>{ document.querySelectorAll("[data-cl]").forEach(x=>x.classList.toggle("on",x===b)); const r=rows[+b.dataset.cl]; draw(r[1]); $("#clSay").innerHTML=r[2]; }); }}; }
insertPages("2-2", -1, ()=>[codeLightsPage("Try it: lines and lights", "Every light has a number. Tap a line of code to see which lights it would change.", [
  ["field.setPixelColor(0, blue);", [0], "Light 0: the first pebble on arc 1."],
  ["field.setPixelColor(5, blue);", [5], "Light 5: arc 2, second pebble. (Arc 1 is lights 0 to 3.)"],
  ["for (int k = 0; k < 4; k++)\n  field.setPixelColor(2 * 4 + k, blue);", range(8,12), "Arc 3 is lights 8, 9, 10, 11. The arc rule: <b>arc × 4 + k</b>, counting arcs from 0."],
  ["for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++)\n  field.setPixelColor(i, blue);", range(48,86), "48 up to 85: the whole core. Tomorrow's first job."]])]);
insertPages("6-2", 2, ()=>[codeLightsPage("Try it: what a function touches", "A function hides the loop inside it. Tap a call to see what it really does.", [
  ["setArc(1, white);", range(0,4), "Arc 1: lights 0 to 3. Inside: (1 − 1) × 4 + k."],
  ["setArc(7, white);", range(24,28), "Arc 7, the first inner arc: lights 24 to 27."],
  ["setArc(12, white);", range(44,48), "Arc 12: lights 44 to 47, the last arc light."],
  ["setCore(white);", range(48,86), "Every core light, 48 to 85, in one short line."]])]);

// =========================================================
//  FREE LAB: PAINT WITH CODE (after the ending)
//  The canvas is his sketch. Tapping an arc finds its line and says what to type.
//  The lab reads his board (FRAMES?, SPEED?, ART:f,a) and draws what it reports.
// =========================================================
document.head.insertAdjacentHTML("beforeend", `<style>
.fl2{display:grid;grid-template-columns:200px minmax(0,1fr);gap:14px;align-items:start}
@media(max-width:560px){.fl2{grid-template-columns:1fr}}
.flcode{position:relative;font:13px/1.55 var(--mono);background:#0f0628;border:1px solid var(--line);border-radius:10px;padding:8px 10px;white-space:pre;overflow:auto;max-height:260px;color:#cfe9ff}
.flcode .hl{background:rgba(255,220,66,.22);outline:1.5px solid var(--yellow);border-radius:3px;display:inline-block;min-width:100%}
.flcode .no{color:#a99be0;user-select:none}
.mis{border:1.5px solid var(--yellow);border-radius:12px;padding:12px 14px;background:#1b0b45;margin:10px 0}
.mis .mh{font:800 13px var(--mono);letter-spacing:.1em;color:var(--yellow)}
.misdots{display:flex;gap:6px;margin:6px 0}.misdots button{width:30px;height:30px;padding:0;border-radius:50%;font:800 13px var(--mono)}
.misdots button.ok{border-color:var(--good);color:var(--good)}.misdots button.cur{outline:2px solid var(--yellow)}
.swatch{width:30px;height:30px;padding:0;border-radius:8px;border:2px solid #555}
.swatch.on{outline:3px solid var(--yellow)}
</style>`);
const FL_NAMED=[["off",0,0,0],["white",255,255,255],["red",255,0,0],["orange",255,100,0],["yellow",255,220,66],["green",0,220,60],["cyan",0,200,255],["blue",40,120,255],["purple",161,60,255],["pink",255,60,180]];
const rgbHex=c=>"#"+c.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,"0")).join("");
const shown=c=>(c[0]+c[1]+c[2])===0?"#2a1d5a":rgbHex(c);
function flStarter(){ const fr=Array.from({length:13},()=>[0,0,0]); fr[0]=[161,60,255]; fr[3]=[255,220,66]; fr[9]=[255,0,0]; return {frames:1, speed:300, art:[fr]}; }
// The painting sketch, generated from a painting. lineOf["f,a"] = its line number.
function flSketchText(st){
  const L=[]; const lineOf={}; const push=s=>L.push(s);
  push("// CYGNUS LAB · FREE LAB · the painting sketch"); push("#include <Adafruit_NeoPixel.h>"); push("");
  push("const int FIELD_PIN  = 6;"); push("const int ARC_LIGHTS = 48;"); push("const int ALL_LIGHTS = 86;   // your count"); push("const int MAX_BRIGHT = 30;");
  push("Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);"); push("");
  push("// 1. YOUR PAINTING"); push(`const int FRAMES = ${st.frames};        // how many pictures`); push(`const int SPEED = ${st.speed};       // ms each picture stays`);
  push("byte art[FRAMES][13][3] = {           // red, green, blue");
  for(let f=0;f<st.frames;f++){ push(`  { // frame ${f+1}`);
    for(let a=0;a<13;a++){ const c=st.art[f][a]; lineOf[f+","+a]=L.length+1; push(`    {${c.join(", ")}},`.padEnd(22)+`// ${a?"arc "+a:"core"}`); }
    push("  },"); }
  push("};"); push("");
  push("// 2. HELPERS (from Day 6)");
  push("void setArc(int arc, uint32_t color) {"); push("  for (int k = 0; k < 4; k++) field.setPixelColor((arc - 1) * 4 + k, color);"); push("}");
  push("void setCore(uint32_t color) {"); push("  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) field.setPixelColor(i, color);"); push("}"); push("");
  push("void setup() {"); push("  Serial.begin(115200);"); push("  field.begin();"); push("  field.setBrightness(MAX_BRIGHT);"); push("}"); push("");
  push("int lastFrame = -1;"); push(""); push("void loop() {");
  push("  // 3. SHOW: only when the picture changes"); push("  int f = (millis() / SPEED) % FRAMES;"); push("  if (f != lastFrame) {"); push("    lastFrame = f;");
  push("    setCore(field.Color(art[f][0][0], art[f][0][1], art[f][0][2]));");
  push("    for (int a = 1; a <= 12; a++) {"); push("      setArc(a, field.Color(art[f][a][0], art[f][a][1], art[f][a][2]));"); push("    }"); push("    field.show();"); push("  }"); push("");
  push("  // 4. ANSWER: so Cygnus Lab can read your painting"); push("  if (Serial.available() > 0) {"); push("    String msg = Serial.readStringUntil('\\n');"); push("    msg.trim();");
  push('    if (msg.startsWith("PING")) Serial.println("PONG" + msg.substring(4));');
  push('    else if (msg == "FRAMES?") Serial.println("FRAMES:" + String(FRAMES));');
  push('    else if (msg == "SPEED?") Serial.println("SPEED:" + String(SPEED));');
  push('    else if (msg.startsWith("ART:")) {        // ART:frame,arc');
  push("      int comma = msg.indexOf(',');"); push("      int fr = msg.substring(4, comma).toInt();"); push("      int a = msg.substring(comma + 1).toInt();");
  push("      if (fr < FRAMES && a < 13) {");
  push('        Serial.println("ART:" + String(fr) + "," + String(a) + "=" + String(art[fr][a][0]) + "," + String(art[fr][a][1]) + "," + String(art[fr][a][2]));');
  push("      }"); push("    }"); push("  }"); push("}");
  return {text:L.join("\n"), lines:L, lineOf};
}
// Read a pasted sketch: FRAMES, SPEED and the colours in art[].
function flParse(code){
  const fr=+(code.match(/FRAMES\s*=\s*(\d+)/)||[])[1], sp=+(code.match(/SPEED\s*=\s*(\d+)/)||[])[1];
  const i=code.search(/art\s*\[[^\]]*\]\s*\[\s*13\s*\]\s*\[\s*3\s*\]\s*=\s*\{/); if(!fr||!sp||i<0) return null;
  const body=code.slice(i); const end=body.indexOf("};"); const triples=[...body.slice(0,end).replace(/\/\/[^\n]*/g,"").matchAll(/\{\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\}/g)].map(m=>[+m[1],+m[2],+m[3]]);
  if(triples.length<13) return null; const art=[]; for(let f=0;f<fr;f++) art.push(triples.slice(f*13,f*13+13).concat(Array(13).fill([0,0,0])).slice(0,13));
  return {frames:Math.min(fr,8), speed:sp, art:art.slice(0,8)};
}
// The simulator plays the painting sketch while Free Lab is open.
let FL_ON=false;
{ const v=Device.virtualReceive; Device.virtualReceive=function(line){ line=line.trim(); if(!FL_ON) return v.call(this,line);
    const st=this.vArt||(this.vArt=flStarter()); const say=t=>setTimeout(()=>this.emit(t),15); let m;
    if(/^PING/.test(line)) return say("PONG"+line.slice(4));
    if(line==="FRAMES?") return say("FRAMES:"+st.frames); if(line==="SPEED?") return say("SPEED:"+st.speed);
    if((m=line.match(/^ART:(\d+),(\d+)$/))&&+m[1]<st.frames&&+m[2]<13) return say(`ART:${m[1]},${m[2]}=${st.art[+m[1]][+m[2]].join(",")}`); }; }
async function flReadBoard(prog){
  const ask=(q,re)=>Device.ask(q,l=>re.test(l),250,1200);
  const fr=await ask("FRAMES?",/^FRAMES:\d+/); if(!fr) return null; const sp=await ask("SPEED?",/^SPEED:\d+/);
  const st={frames:Math.min(8,+fr.slice(7)), speed:sp?+sp.slice(6):0, art:[]};
  for(let f=0;f<st.frames;f++){ const row=[]; for(let a=0;a<13;a++){ const r=await ask(`ART:${f},${a}`, new RegExp(`^ART:${f},${a}=`)); row.push(r?r.split("=")[1].split(",").map(Number):[0,0,0]); prog&&prog(f*13+a+1, st.frames*13); } st.art.push(row); }
  return st;
}
ACH.artist={icon:"🎨", name:"Field Artist", desc:"Finished every Free Lab mission."};
const FL_MISSIONS=[
  {t:"Change one number", lead:"Make <b>arc 3</b> blue. Tap arc 3 on the cage to find its line, then type the new numbers in Arduino IDE and upload.", learn:"Every colour is three numbers: red, green, blue. The painting is a list of them.",
   check:st=>{ const c=st.art[0][3]; return c[2]>=100&&c[2]>c[0]&&c[2]>c[1]; }, bad:"Arc 3 isn't blue yet. Blue means the third number is the biggest.", pretend:st=>{ st.art[0][3]=[40,120,255]; }},
  {t:"Slow it down", lead:"Make each picture stay twice as long. One number does it. Which one?", learn:"<code>SPEED</code> is a constant: a named number the whole sketch uses.",
   check:st=>st.speed===600, bad:"Twice as long as 300 ms is 600 ms.", pretend:st=>{ st.speed=600; }},
  {t:"Add a frame", lead:"Make it move: a second picture. Change <code>FRAMES</code> to 2, then copy the whole <code>{ // frame 1 … },</code> block, paste it after itself, and change some colours in the copy.", learn:"<code>art</code> is a list of pictures, each a list of 13 colours. The size in <code>FRAMES</code> must match the number of blocks, or it won't upload.",
   check:st=>st.frames>=2&&JSON.stringify(st.art[0])!==JSON.stringify(st.art[1]), bad:"The board needs FRAMES = 2 and a second picture that's different from the first.", pretend:st=>{ st.frames=2; st.art[1]=st.art[0].map(c=>c.slice()); st.art[1][3]=[0,0,0]; st.art[1][9]=[255,220,66]; }},
  {t:"Stop typing colours", lead:"Make all 12 arcs of frame 1 the same colour without editing 12 lines. Inside <code>setup()</code>, after <code>field.begin()</code>, write a <code>for</code> loop that sets <code>art[0][a][0]</code>, <code>[1]</code> and <code>[2]</code> for arcs 1 to 12. Then paste your sketch below.", learn:"A loop writes the same thing many times. Computers don't get bored; you do.",
   needPaste:/for\s*\([^)]*\)[\s\S]*?art\s*\[\s*0\s*\]/, check:st=>{ const c=st.art[0][1]; return c.join()!=="0,0,0"&&st.art[0].slice(1).every(x=>x.join()===c.join()); }, bad:"All 12 arcs in frame 1 need the same colour, and the pasted sketch needs your for loop.", pretend:st=>{ for(let a=1;a<=12;a++) st.art[0][a]=[0,200,255]; }},
  {t:"Make it move by itself", lead:"No frames this time. In <code>loop()</code>, work out <code>int lit = (millis() / SPEED) % 12 + 1;</code>, then light arc <code>lit</code> white and every other arc off. Upload, then tell Cygnus Lab what your desk does.", learn:"<code>%</code> wraps a number that keeps growing into 0 to 11, forever. Same trick as Day 3's ripple.",
   needPaste:/%\s*12/, eyes:"walk"},
  {t:"Your own pattern", lead:"Pick an idea, or invent one. Paste your sketch below to see what your code says the cage should do, then compare with your desk.", learn:"There's no wrong answer here. That's the point.", own:true}];
const FL_IDEAS=[["🗼 Lighthouse","One white arc moving round the outer dome. 6 frames."],["⭐ Texas flag","Blue, white and red arcs, a white star in the core. Make it wave."],["🐈 Cookie's heartbeat","Core on, off, on, long rest. Slow SPEED."],["❓ Guess it","Make something and see if someone can guess what it is."],["👆 Tap to switch","Use the touch pad from Day 5 to switch between two paintings."]];
function showFreeLab(){
  clearView(); FL_ON=true; cleanup.push(()=>{ FL_ON=false; });
  const P=S.fl2=S.fl2||{done:{}, m:0, paste:""}; let st=P.view||flStarter(); let frame=0, sel=3, colour=FL_NAMED[7];
  const sk=()=>flSketchText(st);
  $("#view").innerHTML=`<div class="panel" id="freeLab"><h1 style="margin-top:0">🎨 Free Lab: paint with code</h1>
    <p>Your painting lives in a sketch. The cage below shows what your board reports. Tap an arc to find its line.</p>
    ${connectRow()}<div class="row"><button class="small" id="flDl">⬇ Download the painting sketch</button><button class="small" id="flCopy">Copy it</button><button class="small" id="flRead">📡 Read my board</button></div>
    <p class="dim" style="font-size:14px;margin:4px 0 0">It's a separate sketch: save your lab sketch in the Lab Notebook first, so you can switch back.</p>
    <div id="flMsg"></div>
    <div class="mis" id="flMis"></div>
    <div class="fl2"><div><div id="flCage"></div><div class="row" id="flFr"></div></div>
      <div><div class="flcode" id="flCode" tabindex="0" aria-label="The painting sketch"></div><div id="flTip"></div></div></div>
    <details style="margin-top:10px" id="flPasteBox"><summary style="cursor:pointer"><b>Paste your sketch</b> <span class="dim">to see what your code says the cage should do</span></summary>
      <textarea id="flPaste" rows="6" style="width:100%;margin-top:6px;font:13px var(--mono);background:#0f0628;color:var(--text);border:1px solid var(--line);border-radius:10px;padding:8px" placeholder="Select all in Arduino IDE (${MOD}+A), copy, paste here."></textarea>
      <div class="row"><button class="small" id="flPv">Preview my code</button></div><div id="flPvOut"></div></details>
    <div class="row" style="margin-top:12px"><button id="flMap">Back to lab map</button></div></div>`;
  const msg=(c,t)=>$("#flMsg").innerHTML=t?`<div class="status ${c}">${t}</div>`:"";
  const drawCage=()=>{ const fr=st.art[frame]||st.art[0]; $("#flCage").innerHTML=cageSVG({id:"flSvg", colors:fr.slice(1).map(shown), core:shown(fr[0]), labels:true});
    const svg=$("#flSvg"); svg.querySelector("circle").setAttribute("data-arc","0");
    svg.querySelectorAll("[data-arc]").forEach(p=>{ p.style.cursor="pointer"; p.onclick=()=>{ sel=+p.dataset.arc; drawCode(); }; });
    $("#flFr").innerHTML=st.frames>1?st.art.map((_,i)=>`<button class="small ${i===frame?"primary":""}" data-fr="${i}">Frame ${i+1}</button>`).join(""):"";
    document.querySelectorAll("[data-fr]").forEach(b=>b.onclick=()=>{ frame=+b.dataset.fr; drawCage(); drawCode(); }); };
  const drawCode=()=>{ const s=sk(), hl=s.lineOf[frame+","+sel];
    $("#flCode").innerHTML=s.lines.map((l,i)=>`<span class="${i+1===hl?"hl":""}"><span class="no">${String(i+1).padStart(3," ")}  </span>${esc(l)}</span>`).join("\n");
    const el=$("#flCode").querySelector(".hl"); if(el) $("#flCode").scrollTop=el.offsetTop-90;
    const cur=st.art[frame][sel]; const name=sel?"arc "+sel:"the core";
    $("#flTip").innerHTML=`<div class="tip" style="background:#1b0b45;border:1.5px solid var(--yellow);border-radius:10px;padding:8px 12px;margin-top:8px;font-size:15px">
      <b>Frame ${frame+1}, ${name}</b> is line <b>${hl}</b>: <code>{${cur.join(", ")}}</code> is red, green, blue.
      <div class="row" style="margin:6px 0">${FL_NAMED.map((c,i)=>`<button class="swatch ${c===colour?"on":""}" data-sw="${i}" aria-label="${c[0]}" style="background:${c[0]==="off"?"#000":rgbHex(c.slice(1))}"></button>`).join("")}</div>
      To make it <b>${colour[0]}</b>, change that line to <code>{${colour.slice(1).join(", ")}},</code> in Arduino IDE. Upload, then 📡 Read my board.</div>`;
    document.querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>{ colour=FL_NAMED[+b.dataset.sw]; drawCode(); }); };
  const drawMission=()=>{ const i=P.m, M=FL_MISSIONS[i]; if(!$("#flMis")) return;
    $("#flMis").innerHTML=`<div class="mh">MISSION ${i+1} OF ${FL_MISSIONS.length} · ${esc(M.t.toUpperCase())}</div>
      <div class="misdots">${FL_MISSIONS.map((_,j)=>`<button class="${P.done[j]?"ok":""} ${j===i?"cur":""}" data-mi="${j}" aria-label="Mission ${j+1}">${P.done[j]?"✓":j+1}</button>`).join("")}</div>
      <p style="margin:4px 0">${M.lead}</p><p class="dim" style="margin:4px 0;font-size:14px">💡 ${M.learn}</p>
      ${M.own?`<div>${FL_IDEAS.map(([a,b])=>`<div class="bugstep"><b>${a}</b> <span class="dim">${b}</span></div>`).join("")}</div>`:""}
      <div class="row">${M.own?`<button class="small" id="flOwn">I made something</button>`:M.eyes?`<button class="small" id="flEyes">Check with my desk</button>`:`<button class="small" id="flCk">Check my board</button>`}
      ${(Device.virtual||S.virtual)&&!M.own?`<button class="small" id="flPre">Preview only: pretend ${PLAYER} did it</button>`:""}</div><div id="flMr"></div>`;
    document.querySelectorAll("[data-mi]").forEach(b=>b.onclick=()=>{ P.m=+b.dataset.mi; save(); drawMission(); });
    const win=()=>{ if(!P.done[i]){ P.done[i]=true; addRP(30); } save(); $("#flMr").innerHTML=`<div class="status good">Mission ${i+1} done. +30 RP</div>`; drawMission2(); };
    const drawMission2=()=>{ if(FL_MISSIONS.every((_,j)=>P.done[j])) award("artist"); $("#flMis").querySelectorAll("[data-mi]").forEach((b,j)=>{ b.className=(P.done[j]?"ok ":"")+(j===i?"cur":""); b.textContent=P.done[j]?"✓":j+1; });
      if(i<FL_MISSIONS.length-1) $("#flMr").insertAdjacentHTML("beforeend",`<div class="row"><button class="small primary" id="flNext">Next mission →</button></div>`), $("#flNext").onclick=()=>{ P.m=i+1; save(); drawMission(); }; };
    const pasted=()=>$("#flPaste").value||P.paste||"";
    const needPaste=()=>{ if(M.needPaste && !M.needPaste.test(pasted())){ $("#flPasteBox").open=true; $("#flMr").innerHTML=`<div class="status warn">Paste your sketch in the box below first, so Cygnus Lab can see your ${M.eyes?"<code>%</code>":"<code>for</code> loop"}.</div>`; return false; } return true; };
    if($("#flPre")) $("#flPre").onclick=()=>{ Device.vArt=Device.vArt||flStarter(); M.pretend&&M.pretend(Device.vArt);
      if(M.needPaste) $("#flPaste").value= M.eyes?"int lit = (millis() / SPEED) % 12 + 1;":"for (int a = 1; a <= 12; a++) { art[0][a][0] = 0; art[0][a][1] = 200; art[0][a][2] = 255; }";
      $("#flPre").textContent="Pretend change made. Now check."; };
    if($("#flCk")) $("#flCk").onclick=async()=>{ if(!needPaste()) return; const ns=await read(); if(!ns) return; M.check(ns)?win():$("#flMr").innerHTML=`<div class="status warn">${M.bad}</div>${bugTip(1)}`; };
    if($("#flEyes")) $("#flEyes").onclick=()=>{ if(!needPaste()) return; const opts=_shuffle(["walk","solid","dark"]);
      $("#flMr").innerHTML=`<p class="action">Which one is your desk doing?</p><div class="pick">${opts.map((k,j)=>`<button data-ey="${k}"><div class="pc" id="ey${j}"></div><span>${KIND_WORDS[k]||"One white arc walking round"}</span></button>`).join("")}</div><div id="eyM"></div>`;
      opts.forEach((k,j)=>animCage($("#ey"+j),k)); document.querySelectorAll("[data-ey]").forEach(b=>b.onclick=()=>{ if(b.dataset.ey==="walk") win(); else { $("#eyM").innerHTML=`<div id="eyTs"></div>`; b.dataset.ey==="dark"?(troubleshoot($("#eyTs"),7),$("#eyTs [data-sym=none]")?.click()):(troubleshoot($("#eyTs"),7),$("#eyTs [data-sym=pattern]")?.click()); } }); };
    if($("#flOwn")) $("#flOwn").onclick=()=>{ win(); $("#flMr").insertAdjacentHTML("beforeend",`<div class="row"><button class="small" id="flShow">🌟 Show it to someone</button></div>`); $("#flShow").onclick=showOff; };
  };
  const read=async()=>{ if(!Device.connected){ msg("bad","Link board to Cygnus Lab first: click 🔌 Link board to Cygnus Lab, above."); return null; }
    msg("warn","Reading your board…"); const ns=await flReadBoard((n,t)=>msg("warn",`Reading your board… ${n} of ${t}`));
    if(!$("#freeLab")) return null;
    if(!ns){ msg("bad",`Your board didn't answer <code>FRAMES?</code>. Is the painting sketch uploaded? (Your lab sketch doesn't know these words.)`); return null; }
    st=ns; P.view=ns; save(); frame=Math.min(frame,st.frames-1); drawCage(); drawCode(); msg("good",`Read ${ns.frames} frame${ns.frames>1?"s":""} at ${ns.speed} ms. The cage now shows your board.`); return ns; };
  $("#flRead").onclick=read;
  $("#flDl").onclick=()=>{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([sk().text],{type:"text/plain"})); a.download="painting.ino"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); };
  $("#flCopy").onclick=()=>navigator.clipboard.writeText(sk().text).then(()=>msg("good","Copied. Paste it into a new sketch in Arduino IDE."),()=>msg("bad","Couldn't copy. Use Download instead."));
  $("#flPaste").value=P.paste||""; $("#flPaste").oninput=e=>{ P.paste=e.target.value; save(); };
  $("#flPv").onclick=()=>{ const ps=flParse($("#flPaste").value); const out=$("#flPvOut");
    if(!ps){ out.innerHTML=`<div class="status warn">The lab couldn't find <code>FRAMES</code>, <code>SPEED</code> and the <code>art</code> list in that. It reads those three; anything else your code does, only your desk can show.</div>`; return; }
    out.innerHTML=`<p>Your code says: ${ps.frames} frame${ps.frames>1?"s":""}, ${ps.speed} ms each.</p><div style="max-width:200px" id="pvCage"></div>`;
    let f=0; const iv=setInterval(()=>{ const el=$("#pvCage"); if(!el) return clearInterval(iv); const fr=ps.art[f%ps.frames]; el.innerHTML=cageSVG({colors:fr.slice(1).map(shown),core:shown(fr[0]),labels:false}); f++; }, Math.max(80,ps.speed)); cleanup.push(()=>clearInterval(iv)); };
  $("#flMap").onclick=showMap;
  drawCage(); drawCode(); drawMission(); window.scrollTo(0,0);
}

// The mirror and strip on the other kinds of check too (ping, say, touch modes).
function withMirror(make){ return function(ctx,...a){ const pg=make(ctx,...a); const h=pg.html, w=pg.wire;
  pg.html=()=>{ const x=h(); return x+(x.includes('id="ckMirror"')?"":`<div id="ckMirror"></div>`)+`<details style="margin-top:6px"><summary class="dim" style="cursor:pointer">Something's wrong on my desk</summary><div id="ckTs"></div></details>`; };
  pg.wire=(...b)=>{ w&&w(...b); const day=+ctx.id[0]; deskMirror("#ckMirror", LEVEL_KIND[ctx.id]||DAY_KIND[day]||"solid"); troubleshoot($("#ckTs"), day); }; return pg; }; }
pingCheck=withMirror(pingCheck); sayCheck=withMirror(sayCheck); modesCheck=withMirror(modesCheck);
