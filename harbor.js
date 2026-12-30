// Original vector scenery. Coordinates are local to each island's shoreline.
const harbor = (() => {
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const group = (x, y, s, art) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
  const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const circle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ellipse = (x, y, w, h, c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  const ink = '#162e42',
    wall = '#d39369',
    light = '#ffe6a0',
    shadow = '#774958',
    roof = '#29546a';
  function windows(x, y, n, step = 16, h = 13) {
    return repeat(n, (i) =>
      group(
        x + i * step,
        y,
        1,
        box(-2, -2, 11, h + 4, ink) +
          box(0, 0, 7, h, 'var(--glass)') +
          box(3, 0, 1, h, shadow) +
          box(0, 4, 7, 1, shadow),
      ),
    );
  }
  function house(x, y, w, h, top, color = wall, tile = roof) {
    const count = Math.max(1, Math.floor(w / 17)),
      step = w / count;
    return group(
      x,
      y,
      1,
      box(-w / 2, -h, w, h, color) +
        box(w / 2 - 6, -h, 6, h, shadow) +
        path(
          `M${-w / 2 - 6} ${-h} l${w * 0.24} ${-top} h${w * 0.52 + 12} l${w * 0.24} ${top}Z`,
          tile,
        ) +
        box(-w / 2 - 6, -h, w + 12, 4, ink) +
        box(-w / 2, -h + 4, w, 3, shadow) +
        repeat(Math.floor(h / 25), (i) =>
          windows(-w / 2 + step / 2 - 4, -h + 11 + i * 24, count, step),
        ) +
        box(-w / 2, -5, w, 5, ink),
    );
  }
  const flag = `<path d="M0 0v-39" stroke="${ink}" stroke-width="2"/><path fill="#e96249" d="M1-39q11-5 24 2l-7 3 5 5q-14-5-22 1Z"/>`;
  function tower(x, y, s) {
    return group(
      x,
      y,
      s,
      box(-14, -75, 28, 75, '#f6bc83') +
        box(6, -75, 8, 75, wall) +
        path('M-20-75 0-126 20-75Z', ink) +
        path('M-20-75 0-126 5-75Z', roof) +
        box(-19, -76, 38, 4, ink) +
        windows(-4, -65, 1) +
        windows(-4, -37, 1) +
        circle(0, -126, 3, light),
    );
  }
  const art = {
    profile: () =>
      group(15, -119, 0.9, flag) +
      tower(15, -19, 1.02) +
      tower(-69, 0, 0.81) +
      house(28, 0, 92, 55, 30, '#eab27e') +
      tower(73, 0, 0.68) +
      house(-28, 0, 68, 64, 35) +
      path('M-40 -41 0-84 40-41Z', ink) +
      path('M-32 -43 0-76 32-43V0H-32Z', '#f4c788') +
      circle(0, -51, 11, ink) +
      circle(0, -51, 8, light) +
      path('M-1-57h2v6l4 3-1 2-5-4Z', ink) +
      windows(-21, -32, 3, 17, 24) +
      box(-36, -8, 72, 8, ink) +
      box(-24, -5, 48, 3, wall),
    creations: () =>
      [-56, -27]
        .map((x, i) =>
          group(
            x,
            0,
            1 - i * 0.16,
            repeat(4, (j) => circle(3 + j * 9, -112 - j * 9, 4 + j * 2, '#ffedce61')) +
              path('M-11 0 -7-100H7L11 0Z', shadow) +
              box(-8, -100, 7, 100, '#b95945') +
              box(-10, -100, 20, 6, ink) +
              box(-8, -87, 16, 6, wall),
          ),
        )
        .join('') +
      house(-47, 0, 65, 43, 15, '#b55842') +
      repeat(3, (i) =>
        group(
          -25 + i * 35,
          0,
          1,
          box(0, -41, 35, 41, '#b36245') +
            path('M-2-41 35-62V-41Z', roof) +
            path('M-2-41 35-63V-58L-2-36Z', ink) +
            windows(8, -32, 2, 13, 23) +
            box(30, -41, 5, 41, shadow),
        ),
      ) +
      group(
        -42,
        -17,
        1,
        circle(0, 0, 23, ink) +
          circle(0, 0, 19, wall) +
          circle(0, 0, 16, ink) +
          repeat(
            8,
            (i) =>
              `<path d="M0 0v-20" transform="rotate(${i * 45})" stroke="${wall}" stroke-width="3"/>`,
          ) +
          circle(0, 0, 5, light),
      ),
    arsenal: () =>
      house(31, 0, 91, 43, 23, '#f2aa69', '#ae493c') +
      group(
        -33,
        0,
        1,
        path('M-31 0 -21-81H21L31 0Z', '#edb682') +
          path('M17-80 23-80 33 0H15Z', wall) +
          path('M-33-77 -20-98 0-108 20-98 33-77Z', '#a5433c') +
          box(-32, -79, 64, 6, ink) +
          windows(-3, -30, 1, 15, 24) +
          box(-34, -39, 68, 6, ink) +
          `<g transform="translate(0 -76)"><g class="rotor">${repeat(4, (i) => `<path transform="rotate(${i * 90})" d="M-2 0V-67 H2 V-61H14V-14H2V0Z" fill="#ffe1a3" stroke="${ink}" stroke-width="2"/>`)}${circle(0, 0, 7, ink)}</g></g>`,
      ),
    journal: () =>
      group(
        40,
        -43,
        1,
        `<g transform="rotate(-31)">${box(0, -72, 78, 16, ink) + box(18, -69, 57, 4, wall) + box(66, -77, 10, 26, ink)}</g>`,
      ) +
      path('M-53 -48a53 53 0 0 1 106 0Z', roof) +
      path('M-51-48Q-49-94 0-101Q-29-86-27-48Z', '#598e8c') +
      path('M0-101Q39-91 34-48H52Q49-94 0-101', ink) +
      box(-55, -53, 110, 12, ink) +
      box(-55, -50, 110, 3, wall) +
      house(0, 0, 162, 33, 10) +
      box(-50, -48, 100, 48, light) +
      windows(-41, -37, 6, 15, 30) +
      box(-56, -5, 112, 5, ink) +
      circle(0, -103, 4, light),
    contact: () =>
      path('M0-117 -244-151 -236-101Z', 'url(#beam)') +
      house(22, 0, 73, 36, 22, '#ebad70', '#b74c42') +
      path('M-40 0 -28-101H2L14 0Z', '#ffe6ae') +
      path('M-32-74H6L9-52H-34Z M-37-31H10L13-10H-39Z', '#d45c49') +
      path('M-6-101H2L14 0H-1Z', '#54385255') +
      box(-37, -103, 48, 7, ink) +
      box(-29, -128, 32, 26, ink) +
      box(-25, -125, 24, 21, light) +
      path('M-35-128 -13-147 9-128Z', ink) +
      box(-14, -158, 2, 12, ink) +
      circle(-13, -114, 36, 'url(#glow)') +
      circle(-13, -114, 6, '#fff9d3') +
      windows(-16, -48, 1) +
      windows(-16, -24, 1, 12, 22),
  };

  function pine(x, y, h, c = ink) {
    return group(
      x,
      y,
      h / 60,
      path('M-2 0V-7H-18L-9-22H-14L-6-36H-10L0-60 10-36H6L14-22H9L18-7H2V0Z', c),
    );
  }
  function island(id) {
    return (
      ellipse(0, 7, 157, 17, '#132e4670') +
      ellipse(0, 0, 151, 14, '#ffdab17a') +
      path('M-151 2 -126-13 -103-42 -54-49 16-42 72-50 108-36 148 1 82 10 -94 10Z', '#294254') +
      repeat(14, (i) =>
        group(
          -119 + i * 17,
          -2,
          1,
          path(`M0 0l5 -${15 + ((i * 29) % 24)} 16 -6 -5 47Z`, i % 3 ? '#1b3647' : '#3a5360'),
        ),
      ) +
      path('M-134-10 -112-32 -76-47 88-43 128-18 101-24 73-17 22-25 -33-18 -94-25Z', '#356161') +
      repeat(14, (i) =>
        pine(
          (i % 2 ? 1 : -1) * (75 + i * 3.8),
          -32 + i,
          27 + ((i * 37) % 53),
          i % 3 ? '#1a4147' : '#27605b',
        ),
      ) +
      group(0, -36, 1, art[id]()) +
      repeat(8, (i) => pine((i % 2 ? 1 : -1) * (65 + i * 8), -12 + i, 25 + ((i * 23) % 32))) +
      repeat(13, (i) => box(((i * 37) % 117) - 65, 15 + i * 5, 6 + ((i * 13) % 34), 2, '#ffdc9359'))
    );
  }
  function defs() {
    return `<defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".55" stop-color="var(--mist)"/><stop offset="1" stop-color="var(--horizon)"/></linearGradient>
      <linearGradient id="sea" x2="0" y2="1"><stop stop-color="var(--surface)"/><stop offset=".42" stop-color="var(--water)"/><stop offset="1" stop-color="#0c263d"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="#ffeca7"/><stop offset="1" stop-color="#ffd684" stop-opacity="0"/></radialGradient>
      <linearGradient id="beam"><stop stop-color="#fff6c0" stop-opacity="0"/><stop offset="1" stop-color="#ffedac" stop-opacity=".62"/></linearGradient>
    </defs>`;
  }
  function layout(w, h) {
    const tall = w / h < 1.06;
    const coords = tall
      ? {
          profile: [0.5, 0.412],
          creations: [0.22, 0.613],
          contact: [0.78, 0.59],
          arsenal: [0.24, 0.834],
          journal: [0.755, 0.81],
        }
      : {
          profile: [0.5, 0.46],
          creations: [0.19, 0.595],
          contact: [0.817, 0.54],
          arsenal: [0.355, 0.813],
          journal: [0.685, 0.79],
        };
    const s = tall ? Math.min(w / 682, h / 1250) : Math.min(w / 1210, h / 837);
    return Object.fromEntries(
      Object.entries(coords).map(([key, [x, y]]) => [
        key,
        [x * w, y * h, s * (key === 'profile' ? 1.15 : 1)],
      ]),
    );
  }
  function render(w, h, places) {
    let seed = 17;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const horizon = h * (w / h < 1.06 ? 0.367 : 0.395),
      sx = w * 0.69,
      sy = horizon * 0.7,
      scale = Math.min(w / 1100, h / 800);
    function mountains(index, color) {
      let d = `M0 ${horizon}`;
      for (let i = 0; i <= 65; i++) {
        const x = i / 65;
        const y =
          horizon *
          (1 -
            (0.15 +
              rand() * 0.09 +
              0.07 * Math.sin(i * 0.51 + index * 4) +
              0.039 * Math.cos(i * 0.8)) *
              (1 - 0.85 * Math.exp(-((x - 0.69) ** 2) / 0.008)) *
              (1.28 - index * 0.35));
        d += `L${x * w} ${y}`;
      }
      return path(d + `V${horizon}H0Z`, color);
    }
    function bridge(from, to) {
      const [x, y, s] = places[from],
        [u, v, t] = places[to];
      const dx = u - x,
        dy = v - y,
        steps = Math.ceil(Math.hypot(dx, dy) / (s * 26));
      return (
        repeat(steps, (i) => {
          const a = x + (dx * i) / steps,
            b = y + (dy * i) / steps;
          return box(a, b, s * 4, 16 * s, ink) + circle(a, b - 6 * s, s * 2.8, light);
        }) +
        `<path d="M${x} ${y}L${u} ${v}" stroke="${ink}" stroke-width="${10 * s}"/>
        <path d="M${x} ${y - 3 * s}L${u} ${v - 3 * s}" stroke="#bd8b63" stroke-width="${4 * s}"/>`
      );
    }
    function boat(x, y, s) {
      return group(
        x,
        y,
        s,
        `<g class="boat">${
          path('M-28 0H26L17 8H-18Z', ink) +
          path('M0-59V-4H-22Z M4-49 23-5H4Z', '#ffe6ab') +
          box(0, -61, 2, 62, ink) +
          path('M0-61 -14-57 0-54Z', '#e05036') +
          ellipse(0, 12, 25, 1, '#ffdc91')
        }</g>`,
      );
    }
    return `<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${defs()}
      ${box(0, 0, w, horizon + 1, 'url(#sky)')}
      <g class="stars">${repeat(142, () => circle(rand() * w, rand() * horizon, rand() * 1.4, '#fff7cd'))}</g>
      ${circle(sx, sy, 147 * scale, 'url(#glow)') + circle(sx, sy, 42 * scale, '#fff0bb')}
      ${repeat(18, () => ellipse(rand() * w, horizon * (0.47 + rand() * 0.39), rand() * 130 * scale, rand() * 4 * scale, '#ffe4cf33'))}
      ${repeat(7, (i) => group(sx - (55 + i * 27) * scale, sy - (20 + rand() * 45) * scale, 0.35 + rand() * 0.6, path('M-14-4Q-4-5 0 0Q5-7 15-5Q6-4 0 4Q-5-2-14-4Z', ink)))}
      ${mountains(0, '#80586b70') + mountains(1, '#494969ac') + mountains(2, '#233d56')}
      ${box(0, horizon, w, h - horizon, 'url(#sea)')}
      ${repeat(550, () => ellipse(rand() * w, horizon + rand() * (h - horizon), rand() * 28 * scale, rand() * 1.4, '#cef8ff27'))}
      ${repeat(94, (i) => ellipse(sx + (rand() - 0.5) * (95 + i * 2) * scale, horizon + rand() * h * 0.33, rand() * 28 * scale, 1.4, '#ffdc9973'))}
      ${bridge('profile', 'creations') + bridge('profile', 'contact') + bridge('creations', 'arsenal') + bridge('contact', 'journal')}
      ${boat(w * 0.494, h * 0.705, scale * 0.86) + boat(w * 0.095, h * 0.76, scale * 0.58) + boat(w * 0.91, h * 0.71, scale * 0.48)}
      ${Object.entries(places)
        .map(([id, [x, y, s]]) => group(x, y, s, island(id)))
        .join('')}
      ${repeat(50, (i) => pine(i % 2 ? w - rand() * w * 0.17 : rand() * w * 0.18, h + 17, (48 + rand() * 171) * scale, i % 3 ? '#0c2437' : '#132f42'))}
    </svg>`;
  }
  function portrait(id) {
    return `<svg viewBox="-170 -215 340 235" aria-hidden="true">${island(id)}</svg>`;
  }
  return { layout, render, portrait };
})();
