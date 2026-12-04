(() => {
'use strict';
const D = window.LINKART, C = D.config;
const $ = (s, r = document) => r.querySelector(s);
const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;

/* ---------- Lightbox ---------- */
const lb = { el: $('#lb'), img: $('#lbImg'), cap: $('#lbCap'), list: [], i: 0, from: null };
lb.open = (list, i, from) => { lb.list = list; lb.i = i; lb.from = from || document.activeElement; lb.show(); lb.el.hidden = false; document.body.style.overflow = 'hidden'; $('#lbX').focus(); };
lb.show = () => { const it = lb.list[lb.i]; lb.img.src = it.s; lb.img.alt = it.t; lb.cap.textContent = it.t; };
lb.go = d => { lb.i = (lb.i + d + lb.list.length) % lb.list.length; lb.show(); };
lb.close = () => { lb.el.hidden = true; document.body.style.overflow = ''; lb.from && lb.from.focus && lb.from.focus(); };
$('#lbX').onclick = lb.close; $('#lbP').onclick = () => lb.go(-1); $('#lbN').onclick = () => lb.go(1);
lb.el.addEventListener('click', e => { if (e.target === lb.el || e.target.tagName === 'FIGURE') lb.close(); });
addEventListener('keydown', e => { if (lb.el.hidden) return; if (e.key === 'Escape') lb.close(); if (e.key === 'ArrowLeft') lb.go(-1); if (e.key === 'ArrowRight') lb.go(1); });
let sx = 0; lb.el.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
lb.el.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lb.go(dx < 0 ? 1 : -1); });

