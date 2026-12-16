// =========================================================
//  DAY 1 REDO (Dec 15 playtest notes) and page rules P1–P12
//  P1 headline = what you're doing now, in kid words      P6 nothing the kid hasn't met yet
//  P2 open with why                                      P7 OS-aware (Mac / Windows)
//  P3 teaching in the page, boxes only for real extras   P8 don't repeat a done step; refer back
//  P4 more than one action = numbered list               P9 explain every new word on screen
//  P5 end with "What you should see"                     P10 a website = a button that opens it
//  P11 three names, always the same: "your board" (the Arduino Uno), "Arduino IDE" (the app),
//      "Cygnus Lab" (said once as "Cygnus Lab (this website)"). Never "Arduino" alone, never "the lab" in an instruction.
//  P12 teaching beats story: no word a kid could take literally the wrong way ("listen" -> a mic?)
// =========================================================
const OS = IS_MAC ? "mac" : /Win/.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent) ? "win" : "other";
PHASES[1][1]=/^(Wire |Install the library|Name your field|Download Arduino|Install Arduino|Put Cygnus Lab|Tell Arduino|Take a tour|Make the L|Close Blink|Add the lights|Link Cygnus Lab)/;
const PORT_EX = OS==="mac" ? "<code>/dev/cu.usbmodem1101</code>" : "<code>COM3</code>";

document.head.insertAdjacentHTML("beforeend", `<style>
/* Continue always on the right, Back always on the left (L1) */
.row > .primary{order:9}
.row:not([style*="center"]) > .primary:not(:only-child){margin-left:auto}
/* P1: the step's own title is the headline; the level name becomes a label above it */
.panel.stepped > h1{font:700 14px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dim);margin:2px 0 6px}
.panel.stepped h2.sth{font-size:clamp(26px,4.2vw,34px);line-height:1.12;margin:.35em 0 .3em}
.why{font-size:18px;max-width:62ch}
.pic.ide{max-height:none;max-width:560px}
.transmission.urgent .mbody{white-space:normal}
ol.do{counter-reset:d;list-style:none;padding:0;margin:14px 0}
ol.do > li{counter-increment:d;position:relative;padding:2px 0 12px 44px;max-width:62ch}
ol.do > li::before{content:counter(d);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:#5ef1ff;color:#0a0320;font:800 16px/30px var(--mono);text-align:center}
.see{border-left:4px solid #b2f16a;background:#0e1a12;padding:10px 14px;border-radius:0 10px 10px 0;margin:14px 0;max-width:62ch}
.see b.k{display:block;font:800 13px var(--mono);letter-spacing:.1em;color:#b2f16a;margin-bottom:2px}
.term{color:#ffdc42;font-weight:700}
.linkbtn{display:inline-flex;align-items:center;gap:8px;text-decoration:none}
.rpinline{border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:12px 0;background:#120838}
.rpinline h3{margin:0 0 6px}.rpinline .rpways{margin:8px 0}
.maphead{margin:0 0 12px}.maphead h1{margin:0;font-size:clamp(26px,4vw,34px)}.maphead p{margin:4px 0 0;max-width:60ch}
.nextup{border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px auto;max-width:520px;text-align:left;background:#120838}
.nextup .k{font:800 13px var(--mono);letter-spacing:.1em;color:var(--pink)}
.transmission.urgent{border:2px solid #ff3b3b;box-shadow:0 0 28px rgba(255,59,59,.25);padding-top:0;overflow:hidden}
.transmission.urgent .alertbar{margin:0 -18px 14px;border-radius:0}
.transmission .kick{font:800 13px var(--mono);letter-spacing:.12em;color:var(--pink);margin:0 0 6px}
.transmission.urgent .kick{color:#ff8a8a}
</style>`);

// ---------- the step title becomes the headline (P1) ----------
{ const orig=stepper;
  stepper=function(el, pages, finish, startAt=0, onPage){
    const panel=el.closest(".panel"); if(panel && panel.querySelector(":scope > h1")) panel.classList.add("stepped");
    if(NAV.stepOverride!=null && el.id==="stp" && CUR){ startAt=NAV.stepOverride; NAV.stepOverride=null; }
    const wrapPage=(p,k)=>Object.assign({},p,{onNext:()=>{ p.onNext && p.onNext(); if(el.id==="stp" && CUR && k<pages.length-1) NAV.push({k:"level",id:CUR,step:k+1}); }});
    orig(el, pages.map(wrapPage), finish, startAt, (i)=>{ onPage && onPage(i);
      setTimeout(()=>{ const h=el.querySelector(":scope > h2"); if(h) h.classList.add("sth");
        const b=el.querySelector("#stBack"); if(b && el.id==="stp" && CUR && history.state && history.state.k==="level" && history.state.step>0) b.onclick=()=>history.back(); }); });
  };
}

// ---------- browser Back goes to the previous page ----------
const NAV={busy:false, stepOverride:null,
  push(st){ if(this.busy) return; try{ history.pushState(st,""); }catch(e){} }};
{ const om=showMap; showMap=function(){ const r=om.apply(this,arguments); NAV.push({k:"map"}); return r; }; }
{ const ol=showLevel; showLevel=function(id){ const r=ol.apply(this,arguments); NAV.push({k:"level",id,step:0}); return r; }; }
window.addEventListener("popstate",e=>{
  const st=e.state; if(!st) return;
  NAV.busy=true;
  try{
    if(st.k==="map") showMap();
    else if(st.k==="level" && LEVELS[st.id]){ NAV.stepOverride=st.step||0; showLevel(st.id); NAV.stepOverride=null; }
    else if(st.k==="intro") showIntro(st.step);
  } finally { NAV.busy=false; }
});

// ---------- intro: no observatory log up front (it now opens 1-1); the alert becomes a missive ----------
{ const oi=showIntro;
  showIntro=function(step=0){
    if(step===0) step=1;
    NAV.push({k:"intro",step});
    if(step!==2) return oi(step);
    clearView(); const v=$("#view");
    const states=[["solid","Solid","Field Level 1"],["liquid","Liquid","Level 2"],["gas","Gas","Level 3"],["plasma","Plasma","Level 4"],["unknown","???","???"]];
    const to = S.station ? `to Field Station ${esc(S.station)}` : "to the lab";
    v.innerHTML=`<div class="panel"><div class="transmission urgent">
      <div class="alertbar">⚠ PRIORITY ONE ⚠ PRIORITY ONE ⚠ PRIORITY ONE ⚠</div>
      <div class="kick">MISSIVE · URGENT</div>
      <div class="mh"><div class="env">✉️</div><div class="who"><b>The Director</b><span>${to} · location unknown</span></div><div class="when">⚠ Now</div></div>
      <h1 class="bigalert">Earth needs you, ${PLAYER}.</h1>
      <p class="contain">CONTAIN THE SPECIMEN.</p>
      <div class="mbody"><p style="max-width:62ch;font-size:18px;margin-top:0">Our models predict it will change state again, and again, and again. Every time it changes, it gets harder to hold. Your containment field has to get stronger each time, and so does the code that runs it.</p>
      <div class="statetrack">${states.map((s,i)=>`${i?'<div class="arrow">→</div>':""}<div class="stnode ${s[0]}">${stateArt(s[0])}<b>${s[1]}</b><small>${s[2]}</small></div>`).join("")}</div>
      <p style="max-width:62ch;font-size:18px">And when it has no more states left to change into?</p>
      <p class="ominous">Our models stop working. We need to know if Earth is ready.</p></div>
      <div class="sign">— The Director</div></div>
      <div class="row"><button id="introBack">← Back</button><button class="primary danger" id="introNext">I accept the mission</button></div></div>`;
    $("#introBack").onclick=()=>history.back();
    $("#introNext").onclick=()=>{ S.seenIntro=true; save(); showMap(); };
    window.scrollTo(0,0);
  };
}
// Director messages carry the word "missive"
{ const om=mailHTML; mailHTML=function(text,o={}){ const h=om(text,o); return (!o.from||o.from==="The Director") ? h.replace('<div class="transmission">','<div class="transmission"><div class="kick">MISSIVE</div>') : h; }; }

// ---------- the map says what it is, the first time ----------
{ const prev=afterMap;
  afterMap=function(){ prev();
    const mp=document.querySelector(".mappanel"); if(!mp || mp.querySelector(".maphead")) return;
    const first=!S.seenMap;
    mp.insertAdjacentHTML("afterbegin",`<div class="maphead"><h1>Lab map</h1>${first?`<p>This is your home base. Every time you open Cygnus Lab, you start here. Your next level is always the big button.</p>`:""}</div>`);
    if(first){ S.seenMap=true; save(); }
  }; }

// ---------- 1-1: the observatory log comes right before the Director's message ----------
{ const os=RENDER.story;
  RENDER.story={
    html:(id,L)=> id==="1-1" ? `<div id="stp"></div>` : os.html(id,L),
    wire:(id,L)=>{
      if(id!=="1-1") return os.wire && os.wire(id,L);
      stepper($("#stp"),[
        {title:"Something is coming", nextLabel:"Continue →",
          html:()=>`<div class="dim" style="font-family:var(--mono);font-size:13px">OBSERVATORY LOG · THREE NIGHTS AGO</div>
            <div class="loglines">${LOG.map((l,i)=>`<div class="logline" style="animation-delay:${i*0.7}s"><span>${l[0]}</span><span>${l[1]}</span></div>`).join("")}</div>`,
          onNext:()=>logMsg("obslog","OBSERVATORY LOG · THREE NIGHTS AGO",LOG.map(l=>l[0]+"  "+l[1]).join("\n"))},
        {title:"A missive from the Director", nextLabel:"Enter the Lab →", html:()=>mailHTML(L.text,{from:senderOf(L.from).name}), wire:()=>logMsg(id, L.from, L.text)}],
        ()=>{ completeLevel(id); const {day,next}=nextOf(id); next ? showLevel(next) : showDayComplete(day.id); });
    }};
}

