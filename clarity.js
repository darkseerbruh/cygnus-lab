// =========================================================
//  CLARITY PASS (Dec 16 playtest): every coding level, Days 1–7, works the same way.
//   1. Your goal: one sentence + a picture of the goal + "What you'll do".
//   2. Read-only pages say so at the top.
//   3. The code: the board's WHOLE program (SK, from levelcode.js), new lines green and numbered,
//      each number explained, then Unlink → select all, paste → Upload, then "What you should see".
//   4. The check: link, press one button, "What you should see".
//   5. Done: the one success card.
//  No snippets to insert somewhere, no fill-in-the-blank, no "write it yourself first".
// =========================================================
document.head.insertAdjacentHTML("beforeend",`<style>
.goalcard{border:2px solid #5ef1ff;border-radius:14px;padding:12px 16px;margin:4px 0 14px;background:#07122a;max-width:64ch}
.goalcard b.k{display:block;font:800 13px var(--mono);letter-spacing:.12em;color:#5ef1ff;margin-bottom:4px}
.goalcard p.gl{font-size:19px;line-height:1.45;margin:0 0 8px}
.goalcard .gart{max-width:240px;margin:6px auto 0}
.goalcard .gart.wide{max-width:100%}
.ro{display:inline-block;font:700 13px var(--mono);letter-spacing:.04em;color:#c9bdf5;background:#1a0d3d;border:1px solid #3a2a6a;border-radius:8px;padding:5px 10px;margin:0 0 10px}
.see ol{margin:4px 0 0;padding-left:22px}.see ol li{margin:2px 0}
.fullcode pre.code{white-space:normal;padding:10px 8px 10px 0}
.fullcode .kl{display:block;position:relative;white-space:pre-wrap;padding-left:36px;min-height:1.5em;overflow-wrap:anywhere}
.fullcode .kl.nw{background:rgba(178,241,106,.11);box-shadow:inset 4px 0 #b2f16a;color:#efffdc}
.kn{display:inline-flex;align-items:center;justify-content:center;width:21px;height:21px;border-radius:50%;background:#b2f16a;color:#0b1a05;font:800 12px var(--sans,system-ui);flex:none}
.fullcode .kl .kn{position:absolute;left:8px;top:1px}
.fullcode .fold{position:static;display:block;width:calc(100% - 36px);margin:2px 0 2px 36px;text-align:left;background:none;border:1px dashed #3a2a6a;border-radius:6px;color:#a99be0;font:italic 13px var(--mono);padding:3px 8px;cursor:pointer}
.fullcode .fold:hover{color:#d9c6ff;border-color:#6a5aa8}
.newlist{list-style:none;padding:0;margin:8px 0 14px;max-width:66ch}.newlist li{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;line-height:1.5}
.unlinkrow{align-items:center;gap:10px;margin:4px 0 8px}.unlinkrow .ok{color:#b2f16a;font-weight:700}
.nwk{background:rgba(178,241,106,.2);color:#d8ffb0;padding:0 5px;border-radius:4px}
.lcdart{display:inline-block;background:#1f3d10;border:6px solid #0b1406;border-radius:6px;padding:8px 12px;font:700 20px/1.25 var(--mono);color:#cfff9a;letter-spacing:.12em;white-space:pre;box-shadow:0 0 18px rgba(160,255,90,.25)}
</style>`);
PHASES.unshift(["Goal",/^Your goal/]);

// ---------- the code, with the new lines marked ----------
const PREV_SK={"1-5":"1-4","1-S":"1-4","2-3":"1-5","2-4":"2-3","2-S":"2-3","3-2":"2-4","3-3":"3-2","3-4":"3-3","3-S":"3-3","4-2":"3-4","4-3":"4-2","4-4":"4-3","4-S":"4-3",
  "5-2":"4-4","5-3":"5-2","5-4":"5-3","5-5":"5-4","5-S":"5-3","6-2":"5-5","6-3":"6-2","6-4":"6-3","6-S":"6-3","7-2":"6-4","7-3":"7-2","7-S":"7-2"};
// 1-4's "before" code: the same program without its NEW block, so the new lines show green.
SK["1-3"]=(()=>{ const L=SK["1-4"].split("\n"), a=L.findIndex(l=>/\/\/ NEW:/.test(l)); return [...L.slice(0,a>0&&!L[a-1].trim()?a-1:a),"}"].join("\n"); })(); PREV_SK["1-4"]="1-3";
function skParts(id){
  const prev=PREV_SK[id], B=SK[id].split("\n");
  const isNew=new Array(B.length).fill(!prev);
  if(prev){ const A=SK[prev].split("\n"), n=A.length, m=B.length; const L=Array.from({length:n+1},()=>new Int32Array(m+1));
    for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) L[i][j]=A[i]===B[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
    isNew.fill(true); let i=0,j=0; while(i<n&&j<m){ if(A[i]===B[j]){ isNew[j]=false; i++; j++; } else if(L[i+1][j]>=L[i][j+1]) i++; else j++; } }
  B.forEach((l,k)=>{ if(!l.trim()) isNew[k]=false; });
  const isCode=l=>l.trim() && !/^\s*\/\//.test(l), out=[]; let cur=null;
  B.forEach((l,k)=>{ if(isNew[k]){ if(!cur){ cur={start:k,lines:[]}; out.push(cur); } cur.lines.push(k); cur.end=k; } else if(cur && !l.trim() && isNew[k+1]){} else cur=null; });
  for(let i=out.length-1;i>0;i--){ const a=out[i-1], b=out[i]; if(b.start-a.end<=3){ a.lines.push(...b.lines); a.end=b.end; out.splice(i,1); } }
  const numbered=out.filter(b=>b.lines.some(k=>isCode(B[k])));
  return {B,isNew,numbered,all:!prev};
}
// The program, folded: new lines and 2 lines around them show; long runs of old lines fold into one button.
function fullCodeHTML(id){
  const {B,isNew,numbered,all}=skParts(id); const num=new Map(numbered.map((b,i)=>[b.lines[0],i+1]));
  const show=B.map((_,k)=>all||B.length<=40); B.forEach((_,k)=>{ if(isNew[k]) for(let d=-2;d<=2;d++) if(B[k+d]!=null) show[k+d]=true; });
  const line=k=>`<span class="kl${isNew[k]?" nw":""}">${num.has(k)?`<i class="kn">${num.get(k)}</i>`:""}${esc(B[k])||" "}</span>`;
  let h="", k=0;
  while(k<B.length){ if(show[k]){ h+=line(k); k++; continue; }
    let e=k; while(e<B.length&&!show[e]) e++;
    if(e-k<=3){ for(;k<e;k++) h+=line(k); continue; }
    h+=`<button class="fold" onclick="this.outerHTML=this.nextElementSibling.innerHTML">⋯ ${e-k} lines you already have · show them</button><template>${B.slice(k,e).map((_,j)=>line(k+j)).join("")}</template>`; k=e; }
  const cid="k"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const b=document.getElementById(cid); if(b) b.onclick=()=>navigator.clipboard.writeText(SK[id]).then(()=>{ b.textContent="Copied!"; setTimeout(()=>b.textContent="Copy all",1500); }); });
  return `<div class="codewrap fullcode"><pre class="code">${h}</pre><button class="small" id="${cid}">Copy all</button></div>`;
}
function copyAllBtn(id){ const cid="ka"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const b=document.getElementById(cid); if(b) b.onclick=()=>navigator.clipboard.writeText(SK[id]).then(()=>{ b.textContent="✓ Copied. Now paste it in Arduino IDE."; setTimeout(()=>b.textContent="📋 Copy all the code",2500); }); });
  return `<button class="small" id="${cid}">📋 Copy all the code</button>`; }
// On a code page the cable only needs to be free: one Unlink button, never a big Link button.
function unlinkRow(){ const id="ul"+Math.random().toString(36).slice(2,7); let was=null;
  const draw=()=>{ const r=document.getElementById(id); if(!r) return false; if(was===Device.connected) return true; was=Device.connected;
    r.innerHTML=Device.connected?`<button class="small" id="${id}b">Unlink</button><span>Board linked to Cygnus Lab. Unlink it before you upload.</span>`
      :`<span class="ok">✓ Board not linked. Arduino IDE can use the cable.</span>`;
    const b=document.getElementById(id+"b"); if(b) b.onclick=async()=>{ await Device.disconnect(); renderHeader(); draw(); }; return true; };
  setTimeout(()=>{ draw(); const iv=setInterval(()=>{ if(!draw()) clearInterval(iv); },600); cleanup.push(()=>clearInterval(iv)); });
  return `<div class="row unlinkrow" id="${id}"></div>`; }