/* ---------- Hero 3D ---------- */
const stage = $('#heroStage'), scene = $('#heroScene');
const P = (c, w, x, y, z, rx, ry, rz, d) => ({ s: c, w, x, y, z, rx, ry, rz, d });
const heroSet = [
  P('assets/cartazes/mobiliarte.webp', .27, -.31, -.02, -140, 0, 20, -4, '-1s'),
  P('assets/cartazes/jafar-drinks.webp', .25, .34, .05, -70, 0, -22, 5, '-3s'),
  P('assets/cartazes/shalom-infinity.webp', .31, .02, -.05, 40, 0, -8, 3, '-2s'),
  P('assets/cartoes/linkart-frente.webp', .44, -.13, .35, 140, 8, 14, -8, '-4s'),
  P('assets/cartoes/autogui-frente.webp', .37, .25, -.35, 90, 0, -16, 7, '-5s'),
  P('assets/cartoes/danielvaz-frente.webp', .28, -.2, -.4, -30, 0, 20, -10, '-6s')
];
const heroEls = heroSet.map((p, i) => { const w = mk('div', 'piece'); const im = new Image(); im.src = p.s; im.alt = ''; if (i > 2) im.loading = 'lazy'; im.style.setProperty('--d', p.d); w.appendChild(im); scene.appendChild(w); return w; });
function layoutHero() {
  const W = stage.clientWidth, H = stage.clientHeight, small = innerWidth < 860;
  heroSet.forEach((p, i) => { const e = heroEls[i], w = Math.min(W * p.w * (small ? 1.25 : 1), H * .62 * (p.s.includes('cartoes') ? 1.9 : 1));
    e.style.width = w + 'px';
    e.style.transform = `translate(-50%,-50%) translate3d(${p.x * W}px,${p.y * H}px,${p.z}px) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg)`; });
}
layoutHero(); addEventListener('resize', layoutHero);
if (!reduced && !coarse) {
  const h = $('.hero');
  h.addEventListener('pointermove', e => { const r = h.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; scene.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`; });
  h.addEventListener('pointerleave', () => scene.style.transform = '');
}

/* ---------- Cartões 3D com scroll ---------- */
const sec = $('#cartoes'), cstage = $('#cardStage'), cap = $('#cardCaption'), dots = $('#cardDots');
const N = D.cards.length; sec.style.setProperty('--n', N);
const cardEls = D.cards.map((c, i) => {
  const el = mk('div', 'card3d'); el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Cartão ' + c.nome + ', frente e verso');
  el.appendChild(mk('div', 'shadow'));
  for (let k = 0; k < 6; k++) { const e = mk('div', 'edge'); e.style.transform = `translateZ(${-2 + k * .8}px)`; el.appendChild(e); }
  const f = mk('div', 'face front'), b = mk('div', 'face back');
  f.innerHTML = `<img src="${c.frente}" alt="" ${i ? 'loading="lazy"' : ''}>`; b.innerHTML = `<img src="${c.verso}" alt="" loading="lazy">`;
  el.append(f, b); cstage.appendChild(el); dots.appendChild(mk('i')); return el;
});
let flipped = {};
if (reduced) cardEls.forEach((el, i) => { el.style.cursor = 'pointer'; el.tabIndex = 0;
  const t = () => { flipped[i] = !flipped[i]; el.style.transform = flipped[i] ? 'rotateY(180deg)' : ''; el.style.transition = 'transform .001s'; };
  el.onclick = t; el.onkeydown = e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), t()); cap.textContent = 'Toque num cartão para ver o verso.'; });
let cardTick = false, lastActive = -1;
function renderCards() {
  cardTick = false; const r = sec.getBoundingClientRect(), vh = innerHeight;
  const Pg = clamp(-r.top / (vh * 1.05), 0, N - .0001) , narrow = innerWidth < 700, span = narrow ? 70 : 62;
  let active = 0;
  cardEls.forEach((el, i) => {
    const u = Pg - i, last = i === N - 1; let x = 0, a = -16, o = 1, y = 0, s = 1;
    if (u < -.5) o = 0;
    else if (u < 0) { const e = -u / .5; x = e * span; a = -16 - e * 55; o = 1 - e; s = 1 - e * .12; }
    else {
      const f = ss((u - .12) / .4); a = -16 + 180 * f + 8 * u; y = Math.sin(f * Math.PI) * -3; s = 1 + Math.sin(f * Math.PI) * .05;
      if (!last && u > .62) { const ex = (u - .62) / .38; x = -ex * span; a += ex * 28; o = 1 - ex; s *= 1 - ex * .1; }
    }
    if (u > 1) o = 0;
    if (o > .5 && u >= -.2) active = i;
    el.style.opacity = o; el.style.visibility = o <= .01 ? 'hidden' : 'visible';
    el.style.transform = `translate3d(${x}vw,${y}%,0) rotateX(${8 - Math.abs(Math.sin((a * Math.PI) / 180)) * 6}deg) rotateY(${a}deg) scale(${s})`;
    el.style.zIndex = Math.round(o * 10 + (u >= 0 ? 1 : 0));
  });
  if (active !== lastActive) { lastActive = active; const c = D.cards[active];
    cap.innerHTML = `<strong>${c.nome}</strong><br>${c.papel}`; [...dots.children].forEach((d, k) => d.classList.toggle('on', k === active)); }
}
if (!reduced) { const req = () => { if (!cardTick) { cardTick = true; requestAnimationFrame(renderCards); } }; addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); renderCards(); }

/* ---------- Faixa de mockups ---------- */
const strip = $('#strip');
D.mockupsCartoes.forEach((m, i) => { const b = mk('button', 'tile', `<img src="${m.s}" alt="${m.t}" loading="lazy" draggable="false">`); b.style.cssText = 'border:0;background:none;padding:0;cursor:inherit';
  b.addEventListener('pointermove', e => { if (coarse) return; const r = b.getBoundingClientRect(); b.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); b.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 16 + 'deg'); });
  b.addEventListener('click', () => { if (!moved) lb.open(D.mockupsCartoes, i, b); }); strip.appendChild(b); });
let down = false, startX = 0, startL = 0, moved = false;
strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startL = strip.scrollLeft; });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 5) { moved = true; strip.classList.add('drag'); } strip.scrollLeft = startL - dx; });
addEventListener('pointerup', () => { if (!down) return; down = false; strip.classList.remove('drag'); setTimeout(() => moved = false, 0); });

/* ---------- Exposição de cartazes (carrossel 3D) ---------- */
const flow = $('#flow'), track = $('#flowTrack'), fcap = $('#flowCap'); let fi = 3;
const fls = D.posters.map((p, i) => { const b = mk('button', 'fl', `<img src="${p.s}" alt="${p.t}" draggable="false" ${i > 4 ? 'loading="lazy"' : ''}>`);
  b.addEventListener('click', () => { if (fmoved) return; i === fi ? lb.open(D.posters, i, b) : (fi = i, flowRender()); }); track.appendChild(b); return b; });
function flowRender() {
  const W = flow.clientWidth, step = W < 700 ? W * .3 : W * .2;
  fls.forEach((b, i) => { const o = i - fi, a = Math.abs(o), side = clamp(o, -1, 1);
    b.style.transform = `translate(-50%,-50%) translateX(${o * step + side * (W < 700 ? W * .17 : W * .09)}px) translateZ(${-a * 170}px) rotateY(${-side * 46}deg) scale(${a ? 1 : 1.06})`;
    b.style.opacity = a > 3 ? 0 : 1; b.style.filter = a ? `brightness(${1 - Math.min(a, 3) * .2})` : 'none'; b.style.zIndex = 20 - a; b.style.pointerEvents = a > 3 ? 'none' : 'auto'; b.tabIndex = a === 0 ? 0 : -1; });
  fcap.textContent = D.posters[fi].t + '  ·  ' + (fi + 1) + '/' + D.posters.length;
}
const fgo = d => { fi = clamp(fi + d, 0, fls.length - 1); flowRender(); };
$('#flowPrev').onclick = () => fgo(-1); $('#flowNext').onclick = () => fgo(1);
flow.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') fgo(-1); if (e.key === 'ArrowRight') fgo(1); });
let fdown = false, fx = 0, fmoved = false;
flow.addEventListener('pointerdown', e => { fdown = true; fmoved = false; fx = e.clientX; });
addEventListener('pointermove', e => { if (!fdown) return; const dx = e.clientX - fx; if (Math.abs(dx) > 70) { fmoved = true; fgo(dx < 0 ? 1 : -1); fx = e.clientX; } });
addEventListener('pointerup', () => { fdown = false; setTimeout(() => fmoved = false, 0); });
let wlock = 0; flow.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Date.now() - wlock > 350) { wlock = Date.now(); fgo(e.deltaX > 0 ? 1 : -1); e.preventDefault(); } }, { passive: false });
flowRender(); addEventListener('resize', flowRender);

/* ---------- Leque EmpregaLar ---------- */
const fan = $('#fan');
D.fan.forEach((p, i) => { const k = i - 2, f = mk('figure', '', `<img src="${p.s}" alt="${p.t}" loading="lazy">`); f.style.setProperty('--k', k); f.style.setProperty('--r', k * 6 + 'deg'); f.style.cursor = 'zoom-in'; f.onclick = () => lb.open(D.fan, i, f); fan.appendChild(f); });
if (!reduced) { const upd = () => { const r = fan.getBoundingClientRect(); fan.style.setProperty('--p', clamp(1 - (r.top - innerHeight * .3) / (innerHeight * .5))); };
  addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); upd(); }
else fan.style.setProperty('--p', 1);

/* ---------- Portfólio ---------- */
const filters = $('#filters'), grid = $('#grid'); let cat = 'todos';
function renderGrid() {
  const list = D.portfolio.filter(x => cat === 'todos' || x.c === cat); grid.innerHTML = '';
  list.forEach((it, i) => { const b = mk('button', 'item', `<img src="${it.s}" alt="${it.t}" loading="lazy" decoding="async"><span>${it.t}</span>`); b.style.animationDelay = Math.min(i, 12) * 35 + 'ms'; b.onclick = () => lb.open(list, i, b); grid.appendChild(b); });
}
D.categorias.forEach(c => { const n = c.id === 'todos' ? D.portfolio.length : D.portfolio.filter(x => x.c === c.id).length; if (!n) return;
  const b = mk('button', '', c.nome); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', c.id === cat);
  b.onclick = () => { cat = c.id; [...filters.children].forEach(x => x.setAttribute('aria-selected', x === b)); renderGrid(); }; filters.appendChild(b); });
renderGrid();

/* ---------- Marcas ---------- */
const mq = $('#marquee');
[0, 1].forEach(n => D.marcas.concat(D.marcas).forEach(m => { const l = mk('div', 'logo', `<img src="${m.s}" alt="${n ? '' : m.t}" loading="lazy">`); if (n) l.setAttribute('aria-hidden', 'true'); mq.appendChild(l); }));

/* ---------- Serviços ---------- */
const ico = {
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h5M7 14h3M16 10h1v4h-1z"/>',
  poster: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  logo: '<circle cx="12" cy="12" r="8"/><path d="M8 14c1-4 3-6 8-6-1 5-3 7-8 6zM8 14l-2 3"/>',
  social: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2M10 8l4 2-4 2z"/>',
  invite: '<path d="M3 8l9 6 9-6M3 8v10a1 1 0 001 1h16a1 1 0 001-1V8M3 8l9-5 9 5"/>',
  ai: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'
};
[['card', 'Cartões de visita', 'Impressos e digitais, com QR code que leva ao seu WhatsApp, e-mail e redes sociais.'],
 ['poster', 'Cartazes e flyers', 'Peças publicitárias para produtos, serviços e eventos, prontas para imprimir ou partilhar.'],
 ['logo', 'Logótipos e identidade visual', 'Um símbolo e um conjunto de cores e letras que tornam a sua marca reconhecível.'],
 ['social', 'Redes sociais', 'Séries de publicações e anúncios com a mesma linguagem visual, do primeiro ao último post.'],
 ['invite', 'Convites e certificados', 'Convites de casamento e de eventos, e certificados com acabamento cuidado.'],
 ['ai', 'Conteúdos visuais com IA', 'Imagens e anúncios criados com inteligência artificial e finalizados com critério de designer.']
].forEach(s => $('#services').appendChild(mk('article', 'svc', `<svg viewBox="0 0 24 24" aria-hidden="true">${ico[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p>`)));

/* ---------- Contacto ---------- */
const msgBase = 'Olá LinkArt! ';
const L = $('#contactLinks');
L.innerHTML = `<li><a class="wa" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msgBase + 'Gostaria de pedir um orçamento.')}" target="_blank" rel="noopener">WhatsApp, ${C.whatsappLabel}</a></li>
<li><a href="mailto:${C.email}">${C.email}</a></li>
<li>${C.instagram ? `<a href="${C.instagram}" target="_blank" rel="noopener">Instagram</a>` : '<span class="off" aria-disabled="true" title="Por preencher em js/data.js">Instagram (em breve)</span>'}</li>
<li>${C.facebook ? `<a href="${C.facebook}" target="_blank" rel="noopener">Facebook</a>` : '<span class="off" aria-disabled="true" title="Por preencher em js/data.js">Facebook (em breve)</span>'}</li>`;
$('#quote').addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = f.nome.value.trim(); if (!n) { f.nome.focus(); f.nome.style.borderColor = '#ff6b6b'; return; }
  const t = `${msgBase}Sou ${n}. Preciso de: ${f.servico.value}.${f.msg.value.trim() ? ' ' + f.msg.value.trim() : ''}`;
  window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); });

/* ---------- Revelação ao scroll ---------- */
if (!reduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.sec-head,.svc,.about-in>*,.contact-in>*,.fan-wrap h3').forEach((e, i) => { e.classList.add('rv'); e.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(e); });
}
})();
