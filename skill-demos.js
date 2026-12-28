// Nessuno6 examples. Each instance owns its state so cards and their dialogs can coexist.
const skillDemos = (() => {
  const compose = 'assets/compose/';
  const manual = 'references/07-components.md';
  const asList = (el, selector) => Array.from(el.querySelectorAll(selector));
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const key = (name, label) =>
    `<button type="button" aria-label="${label}" title="${label}" class="sk-${name}">${icon(name)}</button>`;
  const track = '<span class="sk-track" aria-hidden="true"></span>';
  const change = (button) => {
    const on = button.getAttribute('aria-checked') !== 'true';
    button.setAttribute('aria-checked', String(on));
    return on;
  };
  const badge = (glyph, color) => `<i class="sk-badge" style="background:${color}">${icon(glyph)}</i>`;
  const activate = (el, handle) => {
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !handle()) return;
      e.stopPropagation();
      e.preventDefault();
    });
  };

  function hero(el) {
    const actions = key('plus', '新建示例文件夹') + key('arrow-down-up', '反转顺序');
    const folders = [
      ['最近使用', 'timer'],
      ['图片', 'image'],
      ['视频', 'circle-play'],
      ['音频', 'music-2'],
      ['下载', 'download'],
      ['文档', 'folder'],
      ['安装文件', 'boxes'],
      ['压缩包', 'boxes'],
      ['收藏夹', 'heart'],
      ['内部存储', 'smartphone'],
      ['云盘', 'cloud'],
      ['相机', 'images'],
      ['屏幕截图', 'image'],
      ['工作资料', 'folder'],
      ['共享存储', 'share-2'],
      ['安全文件夹', 'lock'],
      ['分析存储空间', 'layout-grid'],
      ['回收站', 'trash-2'],
    ];
    el.innerHTML = `<div class="sk-scroll" tabindex="0" aria-label="可滚动的文件夹列表">
        <div class="sk-hero">
          <div class="sk-title">我的文件</div>
          <div class="sk-tools">${actions}</div>
        </div>
        <div class="sk-list"></div>
      </div>
      <div class="sk-pin sk-tools sk-frost" inert>${actions}</div>
      <button type="button" class="sk-up sk-frost" aria-label="返回顶部" hidden>${icon('chevron-left')}</button>`;
    const scroll = el.querySelector('.sk-scroll');
    const heading = el.querySelector('.sk-hero');
    const plain = heading.querySelector('.sk-tools');
    const pinned = el.querySelector('.sk-pin');
    const up = el.querySelector('.sk-up');
    const list = el.querySelector('.sk-list');
    function prepend(label, symbol) {
      const row = document.createElement('div');
      row.innerHTML = icon(symbol) + label;
      list.prepend(row);
    }
    folders.reverse().forEach(([name, symbol]) => prepend(name, symbol));
    function reverse() {
      list.append(...Array.from(list.children).reverse());
    }
    function sync() {
      const height = heading.getBoundingClientRect().height;
      if (!height) return;
      const progress = clamp(scroll.scrollTop / (height - plain.getBoundingClientRect().height));
      heading.style.setProperty('--fold', progress);
      pinned.style.opacity = clamp((progress - 0.7) / 0.3);
      pinned.inert = progress <= 0.78;
      plain.inert = !pinned.inert;
      up.hidden = scroll.scrollTop < height + list.children[6].offsetTop - list.firstElementChild.offsetTop;
    }
    let added = 0;
    for (const bar of [plain, pinned]) {
      bar.querySelector('.sk-plus').onclick = () => {
        prepend('新文件夹 ' + ++added, 'folder');
        scroll.scrollTop = 0;
      };
      bar.querySelector('.sk-arrow-down-up').onclick = reverse;
    }
    up.onclick = () =>
      scroll.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    scroll.addEventListener('scroll', sync, { passive: true });
    new ResizeObserver(sync).observe(heading);
    // Touch, keyboard, trackpad and wheel use native scrolling. Desktop also allows drag.
    let grab;
    scroll.onpointerdown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
      scroll.setPointerCapture(e.pointerId);
      grab = scroll.scrollTop + e.clientY;
    };
    scroll.onpointermove = (e) => {
      if (scroll.hasPointerCapture(e.pointerId) && e.pointerType === 'mouse')
        scroll.scrollTop = grab - e.clientY;
    };
  }

  function toggles(el) {
    el.innerHTML = `<div class="sk-card sk-switches">
      <button type="button" role="switch" aria-checked="true">${icon('wifi')}无线网络${track}</button>
      <button type="button" role="switch" aria-checked="false">${icon('bluetooth')}蓝牙${track}</button>
    </div>`;
    for (const b of asList(el, 'button')) b.onclick = () => change(b);
  }

  function nav(el) {
    const tabs = [
      ['images', '照片'],
      ['book-open', '相册'],
      ['heart', '收藏'],
    ];
    el.innerHTML = `<div class="sk-nav-heading"><b>照片</b><button type="button" aria-pressed="false">仅图标</button></div>
      <div class="sk-photos" aria-hidden="true"></div>
      <div class="sk-nav sk-frost" role="group" aria-label="底部导航">
        ${tabs.map(([symbol, name]) => `<button type="button" aria-label="${name}">${icon(symbol)}<span>${name}</span></button>`).join('')}
      </div>`;
    const toggle = el.querySelector('.sk-nav-heading button');
    const photos = el.querySelector('.sk-photos');
    const buttons = asList(el, '.sk-nav button');
    function select(index) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
      el.querySelector('b').textContent = tabs[index][1];
      photos.classList.toggle('sk-albums', index === 1);
      photos.innerHTML = [
        [0, 1, 2, 3, 4, 5, 2, 0, 4, 1, 5, 3],
        [1, 3, 0, 2, 4, 5],
        [2, 0, 3],
      ][index]
        .map((i) => `<i class="sk-shot-${i}"></i>`)
        .join('');
    }
    buttons.forEach((button, i) => (button.onclick = () => select(i)));
    toggle.onclick = () => toggle.setAttribute('aria-pressed', String(el.classList.toggle('sk-only')));
    select(0);
  }

  function settings(el) {
    const options = [
      ['仅 Wi-Fi', 'Wi-Fi 或移动数据'],
      ['原始画质', '节省空间'],
    ];
    const labels = ['自动备份', '上传画质'];
    const values = [0, 0];
    el.innerHTML = `<div class="sk-card sk-prefs">
      <div><button type="button" class="sk-enter no-recoil">${badge('cloud', '#387aff')}<span>自动备份<small></small></span></button>
        <button type="button" role="switch" aria-label="自动备份开关" aria-checked="true">${track}</button></div>
      <div><button type="button" class="sk-enter no-recoil">${badge('image', '#0d9c73')}<span>上传画质<small></small></span></button></div>
    </div><div class="sk-detail" hidden></div>`;
    const entry = asList(el, '.sk-enter');
    const master = el.querySelector('[role=switch]');
    const prefs = el.querySelector('.sk-prefs');
    const detail = el.querySelector('.sk-detail');
    const update = () =>
      entry.forEach((button, i) => {
        button.querySelector('small').textContent =
          !i && master.getAttribute('aria-checked') === 'false' ? '已关闭' : options[i][values[i]];
      });
    master.onclick = () => {
      change(master);
      update();
    };
    let last;
    function back() {
      if (detail.hidden) return false;
      detail.hidden = true;
      prefs.hidden = false;
      update();
      last.focus({ preventScroll: true });
      return true;
    }
    activate(el, back);
    entry.forEach(
      (button, i) =>
        (button.onclick = () => {
          last = button;
          detail.innerHTML = `<div>${key('chevron-left', '返回设置')}<b>${labels[i]}</b></div>
        <div class="sk-card">${options[i].map((text, j) => `<button type="button" aria-pressed="${j === values[i]}">${text}${icon('check')}</button>`).join('')}</div>`;
          prefs.hidden = true;
          detail.hidden = false;
          detail.querySelector('button').onclick = back;
          const rows = asList(detail, '.sk-card button');
          rows.forEach(
            (row, j) =>
              (row.onclick = () => {
                values[i] = j;
                back();
              }),
          );
          rows[values[i]].focus({ preventScroll: true });
        }),
    );
    update();
  }

  function search(el) {
    const files = ['旅行照片', '旅行计划.pdf', '工作笔记.txt', '会议录音.mp3', '周末视频.mp4'];
    el.innerHTML = `<div class="sk-files">
       ${files.map((title, i) => `<div>${icon(['image', 'book-open', 'pencil-line', 'music-2', 'play'][i])}${title}</div>`).join('')}
       <div role="status" hidden>没有匹配的文件</div>
      </div>
      <div class="sk-frost sk-field">${icon('search')}<input type="search" placeholder="搜索文件" aria-label="搜索示例文件">${key('x', '退出文件搜索')}</div>`;
    const field = el.querySelector('input');
    const close = el.querySelector('button');
    const rows = asList(el, '.sk-files div');
    const empty = rows.pop();
    function filter() {
      const text = field.value.trim().toLowerCase();
      rows.forEach((row, i) => (row.hidden = !files[i].includes(text)));
      empty.hidden = rows.some((row) => !row.hidden);
      el.querySelector('.sk-files').scrollTop = 0;
    }
    field.oninput = filter;
    field.onfocus = () => el.classList.add('sk-open');
    el.querySelector('.sk-field').onclick = (e) => {
      if (!e.target.closest('button')) field.focus({ preventScroll: true });
    };
    function cancel() {
      if (!el.classList.contains('sk-open')) return false;
      field.value = '';
      field.blur();
      el.classList.remove('sk-open');
      filter();
      return true;
    }
    close.onclick = cancel;
    activate(el, cancel);
  }

  function suggestion(el) {
    el.innerHTML = `<div class="sk-fold"><div><div class="sk-card sk-tip">
      ${key('x', '收起建议')}<b>合并重复联系人</b><span>检测到 3 组重复的联系方式</span>
      <button type="button">合并</button>
    </div></div></div>
    <div class="sk-undo" inert><span role="status"></span><button type="button"></button></div>`;
    const card = el.querySelector('.sk-fold');
    const undo = el.querySelector('.sk-undo');
    const [x, merge, reset] = asList(el, 'button');
    function dismiss(merged) {
      undo.querySelector('span').textContent = merged ? '已合并 3 组示例联系人' : '已收起建议';
      reset.textContent = merged ? '撤销合并' : '重新显示';
      card.inert = true;
      undo.inert = false;
      reset.focus({ preventScroll: true });
    }
    x.onclick = () => dismiss(false);
    merge.onclick = () => dismiss(true);
    reset.onclick = () => {
      undo.inert = true;
      card.inert = false;
      merge.focus({ preventScroll: true });
    };
  }

  function confirm(el) {
    el.innerHTML = `<div class="sk-dialog-back" inert>
        <b>旅行相册</b><button type="button">删除相册</button>
      </div>
      <div class="sk-dialog-dim"></div>
      <div class="sk-card sk-dialog" role="group" aria-label="确认删除示例相册">
        <b>删除相册？</b><span>将 8 张照片移至回收站。</span>
        <div><button type="button">取消</button><button type="button">删除</button></div>
      </div>`;
    const back = el.querySelector('.sk-dialog-back');
    const dialog = el.querySelector('.sk-dialog');
    const [open, no, yes] = asList(el, 'button');
    function toggle(show, removed = false) {
      if (dialog.inert === !show) return false;
      back.inert = show;
      dialog.inert = !show;
      open.textContent = removed ? '恢复并重试' : '删除相册';
      back.querySelector('b').textContent = removed ? '已移至回收站' : '旅行相册';
      (show ? no : open).focus({ preventScroll: true });
      return true;
    }
    open.onclick = () => toggle(true);
    no.onclick = () => toggle(false);
    yes.onclick = () => toggle(false, true);
    el.querySelector('.sk-dialog-dim').onclick = () => toggle(false);
    activate(el, () => toggle(false));
  }

  function glass(el) {
    el.innerHTML = `<div class="sk-material">
        <button type="button" aria-pressed="true">毛玻璃</button><button type="button" aria-pressed="false">关闭模糊</button>
      </div>
      <div class="sk-area"><button type="button" class="sk-lens sk-frost no-recoil" aria-label="拖动胶囊，或使用方向键移动">${icon('images')}湖畔相册</button></div>`;
    const [on, off, lens] = asList(el, 'button');
    const area = lens.parentElement;
    for (const b of [on, off])
      b.onclick = () => {
        on.setAttribute('aria-pressed', String(b === on));
        off.setAttribute('aria-pressed', String(b === off));
        lens.classList.toggle('sk-solid', b === off);
      };
    let x = 0.5,
      y = 0.5,
      drag;
    const move = (a, b) => {
      x = clamp(a);
      y = clamp(b);
      lens.style.left = x * 100 + '%';
      lens.style.top = y * 100 + '%';
      lens.style.transform = `translate(${-x * 100}%, ${-y * 100}%)`;
    };
    lens.onkeydown = (e) => {
      const dir = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
      if (!dir) return;
      e.preventDefault();
      move(x + 0.12 * dir[0], y + 0.12 * dir[1]);
    };
    lens.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      lens.setPointerCapture(e.pointerId);
      drag = [e.clientX, e.clientY, x, y];
    };
    lens.onpointermove = (e) => {
      if (!e.isPrimary || !lens.hasPointerCapture(e.pointerId)) return;
      move(
        drag[2] + (e.clientX - drag[0]) / Math.max(1, area.clientWidth - lens.offsetWidth),
        drag[3] + (e.clientY - drag[1]) / Math.max(1, area.clientHeight - lens.offsetHeight),
      );
    };
    lens.onclick = (e) => {
      if (!e.detail || !drag || Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 4) move(0.5, 0.5);
    };
  }
  return [
    {
      id: 'skill-header',
      topic: 'header',
      name: '随滚动收起的大标题',
      en: 'Hero scaffold',
      category: 'navigation',
      try: '在列表内滚动或拖动。看右上方工具胶囊何时出现，继续滚过六行，点底部箭头回顶。',
      note: '标题随滚动缩小并淡出，到折叠进度的 62.5% 时完全透明。最后三成才出现悬浮工具。预览截取 720dp 高示例屏幕的顶部，按比例缩放。',
      params: { 展开占高: '34.8%', 标题缩放: '1 → 0.6', 工具胶囊起点: '70%', 工具胶囊高度: '48dp' },
      file: compose + 'HeroScaffold.kt#L51-L130',
      symbol: 'OneUiHeroScaffold',
      mount: hero,
    },
    {
      id: 'skill-switch',
      topic: 'switch',
      name: '宽轨道开关',
      en: 'Solid switch',
      category: 'controls',
      try: '点开关或文字，快速连点观察滑块如何换向。',
      note: '滑块从左侧 2dp 滑至 22dp，轨道同步换色。手册中的蓝色随图鉴强调色调整。这里只切换示例状态。',
      params: {
        轨道: '44 × 24dp',
        滑块直径: '20dp',
        滑块行程: '20dp',
        滑动时间: '250ms',
        缓动曲线: '0.22, 0.25, 0, 1',
      },
      file: manual + '#L63-L67',
      symbol: 'Components · Switch',
      mount: toggles,
    },
    {
      id: 'skill-navigation',
      topic: 'navigation',
      name: '即时换位导航胶囊',
      en: 'Floating tabs',
      category: 'navigation',
      try: '在照片和收藏间跨项切换。再点“仅图标”，比较两种导航宽度。',
      note: '选中底色直接出现在目标位置，由深变浅并从 96% 恢复原尺寸。图文标签变为纯图标时，单项从 75dp 收窄到 58dp。',
      params: { 高度: '56dp', 选中底高度: '48dp', 单项宽度: '75 / 58dp', 回弹时长: '350ms' },
      file: compose + 'FloatingNavigation.kt#L41-L101',
      symbol: 'OneUiFloatingBottomBar',
      mount: nav,
    },
    {
      id: 'skill-settings',
      topic: 'settings',
      name: '分区设置行',
      en: 'Split settings row',
      category: 'input',
      try: '点“自动备份”文字选择网络，点竖线右边单独切换。试试更改上传画质。',
      note: '图标放在彩色圆底里，分隔线从标题左缘起。示例把“进入子页”和“开关”放在两个点击区域，关闭再打开仍保留选项。',
      params: { 图标底直径: '28dp', 双行最小高度: '68dp', 分隔线缩进: '60dp', 分组圆角: '26dp' },
      file: compose + 'Components.kt#L48-L95',
      symbol: 'OneUiListRow',
      mount: settings,
    },
    {
      id: 'skill-search',
      topic: 'search',
      name: '底部搜索胶囊',
      en: 'Search pill',
      category: 'input',
      try: '点底部胶囊，输入“旅行”筛选示例文件。按 Esc 或点叉号返回。',
      note: '底部胶囊沿用搜索框的玻璃材质，展开时移到示例窗口顶部。这里采用手册给出的时长范围，键盘由浏览器管理。',
      params: { 初始宽度: '64%', 输入区高度: '46dp', 底部间距: '8dp', 预览展开时长: '350ms' },
      file: manual + '#L39-L47',
      symbol: 'Components · Search pill',
      mount: search,
    },
    {
      id: 'skill-suggestion',
      topic: 'banner',
      name: '可收起的建议卡',
      en: 'Suggestion card',
      category: 'surfaces',
      try: '点右上角关闭，再点“重新显示”。还可以试试合并、撤销。',
      note: '建议卡把标题、说明和中性灰操作按钮居中。关闭时透明度与高度一起变化，合并只作用于示例。',
      params: { 圆角: '26dp', 内容边距: '20dp', 操作按钮最小高度: '44dp', 收起时长: '300ms' },
      file: compose + 'Components.kt#L158-L172',
      symbol: 'OneUiSuggestionCard',
      mount: suggestion,
    },
    {
      id: 'skill-dialog',
      topic: 'dialog',
      name: '底部确认对话框',
      en: 'Bottom dialog',
      category: 'overlay',
      try: '点取消或删除，观察对话框淡出。再点背景上的按钮重新打开。',
      note: '进入曲线采用 sine_out_80。位移和透明度分别计时。网页在当前卡片内模拟背景模糊，小尺寸下适当压缩内边距。所有照片均为演示数据。',
      params: { 圆角: '26dp', 位移时长: '300ms', 淡入: '150ms', 淡出: '100ms', 背景遮色: '#0D000000' },
      file: manual + '#L72-L75',
      symbol: 'Components · Dialogs',
      mount: confirm,
    },
    {
      id: 'skill-glass',
      topic: 'glass',
      name: '玻璃与降级材质',
      en: 'Glass fallback',
      category: 'surfaces',
      try: '把胶囊拖到湖面或山坡上，切换模糊。也可用方向键移动，点胶囊回到中央。',
      note: '关闭模糊时，填充不透明度从 80% 提高到 92%。深色模式保留上沿亮边并去掉阴影。浏览器不支持背景模糊时始终使用降级材质。',
      params: { 模糊半径: '约 24dp', 玻璃填充: '80%', 降级填充: '92%', 浅色阴影高度: '4dp' },
      file: compose + 'Glass.kt#L33-L78',
      symbol: 'oneUiGlass / oneUiGlassFallback',
      mount: glass,
    },
  ];
})();
