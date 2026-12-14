/* =========================================================
   TESTER MODE — only for the grown-up's test code (ARIELLETEST).
   Morgan's code never sees any of this.
   - 🧪 Test plan: every check that needs a human, by day and by part, with ticks.
   - A tester box at the top of each page: what to check here + the lesson it should land.
   - 📝 Note: feedback on any page, tagged by part and kind, with the page filled in for you.
   Notes and ticks go to their own table (cygnus_feedback), never into the game save.
   ========================================================= */
(function(){
const TEST_CODES=["ARIELLETEST"];
const isTester=()=>!PREVIEW && TEST_CODES.includes(Cloud.norm(Cloud.code));
window.isTester=isTester;

const PARTS=["This page","Story & wording","Arduino board","Arduino IDE","Light strand","Cage & base","LCD screen","Touch pad","Quartz specimen","USB & wires","Website ↔ board connection","Printed pieces"];
const KINDS=["Confusing","Broken","Screen didn't match my desk","Too much reading","Too hard","Too easy","Loved it","Idea"];

// What each level is meant to teach. Shown on the page and in the note form.
const LESSONS={
  "1-1":"The mission: something is coming, it changes state each day, and Morgan has to contain it.",
  "1-2":"Setting up: install Arduino IDE and plug in the board.",
  "1-3":"Upload a sketch, then read what the board prints in the Serial Monitor.",
  "1-4":"The board can listen: it reads a message and answers.",
  "1-5":"A board that's busy waiting can't answer in time. Fast replies win.",
  "1-S":"Changing what the board says about itself.",
  "2-1":"Story: the specimen arrives, and Morgan names it.",
  "2-2":"A circuit is a loop. Every light on the strand has an address.",
  "2-3":"Libraries, variables and constants. Colours are three numbers. for loops, and the power budget.",
  "2-4":"if / else, and minus numbers.",
  "3-1":"Story: the specimen starts to melt.",
  "3-2":"Computers count from zero.",
  "3-3":"Animation is a flipbook, and % loops it. The quiet rule: messages can get lost while the lights redraw.",
  "3-4":"Numbers and text are different.",
  "4-1":"Story: gas, and pressure building.",
  "4-2":"Counting backwards: 3 − step.",
  "4-3":"I2C: two wires, many devices. The screen is a grid. indexOf() splits a message.",
  "4-4":"else if: a staircase of checks.",
  "5-1":"Story: plasma, the fourth state of matter.",
  "5-2":"random() isn't really random.",
  "5-3":"Inputs: the board can feel a touch. Arrays are numbered lists.",
  "5-4":"Turning up a value step by step until something breaks, so you know the limit.",
  "5-5":"Many timers at once.",
  "6-1":"Story: containment fails. The models say ERROR.",
  "6-2":"Functions: recipes with names.",
  "6-3":"Whole-number division.",
  "6-4":"Variables that change while the program runs.",
  "7-1":"Story and science: Cygnus X-1, a real black hole.",
  "7-2":"A lookup table, and stepping back round.",
  "7-3":"Everything from the week, under pressure.",
  "7-4":"Story: the Director's reveal.",
};
const lessonFor=id=>LESSONS[id]||(/-B$/.test(id)?"Daily Briefing: quick science questions about today's state of matter.":/-S$/.test(id)?"Optional stretch: remix today's idea on your own.":"");

// Everything that needs a human, a real board, or real eyes.
// at: level id, optional page title start (pg), or a screen heading pattern (scr). top: flagged in the plan as most important.
const CHECKS=[
  // Before you start
  {id:"bench", day:0, scr:/^(Something is coming|Cygnus Lab$)/i, part:"Arduino board", top:1, t:"Run the bench page before Day 1", d:"Open cygnuslab.space/bench/ on the computer with the board plugged in. It tests the light colour order (RGB or GRB), the screen address (0x27 or 0x3F), the touch pad, lost messages and power. Note anything it flags."},
  {id:"signin", day:0, part:"Website ↔ board connection", t:"Signing in with a real code works", d:"Ticked for you: you got in with ARIELLETEST. If it took more than one try, add a note.", auto:1},
  {id:"sim", day:0, scr:/^(Something is coming|Cygnus Lab$)/i, part:"Website ↔ board connection", top:1, t:"The lab simulator is OFF", d:"⚙️ Settings → Lab simulator must be unticked, or the game pretends a board is plugged in and you won't be testing the real parts."},
  {id:"os", day:0, scr:/^(Something is coming|Cygnus Lab$)/i, part:"Arduino IDE", t:"Which computer are you testing on?", d:"Morgan has a Mac and a Windows laptop. Add a note saying which one you're on, so I know which instructions you checked."},
  // Day 1
  {id:"1-2-install", day:1, at:"1-2", part:"Arduino IDE", top:1, t:"Install steps match your screen", d:"Every button and menu named in the install steps should match what you actually see on this computer. Note any mismatch, even small ones."},
  {id:"1-3-upload", day:1, at:"1-3", part:"Arduino IDE", t:"First upload works", d:"Did the upload work first time? If the IDE showed an error, copy its first red line into a note."},
  {id:"1-3-port", day:1, at:"1-3", part:"Website ↔ board connection", top:1, t:"Connect picks the right port", d:"When Chrome asks which port to use, is it obvious which one is the Arduino? If Arduino IDE's Serial Monitor is still open, Connect will fail. Check whether the game tells you to close it."},
  {id:"1-4-echo", day:1, at:"1-4", part:"Arduino board", t:"The board's replies arrive", d:"Every message you send should come back. Note any that go missing."},
  {id:"1-5-gold", day:1, at:"1-5", part:"Arduino board", top:1, t:"Gold is reachable on the real board", d:"In the simulator every boss is gold. Gold needs replies under 40 ms on average. Which medal did you get?"},
  {id:"1-read", day:1, at:"1-1", part:"Story & wording", t:"Not too much reading before doing", d:"1-1 and 1-5 have the most reading before anything happens. Would an 11-year-old stay with it?"},
  // Day 2
  {id:"2-1-box", day:2, at:"2-1", pg:"What's inside", part:"Cage & base", t:"\"What's inside\" matches the real box", d:"The list of parts should match what's actually in the kit."},
  {id:"2-2-build", day:2, at:"2-2", pg:/^\d+\./, pl:"Steps 1–10", part:"Cage & base", top:1, t:"Every build step matches the printed parts", d:"Steps 1–10: arcs clip in, the strand fits, the crown clips hold, the hole plugs and specimen fit, the bottom cover goes back on. Time the whole build and note how long it took."},
  {id:"2-2-wire", day:2, at:"2-2", pg:"Wire the strand", part:"Light strand", top:1, t:"Wire colours match your strand", d:"Strand wire colours vary by maker. Do the colours and pins in the picture match your strand's actual wires (data, 5V, ground)?"},
  {id:"2-3-lib", day:2, at:"2-3", pg:"Install the library", part:"Arduino IDE", t:"The library name matches Library Manager", d:"Search for the name the game gives you. Is the right one obvious among the results?"},
  {id:"2-3-colour", day:2, at:"2-3", pg:"Check it", part:"Light strand", top:1, t:"Colours come out right", d:"If the game says red and your strand shows green, the colour order is wrong (RGB vs GRB). Note exactly what you saw."},
  {id:"2-3-status", day:2, at:"2-3", pg:"Let the lab check your board", part:"Website ↔ board connection", t:"\"Let the lab check your board\" works", d:"The lab asks the board for its status. Did it get an answer?"},
  {id:"mirror", day:2, at:"2-3", pg:"Check it", part:"Light strand", top:1, t:"The on-screen cage matches the real lights", d:"The picture of the cage on check pages copies what your board should be doing. Do the arcs and colours on screen match your desk? (Repeats on later check pages: note any day where they don't.)"},
  {id:"power", day:2, at:"2-3", pg:"Check it", part:"USB & wires", t:"No flicker or reset at full brightness", d:"With lots of lights on, does the board stay steady, or does it flicker, dim or restart?"},
  {id:"2-4-gold", day:2, at:"2-4", part:"Arduino board", t:"Boss: The Thaw on real hardware", d:"Which medal did you get? Did any hit fail to register?"},
  // Day 3
  {id:"3-2-arcs", day:3, at:"3-2", pg:"Prove it on your desk", part:"Cage & base", top:1, t:"Arc numbers match the real cage", d:"Arc 1 in the game should be the arc that actually lights up as arc 1. Check a few."},
  {id:"3-3-lost", day:3, at:"3-3", pg:"Check it", part:"Website ↔ board connection", t:"No lost pings during the ripple", d:"The check sends 10 pings while the lights animate. Did all 10 come back?"},
  {id:"3-4-gold", day:3, at:"3-4", part:"Arduino board", t:"Boss: The Leak on real hardware", d:"Which medal did you get?"},
  // Day 4
  {id:"4-3-wire", day:4, at:"4-3", pg:"Wire the screen", part:"LCD screen", top:1, t:"Screen wiring matches your board", d:"Do the SDA and SCL pins in the picture match where they are on your board?"},
  {id:"4-3-lib", day:4, at:"4-3", pg:"Install the library", part:"Arduino IDE", t:"The screen library is easy to find", d:"Several libraries have similar names. Is it clear which one to install?"},
  {id:"4-3-text", day:4, at:"4-3", pg:"Say something", part:"LCD screen", top:1, t:"Text shows on the screen", d:"Did text appear? Did you need 0x3F instead of 0x27, or need to turn the contrast screw on the back? Note what it took."},
  {id:"4-4-gold", day:4, at:"4-4", part:"Arduino board", t:"Boss: Pressure Spike on real hardware", d:"Which medal did you get?"},
  // Day 5
  {id:"5-3-wire", day:5, at:"5-3", pg:"Wire the touch pad", part:"Touch pad", top:1, t:"Touch pad wiring is clear", d:"Does the game say to unplug the USB cable first? Do the pins match your touch pad?"},
  {id:"5-3-touch", day:5, at:"5-3", pg:"Switch states", part:"Touch pad", top:1, t:"Every touch switches state", d:"Tap through all 4 states. Does every tap count, once? Any double-counts or missed taps?"},
  {id:"5-4-heat", day:5, at:"5-4", pg:"Turn up the heat", part:"Light strand", t:"Stress test behaves", d:"As you turn up the heat, do the lights and the on-screen reading agree?"},
  {id:"5-5-gold", day:5, at:"5-5", part:"Arduino board", t:"Boss: Solar Flare on real hardware", d:"Which medal did you get?"},
  // Day 6
  {id:"6-1-lcd", day:6, at:"6-1", part:"LCD screen", top:1, t:"EVENT HORIZON shows on the real screen", d:"After 3 seconds of black, the screen should read EVENT HORIZON / DETECTED. Did it?"},
  {id:"6-4-gold", day:6, at:"6-4", part:"Arduino board", t:"Boss: Collapse on real hardware", d:"Which medal did you get?"},
  // Day 7
  {id:"7-3-gold", day:7, at:"7-3", part:"Arduino board", top:1, t:"Final boss: gold reachable", d:"Which medal did you get?"},
  {id:"7-4-final", day:7, at:"7-4", part:"Light strand", top:1, t:"The finale lights up the real lab", d:"The signature should retype on screen and every light should flare. Did the real lights join in?"},
  {id:"7-4-print", day:7, at:"7-4", part:"Printed pieces", t:"The envelope matches the game", d:"\"OPEN WHEN THE LAST TRANSMISSION ENDS\": does the printed envelope's wording match the moment the game sends Morgan to it?"},
  {id:"goat", day:7, at:"7-4", part:"Touch pad", t:"The secret pad rhythm works", d:"After the finale, tap the pad 6 times with the third gap long. The screen should say CURRY GOAT / RICE AND PEAS."},
  {id:"freelab", day:7, scr:/Free Lab/i, part:"Arduino board", top:1, t:"Free Lab works on the real board", d:"Download the painting sketch, upload it, then use Read my board and a mission. Does the board show what you painted?"},
  // Every day
  {id:"nb", day:8, scr:/^Lab status:/i, part:"Website ↔ board connection", t:"Lab Notebook carries code between computers", d:"Once, save your sketch to the Notebook, then open the game on a different computer with the same code. Is the sketch there?"},
  {id:"time", day:8, scr:/^Lab status:/i, part:"Story & wording", top:1, t:"How long did today take?", d:"At each day's end, note roughly how long the day took you. Morgan will likely take longer."},
  {id:"print", day:8, part:"Printed pieces", t:"Printed pieces match the game", d:"The Bug Checklist card, the Day 6 note and the dad's guide: whenever the game mentions one, check the wording matches."},
];
const DAYNAME=["Before you start","Day 1","Day 2","Day 3","Day 4","Day 5","Day 6","Day 7","Every day"];

// ---------- server ----------
const QKEY="cygnus-tester-queue";
let ITEMS=[];           // [{id, at, entry}]
const ticks=()=>{ const t={}; ITEMS.forEach(it=>{ const e=it.entry; if(e.kind==="tick") t[e.check]=e.state; }); return t; };
async function fbList(){ try{ const r=await Cloud.call("cygnus_fb_list",{p_code:Cloud.code}); if(r.status==="ok"){ ITEMS=r.items; } }catch(e){} }
async function fbAdd(entry){
  entry.ts=Date.now();
  const q=JSON.parse(localStorage.getItem(QKEY)||"[]"); q.push(entry); localStorage.setItem(QKEY,JSON.stringify(q));
  ITEMS.push({id:"local"+entry.ts, at:new Date().toISOString(), entry});
  await flush(); refresh(true);
}
async function flush(){
  let q=JSON.parse(localStorage.getItem(QKEY)||"[]"); if(!q.length) return true;
  const left=[];
  for(const e of q){ try{ const r=await Cloud.call("cygnus_fb_add",{p_code:Cloud.code,p_entry:e}); if(r.status!=="ok") left.push(e); else { const it=ITEMS.find(x=>x.entry.ts===e.ts); if(it) it.id=r.id; } }catch(err){ left.push(e); } }
  localStorage.setItem(QKEY,JSON.stringify(left)); updPill(left.length); return !left.length;
}
async function fbDel(id){ ITEMS=ITEMS.filter(x=>x.id!==id); if(typeof id==="number"){ try{ await Cloud.call("cygnus_fb_del",{p_code:Cloud.code,p_id:id}); }catch(e){} } refresh(true); }
function updPill(n){ const p=document.getElementById("tstQ"); if(p){ p.hidden=!n; p.textContent=`${n} note${n>1?"s":""} waiting to send`; } }

// ---------- where am I ----------
function where(){
  const v=document.getElementById("view"); if(!v) return {key:"?"};
  if(v.querySelector("#backBtn") && CUR && LEVELS[CUR]){
    const sd=v.querySelector(".stepdots span"); const h=sd? sd.parentElement.parentElement.querySelector(":scope > h2"):null;
    const step=sd?sd.textContent.trim():""; const page=h?h.textContent.trim():"";
    return {key:CUR+"|"+step+"|"+page, level:CUR, title:LEVELS[CUR].title, step, page, label:`Level ${CUR} · ${LEVELS[CUR].title}${step?` · ${step}`:""}${page?`: ${page}`:""}`};
  }
  const h=v.querySelector("h1,h2"); const t=h?h.textContent.trim():"(no heading)";
  return {key:"s|"+t, screen:t, label:t};
}
const checksHere=w=>CHECKS.filter(c=> (c.at && w.level===c.at && (!c.pg || (c.pg instanceof RegExp ? c.pg.test(w.page||"") : (w.page||"").startsWith(c.pg)))) || (c.scr && w.screen && c.scr.test(w.screen)) );

// ---------- the box at the top of each page ----------
let lastKey="";
function refresh(force){
  if(!isTester()) return;
  const w=where(); const v=document.getElementById("view"); if(!v) return;
  const have=v.querySelector("#tstBox");
  if(!force && have && w.key===lastKey) return;
  lastKey=w.key; have && have.remove();
  const tk=ticks(); const cs=checksHere(w); const lesson=w.level?lessonFor(w.level):"";
  const notesHere=ITEMS.filter(it=>it.entry.kind==="note" && it.entry.where && it.entry.where.key===w.key).length;
  const box=document.createElement("div"); box.id="tstBox"; box.className="tstbox";
  box.innerHTML=`${S.virtual?`<div class="tstcheck top"><div><b>⚠ The lab simulator is ON.</b><div class="d">You're not testing the real board. Turn it off in ⚙️ Settings → Lab simulator.</div></div></div>`:""}<div class="tsthead"><b>🧪 TESTER</b><span>${esc(w.label)}</span><button class="small" data-tnote>📝 Note on this page${notesHere?` (${notesHere})`:""}</button></div>
    ${lesson?`<div class="tstlesson"><b>Should teach:</b> ${esc(lesson)} <button class="small" data-tlesson>Did it land?</button></div>`:""}
    ${cs.map(c=>`<div class="tstcheck ${c.top?"top":""}" data-c="${c.id}"><div><b>${c.top?"⚠ Check carefully: ":"Check: "}${esc(c.t)}</b><div class="d">${esc(c.d)}</div></div>
      <div class="tstbtns">${tk[c.id]==="ok"?`<span class="ok">✓ Works</span>`:tk[c.id]==="bad"?`<span class="bad">✗ Problem noted</span>`:""}
      <button class="small" data-ok="${c.id}">✓ Works</button><button class="small" data-bad="${c.id}">✗ Problem</button></div></div>`).join("")}`;
  const panel=v.querySelector(":scope > .panel"); const h1=panel && panel.querySelector(":scope > h1");
  if(h1) h1.after(box); else v.prepend(box);
  box.querySelector("[data-tnote]").onclick=()=>noteForm({});
  box.querySelector("[data-tlesson]")?.addEventListener("click",()=>noteForm({lesson:true}));
  box.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>fbAdd({kind:"tick",check:b.dataset.ok,state:"ok",where:w}));
  box.querySelectorAll("[data-bad]").forEach(b=>b.onclick=()=>noteForm({check:CHECKS.find(c=>c.id===b.dataset.bad)}));
}

// ---------- the note form ----------
function noteForm(o){
  const w=where(); const c=o.check; const lesson=w.level?lessonFor(w.level):"";
  const parts=new Set(c?[c.part]:["This page"]); const kinds=new Set(c?["Broken"]:[]);
  const mine=ITEMS.filter(it=>it.entry.kind==="note" && it.entry.where && it.entry.where.key===w.key);
  modal(`<h2>📝 ${o.lesson?"Did the lesson land?":c?"What went wrong?":"Note on this page"}</h2>
    <div class="dim" style="font-size:13px;margin-top:-4px">${esc(w.label)}</div>
    ${c?`<div class="tstcheck top" style="margin-top:10px"><div><b>${esc(c.t)}</b><div class="d">${esc(c.d)}</div></div></div>`:""}
    ${o.lesson?`<p><b>This level should teach:</b> ${esc(lesson)}</p>
      <div class="tstchips" id="tLand">${["Yes, clearly","Sort of","No"].map(k=>`<button class="small chip" data-v="${k}">${k}</button>`).join("")}</div>
      <p class="dim" style="font-size:13px">Try saying it in your own words, in one sentence. If you can't, say where it lost you.</p>`:`
      <div class="tstlbl">About</div><div class="tstchips" id="tParts">${PARTS.map(p=>`<button class="small chip ${parts.has(p)?"on":""}" data-v="${esc(p)}">${esc(p)}</button>`).join("")}</div>
      <div class="tstlbl">What kind</div><div class="tstchips" id="tKinds">${KINDS.map(k=>`<button class="small chip ${kinds.has(k)?"on":""}" data-v="${esc(k)}">${esc(k)}</button>`).join("")}</div>`}
    <textarea id="tTxt" maxlength="4000" placeholder="${o.lesson?"In one sentence, what did this level teach?":"What happened? What did you expect?"}" style="width:100%;box-sizing:border-box;min-height:120px;margin-top:10px;background:#0b0a18;color:#fff;border:1px solid var(--line);border-radius:10px;padding:10px;font:15px/1.4 Inter,sans-serif"></textarea>
    <div class="row"><button class="primary" id="tSend">Save note</button><span class="dim" id="tMsg" style="font-size:13px"></span></div>
    ${mine.length?`<h3 style="margin-top:18px">Your notes on this page</h3>${mine.map(it=>noteRow(it)).join("")}`:""}`, close=>{
    const tog=(sel,set,one)=>document.querySelectorAll(sel+" .chip").forEach(b=>b.onclick=()=>{ const v=b.dataset.v;
      if(one){ set.clear(); document.querySelectorAll(sel+" .chip").forEach(x=>x.classList.remove("on")); }
      if(set.has(v)){ set.delete(v); b.classList.remove("on"); } else { set.add(v); b.classList.add("on"); } });
    const land=new Set(); tog("#tParts",parts); tog("#tKinds",kinds); tog("#tLand",land,true);
    wireDel(document.getElementById("modalRoot"));
    document.getElementById("tTxt").focus();
    document.getElementById("tSend").onclick=async()=>{
      const txt=document.getElementById("tTxt").value.trim();
      if(!txt && !land.size && !(c)){ document.getElementById("tMsg").textContent="Type a note first."; return; }
      const e={kind:o.lesson?"lesson":"note", where:w, text:txt};
      if(o.lesson){ e.landed=[...land][0]||""; e.lesson=lesson; } else { e.parts=[...parts]; e.kinds=[...kinds]; }
      if(c){ e.check=c.id; }
      document.getElementById("tSend").disabled=true;
      if(c) await fbAdd({kind:"tick",check:c.id,state:"bad",where:w});
      await fbAdd(e); close(); toastT("Note saved");
    };
  });
}
function noteRow(it){ const e=it.entry; const when=new Date(it.at).toLocaleString([],{weekday:"short",hour:"numeric",minute:"2-digit"});
  const tags=e.kind==="lesson"?[`Lesson: ${e.landed||"?"}`]:[...(e.parts||[]),...(e.kinds||[])];
  return `<div class="tstnote"><div><span class="dim">${esc(when)}${e.where&&e.where.label?` · ${esc(e.where.label)}`:""}</span><div class="tsttags">${tags.map(t=>`<i>${esc(t)}</i>`).join("")}</div>${e.text?`<div>${esc(e.text)}</div>`:""}</div><button class="small" data-del="${it.id}" title="Delete this note">🗑</button></div>`; }
function wireDel(root){ root.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{ const id=/^\d+$/.test(b.dataset.del)?+b.dataset.del:b.dataset.del; await fbDel(id); b.closest(".tstnote").remove(); }); }
function toastT(m){ try{ toast(m); }catch(e){} }

// ---------- the test plan ----------
function plan(){
  const tk=ticks(); const notes=ITEMS.filter(it=>it.entry.kind==="note"||it.entry.kind==="lesson");
  const done=CHECKS.filter(c=>tk[c.id]).length, topLeft=CHECKS.filter(c=>c.top && !tk[c.id]).length;
  const byPart={}; notes.forEach(it=>(it.entry.parts||["Lessons"]).forEach(p=>{ byPart[p]=(byPart[p]||0)+1; }));
  modal(`<h2>🧪 Test plan</h2>
    <p style="margin-top:0">${done} of ${CHECKS.length} checks done · <b style="color:var(--yellow)">${topLeft} ⚠ important ones left</b> · ${notes.length} note${notes.length===1?"":"s"}</p>
    <p class="dim" style="font-size:13px">Each check also shows up on the page where it happens, so you can just play. ⚠ marks the ones I most need a real board or real eyes for. Everything you save goes straight to me.</p>
    <div class="tstchips" id="tView"><button class="small chip on" data-v="day">By day</button><button class="small chip" data-v="part">By part</button><button class="small chip" data-v="notes">My notes</button></div>
    <div id="tPlan"></div>
    <div class="row"><button id="tCopy">📋 Copy all notes</button></div>`, ()=>{
    const draw=mode=>{
      const el=document.getElementById("tPlan"); const tk=ticks();
      const row=c=>`<div class="tstcheck ${c.top?"top":""}"><div><b>${tk[c.id]==="ok"?"✓ ":tk[c.id]==="bad"?"✗ ":c.top?"⚠ ":"○ "}${esc(c.t)}</b> <span class="dim" style="font-size:13px">${c.at?`Level ${c.at}${c.pl||typeof c.pg==="string"?` · ${esc(c.pl||c.pg)}`:""}`:""}</span><div class="d">${esc(c.d)}</div></div>
        <div class="tstbtns"><button class="small" data-ok="${c.id}">✓ Works</button><button class="small" data-bad="${c.id}">✗ Problem</button></div></div>`;
      if(mode==="notes"){ el.innerHTML=notes.length?notes.slice().reverse().map(noteRow).join(""):`<p class="dim">No notes yet.</p>`; wireDel(el); return; }
      const groups = mode==="day" ? DAYNAME.map((n,i)=>[n,CHECKS.filter(c=>c.day===i)]) : PARTS.filter(p=>p!=="This page").map(p=>[`${p}${byPart[p]?` · ${byPart[p]} note${byPart[p]>1?"s":""}`:""}`,CHECKS.filter(c=>c.part===p)]);
      el.innerHTML=groups.filter(g=>g[1].length).map(([n,cs])=>`<h3 style="margin-top:16px">${esc(n)}</h3>${cs.map(row).join("")}`).join("");
      el.querySelectorAll("[data-ok]").forEach(b=>b.onclick=async()=>{ await fbAdd({kind:"tick",check:b.dataset.ok,state:"ok",where:{label:"Test plan"}}); draw(mode); });
      el.querySelectorAll("[data-bad]").forEach(b=>b.onclick=()=>noteForm({check:CHECKS.find(c=>c.id===b.dataset.bad)}));
    };
    document.querySelectorAll("#tView .chip").forEach(b=>b.onclick=()=>{ document.querySelectorAll("#tView .chip").forEach(x=>x.classList.remove("on")); b.classList.add("on"); draw(b.dataset.v); });
    draw("day");
    document.getElementById("tCopy").onclick=async()=>{
      const txt=notes.map(it=>{ const e=it.entry; return `[${e.where&&e.where.label||""}] ${e.kind==="lesson"?`Lesson landed: ${e.landed||"?"}`:[...(e.parts||[]),...(e.kinds||[])].join(", ")}\n${e.text||""}`; }).join("\n\n");
      try{ await navigator.clipboard.writeText(txt); document.getElementById("tCopy").textContent="✓ Copied"; }catch(e){}
    };
  });
}

// ---------- switch on ----------
const css=`
.tstbox{border:2px dashed var(--yellow);border-radius:12px;background:rgba(255,220,66,.07);padding:10px 12px;margin:10px 0 14px;font-size:14px}
.tsthead{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.tsthead b{font:800 13px var(--mono);letter-spacing:.12em;color:var(--yellow)}.tsthead span{color:var(--dim);flex:1;min-width:160px}
.tstlesson{margin-top:8px;color:#fff}.tstlesson b{color:var(--cyan)}
.tstcheck{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;border-left:3px solid var(--line);padding:6px 0 6px 10px;margin-top:8px}
.tstcheck.top{border-left-color:var(--yellow)}.tstcheck .d{color:var(--dim);font-size:13px;margin-top:2px}
.tstbtns{display:flex;gap:6px;align-items:center;flex-wrap:wrap;flex:none}.tstbtns .ok{color:var(--lime);font-weight:700;font-size:13px}.tstbtns .bad{color:var(--bad);font-weight:700;font-size:13px}
.tstchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.tstchips .chip.on{background:var(--cyan);color:#0a0320;border-color:var(--cyan);font-weight:800}
.tstlbl{font:800 13px var(--mono);letter-spacing:.1em;color:var(--dim);margin-top:12px}
.tstnote{display:flex;gap:10px;justify-content:space-between;border-top:1px solid var(--line);padding:8px 0;font-size:14px}
.tsttags i{font-style:normal;font-size:13px;background:#2a1d5a;border-radius:6px;padding:1px 6px;margin:2px 4px 2px 0;display:inline-block}
#tstQ{background:var(--bad);color:#1b0306;font-weight:800}
@media(max-width:700px){.tstcheck{flex-direction:column}}`;
let on=false;
async function turnOn(){
  if(on || !isTester()) return; on=true;
  const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);
  document.body.classList.add("tester");
  const hb=document.querySelector(".hbtns");
  if(hb){ hb.insertAdjacentHTML("afterbegin",`<span id="tstQ" class="pill" hidden></span><button class="small" id="tstPlan" title="Test plan (tester only)">🧪</button><button class="small" id="tstNote" title="Note on this page (tester only)">📝</button>`);
    document.getElementById("tstPlan").onclick=plan; document.getElementById("tstNote").onclick=()=>noteForm({}); }
  new MutationObserver(()=>{ clearTimeout(turnOn.t); turnOn.t=setTimeout(()=>refresh(),60); }).observe(document.getElementById("view"),{childList:true,subtree:true});
  await fbList(); await flush();
  if(!ticks().signin) fbAdd({kind:"tick",check:"signin",state:"ok",where:{label:"Sign in"}});
  refresh(true);
}
const origStart=startLab;
startLab=function(){ origStart.apply(this,arguments); turnOn(); };
window.TESTER={CHECKS,LESSONS,plan,noteForm,where};
})();
