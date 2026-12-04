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
const pd = document.createElement('div'); pd.className = 'lbimg'; pd.hidden = true; lb.img.after(pd);
lb.show = () => { const it = lb.list[lb.i]; lb.cap.textContent = it.t;
  if (it.p) { lb.img.hidden = true; pd.hidden = false; pd.style.backgroundImage = `url(${it.s})`; pd.setAttribute('role', 'img'); pd.setAttribute('aria-label', it.t); }
  else { pd.hidden = true; lb.img.hidden = false; lb.img.src = it.s; lb.img.alt = it.t; } };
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

/* ---------- Cartão 3D: desce com o scroll, vai de um lado ao outro e roda 360º ---------- */
const sec = $('#cartoes'), card = $('#card3d'), shadow = $('#cardShadow'), cF = $('#cFront'), cB = $('#cBack'), cap = $('#cardCaption'), dots = $('#cardDots');
const N = D.cards.length; sec.style.setProperty('--n', N);
D.cards.forEach(c => { new Image().src = c.frente; new Image().src = c.verso; });
if (reduced) { sec.classList.add('static'); const st = $('#cardStage'); st.innerHTML = '';
  D.cards.forEach(c => st.insertAdjacentHTML('beforeend', `<img class="scard" src="${c.frente}" alt="${c.nome}, frente" loading="lazy"><img class="scard" src="${c.verso}" alt="${c.nome}, verso" loading="lazy">`)); }
else {
  D.cards.forEach(() => dots.appendChild(mk('i')));
  let tick = false, lf = -1, lb2 = -1, la = -1;
  const render = () => { tick = false;
    const r = sec.getBoundingClientRect(), vh = innerHeight, vw = innerWidth, cw = card.offsetWidth;
    const p = clamp(-r.top / Math.max(1, r.height - vh)), s = p * (N - 1), th = s * 360;
    const A = Math.max(0, Math.min(vw * .3, (vw - cw) / 2 - 22)), w = Math.sin(Math.PI * s);
    const x = A * w, y = (-.03 + .10 * p) * vh, sc = 1 + .05 * Math.abs(w);
    card.style.transform = `translate3d(${x}px,${y}px,0) rotateZ(${-6 * w}deg) rotateX(${5 * w}deg) rotateY(${th}deg) scale(${sc})`;
    shadow.style.transform = `translate(${x}px,${y + cw * .2587 + 26}px) scaleX(${1 - .25 * Math.abs(w)})`;
    const fi = clamp(Math.floor((th + 90) / 360), 0, N - 1), bi = clamp(Math.floor((th - 90) / 360), 0, N - 1);
    if (fi !== lf) { lf = fi; cF.src = D.cards[fi].frente; } if (bi !== lb2) { lb2 = bi; cB.src = D.cards[bi].verso; }
    const act = clamp(Math.round(s), 0, N - 1);
    if (act !== la) { la = act; const c = D.cards[act]; cap.innerHTML = `<strong>${c.nome}</strong><br>${c.papel}`; [...dots.children].forEach((d, k) => d.classList.toggle('on', k === act)); } };
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(render); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); render();
}

/* ---------- Faixa de mockups ---------- */
const strip = $('#strip');
D.mockupsCartoes.forEach((m, i) => { const b = mk('button', 'tile', `<img src="${m.s}" alt="${m.t}" loading="lazy" draggable="false">`); b.style.cssText = 'border:0;background:none;padding:0;cursor:inherit';
  b.addEventListener('pointermove', e => { if (coarse) return; const r = b.getBoundingClientRect(); b.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg'); b.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 16 + 'deg'); });
  b.addEventListener('click', () => { if (!moved) lb.open(D.mockupsCartoes, i, b); }); strip.appendChild(b); });
let down = false, startX = 0, startL = 0, moved = false;
strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; startX = e.clientX; startL = strip.scrollLeft; });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - startX; if (Math.abs(dx) > 5) { moved = true; strip.classList.add('drag'); } strip.scrollLeft = startL - dx; });
addEventListener('pointerup', () => { if (!down) return; down = false; strip.classList.remove('drag'); setTimeout(() => moved = false, 0); });

