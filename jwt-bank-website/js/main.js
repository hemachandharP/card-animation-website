/* =========================================================
   DATA
========================================================= */
const CARD_VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_171347_f640c30d-ec21-426a-98bc-77e07c2c60cb.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260503_104800_bc43ae09-f494-43e3-97d7-2f8c1692cfd7.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_115655_b4d9cd77-feed-43cd-a198-af78ebdf1f7a.mp4'
];

const CARD_COLORS = ['#FF3B30','#FF9500','#34C759','#007AFF','#5856D6'];

const CARD_DETAILS = [
  { number: '4232 8908 1121 4892', name: 'ZACHARY MERCER', cvv: '382', finish: 'Ember',   desc: 'A deep molten-red motion coat that shifts with the light. The original.' },
  { number: '4154 7831 9904 5124', name: 'SOPHIA MARTINEZ', cvv: '109', finish: 'Solar',  desc: 'Warm amber gradients over brushed metal. Bright without being loud.' },
  { number: '5457 4120 7733 9035', name: 'BENJAMIN CARTER', cvv: '764', finish: 'Meadow', desc: 'A living green finish inspired by wind over grass. Calm, precise, quick.' },
  { number: '4441 5567 1223 2468', name: 'EMILY MORRISON', cvv: '491', finish: 'Tide',    desc: 'Cool ocean blues in constant slow motion. The most requested finish.' },
  { number: '5375 8891 2234 7713', name: 'JACKSON REID',   cvv: '255', finish: 'Nebula',  desc: 'Violet depth with a slow drift, like a storm seen from orbit.' }
];

const CHIP_SVG = `
<svg width="29" height="29" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M20 8H40V14C40.0016 14.5299 40.2128 15.0377 40.5875 15.4125C40.9623 15.7872 41.4701 15.9984 42 16H59V24H42C41.4701 24.0016 40.9623 24.2128 40.5875 24.5875C40.2128 24.9623 40.0016 25.4701 40 26V52H20V8ZM18 8H8.00039C4.47435 8 1.56576 10.6083 1.08 14H18V8ZM1 16V24V26V34V36V44H18V36H1V34H18V26H1V24H18V16H1ZM1.08 46C1.56576 49.3917 4.47435 52 8.00039 52H18V46H1.08ZM42 14V8H52.0004C55.5264 8 58.4342 10.6084 58.92 14H42ZM59 26H42V34H59V26ZM59 36H42V44H59V36ZM52.0004 52H42V46H58.92C58.4342 49.3916 55.5264 52 52.0004 52Z" fill="url(#CHIPGRAD)"/>
  <defs>
    <linearGradient id="CHIPGRAD" x1="30" y1="8" x2="30" y2="52" gradientUnits="userSpaceOnUse">
      <stop stop-color="white"/><stop offset="1" stop-color="#999999"/>
    </linearGradient>
  </defs>
</svg>`;

/* =========================================================
   BUILD 3D CARDS  (vanilla port of the React carousel)
========================================================= */
const cardCount = 5;
const stage = document.getElementById('stage');
const thicknessLayers = [-1.47, -0.73, 0, 0.73, 1.47];
const cardEls = [];

let metrics = { cardW: 336, cardH: 211 };

function buildCards() {
  stage.innerHTML = '';
  cardEls.length = 0;

  for (let i = 0; i < cardCount; i++) {
    const card = document.createElement('div');
    card.className = 'card3d';
    const d = CARD_DETAILS[i % CARD_DETAILS.length];
    const vid = CARD_VIDEOS[i % CARD_VIDEOS.length];
    const fallback = CARD_COLORS[i % CARD_COLORS.length];

    let html = '';
    thicknessLayers.forEach((z, li) => {
      const isFront = li === thicknessLayers.length - 1;
      const isBack = li === 0;

      if (!isFront && !isBack) {
        html += `<div class="slice mid" style="transform: translateZ(${z}px)"></div>`;
        return;
      }

      if (isFront) {
        html += `
        <div class="slice face" style="transform: translateZ(${z}px); background: linear-gradient(135deg, ${fallback}33, #0f0f0f)">
          <video src="${vid}" autoplay loop muted playsinline></video>
          <div class="face-ui">
            <div class="chip">${CHIP_SVG.replace(/CHIPGRAD/g, 'chipgrad_' + i)}</div>
            <div class="wordmark">JWT<span style="opacity:.6">BANK</span></div>
            <div class="circles"><div></div><div></div></div>
          </div>
        </div>`;
      }

      if (isBack) {
        html += `
        <div class="slice face" style="transform: translateZ(${z}px) rotateX(180deg); background: linear-gradient(135deg, ${fallback}33, #0f0f0f)">
          <div class="vidwrap"><video src="${vid}" autoplay loop muted playsinline></video></div>
          <div class="stripe"></div>
          <div class="back-details">
            <div class="back-number">${d.number}</div>
            <div class="back-meta">
              <span>${d.name}</span><span class="dot">•</span><span>CVV: ${d.cvv}</span>
            </div>
          </div>
        </div>`;
      }
    });

    card.innerHTML = html;
    stage.appendChild(card);
    cardEls.push(card);
  }
}

