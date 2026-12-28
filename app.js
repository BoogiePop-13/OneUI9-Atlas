const byId = (id) => document.getElementById(id);
const gallery = byId('gallery');
const rail = byId('rail');
const panel = byId('detail');
const query = byId('query');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const accentList = [
  ['蓝色', '#3478fa', '#245ed5'],
  ['紫色', '#905bf2', '#7542cc'],
  ['粉色', '#ed638e', '#c43162'],
  ['橙色', '#ff913a', '#b94b00'],
  ['绿色', '#20b789', '#08785c'],
];
const guideUrl = 'https://github.com/BoogiePop-13/OneUI9-Atlas/blob/main/docs/guide.md';
const pages = {
  home: ['组件总览', 'layout-grid'],
  favorites: ['我的收藏', 'bookmark'],
  core: ['各个库示例', 'app-window'],
  icons: ['图标库', 'image'],
  sliders: ['滑动条对照', 'volume-2'],
  ...categories,
  tokens: ['设计参数', 'boxes'],
  libraries: ['组件库与样例', 'folder'],
  sources: ['参考资料', 'book-open'],
};

function readPreference(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('atlas9-' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function savePreference(key, value) {
  try {
    localStorage.setItem('atlas9-' + key, JSON.stringify(value));
  } catch {
    notify('浏览器未允许保存偏好，本次操作仅在当前页面生效');
  }
}
const favorites = new Set(readPreference('favorites', []));
let theme = readPreference('theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let accent = readPreference('accent', 0);
let layout = readPreference('view', 'grid');
let section = 'home';
let lastCard;
let lastOpener;
let noticeTimer;
let visibleNotice;

function notify(text) {
  clearTimeout(noticeTimer);
  visibleNotice?.classList.remove('visible');
  const notice = document.querySelector('dialog[open] .modal-notice') || byId('notice');
  visibleNotice = notice;
  notice.textContent = text;
  notice.classList.add('visible');
  noticeTimer = setTimeout(() => notice.classList.remove('visible'), 1900);
}

function applyAppearance() {
  document.documentElement.dataset.theme = theme;
  const active = accentList[accent] || accentList[0];
  const root = document.documentElement.style;
  root.setProperty('--accent', active[1]);
  root.setProperty('--button-ink', accent > 1 ? '#1a1421' : '#fff');
  root.setProperty(
    '--active-ink',
    theme === 'dark' ? `color-mix(in srgb, ${active[1]} 62%, white)` : active[2],
  );
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#010102' : '#f3f3f5';
  const toggle = document.querySelector('.theme');
  toggle.innerHTML = icon(theme === 'light' ? 'moon' : 'sun');
  toggle.title = theme === 'light' ? '切换深色模式' : '切换浅色模式';
  toggle.setAttribute('aria-label', toggle.title);
  document.querySelectorAll('[data-color]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.color) === accent));
  });
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.view === layout));
  });
  gallery.classList.toggle('as-list', layout === 'list');
}

function initialize() {
  document.querySelectorAll('[data-icon]').forEach((el) => {
    const name = el.dataset.icon;
    el.innerHTML =
      name === 'github' ? '<img src="assets/github.svg" width="21" height="21" alt="">' : icon(name);
  });
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('kbd').textContent = '⌘ K';
  const navLink = (key) => `<a href="#/${key === 'home' ? '' : key}" data-page="${key}">${icon(pages[key][1])}
    ${pages[key][0]}${key === 'favorites' ? '<small id="saved-count"></small>' : ''}</a>`;
  rail.querySelector('nav').innerHTML =
    '<div class="rail-group">' +
    navLink('home') +
    navLink('core') +
    navLink('icons') +
    navLink('favorites') +
    '</div><h2>组件分类</h2><div class="rail-group">' +
    Object.keys(categories).map(navLink).join('') +
    '</div><h2>设计资源</h2><div class="rail-group">' +
    navLink('sliders') +
    navLink('tokens') +
    navLink('libraries') +
    navLink('sources') +
    '</div>';
  document.querySelector('.accents').innerHTML = accentList
    .map(
      ([title, color], i) =>
        `<button style="--dot:${color}" data-color="${i}" aria-label="${title}强调色" title="${title}">${icon('check')}</button>`,
    )
    .join('');
  applyAppearance();
  route();
}

