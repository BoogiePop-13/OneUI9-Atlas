// Local interaction studies for the navigation recipe and the cross-version token kit.
const navMore = [
  {
    id: 'nav-stack',
    name: '双层页面与返回手势',
    en: 'Push and predictive pop',
    category: 'motion',
    try: '点“显示设置”进入，向右拖动子页预览返回。松手可完成或取消，也可以点左上角返回。',
    note: 'NavHost 与 Navigation 3 使用同一组位移及遮暗曲线。旧页在黑底上降低不透明度，新页独立移入。网页按 360dp 窗口缩放，松手过半完成返回是预览规则，系统手势的提交由 Android 决定。',
    params: {
      进入: '450ms',
      返回: '400ms',
      遮暗: '150ms',
      底页偏移: '120dp',
      底页不透明度: '82%',
      进入曲线: '0.22, 0.5, 0, 1',
      返回曲线: '0.22, 0.25, 0, 1',
    },
    file: 'assets/OneUiMotion.kt#L15-L32',
    symbol: 'OneUiMotion',
    refs: ['nav-display', 'nav-host'],
    mount(el) {
      el.innerHTML = `<section><b>设置</b><button>${icon('sun')}显示设置${icon('chevron-right')}</button><span>亮度、深色模式和字号</span></section>
      <section inert><button aria-label="返回设置">${icon('chevron-left')}显示设置</button><strong>舒适护眼</strong><span>从左向右拖动，预览返回</span></section>`;
      const [parent, child] = el.children;
      const [forward, back] = el.querySelectorAll('button');
      let start;
      function slide(x) {
        child.style.transform = `translateX(${100 * x}%)`;
        parent.style.transform = `translateX(${((x - 1) * 100) / 3}%)`;
        parent.style.opacity = 0.82 + 0.18 * x;
      }
      function settle(open) {
        el.classList.remove('dragging');
        el.classList.toggle('opening', open);
        child.inert = !open;
        parent.inert = open;
        slide(open ? 0 : 1);
        (open ? back : forward).focus({ preventScroll: true });
      }
      forward.onclick = () => settle(true);
      back.onclick = () => settle(false);
      child.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
        start = e.clientX;
        el.classList.add('dragging');
        child.setPointerCapture(e.pointerId);
      };
      const delta = (e) => Math.max(0, Math.min(1, (e.clientX - start) / el.clientWidth));
      child.onpointermove = (e) => {
        if (start != null && e.isPrimary) slide(delta(e));
      };
      child.onpointerup = child.onpointercancel = (e) => {
        if (start == null || !e.isPrimary) return;
        const goBack = e.type === 'pointerup' && delta(e) > 0.5;
        start = null;
        settle(!goBack);
      };
    },
  },
];
const navProject = libraries.find((item) => item.repo === 'rustamsafarovrs/oneui-nav-transitions');
for (const [key, label, path] of [
  ['nav-display', 'Navigation 3 · NavDisplay', 'OneUiNavDisplay.kt'],
  ['nav-host', 'Navigation Compose · NavHost', 'OneUiNavHost.kt'],
]) {
  sources[key] = {
    name: label,
    type: '社区',
    url: `https://github.com/${navProject.repo}/blob/${navProject.revision}/assets/${path}`,
  };
}

const galaxyMore = (() => {
  const tabs = (el, values, apply) => {
    const controls = document.createElement('div');
    controls.className = 'ga-picks';
    el.append(controls);
    controls.innerHTML = values.map((label) => `<button>${label}</button>`).join('');
    const select = (i) => {
      Array.from(controls.children).forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      apply(i);
    };
    Array.from(controls.children).forEach((b, i) => (b.onclick = () => select(i)));
    select(0);
  };
  const system = {
    file: 'tokens/tokens.global.json',
    symbol: 'Kit Galaxy · Global',
    category: 'surfaces',
    note: 'Kit Galaxy 是跨版本的社区设计变量集。示例用浏览器绘制，数值沿用该项目。',
  };
  const options = [
    [
      'light',
      '浅色主题',
      'Light colors',
      [
        'FFFFFF',
        'F5F5F5',
        'EEEEEE',
        '1976D2',
        '1565C0',
        '0D47A1',
        'E3F2FD',
        '4CAF50',
        'FF9800',
        'F44336',
        '2196F3',
      ],
    ],
    [
      'dark',
      '深色主题',
      'Dark colors',
      [
        '000000',
        '121212',
        '1E1E1E',
        '42A5F5',
        '64B5F6',
        '90CAF9',
        '0D47A1',
        '66BB6A',
        'FFA726',
        'EF5350',
        '42A5F5',
      ],
    ],
  ];
  const colors = options.map(([key, name, en, hex]) => {
    const params = Object.fromEntries(
      ['主背景', '次背景', '第三层', '主按钮', '悬停', '按下', '禁用', '成功', '提醒', '错误', '信息'].map(
        (n, i) => [n, '#' + hex[i]],
      ),
    );
    return {
      ...system,
      params,
      id: 'galaxy-' + key,
      name,
      en,
      file: 'tokens/tokens.' + key + '.json',
      symbol: 'Kit Galaxy · ' + key,
      try: '点任意色块复制当前主题对应的颜色。浅色与深色色值独立展示。',
      mount(el) {
        el.innerHTML = `<div class="ga-colors">${Object.entries(params)
          .map(
            ([n, value]) =>
              `<button data-copy="${value}" title="${n} ${value}" aria-label="复制${n} ${value}"><i style="background:${value}"></i>${n}</button>`,
          )
          .join('')}</div>`;
      },
    };
  });
  return [
    ...colors,
    {
      ...system,
      id: 'galaxy-type',
      name: '字体与行高',
      en: 'Type scale',
      params: {
        字号: '12 / 14 / 16 / 18 / 20 / 24 / 30 / 36',
        字重: '400 / 500 / 600 / 700',
        行高: '1.25 / 1.5 / 1.75',
      },
      try: '拖动选择字号，再调整字重和行高。中文字体跟随浏览器。',
      mount(el) {
        const sizes = [12, 14, 16, 18, 20, 24, 30, 36];
        el.innerHTML =
          '<div class="ga-type">界面示例</div><label>字号<input aria-label="字号" type="range" min="0" max="7" value="4"><output></output></label>';
        const sample = el.firstElementChild,
          input = el.querySelector('input');
        input.oninput = () =>
          (sample.style.fontSize = el.querySelector('output').textContent = sizes[input.value] + 'px');
        input.oninput();
        tabs(el, ['400', '500', '600', '700'], (i) => (sample.style.fontWeight = 400 + i * 100));
        tabs(el, ['紧凑', '标准', '宽松'], (i) => (sample.style.lineHeight = 1.25 + 0.25 * i));
      },
    },
    {
      ...system,
      id: 'galaxy-shape',
      name: '间距和圆角',
      en: 'Spacing and corners',
      params: { 间距档位: '4 / 8 / 16 / 24 / 32 / 48', 圆角: '4 / 8 / 12 / 16 / 9999' },
      try: '切换圆角和留白，对照容器与内层内容的位置。',
      mount(el) {
        el.innerHTML = '<div class="ga-shape"><span>内容</span></div>';
        const block = el.firstElementChild;
        tabs(
          el,
          ['4', '8', '12', '16', '全圆'],
          (i) => (block.style.borderRadius = [4, 8, 12, 16, 9999][i] + 'px'),
        );
        tabs(
          el,
          ['4', '8', '16', '24', '32', '48'],
          (i) => (block.style.paddingInline = [4, 8, 16, 24, 32, 48][i] + 'px'),
        );
      },
    },
  ];
})();