/* =========================================================
   RESPONSIVE METRICS
========================================================= */
function handleResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  let cardW = Math.round(w * 0.16 + 130);
  const heightFactor = Math.min(1.0, Math.max(0.65, h / 850));
  cardW = Math.round(cardW * heightFactor);
  cardW = Math.min(336, Math.max(150, cardW));
  const cardH = Math.round(cardW / 1.5925);

  metrics = { cardW, cardH };
  stage.style.width = cardW + 'px';
  stage.style.height = cardH + 'px';
  cardEls.forEach(c => { c.style.width = cardW + 'px'; c.style.height = cardH + 'px'; });
}

/* =========================================================
   MOUSE PARALLAX (inertia damping)
========================================================= */
const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
window.addEventListener('mousemove', (e) => {
  const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
  const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
  mouse.targetX = Math.max(-1, Math.min(1, rx));
  mouse.targetY = Math.max(-1, Math.min(1, ry));
});
document.addEventListener('mouseleave', () => { mouse.targetX = 0; mouse.targetY = 0; });

/* =========================================================
   SCROLL-DRIVEN PROGRESS
   While the hero is pinned, scrolling scrubs the carousel:
   the deck advances exactly 4 card-steps across the track,
   with lerp smoothing so it glides instead of snapping.
========================================================= */
const heroTrack = document.getElementById('heroTrack');
const heroCopy = document.getElementById('heroCopy');
const scrollHint = document.getElementById('scrollHint');
const captions = Array.from(document.querySelectorAll('.scroll-caption'));
const scrollbar = document.getElementById('scrollbar');

const STEPS_IN_TRACK = 4;      // full card flips across the pinned zone
let scrollProgressTarget = 0;  // where scroll says the deck should be
let idleDrift = 0;             // tiny ambient motion so it never feels frozen

function computeScrollTarget() {
  const rect = heroTrack.getBoundingClientRect();
  const trackScrollable = heroTrack.offsetHeight - window.innerHeight;
  // 0 → 1 as user scrolls through the pinned zone
  const t = Math.min(1, Math.max(0, -rect.top / Math.max(1, trackScrollable)));
  scrollProgressTarget = t * STEPS_IN_TRACK;

  // Fade + slide the hero copy away over the first 18% of the track
  const fade = Math.min(1, t / 0.18);
  heroCopy.style.opacity = (1 - fade).toFixed(3);
  heroCopy.style.transform = `translateY(${(fade * 60).toFixed(1)}px)`;
  heroCopy.style.pointerEvents = fade > 0.6 ? 'none' : '';
  scrollHint.style.opacity = t > 0.03 ? '0' : '';

  // Swap captions per card step
  const step = Math.min(STEPS_IN_TRACK - 1, Math.floor(t * STEPS_IN_TRACK));
  captions.forEach(c => c.classList.toggle('on', Number(c.dataset.step) === step && t > 0.04 && t < 0.98));

  // Top progress bar for whole page
  const doc = document.documentElement;
  const pageT = doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight);
  scrollbar.style.width = (pageT * 100).toFixed(2) + '%';
}
window.addEventListener('scroll', computeScrollTarget, { passive: true });

/* =========================================================
   RENDER LOOP — same carousel math, driven by scroll
========================================================= */
let progress = 0;
let rafId = 0;
let running = false;

