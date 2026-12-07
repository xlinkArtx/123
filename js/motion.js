/* LinkArt v5, movimento e interactividade. JS puro, sem bibliotecas. Tudo o que é decorativo desliga com prefers-reduced-motion. */
(() => {
'use strict';
const D = window.LINKART, C = D.config;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const body = document.body;

/* ---------- Tema da cena (cor de fundo, texto, destaque) ---------- */
function applyTheme(theme, bg) {
  body.dataset.theme = theme; body.style.setProperty('--scene-bg', bg);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = bg;
}

/* ---------- Hero com cenas ---------- */
const I = n => 'assets/recortes/' + n;
const o = (src, l, t, w, r, d, cls) => ({ src, l, t, w, r, d, cls: cls || '' });
const SC = [
  { // 0 Cartões
    lines: ['CARTÕES QUE', 'FECHAM <em>NEGÓCIO.</em>'], p: 'Cartões de visita com QR code que levam o cliente directo ao teu WhatsApp.', cta: ['Ver cartões', '#cartoes'],
    objs: [o(I('cartao-linkart-frente.webp'), 6, 10, 66, -9, 14, 'card'), o(I('cartao-linkart-verso.webp'), 36, 50, 56, 8, 26, 'card'),
      o(I('cartao-cstudio-frente.webp'), 0, 64, 30, -14, 48, 'card'), o(I('cartao-autogui-frente.webp'), 68, 4, 30, 12, 40, 'card'), o('dot', 62, 38, 11, 0, 60), o('ring', 2, 30, 14, 0, 36)] },
  { // 1 Cartazes
    lines: ['CARTAZES QUE', 'FAZEM <em>PARAR.</em>'], p: 'Cartazes e flyers prontos a postar e a imprimir.', cta: ['Ver cartazes', '#cartazes'],
    objs: [o(I('cartaz-yogurt.webp'), 12, 4, 44, -7, 16, 'poster'), o(I('cartaz-jafar.webp'), 46, 20, 40, 8, 30, 'poster'), o('stars', 8, 76, 40, -6, 46), o('dot', 80, 4, 12, 0, 56)] },
  { // 2 Logótipos
    lines: ['LOGÓTIPOS', 'QUE <em>FICAM.</em>'], p: 'Um símbolo, cores e letras que tornam a tua marca reconhecível.', cta: ['Ver portefólio', '#portfolio'],
    objs: [o(I('logo-autogui.webp'), 4, 6, 62, -4, 14), o(I('logo-daniel-vaz.webp'), 38, 46, 56, 3, 24), o('assets/logotipos/jlc.webp', 0, 58, 28, -8, 44, 'tl'), o('assets/logotipos/decisoes.webp', 72, 4, 26, 9, 38, 'tl'), o('ring', 80, 70, 14, 0, 54)] },
  { // 3 Dezembro
    lines: ['DEZEMBRO É', 'TEMPO DE <em>LIGAR</em>', 'A TUA MARCA.'], p: 'Logótipos, cartazes, cartões e flyers que ajudam o teu negócio a vender.', cta: ['Pedir o meu cartão', '#dezembro'],
    objs: [o(I('campanha-dezembro.webp'), 20, 2, 58, 4, 14, 'poster'), o(I('cartao-cstudio-frente.webp'), 0, 62, 36, -12, 40, 'card'), o(I('cartao-linkart-verso.webp'), 62, 70, 36, 10, 30, 'card'), o('dot', 74, 8, 12, 0, 58)] },
  { // 4 Vídeo
    lines: ['DESIGN QUE', 'TAMBÉM <em>SE MEXE.</em>'], p: 'Anúncios curtos, páginas de encomenda e cartões digitais.', cta: ['Ver vídeos', '#video'],
    objs: [o('phone', 32, 0, 36, 0, 12), o('assets/video/anuncio-pizzaria-poster.webp', 4, 40, 26, -10, 40, 'tl vt'), o('assets/video/site-catalogo-whatsapp-poster.webp', 70, 46, 26, 9, 32, 'tl vt'), o('dot', 8, 10, 10, 0, 56)] }
].map((s, i) => Object.assign(s, D.cenas[i]));

const hero = $('#heroS'), copy = $('#h2Copy'), stage = $('#h2Stage'), dock = $('#dock'), pp = $('#dockPP');
let cur = 0, timer = null, playing = !reduced, heroVisible = true, lastUser = 0;
const objHTML = ob => {
  const st = `left:${ob.l}%;top:${ob.t}%;width:${ob.w}%;--d:${ob.d};--r:${ob.r}deg`;
  if (ob.src === 'dot') return `<div class="px" style="${st}"><i class="f-dot"></i></div>`;
  if (ob.src === 'ring') return `<div class="px" style="${st}"><i class="f-ring"></i></div>`;
  if (ob.src === 'stars') return `<div class="px" style="${st}"><i class="f-stars">★★★★★</i></div>`;
  if (ob.src === 'phone') return `<div class="px" style="${st}"><div class="phone mini"><div class="phone-in"><video class="hv" muted loop playsinline preload="none" poster="assets/video/cartao-digital-demo-poster.webp" src="assets/video/cartao-digital-demo.mp4"></video></div></div></div>`;
  return `<div class="px" style="${st}"><img class="ob ${ob.cls}" src="${ob.src}" alt="" draggable="false" ${ob.lazy === false ? '' : 'loading="lazy"'} style="--r:${ob.r}deg"></div>`;
};
SC.forEach((s, i) => {
  const txt = document.createElement('div'); txt.className = 'h2-txt'; txt.id = 'tp' + i; txt.setAttribute('role', 'tabpanel'); txt.setAttribute('aria-labelledby', 'tb' + i);
  txt.innerHTML = `<p class="h2-title">${s.lines.map((l, k) => `<span class="ln"><span style="--k:${k}">${l}</span></span>`).join('')}</p><p class="h2-p">${s.p}</p><div class="actions"><a class="btn primary" href="${s.cta[1]}">${s.cta[0]}</a><a class="btn ghost" href="#contacto">Solicitar um orçamento</a></div>`;
  copy.appendChild(txt);
  const g = document.createElement('div'); g.className = 'sc'; g.dataset.i = i; g.innerHTML = s.objs.map(objHTML).join(''); stage.appendChild(g);
  const b = document.createElement('button'); b.type = 'button'; b.id = 'tb' + i; b.className = 'dk'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'tp' + i);
  const th = ['assets/recortes/cartao-linkart-frente.webp', 'assets/recortes/cartaz-yogurt.webp', 'assets/recortes/logo-autogui.webp', 'assets/recortes/campanha-dezembro.webp', 'assets/video/cartao-digital-demo-poster.webp'][i];
  b.innerHTML = `<img src="${th}" alt="" width="40" height="40" loading="lazy"><span>${s.dock}</span><i class="bar"></i>`;
  b.onclick = () => { lastUser = Date.now(); setScene(i); schedule(); };
  b.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + SC.length) % SC.length; setScene(n); schedule(); $('#tb' + n).focus(); } });
  dock.appendChild(b);
});
const scs = $$('.sc', stage), txts = $$('.h2-txt', copy), dks = $$('.dk', dock);
function setScene(i) {
  const prev = cur; cur = i; hero.dataset.scene = i; const s = SC[i];
  hero.style.setProperty('--ac', s.ac); hero.style.setProperty('--bg', s.bg);
  scs.forEach((e, k) => { e.classList.toggle('on', k === i); e.classList.toggle('out', k === prev && k !== i); if (k === prev && k !== i) setTimeout(() => e.classList.remove('out'), 800); });
  txts.forEach((e, k) => { e.classList.toggle('on', k === i); });
  dks.forEach((e, k) => { e.classList.toggle('on', k === i); e.setAttribute('aria-selected', k === i); e.tabIndex = k === i ? 0 : -1; e.style.setProperty('--run', ''); });
  const bar = dks[i]; bar.classList.remove('run'); void bar.offsetWidth; if (playing) bar.classList.add('run');
  if (heroActive) applyTheme(s.theme, s.bg);
  scs.forEach((e, k) => $$('img.ob', e).forEach(im => { if (k === i || k === (i + 1) % SC.length) im.loading = 'eager'; }));
  const hv = $('.hv'); if (hv) { if (i === 4 && heroVisible && !reduced) hv.play().catch(() => {}); else hv.pause(); }
}
function schedule() { clearTimeout(timer); if (!playing || !heroVisible) return; timer = setTimeout(() => setScene((cur + 1) % SC.length) || schedule(), 6000); }
function setPlaying(v) { playing = v; pp.textContent = v ? 'Pausar' : 'Retomar'; pp.setAttribute('aria-label', v ? 'Pausar a troca automática' : 'Retomar a troca automática'); dks[cur].classList.toggle('run', v); if (v) { dks[cur].classList.remove('run'); void dks[cur].offsetWidth; dks[cur].classList.add('run'); } schedule(); }
pp.onclick = () => setPlaying(!playing);
if (reduced) pp.hidden = true;
['pointerenter', 'focusin'].forEach(ev => hero.addEventListener(ev, e => { if (ev === 'pointerenter' && e.pointerType !== 'mouse') return; clearTimeout(timer); dks[cur].style.animationPlayState = 'paused'; }));
['pointerleave', 'focusout'].forEach(ev => hero.addEventListener(ev, () => { dks[cur].style.animationPlayState = ''; setScene(cur); schedule(); }));
hero.addEventListener('touchstart', () => { clearTimeout(timer); }, { passive: true });
hero.addEventListener('touchend', () => { setTimeout(schedule, 8000); }, { passive: true });
/* arrastar na horizontal para mudar de cena (telemóvel) */
let tx0 = null; hero.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
hero.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; tx0 = null; if (Math.abs(dx) > 60) { setScene((cur + (dx < 0 ? 1 : -1) + SC.length) % SC.length); } }, { passive: true });
addEventListener('keydown', e => { if (!heroVisible || !lb0hidden() || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return; if (e.key === 'ArrowRight') { setScene((cur + 1) % SC.length); schedule(); } if (e.key === 'ArrowLeft') { setScene((cur + SC.length - 1) % SC.length); schedule(); } });
const lb0hidden = () => $('#lb').hidden;

let heroActive = true;
setScene(0); dks[0].classList.remove('run'); if (playing) dks[0].classList.add('run'); schedule();

/* só anima o hero quando está visível */
new IntersectionObserver(es => es.forEach(e => { heroVisible = e.isIntersecting; hero.classList.toggle('paused', !heroVisible); if (heroVisible) { schedule(); setScene(cur); } else { clearTimeout(timer); const hv = $('.hv'); hv && hv.pause(); } }), { threshold: .12 }).observe(hero);

/* rato: parallax em profundidade (só com rato e sem movimento reduzido) */
if (!reduced && fine) {
  let mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0;
  const loop = () => { mx += (tmx - mx) * .08; my += (tmy - my) * .08; hero.style.setProperty('--mx', mx.toFixed(3)); hero.style.setProperty('--my', my.toFixed(3)); raf = (Math.abs(tmx - mx) > .002 || Math.abs(tmy - my) > .002) ? requestAnimationFrame(loop) : 0; };
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - .5; tmy = (e.clientY - r.top) / r.height - .5; if (!raf) raf = requestAnimationFrame(loop); });
  hero.addEventListener('pointerleave', () => { tmx = 0; tmy = 0; if (!raf) raf = requestAnimationFrame(loop); });
}

