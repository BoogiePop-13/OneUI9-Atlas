// The component path is relative to the pinned OneCompose revision in libraries.js.
const comMore = (() => {
  const entries = [];
  function add(id, name, en, category, file, symbol, params, hint, note, mount) {
    entries.push({
      id: 'com-' + id,
      name,
      en,
      category,
      symbol,
      params,
      try: hint,
      note,
      file: 'onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/' + file + '.kt',
      ...(mount ? { mount } : { native: true }),
    });
  }
  const key = (label, cls = '', value = label) =>
    `<button class="no-recoil ${cls}" type="button" aria-label="${label}">${value}</button>`;
  const card = (html) => `<div class="oc-box">${html}</div>`;
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const list = (el, sel) => [...el.querySelectorAll(sel)];
  const names = [
    '相机',
    '截图',
    '最近使用',
    '下载',
    '收藏',
    '录音',
    '铃声',
    '视频',
    '旅行',
    '壁纸',
    '私人相册',
    '回收站',
  ];
  const rows = () =>
    names
      .map(
        (text, i) =>
          `<div class="oc-row">${icon(['image', 'folder', 'music-2'][i % 3])}${text}<small>${i * 9 + 7}</small></div>`,
      )
      .join('');
  const range = (label, value = 60) =>
    `<input class="oc-range" type="range" min="0" max="100" value="${value}" aria-label="${label}">`;
  function segments(el, labels, callback, at = 0) {
    const controls = document.createElement('div');
    controls.className = 'oc-segments';
    controls.innerHTML = labels.map((label) => key(label)).join('');
    el.append(controls);
    const buttons = list(controls, 'button');
    function show(index) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
      callback(index);
    }
    buttons.forEach((b, i) => (b.onclick = () => show(i)));
    show(at);
    return show;
  }
  const toggle = (label, on) =>
    `<button type="button" role="switch" class="oc-toggle" aria-checked="${on}" aria-label="${label}"><i></i></button>`;
  function bindSwitch(b, callback) {
    b.onclick = () => {
      const on = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', on);
      callback?.(on);
    };
  }
  function radio(el, index, onSelect) {
    const options = list(el, '.oc-radio');
    options.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index);
      button.onclick = () => {
        options.forEach((other) => other.setAttribute('aria-pressed', button === other));
        onSelect?.(i);
      };
    });
  }
  function seek(input, view) {
    input.oninput = () => {
      const n = +input.value;
      input.style.setProperty('--fill', n + '%');
      view(n);
    };
    input.oninput();
  }
  add(
    'switch',
    '按住拉伸的开关',
    'Slim switch',
    'controls',
    'control/OneSwitch',
    'OneSwitch',
    {
      轨道: '33 × 20dp',
      滑块直径: '16dp',
      按住宽度: '114%',
      拉伸: '100ms',
      换色: '150ms',
      弹簧阻尼比: '0.78',
      刚度: '550',
    },
    '按住右侧开关再松开，观察滑块形状和移动。下方可以关闭拉伸反馈。',
    '轨道取自 OneDimens，按压改变滑块宽度，整行保持原位。网页用采样曲线近似弹簧。',
    (el) => {
      el.innerHTML = card(`<div class="oc-row">通知${toggle('通知', true)}</div>`);
      bindSwitch(el.querySelector('button'));
      segments(el, ['按压拉伸', '仅切换'], (i) => el.classList.toggle('oc-static', !!i));
    },
  );
  add(
    'buttons',
    '药丸按钮与圆形按钮',
    'Button styles',
    'controls',
    'control/OneButton',
    'OnePrimaryButton / OneTonalButton / OneOutlinedButton / OneTextButton / OneDestructiveButton / OneCircleButton',
    {
      标准高度: '46dp',
      小号高度: '36dp',
      普通按压: '96%',
      圆形直径: '92dp',
      圆形按压: '94%',
      按下时长: '100ms',
    },
    '选择按钮样式，点击播放和暂停，再试试小号及禁用状态。',
    '主色、中性和描边支持小号，圆形按钮和文字按钮有独立尺寸。破坏性操作仅切换演示状态。',
    (el) => {
      el.innerHTML = `<div class="oc-pick"><select aria-label="按钮风格">${['主色', '中性', '描边', '文字', '危险操作', '危险文字', '圆形'].map((s) => '<option>' + s + '</option>').join('')}</select>${key('播放', 'oc-press')}</div>`;
      const b = el.querySelector('button'),
        select = el.querySelector('select');
      let playing = false;
      function update() {
        const i = select.selectedIndex,
          del = i === 4 || i === 5;
        const text = del ? (playing ? '恢复' : '删除') : playing ? '暂停' : '播放';
        b.dataset.variant = i;
        b.setAttribute('aria-label', text);
        b.innerHTML = i === 6 ? icon(playing ? 'pause' : 'play') : text;
      }
      select.onchange = () => {
        playing = false;
        update();
      };
      b.onclick = () => {
        playing = !playing;
        update();
      };
      update();
      segments(el, ['标准', '小号', '禁用'], (i) => {
        b.disabled = i === 2;
        b.classList.toggle('oc-small', i === 1);
      });
    },
  );
  add(
    'radio',
    '弹簧单选圆点',
    'Radio button',
    'input',
    'control/OneRadioButton',
    'OneRadioButton / OneSettingsRadioItem',
    { 外径: '20dp', 触控尺寸: '40dp', 圆点直径: '10.8dp', 描边: '1.7 → 2.1dp', 阻尼比: '0.66' },
    '点整行更改排序方向，观察选中圆点的回弹。',
    '选中时内圆半径增加至控件直径的 27%，同时加粗外圈。',
    (el) => {
      el.innerHTML = card(['按日期', '按名称', '按大小'].map((l) => key(l, 'oc-radio oc-row')).join(''));
      radio(el, 0);
    },
  );
  add(
    'slider',
    '平衡与警示滑杆',
    'Detent slider',
    'controls',
    'control/OneSlider',
    'OneSlider',
    { 轨道高度: '14dp', 环形滑块: '19dp', 吸附半径: '2.5%', 热区高度: '36dp', 演示警戒线: '80%' },
    '在中心附近慢拖，试试分档和大音量警示。',
    '平衡模式从中间填充并吸附零点。警示模式超过示例阈值才变色。网页省略震动。',
    (el) => {
      el.innerHTML = card(
        `<div class="oc-row"><b></b><output></output></div><div class="oc-pad">${range('滑杆数值', 65)}</div>`,
      );
      const input = el.querySelector('input'),
        labels = ['声道平衡', '音量警示', '六档强度'];
      segments(el, ['平衡', '警示', '分档'], (i) => {
        el.querySelector('b').textContent = labels[i];
        input.step = i === 2 ? 20 : 1;
        input.classList.toggle('oc-mid', !i);
        seek(input, (n) => {
          if (!i && Math.abs(n - 50) <= 2 && !input.matches(':focus-visible')) {
            input.value = n = 50;
            input.style.setProperty('--fill', '50%');
          }
          input.classList.toggle('oc-warn', i === 1 && n > 80);
          el.querySelector('output').textContent =
            i === 0
              ? n === 50
                ? '居中'
                : (n < 50 ? '左 ' : '右 ') + Math.abs(n - 50) * 2
              : i === 1
                ? n + '%'
                : n / 20 + 1 + ' / 6';
        });
      });
    },
  );
  add(
    'progress',
    '环形和线性进度',
    'Determinate indicators',
    'controls',
    'control/OneIndicators',
    'OneLinearProgressIndicator / OneCircularProgressIndicator',
    { 线性高度: '6dp', 环形外径: '36dp', 环宽: '3.5dp', 起点: '−90°' },
    '拖动滑杆，比较环形与直线两种确定进度。',
    '进度同时限制在 0 至 100% 之间。圆弧从十二点方向顺时针延伸。',
    (el) => {
      el.innerHTML = card(
        `<div class="oc-row"><svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke-width="3.5"><circle cx="18" cy="18" r="16" stroke="var(--track)"/><circle cx="18" cy="18" r="16" stroke="var(--accent)" pathLength="100" stroke-linecap="round" transform="rotate(-90 18 18)"/></svg><div class="oc-line"></div><output></output></div><div class="oc-pad">${range('下载进度')}</div>`,
      );
      seek(el.querySelector('input'), (n) => {
        const circle = el.querySelector('circle:last-child');
        circle.setAttribute('stroke-dasharray', n + ' 100');
        circle.style.opacity = n ? 1 : 0;
        el.querySelector('.oc-line').style.setProperty('--fill', n + '%');
        el.querySelector('output').textContent = n + '%';
      });
    },
  );
  add(
    'search',
    '浮动搜索与输入栏',
    'Search bar & quick add',
    'input',
    'control/OneSearchBar',
    'OneFloatingSearchPill / OneSearchBar',
    { 触发区: '244 × 54dp', 搜索框高度: '52dp', 前置图标: '22dp', 清除热区: '36dp' },
    '点击搜索或快速添加，在上方输入，按回车提交。',
    '触发胶囊和文本输入框是两种组件。这里用同一组临时数据演示筛选和添加，关闭详情后清空。',
    (el) => {
      const data = ['周末旅行', '相机照片', '旅行日记'];
      el.innerHTML = `<div class="oc-find">${icon('search')}<input aria-label="相册名称" placeholder="搜索相册">${key('退出', '', icon('x'))}</div><output class="oc-results"></output><div class="oc-trigger">${key('搜索相册', '', icon('search') + '搜索相册')}${key('快速添加', '', icon('plus'))}</div>`;
      const field = el.querySelector('.oc-find'),
        trigger = el.querySelector('.oc-trigger'),
        input = field.querySelector('input'),
        out = el.querySelector('output');
      let adding = false;
      function preview() {
        const matches = data.filter((t) => adding || t.includes(input.value.trim()));
        out.textContent = matches.slice(0, 3).join(' · ') || '没有匹配的相册';
      }
      function close() {
        field.hidden = true;
        trigger.hidden = false;
        input.value = '';
        preview();
      }
      list(trigger, 'button').forEach(
        (b, i) =>
          (b.onclick = () => {
            adding = Boolean(i);
            input.placeholder = i ? '填写名称，回车添加' : '搜索相册';
            field.hidden = false;
            trigger.hidden = true;
            input.focus({ preventScroll: true });
          }),
      );
      field.querySelector('button').onclick = close;
      input.oninput = preview;
      input.onkeydown = (e) => {
        if (e.isComposing) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
        if (e.key === 'Enter') {
          if (adding && input.value.trim()) {
            data.unshift(input.value.trim());
            close();
          } else input.blur();
        }
      };
      close();
    },
  );
  add(
    'text',
    '下划线输入框',
    'Underline text field',
    'input',
    'control/OneSearchBar',
    'OneTextField',
    { 常态线宽: '1dp', 聚焦或错误: '1.8dp', 垂直内距: '8dp' },
    '点名称输入框，清空或输入超过 8 个字，再更正。',
    '聚焦和错误状态会加粗下划线，错误文字和下划线一起变色。长度上限仅用于演示。',
    (el) => {
      el.innerHTML = card(
        `<label class="oc-label">闹钟名称<input value="晨间运动" placeholder="填写名称"><small role="status"></small></label>`,
      );
      const input = el.querySelector('input');
      input.oninput = () => {
        const n = Array.from(input.value.trim()).length;
        input.setAttribute('aria-invalid', !n || n > 8);
        el.querySelector('small').textContent = !n ? '名称不能为空' : n > 8 ? '名称过长' : n + ' / 8';
      };
      input.oninput();
    },
  );
  add(
    'header',
    '可切换吸顶的大标题',
    'Collapsing scaffold',
    'navigation',
    'scaffold/OneScaffold',
    'OneScaffold / OneSettingsScreen',
    {
      展开: '268dp',
      紧凑: '60dp',
      大标题淡出: '0–55%',
      小标题出现: '50–100%',
      小标题消退: '2–16dp',
      悬浮完成: '26dp',
    },
    '滚动文件列表或点标题折叠。点右上图钉按钮切换悬浮和固定，再点返回键回顶。',
    '按可用宽度缩小预览，标题区从 268dp 收到 60dp。悬浮模式继续滚动时，小标题淡出，按钮背景逐步显现。',
    (el) => {
      el.innerHTML = `<div class="oc-pages" tabindex="0" aria-label="文件列表"><button type="button" class="oc-hero no-recoil">我的文件</button>${card(rows())}</div>
      <div class="oc-top">${key('回到顶部', '', icon('chevron-left'))}${key('切换标题', 'oc-short', '我的文件')}${key('固定顶部栏', '', icon('lock'))}</div>`;
      const box = el.querySelector('.oc-pages'),
        title = el.querySelector('.oc-hero'),
        bar = el.querySelector('.oc-top');
      const [back, small, pin] = list(bar, 'button');
      let pinned = false;
      function update() {
        const k = title.clientHeight / 268,
          t = box.scrollTop / k,
          p = clamp(t / 208),
          fade = pinned ? 0 : clamp((t - 210) / 14),
          fp = pinned ? 0 : clamp((t - 210) / 24);
        if (!k) return;
        title.style.opacity = 1 - clamp(p / 0.55);
        small.style.opacity = clamp((p - 0.5) * 2) * (1 - fade);
        small.style.transform = `translateY(${-8 * k * fade}px)`;
        bar.style.top = Math.max(0, (208 - t) * k) + 'px';
        bar.style.setProperty('--solid', 100 - fp * 100 + '%');
        pin.setAttribute('aria-pressed', pinned);
        back.style.setProperty('--capsule', fp * 100 + '%');
        pin.style.setProperty('--capsule', fp * 100 + '%');
      }
      const go = (y) => box.scrollTo({ top: y, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      title.onclick = small.onclick = () => go(box.scrollTop < 12 ? (title.clientHeight * 208) / 268 : 0);
      pin.onclick = () => {
        pinned = !pinned;
        update();
      };
      back.onclick = () => go(0);
      box.onscroll = update;
      update();
      requestAnimationFrame(update);
    },
  );
  add(
    'tools',
    '返回圆钮与操作药丸',
    'Floating toolbar actions',
    'navigation',
    'scaffold/OneScaffold',
    'OneFloatingIconButton / OneFloatingActionPill / OneTopBarAction',
    { 高度: '48dp', 水平外距: '12dp', 顶部偏移: '6dp', 图标触控: '48dp' },
    '点爱心、更多或返回。再点下方的材质开关，试试药丸和图标各自的层次。',
    '工具栏可直接放在内容上方。此处取网页素材作背景，本地点击结果仅用于说明。',
    (el) => {
      el.innerHTML = `<div class="oc-strip">${key('返回', 'oc-frost', icon('chevron-left'))}<div class="oc-frost">${key('收藏', '', icon('heart'))}${key('更多', '', icon('ellipsis-vertical'))}</div></div><output>湖畔</output>${key('隐藏底色', 'oc-style')}`;
      const [back, fav, more, style] = list(el, 'button'),
        out = el.querySelector('output');
      back.onclick = () => {
        out.textContent = '湖畔';
        fav.setAttribute('aria-pressed', false);
      };
      fav.onclick = () => {
        const on = fav.getAttribute('aria-pressed') !== 'true';
        fav.setAttribute('aria-pressed', on);
        out.textContent = on ? '已收藏' : '已取消收藏';
      };
      more.onclick = () => (out.textContent = out.textContent === '分享 · 下载' ? '湖畔' : '分享 · 下载');
      style.onclick = () => (style.textContent = el.classList.toggle('oc-bare') ? '显示底色' : '隐藏底色');
    },
  );
  add(
    'nav',
    '滑动选中底的导航栏',
    'Floating bottom bar',
    'navigation',
    'navigation/OneFloatingBottomBar',
    'OneFloatingBottomBar',
    { 高度: '56dp', 选中区高度: '48dp', 内缩: '4dp', 图文节距: '72dp', 纯图标节距: '56dp', 图标: '24dp' },
    '切换底部三个标签，再切换纯图标。',
    '选中底通过弹簧移到目标标签，点击时图标短暂缩小。宽度不足时等比分配剩余空间。',
    (el) => {
      el.innerHTML = `<output></output>${key('仅图标', 'oc-style')}<div class="oc-nav oc-frost"><i></i>${['照片', '相册', '收藏'].map((s, i) => key(s, '', icon(['image', 'images', 'heart'][i]) + '<span>' + s + '</span>')).join('')}</div>`;
      const nav = el.querySelector('.oc-nav'),
        buttons = list(nav, 'button'),
        style = el.querySelector('.oc-style');
      function pick(i) {
        buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
        nav.firstElementChild.style.transform = 'translateX(' + i * 100 + '%)';
        el.querySelector('output').textContent = buttons[i].textContent;
        el.dataset.place = i;
      }
      buttons.forEach((b, i) => (b.onclick = () => pick(i)));
      style.onclick = () => (style.textContent = nav.classList.toggle('oc-icons') ? '显示文字' : '仅图标');
      pick(0);
    },
  );
  add(
    'index',
    '拖动字母索引',
    'Index scroll bar',
    'navigation',
    'control/OneIndexScrollBar',
    'OneIndexScrollBar',
    { 触控带宽: '22dp', 提示圆直径: '68dp', 上下内距: '8dp' },
    '沿右侧字母拖动，或选中字母后用方向键移动。',
    '拖动时在索引左侧显示当前分区，松开后保留列表位置。压缩为 6 个示例分组。',
    (el) => {
      const labels = ['A', 'B', 'C', 'D', 'E', 'F'],
        albums = ['阿尔卑斯', '北京', '成都', '大连', '洱海', '福州'];
      el.innerHTML = card(
        '<div class="oc-lines"></div><output hidden></output><div class="oc-letters">' +
          labels.map((c) => key(c)).join('') +
          '</div>',
      );
      const bar = el.querySelector('.oc-letters'),
        out = el.querySelector('output'),
        buttons = list(bar, 'button');
      function choose(i) {
        buttons.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
        el.querySelector('.oc-lines').innerHTML = albums
          .slice(i, i + 3)
          .map((s, j) => `<div class="oc-row"><b>${labels[i + j]}</b>${s}</div>`)
          .join('');
        out.textContent = labels[i];
      }
      buttons.forEach((b, i) => {
        b.onclick = () => choose(i);
        b.onkeydown = (e) => {
          const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
          if (d) {
            e.preventDefault();
            const next = Math.max(0, Math.min(5, i + d));
            buttons[next].focus();
            choose(next);
          }
        };
      });
      function drag(e) {
        const r = bar.getBoundingClientRect();
        choose(Math.min(5, Math.floor(clamp((e.clientY - r.top) / r.height) * 6)));
      }
      bar.onpointerdown = (e) => {
        bar.setPointerCapture(e.pointerId);
        out.hidden = false;
        drag(e);
      };
      bar.onpointermove = (e) => {
        if (bar.hasPointerCapture(e.pointerId)) drag(e);
      };
      bar.onlostpointercapture = () => (out.hidden = true);
      choose(0);
    },
  );
  add(
    'chrome',
    '滑动显隐与回顶',
    'Scroll chrome',
    'navigation',
    'scaffold/OneScrollChromeState',
    'OneScrollChromeVisibility / OneGoToTopButton',
    { 快速拖动: '850dp/s', 连续距离: '48dp', 快速滑行: '450dp/s', 回顶起点: '150dp', 自动隐藏: '1500ms' },
    '在列表内快速向上滑动，再慢慢回滚或点击回顶。',
    '根据列表位移近似估计滚动速度。网页无法从原生滚动事件区分惯性与手指拖动，统一按快速拖动规则演示。',
    (el) => {
      el.innerHTML = `<div class="oc-pages" tabindex="0" aria-label="相册列表">${card(rows())}</div>${key('返回顶部', 'oc-up oc-frost', icon('chevron-left'))}${key('跳到列表末尾', 'oc-end oc-frost', '浏览更多')}`;
      const [up, end] = list(el, 'button'),
        box = el.querySelector('.oc-pages');
      let y = 0,
        dist = 0,
        time = 0,
        idle,
        hide;
      up.hidden = true;
      box.onscroll = () => {
        const now = performance.now(),
          dt = now - time,
          dy = box.scrollTop - y;
        dist = dy > 0 ? (dt > 140 ? 0 : dist) + dy : 0;
        if (dy < 0) end.classList.remove('oc-invisible');
        if (dist >= 48 && (dy * 1000) / Math.max(dt, 1) > 850) end.classList.add('oc-invisible');
        y = box.scrollTop;
        time = now;
        up.hidden = y < 150;
        clearTimeout(idle);
        clearTimeout(hide);
        idle = setTimeout(() => end.classList.remove('oc-invisible'), 140);
        hide = setTimeout(() => (up.hidden = true), 1500);
      };
      const move = (y) => box.scrollTo({ top: y, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      end.onclick = () => move(box.scrollHeight);
      up.onclick = () => move(0);
    },
  );
  add(
    'drawer',
    '分组抽屉',
    'Expandable drawer',
    'navigation',
    'navigation/OneNavigationDrawer',
    'OneDrawerExpandableSection / OneDrawerDottedDivider / OneDrawerItem',
    { 抽屉宽: '300dp', 选中圆角: '14dp', 点径: '2dp', 左边距: '10dp' },
    '折叠文件夹分组，选中一行，或点最近使用。',
    '聚焦抽屉内的可折叠区与点线分隔。抽屉开关手势见侧边导航抽屉。',
    (el) => {
      el.innerHTML = card(
        key('最近使用', 'oc-row', icon('timer') + '最近使用') +
          '<details open><summary>文件夹</summary>' +
          ['相机', '收藏'].map((t) => key(t, 'oc-row')).join('') +
          '</details>',
      );
      const buttons = list(el, 'button');
      buttons.forEach(
        (b) => (b.onclick = () => buttons.forEach((other) => other.setAttribute('aria-pressed', other === b))),
      );
      buttons[0].setAttribute('aria-pressed', true);
    },
  );
  add(
    'transition',
    '侧滑预览与返回',
    'Predictive back',
    'motion',
    'navigation/OnePredictiveBackHost',
    'OnePredictiveBackHost / OneTransitions',
    { 进入: '350ms', 返回: '320ms', 视差: '28%', 返回跟手系数: '0.45', 标签淡入: '180ms' },
    '点开相册后向右拖动试试返回，或点击返回按钮。',
    '系统手势由预览内的拖动替代。手指移动全宽时子页预移 45%，松手后根据演示阈值还原或返回。',
    (el) => {
      el.innerHTML = `<div class="oc-under">${key('打开相册', 'oc-chip')}</div><div class="oc-over"><b>旅行相册</b>${key('返回', 'oc-chip')}</div>`;
      const [under, over] = el.children;
      function set(n) {
        under.style.transform = `translateX(${-28 * (1 - n)}%)`;
        under.style.opacity = 0.78 + 0.22 * n;
        over.style.transform = `translateX(${n * 100}%)`;
      }
      function change(back) {
        el.classList.remove('oc-drag');
        el.style.setProperty('--duration', back ? '320ms' : '350ms');
        under.inert = !back;
        over.inert = back;
        set(back ? 1 : 0);
      }
      under.firstChild.onclick = () => change(false);
      over.lastChild.onclick = () => change(true);
      let x;
      over.onpointerdown = (e) => {
        if (e.target.closest('button')) return;
        x = e.clientX;
        over.setPointerCapture(e.pointerId);
        el.classList.add('oc-drag');
      };
      over.onpointermove = (e) => {
        if (over.hasPointerCapture(e.pointerId)) set(clamp((e.clientX - x) / el.clientWidth) * 0.45);
      };
      over.onpointerup = (e) => {
        if (over.hasPointerCapture(e.pointerId)) change(e.clientX - x > el.clientWidth * 0.28);
      };
      over.onpointercancel = () => change(false);
      under.inert = true;
      set(0);
    },
  );
  add(
    'settings',
    '独立开关的设置组',
    'Split preference',
    'input',
    'settings/OneSettings',
    'OneSettingsGroup / OneSettingsSplitSwitchItem',
    { 卡片圆角: '26dp', 分隔线: '1 × 22dp', 双行最小高度: '62dp', 组标题左距: '28dp' },
    '点网络备份的文字改网络，或点竖线右侧开关。也可以整行切换提示音。',
    '分区行的文字和开关各自独立。提示音使用整行开关。下方文字用于展示 OneGroupFooter。',
    (el) => {
      el.innerHTML = `<div class="oc-caption">同步</div>${card(`<div class="oc-row">${key('网络备份', 'oc-split', '网络备份<small>仅 Wi-Fi</small>')}${toggle('启用网络备份', true)}</div>
      <div class="oc-row">提示音${toggle('提示音', false)}</div>`)}<small class="oc-caption">备份完成时播放提示音</small>`;
      const main = el.querySelector('.oc-box'),
        options = document.createElement('div');
      options.className = 'oc-box';
      options.hidden = true;
      options.innerHTML = ['仅 Wi-Fi', '所有网络'].map((t) => key(t, 'oc-radio oc-row')).join('');
      main.after(options);
      const link = main.querySelector('button');
      link.onclick = () => {
        main.hidden = true;
        options.hidden = false;
        options.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
      };
      radio(options, 0, (i) => {
        main.hidden = false;
        options.hidden = true;
        link.querySelector('small').textContent = i ? '所有网络' : '仅 Wi-Fi';
        link.focus({ preventScroll: true });
      });
      const [one, two] = list(main, '[role=switch]');
      bindSwitch(one);
      bindSwitch(two);
      two.parentElement.onclick = (e) => {
        if (!e.target.closest('button')) two.click();
      };
    },
  );
  add(
    'master',
    '总开关与从属设置',
    'Master switch',
    'input',
    'settings/OneSettings',
    'OneSettingsMasterSwitch / OneSettingsCheckboxItem / OneSettingsSliderItem',
    { 总开关高度: '60dp 起', 滑杆上下内距: '14dp', 复选框: '20dp' },
    '关闭总开关，查看下方复选项和强度滑杆如何停用，再打开。',
    '此处将三个独立设置组合为示例。暂停功能时保留原有选择。',
    (el) => {
      el.innerHTML = `<div class="oc-row oc-master"><b>声音增强</b>${toggle('声音增强', true)}</div>${card(key('均衡音量', 'oc-row oc-check', '<i></i>均衡音量') + '<div class="oc-pad">强度 <output></output>' + range('增强强度') + '</div>')}`;
      const [b, check] = list(el, 'button'),
        slider = el.querySelector('input');
      check.setAttribute('aria-pressed', true);
      check.onclick = () => check.setAttribute('aria-pressed', check.getAttribute('aria-pressed') !== 'true');
      bindSwitch(b, (on) => {
        check.disabled = slider.disabled = !on;
        el.lastChild.style.opacity = on ? 1 : 0.45;
      });
      seek(slider, (n) => (el.querySelector('output').textContent = n + '%'));
    },
  );
  add(
    'related',
    '设置关联卡',
    'Related links',
    'input',
    'settings/OneSettings',
    'OneSettingsRelatedCard / OneSettingsItem',
    { 纵向内距: '18dp', 标题后留白: '10dp', 选项纵向内距: '8dp' },
    '点关联链接进入示例设置，再用返回按钮回到关联卡。',
    '把同一主题的其他入口集中放在当前页末尾。',
    (el) => {
      el.innerHTML = card(
        '<strong>还在寻找其他设置？</strong>' + ['显示模式', '壁纸和风格'].map((s) => key(s)).join(''),
      );
      const group = el.firstChild;
      const p = document.createElement('div');
      el.append(p);
      list(group, 'button').forEach(
        (b) =>
          (b.onclick = () => {
            group.hidden = true;
            p.hidden = false;
            p.innerHTML = card(
              `<div class="oc-row">${key('返回', '', icon('chevron-left'))}${b.textContent}</div>`,
            );
            p.querySelector('button').onclick = () => {
              p.hidden = true;
              group.hidden = false;
            };
          }),
      );
    },
  );
  add(
    'dialog',
    '底部操作对话框',
    'Action dialog',
    'overlay',
    'dialog/OneDialog',
    'OneDialog',
    { 边距: '10dp / 8dp', 横排上限: '3 项', 按钮高度: '42dp', 进出时长: '220 / 150ms' },
    '切换三个或四个操作，再选择操作。点击结果按钮重新打开。',
    '最多三个操作横排，超过三个时竖排。预览缩短竖排高度，避免遮挡。',
    (el) => {
      el.innerHTML = key('重新打开', 'oc-chip') + '<div class="oc-alert"></div>';
      const [open, d] = el.children;
      open.onclick = () => {
        open.hidden = true;
        d.hidden = false;
      };
      segments(el, ['三个操作', '四个操作'], (i) => {
        d.classList.toggle('oc-stack', !!i);
        d.innerHTML = `<strong>保存更改？</strong><div>${['取消', '另存为', '保存', '放弃更改']
          .slice(0, 3 + i)
          .map((t) => key(t))
          .join('')}</div>`;
        list(d, 'button').forEach(
          (b) =>
            (b.onclick = () => {
              d.hidden = true;
              open.hidden = false;
              open.textContent = b.textContent + ' · 再试一次';
            }),
        );
        open.click();
      });
    },
  );
  add(
    'choice',
    '单选弹窗',
    'Choice dialog',
    'overlay',
    'dialog/OneDialog',
    'OneChoiceDialog',
    { 内距: '24dp', 圆角: '26dp', 图文间隔: '14dp' },
    '点选图片质量，关闭后重新打开查看刚才选中的选项。',
    '选中状态通过左侧单选圆点表示。此处采用点击选项即结束的交互。',
    (el) => {
      el.innerHTML =
        key('选择画质', 'oc-chip', '更改画质') +
        `<div class="oc-alert"><strong>上传画质</strong>${['原始画质', '节省空间'].map((t) => key(t, 'oc-radio oc-row')).join('')}</div>`;
      const [b, d] = el.children;
      b.hidden = true;
      b.onclick = () => {
        d.hidden = false;
        b.hidden = true;
      };
      radio(d, 0, (i) => {
        d.hidden = true;
        b.hidden = false;
        b.textContent = (i ? '节省空间' : '原始画质') + ' · 更改';
      });
    },
  );
  add(
    'sheet',
    '悬浮式与贴边式面板',
    'Bottom sheet variants',
    'overlay',
    'dialog/OneBottomSheet',
    'OneBottomSheet',
    { 圆角: '26dp', 拉手: '36 × 4dp', 下拉阈值: '96dp', 入场: '260ms', 离场: '180ms' },
    '点上方切换形态，拖动拉手向下收起。也可以点拉手直接关闭。',
    '悬浮面板保留四个圆角和水平边距。贴边模式仅保留两个上角。网页按距离判断松手结果。',
    (el) => {
      el.innerHTML =
        key('显示面板', 'oc-chip') +
        `<div class="oc-sheet">${key('关闭', 'oc-handle', '<i></i>')}<strong>分享方式</strong><div>${['蓝牙', '短信', '链接'].map((s, i) => key(s, '', icon(['bluetooth', 'smartphone', 'link'][i]) + s)).join('')}</div></div>`;
      const [open, sheet] = el.children,
        handle = sheet.firstChild;
      function show(v) {
        open.hidden = v;
        sheet.inert = !v;
        sheet.classList.toggle('oc-down', !v);
      }
      open.onclick = () => show(true);
      segments(el, ['悬浮', '贴边'], (i) => {
        sheet.classList.toggle('oc-flush', !!i);
        show(true);
      });
      let start,
        delta = 0;
      handle.onpointerdown = (e) => {
        start = e.clientY;
        delta = 0;
        handle.setPointerCapture(e.pointerId);
        sheet.style.transition = 'none';
      };
      handle.onpointermove = (e) => {
        if (handle.hasPointerCapture(e.pointerId)) {
          delta = e.clientY - start;
          sheet.style.transform = 'translateY(' + Math.max(0, delta) + 'px)';
        }
      };
      handle.onlostpointercapture = () => {
        sheet.style.transition = '';
        sheet.style.transform = '';
        if (delta > 96) show(false);
      };
      handle.onclick = (e) => {
        if (!e.detail || Math.abs(delta) < 5) show(false);
      };
      list(sheet, 'div button').forEach(
        (b) =>
          (b.onclick = () => {
            show(false);
            open.textContent = b.textContent + ' · 重新分享';
          }),
      );
    },
  );
  add(
    'popup',
    '带选中项的浮动菜单',
    'Popup menu',
    'overlay',
    'dialog/OnePopupMenu',
    'OnePopupMenu / OnePopupMenuItem',
    { 圆角: '26dp', 行高: '44dp', 宽度: '168–280dp', 进出: '220 / 140ms' },
    '点右上角三点或选择排序方式。选中项用勾号标明。',
    '菜单锚定在操作按钮下方。此处排序只更新预览状态。',
    (el) => {
      el.innerHTML = `<div class="oc-row"><output>按名称</output>${key('更多', '', icon('ellipsis-vertical'))}</div><div class="oc-menu oc-frost">${['按名称', '按日期', '按大小'].map((t) => key(t, 'oc-row', t + icon('check'))).join('')}</div>`;
      const [open, ...items] = list(el, 'button'),
        box = el.lastChild;
      function toggleMenu(v) {
        open.setAttribute('aria-expanded', v);
        box.inert = !v;
      }
      open.onclick = () => toggleMenu(box.inert);
      items.forEach(
        (b) =>
          (b.onclick = () => {
            items.forEach((c) => c.setAttribute('aria-pressed', b === c));
            el.querySelector('output').textContent = b.textContent;
            toggleMenu(false);
          }),
      );
      items[0].setAttribute('aria-pressed', true);
      toggleMenu(true);
    },
  );
  add(
    'toast',
    '可撤销的浮动提示',
    'Toast banner',
    'overlay',
    'dialog/OnePopupMenu',
    'OneToastBanner',
    { 横向内距: '22dp', 纵向内距: '12dp', 间隔: '14dp', 阴影高度: '8dp' },
    '归档示例便签，再点浮动提示中的撤销。',
    '操作按钮和正文在同一浮动容器里。为方便多次查看，提示保留到按下撤销。',
    (el) => {
      el.innerHTML = key('归档便签', 'oc-chip') + `<div class="oc-toast">已归档一条便签${key('撤销')}</div>`;
      const [a, b] = list(el, 'button');
      a.onclick = () => {
        a.hidden = true;
        b.parentElement.hidden = false;
      };
      b.onclick = () => {
        a.hidden = false;
        b.parentElement.hidden = true;
      };
      b.parentElement.hidden = true;
    },
  );
  add(
    'blur',
    '悬浮表面材质',
    'Blur styles',
    'surfaces',
    'theme/OneBlur',
    'OneBlurStyle / OneFloatingSurface',
    { 工具栏: '26dp', 弹窗与菜单: '32dp', 抽屉: '36dp', 浮层描边: '0.5dp' },
    '切换三种材质。点中间浮层，在毛玻璃与纯色降级之间切换。',
    '按 OneBlurStyle 的实际半径和叠色值模拟。网页滤镜与设备的硬件采样会有差异。',
    (el) => {
      el.innerHTML = key('切换模糊', 'oc-mat oc-frost');
      const b = el.firstChild;
      b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      segments(el, ['工具栏', '弹窗', '抽屉'], (i) => {
        b.style.setProperty('--blur', [26, 32, 36][i] + 'px');
        b.style.setProperty('--light', [85, 84, 86][i] + '%');
        b.style.setProperty('--night', [82, 86, 82][i] + '%');
        b.textContent = [26, 32, 36][i] + ' dp';
      });
    },
  );
  add(
    'palette',
    '动态取色与圆角',
    'Colors & shapes',
    'surfaces',
    'theme/OneColors',
    'OneTheme / OneColors / OneShapes / OneCard',
    {
      浅色画布: '#F6F6F8',
      深色画布: '#010101',
      浅色画布混色: '5.5%',
      深色卡片混色: '7.5%',
      圆角: '14 / 18 / 26dp',
    },
    '切换浅色、深色，再点卡片对比动态取色。换用网站的强调色继续观察。',
    '此处用图鉴强调色代替系统壁纸取色。三张色块分别演示不同的形状和层级。',
    (el) => {
      el.innerHTML = key(
        '切换取色',
        'oc-palette',
        '<b>默认配色</b><span>卡片</span><span>次级</span><span>强调色</span>',
      );
      const b = el.firstChild;
      b.onclick = () => (b.firstChild.textContent = b.classList.toggle('oc-mon') ? '动态取色' : '默认配色');
      segments(
        el,
        ['浅色', '深色'],
        (i) => b.classList.toggle('oc-night', !!i),
        document.documentElement.dataset.theme === 'dark' ? 1 : 0,
      );
    },
  );
  add(
    'type',
    '字号与行高',
    'Type specimens',
    'surfaces',
    'theme/OneTypography',
    'OneTypography',
    { 大标题: '33 / 41sp', 顶栏: '20 / 26sp', 设置项: '17 / 22sp', 说明: '13 / 18sp' },
    '切换标题和正文样式，观察字号与行高。',
    '数字取自字体表，演示按 CSS 像素展示，字形取决于浏览器字体。',
    (el) => {
      el.innerHTML = card('<strong></strong><small></small>');
      segments(el, ['大标题', '顶栏', '设置项', '说明'], (i) => {
        const title = el.querySelector('strong'),
          sz = [33, 20, 17, 13][i],
          lh = [41, 26, 22, 18][i];
        title.style.cssText =
          'font-size:' + sz + 'px;line-height:' + lh + 'px;font-weight:' + [600, 700, 400, 400][i];
        title.textContent = ['我的文件', '显示模式', '护眼模式', '根据时间自动调整颜色'][i];
        el.querySelector('small').textContent = sz + ' sp · 行高 ' + lh + ' sp';
      });
    },
  );
  add(
    'dashboard',
    '指标行与分区操作',
    'Metric row',
    'surfaces',
    'surface/OneDashboardCards',
    'OneSectionHeaderAction / OneMetricRow',
    { 标题水平内距: '24dp', 标题垂直内距: '8dp', 演示数据: '步数 / 睡眠 / 运动' },
    '点击右上角切换日期，点指标行查看说明。',
    '同一组中，操作入口与标题共用一行，数值贴右显示。数据只用于排版。',
    (el) => {
      el.innerHTML = `<div class="oc-row"><b>健康概览</b>${key('切换日期', 'oc-link', '今天')}</div>${card(['步数', '睡眠', '运动'].map((t) => key(t, 'oc-row', t + '<output></output>')).join(''))}`;
      const [date, ...lines] = list(el, 'button');
      let i = 0;
      function render() {
        date.textContent = i ? '昨天' : '今天';
        lines.forEach(
          (b, j) =>
            (b.querySelector('output').textContent = [
              ['6,215 步', '7 时 54 分', '32 分钟'],
              ['8,342 步', '8 时 12 分', '46 分钟'],
            ][i][j]),
        );
      }
      date.onclick = () => {
        i = 1 - i;
        render();
      };
      lines.forEach(
        (b, i) =>
          (b.onclick = () => {
            const o = b.querySelector('output'),
              active = o.textContent.startsWith('目标');
            render();
            if (!active) o.textContent = ['目标 8,000 步', '目标 8 小时', '目标 30 分钟'][i];
          }),
      );
      render();
    },
  );
  add(
    'device',
    '设备电量组合',
    'Device hero',
    'surfaces',
    'surface/OneCompanionHero',
    'OneDeviceHeroSection / OneArcGauge',
    { 表盘尺寸: '50dp', 描边: '7.5dp', 宽松间隔: '20dp', 紧凑间隔: '8dp' },
    '切换显示的设备数量，观察电池表盘的间距。',
    '展示设备名称与仪表组合。电池读数为静态示例。',
    (el) => {
      el.innerHTML = card('<strong>我的设备</strong><div></div>');
      segments(el, ['单个', '两个', '三个'], (i) => {
        const group = el.querySelector('.oc-box div');
        group.style.gap = i === 2 ? '8px' : '20px';
        group.innerHTML = [82, 47, 65]
          .slice(0, i + 1)
          .map(
            (n, k) =>
              `<span><i style="--fill:${n * 2.4}deg">${icon(['smartphone', 'music-2', 'timer'][k])}</i>${n}%</span>`,
          )
          .join('');
      });
    },
  );
  add(
    'lock',
    '锁屏卡片与模板',
    'Lock widget preview',
    'surfaces',
    'lockwidget/OneLockWidgetPreview',
    'OneLockWidgetPreviewTile / OneLockWidgetBitmapPreview / OneLockWidgetWallpaperFrame',
    { 单格: '61 × 61dp', 双格: '137 × 61dp', 圆角: '20dp', 轮廓: '0.75dp' },
    '点击锁屏预览上的卡片，轮换五种布局。',
    '单格数值、图标数值、宽版数值、进度和自定义图形均使用网页绘制，仅模拟外观。',
    (el) => {
      el.innerHTML = `<strong>08:16</strong>${key('切换模板', 'oc-lock')}<output></output>`;
      const b = el.querySelector('button');
      let i = -1;
      b.onclick = () => {
        i = (i + 1) % 5;
        b.classList.toggle('oc-wide', i > 1);
        b.innerHTML = [
          '<b>6,216</b>步数',
          icon('timer') + '04:15',
          '睡眠 <b>7 小时 12 分</b>',
          '活动 · 65%<i class="oc-line" style="--fill:65%"></i>',
          '<span class="oc-dials"></span>',
        ][i];
        el.querySelector('output').textContent = [
          '单格数值',
          '单格图标',
          '双格数值',
          '双格进度',
          '自定义双表盘',
        ][i];
      };
      b.click();
    },
  );
  add(
    'canvas',
    '单色位图模板',
    'Monotone dial canvas',
    'surfaces',
    'lockwidget/OneLockWidgetCanvas',
    'OneLockWidgetCanvas',
    { 绘制方式: '单色位图', 预览范围: '0–100%' },
    '拖动数值，查看单表盘、双表盘或横向进度。',
    '网页使用矢量与 CSS 模拟透明位图的三种预设。实际系统根据壁纸和小组件槽位重新着色。',
    (el) => {
      el.innerHTML = '<div class="oc-canvas"><i></i><i></i><output></output></div>' + range('表盘进度');
      const b = el.firstChild;
      segments(el, ['单表盘', '双表盘', '进度条'], (i) => (b.dataset.mode = i));
      seek(el.querySelector('input'), (n) => {
        b.style.setProperty('--fill', n + '%');
        b.querySelector('output').textContent = n + '%';
      });
    },
  );
  add(
    'provider',
    '锁屏小组件注册',
    'Lock screen provider',
    'surfaces',
    'lockwidget/OneLockWidgetProvider',
    'OneLockWidgetProvider',
    { 小组件规格: '1 × 1 / 2 × 1', 系统接口: 'RemoteViews' },
    '在支持锁屏小组件的 Android 设备上核对槽位和刷新。',
    '浏览器无法注册 Android 组件、取得系统授权尺寸或绑定真实的锁屏点击事件。布局和单色模板可在锁屏卡片示例中体验。',
  );
  add(
    'haptics',
    '操作触感',
    'Haptic feedback',
    'motion',
    'theme/OneHaptics',
    'OneHaptics',
    { 调用方式: 'View.performHapticFeedback', 状态: '开启 / 关闭 / 分档 / 长按 / 确认 / 拒绝' },
    '查看各操作对应的系统触感事件。',
    '触感由 Android 根据系统设置、API 版本及执行器决定。网页不调用手机振动，无法代替硬件上的触感验证。',
  );
  add(
    'icons',
    '基础图标笔画',
    'Symbol samples',
    'surfaces',
    'theme/OneIcons',
    'OneIcons',
    { 视口: '24 × 24', 常用线宽: '1.8', 圆点半径: '1.45' },
    '选择图标，查看大图和对应的名称。',
    '预览按 OneIcons 的视口和笔画比例绘制。网站其余工具按钮仍使用图鉴图标集。',
    (el) => {
      const samples = [
        ['返回', 'M15.2 4.6 7.8 12 15.2 19.4', 1.85],
        ['下一页', 'M9.2 5.2 16 12 9.2 18.8'],
        ['下拉', 'M5.6 9.2 12 15.6 18.4 9.2'],
        ['菜单', 'M4.2 6.5h15.6M4.2 12h15.6M4.2 17.5h15.6'],
        ['搜索', 'M10.8 3.8a7 7 0 1 1 0 14a7 7 0 1 1 0-14M15.9 15.9l4.3 4.3'],
        ['关闭', 'M6.2 6.2l11.6 11.6M17.8 6.2L6.2 17.8', 1.85],
        ['添加', 'M12 4.5v15M4.5 12h15'],
        ['更多', 'M12 5.8h0M12 12h0M12 18.2h0', 2.9],
        ['信息', 'M12 3.2a8.8 8.8 0 1 1 0 17.6a8.8 8.8 0 1 1 0-17.6M12 11.2v5.2M12 8.1h0', 1.75],
        ['确认', 'M4.8 12.2l4.8 4.8 9.6-9.8', 1.9],
        ['回顶', 'M6 7.2h12M5.6 16.6l6.4-6.4 6.4 6.4', 1.9],
      ];
      const svg = ([, path, stroke = 1.8]) =>
        `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
      el.innerHTML =
        '<output></output><div>' + samples.map((item) => key(item[0], '', svg(item))).join('') + '</div>';
      const pick = (i) => {
        el.querySelector('output').innerHTML = svg(samples[i]) + samples[i][0];
        list(el, 'button').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      };
      list(el, 'button').forEach((b, i) => (b.onclick = () => pick(i)));
      pick(0);
    },
  );
  return entries;
})();
