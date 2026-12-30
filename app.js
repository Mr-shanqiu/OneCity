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
for (const id of ids) {
  const [building, feature] = city.places[id];
  const a = document.createElement('a');
  a.href = '#' + id;
  a.id = 'to-' + id;
  a.innerHTML = `<span>${escapeText(building)}<small>${escapeText(feature)}</small></span>`;
  destinations.append(a);
}
function resize() {
  const w = map.clientWidth,
    h = map.clientHeight;
  const layout = harbor.layout(w, h);
  find('#landscape').innerHTML = harbor.render(w, h, layout);
  for (const [id, [x, y, s]] of Object.entries(layout)) {
    const el = find('#to-' + id);
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--size', s);
  }
}
new ResizeObserver(resize).observe(map);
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
  const [name, desc] = city.places[id];
  const lead = `<div class="scene">${harbor.portrait(id)}<span>${escapeText(name)} · ${escapeText(desc)}</span></div>`;
  switch (id) {
    case 'profile':
      return (
        lead +
        heading('给访客的信') +
        text([city.letter[0]]) +
        (city.resume ? resumeLink : '') +
        text(city.letter.slice(1)) +
        `<p class="signature">${escapeText(city.name)}</p>
        <div class="links"><a href="#creations">去${escapeText(city.places.creations[0])} ↗</a>
        <a href="#journal">去${escapeText(city.places.journal[0])} ↗</a></div>`
      );
    case 'creations':
      return lead + heading(desc) + list(city.projects, id);
    case 'arsenal':
      return (
        lead +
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
        lead +
        heading(desc) +
        list(city.posts, id) +
        (city.secret
          ? '<a class="entry" href="#stars"><strong>阁楼里的望远镜</strong><small>找一找北斗七星</small></a>'
          : '')
      );
    case 'contact':
      return (
        lead +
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
    if (!state.seen.includes(id)) state.seen.push(id);
    progress();
    const items = id === 'creations' ? city.projects : id === 'journal' ? city.posts : [];
    const item = items[Number(index)];
    if (item) {
      parent = id;
      content =
        heading(item.title) + text(item.body) + (item.url ? link(item.url, '查看原文或项目 ↗') : '');
    } else content = room(id);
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
        '点击建筑或招牌进门。也可以按 Tab 选择建筑，按回车进入，按 Esc 回到地图。',
        '右上角可以切换时段和天气。探索足迹仅保存在当前浏览器中。',
      ]) +
      ids
        .map(
          (key) =>
            `<a class="entry" href="#${key}">${state.seen.includes(key) ? '✓' : '○'}　${city.places[key].map(escapeText).join(' · ')}</a>`,
        )
        .join('');
  } else {
    dialog.close();
    map.classList.remove('zoom');
    return;
  }
  find('#back').href = '#' + parent;
  find('#back').textContent = '← ' + (parent ? city.places[parent][0] : '城市地图');
  inside.innerHTML = content;
  if (id === 'stars') updateStars();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  find('#heading').focus({ preventScroll: true });
  const target = find('#to-' + (parent || id));
  map.style.transformOrigin = target ? target.style.left + ' ' + target.style.top : 'center';
  map.classList.add('zoom');
}
function leave() {
  location.hash = '';
}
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
