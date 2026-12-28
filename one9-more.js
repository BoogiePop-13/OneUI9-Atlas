// One9 is based on SESL 8. These shared views were checked against both pinned trees.
const one9More = (() => {
  const java = 'lib/src/main/java/dev/oneuiproject/oneui/';
  const list = [];
  const notes = {
    groups: '说明行根据所处位置调整上下留白，InsetPreferenceCategory 为组间提供间距。',
    loading: '按键扩展把文字替换成进度提示，保持原有控件大小。网页以定时任务演示。',
  };
  const unique = ['bottom-tabs', 'font', 'nav-glass'];
  for (const item of viewsMore) {
    const code = item.id.slice(6);
    if (unique.includes(code)) continue;
    const entry = {
      ...item,
      id: 'one9-' + code,
      params: { ...item.params },
      note: 'SESL8 基础。' + (notes[code] || item.note),
    };
    if (code === 'toolbar') entry.file = java + 'layout/ToolbarLayout.kt#L168-L335';
    if (code === 'badge') entry.file = java + 'layout/ToolbarLayout.kt#L2161-L2179';
    if (code === 'pressure') entry.note = 'SESL8 基础。触屏和触笔按压行时触发回馈，浏览器保留按压和松手状态。';
    if (item.mount)
      entry.mount = (el) => {
        el.classList.add('more-views');
        item.mount(el);
      };
    list.push(entry);
  }
  function add(code, name, category, file, symbol, params, hint, note, mount) {
    list.push({
      id: 'one9-' + code,
      name,
      category,
      file: file.startsWith('lib/') ? file : java + file,
      symbol,
      en: symbol,
      params,
      try: hint,
      note: 'SESL8 基础。' + note,
      mount(el) {
        el.classList.add('n9-' + code);
        mount(el);
      },
    });
  }
  const btn = (text, symbol) =>
    `<button type="button" class="no-recoil" aria-label="${text}">${symbol ? icon(symbol) : text}</button>`;
  const find = (el, selector) => el.querySelector(selector);
  const press = (nodes, idx) => nodes.forEach((b, j) => b.setAttribute('aria-pressed', idx === j));
  const labels = [
    '最近使用',
    '相机',
    '下载',
    '我的收藏',
    '音乐',
    '文档',
    '通知',
    '回收站',
    '我的设备',
    '云端照片',
    '分享',
    '文件管理',
  ];
  const symbols = [
    'timer',
    'image',
    'download',
    'heart',
    'music-2',
    'folder',
    'bell',
    'trash-2',
    'smartphone',
    'cloud',
    'share-2',
    'settings',
  ];
  function scrolling(el, header) {
    const controls = header ? ['展开', '折叠', '悬浮'] : ['顶部', '半程', '完全'];
    el.innerHTML = `<div class="n9-window">
     <div class="n9-scroll" tabindex="0" aria-label="滑动文件列表">${header ? '<strong>我的文件</strong>' : ''}
       <div class="n9-list">${labels.map((name, i) => `<div>${icon(symbols[i])}${name}</div>`).join('')}</div>
     </div><div class="n9-fade"></div>
     ${header ? `<div class="n9-top"><span>${btn('回到顶部', 'chevron-left')}</span><b>我的文件</b><span>${btn('反转顺序', 'arrow-down-up')}${btn('跳至底部', 'ellipsis-vertical')}</span></div>` : ''}
     </div><div class="n9-tools">${controls.map((c) => btn(c)).join('')}</div>`;
    const scroll = find(el, '.n9-scroll'),
      rows = find(el, '.n9-list'),
      buttons = el.querySelectorAll('.n9-tools button');
    let last = 0,
      hidden = 0;
    function paint() {
      const y = scroll.scrollTop;
      let fade;
      if (header) {
        hidden = y <= 72 ? 0 : Math.max(0, Math.min(56, hidden + y - Math.max(72, last)));
        last = y;
        const p = hidden / 56;
        fade = Math.min(1, p * 3);
        el.style.setProperty('--n9-title', y < 72 ? 0 : Math.max(0, 1 - 2 * p));
        el.style.setProperty('--n9-big', Math.max(0, 1 - y / 72));
        el.style.setProperty('--n9-shift', Math.max(0, Math.min(y - 72, 56) - hidden) + 'px');
        el.classList.toggle('n9-floating', hidden > 0);
      } else fade = Math.min(1, y / 96);
      el.style.setProperty('--n9-opacity', fade);
      press(buttons, header ? (hidden > 0 ? 2 : y >= 72 ? 1 : 0) : y === 0 ? 0 : y < 96 ? 1 : 2);
    }
    function go(y) {
      last = 0;
      hidden = 0;
      scroll.scrollTop = y;
      paint();
    }
    buttons.forEach((b, i) => (b.onclick = () => go((header ? [0, 72, 151] : [0, 48, 96])[i])));
    if (header) {
      const [back, sort, down] = el.querySelectorAll('.n9-top button');
      back.onclick = () => go(0);
      sort.onclick = () => {
        rows.append(...Array.from(rows.children).reverse());
        sort.setAttribute('aria-pressed', sort.getAttribute('aria-pressed') !== 'true');
      };
      down.onclick = () => go(scroll.scrollHeight);
    }
    scroll.onscroll = paint;
    let drag;
    scroll.onpointerdown = (e) => {
      if (e.pointerType === 'mouse' && e.button === 0) {
        scroll.setPointerCapture(e.pointerId);
        drag = e.clientY + scroll.scrollTop;
      }
    };
    scroll.onpointermove = (e) => {
      if (drag != null) scroll.scrollTop = drag - e.clientY;
    };
    scroll.onlostpointercapture = () => (drag = null);
    paint();
  }
  add(
    'header',
    '折叠后继续上滑',
    'navigation',
    'layout/internal/util/OneUi9AppBarEffect.kt#L154-L225',
    'OneUi9AppBarEffect',
    { 工具栏: '56dp', 标题消失: '隐藏进度 50%', 浮底淡入: '150ms', 顶部渐变: '栏高 + 16dp', 底部渐变: '28dp' },
    '拖动列表或点下方状态。折叠后继续上推，再反向滚动。',
    '收起阶段由 SESL8 驱动，画布用 72px 作示意。折叠后隐藏量跟随滚动增量，达到半程时标题已透明。工具圆底以线性曲线单独浮现。',
    (el) => scrolling(el, true),
  );
  add(
    'fade',
    '滚动边缘渐隐',
    'motion',
    'widget/TopEdgeFadeLayout.kt#L28-L95',
    'TopEdgeFadeLayout',
    { 渐隐高: '96dp', 强度: '滚动量 / 区域高度', 透明度: '100% → 60% → 0%', 中间点: '45%' },
    '滚动列表或切换三个位置，对照标题之外的顶部渐隐。',
    '独立的 FrameLayout 使用页面底色绘制渐变。到顶时渐变完全透明，向上滚动后逐渐增强。',
    (el) => scrolling(el, false),
  );
  const navItems = [
    ['首页', 'house'],
    ['照片', 'images'],
    ['收藏', 'heart'],
    ['更多', 'menu'],
  ];
  function navigation(el, equal) {
    el.innerHTML = `<output>首页</output>${equal ? '' : `<div class="n9-tools">${[1, 2, 3, 4].map((n) => btn(n + ' 项')).join('')}</div>`}<div class="n9-bar"></div>`;
    const bar = find(el, '.n9-bar'),
      out = find(el, 'output');
    const modes = el.querySelectorAll('.n9-tools button');
    function build(n) {
      press(modes, n - 1);
      bar.style.setProperty('--n9-count', n);
      bar.style.setProperty('--n9-item', [0, 120, 86, 64, 64][n] + 'px');
      bar.innerHTML = navItems
        .slice(0, n)
        .map(([name, s]) => `<button type="button" class="no-recoil">${icon(s)}${name}</button>`)
        .join('');
      const tabs = bar.querySelectorAll('button');
      function pick(i) {
        press(tabs, i);
        out.textContent = navItems[i][0];
        bar.style.setProperty('--n9-x', i * 100 + '%');
        if (equal && i === 3) {
          out.innerHTML = btn('下载', 'download') + btn('文档', 'folder') + btn('音乐', 'music-2');
          out
            .querySelectorAll('button')
            .forEach((b) => (b.onclick = () => (out.textContent = b.getAttribute('aria-label'))));
        }
      }
      tabs.forEach((b, i) => (b.onclick = () => pick(i)));
      pick(0);
    }
    modes.forEach((b, i) => (b.onclick = () => build(i + 1)));
    build(equal ? 4 : 3);
  }
  add(
    'floating-tab',
    '自适应图文标签胶囊',
    'navigation',
    'widget/FloatingTabBar.kt#L84-L191',
    'FloatingTabBar',
    { 高度: '56dp', 最大宽度: '430dp', 最小单项: '120 / 86 / 64dp', 图标: '24dp', 文字: '10sp', 动画: '300ms' },
    '切换 1 至 4 个标签，再点不同图标，比较胶囊长度。',
    '独立控件按项目数量取最小单项宽度，左右边界同时按 (0.22, 0.25, 0, 1) 缓动到目标。预览标签等长，窄屏会压缩。',
    (el) => navigation(el, false),
  );
  add(
    'bottom-tabs',
    '等分底栏与按压缩放',
    'navigation',
    'widget/BottomTabLayout.kt#L790-L906',
    'BottomTabLayout',
    { 内缩: '4dp', 指示层移动: '300ms', 选中时按下: '95% · 250ms', 释放: '100% · 350ms' },
    '长按当前选项后松手，再点其他标签或更多。',
    '固定等宽模式下选中层使用 FastOutSlowIn。只有按住当前项会收缩。示例把溢出项简化为三个图标。',
    (el) => navigation(el, true),
  );
  add(
    'press',
    '圆形与胶囊按压高光',
    'motion',
    'widget/internal/OuiRecoilDrawable.kt#L15-L77',
    'OuiRecoilDrawable',
    { 按下: '100ms 线性', 释放: '350ms', 释放缓动: '0.17, 0.17, 0.67, 1' },
    '分别按住返回键与胶囊，松手观察高光淡去。',
    '按压高光从当前透明度变到目标强度，圆形区域取短边为上限。预览保留按钮大小。',
    (el) => {
      el.innerHTML =
        '<div>' + btn('返回', 'chevron-left') + btn('查看更多') + '</div><output>按住任意按钮</output>';
      el.querySelectorAll('button').forEach(
        (b) =>
          (b.onclick = () => (find(el, 'output').textContent = '已点按 · ' + b.getAttribute('aria-label'))),
      );
    },
  );
  add(
    'chrome',
    '浮动按钮外轮廓',
    'navigation',
    'widget/internal/OuiFloatingBgDrawable.kt#L13-L61',
    'OuiFloatingBgDrawable',
    { 直径限制: '48dp', 返回起距: '12dp', 投影高度: '8dp' },
    '调节可用高度，观察左侧正圆与右侧工具组。',
    '圆的直径受宽、高和目标尺寸共同限制。胶囊保持可用宽度，投影和背景沿用同一轮廓。',
    (el) => {
      el.innerHTML = `<div><span>${icon('chevron-left')}</span><span>${icon('search')}${icon('ellipsis-vertical')}</span></div><input type="range" min="28" max="64" value="48" aria-label="可用高度"><output></output>`;
      const r = find(el, 'input');
      r.oninput = () => {
        const n = Math.min(48, r.valueAsNumber);
        el.style.setProperty('--n9-size', n + 'px');
        r.style.setProperty('--value', ((r.valueAsNumber - 28) / 36) * 100 + '%');
        find(el, 'output').textContent = '可用 ' + r.value + 'dp · 实际 ' + n + 'dp';
      };
      r.oninput();
    },
  );
  const palette = {
    orange: ['#FFE65B17', '#FFE65B17'],
    surface_container_lowest: ['#FFFCFCFF', '#FF010102'],
    surface_container_highest: ['#FF848487', '#FF848487'],
    on_surface_container_lowest: ['#FF848487', '#FFA3A3A7'],
    outline_high: ['#FF848487', '#FFA3A3A7'],
    surface_container_higher: ['#FFA3A3A7', '#FF636368'],
    primary_bright: ['#FF387AFF', '#FF598FFF'],
    surface_fixed: ['#FF4D4D52', '#FF4D4D52'],
    background: ['#FFF3F3F5', '#FF010102'],
    red_bright: ['#FFD93E36', '#FFF56962'],
    primary_high: ['#FF2E65D4', '#FF598FFF'],
    orange_bright: ['#FFE65B17', '#FFF58249'],
    surface_variant: ['#FFE9E9EC', '#FF17171A'],
    on_surface_container_fixed_variant: ['#FF010102', '#FF010102'],
    background_variant: ['#FFFCFCFF', '#FF010102'],
    on_surface_container_high: ['#FF252528', '#FFE9E9EC'],
    surface_container_fixed_variant: ['#FF010102', '#FF010102'],
    red: ['#FFD93E36', '#FFD93E36'],
    on_surface_container_highest: ['#FF010102', '#FFFCFCFF'],
    surface: ['#FFFCFCFF', '#FF17171A'],
    surface_container_low: ['#FFF3F3F5', '#FF252528'],
    surface_bright: ['#FFFCFCFF', '#FF252528'],
    outline: ['#FFCCCCCE', '#FF636368'],
    surface_brightest: ['#FFFCFCFF', '#FF3A3A3D'],
    surface_container_high: ['#FFCCCCCE', '#FF4D4D52'],
    outline_highest: ['#FF252528', '#FFE9E9EC'],
    green: ['#FF11A85F', '#FF11A85F'],
    surface_container: ['#FFE4E4E7', '#FF3A3A3D'],
    tone_on_tone_high: ['#1A17171A', '#26FCFCFF'],
    primary: ['#FF387AFF', '#FF387AFF'],
    surface_fixed_variant: ['#FF010102', '#FF010102'],
    on_surface_container: ['#FF4D4D52', '#FFCCCCCE'],
    tone_on_tone: ['#0D17171A', '#1AFCFCFF'],
    surface_container_fixed: ['#FFFCFCFF', '#FFFCFCFF'],
    green_bright: ['#FF11A85F', '#FF5AE0A0'],
    outline_low: ['#FFE4E4E7', '#FF3A3A3D'],
    on_surface_container_fixed: ['#FFFCFCFF', '#FFFCFCFF'],
    on_surface_container_low: ['#FF636368', '#FFB7B7BB'],
  };
  add(
    'palette',
    '昼夜角色色板',
    'surfaces',
    'lib/src/main/res/values/oui_des_sys_tokens.xml#L4-L41',
    'oui_des_sys_*',
    { 角色数: String(Object.keys(palette).length), 基础色: '#FFF3F3F5 / #FF010102', 原生格式: 'AARRGGBB' },
    '选择颜色角色。点击亮色或暗色色块复制 Android 色值。',
    '浅色和夜间值分别取自 values 与 values-night。状态列表颜色未必套用这些角色。',
    (el) => {
      el.innerHTML = `<select aria-label="选择颜色角色">${Object.keys(palette)
        .map((n) => `<option>${n}</option>`)
        .join('')}</select><div></div>`;
      const field = find(el, 'select'),
        container = find(el, 'div');
      field.onchange = () => {
        container.innerHTML = palette[field.value]
          .map(
            (c, i) =>
              `<button type="button" aria-label="复制${c}"><span style="background:${'#' + c.slice(3) + c.slice(1, 3)}"></span>${i ? '深色' : '浅色'}<small>${c}</small></button>`,
          )
          .join('');
        container
          .querySelectorAll('button')
          .forEach((button, i) => (button.onclick = () => copyValue(palette[field.value][i])));
      };
      field.onchange();
    },
  );
  add(
    'radius',
    '六档圆角与投影',
    'surfaces',
    'lib/src/main/res/values/oui_des_radius_tokens.xml#L4-L9',
    'oui_des_radius_*',
    { 圆角: '8 / 12 / 18 / 22 / 26 / 999dp', 投影: '2 / 4 / 8dp' },
    '切换圆角档位，点击预览面切换投影强度。',
    '投影用 CSS 近似。999dp 在有限高度内呈现完整半圆端点。',
    (el) => {
      const radii = [8, 12, 18, 22, 26, 999];
      el.innerHTML =
        btn('切换投影') +
        '<div class="n9-tools">' +
        radii.map((n) => btn(n === 999 ? '全' : n)).join('') +
        '</div>';
      const box = find(el, 'button'),
        tabs = el.querySelectorAll('.n9-tools button');
      let radius = 26,
        level = 1;
      function render() {
        const h = [2, 4, 8][level];
        box.textContent = 'R ' + radius + ' · 投影 ' + h + 'dp';
        box.style.borderRadius = radius + 'px';
        box.style.boxShadow = '0 ' + h + 'px ' + h * 2 + 'px #0002';
        press(tabs, radii.indexOf(radius));
      }
      box.onclick = () => {
        level = (level + 1) % 3;
        render();
      };
      tabs.forEach(
        (b, i) =>
          (b.onclick = () => {
            radius = radii[i];
            render();
          }),
      );
      render();
    },
  );
  add(
    'button',
    '紧凑圆角按钮',
    'controls',
    'lib/src/main/res/values/oui_des_oneui9.xml#L31-L36',
    'oui_des_button_*',
    { 常规: '18dp', 小号: '16dp', 最小高度: '36dp', 文字: '15sp', 水平内距: '16dp' },
    '点按示例按钮切换尺寸。',
    '比较 One9 新增按钮资源，文字与填色使用示例主题。',
    (el) => {
      el.innerHTML = btn('常规 · 18dp');
      const b = find(el, 'button');
      b.onclick = () => {
        const small = b.classList.toggle('n9-small');
        b.textContent = small ? '小号 · 16dp' : '常规 · 18dp';
      };
    },
  );
  return list;
})();
