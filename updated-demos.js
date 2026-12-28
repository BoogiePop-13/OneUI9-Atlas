// Compose examples from the pinned One UI Design Updated revision in libraries.js.
const updatedDemos = (() => {
  const file = (name, lines) =>
    `oneui-compose/src/main/kotlin/dev/oneuiproject/oneui/compose/components/OneUi${name}.kt#L${lines}`;
  const pressed = (buttons, target) =>
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === target));
  const tools = (labels) =>
    `<div class="u95-tools">${labels
      .map((label) => `<button type="button" class="no-recoil">${label}</button>`)
      .join('')}</div>`;

  function header(el) {
    const rows = [
      ['folder', '最近使用', '12', '#f0a831'],
      ['image', '图片', '308', '#f16c82'],
      ['circle-play', '视频', '47', '#8a6fee'],
      ['music-2', '音频', '68', '#1bb39f'],
      ['download', '下载', '29', '#4d96ef'],
      ['cloud', '云端文件', '115', '#69abd9'],
      ['trash-2', '回收站', '3', '#818897'],
    ];
    el.innerHTML = `<div class="u95-window">
      <div class="u95-scroll" tabindex="0" aria-label="拖动文件列表，向下拉开单手标题">
        <div class="u95-title">我的文件</div>
        <div class="u95-files">${rows
          .map(
            ([symbol, text, n, bg]) =>
              `<div><i style="background:${bg}">${icon(symbol)}</i>${text}<span>${n}</span></div>`,
          )
          .join('')}</div>
      </div>
      <b class="u95-mini" aria-hidden="true">我的文件</b>
    </div>${tools(['常规', '单手', '悬浮'])}`;
    const scroll = el.querySelector('.u95-scroll');
    const scene = el.querySelector('.u95-window');
    const modes = el.querySelectorAll('button');
    let pull = 0,
      offset = 0,
      drag;
    let speed = 0,
      frame = 0,
      time;
    const dp = () => parseFloat(getComputedStyle(scene).getPropertyValue('--u95-dp'));
    function paint() {
      const p = Math.min(1, Math.max(0, offset / 112));
      const y = scroll.scrollTop / dp();
      scene.style.setProperty('--u95-p', p);
      scene.style.setProperty('--u95-opacity', Math.max(0, 1 - (y / 76) * 1.15));
      scene.classList.toggle('u95-centered', p > 0.35);
      scene.classList.toggle('u95-scrolled', y > 0);
      scene.classList.toggle('u95-collapsed', y > 76 * 0.55);
      scene.classList.toggle('u95-more', scroll.scrollTop + scroll.clientHeight < scroll.scrollHeight - 1);
      pressed(modes, y > 76 * 0.55 ? 2 : pull >= 44 ? 1 : 0);
    }
    // Match the source spring in dp, splitting long frame intervals for stability.
    function tick(now) {
      frame = 0;
      if (!el.isConnected) return;
      let dt = Math.max(0, Math.min(0.05, (now - time) / 1000));
      time = now;
      while (dt > 0) {
        const step = Math.min(1 / 240, dt);
        speed += (380 * (pull - offset) - 2 * 0.82 * Math.sqrt(380) * speed) * step;
        offset += speed * step;
        dt -= step;
      }
      if (Math.abs(pull - offset) < 0.02 && Math.abs(speed) < 0.1) {
        offset = pull;
        speed = 0;
      } else frame = requestAnimationFrame(tick);
      paint();
    }
    function target(value) {
      pull = Math.min(112, Math.max(0, value));
      if (reducedMotion.matches) {
        cancelAnimationFrame(frame);
        frame = speed = 0;
        offset = pull;
      } else if (!frame && offset !== pull) {
        time = performance.now();
        frame = requestAnimationFrame(tick);
      }
      paint();
    }
    const latch = 112 * 0.85;
    modes.forEach(
      (b, i) =>
        (b.onclick = () => {
          scroll.scrollTop = i === 2 ? 95 * dp() : 0;
          target(i === 1 ? latch : 0);
        }),
    );
    scroll.onscroll = () => {
      if (scroll.scrollTop > 0 && pull) target(0);
      else paint();
    };
    scroll.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      scroll.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, y: e.clientY, latched: pull === latch };
    };
    scroll.onpointermove = (e) => {
      if (drag?.id !== e.pointerId) return;
      const dy = e.clientY - drag.y;
      drag.y = e.clientY;
      const scale = dp();
      if (dy > 0) {
        drag.latched = false;
        const toTop = Math.min(dy, scroll.scrollTop);
        scroll.scrollTop -= toTop;
        if (dy > toTop) target(pull + ((dy - toTop) * 0.55) / scale);
      } else if (dy < 0) {
        // Upward movement releases a latched title immediately. During
        // an unfinished pull, first consume just the outstanding offset.
        const shrink = drag.latched ? 0 : Math.min(-dy, pull * scale);
        target(drag.latched ? 0 : pull - shrink / scale);
        drag.latched = false;
        scroll.scrollTop += -dy - shrink;
      }
    };
    scroll.onlostpointercapture = (e) => {
      if (drag?.id !== e.pointerId) return;
      drag = null;
      target(pull >= 44 ? latch : 0);
    };
    paint();
    // A dialog may still be closed during mounting.
    requestAnimationFrame(() => {
      if (el.isConnected) paint();
    });
  }

  function buttons(el) {
    const styles = ['主色', '中性', '半透明', '描边', '透明', '彩色文字'];
    el.innerHTML = `<button class="u95-example no-recoil" type="button" data-kind="0" aria-pressed="false">${icon('play')}播放</button>
      <div class="u95-options"><select aria-label="按钮样式">${styles.map((name, i) => `<option value="${i}">${name}</option>`).join('')}</select>
      <label><input type="checkbox">禁用</label></div>`;
    const button = el.querySelector('button');
    el.querySelector('select').onchange = (e) => (button.dataset.kind = e.target.value);
    el.querySelector('input').onchange = (e) => (button.disabled = e.target.checked);
    button.onclick = () => {
      const playing = button.getAttribute('aria-pressed') === 'false';
      button.setAttribute('aria-pressed', playing);
      button.innerHTML = playing ? icon('pause') + '暂停' : icon('play') + '播放';
    };
  }

  function navigation(el) {
    const items = [
      ['house', '首页', '为你推荐'],
      ['image', '相册', '旅行相册'],
      ['heart', '收藏', '我的收藏'],
      ['cloud', '云端', '云端照片'],
    ];
    el.innerHTML = `<output></output><div class="u95-nav" role="group" aria-label="照片导航">${items.map(([name, label]) => `<button type="button" class="no-recoil">${icon(name)}${label}</button>`).join('')}</div>`;
    const tabs = el.querySelectorAll('button');
    function select(i) {
      pressed(tabs, i);
      el.querySelector('output').textContent = items[i][2];
      el.dataset.tab = i;
    }
    tabs.forEach((b, i) => (b.onclick = () => select(i)));
    select(0);
  }

  function chart(el) {
    const values = [42, 68, 54, 91, 77, 104, 88];
    const labels = Array.from('一二三四五六日');
    const max = Math.max(...values);
    const points = values.map((n, i) => `${i * 2 + 1},${(1 - n / max) * 100}`).join(' ');
    el.innerHTML = `<div class="u95-summary"><strong>本周活动</strong><output></output></div>
      <div class="u95-plot">
        <svg viewBox="0 0 14 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>
        ${values.map((value, i) => `<button type="button" class="no-recoil" style="--n:${value / max}" aria-label="周${labels[i]}，${value} 分钟"><i></i><span>${labels[i]}</span></button>`).join('')}
      </div>`;
    const area = values.map((n, i) => `${((i + 0.5) / 7) * 100}% ${(1 - n / max) * 100}%`);
    el.querySelector('.u95-plot').style.setProperty(
      '--u95-area',
      `polygon(${100 / 14}% 100%,${area.join(',')},${1300 / 14}% 100%)`,
    );
    const bars = el.querySelectorAll('button');
    let selected = -1;
    const display = () => {
      pressed(bars, selected);
      el.querySelector('output').textContent =
        (selected < 0
          ? `共 ${values.reduce((a, b) => a + b)}`
          : `周${labels[selected]} · ${values[selected]}`) + ' 分钟';
    };
    bars.forEach(
      (b, i) =>
        (b.onclick = () => {
          selected = selected === i ? -1 : i;
          display();
        }),
    );
    display();
  }

  function reveal(el) {
    el.innerHTML = `<strong aria-label="你好，One UI 9.5">${Array.from('你好，One UI 9.5', (c) => (c === ' ' ? ' ' : `<span aria-hidden="true">${c}</span>`)).join('')}</strong>
      ${tools(['标准播放', '流式播放'])}`;
    const glyphs = el.querySelectorAll('strong span');
    const modes = el.querySelectorAll('button');
    function play(stream) {
      pressed(modes, Number(stream));
      const speed = parseFloat(getComputedStyle(el).getPropertyValue('--speed')) || 1;
      const slide = stream ? Math.min(el.clientWidth * 0.1, 36) : Math.min(el.clientWidth * 0.16, 80);
      glyphs.forEach((g, i) => {
        g.getAnimations().forEach((anim) => anim.cancel());
        if (reducedMotion.matches) return;
        const delay = i * (stream ? 16 : 32) * speed;
        g.animate([{ opacity: 0 }, { opacity: 1 }], {
          delay,
          duration: 320 * speed,
          easing: 'cubic-bezier(.333,0,.667,1)',
          fill: 'backwards',
        });
        g.animate(
          [
            { transform: `translateX(${slide}px)`, filter: `blur(${stream ? 16 : 25}px)` },
            { transform: 'translateX(0)', filter: 'blur(0)' },
          ],
          {
            delay,
            duration: (stream ? 480 : 520) * speed,
            easing: 'cubic-bezier(.22,.25,0,1)',
            fill: 'backwards',
          },
        );
      });
    }
    modes.forEach((b, i) => (b.onclick = () => play(Boolean(i))));
    pressed(modes, 0);
    if (el.closest('dialog'))
      requestAnimationFrame(() => {
        if (el.isConnected) play(false);
      });
  }

  function tips(el) {
    el.innerHTML = `<div class="u95-tip">
        <button class="no-recoil u95-dismiss" type="button" aria-label="关闭提示">${icon('x')}</button>
        <strong>试试不同配色</strong>
        <div>切换强调色，看看图标和按钮的变化。</div>
        <button class="no-recoil u95-action" type="button" aria-pressed="false">查看方法</button>
      </div>
      <div class="u95-restore" hidden>提示已关闭<button type="button">恢复提示</button></div>`;
    const card = el.querySelector('.u95-tip');
    const restore = el.querySelector('.u95-restore');
    const action = el.querySelector('.u95-action');
    const dismiss = el.querySelector('.u95-dismiss');
    function showSteps(open) {
      action.setAttribute('aria-pressed', open);
      action.textContent = open ? '返回提示' : '查看方法';
      card.querySelector('div').textContent = open
        ? '在组件总览中点选彩色圆点，再切到深色模式对照。'
        : '切换强调色，看看图标和按钮的变化。';
    }
    action.onclick = () => showSteps(action.getAttribute('aria-pressed') === 'false');
    dismiss.onclick = () => {
      card.hidden = true;
      restore.hidden = false;
      restore.querySelector('button').focus({ preventScroll: true });
    };
    restore.querySelector('button').onclick = () => {
      card.hidden = false;
      restore.hidden = true;
      showSteps(false);
      action.focus({ preventScroll: true });
    };
  }

  function chips(el) {
    const names = ['人像', '风景', '夜景'];
    const selected = new Set([0]);
    el.innerHTML = `<div class="u95-options"><strong>照片分类</strong>
      <label><input type="checkbox">多选</label></div>
      <div class="u95-chips">${names.map((n) => `<button class="no-recoil" type="button">${n}</button>`).join('')}</div>
      <output></output>`;
    const multi = el.querySelector('input');
    const chips = el.querySelectorAll('button');
    function refresh() {
      chips.forEach((b, i) => b.setAttribute('aria-pressed', selected.has(i)));
      el.querySelector('output').textContent = selected.size
        ? '已选 · ' + [...selected].map((i) => names[i]).join('、')
        : '未选择分类';
    }
    multi.onchange = () => {
      if (!multi.checked) {
        const first = [...selected][0] ?? 0;
        selected.clear();
        selected.add(first);
      }
      refresh();
    };
    chips.forEach(
      (b, i) =>
        (b.onclick = () => {
          if (!multi.checked) selected.clear();
          if (selected.has(i)) selected.delete(i);
          else selected.add(i);
          refresh();
        }),
    );
    refresh();
  }

  function sheet(el) {
    const choices = [
      ['list', '列表'],
      ['layout-grid', '网格'],
      ['image', '封面'],
    ];
    el.innerHTML = `<button class="u95-opener no-recoil" type="button" aria-expanded="true"></button>
      <div class="u95-overlay">
        <button class="u95-scrim no-recoil" aria-label="关闭底部面板" type="button"></button>
        <div class="u95-sheet" role="group" aria-label="更改视图">
          <strong>视图模式</strong>
          <div>${choices.map(([symbol, label]) => `<button class="no-recoil" type="button">${icon(symbol)}${label}</button>`).join('')}</div>
        </div>
      </div>`;
    const opener = el.querySelector('.u95-opener');
    const overlay = el.querySelector('.u95-overlay');
    const modes = overlay.querySelectorAll('.u95-sheet button');
    function select(i) {
      pressed(modes, i);
      opener.innerHTML = icon(choices[i][0]) + choices[i][1] + ' · 更改视图';
    }
    function show(visible) {
      opener.setAttribute('aria-expanded', visible);
      opener.inert = visible;
      overlay.hidden = !visible;
      (visible ? overlay.querySelector('[aria-pressed="true"]') : opener).focus({ preventScroll: true });
    }
    opener.onclick = () => show(true);
    overlay.querySelector('.u95-scrim').onclick = () => show(false);
    overlay.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        show(false);
      }
    };
    modes.forEach(
      (b, i) =>
        (b.onclick = () => {
          select(i);
          show(false);
        }),
    );
    select(1);
    opener.inert = true;
  }

  return [
    {
      id: 'updated-header',
      topic: 'header',
      name: '单手下拉标题',
      en: 'Collapsing scaffold',
      category: 'navigation',
      try: '在列表顶部下拉，标题居中后再多拖一点，松手保持展开。向上推即可收起，也能点下方切换状态。',
      note: '顶端下拉距离按 55% 计入额外高度，超过 35% 时标题居中。松手时达到 44dp 便停到 95.2dp。列表上移越过折叠范围的 55% 时，左上角显示标题药丸。预览按比例缩放，省略系统栏和惯性滚动。',
      params: {
        基础高度: '88dp',
        最大增高: '112dp',
        下拉系数: '0.55',
        锁定阈值: '44dp',
        锁定高度: '95.2dp',
        折叠范围: '76dp',
        标题字号: '32–42sp',
        弹簧刚度: '380',
        阻尼比: '0.82',
      },
      file: file('CollapsingScaffold', '198-L435'),
      symbol: 'OneUiCollapsingScaffold',
      mount: header,
    },
    {
      id: 'updated-nav',
      topic: 'navigation',
      name: '悬浮导航选中态',
      en: 'Floating navigation',
      category: 'navigation',
      try: '点底部不同标签，观察图标、选中底色和照片取景的变化。再切到深色模式对照。',
      note: '选中底色按每个按钮向内收 4dp，选中时同步替换图标。预览用本地图标、背景模糊和涟漪模拟 Activity 的悬浮层，照片取景是演示数据。',
      params: {
        内缩: '4dp',
        浅色选中底: '#14000000',
        深色选中底: '#24FFFFFF',
        边缘高光: '1dp',
        横向位移: '关闭',
      },
      file: file('NavigationAndChrome', '95-L279'),
      symbol: 'setOneUiFloatingContent',
      mount: navigation,
    },
    {
      id: 'updated-button',
      topic: 'button',
      name: '六种按钮样式',
      en: 'Compose buttons',
      category: 'controls',
      try: '从下拉菜单选择样式，点击播放或暂停，再勾选禁用对照透明度。',
      note: '主色、中性和半透明按钮带渐变描边。其余三种使用描边、透明底或彩色文字。预览只切换播放状态，不播放音频。',
      params: {
        最小高度: '48dp',
        圆角: '26dp',
        水平内边距: '20dp',
        垂直内边距: '12dp',
        图文间隔: '8dp',
        禁用透明度: '40%',
      },
      file: file('Buttons', '52-L148'),
      symbol: 'OneUiButton',
      mount: buttons,
    },
    {
      id: 'updated-chip',
      topic: 'chips',
      name: '筛选标签组',
      en: 'Filter chips',
      category: 'input',
      try: '点标签切换分类。勾选多选后，试试同时选中两项，再取消其中一项。',
      note: '示例应用使用单选分组。这里增加多选演示，选中项同时改变底色、描边和字重。切回单选时保留第一项选择。',
      params: { 最小高度: '36dp', 水平内边距: '16dp', 垂直内边距: '8dp', 描边: '1dp', 标签间距: '8dp' },
      file: file('Buttons', '261-L300'),
      symbol: 'OneUiChip',
      mount: chips,
    },
    {
      id: 'updated-chart',
      topic: null,
      name: '柱线组合图',
      en: 'Metric chart',
      category: 'surfaces',
      try: '点某一天查看分钟数，再点同一天取消选中。也可以用 Tab 和空格选择。',
      note: '柱形、渐变面积和折线共享同一组数值。选中后，其他柱形降到 45% 不透明度。数值沿用示例工程，活动分钟数是演示语境。预览压缩了图表高度。',
      params: {
        默认高度: '152dp',
        柱宽上限: '24dp',
        柱宽占比: '44%',
        选中圆半径: '5dp',
        描边: '2dp',
        网格线: '3 条',
      },
      file: file('MetricChart', '43-L181'),
      symbol: 'OneUiMetricChart',
      mount: chart,
    },
    {
      id: 'updated-reveal',
      topic: null,
      name: '逐字模糊显现',
      en: 'Blur reveal',
      category: 'motion',
      try: '分别点标准播放和流式播放，对比每个字从模糊到清晰的节奏。可以重复播放。',
      note: '透明度和横移使用两条独立曲线，空格不占用延迟。网页按固定文本演示两组时序，模糊半径缩为源码数值的四分之一。系统开启减少动态效果时直接显示文字。',
      params: {
        逐字延迟: '32 / 16ms',
        淡入时长: '320ms',
        位移时长: '520 / 480ms',
        起始偏移: '16% / 10%',
        原始模糊半径: '100 / 64px',
      },
      file: file('BlurRevealView', '513-L569'),
      symbol: 'OneUiBlurRevealView',
      mount: reveal,
    },
    {
      id: 'updated-tips',
      topic: 'banner',
      name: '图文提示卡',
      en: 'Tips card',
      category: 'surfaces',
      try: '点查看方法切换卡内说明，用右上角的关闭按钮移除提示，再点恢复提示。',
      note: '提示卡的标题、说明和文字按钮左对齐，右上方独立提供关闭操作。示例中的内容切换与恢复只作用于这张卡片。',
      params: { 卡片圆角: '22dp', 内边距: '16dp', 标题说明间距: '4dp', 操作前间距: '8dp', 关闭热区: '48dp' },
      file: file('Surfaces', '312-L353'),
      symbol: 'OneUiTipsCard',
      mount: tips,
    },
    {
      id: 'updated-sheet',
      topic: 'sheet',
      name: '底部视图面板',
      en: 'Bottom sheet',
      category: 'overlay',
      try: '选择视图后面板会收起。点更改视图再次打开，点击面板外的遮罩也可关闭。',
      note: '面板贴合预览底边，只有上方两个圆角。顶部短条是视觉提示。源码支持点击遮罩关闭，未定义拖拽收起。网页省略系统手势区。',
      params: {
        顶部圆角: '28dp',
        遮罩不透明度: '45%',
        短条: '36 × 4dp',
        顶部内边距: '12dp',
        短条后间距: '16dp',
        底部内边距: '24dp',
      },
      file: file('NavigationAndChrome', '551-L599'),
      symbol: 'OneUiBottomSheet',
      mount: sheet,
    },
  ];
})();
