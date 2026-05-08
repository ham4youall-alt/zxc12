/* ============================================================
   BIRTHDAY PROJECT — script.js
   All scene logic, typewriter, fireworks, confetti, transitions
============================================================ */

// ─── Utility ────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ─── Music ──────────────────────────────────────────────────
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  const audio = $('bg-music');
  if (!audio) return;
  audio.volume = 0;
  audio.play().catch(() => {}); // silently fail if blocked
  // Fade in to 0.5 over 2s
  let vol = 0;
  const step = () => {
    vol = Math.min(vol + 0.01, 0.5);
    audio.volume = vol;
    if (vol < 0.5) setTimeout(step, 40);
  };
  setTimeout(step, 100);
}

// ─── Scene State ────────────────────────────────────────────
let currentScene = 1;
const totalScenes = 11;

function goToScene(n) {
  const prev = document.querySelector('.scene.active');
  if (prev) prev.classList.remove('active');
  currentScene = n;
  const next = document.querySelector(`#scene-${n}`);
  next.classList.add('active');
  onSceneEnter(n);
}

// ─── Scene Entry Handlers ───────────────────────────────────
function onSceneEnter(n) {
  switch (n) {
    case 1:  initScene1(); break;
    case 2:  initScene2(); break;
    case 3:  initScene3(); break;
    case 4:  initScene4(); break;
    case 5:  initScene5(); break;
    case 6:  initScene6(); break;
    case 7:  initScene7(); break;
    case 8:  initScene8(); break;
    case 9:  initScene9(); break;
    case 10: initScene10(); break;
    case 11: initScene11(); break;
  }
}

// ─── Typewriter ─────────────────────────────────────────────
async function typewrite(el, text, speed = 55) {
  el.textContent = '';
  for (const ch of text) {
    el.textContent += ch;
    await sleep(speed);
  }
}

function showBtn(btn, delay = 300) {
  setTimeout(() => {
    btn.classList.remove('hidden');
    btn.classList.add('fade-in');
  }, delay);
}

// ─── SCENE 1 ─────────────────────────────────────────────────
async function initScene1() {
  const el = $('tw-1');
  const btn = $('btn-1');
  btn.classList.add('hidden');
  await sleep(400);
  await typewrite(el, 'There is a secret message for you...', 60);
  showBtn(btn);
}

$('btn-1').addEventListener('click', () => { startMusic(); goToScene(2); });

// ─── SCENE 2 (Dinosaur — auto-advance) ───────────────────────
function initScene2() {
  setTimeout(() => goToScene(3), 3200);
}

// ─── SCENE 3 ─────────────────────────────────────────────────
async function initScene3() {
  const el = $('tw-3');
  const btn = $('btn-3');
  btn.classList.add('hidden');
  await sleep(300);
  await typewrite(el, "Ssst... there might be something waiting for you...", 55);
  showBtn(btn);
}

$('btn-3').addEventListener('click', () => goToScene(4));

// ─── SCENE 4 (Fox — auto-advance) ────────────────────────────
function initScene4() {
  setTimeout(() => goToScene(5), 3200);
}

// ─── SCENE 5 (Gift) ──────────────────────────────────────────
async function initScene5() {
  const tw = $('tw-5');
  const btn = $('btn-5');
  const openMsg = $('opening-text');
  btn.classList.add('hidden');
  openMsg.classList.add('hidden');

  // Reset gift state
  const lid = $('gift-lid');
  const box = $('gift-box');
  const glow = $('gift-glow');
  lid.classList.remove('open');
  box.classList.remove('shaking', 'bounce');
  glow.classList.add('hidden');
  $('confetti-container').innerHTML = '';

  await sleep(300);
  await typewrite(tw, 'You Have a GIFT!', 65);
  showBtn(btn);
}

$('btn-5').addEventListener('click', async () => {
  const btn = $('btn-5');
  const openMsg = $('opening-text');
  const lid = $('gift-lid');
  const box = $('gift-box');
  const glow = $('gift-glow');

  btn.classList.add('hidden');

  // Show opening text
  openMsg.classList.remove('hidden');

  // Shake
  await sleep(200);
  box.classList.add('shaking');
  await sleep(600);
  box.classList.remove('shaking');

  // Open lid
  await sleep(300);
  lid.classList.add('open');

  // Glow
  await sleep(500);
  glow.classList.remove('hidden');

  // Confetti
  spawnConfetti('confetti-container', 40);

  // Bounce
  await sleep(400);
  box.classList.add('bounce');

  await sleep(1800);
  goToScene(6);
});