// The upload steps + what you should see. Used on every code page and in every boss briefing.
// ---- Code pages follow the code-teaching rules (notes, section 15) ----
// Learn page: each new piece of code on its own, its explanation right under it. Nothing to do on the board.
// Do page: the whole program inside the step that uses it, Unlink inside step 1, error help on step 3.
function pieceLabel(B, blk){ for(const k of blk.lines){ const m=B[k].match(/^\s*\/\/\s*(.+)$/); if(m) return m[1].replace(/^NEW:\s*/,""); }
  for(let k=blk.start-1;k>=Math.max(0,blk.start-4);k--){ const m=B[k].match(/^\s*\/\/\s*(.+)$/); if(m) return m[1]; } return null; }
function dedent(ls){ const n=Math.min(...ls.filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length)); return ls.map(l=>l.slice(n)); }
// A big piece (more than 5 code lines) is split at its comments: each part shows its comment as a label and only its own lines.
function subParts(ls){ const isC=l=>/^\s*\/\//.test(l), parts=[]; let cur=null;
  ls.forEach(l=>{ if(!l.trim()) return;
    if(isC(l)){ if(!cur||cur.code.length){ cur={lab:[],code:[]}; parts.push(cur); } cur.lab.push(l.replace(/^\s*\/\/\s*/,"").replace(/^NEW:\s*/,"")); }
    else { if(!cur){ cur={lab:[],code:[]}; parts.push(cur); } cur.code.push(l); } });
  return parts.filter(x=>x.code.length); }
