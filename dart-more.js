// Browser approximations of the Flutter one_design_ui public exports, N–Z and foundations.
const dartMore = (() => {
  const entries = [];
  const add = (path, symbol, name, category, params, hint, render, note = '') => {
    const file =
      path.includes('/') || ['app', 'page_route', 'scroll_physics'].includes(path) ? path : 'parts/' + path;
    const id = 'dart-' + path.replaceAll('/', '-').replaceAll('_', '-');
    entries.push({
      id,
      name,
      en: symbol.split(' / ')[0],
      category,
      params,
      try: hint,
      note: note || '此处演示 Flutter 组件的主要交互，数值按逻辑像素理解，内容为本地示例。预览会随容器调整。',
      symbol,
      file: 'packages/one_design_ui/lib/src/' + file + '.dart',
      mount: render,
    });
  };
  const btn = (label, content = label, cls = '') =>
    `<button type="button" aria-label="${label}" class="no-recoil ${cls}">${content}</button>`;
  const glyph = (label, symbol, cls = '') => btn(label, icon(symbol), 'du-glyph ' + cls);
  const box = (html) => `<div class="du-box">${html}</div>`;
  const row = (html) => `<div class="du-row">${html}</div>`;
  const output = '<output aria-live="polite"></output>';
  const q = (el, selector) => el.querySelector(selector),
    all = (el, selector) => [...el.querySelectorAll(selector)];
  const say = (el, text) => (q(el, 'output').textContent = text);
  const set = (el, attr, value) => el.setAttribute('aria-' + attr, value);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(v, b));
  const range = (text, value = 40) =>
    `<input type="range" aria-label="${text}" value="${value}" min="0" max="100">`;
  function select(el, labels, change, index = 0, cls = 'du-options') {
    const group = document.createElement('div');
    group.className = cls;
    group.innerHTML = labels.map((label) => btn(label)).join('');
    el.append(group);
    return wire(group, change, index);
  }
  function wire(group, change, index = 0) {
    const buttons = all(group, 'button');
    const pick = (i) => {
      buttons.forEach((b, k) => set(b, 'pressed', k === i));
      change(i, buttons[i]);
    };
    buttons.forEach((b, i) => (b.onclick = () => pick(i)));
    pick(index);
    return pick;
  }
  function track(el, fn) {
    const bar = q(el, 'input[type=range]');
    bar.oninput = () => {
      bar.style.setProperty('--dv', bar.value + '%');
      fn(+bar.value);
    };
    bar.oninput();
  }
  function drag(el, move, end, start) {
    let active = null;
    el.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      active = e.pointerId;
      el.setPointerCapture(active);
      const r = el.getBoundingClientRect();
      start?.(e, r);
      move(e, r);
    };
    el.onpointermove = (e) => {
      if (active === e.pointerId) move(e, el.getBoundingClientRect());
    };
    el.onlostpointercapture = (e) => {
      if (active === e.pointerId) {
        active = null;
        end?.();
      }
    };
  }
  const floating = (el, trigger, panel, initial = false) => {
    function show(v) {
      set(trigger, 'expanded', v);
      panel.hidden = !v;
      if (!v && panel.contains(document.activeElement)) trigger.focus({ preventScroll: true });
    }
    trigger.onclick = () => show(panel.hidden);
    el.onkeydown = (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        e.preventDefault();
        e.stopPropagation();
        show(false);
      }
    };
    show(initial);
    return show;
  };
  const navLabels = ['首页', '清单', '统计'];
  add(
    'navigation',
    'OneScaffold / OneDestination / OneNavigationBar / OneNavigationRail / OneSideItem',
    '自适应目的地导航',
    'navigation',
    { 侧栏宽度: '76 / 296', 宽屏阈值: '1100', 标签字号: '10.3' },
    '点选不同目的地，再切换下栏、固定栏和两种侧栏。',
    (el) => {
      el.innerHTML = `<div class="du-nav"><div>${output}</div><nav aria-label="示例导航">${navLabels.map((l, i) => btn(l, icon(['house', 'list', 'activity'][i]) + '<span>' + l + '</span>')).join('')}</nav></div>`;
      wire(q(el, 'nav'), (i) => say(el, ['今日推荐', '待办事项', '本周概览'][i]));
      select(el, ['悬浮', '固定', '侧栏', '展开'], (i) => (q(el, '.du-nav').dataset.layout = i));
    },
    '宽度足够时切到常驻侧栏。预览以手动切换和缩小后的布局展示四种形态。',
  );
  add(
    'number_field',
    'OneNumberField',
    '加减数字框',
    'input',
    { 步长: '1', 演示范围: '0–12' },
    '点击加减按钮，或直接输入数量。',
    (el) => {
      el.innerHTML = box(
        '<strong>提醒次数</strong>' +
          row(
            glyph('减少', 'chevron-left') +
              '<input aria-label="次数" type="number" min="0" max="12" value="3">' +
              glyph('增加', 'chevron-right'),
          ),
      );
      const [less, more] = all(el, 'button'),
        field = q(el, 'input');
      function update(n) {
        const v = clamp(Math.round(n), 0, 12);
        field.value = v;
        less.disabled = v === 0;
        more.disabled = v === 12;
      }
      field.onchange = () => update(+field.value);
      less.onclick = () => update(+field.value - 1);
      more.onclick = () => update(+field.value + 1);
    },
  );
  add(
    'otp_field',
    'OneOtpField',
    '分格数字输入',
    'input',
    { 默认长度: '6', 格距: '8' },
    '点任意格，输入六个示例数字。试试退格、粘贴或遮蔽数字。',
    (el) => {
      el.innerHTML = box(
        '<strong>输入练习码</strong><label class="du-code"><input aria-label="六位练习码" inputmode="numeric" autocomplete="off" maxlength="6">' +
          '<span></span>'.repeat(6) +
          '</label>' +
          output +
          btn('遮蔽数字'),
      );
      const input = q(el, 'input'),
        b = q(el, 'button');
      let hidden = false;
      function sync() {
        input.value = input.value.replace(/\D/g, '').slice(0, 6);
        all(el, 'span').forEach((s, i) => {
          s.textContent = input.value[i] ? (hidden ? '•' : input.value[i]) : '';
          s.classList.toggle('du-current', i === input.value.length);
        });
        say(el, input.value.length === 6 ? '输入完成' : input.value.length + ' / 6');
      }
      input.oninput = sync;
      b.onclick = () => {
        hidden = !hidden;
        b.textContent = hidden ? '显示数字' : '遮蔽数字';
        sync();
      };
      sync();
    },
    '仅供练习，任意六个数字均可。预览不收发短信，也不校验或保存输入。',
  );
  add(
    'page',
    'OnePage',
    '页面最大宽度',
    'navigation',
    { 卡片上限: '1200', 表单上限: '760' },
    '拖动模拟屏幕宽度，比较卡片和表单的最大内容宽度。',
    (el) => {
      el.innerHTML =
        '<div class="du-outline"><b>我的文件</b><i></i><i></i></div>' + output + range('模拟窗口宽度', 75);
      let mode = 0;
      const input = q(el, 'input');
      track(el, (n) => {
        const size = 400 + n * 12,
          limit = mode ? 760 : 1200;
        el.firstChild.style.width = clamp(Math.min(size, limit) / size) * 100 + '%';
        say(el, '窗口 ' + size + ' · 内容 ' + Math.min(size, limit));
      });
      select(el, ['卡片', '表单'], (i) => {
        mode = i;
        input.oninput();
      });
    },
  );
  add(
    'pagination',
    'OnePagination / OnePageDots',
    '翻页按钮和页标',
    'navigation',
    { 页标间距: '4', 演示页数: '5' },
    '用两端箭头或数字跳转，观察页标同步变化。',
    (el) => {
      el.innerHTML = box(
        output +
          row(
            glyph('前一页', 'chevron-left') +
              Array.from({ length: 5 }, (_, i) => btn(i + 1)).join('') +
              glyph('后一页', 'chevron-right'),
          ) +
          '<div class="du-pips">' +
          '<i></i>'.repeat(5) +
          '</div>',
      );
      const keys = all(el, 'button');
      let n = 0;
      function show(next) {
        n = clamp(next, 0, 4);
        keys[0].disabled = !n;
        keys[6].disabled = n === 4;
        all(el, 'i').forEach((d, i) => {
          d.classList.toggle('du-current', i === n);
          set(keys[i + 1], 'pressed', i === n);
        });
        say(el, '第 ' + (n + 1) + ' 页');
      }
      keys.forEach((b, i) => (b.onclick = () => show(i === 0 ? n - 1 : i === 6 ? n + 1 : i - 1)));
      show(1);
    },
  );
  add(
    'password_field',
    'OnePasswordField',
    '失焦隐藏的密码框',
    'input',
    { 失焦隐藏: '默认开启', 演示内容: '固定样例' },
    '点右侧切换样例的显示状态，再点预览内空白处隐藏。',
    (el) => {
      el.innerHTML = box(
        '<strong>示例文字</strong>' +
          row(
            '<input type="password" aria-label="固定样例" value="Hello Atlas!" readonly>' +
              glyph('显示样例', 'lock'),
          ) +
          '<small>仅展示固定样例</small>',
      );
      const f = q(el, 'input'),
        b = q(el, 'button');
      function show(v) {
        f.type = v ? 'text' : 'password';
        set(b, 'pressed', v);
        set(b, 'label', v ? '隐藏样例' : '显示样例');
      }
      b.onclick = () => show(f.type === 'password');
      el.onfocusout = (e) => {
        if (!el.contains(e.relatedTarget)) show(false);
      };
      el.onpointerdown = (e) => {
        if (!e.target.closest('button,input')) show(false);
      };
    },
    '使用固定只读文本观察显隐，省略自动填充、输入与校验。',
  );
  add(
    'pickers',
    'OneRulerPicker / OneDialPicker / OneWheelColumn / OneWheelPicker',
    '刻度尺、旋钮与滚轮',
    'input',
    { 标尺范围: '0–100', 大刻度间隔: '10', 滚轮可见项: '5' },
    '切换控件，在标尺上横拖、沿旋钮转动，或上下拖动滚轮。聚焦后可按方向键。',
    (el) => {
      el.innerHTML =
        '<div class="du-picker" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label="调整数值"></div>' +
        output;
      const p = el.firstChild;
      let mode = 0,
        n = 50;
      function show(next) {
        n = clamp(Math.round(next), 0, 100);
        p.dataset.kind = mode;
        p.style.setProperty('--dial', n * 2.7 - 135 + 'deg');
        p.style.setProperty('--tick', -n * 5 + 'px');
        p.innerHTML =
          mode === 2
            ? [-2, -1, 0, 1, 2]
                .map((k) => '<span>' + (n + k >= 0 && n + k <= 100 ? n + k : '–') + '</span>')
                .join('')
            : '<i></i>';
        set(p, 'valuenow', n);
        say(el, n + ' / 100');
      }
      let x, y, old;
      drag(
        p,
        (e, r) => {
          const a = (Math.atan2(e.clientX - r.x - r.width / 2, r.y + r.height / 2 - e.clientY) * 180) / Math.PI;
          show(
            mode === 0 ? old + (x - e.clientX) / 5 : mode === 1 ? (a + 135) / 2.7 : old + (y - e.clientY) / 12,
          );
        },
        null,
        (e) => {
          x = e.clientX;
          y = e.clientY;
          old = n;
        },
      );
      p.onkeydown = (e) => {
        if (e.key.startsWith('Arrow')) {
          e.preventDefault();
          show(n + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? -1 : 1));
        }
      };
      select(el, ['标尺', '旋钮', '滚轮'], (i) => {
        mode = i;
        show(n);
      });
    },
    '三种选择器共享演示值。旋钮按预览空间缩小，滚轮用一个数值列展示。',
  );
  add(
    'popover',
    'OnePopover / OneHoverCard',
    '点击与悬停浮卡',
    'overlay',
    { 浮层宽度: '320', 悬停卡宽度: '300' },
    '点击联系人打开浮卡，或在悬停模式移入鼠标。触屏可点按。',
    (el) => {
      el.innerHTML =
        btn('联系人', icon('user-round') + '通讯录', 'du-action') +
        '<div class="du-callout"><b>李明</b><small>收藏的联系人 · 家人</small></div>';
      const [b, p] = el.children;
      const show = floating(el, b, p, true);
      select(el, ['点按', '悬停'], (i) => {
        show(i === 0);
        b.onpointerenter = i
          ? (e) => {
              if (e.pointerType === 'mouse') show(true);
            }
          : null;
        b.onpointerleave = i
          ? (e) => {
              if (e.pointerType === 'mouse') show(false);
            }
          : null;
      });
    },
  );
  add(
    'progress',
    'OneProgressBar / OneSpinner / OneProgressRing',
    '任务进度指示器',
    'controls',
    { 确定进度高度: '3.9', 等待高度: '2.2', 循环: '1980ms' },
    '切换等待和确定进度，拖动调整完成比例。',
    (el) => {
      el.innerHTML = box(
        row('<i class="du-ring"></i>' + output) + '<div class="du-meter"><i></i></div>' + range('完成比例', 68),
      );
      track(el, (n) => {
        el.style.setProperty('--pct', n + '%');
        say(el, n + '%');
      });
      select(el, ['确定进度', '等待'], (i) => {
        el.classList.toggle('du-wait', !!i);
        q(el, 'input').disabled = !!i;
        if (i) say(el, '正在载入');
        else q(el, 'input').oninput();
      });
    },
  );
  add(
    'range_slider',
    'OneRangeSlider / OneRangeValues',
    '双端区间滑杆',
    'controls',
    { 默认数值: '0–1', 旋钮直径: '20', 演示间隔: '0.1' },
    '分别拖动起点和终点，或用 Tab 键选中任一滑块后按方向键。',
    (el) => {
      el.innerHTML = box(
        '<strong>选取区间</strong>' +
          output +
          '<div class="du-range"><i></i>' +
          range('起点', 25) +
          range('终点', 75) +
          '</div>',
      );
      const [a, b] = all(el, 'input');
      function refresh() {
        el.style.setProperty('--da', a.value + '%');
        el.style.setProperty('--d-end', b.value + '%');
        say(el, (a.value / 100).toFixed(2) + ' – ' + (b.value / 100).toFixed(2));
      }
      a.oninput = () => {
        a.value = Math.min(+a.value, b.value - 10);
        refresh();
      };
      b.oninput = () => {
        b.value = Math.max(+b.value, +a.value + 10);
        refresh();
      };
      refresh();
    },
  );
  add(
    'rating',
    'OneRating',
    '整星和半星评分',
    'controls',
    { 默认星数: '5', 星形尺寸: '24' },
    '拖动星星或按数字键打分。切换半星与只读状态。',
    (el) => {
      el.innerHTML = box(
        '<div class="du-stars" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="5" aria-label="星级">★★★★★<i>★★★★★</i></div>' +
          output,
      );
      const stars = q(el, '.du-stars');
      let mode = 0,
        val = 3;
      function change(v) {
        val = clamp(mode === 1 ? Math.round(v * 2) / 2 : Math.round(v), 0, 5);
        stars.firstChild.nextSibling.style.width = val * 20 + '%';
        set(stars, 'valuenow', val);
        say(el, val + ' 星');
      }
      drag(stars, (e, r) => {
        if (mode !== 2) change((5 * (e.clientX - r.x)) / r.width);
      });
      stars.onkeydown = (e) => {
        if (mode === 2) return;
        if (/^[0-5]$/.test(e.key)) change(+e.key);
        else if (e.key.startsWith('Arrow')) {
          e.preventDefault();
          change(val + (['ArrowUp', 'ArrowRight'].includes(e.key) ? 1 : -1) * (mode ? 0.5 : 1));
        }
      };
      select(el, ['整星', '半星', '只读'], (i) => {
        mode = i;
        set(stars, 'readonly', i === 2);
        if (i !== 2) change(val);
      });
    },
  );
  add(
    'refresh_indicator',
    'OneRefreshIndicator',
    '下拉重新载入',
    'motion',
    { 指示直径: '36', 演示触发距离: '54' },
    '向下拉列表再松手，或点刷新。',
    (el) => {
      el.innerHTML = box(
        '<div class="du-pull"><i class="du-ring"></i><div><strong>最近更新</strong>' +
          output +
          '</div></div>' +
          btn('刷新'),
      );
      const p = q(el, '.du-pull'),
        button = q(el, 'button');
      let delta = 0,
        start,
        round = 0;
      function reset() {
        p.style.setProperty('--pull', '0px');
        delta = 0;
      }
      function refresh() {
        if (button.disabled) return;
        button.disabled = true;
        p.style.setProperty('--pull', '48px');
        setTimeout(() => {
          reset();
          say(el, '已刷新 ' + ++round + ' 次');
          button.disabled = false;
        }, 780);
      }
      button.onclick = refresh;
      drag(
        p,
        (e) => {
          if (!button.disabled) {
            delta = clamp(e.clientY - start, 0, 65);
            p.style.setProperty('--pull', delta + 'px');
          }
        },
        () => {
          if (!button.disabled) delta >= 54 ? refresh() : reset();
        },
        (e) => (start = e.clientY),
      );
      say(el, '向下拉动刷新');
    },
    '用本地计数表示加载完成，无需联网。',
  );
  add(
    'reorderable_list',
    'OneReorderableList',
    '拖拽排序行',
    'input',
    { 拖动方式: '把手 / 长按', 演示行数: '3' },
    '按住右侧把手拖动，或聚焦把手后按上下键。',
    (el) => {
      const items = ['工作', '个人', '旅行'];
      el.innerHTML = box(items.map((v) => row('<span>' + v + '</span>' + glyph('移动' + v, 'menu'))).join(''));
      const group = el.firstChild;
      function move(a, b) {
        const item = items.splice(a, 1)[0];
        items.splice(b, 0, item);
        all(group, 'span').forEach((s, i) => {
          s.textContent = items[i];
          set(s.nextElementSibling, 'label', '移动' + items[i]);
        });
      }
      all(group, 'button').forEach((b, i) => {
        let idx;
        drag(
          b,
          (e) => {
            const r = group.getBoundingClientRect(),
              j = clamp(Math.floor((3 * (e.clientY - r.y)) / r.height), 0, 2);
            if (j !== idx) {
              move(idx, j);
              idx = j;
            }
          },
          () => set(b, 'pressed', false),
          () => {
            idx = i;
            set(b, 'pressed', true);
          },
        );
        b.onkeydown = (e) => {
          const dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
          if (!dir) return;
          e.preventDefault();
          const j = clamp(i + dir, 0, 2);
          move(i, j);
          all(group, 'button')[j].focus();
        };
      });
    },
    '此处使用把手拖动与键盘调序，不接管长按整行的浏览器操作。',
  );
  add(
    'scroll_area',
    'OneScrollArea',
    '滚动区域',
    'navigation',
    { 焦点进入: '120ms', 焦点离开: '160ms' },
    '切换纵向和横向，滚动内容并试用浏览器滚动条。',
    (el) => {
      el.innerHTML =
        '<div class="du-scroll" role="region" aria-label="滚动内容" tabindex="0">' +
        ['山川', '湖泊', '森林', '岛屿', '沙漠', '城市'].map((s) => '<b>' + s + '</b>').join('') +
        '</div>';
      select(el, ['纵向', '横向'], (i) => el.firstChild.classList.toggle('du-horizontal', !!i));
    },
    '滚动条粗细与显隐受浏览器和操作系统控制。',
  );
  add(
    'search_field',
    'OneSearchField',
    '可取消的搜索栏',
    'input',
    { 可选形态: '悬浮 / 行内' },
    '输入“山”筛选地点，试试清除和取消。',
    (el) => {
      el.innerHTML =
        row(
          '<label class="du-field">' +
            icon('search') +
            '<input type="search" placeholder="搜索地点" aria-label="搜索地点">' +
            glyph('清除', 'x') +
            '</label>' +
            btn('取消'),
        ) + output;
      const input = q(el, 'input'),
        [clear, cancel] = all(el, 'button');
      input.oninput = () => {
        say(el, ['黄山', '庐山', '西湖'].filter((s) => s.includes(input.value)).join(' · ') || '无匹配地点');
        clear.hidden = !input.value;
      };
      clear.onclick = () => {
        input.value = '';
        input.oninput();
        input.focus();
      };
      cancel.onclick = () => {
        clear.onclick();
        input.blur();
      };
      input.oninput();
      select(el, ['行内', '悬浮'], (i) => q(el, 'label').classList.toggle('du-float', !!i));
    },
  );
  add(
    'section_header',
    'OneSectionHeader',
    '带点线的组标题',
    'surfaces',
    { 点线: '默认关闭' },
    '切换标题后的点线，再点右侧展开更多内容。',
    (el) => {
      el.innerHTML = row('<strong>常用工具</strong><i></i>' + btn('展开')) + box('计算器');
      const b = q(el, 'button');
      b.onclick = () => {
        const v = b.textContent === '展开';
        b.textContent = v ? '收起' : '展开';
        q(el, '.du-box').textContent = v ? '计算器 · 日历 · 时钟' : '计算器';
      };
      select(el, ['普通', '点线'], (i) => q(el, 'i').classList.toggle('du-dots', !!i));
    },
  );
  add(
    'segmented',
    'OneSegmentedButton / OneSegment',
    '等分与紧凑分段',
    'controls',
    { 展开: '默认关闭', 选中: '单项' },
    '点按分段选择时间范围，再切换宽度模式。',
    (el) => {
      el.innerHTML = output;
      select(el, ['日', '周', '月'], (i) => say(el, ['6,240 步', '48,352 步', '189,050 步'][i]));
      select(el, ['紧凑', '等分'], (i) => el.children[1].classList.toggle('du-full', !!i));
    },
  );
  add(
    'select',
    'OneSelect / OneSelectItem / OneMenu / OneMenuEntry',
    '选单与命令菜单',
    'overlay',
    { 默认对齐: '末端', 选项状态: '选中 / 禁用 / 危险' },
    '点排序按钮选择，再打开三点菜单试试命令。',
    (el) => {
      el.innerHTML =
        row(
          btn('选择排序', '名称 ' + icon('chevron-right'), 'du-action') +
            glyph('命令菜单', 'ellipsis-vertical'),
        ) +
        '<div class="du-list"></div>' +
        output;
      const [b, m] = all(el, 'button'),
        p = q(el, '.du-list');
      let index = 0;
      function open(commands) {
        const labels = commands ? ['重命名', '复制', '移除'] : ['名称', '日期', '大小'];
        p.innerHTML = labels.map((t, i) => btn(t, (commands ? '' : i === index ? '✓ ' : '') + t)).join('');
        p.hidden = false;
        el.lastChild.hidden = true;
        all(p, 'button').forEach((item, i) => {
          if (commands && i === 1) item.disabled = true;
          if (commands && i === 2) item.classList.add('du-danger');
          item.onclick = () => {
            if (!commands) {
              index = i;
              b.innerHTML = labels[i] + icon('chevron-right');
            }
            say(el, '已选 · ' + labels[i]);
            p.hidden = true;
            el.lastChild.hidden = false;
          };
        });
      }
      b.onclick = () => open(false);
      m.onclick = () => open(true);
      open(false);
    },
  );
  add(
    'sheet',
    'OneSheet / OneSideSheet',
    '底部与侧面面板',
    'overlay',
    { 打开位置: '底部 / 开始侧 / 结束侧' },
    '切换弹出方向，点完成收起后可重新打开。',
    (el) => {
      el.innerHTML =
        btn('打开面板', '打开面板', 'du-action') + box('<strong>编辑地点</strong>南山公园' + btn('完成'));
      const b = el.firstChild,
        p = b.nextElementSibling;
      const show = floating(el, b, p, true);
      p.lastChild.onclick = () => show(false);
      select(el, ['底部', '左侧', '右侧'], (i) => {
        show(true);
        p.dataset.side = i;
      });
    },
    '预览显示面板相对页面的位置和出入状态。系统返回键、遮罩层及焦点管理由 Flutter 导航层处理。',
  );
  add(
    'skeleton',
    'OneSkeleton',
    '骨架占位',
    'motion',
    { 默认高度: '96', 周期: '900ms' },
    '点按切换加载中与已加载状态。',
    (el) => {
      el.innerHTML = box('<i></i><strong>夏日行程</strong><small>湖畔公园 · 08:00</small>');
      select(el, ['载入中', '已加载'], (i) => el.firstChild.classList.toggle('du-blank', !i));
    },
  );
  add(
    'slider',
    'OneSlider',
    '按住增厚的滑动条',
    'controls',
    { 轨高: '14', 按住增厚: '32%', 旋钮最小直径: '20', 刻度上限: '12 档' },
    '按住拖动，切换分档或警示模式。',
    (el) => {
      el.innerHTML = box(output + range('调节亮度', 60));
      const bar = q(el, 'input');
      select(el, ['连续', '分档', '警示'], (i) => {
        bar.step = i === 1 ? 10 : 1;
        bar.classList.toggle('du-stepped', i === 1);
        track(el, (n) => {
          say(el, n + '%');
          bar.classList.toggle('du-red', i === 2 && n >= 80);
        });
      });
    },
    '采用 OneFeel 的默认轨高。以十等分和 80% 警示作为示例配置。',
  );
  add(
    'sound_bars',
    'OneSoundBars',
    '语音波形定位',
    'controls',
    { 波峰圆角: '1.5', 演示时长: '21 秒' },
    '点波形定位或拖动下方进度，调整已读长度。',
    (el) => {
      el.innerHTML = box(
        '<div class="du-bars">' +
          Array.from(
            { length: 36 },
            (_, i) => `<i style="height:${17 + 72 * Math.abs(Math.cos(i * 0.67) * Math.sin(i * 0.28))}%"></i>`,
          ).join('') +
          '</div>' +
          row(output + range('语音定位')),
      );
      const b = q(el, '.du-bars'),
        input = q(el, 'input'),
        bars = all(b, 'i');
      track(el, (n) => {
        say(el, Math.round(n * 0.21) + 's');
        bars.forEach((v, i) => v.classList.toggle('du-current', i < (bars.length * n) / 100));
      });
      drag(b, (e, r) => {
        input.value = clamp((e.clientX - r.x) / r.width) * 100;
        input.oninput();
      });
    },
    '使用本地合成的波形值说明时间定位，不访问麦克风或播放声音。',
  );
  add(
    'sparkline',
    'OneSparkline',
    '无轴趋势线',
    'surfaces',
    { 宽度: '96', 高度: '28', 边距: '3.5' },
    '点选三种趋势查看线条变化。',
    (el) => {
      el.innerHTML = box(
        row(
          output +
            '<svg width="96" height="28" viewBox="0 0 96 28"><polyline stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" fill="none"/></svg>',
        ),
      );
      select(el, ['上涨', '下跌', '波动'], (i) => {
        say(el, ['+18.2%', '−7.9%', '+0.4%'][i]);
        q(el, 'polyline').setAttribute(
          'points',
          [
            [22, 19, 21, 15, 6, 10, 4],
            [5, 4, 11, 14, 10, 22, 24],
            [18, 8, 21, 5, 20, 11, 16],
          ][i]
            .map((n, i) => 4 + i * 14.6 + ',' + n)
            .join(' '),
        );
      });
    },
  );
  add(
    'split_button',
    'OneSplitButton / OneSplitAction',
    '双区操作按钮',
    'controls',
    { 默认大小: 'medium' },
    '点左侧执行主要操作，右侧打开更多选择。',
    (el) => {
      el.innerHTML =
        row(btn('保存') + glyph('更多保存方式', 'chevron-right')) +
        '<div class="du-list">' +
        btn('另存副本') +
        btn('保存到云端') +
        '</div>' +
        output;
      const [save, m, ...others] = all(el, 'button'),
        show = floating(el, m, el.children[1]);
      for (const b of [save, ...others])
        b.onclick = () => {
          show(false);
          say(el, '已选择「' + b.textContent + '」');
        };
      say(el, '草稿 · 本地示例');
    },
  );
  add(
    'split_view',
    'OneSplitView',
    '可调双栏布局',
    'navigation',
    { 起始比例: '50%', 默认方向: '横向' },
    '拖动分界线，或聚焦后按方向键。切换上下布局继续调整。',
    (el) => {
      el.innerHTML =
        '<div class="du-split"><b>目录</b><span tabindex="0" role="separator" aria-label="分栏位置" aria-valuemin="20" aria-valuemax="80"></span><b>详情</b></div>';
      const wrap = el.firstChild,
        d = q(el, 'span');
      let axis = 0,
        n = 50;
      function update(v) {
        n = clamp(Math.round(v), 20, 80);
        set(d, 'valuenow', n);
        wrap.style.setProperty('--pct', n + '%');
      }
      drag(d, (e) => {
        const r = wrap.getBoundingClientRect();
        update(100 * (axis ? (e.clientY - r.y) / r.height : (e.clientX - r.x) / r.width));
      });
      d.onkeydown = (e) => {
        if (e.key.startsWith('Arrow')) {
          e.preventDefault();
          update(n + (['ArrowUp', 'ArrowLeft'].includes(e.key) ? -5 : 5));
        }
      };
      select(el, ['左右', '上下'], (i) => {
        axis = i;
        wrap.classList.toggle('du-vertical', !!i);
        set(d, 'orientation', i ? 'horizontal' : 'vertical');
        update(n);
      });
    },
  );
  add(
    'stretch',
    'OneStretch / OneScrollBehavior / OneScrollPhysics',
    '弹性滚动边界',
    'motion',
    { 方向: '垂直 / 水平' },
    '按住内容往外拉，松开观察回弹。可按按钮重放。',
    (el) => {
      el.innerHTML = box('<strong>最近打开</strong><small>文档 · 视频 · 音乐</small>') + btn('重放回弹');
      const p = el.firstChild;
      let start, axis;
      function scale(n) {
        p.style.transform = 'scale' + (axis ? 'X' : 'Y') + '(' + (1 + clamp(n) * 0.18) + ')';
      }
      drag(
        p,
        (e) => {
          scale(((axis ? e.clientX : e.clientY) - start) / 114);
        },
        () => {
          p.style.transition = '';
          scale(0);
        },
        (e) => {
          start = axis ? e.clientX : e.clientY;
          p.style.transition = 'none';
        },
      );
      select(el, ['纵向', '横向'], (i) => (axis = i));
      el.children[1].onclick = () => {
        scale(1);
        setTimeout(() => scale(0), 300);
      };
    },
    '缩放端部卡片演示拉伸效果。预览最大拉伸 18%，设备惯性和平台滚动物理由 Flutter 提供。',
  );
  add(
    'stat',
    'OneStat / OneStatTrend',
    '变化量与趋势',
    'surfaces',
    { 上升为正向: '默认开启' },
    '选择支出或收入，再点数值切换涨跌。',
    (el) => {
      el.innerHTML = btn('切换涨跌', '<small></small><b>¥ 1,280</b>' + output, 'du-box');
      let up = true,
        mode;
      function paint() {
        q(el, 'small').textContent = mode ? '本月支出' : '本月收入';
        say(el, up ? '↗ 12.4%' : '↘ 12.4%');
        q(el, 'output').className = up === !!mode ? 'du-danger' : 'du-good';
      }
      el.firstChild.onclick = () => {
        up = !up;
        paint();
      };
      select(el, ['收入', '支出'], (i) => {
        mode = i;
        paint();
      });
    },
  );
  add(
    'status_view',
    'OneStatusView',
    '页面状态与操作',
    'surfaces',
    { 密度: '普通 / 紧凑' },
    '切换空白和出错状态，尝试刷新。',
    (el) => {
      el.innerHTML = box('');
      select(el, ['空白', '错误', '紧凑'], (i) => {
        el.firstChild.innerHTML =
          icon(i === 1 ? 'cloud' : 'folder') +
          '<b>' +
          (i === 1 ? '连接已断开' : '暂无文件') +
          '</b>' +
          btn('重新载入');
        el.firstChild.classList.toggle('du-compact', i === 2);
        el.firstChild.querySelector('button').onclick = () =>
          (el.firstChild.innerHTML = icon('check') + '已更新示例文件');
      });
    },
  );
  add(
    'step_progress',
    'OneStepProgress',
    '分步完成进度',
    'controls',
    { 标记大小: '28' },
    '点击下一步推进任务，到终点后重新开始。',
    (el) => {
      el.innerHTML = box(row('<i></i><i></i><i></i>') + output + btn('下一步'));
      const b = q(el, 'button');
      let n = 0;
      function paint() {
        all(el, 'i').forEach((d, i) => {
          d.textContent = i < n ? '✓' : i + 1;
          d.classList.toggle('du-current', i <= n);
        });
        say(el, ['选择', '确认', '完成'][n]);
        b.textContent = n === 2 ? '重新开始' : '下一步';
      }
      b.onclick = () => {
        n = (n + 1) % 3;
        paint();
      };
      paint();
    },
  );
  add(
    'swap',
    'OneSwap',
    '内容交替',
    'motion',
    { 示例内容: '图标 / 文字' },
    '点按按钮切换收藏状态，观察图标和文案的替换。',
    (el) => {
      el.innerHTML = btn('切换收藏', '', 'du-action');
      const b = el.firstChild;
      let saved = true;
      b.onclick = () => {
        saved = !saved;
        b.innerHTML = '<span>' + icon(saved ? 'check' : 'heart') + (saved ? '已收藏' : '收藏') + '</span>';
        set(b, 'pressed', saved);
      };
      b.click();
    },
  );
  add(
    'swipe_actions',
    'OneSwipeActions / OneSwipeAction / OneSwipeActionsController',
    '双向侧滑操作',
    'controls',
    { 默认完整滑动: '开启' },
    '左右拖动行，或用下方按钮展开操作。完整划过可直接执行。',
    (el) => {
      el.innerHTML =
        '<div class="du-swipe">' +
        btn('标星') +
        btn('移除') +
        btn('示例邮件', '周末出行计划') +
        '</div>' +
        output;
      const [a, b, c] = all(el, 'button');
      let x = 0,
        offset = 0;
      function shift(next) {
        offset = next;
        c.style.transform = 'translateX(' + offset + 'px)';
      }
      function act(v) {
        say(el, v ? '已标星 · 示例邮件' : '已移除 · 示例邮件');
        shift(0);
      }
      a.onclick = () => act(true);
      b.onclick = () => act(false);
      drag(
        c,
        (e) => shift(e.clientX - x),
        () => {
          c.style.transition = '';
          if (Math.abs(offset) > el.clientWidth * 0.74) act(offset > 0);
          else shift(Math.abs(offset) < 28 ? 0 : Math.sign(offset) * 74);
        },
        (e) => {
          x = e.clientX - offset;
          c.style.transition = 'none';
          say(el, '');
        },
      );
      select(el, ['右划', '关闭', '左划'], (i) => shift((1 - i) * 74), 1);
    },
  );
  add(
    'table',
    'OneTable / OneTableColumn',
    '条纹数据表',
    'surfaces',
    { 列权重: '默认 1', 行条纹: '默认关闭' },
    '切换行条纹，比较普通列和右对齐数值列。',
    (el) => {
      el.innerHTML =
        '<table><thead><tr><th>类别</th><th>数量</th><th>占用</th></tr></thead><tbody>' +
        [
          ['照片', '83', '285 MB'],
          ['音乐', '16', '41 MB'],
          ['视频', '9', '2.3 GB'],
        ]
          .map((line) => '<tr>' + line.map((v) => '<td>' + v + '</td>').join('') + '</tr>')
          .join('') +
        '</tbody></table>';
      select(el, ['普通', '条纹'], (i) => el.firstChild.classList.toggle('du-striped', !!i));
    },
  );
  add(
    'tabs',
    'OneTab / OneTabBar',
    '等分标签栏',
    'navigation',
    { 等分: '默认开启' },
    '选择不同标签，再比较按内容宽度排布时的变化。',
    (el) => {
      el.innerHTML =
        '<div class="du-tabs">' +
        ['照片', '共享相册', '收藏'].map((s, i) => btn(s, s + (i === 1 ? ' · 3' : ''))).join('') +
        '</div>' +
        output;
      wire(el.firstChild, (i) => say(el, ['全部照片', '已分享给家人', '收藏的照片'][i]));
      select(el, ['等分', '紧凑'], (i) => el.firstChild.classList.toggle('du-full', !i));
    },
  );
  add(
    'tag',
    'OneTag',
    '状态标签配色',
    'surfaces',
    { 默认状态: 'neutral' },
    '切换选中和未选中，观察不同语义颜色的对比度。',
    (el) => {
      el.innerHTML = box(row('<span>默认</span><span>正常</span><span>警告</span><span>错误</span>'));
      select(el, ['普通', '激活'], (i) => el.firstChild.classList.toggle('du-current', !!i));
    },
  );
  add(
    'tag_input',
    'OneTagInput',
    '多值标签输入',
    'input',
    { 提交方式: '回车 / 逗号', 演示上限: '4 个' },
    '输入标签，回车或逗号确认。点标签移除，空输入时可按退格。',
    (el) => {
      el.innerHTML = box(
        '<b>个人兴趣</b><div class="du-tags"></div><input aria-label="新增兴趣" placeholder="输入兴趣，回车添加" maxlength="12">',
      );
      const values = ['骑行', '旅行'],
        field = q(el, 'input');
      function paint() {
        const tags = q(el, '.du-tags');
        tags.replaceChildren();
        for (const v of values) {
          const b = document.createElement('button');
          b.textContent = v + ' ×';
          b.onclick = () => {
            values.splice(values.indexOf(v), 1);
            paint();
          };
          tags.append(b);
        }
        field.disabled = values.length >= 4;
      }
      field.onkeydown = (e) => {
        if (e.isComposing) return;
        if (['Enter', ',', '，'].includes(e.key)) {
          e.preventDefault();
          const s = field.value.trim();
          if (s && !values.includes(s)) values.push(s);
          field.value = '';
          paint();
        } else if (e.key === 'Backspace' && !field.value) {
          values.pop();
          paint();
        }
      };
      paint();
    },
  );
  add(
    'text_field',
    'OneTextField / OneFieldButton',
    '带清除键的文本框',
    'input',
    { 默认行数: '1', 状态: '可编辑 / 只读 / 错误' },
    '修改名称或用尾部按钮清空，再切换只读。',
    (el) => {
      el.innerHTML = box(
        '<small>设备名称</small>' +
          row('<input aria-label="设备名称" value="Galaxy" maxlength="20">' + glyph('清空', 'x')) +
          output,
      );
      const f = q(el, 'input'),
        b = q(el, 'button');
      f.oninput = () => {
        const ok = !!f.value.trim();
        set(f, 'invalid', !ok);
        say(el, ok ? '' : '此处需要名称');
      };
      b.onclick = () => {
        f.value = '';
        f.oninput();
        f.focus();
      };
      select(el, ['编辑', '只读'], (i) => {
        b.disabled = f.readOnly = !!i;
      });
    },
  );
  add(
    'timeline',
    'OneTimeline / OneTimelineEntry / OneTimelineStatus',
    '垂直时间线',
    'surfaces',
    { 状态: '完成 / 进行 / 等待 / 错误', 标记间距: '14' },
    '推进订单状态，或在配送途中模拟错误。',
    (el) => {
      el.innerHTML = box(['订单确认', '配送中', '已签收'].map((t) => row('<i></i>' + t)).join(''));
      select(el, ['配送中', '已签收', '异常'], (n) =>
        all(el, 'i').forEach((b, i) => {
          const state = !i || n === 1 ? 'done' : i === 2 ? 'next' : n === 2 ? 'error' : 'current';
          b.dataset.state = state;
          b.textContent = state === 'done' ? '✓' : state === 'error' ? '−' : '';
        }),
      );
    },
  );
  add(
    'toast',
    'OneToaster / showOneToast',
    '浮动通知',
    'overlay',
    { 普通时长: '4s', 带操作时长: '10s', 持续模式: '手动关闭' },
    '触发不同通知，观察自动消失和撤销按钮。',
    (el) => {
      el.innerHTML = output;
      const toast = el.firstChild;
      toast.hidden = true;
      let timer;
      function show(n) {
        clearTimeout(timer);
        toast.hidden = false;
        toast.textContent = ['已保存修改', '已移动文件', '正在同步'][n];
        if (n) {
          const b = document.createElement('button');
          b.textContent = n === 2 ? '关闭' : '撤销';
          b.onclick = () => {
            clearTimeout(timer);
            if (n === 2) toast.hidden = true;
            else {
              toast.textContent = '已撤销';
              timer = setTimeout(() => (toast.hidden = true), 1800);
            }
          };
          toast.append(b);
        }
        if (n !== 2) timer = setTimeout(() => (toast.hidden = true), n ? 10000 : 4000);
      }
      const buttons = document.createElement('div');
      buttons.className = 'du-options';
      buttons.innerHTML = ['普通', '可撤销', '持续'].map((t) => btn(t)).join('');
      el.append(buttons);
      all(buttons, 'button').forEach((b, i) => (b.onclick = () => show(i)));
    },
  );
  add(
    'toolbar',
    'OneToolbar / OneToolbarDivider',
    '分隔工具条',
    'controls',
    { 默认方向: '水平', 外框: '默认显示' },
    '切换布局，点按任一工具查看选择状态。',
    (el) => {
      el.innerHTML =
        '<div class="du-tools">' +
        glyph('编辑', 'pencil-line') +
        glyph('添加', 'plus') +
        '<i></i>' +
        glyph('分享', 'share-2') +
        '</div>' +
        output;
      wire(el.firstChild, (_, b) => say(el, b.getAttribute('aria-label')));
      select(el, ['平铺', '悬浮', '竖排'], (i) => (el.firstChild.dataset.mode = i));
    },
  );
  add(
    'tooltip',
    'OneTooltip',
    '指向提示',
    'overlay',
    { 触发: '悬停 / 聚焦 / 长按' },
    '悬停或聚焦图标，触屏可长按或点击。',
    (el) => {
      el.innerHTML =
        row(['cloud', 'folder', 'bell'].map((s, i) => glyph(['备份', '文件夹', '提醒'][i], s)).join('')) +
        output;
      let timer;
      const o = q(el, 'output');
      all(el, 'button').forEach((b) => {
        const show = () => {
          clearTimeout(timer);
          o.textContent = b.getAttribute('aria-label');
          o.hidden = false;
          o.style.left = b.offsetLeft + b.offsetWidth / 2 + 'px';
          timer = setTimeout(() => (o.hidden = true), 2300);
        };
        b.onmouseenter = b.onfocus = b.onclick = show;
        b.onpointerdown = () => {
          clearTimeout(timer);
          timer = setTimeout(show, 350);
        };
        b.onpointercancel =
          b.onmouseleave =
          b.onblur =
            () => {
              clearTimeout(timer);
              o.hidden = true;
            };
      });
      o.hidden = true;
    },
  );
  add(
    'tour',
    'OneTour / OneTourStep',
    '分步引导',
    'overlay',
    { 目标留白: '6', 圆角: '18' },
    '按下一步在三个目标之间移动，最后可重新开始。',
    (el) => {
      el.innerHTML =
        row(['plus', 'share-2', 'download'].map((s) => '<i>' + icon(s) + '</i>').join('')) +
        box(output + btn('下一步'));
      const b = q(el, 'button');
      let n = 0;
      function show() {
        all(el, 'i').forEach((v, i) => v.classList.toggle('du-current', n === i));
        say(el, n + 1 + '/3 · ' + ['添加照片', '分享给家人', '保存到本地'][n]);
        b.textContent = n === 2 ? '重新开始' : '下一步';
      }
      b.onclick = () => {
        n = (n + 1) % 3;
        show();
      };
      show();
    },
  );
  add(
    'tree',
    'OneTree / OneTreeController',
    '层级树选择',
    'navigation',
    { 状态: '展开 / 折叠 / 选中' },
    '展开文件夹并选择一个子项，折叠后保留选择。',
    (el) => {
      el.innerHTML =
        box(
          ['相册', '文档']
            .map(
              (t, i) =>
                `<details ${i ? '' : 'open'}><summary>${t}</summary>${(i ? ['收据', '合同'] : ['相机', '截图']).map((n) => btn(n)).join('')}</details>`,
            )
            .join(''),
        ) + output;
      wire(el.firstChild, (_, b) => say(el, '已选择 · ' + b.textContent));
    },
  );
  add(
    'work_mark',
    'OneWorkMark / OneWorkState',
    '工作状态标记',
    'controls',
    { 默认大小: '20', 笔画比例: '0.135' },
    '点击状态名称或两侧方向键，浏览六种状态。',
    (el) => {
      el.innerHTML = box(
        row(
          glyph('上一个', 'chevron-left') +
            btn('切换状态', '<i></i>' + output) +
            glyph('下一个', 'chevron-right'),
        ),
      );
      const [a, b, c] = all(el, 'button');
      let n = 0;
      function show(i) {
        n = (i + 6) % 6;
        const mark = q(el, 'i');
        mark.dataset.state = n;
        mark.textContent = ['', '', 'Ⅱ', '✓', '×', '?'][n];
        say(el, ['等待', '处理中', '暂停', '完成', '失败', '需确认'][n]);
      }
      a.onclick = () => show(n - 1);
      b.onclick = c.onclick = () => show(n + 1);
      show(1);
    },
  );
  add(
    'theme/colors',
    'OneColors / OneTone / OneTheme / OneThemeData / OneApp',
    '应用配色层级',
    'surfaces',
    { 浅色画布: '#F3F3F5', 深色画布: '#000000', 默认强调: '#387AFF' },
    '切换主题，比较页面、卡片和面板底色。',
    (el) => {
      el.innerHTML = '<div class="du-swatches"></div>';
      select(el, ['浅色', '深色'], (i) => {
        el.firstChild.innerHTML = (i ? ['#000000', '#171719', '#1B1B1C'] : ['#F3F3F5', '#FCFCFE', '#F6F6F7'])
          .map(
            (c, j) =>
              `<b style="background:${c};color:${i ? 'white' : 'black'}">${['页面', '卡片', '面板'][j]} · ${c}</b>`,
          )
          .join('');
      });
    },
    '此处只展示应用主题提供的颜色角色。Flutter 应用根节点、路由和国际化依赖由宿主提供。',
  );
  add(
    'theme/text_theme',
    'OneTextTheme',
    '字阶样张',
    'surfaces',
    { 显示数值: '40 / 48', 大标题: '31.5 / 40', 正文: '17.8 / 24' },
    '点下方切换展示、标题、正文和说明四种文字。',
    (el) => {
      el.innerHTML = box('<b></b>' + output);
      select(el, ['数字', '标题', '正文', '说明'], (i) => {
        const b = q(el, 'b'),
          s = [40, 31.5, 17.8, 13.1][i],
          h = [48, 40, 24, 17][i];
        b.style.cssText = 'font-size:' + s + 'px;line-height:' + h + 'px;font-weight:' + (i < 2 ? 600 : 400);
        b.textContent = ['09:43', '显示', '屏幕亮度', '根据环境光自动调整'][i];
        say(el, s + ' / ' + h);
      });
    },
    '数值为字体大小与行高。预览使用浏览器字体，未嵌入 Figtree。',
  );
  add(
    'face/face',
    'OneFace / OneCorners / OneLift / OneSurface',
    '阴影与外轮廓',
    'surfaces',
    { 默认半径: '26', 阴影级数: '4' },
    '切换悬浮高度，点卡片切换圆角。',
    (el) => {
      el.innerHTML = btn('切换圆角', '收藏的照片', 'du-face');
      const b = el.firstChild;
      b.onclick = () => b.classList.toggle('du-flat');
      select(el, ['无', '轻微', '低', '高'], (i) => (b.dataset.lift = i));
    },
    '比较不同投影的视觉层次。CSS 圆角和阴影近似展示 Flutter 绘制行为。',
  );
  add(
    'face/glow',
    'OneGlow / OneGlowGround / OneGround / OneGlass / OneFeel',
    '柔光背景与玻璃',
    'surfaces',
    { 柔光强度: '默认 1', 玻璃: '标准 / 实色' },
    '切换底色，拖动改变柔光强度。',
    (el) => {
      el.innerHTML = box('<strong>今日步数</strong><b>8,345</b>') + range('柔光强度', 60);
      track(el, (n) => el.style.setProperty('--pct', n + '%'));
      select(el, ['玻璃', '实色'], (i) => el.firstChild.classList.toggle('du-flat', !!i));
    },
    '用网页径向渐变近似柔光。透明度、模糊和色彩鲜明度由原库主题统一配置。',
  );
  add(
    'page_route',
    'OnePageRoute',
    '页面推进与退出',
    'motion',
    { 推进: '370ms', 退出: '340ms', 淡化: '150ms', 视差: '30%' },
    '点击打开或返回，切换过渡类型。',
    (el) => {
      el.innerHTML = '<div class="du-route">' + btn('打开相册') + btn('返回图库') + '</div>';
      const [a, b] = all(el, 'button');
      const show = (v) => {
        el.firstChild.classList.toggle('du-go', v);
        a.inert = v;
        b.inert = !v;
      };
      a.onclick = () => show(true);
      b.onclick = () => show(false);
      select(el, ['推进', '淡化'], (i) => {
        show(false);
        el.firstChild.classList.toggle('du-fade', !!i);
      });
    },
    '预览只处理按钮触发的进退场，Android 系统返回手势依赖平台。',
  );
  add(
    'icons/icons',
    'OneIcon / OneIconData / OneIcons',
    '轮廓和填充图标',
    'surfaces',
    { 默认视口: '24 × 24' },
    '点选图标查看名称，切换填充方式。',
    (el) => {
      el.innerHTML =
        row(
          ['house', 'folder', 'bell', 'user-round']
            .map((s, i) => glyph(['home', 'folder', 'bell', 'user'][i], s))
            .join(''),
        ) + output;
      wire(el.firstChild, (_, b) => say(el, b.getAttribute('aria-label')));
      select(el, ['轮廓', '填充'], (i) => el.firstChild.classList.toggle('du-solid', !!i));
    },
    '演示默认视口与填充方式。使用图鉴已有图形作样张，原始图标路径和方向属性请查源文件。',
  );
  return entries;
})();
