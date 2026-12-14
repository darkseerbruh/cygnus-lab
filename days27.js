/* =========================================================
   CYGNUS LAB — Days 2–7
   Loaded after the main game script (index.html) and before it boots.
   Uses the main script's helpers: S, save, $, esc, toast, award, addRP, completeLevel, markDone,
   stepper, learn, codeBlock, connectRow, Device, catSVG, sfx, soundButton, logMsg, giveMedal, showOff…

   Level types added here:
     seq    – a level made of short steps (story, build or code). Pages come from L.pages().
     boss2  – a boss where the lab sends commands and checks the board's replies.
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
  const from = opts.from || "INCOMING · THE DIRECTOR";
  const loc = opts.loc || "Location: unknown";
  return `<div class="transmission"><div class="from">${esc(from)}</div><div class="loc">${opts.locHtml || esc(loc)}</div>${esc(T(text))}<div class="sign">— The Director</div></div>`;
}

// ---------- pictures ----------
// The cage seen from above: outer ring = arcs 1–6, inner ring = arcs 7–12, core in the middle.
function cageSVG(o={}){
  const col=o.colors||[], core=o.core||"#16234a", id=o.id||"cage";
  let out=`<svg viewBox="0 0 240 240" class="cage ${o.pick?"pick":""}" id="${id}" role="img" aria-label="The containment cage seen from above: 6 outer arcs, 6 inner arcs and the core">`;
  for(let i=0;i<12;i++){
    const outer=i<6, r=outer?100:64, k=outer?i:i-6;
    const a0=(-90+k*60+4)*Math.PI/180, a1=(-90+(k+1)*60-4)*Math.PI/180;
    const p=(a,R)=>`${(120+R*Math.cos(a)).toFixed(1)},${(120+R*Math.sin(a)).toFixed(1)}`;
    out+=`<path data-arc="${i+1}" d="M${p(a0,r)} A${r},${r} 0 0 1 ${p(a1,r)}" stroke="${col[i]||"#2a1d5a"}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
    if(o.labels!==false){ const am=(-90+k*60+30)*Math.PI/180; out+=`<text x="${(120+r*Math.cos(am)).toFixed(0)}" y="${(124+r*Math.sin(am)).toFixed(0)}" font-size="10" font-weight="800" text-anchor="middle" fill="${col[i]&&col[i]!=="#2a1d5a"?"#0a0320":"#8d80c0"}" pointer-events="none">${i+1}</text>`; }
  }
  out+=`<circle cx="120" cy="120" r="${o.coreR||32}" fill="${core}" stroke="#3b2478"/>`;
  if(o.ring) out+=`<circle cx="120" cy="120" r="${o.ring}" fill="none" stroke="#ffdc42" stroke-width="3" opacity=".9"/>`;
  return out+`</svg>`;
}
// An Uno's pin header with the pins used today lit up.
function wiringSVG(pins, note){
  const ALL=["GND","5V","A4","A5","2","6"], C={GND:"#9aa0c8","5V":"#ff5f5f",A4:"#5ef1ff",A5:"#b2f16a","2":"#ffdc42","6":"#ff5fd2"};
  return `<svg viewBox="0 0 340 120" class="pic" role="img" aria-label="Arduino pins to use: ${pins.map(p=>p[0]+" to "+p[1]).join(", ")}">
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
  modal(`<h2>🐛 Patch log</h2><p class="dim" style="margin-top:0">Glitches found: ${glitchCount()} of 6. Every patch in the lab, and who wrote it.</p><div class="patchlog">${rows}</div>`);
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
  html:(id,L)=>`<div id="stp" class="${L.noDots?"nodots":""}"></div>`,
  wire:(id,L)=>{
    const ctx={id, L, passed:false,
      pass(msg){ if(ctx.passed) return; ctx.passed=true; document.querySelector("#stp .dock")?.remove(); sfx("win");
        if(L.after){ completeLevel(id); $("#lvDone").innerHTML=`<div class="status good">✓ ${esc(msg||L.doneMsg||"Stretch complete.")}</div><div class="row"><button class="primary" id="snBack">Back to lab map</button></div>`; $("#snBack").onclick=showMap; }
        else markDone(id, msg||L.doneMsg);
        if(L.ach) award(L.ach); },
      next(){ completeLevel(id); const {day,next}=nextOf(id); next ? showLevel(next) : showDayComplete(day.id); },
      el:()=>$("#stp")};
    const pages=L.pages(ctx);
    stepper($("#stp"), pages, ()=>{ if(L.story) return ctx.next(); ctx.pass(); });
    if(S.done[id] && !L.story && !L.after) $("#lvDone").innerHTML=`<div class="status good">✓ Already cleared. Replay it, or skip ahead.</div>${continueButtons(id)}`;
  }};
// A page that only shows a Director message (and optional extras).
const msgPage=(title, text, extra="", opt={})=>({title, nextLabel:opt.next||"Continue →",
  html:()=>{ logMsg(opt.key||title, opt.from||"INCOMING · THE DIRECTOR", T(text)); return (opt.pre||"")+dir(text,opt)+extra; }, wire:opt.wire, ready:opt.ready});

// ---------- checks: the last page of a code level, where the lab tests his real board ----------
const status=(cls,txt)=>{ const s=$("#ck"); if(s){ s.className="status "+cls; s.textContent=txt; } };
const needDevice=()=>{ if(Device.connected) return true; status("bad","Connect your Arduino first."); return false; };
// Ask the board one thing and expect one exact answer. o.then(ctx) runs after a right answer (default: level clear).
function askCheck(ctx, o){
  return {title:o.title||"Check it", nextLabel:"Waiting…", ready:()=>false,
    html:()=>`${o.intro||""}${connectRow()}<div class="row"><button class="primary" id="ckBtn">${o.label}</button></div>
      <div class="status" id="ck">${esc(o.wait||"Upload your code, connect, then press the button.")}</div><div id="ck2"></div>`,
    wire:()=>{ $("#ckBtn").onclick=async()=>{
      if(!needDevice()) return;
      status("", `SENT: ${o.send}\nWaiting for an answer...`);
      const r=await Device.ask(o.send, l=>o.match.test(l), 300, 1600);
      if(!$("#ck")) return;
      if(r===o.expect){ status("good", `SENT: ${o.send}\nGOT:  ${r}\n${o.ok||"Correct."}`); o.then ? o.then(ctx) : ctx.pass(); }
      else if(r){ status("warn", `SENT: ${o.send}\nGOT:  ${r}\n${o.close||"Close. The lab wanted "+o.expect+"."}`); openHints(ctx.id); }
      else { status("bad", `SENT: ${o.send}\nNo answer.\n${o.none||"Did the upload finish? Is your new code inside the if (Serial.available() > 0) part?"}`); openHints(ctx.id); }
    }; }};
}
// After a check passes: "look at your desk" and a button.
function lookAtDesk(ctx, question, yes, no){
  $("#ck2").innerHTML=`<p class="action">${question}</p><div class="row"><button class="primary" id="lkY">${yes}</button><button id="lkN">${no||"Not yet"}</button></div><div id="lkM"></div>`;
  $("#lkY").onclick=()=>ctx.pass();
  $("#lkN").onclick=()=>{ $("#lkM").innerHTML=`<div class="status warn">The board answered, so the code is running. Look at the crew's hints for the lights: the first cat knows the usual problem.</div>`; openHints(ctx.id); };
}
// 10 pings while the field animates: every answer under 250 ms.
function pingCheck(ctx, o={}){
  return {title:o.title||"Check it", nextLabel:"Waiting…", ready:()=>false,
    html:()=>`${o.intro||""}${connectRow()}<div class="row"><button class="primary" id="ckBtn">📡 Send 10 pings</button></div><div class="status" id="ck">The field keeps moving while the lab pings it.</div>`,
    wire:()=>{ $("#ckBtn").onclick=async()=>{
      if(!needDevice()) return; $("#ckBtn").disabled=true; const times=[]; let lost=0;
      for(let i=0;i<10;i++){ const n=String(1000+Math.floor(Math.random()*9000)); const t=performance.now();
        const r=await Device.ask(`PING ${n}`, l=>l===`PONG ${n}`, 400, 1200); if(!$("#ck")) return;
        const ms=Math.round(performance.now()-t); if(!r||ms>250) lost++; else times.push(ms);
        status("", `Ping ${i+1} of 10 · ${r?ms+" ms":"no answer"}`); await new Promise(r=>setTimeout(r,120)); }
      $("#ckBtn").disabled=false;
      if(!lost){ status("good", `10 of 10 answered. Average ${Math.round(times.reduce((a,b)=>a+b,0)/times.length)} ms.\nThe field moves and the lab still gets through.`); ctx.pass(); }
      else { status("bad", `${lost} of 10 were slow or lost.\nSomething in your loop is making the board wait, or it redraws too often. Only call show() when the picture changes.`); openHints(ctx.id); }
    }; }};
}
// The board writes on its screen; he types what it says.
function sayCheck(ctx){
  const word=(S.station||PLAYER).toUpperCase().replace(/[^A-Z0-9 ]/g,"").slice(0,16)||"MORGAN";
  return {title:"Check it", nextLabel:"Waiting…", ready:()=>false,
    html:()=>`${connectRow()}<div class="row"><button class="primary" id="ckBtn">📟 Send a message to your screen</button></div><div class="status" id="ck">Upload, connect, then press the button.</div>
      <div id="ck2" hidden><p class="action">What does your screen say?</p><div class="row"><input type="text" id="sayIn" placeholder="type both lines" autocomplete="off" style="max-width:320px"><button id="sayGo">Check</button></div></div>`,
    wire:()=>{
      $("#ckBtn").onclick=async()=>{ if(!needDevice()) return; await Device.send(`SAY:HELLO|${word}`); status("", `SENT: SAY:HELLO|${word}\nLook at the screen on your base.`); $("#ck2").hidden=false; $("#sayIn").focus(); };
      const go=()=>{ const got=$("#sayIn").value.toUpperCase().replace(/[^A-Z0-9]/g,""); const want=("HELLO"+word).replace(/[^A-Z0-9]/g,"");
        if(got===want){ status("good", `Your screen says HELLO / ${word}.\nThe lab can talk to you now.`); ctx.pass(); }
        else { status("warn", `Not quite what the lab sent. Lit but no letters? Turn the little screw on the back. Only one line? Check setCursor(0, 1).`); openHints(ctx.id); } };
      $("#sayGo").onclick=go; $("#sayIn").onkeydown=e=>{ if(e.key==="Enter") go(); };
    }};
}
// Tap the real pad through every state.
function modesCheck(ctx, states){
  return {title:"Check it", nextLabel:"Waiting…", ready:()=>false,
    html:()=>`${connectRow()}<p class="action">Tap the pad. Watch the screen. Go all the way round.</p>
      <div class="row" id="mchips">${states.map(s=>`<span class="pill" data-m="${s}">${s}</span>`).join("")}</div>
      <div class="status" id="ck">Waiting for a tap…</div>${Device.virtual||S.virtual?`<div class="row"><button class="small" id="vTap">Preview only: tap the pad</button></div>`:""}`,
    wire:()=>{
      const seen=new Set();
      const off=Device.onLine(l=>{ const m=l.trim().match(/^MODE:(\w+)/); if(!m||!$("#ck")) return;
        seen.add(m[1]); document.querySelectorAll("[data-m]").forEach(c=>c.classList.toggle("on", seen.has(c.dataset.m)));
        status("", `GOT: MODE:${m[1]}  (${seen.size} of ${states.length} states)`);
        if(states.every(s=>seen.has(s))){ status("good", "Every state, one tap at a time."); off(); ctx.pass(); } });
      cleanup.push(off);
      const vt=$("#vTap"); if(vt) vt.onclick=()=>{ if(!Device.connected) return status("bad","Connect first."); Device.send("TAP"); };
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
    const brief=()=>{
      logMsg(id+"-brief", "⚠ ALERT · THE DIRECTOR", T(L.brief));
      const extra=L.briefExtra?L.briefExtra():null;
      area.innerHTML=`${L.pre?L.pre():""}${dir(L.brief,{from:"⚠ ALERT · THE DIRECTOR", loc:L.loc, locHtml:L.locHtml})}
        <h2>How the fight works</h2><div class="howfight">${L.rules.map((r,i)=>`<div><b>${i+1}</b><span>${r}</span></div>`).join("")}</div>
        ${extra?extra.html:""}
        <div class="row"><button class="primary danger" id="enter">Enter the fight →</button></div>`;
      extra&&extra.wire&&extra.wire(); $("#enter").onclick=fight; };
    const fight=()=>{
      area.innerHTML=`<h2>${esc(L.fightTitle||L.title.replace(/^(FINAL )?BOSS: /,""))}</h2>${connectRow()}
        <div class="meters"><div class="meter"><label>${esc(L.enemy||"Specimen")}</label><div class="bar" id="stormbar"><i style="width:100%"></i></div></div>
        <div class="meter"><label>Lab Shields</label><div class="bar" id="shieldbar"><i style="width:100%"></i></div></div></div>
        ${L.waves?`<div class="waves" id="waves">${Array.from({length:L.waves},()=>"<i></i>").join("")}</div>`:""}
        <div id="bvis">${L.vis?L.vis({}):""}</div>
        <div class="row"><button class="primary danger" id="fightBtn">${S.done[id]?"⚔ Rematch":"⚔ Start the fight"}</button><button id="rebrief">Read the briefing again</button>${soundButton()}</div>
        <div class="log" id="blog" aria-live="polite"><span class="dim">The fight log will appear here.</span></div><div id="bres"></div>`;
      $("#rebrief").onclick=brief; $("#fightBtn").onclick=run; window.scrollTo(0,0); };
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
      if(!Device.connected){ $("#bres").innerHTML=`<div class="status bad">Connect your Arduino first.</div>`; return; }
      if(running) return; running=true; $("#fightBtn").disabled=true; $("#bres").innerHTML=""; $("#blog").innerHTML="";
      const rounds=L.rounds(); const scored=rounds.filter(r=>!r.free).length; const LIVES=L.lives||3;
      let hits=0, miss=0; const times=[], fails={}; const st={};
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
        else { miss++; const key=R.send[0].split(":")[0]; fails[key]=(fails[key]||0)+1;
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
          <div class="medal"><div class="mi">${MEDAL_ICON[medal]}</div><div><b>${medal[0].toUpperCase()+medal.slice(1)} · ${avg} ms average</b><small>${next}${better?" New best!":best!==medal?` Your best: ${MEDAL_ICON[best]}`:""}</small></div></div>
          <div class="row"><button class="primary" id="toNext">Continue →</button>${medal!=="gold"?`<span class="dim" style="font-size:14px">Or improve your code and press Rematch.</span>`:""}</div>`;
        $("#fightBtn").textContent="⚔ Rematch";
        $("#toNext").onclick=()=>{ const {day:d,next:n}=nextOf(id); n ? showLevel(n) : showDayComplete(d.id); };
        $("#bres").scrollIntoView({behavior:"smooth", block:"start"});
      } else {
        const worst=Object.entries(fails).sort((a,b)=>b[1]-a[1])[0];
        $("#bres").innerHTML=`<div class="status bad">${esc(L.loseWord||"SHIELDS DOWN.")} ${hits} of ${scored} answered right.${worst?`\nMost trouble with: ${worst[0]}. Check that part of your code in the Serial Monitor.`:""}\nNo progress lost. Fix it, upload, reconnect, and fight again.</div>${L.loseLearn||""}`;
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
const codePage=(title, html, code, learns=[], extra="")=>({title, html:()=>`${html}${codeBlock(code)}${learns.map(l=>learn(l[0],`<p>${l[1]}</p>`)).join("")}${extra}`});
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
  return {html:()=>qs.map((q,i)=>`<div class="mq" id="mq${i}"><b>${q.q}</b><div class="choices">${shuffle(q.a.map((a,k)=>[a,k])).map(([a,k])=>`<button data-q="${i}" data-k="${k}">${esc(a)}</button>`).join("")}</div><div class="mqe"></div></div>`).join(""),
    wire:upd=>document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
      const i=+b.dataset.q, k=+b.dataset.k, box=$("#mq"+i);
      if(k===0){ done.add(i); box.querySelectorAll("button").forEach(x=>x.disabled=true); b.classList.add("right"); box.querySelector(".mqe").innerHTML=`<div class="explain"><b style="color:var(--good)">Yes.</b> ${esc(qs[i].why)}</div>`; sfx("ding"); upd(); }
      else { b.classList.add("wrong"); b.disabled=true; box.querySelector(".mqe").innerHTML=`<div class="explain"><b style="color:var(--bad)">Not that one.</b> Try again.</div>`; onWrong&&onWrong(); }
    }), ready:()=>done.size===qs.length};
}
// A self-check stretch: the idea, the starter code, then "I did it".
const stretchLevel=(title, after, from, said, task, code, ach)=>({title:"Stretch: "+title, type:"seq", xp:30, after, ach, doneMsg:"Stretch complete. Nobody asked you to do that. Good.",
  pages:ctx=>[{title, nextLabel:"✓ I did it", html:()=>{ logMsg(ctx.id, from, said);
    return `<p><b>Optional.</b> Nothing depends on this one.</p><div class="transmission"><div class="from">${esc(from)}</div>${esc(said)}</div><p class="action">${task}</p>${code?`<p class="dim">A place to start:</p>${codeBlock(code)}`:""}<p class="dim">No lab check for this one. You'll know when it works. Press the button when you've seen it on your desk.</p>`; }}]});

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
    {title:"Name the specimen", nextLabel:"Enter the Lab →", html:()=>`${dir("Every specimen gets a name. Pick a thing, a noun, like The Pebble or The Marble. You'll be saying it a lot.")}
      <div class="prefixed"><span>The</span><input id="spIn" maxlength="18" autocomplete="off" placeholder="Pebble" value="${esc(S.specimen||"")}"></div><div id="spMsg"></div>`,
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
        checklist("Safety first", ["The Arduino is unplugged","Nothing metal is under the base","Your hands are dry","A grown-up is nearby for the first plug-in"], "This is the first wiring day. Tick each one before you start."),
        ...steps.map(([t,b,n],i)=>({title:`${i+1}. ${t}`, html:()=>`${art(n)}<p class="action">${b}</p>`})),
        {title:"Wire the strand", nextLabel:"The cage is built ✓", html:()=>`${wiringSVG([["GND","white or black"],["5V","red"],["6","data"]], "Data → pin 6 · red → 5V · white or black → GND")}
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
  ${learn("Why so dim?",`<p>MAX_BRIGHT is 30 out of 255. USB can't power the whole strand at full white, so the lab keeps it low.</p>`)}`),
      {title:"Answer the lab", html:()=>`<p>The lab needs to know what state your field is holding. Add one more command to your loop, right after the PING part:</p>${codeBlock(`else if (msg == "FIELD?") {
  Serial.println("FIELD:SOLID");
}`)}<p class="dim">Upload. Then come back and connect.</p>`},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:SOLID", label:"❄ Ask for the field", ok:"Field reading: SOLID.", then:c=>lookAtDesk(c,"Look at your desk.","✨ It's glowing","It's not")})]},
  "2-4": {title:"BOSS: The Thaw", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"thaw", ms:500, lives:3, family:/^(THAW|HOLD)$/,
    enemy:"The Thaw", winWord:"FROZEN SOLID", loseWord:"IT'S MELTING.",
    brief:"{SPEC} keeps trying to warm up. The lab will read its temperature, over and over. Below −200 °C, answer HOLD. The moment it goes above −200, answer THAW, so the field knows. Miss one and it starts to melt early.",
    rules:["The lab sends TEMP: and a number, like <code>TEMP:-231</code>.","Warmer than −200: answer <code>THAW</code>. −200 or colder: answer <code>HOLD</code>.","20 readings. Half a second each.","3 wrong answers and it melts early. No progress lost."],
    briefExtra:()=>({html:`<div class="glitchbox"><span class="gl">LAB THERMOMETER · SELF-TEST</span><div class="row"><span>Try a reading:</span><input id="thIn" style="width:7em" placeholder="−231" autocomplete="off"><span>°C</span><button class="small" id="thGo">Test</button></div><div id="thOut"></div></div>`,
      wire:()=>{ const go=()=>{ const v=parseFloat($("#thIn").value.replace("−","-")); if(isNaN(v)) return;
        if(S.glitches&&S.glitches.g1&&v<-273.15){ $("#thOut").innerHTML=`<div class="status good">${v} °C ✗ REJECTED. Colder than absolute zero. Patch working.</div>`; return; }
        $("#thOut").innerHTML=`<div class="status ${v<-273.15?"warn":"good"}">${v} °C ✓ VALID</div>`;
        if(v<-273.15) setTimeout(()=>{ const d=document.createElement("div"); $("#thOut").appendChild(d); glitchFound("g1", d); }, 700); };
        $("#thGo").onclick=go; $("#thIn").onkeydown=e=>{ if(e.key==="Enter") go(); }; }}),
    rounds:()=>[-251,-238,-226,-219,-211,-204,-201,-200,-199,-196,-203,-188,-207,-200,-174,-199,-215,-160,-201,-142].map(t=>({send:["TEMP:"+t], expect:[t>-200?"THAW":"HOLD"], t})),
    onRound:(R,r,st)=>{ st.t=R.t; },
    vis:st=>gauge((st.t||-240)+273, 140, 73, `${st.t||"−240"} °C`),
    loseLearn:learn("toInt()",`<p>The lab sends words. <code>toInt()</code> turns the number part into a real number your code can compare.</p>${codeBlock(`else if (msg.startsWith("TEMP:")) {
  int t = msg.substring(5).toInt();
  if (t > -200) {
    Serial.println("THAW");
  } else {
    Serial.println("HOLD");
  }
}`)}`),
    emotes:"Percy does a slow victory lap around the base. Cocoa Bean headbutts the screen. Callie's tail waves from under the blanket. Cookie refuses.",
    hints:[
      "Cookie puts one paw on the ice-cold side of the desk and one on the warm side. (Above the line is THAW, below is HOLD.)",
      "Numbers in a message are still letters until you transform them. The transformation spell is toInt().",
      "SHAW! −199 is warmer than −200! Minus numbers go backwards! Pets!",
      ["here's the whole thing, it goes with your other else ifs", `else if (msg.startsWith("TEMP:")) {
  int t = msg.substring(5).toInt();
  if (t > -200) {
    Serial.println("THAW");
  } else {
    Serial.println("HOLD");
  }
}`]]},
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
unsigned long labTalking = 0;           // when the lab last spoke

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
  int n = msg.substring(5).toInt();      // the lab counts arcs from 1
  int arc = n - 1;                        // your code counts from 0
  for (int k = 0; k < 4; k++) {
    field.setPixelColor(arc * 4 + k, field.Color(255, 0, 0));
  }
  field.show();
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
    msgPage("Overnight", `Morning, {NAME}.

{SPEC} melted overnight. On the outside it still looks the same. On the inside, its particles broke loose from the places they were locked into. They slide past each other now. That's what a liquid is.

A still field can't hold something that moves. Today your outer dome comes online, and it ripples, like water does.

Your crew has been... supervising. Cookie hasn't left the core cup since you went to bed.`, `<div class="row">${stateArt("liquid")}</div>`, {key:"3-1", loc:"Location: unkn0wn", next:"Enter the Lab →"})]},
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
        {title:"Which light is which?", html:()=>`<p>Your strand is one long line of lights. The Arduino only knows them by number, starting at <b>0</b>. Tap an arc to see its numbers.</p>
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
  "3-3": {title:"Ripple", type:"seq", xp:100, doneMsg:"The outer dome ripples, and the lab still gets through.",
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
        ${learn("Only redraw when something changes",`<p>While <code>field.show()</code> is talking to the lights, the Arduino can't listen to the lab. Redraw only when the picture changes, and it'll never miss a message.</p>`)}`,
        wire:()=>{ cagePreview("#rprev","ripple"); let n=+$("#pcn").textContent;
          $("#pcp").onclick=()=>{ n++; $("#pcn").textContent=n; };
          $("#pcm").onclick=()=>{ if(S.glitches&&S.glitches.g2){ if(n>0) n--; $("#pcn").textContent=n; return; }
            n--; $("#pcn").textContent=n; if(n<0 && !$("#pcg").innerHTML) glitchFound("g2", $("#pcg")); }; }},
      {title:"The quiet rule", html:()=>`${learn("The quiet rule",`<p>Pilots and air traffic control never talk over each other. Before a pilot speaks, they wait for the radio to be clear.</p><p>The lab does the same: it sends one blank space first, like clearing its throat, and your board waits until the lab has been silent for 20 ms before it redraws.</p><p><b>New word: buffer.</b> The Arduino's tiny inbox for letters that arrive while it's busy. It only holds a couple at a time while the lights are being drawn.</p>`)}
        <p>That's what <code>labTalking</code> and <code>quiet</code> do in your ripple.</p>${fieldLine("LIQUID")}`},
      pingCheck(ctx, {intro:`<p>Upload, connect, and leave the ripple running. The lab will ping it 10 times.</p>`})]},
  "3-4": {title:"BOSS: The Leak", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"leak", ms:600, lives:3, family:/^SEALED:\d+$/,
    enemy:"The Leak", winWord:"SEALED", loseWord:"IT'S LEAKING.",
    brief:"Liquids find gaps. {SPEC} will push against the outer dome in random places. When the lab says LEAK and an arc number, light that arc red and answer SEALED with the same number. Fast. Drips don't wait.",
    rules:["The lab sends <code>LEAK:4</code>. Light arc 4 red and answer <code>SEALED:4</code>.","15 leaks. Later ones come two at a time.","600 ms each.","3 misses and it gets out. No progress lost."],
    rounds:()=>{ const R=[]; for(let i=0;i<7;i++){ const a=rnd(1,6); R.push({send:["LEAK:"+a], expect:["SEALED:"+a], arcs:[a]}); }
      for(let i=0;i<4;i++){ const a=rnd(1,6); let b=rnd(1,6); while(b===a) b=rnd(1,6); R.push({send:["LEAK:"+a,"LEAK:"+b], expect:["SEALED:"+a,"SEALED:"+b], arcs:[a,b], ms:850, gap:200}); }
      return R; },
    onRound:(R,r,st)=>{ st.arcs=R.arcs; },
    vis:st=>`<div class="scene" style="max-width:300px;margin:auto">${cageSVG({colors:Array.from({length:12},(_,i)=>i>=6?"#2a1050":(st.arcs||[]).includes(i+1)?"#ff3b3b":"#13305a")})}${callie(3,"left:61%;top:62%")}</div>`,
    loseLearn:learn("Off by one",`<p>The lab counts arcs from 1. Your code counts from 0. So <code>LEAK:4</code> is number 3 in your code.</p>${codeBlock(LEAK_CODE)}`),
    emotes:"Percy chases the last red light around the dome. Cocoa Bean yells \"SEALED!\" at nobody. Callie: \"amaze, amaze, amaze\" (muffled). Cookie refuses.",
    hints:[
      "Cookie puts a paw on the wrong arc, then moves it one arc over. (Off by one: the lab says arc 4, your code calls it 3.)",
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
  String words = msg.substring(4);
  int bar = words.indexOf('|');
  screen.clear();
  screen.print(words.substring(0, bar));
  screen.setCursor(0, 1);
  screen.print(words.substring(bar + 1));
}`;
const PRESSURE_CODE=`else if (msg.startsWith("PRESSURE:")) {
  int p = msg.substring(9).toInt();
  int level;
  if (p < 30)      level = 1;
  else if (p < 60) level = 2;
  else if (p < 85) level = 3;
  else             level = 4;
  screen.setCursor(0, 1);
  screen.print("FIELD LEVEL " + String(level));
  Serial.println("LEVEL:" + String(level));
}`;
Object.assign(LEVELS, {
  "4-1": {title:"Pressure", type:"seq", xp:0, story:true, noDots:true, pages:()=>[
    msgPage("Overnight", `{NAME},

{SPEC} boiled overnight. It's a gas now. Its particles have stopped sliding past each other and started flying apart, fast, in every direction. A gas fills whatever space it's given, and the hotter it gets, the harder it pushes.

Today the inner dome comes online and spins against the outer one. Two layers moving opposite ways are much harder to slip through than one.

You'll also get a screen, so the field can tell you what it's doing.

One more thing. The pressure is going to spike today, and it's going to feel like the field can't take it. It can. Trust me. I've done this before.

...I mean I've seen it done.`, `<div class="row">${stateArt("gas")}</div>`, {key:"4-1", next:"Enter the Lab →"})]},
  "4-B": briefing("A gas has no fixed shape and no fixed size. It pushes on everything. Today's briefing is about gases and pressure.",
    pickQ(["Mount Everest","balloon in the freezer","5 times normal air pressure","squeeze a lot of gas","frost forms","Heat and squeeze carbon dioxide"])),
  "4-2": {title:"Counter-Spin", type:"seq", xp:80, doneMsg:"Two domes, spinning opposite ways. Lab status: Gas contained.",
    hints:[
      "Cookie walks clockwise around the base, then counterclockwise, then lies down.",
      "Same spell, cast backwards. Where the outer dome says step, the inner dome says three minus step.",
      "Inner dome starts at arc 7, which is number 6! Zero! Again! Pets!",
      ["the inner dome, ok, it goes right after the outer dome's loops, before field.show()", SPIN_CODE]],
    pages:ctx=>[
      {title:"Spin the inner dome", html:()=>`<p>The inner dome (arcs 7 to 12, lights 24 to 47) runs the same ripple, but backwards: top to bottom while the outer dome goes bottom to top. Violet instead of blue.</p>
        <div id="sprev" style="max-width:220px;margin:auto"></div>${codeBlock(SPIN_CODE)}
        ${learn("3 − step",`<p>When <code>step</code> counts 0, 1, 2, 3, then <code>3 - step</code> counts 3, 2, 1, 0. Same loop, other direction.</p>`)}${fieldLine("GAS")}`,
        wire:()=>cagePreview("#sprev","spin")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:GAS", label:"💨 Ask for the field", ok:"Field reading: GAS.", then:c=>lookAtDesk(c,"Look at your desk. Are both domes moving, opposite ways?","🌀 Both domes spinning")})]},
  "4-3": {title:"Status Screen", type:"seq", xp:100, doneMsg:"The lab can write on your screen now.",
    hints:[
      "Cookie sits in front of the blank screen and blinks very slowly. (Screen lit but no letters? Turn the little screw on the back to change the contrast.)",
      "If nothing shows at all, your screen may answer to a different address. Try 0x3F instead of 0x27.",
      "indexOf finds where the | is! Everything before it is line 1, everything after is line 2! SHAW!",
      ["the SAY part, it goes with the other else ifs", SAY_CODE]],
    pages:ctx=>[
      checklist("Safety first", ["The Arduino is unplugged","I can see the 4 pins on the back of the screen: GND, VCC, SDA, SCL"]),
      {title:"Wire the screen", html:()=>`${wiringSVG([["GND","screen GND"],["5V","screen VCC"],["A4","screen SDA"],["A5","screen SCL"],["6","strand"]], "GND → GND · VCC → 5V · SDA → A4 · SCL → A5")}
        <p class="action">Screen <b>GND</b> → GND. <b>VCC</b> → 5V. <b>SDA</b> → A4. <b>SCL</b> → A5.</p><p>Slide the screen into the window on the base.</p>`},
      libPage("LiquidCrystal I2C", "Frank de Brabander"),
      codePage("Say something", `<p>At the top of your sketch:</p>`, `#include <Wire.h>
#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C screen(0x27, 16, 2);   // 16 letters, 2 lines`, [], `<p>Inside <code>setup()</code>:</p>${codeBlock(`  screen.init();
  screen.backlight();
  screen.print("STATE: GAS");
  screen.setCursor(0, 1);                // column 0, line 2
  screen.print("FIELD LEVEL 1");`)}`),
      codePage("Let the lab talk", `<p>A new command: <code>SAY:HELLO|MORGAN</code> puts HELLO on line 1 and MORGAN on line 2. Split the message at the <code>|</code> with <code>indexOf()</code>.</p>`, SAY_CODE,
        [["indexOf()","<code>indexOf('|')</code> tells you where the | is. <code>substring(0, bar)</code> is everything before it, <code>substring(bar + 1)</code> is everything after."]]),
      sayCheck(ctx)]},
  "4-4": {title:"BOSS: Pressure Spike", type:"boss2", xp:150, boss:true, hintsAfterFail:true, ach:"pressure", ms:600, lives:3, family:/^LEVEL:\d+$/,
    enemy:"Pressure", winWord:"PRESSURE STABLE", loseWord:"IT BURST.", winSay:["PRESSURE","STABLE"],
    pre:()=>{ setTimeout(()=>sfx("miss"),400); return `<div class="scene" style="text-align:center"><div class="pounce" style="display:inline-block">${catSVG("percy",70)}</div>
      <p style="margin:4px 0">Percy has been chasing the gas flickers on the inner dome all morning. He pounces. ${esc(SPEC())} hisses. The pressure gauge leaps.</p></div>`; },
    brief:`Percy. Of course it was Percy.

Pressure is climbing. When the lab sends PRESSURE and a number, set the field level, put it on your screen, and answer LEVEL with the number. Under 30 is level 1. Under 60 is level 2. Under 85 is level 3. Anything higher is level 4. Don't let it burst.`,
    rules:["The lab sends <code>PRESSURE:47</code>.","Under 30 → <code>LEVEL:1</code>. Under 60 → <code>LEVEL:2</code>. Under 85 → <code>LEVEL:3</code>. Higher → <code>LEVEL:4</code>.","Show the level on your screen too.","20 readings, 600 ms each. 3 wrong and it bursts."],
    briefExtra:()=>({html:`<div class="glitchbox"><span class="gl">PRESSURE MONITOR · SENSOR SPEED</span><div class="row"><input id="spdIn" style="width:6em" value="10" autocomplete="off"><span>readings a second</span><button class="small" id="spdGo">Set</button></div><div id="spdOut"></div></div>`,
      wire:()=>{ $("#spdGo").onclick=()=>{ const v=+$("#spdIn").value; if(!(v>0)) return; const out=$("#spdOut");
        if(S.glitches&&S.glitches.g3){ out.innerHTML=`<div class="status good">Speed limit active. The line stays clear at any setting.</div>`; return; }
        if(v<500){ out.innerHTML=`<div class="status good">${v} readings a second. The line is clear.</div>`; return; }
        out.innerHTML=`<div class="flood" id="fl"></div>`; let n=0; const iv=setInterval(()=>{ const f=$("#fl"); if(!f) return clearInterval(iv); n++;
          f.textContent=Array.from({length:8},(_,k)=>`PRESSURE:${(n*7+k*13)%100}  PRESSURE:${(n*11+k)%100}  PRESSURE:${(n+k*29)%100}`).join("\n");
          if(n>14){ clearInterval(iv); f.style.color="#ff3b3b"; f.insertAdjacentHTML("afterend",`<div id="g3b"></div>`); glitchFound("g3",$("#g3b")); } }, 60);
        cleanup.push(()=>clearInterval(iv)); }; }}),
    rounds:()=>[12,25,31,28,47,59,60,44,72,84,85,63,90,29,86,99,58,30,84,100].map(p=>({send:["PRESSURE:"+p], expect:["LEVEL:"+(p<30?1:p<60?2:p<85?3:4)], p})),
    onRound:(R,r,st)=>{ st.p=R.p; },
    vis:st=>`<div class="scene" style="max-width:420px">${gauge(st.p||10,100,85,"PRESSURE "+(st.p||10))}${callie(4,"left:46%;top:2px;transform:scale(.7)")}</div>`,
    loseLearn:learn("else if chains",`<p>The Arduino checks from the top and stops at the first one that's true. Put the smallest number first.</p>${codeBlock(PRESSURE_CODE)}`),
    emotes:"Percy pretends the pounce was the plan all along. Cocoa Bean flops on the gauge. Callie peeks out, sees Percy, goes back in. Cookie refuses.",
    hints:[
      "Cookie stacks himself on the lowest step of the cat tree and won't go higher. (Check the smallest number first.)",
      "I did NOT start this. Anyway: else if, else if, else. The last else catches everything that's left.",
      "Your screen still says LEVEL 4 when it drops? Print a space after the number to wipe the old one! Pets!",
      ["the whole thing, it goes with the other else ifs", PRESSURE_CODE]]},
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
  String what = msg.substring(6);
  if (what == "ALL") {
    for (int a = 0; a < 12; a++) flareUntil[a] = millis() + 300;
  } else {
    flareUntil[what.toInt() - 1] = millis() + 300;
  }
  Serial.println("SHIELD:" + what);
}

// in loop(), after the crackle: paint every arc that's still flaring
  for (int a = 0; a < 12; a++) {
    if (millis() < flareUntil[a]) {
      for (int k = 0; k < 4; k++) field.setPixelColor(a * 4 + k, field.Color(255, 255, 255));
    }
  }`;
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
      ["the crackle. it goes in loop() instead of the ripple for now. tomorrow you can switch between them", CRACKLE_CODE]],
    pages:ctx=>[
      {title:"Crackle", html:()=>`<p>Plasma doesn't ripple. It crackles. Every 60 ms, all 48 arc lights drop to a dim violet, and 6 random ones flash bright pink-white.</p>
        <div id="cprev" style="max-width:220px;margin:auto"></div>${codeBlock(CRACKLE_CODE)}
        ${learn("random()",`<p><code>random(48)</code> picks a whole number from 0 to 47. Every crackle is different, and it never repeats exactly.</p>`)}${fieldLine("PLASMA")}`,
        wire:()=>cagePreview("#cprev","crackle")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:PLASMA", label:"⚡ Ask for the field", ok:"Field reading: PLASMA.", then:c=>lookAtDesk(c,"Look at your desk. Is it crackling?","⚡ It's crackling")})]},
  "5-3": {title:"State Switch", type:"seq", xp:120, doneMsg:"One tap, one state. All four.",
    hints:[
      "Cookie taps the pad once. Just once. Then looks at the screen. (One tap should be one step.)",
      "...wasTouched... remember the last moment... (Percy is still asleep. On the pad.)",
      "Screen shows PLASMAD? Leftover letters! Print spaces after the name! SHAW!",
      ["the whole switch. and change your FIELD? answer to \"FIELD:\" + String(STATES[mode]) so the lab knows which one", SWITCH_CODE]],
    pages:ctx=>[
      {title:"Wire the touch pad", html:()=>`${wiringSVG([["GND","pad GND"],["5V","pad VCC"],["2","pad SIG"],["A4","screen"],["A5","screen"],["6","strand"]], "VCC → 5V · GND → GND · SIG → pin 2")}
        <p class="action">Touch pad <b>VCC</b> → 5V. <b>GND</b> → GND. <b>SIG</b> → pin 2.</p><p>It fits in the slot on the base, under Percy, who does not move.</p>`},
      codePage("Switch states", `<p>Each tap switches the field to the next state: SOLID → LIQUID → GAS → PLASMA → SOLID. The screen shows the name.</p>`, SWITCH_CODE,
        [["arrays","An array is a numbered list. <code>STATES[0]</code> is SOLID, <code>STATES[3]</code> is PLASMA. Your strand is an array too: one long list of lights."],
         ["The moment of touching","If you only check \"is it touched?\", one tap counts hundreds of times. Check \"touched now, and wasn't a moment ago.\""]],
        `<p>Then make each state use its own pattern, and make <code>FIELD?</code> tell the truth:</p>${codeBlock(`// inside loop():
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
}`)}<p class="dim">When you switch, paint the arcs dark once so the old pattern doesn't stick around.</p>`),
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
      msgPage("Before the flare", `Before the flare hits, we need to know the field's limit. Raise the plasma temperature step by step and find the highest the field can hold. Stop at the red line.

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
      {title:"Find the limit", nextLabel:"Waiting…", ready:()=>false, html:()=>`<p class="action">Raise <code>plasmaHeat</code>, upload, connect, and read the gauge. Find the highest the field can hold. Stop at the red line.</p>
        ${connectRow()}<div id="hg">${gauge(0,10,7,"HEAT ?")}</div>
        <div class="row"><button class="primary" id="hBtn">🌡 Read the heat</button>${Device.virtual||S.virtual?`<button class="small" id="vh">Preview only: heat +1</button><button class="small" id="vhm">−1</button>`:""}</div>
        <div class="status" id="ck">Waiting for a reading.</div><div id="ck2"></div>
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
    brief:"Here it comes. Plasma surges in flares, and each one hits a different arc. When the lab says FLARE and an arc number, flash that arc white, keep it lit for 300 milliseconds, and answer SHIELD with the number. Flares can overlap. Your code can't wait for one to finish before catching the next.",
    rules:["The lab sends <code>FLARE:7</code>. Flash arc 7 white and answer <code>SHIELD:7</code>.","Twice it sends <code>FLARE:ALL</code>. Answer <code>SHIELD:ALL</code>.","25 flares, faster and overlapping.","3 misses and the shields fail. No progress lost."],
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
    loseLearn:learn("12 timers",`<p>One timer per arc, so each flare fades on its own time. An array holds all twelve. The lab only checks your answers, so a simple version can win too, but this one looks much better.</p>${codeBlock(FLARE_CODE)}`),
    emotes:"Percy goes straight back to sleep on the base. Cocoa Bean does zoomies. Callie: \"amaze, amaze, amaze.\" Cookie refuses.",
    hints:[
      "Cookie watches twelve flares at once without moving his head.",
      "One timer per arc. Twelve arcs, twelve timers. An array holds them all. (Percy is awake now. Annoyed.)",
      "If you use delay(300) you freeze! Remember the storm! SHAW!",
      ["the whole flare part", FLARE_CODE]]},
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
  int g = msg.substring(8).toInt();
  if (g > 0) {
    pulseTime = 900 / g;
    Serial.println("PULL:" + String(g));
  }
}`;
Object.assign(LEVELS, {
  "6-1": {title:"Containment Failure", type:"seq", xp:0, story:true, pages:()=>[
    {title:"⚠ ALARM", nextLabel:"I opened it →", html:()=>{ setTimeout(()=>sfx("miss"),200);
      return `<div class="printout">STATE: UNKNOWN\nMODEL: ERROR\nMASS: INCREASING\nSIZE: DECREASING</div>
      <div id="f6" style="max-width:200px;margin:10px auto" class="glitchfound"></div>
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
      ["both functions go above setup(). then in the flare painting, one line: if (millis() < flareUntil[a]) setArc(a + 1, field.Color(255, 255, 255));", FUNC_CODE]],
    pages:ctx=>[
      codePage("Make functions", `<p>Your sketch has grown long. Before the new pattern, pack the code you keep repeating into two functions. Put them <b>above</b> <code>setup()</code>, outside everything else.</p>`, FUNC_CODE,
        [["functions","A function is a recipe with a name. Write it once, then say its name whenever you need it. <code>setArc(3, blue)</code> is shorter, and if it's wrong you fix it in one place."]]),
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
      ["the whole pulse. and add \"COLLAPSE\" to STATES, and make it % 5 instead of % 4", PULSE_CODE]],
    pages:ctx=>[
      {title:"Pulse inward", html:()=>`<p>The new field: a white pulse that starts on the outer dome, moves to the inner dome, then lands in the core, over and over. Each stage lasts a third of the beat.</p>
        <div class="row" style="align-items:flex-start"><div id="pprev" style="width:200px"></div>
        <div class="glitchbox" style="flex:1;min-width:210px"><span class="gl">SQUEEZE PREVIEW · strength = mass ÷ size</span><div class="row"><span>mass 120 ÷ size</span><input id="szIn" style="width:4em" value="6" autocomplete="off"><button class="small" id="szGo">Go</button></div><div id="szOut" class="status">strength = 20</div><div id="g5b"></div></div></div>
        ${codeBlock(PULSE_CODE)}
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
    brief:"The pull is getting stronger. When the lab sends GRAVITY and a number, your heartbeat has to speed up to match it: divide 900 by the gravity. Answer PULL with the same number. Gravity 1 is slow. Gravity 9 is a hummingbird.",
    loc:"Location: unkn0wn",
    rules:["The lab sends <code>GRAVITY:4</code>. Set <code>pulseTime = 900 / 4</code> and answer <code>PULL:4</code>.","Somewhere in there is <code>GRAVITY:0</code>. Don't answer it. Don't crash.","13 pulls, rising, with a few dips.","3 misses and it pulls in. No progress lost."],
    rounds:()=>[1,2,3,2,4,5,4,6,0,7,8,6,9].map(g=>g? {send:["GRAVITY:"+g], expect:["PULL:"+g], g} : {send:["GRAVITY:0"], expect:[], none:true, ms:700, g}),
    onRound:(R,r,st)=>{ st.g=R.g; st.hits=(st.hits||0)+(r.ok?1:0); },
    vis:st=>{ const g=st.g||1, dark=st.g===9; return `<div style="text-align:center" class="${dark?"bshake":""}"><svg width="140" height="140" viewBox="0 0 140 140" aria-label="The specimen">
      <circle cx="70" cy="70" r="${dark?14:50-g*3}" fill="${dark?"#000":"#e9a0ff"}" opacity="${dark?1:(.25+g*.08).toFixed(2)}" stroke="${dark?"#a13cff":"none"}" stroke-width="2"/></svg>
      <div class="dim" style="font:700 13px var(--mono)">GRAVITY ${st.g==null?"—":st.g} · pulse ${st.g?Math.round(900/st.g)+" ms":"—"}</div></div>`; },
    loseLearn:learn("Never divide by nothing",`<p><code>pulseTime</code> has to be a variable you can change. And <code>GRAVITY:0</code> must be ignored, or <code>900 / 0</code> breaks everything.</p>${codeBlock(GRAVITY_CODE)}`),
    emotes:"Cocoa Bean finally gets her pets. Percy puts out a small fire nobody asked about. Callie: \"amaze, amaze, amaze.\" Cookie flops down next to your keyboard and asks for cuddles. The only time he does.",
    hints:[
      "Cookie watches the pulse get faster and faster, and doesn't blink.",
      "Divide the beat by the pull. Never by nothing.",
      "pulseTime needs to be a variable, not a const! You're changing it! SHAW!",
      ["the whole gravity part", GRAVITY_CODE]]},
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

It's tiny. Tiny black holes are strange: they give off a faint glow and slowly shrink away. Yours will fade on its own. You just have to keep it contained until it does.

Big ones are different. The first one anyone ever confirmed is called Cygnus X-1. It's about 21 times heavier than the Sun, about 7,200 light-years away, in the constellation of the Swan. Look it up tonight. You'll know why I named the lab after it.`,
      `<div class="row">${stateArt("horizon")}</div>`, {key:"7-1", locHtml:tsLoc(), next:"Enter the Lab →"})]},
  "7-B": briefing("Black holes. The last briefing. These are the questions the Director still asks.", BH_BANK.slice(3)),
  "7-2": {title:"The Horizon", type:"seq", xp:120, doneMsg:"A ring of light around the dark. Lab status: holding the horizon.",
    hints:[
      "Cookie walks in a slow circle around the dark core and lies down where he started.",
      "Around and around, and never in.",
      "Tail at minus one?! It crashes! Use plus eleven! SHAW!",
      ["the whole orbit. add \"HORIZON\" to STATES, make it % 6, and use this when mode == 5", ORBIT_CODE]],
    pages:ctx=>[
      {title:"The ring", html:()=>`<p>The last pattern: the core goes completely dark. A single bright ring of white light orbits around it, one arc at a time, alternating outer and inner dome, with a fading tail behind it.</p>
        <div class="scene" style="max-width:240px;margin:auto"><div id="hprev"></div>${callie(7,"left:43%;top:42%;transform:scale(.7)")}</div>${codeBlock(ORBIT_CODE)}
        ${learn("% again",`<p><code>(pos + 11) % 12</code> is "one step back, wrapping round". 0 minus one step lands on 11, not −1. Same trick as a clock.</p>`)}
        <p>Add <code>"HORIZON"</code> as the sixth state, change <code>% 5</code> to <code>% 6</code>, and start in mode 5.</p>`,
        wire:()=>cagePreview("#hprev","horizon")},
      askCheck(ctx,{send:"FIELD?", match:/^FIELD:/, expect:"FIELD:HORIZON", label:"🕳 Ask for the field", ok:"Field reading: HORIZON.", then:c=>lookAtDesk(c,"Look at your desk. Is the ring going round the dark core?","🕳 The ring is orbiting")})]},
  "7-3": {title:"FINAL BOSS: Hold the Horizon", type:"boss2", xp:400, boss:true, hintsAfterFail:true, ach:"horizon", ms:650, lives:4, waves:3,
    family:/^(PONG.*|THAW|HOLD|SEALED:\d+|LEVEL:\d+|SHIELD:(\d+|ALL)|PULL:-?\d+)$/,
    enemy:"Event Horizon", fightTitle:"Hold the Horizon", winWord:"HORIZON HELD", winSay:["CONTAINED","CYGNUS LAB"],
    loseWord:"Containment slipping. Try again, {NAME}. I know you can, because you did.",
    brief:"Everything at once now. Everything you've written this week will be tested. Don't add anything new. Trust your code.",
    briefExtra:()=>({html:"", wire:()=>{ const l=document.querySelector("#bossArea .loc"); if(l) l.innerHTML=tsLoc(); }}),
    rules:["Three waves. Every command from this week: PING, TEMP, LEAK, PRESSURE, FLARE, GRAVITY.","The lab writes on your screen between waves. No answer needed.","Wave 3 is fast and sends two at once.","4 misses and containment slips. No progress lost."],
    rounds:finalRounds,
    onRound:(R,r,st,hits,scored)=>{ st.f=hits/scored; },
    vis:st=>{ const f=st.f||0; return `<div style="text-align:center"><svg width="150" height="150" viewBox="0 0 150 150" aria-label="The horizon">
      <circle cx="75" cy="75" r="${(60-f*44).toFixed(1)}" fill="none" stroke="#fff" stroke-width="4" opacity="${(1-f*.8).toFixed(2)}" class="horizonring"/>
      <circle cx="75" cy="75" r="${(14-f*12).toFixed(1)}" fill="#000" stroke="#a13cff" stroke-width="2" opacity="${(1-f).toFixed(2)}"/></svg></div>`; },
    loseLearn:learn("Find the one that broke",`<p>Open the Serial Monitor (after you disconnect here) and type the command that failed. Each one was taught on its own day:</p><ul><li>PING: Day 1 · TEMP: Day 2 · LEAK: Day 3</li><li>PRESSURE: Day 4 · FLARE: Day 5 · GRAVITY: Day 6</li></ul>`),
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
    const timers=[]; const at=(ms,fn)=>timers.push(setTimeout(()=>{ if($("#fin")) fn(); },ms)); cleanup.push(()=>timers.forEach(clearTimeout));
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

You know what that means. Tomorrow I'll tell you everything. Including where I've been this whole time.`, loc:"Location: unkn0wn", next:["horizon","DAY 7 · FINAL","???","Light can't get out. Hold the line."]},
};
const GLITCH_NUDGE={
  g1:["cocoa","Cocoa Bean sits on the thermometer in The Thaw's briefing and refuses to move."],
  g2:["percy","Percy keeps pressing the − button next to the ripple in Ripple. Over and over."],
  g3:["cookie","Cookie stares at the sensor speed box in Pressure Spike's briefing. Then at you."],
  g4:["callie","Callie, from under the blanket: \"what happens if the brightness goes past 255...\""],
  g5:["cookie","Cookie sits in the specimen size box in Inward Pulse. Size: zero cats."],
  g6:["cocoa","Cocoa Bean taps on the times at the top of today's messages. Tap. Tap."],
};
function bench(){ return `<div class="bench" aria-label="The crew on the bench">${HINT_ORDER.map(k=>catSVG(k,64)).join("")}</div>`; }
function showDayEnd(dayId){
  if(dayId===6 && !S.seenCliff){ S.seenCliff=true; save();
    const o=document.createElement("div"); o.style.cssText="position:fixed;inset:0;background:#000;z-index:99"; document.body.appendChild(o);
    if(Device.connected) setTimeout(()=>Device.send("SAY:EVENT HORIZON|DETECTED"), 3000);
    setTimeout(()=>{ o.innerHTML=`<div style="position:absolute;inset:0;display:grid;place-items:center;font:800 22px var(--mono);color:#a13cff;text-align:center">EVENT HORIZON<br>DETECTED</div>`; }, 3000);
    setTimeout(()=>{ o.remove(); showDayEnd(6); }, 6000); return; }
  if(dayId===7) return showFinalReport();
  clearView(); const E=DAY_END[dayId]; const gid=Object.keys(GLITCHES).find(k=>GLITCHES[k].day===dayId);
  const missed=gid && !(S.glitches||{})[gid]; const st=DAYS[dayId-1].stretch; const nx=E.next;
  $("#view").innerHTML=`<div class="panel daydone">
    <div class="dim" style="font-family:var(--mono);font-size:13px;letter-spacing:.1em">DAY ${dayId} COMPLETE</div>
    <h1 class="bigalert" style="margin-top:10px">Lab status: <span class="statusword">${STATUS[dayId]}</span></h1>
    <div class="daystats"><div><b>${S.xp}</b><span>Research Points</span></div><div><b>${Object.keys(S.ach).length}</b><span>achievements</span></div><div><b>${glitchCount()} of 6</b><span>glitches found</span></div><div><b>${(S.medals||{})[DAYS[dayId-1].levels.slice(-1)[0]]?MEDAL_ICON[(S.medals||{})[DAYS[dayId-1].levels.slice(-1)[0]]]:"—"}</b><span>boss medal</span></div></div>
    ${dir(DAY_END[dayId].text,{loc:E.loc})}
    ${bench()}<p style="text-align:center;margin:6px 0 0"><b>The crew settles on the bench.</b> <span class="dim">Progress saved.</span></p>
    ${missed?`<div class="hint">${catSVG(GLITCH_NUDGE[gid][0],52)}<div><b>${CREW[GLITCH_NUDGE[gid][0]].name}</b>${esc(GLITCH_NUDGE[gid][1])} <span class="dim">(There's a glitch hiding in today's levels.)</span></div></div>`:""}
    <div class="row"><button class="primary" id="dcShow">🌟 Show the lab to someone</button><span class="dim" style="font-size:14px">15 seconds, full screen. Call someone over first.</span></div>
    ${st && !S.done[st] ? `<div class="nextday" style="border-color:#ffdc42"><div><b style="color:#ffdc42">★ Stretch challenge open</b><p class="dim" style="margin:0">${esc(LEVELS[st].title)}, on the lab map. Optional.</p></div></div>`:""}
    <div class="panel" style="margin:18px 0 0;padding:16px 18px;border-color:var(--warn);text-align:left">
      <b>📓 Before you log off: save today's sketch</b><br><span class="dim">Copy your code from Arduino IDE into the Lab Notebook. Tomorrow it'll be waiting for you, even on a different computer.</span>
      <div class="row"><button class="primary" id="dcNb">Open Lab Notebook</button></div></div>
    <div class="nextday">${nx[0]?stateArt(nx[0]):`<div style="font:800 40px var(--mono);color:var(--bad);width:80px;text-align:center">???</div>`}<div><div class="dim" style="font-family:var(--mono);font-size:13px">${nx[1]}</div><h2 style="margin:.1em 0">${nx[2]}</h2><p class="dim" style="margin:0">${esc(T(nx[3]))}</p></div></div>
    <div class="row"><button id="dcMap">Back to lab map</button></div></div>`;
  logMsg("day"+dayId+"-end","INCOMING · THE DIRECTOR",T(E.text)); save();
  $("#dcNb").onclick=()=>openNotebook("Day "+dayId); $("#dcShow").onclick=showOff; $("#dcMap").onclick=showMap; window.scrollTo(0,0);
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
    ${bench()}<p style="text-align:center;margin:6px 0 0"><b>Seven days. The whole crew is on the bench.</b> <span class="dim">Progress saved.</span></p>
    <div class="row"><button class="primary" id="plBtn">🐛 Open the patch log</button><button class="primary" id="dcShow">🌟 Show the lab to someone</button></div>
    <p class="dim">Every level stays open to replay. Any glitch you missed can still be found.</p>
    <div class="panel" style="margin:18px 0 0;padding:16px 18px;border-color:var(--warn);text-align:left">
      <b>📓 The last page of the Lab Notebook</b><p style="margin:.4em 0">What do you think comes next?</p>
      <span class="dim">Save your final sketch there too. It's the whole week in one file.</span>
      <div class="row"><button class="primary" id="dcNb">Open Lab Notebook</button></div></div>
    <div class="hint">${catSVG("cocoa",52)}<div><b>Cocoa Bean</b>The lab has a pad now. You know what to do with a pad. To the BEAT.</div></div>
    <div class="row"><button id="dcMap">Back to lab map</button></div></div>`;
  $("#plBtn").onclick=()=>openPatchLog(false); $("#dcShow").onclick=showOff; $("#dcNb").onclick=()=>openNotebook("What comes next?"); $("#dcMap").onclick=showMap;
  window.scrollTo(0,0);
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
  const gb=document.querySelector(".glitchbar"); if(!gb) return;
  gb.querySelector("b").textContent=`${glitchCount()} of 6`;
  gb.querySelector(".dim").textContent="This lab was built in a hurry. Some things in it shouldn't be possible. Find them, break them, patch them.";
  gb.insertAdjacentHTML("beforeend",`<button class="small" id="plMap">🐛 Patch log</button>`); $("#plMap").onclick=()=>openPatchLog(false);
  if(dayDone(DAYS[5]) && !S.done["7-4"]) gb.insertAdjacentHTML("afterend",`<p class="dim" style="font:700 13px var(--mono);color:#ff8a8a">⚠ Station clock drift detected. Cause unknown.</p>`);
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