function renderLoop() {
  // Ambient drift keeps micro-motion alive even when scroll is idle
  idleDrift += 0.00035;

  // Lerp deck progress toward the scroll target for buttery scrubbing
  const target = scrollProgressTarget + idleDrift;
  progress += (target - progress) * 0.075;

  mouse.x += (mouse.targetX - mouse.x) * 0.08;
  mouse.y += (mouse.targetY - mouse.y) * 0.08;

  const h = window.innerHeight;
  const { cardH } = metrics;

  const roundedIndex = Math.round(progress);
  const diffFromRound = progress - roundedIndex;
  const easedDiff = Math.sign(diffFromRound) * Math.pow(Math.abs(diffFromRound) * 2, 4.2) / 2;
  const virtualActiveIndex = roundedIndex + easedDiff;

  for (let i = 0; i < cardCount; i++) {
    const card = cardEls[i];
    if (!card) continue;

    let offset = i - virtualActiveIndex;
    const halfCount = cardCount / 2;
    while (offset > halfCount) offset -= cardCount;
    while (offset < -halfCount) offset += cardCount;

    const absOffset = Math.abs(offset);
    const sign = Math.sign(offset);

    if (absOffset > 3.0) { card.style.visibility = 'hidden'; continue; }
    card.style.visibility = 'visible';

    const gap = 36;
    const peekAmount = -55;
    const D = 1350;

    let y = 0, z = 0, rot = 0;

    if (absOffset <= 1) {
      const t = absOffset;
      const easedT = t * t * (3 - 2 * t);
      const targetY = cardH + gap;
      y = -sign * (easedT * targetY);
      z = 400 + easedT * (220 - 400);
      rot = easedT * 132;
    } else if (absOffset <= 2) {
      const t = absOffset - 1;
      const easedT = t * t * (3 - 2 * t);
      const yStart = cardH + gap, zStart = 220, rotStart = 132;
      const zEnd = -60, rotEnd = 175;
      const sEnd = D / (D - zEnd);
      const yEnd = (h / 2 - peekAmount) / sEnd - (cardH / 2);
      y = -sign * (yStart + easedT * (yEnd - yStart));
      z = zStart + easedT * (zEnd - zStart);
      rot = rotStart + easedT * (rotEnd - rotStart);
    } else {
      const t = Math.min(absOffset - 2, 1);
      const easedT = t * t * (3 - 2 * t);
      const zStart = -60, rotStart = 175;
      const zEnd3 = -250, rotEnd3 = 195;
      const sEnd2 = D / (D - zStart);
      const yEnd2 = (h / 2 - peekAmount) / sEnd2 - (cardH / 2);
      const sEnd3 = D / (D - zEnd3);
      const yEnd3 = (h / 2 + 100) / sEnd3 + (cardH / 2);
      y = -sign * (yEnd2 + easedT * (yEnd3 - yEnd2));
      z = zStart + easedT * (zEnd3 - zStart);
      rot = rotStart + easedT * (rotEnd3 - rotStart);
    }

    const localCardRotation = -sign * rot;
    const centerFactor = Math.max(0, 1 - absOffset);
    const maxTiltY = 15, maxTiltX = 12;
    const activeTiltX = -mouse.y * maxTiltX * centerFactor;
    const activeTiltY = mouse.x * maxTiltY * centerFactor;
    const totalRotX = localCardRotation + activeTiltX;
    const totalRotY = activeTiltY;

    card.style.zIndex = Math.round(z).toString();
    card.style.opacity = '1';
    card.style.transform =
      `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) ` +
      `rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-3deg)`;
  }

  rafId = requestAnimationFrame(renderLoop);
}

function startLoop() { if (!running) { running = true; rafId = requestAnimationFrame(renderLoop); } }
function stopLoop() { running = false; cancelAnimationFrame(rafId); }

/* =========================================================
   REVEAL-ON-SCROLL (IntersectionObserver)
========================================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('in'); });
}, { threshold: 0.18 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =========================================================
   ANIMATED COUNTERS
========================================================= */
function formatCount(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  return Math.round(n).toString();
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting || en.target.dataset.done) return;
    en.target.dataset.done = '1';
    const target = Number(en.target.dataset.count);
    const suffix = en.target.dataset.suffix || '';
    const t0 = performance.now();
    const dur = 1400;
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      en.target.textContent = formatCount(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* =========================================================
   CARDS PAGE GRID
========================================================= */
function buildGrid() {
  const grid = document.getElementById('cardGrid');
  grid.innerHTML = CARD_DETAILS.map((d, i) => `
    <div class="card-tile">
      <div class="card-swatch" style="background: linear-gradient(135deg, ${CARD_COLORS[i]}, #0a0a0a 85%)">
        <span class="mini-mark">JWT</span>
      </div>
      <div class="tier">Finish 0${i + 1}</div>
      <h3>${d.finish}</h3>
      <p>${d.desc}</p>
    </div>
  `).join('');
}

/* =========================================================
   CLIENT-SIDE PAGE ROUTING
========================================================= */
const pages = ['home', 'cards', 'pricing', 'about'];

function showPage(name) {
  pages.forEach(p => {
    document.getElementById('page-' + p).classList.toggle('visible', p === name);
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.nav === name);
  });
  if (name === 'home') { startLoop(); computeScrollTarget(); } else stopLoop();
  window.scrollTo(0, 0);
}

document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', () => showPage(el.dataset.nav));
});

/* =========================================================
   INIT
========================================================= */
buildCards();
buildGrid();
handleResize();
computeScrollTarget();
window.addEventListener('resize', () => { handleResize(); computeScrollTarget(); });
startLoop();