// ---------- Arduino IDE pictures that match the real screen ----------
function ideArt(o={}){
  const pink='stroke="#ff5fd2" stroke-width="3" fill="none"';
  const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="9" fill="#ff5fd2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#0a0320">${n}</text>`;
  const code = o.code || [["// put your setup code here, to run once:","#7f8c8d"],["void setup() {","#ddd"],["",""],["}","#ddd"],["",""],["// put your main code here, to run repeatedly:","#7f8c8d"],["void loop() {","#ddd"],["",""],["}","#ddd"]];
  return `<svg viewBox="0 0 360 230" class="pic ide" style="white-space:pre" role="img" aria-label="${esc(o.label||"Arduino IDE window")}">
  <rect width="360" height="230" fill="#070a18"/><rect x="8" y="6" width="344" height="218" rx="6" fill="#1f2229"/>
  <rect x="8" y="6" width="344" height="30" rx="6" fill="#2b2f38"/>
  <circle cx="26" cy="21" r="9" fill="#008184"/><text x="26" y="25" text-anchor="middle" font-size="11" fill="#fff">✓</text>
  <circle cx="49" cy="21" r="9" fill="#008184"/><text x="49" y="25" text-anchor="middle" font-size="11" fill="#fff">→</text>
  ${o.hl==="upload"?`<circle cx="49" cy="21" r="13" ${pink}/>`:""}
  <rect x="70" y="12" width="150" height="18" rx="3" fill="#1f2229" ${o.hl==="board"?pink.replace('fill="none"',''):""}/><text x="78" y="25" font-size="9.5" fill="#ddd">${o.board==="uno"?"Arduino Uno":"Select Board"}  ▾</text>
  <circle cx="334" cy="21" r="7" fill="none" stroke="#aaa"/><path d="M339 26 l4 4" stroke="#aaa"/>${o.hl==="monitor"?`<circle cx="336" cy="22" r="12" ${pink}/>`:""}
  <rect x="8" y="36" width="26" height="188" fill="#262a33"/>
  <g><rect x="15" y="80" width="3.5" height="15" fill="#aaa"/><rect x="20" y="80" width="3.5" height="15" fill="#aaa"/><rect x="25" y="81" width="3.5" height="14" fill="#aaa" transform="rotate(-12 27 88)"/></g>
  ${o.hl==="books"?`<rect x="11" y="76" width="21" height="23" rx="4" ${pink}/>`:""}
  ${o.books?`<rect x="34" y="36" width="120" height="188" fill="#22262e"/><text x="42" y="52" font-size="9" fill="#ddd">LIBRARY MANAGER</text>
    <rect x="42" y="58" width="104" height="15" rx="2" fill="#1a1d23" stroke="${o.hl==="filter"?"#ff5fd2":"#555"}" stroke-width="${o.hl==="filter"?2.5:1}"/><text x="46" y="68.5" font-size="8" fill="${o.typed?"#ddd":"#888"}">${o.typed?"Adafruit NeoPixel":"Filter your search..."}</text>
    <text x="42" y="90" font-size="8.5" fill="#fff" font-weight="700">Adafruit NeoPixel</text><text x="42" y="101" font-size="7.5" fill="#999">by Adafruit</text>
    ${o.installed?`<text x="42" y="113" font-size="7.5" fill="#b2f16a">1.16.0 installed</text><rect x="42" y="120" width="52" height="14" rx="2" fill="none" stroke="#008184" ${o.hl==="installed"?pink:""}/><text x="68" y="130" text-anchor="middle" font-size="7.5" fill="#5ef1ff">REMOVE</text>`
      :`<rect x="42" y="110" width="52" height="14" rx="2" fill="#008184" ${o.hl==="install"?'stroke="#ff5fd2" stroke-width="2.5"':""}/><text x="68" y="120" text-anchor="middle" font-size="7.5" fill="#fff">INSTALL</text>`}`:""}
  <rect x="${o.books?154:34}" y="36" width="${o.books?198:318}" height="16" fill="#2b2f38"/><text x="${o.books?162:42}" y="47.5" font-size="8.5" fill="#ddd">${esc(o.tab||"sketch_dec15a.ino")}</text>
  ${o.books?"":code.map((c,i)=>`<text x="40" y="${66+i*11}" font-size="7.5" fill="#666" text-anchor="start">${i+1}</text><text x="56" y="${66+i*11}" font-size="8" fill="${c[1]||"#ddd"}">${esc(c[0])}</text>`).join("")}
  <rect x="34" y="170" width="318" height="54" fill="#17191e"/><text x="42" y="182" font-size="8.5" fill="#ddd">${o.monitor?"Output   <tspan fill=\"#fff\" font-weight=\"700\">Serial Monitor ✕</tspan>":"Output"}</text>
  ${(o.out||[]).map((l,i)=>`<text x="42" y="${196+i*10}" font-size="8" fill="${l[1]||"#bbb"}">${esc(l[0])}</text>`).join("")}
  ${o.monitor?`<text x="342" y="182" text-anchor="end" font-size="8" fill="#ddd">${o.baud||115200} baud ▾</text>${o.hl==="baud"?`<rect x="286" y="173" width="61" height="13" rx="3" ${pink}/>`:""}`:""}
  ${o.tour?num(26,46,4)+num(64,58,1)+num(320,100,2)+num(330,182,3):""}
  ${o.tour?`<rect x="36" y="38" width="110" height="13" rx="2" ${pink} stroke-width="2"/><rect x="36" y="55" width="16" height="104" rx="2" ${pink} stroke-width="2"/><rect x="36" y="172" width="80" height="13" rx="2" ${pink} stroke-width="2"/><rect x="14" y="11" width="47" height="20" rx="4" ${pink} stroke-width="2"/>`:""}
  </svg>`;
}
const BLINK_CODE=[["void setup() {",""],["  pinMode(LED_BUILTIN, OUTPUT);",""],["}",""],["",""],["void loop() {",""],["  digitalWrite(LED_BUILTIN, HIGH);",""],["  delay(1000);","#ffdc42"],["  digitalWrite(LED_BUILTIN, LOW);",""],["  delay(1000);","#ffdc42"],["}",""]];

// ---------- 1-2 Set up your field station ----------
const DL_PICK = OS==="mac"
  ? `<p>Under <b>Arduino IDE 2</b>, click <b>macOS Apple Silicon</b> if your Mac has an Apple chip (most Macs from 2021 on), or <b>macOS Intel</b> if it doesn't. Not sure? Click the Apple menu  → <b>About This Mac</b>. If it says <b>Chip: Apple M…</b>, it's Apple Silicon.</p>`
  : OS==="win" ? `<p>Under <b>Arduino IDE 2</b>, click <b>Windows · Win 10 and newer, 64 bits</b>.</p>`
  : `<p>Under <b>Arduino IDE 2</b>, click the download that matches your computer: Windows, macOS or Linux.</p>`;
const INSTALL_STEPS = OS==="mac"
  ? `<ol class="do"><li>Open your <b>Downloads</b> folder and double-click the file that starts with <code>arduino-ide_2</code> and ends in <code>.dmg</code>.</li>
     <li>A window opens. Drag the <b>Arduino IDE</b> icon onto the <b>Applications</b> folder.</li>
     <li>Open <b>Applications</b> and double-click <b>Arduino IDE</b>. If your Mac asks <b>"Are you sure you want to open it?"</b>, click <b>Open</b>.</li></ol>`
  : `<ol class="do"><li>Open your <b>Downloads</b> folder and double-click the file that starts with <code>arduino-ide_2</code>.</li>
     <li>If Windows asks <b>"Do you want to allow this app to make changes?"</b>, a grown-up clicks <b>Yes</b>.</li>
     <li>Click <b>I Agree</b>, then keep clicking <b>Next</b> and <b>Install</b>. If it asks to install <b>device software</b> or a <b>USB driver</b>, click <b>Install</b>: that's what lets your laptop talk to the board.</li>
     <li>Click <b>Finish</b>.</li></ol>`;
const SPLIT_STEPS = OS==="mac"
  ? `<ol class="do"><li>Click this Chrome window. Hold the mouse over the <b>green circle</b> at its top left and click <b>Move &amp; Resize → Left</b> (on some Macs: <b>Tile Window to Left of Screen</b>).</li><li>Click <b>Arduino IDE</b> on the right side.</li></ol>`
  : `<ol class="do"><li>Click this Chrome window, then press <b>⊞ Windows + ←</b>.</li><li>Windows shows your other open windows on the right. Click <b>Arduino IDE</b>.</li></ol>`;
RENDER.station.wire=(id)=>{
  const pages=[
    {title:"Name your field station", nextLabel:"Name it →", ready:()=>!!S.station,
      html:()=>`<p class="why">Your desk is now a <span class="term">field station</span>: a small outpost that sends data back to the main lab. Every field station needs a name.</p>
        <div class="prefixed"><span>Field Station</span><input type="text" id="stName" maxlength="24" placeholder="type a name" value="${esc(S.station)}" autocomplete="off"></div>`,
      wire:(upd)=>{ const inp=$("#stName"); inp.oninput=()=>{ S.station=inp.value.trim(); save(); upd(); }; setTimeout(()=>inp.focus()); }},
    {title:"Download Arduino IDE",
      html:()=>`<p class="why"><span class="term">Arduino IDE</span> is the app where you write code and send it to your board. It's free. Ask a grown-up before you download it.</p>
        <p>From here on you'll use three things, and each one always has the same name:</p>
        <ul class="three"><li><b>Your board</b>: the Arduino Uno, plugged in with the USB cable.</li><li><b>Arduino IDE</b>: the app on your laptop where you write code.</li><li><b>Cygnus Lab</b>: this website, open in Chrome.</li></ul>
        <ol class="do"><li><a class="linkbtn" href="https://www.arduino.cc/en/software" target="_blank" rel="noopener"><button class="primary" type="button">Open the Arduino download page ↗</button></a><br><span class="dim">It opens in a new tab. Come back to this one after.</span></li>
        <li>${DL_PICK.replace(/^<p>|<\/p>$/g,"")}</li>
        <li>The site may ask you to donate. Click <b>Just Download</b>. If it asks about emails, click <b>Just Download</b> again.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>A file that starts with <code>arduino-ide_2</code> in your <b>Downloads</b> folder.</div>`},
    {title:"Install Arduino IDE",
      html:()=>`<p class="why">Now turn that download into an app you can open.</p>${INSTALL_STEPS}
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>Arduino IDE opens. The first time, it shows messages at the bottom while it sets itself up. Wait until they stop.</div>`},
    {title:"Put Cygnus Lab and Arduino IDE side by side",
      html:()=>`${extraArt("split")}<p class="why">You'll go back and forth between Cygnus Lab and Arduino IDE a lot. Put them next to each other on the screen (split screen) so you never have to switch windows. Cygnus Lab is built to fit in half the screen.</p>${SPLIT_STEPS}
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>Cygnus Lab on the left half of your screen, Arduino IDE on the right half.</div>
        <div class="alt"><button class="small" id="altBtn">Didn't work?</button><div class="altbody" id="altBody" hidden><p>Drag this window to the left edge of the screen and Arduino IDE to the right edge, or ask a grown-up to make each window half the screen wide.</p></div></div>`},
    {title:"Tell Arduino IDE which board you have",
      html:()=>`${ideArt({hl:"board",label:"Arduino IDE with the Select Board dropdown highlighted"})}
        <p class="why">You plugged your board in at the start, and its green <b>ON</b> light is still on. Now Arduino IDE needs to know which kind of board it is and which <span class="term">port</span> it's on. A port is the doorway your laptop uses to talk to the board. ${OS==="mac"?`On a Mac, ports have names like ${PORT_EX}.`:OS==="win"?`On Windows, each one gets a number, like ${PORT_EX}.`:`Windows names them like <code>COM3</code>; a Mac names them like <code>/dev/cu.usbmodem1101</code>.`}</p>
        <ol class="do"><li>At the top of Arduino IDE, click the dropdown that says <b>Select Board</b>.</li><li>Click <b>Arduino Uno</b>.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>The dropdown now says <b>Arduino Uno</b>.${OS==="mac"?" On a Mac the port name doesn't show there. That's normal.":""}</div>
        <div class="alt"><button class="small" id="altBtn">No Arduino Uno in the list?</button><div class="altbody" id="altBody" hidden><ol class="do"><li>Click <b>Select other board and port...</b></li><li>Type <code>Uno</code> in the box, then click <b>Arduino Uno</b>.</li><li>On the right, click the port that starts with ${OS==="mac"?"<code>/dev/cu.usb</code>":"<code>COM</code>"}, then click <b>OK</b>.</li><li>If it asks to install <b>Arduino AVR Boards</b>, click <b>Install</b>.</li></ol><p>Still nothing? Try a different USB port or cable. Some cables only charge and can't carry data.</p></div></div>`},
    {title:"Take a tour of Arduino IDE",
      html:()=>`${ideArt({board:"uno",tour:true,label:"Arduino IDE with four numbered parts"})}
        <p class="why">Before you write anything, here's what you're looking at.</p>
        <ol class="do"><li><b>The tab at the top</b> is your <span class="term">sketch</span>'s name, like <code>sketch_dec15a</code>. A sketch is a program for your board. Arduino IDE names new ones with today's date.</li>
        <li><b>The big box</b> is where the code goes. The numbers down the left side are <b>line numbers</b>, so you can say "look at line 7". Right now it holds an empty sketch with two parts: <code>setup()</code>, which runs once when the board turns on, and <code>loop()</code>, which runs over and over, forever. The gray lines that start with <code>//</code> are <span class="term">comments</span>: notes for people. The board skips them.</li>
        <li><b>Output</b>, at the bottom, is where Arduino IDE tells you what it's doing, and where it shows mistakes.</li>
        <li><b>✓ Verify</b> checks your code for mistakes. <b>→ Upload</b> sends it to the board. You'll use Upload a lot.</li></ol>`},
    {title:"Make the L light blink your way", ach:"blink",
      html:()=>`${ideArt({board:"uno",tab:"Blink.ino",code:BLINK_CODE,hl:"upload",out:[["Compiling sketch...",""],["Done uploading.","#b2f16a"]],label:"The Blink sketch with its two delay lines highlighted"})}
        <p class="why">Remember the <b>L</b> light that was blinking when you plugged in? That's a tiny program the factory put on your board. Time to replace it with your own, and prove it's yours by changing the speed.</p>
        <ol class="do"><li>In Arduino IDE, click <b>File → Examples → 01.Basics → Blink</b>. A new window opens with the Blink sketch.</li>
        <li>Find the two lines that say <code>delay(1000);</code>. <code>1000</code> means 1000 milliseconds, which is one second. Change both to <code>200</code>.</li>
        <li>Click <b>→ Upload</b>. First the Output says <b>Compiling sketch...</b>. <span class="term">Compiling</span> means turning your code into the instructions your board's chip understands. Then it uploads: it sends those instructions down the cable. Wait for <b>Done uploading.</b></li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>The L light blinks fast, about five times a second. That's your code running now. While it uploads, the lights marked <b>TX</b> and <b>RX</b> flicker: that's data going down the cable.</div>
        <div class="alt"><button class="small" id="altBtn">Still blinking slowly?</button><div class="altbody" id="altBody" hidden><p>Check that the dropdown at the top says <b>Arduino Uno</b>, that both lines say <code>200</code>, and click Upload again. If the Output shows red text, read the first red line: it names the problem.</p></div></div>`},
    {title:"Close Blink. The light keeps going.",
      html:()=>`<p class="why">Your code doesn't live in Arduino IDE anymore. It lives on the board.</p>
        <ol class="do"><li>Close the <b>Blink</b> window. Keep the first window (the one called <code>sketch_…</code>) open: that's where you'll work. One sketch window at a time keeps things simple.</li>
        <li>Look at the board: L is still blinking fast.</li>
        <li>Now unplug the USB cable, wait a second, and plug it back in.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>It still blinks fast. Your board keeps running the last code you uploaded, looping forever, until you upload something different. Even after it loses power.</div>`},
    {title:"Add the lights library",
      html:()=>`${ideArt({board:"uno",books:true,hl:"books",typed:true,label:"The Library Manager with Adafruit NeoPixel in the filter box"})}
        <ol class="do"><li>On the left side of Arduino IDE, click the <b>books</b> icon. That opens the <b>Library Manager</b>.</li>
        <li>A <span class="term">library</span> is code someone else already wrote that you can use in your sketches. On Day 2 you'll get a strand of lights, and this library is what lets your code control them. Click the box that says <b>Filter your search...</b> and type <code>Adafruit NeoPixel</code>.</li>
        <li>Find <b>Adafruit NeoPixel</b> by <b>Adafruit</b> and click <b>INSTALL</b>. If it asks about other libraries too, click <b>INSTALL ALL</b>.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>The Output says <code>Installed Adafruit NeoPixel@1.16.0</code> (your number may be different), and the library now shows <b>installed</b> under its name, with a <b>REMOVE</b> button where INSTALL was.</div>`},
    {title:"Link Cygnus Lab to your board", ready:()=>!!S.choices.linkedOnce && !Device.connected,
      html:()=>`<p class="why">Last setup step. Cygnus Lab (this website) and your board need to talk to each other, in both directions:</p>
        <ul class="three"><li><b>Your board → Cygnus Lab:</b> messages that show Cygnus Lab your code works. (Blink doesn't send any yet. In the next level you'll make your board send its first one.)</li>
        <li><b>Cygnus Lab → your board:</b> commands that light up your lights and put words on your board's screen during the story and the boss fights.</li></ul>
        ${cableArt({msg:"✓ linked", ideNote:["Arduino IDE","not using","the cable"]})}
        <p>Your board's USB cable can link to one app at a time. Arduino IDE needs it to upload code. Cygnus Lab needs it to talk to your board. So you'll switch it back and forth, and it's quick.</p>
        <p>From now on, every step starts with a tag that says where it happens: ${AT.ide} ${AT.web} ${AT.board}</p>
        <ol class="do"><li>${AT.web}Click <b>Link board to Cygnus Lab</b> below. ${pickTip()}</li>
        <li>${AT.web}Under the button it now says <b>✓ Linked</b>.</li>
        <li>${AT.web}Now click <b>Unlink</b>. You'll do this before every upload, so Arduino IDE can use the cable.</li></ol>
        ${connectRow()}
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b><b>✓ Linked</b> under the button when you link. When you unlink, the button goes back to <b>Link board to Cygnus Lab</b>. That's the whole routine: <b>unlink, upload, link</b>.</div>`,
      wire:(upd)=>{ const t=setInterval(()=>{ if(!$("#stp")) return clearInterval(t); if(Device.connected && !S.choices.linkedOnce){ S.choices.linkedOnce=true; save(); } upd(); },300); cleanup.push(()=>clearInterval(t)); }}
  ];
  const ps=pages.map((p,k)=>Object.assign({nextLabel: k===pages.length-1 ? "Finish setup ✓" : "I did it →"},p,{
    wire:(upd)=>{ p.wire && p.wire(upd); const ab=$("#altBtn"); if(ab) ab.onclick=()=>{ $("#altBody").hidden=!$("#altBody").hidden; }; },
    onNext:()=>{ if(p.ach) award(p.ach); S.choices.stationStep2=Math.max(S.choices.stationStep2||0,k+1); save(); }}));
  const start=S.done[id]?0:Math.min(S.choices.stationStep2||0,ps.length-1);
  stepper($("#stp"), ps, ()=>{ $("#stp").innerHTML=""; markDone(id,`Field Station ${esc(S.station)} is online.`); }, start);
};