function walkHTML(id, C){
  if(C.pieces) return `<ol class="walk">${C.pieces.map(([lab,code,txt],i)=>`<li><div class="wk"><i class="kn">${i+1}</i>${esc(lab)}</div><pre class="code wcode">${esc(code)}</pre><p>${txt}</p></li>`).join("")}</ol>`;
  const {B,numbered}=skParts(id);
  return `<ol class="walk">${numbered.map((blk,i)=>{ const lab=pieceLabel(B,blk), ls=B.slice(blk.start,blk.end+1);
    const head=`<div class="wk"><i class="kn">${i+1}</i>${lab?esc(lab.charAt(0).toUpperCase()+lab.slice(1)):"New lines"}</div>`;
    const txt=(C.explain||[])[i]||"";
    const nCode=ls.filter(l=>l.trim()&&!/^\s*\/\//.test(l)).length;
    if(nCode<=5) return `<li>${head}<pre class="code wcode">${dedent(ls).map(esc).join("\n")}</pre><p>${txt}</p></li>`;
    const base=Math.min(...ls.filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length));
    const parts=subParts(ls);
    // An explanation written in parts ("<b>Touch:</b> … <b>Frame:</b> …") is split, and each part goes under the code it explains.
    let segs=txt.split(/(?=<b>[A-Z][A-Za-z ]*:<\/b>)/), intro=/^<b>[A-Z][A-Za-z ]*:<\/b>/.test(segs[0])?"":segs.shift(), at={};
    let last=-1; const L=pt=>pt.lab.join(" ").toLowerCase();
    segs.forEach(sg=>{ const w=sg.match(/^<b>([A-Za-z ]+):/)[1].toLowerCase().split(" ")[0]; const from=f=>{ for(let k=last+1;k<parts.length;k++) if(f(L(parts[k]))) return k; return -1; };
      let k=from(l=>new RegExp("^\\d+\\.\\s*(the\\s+)?"+w).test(l)); if(k<0) k=from(l=>l.startsWith(w)); if(k<0) k=from(l=>l.includes(w));
      if(k>=0){ at[k]=(at[k]?at[k]+" ":"")+sg; last=k; } else intro+=" "+sg; });
    return `<li>${head}${intro.trim()?`<p class="sum">${intro}</p>`:""}<ol class="subp">${parts.map((pt,k)=>`<li>${pt.lab.length&&!(k===0&&lab&&pt.lab.join(" ").startsWith(lab))?`<div class="sl">${esc(pt.lab.join(" "))}</div>`:""}<pre class="code wcode">${pt.code.map(l=>esc(l.slice(base))).join("\n")}</pre>${at[k]?`<p class="sx">${at[k]}</p>`:""}</li>`).join("")}</ol></li>`; }).join("")}</ol>`;
}
function learnPage(id, C){
  return {title:C.learnTitle||"Understand the new code", nextLabel:"Got it. Put it on my board →", html:()=>`${RO}
    <p class="why">${C.learnWhy||`Here is each new piece of code, one at a time, with what it does right under it. On the next page you'll copy the whole program in one go.`}</p>
    ${walkHTML(id,C)}`};
}
const ERRS=[
  [/busy|access is denied|resource busy|can't open device|cannot open port/i,"The port is busy","Cygnus Lab still has the cable. Click <b>Unlink</b> in step 1, then click <b>→ Upload</b> again."],
  [/not in sync|programmer is not responding|no device found|board at .* is not available|select.*port/i,"Arduino IDE can't find your board","In Arduino IDE, open the board menu at the top and pick <b>Arduino Uno</b> on its USB port. Check the cable is plugged in. Then Upload again."],
  [/no such file|\.h: no such/i,"A library is missing","Install the library the error names (Tools → Manage Libraries). For the lights it's <b>Adafruit NeoPixel</b>; for the screen, <b>LiquidCrystal I2C</b>. Then Upload again."],
  [/was not declared|expected|stray|before|does not name a type|redefinition/i,"The code got mixed up","Some of the code is missing or doubled. Click inside your sketch, press <kbd>"+MOD+"</kbd>+<kbd>A</kbd>, delete everything, copy all the code again from step 2, paste, and Upload."]];
function errHelp(){ const id="eh"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const b=document.getElementById(id+"b"), box=document.getElementById(id), ta=document.getElementById(id+"t"), out=document.getElementById(id+"o"); if(!b) return;
    b.onclick=()=>{ box.hidden=!box.hidden; if(!box.hidden) ta.focus(); };
    ta.oninput=()=>{ const t=ta.value; const hit=ERRS.find(e=>e[0].test(t));
      out.innerHTML=!t.trim()?"":hit?`<div class="see"><b class="k">FIX IT: ${hit[1].toUpperCase()}</b>${hit[2]}</div>`:`<p class="dim">Cygnus Lab doesn't know this one. Ask the crew below, or show a grown-up the orange text.</p>`; }; });
  const list=ERRS.map(e=>`<li><b>${e[1]}.</b> ${e[2]}</li>`).join("");
  return `<button class="small errbtn" id="${id}b">Arduino IDE showed an orange error?</button>
    <div class="errbox" id="${id}" hidden><p>Copy the orange text from the bottom of Arduino IDE and paste it here:</p>
    <textarea id="${id}t" rows="3" placeholder="Paste the error here"></textarea><div id="${id}o"></div>
    <details><summary>Or pick from the usual ones</summary><ul>${list}</ul></details></div>`;
}
function uploadSteps(id, see, o={}){
  return `<ol class="do"><li>${AT.web}Unlink, so Arduino IDE can use the cable. ${unlinkRow()}</li>
    <li>${AT.ide}Click inside your sketch, press <kbd>${MOD}</kbd>+<kbd>A</kbd> to select all of it, and delete it. Then copy all of this code and paste it in.${o.code?`<p class="dim" style="margin:6px 0 0">${o.code}</p>`:""}${fullCodeHTML(id)}</li>
    <li>${AT.ide}Click <b>→ Upload</b> and wait for <b>Done uploading.</b> ${errHelp()}</li></ol>
    <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>${AT.board}${see}</div>`;
}
const CODE_NOTE=`This is your board's <b>whole</b> program. The <span class="nwk">green</span> lines are the new pieces. You don't need to find where they go: you replace everything.`;
function codeSection(id, C){
  const n=skParts(id).numbered.length;
  return `${n?`<h3>The new code, one piece at a time</h3>${walkHTML(id,C)}`:""}<h3>Put it on your board</h3>${uploadSteps(id,C.see,{code:C.why||CODE_NOTE})}`;
}
const codeUpPage=(id,C)=>({title:C.title||"Put the new code on your board", nextLabel:C.nextLabel||"✓ Done uploading. Next →", html:()=>uploadSteps(id,C.see,{code:CODE_NOTE})});
// Learn page goes right before its Do page.
const codePages=(id,C)=>{ const d=codeUpPage(id,C); return skParts(id).numbered.length&&C.explain&&C.explain.length?[learnPage(id,C),d]:[d]; };
const RO=`<div class="ro">📖 Read this page. Nothing to do on your board yet.</div>`;
function goalPage(G){
  return {title:"Your goal", nextLabel:"Let's go →", html:()=>`${RO}
    <div class="goalcard"><b class="k">GOAL</b><p class="gl">${G.goal}</p><div class="gart${G.wide?" wide":""}" id="gart">${G.art?G.art():""}</div>${G.extra||""}</div>
    <div class="see"><b class="k">WHAT YOU'LL DO</b><ol>${G.do.map(d=>`<li>${d}</li>`).join("")}</ol></div>`,
    wire:()=>{ G.anim && animCage($("#gart"), G.anim); G.wire && G.wire(); }};
}
const cageStill=(colors,core)=>cageSVG({colors, core, labels:false, id:"g"+Math.random().toString(36).slice(2,6)});
const DIM="#1a1236";
const lcdArt=(a,b)=>`<div style="text-align:center"><div class="lcdart">${esc(a.padEnd(16))}\n${esc(b.padEnd(16))}</div></div>`;

// ---------- the level data: goal, explanations, what you should see ----------
LEVELS["7-3"].loseLearn0=LEVELS["7-3"].loseLearn;
const CL={
 "2-2":{goal:"Build the containment cage on your base: 12 arcs of lights around a glowing core, with the strand wired to your board.",
   art:()=>cageStill(Array.from({length:12},(_,i)=>i<6?"#5ef1ff":"#a13cff"),"#3d5a80"),
   do:["Do the safety checks.","Build the cage, one step at a time.","Wire the strand to your board."]},
 "2-3":{goal:"Make the core of your cage glow icy blue, and teach your board to tell Cygnus Lab which state the field is holding.",
   anim:"solid", extra:exchangeArtSafe([["lab","FIELD?"],["board","FIELD:SOLID"]]),
   do:[`${AT.ide}Install the lights library.`,"Read two new ideas.",`${AT.ide}Put the new code on your board.`,`${AT.web}Ask your board which state the field is in.`],
   drop:["Add the field","Answer Cygnus Lab","Let Cygnus Lab check your board"],
   explain:[
    `The lights library, and four numbers with names. <code>const</code> means the number never changes. <code>field</code> is the whole strand: 86 lights on pin 6. <code>NEO_RGB</code> tells the library which order your strand wants its colors in.`,
    `In <code>setup()</code>: wake the strand up and keep it dim. Then a <code>for</code> loop colors every core light, number 48 up to 85, icy blue. <code>field.show()</code> sends the colors out: nothing changes on the lights until you call it.`,
    `Two new questions your board can answer. <code>FIELD?</code> gets <code>FIELD:SOLID</code>. <code>STATUS?</code> gets how many lights and how bright, like <code>STATUS:86,30</code>. Cygnus Lab asks STATUS? when it helps you fix something on your desk.`],
   see:"The core glows icy blue. The 12 arcs stay dark. That's right: today it's only the core.",
   checkSee:"Your board answers <code>FIELD:SOLID</code>. Then you pick the picture that looks like your desk."},
 "3-2":{goal:"Learn which number each light has, then light up arc 1 in green on your real cage.",
   art:()=>cageStill(Array.from({length:12},(_,i)=>i===0?"#00ff50":DIM),"#50b4ff"),
   do:[`${AT.web}Tap the arcs to see their numbers.`,`${AT.web}Answer 4 quick questions.`,`${AT.ide}Put the new code on your board, then look at your cage.`],
   drop:["Prove it on your desk"], nextLabel:"✓ Arc 1 is green",
   explain:[`A loop of 4 colors the 4 lights on arc 1 green. In code, arc 1 is number <b>0</b>, so its lights are 0 × 4 + 0 up to 0 × 4 + 3: lights 0, 1, 2 and 3. It goes before <code>field.show()</code>, so one show sends the core and the green arc together.`],
   see:"Arc 1 glows green: the outer arc right next to the Uno side. The core stays icy blue. Is it the right arc? Then press <b>✓ Arc 1 is green</b>."},
 "3-3":{goal:"Make the outer dome ripple like water, while your board still answers every message from Cygnus Lab.",
   anim:"ripple", wire:()=>particleGadget(), extra:`<div id="pcBox"></div>`,
   do:["Read how <code>%</code> and the quiet rule work.",`${AT.ide}Put the new code on your board.`,`${AT.web}Cygnus Lab pings your board 10 times while it ripples.`],
   drop:["Make it ripple"], ro:["The quiet rule"],
   explain:[
    `Two new boxes. <code>labTalking</code> remembers when Cygnus Lab last sent a message. <code>lastStep</code> remembers which ripple frame is on the lights.`,
    `If a message ever arrives without its ending, your board waits at most 50 ms for it. Never a whole second.`,
    `The quiet rule, part 1: the moment a message arrives, write down the time.`,
    `Today's state is liquid, so <code>FIELD?</code> answers <code>FIELD:LIQUID</code>. (The arc 1 green lines are gone. The ripple paints over that arc now.)`,
    `The ripple. <code>step</code> counts 0, 1, 2, 3 and starts again, a new step every 150 ms. That's what <code>% 4</code> does. On each of the 6 outer arcs, the light at position <code>step</code> is bright blue and the rest are dim. The quiet rule, part 2: only redraw when the step has changed <b>and</b> Cygnus Lab has said nothing for 20 ms. Then your board never misses a message.`],
   see:"The outer dome ripples: one bright blue light climbs every outer arc together, over and over. The inner dome stays dark. The core stays icy blue.",
   checkSee:"10 of 10 pings answered, while the ripple keeps going on your desk."},
 "4-2":{goal:"Make the inner dome spin the opposite way to the outer dome. Two layers moving against each other are much harder for a gas to slip through.",
   anim:"spin", do:["Read one new idea.",`${AT.ide}Put the new code on your board.`,`${AT.web}Ask your board which state the field is in.`],
   drop:["Spin the inner dome"],
   explain:[`Today's state is gas: <code>FIELD:GAS</code>.`,
    `The inner dome: the same ripple on arcs 7 to 12 (numbers 6 to 11), in violet. Where the outer dome uses <code>step</code>, the inner dome uses <code>3 - step</code>. When step counts 0, 1, 2, 3, that counts 3, 2, 1, 0, so the light runs top to bottom.`],
   see:"Both domes move: blue climbs up the outer dome while violet falls down the inner dome. The core stays icy blue.",
   checkSee:"Your board answers <code>FIELD:GAS</code>. Then you pick the picture that looks like your desk."},
 "4-3":{goal:"Wire up the screen, and let Cygnus Lab write words on it.",
   art:()=>lcdArt("HELLO", (S.station||"NOVA").toUpperCase().slice(0,16)), wide:true,
   do:["Do the safety checks, and read how the screen talks.","Wire the screen.",`${AT.ide}Install the screen library.`,`${AT.ide}Put the new code on your board.`,`${AT.web}Cygnus Lab sends a message. You type what your screen says.`],
   drop:["Say something","Let Cygnus Lab write on your screen"],
   explain:[`Two more libraries. <code>Wire</code> talks over the screen's two data wires (SDA and SCL). <code>LiquidCrystal_I2C</code> knows how to draw letters.`,
    `<code>screen</code> is your screen: address <code>0x27</code>, 16 letters across, 2 lines. (If it stays blank, some screens use <code>0x3F</code>.)`,
    `In <code>setup()</code>: wake the screen, turn its light on, write <code>STATE: GAS</code>. Then <code>setCursor(0, 1)</code> jumps to line 2 (column 0, line 1, counting from 0) and writes <code>FIELD LEVEL 1</code>.`,
    `A new command: <code>SAY:HELLO|NOVA</code>. <b>Read:</b> <code>substring(4)</code> takes everything after <code>SAY:</code>. <b>Split:</b> <code>indexOf("|")</code> finds where the <code>|</code> is. <b>Show:</b> the part before it goes on line 1, the part after it on line 2.`],
   see:"The screen lights up: <code>STATE: GAS</code> on line 1, <code>FIELD LEVEL 1</code> on line 2. Both domes still spin.",
   checkSee:"<code>HELLO</code> on line 1 of your screen and your station's name on line 2. You type both lines here."},
 "5-2":{goal:"Make the arcs crackle like plasma: dim violet, with bright sparks jumping around.",
   anim:"crackle", do:["Read one new idea.",`${AT.ide}Put the new code on your board.`,`${AT.web}Ask your board which state the field is in.`],
   drop:["Crackle"],
   explain:[`<code>lastCrackle</code> remembers when the field last crackled. (The ripple's <code>lastStep</code> is gone: plasma doesn't ripple.)`,
    `Line 1 of the screen says <code>STATE: PLASMA</code>.`, `<code>FIELD?</code> answers <code>FIELD:PLASMA</code>.`,
    `The crackle replaces both domes. Every 60 ms, and only when Cygnus Lab is quiet: all 48 arc lights go dim violet, then <code>random(ARC_LIGHTS)</code> picks 6 lights from 0 to 47 to flash bright. A different 6 every time.`],
   see:"The arcs crackle: dim violet with bright pink-white sparks jumping around. The core stays icy blue. The screen says <code>STATE: PLASMA</code>.",
   checkSee:"Your board answers <code>FIELD:PLASMA</code>. Then you pick the picture that looks like your desk."},
 "5-3":{goal:"Wire the touch pad. Each tap switches the field to the next state: solid, liquid, gas, plasma, and round again.",
   anim:()=>["solid","ripple","spin","crackle"][Math.floor(Date.now()/1800)%4], extra:`<div id="stLbl" class="dim" style="text-align:center;font:700 14px var(--mono)"></div>`,
   wire:()=>{ const iv=setInterval(()=>{ const l=$("#stLbl"); if(!l) return clearInterval(iv); l.textContent="STATE: "+["SOLID","LIQUID","GAS","PLASMA"][Math.floor(Date.now()/1800)%4]+"  ·  tap →"; },300); cleanup.push(()=>clearInterval(iv)); },
   do:["Wire the touch pad.","Read two new ideas.",`${AT.ide}Put the new code on your board.`,`${AT.board}Tap the pad through all four states.`],
   drop:["Switch states","A pattern for each state"],
   explain:[`The touch pad's signal wire is on pin 2.`,
    `<code>STATES</code> is a list of the 4 names: <code>STATES[0]</code> is SOLID, <code>STATES[3]</code> is PLASMA. <code>mode</code> is the state right now. <code>wasTouched</code> remembers the pad a moment ago. <code>lastFrame</code> remembers the frame on the lights.`,
    `<code>pinMode</code> tells pin 2 to read (INPUT), not send.`,
    `The screen writes the name of the state the board starts in.`,
    `<code>FIELD?</code> answers with whichever state is on: <code>"FIELD:" + STATES[mode]</code>.`,
    `Three parts. <b>Touch:</b> a tap counts only at the moment the pad goes from not touched to touched, so holding it down still counts once. <code>mode</code> goes up by 1, and <code>% 4</code> brings 4 back round to 0. The screen and Cygnus Lab get the new name, like <code>MODE:GAS</code>. <b>Frame:</b> plasma changes every 60 ms, the other states every 150 ms. <b>Draw:</b> one loop paints all 48 arc lights for whichever state is on: solid's dark arcs, liquid's blue ripple, gas's two domes, plasma's crackle. Yesterday's crackle code is now inside the plasma part.`],
   see:"The arcs crackle and the screen says <code>STATE: PLASMA</code>. That's the state it starts in. Tap the pad once: the screen says <code>STATE: SOLID</code> and the arcs go dark.",
   checkSee:"Each tap lights the next state here, and the screen on your base shows its name. When all four are lit, you're done."},
 "5-4":{goal:"Find the hottest the plasma can burn without catching fire: the red line on the heat gauge.",
   art:()=>gauge(7,10,7,"HEAT 7 · THE LIMIT"), wide:true,
   do:["Read the Director's message.",`${AT.ide}Put the heat code on your board.`,`${AT.ide}Raise the heat one step at a time, and ${AT.web}read it, until the needle touches the red line.`],
   drop:["Turn up the heat"],
   explain:[`<code>plasmaHeat</code> is the heat. It starts at 1. You'll raise it on the next page.`,
    `When the board wakes up, it tells Cygnus Lab its heat, like <code>HEAT:1</code>.`, `Cygnus Lab can also ask <code>HEAT?</code> any time.`,
    `The sparks' color now uses the heat. More heat adds more green and blue to the red, so the sparks go from pink towards white.`],
   see:"The crackle looks the same as before. Heat 1 is cool.",
   checkSee:"Each time you raise the heat, the needle climbs. At 7 it touches the red line: that's the limit. Stop there."},
 "6-2":{goal:"Make your code shorter with two named helpers, <code>setArc</code> and <code>setCore</code>. Your desk looks exactly the same.",
   art:()=>cageStill(Array.from({length:12},(_,i)=>i===2?"#ffffff":"#3a0a5a"),"#50b4ff"), extra:`<p class="dim" style="text-align:center;margin:4px 0 0">Arc 3 flares. Same as yesterday, from 5 lines of code down to 1.</p>`,
   do:["Read one new idea.",`${AT.web}Try it: tap a line to see which lights it touches.`,`${AT.ide}Put the new code on your board.`,`${AT.web}Cygnus Lab sends <code>FLARE:3</code>.`],
   drop:["Make functions","Use one"],
   explain:[`Two functions, above <code>setup()</code>. <code>setArc(3, color)</code> colors all 4 lights of arc 3, and does the <code>(arc - 1) * 4 + k</code> sum for you. <code>setCore(color)</code> colors every core light. Write them once, use them anywhere.`,
    `<code>setup()</code> uses <code>setCore</code> instead of its own loop. Same icy blue, one line.`,
    `The flare painting uses <code>setArc</code>. <code>flareUntil</code> counts arcs from 0 and <code>setArc</code> counts from 1, so it's <code>a + 1</code>. 5 lines became 1. The lights do exactly the same thing.`],
   see:"Nothing changes on your desk: the same crackle. Only the code got shorter.",
   checkSee:"Your board answers <code>SHIELD:3</code>, and arc 3 flashes white on your desk."},
 "6-3":{goal:"Stop the shrinking with a heartbeat that moves inward: a white pulse on the outer dome, then the inner dome, then the core, over and over.",
   anim:"pulse", wire:()=>squeezeGadget(), extra:`<p style="margin:8px 0 0">📡 <i>"Whatever you do, don't let it shrink to nothing. The maths can't survive that."</i> <span class="dim">— The Director</span></p><div id="szBox"></div>`,
   do:["Read one new idea.",`${AT.ide}Put the new code on your board.`,`${AT.web}Ask your board which state the field is in.`],
   drop:["Pulse inward"],
   explain:[`A fifth state, <code>COLLAPSE</code>, and the board starts in it (<code>mode = 4</code>). <code>pulseTime</code> is one whole heartbeat: 900 ms.`,
    `Five states now, so <code>% 5</code>.`,
    `In collapse, the frame changes every <code>pulseTime / 3</code> ms: three stages per heartbeat. 900 / 3 = 300.`,
    `The core is painted every frame now: icy blue, except in collapse. In collapse, <code>stage</code> is 0, 1 or 2. Stage 0 lights the outer dome white, stage 1 the inner dome, stage 2 the core. Outside, inside, core: a pulse moving inward.`],
   see:"A white pulse: outer dome, then inner dome, then the core, about once a second. The screen says <code>STATE: COLLAPSE</code>.",
   checkSee:"Your board answers <code>FIELD:COLLAPSE</code> and the shrinking circle stops. Then you pick the picture that looks like your desk."},
 "7-2":{goal:"Hold the horizon: a completely dark core, with one ring of light orbiting around it.",
   anim:"horizon", do:["Read one new idea.",`${AT.ide}Put the new code on your board.`,`${AT.web}Ask your board which state the field is in.`],
   drop:["The ring"],
   explain:[`A sixth state, <code>HORIZON</code>, and the board starts in it. <code>ORBIT</code> is a lookup table: the order the ring visits the arcs. Outer 1, inner 7, outer 2, inner 8, and so on.`,
    `Six states now, so <code>% 6</code>.`, `In horizon, the frame changes every 100 ms.`,
    `<code>pos</code> counts 0 to 11 and starts again. The core goes black. <code>ORBIT[pos]</code> is the arc to light white. <code>ORBIT[(pos + 11) % 12]</code> is one step back, the tail, in dim purple. It's <code>+ 11</code>, not <code>- 1</code>, so position 0 steps back to 11 instead of −1.`],
   see:"The core goes dark. One white arc circles it, swapping between the outer and inner dome, with a dim purple tail. The screen says <code>STATE: HORIZON</code>.",
   checkSee:"Your board answers <code>FIELD:HORIZON</code>. Then you pick the picture that looks like your desk."},
};
function exchangeArtSafe(rows){ return typeof exchangeArt==="function"?`<div style="margin-top:8px">${exchangeArt(rows)}</div>`:""; }
// The two lab gadgets that used to sit on the code pages (a glitch lives in each).
function particleGadget(){ const box=$("#pcBox"); if(!box) return;
  box.innerHTML=`<div class="glitchbox" style="margin-top:10px"><span class="gl">PARTICLES ESCAPING THE FIELD</span><div class="row"><button class="small" id="pcm">−</button><b id="pcn" style="font:800 22px var(--mono)">${S.glitches&&S.glitches.g2?0:3}</b><button class="small" id="pcp">+</button></div><div id="pcg"></div></div>`;
  let n=+$("#pcn").textContent; $("#pcp").onclick=()=>{ n++; $("#pcn").textContent=n; };
  $("#pcm").onclick=()=>{ if(S.glitches&&S.glitches.g2){ if(n>0) n--; $("#pcn").textContent=n; return; } n--; $("#pcn").textContent=n; if(n<0 && !$("#pcg").innerHTML) glitchFound("g2", $("#pcg")); }; }
function squeezeGadget(){ const box=$("#szBox"); if(!box) return;
  box.innerHTML=`<div class="glitchbox" style="margin-top:10px"><span class="gl">SQUEEZE PREVIEW · strength = mass ÷ size</span><div class="row"><span>mass 120 ÷ size</span><input id="szIn" style="width:4em" value="6" autocomplete="off"><button class="small" id="szGo">Go</button></div><div id="szOut" class="status">strength = 20</div><div id="g5b"></div></div>`;
  const go=()=>{ const v=+$("#szIn").value; if(isNaN(v)) return;
    if(v===0 && !(S.glitches&&S.glitches.g5)){ $("#szOut").className="status bad"; $("#szOut").textContent="strength = inf inf inf inf inf inf inf inf inf\ninf inf inf inf inf inf inf inf inf inf inf"; $("#gart")?.classList.add("bshake");
      if(!$("#g5b").innerHTML){ $("#g5b").innerHTML=`${learn("Divide by zero",`<p>Nothing can be divided by zero. A computer that tries either crashes or gets "infinity". Real physics has the same problem: squeeze something to size zero and the maths breaks.</p>`)}<div id="g5c"></div>`;
        glitchFound("g5",$("#g5c"),()=>{ if($("#g5c")) $("#g5c").insertAdjacentHTML("beforeend",dir("That might be the most important bug you'll ever fix.")); }); } return; }
    $("#szOut").className="status"; $("#szOut").textContent= v===0 ? "size 0: skipped. Nothing to divide." : `strength = ${+(120/v).toFixed(2)}`; };
  $("#szGo").onclick=go; $("#szIn").onkeydown=e=>{ if(e.key==="Enter") go(); }; }

// ---------- rebuild each level's pages: goal first, code page before the check, read-only marks ----------
const isCheck=p=>/^(Check it|Find the limit)$/.test(p.title);
for(const [id,C] of Object.entries(CL)){
  const L=LEVELS[id]; if(!L||!L.pages) continue; const orig=L.pages;
  L.pages=ctx=>{
    let p=orig(ctx).filter(x=>!(C.drop||[]).includes(x.title));
    p=p.map(x=>(C.ro||[]).includes(x.title)?roPage(x):x);
    if(C.see){ const cp=codePages(id,C); const at=p.findIndex(isCheck); if(at<0) p.push(...cp); else p.splice(at,0,...cp); }
    return [goalPage(C), ...p];
  };
}
// "The quiet rule" page keeps its explanation, loses the code (the code page has all of it).
function roPage(x){ return Object.assign({},x,{html:()=>x.html().replace(/<p>Your board still answers[\s\S]*$/,"")}); }
// 5-4: the "find the limit" steps, in order.
{ const L=LEVELS["5-4"], orig=L.pages; L.pages=ctx=>orig(ctx).map(x=>x.title!=="Find the limit"?x:Object.assign({},x,{html:()=>x.html()
    .replace(/<p>Find the highest <code>plasmaHeat<\/code>[^<]*<\/p>/, `<p class="why">Raise the heat one step at a time. Each time: in Arduino IDE change <code>int plasmaHeat = 1;</code> to the next number (2, then 3…), click Unlink here, upload, link again, and read the heat.</p>`)
    .replace("Raise plasmaHeat, upload, then link board to Cygnus Lab","Raise the heat by 1, upload, then link board to Cygnus Lab")+`<div class="see"><b class="k">WHAT YOU SHOULD SEE</b>${CL["5-4"].checkSee}</div>`})); }
// Every page that only explains says so at the top. (Concept cards, "Which light is which?" excepted: it's interactive.)
Object.entries(LEVELS).forEach(([id,L])=>{ if(L.type!=="seq"||!L.pages||+id[0]<2) return; const orig=L.pages;
  L.pages=ctx=>orig(ctx).map(x=>{ if(!/^(New idea|How the|The quiet rule)/.test(x.title)) return x; const h=x.html; return Object.assign({},x,{html:()=>{ const s=h(); return s.includes('class="ro"')?s:RO+s; }}); }); });
// Check pages: the code is already on the board, so step 1 is just "link". And what you should see.
{ const oa=acts; acts=function(items,o){ items=items.map(([t,h])=>[t==="Upload your code, then link board to Cygnus Lab"&&CUR&&(CL[CUR]||/^[2-7]-[0-9]$/.test(CUR)&&LEVELS[CUR].boss)?"Link board to Cygnus Lab":t,h]); return oa(items,o); }; }
Object.entries(CL).forEach(([id,C])=>{ if(!C.checkSee||id==="5-4") return; const L=LEVELS[id], orig=L.pages;
  L.pages=ctx=>orig(ctx).map(x=>x.title!=="Check it"?x:Object.assign({},x,{html:()=>x.html().replace(/(<\/ol>)/, `$1<div class="see"><b class="k">WHAT YOU SHOULD SEE</b>${C.checkSee}</div>`)})); });
// The success card shows the goal picture again.
{ const md=markDone; markDone=function(id,msg,o={}){ const C=CL[id]; if(C&&!o.art){ const k=LEVEL_KIND[id]; o=Object.assign({},o,{art: C.art?`<div style="max-width:220px;margin:6px auto">${C.art()}</div>`:k?`<div style="max-width:200px;margin:6px auto" id="wArt"></div>`:""});
    md(id,msg,o); const w=$("#wArt"); if(w) animCage(w,k); return; } return md(id,msg,o); }; }

// ---------- the crew's clues: no more pieces of code to slot in somewhere ----------
const CODE_CLUE=["Cookie walks along the green lines on the code page, one paw at a time. (Those are the new ones.)",
  "Percy taps the code page with one paw. The whole spell is there. Copy all of it again, upload, and cast it again.",
  "Copy ALL of it again! Every line! Then upload! Pets after! SHAW!",
  "um the whole code is on the code page, the green lines are the new ones, copy ALL of it again and upload, that fixes most things, ok bye"];
const BOSS_CLUE="um go back to Change your code. open the hints one at a time. hint 2 has the new code. upload, practice, fight again, ok bye";
const fixClues=(id,boss)=>{ const L=LEVELS[id]; if(!L||!L.hints) return;
  L.hints=L.hints.map((h,i)=>Array.isArray(h)||(i===3&&/(Show button|goes with|put it|right after|ok here)/i.test(h)) ? (boss&&i===3?BOSS_CLUE:CODE_CLUE[i]) : h);
  if(boss) L.hints[3]=BOSS_CLUE; };

// ---------- bosses: the goal up front, then the WHOLE fight code, explained, before the rules ----------
const BOSS={
 "2-4":{goal:"Your board answers 20 temperature readings right: <code>THAW</code> or <code>HOLD</code>.",
   explain:[`A new answer, for <code>TEMP:</code>. <b>Read:</b> when Cygnus Lab sends <code>TEMP:-231</code>, <code>substring(5)</code> cuts off <code>TEMP:</code>, and <code>toInt()</code> turns the letters <code>-231</code> into a real number. <b>Decide:</b> <code>if</code> picks one: warmer than −200 answers <code>THAW</code>, anything else answers <code>HOLD</code>.`],
   see:"Nothing new on your desk: the core stays icy blue. This code only answers readings."},
 "3-4":{goal:"Seal 15 leaks: every time, answer <code>SEALED:</code> with the right arc.",
   explain:[`A new answer, for <code>LEAK:</code>. <b>Read:</b> the arc number after <code>LEAK:</code>. <b>Counts:</b> Cygnus Lab counts arcs from 1, the code counts from 0, so take 1 away. <b>Do:</b> color that arc's 4 lights red. The ripple paints over the red a moment later. That's fine: Cygnus Lab checks your answer. <b>Answer:</b> send <code>SEALED:</code> and the same number back.`],
   see:"The ripple keeps going. Nothing else changes until a leak comes in."},
 "4-4":{goal:"Answer 20 pressure readings with the right field level, 1 to 4.",
   explain:[`A new answer, for <code>PRESSURE:</code>. <b>Read:</b> <code>substring(9)</code> and <code>toInt()</code> turn <code>PRESSURE:47</code> into the number 47. <b>Decide:</b> check the limits from the smallest up. The first one that's true wins: under 30 is level 1, under 60 is 2, under 85 is 3, anything else is 4. <b>Answer:</b> send <code>LEVEL:</code> and the level, and show it on line 2. <b>Spaces:</b> the spaces at the end wipe old letters.`],
   see:"Same as before: both domes spin, and the screen says <code>STATE: GAS</code> / <code>FIELD LEVEL 1</code>."},
 "5-5":{goal:"Answer 25 solar flares, some of them at the same time, without missing one.",
   explain:[`<code>plasmaHeat</code> is 7: the limit you found in Stress Test.`,
    `<code>flareUntil</code> is an array of 12 timers, one per arc. Each holds the moment its arc's flare should end.`,
    `A new answer, for <code>FLARE:</code>. <b>Read:</b> an arc number, or <code>ALL</code>. <b>Do:</b> <code>FLARE:7</code> starts arc 7's timer: now + 300 ms. <code>FLARE:ALL</code> starts all 12. <b>Answer:</b> <code>SHIELD:</code> and the same thing, straight away. Nothing waits: the lights catch up.`,
    `When drawing, every arc whose timer is still running is painted white, on top of everything else. When its time runs out, it goes back to normal by itself.`],
   see:"Crackle at heat 7, the hottest safe heat: almost-white sparks."},
 "6-4":{goal:"Keep the heartbeat in step with 13 gravity pulls, and ignore <code>GRAVITY:0</code> without crashing.",
   explain:[`A new answer, for <code>GRAVITY:</code>. <b>Read:</b> the number after <code>GRAVITY:</code>. <b>Decide:</b> if it's 0, do nothing at all: dividing by 0 would break the code. <b>Do:</b> <code>pulseTime = 900 / 4</code> is 225 ms: a shorter beat. It speeds up at once, because the frame uses <code>pulseTime</code> every time round the loop. <b>Answer:</b> send <code>PULL:</code> and the same number.`],
   see:"The same white pulse. It only speeds up when Cygnus Lab sends gravity."},
 "7-3":{goal:"Answer every command from the whole week, in three waves. Your code from The Horizon already knows all of them.",
   see:"The ring orbits the dark core. Nothing new: this is the same code as The Horizon."},
};
const BOSS_MISSION={
 "2-4":{mission:"Teach your board to answer temperature readings. When Cygnus Lab sends <code>TEMP:</code> and a number, answer <code>THAW</code> if it's warmer than −200, and <code>HOLD</code> if it isn't.",
   hint1:"Add a new <code>else if</code> next to your other answers, after the <code>STATUS?</code> one. Start it with <code>else if (msg.startsWith(\"TEMP:\")) {</code>. Inside, turn the text after <code>TEMP:</code> into a number, then use <code>if</code> / <code>else</code>."},
 "3-4":{mission:"When Cygnus Lab sends <code>LEAK:</code> and an arc number from 1 to 12, color that arc's 4 lights red and answer <code>SEALED:</code> with the same number.",
   hint1:"Add a new <code>else if</code> for <code>LEAK:</code> next to your other answers. Careful: Cygnus Lab counts arcs from 1, your code counts from 0, so take 1 away. Arc <code>a</code> starts at light <code>a * 4</code>."},
 "4-4":{mission:"When Cygnus Lab sends <code>PRESSURE:</code> and a number, work out the field level: under 30 is 1, under 60 is 2, under 85 is 3, anything else is 4. Answer <code>LEVEL:</code> and the level, and show it on line 2 of your screen.",
   hint1:"Add a new <code>else if</code> for <code>PRESSURE:</code>. Read the number like you did for <code>TEMP:</code>. Then check the limits from the smallest up with <code>if</code> / <code>else if</code> / <code>else</code>: the first one that's true wins."},
 "5-5":{mission:"Set <code>plasmaHeat</code> to 7. Then make <code>FLARE:7</code> light arc 7 white for 300 ms, and <code>FLARE:ALL</code> light all 12. Answer <code>SHIELD:</code> and the same thing straight away: no waiting.",
   hint1:"You need one timer per arc: an array of 12, each holding the moment its flare ends (<code>millis() + 300</code>). A <code>FLARE</code> command only starts timers. When you draw, paint any arc whose timer is still running white."},
 "6-4":{mission:"When Cygnus Lab sends <code>GRAVITY:</code> and a number, make the heartbeat faster: <code>pulseTime</code> becomes 900 divided by the number. Answer <code>PULL:</code> and the number. If the number is 0, do nothing at all: dividing by 0 breaks the code.",
   hint1:"Add a new <code>else if</code> for <code>GRAVITY:</code>. Read the number, then check it's bigger than 0 <b>before</b> you divide."}};
for(const [id,B] of Object.entries(BOSS)){ const L=LEVELS[id]; fixClues(id,true); Object.assign(B, BOSS_MISSION[id]||{});
  const pre=L.pre; L.pre=()=>`${pre?pre():""}<div class="goalcard"><b class="k">GOAL</b><p class="gl">${B.goal}</p></div>
    <div class="see"><b class="k">WHAT YOU'LL DO</b><ol><li>${AT.web}Practice run with the code you have. Nothing counts.</li>${B.mission?`<li>Learn the trick for this fight.</li><li>${AT.ide}Change your own code. Hints if you get stuck.</li><li>${AT.web}Practice again, then fight.</li>`:`<li>${AT.web}Fight. Your board answers by itself.</li>`}</ol></div>`;
  if(B.mission) L.loseLearn=()=>`<div class="see"><b class="k">TO FIX IT</b><ol><li>${AT.web}Press <b>Read the rules again</b>, then <b>← Back</b> to "Change your code".</li><li>${AT.ide}Use the hints to fix the part that went wrong, and upload.</li><li>${AT.web}Practice, then fight again. Nothing is lost.</li></ol></div>`;
  else L.loseLearn=()=>`${L.loseLearn0||""}<div class="see"><b class="k">TO FIX IT</b>Find the command in the fight log that went wrong. Your code from The Horizon answers every one of them. Put it on your board again:</div>${uploadSteps(id,B.see)}`; }

// ---------- stretches: the same shape, with their own full code ----------
const STRETCH={
 "2-S":{goal:"Make the core breathe: glow brighter, then dimmer, over and over, without <code>delay()</code>.", anim:null, art:()=>cageStill(Array(12).fill(DIM),"#2a7fd0"),
   explain:[`<code>lastGlow</code> remembers the last brightness, so the board only redraws when it changes.`,
    `<code>glow</code> counts up from 0 to 100, then back down to 0, over and over: one step every 20 ms. The core's color uses <code>glow</code>, so it gets brighter, then dimmer. Same never-freeze trick as the Signal Storm: no <code>delay()</code>.`],
   see:"The core slowly glows brighter and dimmer, about every 4 seconds."},
 "3-S":{goal:"A party ripple: every outer arc gets its own color.", art:()=>cageStill(["#ff0000","#ff7800","#ffff00","#00ff50","#008cff","#a03cff",...Array(6).fill(DIM)],"#50b4ff"),
   explain:[`An array: 6 boxes in a row, one color for each outer arc.`, `Fill the 6 boxes: red, orange, yellow, green, blue, purple.`,
    `The ripple's bright light uses <code>colors[arc]</code> instead of blue. Arc 1 (number 0) is red, arc 2 is orange, and so on.`],
   see:"The ripple climbs every outer arc, each one in its own color."},
 "4-S":{goal:"Make the bottom line of your screen count the seconds since the board turned on.", art:()=>lcdArt("STATE: GAS","UP 42s"), wide:true,
   explain:[`<code>lastSecond</code> remembers the last number of seconds on the screen.`,
    `<code>millis() / 1000</code> is whole seconds since the board turned on. When it changes, write <code>UP 12s</code> on line 2. Writing only when it changes keeps your board fast.`],
   see:"Line 2 counts up: <code>UP 1s</code>, <code>UP 2s</code>, <code>UP 3s</code>…"},
 "5-S":{goal:"Lightning: in plasma, every few seconds, at a random moment, every arc flashes white for a blink.", art:()=>cageStill(Array(12).fill("#ffffff"),"#50b4ff"),
   explain:[`Two times to remember: when the next strike comes, and when the strike that's on now ends.`,
    `In plasma, when it's time: strike for 80 ms, and pick the next strike 2 to 6 seconds away, at random.`,
    `While a strike is on, every arc light is drawn white, on top of the crackle.`],
   see:"In plasma, every few seconds, all the arcs flash white for a blink."},
 "6-S":{goal:"Make the heartbeat fade at each stage, like a real one, instead of snapping on and off.", anim:"pulse",
   explain:[`In collapse, each stage is split into 8 smaller frames.`,
    `<code>stage</code> is now <code>frame / 8</code>. <code>glow</code> starts at 255 and drops by 32 each small frame, so each stage fades out instead of snapping off.`],
   see:"The pulse still moves outer, inner, core, but each stage fades out."},
 "7-S":{goal:"Invent a seventh state, with your own name and your own pattern.", art:()=>cageStill(Array.from({length:12},(_,i)=>i%2?"#ff008c":"#00c878"),"#ff7800"),
   explain:[`A seventh state. Change <code>"MINE"</code> to your own name for it. 8 letters or fewer fits the screen.`, `Seven states, so <code>% 7</code>.`,
    `Your state's pattern. Right now: an orange core, and arcs that swap green and pink. Change the colors, or use <code>setArc</code> and <code>setCore</code> to draw something new.`],
   see:"Tap the pad until the screen says <code>STATE: MINE</code> (or your name): an orange core, green and pink arcs."},
};
for(const [id,G] of Object.entries(STRETCH)){ const L=LEVELS[id]; if(!L) continue;
  const old=L.pages;
  // the cat's message, taken from the old page when the level opens (that's when it lands in the inbox)
  const mail=()=>{ try{ const d=document.createElement("div"); d.innerHTML=old({id})[0].html(); const m=d.querySelector(".mail,.mailcard,[class*=mail]"); return m?m.outerHTML:""; }catch(e){ return ""; } };
  L.pages=ctx=>[goalPage({goal:G.goal, art:G.art, anim:G.anim, wide:G.wide, get extra(){ return `<p class="dim" style="margin:8px 0 0"><b>Optional.</b> Nothing depends on this one.</p>${mail()}`; },
      do:[`${AT.ide}Put the stretch code on your board.`,`${AT.board}Look at your desk. No lab check for this one.`]}),
    ...(()=>{ const cp=codePages(id,{explain:G.explain, see:G.see}); cp[cp.length-1].nextLabel="✓ I see it on my desk"; return cp; })()];
}
// The stretch success card: same card, back to the map.
function stretchDone(id){ completeLevel(id); document.body.classList.add("lvwon");
  $("#lvDone").innerHTML=`<div class="wincard" role="status"><div class="wtop"><h3>✓ Stretch complete</h3>${LEVELS[id].xp?`<span class="rp">+${LEVELS[id].xp} RP</span>`:""}</div><p>Nobody asked you to do that. Good.</p></div>
    <div class="row"><button class="primary" id="mapBtn2">Back to lab map</button></div>`; $("#mapBtn2").onclick=showMap;
  setTimeout(()=>$("#lvDone .wincard")?.scrollIntoView({behavior:"smooth",block:"center"}),150); }
Object.keys(STRETCH).forEach(id=>{ const L=LEVELS[id]; L.doneMsg=null; L._stretch=true; });
// RENDER.seq's ctx.pass handles L.after itself; send stretches to the card instead.
{ const w=RENDER.seq.wire; RENDER.seq.wire=(id,L)=>{ if(!L._stretch) return w(id,L);
    const pages=L.pages({id}); stepper($("#stp"), pages, ()=>{ document.querySelector("#stp .dock")?.remove(); sfx("win"); stretchDone(id); if(L.ach) award(L.ach); }); }; }

// ---------- clues for every rebuilt level ----------
Object.keys(CL).forEach(id=>fixClues(id,false));

// ---------- 1-S Name Tag: the same shape ----------
RENDER.stretch={ html:()=>`<div id="stp"></div>`,
  wire:(id)=>{ logMsg(id,"FROM · COCOA BEAN · LAB MANAGER","Every instrument in this lab has a name tag. Yours doesn't. Frankly it's embarrassing for all of us.");
    const pages=[
      goalPage({goal:`Teach your board a new word. When Cygnus Lab sends <code>NAME?</code>, your board answers with a name, like <code>NAME:${esc(S.station||"Nova")}</code>.`,
        art:()=>exchangeArtSafe([["lab","NAME?"],["board",`NAME:${S.station||"Nova"}`]]), wide:true,
        extra:`<p class="dim" style="margin:8px 0 0"><b>Optional.</b> Nothing depends on this one.</p>${mailHTML("Every instrument in this lab has a name tag. Yours doesn't. Frankly it's embarrassing for all of us.",{from:"Cocoa Bean", sub:"Lab Manager"})}`,
        do:[`${AT.ide}Put the name code on your board.`,`${AT.web}Ask your board for its name.`]}),
      codeUpPage(id,{explain:[`A second question your board can answer. <code>else if</code> means "it wasn't a PING, so is it <code>NAME?</code>". Put your own name between the quotes, after <code>NAME:</code>.`],
        see:"<b>Done uploading.</b> in Arduino IDE, and TX blinking once a second, like before."}),
      {title:"Ask for its name", nextLabel:"Waiting…", ready:()=>false, html:()=>`<ol class="do"><li>${AT.web}Click <b>Link board to Cygnus Lab</b>.</li><li>${AT.web}Click <b>Ask for its name</b>.</li></ol>${connectRow()}
        <div class="row"><button id="nameBtn" class="primary">🏷️ Ask for its name</button></div><div class="status" id="ns"></div>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>Your board answers <code>NAME:</code> and the name you typed.</div>`,
        wire:()=>{ $("#nameBtn").onclick=async()=>{ const ns=$("#ns");
          if(!Device.connected){ ns.className="status bad"; ns.textContent="Link board to Cygnus Lab first: click 🔌 Link board to Cygnus Lab."; return; }
          ns.className="status"; ns.textContent="SENT: NAME?\nWaiting for an answer...";
          const r=await Device.ask("NAME?", l=>l.startsWith("NAME"), 400, 2000); if(!$("#ns")) return;
          if(!r){ ns.className="status bad"; ns.textContent="SENT: NAME?\nNo answer. Did the upload finish? Is the new code on your board?"; openHints(id); return; }
          const name=r.replace(/^NAME:?/,"").trim();
          if(!r.startsWith("NAME:")||!name){ ns.className="status warn"; ns.textContent=`GOT: ${r}\nAlmost. It needs NAME: with a colon, then a name.`; return; }
          ns.className="status good"; ns.textContent=`SENT: NAME?\nGOT:  ${r}`; $("#nameBtn").classList.remove("primary"); $("#stp .dock")?.remove();
          if(completeLevel(id)) award("nametag"); sfx("win"); stretchDone(id); $("#lvDone .wincard p").textContent=`Your board's name is ${name}. Cocoa Bean approves.`; }; }}];
    stepper($("#stp"), pages, ()=>{}); }};
LEVELS["1-S"].hints=LEVELS["1-S"].hints.map((h,i)=>Array.isArray(h)?CODE_CLUE[i]:h);

// "Already know this?": skip the reading, never the code. It lands on the code page.
skipBox=function(ctx, Q, jump){ const box=$("#skipBox"); if(!box) return;
  box.innerHTML=`<div class="skipbox"><button class="small" id="skBtn">⚡ Already know this? Prove it and skip the reading</button><div id="skQ"></div></div>`;
  $("#skBtn").onclick=()=>{ $("#skBtn").remove();
    $("#skQ").innerHTML=`<p style="margin:.3em 0"><b>${esc(Q.q)}</b></p><div class="choices">${shuffle(Q.a.map((a,k)=>[a,k])).map(([a,k])=>`<button data-sk="${k}">${esc(a)}</button>`).join("")}</div><div id="skM"></div>`;
    document.querySelectorAll("[data-sk]").forEach(b=>b.onclick=()=>{ document.querySelectorAll("[data-sk]").forEach(x=>x.disabled=true);
      if(b.dataset.sk==="0"){ b.classList.add("right"); if(!(S.skipped||{})[ctx.id]){ S.skipped=S.skipped||{}; S.skipped[ctx.id]=1; save(); addRP(20); }
        $("#skM").innerHTML=`<div class="status good">Correct. ${esc(Q.why)}\nSkipping to the code.</div>`; sfx("win");
        setTimeout(()=>{ jump(); if(CL[ctx.id]&&CL[ctx.id].see) setTimeout(()=>{ $("#stBack")?.click(); window.scrollTo(0,0); },30); }, 900); }
      else { b.classList.add("wrong"); $("#skM").innerHTML=`<div class="status warn">Not quite. ${esc(Q.why)}\nDo the level. It'll make sense by the end.</div>`; } }); }; };

// Wiring pages: what you should see once it's wired.
{ const SEE_W={"Wire the strand":"Nothing lights up yet. That's right: no code has told the lights to turn on.",
    "Wire the screen":"Plug the USB cable back in: the screen's light comes on. No letters yet. Those come with the code.",
    "Wire the touch pad":"Plug the USB cable back in, then touch the pad: its little light glows while your finger is on it."};
  Object.entries(LEVELS).forEach(([id,L])=>{ if(L.type!=="seq"||!L.pages) return; const orig=L.pages;
    L.pages=ctx=>orig(ctx).map(x=>!SEE_W[x.title]?x:Object.assign({},x,{html:()=>x.html().replace(/(<div class="row"><button id="wiredBtn")/, `<div class="see"><b class="k">WHAT YOU SHOULD SEE</b>${AT.board}${SEE_W[x.title]}</div>$1`)})); }); }

// =====================================================================
// Link status where you need it, never in the header.
// - The header "Board linked" light is gone. Each step that needs the cable says its own state.
// - The "Before you upload… If you forget…" paragraph is gone from the Link row.
//   The port-busy tip sits on the Upload step, where it happens.
// - No answer? Say what Cygnus Lab can see, what that means, and the steps to fix it.
// =====================================================================
document.head.insertAdjacentHTML("beforeend",`<style>
#devPill{display:none!important}
.linkline{font-size:14px;margin:6px 0 0;color:var(--dim)} .linkline.on{color:#b2f16a}
.busytip{display:block;font-size:14px;color:var(--dim);margin-top:4px}
.fixbox{border:1px solid #ffb347;border-radius:10px;padding:12px 14px;margin:10px 0;background:#1d1409}
.fixbox .k{color:#ffb347;display:block;font-size:12px;letter-spacing:.12em;margin:8px 0 4px}
.fixbox .k:first-child{margin-top:0} .fixbox p{margin:4px 0} .fixbox ol{margin:4px 0 0;padding-left:22px} .fixbox li{margin:4px 0}
</style>`);
const BUSY_TIP=`<span class="busytip">Arduino IDE says the port is busy? Cygnus Lab still has the cable: click Unlink, then Upload again.</span>`;
{ const oe=Device.emit; Device.emit=function(line){ this.lastLine=line; this.lastAt=performance.now(); return oe.call(this,line); }; }
{ const ocr=connectRow; connectRow=function(){
    const lid="ll"+Math.random().toString(36).slice(2,7);
    const h=ocr().replace(/<p class="dim"[^>]*>Before you upload[\s\S]*?<\/p>/,"");
    let last="";
    const draw=()=>{ const el=document.getElementById(lid); if(!el) return false;
      let t="", on=false;
      if(Device.connected){ on=true; const fresh=Device.lastAt && performance.now()-Device.lastAt<4000;
        t = fresh ? `✓ Linked. Your board just said: <code>${esc(Device.lastLine)}</code>` : `✓ Linked. Cygnus Lab can talk to your board now.`; }
      const k=t+on; if(k!==last){ last=k; el.className="linkline"+(on?" on":""); el.innerHTML=t; } return true; };
    setTimeout(()=>{ draw(); const iv=setInterval(()=>{ if(!draw()) clearInterval(iv); },500); cleanup.push(()=>clearInterval(iv)); });
    return h+`<div id="${lid}" class="linkline"></div>`; }; }
// Upload step: the busy tip goes on step 3.
// Jump back to this level's code page.
async function toCodePage(){ for(let k=0;k<12;k++){ const h=$("#stp h2"); if(!h || /code/i.test(h.textContent)) break; const b=$("#stBack"); if(!b||b.hidden) break; const was=h.textContent; b.click();
    for(let t=0;t<20 && $("#stp h2") && $("#stp h2").textContent===was;t++) await new Promise(r=>setTimeout(r,50)); } window.scrollTo(0,0); }
// What to show when the board doesn't answer.
function noAnswerFix(sent, o={}){
  const fresh=Device.lastAt && performance.now()-Device.lastAt<4000;
  let see, means;
  if(fresh){ see=`Your board is linked and running. It just said <code>${esc(Device.lastLine)}</code>, but it didn't answer <code>${esc(sent)}</code>.`;
    means=`Your board is still running older code. This level's new code isn't on it yet.`; }
  else if(o.day1){ see=`Your board is linked, but it isn't saying anything. The new code sends <code>LAB:HELLO</code> every second, so you'd see that.`;
    means=`The new code isn't on your board, or the upload didn't finish.`; }
  else { see=`Your board is linked, but it didn't answer <code>${esc(sent)}</code>.`;
    means=`Most likely this level's new code isn't on your board yet, or the upload didn't finish.`; }
  const bid="tc"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{ const b=document.getElementById(bid); if(b) b.onclick=toCodePage; });
  return `<div class="fixbox"><b class="k">WHAT CYGNUS LAB CAN SEE</b><p>${see}</p>
    <b class="k">WHAT THAT MEANS</b><p>${means}</p>
    <b class="k">FIX IT</b><ol><li>Go back to the code page. <button class="small" id="${bid}">← Back to the code</button></li>
    <li>Follow its steps: Unlink, paste the code, Upload, wait for <b>Done uploading.</b></li>
    <li>Come back here, Link, and try again.</li></ol></div>`;
}

