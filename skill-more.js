// Supplemental controls and patterns from Nessuno6's version-pinned reference.
const skillMore = (() => {
  const entries = [];
  const docs = {
    2: '02-color',
    3: '03-typography',
    4: '04-shape-elevation',
    5: '05-materials-blur',
    6: '06-navigation',
    7: '07-components',
    8: '08-motion',
    9: '09-adaptive-tablet',
    11: '11-icons',
    12: '12-system-and-app-patterns',
  };
  function demo(key, name, en, category, source, hint, note, params, mount) {
    const [chapter, lines] = source.split(':');
    const base = docs[chapter] ? 'references/' + docs[chapter] + '.md' : 'assets/compose/' + chapter + '.kt';
    entries.push({
      id: 'skill-' + key,
      name,
      en,
      category,
      try: hint,
      note,
      params,
      file: base + '#L' + lines.replace('-', '-L'),
      symbol: (docs[chapter] || chapter) + ' · ' + en,
      ...(mount ? { mount } : { native: true }),
    });
  }
  const q = (node, sel) => node.querySelector(sel);
  const all = (node, sel) => Array.from(node.querySelectorAll(sel));
  const seq = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('');
  const btn = (text, cls = '', label = '') =>
    `<button type="button" class="${cls}" ${label ? 'aria-label="' + label + '"' : ''}>${text}</button>`;
  const key = (glyph, label) => btn(icon(glyph), 'mx-key', label);
  const choices = (labels, cls = '') =>
    `<div class="mx-choices ${cls}">${labels.map((x) => btn(x)).join('')}</div>`;
  const card = (html, cls = '') => `<div class="mx-panel ${cls}">${html}</div>`;
  const clamp = (n, max = 1) => Math.max(0, Math.min(n, max));
  const onClick = (root, selector, handle) =>
    all(root, selector).forEach((b, i) => (b.onclick = () => handle(i, b)));
  function pick(el, selector, fn, initial = 0) {
    const list = all(el, selector);
    function select(i) {
      list.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      fn(i, list[i]);
    }
    list.forEach((b, i) => (b.onclick = () => select(i)));
    select(initial);
    return select;
  }
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sprite = (name, label) => `<span class="mx-glyph">${icon(name)}</span>${label}`;
  function temporary(out, text, ms = 1600) {
    clearTimeout(out.hide);
    out.textContent = text;
    out.hidden = false;
    out.hide = setTimeout(() => (out.hidden = true), ms);
  }
  function escape(el, close) {
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && close()) {
        event.preventDefault();
        event.stopPropagation();
      }
    });
  }
  const full = (el, html) => {
    el.classList.add('mx-full');
    el.innerHTML = html;
  };
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const names = [
    '艾米',
    '安然',
    '白露',
    '陈航',
    '丁宁',
    '方晴',
    '高远',
    '何丽',
    '贾阳',
    '蒋星',
    '寇凡',
    '李林',
    '马可',
    '倪悦',
    '欧文',
    '彭舒',
    '钱宁',
    '任洁',
    '苏遥',
    '唐文',
    '王溪',
    '吴瑶',
    '许然',
    '杨静',
    '周琳',
    '朱夏',
  ];
  const avatar = (char, i) => `<i class="mx-avatar" style="--tone:${(i * 43 + 205) % 360}">${char}</i>`;
  const fmt = (n) => String(n).padStart(2, '0');

  demo(
    'islands',
    '顶部操作岛',
    'Action islands',
    'navigation',
    '6:39-53',
    '选不同的左侧内容，再点右侧图标。',
    '左侧可留空、放单独的圆形菜单、头像或小标题。工具区有一到三个操作，更多始终在最后。',
    { 高度: '48dp', 单项: '40dp', 右边距: '12dp' },
    (el) => {
      full(
        el,
        `<div class="mx-strip"><div></div><div class="mx-glass"></div></div><output></output>${choices(['留空', '双岛', '头像', '标题'])}`,
      );
      el.classList.add('mx-islands');
      const report = q(el, 'output');
      pick(
        el,
        '.mx-choices button',
        (i) => {
          const [left, right] = all(el, '.mx-strip > div');
          left.innerHTML = ['', key('menu', '打开目录'), avatar('林', 2) + '小林', '健康'][i];
          left.classList.toggle('mx-glass', i === 1);
          right.innerHTML =
            (i === 1 ? key('plus', '新建相册') : '') +
            (i !== 2 ? key('search', '搜索') : '') +
            key('ellipsis-vertical', '更多');
          onClick(el, '.mx-strip button', (_, button) => (report.textContent = button.ariaLabel + ' · 已选择'));
          report.textContent = ['我的收藏', '照片', '我的名片', '今日活动'][i];
        },
        1,
      );
    },
  );

  demo(
    'compact',
    '紧凑标题与子页',
    'Compact header',
    'navigation',
    '6:73-81',
    '点文件夹进入子页，左上角返回；滚动首页观察工具停靠。',
    '首页小标题随内容滚出，打开子页后仅保留返回箭头和子标题。',
    { 顶栏: '64dp', 首页: '20sp', 子页: '19sp' },
    (el) => {
      full(
        el,
        `<div class="mx-pane"><div class="mx-compact">我的文件</div>${card(['下载', '图片', '音频', '视频', '文档', '压缩包'].map((x, i) => btn(sprite(['download', 'image', 'music-2', 'play', 'folder', 'boxes'][i], x), 'mx-row')).join(''))}</div>
      <div class="mx-compact-tools">${key('arrow-down-up', '反转排序')}</div><div class="mx-sub" hidden></div>`,
      );
      const pane = q(el, '.mx-pane'),
        tools = q(el, '.mx-compact-tools'),
        sub = q(el, '.mx-sub');
      pane.onscroll = () => tools.classList.toggle('mx-glass', pane.scrollTop > 10);
      q(tools, 'button').onclick = () => q(pane, '.mx-panel').append(...all(pane, 'button').reverse());
      let opener;
      function back() {
        if (sub.hidden) return false;
        sub.hidden = true;
        pane.hidden = tools.hidden = false;
        opener.focus({ preventScroll: true });
        return true;
      }
      onClick(pane, 'button', (_, b) => {
        opener = b;
        pane.hidden = tools.hidden = true;
        sub.hidden = false;
        sub.innerHTML = `<div class="mx-compact">${key('chevron-left', '返回')}${b.textContent}</div>${card('<span class="mx-row">' + sprite('folder', '旅行') + '</span><span class="mx-row">' + sprite('folder', '工作') + '</span>')}`;
        const arrow = q(sub, 'button');
        arrow.onclick = back;
        arrow.focus({ preventScroll: true });
      });
      escape(el, back);
    },
  );

  demo(
    'tabs',
    '页内分类标签',
    'Category tabs',
    'navigation',
    '6:83-85',
    '切换上方文字分类或下方图标，两个选择会共同改变结果。',
    '文字标签可横向浏览，分类图标包在独立的圆角行内，选中项使用灰色胶囊。',
    { 标签: '36dp', 字号: '14sp', 水平内距: '16dp' },
    (el) => {
      const labels = ['精选', '预约', '排行榜', '新品', '福利'];
      const kinds = ['应用', '游戏', '音乐', '图片'];
      el.innerHTML = `${choices(labels, 'mx-strip-tabs')}<output class="mx-sample"></output><div class="mx-icons">${['layout-grid', 'play', 'music-2', 'image'].map((g, i) => key(g, kinds[i])).join('')}</div>`;
      let type = 0,
        tab = 0;
      function draw() {
        q(el, 'output').textContent = labels[tab] + ' · ' + kinds[type];
      }
      pick(el, '.mx-choices button', (i, b) => {
        tab = i;
        draw();
        b.parentNode.scrollLeft = b.offsetLeft - (b.parentNode.clientWidth - b.offsetWidth) / 2;
      });
      pick(el, '.mx-icons button', (i) => {
        type = i;
        draw();
      });
    },
  );

  demo(
    'dates',
    '悬浮日期与回顶',
    'Sticky date',
    'navigation',
    '6:87-94',
    '上下滚动通话记录，稍等片刻看日期消失，再点箭头回到顶部。',
    '日期跟随当前组，约一秒未滚动后隐去。头像、通话方向、双卡标记和时间使用示例数据。',
    { 日期淡入: '150ms', 停留: '约 1s', 回顶直径: '40dp' },
    (el) => {
      const days = ['今天', '昨天', '11月8日', '11月7日', '11月6日', '11月5日'];
      full(
        el,
        `<div class="mx-pane mx-log" tabindex="0" aria-label="通话记录">${days.map((d, i) => `<section><b>${d}</b>${card(seq(3, (j) => `<div class="mx-row">${avatar(names[i * 3 + j][0], j)}${names[i * 3 + j]}<i class="mx-way">${['↗', '↙', '⊘'][j]}</i><small>${17 - j}:${fmt(34 - 2 * i - j)}　卡${1 + (j % 2)}</small></div>`))}</section>`).join('')}</div><output class="mx-date mx-glass"></output>${btn(icon('chevron-left'), 'mx-go mx-glass', '回到顶部')}`,
      );
      const pane = q(el, '.mx-pane'),
        sections = all(pane, 'section'),
        date = q(el, 'output'),
        up = q(el, 'button');
      let idle;
      up.hidden = true;
      pane.onscroll = () => {
        const visible = sections.filter((s) => s.offsetTop <= pane.scrollTop + 12).pop() || sections[0];
        date.textContent = q(visible, 'b').textContent;
        date.classList.add('mx-show');
        clearTimeout(idle);
        idle = setTimeout(() => date.classList.remove('mx-show'), 1000);
        up.hidden = pane.scrollTop < pane.clientHeight;
      };
      up.onclick = () => pane.scrollTo({ top: 0, behavior: reduced() ? 'instant' : 'smooth' });
    },
  );

  demo(
    'index',
    '联系人快滚索引',
    'Fast index',
    'navigation',
    '6:95-96',
    '沿右侧点阵拖动，或选中索引用方向键换字母。',
    '字母气泡跟随触点。定位到对应分组后，可继续在联系人列表内滚动。',
    { 范围: 'A–Z', 索引: '纵向点阵' },
    (el) => {
      const people = [
        'Ava',
        'Ben',
        'Chen',
        'Dan',
        'Eva',
        'Fang',
        'Gu',
        'Han',
        'Ian',
        'Jim',
        'Kai',
        'Lin',
        'Min',
        'Nina',
        'Owen',
        'Pan',
        'Qin',
        'Ray',
        'Su',
        'Tina',
        'Uma',
        'Vera',
        'Wen',
        'Xu',
        'Yang',
        'Zhou',
      ];
      full(
        el,
        `<div class="mx-pane mx-people" tabindex="0" aria-label="联系人列表">${people.map((n, i) => `<section><b>${letters[i]}</b><div class="mx-row">${avatar(letters[i], i)}${n}</div></section>`).join('')}</div><div class="mx-index" role="slider" aria-label="联系人首字母" tabindex="0" aria-valuemin="1" aria-valuemax="26" aria-valuenow="1" aria-valuetext="A">A<i></i>Z</div><output class="mx-bubble mx-glass" hidden></output>`,
      );
      const pane = q(el, '.mx-pane'),
        control = q(el, '.mx-index'),
        out = q(el, 'output'),
        sections = all(pane, 'section');
      let i = 0;
      function select(j) {
        i = clamp(j, 25);
        control.setAttribute('aria-valuenow', i + 1);
        control.setAttribute('aria-valuetext', letters[i]);
        pane.scrollTop = sections[i].offsetTop - 8;
        out.style.top = 9 + (82 * i) / 25 + '%';
        temporary(out, letters[i], 750);
      }
      function drag(e) {
        const r = control.getBoundingClientRect();
        select(Math.floor((26 * (e.clientY - r.top)) / r.height));
      }
      control.onpointerdown = (e) => {
        control.setPointerCapture(e.pointerId);
        drag(e);
      };
      control.onpointermove = (e) => {
        if (control.hasPointerCapture(e.pointerId)) drag(e);
      };
      control.onkeydown = (e) => {
        const move = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: 25, PageDown: i + 5, PageUp: i - 5 };
        if (Object.hasOwn(move, e.key)) {
          e.preventDefault();
          select(move[e.key]);
        }
      };
    },
  );

  demo(
    'buttons',
    '按钮形态与禁用态',
    'Button family',
    'controls',
    '7:23-31',
    '依次点击不同形态，切换到禁用状态观察按钮透明度。',
    '中性胶囊、文字、强调、图标和圆形操作使用相同的按压节奏。禁用后不可触发操作。',
    { 胶囊: '40–48dp', 图标槽: '40dp', 禁用透明度: '40%' },
    (el) => {
      el.innerHTML = `<div class="mx-cluster">${btn('设定目标', 'mx-tonal')}${btn('查看', 'mx-link')}${key('settings', '设置')}${btn('安装', 'mx-filled')}${btn(icon('play'), 'mx-orb', '播放')}</div><div class="mx-between"><output>可点按</output>${btn('禁用', 'mx-link')}</div>`;
      const report = q(el, 'output');
      onClick(
        el,
        '.mx-cluster button',
        (_, b) => (report.textContent = (b.ariaLabel || b.textContent) + ' · 已点按'),
      );
      q(el, '.mx-link:last-child').onclick = (e) => {
        const disabled = e.currentTarget.textContent === '禁用';
        all(el, '.mx-cluster button').forEach((b) => (b.disabled = disabled));
        report.textContent = disabled ? '已禁用' : '可点按';
        e.currentTarget.textContent = disabled ? '启用' : '禁用';
      };
    },
  );
  demo(
    'chips',
    '筛选和建议标签',
    'Filter chips',
    'controls',
    '7:33-37',
    '选择一个或多个筛选条件，再点描边建议。',
    '筛选标签以浅灰填充表示已选，建议标签使用细描边。',
    { 高度: '32–36dp', 水平边距: '12–16dp' },
    (el) => {
      const options = ['自然', '人像', '建筑'];
      el.innerHTML = `${choices(options)}<output class="mx-sample"></output>${btn('试试「自然 + 建筑」', 'mx-outline')}`;
      const chips = all(el, '.mx-choices button');
      const set = new Set([0]);
      function paint() {
        chips.forEach((b, i) => b.setAttribute('aria-pressed', set.has(i)));
        q(el, 'output').textContent = set.size
          ? [...set]
              .sort()
              .map((i) => options[i])
              .join(' · ')
          : '全部照片';
      }
      onClick(el, '.mx-choices button', (i) => {
        if (set.has(i)) set.delete(i);
        else set.add(i);
        paint();
      });
      q(el, '.mx-outline').onclick = () => {
        set.clear();
        set.add(0);
        set.add(2);
        paint();
      };
      paint();
    },
  );
  demo(
    'fab',
    '独立悬浮按钮',
    'Detached FAB',
    'controls',
    '7:49-51',
    '切换布局后点圆形按钮，体验导航旁新增、日历添加或居中录音。',
    '圆形操作区与胶囊留出独立间距。录音仅切换演示状态，不会调用麦克风。',
    { 圆钮: '52–56dp', 间距: '8dp', 阴影: '4dp' },
    (el) => {
      el.innerHTML = `${choices(['健康', '日历', '录音'])}<output class="mx-sample"></output><div class="mx-cluster"></div>`;
      const area = q(el, '.mx-cluster'),
        out = q(el, 'output');
      pick(el, '.mx-choices button', (i) => {
        let count = 0;
        out.textContent = ['今日活动', '11 月 27 日', '准备录音'][i];
        area.innerHTML =
          (i === 0
            ? `<div class="mx-glass mx-tiny-tabs">${key('house', '首页')}${key('heart', '收藏')}${key('user-round', '我的')}</div>`
            : i === 1
              ? btn('添加日程', 'mx-glass mx-date-add')
              : '') +
          btn(
            i === 2 ? '●' : icon('plus'),
            'mx-orb ' + ['mx-glass', 'mx-filled', 'mx-record'][i],
            i === 2 ? '模拟录音' : '快速添加',
          );
        onClick(area, 'button', (_, b) => {
          if (i === 2) {
            const on = ++count % 2;
            b.textContent = on ? '■' : '●';
            out.textContent = on ? '模拟录音中' : '已停止';
          } else out.textContent = b.classList.contains('mx-key') ? b.ariaLabel : '已添加 ' + ++count + ' 项';
        });
      });
    },
  );
  demo(
    'links',
    '更多设置链接卡',
    'Related links',
    'input',
    '7:56-57',
    '选择一条文字链接，在子页调整状态后返回。',
    '浅色调背景和蓝色链接提示这里可以跳到相关设置。',
    { 圆角: '26dp', 入口: '文字链接' },
    (el) => {
      const names = ['屏幕超时', '护眼模式'],
        values = [false, false];
      function paint() {
        el.innerHTML = card(
          '<b>还在找其他设置？</b>' +
            names
              .map((n, i) =>
                btn(
                  n + ' · ' + (i ? (values[i] ? '开启' : '关闭') : values[i] ? '1 分钟' : '30 秒'),
                  'mx-link',
                ),
              )
              .join(''),
          'mx-links',
        );
        onClick(el, 'button', (i) => {
          el.innerHTML = card(
            `<div class="mx-line">${key('chevron-left', '返回设置链接')}<b>${names[i]}</b></div>${choices(i ? ['关闭', '开启'] : ['30 秒', '1 分钟'])}`,
          );
          pick(el, '.mx-choices button', (j) => (values[i] = !!j), +values[i]);
          q(el, '.mx-key').onclick = () => {
            paint();
            all(el, '.mx-link')[i].focus({ preventScroll: true });
          };
          q(el, '.mx-key').focus({ preventScroll: true });
        });
      }
      paint();
    },
  );

  demo(
    'stats',
    '健康数据磁贴',
    'Stat tiles',
    'surfaces',
    '7:59-61',
    '点任一磁贴切换今天与昨天的数据。',
    '两列磁贴并排显示数值和状态，图表与数字同时变化。',
    { 间距: '10dp', 内边距: '16–20dp', 数值: '34–44sp' },
    (el) => {
      el.innerHTML = '<div class="mx-stats">' + btn('') + btn('') + '</div>';
      all(el, 'button').forEach((b, i) => {
        let day = 0;
        function update() {
          const n = [
            [86, 68],
            [72, 93],
          ][i][day];
          b.innerHTML = `<small>${day ? '昨天' : '今天'} · ${i ? '睡眠' : '活力'}</small><b>${n}</b><span>${n > 80 ? '优秀' : '良好'}</span><i style="--n:${n}%"></i>`;
        }
        b.onclick = () => {
          day = 1 - day;
          update();
        };
        update();
      });
    },
  );

  demo(
    'radio',
    '单选预览卡',
    'Radio previews',
    'input',
    '7:63-67',
    '切换两张卡片观察单选圆点。',
    '用浅色和深色样例比较选中环，选择仅作用于卡片。',
    { 选中态: '强调色环与实心点', 选择方式: '互斥' },
    (el) => {
      el.innerHTML = `<div class="mx-radio" role="radiogroup" aria-label="卡片外观">${['浅色', '深色'].map((x) => btn('<i></i><span></span>' + x)).join('')}</div>`;
      const items = all(el, 'button');
      function check(n) {
        items.forEach((b, i) => {
          b.setAttribute('role', 'radio');
          b.setAttribute('aria-checked', n === i);
          b.tabIndex = n === i ? 0 : -1;
        });
      }
      items.forEach((b, i) => {
        b.onclick = () => check(i);
        b.onkeydown = (e) => {
          if (e.key.startsWith('Arrow')) {
            e.preventDefault();
            check(1 - i);
            items[1 - i].focus();
          }
        };
      });
      check(0);
    },
  );
  demo(
    'checks',
    '提醒复选框',
    'Reminder checklist',
    'input',
    '7:63-67',
    '逐项点按完成，再点一次恢复。',
    '圆圈选中后填充强调色，完成项降为灰色并显示删除线。',
    { 未完成: '圆形描边', 完成: '填充与删除线' },
    (el) => {
      el.innerHTML = card(
        ['整理行李', '下载地图', '确认车票']
          .map((n) => btn('<i>' + icon('check') + '</i><span>' + n + '</span>', 'mx-row'))
          .join(''),
        'mx-checks',
      );
      all(el, 'button').forEach((b, i) => {
        b.setAttribute('role', 'checkbox');
        b.setAttribute('aria-checked', !i);
        b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
      });
    },
  );
  const range = (label, value = 42) =>
    `<input aria-label="${label}" type="range" min="0" max="100" value="${value}">`;
  demo(
    'sliders',
    '设置与面板滑杆',
    'Slider tracks',
    'controls',
    '7:69-70',
    '拖动细轨、粗轨和两个竖向胶囊对比。',
    '设置轨道较薄，快捷面板内可把亮度和音量排成竖向胶囊。数值仅控制预览。',
    { 设置: '约 6dp', 快捷面板: '约 18–24dp', 形态: '横向与竖向' },
    (el) => {
      el.innerHTML = `<div class="mx-ranges"><div>${['设置', '面板'].map((x, i) => `<label>${x}<output></output>${range(x, i ? 65 : 35)}</label>`).join('')}</div>${['亮度', '音量'].map((x, i) => `<label class="mx-vertical">${range(x, i ? 39 : 61)}${icon(i ? 'volume-2' : 'sun')}<output></output></label>`).join('')}</div>`;
      all(el, 'input').forEach((input) => {
        input.oninput = () => {
          input.style.setProperty('--value', input.value + '%');
          q(input.parentElement, 'output').textContent = input.value + '%';
        };
        input.oninput();
      });
    },
  );
  demo(
    'popup',
    '锚点菜单',
    'Anchored popup',
    'overlay',
    '7:77-79',
    '切换顶部与底部入口，点三点并选一项。',
    '菜单围绕触发点缩放。顶部向下展开，底部向上展开。',
    { 缩放: '80% → 100%', 进入: '350ms', 退出: '200ms', 条目: '48dp' },
    (el) => {
      full(
        el,
        `<div class="mx-menu-bar">${btn('换到底部', 'mx-link')}${key('ellipsis-vertical', '打开更多')}</div><output class="mx-sample">按名称排序</output>${card(['名称', '日期', '大小'].map((x) => btn('按' + x + '排序')).join(''), 'mx-popup mx-glass')}`,
      );
      const menu = q(el, '.mx-popup'),
        anchor = q(el, '.mx-key');
      function toggle(show) {
        menu.inert = !show;
        anchor.setAttribute('aria-expanded', show);
        (show ? q(menu, 'button') : anchor).focus({ preventScroll: true });
      }
      menu.inert = true;
      anchor.setAttribute('aria-expanded', false);
      q(el, '.mx-link').onclick = (e) => {
        e.currentTarget.textContent = el.classList.toggle('mx-low') ? '换到顶部' : '换到底部';
        if (!menu.inert) toggle(false);
      };
      anchor.onclick = () => toggle(menu.inert);
      onClick(menu, 'button', (_, b) => {
        q(el, 'output').textContent = b.textContent;
        toggle(false);
      });
      el.onclick = (e) => {
        if (!menu.inert && !e.target.closest('button,.mx-popup')) toggle(false);
      };
      escape(el, () => {
        if (menu.inert) return false;
        toggle(false);
        return true;
      });
    },
  );
  demo(
    'sheet',
    '可拖动底部面板',
    'Bottom sheet',
    'overlay',
    '7:81-82',
    '点按钮展开，选择保存位置。也可以向下拉手柄收起。',
    '面板从下方移入并淡显。圆角只在顶部，手柄是可操作的关闭按钮。',
    { 上角: '28dp', 手柄: '32 × 4dp', 位移: '20%', 进入: '280ms' },
    (el) => {
      full(
        el,
        `<div class="mx-stack"><b>保存到相册</b>${btn('选择位置', 'mx-filled')}</div><div class="mx-scrim" hidden></div><div class="mx-sheet" inert>${btn('<i></i>', 'mx-handle', '关闭底部面板')}${['相机', '旅行'].map((n) => btn(sprite('folder', n), 'mx-row')).join('')}</div>`,
      );
      const opener = q(el, 'button'),
        sheet = q(el, '.mx-sheet'),
        handle = q(sheet, 'button'),
        mask = q(el, '.mx-scrim');
      function set(show) {
        sheet.inert = !show;
        mask.hidden = !show;
        opener.inert = show;
        opener.setAttribute('aria-expanded', show);
        (show ? handle : opener).focus({ preventScroll: true });
      }
      opener.onclick = () => set(true);
      handle.onclick = mask.onclick = () => set(false);
      onClick(sheet, '.mx-row', (_, b) => {
        q(el, 'b').textContent = '保存到「' + b.textContent + '」';
        set(false);
      });
      let start;
      handle.onpointerdown = (e) => {
        start = e.clientY;
        handle.setPointerCapture(e.pointerId);
      };
      handle.onpointermove = (e) => {
        if (handle.hasPointerCapture(e.pointerId))
          sheet.style.translate = '0 ' + clamp(e.clientY - start, sheet.offsetHeight) + 'px';
      };
      handle.onlostpointercapture = () => sheet.style.removeProperty('translate');
      escape(el, () => {
        if (sheet.inert) return false;
        set(false);
        return true;
      });
    },
  );
  demo(
    'toast',
    '胶囊提示',
    'Toast',
    'overlay',
    '7:84-85',
    '连续点按收藏，观察提示更新和消失。',
    '深灰浮层靠近下缘，同一时刻保留最近一次操作的反馈。',
    { 字号: '14sp', 水平内距: '16dp', 底部留空: '16dp' },
    (el) => {
      el.innerHTML = `${btn(icon('heart') + ' 收藏照片', 'mx-tonal')}<output class="mx-toast" hidden></output>`;
      const b = q(el, 'button');
      b.setAttribute('aria-pressed', false);
      b.onclick = () => {
        const on = b.getAttribute('aria-pressed') === 'false';
        b.setAttribute('aria-pressed', on);
        temporary(q(el, 'output'), on ? '已加入收藏' : '已移出收藏');
      };
    },
  );
  demo(
    'usage',
    '存储条与活动环',
    'Progress indicators',
    'controls',
    '7:87-90',
    '拖动滑杆，同时调节进度条和分段圆环。',
    '线性用量条和圆环使用圆形端点，示例将同一进度拆成三段。',
    { 用量条: '6dp', 圆环: '10–14dp' },
    (el) => {
      el.innerHTML = card(
        `<div class="mx-line"><svg viewBox="0 0 100 100" class="mx-ring" aria-hidden="true">${seq(4, (i) => `<circle pathLength="100" cx="50" cy="50" r="43" stroke="${['var(--track)', 'var(--accent)', '#18b889', '#fa9253'][i]}"/>`)}</svg><div class="mx-use">今日目标<output></output><span><i></i></span></div></div>${range('完成进度', 74)}`,
      );
      const control = q(el, 'input'),
        arcs = all(el, 'circle').slice(1);
      control.oninput = () => {
        const n = control.valueAsNumber;
        control.style.setProperty('--value', n + '%');
        q(el, 'output').textContent = n + '%';
        q(el, '.mx-use i').style.width = n + '%';
        arcs.forEach((arc, i) => {
          const start = [0, 40, 70][i],
            amount = clamp(n - start, i ? 30 : 40);
          arc.style.opacity = amount ? 1 : 0;
          arc.style.strokeDashoffset = -start;
          arc.style.strokeDasharray = Math.max(0.1, amount - 5) + ' 100';
        });
      };
      control.oninput();
    },
  );
  demo(
    'onboarding',
    '空态与页码点',
    'Onboarding',
    'surfaces',
    '7:90-93',
    '点击底部操作进入下一屏，或用页码点跳转。',
    '空态用居中大图标和单一操作按钮；进入引导后用 6dp 页码点表示当前位置。',
    { 图标: '60–96dp', 标题: '19sp', 页码点: '6dp' },
    (el) => {
      el.innerHTML =
        '<div class="mx-start"><div></div>' +
        btn('开始', 'mx-tonal') +
        '<div>' +
        seq(3, (i) => btn('<i></i>', '', '第 ' + (i + 1) + ' 页')) +
        '</div></div>';
      let page;
      const select = pick(el, '.mx-start > div:last-child button', (i) => {
        page = i;
        q(el, '.mx-start div').innerHTML =
          icon(['images', 'heart', 'cloud'][i]) +
          '<b>' +
          ['暂无照片', '收藏喜欢的照片', '在云端同步'][i] +
          '</b>';
        q(el, '.mx-tonal').textContent = ['开始', '继续', '重新查看'][i];
      });
      q(el, '.mx-tonal').onclick = () => select((page + 1) % 3);
    },
  );
  demo(
    'wheel',
    '三列时间滚轮',
    'Timer wheels',
    'input',
    '7:95-96',
    '在任一列上下拖动或使用滚轮、方向键，也可直接点上下数字。',
    '中间一行加粗，邻近行淡化。预设以分钟为单位，小时范围按演示设定。',
    { 列数: '3', 相邻值: '逐渐淡出', 小时范围: '00–23' },
    (el) => {
      el.innerHTML = `<div class="mx-wheels">${['小时', '分钟', '秒'].map((n, i) => `<div tabindex="0" role="spinbutton" aria-label="${n}" aria-valuemin="0" aria-valuemax="${i ? 59 : 23}"><span></span><b></b><span></span></div>`).join(':')}</div>${choices(['5 分钟', '15 分钟', '30 分钟'])}`;
      const setters = all(el, '[role=spinbutton]').map((wheel, i) => {
        let n = 0,
          start;
        const length = i ? 60 : 24;
        function set(value) {
          n = ((value % length) + length) % length;
          wheel.setAttribute('aria-valuenow', n);
          Array.from(wheel.children).forEach((c, j) => (c.textContent = fmt((n + j - 1 + length) % length)));
        }
        function roll(d) {
          set(n + d);
          all(el, 'button').forEach((b) => b.setAttribute('aria-pressed', false));
          if (!reduced())
            q(wheel, 'b').animate([{ translate: '0 ' + Math.sign(d) * 8 + 'px' }, { translate: '0 0' }], {
              duration: 180,
              easing: 'cubic-bezier(.22,.25,0,1)',
            });
        }
        wheel.onkeydown = (e) => {
          if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
            e.preventDefault();
            roll({ ArrowUp: 1, ArrowDown: -1, Home: -n, End: length - 1 - n }[e.key]);
          }
        };
        wheel.onwheel = (e) => {
          e.preventDefault();
          roll(Math.sign(e.deltaY));
        };
        wheel.onpointerdown = (e) => {
          wheel.setPointerCapture(e.pointerId);
          start = { y: e.clientY, moved: false };
        };
        wheel.onpointermove = (e) => {
          if (!wheel.hasPointerCapture(e.pointerId)) return;
          const dy = Math.trunc((start.y - e.clientY) / 22);
          if (dy) {
            roll(dy);
            start.y = e.clientY;
            start.moved = true;
          }
        };
        wheel.onpointerup = (e) => {
          if (start.moved) return;
          const r = wheel.getBoundingClientRect(),
            f = (e.clientY - r.top) / r.height;
          if (f < 0.32 || f > 0.68) roll(f < 0.32 ? -1 : 1);
        };
        return set;
      });
      pick(el, 'button', (i) => setters.forEach((set, j) => set(j === 1 ? [5, 15, 30][i] : 0)), 1);
    },
  );

  demo(
    'edge',
    '上下渐进雾幕',
    'Edge veils',
    'surfaces',
    '5:49-65',
    '滚动照片，点中央按钮比较开关前后画面。',
    '模糊与底色遮罩沿上下边缘渐强，小窗按比例缩短雾幕。',
    { 顶部额外高度: '35dp', 底部高度: '约 117dp', 模糊半径: '24dp' },
    (el) => {
      full(
        el,
        `<div class="mx-pane mx-grid" tabindex="0" aria-label="照片预览">${seq(45, (i) => `<i style="background-position:${(i * 37) % 100}% ${(i * 23) % 100}%;filter:hue-rotate(${((i * 51) % 180) - 50}deg)"></i>`)}</div><i class="mx-fog"></i><i class="mx-fog mx-bottom"></i>${btn('关闭雾幕', 'mx-glass mx-date-add')}`,
      );
      q(el, 'button').onclick = (e) => {
        const off = el.classList.toggle('mx-clear');
        e.currentTarget.textContent = off ? '显示雾幕' : '关闭雾幕';
      };
    },
  );
  demo(
    'push',
    '页面进退场',
    'Page push / pop',
    'motion',
    'OneUiMotion:46-61',
    '点开设置，再点返回，观察前后页的不同位移。',
    '进入时新页从右滑入，旧页后退三分之一并变淡。返回时两页反向移动。',
    { 进入: '450ms', 返回: '400ms', 旧页淡出: '150ms' },
    (el) => {
      full(
        el,
        `<div class="mx-front"><b>设置</b>${card(['显示', '声音'].map((n, i) => btn(sprite(i ? 'volume-2' : 'sun', n), 'mx-row')).join(''))}</div>
    <div class="mx-back" inert><div class="mx-line">${key('chevron-left', '返回')}<b></b></div>${card('<label><span></span>' + range('预览数值') + '</label>')}</div>`,
      );
      const [front, back] = el.children;
      const control = q(back, 'input'),
        values = [75, 52];
      let last = 0;
      control.oninput = () => {
        values[last] = control.valueAsNumber;
        control.style.setProperty('--value', control.value + '%');
        q(back, 'span').textContent = ['亮度', '音量'][last] + ' · ' + control.value + '%';
      };
      onClick(front, 'button', (i, b) => {
        last = i;
        control.value = values[i];
        control.oninput();
        q(back, 'b').textContent = b.textContent;
        back.inert = false;
        front.inert = true;
        q(back, 'button').focus({ preventScroll: true });
      });
      function pop() {
        if (back.inert) return false;
        back.inert = true;
        front.inert = false;
        all(front, 'button')[last].focus({ preventScroll: true });
        return true;
      }
      q(back, 'button').onclick = pop;
      escape(el, pop);
    },
  );

  demo(
    'recoil',
    '按压反馈与提示',
    'Press recoil',
    'motion',
    'Recoil:23-66',
    '按住不同区域比较缩放，悬停或聚焦书本图标查看提示。',
    '按钮、卡片、列表行依次减弱缩放。提示淡入时间取自动效手册。',
    { 按下: '100ms', 松开: '350ms', 提示: '150ms' },
    (el) => {
      el.innerHTML = `<div class="mx-line">${btn('按钮', 'mx-filled')}<output>按住比较</output>${key('book-open', '查看按压说明')}</div>${btn('卡片 · 按下 98%', 'mx-recoil-tile')}${btn('列表行 · 按下 99%', 'mx-recoil-row')}<span role="tooltip">松开后恢复原尺寸</span>`;
      onClick(el, 'button', (i, b) => {
        if (i === 1) {
          b.focus({ preventScroll: true });
          return;
        }
        q(el, 'output').textContent = '按下 ' + [96, 0, 98, 99][i] + '%';
      });
    },
  );
  // 31 regular samples per upstream el_N.txt. Normalize the millisecond x values in el_50.
  const springSteps = {
    5: [
      0, 0.2088, 0.3927, 0.5445, 0.668, 0.7674, 0.8416, 0.8989, 0.941, 0.9715, 0.9919, 1.0053, 1.0135, 1.018,
      1.0196, 1.0195, 1.0183, 1.0163, 1.0142, 1.012, 1.0098, 1.0079, 1.0062, 1.0048, 1.0035, 1.0026, 1.0018,
      1.0013, 1.0008, 1.0005, 1,
    ],
    10: [
      0, 0.2118, 0.4028, 0.567, 0.6924, 0.7974, 0.8728, 0.9307, 0.9726, 0.9993, 1.0167, 1.0267, 1.0312, 1.0319,
      1.0302, 1.0271, 1.0234, 1.0195, 1.0157, 1.0123, 1.0093, 1.0068, 1.0048, 1.0032, 1.002, 1.0011, 1.0004, 1,
      0.9997, 0.9996, 1,
    ],
    20: [
      0, 0.2163, 0.4187, 0.5861, 0.7339, 0.8396, 0.9205, 0.9778, 1.0155, 1.0381, 1.0494, 1.0527, 1.0507, 1.0455,
      1.0387, 1.0315, 1.0245, 1.0182, 1.0129, 1.0084, 1.005, 1.0025, 1.0007, 0.9995, 0.9988, 0.9985, 0.9984,
      0.9984, 0.9986, 0.9988, 1,
    ],
    30: [
      0, 0.2155, 0.4309, 0.6121, 0.7587, 0.872, 0.9563, 1.01, 1.045, 1.062, 1.068, 1.0659, 1.0589, 1.0496,
      1.0395, 1.0297, 1.021, 1.0136, 1.008, 1.0037, 1.0007, 0.9987, 0.9976, 0.9971, 0.997, 0.9972, 0.9976,
      0.998, 0.9985, 0.9989, 1,
    ],
    40: [
      0, 0.2261, 0.4479, 0.6409, 0.7975, 0.9183, 0.9978, 1.0499, 1.078, 1.0882, 1.086, 1.0764, 1.0629, 1.0484,
      1.0341, 1.0225, 1.0129, 1.0053, 1.0001, 0.9969, 0.9951, 0.9945, 0.9946, 0.9952, 0.9961, 0.997, 0.9978,
      0.9986, 0.9992, 0.9997, 1,
    ],
    50: [
      0, 0.1939, 0.4023, 0.5835, 0.7441, 0.8715, 0.9688, 1.039, 1.0868, 1.1092, 1.1158, 1.111, 1.0985, 1.082,
      1.0635, 1.0465, 1.0311, 1.0179, 1.0075, 0.9996, 0.9945, 0.9914, 0.99, 0.9898, 0.9905, 0.9917, 0.9933,
      0.9944, 0.9964, 0.9977, 1,
    ],
    60: [
      0, 0.2462, 0.5094, 0.743, 0.9297, 1.0512, 1.1243, 1.1514, 1.1482, 1.125, 1.0942, 1.0605, 1.0321, 1.0087,
      0.9939, 0.9846, 0.981, 0.9815, 0.9843, 0.9882, 0.9923, 0.996, 0.9989, 1.0008, 1.0019, 1.0024, 1.0023,
      1.002, 1.0015, 1.001, 1,
    ],
    70: [
      0, 0.2581, 0.5782, 0.8379, 1.0366, 1.1544, 1.2015, 1.1945, 1.1556, 1.1028, 1.0511, 1.0093, 0.9808, 0.9672,
      0.9641, 0.9686, 0.9771, 0.9865, 0.9949, 1.0013, 1.0048, 1.0063, 1.0061, 1.0049, 1.0032, 1.0016, 1.0003,
      0.9994, 0.999, 0.9989, 1,
    ],
    80: [
      0, 0.3026, 0.6738, 0.9913, 1.1929, 1.2712, 1.2529, 1.1746, 1.0813, 1.0042, 0.9516, 0.9321, 0.9373, 0.9564,
      0.9796, 0.9995, 1.012, 1.0169, 1.0158, 1.0109, 1.0051, 1.0002, 0.997, 0.9958, 0.9961, 0.9972, 0.9987,
      0.9999, 1.0007, 1.0011, 1,
    ],
    90: [
      0, 0.3779, 0.8757, 1.2346, 1.366, 1.2971, 1.1308, 0.9719, 0.8834, 0.8759, 0.9225, 0.984, 1.0297, 1.0457,
      1.0372, 1.0168, 0.9965, 0.9854, 0.9845, 0.9902, 0.998, 1.0036, 1.0057, 1.0047, 1.0021, 0.9996, 0.9982,
      0.9981, 0.9988, 0.9998, 1,
    ],
  };
  demo(
    'easing',
    '动画曲线与弹性',
    'Easing samples',
    'motion',
    '8:5-18',
    '选择曲线播放小球运动，也可点重播。',
    '弹性曲线源自手册的十组采样路径，统一重采样到 31 点方便比较。时长统一为演示值。',
    { 采样: '31 点', 弹性编号: '5、10 至 90', 演示时长: '990ms' },
    (el) => {
      const curves = {
        默认: '.22,.25,0,1',
        进场: '.22,.5,0,1',
        减速: '.4,.6,0,1',
        退出: '.4,0,1,1',
        对称: '.33,0,.67,1',
        正弦减速: '.17,.17,.2,1',
        轻微越界: '.365,.483,0,1.215',
        线性: '0,0,1,1',
      };
      for (const n of Object.keys(springSteps)) curves['弹性 ' + n] = springSteps[n];
      el.innerHTML = card(
        `<div class="mx-line"><select aria-label="选择动画曲线">${Object.keys(curves)
          .map((n) => '<option>' + n + '</option>')
          .join(
            '',
          )}</select>${btn('重播', 'mx-link')}</div><div class="mx-path"><i></i></div><output></output>`,
      );
      const select = q(el, 'select'),
        ball = q(el, 'i');
      let motion;
      function run() {
        const path = curves[select.value],
          spring = Array.isArray(path);
        q(el, 'output').textContent = spring ? '采样峰值 ' + Math.max(...path) : '曲线 ' + path;
        motion?.cancel();
        if (reduced()) return;
        motion = ball.animate(
          (spring ? path : [0, 1]).map((n) => ({ left: n * 67 + '%' })),
          { duration: 990, easing: spring ? 'linear' : 'cubic-bezier(' + path + ')' },
        );
      }
      select.value = '弹性 50';
      select.onchange = q(el, 'button').onclick = run;
      q(el, 'output').textContent = '采样峰值 ' + Math.max(...springSteps[50]);
    },
  );

  demo(
    'adaptive',
    '手机与平板布局',
    'Adaptive rail',
    'navigation',
    '9:5-29',
    '切换窗口宽度，点不同分类。右侧内容会保留选择。',
    '在缩略布局中比较底部导航、图标侧栏与展开抽屉。尺寸代表模拟窗口。',
    { 紧凑: '低于 600dp', 中等: '600–839dp', 展开: '840dp 起' },
    (el) => {
      const names = ['相册', '音乐', '文件'];
      el.innerHTML = `${choices(['390dp', '720dp', '960dp'])}<div class="mx-window"><div>${['images', 'music-2', 'folder'].map((g, i) => btn(icon(g) + '<span>' + names[i] + '</span>', '', names[i])).join('')}</div><section></section></div>`;
      const w = q(el, 'section').parentElement;
      pick(el, '.mx-choices button', (i) => (w.dataset.size = i));
      pick(
        w,
        'button',
        (i) => {
          q(el, 'section').innerHTML =
            '<b>' +
            names[i] +
            '</b>' +
            seq(
              4,
              (j) =>
                '<small>' +
                [
                  ['相机', '收藏', '旅行', '截图'],
                  ['歌单', '下载', '专辑', '最近播放'],
                  ['图片', '文档', '录音', '视频'],
                ][i][j] +
                '</small>',
            );
        },
        0,
      );
    },
  );

  demo(
    'palette',
    '中性灰与语义色',
    'Semantic grays',
    'surfaces',
    '2:3-20',
    '点击色块查看编号与色值，切换网站主题比较周围底色。',
    '手册的灰阶略带蓝调。白色端用于浅色卡片和深色主文字。',
    { 灰阶: '14 级', 最浅: '#FCFCFF', 最深: '#010102' },
    (el) => {
      const shades = [
        'FCFCFF',
        'F3F3F5',
        'E9E9EC',
        'E4E4E7',
        'CCCCCE',
        'B7B7BB',
        'A3A3A7',
        '848487',
        '636368',
        '4D4D52',
        '3A3A3D',
        '252528',
        '17171A',
        '010102',
      ];
      const tokens = ['01', '05', '10', '15', '20', '30', '40', '50', '60', '70', '80', '90', '95', '100'];
      el.innerHTML = card(
        '<output></output><div class="mx-palette">' +
          shades
            .map(
              (c, i) =>
                `<button type="button" style="background:#${c}" aria-label="灰阶 ${tokens[i]}"></button>`,
            )
            .join('') +
          '</div>',
      );
      pick(el, 'button', (i) => (q(el, 'output').textContent = 'gray_' + tokens[i] + ' · #' + shades[i]), 8);
    },
  );
  demo(
    'type',
    '标题与数字字阶',
    'Type scale',
    'surfaces',
    '3:8-26',
    '选择不同字阶，直接对照粗细和大小。',
    '沿用网站中文字体，数值来自手册。原生字体和字形需在设备上检查。',
    { 大标题: '32sp', 导航标签: '10sp', 大数字: '34–48sp' },
    (el) => {
      const spec = [
        ['大标题', 32, 700, '我的文件'],
        ['副标题', 14, 400, '12 个文件'],
        ['紧凑标题', 20, 700, '设置'],
        ['组标题', 18, 700, '热门分类'],
        ['组标签', 13, 600, '今天'],
        ['行标题', 17, 400, '连接'],
        ['行副标题', 13, 400, '蓝牙'],
        ['正文', 15, 400, '打开自动同步'],
        ['按钮', 15, 600, '安装'],
        ['标签', 14, 500, '全部'],
        ['导航', 10, 700, '主页'],
        ['固定导航', 12, 400, '应用'],
        ['时间戳', 12, 400, '11:30'],
        ['细数字', 44, 300, '07:30'],
        ['粗数字', 40, 700, '98'],
      ];
      el.innerHTML = card(
        '<select aria-label="预览字阶">' +
          spec.map((x) => '<option>' + x[0] + '</option>').join('') +
          '</select><div class="mx-specimen"></div><output></output>',
      );
      const select = q(el, 'select'),
        preview = q(el, '.mx-specimen');
      select.onchange = () => {
        const [, s, w, label] = spec[select.selectedIndex];
        preview.style.fontSize = s + 'px';
        preview.style.fontWeight = w;
        preview.textContent = label;
        q(el, 'output').textContent = s + 'sp · 字重 ' + w;
      };
      select.onchange();
    },
  );
  demo(
    'corners',
    '圆角与层级',
    'Shape elevation',
    'surfaces',
    '4:3-27',
    '选择圆角和高度，比较轮廓与投影。',
    '圆角采用圆弧，阴影由浏览器近似。默认卡片无投影。',
    { 圆角: '8、12、16、26、28、40、46dp 和全圆角', 层级: '0 / 2 / 4 / 8 / 16dp' },
    (el) => {
      el.innerHTML = `<div class="mx-shape"></div><div class="mx-line">${[
        ['圆角', 8, 12, 16, 26, 28, 40, 46, 999],
        ['阴影', 0, 2, 4, 8, 16],
      ]
        .map(
          ([n, ...v]) =>
            `<select aria-label="${n}">${v.map((x) => `<option value="${x}">${n} ${x === 999 ? '胶囊' : x + 'dp'}</option>`).join('')}</select>`,
        )
        .join('')}</div>`;
      const [radius, depth] = all(el, 'select'),
        shape = q(el, '.mx-shape');
      radius.value = 26;
      radius.onchange = depth.onchange = () => {
        shape.style.borderRadius = radius.value + 'px';
        shape.style.boxShadow = '0 ' + depth.value * 0.65 + 'px ' + depth.value * 2 + 'px #10132028';
        shape.textContent = radius.value === '999' ? '胶囊' : radius.value + 'dp';
      };
      radius.onchange();
    },
  );
  demo(
    'atmosphere',
    '氛围渐变与发光卡',
    'Atmospheres',
    'surfaces',
    '2:51-66',
    '切换时钟、家庭、健康、助手的配色。',
    '生活类场景使用柔和径向渐变，示例同时对照发光卡片、渐变标题和明暗配色。色彩为网页近似。',
    { 渐变层: '3 层', 标题: '22–28sp', 内发光: '10–20%' },
    (el) => {
      full(el, card('<b></b><small></small>', 'mx-glow') + choices(['时钟', '家庭', '健康', '助手']));
      pick(el, 'button', (i) => {
        el.dataset.aura = i;
        q(el, 'b').textContent = ['早上好', '欢迎回家', '充满活力', '你可以说'][i];
        q(el, 'small').textContent = [
          '明早 7:30 的闹钟',
          '已连接 4 台设备',
          '已完成今日目标',
          '帮我设一个提醒',
        ][i];
      });
    },
  );

  demo(
    'alarm',
    '闹钟与睡眠时段',
    'Alarm cards',
    'controls',
    '12:5-11',
    '点星期修改重复日期，切换右侧开关，再查看睡眠时段。',
    '闹钟用较细的大号数字，非激活时弱化。睡眠时段把起止时间成对呈现。',
    { 时间: '约 40sp', 样式: '浅灰细体' },
    (el) => {
      el.innerHTML = choices(['闹钟', '睡眠']) + card('', 'mx-alarm');
      const box = q(el, '.mx-alarm');
      let on = true;
      const days = [1, 1, 1, 1, 1, 0, 0];
      pick(el, '.mx-choices button', (i) => {
        if (i) {
          box.innerHTML = ['moon', 'sun']
            .map((glyph, j) => btn(icon(glyph) + '<b>' + (j ? '07:00' : '22:00') + '</b>', 'mx-sleep'))
            .join('');
          onClick(box, 'button', (_, b) => {
            const label = q(b, 'b');
            label.textContent = label.textContent.replace(/:(00|30)$/, (m) => (m === ':00' ? ':30' : ':00'));
          });
        } else {
          box.innerHTML = `<div class="mx-between"><b>07:30</b><button type="button" role="switch" aria-checked="${on}" aria-label="工作日闹钟"></button></div><div class="mx-week">${Array.from(
            '一二三四五六日',
          )
            .map((d, j) => `<button type="button" aria-pressed="${!!days[j]}">${d}</button>`)
            .join('')}</div>`;
          q(box, 'button').onclick = (e) => {
            on = !on;
            e.currentTarget.setAttribute('aria-checked', on);
          };
          onClick(box, '.mx-week button', (j, b) => {
            days[j] = !days[j];
            b.setAttribute('aria-pressed', days[j]);
          });
        }
      });
    },
  );

  demo(
    'stopwatch',
    '秒表与计次',
    'Stopwatch',
    'controls',
    '12:7-10',
    '开始计时后点计次，暂停可重置。',
    '刻度盘与圆形按钮组合，按实际经过时间计算。仅在页面内计时。',
    { 操作: '计次 / 启停', 按钮: '圆形' },
    (el) => {
      el.innerHTML = `<div class="mx-line">${btn('重置', 'mx-orb mx-tonal')}<div class="mx-clock"><output>00:00</output></div>${btn('开始', 'mx-orb mx-filled')}</div><output class="mx-laps">尚未计次</output>`;
      const [lap, start] = all(el, 'button'),
        face = q(el, '.mx-clock'),
        out = q(face, 'output');
      let duration = 0,
        stamp,
        loop,
        count = 0;
      function draw() {
        if (!el.isConnected) {
          clearInterval(loop);
          return;
        }
        const elapsed = duration + (stamp == null ? 0 : performance.now() - stamp);
        out.textContent = fmt(Math.floor(elapsed / 60000)) + ':' + fmt(Math.floor(elapsed / 1000) % 60);
        face.style.setProperty('--secs', (Math.floor(elapsed / 1000) % 60) * 6 + 'deg');
      }
      start.onclick = () => {
        if (stamp == null) {
          stamp = performance.now();
          loop = setInterval(draw, 250);
          lap.textContent = '计次';
          start.textContent = '暂停';
        } else {
          duration += performance.now() - stamp;
          stamp = null;
          clearInterval(loop);
          lap.textContent = '重置';
          start.textContent = '继续';
        }
        draw();
      };
      lap.onclick = () => {
        if (stamp != null) q(el, '.mx-laps').textContent = '第 ' + ++count + ' 次 · ' + out.textContent;
        else {
          duration = count = 0;
          q(el, '.mx-laps').textContent = '尚未计次';
          start.textContent = '开始';
          draw();
        }
      };
    },
  );
  demo(
    'files',
    '分类网格与最近文件',
    'File categories',
    'navigation',
    '12:23-24',
    '点分类，观察下方最近项目变化。',
    '六类入口配彩色圆底，最近项目使用小尺寸横向缩略图带。',
    { 入口: '六个', 布局: '三列示例' },
    (el) => {
      const names = ['下载', '文档', '图片', '音频', '视频', '安装包'];
      el.innerHTML = card(
        '<div class="mx-category">' +
          ['download', 'book-open', 'image', 'music-2', 'play', 'boxes']
            .map((x, i) => btn(sprite(x, names[i])))
            .join('') +
          '</div><div class="mx-recent"></div>',
      );
      pick(
        el,
        'button',
        (i) =>
          (q(el, '.mx-recent').innerHTML =
            '最近' +
            names[i] +
            seq([3, 2, 4, 3, 1, 2][i], (j) => `<i style="background-position:${j * 30}% 50%"></i>`)),
      );
    },
  );
  demo(
    'home',
    '房间与设备磁贴',
    'Device controls',
    'controls',
    '12:32-33',
    '切换房间，点磁贴开关示例设备。再试试五项导航中的带标记入口。',
    '按房间记忆设备状态。五项导航采用 2dp 水平内距，展示圆点、新内容徽标和禁用项。缩略窗口将标签缩成图标。',
    { 布局: '两列', 背景: '天空蓝与桃色', 圆点: '6dp', 禁用透明度: '40%' },
    (el) => {
      full(
        el,
        `<select aria-label="房间"><option>我的客厅</option><option>我的卧室</option></select><div class="mx-devices"></div><output class="mx-home-info" hidden></output>
          <div class="mx-five mx-glass">${['house', 'heart', 'cloud', 'activity', 'menu'].map((g, i) => key(g, ['房间', '收藏', '云端', '记录', '菜单'][i])).join('')}</div>`,
      );
      const control = q(el, 'select'),
        rooms = [
          [true, false],
          [false, true],
        ];
      control.onchange = () => {
        const state = rooms[control.selectedIndex];
        q(el, '.mx-devices').innerHTML = ['台灯', '音箱']
          .map((x, i) => btn(icon(i ? 'volume-2' : 'sun') + x + '<small></small>'))
          .join('');
        all(el, '.mx-devices button').forEach((b, j) => {
          const render = () => {
            b.setAttribute('aria-pressed', state[j]);
            q(b, 'small').textContent = state[j] ? '已开启' : '已关闭';
          };
          b.onclick = () => {
            state[j] = !state[j];
            render();
          };
          render();
        });
      };
      const nav = all(el, '.mx-five button');
      nav[1].classList.add('mx-badge-dot');
      nav[4].classList.add('mx-badge-new');
      nav[2].disabled = true;
      const select = pick(el, '.mx-five button', (i, b) => {
        const info = q(el, '.mx-home-info');
        q(el, '.mx-devices').hidden = !!i;
        info.hidden = !i;
        b.classList.remove('mx-badge-dot', 'mx-badge-new');
        if (i) {
          const state = rooms[control.selectedIndex];
          const active = ['台灯', '音箱'].filter((_, j) => state[j]);
          info.textContent =
            i === 1
              ? '收藏 · 台灯与音箱'
              : i === 3
                ? '开启中 · ' + (active.join('、') || '无设备')
                : '家庭管理 · 2 个房间';
        }
      });
      control.addEventListener('change', () => select(0));
      control.onchange();
    },
  );
  demo(
    'calendar',
    '月历与快速添加',
    'Quick add',
    'input',
    '12:35-38',
    '选择日期，在底部输入标题，点加号或按回车。',
    '日期下方的彩条标注已有日程。小窗显示一个完整月份，输入内容只保留在本次演示中。',
    { 输入胶囊: '46dp', 日期: '示例月份' },
    (el) => {
      const dates = new Map([
        [4, '项目讨论'],
        [15, '旅行'],
        [27, '家庭聚会'],
      ]);
      el.innerHTML = `<div class="mx-between"><b>11 月</b><output></output></div><div class="mx-days">${seq(30, (i) => btn(String(i + 1)))}</div><div class="mx-add mx-glass"><input aria-label="日程标题" maxlength="18">${key('plus', '添加日程')}</div>`;
      const input = q(el, 'input'),
        days = all(el, '.mx-days button');
      let day;
      const select = pick(
        el,
        '.mx-days button',
        (i) => {
          day = i + 1;
          input.placeholder = '添加到 11 月 ' + day + ' 日';
          q(el, 'output').textContent = dates.get(day) || '暂无日程';
          days.forEach((b, j) => b.classList.toggle('mx-event', dates.has(j + 1)));
        },
        26,
      );
      function add() {
        dates.set(day, input.value.trim() || '新增日程');
        input.value = '';
        select(day - 1);
      }
      q(el, '.mx-key').onclick = add;
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing) add();
      };
    },
  );

  demo(
    'notes',
    '笔记缩略图',
    'Note badges',
    'controls',
    '12:35-39',
    '点击笔记切换星标，再点上方筛选。',
    '笔记网格把星标放在缩略图上，切换筛选条件会更新可见数量。',
    { 标记: '星标', 示例布局: '两列' },
    (el) => {
      el.innerHTML =
        choices(['全部', '已收藏']) +
        '<div class="mx-notes">' +
        ['春游计划', '读书清单', '工作安排', '购物清单'].map((n) => btn(n + '<span>★</span>')).join('') +
        '</div><output hidden>尚未收藏笔记</output>';
      const state = [true, false, false, true];
      let filtered;
      function sync() {
        all(el, '.mx-notes button').forEach((b, i) => {
          b.setAttribute('aria-pressed', state[i]);
          b.hidden = filtered && !state[i];
        });
        q(el, 'output').hidden = !filtered || state.some(Boolean);
      }
      pick(el, '.mx-choices button', (i) => {
        filtered = i;
        sync();
      });
      onClick(el, '.mx-notes button', (i) => {
        state[i] = !state[i];
        sync();
      });
    },
  );
  demo(
    'record',
    '录音卡与录制按钮',
    'Recording card',
    'controls',
    '12:35-39',
    '点击播放和暂停，或点红色圆钮模拟录制。',
    '播放图标、时长与转录摘要在同一张卡片。此处仅模拟状态，未调用录音或播放设备。',
    { 录音: '居中圆钮', 操作: '播放 / 录制' },
    (el) => {
      el.innerHTML =
        card(
          `<div class="mx-between"><b>会议纪要</b><small>01:25</small></div><div class="mx-line">${key('play', '模拟播放')}<output>本周的计划有三项…</output></div>`,
        ) + btn('●', 'mx-orb mx-record', '模拟录音');
      let state = -1;
      onClick(el, 'button', (i) => {
        state = state === i ? -1 : i;
        q(el, 'button').innerHTML = icon(state === 0 ? 'pause' : 'play');
        q(el, '.mx-record').textContent = state === 1 ? '■' : '●';
        q(el, 'output').textContent = ['本周的计划有三项…', '模拟播放中', '模拟录音中'][state + 1];
      });
    },
  );

  demo(
    'store',
    '应用轮播与下载',
    'App carousel',
    'surfaces',
    '12:44-46',
    '横向浏览应用，点下载按钮切换已添加状态。',
    '圆角应用图标搭配独立的圆形下载入口。切到游戏区可比较常驻深色背景。',
    { 图标圆角: '24dp', 入口: '圆形按钮' },
    (el) => {
      full(el, choices(['应用商店', '游戏中心']) + '<div class="mx-carousel"></div>');
      const saved = new Set();
      pick(el, '.mx-choices button', (i) => {
        el.classList.toggle('mx-game', !!i);
        q(el, '.mx-carousel').innerHTML = (
          i ? ['云端城堡', '赛车', '远航', '新世界'] : ['旅行', '音乐', '天气', '笔记']
        )
          .map(
            (x, j) =>
              `<div>${icon(['image', 'music-2', 'sun', 'pencil-line'][j])}${x}${key('download', '模拟添加' + x)}</div>`,
          )
          .join('');
        all(el, '.mx-carousel button').forEach((b, j) => {
          const id = i * 4 + j;
          function update() {
            b.innerHTML = icon(saved.has(id) ? 'check' : 'download');
            b.setAttribute('aria-pressed', saved.has(id));
          }
          b.onclick = () => {
            if (saved.has(id)) saved.delete(id);
            else saved.add(id);
            update();
          };
          update();
        });
      });
    },
  );

  demo(
    'assist',
    '语音与文字输入',
    'Assistant prompt',
    'input',
    '12:48-49',
    '点建议填入问题，或输入文字后点发送。空白时点圆钮看模拟聆听。',
    '渐变标题与描边建议在输入前出现。此预览不会访问麦克风，也不会发送输入。',
    { 文字: '青蓝至紫', 操作: '聆听 / 发送' },
    (el) => {
      full(
        el,
        `<b>你可以说</b>${btn('明早七点叫醒我', 'mx-outline')}<div class="mx-add mx-glass"><input aria-label="示例问题" maxlength="22" placeholder="输入问题">${key('activity', '模拟聆听')}</div>`,
      );
      const input = q(el, 'input'),
        action = q(el, '.mx-key');
      input.oninput = () => {
        const ready = !!input.value.trim();
        action.innerHTML = icon(ready ? 'arrow-right' : 'activity');
        action.ariaLabel = ready ? '模拟发送' : '模拟聆听';
        action.classList.toggle('mx-filled', ready);
      };
      q(el, '.mx-outline').onclick = (e) => {
        input.value = e.currentTarget.textContent;
        input.oninput();
        input.focus();
      };
      action.onclick = () => {
        q(el, 'b').textContent = input.value.trim() ? '已完成模拟' : '模拟聆听中';
        input.value = '';
        input.oninput();
      };
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing) action.click();
      };
    },
  );

  demo(
    'quick',
    '快捷面板与通知',
    'Quick panel',
    'overlay',
    '12:51-54',
    '切换快捷控制或通知页。点快捷按钮和媒体磁贴，或清空通知。',
    '用本地背景图模拟壁纸模糊。亮度和音量的竖向胶囊另见滑杆示例。',
    { 面板圆角: '28dp', 开关: '浅色激活' },
    (el) => {
      full(el, choices(['快捷控制', '通知']) + '<div class="mx-quick"></div>');
      const active = [true, false, true, false];
      pick(el, '.mx-choices button', (i) => {
        const box = q(el, '.mx-quick');
        box.classList.toggle('mx-alerts', !!i);
        if (i) {
          box.innerHTML = '<b>提醒事项</b><span>下午三点 · 会议</span>' + btn('清空通知', 'mx-tonal');
          q(box, 'button').onclick = () => (box.innerHTML = '<b>暂无通知</b>');
          return;
        }
        box.innerHTML = ['wifi', 'bluetooth', 'moon', 'play']
          .map((g, j) => key(g, ['无线网络', '蓝牙', '勿扰', '媒体'][j]))
          .join('');
        all(box, 'button').forEach((b, j) => {
          const update = () => {
            b.setAttribute('aria-pressed', active[j]);
            if (j === 3) b.innerHTML = icon(active[j] ? 'pause' : 'play');
          };
          b.onclick = () => {
            active[j] = !active[j];
            update();
          };
          update();
        });
      });
    },
  );

  demo(
    'recent',
    '最近任务与底座',
    'Recents dock',
    'navigation',
    '12:51-55',
    '点任务预览关闭单项，点全部关闭后可从底座重新添加。',
    '任务卡网格和应用底座在同一张壁纸上。所有操作只改动本地示例。',
    { 缩略图: '12dp', 进入缩放: '0.8 → 1' },
    (el) => {
      full(
        el,
        '<div class="mx-tasks"></div>' +
          btn('全部关闭', 'mx-tonal') +
          '<div class="mx-tiny-tabs mx-glass">' +
          ['images', 'music-2', 'folder'].map((x, i) => key(x, '添加任务 ' + (i + 1))).join('') +
          '</div>',
      );
      const box = q(el, '.mx-tasks'),
        labels = ['图库', '音乐', '文件'],
        tasks = new Set([0, 1, 2]);
      function update() {
        box.innerHTML =
          [...tasks].map((i) => btn(labels[i] + ' ×', '', '关闭' + labels[i])).join('') || '无活动应用';
        onClick(box, 'button', (i) => {
          tasks.delete([...tasks][i]);
          update();
        });
        q(el, '.mx-tonal').disabled = !tasks.size;
      }
      onClick(el, '.mx-key', (i) => {
        tasks.add(i);
        update();
      });
      q(el, '.mx-tonal').onclick = () => {
        tasks.clear();
        update();
      };
      update();
    },
  );
  demo(
    'window-blur',
    '跨窗口模糊',
    'Window blur',
    'surfaces',
    'SamsungWindowBlur:52-78',
    '在设备上比较省电模式和正常模式。',
    '浏览器无法跨其他应用窗口采样。参考实现按系统模糊能力决定渲染路径，最后回退至高不透明度背景。',
    { 级别: 'Android / Samsung / 实色' },
  );
  demo(
    'predictive',
    '系统预测返回',
    'Predictive back',
    'motion',
    '6:79-81',
    '在支持预测返回的设备上由屏幕边缘拖动并取消或提交。',
    '系统窗口随手势联动，取消时复位。网页只演示站内页面进退，不接管系统导航。',
    { 阶段: '跟手 / 取消 / 提交' },
  );
  return entries;
})();