// ---------- 1-3 First Contact ----------
// ---------- WHERE each step happens: one color per place (mockup) ----------
const AT={ide:`<span class="where ide">IN ARDUINO IDE</span>`, web:`<span class="where web">ON CYGNUS LAB</span>`, board:`<span class="where board">ON YOUR BOARD</span>`};
document.head.insertAdjacentHTML("beforeend",`<style>
.where{display:inline-block;font:800 10.5px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;padding:4px 7px;border-radius:5px;margin:0 6px 4px 0;vertical-align:2px}
.where.ide{background:#00979d;color:#fff}.where.web{background:#ff5fd2;color:#1a0630}.where.board{background:#2f6fe0;color:#fff}
#devPill .dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:#ff5d6c;box-shadow:0 0 6px #ff5d6c;animation:dotp 1.2s infinite}
#devPill.on .dot,#devPill.virtual .dot{background:#b2f16a;box-shadow:0 0 6px #b2f16a;animation:none}
@keyframes dotp{50%{opacity:.25}}
</style>`);
RENDER.handshake.wire=(id)=>{
  const helloArt=(o)=>ideArt(Object.assign({board:"uno",hl:"monitor",monitor:true,code:[["void setup() {","#ddd"],["  Serial.begin(115200);","#ddd"],["}","#ddd"],["",""],["void loop() {","#ddd"],["  Serial.println(\"LAB:HELLO\");","#ddd"],["  delay(1000);","#ddd"],["}","#ddd"]]},o));
  const pages=[
    {title:"Send your first message",
      html:()=>`<p class="why">So far your board only blinks a light. This code makes it send words to your laptop instead: <code>LAB:HELLO</code>, once every second.</p>
        ${codeBlock(CODE_HELLO)}
        <p class="dim" style="margin:6px 0 12px">Lines that start with <code>//</code> are <b>comments</b>: notes for people. Your board skips them.</p>
        <ol class="do"><li>${AT.ide}In your sketch window, select all the code and delete it.</li><li>${AT.web}${AT.ide}Click <b>Copy</b> above, then paste the code into your sketch window.</li><li>${AT.ide}Click <b>→ Upload</b> and wait for <b>Done uploading.</b> ${errHelp()}</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>The Output at the bottom of Arduino IDE says <b>Done uploading.</b></div>`},
    {title:"See your message two ways",
      html:()=>`<p class="why">Your board is sending <code>LAB:HELLO</code> right now. There are two places to watch it happen.</p>
        <ol class="do"><li>${AT.board}Find the tiny light marked <b>TX</b>. <span class="term">TX</span> means transmit. It blinks every time the board sends a message.</li>
        <li>${AT.ide}Click the <b>magnifying glass</b> at the top right. That opens the <span class="term">Serial Monitor</span>, a tab at the bottom that shows every message your board sends.</li></ol>
        ${helloArt({out:[["LAB:HELLO",""],["LAB:HELLO",""],["LAB:HELLO",""]],label:"The Serial Monitor showing LAB:HELLO lines"})}
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>TX blinks once a second, and a new <code>LAB:HELLO</code> line appears in the Serial Monitor at the same moment. One blink, one message.</div>
        <p>Seeing scrambled symbols instead of words? That's normal. The next page fixes it.</p>`},
    {title:"Make the speeds match",
      html:()=>`${helloArt({hl:"baud",baud:9600,out:[["Ã¿x#~ ¬øÐ ÿ@f",""],["Ã¿x#~ ¬øÐ ÿ@f",""],["Ã¿x#~ ¬øÐ ÿ@f",""]],label:"The Serial Monitor at 9600 baud showing scrambled symbols"})}
        <p class="why">If your Serial Monitor shows scrambled symbols like this, your board and the Serial Monitor are using different speeds.</p>
        <h3>How the speed works</h3>
        <p>Your board sends each letter down the USB cable as a pattern of super-fast on and off pulses. The speed of those pulses is called <span class="term">baud</span>. 115200 baud means 115,200 pulses every second. The Serial Monitor turns the pulses back into letters by counting them at its own speed. If it counts at a different speed, it cuts the pattern in the wrong places and gets the wrong letters.</p>
        <h3>Why they didn't match</h3>
        <p>They're two separate settings. Your code sets your board's speed, in <code>Serial.begin(115200);</code>. The Serial Monitor has its own speed dropdown, and it starts at 9600. Neither one checks the other, so matching them is your job.</p>
        <ol class="do"><li>${AT.ide}In your code, find <code>Serial.begin(115200);</code>. The number inside is your board's speed.</li>
        <li>${AT.ide}In the Serial Monitor, on the right, open the speed dropdown and pick the same number: <b>115200 baud</b>.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>Clean <code>LAB:HELLO</code> lines, one a second.</div>
        <h3>Next time it's scrambled</h3>
        <p>Whatever sketch you're running, the fix is the same: find <code>Serial.begin(</code> in the code and pick that number in the dropdown. A mismatch never breaks anything. You just can't read the words until the numbers match.</p>`},
    {title:"Change it and watch both change",
      html:()=>`<p class="why">Each line of this code has one job. Change a line, upload, and you'll see the difference on the board and in the Serial Monitor.</p>
        <ol class="do"><li>${AT.ide}Find <code>delay(1000);</code>. It means "wait 1000 milliseconds" (one second) before sending again. Change it to <code>delay(250);</code><br><b>Delay and baud are two different speeds.</b> <code>delay</code> sets how long your board waits <i>between</i> messages. Baud sets how fast each message travels: at 115200 baud, <code>LAB:HELLO</code> zips down the cable in less than 1 millisecond. That's why you can change the delay without touching the baud.${delayArt()}</li>
        <li>${AT.ide}Find <code>"LAB:HELLO"</code>. Change the words between the quotes to anything you like, like <code>"BEEP BOOP"</code>. Keep the quotes.</li>
        <li>${AT.ide}Click <b>→ Upload</b>.</li></ol>
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>TX blinks four times as fast, and your new words scroll past four times a second.</div>
        <p><b>Why it never stops:</b> <code>setup()</code> runs once, when the board turns on. <code>loop()</code> runs over and over, forever: send a line, wait, send a line, wait.</p>`},
    {title:"See your message in Cygnus Lab", nextLabel:"Waiting…", ready:()=>false,
      html:()=>`<p class="why">Your board's messages have been going to Arduino IDE. Now you'll link your board to a second place: Cygnus Lab.</p>
        ${twoPlacesArt({done:"ide", now:"lab", msg:"BEEP BOOP"})}
        <ol class="do"><li>${AT.ide}Close the Serial Monitor: click the <b>✕</b> on its tab, at the bottom of Arduino IDE. That frees the cable for Cygnus Lab.${monitorTabArt()}</li>
        <li>${AT.web}On this page, click <b>Link board to Cygnus Lab</b>.${S.choices.linkedOnce?"":` ${pickTip()}`}</li></ol>
        ${connectRow()}
        <div class="see"><b class="k">WHAT YOU SHOULD SEE</b><code>BEEP BOOP</code>, or whatever words you wrote, appears in the box below a second after you link.</div>
        <div class="msgin" id="hs"><span class="lbl">Messages from your board</span><span class="body">Nothing yet.</span></div>`},
  ];
  stepper($("#stp"), pages, ()=>{});
  let got=false, quietFor=0;
  const off=Device.onLine(line=>{
    const hs=$("#hs"), t=line.trim(); if(got || !hs || !t) return;
    got=true; hs.classList.add("got"); hs.querySelector(".body").textContent=t; $("#stp .dock")?.remove(); markDone(id,"First contact made.",{art:exchangeArt([["board",t]]), line:`Your board's message <b>${esc(t)}</b> arrived in Cygnus Lab.`}); award("hello"); sfx("win");
  });
  const quietCheck=setInterval(()=>{ if(got) return clearInterval(quietCheck);
    if(Device.connected && $("#hs")){ quietFor+=1; if(quietFor>=20){ openHints(id); clearInterval(quietCheck); } } },1000);
  cleanup.push(off, ()=>clearInterval(quietCheck));
};