document.head.insertAdjacentHTML("beforeend",`<style>
ol.walk{list-style:none;padding:0;margin:8px 0}ol.walk>li{border:1px solid var(--line,#2a2550);border-radius:10px;padding:10px 12px;margin:10px 0;background:#0d0b22}
ol.walk .wk{font-weight:700;display:flex;gap:8px;align-items:center;margin-bottom:6px}ol.walk .wcode{margin:0 0 8px;border-left:3px solid #b2f16a;white-space:pre-wrap}ol.walk p{margin:0}
ol.do .unlinkrow{margin:6px 0 0} ol.do .fullcode{margin:8px 0 0}
.errbtn{margin-top:8px;display:block}.errbox{border:1px solid #ffb347;border-radius:10px;padding:10px 12px;margin-top:8px}.errbox textarea{width:100%;box-sizing:border-box;background:#070a18;color:#fff;border:1px solid #444;border-radius:6px;font-family:var(--mono,monospace);font-size:13px;padding:6px}
.errbox details{margin-top:8px}.errbox li{margin:6px 0}
</style>`);
document.head.insertAdjacentHTML("beforeend",`<style>
details.hintd{border:1px solid var(--line,#2a2550);border-radius:10px;padding:8px 12px;margin:8px 0;background:#0d0b22}details.hintd summary{cursor:pointer;font-weight:700}
details.hintd pre.code{margin:8px 0 0;white-space:pre-wrap}.practice .log{min-height:40px;margin-top:8px}
</style>`);
// Code shows exactly what to type: no ligatures (>= must not turn into ≥).
document.head.insertAdjacentHTML("beforeend",`<style>pre,code,.code,.code *,kbd,textarea{font-variant-ligatures:none!important;font-feature-settings:"liga" 0,"calt" 0!important}</style>`);
document.head.insertAdjacentHTML("beforeend",`<style>
ol.walk p.sum{margin:0 0 8px}ol.subp{list-style:none;padding:0;margin:0}ol.subp>li{margin:8px 0 0}
ol.subp .sl{font-size:14px;color:#b2f16a;margin:0 0 3px}ol.subp .sl::before{content:"→ ";color:var(--dim)}ol.subp .wcode{margin:0}ol.subp p.sx{margin:6px 0 0}
</style>`);

