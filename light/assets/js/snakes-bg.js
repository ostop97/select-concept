/* Select: faint snakes along the whole home page.
   Cut-off snake bodies come out of the left and right edges next to sections,
   sit behind the content, and drift and sway slightly with the scroll.
   Desktop only; reduced motion keeps them still. */
{
const main = document.getElementById('main');
const wide = matchMedia('(min-width: 0px)');   // snakes on every screen size
const still = matchMedia('not all');
if (main) {
  /* [section selector, side, vertical offset in % of section height, rotation, flip vertically, scale] */
  const PLAN = [
    ['#best', 'l', 10, -8, false, 1.15],
    ['.worlds .trio', 'r', 0, -7, false, 1.15],
    ['#box', 'l', 10, 12, true, 1.05],
    ['.show', 'r', 0, -6, false, 1.2]
  ];
  const layer = document.createElement('div');
  layer.className = 'bgsnakes';
  layer.setAttribute('aria-hidden', 'true');
  main.prepend(layer);
  const imgs = {};
  const getImg = side => imgs[side] || (imgs[side] = Object.assign(new Image(), { src: side === 'l' ? 'assets/media/snake-left.webp' : 'assets/media/snake-right.webp' }));
  const items = PLAN.map(([sel, side, off, rot, flip, sc], i) => {
    const c = document.createElement('canvas');
    c.className = 'bgsnake ' + side;
    c.style.setProperty('--r', rot + 'deg');
    c.style.setProperty('--fy', flip ? -1 : 1);
    c.style.setProperty('--s', sc);
    layer.appendChild(c);
    const img = getImg(side);
    const it = { sel, off, c, ctx: c.getContext('2d'), img, i, side: side === 'l' ? -1 : 1, top: 0, h: 0, ty: null, sw: null, ph: null };
    img.addEventListener('load', () => { size(it); draw(it, true) });
    return it;
  });

  const size = it => {
    if (!it.img.complete || !it.img.naturalWidth) return;
    const dpr = Math.min(1.25, devicePixelRatio || 1), w = it.h * it.img.naturalWidth / it.img.naturalHeight;
    it.c.style.height = Math.round(it.h) + 'px'; it.c.style.width = Math.round(w) + 'px';
    it.c.width = Math.round(w * dpr); it.c.height = Math.round(it.h * dpr); it.ph = null;
  };

  /* the body ripples: the snake is redrawn in thin slices shifted by a travelling wave tied to the scroll */
  const draw = (it, force) => {
    const { c, ctx, img } = it;
    if (!img.complete || !img.naturalWidth || !c.width) return;
    const ph = still.matches ? 0 : +(scrollY / 120 * it.side + it.i * 1.3).toFixed(2);
    if (!force && ph === it.ph) return;
    it.ph = ph;
    const W = c.width, H = c.height, rows = 4, sy = img.naturalHeight / H, amp = W * .03;
    ctx.clearRect(0, 0, W, H);
    for (let y = 0; y < H; y += rows){
      const t = y / H, env = Math.sin(Math.PI * Math.min(1, t * 1.15));
      ctx.drawImage(img, 0, y * sy, img.naturalWidth, rows * sy, Math.sin(t * Math.PI * 3.2 + ph) * amp * env, y, W, rows);
    }
  };

  const place = () => {
    const base = main.getBoundingClientRect().top + scrollY;
    for (const it of items){
      const el = document.querySelector(it.sel);
      if (!el){ it.c.style.display = 'none'; continue }
      const r = el.getBoundingClientRect();
      it.h = Math.min(innerHeight * .95, 900);
      it.top = r.top + scrollY - base + r.height / 2 - it.h / 2 + r.height * it.off / 100;
      it.c.style.top = Math.round(it.top) + 'px';
      it.c.style.display = '';
      size(it);
    }
    tick(true);
  };

  let raf = 0;
  const tick = force => {
    raf = 0;
    if (!wide.matches) return;
    const vh = innerHeight, mainTop = main.getBoundingClientRect().top;
    for (const it of items){
      const c = mainTop + it.top + it.h / 2;            // the snake's centre on screen
      if (c < -vh || c > vh * 2) continue;              // off screen: no work
      const d = (c - vh / 2) / vh;
      const ty = still.matches ? 0 : Math.round(d * -50);
      const sw = still.matches ? 0 : +(Math.sin(scrollY / 520 + it.i * 1.7) * 2).toFixed(2);
      if (ty !== it.ty){ it.ty = ty; it.c.style.setProperty('--ty', ty + 'px') }
      if (sw !== it.sw){ it.sw = sw; it.c.style.setProperty('--sw', sw + 'deg') }
      draw(it, force === true);
    }
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => tick()) }, { passive: true });
  addEventListener('resize', place);
  addEventListener('load', place);
  addEventListener('sel:render', () => setTimeout(place, 50));
  if ('ResizeObserver' in window) new ResizeObserver(() => { if (!raf) raf = requestAnimationFrame(place) }).observe(main);
  place();
}
}