function cableArt(o={}){ const msg=o.msg||"BEEP BOOP", ide=o.ideNote||["Arduino IDE","Serial Monitor","closed ✕"]; return `<svg viewBox="0 0 360 150" class="pic" role="img" aria-label="Your board links over the USB cable to one app at a time: Arduino IDE or Cygnus Lab">
  <rect width="360" height="150" fill="#070a18"/>
  <rect x="12" y="48" width="78" height="54" rx="6" fill="#0f6e93"/><text x="51" y="72" text-anchor="middle" font-size="10" fill="#fff" font-weight="700">Your board</text><text x="51" y="86" text-anchor="middle" font-size="8" fill="#cfe">Arduino Uno</text>
  <path d="M90 75 H150" stroke="#aaa" stroke-width="4"/><text x="120" y="66" text-anchor="middle" font-size="8" fill="#aaa">USB cable</text>
  <rect x="150" y="14" width="198" height="122" rx="8" fill="#1a1d2b" stroke="#444"/><text x="249" y="30" text-anchor="middle" font-size="9" fill="#aaa">your laptop</text>
  <rect x="164" y="40" width="80" height="80" rx="5" fill="#1f2229" stroke="#555" stroke-dasharray="4 3"/><text x="204" y="62" text-anchor="middle" font-size="9" fill="#888">${ide[0]}</text><text x="204" y="90" text-anchor="middle" font-size="8" fill="#888">${ide[1]}</text><text x="204" y="102" text-anchor="middle" font-size="8" fill="#888">${ide[2]}</text>
  <rect x="254" y="40" width="82" height="80" rx="5" fill="#141a3a" stroke="#b2f16a" stroke-width="2"/><text x="295" y="62" text-anchor="middle" font-size="9" fill="#ff7ad9" font-weight="700">Cygnus Lab</text><text x="295" y="74" text-anchor="middle" font-size="7.5" fill="#aaa">(this website)</text><text x="295" y="92" text-anchor="middle" font-size="8.5" fill="#b2f16a">${msg}</text>
  <path d="M150 75 C 200 140, 250 140, 254 96" stroke="#b2f16a" stroke-width="2" fill="none" marker-start="url(#ah)" marker-end="url(#ah)"/><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#b2f16a"/></marker></defs><text x="180" y="146" font-size="8" fill="#b2f16a">linked to one app at a time</text></svg>`; }
