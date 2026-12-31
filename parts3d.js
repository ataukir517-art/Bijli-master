// Bijli Master: parts ke asli jaise 3D symbol.
// renderParts ko wrap karta hai; wiring, terminals aur game logic waisa hi rehta hai.
(function () {
  const svg = document.getElementById('board');

  const grad = (id, stops, extra = 'x1="0" y1="0" x2="0" y2="1"', tag = 'linearGradient') =>
    `<${tag} id="${id}" ${extra}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</${tag}>`;
  const round = 'cx=".35" cy=".3" r=".8"';
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML =
    grad('p3White', [[0, '#ffffff'], [.6, '#e4e4e7'], [1, '#a1a1aa']]) +
    grad('p3Dark', [[0, '#71717a'], [.3, '#3f3f46'], [1, '#18181b']]) +
    grad('p3Steel', [[0, '#52525b'], [.3, '#f4f4f5'], [.55, '#a1a1aa'], [1, '#3f3f46']]) +
    grad('p3Blue', [[0, '#1e3a8a'], [.3, '#60a5fa'], [.6, '#2563eb'], [1, '#172554']]) +
    grad('p3Brass', [[0, '#fef3c7'], [.4, '#d97706'], [1, '#78350f']]) +
    grad('p3Wood', [[0, '#b45309'], [.5, '#78350f'], [1, '#451a03']]) +
    grad('p3Ball', [[0, '#ffffff'], [.5, '#d4d4d8'], [1, '#52525b']], round, 'radialGradient') +
    grad('p3On', [[0, '#ffffff'], [.45, '#fde047'], [1, '#f59e0b']], round, 'radialGradient') +
    grad('p3Off', [[0, '#e4e4e7'], [.35, '#71717a'], [1, '#27272a']], round, 'radialGradient') +
    grad('p3Red', [[0, '#fecaca'], [.45, '#ef4444'], [1, '#7f1d1d']], round, 'radialGradient') +
    grad('p3Green', [[0, '#bbf7d0'], [.45, '#22c55e'], [1, '#14532d']], round, 'radialGradient') +
    grad('p3Yellow', [[0, '#fef9c3'], [.45, '#facc15'], [1, '#854d0e']], round, 'radialGradient') +
    grad('p3Lblue', [[0, '#dbeafe'], [.45, '#3b82f6'], [1, '#1e3a8a']], round, 'radialGradient');
  svg.insertBefore(defs, svg.firstChild);

  // Shortcuts
  const R = (x, y, w, h, r, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const C = (x, y, r, f, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${more}/>`;
  const P = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const T = (x, y, s, f, t) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}">${t}</text>`;
  const line = (c, w) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round"`;
  const lit = (on, color) => on ? color : 'url(#p3Off)';
  const shadow = (y, rx) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="4" fill="#000" opacity=".45"/>`;

  // Har art -40..40 ke box me bani hai, center (0,0)
  const ART = {
    motor: () => shadow(33, 36) +
      R(-28, 24, 14, 9, 2, 'url(#p3Dark)') + R(8, 24, 14, 9, 2, 'url(#p3Dark)') +
      R(30, -4, 11, 8, 1, 'url(#p3Steel)') +                                  // shaft
      R(-39, -20, 14, 40, 6, 'url(#p3Dark)') +                                // fan cover
      [-12, -5, 2, 9].map(y => P(`M-36 ${y}h8`, 'none', line('#09090b', 2))).join('') +
      R(-27, -25, 50, 50, 7, 'url(#p3Blue)') +                                // body
      [-18, -11, -4, 3, 10, 17].map(y => P(`M-25 ${y}H21`, 'none', line('#172554', 2))).join('') +
      R(20, -22, 11, 44, 4, 'url(#p3Steel)') +                                // end shield
      R(-15, -36, 24, 13, 3, 'url(#p3Steel)') + C(-9, -30, 1.6, '#3f3f46') + C(3, -30, 1.6, '#3f3f46') +
      R(-13, -6, 22, 12, 1.5, 'url(#p3White)') + T(-2, 3, 8, '#1e3a8a', '3~ M'),
    pump: () => shadow(33, 36) +
      R(-34, 22, 62, 9, 2, 'url(#p3Dark)') + R(-36, -16, 40, 36, 6, 'url(#p3Blue)') +
      [-8, -1, 6, 13].map(y => P(`M-33 ${y}H0`, 'none', line('#172554', 2))).join('') +
      R(14, -38, 13, 24, 2, 'url(#p3Steel)') + R(11, -40, 19, 5, 2, 'url(#p3Dark)') +
      C(18, 2, 22, 'url(#p3Steel)') + C(18, 2, 12, 'url(#p3Blue)') + C(18, 2, 4, 'url(#p3Ball)'),
    fan: () => [0, 120, 240].map(a => `<g transform="rotate(${a})">` +
        R(-3, -17, 6, 10, 2, 'url(#p3Steel)') +
        P('M-4-14C-12-20-12-36-5-40C2-43 10-40 9-32C8-25 5-18 3-14Z', 'url(#p3Wood)', 'stroke="#d97706" stroke-width=".8"') +
        '</g>').join('') +
      C(0, 0, 12, 'url(#p3Brass)') + C(0, 0, 7, 'url(#p3Ball)') + C(-2, -2, 2, '#fff'),
    exhaustFrame: () => R(-36, -36, 72, 72, 8, 'url(#p3White)') + C(0, 0, 31, '#18181b'),
    exhaustRotor: () => [0, 72, 144, 216, 288].map(a =>
        P('M0-5C8-9 12-22 4-28C-6-30-11-20-6-8Z', 'url(#p3Steel)', `transform="rotate(${a})"`)).join('') + C(0, 0, 7, 'url(#p3Ball)'),
    exhaustGrill: () => [11, 21, 30].map(r => C(0, 0, r, 'none', 'stroke="#d4d4d8" stroke-width="1" opacity=".7"')).join('') +
      [[-31, -31], [31, -31], [-31, 31], [31, 31]].map(([x, y]) => C(x, y, 2.2, '#71717a')).join(''),
    bulb: on => (on ? C(0, -10, 32, '#fde047', 'opacity=".22"') : '') +
      P('M-11 13C-13 4-24-3-24-15A24 24 0 0 1 24-15C24-3 13 4 11 13Z', on ? 'url(#p3On)' : 'url(#p3Off)', `stroke="${on ? '#fef08a' : '#a1a1aa'}" stroke-width="1.2"${on ? ' class="bulb-glow"' : ''}`) +
      P('M-6 13L-8-8L-4-14L0-8L4-14L8-8L6 13', 'none', line(on ? '#b45309' : '#d4d4d8', 1.4)) +
      `<ellipse cx="-12" cy="-22" rx="5" ry="9" fill="#fff" opacity=".55" transform="rotate(35 -12 -22)"/>` +
      R(-12, 12, 24, 18, 3, 'url(#p3Steel)') + [17, 22, 27].map(y => P(`M-12 ${y}L12 ${y - 3}`, 'none', line('#52525b', 1.5))).join('') +
      P('M-7 30H7L4 36H-4Z', '#27272a'),
    tube: on => R(-40, -16, 80, 14, 4, 'url(#p3White)') +
      (on ? R(-38, -3, 76, 20, 10, '#fef9c3', 'opacity=".3"') : '') +
      R(-36, 0, 72, 12, 6, on ? '#fefce8' : 'url(#p3Off)', on ? 'class="bulb-glow"' : '') +
      R(-40, -2, 7, 16, 2, 'url(#p3Steel)') + R(33, -2, 7, 16, 2, 'url(#p3Steel)'),
    regulator: on => R(-32, -36, 64, 72, 9, 'url(#p3White)') + C(0, 5, 24, '#a1a1aa', 'opacity=".5"') +
      C(0, 3, 22, 'url(#p3Ball)', 'stroke="#71717a"') +
      P(on ? 'M0 3L14-10' : 'M0 3L-14-10', 'none', line('#dc2626', 4)) +
      ['0', '1', '2', '3', '4', '5'].map((n, i) => {
        const a = (-135 + i * 54) * Math.PI / 180;
        return T((Math.sin(a) * 28).toFixed(1), (3 - Math.cos(a) * 28 + 2.5).toFixed(1), 7, '#27272a', n);
      }).join(''),
    switch: on => R(-30, -36, 60, 72, 8, 'url(#p3White)') + R(-17, -28, 34, 56, 4, '#71717a') +
      R(-15, -26, 30, 52, 3, 'url(#p3White)') +
      (on ? P('M-15 0H15V23Q15 26 12 26H-12Q-15 26-15 23Z', '#a1a1aa', 'opacity=".55"')
          : P('M-15 0V-23Q-15-26-12-26H12Q15-26 15-23V0Z', '#a1a1aa', 'opacity=".55"')) +
      C(0, on ? -15 : 15, 3.5, on ? '#ef4444' : '#52525b'),
    mcb: on => R(-26, -38, 52, 76, 4, 'url(#p3White)') + P('M0-38V38', 'none', 'stroke="#a1a1aa"') +
      [-13, 13].map(x => C(x, -30, 4, 'url(#p3Steel)') + C(x, 30, 4, 'url(#p3Steel)')).join('') +
      R(-22, -12, 44, 26, 3, '#3f3f46') + R(-20, on ? -18 : 4, 40, 14, 3, 'url(#p3Red)') +
      T(0, on ? 10 : -3, 8, '#fafafa', on ? 'ON' : 'OFF'),
    sensor: on => R(-30, -30, 60, 60, 12, 'url(#p3White)') + C(0, 0, 20, 'url(#p3Ball)') +
      P('M-18-6H18M-19 6H19M-7-19V19M7-19V19', 'none', 'stroke="#a1a1aa"') + C(0, 24, 3, on ? '#ef4444' : '#71717a'),
    float: on => P('M0-38Q-18-8 ' + (on ? '14 4' : '-6 20'), 'none', line('#a1a1aa', 3)) +
      R(-36, 14, 72, 24, 3, '#0ea5e9', 'opacity=".35"') +
      `<g transform="translate(${on ? '16 8' : '-6 24'}) rotate(${on ? -40 : 15})">` + R(-11, -17, 22, 34, 11, 'url(#p3Red)') + '</g>',
    socket: on => R(-34, -36, 68, 72, 8, 'url(#p3White)') +
      C(0, -15, 6.5, '#18181b') + C(-15, 11, 5, '#18181b') + C(15, 11, 5, '#18181b') +
      C(0, 29, 3, on ? '#ef4444' : '#a1a1aa'),
    geyser: on => R(-9, 28, 5, 12, 1, 'url(#p3Brass)') + R(6, 28, 5, 12, 1, 'url(#p3Brass)') +
      R(-26, -38, 52, 68, 22, 'url(#p3White)') + R(-26, -2, 52, 5, 0, '#60a5fa') +
      C(0, 15, 6, 'url(#p3Ball)') + C(0, -17, 4.5, on ? '#ef4444' : '#52525b'),
    ac: on => R(-40, -26, 80, 38, 9, 'url(#p3White)') + R(-34, 0, 68, 7, 2, '#3f3f46') +
      P('M-32 3.500H32', 'none', 'stroke="#a1a1aa"') + T(22, -8, 8, on ? '#16a34a' : '#a1a1aa', on ? '24°' : '––') +
      (on ? [-22, 0, 22].map(x => P(`M${x} 16q-7 8 0 14t0 10`, 'none', line('#7dd3fc', 2.5))).join('') : ''),
    fridge: on => R(-22, -39, 44, 78, 6, 'url(#p3Steel)') + P('M-22-12H22', 'none', 'stroke="#27272a" stroke-width="2"') +
      R(-17, -32, 4, 14, 2, '#3f3f46') + R(-17, -6, 4, 24, 2, '#3f3f46') + C(12, -27, 3, on ? '#22c55e' : '#52525b'),
    washer: on => R(-32, -37, 64, 74, 6, 'url(#p3White)') + R(-27, -32, 26, 9, 2, '#d4d4d8') + C(18, -27, 6, 'url(#p3Ball)', 'stroke="#71717a"') +
      C(0, 8, 23, 'url(#p3Steel)') + C(0, 8, 17, on ? 'url(#p3Lblue)' : '#27272a') + C(-6, 1, 4, '#fff', 'opacity=".4"'),
    tv: on => R(-40, -30, 80, 50, 4, '#09090b', 'stroke="#71717a" stroke-width="1.5"') +
      R(-36, -26, 72, 42, 1, on ? 'url(#p3Lblue)' : '#18181b') + (on ? P('M-7-15L11-5L-7 5Z', '#fff') : '') +
      R(-5, 20, 10, 8, 1, 'url(#p3Steel)') + R(-20, 28, 40, 5, 2, 'url(#p3Dark)'),
    microwave: on => R(-40, -26, 80, 52, 5, 'url(#p3Steel)') + R(-35, -21, 52, 42, 3, on ? 'url(#p3Yellow)' : '#18181b') +
      R(21, -21, 15, 11, 2, '#14532d') + [-3, 6, 15].map(y => C(29, y, 3, '#27272a')).join(''),
    contactor: on => R(-30, -34, 60, 68, 5, 'url(#p3Dark)') +
      [-18, 0, 18].map(x => R(x - 7, -38, 14, 14, 2, 'url(#p3White)') + C(x, -31, 3.5, 'url(#p3Brass)') +
        R(x - 7, 24, 14, 14, 2, 'url(#p3White)') + C(x, 31, 3.5, 'url(#p3Brass)')).join('') +
      R(-20, -16, 40, 30, 3, 'url(#p3White)') + R(-9, on ? -8 : -12, 18, 14, 2, on ? 'url(#p3Green)' : '#27272a') +
      T(0, 12, 6, '#3f3f46', 'A1  A2'),
    olr: on => R(-28, -26, 56, 58, 5, 'url(#p3Dark)') + [-17, 0, 17].map(x => R(x - 4, -40, 8, 16, 1, 'url(#p3Brass)')).join('') +
      C(-10, -4, 10, 'url(#p3White)') + P('M-10-4L-4-10', 'none', line('#dc2626', 2.5)) +
      R(5, -12, 16, 14, 3, 'url(#p3Red)') + R(-20, 14, 40, 10, 2, 'url(#p3White)') + T(0, 21.500, 7, '#27272a', '95 96'),
    timer: on => R(-30, -36, 60, 72, 6, 'url(#p3White)') + C(0, -4, 23, 'url(#p3Ball)', 'stroke="#52525b"') +
      P(on ? 'M0-4L14 6' : 'M0-4V-22', 'none', line('#dc2626', 3)) + C(0, -4, 4, '#27272a') +
      C(-14, 27, 3.500, on ? '#22c55e' : '#a1a1aa') + T(8, 30, 8, '#3f3f46', 'SEC'),
    button: (on, label) => C(0, 3, 32, '#000', 'opacity=".4"') + C(0, 0, 32, 'url(#p3Steel)') + C(0, 0, 24, '#18181b') +
      C(0, -2, 21, label.includes('STOP') ? 'url(#p3Red)' : 'url(#p3Green)') +
      `<ellipse cx="-6" cy="-11" rx="9" ry="5" fill="#fff" opacity=".45"/>`,
    lamp: (on, label) => {
      const c = /\(R\)|TRIP|ALARM/.test(label) ? 'p3Red' : label.includes('(Y)') ? 'p3Yellow' : label.includes('(B)') ? 'p3Lblue' : 'p3Green';
      return C(0, 0, 32, 'url(#p3Steel)') + C(0, 0, 23, '#18181b') +
        C(0, 0, 20, `url(#${c})`, on ? 'class="bulb-glow"' : 'opacity=".4"') +
        `<ellipse cx="-6" cy="-9" rx="7" ry="4" fill="#fff" opacity=".5"/>`;
    },
    vfd: on => R(-28, -39, 56, 78, 5, 'url(#p3Dark)') + R(-20, -32, 40, 20, 2, on ? '#064e3b' : '#09090b') +
      T(0, -18, 10, on ? '#4ade80' : '#52525b', on ? '50.0Hz' : '---') +
      C(0, 6, 10, 'url(#p3Ball)') + R(-20, 22, 17, 9, 2, 'url(#p3Green)') + R(3, 22, 17, 9, 2, 'url(#p3Red)'),
    bell: on => shadow(34, 26) + P('M-30 16C-18 10-24-26 0-28C24-26 18 10 30 16Z', 'url(#p3Brass)') +
      R(-32, 15, 64, 7, 3, 'url(#p3Brass)') + C(0, 27, 6, 'url(#p3Brass)') + C(0, -31, 5, 'url(#p3Brass)') +
      (on ? P('M-34-18q-8 12 0 24M34-18q8 12 0 24', 'none', line('#fde047', 3)) : ''),
    hooter: on => R(-36, -12, 18, 24, 4, 'url(#p3Dark)') + P('M-20-9L22-32V32L-20 9Z', 'url(#p3Red)') +
      `<ellipse cx="22" cy="0" rx="9" ry="32" fill="url(#p3Steel)"/><ellipse cx="22" cy="0" rx="4" ry="16" fill="#27272a"/>` +
      (on ? P('M33-16q10 16 0 32', 'none', line('#fde047', 3)) : ''),
    battery: on => R(-24, -36, 11, 8, 2, 'url(#p3Red)') + R(13, -36, 11, 8, 2, 'url(#p3Dark)') +
      R(-36, -29, 72, 64, 6, 'url(#p3Dark)') + R(-36, -10, 72, 22, 0, on ? '#16a34a' : '#b45309') +
      T(-18, -15, 14, '#f87171', '+') + T(18, -15, 14, '#e4e4e7', '−') + T(0, 5, 10, '#fff', '12V'),
    capacitor: () => R(-14, -40, 5, 14, 1, 'url(#p3Brass)') + R(9, -40, 5, 14, 1, 'url(#p3Brass)') +
      R(-23, -29, 46, 66, 9, 'url(#p3Steel)') + `<ellipse cx="0" cy="-29" rx="23" ry="6" fill="url(#p3Ball)"/>` +
      R(-23, -6, 46, 22, 0, '#1d4ed8') + T(0, 9, 10, '#fff', 'µF'),
    heater: on => R(-36, -32, 72, 12, 3, 'url(#p3Steel)') +
      P('M-24-20V22a8 8 0 0 0 16 0V-6a8 8 0 0 1 16 0v28a8 8 0 0 0 16 0V-20', 'none', line(on ? '#f97316' : '#a1a1aa', 7) + (on ? ' class="bulb-glow"' : '')),
    camera: on => R(-6, 8, 12, 24, 2, 'url(#p3Steel)') + R(-22, 30, 44, 7, 3, 'url(#p3Dark)') +
      R(-36, -26, 60, 36, 9, 'url(#p3White)') + C(24, -8, 17, 'url(#p3Dark)') + C(24, -8, 9, 'url(#p3Lblue)') +
      C(-27, -17, 3, on ? '#ef4444' : '#a1a1aa')
  };

  // Label aur type dekh kar sahi symbol chuno. null = purana design hi rahe
  function pick(p) {
    const l = (p.label || '').toUpperCase(), t = p.type;
    if (t === 'motor') return /EXH/.test(l) ? 'exhaust' : 'motor';
    if (t === 'bulb') return /EXH/.test(l) ? 'exhaust' : l.includes('FAN') ? 'fan' : l.includes('TUBE') ? 'tube' : 'bulb';
    if (t === 'switch') return /REG|SPEED POT/.test(l) ? 'regulator' : /FLOAT/.test(l) ? 'float'
      : l === 'SENSOR' ? 'sensor' : /\bDP\b|CHANGEOVER/.test(l) ? 'mcb' : 'switch';
    if (t === 'socket') {
      if (/EXH/.test(l)) return 'exhaust';
      if (/PUMP/.test(l) && !/EV/.test(l)) return 'pump';
      if (/MOTOR/.test(l)) return 'motor';
      if (/GEYSER|GYS/.test(l) && !/^AC/.test(l)) return 'geyser';
      if (/^(AC|SPLIT AC)\b/.test(l) && !/SOCKET/.test(l)) return 'ac';
      if (/FRIDGE/.test(l)) return 'fridge';
      if (/WASH|DRYER/.test(l)) return 'washer';
      if (/SMART TV/.test(l)) return 'tv';
      if (/MICROWAVE/.test(l)) return 'microwave';
      return 'socket';
    }
    if (t === 'device') {
      if (/BELL/.test(l)) return 'bell';
      if (/HOOTER|SIREN|BUZZER/.test(l)) return 'hooter';
      if (/BATTERY/.test(l)) return 'battery';
      if (/CAPACITOR|^CAP /.test(l)) return 'capacitor';
      if (/ELEMENT|HEATER/.test(l)) return 'heater';
      if (/^CAM /.test(l)) return 'camera';
      if (l === 'PUMP') return 'pump';
      return null;
    }
    return ['contactor', 'olr', 'timer', 'button', 'lamp', 'vfd'].includes(t) && !/SPD/.test(l) ? t : null;
  }

  function draw(g, p, kind) {
    // Pehle 6 element = box, 4 screw, naam. Neeche wala status text bhi rehne do
    [...g.children].slice(6).forEach(el => {
      const status = el.tagName === 'text' && +el.getAttribute('y') >= p.y + p.h - 18;
      if (!status || el.textContent.includes('MOTOR')) el.remove();
    });
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2 + 6;
    const s = Math.max(.4, Math.min((p.w - 10) / 82, (p.h - 46) / 80, 1.3));
    const place = `translate(${cx} ${cy}) scale(${s.toFixed(3)})`;
    const label = (p.label || '').toUpperCase();
    const add = html => g.insertAdjacentHTML('beforeend', html);
    const still = art => add(`<g transform="${place}">${art}</g>`);
    // Ghoomne wale hisse par transform nahi, taaki CSS animation chal sake
    const rotor = art => add(`<g data-rotor><g transform="${place}">${art}</g></g>`);

    if (kind === 'fan') rotor(ART.fan());
    else if (kind === 'exhaust') { still(ART.exhaustFrame()); rotor(ART.exhaustRotor()); still(ART.exhaustGrill()); }
    else if (kind === 'motor' || kind === 'pump') add(`<g data-motor><g transform="${place}">${ART[kind](powerIsOn)}</g></g>`);
    else still(ART[kind](powerIsOn, label));
  }

  const base = window.renderParts;
  window.renderParts = function () {
    base.apply(this, arguments);
    LEVELS[curLevel].parts.forEach((p, i) => {
      const kind = pick(p), g = partsLayer.children[i];
      if (kind && g) draw(g, p, kind);
    });
  };
})();
