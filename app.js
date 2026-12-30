const find = (selector) => document.querySelector(selector);
const map = find('#map'),
  dialog = find('dialog'),
  inside = find('#inside');
const ids = Object.keys(city.places);
const key = 'onecity:' + city.id;
let state = { time: city.time, weather: 'clear', seen: [], stars: [] };
try {
  const old = JSON.parse(localStorage.getItem(key));
  if (old && Array.isArray(old.seen) && Array.isArray(old.stars)) {
    state.seen = ids.filter((id) => old.seen.includes(id));
    state.stars = [0, 1, 2, 3, 4, 5, 6].filter((n) => old.stars.includes(n));
    if (['day', 'dusk', 'night'].includes(old.time)) state.time = old.time;
    if (['clear', 'rain', 'snow'].includes(old.weather)) state.weather = old.weather;
  }
} catch {
  /* The city also works with local storage disabled. */
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* session only */
  }
}
function escapeText(s) {
  const span = document.createElement('span');
  span.textContent = s;
  return span.innerHTML.replaceAll('"', '&quot;');
}
function link(url, label, attrs = '') {
  if (!url || !/^(https?:\/\/|mailto:|[.\w\-\p{L}][\w\p{L} .\/-]*$)/iu.test(url))
    return escapeText(label);
  return `<a class="action" href="${escapeText(url)}" ${attrs}>${escapeText(label)}</a>`;
}
const heading = (s) => `<h2 id="heading" tabindex="-1">${escapeText(s)}</h2>`;
const text = (lines) => lines.map((line) => `<p>${escapeText(line)}</p>`).join('');
const resumeLink = '<a class="action" href="#resume">查看简历 ↗</a>';
const destinations = find('nav');
document.title = city.title + ' · ' + city.name + '的个人网站';
find('h1').textContent = city.title;
find('#tagline').textContent = city.name + ' · ' + city.role;
find('.resume').hidden = !city.resume;
const land = find('.land'),
  art = find('#art'),
  objects = find('#objects');
for (const id of ids) {
  const [building, feature] = city.places[id];
  const a = document.createElement('a');
  a.href = '#' + id;
  a.id = 'to-' + id;
  const [, , , , l, t] = sites[id];
  const [px, py, pw, ph, cx, cy] = mobileSites[id];
  a.style.cssText = `--l:${l}%;--t:${t}%;--px:${px}%;--py:${py}%;--pw:${pw}%;--ph:${ph}%;--crop:${cx}% ${cy}%`;
  a.innerHTML = `<svg viewBox="0 0 1672 941" aria-hidden="true"><polygon points="${outlines[id]}"/></svg>
    <i class="vignette" aria-hidden="true"></i><span class="marker">${escapeText(building)}<small>${escapeText(feature)}</small></span>`;
  destinations.append(a);
}