document.head.insertAdjacentHTML("beforeend",`<style>ul.three{margin:6px 0 12px;padding-left:20px}ul.three li{margin:4px 0}.stepbody h3{margin:18px 0 4px;font-size:17px}</style>`);

// ---------- "connect" is now "link to board": the board is already plugged in; Cygnus Lab links to it over the cable (two-way) ----------
connectRow=function(){
  const id="cn"+Math.random().toString(36).slice(2,7);
  setTimeout(()=>{
    const b=document.getElementById(id), d=document.getElementById(id+"d"), m=document.getElementById(id+"m");
    if(!b) return;
    const sync=()=>syncConnect(b);
    sync();
    const go=async(all)=>{ m.textContent=""; try{ await Device.connect(all); BOARD.busy=false; BOARD.known=true; BOARD.plugged=true; renderHeader(); }catch(e){ if(e.name!=="NotFoundError"){ const busy=/open|busy|access/i.test(e.message); if(busy){ BOARD.busy=true; boardScan(); } m.style.color=busy?"#ffb347":""; m.textContent=busy?"The cable is busy. Close the Serial Monitor in Arduino IDE, then click Link board to Cygnus Lab again.":e.message; if(CUR&&LEVELS[CUR].hintsAfterFail) openHints(CUR); } else if(!all){ m.style.color="var(--dim)"; m.innerHTML=`Board not in Chrome's list? <a href="#" id="${id}all">Show every port</a>`; document.getElementById(id+"all").onclick=ev=>{ ev.preventDefault(); go(true); }; } } sync(); };
    b.onclick=()=>go(false);
    d.onclick=async()=>{ await Device.disconnect(); sync(); };
  });
  return `<div class="row"><button class="primary" id="${id}" data-cn>🔌 Link board to Cygnus Lab</button><button id="${id}d">Unlink</button></div>
  <p class="dim" style="font-size:14px;margin:6px 0 0">Before you upload new code from Arduino IDE, click <b>Unlink</b> so the cable is free for Arduino IDE. If you forget, Arduino IDE says the port is busy: click Unlink and upload again.</p>
  <div id="${id}m" style="color:var(--bad);margin-top:6px"></div>`;
};
{ const os=syncConnect; syncConnect=function(b){ os(b); b.textContent = Device.connected ? (Device.virtual ? "✓ Linked to simulator" : "✓ Linked to Cygnus Lab") : "🔌 Link board to Cygnus Lab"; }; }
// ---------- board light: four states. Chrome only reports plug/unplug for a board Cygnus Lab was given once. ----------
const BOARD={known:false, plugged:false, busy:false};
function boardState(){
  if(Device.connected) return Device.virtual?["linked","Simulator linked"]:["linked","Board linked"];
  if(BOARD.busy && (BOARD.plugged||!BOARD.known)) return ["busy","Cable busy"];
  if(!BOARD.known) return ["plugged","Board not linked"];
  return BOARD.plugged ? ["plugged","Board not linked"] : ["unplugged","Board unplugged"];
}
async function boardScan(){ if(!navigator.serial) return; try{ const ps=await navigator.serial.getPorts(); BOARD.known = BOARD.known || ps.length>0; BOARD.plugged = ps.length>0; if(!BOARD.plugged) BOARD.busy=false; }catch(e){} renderHeader(); }
if(navigator.serial){ navigator.serial.addEventListener("connect",boardScan); navigator.serial.addEventListener("disconnect",()=>setTimeout(boardScan,50)); setTimeout(boardScan,0); }
{ const orh=renderHeader; renderHeader=function(){ orh(); const p=$("#devPill"); if(!p) return;
    const [k,t]=boardState(); p.className="pill bstate "+k; p.innerHTML='<span class="dot"></span>'+esc(t); }; }
document.head.insertAdjacentHTML("beforeend",`<style>
#devPill.bstate.linked{border-color:#b2f16a;color:#b2f16a}#devPill.bstate.linked .dot{background:#b2f16a;box-shadow:0 0 6px #b2f16a;animation:none}
#devPill.bstate.busy{border-color:#ffb347;color:#ffb347}#devPill.bstate.busy .dot{background:#ffb347;box-shadow:0 0 6px #ffb347;animation:none}
#devPill.bstate.unplugged{color:#9a93b8}#devPill.bstate.unplugged .dot{background:#6d6690;box-shadow:none;animation:none}
</style>`);

// ---------- saving: every step is saved as you go, and the header says so ----------
{ const st=stepper; stepper=function(el, pages, finish, startAt=0, onPage){
    if(el.id==="stp" && CUR && !S.done[CUR] && !startAt && S.stepAt && S.stepAt[CUR]) startAt=Math.min(S.stepAt[CUR],pages.length-1);
    return st(el, pages, finish, startAt, (i)=>{ onPage && onPage(i); if(el.id==="stp" && CUR && !S.done[CUR]){ S.stepAt=S.stepAt||{}; if(S.stepAt[CUR]!==i){ S.stepAt[CUR]=i; save(); } } }); }; }

// ---------- no more "good place to stop" page: Continue goes straight on ----------
showShift=function(next){ showLevel(next); };
document.head.insertAdjacentHTML("beforeend",`<style>.predict button.picked{outline:3px solid #5ef1ff}</style>`);

// Crew hints that named Windows parts now match the computer
if(OS==="mac"){
  LEVELS["1-2"].hints[1]="Percy, stretched across the warm laptop vent, raises one paw and chants. Some Uno boards carry a chip called CH340. Newer Macs know it already. If no port appears, give the spell a minute, then unplug and plug back in.";
  LEVELS["1-2"].hints[2]="Okay okay, I'll help, but you owe me pets. Open the board dropdown in Arduino IDE, unplug the board, plug it back in, and watch which port pops up. The one that starts with /dev/cu.usb is yours! Pets. Now.";
}
LEVELS["1-3"].hints[2]="Hi hi hi. When the window pops up, pick the SAME port you used in Arduino IDE. The same one! I'm so proud of you. Where are my pets?";
LEVELS["1-3"].hints[3]="ok ok so it's upload, then close the Serial Monitor, then link the board to Cygnus Lab, then pick your port, that's the whole thing, I've been practicing saying it in bed, I'm exhausted now, goodnight";

// ---------- first RP: on the page, not a pop-up ----------
firstRP=function(n){
  const ways=`<div class="rpways">
      <div><b>+10</b><span>You get +10 for each briefing question you get right (+5 if you get it on the second try)</span></div>
      <div><b>+40 to +80</b><span>You get +40 to +80 for each level you clear (the amount is on the level's button)</span></div>
      <div><b>+150</b><span>You get +150 for each boss you beat</span></div></div>`;
  const box=$("#lvDone");
  if(box){ box.insertAdjacentHTML("afterbegin",`<div class="rpinline"><h3>+${n} RP · Your first Research Points!</h3><p style="margin:0">Research Points (RP) are your lab's score. Your total shows on the lab map, under Achievements.</p>${ways}<p class="dim" style="margin-bottom:0">Your RP never goes down. A wrong guess is how you learn.</p></div>`); return; }
  modal(`<div class="celebrate"><div class="burst">+${n} RP</div><h2>Your first Research Points!</h2><p>Research Points (RP) are your lab's score.</p>${ways}</div>`, null, "Back to work");
};

// show it right away, on the page that earned it (the old 600ms delay let it land on the next level)
addRP=function(n){
  if(!n) return;
  S.xp+=n; save();
  const hud=$("#xpNum"); if(hud){ hud.classList.remove("bump"); void hud.offsetWidth; hud.classList.add("bump"); }
  if(!S.seenRP){ S.seenRP=true; save(); setTimeout(()=>firstRP(n),0); }
};


