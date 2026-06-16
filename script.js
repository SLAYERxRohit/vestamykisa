/* ═══════════════════════════════════════════════════════════
   VESTA — script.js
   All personalised text lives in the DATA section at the top.
   Search for "EDIT:" comments to find things to customise.
═══════════════════════════════════════════════════════════ */

"use strict";

/* ╔═══════════════════════════════════════════════════════╗
   ║  DATA — edit everything here                         ║
   ╚═══════════════════════════════════════════════════════╝ */

// EDIT: About-her cards
const ABOUT_HER = [
  { icon: "🌸", label: "Favourite colour",  value: "Pink & Yellow",        note: "Warm and soft — just like your energy." },
  { icon: "🌹", label: "Favourite flower",  value: "Roses",                note: "Good thing I built a whole garden." },
  { icon: "🍫", label: "Favourite chocolate", value: "Kinder & Baby Fox",  note: "Little treats for the sweetest person." },
  { icon: "🧋", label: "Favourite drink",   value: "Bubble Tea — Milky Way flavour", note: "I remember." },
  { icon: "🍑", label: "Favourite fruit",   value: "Nectarine",            note: "Soft, sweet, and a little unexpected." },
  { icon: "🎵", label: "Favourite songs",   value: "Kutmuziek • Trafik • Golden Brown • 505 • Human Nature", note: "Joost Klein, Arctic Monkeys, Michael Jackson — your taste is incredible." },
  { icon: "🎬", label: "Favourite anime",   value: "Kamisama Kiss • Horimiya • A Silent Voice • Terror in Resonance", note: "Romances and heartbreakers. Of course." },
  { icon: "📖", label: "Favourite manhwa",  value: "Secret Alliance",      note: "You have excellent taste." },
  { icon: "🦄", label: "Favourite cartoon", value: "My Little Pony",       note: "Rarity, Starlight Glimmer & Twilight — iconic trio, honestly." },
  { icon: "🏰", label: "Favourite Disney",  value: "Frozen",               note: "\"Let it go\" but you never let go of the things that matter." },
  { icon: "🧚", label: "Favourite Winx",    value: "Stella",               note: "The most glamorous one. Makes sense." },
  { icon: "🎨", label: "Your big project",  value: "Creating her own manga", note: "I am so genuinely proud of you for this. Cannot wait to read it." },
  { icon: "🐾", label: "Fur family",        value: "One dog, one cat",     note: "Your house is already a full-on cozy kingdom." },
  { icon: "📱", label: "TikTok star",       value: "11K followers • 7M viral video", note: "She would NOT give me the account though… said I'd stalk. Honestly fair." },
  { icon: "✂️", label: "Dream career",      value: "Hairdresser & apartment owner", note: "Independent. Ambitious. Her own boss. That is everything." },
  { icon: "🎮", label: "Secret talent",     value: "Roblox queen",         note: "She needs a Roblox buddy. I volunteer." },
  { icon: "💌", label: "Super power",       value: "Voice notes that make everything better", note: "Honestly, hearing your voice is one of the best parts of my day." },
  { icon: "✨", label: "Her name means",    value: "Goddess of the Sacred Flame", note: "Romans prayed to Vesta to keep the home fire burning. You are warmth itself." },
];

// EDIT: Timeline entries
const STORY = [
  {
    date: "The beginning",
    title: "I found you on Purp",
    text: "I saw your profile and thought: this person is genuinely cool. So I texted. A small, slightly nervous move that changed everything.",
  },
  {
    date: "The reel moment",
    title: "The reel I sent",
    text: "I shared a reel. You asked, 'How many girls did you forward this to?' I said just you. You didn't believe me — so I gave you my Instagram password. That was the moment things got real.",
  },
  {
    date: "The username era",
    title: "\"ilovemywife vesta\"",
    text: "After you went through my account and saw I was telling the truth, you changed the shared account username to that. I think about this more than is reasonable.",
  },
  {
    date: "When I started falling",
    title: "The first voice note",
    text: "You sent a voice note. I don't even remember what you said. I just remember thinking: I want to hear this voice for the rest of my life.",
  },
  {
    date: "The hard part",
    title: "When I was clumsy",
    text: "I forgot things. I was careless sometimes. I made you feel like you didn't matter, and that is the thing I regret the most. You always mattered. You were always the most important.",
  },
  {
    date: "Right now",
    title: "Why you became everything",
    text: "I love your honesty. Your creativity. The manga you're building. The way you know exactly what you deserve. I am already planning to visit you in Russia. I am already thinking about taking the surname Zima. That is how certain I am.",
  },
];