// Object centers on the original scene, followed by their portrait placement.
function props(id) {
  switch (id) {
    case 'profile':
      return [
        ['letter', '给访客的信', 50, 76, 50, 69],
        ...(city.resume ? [['resume', '查看简历 ↗', 87, 50, 74, 33]] : []),
        ['profile/story', '认识' + city.name, 13, 54, 25, 33],
      ];
    case 'journal':
      return [
        ['journal/list', '阅读随笔', 21, 74, 46, 72],
        ...(city.secret ? [['stars', '望远镜', 48, 38, 51, 31]] : []),
      ];
    case 'creations':
      return [
        ['creations/list', '全部作品', 51, 74, 50, 71],
        ...city.projects
          .slice(0, 2)
          .map((item, i) => [
            'creations/' + i,
            item.title,
            ...(i ? [78, 44, 74, 34] : [18, 46, 25, 34]),
          ]),
      ];
    case 'arsenal':
      return [['arsenal/list', '打开工具箱', 49, 69, 50, 58]];
    case 'contact':
      return [['contact/list', '联系我', 17, 58, 50, 52]];
  }
}
let currentScene;
function showScene(id) {
  if (currentScene === id) return;
  const previous = currentScene;
  currentScene = id;
  const inRoom = Boolean(id);
  destinations.hidden = inRoom;
  objects.hidden = !inRoom;
  find('#roomTitle').hidden = !inRoom;
  find('header').hidden = inRoom;
  map.classList.toggle('inRoom', inRoom);
  const src = id ? 'media/room-' + id + '.webp' : 'media/citadel.webp';
  art.src = src;
  land.style.setProperty('--image', 'url("' + src + '")');
  if (inRoom) {
    if (!state.seen.includes(id)) state.seen.push(id);
    progress();
    find('#roomTitle h2').textContent = city.places[id][0];
    objects.innerHTML = props(id)
      .map(([slug, label, x, y, px, py]) => {
        const crop = `calc(50% + ${(50 - x) * 3.55}cqh) calc(50% + ${(50 - y) * 2}cqh)`;
        return `<a href="#${slug}" style="--l:${x}%;--t:${y}%;--px:${px}%;--py:${py}%;--crop:${crop}">
      <i class="vignette" aria-hidden="true"></i><span class="marker">${escapeText(label)}</span></a>`;
      })
      .join('');
    find('#roomTitle h2').focus({ preventScroll: true });
  } else if (previous) find('#to-' + previous).focus({ preventScroll: true });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    land.animate(
      [
        { opacity: 0.35, transform: 'scale(1.06)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 460 },
    );
}
function progress() {
  for (const id of ids) find('#to-' + id).classList.toggle('visited', state.seen.includes(id));
  find('#progress').textContent =
    state.seen.length === ids.length
      ? '已走遍全城  5 / 5'
      : '已探索  ' + state.seen.length + ' / ' + ids.length;
  save();
}
const climate = {
  time: { day: '☀ 白昼', dusk: '◒ 黄昏', night: '☾ 夜晚' },
  weather: { clear: '☁ 晴朗', rain: '☂ 小雨', snow: '❄ 飘雪' },
};
function applyClimate() {
  for (const [type, options] of Object.entries(climate)) {
    const label = options[state[type]];
    find('#' + type).textContent = label;
    find('#' + type).setAttribute(
      'aria-label',
      label + '，点击切换' + (type === 'time' ? '时段' : '天气'),
    );
    document.body.dataset[type] = state[type];
  }
  save();
}
for (const [type, options] of Object.entries(climate)) {
  find('#' + type).onclick = () => {
    const values = Object.keys(options);
    state[type] = values[(values.indexOf(state[type]) + 1) % values.length];
    applyClimate();
  };
}
find('#particles').innerHTML = Array.from(
  { length: 90 },
  () => `<i style="left:${Math.random() * 100}%;animation-delay:-${Math.random() * 7}s"></i>`,
).join('');
applyClimate();
progress();

function list(items, id) {
  return items
    .map(
      (item, i) => `<a class="entry" href="#${id}/${i}"><strong>${escapeText(item.title)}</strong>
    <small>${escapeText(item.summary || item.date || '')}</small></a>`,
    )
    .join('');
}
function room(id) {
  const [, desc] = city.places[id];
  switch (id) {
    case 'profile':
      return (
        heading('给访客的信') +
        text([city.letter[0]]) +
        (city.resume ? resumeLink : '') +
        text(city.letter.slice(1)) +
        `<p class="signature">${escapeText(city.name)}</p>
        <div class="links"><a href="#creations">去${escapeText(city.places.creations[0])} ↗</a>
        <a href="#journal">去${escapeText(city.places.journal[0])} ↗</a></div>`
      );
    case 'creations':
      return heading(desc) + list(city.projects, id);
    case 'arsenal':
      return (
        heading(desc) +
        city.tools
          .map(
            (t) =>
              `<h3>${escapeText(t.title)}</h3>` +
              text([t.summary]) +
              link(t.url, '下载工具 ↓', 'download'),
          )
          .join('')
      );
    case 'journal':
      return (
        heading(desc) +
        list(city.posts, id) +
        (city.secret
          ? '<a class="entry" href="#stars"><strong>阁楼里的望远镜</strong><small>找一找北斗七星</small></a>'
          : '')
      );
    case 'contact':
      return (
        heading(desc) +
        city.contacts.map((c) => `<h3>${escapeText(c.title)}</h3>` + link(c.url, c.label)).join('')
      );
  }
}
function cv() {
  const r = city.resume;
  return (
    heading(city.name + ' · ' + city.role) +
    text([city.tagline]) +
    (r.url
      ? link(r.url, '打开简历 ↗')
      : text([r.summary]) +
        r.history
          .map(
            ([date, role, detail]) =>
              `<section><small>${escapeText(date)}</small><h3>${escapeText(role)}</h3>${text([detail])}</section>`,
          )
          .join('') +
        text([r.skills.join('　/　')])) +
    '<a class="action" href="#contact">联系我</a>'
  );
}
const stars = [
  [8, 31],
  [22, 23],
  [36, 33],
  [49, 55],
  [65, 78],
  [86, 58],
  [79, 25],
];
function telescope() {
  const points = stars
    .concat([stars[3]])
    .map((p) => p.join(','))
    .join(' ');
  return (
    heading('阁楼里的望远镜') +
    `<p id="hint" role="status"></p><div class="scope">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${points}" stroke="#ffd187" stroke-width=".65" fill="none"/></svg>
    ${stars.map(([x, y], i) => `<button style="left:${x}%;top:${y}%" aria-label="星星 ${i + 1}">✦</button>`).join('')}</div>
    <div id="secret">${text([city.secret])}<button>再看一次</button></div>`
  );
}
function updateStars() {
  const solved = state.stars.length === 7;
  find('#hint').textContent = solved
    ? '北斗七星亮了，你找到了一封信。'
    : '点亮七颗星，打开一封信。  ' + state.stars.length + ' / 7';
  find('#secret').hidden = !solved;
  find('.scope svg').style.opacity = solved ? '1' : '0';
  document.querySelectorAll('.scope button').forEach((b, i) => {
    b.setAttribute('aria-pressed', String(state.stars.includes(i)));
    b.onclick = () => {
      if (!state.stars.includes(i)) state.stars.push(i);
      updateStars();
    };
  });
  find('#secret button').onclick = () => {
    state.stars = [];
    updateStars();
    find('.scope button').focus();
  };
  save();
}
function route() {
  const [id, index] = location.hash.slice(1).split('/');
  let content,
    parent = '';
  if (ids.includes(id)) {
    parent = id;
    const items = id === 'creations' ? city.projects : id === 'journal' ? city.posts : [];
    const item = items[Number(index)];
    if (item)
      content =
        heading(item.title) + text(item.body) + (item.url ? link(item.url, '查看原文或项目 ↗') : '');
    else if (index === 'list') content = room(id);
    else if (id === 'profile' && index === 'story')
      content =
        heading(city.name + ' · ' + city.role) +
        text([city.tagline]) +
        text(city.letter.slice(0, 2)) +
        (city.resume ? resumeLink : '');
  } else if (id === 'letter') {
    parent = 'profile';
    content = room('profile');
  } else if (id === 'resume' && city.resume) {
    parent = 'profile';
    content = cv();
  } else if (id === 'stars' && city.secret) {
    parent = 'journal';
    content = telescope();
  } else if (id === 'guide') {
    content =
      heading('探索指南') +
      text([
        '点击建筑和房间里的物件，或按 Tab 选择、回车进入。按 Esc 可以逐层返回。探索记录只保存在当前浏览器。',
      ]) +
      ids
        .map(
          (key) =>
            `<a class="entry" href="#${key}">${state.seen.includes(key) ? '✓' : '○'}　${city.places[key].map(escapeText).join(' · ')}</a>`,
        )
        .join('');
  }
  if (!content && dialog.open) dialog.close();
  showScene(parent);
  if (!content) return;
  find('#back').href = '#' + parent;
  find('#back').textContent = '← ' + (parent ? city.places[parent][0] : '城市地图');
  dialog.classList.toggle('letter', id === 'letter');
  inside.innerHTML = content;
  if (id === 'stars') updateStars();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  find('#heading').focus({ preventScroll: true });
}
function leave() {
  location.hash = currentScene || '';
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dialog.open && currentScene) location.hash = '';
});
find('#close').onclick = leave;
dialog.oncancel = (e) => {
  e.preventDefault();
  leave();
};
dialog.onclick = (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
  )
    leave();
};
window.addEventListener('hashchange', route);
route();
