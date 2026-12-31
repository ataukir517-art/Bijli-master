// Bijli Master: sound, vibration, spark, power-on animation aur per-level stars.
// Game ke functions ko wrap karta hai; purana logic (testPower, loadLevel...) waisa hi rehta hai.
(function () {
  const STARS_KEY = 'bijli_master_stars';
  const MISTAKES_KEY = 'bijli_master_mistakes';
  const MUTE_KEY = 'bijli_master_muted';
  const WIN_DELAY = 1800;

  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const readMap = k => { try { return JSON.parse(read(k)) || {}; } catch (e) { return {}; } };

  const svg = document.getElementById('board');

  /* ---------- Style ---------- */
  const style = document.createElement('style');
  style.textContent = `
    .fx-header { flex-wrap: wrap; gap: 6px; }
    .fx-header > div:last-child { gap: 6px; margin-left: auto; }
    .fx-header h1, .fx-header > div:first-child > div, #levelBadge, #liveRatingBadge { white-space: nowrap; }
    @media (max-width: 420px) {
      .fx-header { padding-left: 10px; padding-right: 10px; }
      .fx-header > div:first-child > div { letter-spacing: 0; }
      .fx-header h1 { font-size: 16px; }
      #levelBadge, #liveRatingBadge { font-size: 11px; padding-left: 8px; padding-right: 8px; }
    }
    .fx-spin { transform-box: view-box; animation: fx-spin .7s linear infinite; }
    @keyframes fx-spin { to { transform: rotate(360deg); } }
    .fx-hum { animation: fx-hum .12s linear infinite; }
    @keyframes fx-hum { 50% { transform: translateY(1px); } }
    .fx-halo { pointer-events: none; animation: fx-breathe 1.6s ease-in-out infinite; }
    @keyframes fx-breathe { 0%,100% { opacity: .75; } 50% { opacity: 1; } }
    .fx-current { fill: none; stroke: #fff7c2; stroke-width: 2.6; stroke-linecap: round;
      stroke-dasharray: .1 18; pointer-events: none; filter: drop-shadow(0 0 3px #fde047);
      animation: fx-flow .7s linear infinite; }
    @keyframes fx-flow { to { stroke-dashoffset: -18.1; } }
    .fx-flash { position: absolute; inset: 0; pointer-events: none; background: #fff7d6;
      animation: fx-flash .35s ease-out forwards; }
    @keyframes fx-flash { from { opacity: .55; } to { opacity: 0; } }
    .fx-warn { position: absolute; left: 14px; right: 14px; top: 16px; pointer-events: none;
      background: rgba(127,29,29,.94); border: 1px solid #f87171; color: #fee2e2; border-radius: 12px;
      padding: 8px 10px; font-size: 12px; font-weight: 700; text-align: center; }
    .fx-modal { position: fixed; inset: 0; z-index: 40; background: rgba(0,0,0,.72);
      display: flex; align-items: center; justify-content: center; padding: 16px; }
    .fx-card { width: 100%; max-width: 300px; max-height: 100%; overflow-y: auto; background: #18181b;
      border: 1px solid rgba(16,185,129,.45); border-radius: 18px; padding: 18px; text-align: center; }
    .fx-stars { display: flex; justify-content: center; gap: 10px; font-size: 44px; line-height: 1.1; margin: 8px 0; }
    .fx-star { color: #3f3f46; }
    .fx-star.on { color: #fbbf24; text-shadow: 0 0 14px rgba(251,191,36,.7);
      animation: fx-pop .45s cubic-bezier(.2,1.6,.4,1) both; }
    @keyframes fx-pop { from { transform: scale(0) rotate(-40deg); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    .fx-btn { display: block; width: 100%; padding: 11px; border-radius: 12px; font-size: 12px; font-weight: 700; margin-top: 8px; }
  `;
  document.head.appendChild(style);

  /* ---------- Sound (Web Audio) ---------- */
  let ctx = null, noiseBuf = null;
  let muted = read(MUTE_KEY) === '1';

  function audio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return ctx;
  }
  // Mobile browsers: audio pehle tap par hi chalu hota hai
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev =>
    document.addEventListener(ev, () => { if (!muted) audio(); }, { capture: true, passive: true }));

  function envelope(at, dur, vol) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.001, at + dur);
    g.connect(ctx.destination);
    return g;
  }
  function tone(type, f1, f2, delay, dur, vol) {
    const at = ctx.currentTime + delay, o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f1, at);
    o.frequency.exponentialRampToValueAtTime(f2, at + dur);
    o.connect(envelope(at, dur, vol));
    o.start(at); o.stop(at + dur);
  }
  function noise(filterType, freq, delay, dur, vol) {
    const at = ctx.currentTime + delay, s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noiseBuf;
    f.type = filterType; f.frequency.value = freq;
    s.connect(f); f.connect(envelope(at, dur, vol));
    s.start(at, Math.random() * 0.5); s.stop(at + dur);
  }

  const SOUNDS = {
    wire() {                                   // terminal me wire "click-lock"
      noise('highpass', 2500, 0, 0.025, 0.35);
      tone('square', 1900, 900, 0, 0.025, 0.12);
      noise('bandpass', 1500, 0.045, 0.035, 0.45);
      tone('triangle', 320, 150, 0.045, 0.06, 0.25);
    },
    success() {                                // breaker "clack" + chime
      noise('lowpass', 2200, 0, 0.07, 0.8);
      tone('sine', 150, 55, 0, 0.14, 0.6);
      noise('highpass', 3000, 0.05, 0.03, 0.3);
      [659, 831, 988, 1319].forEach((f, i) => tone('sine', f, f, 0.22 + i * 0.09, 0.5, 0.16));
    },
    zap() {                                    // short circuit spark / buzz
      tone('sawtooth', 110, 60, 0, 0.45, 0.28);
      tone('square', 1800, 90, 0, 0.12, 0.18);
      noise('highpass', 1200, 0, 0.12, 0.7);
      for (let i = 0; i < 12; i++) noise('bandpass', 2000 + Math.random() * 4000, 0.04 + Math.random() * 0.4, 0.02, 0.6);
    }
  };
  function play(name) {
    if (muted || !audio()) return;
    try { SOUNDS[name](); } catch (e) {}
  }

  /* ---------- Mute button (header) ---------- */
  const muteBtn = document.createElement('button');
  muteBtn.type = 'button';
  muteBtn.id = 'muteBtn';
  muteBtn.className = 'text-xs bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 w-7 h-7 shrink-0 rounded-full';
  function paintMute() {
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? 'Awaaz chalu karein' : 'Awaaz band karein');
  }
  muteBtn.onclick = () => {
    muted = !muted;
    write(MUTE_KEY, muted ? '1' : '0');
    paintMute();
    play('wire');
  };
  paintMute();
  const badge = document.getElementById('levelBadge');
  badge.parentElement.parentElement.classList.add('fx-header');
  badge.parentElement.insertBefore(muteBtn, badge.parentElement.firstChild);

  /* ---------- Cleanup ---------- */
  let winTimer = null, sparkFrame = null;

  function clearFx() {
    clearTimeout(winTimer);
    cancelAnimationFrame(sparkFrame);
    document.querySelectorAll('.fx-modal, .fx-flash, .fx-warn, .fx-sparks').forEach(el => el.remove());
    boardWrap.classList.remove('shake');
  }

  /* ---------- Short circuit ---------- */
  function sparks(ids, message) {
    const terms = LEVELS[curLevel].terminals.filter(t => ids.has(t.id));
    const layer = svgEl('g', { class: 'fx-sparks', 'pointer-events': 'none' });
    const bits = [], cores = [];
    terms.forEach(t => {
      const core = svgEl('circle', { cx: t.x, cy: t.y, r: 8, fill: '#fffbe6' });
      layer.appendChild(core);
      cores.push(core);
      for (let i = 0; i < 18; i++) {
        const line = svgEl('line', {
          stroke: ['#ffffff', '#fde047', '#fb923c'][i % 3],
          'stroke-width': 1.2 + Math.random() * 1.6, 'stroke-linecap': 'round'
        });
        layer.appendChild(line);
        const a = Math.random() * Math.PI * 2, v = 50 + Math.random() * 120;
        bits.push({ line, x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v });
      }
    });
    svg.appendChild(layer);

    const LIFE = 700, start = performance.now();
    (function frame(now) {
      const p = Math.min(1, Math.max(0, (now - start) / LIFE)), s = p * LIFE / 1000;
      bits.forEach(b => {
        const x = b.x + b.vx * s, y = b.y + b.vy * s + 110 * s * s, tail = 0.07 * (1 - p);
        b.line.setAttribute('x1', x); b.line.setAttribute('y1', y);
        b.line.setAttribute('x2', x - b.vx * tail); b.line.setAttribute('y2', y - b.vy * tail);
        b.line.setAttribute('opacity', 1 - p);
      });
      cores.forEach(c => {
        c.setAttribute('r', 8 + 14 * p);
        c.setAttribute('opacity', Math.max(0, 0.9 - p * 2));
      });
      if (p < 1) sparkFrame = requestAnimationFrame(frame);
      else layer.remove();
    })(start);

    const flash = document.createElement('div');
    flash.className = 'fx-flash';
    const warn = document.createElement('div');
    warn.className = 'fx-warn';
    warn.textContent = message;
    boardWrap.append(flash, warn);
    setTimeout(() => flash.remove(), 400);
    setTimeout(() => warn.remove(), 2200);

    boardWrap.classList.remove('shake');
    void boardWrap.offsetWidth;
    boardWrap.classList.add('shake');
  }

  /* ---------- Power ON animation ---------- */
  function fan(parent, cx, cy, overlay) {
    const g = svgEl('g', { 'pointer-events': 'none' });
    if (overlay) g.appendChild(svgEl('circle', { cx, cy, r: 27, fill: '#18181b', stroke: '#38bdf8', 'stroke-width': 2 }));
    const rotor = svgEl('g', { class: 'fx-spin' });
    rotor.style.transformOrigin = `${cx}px ${cy}px`;
    [0, 90, 180, 270].forEach(a => rotor.appendChild(svgEl('ellipse', {
      cx, cy: cy - 12, rx: 6.5, ry: 12, fill: '#38bdf8', transform: `rotate(${a} ${cx} ${cy})`
    })));
    rotor.appendChild(svgEl('circle', { cx, cy, r: 6, fill: '#18181b', stroke: '#e4e4e7', 'stroke-width': 1.5 }));
    g.appendChild(rotor);
    parent.appendChild(g);
  }

  function halo(parent, cx, cy, color, r, id) {
    const grad = svgEl('radialGradient', { id });
    [[0, .85], [0.45, .4], [1, 0]].forEach(([o, a]) =>
      grad.appendChild(svgEl('stop', { offset: o, 'stop-color': color, 'stop-opacity': a })));
    // parts ke andar hi rakha hai, taaki renderParts ke saath saaf ho jaye
    parent.appendChild(grad);
    parent.appendChild(svgEl('circle', { cx, cy, r, fill: `url(#${id})`, class: 'fx-halo' }));
  }

  function animateLoads() {
    LEVELS[curLevel].parts.forEach((p, i) => {
      const g = partsLayer.children[i];
      if (!g) return;
      const label = (p.label || '').toUpperCase();
      const cx = p.x + p.w / 2, cy = p.y + p.h / 2 + 6;
      const rotor = g.querySelector('[data-rotor]');   // 3D fan / exhaust
      const motor = g.querySelector('[data-motor]');   // 3D motor / pump
      if (rotor) {
        rotor.setAttribute('class', 'fx-spin');
        rotor.style.transformOrigin = `${cx}px ${cy}px`;
      } else if (motor) {
        motor.setAttribute('class', 'fx-hum');         // chalti motor ka halka vibration
      } else if (label.includes('EXHAUST') || label.includes('EXH FAN')) {
        if (p.type !== 'switch') fan(g, cx, cy, true);
      } else if (p.type === 'bulb' && label.includes('FAN')) {
        const blades = g.querySelector('g');       // ceiling fan ke apne blades ghumao
        if (blades) {
          blades.setAttribute('class', 'fx-spin');
          blades.style.transformOrigin = `${cx}px ${cy}px`;
        }
      } else if (p.type === 'motor') {
        const ring = svgEl('circle', {
          cx, cy: cy - 2, r: Math.min(p.w, p.h) * 0.3 + 5, fill: 'none', stroke: '#38bdf8',
          'stroke-width': 3, 'stroke-dasharray': '10 9', class: 'fx-spin'
        });
        ring.style.transformOrigin = `${cx}px ${cy - 2}px`;
        g.appendChild(ring);
      } else if (p.type === 'bulb') {
        halo(g, cx, cy - 4, '#ffd479', 50, 'fxHalo' + i);
      } else if (p.type === 'lamp' && !/TRIP|ALARM/.test(label)) {
        const color = label.includes('(R)') ? '#f87171' : label.includes('(Y)') ? '#fde047'
          : label.includes('(B)') ? '#60a5fa' : '#4ade80';
        halo(g, cx, cy, color, 34, 'fxHalo' + i);
      }
    });
    currentDots();
  }

  // Phase wires par supply se load ki taraf behte dots
  function currentDots() {
    const lv = LEVELS[curLevel];
    const partOf = t => lv.parts.findIndex(p =>
      t.x >= p.x - 2 && t.x <= p.x + p.w + 2 && t.y >= p.y - 2 && t.y <= p.y + p.h + 2);
    const dist = {}, queue = [];
    lv.terminals.forEach(t => {
      const p = lv.parts[partOf(t)];
      if (p && p.type === 'db') { dist[t.id] = 0; queue.push(t); }
    });
    while (queue.length) {
      const t = queue.shift(), pi = partOf(t);
      lv.terminals.forEach(u => {
        const wired = wires.some(w => (w.a === t.id && w.b === u.id) || (w.b === t.id && w.a === u.id));
        const inside = pi >= 0 && lv.parts[pi].type !== 'db' && partOf(u) === pi;
        if ((wired || inside) && dist[u.id] === undefined) { dist[u.id] = dist[t.id] + 1; queue.push(u); }
      });
    }
    const paths = [...wiresLayer.querySelectorAll('.wire-line')];
    wires.forEach((w, i) => {
      if (!paths[i] || !['red', 'yellow', 'blue'].includes(w.color)) return;
      const dot = svgEl('path', { d: paths[i].getAttribute('d'), class: 'fx-current' });
      if ((dist[w.a] ?? 99) > (dist[w.b] ?? 99)) dot.style.animationDirection = 'reverse';
      wiresLayer.appendChild(dot);
    });
  }

  /* ---------- Stars + Level Cleared popup ---------- */
  function addMistake() {
    const m = readMap(MISTAKES_KEY);
    m[curLevel + 1] = (m[curLevel + 1] || 0) + 1;
    write(MISTAKES_KEY, JSON.stringify(m));
  }

  function scoreLevel() {
    const level = curLevel + 1;
    const mistakes = readMap(MISTAKES_KEY), best = readMap(STARS_KEY);
    const wrong = mistakes[level] || 0;
    const stars = wrong === 0 ? 3 : wrong === 1 ? 2 : 1;
    best[level] = Math.max(stars, best[level] || 0);
    delete mistakes[level];
    write(STARS_KEY, JSON.stringify(best));
    write(MISTAKES_KEY, JSON.stringify(mistakes));
    return { stars, wrong, best: best[level] };
  }

  function showWin(result) {
    const modal = document.createElement('div');
    modal.className = 'fx-modal';
    modal.setAttribute('role', 'dialog');
    modal.innerHTML = `
      <div class="fx-card">
        <div class="text-lg font-bold text-white">🎉 Level ${curLevel + 1} Cleared!</div>
        <div class="fx-stars" aria-label="${result.stars} / 3 stars">
          ${[1, 2, 3].map(n => `<span class="fx-star${n <= result.stars ? ' on' : ''}" style="animation-delay:${n * 0.18}s">★</span>`).join('')}
        </div>
        <div class="text-xs text-zinc-400">Galat test: ${result.wrong} · Best: ${result.best}★</div>
        <p class="text-xs text-emerald-300 mt-2" data-msg></p>
        <button type="button" class="fx-btn bg-emerald-500 text-zinc-950" data-next></button>
        <button type="button" class="fx-btn bg-zinc-800 text-zinc-300" data-close>Circuit dekhein</button>
      </div>`;
    modal.querySelector('[data-msg]').textContent = LEVELS[curLevel].winMsg;
    const next = modal.querySelector('[data-next]');
    next.textContent = document.getElementById('nextLevelBtn').textContent;
    next.onclick = () => { modal.remove(); window.nextLevel(); };
    modal.querySelector('[data-close]').onclick = () => modal.remove();
    document.body.appendChild(modal);
  }

  /* ---------- Game functions ke saath jodna ---------- */
  // testPower ke pehle hi pata karo ki kaunse terminal galat hain (testPower jaisa hi order)
  function findFault() {
    const lv = LEVELS[curLevel];
    const ids = list => new Set(list.flatMap(w => [w.a, w.b]));
    const same = (w, a, b) => (w.a === a && w.b === b) || (w.a === b && w.b === a);

    for (const [a, b] of lv.forbidden) {
      if (wires.some(w => same(w, a, b))) return { ids: new Set([a, b]), msg: '💥 Short Circuit! Wiring check karein.' };
    }
    const need = makeNets(lv.required);
    const extra = wires.filter(w => need(w.a) !== need(w.b));
    if (extra.length) return { ids: ids(extra), msg: '⚡ Galat connection! Wiring check karein.' };

    const colour = wires.filter(w => {
      const exact = lv.required.find(r => same(w, r.a, r.b));
      const ok = exact ? [exact.color] : lv.required.filter(r => need(r.a) === need(w.a)).map(r => r.color);
      return !ok.includes(w.color);
    });
    if (colour.length) return { ids: ids(colour), msg: '⚡ Galat wire colour! Wiring check karein.' };
    return null;
  }

  const baseTest = window.testPower;
  window.testPower = function () {
    if (powerIsOn) return;                     // jal chuka hai, dobara score nahi
    clearFx();
    const fault = findFault();
    baseTest.apply(this, arguments);
    if (fault) {
      addMistake();
      play('zap');
      if (navigator.vibrate) navigator.vibrate([120, 50, 120]);
      sparks(fault.ids, fault.msg);
    } else if (powerIsOn) {
      play('success');
      animateLoads();
      const result = scoreLevel();
      winTimer = setTimeout(() => showWin(result), WIN_DELAY);
    }
  };

  const baseClick = window.onTerminalClick;
  window.onTerminalClick = function () {
    const before = wires.length;
    baseClick.apply(this, arguments);
    if (wires.length > before) play('wire');
  };

  ['loadLevel', 'undoWire', 'clearWires'].forEach(name => {
    const base = window[name];
    window[name] = function () {
      clearFx();
      return base.apply(this, arguments);
    };
  });
})();
