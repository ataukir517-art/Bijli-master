// Bijli Master: level map, peeche/aage, level tracking, jeet par share, chhota instruction.
(function () {
  const MAX_KEY = 'bijli_master_max';
  const STARS_KEY = 'bijli_master_stars';
  const URL_GAME = 'https://ataukir517-art.github.io/Bijli-master/';
  const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const stars = () => { try { return JSON.parse(read(STARS_KEY)) || {}; } catch (e) { return {}; } };
  const track = (name, data) => { if (typeof gtag === 'function') gtag('event', name, data); };

  // Sabse aage tak khula level (index). Purane players ki progress bhi gin lo.
  let max = Math.min(LEVELS.length - 1, Math.max(curLevel, +read(MAX_KEY) || 0,
    ...Object.keys(stars()).map(Number)));
  const unlock = i => {
    max = Math.min(LEVELS.length - 1, Math.max(max, i));
    write(MAX_KEY, String(max));
  };

  const style = document.createElement('style');
  style.textContent = `
    .ft-nav { display:flex; gap:6px; padding:8px 12px 0; }
    .ft-btn { padding:9px 12px; border-radius:12px; background:#27272a; border:1px solid #3f3f46; color:#e4e4e7; font-size:12px; font-weight:700; }
    .ft-btn:disabled { opacity:.35; }
    .ft-map { position:fixed; inset:0; z-index:100000; background:#09090b; display:flex; flex-direction:column; }
    .ft-top { display:flex; justify-content:space-between; align-items:center; gap:8px; padding:12px; color:#fff; font-weight:700; }
    .ft-grid { flex:1; overflow-y:auto; display:grid; grid-template-columns:repeat(5,1fr); gap:8px; padding:0 12px 24px; align-content:start; max-width:520px; width:100%; margin:0 auto; }
    .ft-lv { min-height:52px; border-radius:12px; background:#27272a; border:1px solid #3f3f46; color:#fff; font-weight:700; font-size:14px; }
    .ft-lv small { display:block; color:#fbbf24; font-size:10px; min-height:14px; }
    .ft-lv.now { border:2px solid #fbbf24; }
    .ft-lv:disabled { opacity:.35; }
    .ft-more { display:block; margin-top:4px; color:#fbbf24; font-size:11px; font-weight:700; }
  `;
  document.head.appendChild(style);

  /* ---------- Peeche / Levels / Aage ---------- */
  const nav = document.createElement('div');
  nav.className = 'ft-nav';
  nav.innerHTML = '<button type="button" class="ft-btn" id="ftPrev">◀ Pichhla</button>' +
    '<button type="button" class="ft-btn" id="ftMap" style="flex:1">☰ Saare Levels</button>' +
    '<button type="button" class="ft-btn" id="ftNext">Agla ▶</button>';
  const task = document.getElementById('taskText');
  task.parentElement.before(nav);
  const prev = nav.querySelector('#ftPrev'), next = nav.querySelector('#ftNext');
  prev.onclick = () => loadLevel(curLevel - 1);
  next.onclick = () => loadLevel(curLevel + 1);
  nav.querySelector('#ftMap').onclick = openMap;
  document.getElementById('levelBadge').onclick = openMap;

  function openMap() {
    const best = stars();
    const total = Object.values(best).reduce((a, b) => a + b, 0);
    const map = document.createElement('div');
    map.className = 'ft-map';
    map.innerHTML = `<div class="ft-top"><span>★ ${total} / ${LEVELS.length * 3}</span>
      <span><button type="button" class="ft-btn" data-code>🔑 Code</button>
      <button type="button" class="ft-btn" data-close>✕ Band</button></span></div><div class="ft-grid"></div>`;
    const grid = map.querySelector('.ft-grid');
    LEVELS.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ft-lv' + (i === curLevel ? ' now' : '');
      b.disabled = i > max;
      b.innerHTML = `${i + 1}<small>${i > max ? '🔒' : '★'.repeat(best[i + 1] || 0)}</small>`;
      b.onclick = () => { map.remove(); loadLevel(i); };
      grid.appendChild(b);
    });
    map.querySelector('[data-close]').onclick = () => map.remove();
    map.querySelector('[data-code]').onclick = () => { map.remove(); jumpToLevel(); };
    document.body.appendChild(map);
    grid.children[curLevel].scrollIntoView({ block: 'center' });
  }

  /* ---------- Chhota instruction ---------- */
  function shortTask() {
    const full = LEVELS[curLevel].title;
    task.textContent = full;
    const m = full.length > 90 && full.match(/^Level \d+: .{3,70}?(?: — |[!?.](?=\s))/);
    if (!m) return;
    const head = m[0].replace(/ — $/, '');
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'ft-more';
    let open = false;
    const paint = () => {
      task.textContent = open ? full : head;
      more.textContent = open ? '▲ Chhota karein' : '▼ Poora tareeka padhein';
      task.appendChild(more);
    };
    more.onclick = () => { open = !open; paint(); };
    paint();
  }

  function onLevel() {
    unlock(curLevel);
    shortTask();
    updateHintBtn();
    prev.disabled = curLevel === 0;
    next.disabled = curLevel >= max;
    track('level_start', { level: curLevel + 1 });
  }

  const baseLoad = window.loadLevel;
  window.loadLevel = function () {
    const result = baseLoad.apply(this, arguments);
    onLevel();
    return result;
  };

  /* ---------- Tracking + unlock ---------- */
  const baseTest = window.testPower;
  window.testPower = function () {
    if (powerIsOn) return;
    baseTest.apply(this, arguments);
    if (powerIsOn) {
      unlock(curLevel + 1);
      next.disabled = curLevel >= max;
      track('level_end', { level: curLevel + 1, success: true });
    } else {
      track('level_fail', { level: curLevel + 1 });
    }
  };

  /* ---------- Jeet wale popup mein Share ---------- */
  new MutationObserver(() => {
    const card = document.querySelector('.fx-modal .fx-card');
    if (!card || card.querySelector('[data-share]')) return;
    const level = curLevel + 1;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-btn bg-amber-400 text-zinc-950';
    b.dataset.share = '1';
    b.textContent = '📤 Dost ko challenge bhejein';
    b.onclick = () => {
      const text = `Maine Bijli Master ka Level ${level} paar kar liya ⚡ Kya tum ye wiring kar sakte ho?`;
      track('share', { level });
      if (navigator.share) navigator.share({ title: 'Bijli Master', text, url: URL_GAME }).catch(() => {});
      else window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + URL_GAME)}`, '_blank');
    };
    card.querySelector('[data-close]').before(b);
  }).observe(document.body, { childList: true });

  onLevel();
})();
