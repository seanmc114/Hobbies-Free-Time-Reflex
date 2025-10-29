// Turbo: Q+ Edition — Perfect Round Celebration (confetti + banner + shake)
// Keeps all previous functionality from your last version: global tokens (cap 7, commit-on-finish),
// unlock ramp 200→…→40, Try Again, TTS/voice, identical UI/brand.
//
// Drop-in replacement for script.js

(() => {
  const $  = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  // ===================== CONFIG =====================
  const QUESTIONS_PER_ROUND = 10;
  const PENALTY_PER_WRONG   = 30;
  const BASE_THRESH = { 1:200, 2:180, 3:160, 4:140, 5:120, 6:100, 7:80, 8:60, 9:40 };

  // Global Spanish-read tokens (cap 7, commit-on-finish)
  const GLOBAL_CHEATS_MAX = 7;
  const GLOBAL_CHEATS_KEY = "tqplus:v3:globalCheats";

  // ===================== DATA (present-based for all tenses) =====================
  // GAME 4 — Hobbies & Free Time (Reflexive verbs + Connector: sin embargo)
// Direction: English -> Spanish
// Rules applied:
// - Only final ? is used in answers (no inverted ¿)
// - Accents required
// - Pronouns not required EXCEPT "usted" must appear when marked (formal)
// - Connector for Game 4 appears: "sin embargo"

const PRESENT = {
  1: [
    { en: "I like music", es: "Me gusta la música" },
    { en: "I like sport", es: "Me gusta el deporte" },
    { en: "I read books", es: "Leo libros" },
    { en: "I watch films", es: "Veo películas" },
    { en: "I play football", es: "Juego al fútbol" },
    { en: "I play the guitar", es: "Toco la guitarra" },
    { en: "I go to the park", es: "Voy al parque" },
    { en: "I listen to music", es: "Escucho música" },
    { en: "I cook at home", es: "Cocino en casa" },
    { en: "My hobby is reading", es: "Mi afición es leer" }
  ],
  2: [
    { en: "I like the cinema", es: "Me gusta el cine" },
    { en: "I like swimming", es: "Me gusta la natación" },
    { en: "I do not like horror films", es: "No me gustan las películas de terror" },
    { en: "I draw and paint", es: "Dibujo y pinto" },
    { en: "I go for a walk", es: "Doy un paseo" },
    { en: "Do you like reading?", es: "Te gusta leer?" },
    { en: "Do you play an instrument?", es: "Tocas un instrumento?" },
    { en: "Do you like sport? (formal)", es: "Practica usted deporte?" },
    { en: "My friend Ana dances", es: "Mi amiga Ana baila" },
    { en: "Juan plays chess", es: "Juan juega al ajedrez" }
  ],
  3: [
    { en: "I relax at home", es: "Me relajo en casa" },
    { en: "I get bored sometimes", es: "Me aburro a veces" },
    { en: "I enjoy quiet music", es: "Disfruto la música tranquila" },
    { en: "I like football, however I prefer basketball", es: "Me gusta el fútbol, sin embargo prefiero el baloncesto" },
    { en: "I do not watch TV at night", es: "No veo la televisión por la noche" },
    { en: "Do you relax with music?", es: "Te relajas con la música?" },
    { en: "Do you rest on Sundays? (formal)", es: "Descansa usted los domingos?" },
    { en: "My friends and I play cards", es: "Mis amigos y yo jugamos a las cartas" },
    { en: "I go out for coffee", es: "Salgo a tomar un café" },
    { en: "I prefer simple plans", es: "Prefiero planes sencillos" }
  ],
  4: [
    { en: "I train at the gym", es: "Me entreno en el gimnasio" },
    { en: "I have fun with my friends", es: "Me divierto con mis amigos" },
    { en: "I rest after school", es: "Me descanso después del colegio" },
    { en: "I read in the library, however I study at home", es: "Leo en la biblioteca, sin embargo estudio en casa" },
    { en: "I do not waste time", es: "No pierdo el tiempo" },
    { en: "Do you get bored easily?", es: "Te aburres fácilmente?" },
    { en: "Do you relax with a book? (formal)", es: "Se relaja usted con un libro?" },
    { en: "María skates in the park", es: "María patina en el parque" },
    { en: "Pablo plays the piano", es: "Pablo toca el piano" },
    { en: "I enjoy cooking simple meals", es: "Disfruto cocinar comidas sencillas" }
  ],
  5: [
    { en: "I get up early to go running", es: "Me levanto temprano para salir a correr" },
    { en: "I meet friends to play basketball", es: "Quedo con amigos para jugar al baloncesto" },
    { en: "I do not go out during exams", es: "No salgo durante los exámenes" },
    { en: "I relax with a film, however I prefer reading", es: "Me relajo con una película, sin embargo prefiero leer" },
    { en: "I learn new recipes", es: "Aprendo recetas nuevas" },
    { en: "Do you get nervous in competitions?", es: "Te pones nervioso en las competiciones?" },
    { en: "Do you train every day? (formal)", es: "Se entrena usted cada día?" },
    { en: "My friends play volleyball", es: "Mis amigos juegan al voleibol" },
    { en: "I take photos in my free time", es: "Saco fotos en mi tiempo libre" },
    { en: "I go cycling in the morning", es: "Voy en bici por la mañana" }
  ],
  6: [
    { en: "I stretch before sport", es: "Me estiro antes del deporte" },
    { en: "I get tired after training", es: "Me canso después del entrenamiento" },
    { en: "I calm down with classical music", es: "Me calmo con música clásica" },
    { en: "I like team sports, however I also walk alone", es: "Me gustan los deportes de equipo, sin embargo también camino solo" },
    { en: "I do not eat junk food after the gym", es: "No como comida basura después del gimnasio" },
    { en: "Do you have fun at the weekend?", es: "Te diviertes el fin de semana?" },
    { en: "Do you rest enough? (formal)", es: "Descansa usted lo suficiente?" },
    { en: "Ana plays the violin", es: "Ana toca el violín" },
    { en: "We play board games", es: "Jugamos a juegos de mesa" },
    { en: "I practise reading every day", es: "Practico la lectura cada día" }
  ],
  7: [
    { en: "I concentrate when I read", es: "Me concentro cuando leo" },
    { en: "I disconnect with a walk", es: "Me desconecto con un paseo" },
    { en: "I sign up for a sports club", es: "Me apunto a un club deportivo" },
    { en: "I prefer the cinema, however tickets are expensive", es: "Prefiero el cine, sin embargo las entradas son caras" },
    { en: "I do not go out late on school nights", es: "No salgo tarde entre semana" },
    { en: "Do you get stressed before a match?", es: "Te estresas antes de un partido?" },
    { en: "Do you relax with yoga? (formal)", es: "Se relaja usted con el yoga?" },
    { en: "We go hiking in the mountains", es: "Hacemos senderismo en la montaña" },
    { en: "I improve with practice", es: "Mejoro con la práctica" },
    { en: "I enjoy simple plans", es: "Disfruto planes sencillos" }
  ],
  8: [
    { en: "I organise my free time", es: "Organizo mi tiempo libre" },
    { en: "I stay at home to rest", es: "Me quedo en casa para descansar" },
    { en: "I sign up for dance classes", es: "Me apunto a clases de baile" },
    { en: "I cook, however I prefer eating out sometimes", es: "Cocino, sin embargo prefiero comer fuera a veces" },
    { en: "I do not spend all day on screens", es: "No paso todo el día en pantallas" },
    { en: "Do you get bored at the cinema?", es: "Te aburres en el cine?" },
    { en: "Do you train at the gym? (formal)", es: "Se entrena usted en el gimnasio?" },
    { en: "María and Juan play tennis", es: "María y Juan juegan al tenis" },
    { en: "I learn new songs on the guitar", es: "Aprendo canciones nuevas en la guitarra" },
    { en: "I relax with a hot chocolate", es: "Me relajo con un chocolate caliente" }
  ],
  9: [
    { en: "I focus on balance in my free time", es: "Me centro en el equilibrio en mi tiempo libre" },
    { en: "I rest to recover energy", es: "Descanso para recuperar energía" },
    { en: "I train three times a week", es: "Me entreno tres veces a la semana" },
    { en: "I like reading, however I also write stories", es: "Me gusta leer, sin embargo también escribo cuentos" },
    { en: "I do not cancel plans at the last minute", es: "No cancelo planes a última hora" },
    { en: "Do you disconnect with nature?", es: "Te desconectas con la naturaleza?" },
    { en: "Do you concentrate with instrumental music? (formal)", es: "Se concentra usted con música instrumental?" },
    { en: "We go to the swimming pool", es: "Vamos a la piscina" },
    { en: "I prepare healthy snacks", es: "Preparo tentempiés saludables" },
    { en: "I enjoy time with friends", es: "Disfruto el tiempo con amigos" }
  ],
  10: [
    { en: "I manage my free time well", es: "Gestiono bien mi tiempo libre" },
    { en: "I relax with reading every night", es: "Me relajo con la lectura cada noche" },
    { en: "I sign up for new challenges", es: "Me apunto a nuevos retos" },
    { en: "I prefer quality plans, however I stay flexible", es: "Prefiero planes de calidad, sin embargo me mantengo flexible" },
    { en: "I do not forget to rest", es: "No olvido descansar" },
    { en: "Do you enjoy concerts?", es: "Disfrutas los conciertos?" },
    { en: "Do you rest on Saturdays? (formal)", es: "Descansa usted los sábados?" },
    { en: "We practise sport together", es: "Practicamos deporte juntos" },
    { en: "I improve little by little", es: "Mejoro poco a poco" },
    { en: "I enjoy a simple life", es: "Disfruto una vida sencilla" }
  ]
};

const deepCopy = obj => JSON.parse(JSON.stringify(obj));
const DATASETS = { Present: PRESENT, Past: deepCopy(PRESENT), Future: deepCopy(PRESENT) };

  // ===================== Global cheats =====================
  const clampCheats = n => Math.max(0, Math.min(GLOBAL_CHEATS_MAX, n|0));
  function getGlobalCheats(){
    const v = localStorage.getItem(GLOBAL_CHEATS_KEY);
    if (v == null) { localStorage.setItem(GLOBAL_CHEATS_KEY, String(GLOBAL_CHEATS_MAX)); return GLOBAL_CHEATS_MAX; }
    const n = parseInt(v,10);
    return Number.isFinite(n) ? clampCheats(n) : GLOBAL_CHEATS_MAX;
  }
  function setGlobalCheats(n){ localStorage.setItem(GLOBAL_CHEATS_KEY, String(clampCheats(n))); }

 // ===================== Compare =====================
const norm = s => (s || "").trim();
const endsWithQM = s => norm(s).endsWith("?");

// Accents REQUIRED; ñ ≡ n; CAPITALS IGNORED; ignore leading '¿' and a final '.' or '?'
function coreKeepAccents(s) {
  let t = norm(s);
  if (t.startsWith("¿")) t = t.slice(1);            // ignore opening ¿ if typed
  if (t.endsWith("?") || t.endsWith(".")) t = t.slice(0, -1); // ignore trailing ? or .
  t = t.replace(/ñ/gi, "n");                        // treat ñ as n
  t = t.toLowerCase();                              // ignore capitals
  return t.replace(/\s+/g, " ");                    // collapse spaces
}

// Require '?' ONLY if the EXPECTED Spanish is a question
function cmpAnswer(user, expected) {
  const expIsQ = endsWithQM(expected);
  if (expIsQ && !endsWithQM(user)) return false;    // enforce ? only for questions
  return coreKeepAccents(user) === coreKeepAccents(expected);
}

  // ===================== Best/unlocks (per tense) =====================
  const STORAGE_PREFIX = "tqplus:v3";
  const bestKey = (tense, lvl) => `${STORAGE_PREFIX}:best:${tense}:${lvl}`;
  function getBest(tense, lvl){ const v = localStorage.getItem(bestKey(tense,lvl)); const n = v==null?null:parseInt(v,10); return Number.isFinite(n)?n:null; }
  function saveBest(tense, lvl, score){ const prev = getBest(tense,lvl); if (prev==null || score<prev) localStorage.setItem(bestKey(tense,lvl), String(score)); }
  function isUnlocked(tense, lvl){ if (lvl===1) return true; const need = BASE_THRESH[lvl-1]; const prev = getBest(tense,lvl-1); return prev!=null && (need==null || prev<=need); }

  // ===================== Helpers =====================
  function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; }
  function speak(text, lang="es-ES"){ try{ if(!("speechSynthesis" in window)) return; const u=new SpeechSynthesisUtterance(text); u.lang=lang; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);}catch{} }
  let rec=null, recActive=false;
  function ensureRecognizer(){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return null; if(!rec){ rec=new SR(); rec.lang="es-ES"; rec.interimResults=false; rec.maxAlternatives=1; } return rec; }
  function startDictationFor(input,onStatus){
    const r=ensureRecognizer(); if(!r){onStatus&&onStatus(false);return;}
    if(recActive){try{r.stop();}catch{} recActive=false; onStatus&&onStatus(false);}
    try{
      r.onresult=e=>{ const txt=(e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||""; const v=txt.trim(); input.value = v.endsWith("?")?v:(v+"?"); input.dispatchEvent(new Event("input",{bubbles:true})); };
      r.onend=()=>{recActive=false; onStatus&&onStatus(false);};
      recActive=true; onStatus&&onStatus(true); r.start();
    }catch{ onStatus&&onStatus(false); }
  }
  function miniBtn(text,title){ const b=document.createElement("button"); b.type="button"; b.textContent=text; b.title=title; b.setAttribute("aria-label",title);
    Object.assign(b.style,{fontSize:"0.85rem",lineHeight:"1",padding:"4px 8px",marginLeft:"6px",border:"1px solid #ddd",borderRadius:"8px",background:"#fff",cursor:"pointer",verticalAlign:"middle"}); return b; }

  // ===================== Celebration Styles & Helpers =====================
  function injectCelebrationCSS(){
    if (document.getElementById("tqplus-anim-style")) return;
    const css = `
    @keyframes tq-burst { 0%{transform:translateY(0) rotate(0)} 100%{transform:translateY(100vh) rotate(720deg); opacity:0} }
    @keyframes tq-pop { 0%{transform:scale(0.6); opacity:0} 25%{transform:scale(1.05); opacity:1} 60%{transform:scale(1)} 100%{opacity:0} }
    @keyframes tq-shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
    .tq-celebrate-overlay{ position:fixed; inset:0; z-index:9999; pointer-events:none; }
    .tq-confetti{ position:absolute; width:8px; height:14px; border-radius:2px; opacity:0.95; will-change:transform,opacity; animation:tq-burst 1600ms ease-out forwards; }
    .tq-perfect-banner{ position:fixed; left:50%; top:16%; transform:translateX(-50%); padding:10px 18px; border-radius:12px; font-weight:900; font-size:28px; letter-spacing:1px;
      color:#fff; background:linear-gradient(90deg,#ff2d55,#ff9f0a); box-shadow:0 10px 30px rgba(0,0,0,0.25); animation:tq-pop 1800ms ease-out forwards; text-shadow:0 1px 2px rgba(0,0,0,0.35); }
    .tq-shake{ animation:tq-shake 650ms ease-in-out; }
    `;
    const s=document.createElement("style"); s.id="tqplus-anim-style"; s.textContent=css; document.head.appendChild(s);
  }

  function showPerfectCelebration(){
    injectCelebrationCSS();
    // overlay
    const overlay = document.createElement("div");
    overlay.className = "tq-celebrate-overlay";
    document.body.appendChild(overlay);

    // make 120 confetti bits across width
    const COLORS = ["#ff2d55","#ff9f0a","#ffd60a","#34c759","#0a84ff","#bf5af2","#ff375f"];
    const W = window.innerWidth;
    for (let i=0; i<120; i++){
      const c = document.createElement("div");
      c.className = "tq-confetti";
      const size = 6 + Math.random()*8;
      c.style.width  = `${size}px`;
      c.style.height = `${size*1.4}px`;
      c.style.left   = `${Math.random()*W}px`;
      c.style.top    = `${-20 - Math.random()*120}px`;
      c.style.background = COLORS[i % COLORS.length];
      c.style.animationDelay = `${Math.random()*200}ms`;
      c.style.transform = `rotate(${Math.random()*360}deg)`;
      overlay.appendChild(c);
    }

    // banner
    const banner = document.createElement("div");
    banner.className = "tq-perfect-banner";
    banner.textContent = "PERFECT!";
    document.body.appendChild(banner);

    // cleanup after 2.2s
    setTimeout(()=>{ overlay.remove(); banner.remove(); }, 2200);
  }

  // ===================== UI flow =====================
  let CURRENT_TENSE = "Present";
  let quiz = [], currentLevel = null, t0=0, timerId=null, submitted=false;

  // attempt-local token tracking (commit on finish)
  let cheatsUsedThisRound = 0;
  let globalSnapshotAtStart = 0;
  const attemptRemaining = () => Math.max(0, globalSnapshotAtStart - cheatsUsedThisRound);

  function updateESButtonsState(container){
    const left = attemptRemaining();
    const esBtns = Array.from(container.querySelectorAll('button[data-role="es-tts"]'));
    esBtns.forEach(btn=>{
      const active = left>0;
      btn.disabled = !active;
      btn.style.opacity = active ? "1" : "0.5";
      btn.style.cursor  = active ? "pointer" : "not-allowed";
      btn.title = active ? `Read Spanish target (uses 1; attempt left: ${left})` : "No Spanish reads left for this attempt";
    });
  }

  function startTimer(){
    t0 = Date.now();
    clearInterval(timerId);
    timerId = setInterval(()=>{ const t=Math.floor((Date.now()-t0)/1000); const el=$("#timer"); if(el) el.textContent=`Time: ${t}s`; },200);
  }
  function stopTimer(){ clearInterval(timerId); timerId=null; return Math.floor((Date.now()-t0)/1000); }

  function renderLevels(){
    const host = $("#level-list"); if(!host) return;
    host.innerHTML = "";
    const ds = DATASETS[CURRENT_TENSE] || {};
    const available = Object.keys(ds).map(n=>parseInt(n,10)).filter(Number.isFinite).sort((a,b)=>a-b);
    available.forEach(i=>{
      const unlocked = isUnlocked(CURRENT_TENSE,i);
      const best = getBest(CURRENT_TENSE,i);
      const btn = document.createElement("button");
      btn.className="level-btn"; btn.disabled=!unlocked;
      btn.textContent = unlocked?`Level ${i}`:`🔒 Level ${i}`;
      if (unlocked && best!=null){
        const span=document.createElement("span"); span.className="best"; span.textContent=` (Best Score: ${best}s)`; btn.appendChild(span);
      }
      if (unlocked) btn.onclick=()=>startLevel(i);
      host.appendChild(btn);
    });
    host.style.display="flex"; const gm=$("#game"); if(gm) gm.style.display="none";
  }

  function startLevel(level){
    currentLevel = level; submitted=false; cheatsUsedThisRound=0; globalSnapshotAtStart=getGlobalCheats();
    const lv=$("#level-list"); if(lv) lv.style.display="none";
    const res=$("#results"); if(res) res.innerHTML="";
    const gm=$("#game"); if(gm) gm.style.display="block";

    const pool=(DATASETS[CURRENT_TENSE]?.[level])||[];
    const sample=Math.min(QUESTIONS_PER_ROUND,pool.length);
    quiz = shuffle(pool).slice(0,sample).map(it=>({prompt:it.en, answer:it.es, user:""}));

    renderQuiz(); startTimer();
  }

  function renderQuiz(){
    const qwrap=$("#questions"); if(!qwrap) return; qwrap.innerHTML="";
    quiz.forEach((q,i)=>{
      const row=document.createElement("div"); row.className="q";

      const p=document.createElement("div"); p.className="prompt"; p.textContent=`${i+1}. ${q.prompt}`;
      const controls=document.createElement("span");
      Object.assign(controls.style,{display:"inline-block",marginLeft:"6px",verticalAlign:"middle"});

      const enBtn=miniBtn("🔈 EN","Read English prompt"); enBtn.onclick=()=>speak(q.prompt,"en-GB");
      const esBtn=miniBtn("🔊 ES","Read Spanish target (uses 1 this attempt)"); esBtn.setAttribute("data-role","es-tts");
      esBtn.onclick=()=>{ if (attemptRemaining()<=0){ updateESButtonsState(qwrap); return; } speak(q.answer,"es-ES"); cheatsUsedThisRound+=1; updateESButtonsState(qwrap); };
      const micBtn=miniBtn("🎤","Dictate into this answer"); micBtn.onclick=()=>{ startDictationFor(input,(on)=>{ micBtn.style.borderColor=on?"#f39c12":"#ddd"; micBtn.style.boxShadow=on?"0 0 0 2px rgba(243,156,18,0.25)":"none"; }); };

      controls.appendChild(enBtn); controls.appendChild(esBtn); controls.appendChild(micBtn); p.appendChild(controls);

      const input=document.createElement("input"); input.type="text"; input.placeholder="Type the Spanish here (must end with ?)";
      input.oninput=e=>{ quiz[i].user=e.target.value; };
      input.addEventListener("keydown",(e)=>{ if(e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey){ if(e.code==="KeyR"){e.preventDefault();enBtn.click();} else if(e.code==="KeyS"){e.preventDefault();esBtn.click();} else if(e.code==="KeyM"){e.preventDefault();micBtn.click();} }});

      row.appendChild(p); row.appendChild(input); qwrap.appendChild(row);
    });
    updateESButtonsState(qwrap);

    const submit=$("#submit"); if(submit){ submit.disabled=false; submit.textContent="Finish & Check"; submit.onclick=finishAndCheck; }
    const back=$("#back-button"); if(back){ back.style.display="inline-block"; back.onclick=backToLevels; }
  }

  function finishAndCheck(){
    if (submitted) return; submitted=true;

    const elapsed=stopTimer();
    const inputs=$$("#questions input"); inputs.forEach((inp,i)=>{ quiz[i].user=inp.value; });

    let correct=0, wrong=0;
    quiz.forEach((q,i)=>{ const ok=cmpAnswer(q.user,q.answer); if(ok) correct++; else wrong++; inputs[i].classList.remove("good","bad"); inputs[i].classList.add(ok?"good":"bad"); inputs[i].readOnly=true; inputs[i].disabled=true; });

    const penalties = wrong*PENALTY_PER_WRONG;
    const finalScore = elapsed + penalties;

    const submit=$("#submit"); if(submit){ submit.disabled=true; submit.textContent="Checked"; }

    // Unlock message
    let unlockMsg="";
    if (currentLevel<10){
      const need=BASE_THRESH[currentLevel];
      if (typeof need==="number"){
        if (finalScore<=need) unlockMsg=`🎉 Next level unlocked! (Needed ≤ ${need}s)`;
        else unlockMsg=`🔓 Need ${finalScore-need}s less to unlock Level ${currentLevel+1} (Target ≤ ${need}s).`;
      }
    } else unlockMsg="🏁 Final level — great work!";

    // ===== Commit global tokens now =====
    const before = getGlobalCheats();
    let after = clampCheats(globalSnapshotAtStart - cheatsUsedThisRound);
    const perfect = (correct===quiz.length);
    if (perfect && after<GLOBAL_CHEATS_MAX) after = clampCheats(after+1);
    setGlobalCheats(after);

    // Results UI
    const results=$("#results"); if(!results) return;
    const summary=document.createElement("div"); summary.className="result-summary";
    summary.innerHTML =
      `<div class="line" style="font-size:1.35rem; font-weight:800;">🏁 FINAL SCORE: ${finalScore}s</div>
       <div class="line">⏱️ Time: <strong>${elapsed}s</strong></div>
       <div class="line">➕ Penalties: <strong>${wrong} × ${PENALTY_PER_WRONG}s = ${penalties}s</strong></div>
       <div class="line">✅ Correct: <strong>${correct}/${quiz.length}</strong></div>
       <div class="line" style="margin-top:8px;"><strong>${unlockMsg}</strong></div>
       <div class="line" style="margin-top:8px;">🎧 Spanish reads used this round: <strong>${cheatsUsedThisRound}</strong> &nbsp;|&nbsp; Global after commit: <strong>${after}/${GLOBAL_CHEATS_MAX}</strong></div>`;

    // Celebrate on perfect
    if (perfect){
      showPerfectCelebration();
      // subtle shake on the summary box so it "feels" like a win
      summary.classList.add("tq-shake");
      const bonusNote = document.createElement("div");
      bonusNote.className = "line";
      bonusNote.style.marginTop = "6px";
      bonusNote.innerHTML = (after>before)
        ? `⭐ Perfect round! Spanish-read tokens: ${before} → ${after} (max ${GLOBAL_CHEATS_MAX}).`
        : `⭐ Perfect round! (Spanish-read tokens already at max ${GLOBAL_CHEATS_MAX}).`;
      summary.appendChild(bonusNote);
    }

    const ul=document.createElement("ul");
    quiz.forEach(q=>{
      const li=document.createElement("li"); const ok=cmpAnswer(q.user,q.answer);
      li.className=ok?"correct":"incorrect";
      li.innerHTML = `${q.prompt} — <strong>${q.answer}</strong>` + (ok?"":` &nbsp;❌&nbsp;(you: “${q.user||""}”)`);
      ul.appendChild(li);
    });

    const again=document.createElement("button");
    again.className="try-again"; again.textContent="Try Again"; again.onclick=()=>startLevel(currentLevel);

    results.innerHTML=""; results.appendChild(summary); results.appendChild(ul); results.appendChild(again);

    saveBest(CURRENT_TENSE,currentLevel,finalScore);
    summary.scrollIntoView({behavior:"smooth",block:"start"});
  }

  function backToLevels(){ stopTimer(); const gm=$("#game"); if(gm) gm.style.display="none"; renderLevels(); }

  // ===================== Init =====================
  document.addEventListener("DOMContentLoaded", ()=>{
    // init global cheats
    setGlobalCheats(getGlobalCheats());

    // tense switching (present-based datasets across all)
    $$("#tense-buttons .tense-button").forEach(btn=>{
      btn.addEventListener("click", e=>{
        e.preventDefault();
        const t = btn.dataset.tense || btn.textContent.trim();
        if (!DATASETS[t]) return;
        $$("#tense-buttons .tense-button").forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        CURRENT_TENSE = t;
        backToLevels();
      });
    });

    // default active
    const presentBtn = $(`#tense-buttons .tense-button[data-tense="Present"]`) || $$("#tense-buttons .tense-button")[0];
    if (presentBtn) presentBtn.classList.add("active");

    renderLevels();
  });
})();