/* ---------- Mudança de cor entre secções ---------- */
if ('IntersectionObserver' in window) {
  const secs = $$('[data-bg]');
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
    if (e.target === hero) { heroActive = true; applyTheme(SC[cur].theme, SC[cur].bg); }
    else { heroActive = false; applyTheme(e.target.dataset.theme || 'dark', e.target.dataset.bg); } }), { rootMargin: '-50% 0px -49.9% 0px', threshold: 0 });
  io.observe(hero); secs.forEach(s => io.observe(s));
}
applyTheme(SC[0].theme, SC[0].bg);

/* ---------- Parallax de scroll: números de índice, hero ---------- */
if (!reduced) {
  const heads = $$('.sec-head[data-n]'); let tick = false;
  const upd = () => { tick = false; const vh = innerHeight, y = scrollY;
    if (heroVisible) hero.style.setProperty('--sy', Math.min(y, vh * 1.2));
    heads.forEach(h => { const r = h.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; h.style.setProperty('--py', ((r.top - vh / 2) * -.14).toFixed(1) + 'px'); }); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener('resize', upd); upd();
}

/* ---------- Carrossel de cartazes com scroll fixo (só em computador) ---------- */
const wrap = $('#pinWrap'), pinIn = $('#pinIn'), track = $('#flowTrack');
const pinMQ = matchMedia('(min-width: 901px) and (pointer: fine)');
let pinned = false, pinH = 0;
const fls = () => $$('.fl', track);
const curIdx = () => Math.max(0, fls().findIndex(b => b.classList.contains('on')));
const pinGo = idx => { const b = fls()[clamp(idx, 0, fls().length - 1)], sw = track.scrollWidth - track.clientWidth; if (sw <= 0) return; const p = clamp((b.offsetLeft + b.offsetWidth / 2 - track.clientWidth / 2) / sw);
  const top = wrap.getBoundingClientRect().top + scrollY; scrollTo({ top: top + p * (pinH - innerHeight), behavior: 'smooth' }); };
const pinSize = () => { const sw = track.scrollWidth - track.clientWidth; pinH = innerHeight + Math.max(0, sw) * .9; wrap.style.height = pinH + 'px'; };
const pinRender = () => { if (!pinned) return; const r = wrap.getBoundingClientRect(), sw = track.scrollWidth - track.clientWidth; const p = clamp(-r.top / Math.max(1, pinH - innerHeight)); track.scrollLeft = p * sw; };
const pinOn = () => { if (pinned) return; pinned = true; wrap.classList.add('pinned'); pinSize(); pinRender();
  $('#flowPrev').onclick = () => pinGo(curIdx() - 1); $('#flowNext').onclick = () => pinGo(curIdx() + 1); };
const pinOff = () => { if (!pinned) return; pinned = false; wrap.classList.remove('pinned'); wrap.style.height = ''; $('#flowPrev').onclick = () => fls()[clamp(curIdx() - 1, 0, fls().length - 1)].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); $('#flowNext').onclick = () => fls()[clamp(curIdx() + 1, 0, fls().length - 1)].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); };
const pinCheck = () => { if (pinMQ.matches && !reduced) { pinOn(); pinSize(); pinRender(); } else pinOff(); };
addEventListener('scroll', () => requestAnimationFrame(pinRender), { passive: true }); addEventListener('resize', pinCheck); pinMQ.addEventListener('change', pinCheck);
track.addEventListener('keydown', e => { if (!pinned) return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); pinGo(curIdx() + (e.key === 'ArrowRight' ? 1 : -1)); } }, true);
$$('.fl img', track).forEach(im => im.addEventListener('load', pinCheck)); addEventListener('load', pinCheck); pinCheck();