// ---------- WHERE-TAGS everywhere after 1-3 (where he first learns the cable links to one app at a time) ----------
const TAGS_FROM_HERE = id => id && !["1-1","1-2","1-3"].includes(id);
function whereFor(title){
  const t=title.toLowerCase();
  if(/upload.*link board/.test(t)) return AT.ide+AT.web;
  if(/desk|^wire it|look at/.test(t)) return AT.board;
  if(/^(ask|send|start the fight|rematch|read the|check|test)/.test(t)) return AT.web;
  return "";
}
{ const oa=acts; acts=function(items,o){ if(TAGS_FROM_HERE(CUR)) items=items.map(([t,h])=>[`${whereFor(t)||(/class="(mq|choices)/.test(h)?AT.web:"")}${t}`,h]); return oa(items,o); }; }
function tagPage(el, title){
  if(!TAGS_FROM_HERE(CUR)) return;
  const b=el.querySelector(":scope > .stepbody"); if(!b || b.querySelector(".where,.acts,.transmission,.dir")) return;
  const ide = /Install the library|your code goes|^Write /i.test(title) || !!b.querySelector(".codewrap,.fadebox");
  const board = /^\d+\. |^Wire |^Build|^Safety first|on your desk/i.test(title) || !!b.querySelector(".checks");
  const web = !ide && !board && (/^Quick check/i.test(title) || !!b.querySelector(".cl,.cage,.choices,.quiz,[data-pr],.mq"));
  const w=(ide?AT.ide:"")+(board?AT.board:"")+(web?AT.web:"");
  if(w) b.insertAdjacentHTML("afterbegin",`<div class="wherebar">${w}</div>`);
}
{ const st=stepper; stepper=function(el, pages, finish, startAt=0, onPage){
    return st(el, pages, finish, startAt, (i)=>{ onPage && onPage(i); setTimeout(()=>tagPage(el, pages[i]?.title||""),0); }); }; }
document.head.insertAdjacentHTML("beforeend",`<style>.wherebar{margin:0 0 8px}.acts .where{font-size:9.5px;padding:3px 6px}</style>`);

