/* Select cinematic hero: a scroll-scrubbed film ("the drop").
   Standard: Blob fetch behind a progress ring, dt-normalised lerp, gated seeks,
   delta-gated DOM writes, scroll-paced caption bands, five live static-hero gates,
   complete without the video. */
{
const stage = document.querySelector('.stage');
if (stage) {
const cine = document.getElementById('cine');
const video = document.getElementById('hv');
const ring = stage.querySelector('.ring');
const posterLayer = stage.querySelector('.poster');
const SMALL = matchMedia('(max-width: 760px)').matches;   // phones get a portrait crop, a third of the size
const VIDEO_URL = SMALL ? 'assets/media/hero-scrub-m.mp4' : 'assets/media/hero-scrub.mp4';
const POSTER_URL = 'assets/media/hero-poster.webp';
const VIDEO_BYTES = SMALL ? 1066828 : 2840114;   // real size of hero-scrub.mp4 (every frame a keyframe for smooth scrubbing)
const VEND = .84;              // the film reaches its last frame here; the rest of the scroll is the exit into the page
const vt = p => Math.min(1, p / VEND);

/* ---------- word splitting (seeded, re-run after every language switch) ---------- */
function rng(seed){ let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296 }
function split(){
  stage.querySelectorAll('.sp').forEach((el, n) => {
    if (el.querySelector('.w')) return;
    const text = el.textContent.trim();
    const r = rng(1000 + n * 97);
    const words = text.split(/\s+/);
    el.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">` +
      words.map((w, i) => `<span class="w" style="--th:${(i / Math.max(1, words.length) * .5 + r() * .06).toFixed(3)}">${w}</span>`).join(' ') + '</span>';
  });
  bands.forEach(b => { b.op = -1; b.k = -1 });
  if (scrubOn) updateCaptions(shown); else pinBands();
}

/* ---------- bands ---------- */
const bands = [...stage.querySelectorAll('.cb')].map((el, i, all) => ({
  el, a: +el.dataset.a, b: +el.dataset.b, ramp: +el.dataset.ramp || 0,
  first: i === 0, last: i === all.length - 1, op: -1, k: -1
}));
const smooth = (p, e0, e1) => { const t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0))); return t * t * (3 - 2 * t) };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
let loadK = 0;
function updateCaptions(p){
  for (const b of bands){
    const f = Math.min(.02, (b.b - b.a) / 3);
    const inn = b.first ? 1 : smooth(p, b.a, b.a + f);
    const out = b.last ? 1 : 1 - smooth(p, b.b - f, b.b);
    let op = (p < b.a && !b.first) || (p > b.b && !b.last) ? 0 : inn * out;
    let k = clamp((p - b.a) / (b.ramp || Math.min(.025, (b.b - b.a) * .35)), 0, 1);
    if (b.first) { k = Math.max(k, loadK); if (p > b.b) op = 0 }
    if (b.last && p < b.a) op = 0;
    op = Math.round(op * 1000) / 1000;
    if (op !== b.op){ b.op = op; b.el.style.opacity = op; b.el.classList.toggle('live', op > .01) }
    if (Math.abs(k - b.k) > .008 || (k === 1 && b.k !== 1) || (k === 0 && b.k !== 0)){ b.k = k; b.el.style.setProperty('--k', k.toFixed(3)) }
  }
  const pp = Math.round(p * 500) / 500;
  if (pp !== lastP){ lastP = pp; stage.style.setProperty('--p', pp); stage.style.setProperty('--out', clamp((pp - .85) / .09, 0, 1).toFixed(3)); drawSnakes(pp) }
}
let lastP = -1;

/* ---------- the snakes: two cut-out serpents frame the studio intro and slither with the scroll ---------- */
const snakes = [...stage.querySelectorAll('.snake')].map((c, i) => ({ c, ctx: c.getContext('2d'), img: null, side: i ? 1 : -1 }));
function loadSnakes(){
  snakes.forEach(s => { const im = new Image(); im.onload = () => { s.img = im; sizeSnakes(); drawSnakes(lastP < 0 ? 0 : lastP, true) }; im.src = s.side < 0 ? 'assets/media/snake-left.webp' : 'assets/media/snake-right.webp' });
}
function sizeSnakes(){
  const dpr = Math.min(1.5, devicePixelRatio || 1);
  snakes.forEach(s => { if (!s.img) return; const hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hh')) || 128, h = (stage.clientHeight - hh) * .98, w = h * s.img.width / s.img.height;
    s.c.style.height = h + 'px'; s.c.style.width = w + 'px'; s.c.width = Math.round(w * dpr); s.c.height = Math.round(h * dpr); s.w = w; s.h = h; s.dpr = dpr });
}
addEventListener('resize', () => { sizeSnakes(); drawSnakes(lastP < 0 ? 0 : lastP, true) });
let snakeP = -1;
function drawSnakes(p, force){
  const k = clamp((p - .86) / .1, 0, 1);               // how far the snakes have arrived
  if (!force && Math.abs(p - snakeP) < .0015) return;
  snakeP = p;
  for (const s of snakes){
    if (!s.img) continue;
    const { ctx, c, img } = s, W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);
    if (k <= 0) continue;
    const phase = (scrollY / 110) * s.side, amp = W * .022 * (0.35 + .65 * k), rows = 3 * s.dpr;
    const sy = img.height / H;
    for (let y = 0; y < H; y += rows){
      const t = y / H, env = Math.sin(Math.PI * Math.min(1, t * 1.15));   // the head end stays calmer than the body
      const dx = Math.sin(t * Math.PI * 3.2 + phase) * amp * env;
      ctx.drawImage(img, 0, y * sy, img.width, rows * sy, dx, y, W, rows);
    }
  }
  stage.style.setProperty('--sk', k.toFixed(3));
}
function pinBands(){ bands.forEach(b => { b.op = -1; b.k = -1; b.el.style.opacity = ''; b.el.style.removeProperty('--k'); b.el.classList.remove('live') }); stage.style.removeProperty('--p'); stage.style.removeProperty('--out'); lastP = -1 }