function bookmark(entry) {
  return `<button class="icon-button bookmark" data-bookmark="${entry.id}" aria-pressed="${favorites.has(entry.id)}"
    aria-label="收藏${entry.name}">${icon('bookmark')}</button>`;
}

function matchEntry(entry, search) {
  const values = [
    entry.name,
    familyById.get(entry.id),
    entry.native ? '原生说明' : '交互演示',
    entry.en,
    entry.origin,
    entry.lib && coreRepos[entry.lib],
    entry.lib && coreLabels[entry.lib],
    entry.topic && catalog.find((item) => item.id === entry.topic)?.name,
    entry.note,
    entry.try,
    categories[entry.category][0],
    ...entry.refs.flatMap((key) => [sources[key].name, sources[key].type]),
    ...Object.entries(entry.params).flat(),
  ];
  return matchesWords(values, search);
}

function matchesWords(values, search) {
  const text = values.join(' ').toLowerCase().replaceAll(' ', '');
  return search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((key) => text.includes(key));
}

function render() {
  previewObserver?.disconnect();
  visibleFamilies.clear();
  const words = query.value.trim();
  const library = section === 'libraries';
  const icons = section === 'icons';
  const inCore = section === 'core';
  const searching = Boolean(words) && !library && !icons && !inCore;
  query.placeholder = icons
    ? '搜索图标、中文别名或文件名'
    : library
      ? '搜索项目、组件或文件名'
      : inCore && coreFilter
        ? '在当前库中搜索组件或参数'
        : '搜索组件、参数或关键词';
  query.setAttribute('aria-label', icons || library ? query.placeholder : '搜索组件和设计参数');
  document.querySelector('.erase').hidden = !query.value;
  document.querySelector('kbd').hidden = Boolean(query.value);
  byId('saved-count').textContent = favorites.size || '';
  for (const item of rail.querySelectorAll('a[data-page]')) {
    if (!searching && section === item.dataset.page) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  const title = searching ? '搜索结果' : pages[section][0];
  document.querySelector('h1').textContent = title;
  atlasShell.setPage(title, section, searching);
  document.title = title + ' · One UI 9 Atlas';
  const reference = icons || library || (!searching && ['sources', 'tokens'].includes(section));
  byId('icon-credit').hidden = !icons;
  document.querySelector('.controls').hidden = reference;
  const comparing = section === 'sliders' && !searching;
  document.querySelector('.views').hidden = comparing;
  document.querySelector('.controls .vertical').hidden = comparing;
  gallery.classList.toggle('resources', reference || comparing);
  if (icons) {
    if (!gallery.querySelector('.ib-shell')) document.querySelector('.total').textContent = '';
    iconBrowser.renderPage(gallery, words, !words ? location.hash.split('/')[2] : '');
    return;
  }
  iconBrowser.leave();
  if (comparing) {
    document.querySelector('.total').textContent = sliderVariants.length;
    gallery.innerHTML = sliderComparison();
    setupComparison(gallery);
    return;
  }
  if (library) {
    gallery.innerHTML = libraryPage();
    updateLibraries();
    return;
  }
  const entries = catalog.filter((entry) => {
    if (searching) return matchEntry(entry, words);
    if (section === 'favorites') return favorites.has(entry.id);
    if (inCore)
      return (
        Boolean(entry.lib) &&
        (!coreFilter || entry.lib === coreFilter) &&
        (!coreKind || (coreKind === 'native') === !!entry.native) &&
        (!words || matchEntry(entry, words))
      );
    return section === 'home' || section === entry.category;
  });
  const total = document.querySelector('.total');
  total.textContent = reference ? '' : entries.length;
  total.title = '';
  if (reference) gallery.innerHTML = section === 'tokens' ? tokenPage() : sourcePage();
  else if (entries.length || inCore) {
    const cards = groupEntries(entries);
    total.title = `${entries.length} 项，按 ${cards.length} 个组件框展示`;
    const filters = inCore ? coreFilterBar(entries, cards) : '';
    const empty = `<div class="empty">${icon('search-x')}<h2>没有匹配的组件</h2><button type="button" class="primary" data-clear-core>清除筛选</button></div>`;
    gallery.innerHTML = filters + (cards.length ? cards.map(makeCard).join('') : empty);
    if (inCore) {
      const active = gallery.querySelector('[data-core][aria-pressed="true"]');
      const strip = active.parentElement;
      strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
    }
    setupPreviews(gallery);
  } else {
    gallery.innerHTML = `<div class="empty">${icon(searching ? 'search-x' : 'bookmark')}
      <h2>${searching ? '没有匹配的组件' : '还没有收藏'}</h2>
      <p>${searching ? '试试“导航”“颜色”或“26dp”。' : '点组件右下方的书签，方便下次查找。'}</p>
      <button data-home class="primary">查看全部组件</button></div>`;
  }
}

let coreFilter = '';
let coreKind = '';
function coreFilterBar(entries, cards) {
  const native = entries.filter((entry) => entry.native).length;
  const coverage = guideUrl.replace('guide.md', 'coverage.md') + (coreFilter ? '#' + coreFilter : '');
  return `<div class="core-filter"><div class="platforms" role="group" aria-label="按来源库筛选">
    ${Object.entries({ '': '全部', ...coreLabels })
      .map(([id, name]) => `<button data-core="${id}" aria-pressed="${id === coreFilter}">${name}</button>`)
      .join('')}
  </div>
    <div class="coverage-row">
      <label class="coverage-type"><select aria-label="按收录类型筛选" id="core-kind">
       ${[
         ['', '全部类型'],
         ['demo', '交互演示'],
         ['native', '原生说明'],
       ]
         .map(([id, text]) => `<option value="${id}" ${coreKind === id ? 'selected' : ''}>${text}</option>`)
         .join('')}
      </select>${icon('chevron-right')}</label>
      <span>${cards.length} 个组件框 · ${entries.length - native} 个演示${native ? ` · ${native} 项原生说明` : ''}</span>
      ${external(coverage, '收录清单')}
    </div>
  </div>`;
}

function paramRows(entry) {
  return Object.entries(entry.params)
    .map(
      ([key, value]) =>
        `<div class="param"><span>${key}</span><button data-copy="${value}" aria-label="复制${key} ${value}">
      <code>${value}</code>${icon('copy')}</button></div>`,
    )
    .join('');
}

function external(url, label) {
  return `<a class="external" href="${url}" target="_blank" rel="noopener">${label}${icon('arrow-up-right')}</a>`;
}
function sourceLink(key) {
  const { name, type, url } = sources[key];
  return external(url, `<small>${type}</small>${name}`);
}
function sourcePage() {
  return `<div class="resource-intro"><p>三星指南提供通用设计原则。精确尺寸与时长标注了所用的 SESL9 开源实现或社区实测。示例由本站独立绘制。</p>
    ${external(guideUrl, '阅读中文参考手册')}</div>
    ${['三星', 'SESL9', '社区']
      .map((type, i) => {
        const groups = ['三星开发者指南', 'SESL9 组件源码', '社区观察与实现'];
        const keys = Object.keys(sources).filter((k) => sources[k].type === type);
        return `<section class="source-block"><h2>${groups[i]}</h2><div>
        ${keys.map((k) => external(sources[k].url, sources[k].name)).join('')}</div></section>`;
      })
      .join('')}
    <section class="source-block"><h2>按钮图标</h2><div>
      <a class="external" href="#/icons">浏览图标库${icon('arrow-right')}</a>
      ${external(iconBrowser.manual, '图标库来源与许可')}
      ${external(guideUrl.replace('guide.md', 'icons.md'), '常用按钮图标对照')}
      ${external('https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/theme/OneIcons.kt', 'OneCompose · OneIcons')}
      ${external('https://github.com/thatjoshguy67/oneui-icons/tree/main/SVG', '社区 SVG 图标集')}
    </div></section>
    <section class="source-block"><h2>组件库与样例</h2>
      <a class="external" href="#/libraries">浏览 ${libraries.length} 个项目${icon('arrow-right')}</a>
    </section>
    <p class="credit">演示照片 ${external('https://unsplash.com/photos/zAjdgNXsMeg', 'Luca Bravo / Unsplash')} · 图标 ${external('https://lucide.dev/', 'Lucide')}</p>`;
}

const librariesUrl = 'https://github.com/BoogiePop-13/OneUI9-Atlas/blob/main/docs/libraries.md';
const platforms = ['Android View', 'Compose', 'Flutter', 'Web'];
let libraryPlatform = '';
let libraryTopic = '';

function libraryURL(library, file) {
  if (Object.hasOwn(sources, file)) return sources[file].url;
  if (file.startsWith('https://')) return file;
  return `https://github.com/${library.repo}/blob/${library.revision}/${file}`;
}

function libraryMatches(library, topic) {
  const terms = [library.name, library.repo, library.description, library.group, ...library.platforms];
  return Object.entries(library.files).filter(([id, [label, file]]) => {
    if (topic && id !== topic.id) return false;
    if (!query.value.trim()) return true;
    const entry = catalog.find((item) => item.id === id);
    const related = library.related?.[id] || [];
    const paths = [[label, file], ...related, ...library.featured].flatMap(([name, target]) => [
      name,
      libraryURL(library, target).split('/').pop(),
    ]);
    return matchesWords([...terms, entry.name, entry.en, ...paths, library.notes?.[id] || ''], query.value);
  });
}

function libraryCard({ library, matches }, topic) {
  const { name, repo, symbol, description, featured } = library;
  const note = topic && library.notes?.[topic.id];
  const extras =
    (topic && library.related?.[topic.id]) ||
    (matches.length === 1 && library.related?.[matches[0][0]]) ||
    featured;
  const links = [...matches.slice(0, 2).map(([, file]) => file), ...extras];
  return `<article class="project">
    <div class="project-heading">
      <span class="project-icon">${icon(symbol)}</span>
      <div><h3>${external('https://github.com/' + repo, name)}</h3>
        <span>${repo.split('/')[0]} · ${library.platforms.join(' / ')}</span></div>
    </div>
    <p>${note || description}</p>
    <div class="project-links">${links.map(([label, file]) => external(libraryURL(library, file), label)).join('')}</div>
  </article>`;
}

function libraryPage() {
  const topic = catalog.find((entry) => entry.id === libraryTopic);
  const notes = {
    switch: '对照开关时，分别看轨道宽度、滑块形变和整行是否缩放。图鉴示例保留滑块位移和轨道变色，整行固定。',
    header:
      '先对齐标题中心、工具栏中心和首张卡片的顶边，再看松手吸附。注意各实现计算高度时是否包含系统栏和工具栏。',
  };
  return `<div class="project-bar">
    <div role="group" aria-label="按平台筛选" class="platforms">
      ${['', ...platforms].map((p) => `<button data-platform="${p}" aria-pressed="${p === libraryPlatform}">${p || '全部'}</button>`).join('')}
    </div>
    <label class="topic-picker">${icon('sliders-horizontal')}
      <select aria-label="按组件查源码" id="library-topic"><option value="">按组件查源码</option>
        ${catalog.map((entry) => `<option value="${entry.id}" ${entry === topic ? 'selected' : ''}>${entry.name}${entry.origin ? ' · ' + entry.origin : ''}</option>`).join('')}
      </select>${icon('chevron-right')}
    </label>
  </div>
  <div class="project-intro">
    ${
      topic
        ? `<a href="#/item/${topic.id}" data-open="${topic.id}">${icon('circle-play')}体验${topic.name}</a>
      <a class="reset-topic" href="#/libraries">清除组件筛选${icon('x')}</a>`
        : '<span>收录社区组件库、示例工程和设计资料，源码链接固定到核对时的版本。</span>'
    }
    ${external(librariesUrl, '完整索引')}
  </div>
  ${topic && notes[topic.id] ? `<p class="project-note">${notes[topic.id]}</p>` : ''}
  <div id="project-results"></div>`;
}

function updateLibraries() {
  const topic = catalog.find((entry) => entry.id === libraryTopic);
  const matches = libraries
    .filter((library) => !libraryPlatform || library.platforms.includes(libraryPlatform))
    .map((library) => ({ library, matches: libraryMatches(library, topic) }))
    .filter((row) => row.matches.length);
  document.querySelector('.total').textContent = matches.length;
  for (const button of gallery.querySelectorAll('[data-platform]')) {
    button.setAttribute('aria-pressed', String(button.dataset.platform === libraryPlatform));
  }
  const groups = [...new Set(matches.map((row) => row.library.group))];
  byId('project-results').innerHTML =
    groups
      .map(
        (group) => `<section class="project-group">
    <h2>${group}</h2><div class="project-grid">${matches
      .filter((row) => row.library.group === group)
      .map((row) => libraryCard(row, topic))
      .join('')}</div>
    </section>`,
      )
      .join('') ||
    `<div class="empty">${icon('search-x')}
    <h2>没有匹配的项目</h2><button class="primary" data-reset-libraries>清除全部筛选</button></div>`;
}

document.addEventListener('change', (event) => {
  if (event.target.matches('[data-variant]')) changeVariant(event.target);
  else if (event.target.id === 'core-kind') {
    coreKind = event.target.value;
    render();
    byId('core-kind').focus({ preventScroll: true });
  } else if (event.target.id === 'library-topic') {
    location.hash = '#/libraries' + (event.target.value ? '/' + event.target.value : '');
  }
});

gallery.addEventListener('click', (event) => {
  const filter = event.target.closest('[data-platform]');
  if (filter) {
    libraryPlatform = filter.dataset.platform;
    updateLibraries();
  } else if (event.target.closest('[data-reset-libraries]')) {
    libraryPlatform = '';
    query.value = '';
    if (libraryTopic) location.hash = '#/libraries';
    else render();
  }
});

function tokenPage() {
  return `<div class="resource-intro"><p>点击数值即可复制。dp 表示密度无关像素，sp 跟随字体缩放，ms 表示毫秒。</p>
    <button class="primary" data-export>${icon('download')}导出 JSON</button></div>
    <div class="token-grid">${catalog
      .map(
        (entry) => `<section>
      <h2><a href="#/item/${entry.id}" data-open="${entry.id}">${entry.name}${icon('arrow-up-right')}</a></h2>
      ${entry.origin ? `<p class="token-source">${entry.origin}${entry.native ? ' · 原生说明' : ''}</p>` : ''}
      ${paramRows(entry)}</section>`,
      )
      .join('')}</div>`;
}

function exportTokens() {
  const exported = catalog.map(({ id, name, en, params, refs, lib, native }) => ({
    id,
    name,
    en,
    family: familyById.get(id) || name,
    type: native ? 'native' : 'demo',
    ...(lib ? { repository: coreRepos[lib] } : {}),
    params,
    sources: refs.map((key) => sources[key]),
  }));
  const data = JSON.stringify({ project: 'One UI 9 Atlas', components: exported }, null, 2);
  const a = document.createElement('a');
  a.download = 'one-ui-9-atlas.json';
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const headerExample = { height: 832, insets: 64 };

function headerSize(height, insets) {
  const bands = [
    [441, 0],
    [545, 59],
    [580, 51],
    [616, 48],
    [655, 44],
    [700, 41],
    [750, 38],
    [780, 36],
    [830, 34],
    [960, 32],
    [1200, 29],
    [1400, 25],
    [1690, 22],
    [Infinity, 20],
  ];
  const ratio = bands.find(([limit]) => height < limit)[1];
  return { ratio, expanded: Math.max(56, ((height - insets) * ratio) / 100) };
}

function calculateHeight() {
  const height = panel.querySelector('#win').valueAsNumber;
  const insets = panel.querySelector('#insets').valueAsNumber;
  const out = panel.querySelector('.calculator output');
  if (!Number.isFinite(height + insets) || height <= 0 || insets < 0 || insets >= height) {
    out.textContent = '请输入有效窗口高度，系统栏应小于窗口。';
    return;
  }
  const { ratio, expanded } = headerSize(height, insets);
  const box = panel.querySelector('.collapse-area');
  box.style.setProperty('--bar-dp', expanded);
  box.scrollTop = 0;
  out.textContent =
    expanded > 56
      ? `(${height} − ${insets}) × ${ratio}% ≈ ${Number(expanded.toFixed(1))} dp`
      : '此高度默认使用折叠栏';
}

function showDetail(entry) {
  document.title = entry.name + ' · One UI 9 Atlas';
  lastCard = entry;
  panel.innerHTML = `<div class="modal-title">
    <div><h2 id="detail-title">${entry.name}</h2><span lang="en">${entry.en}</span></div>
    ${bookmark(entry)}
    <button class="icon-button" data-link aria-label="复制组件链接" title="复制组件链接">${icon('link')}</button>
    <button class="icon-button" data-close aria-label="关闭详情" autofocus>${icon('x')}</button>
  </div>
  <div class="modal-content">
    <section class="try">
      ${variantPicker(entry, variantsForDetail(entry))}
      ${preview(entry)}
      <p>${entry.try}</p>
      ${
        entry.id === 'header'
          ? `<div class="calculator">
        <label>窗口高度 dp<input id="win" type="number" value="${headerExample.height}" min="1"></label>
        <label>上下系统栏合计 dp<input id="insets" type="number" value="${headerExample.insets}" min="0"></label>
        <output aria-live="polite"></output></div>`
          : ''
      }
      ${
        (!entry.lib && entry.category === 'motion') ||
        ['menu', 'switch', 'settings', 'button', 'progress', 'stepped', 'updated-reveal'].includes(entry.id)
          ? '<button class="speed" aria-pressed="false" data-slow>' + icon('timer') + '慢速播放</button>'
          : ''
      }
    </section>
    <section class="info">
      ${entry.lib ? `<p class="core-origin">${entry.origin} · ${coreRepos[entry.lib].split('/')[0]}<br>${entry.native ? '此项需在原生环境中体验。' : '网页模拟，参数来自对应实现或标注的示例设置。'}</p>` : ''}
      <h3>设计参数</h3>${paramRows(entry)}
      <h3>交互说明</h3><p>${entry.note}</p>
      ${['slider', 'tk-thick'].includes(entry.id) ? `<a class="related-libraries" href="#/sliders">${icon('volume-2')}体验 ${sliderVariants.length} 种滑动条${icon('arrow-right')}</a>` : ''}
      ${entry.id === 'press' ? `<a class="related-libraries" href="#/item/settings">${icon('settings')}对比设置行的灰色波纹和整行灰阶${icon('arrow-right')}</a>` : ''}
      <h3>参考来源</h3><div class="refs">${entry.refs.map(sourceLink).join('')}</div>
      <a class="related-libraries" href="#/libraries/${entry.id}">${icon('folder')}查看${entry.name}${entry.lib ? '的来源项目' : '的不同实现'}${icon('arrow-right')}</a>
    </section>
  </div><div class="modal-notice" role="status"></div>`;
  setupPreviews(panel);
  if (entry.id === 'header') calculateHeight();
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}

function closeDetails() {
  if (history.state?.atlasItem) history.back();
  else {
    history.replaceState(null, '', '#/');
    route();
  }
}

function route() {
  const [, kind, id] = location.hash.split('/');
  const entry = kind === 'item' && catalog.find((item) => item.id === id);
  if (entry) {
    if (!gallery.childElementCount) render();
    showDetail(entry);
  } else {
    const returning = panel.open;
    if (returning) {
      panel.close();
      panel.replaceChildren();
    }
    const previous = section;
    section = Object.hasOwn(pages, kind) ? kind : 'home';
    const topic = section === 'libraries' && catalog.some((item) => item.id === id) ? id : '';
    const filter = section === 'core' && Object.hasOwn(coreRepos, id) ? id : '';
    const changed = previous !== section || libraryTopic !== topic || coreFilter !== filter;
    if (previous !== section || filter !== coreFilter) coreKind = '';
    coreFilter = filter;
    const closingGlyph = byId('glyph-sheet').open && section === 'icons' && !id;
    const keepFilters = previous === section && (section === 'libraries' || closingGlyph);
    libraryTopic = topic;
    if (!keepFilters) libraryPlatform = '';
    if (!returning || changed || section === 'favorites' || !lastCard) {
      if (!keepFilters && (!returning || changed)) query.value = '';
      render();
    }
    if ((!returning || changed) && !closingGlyph) window.scrollTo(0, 0);
    if (returning && !changed && lastOpener?.isConnected) lastOpener.focus({ preventScroll: true });
    document.title = document.querySelector('h1').textContent + ' · One UI 9 Atlas';
    lastCard = null;
  }
}

async function copyValue(text) {
  try {
    await navigator.clipboard.writeText(text);
    notify('已复制');
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    (document.querySelector('dialog[open]') || document.body).append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    notify(copied ? '已复制' : '复制失败，请手动选择文本');
  }
}

function setMenu(open) {
  atlasShell.setMenu(open);
}

document.addEventListener('click', (event) => {
  const target = event.target;
  const btn = target.closest('button');
  const jump = target.closest('[data-open]');
  if (jump && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    lastOpener = jump;
    history.pushState({ atlasItem: true }, '', jump.hash);
    route();
    return;
  }
  if (target.closest('a[data-page],.brand,[data-home]')) {
    setMenu(false);
    if (btn?.hasAttribute('data-home')) {
      query.value = '';
      location.hash = '#/';
      render();
    } else if (target.closest('a').hash === location.hash) {
      if (section === 'libraries') libraryPlatform = '';
      query.value = '';
      render();
      window.scrollTo(0, 0);
    }
    document.body.classList.remove('search-open');
    return;
  }
  if (target.closest('.scrim, [data-menu-close]')) setMenu(false);
  if (target === panel) {
    const b = panel.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom)
      closeDetails();
  }
  if (!btn) {
    const blank = target.matches('.card .stage, .card .card-info');
    if (blank || target.closest('.card .native-sample'))
      target.closest('.card').querySelector('[data-open]').click();
    return;
  }
  const data = btn.dataset;
  if ('clearCore' in data) {
    coreKind = '';
    query.value = '';
    render();
    return;
  }
  if ('core' in data) {
    coreFilter = data.core;
    coreKind = '';
    history.replaceState(null, '', coreFilter ? '#/core/' + coreFilter : '#/core');
    render();
    gallery.querySelector('[data-core="' + coreFilter + '"]').focus({ preventScroll: true });
  } else if ('copy' in data) copyValue(data.copy);
  else if ('link' in data) copyValue(location.href);
  else if ('close' in data) closeDetails();
  else if ('export' in data) exportTokens();
  else if ('slow' in data) {
    const slow = panel.querySelector('.stage').classList.toggle('slow');
    btn.setAttribute('aria-pressed', String(slow));
  } else if (data.act) operatePreview(btn.closest('.stage'), btn);
  else if (data.bookmark) {
    const id = data.bookmark;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    document
      .querySelectorAll('[data-bookmark="' + id + '"]')
      .forEach((b) => b.setAttribute('aria-pressed', String(favorites.has(id))));
    byId('saved-count').textContent = favorites.size || '';
    notify(favorites.has(id) ? '已添加到我的收藏' : '已移出收藏');
    savePreference('favorites', [...favorites]);
    if (section === 'favorites' && !query.value.trim() && !panel.open) render();
  } else if ('color' in data) {
    accent = Number(data.color);
    savePreference('accent', accent);
    applyAppearance();
  } else if (data.view) {
    layout = data.view;
    savePreference('view', layout);
    applyAppearance();
  } else if (btn.matches('.theme')) {
    theme = theme === 'light' ? 'dark' : 'light';
    savePreference('theme', theme);
    applyAppearance();
  } else if (btn.matches('.erase')) {
    query.value = '';
    render();
    query.focus();
  } else if (btn.matches('.menu-toggle')) {
    setMenu(!document.body.classList.contains('menu-open'));
  } else if (btn.matches('.mobile-search')) {
    document.body.classList.toggle('search-open');
    if (document.body.classList.contains('search-open')) query.focus();
    else {
      query.value = '';
      render();
    }
  }
});

query.addEventListener('input', () => {
  render();
  window.scrollTo(0, 0);
});
panel.addEventListener('input', (e) => {
  if (e.target.closest('.calculator')) calculateHeight();
});
panel.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeDetails();
});
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => {
  if (window.innerWidth > 840) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (panel.open || byId('glyph-sheet').open) return;
  if (event.key === 'Escape') {
    if (document.body.classList.contains('menu-open')) {
      setMenu(false);
      document.querySelector('.menu-toggle').focus();
    } else if (query === document.activeElement || document.body.classList.contains('search-open')) {
      query.value = '';
      query.blur();
      document.body.classList.remove('search-open');
      render();
    }
  } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    setMenu(false);
    document.body.classList.add('search-open');
    query.focus();
    query.select();
  }
});
initialize();
