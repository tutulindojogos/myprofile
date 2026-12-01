/* ===== v31 — exclusivo ✦ =====
   carta holográfica · relógio · cursor de vidro · brilhos no mouse · "burst" no clique
   Tudo reage só ao mouse (nada fica rodando parado), e some no modo leve (tecla Q) e no celular. */
(function () {
  const B = document.body, REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches && matchMedia('(min-width: 901px)').matches;
  const lite = () => B.classList.contains('lite');

  /* relógio */
  const clk = document.querySelector('#sysClock b');
  if (clk) { const tick = () => { clk.textContent = new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}); }; tick(); setInterval(tick, 20000); }

  /* vídeo de fundo pausa quando a aba está escondida (poupa CPU/GPU/bateria) */
  const bgv = document.getElementById('bgv');
  if (bgv) document.addEventListener('visibilitychange', () => { try { document.hidden ? bgv.pause() : bgv.play(); } catch (e) {} });

  if (!fine) return;

  /* --- carta: inclina e espalha o brilho seguindo o mouse (só quando ele está perto) --- */
  const card = document.querySelector('.holo'), hc = card && card.querySelector('.hc');
  let raf = 0, px = 0, py = 0;
  function tilt() {
    raf = 0; if (!hc) return;
    const r = card.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const nx = Math.max(-1, Math.min(1, (px - cx) / (innerWidth * .45))), ny = Math.max(-1, Math.min(1, (py - cy) / (innerHeight * .45)));
    hc.style.setProperty('--ry', (nx * 14).toFixed(1) + 'deg'); hc.style.setProperty('--rx', (-ny * 12).toFixed(1) + 'deg');
    hc.style.setProperty('--mx', (50 + nx * 40).toFixed(0) + '%'); hc.style.setProperty('--my', (40 + ny * 40).toFixed(0) + '%');
    hc.style.setProperty('--gx', (nx * 14).toFixed(0) + 'px'); hc.style.setProperty('--gy', (ny * 14).toFixed(0) + 'px');
  }

  /* --- cursor de vidro: ponto + anel que desliza atrás e cresce em cima de botões --- */
  const dot = document.createElement('i'), ring = document.createElement('i'); dot.className = 'cur-dot'; ring.className = 'cur-ring';
  B.append(ring, dot);
  let mx = -99, my = -99, rx = -99, ry = -99, crun = 0, seen = 0;
  const HOT = 'a,button,input,select,textarea,label,.menu-item,.link-card,.gm,.clip,.tr,[role=button]';
  function cur() {
    rx += (mx - rx) * .22; ry += (my - ry) * .22;
    ring.style.transform = 'translate3d(' + (rx - 17) + 'px,' + (ry - 17) + 'px,0)';
    crun = (Math.abs(mx - rx) + Math.abs(my - ry) > .4) ? requestAnimationFrame(cur) : 0;
  }
  const showCur = on => document.documentElement.classList.toggle('ccur', on);

  /* --- brilhos + burst (um canvas só, desenha apenas quando tem algo vivo) --- */
  let cv, x, W = 0, H = 0, dpr = 1;
  const P = [], R = []; let run = 0, lx = -99, ly = -99, last = 0;
  if (!REDUCE) {
    cv = document.createElement('canvas'); cv.id = 'sparkTrail'; B.appendChild(cv); x = cv.getContext('2d');
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
  }
  function star(R0) {
    x.beginPath(); x.moveTo(0, -R0);
    x.quadraticCurveTo(R0 * .16, -R0 * .16, R0, 0); x.quadraticCurveTo(R0 * .16, R0 * .16, 0, R0);
    x.quadraticCurveTo(-R0 * .16, R0 * .16, -R0, 0); x.quadraticCurveTo(-R0 * .16, -R0 * .16, 0, -R0); x.fill();
  }
  function frame(t) {
    x.clearRect(0, 0, W, H); x.fillStyle = '#fff';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i], k = (t - p.t0) / p.life;
      if (k >= 1) { P.splice(i, 1); continue; }
      p.x += p.vx; p.y += p.vy; p.vy += .012; p.vx *= p.drag;
      const a = (1 - k) * (k < .15 ? k / .15 : 1), s = p.s * (1 - k * .5);
      x.save(); x.translate(p.x, p.y); x.rotate(p.r + k * p.spin);
      x.globalAlpha = a * .3; star(s * 2.1); x.globalAlpha = a; star(s); x.restore(); // brilho falso: estrela maior e fraca por trás (sem shadowBlur, que é caro)
    }
    for (let i = R.length - 1; i >= 0; i--) {
      const q = R[i], k = (t - q.t0) / 520; if (k >= 1) { R.splice(i, 1); continue; }
      const e = 1 - Math.pow(1 - k, 3);
      x.globalAlpha = (1 - k) * .85; x.strokeStyle = '#fff'; x.lineWidth = 1.6 * (1 - k) + .4;
      x.beginPath(); x.arc(q.x, q.y, 6 + e * 34, 0, 6.2832); x.stroke();
    }
    x.globalAlpha = 1;
    if (P.length || R.length) run = requestAnimationFrame(frame); else { run = 0; x.clearRect(0, 0, W, H); }
  }
  const kick = () => { if (!run) run = requestAnimationFrame(frame); };

  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    px = e.clientX; py = e.clientY; mx = px; my = py;
    if (!seen) { seen = 1; rx = mx; ry = my; if (!lite()) showCur(true); }
    if (lite()) { showCur(false); } else { showCur(true); dot.style.transform = 'translate3d(' + (mx - 3) + 'px,' + (my - 3) + 'px,0)'; if (!crun) crun = requestAnimationFrame(cur); }
    const t = e.target; ring.classList.toggle('hot', !!(t && t.closest && t.closest(HOT)));
    /* carta */
    if (card && !REDUCE) { if (px > 520) { if (card._on) { card._on = 0; hc.style.cssText = ''; } } else { card._on = 1; if (!raf) raf = requestAnimationFrame(tilt); } }
    /* rastro */
    if (REDUCE || lite()) return;
    const now = performance.now(), d = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (d < 22 || now - last < 32) return; lx = e.clientX; ly = e.clientY; last = now;
    P.push({ x: e.clientX + (Math.random() - .5) * 8, y: e.clientY + (Math.random() - .5) * 8, vx: (Math.random() - .5) * .5, vy: Math.random() * .3 - .1, drag: 1,
      s: 3 + Math.random() * 4, r: Math.random() * 1.2, spin: (Math.random() - .5) * 2, t0: now, life: 600 + Math.random() * 400 });
    if (P.length > 26) P.shift(); kick();
  }, { passive: true });
  addEventListener('pointerleave', () => { showCur(false); }, { passive: true });
  document.addEventListener('mouseleave', () => showCur(false)); document.addEventListener('mouseenter', () => { if (seen && !lite()) showCur(true); });

  /* clique: anel de vidro + estrelinhas saindo do ponto */
  addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button !== 0 || REDUCE || lite()) return;
    const now = performance.now(); R.push({ x: e.clientX, y: e.clientY, t0: now });
    for (let i = 0; i < 7; i++) { const a = i / 7 * 6.2832 + Math.random() * .5, v = 1.6 + Math.random() * 1.8;
      P.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, drag: .93, s: 2.4 + Math.random() * 3, r: Math.random() * 3, spin: (Math.random() - .5) * 3, t0: now, life: 520 + Math.random() * 280 }); }
    while (P.length > 40) P.shift(); kick();
    ring.classList.add('press'); setTimeout(() => ring.classList.remove('press'), 160);
  }, { passive: true, capture: true });
})();