// EDIT: Notes / things unsaid
const NOTES = [
  { text: "I love the way you're building a whole world from scratch — your manga, your independence, your plans. You are not waiting for anyone to give you the life you want. You are building it." },
  { text: "I admire how you know your worth. Some people called you materialistic. They were wrong. You just knew what love was supposed to feel like, and you refused to settle for less." },
  { text: "You make ordinary conversations feel like the best part of the day. Even when we're just talking about bubble tea or Roblox, I am smiling the whole time." },
  { text: "One thing about you that always makes me smile: the fact that you made the account name 'ilovemywife vesta' and acted like it was nothing." },
  { text: "I love that you have a funny little sister. I love that you have a dog and a cat. I love that your house feels like a home just because you're in it." },
  { text: "I love when you send voice notes. Something about hearing your actual voice — it is a different kind of closeness." },
  { text: "You are going to be the most talented, most stylish hairdresser in the world. And you are going to have your own apartment. And it is going to be beautiful. Exactly like you." },
  { text: "I want to take you on creative dates. Movies. Long walks. Quiet nights. Loud adventures. I want to be there for all of it." },
  { text: "The future child we named Vestala Zima is going to be the luckiest kid alive — because she will grow up watching what real love looks like." },
  { text: "I am going to kiss you for straight ten hours when I finally see you in person. That is a promise, not a joke." },
];

// EDIT: Rose messages — one per rose, 12 total (easy to expand)
const ROSE_MESSAGES = [
  "Rose #1 — For the day I first texted you. Best decision I ever made. 🌹",
  "Rose #2 — For every voice note you've ever sent me. 🎙️",
  "Rose #3 — For 'ilovemywife vesta'. Iconic. Unforgettable. 🥹",
  "Rose #4 — For your manga. You are creating something real. I believe in it. ✏️",
  "Rose #5 — For your dream apartment. You will have it. I know you will. 🏠",
  "Rose #6 — For Kinder chocolates and milky way bubble tea. Small things that are very you. 🍫🧋",
  "Rose #7 — For every TikTok you never showed me. I am not judging. I am just proud. 📱",
  "Rose #8 — For the way you know exactly what you deserve. Don't ever lower that bar. ✨",
  "Rose #9 — For Human Nature by Michael Jackson — that song suits you more than you know. 🎵",
  "Rose #10 — For your dog. Your cat. Your sister. Everything that makes you, you. 🐾",
  "Rose #11 — For being honest with me even when it was hard. That takes courage. 💛",
  "Rose #12 — This one is for us. For what we are now and everything we are going to become. 🌹❤️",
];

/* ╔═══════════════════════════════════════════════════════╗
   ║  PETAL CANVAS                                        ║
   ╚═══════════════════════════════════════════════════════╝ */
