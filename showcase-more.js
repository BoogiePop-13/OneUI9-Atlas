// One UI 9 Showcase — isolated examples of the sample activity and its callbacks.
const showcaseMore = (() => {
  const xml = 'app/src/main/res/layout/activity_main.xml';
  const main = 'app/src/main/kotlin/com/example/oneui9app/MainActivity.kt';
  const q = (el, s) => el.querySelector(s);
  const row = (name, summary, checked) =>
    `<button type="button" role="switch" aria-checked="${checked}"><span>${name}<small>${summary}</small></span><i></i></button>`;
  const range = () =>
    '<div class="shc-line"><b>屏幕亮度</b><output>75%</output></div><input type="range" min="0" max="100" value="75" aria-label="预览亮度" style="--value:75%">';
  const intro =
    '<div class="shc-line"><i>One UI 9 · SESL</i><small>Android Jetpack</small></div><b>One UI 体验</b><small>SESL 9 的标题、快捷控件和底部导航。</small>';
  function tell(el, value, duration = 1600) {
    const popup = q(el, '.shc-note');
    clearTimeout(popup.timer);
    popup.textContent = value;
    popup.hidden = false;
    popup.timer = setTimeout(() => (popup.hidden = true), duration);
  }
  function toggle(b) {
    const enabled = b.getAttribute('aria-checked') === 'false';
    b.setAttribute('aria-checked', String(enabled));
    return enabled;
  }
  function bindRange(el) {
    const input = q(el, 'input');
    input.oninput = () => {
      const value = input.value + '%';
      input.style.setProperty('--value', value);
      q(el, 'output').textContent = value;
      const marker = q(el, '.shc-tick');
      if (marker)
        marker.textContent =
          input.valueAsNumber % 10 === 0 && q(el, '[role=switch]').getAttribute('aria-checked') === 'true'
            ? '● 触感刻度'
            : '';
    };
  }
  const note = '<output class="shc-note" hidden></output>';
  const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  return [
    {
      id: 'showcase-header',
      name: '标题折叠与介绍卡',
      en: 'Collapsing toolbar',
      category: 'navigation',
      symbol: 'CollapsingToolbarLayout',
      file: xml + '#L11-L119',
      try: '上下滚动卡片，或点标题在展开和紧凑两种位置间切换。',
      note: '示例工程把展开标题对齐下方中央，折叠后固定在工具栏左侧。网页按比例缩小，补充点击切换方便桌面操作。',
      params: { 展开高度: '220dp', 下边距: '28dp', 内容左右边距: '16dp', 卡片描边: '1dp' },
      mount(el) {
        el.classList.add('shc-fill');
        el.innerHTML = `<div class="shc-scroll shc-intro" tabindex="0" aria-label="示例内容"><div></div><section>${intro}</section><section><b>快捷控制</b><small>深色主题、触感和流畅动效</small></section><section><b>互动组件</b><small>亮度、弹窗和消息条</small></section></div><button type="button" class="shc-header" aria-expanded="true"><b>One UI 9</b><small>SESL AndroidX Showcase</small></button>`;
        const pane = q(el, '.shc-scroll'),
          head = q(el, 'button');
        pane.prepend(head);
        pane.onscroll = () => {
          const n = Math.min(1, Math.max(0, pane.scrollTop / 94));
          head.style.setProperty('--shc', n);
          head.setAttribute('aria-expanded', n < 0.5);
        };
        head.onclick = () => pane.scrollTo({ top: pane.scrollTop >= 47 ? 0 : 94, behavior: behavior() });
      },
    },
    {
      id: 'showcase-switches',
      name: '快捷控制分组',
      en: 'Quick controls',
      category: 'input',
      symbol: 'setupSwitches',
      file: main + '#L42-L75',
      try: '分别切换主题、触感和流畅动效。深色只改变本卡片。',
      note: '样例中触感和流畅动效默认开启。刷新率开关只显示状态消息。网页不触发振动、切换系统主题或更改屏幕刷新率。',
      params: { 标题: '16sp', 副标题: '13sp', 触感: '默认开启', 流畅动效: '默认开启' },
      mount(el) {
        const night = document.documentElement.dataset.theme === 'dark';
        el.classList.add('shc-fill');
        el.innerHTML = `<section class="shc-list">${row('深色主题', '切换日间与夜间模式', night)}${row('触感反馈', '点按时提供反馈', true)}${row('流畅动效', '自适应 120 Hz', true)}</section>${note}`;
        el.querySelectorAll('button').forEach(
          (b, i) =>
            (b.onclick = () => {
              const on = toggle(b);
              if (!i) el.dataset.night = String(on);
              else
                tell(
                  el,
                  i === 1
                    ? on
                      ? '已开启示例触感'
                      : '已关闭示例触感'
                    : on
                      ? '自适应 120 Hz · 示例'
                      : '标准 60 Hz · 示例',
                );
            }),
        );
      },
    },
    {
      id: 'showcase-brightness',
      name: '亮度与触感刻度',
      en: 'Brightness steps',
      category: 'controls',
      symbol: 'setupBrightnessSlider',
      file: main + '#L77-L89',
      try: '拖动或用方向键调到 70%、80% 等整十数值，再试试关闭触感。',
      note: '样例只在用户主动调节且读数为十的倍数时请求刻度触感。此处用文字标记代替硬件反馈，屏幕亮度保持不变。',
      params: { 范围: '0–100%', 初始值: '75%', 刻度反馈: '每 10%' },
      mount(el) {
        el.innerHTML = `<section>${range()}<div class="shc-tick" role="status"></div>${row('刻度反馈', '仅模拟触感提示', true)}</section>`;
        bindRange(el);
        q(el, 'button').onclick = (e) => {
          toggle(e.currentTarget);
          q(el, '.shc-tick').textContent = '';
        };
      },
    },
    {
      id: 'showcase-dialog',
      name: '三个操作的对话框',
      en: 'Alert dialog',
      category: 'overlay',
      symbol: 'setupDialogButton',
      file: main + '#L91-L117',
      try: '打开对话框，分别尝试仓库、取消与确认。',
      note: '仓库操作显示来源地址，确认会弹短消息，取消直接关闭。网页使用局部弹层模拟样例的 AlertDialog。',
      params: { 入口高度: '52dp', 入口圆角: '20dp', 操作数: '3' },
      mount(el) {
        el.innerHTML = `<section><button type="button" class="shc-button">显示 One UI 对话框</button></section><div class="shc-cover" hidden><section><b>One UI 9 对话框</b><small>使用 SESL 9 主题的对话框示例。</small><div><button type="button">仓库</button><button type="button">取消</button><button type="button">确认</button></div></section></div>${note}`;
        const open = q(el, 'button'),
          box = q(el, '.shc-cover');
        const close = () => {
          box.hidden = true;
          open.inert = false;
          open.focus({ preventScroll: true });
        };
        open.onclick = () => {
          q(el, '.shc-note').hidden = true;
          box.hidden = false;
          open.inert = true;
          q(box, 'button').focus({ preventScroll: true });
        };
        box.querySelectorAll('button').forEach(
          (b, i) =>
            (b.onclick = () => {
              close();
              if (i !== 1) tell(el, i ? '操作已确认' : 'github.com/jonrazta89/sesl-androidx', i ? 1500 : 3200);
            }),
        );
        box.onclick = (e) => {
          if (e.target === box) close();
        };
        box.onkeydown = (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
        };
      },
    },
    {
      id: 'showcase-snackbar',
      name: '可撤销的消息条',
      en: 'Snackbar action',
      category: 'overlay',
      symbol: 'setupSnackbarButton',
      file: main + '#L119-L131',
      try: '点显示消息条，在消息消失前点撤销。',
      note: '样例使用带撤销操作的短消息条，撤销后再显示轻提示。预览单独设置停留时长，便于操作。',
      params: { 入口高度: '52dp', 入口圆角: '20dp', 预览停留: '3 秒' },
      mount(el) {
        el.innerHTML = `<section><button type="button" class="shc-button shc-tonal">显示 One UI 消息条</button></section><div class="shc-snack" hidden>消息已触发<button type="button">撤销</button></div>${note}`;
        const open = q(el, 'button'),
          snack = q(el, '.shc-snack');
        let timer;
        open.onclick = () => {
          clearTimeout(timer);
          q(el, '.shc-note').hidden = true;
          snack.hidden = false;
          timer = setTimeout(() => {
            snack.hidden = true;
          }, 3000);
        };
        q(snack, 'button').onclick = () => {
          clearTimeout(timer);
          snack.hidden = true;
          tell(el, '操作已撤销');
          open.focus({ preventScroll: true });
        };
      },
    },
    {
      id: 'showcase-navigation',
      name: '同页定位底栏',
      en: 'Scroll navigation',
      category: 'navigation',
      symbol: 'setupBottomNavigation',
      file: main + '#L133-L169',
      try: '点首页、功能或设置，观察同一页的滚动位置。向下滚动查看组件版本。',
      note: '底栏切换时复用同一滚动容器。网页对齐对应内容块，保留已调节的开关和亮度。信息卡展示样例写入的版本字符串，未读取设备信息。',
      params: { 底栏: '64dp', 阴影: '8dp', 预留滚动空间: '80dp', 入口: '3 个' },
      mount(el) {
        el.classList.add('shc-fill');
        el.innerHTML = `<div class="shc-scroll shc-sections" tabindex="0" aria-label="快捷设置和示例信息"><section>${intro}</section><section>${row('深色主题', '仅限当前示例', document.documentElement.dataset.theme === 'dark')}</section><section>${range()}</section><section><b>样例组件信息</b><code>AppCompat · 1.8.0+1.0.38-sesl9+rev5<br>Material · 1.14.0+1.0.47-sesl9+rev0<br>Core · 1.19.0+1.0.29-sesl9+rev4</code></section></div>
        <div class="shc-nav">${['house', 'palette', 'settings'].map((glyph, i) => `<button type="button" aria-pressed="${!i}">${icon(glyph)}${['首页', '功能', '设置'][i]}</button>`).join('')}</div>`;
        const pane = q(el, '.shc-scroll'),
          blocks = pane.querySelectorAll('section'),
          tabs = el.querySelectorAll('.shc-nav button');
        tabs.forEach(
          (b, i) =>
            (b.onclick = () => {
              tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab === b));
              pane.scrollTo({ top: blocks[[0, 2, 1][i]].offsetTop - 10, behavior: behavior() });
            }),
        );
        q(pane, 'button').onclick = (e) => (el.dataset.night = String(toggle(e.currentTarget)));
        bindRange(el);
      },
    },
  ];
})();
