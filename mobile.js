/* ===== v29 — interface do celular =====
   • dock de abas embaixo (ícones grandes, sempre à vista)
   • faixa "‹ PROFILE 1/8 ›" com bolinhas mostrando em que aba você está
   • deslizar pro lado troca de aba, com animação + dica na primeira vez */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  const vs = document.getElementById('vscreen'), home = document.getElementById('home');
  const menu = home && home.querySelector('.menu'), head = home && home.querySelector('.profile-head');
  const items = [...document.querySelectorAll('.menu-item')];
  if (!vs || !home || !menu || !items.length) return;
  const $ = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const active = () => items.findIndex(i => i.classList.contains('active'));
  const name = i => (items[i].querySelector('span') || items[i]).textContent.trim();

  /* dock: a barra de abas sai de dentro da tela rolável e vira rodapé fixo */
  vs.appendChild(menu); menu.classList.add('mdock');

  /* faixa de navegação */
  const pager = $('div', 'mpager');
  const prev = $('button', 'mp-arr mp-l', '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'), next = $('button', 'mp-arr mp-r', '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>');
  prev.setAttribute('aria-label', 'aba anterior'); next.setAttribute('aria-label', 'próxima aba');
  const mid = $('div', 'mp-mid', '<b class="mp-name"></b><small class="mp-n"></small>');
  const dots = $('div', 'mp-dots', items.map(() => '<i></i>').join(''));
  pager.append(prev, mid, next, dots);
  head.insertAdjacentElement('afterend', pager);
  const nameEl = mid.querySelector('.mp-name'), nEl = mid.querySelector('.mp-n');

  /* botão de voltar pra tela inicial (o ps do gamepad, que some no celular) */
  const lock = $('button', 'mlock', '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 017 0v3"/></svg>');
  lock.setAttribute('aria-label', 'voltar pra tela inicial');
  head.appendChild(lock);
  lock.addEventListener('click', () => { const b = document.querySelector('#pad [data-p="ps"]'); if (b) b.click(); });

  function sync() {
    const a = Math.max(0, active());
    nameEl.textContent = name(a); nEl.textContent = String(a + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === a));
    const b = menu.children[a]; if (b && b.scrollIntoView) { /* dock cabe inteira, nada a rolar */ }
  }
  let last = active();
  items.forEach((it, i) => it.addEventListener('click', () => {
    home.dataset.dir = i === last ? (home.dataset.dir || 'next') : (i > last ? 'next' : 'prev');
    last = i; sync(); home.scrollTo({ top: 0, behavior: 'smooth' }); learned();
  }));
  sync();
  const step = d => { const n = items[(Math.max(0, active()) + d + items.length) % items.length]; n.click(); if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} } };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));

  /* deslizar pro lado */
  let sx = 0, sy = 0, st = 0, ok = false;
  const scrollerX = el => { for (; el && el !== home; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true; return false; };
  home.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); ok = e.touches.length === 1 && !scrollerX(e.target); }, { passive: true });
  home.addEventListener('touchend', e => {
    if (!ok) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - st < 700) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* dica de "deslize" — aparece até a pessoa aprender (máx. 3 vezes) */
  const hint = $('div', 'mswipe', '<span class="ms-a">‹</span><b>deslize pro lado pra trocar de aba</b><span class="ms-b">›</span>');
  vs.appendChild(hint);
  let hintOn = false, hintT = 0;
  function learned() { if (!hintOn) return; hintOn = false; hint.classList.remove('show'); clearTimeout(hintT); store.set('tutu.swipe.done', '1'); }
  function showHint() {
    if (store.get('tutu.swipe.done') === '1') return;
    const n = +store.get('tutu.swipe.n') || 0; if (n >= 3) return; store.set('tutu.swipe.n', String(n + 1));
    hintOn = true; hintT = setTimeout(() => { hintOn = false; hint.classList.remove('show'); }, 6500);
    setTimeout(() => hintOn && hint.classList.add('show'), 900);
  }
  let wasHidden = home.classList.contains('hidden');
  new MutationObserver(() => { const h = home.classList.contains('hidden'); if (wasHidden && !h) showHint(); wasHidden = h; }).observe(home, { attributes: true, attributeFilter: ['class'] });
  if (!wasHidden) showHint();
})();