// ---------- C7: every success card says what was learned ----------
const LEARNED={
 "1-2":"Arduino IDE puts code on your board, and Cygnus Lab can link to it over the same cable, one at a time.",
 "1-3":"<code>Serial.println</code> sends words from your board to your laptop, and both sides have to use the same speed (baud).",
 "1-4":"your board can read a message while its program runs, and decide how to answer it.",
 "1-5":"<code>delay()</code> freezes your board. Checking <code>millis()</code> lets it wait without freezing, so it can still answer straight away.",
 "1-S":"<code>else if</code> lets your board answer a second kind of question.",
 "2-2":"how the strand's three wires (power, ground, data) connect the lights to your board.",
 "2-3":"a library adds new powers to your code, and <code>field.show()</code> is what actually changes the lights.",
 "2-4":"<code>if</code> / <code>else</code> picks between two answers, and <code>toInt()</code> turns text into a number you can compare.",
 "2-S":"a number that counts up and down over time can make the lights breathe, still without <code>delay()</code>.",
 "3-2":"every light has a number, starting at 0, and a little maths finds any light on any arc.",
 "3-3":"a frame number from <code>millis()</code> moves the lights, and the quiet rule keeps the lights from talking over Cygnus Lab.",
 "3-4":"to change one counting system into another (1 to 12 into 0 to 11) by taking 1 away.",
 "3-S":"an array keeps a list of things, like colors, in numbered boxes.",
 "4-2":"two layers can move against each other: <code>3 - step</code> runs the same count backwards.",
 "4-3":"a screen on two wires (I2C), and how to write words on it from your code.",
 "4-4":"<code>else if</code> chains check limits from the smallest up, and the first one that's true wins.",
 "4-S":"<code>millis() / 1000</code> turns the board's clock into seconds.",
 "5-2":"<code>random()</code> makes each frame different, which is what makes plasma crackle.",
 "5-3":"a tap counts only when the pad changes from not touched to touched, and <code>% 4</code> loops a count back round to 0.",
 "5-4":"to find a safe limit by testing, a step at a time, before something breaks.",
 "5-5":"an array of timers lets many things happen at once without any waiting.",
 "5-S":"a time in the future (<code>millis() + 80</code>) can switch something off by itself.",
 "6-2":"a function gives a piece of code a name, so you can use it again with one line.",
 "6-3":"a value like <code>pulseTime</code> can control how fast an animation runs.",
 "6-4":"to check a number isn't 0 before you divide by it.",
 "6-S":"splitting each step into smaller steps, and dimming the color a little each time, makes light fade instead of blink.",
 "7-2":"<code>% 12</code> wraps a position round in a circle, so one ring of light can orbit forever.",
 "7-3":"one program can answer everything you built this week, all at once.",
 "7-S":"you can add your own state to a program by changing a few numbers and adding one more part."};
function learnedHTML(id){ return LEARNED[id]?`<p class="learned"><b>You learned:</b> ${LEARNED[id]}</p>`:""; }
{ const md=markDone; markDone=function(id,msg,o={}){ const r=md(id,msg,o); const w=$("#lvDone .wincard"); if(w && LEARNED[id] && !/You learned/.test(w.innerHTML)) w.insertAdjacentHTML("beforeend",learnedHTML(id)); return r; }; }
{ const sd=stretchDone; stretchDone=function(id){ sd(id); const w=$("#lvDone .wincard"); if(w) w.insertAdjacentHTML("beforeend",learnedHTML(id)); }; }
document.head.insertAdjacentHTML("beforeend",`<style>p.learned{border-top:1px solid var(--line,#2a2550);padding-top:8px;margin-top:8px}</style>`);