/* ---------- Vídeos: tocam só quando visíveis (os sem som); nunca em movimento reduzido ---------- */
if (!reduced && 'IntersectionObserver' in window) {
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (v.dataset.auto === '1') v.play().then(() => v.closest('.vcard') && v.closest('.vcard').classList.add('playing')).catch(() => {}); } else v.pause(); }), { threshold: .45 });
  const cd = $('#cdigVid'); cd.dataset.auto = '1'; vio.observe(cd);
  (window.VCARDS || []).forEach(c => { if (c.v.loop) { c.v.dataset.auto = '1'; } vio.observe(c.v); });
}

/* ---------- Cursor personalizado (só com rato) ---------- */
const cur0 = $('#cur');
if (fine && !reduced && cur0) {
  body.classList.add('has-cur'); let x = -50, y = -50, tx = -50, ty = -50, raf = 0, shown = false;
  const lbl = $('span', cur0);
  const loop = () => { x += (tx - x) * .22; y += (ty - y) * .22; cur0.style.transform = `translate3d(${x}px,${y}px,0)`; raf = (Math.abs(tx - x) > .3 || Math.abs(ty - y) > .3) ? requestAnimationFrame(loop) : 0; };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; if (!shown) { shown = true; x = tx; y = ty; cur0.classList.add('show'); } if (!raf) raf = requestAnimationFrame(loop); });
  document.addEventListener('pointerleave', () => { shown = false; cur0.classList.remove('show'); });
  document.addEventListener('pointerover', e => { const t = e.target.closest && e.target.closest('[data-cur],a,button,.btn,input,select,textarea'); if (!t) { cur0.classList.remove('big', 'lab'); lbl.textContent = ''; return; }
    const l = t.dataset && t.dataset.cur; if (l) { lbl.textContent = l; cur0.classList.add('big', 'lab'); } else { lbl.textContent = ''; cur0.classList.add('big'); cur0.classList.remove('lab'); } });
}

/* ---------- Botões magnéticos ---------- */
if (fine && !reduced) $$('.btn,.top .pill,.dock-pp').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${clamp(((e.clientX - r.left) / r.width - .5) * 16, -8, 8).toFixed(1)}px,${clamp(((e.clientY - r.top) / r.height - .5) * 16, -8, 8).toFixed(1)}px)`; });
  b.addEventListener('pointerleave', () => { b.style.transform = ''; });
});
})();