function spawnConfetti(containerId, count) {
  const container = $(containerId);
  const colors = ['#ff6ec7', '#ffe680', '#80e8ff', '#b3ff80', '#c87cff', '#ff8c80'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.left = (20 + Math.random() * 60) + '%';
    el.style.top = '0%';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.width  = (6 + Math.random() * 8) + 'px';
    el.style.height = (6 + Math.random() * 8) + 'px';
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    el.style.animationDelay    = (Math.random() * 0.5) + 's';
    el.style.animationDuration = (1.2 + Math.random() * 1) + 's';
    container.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// ─── SCENE 6 (Cinnamoroll Birthday) ──────────────────────────
let fw6Anim = null;

function initScene6() {
  const canvas = $('fw-canvas-6');
  const stage  = document.querySelector('.stage');
  canvas.width  = stage.clientWidth;
  canvas.height = stage.clientHeight;

  if (fw6Anim) cancelAnimationFrame(fw6Anim);
  fw6Anim = startFireworks(canvas, 6);

  const tw  = $('tw-6');
  const btn = $('btn-6');
  btn.classList.add('hidden');

  setTimeout(async () => {
    await typewrite(tw, 'happy 20th birthday, Najla hanan yufelly! ', 55);
    // Extra 2.5s delay after typewriter finishes before showing button
    await sleep(2500);
    showBtn(btn);
  }, 600);
}

$('btn-6').addEventListener('click', () => {
  if (fw6Anim) { cancelAnimationFrame(fw6Anim); fw6Anim = null; }
  goToScene(7);
});

// ─── SCENE 7 (Snoopy Walk) ───────────────────────────────────
let scene7Running = false;

function initScene7() {
  if (scene7Running) return;
  scene7Running = true;

  const snoopy = $('snoopy-img');
  const tw = $('tw-7');

  // Hard-reset text and visibility
  tw.textContent = '';
  tw.classList.add('hidden');

  // Reset snoopy position instantly (no transition)
  snoopy.style.transition = 'none';
  snoopy.style.left = '-140px';

  // Force reflow so the reset actually applies before we set the transition
  void snoopy.offsetWidth;

  setTimeout(() => {
    snoopy.style.transition = 'left 3.4s linear';
    snoopy.style.left = 'calc(100% + 30px)';

    // Show text mid-walk — one single call, no repeat
    setTimeout(async () => {
      tw.classList.remove('hidden');
      await typewrite(tw, "huh? what's this? looks like snoopy has a message!", 50);
      await sleep(1200);
      scene7Running = false;
      goToScene(8);
    }, 1500);
  }, 80);
}

// ─── SCENE 8 — Escaping Button ───────────────────────────────
let naughtyAttempts = 0;

async function initScene8() {
  const el  = $('tw-8');
  const btn = $('btn-8');

  // Full reset — clear any inline position styles from previous run
  naughtyAttempts = 0;
  btn.style.left      = '';
  btn.style.top       = '';
  btn.style.bottom    = '';
  btn.style.transform = '';
  btn.classList.add('hidden');

  await sleep(300);
  await typewrite(el, "hmm.... it seems like you have a gift again \uD83D\uDC40", 58);

  // Fade in at default CSS position (centered via CSS)
  btn.classList.remove('hidden');
  btn.classList.add('fade-in');
}

$('btn-8').addEventListener('click', () => {
  const btn   = $('btn-8');
  const scene = document.querySelector('#scene-8'); // same dimensions as stage

  // After enough escapes — surrender, advance
  if (naughtyAttempts >= 4) {
    goToScene(9);
    return;
  }

  naughtyAttempts++;

  // Remove fade-in class so it doesn't replay during movement
  btn.classList.remove('fade-in');

  const sw  = scene.clientWidth;
  const sh  = scene.clientHeight;
  const bw  = btn.offsetWidth  || 130;
  const bh  = btn.offsetHeight || 44;
  const pad = 20;

  // Pick a random spot safely inside the scene bounds
  const newLeft = pad + Math.random() * (sw - bw - pad * 2);
  const newTop  = pad + Math.random() * (sh - bh - pad * 2);

  // Switch from CSS bottom/transform centering to explicit top+left
  btn.style.bottom    = 'auto';
  btn.style.transform = 'none';
  btn.style.left      = newLeft + 'px';
  btn.style.top       = newTop  + 'px';
});

// ─── SCENE 9 (Kuromi) ────────────────────────────────────────
let fw9Anim = null;

function initScene9() {
  const canvas = $('fw-canvas-9');
  const stage  = document.querySelector('.stage');
  canvas.width  = stage.clientWidth;
  canvas.height = stage.clientHeight;

  if (fw9Anim) cancelAnimationFrame(fw9Anim);
  fw9Anim = startFireworks(canvas, 9);

  const tw  = $('tw-9');
  const btn = $('btn-9');
  btn.classList.add('hidden');

  setTimeout(async () => {
    await typewrite(tw, 'for the second time, happy birthdayy, najel \u2764\uFE0F\u2B50', 55);
    showBtn(btn);
  }, 500);
}

$('btn-9').addEventListener('click', () => {
  if (fw9Anim) { cancelAnimationFrame(fw9Anim); fw9Anim = null; }
  goToScene(10);
});

// ─── SCENE 10 (Penguins + Message) ───────────────────────────
const LONG_MSG = "Wishing you a life filled with happiness, good healths. May all your dreams come true and your days always be surrounded by joy.";

async function initScene10() {
  const m1 = $('msg-1');
  const m2 = $('msg-2');
  const m3 = $('msg-3');
  const tw = $('tw-10');
  const btn = $('btn-10');

  m1.classList.add('hidden');
  m2.classList.add('hidden');
  m3.classList.add('hidden');
  btn.classList.add('hidden');
  m1.textContent = '';
  m2.textContent = '';
  tw.textContent = '';

  await sleep(700);

  // Step 1
  m1.classList.remove('hidden');
  await typewrite(m1, 'from me....', 65);
  await sleep(900);

  // Step 2
  m2.classList.remove('hidden');
  await typewrite(m2, '......to you', 65);
  await sleep(1000);

  // Step 3 — letter
  m3.classList.remove('hidden');
  await typewriteLetter(tw, LONG_MSG, 35);

  // Tombol Yeeay muncul setelah pesan selesai
  await sleep(600);
  showBtn(btn);
}

$('btn-10').addEventListener('click', () => goToScene(11));

async function typewriteLetter(el, text, speed) {
  el.textContent = '';
  for (const ch of text) {
    if (ch === '\n') {
      el.innerHTML += '<br>';
    } else {
      el.textContent += ch;
    }
    await sleep(speed);
  }
}

// ─── SCENE 11 (Thank You) ────────────────────────────────────
async function initScene11() {
  const tw = $('tw-11');
  const closeBtn = $('close-btn');

  tw.textContent = 'Thank Youw 🌸';
  closeBtn.classList.add('hidden');

  startHeartRain();

  // Show exit button after a short delay so user can read the text
  await sleep(2200);
  closeBtn.classList.remove('hidden');
  closeBtn.classList.add('fade-in');
}

$('close-btn').addEventListener('click', () => {
  // Try window.close(); fallback: fade out and show a farewell
  const stage = document.querySelector('.stage');
  stage.style.transition = 'opacity 0.8s ease';
  stage.style.opacity = '0';
  setTimeout(() => {
    try { window.close(); } catch(e) {}
    // Fallback message if window.close() doesn't work (most browsers block it)
    stage.innerHTML = '<div style="display:flex;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:16px;padding:24px;font-family:Nunito,sans-serif;color:#7b22c0;text-align:center;"><div style="font-size:32px;">🌸</div><p style="font-size:14px;line-height:1.8;">See you around!<br>Have a wonderful birthday!</p></div>';
    stage.style.opacity = '1';
  }, 850);
});

function startHeartRain() {
  const container = $('hearts-rain');
  container.innerHTML = '';
  const hearts = ['💗','💜','🌸','✨','💝','🎀','💫'];

  function dropHeart() {
    const el = document.createElement('div');
    el.className = 'heart-drop';
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    el.style.left = (Math.random() * 90) + '%';
    el.style.fontSize = (12 + Math.random() * 14) + 'px';
    const dur = 3.5 + Math.random() * 3;
    el.style.animationDuration = dur + 's';
    container.appendChild(el);
    setTimeout(() => el.remove(), dur * 1000);
  }

  // Initial burst
  for (let i = 0; i < 8; i++) {
    setTimeout(dropHeart, i * 200);
  }
  // Continuous
  setInterval(dropHeart, 400);
}

// ─── FIREWORKS ENGINE ─────────────────────────────────────────
function startFireworks(canvas, sceneNum) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const particles = [];

  class Particle {
    constructor(x, y, color, vx, vy) {
      this.x = x; this.y = y;
      this.vx = vx; this.vy = vy;
      this.alpha = 1;
      this.color = color;
      this.radius = 2.5 + Math.random() * 2;
      this.decay = 0.016 + Math.random() * 0.012;
      this.gravity = 0.04;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.vx *= 0.97;
      this.alpha -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function burst(x, y) {
    const hue = Math.floor(Math.random() * 360);
    const count = 30 + Math.floor(Math.random() * 20);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * 0.3;
      const speed = 1.8 + Math.random() * 2.2;
      const color = `hsl(${hue + Math.random() * 40 - 20}, 90%, 65%)`;
      particles.push(new Particle(x, y, color,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed));
    }
  }

  // Left and right burst zones
  const zones = [
    { x: W * 0.18, y: H * 0.22 },
    { x: W * 0.82, y: H * 0.22 },
    { x: W * 0.12, y: H * 0.48 },
    { x: W * 0.88, y: H * 0.48 },
  ];
  let zoneIdx = 0;

  function launchNext() {
    const z = zones[zoneIdx % zones.length];
    burst(z.x + (Math.random() - 0.5) * 24, z.y + (Math.random() - 0.5) * 24);
    zoneIdx++;
  }

  let lastLaunch = 0;
  let launchInterval = 900;
  let animId;

  function loop(ts) {
    animId = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, W, H);

    if (ts - lastLaunch > launchInterval) {
      launchNext();
      lastLaunch = ts;
      launchInterval = 700 + Math.random() * 600;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
  }

  animId = requestAnimationFrame(loop);
  return animId;
}

// ─── BOOT ────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  goToScene(1);
});