/* ---------- progress ---------- */
function heroProgress(){
  const r = cine.getBoundingClientRect();
  const range = cine.offsetHeight - innerHeight;
  return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
}

/* ---------- gated seeks ---------- */
let seekBusy = false, pendingTime = null, seekGuard = 0;
function requestSeek(t){
  if (!video.duration || !stage.classList.contains('video-ready')) return;
  t = Math.min(t, video.duration - .04);
  if (seekBusy){ pendingTime = t; return }
  seekBusy = true; video.currentTime = t;
  clearTimeout(seekGuard); seekGuard = setTimeout(() => { if (seekBusy){ seekBusy = false; if (pendingTime !== null){ const p = pendingTime; pendingTime = null; requestSeek(p) } } }, 400);
}
video.addEventListener('seeked', () => { seekBusy = false; if (pendingTime !== null){ const t = pendingTime; pendingTime = null; requestSeek(t) } });
video.addEventListener('error', () => { seekBusy = false; pendingTime = null; failVideo() });

/* ---------- lerp loop that rests ---------- */
let target = 0, shown = 0, rafId = null, lastTick = 0, heroOnScreen = true;
function tick(now){
  const dt = Math.min(100, now - (lastTick || now)); lastTick = now;
  shown += (target - shown) * (1 - Math.pow(1 - .12, dt / 16.667));
  if (Math.abs(target - shown) < .0005){ shown = target; rafId = null; lastTick = 0 }
  else rafId = requestAnimationFrame(tick);
  requestSeek(vt(shown) * video.duration);
  updateCaptions(shown);
}
/* the header steps aside while the film plays and returns as the bottle sinks */
let filmOn = null;
function setFilm(on){ if (on !== filmOn){ filmOn = on; document.body.classList.toggle('in-film', on) } }
function onScroll(){
  target = heroProgress();
  setFilm(target > .015 && target < .85);
  if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
}
new IntersectionObserver(es => { heroOnScreen = es[0].isIntersecting; if (heroOnScreen && scrubOn) onScroll() }).observe(cine);

/* ---------- loading (only on the scrub path) ---------- */
let inited = false, started = false;
/* the loading screen: covers the film until it can play, for at least a moment so it never flickers */
const loader = document.getElementById('loader'), lbar = loader && loader.querySelector('.lbar i');
const loaderT0 = performance.now();
let loaderOpen = !!loader;
if (loader) document.documentElement.classList.add('is-loading');
function loaderProgress(f){ if (lbar) lbar.style.transform = `scaleX(${Math.max(.04, f).toFixed(3)})` }
function hideLoader(now){
  if (!loaderOpen) return; loaderOpen = false;
  if (now === true){ loader.remove(); document.documentElement.classList.remove('is-loading'); return }
  loaderProgress(1);
  setTimeout(() => {
    loader.classList.add('done');
    document.documentElement.classList.remove('is-loading');
    loadRamp();
    setTimeout(() => loader.remove(), 900);
  }, Math.max(0, 1200 - (performance.now() - loaderT0)));
}
setTimeout(hideLoader, 9000);   // never keep anyone waiting longer than this
function initHeroOnce(){
  if (inited) return; inited = true;
  loadSnakes();
  posterLayer.style.backgroundImage = `url('${POSTER_URL}')`;
  const img = new Image();
  img.onload = () => stage.classList.add('has-poster');
  img.src = POSTER_URL;
  start();                      // the film starts downloading at once, next to the poster
}
function start(){ if (started) return; started = true; loadHeroBlob().catch(failVideo) }
async function loadHeroBlob(){
  stage.classList.add('loading');
  const ctrl = new AbortController();
  let watchdog = setTimeout(() => ctrl.abort(), 20000);
  const res = await fetch(VIDEO_URL, { priority: 'high', signal: ctrl.signal });
  if (!res.ok) throw new Error('no video');
  const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
  const reader = res.body.getReader();
  const chunks = []; let got = 0, lastRing = 0;
  for (;;){
    const { done, value } = await reader.read();
    if (done) break;
    clearTimeout(watchdog); watchdog = setTimeout(() => ctrl.abort(), 20000);
    chunks.push(value); got += value.length;
    const frac = Math.min(1, got / total), now = performance.now();
    if (now - lastRing > 100 || frac === 1){ lastRing = now; ring.style.setProperty('--ld', Math.round(126 * (1 - frac))); loaderProgress(frac * .92) }
  }
  clearTimeout(watchdog);
  ring.style.setProperty('--ld', 0);
  video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
  video.load();
  video.addEventListener('canplay', () => {
    stage.classList.remove('loading'); stage.classList.add('video-ready');
    hideLoader();
    video.play().then(() => video.pause()).catch(() => {});   // iOS Safari only paints seeked frames after one play
    requestSeek(vt(heroProgress()) * video.duration);
  }, { once: true });
}
function failVideo(){ stage.classList.remove('loading'); stage.classList.add('video-failed'); hideLoader() }