/* ---------- Cartazes: carrossel plano, proporção original ---------- */
const track = $('#flowTrack'), fcap = $('#flowCap'); let fi = 0;
const dim = s => { const d = (window.DIMS || {})[s]; return d ? `width="${d[0]}" height="${d[1]}"` : ''; };
const fls = D.posters.map((p, i) => { const b = mk('button', 'fl', `<img src="${p.s}" alt="${p.t}" ${dim(p.s)} draggable="false" ${i > 2 ? 'loading="lazy"' : ''}>`); b.onclick = () => lb.open(D.posters, i, b); track.appendChild(b); return b; });
const fmark = () => { const c = track.scrollLeft + track.clientWidth / 2; let best = 0, bd = 1e9; fls.forEach((b, i) => { const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
  fi = best; fls.forEach((b, i) => b.classList.toggle('on', i === fi)); fcap.textContent = D.posters[fi].t + '  ·  ' + (fi + 1) + '/' + D.posters.length; };
track.addEventListener('scroll', () => requestAnimationFrame(fmark), { passive: true }); addEventListener('resize', fmark); fmark();
const fgo = d => fls[clamp(fi + d, 0, fls.length - 1)].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
$('#flowPrev').onclick = () => fgo(-1); $('#flowNext').onclick = () => fgo(1);
track.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') fgo(-1); if (e.key === 'ArrowRight') fgo(1); });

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
  list.forEach((it, i) => { const b = mk('button', 'item', `<img src="${it.s}" alt="${it.t}" ${dim(it.s)} loading="lazy" decoding="async" draggable="false"><span>${it.t}</span>`); b.style.animationDelay = Math.min(i, 12) * 35 + 'ms'; b.onclick = () => lb.open(list, i, b); grid.appendChild(b); });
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
<li><a href="${C.tiktok}" target="_blank" rel="noopener">TikTok</a></li>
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
/* ---------- CVs (protegidos) ---------- */
const cvG = $('#cvGrid'), cvs = Array.from({ length: C.cvCount || 0 }, (_, i) => { const n = String(i + 1).padStart(2, '0'); return { t: 'Modelo ' + n, s: `assets/cvs/modelo-${n}.webp`, p: 1 }; });
let shown = 0;
const moreCv = () => { cvs.slice(shown, shown + 8).forEach((m, k) => { const i = shown + k, b = mk('button', 'cv protect', `<span>${m.t}</span>`); b.type = 'button'; b.style.backgroundImage = `url(${m.s})`; b.setAttribute('aria-label', 'Ver ' + m.t); b.onclick = () => lb.open(cvs, i, b); cvG.appendChild(b); });
  shown = Math.min(cvs.length, shown + 8); $('#cvMore').hidden = shown >= cvs.length; };
$('#cvMore').onclick = moreCv; moreCv();
$('#cvAsk').href = `https://wa.me/${C.whatsapp}?text=` + encodeURIComponent(msgBase + 'Gostaria de pedir um CV profissional.'); $('#cvAsk').target = '_blank'; $('#cvAsk').rel = 'noopener';
$('#waFloat').href = `https://wa.me/${C.whatsapp}?text=` + encodeURIComponent(msgBase + 'Gostaria de pedir um orçamento.');

/* ---------- Protecção contra cópia casual (não impede capturas de ecrã) ---------- */
const typing = () => /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
['contextmenu', 'dragstart'].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest && !e.target.closest('input,textarea,select') && e.target.closest('img,.protect,.lb,.fl,.item,.tile,.card3d')) e.preventDefault(); }));
['copy', 'cut'].forEach(ev => document.addEventListener(ev, e => { if (!typing()) e.preventDefault(); }));
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && 'spuc'.includes(e.key.toLowerCase()) && !typing()) e.preventDefault(); });
})();
