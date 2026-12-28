// Independent, local-data illustrations of the SESL AndroidX widgets at the Atlas revision.
const axextraMore = (() => {
  const entries = [];
  const path = (module, widget, part = 'widget', ext = 'java') => {
    const picker = module.startsWith('picker-');
    const lib = picker ? 'picker' : module === 'glance-oneui-common' ? 'glance' : module;
    return `${lib}/${module}/src/main/java/androidx/${lib}/${part}/${widget}.${ext}`;
  };
  const basic = (file, dir) => path('picker-basic', 'Sesl' + file, dir);
  const color = (file) =>
    path('picker-color', 'Sesl' + file).replace('/androidx/picker/', '/androidx/picker3/');
  const apps = (file) => path('picker-app', 'SeslAppPicker' + file, 'widget', 'kt');
  function add(id, category, name, en, file, symbol, params, hint, note, mount) {
    entries.push({ id: 'axextra-' + id, category, name, en, file, symbol, params, try: hint, note, mount });
  }
  const wrap = (n, d) => ((n % d) + d) % d;
  const items = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const key = (label, content, cls = '') =>
    `<button class="${cls}" type="button" aria-label="${label}">${content}</button>`;
  const btn = (label, cls) => key(label, label, cls);
  const symbol = (name, label) => key(label, icon(name), 'xe-icon');
  const buttons = (el, fn) =>
    Array.from(el.querySelectorAll('button')).forEach((b, i) => (b.onclick = () => fn(i, b)));
  function options(el, labels, choose, start = 0) {
    el.innerHTML = `<div class="xe-options">${labels.map((l) => btn(l, 'no-recoil')).join('')}</div><div class="xe-demo"></div>`;
    const all = [...el.querySelectorAll('button')],
      demo = el.lastElementChild;
    const update = (i) => {
      all.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      demo.replaceChildren();
      choose(demo, i);
    };
    all.forEach((b, i) => (b.onclick = () => update(i)));
    update(start);
  }
  function slide(track, move, axis = 'x') {
    let start;
    track.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || e.button !== 0 || e.target.closest('button')) return;
      start = axis === 'x' ? e.clientX : e.clientY;
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointerup', (e) => {
      if (!track.hasPointerCapture(e.pointerId) || start === undefined) return;
      const delta = (axis === 'x' ? e.clientX : e.clientY) - start;
      start = undefined;
      if (Math.abs(delta) > 16) move(Math.sign(-delta));
    });
  }
  const range = (text, max, n, min = 0) =>
    `<input aria-label="${text}" type="range" min="${min}" max="${max}" value="${n}">`;
  function watch(slider, f) {
    slider.oninput = () => {
      const v = slider.valueAsNumber;
      slider.style.setProperty('--value', ((v - slider.min) / (slider.max - slider.min)) * 100 + '%');
      f(v);
    };
    slider.oninput();
  }
  const row = (name, tag = '') => `<div class="xe-row">${name}<small>${tag}</small></div>`;
  const files = [
    '最近使用',
    '相机',
    '截屏',
    '文档',
    '下载',
    '蓝牙',
    '录音',
    '影片',
    '音乐',
    '归档',
    '云盘',
    '回收站',
  ];
  const rows = () => files.map((n, i) => row(n, 12 + i * 3)).join('');
  const names = ['相册', '音乐', '天气', '时钟', '云盘', '设置'];
  const signs = ['images', 'music-2', 'sun', 'timer', 'cloud', 'settings'];
  const badge = (i) =>
    `<i class="xe-badge" style="--badge:${['#ef5667', '#784dc7', '#ed902a', '#3c7cea', '#05a189', '#6a758e'][i]}">${icon(signs[i])}</i>`;
  const scroller = (body, cls = '') => `<div tabindex="0" class="xe-scroll ${cls}">${body}</div>`;
  const ordinal = (n) => String(n).padStart(2, '0');
  add(
    'legacy',
    'input',
    '旧版应用视图',
    'AppPickerView modes',
    path('apppickerview', 'AppPickerView'),
    'AppPickerView',
    { 列表形态: '7 种', 网格形态: '2 种', 样例应用: '6 个' },
    '通过下拉框切换九种模式，尝试全选、开关或单选。',
    '独立的 apppickerview 包提供普通行、操作按钮、复选、单选、开关及网格。只使用示例应用。',
    (el) => {
      const modes = [
        '列表',
        '带操作按钮',
        '复选',
        '复选与全选',
        '单选',
        '开关',
        '开关与全选',
        '网格',
        '网格复选',
      ];
      el.innerHTML = `<select aria-label="应用呈现方式">${modes.map((v, i) => `<option value="${i}">${v}</option>`).join('')}</select><div class="xe-legacy xe-scroll"></div>`;
      const select = el.firstElementChild,
        list = el.lastElementChild;
      function reset() {
        const mode = Number(select.value),
          grid = mode >= 7,
          all = mode === 3 || mode === 6;
        const checked = new Set([0]);
        const paint = () => {
          for (const b of list.querySelectorAll('button')) {
            const id = Number(b.dataset.n),
              active = id < 0 ? checked.size === 6 : checked.has(id);
            b.setAttribute('aria-pressed', active);
            b.querySelector('em').innerHTML =
              mode === 1
                ? active
                  ? '已添加'
                  : '添加'
                : [5, 6].includes(mode)
                  ? ''
                  : mode === 4
                    ? active
                      ? '◉'
                      : '○'
                    : active
                      ? icon('check')
                      : [2, 3, 8].includes(mode)
                        ? '○'
                        : '';
          }
        };
        list.classList.toggle('xe-app-grid', grid);
        list.classList.toggle('xe-toggle', mode === 5 || mode === 6);
        list.innerHTML = items(all ? 7 : 6, (j) => {
          const i = all ? j - 1 : j;
          return `<button type="button" data-n="${i}">${i < 0 ? '全部应用' : badge(i) + names[i]}<em></em></button>`;
        });
        buttons(list, (_, b) => {
          const i = Number(b.dataset.n),
            old = checked.has(i);
          if (i < 0) {
            if (checked.size === 6) checked.clear();
            else names.forEach((_, k) => checked.add(k));
          } else if ([0, 4, 7].includes(mode)) {
            checked.clear();
            checked.add(i);
          } else if (old) checked.delete(i);
          else checked.add(i);
          paint();
        });
        paint();
      }
      select.value = 3;
      select.onchange = reset;
      reset();
    },
  );
  add(
    'apps',
    'input',
    '应用分组选择',
    'App list strategies',
    apps('ListView'),
    'SeslAppPickerListView',
    { 选择策略: '多选 / 单选 / 限量', 限选示例: '2 个' },
    '切换选择策略，再点分组标题展开或收起。',
    '分组来自示例数据。限量模式达到上限后保留已选项可操作。',
    (el) => {
      options(el, ['多选', '单选', '限选'], (box, m) => {
        const picks = new Set([0]);
        box.innerHTML = `<div class="xe-scroll">${['常用', '系统'].map((label, j) => `<details open><summary>${label}</summary>${items(3, (k) => key(names[k + 3 * j], badge(k + 3 * j) + names[k + 3 * j] + icon('check'), 'xe-pick'))}</details>`).join('')}</div>`;
        function paint() {
          box.querySelectorAll('button').forEach((b, i) => {
            b.setAttribute('aria-pressed', picks.has(i));
            b.disabled = m === 2 && picks.size >= 2 && !picks.has(i);
          });
        }
        buttons(box, (i) => {
          if (m === 1) {
            picks.clear();
            picks.add(i);
          } else if (picks.has(i)) picks.delete(i);
          else picks.add(i);
          paint();
        });
        paint();
      });
    },
  );
  add(
    'app-grid',
    'input',
    '应用网格与移除',
    'App grid',
    apps('GridView'),
    'SeslAppPickerGridView',
    { 布局: '自适应网格', 示例列数: '3 列' },
    '搜索应用，选择多个项目，再切到移除视图。',
    '以图标、复选网格和已选项目移除三种形态展示应用。状态只保留在当前预览中。',
    (el) => {
      const selected = new Set([0, 1, 4]);
      options(
        el,
        ['图标', '复选', '移除'],
        (box, m) => {
          box.innerHTML =
            '<input type="search" aria-label="搜索应用" placeholder="搜索应用"><div class="xe-app-grid"></div>';
          const field = box.firstElementChild,
            grid = box.lastElementChild;
          function render() {
            grid.innerHTML = names
              .map(
                (name, i) =>
                  `<button type="button" aria-label="${name}" aria-pressed="${selected.has(i)}" ${!name.includes(field.value) || (m === 2 && !selected.has(i)) ? 'hidden' : ''}>${badge(i)}${m ? name : ''}<em>${m === 2 ? '×' : selected.has(i) ? '✓' : ''}</em></button>`,
              )
              .join('');
            if (!grid.querySelector('button:not([hidden])')) grid.innerHTML = '<small>暂无应用</small>';
            buttons(grid, (i) => {
              if (selected.has(i)) selected.delete(i);
              else selected.add(i);
              render();
              grid.querySelectorAll('button')[i]?.focus({ preventScroll: true });
            });
          }
          field.oninput = render;
          render();
        },
        1,
      );
    },
  );
  const wheel = (label, read, step) => {
    const el = document.createElement('div');
    el.className = 'xe-wheel';
    el.innerHTML =
      key('上一个' + label, '') +
      `<b tabindex="0" role="group" aria-label="${label}"></b>` +
      key('下一个' + label, '');
    const paint = () => [...el.children].forEach((node, i) => (node.textContent = read(i - 1)));
    el.repaint = paint;
    buttons(el, (i) => step(i ? 1 : -1));
    el.onkeydown = (e) => {
      if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        step(e.key === 'ArrowUp' ? -1 : 1);
      }
    };
    slide(el, step, 'y');
    return el;
  };
  const dayName = (d) => `${d.getMonth() + 1}月${d.getDate()}日 周${'日一二三四五六'[d.getDay()]}`;
  const dayShift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  add(
    'date-span',
    'input',
    '日期范围与整周',
    'Date range',
    basic('DatePicker'),
    'SeslDatePicker',
    { 选择: '起点 / 终点 / 整周', 周首日: '周日（示例）' },
    '点两个日期设置区间，切换整周后任选一天。',
    '示例使用 2026 年 2 月，正好四周。第二次点击早于起点时重新选起点，周模式一次选择七天。',
    (el) => {
      options(el, ['区间', '整周'], (box, m) => {
        box.innerHTML = `<output></output><div class="xe-month">${items(28, (i) => btn(i + 1))}</div>`;
        let a = 8,
          b = 14;
        function paint() {
          box.firstElementChild.textContent = `2月${a}日${b ? ' 至 ' + b + '日' : ' · 请选择终点'}`;
          box.querySelectorAll('button').forEach((node, i) => {
            node.setAttribute('aria-pressed', i + 1 === a || i + 1 === b);
            node.classList.toggle('xe-between', i + 1 > a && i + 1 < b);
          });
        }
        buttons(box, (i) => {
          if (m) {
            a = Math.floor(i / 7) * 7 + 1;
            b = a + 6;
          } else if (b || i + 1 < a) {
            a = i + 1;
            b = null;
          } else b = i + 1;
          paint();
        });
        paint();
      });
    },
  );
  add(
    'date-spin',
    'input',
    '日期滚轮组合',
    'Spinning date',
    basic('SpinningDatePicker'),
    'SeslSpinningDatePicker / SeslDatePickerSpinnerLayout',
    { 单列: '连续日期', 三列: '年 / 月 / 日' },
    '点相邻日期或上下拖动中间行，试试跨月和跨年。',
    '三列使用日期选择器的年月日布局，切换到单列时连续移动整个日期。公历示例不绑定系统农历接口。',
    (el) => {
      let d = new Date(2026, 11, 31);
      options(el, ['连续日期', '年月日'], (box, m) => {
        box.className = 'xe-demo xe-wheels';
        function changed(k, n) {
          if (k === 2 || !m) d = dayShift(d, n);
          else {
            const y = d.getFullYear() + (k === 0 ? n : 0),
              month = d.getMonth() + (k === 1 ? n : 0);
            d = new Date(y, month, Math.min(d.getDate(), new Date(y, month + 1, 0).getDate()));
          }
          for (const el of box.children) el.repaint();
        }
        const read = (k, n) =>
          !m
            ? dayName(dayShift(d, n))
            : k === 0
              ? d.getFullYear() + n + '年'
              : k === 1
                ? 1 + wrap(d.getMonth() + n, 12) + '月'
                : 1 +
                  wrap(d.getDate() - 1 + n, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()) +
                  '日';
        for (let i = 0; i < (m ? 3 : 1); i++)
          box.append(
            wheel(
              m ? '年月日'[i] : '日期',
              (n) => read(i, n),
              (n) => changed(i, n),
            ),
          );
        changed(2, 0);
      });
    },
  );
  add(
    'time-step',
    'input',
    '五分钟步进',
    'Minute intervals',
    basic('TimePicker'),
    'SeslTimePicker.set5MinuteInterval',
    { 分钟间隔: '1 / 5 分钟', 预览: '24 小时制' },
    '切换步进，再点相邻值或拖动任一列。',
    '切换至五分钟档时向下对齐到五的倍数。示例采用 24 小时制，整点进位方便查看差别。',
    (el) => {
      let t = 21 * 60 + 53;
      options(
        el,
        ['逐分钟', '每五分钟'],
        (box, m) => {
          const size = m ? 5 : 1;
          box.className = 'xe-demo xe-wheels';
          const change = (n) => {
            t = wrap(t + n, 1440);
            box.querySelectorAll('.xe-wheel').forEach((x) => x.repaint());
          };
          box.append(
            wheel(
              '小时',
              (n) => ordinal(wrap(Math.floor(t / 60) + n, 24)),
              (n) => change(n * 60),
            ),
            ':',
            wheel(
              '分钟',
              (n) => ordinal(wrap(t + n * size, 60)),
              (n) => change(n * size),
            ),
          );
          change(-(t % size));
        },
        1,
      );
    },
  );
  add(
    'confirm',
    'overlay',
    '日期与时间确认',
    'Picker dialogs',
    basic('DatePickerDialog', 'app'),
    'SeslDatePickerDialog / SeslTimePickerDialog',
    { 提交: '完成', 回退: '取消', 预览: '公历 / 24 小时' },
    '修改日期或时间，分别试试取消和完成。',
    '日期与时间选择器的确认行为在卡片内演示，输入部分使用浏览器本地控件。',
    (el) => {
      const values = ['2026-12-31', '21:30'];
      options(el, ['日期', '时间'], (box, i) => {
        function open() {
          box.innerHTML = `<div class="xe-confirm"><input aria-label="选择${i ? '时间' : '日期'}" type="${i ? 'time' : 'date'}" value="${values[i]}" required><div>${btn('取消')}${btn('完成')}</div></div>`;
          buttons(box, (j) => {
            const input = box.querySelector('input');
            if (j) {
              if (!input.reportValidity()) return;
              values[i] = input.value;
            }
            box.innerHTML = btn(values[i] + ' · 更改', 'xe-cta');
            box.firstElementChild.onclick = open;
          });
        }
        open();
      });
    },
  );
  add(
    'goal',
    'input',
    '睡眠目标环',
    'Sleep goal wheel',
    basic('CircularSeekBarView'),
    'SeslCircularSeekBarView',
    { 起点颜色: '#8587FE', 终点颜色: '#FFA700', 演示步长: '30 分钟' },
    '调节就寝时间和睡眠时长，比较内圈的固定目标。',
    '内圈目标为 22:00 至 06:00。外圈随滑杆变化，演示预览时段与目标时段的差异。',
    (el) => {
      el.innerHTML = `<div class="xe-goal"><div><b></b></div><section>就寝时间${range('就寝时间', 47, 44)}睡眠时长${range('睡眠时长', 26, 16, 2)}</section></div>`;
      const [start, span] = el.querySelectorAll('input');
      function paint() {
        const time = (n) => ordinal(Math.floor(n / 2) % 24) + (n % 2 ? ':30' : ':00');
        el.querySelector('b').innerHTML = time(+start.value) + '<br>' + time(+start.value + +span.value);
        el.style.setProperty('--start', +start.value * 7.5 + 'deg');
        el.style.setProperty('--span', +span.value * 7.5 + 'deg');
      }
      watch(start, paint);
      watch(span, paint);
    },
  );

  // Numeric RGB values in column order, from the swatch table in SeslColorSwatchView.
  const palette =
    'ffffff cccccc b3b3b3 999999 828282 666666 4d4d4d 333333 1a1a1a 000000 ffa8a8 ff6b6b ff3d3d ff1414 ff0000 fa0000 db0000 a80000 5c0000 330000 ffd4a8 ffb56b ff9c38 ff880f ff8000 fa7d00 db6e00 a85400 5c2e00 331a00 ffffa8 ffff66 ffff38 ffff00 ffff00 fafa00 dbdb00 a3a300 5c5c00 333300 a8ffa8 66ff66 38ff38 0aff0a 00ff00 00fa00 00db00 00a300 005c00 003300 a8ffcb 66ffa3 38ff88 0fff6f 00ff66 00f562 00db58 00a341 005c25 003314 a8ffff 66ffff 3dffff 0affff 00ffff 00f5f5 00dbdb 00a3a3 005c5c 003333 a8d4ff 6bb5ff 389cff 148aff 0080ff 007dfa 006edb 0054a8 003161 001a33 a8a8ff 6b6bff 3838ff 0a0aff 0000ff 0000fa 0000db 0000a8 000061 000033 cba8ff a66bff 8838ff 6f0fff 6600ff 6400fa 5800db 4300a8 25005c 140033 ffa8ff ff66ff ff38ff ff0fff ff00ff fa00fa db00db a800a8 610061 330033'.split(
      ' ',
    );
  add(
    'swatch',
    'input',
    '经典色块面板',
    'Color swatches',
    path('picker-color', 'SeslColorSwatchView'),
    'SeslColorSwatchView',
    { 颜色位置: '11 列 × 10 行', 色值: 'RGB' },
    '点击色块，或聚焦选中色块后使用方向键。',
    '按旧版 picker 的原始色值表排列。选中的色块显示双层描边，色值同步更新。',
    (el) => {
      el.innerHTML = `<div class="xe-swatches">${palette.map((s, i) => `<button type="button" class="no-recoil" style="background:#${s}" aria-label="第${Math.floor(i / 10) + 1}列第${(i % 10) + 1}行 #${s}"></button>`).join('')}</div><output></output>`;
      const sw = el.querySelectorAll('button');
      function change(i) {
        sw.forEach((b, j) => {
          b.setAttribute('aria-pressed', i === j);
          b.tabIndex = i === j ? 0 : -1;
        });
        el.lastElementChild.textContent = '#' + palette[i].toUpperCase();
      }
      buttons(el, (i) => change(i));
      el.onkeydown = (e) => {
        const diff = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -10, ArrowRight: 10 }[e.key];
        if (!diff) return;
        e.preventDefault();
        const i = wrap([...sw].indexOf(e.target) + diff, 110);
        change(i);
        sw[i].focus();
      };
      change(72);
    },
  );
  add(
    'spectrum',
    'input',
    '色谱与明度',
    'Spectrum and value',
    color('ColorSpectrumView'),
    'SeslColorSpectrumView / SeslGradientColorSeekBar',
    { 坐标: '色相 / 饱和度', 触点色相: '0–350°', 明度: '0–100' },
    '点击并拖动色谱，或用方向键调节光标。下方滑动条控制明度。',
    '色谱背景从红色转一圈回到红色。按源码的触点映射，横向选择范围为 0 至 350 度。明度独立调节。',
    (el) => {
      el.innerHTML = `<button class="xe-spectrum no-recoil" type="button" aria-label="拖动色谱或使用方向键"><i></i></button>${range('明度', 100, 84)}<output></output>`;
      const plane = el.firstElementChild;
      let h = 0.61,
        s = 0.73;
      function paint() {
        const l = +el.querySelector('input').value;
        const value = [5, 3, 1]
          .map((n) => {
            const k = (n + (350 * h) / 60) % 6;
            return Math.round(l * 2.55 * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))))
              .toString(16)
              .padStart(2, '0');
          })
          .join('')
          .toUpperCase();
        plane.firstElementChild.style.cssText = `left:${h * 100}%;top:${s * 100}%;background:#${value}`;
        plane.style.setProperty('--light', l / 100);
        el.lastElementChild.textContent = '#' + value + ' · 明度 ' + l + '%';
      }
      const clamp = (n) => Math.max(0, Math.min(1, n));
      plane.onpointerdown = (e) => {
        plane.setPointerCapture(e.pointerId);
        plane.onpointermove(e);
      };
      plane.onpointermove = (e) => {
        if (!plane.hasPointerCapture(e.pointerId)) return;
        const r = plane.getBoundingClientRect();
        h = clamp((e.clientX - r.left) / r.width);
        s = clamp((e.clientY - r.top) / r.height);
        paint();
      };
      plane.onkeydown = (e) => {
        if (!e.key.startsWith('Arrow')) return;
        e.preventDefault();
        h = clamp(h + (e.key === 'ArrowLeft' ? -0.02 : e.key === 'ArrowRight' ? 0.02 : 0));
        s = clamp(s + (e.key === 'ArrowUp' ? -0.02 : e.key === 'ArrowDown' ? 0.02 : 0));
        paint();
      };
      watch(el.querySelector('input'), paint);
    },
  );
  add(
    'recent',
    'overlay',
    '颜色历史与确认',
    'Recent colors',
    path('picker-color', 'SeslColorPickerDialog', 'app'),
    'SeslColorPickerDialog / SeslRecentColorInfo',
    { 历史槽位: '6 个', 不透明度: '0–255' },
    '选择历史色并调节不透明度。点完成保存到第一格，取消可复原。',
    '示例演示颜色对话框的预览、确认和最近颜色回选。历史记录只在当前卡片内保存。',
    (el) => {
      let colors = [14, 22, 44, 63, 85, 94].map((i) => '#' + palette[i] + 'ff');
      let next = colors[0];
      function redraw() {
        el.innerHTML = `<div class="xe-history">${colors.map((c) => `<button type="button" aria-label="${c}" style="background:${c}"></button>`).join('')}</div><output></output>${range('不透明度', 255, parseInt(next.slice(-2), 16))}<div class="xe-options">${btn('取消')}${btn('完成')}</div>`;
        buttons(el.firstElementChild, (i) => {
          next = colors[i];
          redraw();
          el.firstElementChild.children[i].focus({ preventScroll: true });
        });
        watch(el.querySelector('input'), (v) => {
          next = next.slice(0, 7) + v.toString(16).padStart(2, '0');
          el.querySelector('output').innerHTML = `<i style="background:${next}"></i>${next.toUpperCase()}`;
        });
        buttons(el.lastElementChild, (i) => {
          if (i) colors = [next, ...colors.filter((c) => c !== next)].slice(0, 6);
          next = colors[0];
          redraw();
          el.lastElementChild.children[i].focus({ preventScroll: true });
        });
      }
      redraw();
    },
  );
  const scene = (extra, cls = '') => `<div class="xe-photo ${cls}">${extra}</div>`;
  add(
    'blur',
    'surfaces',
    '窗口与画布模糊',
    'Blur modes',
    path('core', 'SemBlurCompat', 'view', 'kt'),
    'SemBlurCompat',
    { 窗口模式: '0 / 1', 画布模式: '2', 采样: '静态 / 动态' },
    '点照片移动背景，观察实时、捕获和局部模糊的差异。',
    '窗口模糊覆盖整张示例照片，捕获只保留初始取景，画布局部采样药丸下方。网页不读取手机窗口。',
    (el) => {
      options(
        el,
        ['窗口', '捕获', '画布'],
        (box, i) => {
          box.innerHTML = scene(btn('移动取景', 'xe-lens'), 'xe-blur xe-b' + i);
          box.querySelector('button').onclick = () => box.firstElementChild.classList.toggle('xe-shift');
        },
        2,
      );
    },
  );
  add(
    'insets',
    'surfaces',
    '系统栏内容保护',
    'Inset protection',
    path('core', 'GradientProtection', 'view/insets'),
    'ProtectionLayout / GradientProtection / ColorProtection',
    { 保护区: '顶部 / 底部', 模式: '渐变 / 纯色' },
    '切换上下边缘的保护层，再点照片对调显示边缘。',
    '以照片上的时钟和手势条模拟系统栏，并不修改实际窗口 Insets。',
    (el) => {
      options(el, ['渐变', '纯色', '关闭'], (box, i) => {
        box.innerHTML = scene(key('切换保护边缘', '<b>10:09</b><i></i>', 'xe-protect no-recoil'), 'xe-p' + i);
        const p = box.querySelector('button');
        let n = 0;
        p.onclick = () => {
          n = (n + 1) % 3;
          p.dataset.hide = ['', 'top', 'bottom'][n];
        };
      });
    },
  );
  add(
    'edge',
    'motion',
    '边界回弹光晕',
    'Edge effect',
    path('core', 'SeslEdgeEffect'),
    'SeslEdgeEffect',
    { 出现: '250ms', 退回: '450ms', 最大浓度: '浅色 5% / 深色 8%' },
    '点顶部或底部边缘触发短暂光晕，切换主题观察浓度。',
    '模拟越过滚动边界的吸收与回退。原生震动与速度采样留给设备。',
    (el) => {
      el.innerHTML = `<div class="xe-edge">${key('上边界', '↑ 上边界')}${row('最近使用', '16')}${key('下边界', '↓ 下边界')}</div>`;
      buttons(el, (i, b) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          b.textContent = '已到' + (i ? '底部' : '顶部');
          return;
        }
        const g = document.createElement('i');
        b.append(g);
        g.animate(
          [
            { transform: 'scaleY(0)' },
            { transform: 'scaleY(1)', offset: 250 / 700 },
            { transform: 'scaleY(0)' },
          ],
          { duration: 700 },
        ).onfinish = () => g.remove();
      });
    },
  );
  add(
    'hover',
    'motion',
    '悬停自动滚动',
    'Hover scroll',
    path('core', 'NestedScrollView'),
    'NestedScrollView.seslSetHoverScrollEnabled',
    { 触发区: '上缘 / 下缘', 示例步长: '每次 36 px' },
    '鼠标在上下箭头上停留会持续滚动。触屏可按住，单击移动一行。',
    '以鼠标或长按模拟触控笔悬停区，保留原生滚动条。设备上的笔检测和悬停光标不在浏览器内运行。',
    (el) => {
      el.innerHTML = `<div class="xe-hover">${btn('↑ 向上')}${scroller(rows())}${btn('↓ 向下')}</div>`;
      const list = el.querySelector('.xe-scroll');
      let task;
      function stop() {
        clearInterval(task);
      }
      buttons(el, (i) => list.scrollBy(0, i ? 36 : -36));
      el.querySelectorAll('button').forEach((b, i) => {
        const start = () => {
          stop();
          task = setInterval(() => {
            if (!b.isConnected || !b.getClientRects().length) return stop();
            const y = list.scrollTop;
            list.scrollBy(0, i ? 5 : -5);
            if (y === list.scrollTop) stop();
          }, 45);
        };
        b.onpointerenter = (e) => {
          if (e.pointerType === 'mouse') start();
        };
        b.onpointerdown = start;
        b.onpointerup = b.onpointerleave = b.onpointercancel = b.onblur = stop;
      });
    },
  );
  add(
    'coordinator',
    'navigation',
    '标题与列表联动',
    'Coordinated scrolling',
    path('coordinatorlayout', 'CoordinatorLayout'),
    'CoordinatorLayout / AppBarLayoutBehavior',
    { 交互: '嵌套滚动', 预览距离: '56 px' },
    '滚动内容，观察大标题区域先收起，再让列表穿过小标题下方。',
    '协调容器负责将滚动交给依赖的行为。预览用固定高度的标题模拟联动，不代表具体 AppBar 的原生高度。',
    (el) => {
      el.innerHTML = scroller(`<b>我的文件</b><strong>我的文件</strong>${rows()}`, 'xe-coord');
      const list = el.firstElementChild;
      list.onscroll = () => list.style.setProperty('--progress', Math.min(1, list.scrollTop / 56));
    },
  );
  add(
    'drawer',
    'navigation',
    '模糊悬浮抽屉',
    'Floating drawer',
    path('drawerlayout', 'DrawerLayout'),
    'DrawerLayout / ViewDragHelper',
    { 最小侧向余量: '56dp', 预览延时: '160ms', 快速手势: '400dp/s' },
    '点菜单或向右划开抽屉，选择文件夹。左划或点遮罩收起。',
    '悬浮抽屉用画布模糊模式显示背景，网页用 CSS 模糊并简化边缘拖动。',
    (el) => {
      el.innerHTML = scene(
        symbol('menu', '展开抽屉') +
          '<b>相册</b>' +
          key('关闭抽屉', '', 'xe-dim') +
          `<section>${['相册', '收藏', '文档'].map((s, i) => key(s, badge(i) + s)).join('')}</section>`,
        'xe-drawer',
      );
      const photo = el.firstElementChild,
        drawer = photo.lastElementChild,
        title = photo.querySelector('b');
      function open(v) {
        drawer.inert = !v;
        photo.firstElementChild.inert = v;
        photo.classList.toggle('xe-expanded', v);
        photo.querySelector('.xe-dim').hidden = !v;
      }
      buttons(photo, (i, b) => {
        if (i > 1) title.textContent = b.textContent;
        open(i === 0);
        (i === 0 ? drawer : photo).firstElementChild.focus({ preventScroll: true });
      });
      slide(photo, (n) => open(n < 0));
      open(true);
    },
  );
  add(
    'split',
    'navigation',
    '滑动双窗格',
    'Sliding panes',
    path('slidingpanelayout', 'SlidingPaneLayout', 'widget', 'kt'),
    'SlidingPaneLayout / SPLToolbarContainer',
    { 分隔线: '自动 / 手动', 最小触控: '48dp', 快速手势: '400dp/s' },
    '点左侧导航展开或收起，拖动下方滑杆调整分隔位置。',
    '抽屉收起时保留紧凑图标栏。网页用滑杆控制两侧比例，折叠屏的铰链检测需要原生环境。',
    (el) => {
      el.innerHTML = `<div class="xe-split"><section>${symbol('menu', '切换抽屉')}${['相册', '音乐', '天气'].map((n, i) => key(n, icon(signs[i]) + '<span>' + n + '</span>')).join('')}</section><b>相册</b></div>${range('分隔位置', 66, 44, 32)}`;
      const main = el.firstElementChild;
      buttons(main, (i, b) => {
        if (i === 0) main.classList.toggle('xe-mini');
        else main.lastElementChild.textContent = b.textContent;
      });
      watch(el.lastElementChild, (v) => {
        main.classList.remove('xe-mini');
        main.style.setProperty('--width', v + '%');
      });
    },
  );
  add(
    'fragment',
    'motion',
    '页面切换与浮窗',
    'Fragment transitions',
    path('fragment', 'SeslFragmentTransactionAnimationSet', 'app', 'kt'),
    'SeslFragmentTransactionAnimationSet',
    { 横移时长: '450ms', 退出淡化: '150ms', 退出位移: '33.3%', 浮窗缩放: '95% → 100%' },
    '点文件夹进入，再点返回。切换反向和浮窗查看过渡。',
    '按横向和 RTL 动画资源模拟页面出入，浮窗采用额外的弹出资源。示例使用浏览器图层代替 Android 窗口。',
    (el) => {
      options(el, ['横向', '反向', '浮窗'], (box, i) => {
        box.innerHTML = `<div class="xe-frag xe-f${i}">${key('进入下载', badge(4) + '下载' + icon('chevron-right'))}${key('返回', icon('chevron-left') + '返回 · 下载')}</div>`;
        const scene = box.firstElementChild;
        scene.lastElementChild.inert = true;
        buttons(scene, (n) => {
          scene.classList.toggle('xe-in', !n);
          scene.firstElementChild.inert = !n;
          scene.lastElementChild.inert = !!n;
          scene.children[1 - n].focus({ preventScroll: true });
        });
      });
    },
  );

  add(
    'glance',
    'surfaces',
    '桌面组件尺寸与样式',
    'Glance spans',
    path('glance-oneui-common', 'AppWidgetSize', 'oneui/common', 'kt'),
    'AppWidgetSize / AppWidgetStyle',
    { 尺寸档位: '7 档', 超长竖版: '4 × 6', 超长横版: '6 × 4', 外观: '彩色 / 单色' },
    '切换格数，点天气组件切换彩色和单色。最后两项为超长组件的两个方向。',
    '天气示例只呈现格数与颜色标记。具体尺寸由手机、平板、折叠屏和启动器策略决定。',
    (el) => {
      const sizes = [
        [1, 1],
        [2, 1],
        [4, 1],
        [2, 2],
        [4, 2],
        [4, 4],
        [4, 6],
        [6, 4],
      ];
      el.innerHTML = `<select aria-label="桌面格数">${sizes.map((s) => `<option>${s.join(' × ')}</option>`).join('')}</select><div class="xe-grid">${key('切换天气颜色', icon('sun') + '<b>24°</b><small>晴</small>')}</div>`;
      const b = el.querySelector('button'),
        select = el.firstElementChild;
      b.setAttribute('aria-pressed', 'false');
      b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      select.onchange = () => {
        const [w, h] = sizes[select.selectedIndex];
        b.style.width = 34 * w - 2 + 'px';
        b.style.height = 22 * h - 2 + 'px';
        b.querySelector('b').hidden = w < 2;
        b.querySelector('small').hidden = w < 4;
      };
      select.selectedIndex = 4;
      select.onchange();
    },
  );
  add(
    'index',
    'navigation',
    '左右侧分类索引',
    'Index gravity',
    path('indexscroll', 'SeslIndexScrollView'),
    'SeslIndexScrollView.setSimpleIndexScroll',
    { 方向: '左 / 右', 显示: '字符 / 点', 示例分组: '5 类' },
    '切换索引位置，点按或拖过索引。点击分类名称切换文字和点。',
    '边缘定位支持简单字符、数组和游标索引。预览以文件分类替代通讯录数据。',
    (el) => {
      options(
        el,
        ['左侧', '右侧'],
        (box, i) => {
          const groups = ['星标', '相册', '音乐', '下载', '归档'];
          box.innerHTML = `<div class="xe-index xe-dir${i}">${btn('星标 · 4 项')}<section>${groups.map((v, j) => key(v, '★相音下档'[j])).join('')}</section></div>`;
          const main = box.firstElementChild,
            bar = main.lastElementChild;
          function pick(k) {
            main.firstElementChild.textContent = groups[k] + ' · ' + (4 + 3 * k) + ' 项';
            [...bar.children].forEach((b, j) => b.setAttribute('aria-pressed', j === k));
          }
          main.firstElementChild.onclick = () => bar.classList.toggle('xe-point');
          buttons(bar, pick);
          pick(0);
          bar.onpointerdown = (e) => {
            bar.setPointerCapture(e.pointerId);
            bar.onpointermove(e);
          };
          bar.onpointermove = (e) => {
            if (bar.hasPointerCapture(e.pointerId))
              pick(
                Math.max(
                  0,
                  Math.min(
                    4,
                    Math.floor(((e.clientY - bar.getBoundingClientRect().top) * 5) / bar.clientHeight),
                  ),
                ),
              );
          };
        },
        1,
      );
    },
  );
  const rv = (s) => path('recyclerview', s);
  add(
    'layout',
    'navigation',
    '列表布局管理',
    'RecyclerView layouts',
    rv('StaggeredGridLayoutManager'),
    'LinearLayoutManager / GridLayoutManager / StaggeredGridLayoutManager',
    { 排列: '线性 / 网格 / 瀑布流', 列数: '预览 1–3 列' },
    '切换布局并滚动。点文件夹切换选中状态，切换排列后保留选择。',
    '瀑布流将下一项分配到较短列，预览高度用固定样例数据。',
    (el) => {
      const selected = new Set([1]);
      options(
        el,
        ['列表', '网格', '瀑布流'],
        (box, i) => {
          box.innerHTML = scroller('', 'xe-layout xe-layout' + i);
          const panel = box.firstElementChild;
          const heights = [0, 0];
          if (i === 2) panel.innerHTML = '<div></div><div></div>';
          files.forEach((n, j) => {
            const c = heights[0] <= heights[1] ? 0 : 1,
              h = 46 + ((13 * j + 15) % 43);
            const b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-pressed', selected.has(j));
            b.innerHTML = badge(j % 6) + n;
            if (i === 2) {
              heights[c] += h;
              b.style.height = h + 'px';
            }
            (i === 2 ? panel.children[c] : panel).append(b);
            b.onclick = () => {
              if (selected.has(j)) selected.delete(j);
              else selected.add(j);
              b.setAttribute('aria-pressed', selected.has(j));
            };
          });
        },
        2,
      );
    },
  );
  add(
    'reorder',
    'motion',
    '拖动重新排序',
    'Item touch helper',
    rv('ItemTouchHelper'),
    'ItemTouchHelper',
    { 移动方向: '上 / 下', 触发区: '右侧拖动柄' },
    '拖动右侧手柄排序。也可以聚焦手柄后按上下键，或点击手柄向上移动。',
    '模拟拖动和位置提交。第一行点按手柄会移动到末尾。',
    (el) => {
      const seq = files.slice(0, 4);
      function paint() {
        el.innerHTML = `<div class="xe-order">${seq.map((n) => row(n, symbol('menu', '移动' + n))).join('')}</div>`;
        el.querySelectorAll('button').forEach((b, i) => {
          let start,
            delta = 0;
          function move(n) {
            const j = Math.max(0, Math.min(seq.length - 1, i + n));
            seq.splice(j, 0, ...seq.splice(i, 1));
            paint();
            el.querySelectorAll('button')[j].focus({ preventScroll: true });
          }
          b.onkeydown = (e) => {
            if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
              e.preventDefault();
              move(e.key === 'ArrowUp' ? -1 : 1);
            }
          };
          b.onpointerdown = (e) => {
            b.setPointerCapture(e.pointerId);
            start = e.clientY;
          };
          b.onpointermove = (e) => {
            if (!b.hasPointerCapture(e.pointerId)) return;
            delta = e.clientY - start;
            b.closest('.xe-row').style.transform = 'translateY(' + delta + 'px)';
          };
          b.onpointercancel = () => {
            delta = 0;
            b.closest('.xe-row').style.transform = '';
          };
          b.onpointerup = () => {
            if (Math.abs(delta) > 6) move(Math.round(delta / b.closest('.xe-row').offsetHeight));
          };
          b.onclick = () => {
            if (Math.abs(delta) <= 6) move(i === 0 ? seq.length - 1 : -1);
          };
        });
      }
      paint();
    },
  );
  add(
    'snap',
    'navigation',
    '横向列表停靠',
    'Snap helpers',
    rv('PagerSnapHelper'),
    'PagerSnapHelper / LinearSnapHelper',
    { 目标: '整页 / 最近中心', 预览: '6 项' },
    '左右滑动预览区，或聚焦后按方向键。通过上方切换停靠目标。',
    '整页模式每次停在一页，线性模式露出相邻项。网页用滚动吸附模拟释放后的定位。',
    (el) => {
      options(el, ['整页', '居中'], (box, i) => {
        box.innerHTML = `<div class="xe-snap xe-snap${i}" tabindex="0" aria-label="左右移动相册">${items(6, (k) => key(names[k], badge(k) + names[k]))}</div>`;
        const sc = box.firstElementChild;
        buttons(sc, (_, b) =>
          sc.scrollTo({
            left: b.offsetLeft + (b.offsetWidth - sc.clientWidth) / 2,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          }),
        );
      });
    },
  );
  add(
    'fast',
    'navigation',
    '分组快滚滑块',
    'Recycler fast scroller',
    rv('SeslRecyclerViewFastScroller'),
    'SeslRecyclerViewFastScroller',
    { 显示: '167ms', 隐藏: '150ms', 拖动: '100ms 尺寸过渡' },
    '拖动侧边滑块定位分组，再切换浮窗位置。滑块可用方向键微调。',
    '显示悬浮、贴近和上方三种提示位置。真实滚动速度关联的振动未触发。',
    (el) => {
      options(el, ['悬浮', '贴近', '上方'], (box, i) => {
        box.innerHTML = `<div class="xe-fast xe-fast${i}"><section></section><output></output>${range('快滚到月份', 11, 1)}</div>`;
        const display = box.querySelector('section'),
          label = box.querySelector('output');
        watch(box.querySelector('input'), (v) => {
          display.innerHTML = items(3, (n) => row(v + 1 + '月' + (n + 4) + '日', 8 + n + ' 项'));
          label.textContent = v + 1 + '月';
          if (i) label.style.top = Math.max(18, Math.min(111, 18 + v * 8.5 - (i === 2 ? 29 : 0))) + 'px';
        });
      });
    },
  );
  add(
    'loading',
    'motion',
    '四点刷新指示器',
    'Circular refresh',
    path('swiperefreshlayout', 'CircularProgressDrawable'),
    'CircularProgressDrawable',
    { 默认中心半径: '14.5dp', 大号半径: '20dp', 点半径: '2.5dp', 进入: '200ms' },
    '切换普通和大号，点指示器开始或暂停。',
    '画布使用四个色点模拟刷新过程，未直接播放 Android 原生动画资源。',
    (el) => {
      options(el, ['普通', '大号'], (box, m) => {
        box.innerHTML = key(
          '播放或暂停',
          `<i style="--r:${m ? 20 : 14.5}px">${items(4, (n) => `<b style="--i:${n}"></b>`)}</i><span>播放</span>`,
          'xe-dots',
        );
        const b = box.firstElementChild;
        b.setAttribute('aria-pressed', 'false');
        b.onclick = () => {
          const play = b.getAttribute('aria-pressed') !== 'true';
          b.setAttribute('aria-pressed', play);
          b.lastElementChild.textContent = play ? '暂停' : '播放';
        };
      });
    },
  );
  function pager(box, mode) {
    let index = 1;
    const vertical = mode === 3;
    box.innerHTML = `<div class="xe-page xe-page${mode}">${items(3, () => btn('切换'))}<section></section></div>`;
    const main = box.firstElementChild;
    function move(n) {
      index = Math.max(0, Math.min(5, index + n));
      main.querySelectorAll('button').forEach((b, j) => {
        b.textContent = names[index + j - 1] || '';
        b.disabled = !b.textContent || j === 1;
        b.setAttribute('aria-label', b.textContent || '边界');
      });
      main.lastElementChild.innerHTML = badge(index) + ordinal(index + 1) + ' / 06';
    }
    buttons(main, (i) => move(i - 1));
    slide(main, move, vertical ? 'y' : 'x');
    move(0);
  }
  add(
    'pager',
    'navigation',
    '标题条与标签条',
    'Pager tabs',
    path('viewpager', 'PagerTabStrip'),
    'ViewPager / PagerTitleStrip / PagerTabStrip',
    { 标签指示高度: '3dp', 底线: '1dp', 最小高度: '32dp' },
    '点两侧标题或左右滑动图标，切换上方指示样式。',
    '保留前一页、当前页与后一页的标题。标签条增加选中指示和底线。',
    (el) => options(el, ['标题条', '标签条'], pager, 1),
  );
  add(
    'pager2',
    'navigation',
    '建议卡翻页',
    'Suggestion paging',
    path('viewpager2', 'ViewPager2'),
    'ViewPager2.seslSetSuggestionPaging',
    { 按住比例: '95%', 时长: '400ms', 曲线: '0.22, 0.25, 0, 1' },
    '按住封面并沿指定方向划动。也可点两侧名称切页。',
    '建议分页在拖动时缩小容器，松开后恢复。预览以相邻标题代替真实页面边缘。',
    (el) => options(el, ['横滑', '竖滑'], (box, i) => pager(box, i + 2)),
  );
  return entries;
})();