(function initPetals() {
  const canvas = document.getElementById("petalCanvas");
  const ctx    = canvas.getContext("2d");
  let W, H, petals = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function randomPetal() {
    return {
      x:      Math.random() * W,
      y:      -20,
      size:   4 + Math.random() * 8,
      speedY: .4 + Math.random() * .9,
      speedX: (Math.random() - .5) * .6,
      rot:    Math.random() * Math.PI * 2,
      rotV:   (Math.random() - .5) * .04,
      opacity: .3 + Math.random() * .5,
      hue:    Math.random() < .7 ? 340 : 30, // rose or gold
    };
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;

    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
    g.addColorStop(0, `hsla(${p.hue},70%,80%,1)`);
    g.addColorStop(1, `hsla(${p.hue},70%,70%,0)`);
    ctx.fillStyle = g;

    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * .55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    if (petals.length < 55 && Math.random() < .18) petals.push(randomPetal());
    petals = petals.filter(p => p.y < H + 40);
    petals.forEach(p => {
      p.y   += p.speedY;
      p.x   += p.speedX + Math.sin(p.y * .015) * .3;
      p.rot += p.rotV;
      drawPetal(p);
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ╔═══════════════════════════════════════════════════════╗
   ║  OPENING → ENTER                                     ║
   ╚═══════════════════════════════════════════════════════╝ */
document.getElementById("enterBtn").addEventListener("click", function () {
  const opening = document.getElementById("opening");
  const main    = document.getElementById("mainExperience");

  opening.classList.add("fade-out");
  setTimeout(() => {
    opening.style.display = "none";
    main.classList.remove("hidden");
    initScrollReveal();
    window.scrollTo({ top: 0, behavior: "auto" });
  }, 1200);
});

/* ╔═══════════════════════════════════════════════════════╗
   ║  NAV BUTTONS                                         ║
   ╚═══════════════════════════════════════════════════════╝ */
document.querySelectorAll("#floatNav button").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

/* ╔═══════════════════════════════════════════════════════╗
   ║  BUILD CHAPTER 1 — ABOUT CARDS                       ║
   ╚═══════════════════════════════════════════════════════╝ */
(function buildAboutCards() {
  const grid = document.getElementById("aboutCards");
  ABOUT_HER.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "about-card reveal";
    card.style.transitionDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <span class="card-icon">${item.icon}</span>
      <div class="card-label">${item.label}</div>
      <div class="card-value">${item.value}</div>
      ${item.note ? `<div class="card-note">${item.note}</div>` : ""}
    `;
    grid.appendChild(card);
  });
})();

/* ╔═══════════════════════════════════════════════════════╗
   ║  BUILD CHAPTER 2 — TIMELINE                          ║
   ╚═══════════════════════════════════════════════════════╝ */
(function buildTimeline() {
  const tl = document.getElementById("storyTimeline");
  STORY.forEach((item, i) => {
    const div = document.createElement("div");
    div.className = "timeline-item reveal";
    div.style.transitionDelay = `${i * 0.12}s`;
    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-date">${item.date}</div>
      <div class="timeline-title">${item.title}</div>
      <div class="timeline-text">${item.text}</div>
    `;
    tl.appendChild(div);
  });
})();

/* ╔═══════════════════════════════════════════════════════╗
   ║  BUILD CHAPTER 3 — NOTES                             ║
   ╚═══════════════════════════════════════════════════════╝ */
(function buildNotes() {
  const grid = document.getElementById("notesGrid");
  NOTES.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "note-card reveal";
    card.style.transitionDelay = `${i * 0.09}s`;
    card.innerHTML = `
      <span class="note-opener" aria-hidden="true">"</span>
      <p class="note-text">${item.text}</p>
      <span class="note-heart">❤️</span>
    `;
    grid.appendChild(card);
  });
})();

/* ╔═══════════════════════════════════════════════════════╗
   ║  SCROLL REVEAL                                       ║
   ╚═══════════════════════════════════════════════════════╝ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // chapter headers also reveal
  document.querySelectorAll(".chapter-header").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

/* ╔═══════════════════════════════════════════════════════╗
   ║  CHAPTER 4 — ROSE GARDEN GAME                        ║
   ╚═══════════════════════════════════════════════════════╝ */
document.getElementById("startGameBtn").addEventListener("click", function () {
  this.style.display = "none";
  const wrapper = document.getElementById("gameWrapper");
  wrapper.classList.remove("hidden");
  startGame();
});

document.getElementById("continueBtn").addEventListener("click", function () {
  document.getElementById("finalLetter").scrollIntoView({ behavior: "smooth" });
});

function startGame() {
  const canvas  = document.getElementById("gameCanvas");
  const ctx     = canvas.getContext("2d");
  const counter = document.getElementById("roseCounter");
  const msgEl   = document.getElementById("roseMsg");
  const finale  = document.getElementById("bloomFinale");

  // ── Canvas sizing (responsive) ──
  const CELL = 48;
  const COLS = 14, ROWS = 10;
  canvas.width  = COLS * CELL;
  canvas.height = ROWS * CELL;
  canvas.style.maxWidth = "100%";

  // ── Player ──
  const player = { gx: 1, gy: 1, px: 0, py: 0, targetPx: 0, targetPy: 0, moving: false, dir: 0 };
  player.px = player.gx * CELL;
  player.py = player.gy * CELL;
  player.targetPx = player.px;
  player.targetPy = player.py;

  // ── Roses ── distribute them across grid
  const roses = ROSE_MESSAGES.map((msg, i) => {
    let gx, gy;
    // scatter roses in a pattern across the garden
    const positions = [
      [3,1],[7,1],[11,1],
      [2,4],[6,4],[10,4],[12,3],
      [1,7],[5,7],[9,7],[12,7],
      [6,8],
    ];
    [gx, gy] = positions[i % positions.length];
    return { gx, gy, px: gx * CELL, py: gy * CELL, msg, collected: false, bloom: 0 };
  });

  // ── Decorative trees / bushes (static obstacles) ──
  const obstacles = new Set();
  const decorTrees = [
    [0,0],[13,0],[0,9],[13,9],
    [4,2],[8,2],[4,6],[8,6],
    [2,5],[11,5],[6,0],[6,9],
  ];
  decorTrees.forEach(([x,y]) => obstacles.add(`${x},${y}`));

  // ── Collected count ──
  let collected = 0;
  let msgTimer  = 0;
  let gameOver  = false;

  // ── Input ──
  const keys = {};
  window.addEventListener("keydown",  e => { keys[e.key] = true;  });
  window.addEventListener("keyup",    e => { keys[e.key] = false; });

  // Mobile pad
  document.getElementById("padUp")   .addEventListener("pointerdown", () => keys["ArrowUp"]    = true);
  document.getElementById("padDown") .addEventListener("pointerdown", () => keys["ArrowDown"]  = true);
  document.getElementById("padLeft") .addEventListener("pointerdown", () => keys["ArrowLeft"]  = true);
  document.getElementById("padRight").addEventListener("pointerdown", () => keys["ArrowRight"] = true);
  ["padUp","padDown","padLeft","padRight"].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener("pointerup",    () => { keys["ArrowUp"]=keys["ArrowDown"]=keys["ArrowLeft"]=keys["ArrowRight"]=false; });
    el.addEventListener("pointerleave", () => { keys["ArrowUp"]=keys["ArrowDown"]=keys["ArrowLeft"]=keys["ArrowRight"]=false; });
  });

  let moveDelay = 0;

  // ── Path/grass colours ──
  const grassColors = ["#1a0a10","#1e0c13","#160809","#1c0b11"];
  const pathColor   = "#2a1220";

  // ── Particle system ──
  const particles = [];
  function spawnParticles(x, y) {
    for (let i = 0; i < 18; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      particles.push({
        x: x + CELL / 2, y: y + CELL / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1, decay: .025 + Math.random() * .025,
        size: 4 + Math.random() * 6,
        hue: Math.random() < .6 ? 340 : 30,
      });
    }
  }

  // ── Draw functions ──
  function drawGarden() {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const key = `${col},${row}`;
        ctx.fillStyle = obstacles.has(key)
          ? "#0d0408"
          : (col + row) % 2 === 0 ? grassColors[0] : grassColors[1];
        ctx.fillRect(col * CELL, row * CELL, CELL, CELL);

        // tree/bush
        if (obstacles.has(key)) {
          ctx.font = `${CELL * .72}px serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("🌿", col * CELL + CELL / 2, row * CELL + CELL / 2);
        }
      }
    }

    // subtle path glow
    ctx.save();
    ctx.fillStyle = pathColor;
    ctx.globalAlpha = .18;
    for (let r = 0; r < ROWS; r++) {
      ctx.fillRect(0, r * CELL + CELL * .35, COLS * CELL, CELL * .3);
    }
    ctx.restore();
  }

  function drawRoses() {
    roses.forEach(rose => {
      if (rose.collected) {
        // show sparkle in collected spot
        ctx.save();
        ctx.globalAlpha = .3 + .2 * Math.sin(Date.now() * .003);
        ctx.font = `${CELL * .5}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("✨", rose.px + CELL / 2, rose.py + CELL / 2);
        ctx.restore();
        return;
      }
      // bloom animation when nearby
      const dist = Math.hypot(player.px - rose.px, player.py - rose.py);
      const scale = dist < CELL * 2 ? 1 + .15 * Math.sin(Date.now() * .006) : 1;
      ctx.save();
      ctx.translate(rose.px + CELL / 2, rose.py + CELL / 2);
      ctx.scale(scale, scale);
      ctx.font = `${CELL * .72}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🌹", 0, 0);
      ctx.restore();

      // glow
      if (dist < CELL * 3) {
        ctx.save();
        const g = ctx.createRadialGradient(rose.px + CELL/2, rose.py + CELL/2, 0, rose.px + CELL/2, rose.py + CELL/2, CELL);
        g.addColorStop(0, `rgba(201,99,122,${.25 - dist / (CELL * 20)})`);
        g.addColorStop(1, "rgba(201,99,122,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(rose.px + CELL / 2, rose.py + CELL / 2, CELL, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });
  }

  function drawPlayer() {
    ctx.save();
    ctx.font = `${CELL * .82}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // shadow glow
    ctx.shadowColor = "rgba(212,168,83,.6)";
    ctx.shadowBlur  = 14;
    ctx.fillText("👧", player.px + CELL / 2, player.py + CELL / 2 - 2);
    ctx.restore();
  }

  function drawParticles() {
    particles.forEach((p, i) => {
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = `hsl(${p.hue},70%,70%)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      p.x   += p.vx;
      p.y   += p.vy;
      p.vy  += .05;
      p.life -= p.decay;
    });
    // remove dead
    for (let i = particles.length - 1; i >= 0; i--) {
      if (particles[i].life <= 0) particles.splice(i, 1);
    }
  }

  // ── Movement ──
  function tryMove(dx, dy) {
    const nx = player.gx + dx;
    const ny = player.gy + dy;
    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) return;
    if (obstacles.has(`${nx},${ny}`)) return;
    player.gx = nx;
    player.gy = ny;
    player.targetPx = nx * CELL;
    player.targetPy = ny * CELL;
    player.moving = true;
  }

  // ── Check collect ──
  function checkCollect() {
    roses.forEach(rose => {
      if (!rose.collected && rose.gx === player.gx && rose.gy === player.gy) {
        rose.collected = true;
        collected++;
        spawnParticles(rose.px, rose.py);
        counter.textContent = `🌹 ${collected} / ${roses.length}`;

        msgEl.textContent = rose.msg;
        msgTimer = 220;

        if (collected === roses.length) {
          setTimeout(showFinale, 1200);
        }
      }
    });
  }

  function showFinale() {
    gameOver = true;
    finale.classList.remove("hidden");
  }

  // ── Game loop ──
  let lastTime = 0;
  function loop(ts) {
    if (gameOver) return;
    requestAnimationFrame(loop);

    // smooth movement
    const SPEED = 6;
    if (player.px < player.targetPx) player.px = Math.min(player.px + SPEED, player.targetPx);
    if (player.px > player.targetPx) player.px = Math.max(player.px - SPEED, player.targetPx);
    if (player.py < player.targetPy) player.py = Math.min(player.py + SPEED, player.targetPy);
    if (player.py > player.targetPy) player.py = Math.max(player.py - SPEED, player.targetPy);

    const moving = player.px !== player.targetPx || player.py !== player.targetPy;

    // accept new input only when grid-aligned
    if (!moving) {
      if (moveDelay > 0) { moveDelay--; }
      else {
        let dx = 0, dy = 0;
        if (keys["ArrowUp"]    || keys["w"] || keys["W"]) dy = -1;
        if (keys["ArrowDown"]  || keys["s"] || keys["S"]) dy =  1;
        if (keys["ArrowLeft"]  || keys["a"] || keys["A"]) dx = -1;
        if (keys["ArrowRight"] || keys["d"] || keys["D"]) dx =  1;
        if (dx !== 0 || dy !== 0) { tryMove(dx, dy); moveDelay = 5; }
      }
      checkCollect();
    }

    if (msgTimer > 0) msgTimer--;
    if (msgTimer === 0) msgEl.textContent = "";

    // draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGarden();
    drawRoses();
    drawPlayer();
    drawParticles();
  }

  requestAnimationFrame(loop);
}

/* ╔═══════════════════════════════════════════════════════╗
   ║  FINAL LETTER — floating petal decorations           ║
   ╚═══════════════════════════════════════════════════════╝ */
(function addFinalePetals() {
  const container = document.querySelector(".finale-petals");
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("span");
    p.textContent = Math.random() < .7 ? "🌹" : "✨";
    p.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top:  ${Math.random() * 100}%;
      font-size: ${.5 + Math.random() * 1.2}rem;
      opacity: ${.08 + Math.random() * .18};
      pointer-events: none;
      animation: floatCard ${4 + Math.random() * 6}s ease-in-out ${Math.random() * 4}s infinite;
    `;
    container.appendChild(p);
  }
})();

/* ╔═══════════════════════════════════════════════════════╗
   ║  PARALLAX (light depth effect on chapter headers)    ║
   ╚═══════════════════════════════════════════════════════╝ */
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.querySelectorAll(".chapter-header").forEach((el, i) => {
    el.style.transform = `translateY(${scrollY * .025 * (i % 2 === 0 ? 1 : -1)}px)`;
  });
});