// ---------- Dec 16 playtest: port-picker tip, the "switch windows" picture, delay vs baud picture ----------
function pickTip(){ return `Chrome shows a list of ports. Pick the one that says ${OS==="win"?"<b>COM</b> and a number (like <code>COM3</code>)":"<b>usbmodem</b> (like <code>cu.usbmodem101</code>)"}, then click Chrome's <b>Connect</b> button.${OS==="mac"?` If your Mac asks whether Chrome can find devices on your network or use Bluetooth, click <b>Don't Allow</b>. Your board uses the USB cable, not the network or Bluetooth.`:""}`; }
function switchArt(){ const pink='stroke="#ff5fd2" stroke-width="2.5" fill="none"';
  const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="9" fill="#ff5fd2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#0a0320">${n}</text>`;
  return `<svg viewBox="0 0 360 170" class="pic" role="img" aria-label="Close the Serial Monitor tab in Arduino IDE, switch to Chrome, click Link board to Cygnus Lab">
  <rect width="360" height="170" fill="#070a18"/>
  <rect x="8" y="10" width="160" height="150" rx="6" fill="#1f2229"/><rect x="8" y="10" width="160" height="20" rx="6" fill="#2b2f38"/><text x="88" y="24" text-anchor="middle" font-size="9" fill="#5ef1ff" font-weight="700">Arduino IDE</text>
  ${[0,1,2,3,4,5].map(i=>`<rect x="18" y="${40+i*9}" width="${[90,70,40,100,80,30][i]}" height="4" rx="2" fill="#3a3f4a"/>`).join("")}
  <rect x="8" y="100" width="160" height="60" fill="#17191e"/><text x="16" y="114" font-size="8.5" fill="#999">Output</text><text x="56" y="114" font-size="8.5" fill="#fff" font-weight="700">Serial Monitor</text><text x="124" y="114" font-size="10" fill="#fff">✕</text>
  <circle cx="127.5" cy="110.5" r="8" ${pink}/>${num(148,110,1)}
  <text x="16" y="130" font-size="8" fill="#bbb">BEEP BOOP</text><text x="16" y="141" font-size="8" fill="#bbb">BEEP BOOP</text>
  <path d="M170 60 H188" stroke="#ff5fd2" stroke-width="2.5" marker-end="url(#swa)"/>${num(179,46,2)}
  <defs><marker id="swa" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#ff5fd2"/></marker></defs>
  <rect x="192" y="10" width="160" height="150" rx="6" fill="#141a3a"/><rect x="192" y="10" width="160" height="34" rx="6" fill="#2b2f38"/>
  <rect x="200" y="14" width="70" height="13" rx="3" fill="#141a3a"/><text x="206" y="24" font-size="8" fill="#ff7ad9" font-weight="700">Cygnus Lab</text>
  <rect x="200" y="30" width="144" height="11" rx="5" fill="#1f2229"/><text x="208" y="38.5" font-size="7.5" fill="#bbb">cygnuslab.space</text>
  <text x="200" y="62" font-size="9" fill="#fff" font-weight="800">SEE YOUR MESSAGE</text><text x="200" y="74" font-size="9" fill="#fff" font-weight="800">IN CYGNUS LAB</text>
  <rect x="200" y="92" width="144" height="22" rx="5" fill="#b2f16a"/><text x="272" y="106.5" text-anchor="middle" font-size="8.5" fill="#0a0320" font-weight="800">🔌 Link board to Cygnus Lab</text>
  <rect x="197" y="89" width="150" height="28" rx="7" ${pink}/>${num(200,128,3)}
  <rect x="214" y="122" width="130" height="28" rx="4" fill="#0b0f24" stroke="#333"/><text x="220" y="140" font-size="8" fill="#b2f16a">RECEIVED: BEEP BOOP</text></svg>`; }
function delayArt(){ const X=t=>30+t*0.3; let bars="", gaps="";
  for(const t of [0,250,500,750,1000]) bars+=`<rect x="${X(t)-1}" y="34" width="2.5" height="22" fill="#ff5fd2"/>`;
  for(const t of [0,250,500,750]) gaps+=`<text x="${X(t+125)}" y="50" text-anchor="middle" font-size="8.5" fill="#ffdc42">wait 250 ms</text><path d="M${X(t)+4} 40 H${X(t+250)-4}" stroke="#ffdc42" stroke-dasharray="2 3"/>`;
  return `<svg viewBox="0 0 360 160" class="pic" role="img" aria-label="One second of time: a message every 250 milliseconds, each message takes about 1 millisecond">
  <rect width="360" height="160" fill="#070a18"/>
  <text x="30" y="20" font-size="9.5" fill="#fff" font-weight="700">One second, with delay(250)</text>
  ${gaps}${bars}
  <path d="M30 62 H330" stroke="#888"/>${[0,250,500,750,1000].map(t=>`<path d="M${X(t)} 59 V65" stroke="#888"/><text x="${X(t)}" y="75" text-anchor="middle" font-size="7.5" fill="#888">${t} ms</text>`).join("")}
  <path d="M30 57 L70 96" stroke="#ff5fd2" stroke-dasharray="3 2"/>
  <rect x="70" y="88" width="270" height="66" rx="6" fill="#141a3a" stroke="#ff5fd2"/>
  <text x="80" y="101" font-size="8.5" fill="#ff7ad9" font-weight="700">Zoom in on one pink line: one message</text>
  <path d="M80 120 ${Array.from({length:44},(_,i)=>`h5 v${i%2?8:-8}`).join(" ")} h5" stroke="#5ef1ff" fill="none"/>
  <text x="80" y="135" font-size="8" fill="#5ef1ff">BEEP BOOP at 115200 baud: done in about 1 ms</text>
  <text x="80" y="147" font-size="8" fill="#ddd">baud = how fast the pulses go · <tspan fill="#ffdc42">delay = the wait between</tspan></text>
</svg>`; }

// Chrome's port list only shows Arduino-style USB boards (no Bluetooth, speakers or debug ports). "Show every port" drops the filter.
const BOARD_USB=[0x2341,0x2a03,0x1a86,0x0403,0x10c4,0x239a].map(v=>({usbVendorId:v}));
Device.connect=async function(all){
  if(S.virtual) return this.connectVirtual();
  if(!this.supported()) throw new Error("This browser can't talk to USB devices. Open Cygnus Lab in Google Chrome or Microsoft Edge.");
  const port = await navigator.serial.requestPort(all?{}:{filters:BOARD_USB});
  try { await port.open({baudRate:115200}); }
  catch(e){ throw new Error("Couldn't open that port. Is the Arduino IDE Serial Monitor open? Close it and try again."); }
  this.port=port; this.connected=true; this.virtual=false; this.ready=false;
  this.writer=port.writable.getWriter();
  this.readLoop(); renderHeader();
};

// ---------- Dec 16: one status strip. Progress line carries RP; one save light; lab status lives on the map ----------
document.head.insertAdjacentHTML("beforeend",`<style>#syncPill{display:none!important}.menu-mhead-off .mhead,#menuPop .mhead{display:none}
#hdrRP{color:#ffdc42;font-weight:800;display:inline-block}#hdrRP.bump{animation:bump .6s}
.maphead .labst{font:700 12px/1 ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#c9b8ff;margin:2px 0 0}.maphead .labst b{color:#5ef1ff}</style>`);
{ const ar=addRP; addRP=function(n){ ar(n); renderHeader(); const h=$("#rpChip"); if(h){ h.classList.remove("bump"); void h.offsetWidth; h.classList.add("bump"); } }; }
{ const am=afterMap; afterMap=function(){ am(); const h=document.querySelector(".maphead h1"); if(h && !document.querySelector(".maphead .labst")) h.insertAdjacentHTML("afterend",`<p class="labst">LAB STATUS: <b>${esc(labStatus().toUpperCase())}</b></p>`); }; }
// status strip v3 (one line): CYGNUS LAB · [progress: Day · levels · RP, which briefly says "✓ Progress saved" after each save] · board light · Menu
{
  document.head.insertAdjacentHTML("beforeend",`<style>
  body.inlevel header .xpwrap{display:block!important} body:not(.inlevel) #devPill{display:inline-flex!important}
  header .hbtns{flex-wrap:nowrap}#devPill{white-space:nowrap}
  .xplabel{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .xplabel .svd{color:#b2f16a;font-weight:700}.xplabel .svd.warn{color:#ffb347}
  @media (max-width:720px){header .brand{font-size:15px}header .brand small{display:none}#devPill{font-size:12px;padding:4px 9px}}</style>`); }
// what the label says
let SAVE_FLASH=0, SAVE_OFF=false;
{ const rh=renderHeader; renderHeader=function(){ rh(); const l=$("#todayLbl"); if(!l) return;
    if(Date.now()<SAVE_FLASH) l.innerHTML= SAVE_OFF?`<span class="svd warn">✓ Progress saved on this laptop</span>`:`<span class="svd">✓ Progress saved</span>`;
    else l.innerHTML=`${esc(l.textContent)}${SAVE_OFF?` <span class="svd warn" title="No internet right now. Your progress is saved on this laptop and goes online next time it saves.">⚠</span>`:""}`;
  }; }
{ const sv=save; save=function(){ sv(); SAVE_FLASH=Date.now()+1400; try{renderHeader();}catch(e){} clearTimeout(save._t); save._t=setTimeout(()=>{ try{renderHeader();}catch(e){} },1450); }; }
{ const cs=Cloud.set.bind(Cloud); Cloud.set=function(st){ cs(st); SAVE_OFF = st==="off"; try{renderHeader();}catch(e){} }; }

// =========================================================
// Dec 16 round 3 (playtest notes): two-places picture, one success card, 1-4 rewrite, RP chip, crew clue closes per page
// =========================================================
function twoPlacesArt(o){ // board on the left; Arduino IDE top right (1); Cygnus Lab bottom right (2)
  const g="#6d6690", hot="#b2f16a";
  const box=(y,n,name,sub,state)=>{ const done=state==="done", now=state==="now";
    return `<rect x="200" y="${y}" width="148" height="52" rx="8" fill="${now?"#141a3a":"#1a1d2b"}" stroke="${now?hot:"#444"}" stroke-width="${now?2.5:1}"/>
    <circle cx="218" cy="${y+26}" r="11" fill="${done?g:"#ff5fd2"}"/><text x="218" y="${y+30}" text-anchor="middle" font-size="12" font-weight="800" fill="#0a0320">${n}</text>
    <text x="236" y="${y+23}" font-size="11" font-weight="700" fill="${done?"#9a93b8":now?"#ff7ad9":"#fff"}">${name}</text>
    <text x="236" y="${y+38}" font-size="8.5" fill="${done?g:hot}">${sub}</text>
    ${done?`<text x="336" y="${y+31}" text-anchor="end" font-size="15" fill="${g}">✓</text>`:""}`; };
  const ideDone=o.done==="ide";
  return `<svg viewBox="0 0 360 150" class="pic" role="img" aria-label="Your board links to two places: 1, Arduino IDE (done) and 2, Cygnus Lab (now)">
  <rect width="360" height="150" fill="#070a18"/>
  <rect x="12" y="50" width="92" height="50" rx="7" fill="#0f6e93"/><text x="58" y="72" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">Your board</text><text x="58" y="87" text-anchor="middle" font-size="8.5" fill="#cfe">Arduino Uno</text>
  <path d="M104 68 C 150 60, 160 38, 198 36" stroke="${ideDone?g:hot}" stroke-width="2.5" fill="none" ${ideDone?'stroke-dasharray="4 4"':""} marker-end="url(#tpa${ideDone?"g":"h"})"/>
  <path d="M104 82 C 150 90, 160 112, 198 114" stroke="${ideDone?hot:g}" stroke-width="${ideDone?3:2.5}" fill="none" marker-end="url(#tpa${ideDone?"h":"g"})"/>
  ${o.msg?`<text x="150" y="${ideDone?128:30}" text-anchor="middle" font-size="8.5" fill="${hot}">${esc(o.msg)}</text>`:""}
  <defs><marker id="tpag" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${g}"/></marker><marker id="tpah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${hot}"/></marker></defs>
  ${box(10,1,"Arduino IDE",ideDone?"done: you saw your messages":"now",ideDone?"done":"now")}
  ${box(88,2,"Cygnus Lab",ideDone?"now: link it here":"next",ideDone?"now":"next")}</svg>`; }
function monitorTabArt(){ return `<svg viewBox="0 0 260 54" class="pic mini" role="img" aria-label="The Serial Monitor tab at the bottom of Arduino IDE, with its close button circled">
  <rect width="260" height="54" rx="6" fill="#17191e"/><rect x="0" y="0" width="260" height="20" rx="6" fill="#22252c"/>
  <text x="10" y="14" font-size="9" fill="#999">Output</text><rect x="52" y="2" width="104" height="18" rx="3" fill="#17191e"/><text x="60" y="14" font-size="9" fill="#fff" font-weight="700">Serial Monitor</text><text x="138" y="14.5" font-size="11" fill="#fff">✕</text>
  <circle cx="141.5" cy="10.5" r="8.5" fill="none" stroke="#ff5fd2" stroke-width="2.5"/><text x="156" y="14" font-size="9" fill="#ff7ad9" font-weight="700"> ← click this ✕</text>
  <text x="10" y="35" font-size="8.5" fill="#bbb">BEEP BOOP</text><text x="10" y="47" font-size="8.5" fill="#bbb">BEEP BOOP</text></svg>`; }
// a picture of messages travelling: rows of [from, text]; from = "lab" (Cygnus Lab -> board) or "board" (board -> Cygnus Lab)
function exchangeArt(rows){ const h=26+rows.length*30;
  return `<svg viewBox="0 0 360 ${h}" class="pic" role="img" aria-label="Messages between Cygnus Lab and your board">
  <rect width="360" height="${h}" fill="#0b1a10"/>
  <text x="50" y="16" text-anchor="middle" font-size="9" fill="#cfe" font-weight="700">Your board</text><text x="300" y="16" text-anchor="middle" font-size="9" fill="#ff7ad9" font-weight="700">Cygnus Lab</text>
  ${rows.map(([f,t],i)=>{ const y=38+i*30, toLab=f==="board";
    return `<path d="M${toLab?92:268} ${y} H${toLab?262:98}" stroke="#b2f16a" stroke-width="2.5" marker-end="url(#exa)"/>
    <rect x="130" y="${y-19}" width="100" height="15" rx="4" fill="#0b1a10"/><text x="180" y="${y-8}" text-anchor="middle" font-size="10" font-family="ui-monospace,Menlo,monospace" fill="#fff" font-weight="700">${esc(t)}</text>`; }).join("")}
  <defs><marker id="exa" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#b2f16a"/></marker></defs></svg>`; }
document.head.insertAdjacentHTML("beforeend",`<style>
.pic.mini{max-width:300px;display:block;margin:8px 0 2px}
.msgin{border:1px solid #ffffff22;border-radius:10px;padding:10px 12px;margin:12px 0;background:#0a0d1f;font-family:ui-monospace,Menlo,monospace}
.msgin .lbl{display:block;font-size:11px;letter-spacing:.08em;color:#9a93b8;text-transform:uppercase;margin-bottom:4px}
.msgin .body{color:#9a93b8}.msgin.got{border-color:#ffffff55}.msgin.got .body{color:#fff;font-weight:700;font-size:17px}
.wincard{border:2px solid #b2f16a;border-radius:14px;padding:16px;margin:16px 0;background:linear-gradient(180deg,#14301a,#0b1a10)}
.wincard .wtop{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.wincard h3{margin:0;font-size:22px;color:#b2f16a;letter-spacing:.02em}.wincard .rp{color:#ffdc42;font-weight:800;font-size:18px;white-space:nowrap}
.wincard p{margin:8px 0}
body.lvwon #stp .see, body.lvwon #stp .dock{display:none!important}
</style>`);
// one success card: what happened, the RP, one button to the next level
markDone=function(id,msg,o={}){
  completeLevel(id);
  const L=LEVELS[id], {day,next}=nextOf(id), nl=next&&LEVELS[next];
  document.body.classList.add("lvwon");
  $("#lvDone").innerHTML=`<div class="wincard" role="status"><div class="wtop"><h3>✓ Level complete</h3>${L.xp?`<span class="rp">+${L.xp} RP</span>`:""}</div>
    ${o.art||""}<p>${o.line||esc(msg||"Level clear!")}</p></div>
    <div class="row"><button id="mapBtn2">Back to lab map</button><button class="primary" id="contBtn">${nl?`Next: ${esc(next)} · ${esc(nl.title)} →`:"Finish the day →"}</button></div>`;
  $("#contBtn").onclick=()=> next ? showLevel(next) : showDayComplete(day.id);
  $("#mapBtn2").onclick=showMap;
  setTimeout(()=>$("#lvDone .wincard")?.scrollIntoView({behavior:"smooth",block:"center"}),150);
};
{ const sl=showLevel; showLevel=function(id){ document.body.classList.remove("lvwon"); return sl(id); }; }
{ const sm=showMap; showMap=function(){ document.body.classList.remove("lvwon"); return sm(); }; }

// ---------- 1-4 Echo Protocol, rebuilt: why + picture, the code with every new line explained, then test ----------
const CODE_ECHO_START=`// CYGNUS LAB · your board's code

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
}

void loop() {
  Serial.println("LAB:HELLO");  // say hello
  delay(1000);                  // wait one second

  // NEW: answer messages from Cygnus Lab
  // Is a message waiting?
  if (Serial.available() > 0) {
    // Read it into a box called msg
    String msg = Serial.readStringUntil('\\n');
    // Cut off invisible extras at the end
    msg.trim();
    // Is it a PING? Then answer PONG + the number
    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
  }
}`;
RENDER.echo={ html:()=>`<div id="stp"></div>`,
  wire:(id)=>{
    const pages=[
      {title:"Teach your board to answer", nextLabel:"Show me the code →",
        html:()=>`<p class="why">Your First Contact code sends messages out. It can't read a message coming in. In this level, Cygnus Lab sends your board a message, and your board reads it and answers.</p>
          ${exchangeArt([["lab","PING 4821"],["board","PONG 4821"]])}
          <p>It works like ping-pong. Cygnus Lab sends <code>PING</code> and a number. Your board sends back <code>PONG</code> and the <b>same</b> number. The number is different every time, so your board can only get it right by reading the message.</p>
          <p>(Uploading code is different. When you upload, Arduino IDE replaces your board's whole program. Here, your board reads a message while its program is running.)</p>
          <div class="see"><b class="k">WHAT YOU'LL DO</b><ol><li>Read the new code, one piece at a time.</li><li>${AT.ide}Put it on your board.</li><li>${AT.web}Send your board a ping and watch it answer.</li></ol></div>`},
      {title:"Understand the new code", nextLabel:"Got it. Put it on my board →",
        html:()=>`${RO}<p class="why">Four new pieces make your board read a message and answer it. Here they are one at a time, with what each one does right under it.</p>
          <div class="see"><b class="k">HOW TO READ CODE</b>A line that starts with <code>//</code> is a <b>comment</b>: a note for people. Your board skips it. In Cygnus Lab code, the comment above each piece says what that piece does.</div>
          ${walkHTML("1-4",{pieces:[
            ["Is a message waiting?",`if (Serial.available() > 0) {`,`<code>Serial.available()</code> counts the messages waiting in a little inbox on your board. <code>&gt; 0</code> means "more than zero". So this asks: has a message arrived?`],
            ["Read it into a box called msg",`String msg = Serial.readStringUntil('\\n');`,`Reads the message up to the end of the line and keeps it in a box called <code>msg</code>. A <span class="term">String</span> is a piece of text.`],
            ["Cut off invisible extras at the end",`msg.trim();`,`Messages end with invisible characters. <code>trim()</code> cuts them off, so the words compare cleanly.`],
            ["Is it a PING? Then answer PONG + the number",`if (msg.startsWith("PING")) {\n  Serial.println("PONG" + msg.substring(4));\n}`,`<code>startsWith("PING")</code> checks the first 4 letters, so your board only answers PINGs. <code>substring(4)</code> means "everything after the first 4 letters". For <code>PING 4821</code> that's <code> 4821</code>, with the space. So your board sends <code>PONG 4821</code>.`]]})}`},
      {title:"Put the answering code on your board", nextLabel:"✓ Done uploading. Next →",
        html:()=>uploadSteps("1-4",`<b>Done uploading.</b> in Arduino IDE, and TX blinking once a second again.`,{code:`This is your board's <b>whole</b> program. The <span class="nwk">green</span> lines are the new pieces from the last page.`})},
      {title:"Send your board a ping", nextLabel:"Waiting…", ready:()=>false,
        html:()=>`<p class="why">You put the answering code on your board on the last page. Now link your board to Cygnus Lab, so Cygnus Lab can send it a ping.</p>
          <ol class="do"><li>${AT.web}Link your board to Cygnus Lab. ${connectRow()}</li>
          <li>${AT.web}Send a ping. <div class="row"><button id="pingBtn" class="primary">📡 Send a ping</button></div></li></ol>
          <div class="msgin" id="es"><span class="lbl">Ping and answer</span><span class="body">Nothing sent yet.</span></div><div id="esFix"></div>
          <div class="see"><b class="k">WHAT YOU SHOULD SEE</b>Within a second: your board's answer, <code>PONG</code> with the same number Cygnus Lab sent.</div>`,
        wire:()=>{ $("#pingBtn").onclick=sendPing; }},
    ];
    let wait=null;
    const show=(cls,txt)=>{ const es=$("#es"); if(!es) return; es.className="msgin "+cls; es.querySelector(".body").textContent=txt; };
    const off=Device.onLine(line=>{
      if(!wait || !$("#es")) return;
      const t=line.trim();
      if(t===`PONG ${wait.n}`){ clearTimeout(wait.to); const ms=Math.round(performance.now()-wait.t), n=wait.n; wait=null;
        show("got",`Sent:     PING ${n}\nAnswered: ${t}   (${ms} ms)`); $("#stp .dock")?.remove(); $("#pingBtn")?.classList.remove("primary");
        markDone(id,"Echo protocol online.",{art:exchangeArt([["lab",`PING ${n}`],["board",t]]), line:`Cygnus Lab sent <b>PING ${n}</b> and your board read it and answered <b>${esc(t)}</b>. Messages now go both ways.<br><b>You learned:</b> your board can read a message while its program runs, and decide how to answer it.`}); award("echo"); sfx("win"); }
      else if(t.startsWith("PONG")) show("warn",`Sent:     PING ${wait.n}\nAnswered: ${t}\nAlmost! The number has to match exactly, with one space after PONG.`);
    });
    cleanup.push(off, ()=>wait&&clearTimeout(wait.to));
    const sendPing=async()=>{
      if(!Device.connected) return show("","Your board isn't linked yet. Do step 1 first: Link board to Cygnus Lab.");
      const n=String(1000+Math.floor(Math.random()*9000));
      if(wait) clearTimeout(wait.to);
      wait={n,t:performance.now()}; if($("#esFix")) $("#esFix").innerHTML=""; show("",`Sent:     PING ${n}\nWaiting for your board's answer…`);
      wait.to=setTimeout(()=>{ if(!wait) return; wait=null; show("warn",`Sent:     PING ${n}\nNo answer after 2.5 seconds.`); const f=$("#esFix"); if(f) f.innerHTML=noAnswerFix("PING",{day1:true}); },2500);
      await Device.send(`PING ${n}`);
    };
    stepper($("#stp"), pages, ()=>{});
  }};
document.head.insertAdjacentHTML("beforeend",`<style>.msgin .body{white-space:pre-wrap}.msgin.warn{border-color:#ffb347}.msgin.warn .body{color:#ffb347}</style>`);

// ---------- crew clue: closes when you move to another page (the button stays) ----------
{ let lastT=null; new MutationObserver(()=>{ const h=document.querySelector("#stp h2")||document.querySelector("#bossArea .pgdots"); const t=h&&h.textContent; if(t && t!==lastT){ if(lastT!==null){ const hb=$("#hintBox"); if(hb && hb.innerHTML.trim()){ hb.innerHTML=""; const b=$("#hintBtn"); if(b && !b.disabled){ const orig=b.onclick; b.textContent="🐾 See the crew's clues"; b.onclick=()=>{ b.onclick=orig; if(CUR) S.hints[CUR]=Math.max(0,(S.hints[CUR]||0)-1); orig(); }; } else if(b){ b.disabled=false; b.textContent="🐾 See the crew's clues"; b.onclick=()=>{ b.disabled=true; showLevelHintsAgain(); }; } } } lastT=t; } }).observe(document.body,{childList:true,subtree:true}); }
function showLevelHintsAgain(){ // every clue was already asked for: show them all again
  const id=CUR, L=LEVELS[id], box=$("#hintBox"), b=$("#hintBtn"); if(!L||!L.hints||!box) return;
  box.innerHTML=L.hints.map((h,i)=>{ const k=HINT_ORDER[i], c=CREW[k]; const [txt,code]=Array.isArray(h)?h:[h,null]; return `<div class="hint">${catSVG(k,52)}<div><b>${c.name} <span class="role" style="margin-left:6px">${c.role}</span></b>${esc(txt)}${code?codeBlock(code):""}</div></div>`; }).join("");
  if(b){ b.disabled=true; b.textContent="The crew has nothing left to say"; } }

// RP gets its own chip, apart from the levels bar, so the bar can't be read as "RP so far" (user, Dec 16)
{ const dp=$("#devPill"); if(dp && !$("#rpChip")) dp.insertAdjacentHTML("beforebegin",`<span id="rpChip" class="pill" title="Research Points: everything you've earned so far, all days together"></span>`);
  document.head.insertAdjacentHTML("beforeend",`<style>#rpChip{color:#ffdc42;font-weight:800;border-color:#ffdc4255;white-space:nowrap}#rpChip.bump{animation:bump .6s}@media (max-width:720px){#rpChip{font-size:12px;padding:4px 9px}}</style>`);
  const rh=renderHeader; renderHeader=function(){ rh(); const c=$("#rpChip"); if(c) c.textContent=`⭐ ${S.xp||0} RP`; }; }