/* ---------- the five static-hero gates, kept live ---------- */
const GATES = [
  '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
  'not all'
];
let scrubOn = false;
function enableScrub(){
  if (scrubOn) return; scrubOn = true;
  initHeroOnce();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  bands.forEach(b => { b.op = -1; b.k = -1 });
  target = shown = heroProgress();
  updateCaptions(shown); onScroll();
}
function disableScrub(){
  hideLoader(true);
  if (!scrubOn) return; scrubOn = false;
  setFilm(false);
  removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll);
  if (rafId !== null){ cancelAnimationFrame(rafId); rafId = null }
  pinBands();
}
function applyHeroMode(){ if (GATES.some(q => matchMedia(q).matches)) disableScrub(); else enableScrub() }
const MQLS = GATES.map(q => matchMedia(q));
MQLS.forEach(m => m.addEventListener('change', applyHeroMode));

/* band one assembles on load, then hands over to scroll */
function loadRamp(){
  const t0 = performance.now();
  const step = now => { loadK = Math.min(1, (now - t0) / 1400); loadK = 1 - Math.pow(1 - loadK, 3); if (scrubOn) updateCaptions(shown); if (loadK < 1) requestAnimationFrame(step) };
  requestAnimationFrame(step);
}

split(); applyHeroMode(); loadRamp();
addEventListener('sel:render', split);

/* ---------- the one interactive moment: hold to let the scent open ---------- */
const hold = document.getElementById('hold');
if (hold){
  const vials = [...hold.querySelectorAll('.vial')];
  const label = document.getElementById('holdlbl');
  let prog = 0, holding = false, raf = null, last = 0, done = false;
  const reduce = () => matchMedia('not all').matches;
  const paint = () => {
    hold.style.setProperty('--h', prog.toFixed(3));
    vials.forEach((v, i) => v.classList.toggle('lit', prog >= (i + 1) / vials.length - .001));
    if (prog >= 1 && !done){ done = true; hold.classList.add('done') }
  };
  const loop = now => {
    const dt = Math.min(100, now - (last || now)); last = now;
    prog = holding ? Math.min(1, prog + dt / 1800) : (done ? 1 : Math.max(0, prog - dt / 900));
    paint();
    raf = (holding && prog < 1) || (!holding && prog > 0 && !done) ? requestAnimationFrame(loop) : null;
    if (!raf) last = 0;
  };
  const go = on => { if (done) return; if (reduce()){ prog = 1; paint(); return } holding = on; if (!raf) raf = requestAnimationFrame(loop) };
  const btn = document.getElementById('holdbtn');
  btn.addEventListener('pointerdown', e => { e.preventDefault(); btn.setPointerCapture?.(e.pointerId); go(true) });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, () => go(false)));
  btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat){ e.preventDefault(); go(true) } });
  btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') go(false) });
  btn.addEventListener('contextmenu', e => e.preventDefault());
  matchMedia('not all').addEventListener('change', e => { if (e.matches){ prog = 1; paint() } });
  if (reduce()){ prog = 1; paint() }
}

/* pause looping decoration on hidden tabs */
const syncPaused = () => document.body.classList.toggle('paused', document.visibilityState === 'hidden');
document.addEventListener('visibilitychange', syncPaused);
/* coming back to the page (Back button, tab switch): unfreeze and wake the film up again */
function wakeFilm(){
  syncPaused();
  seekBusy = false; pendingTime = null;
  if (scrubOn && stage.classList.contains('video-ready')){
    video.play().then(() => video.pause()).catch(() => {});
    target = heroProgress(); shown = target; lastTick = 0;
    requestSeek(vt(shown) * video.duration); updateCaptions(shown); onScroll();
  }
}
addEventListener('pageshow', wakeFilm);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wakeFilm() });
addEventListener('focus', syncPaused);
}
}
