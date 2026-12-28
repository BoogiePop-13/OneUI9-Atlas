// Standard Material components bundled with the pinned SESL Material fork.
// Local preview data; sizes in pixels adapt to the Atlas canvas.
const baseMore = (() => {
  const all = [];
  const add = (id, path, name, category, hint, note, params, mount) => {
    const symbol = path.endsWith('.xml') ? 'Menu styles' : path.split('/').pop();
    all.push({
      id: 'base-' + id,
      file: 'lib/java/com/google/android/material/' + path + (path.endsWith('.xml') ? '' : '.java'),
      symbol,
      name,
      en: symbol.replace(/([a-z])([A-Z])/g, '$1 $2'),
      category,
      try: hint,
      note: 'Material 基础组件。' + note,
      params,
      mount,
    });
  };
  const q = (e, s) => e.querySelector(s),
    list = (e, s) => [...e.querySelectorAll(s)];
  const btn = (label, html = label, cls = '') =>
    `<button type="button" class="no-recoil ${cls}" aria-label="${label}">${html}</button>`;
  const ico = (id, label, cls = '') => btn(label, icon(id), cls);
  const line = (...buttons) => `<div class="mb-row">${buttons.join('')}</div>`;
  const modes = (el, labels, fn, start = 0) => {
    const row = document.createElement('div');
    row.className = 'mb-modes';
    row.innerHTML = labels.map((l) => btn(l)).join('');
    el.append(row);
    const set = (i) => {
      list(row, 'button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      fn(i, labels[i]);
    };
    list(row, 'button').forEach((b, i) => (b.onclick = () => set(i)));
    set(start);
    return set;
  };
  const toggle = (b, fn, start = false) => {
    const attr = b.matches('[role=switch]') ? 'aria-checked' : 'aria-pressed';
    const set = (v) => {
      b.setAttribute(attr, v);
      fn(v);
    };
    b.onclick = () => set(b.getAttribute(attr) !== 'true');
    set(start);
  };
  const choose = (buttons, fn, initial = 0) => {
    const set = (i) => {
      buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
      fn(i);
    };
    buttons.forEach((b, i) => (b.onclick = () => set(i)));
    set(initial);
    return set;
  };
  const output = '<output aria-live="polite"></output>';
  const say = (el, text) => (q(el, 'output').textContent = text);
  const range = (label, value = 48, step = 1) =>
    `<input aria-label="${label}" type="range" min="0" max="100" value="${value}" step="${step}">`;
  const drag = (node, axis, move, end) => {
    let from = null;
    let blockClick = false;
    // Preserve taps on buttons inside the drag surface (e.g. carousel thumbnails).
    node.addEventListener(
      'click',
      (event) => {
        if (blockClick && event.detail) {
          event.preventDefault();
          event.stopPropagation();
        }
        blockClick = false;
      },
      true,
    );
    node.onpointerdown = (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      from = e[axis];
      blockClick = false;
      (e.target.closest('button') || node).setPointerCapture(e.pointerId);
    };
    node.onpointermove = (e) => {
      if (from !== null) move(e[axis] - from);
    };
    node.onpointerup = (e) => {
      if (from !== null) {
        const d = e[axis] - from;
        blockClick = Math.abs(d) > 8;
        from = null;
        end(d);
      }
    };
    node.onlostpointercapture = () => {
      if (from !== null) {
        from = null;
        end(0);
      }
    };
  };
  const album = (cls = '') => `<div class="mb-lake ${cls}"></div>`;
  const labels = ['相册', '视频', '收藏'];
  const actions = () => ['images', 'circle-play', 'heart'].map((g, i) => ico(g, labels[i])).join('');
  const variants = (el, base, words, start = 0) => modes(el, words, (i) => (base.dataset.variant = i), start);
  add(
    'badge',
    'badge/BadgeDrawable',
    '角标边缘与计数',
    'controls',
    '选择红点、数字或文字，再点铃铛更改角标位置。',
    '角标锚定到图标的边缘。示例切换左右对齐，数字超过设定上限时显示加号。',
    { 内容: '圆点 / 数字 / 文字', 预览最大值: '99' },
    (el) => {
      el.innerHTML = btn('切换角标位置', icon('bell') + '<b></b>', 'mb-badge');
      toggle(q(el, 'button'), (v) => el.classList.toggle('mb-start', v));
      modes(
        el,
        ['红点', '数字', '超限', '文字'],
        (i) => (q(el, 'b').textContent = ['', '8', '99+', '新'][i]),
        1,
      );
    },
  );
  add(
    'button',
    'button/MaterialButton',
    '图标与文字按钮',
    'controls',
    '切换按钮样式，再点击下载图标查看完成状态。',
    '图标可以对齐文字的开头、末尾或顶部。示例使用填充、描边、色调和文本外观。',
    { 图标位置: '起始 / 末端 / 顶部', 状态: '可选中' },
    (el) => {
      el.innerHTML = btn('模拟下载', '', 'mb-action');
      const b = q(el, 'button');
      toggle(b, (v) => (b.innerHTML = icon(v ? 'check' : 'download') + (v ? '已下载' : '下载')));
      variants(el, b, ['填充', '描边', '色调', '文本']);
    },
  );
  add(
    'split',
    'button/MaterialSplitButton',
    '双段操作按钮',
    'controls',
    '点箭头选分享方式，再点主操作执行模拟分享。',
    '两枚按钮共享一行。主按钮执行当前操作，末端按钮控制下拉菜单。',
    { 子按钮: '2 个', 排列: '单行' },
    (el) => {
      const entries = ['分享链接', '分享图片', '分享文件'];
      el.innerHTML =
        output +
        '<div class="mb-join">' +
        btn('执行分享') +
        ico('chevron-right', '更多方式') +
        '</div><div class="mb-modes">' +
        entries.map((x) => btn(x)).join('') +
        '</div>';
      const [main, arrow] = list(el, 'button');
      const menu = q(el, '.mb-modes');
      const open = (v) => {
        menu.hidden = !v;
        arrow.setAttribute('aria-expanded', v);
        arrow.style.rotate = v ? '270deg' : '90deg';
      };
      arrow.onclick = () => open(menu.hidden);
      choose(list(menu, 'button'), (i) => {
        main.textContent = entries[i];
        main.setAttribute('aria-label', entries[i]);
        open(false);
        say(el, '选择分享方式');
      });
      main.onclick = () => say(el, main.textContent + ' · 已模拟');
    },
  );
  add(
    'group',
    'button/MaterialButtonToggleGroup',
    '相连的切换按钮',
    'input',
    '切换单选与多选模式，再点下方项目改变选择。',
    '同一组按钮可以约束选择数量和是否允许清空，首尾保留外圆角。',
    { 选择: '单选 / 多选', 默认要求: '至少一项' },
    (el) => {
      el.innerHTML = '<div class="mb-join">' + actions() + '</div>' + output;
      const buttons = list(el, 'button');
      let multi;
      const selected = new Set([0]);
      const render = () => {
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', selected.has(i)));
        say(el, [...selected].map((i) => labels[i]).join(' · '));
      };
      buttons.forEach(
        (b, i) =>
          (b.onclick = () => {
            if (!multi) selected.clear();
            if (selected.has(i) && selected.size > 1) selected.delete(i);
            else selected.add(i);
            render();
          }),
      );
      modes(el, ['单选', '多选'], (i) => {
        multi = i;
        if (!multi) {
          const n = [...selected][0];
          selected.clear();
          selected.add(n);
        }
        render();
      });
    },
  );
  add(
    'overflow',
    'button/MaterialButtonGroup',
    '操作组溢出',
    'controls',
    '对照菜单和换行两种布局，点三点展开剩余操作。',
    '容器还支持不处理溢出。示例主动限制一行容量，模拟 OverflowLinearLayout 的排布策略。',
    { 模式: 'NONE / MENU / WRAP' },
    (el) => {
      el.innerHTML =
        output +
        line(
          actions(),
          ico('pencil-line', '编辑'),
          ico('share-2', '分享'),
          ico('ellipsis-vertical', '展开更多'),
        ) +
        '<div class="mb-row"></div>';
      const [first, second] = list(el, '.mb-row'),
        buttons = list(first, 'button'),
        more = buttons.pop();
      buttons.forEach((b) => (b.onclick = () => say(el, '已选择 ' + b.getAttribute('aria-label'))));
      more.onclick = () => {
        second.hidden = !second.hidden;
        more.setAttribute('aria-expanded', !second.hidden);
      };
      modes(
        el,
        ['完整', '菜单', '换行'],
        (i) => {
          more.hidden = i !== 1;
          more.setAttribute('aria-expanded', false);
          second.hidden = i !== 2;
          for (const b of buttons.slice(3)) i ? second.append(b) : first.insertBefore(b, more);
          say(el, ['完整展示', '点更多查看其余操作', '第二行展示其余操作'][i]);
        },
        1,
      );
    },
  );
  add(
    'fab',
    'floatingactionbutton/FloatingActionButton',
    '浮动操作与扩展按钮',
    'controls',
    '选择大小或扩展模式，点击加号创建示例项目。',
    '普通按钮提供标准和迷你尺寸。ExtendedFloatingActionButton 通过切换文字和宽度扩展。',
    { 普通: 'NORMAL / MINI / AUTO', 扩展: 'extend / shrink' },
    (el) => {
      el.innerHTML = output + btn('添加', icon('plus') + '<span>新建</span>', 'mb-fab');
      let n = 0;
      say(el, '还没有项目');
      const b = q(el, 'button');
      b.onclick = () => say(el, '已新建 ' + ++n + ' 项');
      variants(el, b, ['迷你', '常规', '扩展']);
    },
  );
  add(
    'check',
    'checkbox/MaterialCheckBox',
    '三态复选与校验',
    'input',
    '选择部分子项观察中间态，全不选时显示校验提示。',
    '父级根据子项数量切换未勾选、勾选和部分选中状态。',
    { 状态: '未选 / 已选 / 部分选中' },
    (el) => {
      el.innerHTML =
        '<div class="mb-box">' +
        ['全选', '照片', '视频'].map((t) => `<label><input type="checkbox">${t}</label>`).join('') +
        '</div>' +
        output;
      const [all, ...items] = list(el, 'input');
      const render = () => {
        const n = items.filter((x) => x.checked).length;
        all.indeterminate = n === 1;
        all.checked = n === 2;
        all.setAttribute('aria-invalid', !n);
        say(el, n ? '已选 ' + n + ' 项' : '至少选择一项');
      };
      items[0].checked = true;
      all.onchange = () => {
        items.forEach((x) => (x.checked = all.checked));
        render();
      };
      items.forEach((x) => (x.onchange = render));
      render();
    },
  );
  add(
    'radio',
    'radiobutton/MaterialRadioButton',
    '主题单选组',
    'input',
    '选择原图、高清或节省空间。',
    '颜色跟随主题，示例中每组只能选中一项，键盘方向键可切换。',
    { 选择: '互斥', 取色: '主题色' },
    (el) => {
      el.innerHTML =
        '<form class="mb-box">' +
        ['原图', '高清', '节省空间']
          .map((t, i) => `<label><input type="radio" name="quality" ${i === 1 ? 'checked' : ''}>${t}</label>`)
          .join('') +
        '</form>' +
        output;
      const on = () =>
        say(el, ['约 12 MB', '约 4 MB', '约 1 MB'][list(el, 'input').findIndex((x) => x.checked)]);
      el.onchange = on;
      on();
    },
  );
  add(
    'switch',
    'materialswitch/MaterialSwitch',
    '两代 Material 开关',
    'controls',
    '分别切换两行，比较滑块图标、大小与轨道。',
    '上方演示 MaterialSwitch 的滑块图标与轨道描边，下方演示 SwitchMaterial 的经典轨道。',
    { 实现: 'MaterialSwitch / SwitchMaterial', 图标: '滑块可选' },
    (el) => {
      el.innerHTML =
        '<div class="mb-box">' +
        ['图标开关', '经典开关'].map((t) => btn(t, t + '<i><span></span></i>', 'mb-switch')).join('') +
        '</div>';
      list(el, 'button').forEach((b, i) => {
        b.setAttribute('role', 'switch');
        toggle(b, (v) => (q(b, 'span').innerHTML = i ? '' : icon(v ? 'check' : 'x')), !i);
      });
    },
  );
  add(
    'chips',
    'chip/ChipGroup',
    '标签组与移除',
    'input',
    '切换筛选项，点叉号移除联系人，再点加号还原。',
    '标签支持前置图标、选中图标和独立的关闭区域。这里分别展示筛选标签与输入标签。',
    { 容器: 'ChipGroup', 选择: '可多选' },
    (el) => {
      el.innerHTML =
        '<div class="mb-chip">' +
        ['山川', '河流', '城市'].map((t) => btn(t, t)).join('') +
        '</div>' +
        line(
          '<div class="mb-person">' + icon('user-round') + '小林' + ico('x', '移除联系人') + '</div>',
          ico('plus', '还原联系人'),
        );
      list(el, '.mb-chip button').forEach((b, i) => {
        const t = b.textContent;
        toggle(b, (v) => (b.innerHTML = (v ? icon('check') : '') + t), !i);
      });
      const [x, plus] = list(el, '.mb-row button');
      const show = (v) => {
        q(el, '.mb-person').hidden = !v;
        plus.hidden = v;
      };
      x.onclick = () => show(false);
      plus.onclick = () => show(true);
      show(true);
    },
  );
  add(
    'field',
    'textfield/TextInputLayout',
    '浮动标签与字数',
    'input',
    '编辑名称，输入超过八个字查看错误提示，切换三种背景。',
    'TextInputEditText 配合容器显示浮动标签、清除图标、计数器和错误状态。',
    { 背景: 'NONE / FILLED / OUTLINE', 演示上限: '8 字' },
    (el) => {
      el.innerHTML =
        '<div class="mb-field"><label><span>相册名称</span><input type="text" value="暑假旅行" maxlength="20"></label>' +
        ico('x', '清空名称') +
        '</div>' +
        output;
      const input = q(el, 'input'),
        box = q(el, '.mb-field');
      const update = () => {
        const n = Array.from(input.value).length;
        box.classList.toggle('mb-full', !!n);
        input.setAttribute('aria-invalid', n > 8);
        say(el, (n > 8 ? '名称过长 · ' : '') + n + ' / 8');
      };
      input.oninput = update;
      q(el, 'button').onclick = () => {
        input.value = '';
        input.focus();
        update();
      };
      update();
      variants(el, box, ['下划线', '填充', '描边']);
    },
  );
  add(
    'autocomplete',
    'textfield/MaterialAutoCompleteTextView',
    '联想与下拉选择',
    'input',
    '输入“山”过滤地名，点选结果或展开全部。',
    '输入框与下拉菜单共用当前文本。预览仅使用本地样例地名。',
    { 交互: '输入筛选 / 选中回填' },
    (el) => {
      el.innerHTML =
        '<div class="mb-field mb-full"><label><span>地点</span><input autocomplete="off"></label>' +
        ico('chevron-right', '切换选项') +
        '</div><div class="mb-box"></div>';
      const inp = q(el, 'input'),
        box = q(el, '.mb-box'),
        arrow = q(el, 'button');
      const show = (open, term = '') => {
        box.hidden = !open;
        arrow.setAttribute('aria-expanded', open);
        arrow.style.rotate = open ? '270deg' : '90deg';
        const items = ['黄山', '庐山', '西湖'].filter((n) => n.includes(term));
        box.innerHTML = items.map((t) => btn(t)).join('') || '没有匹配的地点';
        list(box, 'button').forEach(
          (b) =>
            (b.onclick = () => {
              inp.value = b.textContent;
              show(false);
            }),
        );
      };
      inp.oninput = () => show(true, inp.value.trim());
      arrow.onclick = () => show(box.hidden);
      show(true);
    },
  );
  add(
    'search',
    'search/SearchView',
    '搜索栏展开与回退',
    'input',
    '点搜索栏输入“湖”，点左箭头回到原视图。',
    'SearchBar 与 SearchView 共享查询入口。预览只展示窗口内的转换，输入法由浏览器处理。',
    { 状态: '隐藏 / 展开 / 显示 / 收起' },
    (el) => {
      el.innerHTML =
        btn('展开搜索', icon('search') + '搜索相册', 'mb-search') +
        album() +
        '<div class="mb-box">' +
        line(ico('chevron-left', '退出搜索'), '<input aria-label="搜索相册内容" placeholder="输入关键词">') +
        output +
        '</div>';
      const [start, back] = list(el, 'button'),
        search = q(el, 'input'),
        box = q(el, '.mb-box');
      const filter = () =>
        say(
          el,
          ['湖边日出', '山顶', '湖畔风光'].filter((t) => t.includes(search.value)).join(' · ') || '没有结果',
        );
      const show = (v) => {
        box.hidden = !v;
        start.hidden = v;
        q(el, '.mb-lake').hidden = v;
        if (v) {
          filter();
          search.focus({ preventScroll: true });
        }
      };
      search.oninput = filter;
      start.onclick = () => show(true);
      back.onclick = () => show(false);
      show(false);
    },
  );

  add(
    'slider',
    'slider/Slider',
    '连续与分档滑动条',
    'controls',
    '拖动滑块或用方向键操作，切换连续、分档和竖向。',
    '带刻度时值限制在指定步长。竖向时向上拖动增加数值。',
    { 方向: '水平 / 竖直', 演示步长: '1 / 20' },
    (el) => {
      el.innerHTML = output + '<div class="mb-rail">' + range('调节数值', 60) + '</div>';
      const r = q(el, 'input');
      const update = () => {
        say(el, r.value + '%');
        r.style.setProperty('--value', r.value + '%');
      };
      r.oninput = update;
      modes(el, ['连续', '分档', '竖向'], (i) => {
        q(el, '.mb-rail').dataset.variant = i;
        r.step = i === 1 ? 20 : 1;
        r.setAttribute('aria-orientation', i === 2 ? 'vertical' : 'horizontal');
        update();
      });
    },
  );
  add(
    'range',
    'slider/RangeSlider',
    '双端区间选择',
    'input',
    '拖动两侧滑块设定预算范围。',
    '两个滑块共享一条轨道。示例限制最小间距，避免顺序交换。',
    { 滑块: '2 个', 演示最小差值: '8' },
    (el) => {
      el.innerHTML =
        output + '<div class="mb-range">' + range('最低预算', 25) + range('最高预算', 80) + '</div>';
      const [a, b] = list(el, 'input'),
        r = q(el, '.mb-range');
      const update = () => {
        r.style.setProperty('--lo', a.value + '%');
        r.style.setProperty('--hi', b.value + '%');
        say(el, '¥ ' + a.value + ' – ¥ ' + b.value);
      };
      a.oninput = () => {
        a.value = Math.min(+a.value, +b.value - 8);
        update();
      };
      b.oninput = () => {
        b.value = Math.max(+b.value, +a.value + 8);
        update();
      };
      update();
    },
  );
  add(
    'date',
    'datepicker/MaterialDatePicker',
    '日历与日期区间',
    'input',
    '选择单日或日期范围，点两个日期设置起止。可切换到日期输入。',
    '日历按月份排列日期。这里固定为 2026 年 2 月，周日开始。文本模式使用浏览器的日期控件。',
    { 输入: '日历 / 文本', 选择器: 'Single / Range' },
    (el) => {
      el.innerHTML =
        output +
        '<div class="mb-days">' +
        Array.from({ length: 28 }, (_, i) => btn(String(i + 1))).join('') +
        '</div><input type="date" class="mb-date" aria-label="输入日期" value="2026-02-06" min="2026-02-01" max="2026-02-28">';
      let a = 6,
        b = 0,
        mode = 0;
      const days = list(el, 'button'),
        custom = q(el, 'input');
      const render = () => {
        say(el, '2026 年 2 月 · ' + a + (b ? ' – ' + b : '') + ' 日');
        days.forEach((d, i) => d.setAttribute('aria-pressed', i + 1 === a || (i + 1 >= a && i + 1 <= b)));
      };
      days.forEach(
        (d, i) =>
          (d.onclick = () => {
            if (mode === 1 && !b) {
              b = Math.max(a, i + 1);
              a = Math.min(a, i + 1);
            } else {
              a = i + 1;
              b = 0;
            }
            render();
          }),
      );
      custom.onchange = () => {
        if (custom.value && custom.validity.valid) {
          a = Number(custom.value.slice(-2));
          render();
        }
      };
      modes(el, ['单日', '范围', '输入'], (i) => {
        mode = i;
        b = 0;
        q(el, '.mb-days').hidden = i === 2;
        custom.hidden = i !== 2;
        custom.value = '2026-02-' + String(a).padStart(2, '0');
        render();
      });
    },
  );
  add(
    'time',
    'timepicker/MaterialTimePicker',
    '时钟与键盘输入',
    'input',
    '点表盘设置小时或五分钟刻度，切到键盘精确调整。',
    '表盘使用十二小时制，示例省略上午与下午。键盘和表盘读写同一时间。',
    { 输入: 'CLOCK / KEYBOARD' },
    (el) => {
      const pad = (n) => String(n).padStart(2, '0');
      el.innerHTML =
        output +
        '<div class="mb-clock">' +
        Array.from({ length: 12 }, (_, i) => btn(String(i + 1))).join('') +
        '</div>' +
        line(
          '<input type="number" aria-label="小时" min="1" max="12">时',
          '<input type="number" aria-label="分钟" min="0" max="59">分',
        );
      const values = [9, 30],
        hands = list(el, 'button'),
        inputs = list(el, 'input');
      const render = (i) => {
        say(el, values.map(pad).join(' : '));
        q(el, '.mb-row').hidden = i !== 2;
        q(el, '.mb-clock').hidden = i === 2;
        hands.forEach((b, j) => {
          const n = i ? j * 5 : j || 12;
          b.textContent = i ? pad(n) : n;
          b.setAttribute('aria-label', n + (i ? '分' : '时'));
          b.setAttribute('aria-pressed', n === values[i]);
          b.style.left = 50 + 38 * Math.sin((j * Math.PI) / 6) + '%';
          b.style.top = 50 - 38 * Math.cos((j * Math.PI) / 6) + '%';
          b.onclick = () => {
            values[i] = n;
            render(i);
          };
        });
        inputs.forEach((x, j) => {
          x.value = values[j];
          x.onchange = () => {
            if (x.validity.valid && x.value) values[j] = +x.value;
            render(2);
          };
        });
      };
      modes(el, ['时', '分', '键盘'], render);
    },
  );
  add(
    'alert',
    'dialog/MaterialAlertDialogBuilder',
    '提示与列表对话框',
    'overlay',
    '切换确认框和列表框，完成操作后点按重新打开。',
    '对话框在预览范围内居中。示例没有连接文件写入和设备权限。',
    { 类型: '确认 / 列表' },
    (el) => {
      const show = (i) => {
        el.innerHTML =
          '<div class="mb-box"><strong>' +
          (i ? '排序方式' : '保留编辑内容？') +
          '</strong>' +
          line(...(i ? ['名称', '日期', '大小'] : ['放弃', '保留']).map((t) => btn(t))) +
          '</div>' +
          btn('切换样式', i ? '切换确认框' : '切换列表框');
        list(el, '.mb-box button').forEach(
          (b) =>
            (b.onclick = () => {
              el.innerHTML = btn('重新打开', b.textContent + ' · 重新打开');
              q(el, 'button').onclick = () => show(i);
            }),
        );
        el.lastElementChild.onclick = () => show(!i);
      };
      show(false);
    },
  );
  add(
    'side',
    'sidesheet/SideSheetBehavior',
    '侧边面板',
    'overlay',
    '点左侧或右侧打开面板，按关闭按钮收起。',
    '可从屏幕两侧展开，示例用面板覆盖内容并保留旁边的背景。',
    { 位置: '左 / 右', 状态: '收起 / 展开' },
    (el) => {
      el.innerHTML =
        album() +
        line(btn('左侧'), btn('右侧')) +
        '<div class="mb-side">' +
        ico('x', '关闭') +
        '<b>文件详情</b><span>湖畔相册</span><small>12 张照片</small></div>';
      const panel = q(el, '.mb-side');
      list(el, 'button').forEach(
        (b, i) =>
          (b.onclick = () => {
            if (i !== 2) panel.dataset.variant = i;
            panel.inert = i === 2;
          }),
      );
      panel.inert = true;
    },
  );
  add(
    'sheet',
    'bottomsheet/BottomSheetBehavior',
    '可拖动底部面板',
    'overlay',
    '点顶部短条逐级展开或收起。也可向上或向下拖动。',
    '底部面板在折叠、半展开和完全展开之间停靠。这里用拖动阈值模拟停靠。',
    { 状态: '折叠 / 半展开 / 展开', 默认半高: '50%' },
    (el) => {
      el.innerHTML =
        album() +
        '<div class="mb-sheet">' +
        btn('切换展开高度', '<i></i>', 'mb-handle') +
        '<b>旅行相册</b><p>12 张照片 · 3 个视频</p><hr>本地存储 · 48 MB</div>';
      const box = q(el, '.mb-sheet'),
        handle = q(el, 'button');
      let count = 1,
        dragged = false;
      const set = (i) => {
        count = Math.max(0, Math.min(i, 2));
        box.style.top = ['76%', '50%', '8%'][count];
        handle.setAttribute('aria-expanded', count !== 0);
      };
      handle.onclick = (e) => {
        if (!dragged || !e.detail) set((count + 1) % 3);
        dragged = false;
      };
      drag(
        handle,
        'clientY',
        (d) => {
          box.style.translate = '0 ' + d + 'px';
        },
        (d) => {
          box.style.translate = '';
          dragged = Math.abs(d) > 12;
          if (dragged) set(count - Math.sign(d));
        },
      );
      set(1);
    },
  );
  add(
    'bottom',
    'bottomappbar/BottomAppBar',
    '底部栏与浮动入口',
    'navigation',
    '切换中间或末端停靠，点加号改变嵌入方式。',
    '底部栏支持嵌入或凹口锚定。示例以轮廓留白近似凹口边缘。',
    { 位置: 'CENTER / END', 停靠: 'EMBED / CRADLE' },
    (el) => {
      el.innerHTML =
        output +
        '<div class="mb-bar">' +
        ico('menu', '菜单') +
        ico('search', '搜索') +
        ico('plus', '切换嵌入方式', 'mb-fab') +
        '</div>';
      const [a, b, c] = list(el, 'button');
      a.onclick = () => say(el, '菜单');
      b.onclick = () => say(el, '搜索');
      toggle(c, (v) => {
        el.classList.toggle('mb-inset', v);
        say(el, v ? '嵌入' : '凹口');
      });
      variants(el, q(el, '.mb-bar'), ['居中', '末端']);
    },
  );
  add(
    'tools',
    'floatingtoolbar/FloatingToolbarLayout',
    '贴边与悬浮工具栏',
    'navigation',
    '切换工具栏位置，点各项工具查看反馈。',
    'FloatingToolbarLayout 按内容宽度悬浮，DockedToolbarLayout 贴合边缘。预览省略系统栏内边距。',
    { 布局: '悬浮 / 贴边' },
    (el) => {
      el.innerHTML = output + line(actions());
      choose(list(el, 'button'), (i) => say(el, labels[i]));
      variants(el, q(el, '.mb-row'), ['悬浮', '贴边']);
    },
  );
  add(
    'rail',
    'navigationrail/NavigationRailView',
    '展开式侧边导航',
    'navigation',
    '点菜单展开标签，选择分类后再次收窄。',
    '窄模式保留图标，展开时增加文本区域。示例只展示导航与主内容的分配。',
    { 状态: '展开 / 收起' },
    (el) => {
      el.innerHTML =
        '<div class="mb-links">' +
        ico('menu', '展开或收起') +
        ['images', 'circle-play', 'heart']
          .map((g, i) => btn(labels[i], icon(g) + '<span>' + labels[i] + '</span>'))
          .join('') +
        '</div><div class="mb-rail-page">' +
        output +
        album() +
        '</div>';
      const [menu, ...tabs] = list(el, 'button');
      toggle(menu, (v) => el.classList.toggle('mb-wide', v));
      choose(tabs, (i) => say(el, labels[i]));
    },
  );
  add(
    'carousel',
    'carousel/CarouselLayoutManager',
    '四种轮播布局',
    'navigation',
    '切换轮播策略，点预览或箭头切换焦点，也可横向滑动。',
    '横向排列按关键位置改变遮罩宽度。这里以固定取景近似四种策略，不复刻像素级关键线。',
    { 策略: 'MultiBrowse / Hero / FullScreen / Uncontained' },
    (el) => {
      el.innerHTML =
        '<div class="mb-strip">' +
        [1, 2, 3].map((n) => btn('照片' + n)).join('') +
        '</div>' +
        line(ico('chevron-left', '上一张'), output, ico('chevron-right', '下一张'));
      const strip = q(el, '.mb-strip'),
        [prev, next] = list(el, '.mb-row button');
      let index = 0;
      function show(i) {
        index = (i + 3) % 3;
        say(el, index + 1 + ' / 3');
        list(strip, 'button').forEach((b, j) => {
          b.dataset.pos = (j - index + 3) % 3;
          b.style.order = b.dataset.pos;
          b.style.backgroundPosition = j * 50 + '% 50%';
          b.onclick = () => show(index === j ? j + 1 : j);
        });
      }
      prev.onclick = () => show(index - 1);
      next.onclick = () => show(index + 1);
      drag(
        strip,
        'clientX',
        () => {},
        (x) => {
          if (Math.abs(x) > 25) show(index - Math.sign(x));
        },
      );
      variants(el, strip, ['多项', '主图', '全屏', '无界']);
      show(0);
    },
  );

  add(
    'card',
    'card/MaterialCardView',
    '可勾选图片卡片',
    'surfaces',
    '点图片卡切换勾选，再改变圆角和描边样式。',
    'MaterialCardView 可响应勾选状态，支持设置描边、前景和形状。',
    { 状态: '普通 / 勾选', 样例外观: '填充 / 描边 / 抬升' },
    (el) => {
      el.innerHTML = btn(
        '选择湖畔相册',
        album() + '<b>湖畔相册</b><small>12 张照片</small><i>' + icon('check') + '</i>',
        'mb-card',
      );
      const card = q(el, 'button');
      toggle(card, (v) => (q(card, 'i').hidden = !v), true);
      variants(el, card, ['填充', '描边', '抬升']);
    },
  );
  add(
    'shape',
    'imageview/ShapeableImageView',
    '图片裁切与形状',
    'surfaces',
    '切换裁切轮廓，再拖动滑块改变角部半径。',
    '比较圆角与切角路径，附加的拱形来自 MaterialShapes。路径在网页用 CSS 近似。',
    { 轮廓: 'Rounded / Cut / Arch', 预览尺寸: '96 × 96px' },
    (el) => {
      el.innerHTML = album() + range('角部大小', 42);
      const art = q(el, '.mb-lake'),
        r = q(el, 'input');
      const update = () => {
        art.style.setProperty('--r', r.value / 2 + '%');
        r.style.setProperty('--value', r.value + '%');
      };
      r.oninput = update;
      update();
      variants(el, art, ['圆角', '切角', '拱形']);
    },
  );
  add(
    'divider',
    'divider/MaterialDivider',
    '列表分隔与缩进',
    'surfaces',
    '切换水平、内缩、垂直分隔线，拖动滑块观察粗细。',
    'MaterialDivider 也能在 RecyclerView 中使用 ItemDecoration 按项绘制。',
    { 方向: '水平 / 垂直', 粗细: '可调' },
    (el) => {
      el.innerHTML = line('<span>相册</span>', '<i></i>', '<span>视频</span>') + range('分隔线粗细', 0);
      const row = q(el, '.mb-row'),
        r = q(el, 'input');
      r.oninput = () => {
        row.style.setProperty('--w', 1 + Number(r.value) / 15 + 'px');
        r.style.setProperty('--value', r.value + '%');
      };
      r.oninput();
      variants(el, row, ['水平', '内缩', '垂直']);
    },
  );
  add(
    'listing',
    'listitem/ListItemLayout',
    '多行列表与侧滑',
    'surfaces',
    '改变文字行数，向左拖动条目或点更多展开操作。',
    'ListItemLayout 可组合前置图标、各级文字和尾部操作，RevealLayout 在条目下方放置动作。',
    { 排版: '单行 / 双行 / 三行', 手势: '侧滑展开' },
    (el) => {
      el.innerHTML =
        '<div class="mb-item">' +
        btn('收藏', icon('heart'), 'mb-fav') +
        '<div>' +
        icon('image') +
        '<span>湖畔日落<small>夏季旅行</small><small>昨天 · 3.8 MB</small></span>' +
        ico('ellipsis-vertical', '展开操作') +
        '</div></div>' +
        output;
      const [fav, more] = list(el, 'button'),
        row = q(el, '.mb-item>div');
      const show = (v) => {
        row.style.transform = v ? 'translateX(-55px)' : 'none';
        more.setAttribute('aria-expanded', v);
        fav.inert = !v;
      };
      toggle(fav, (v) => {
        say(el, v ? '已收藏' : '未收藏');
        show(false);
      });
      more.onclick = () => show(fav.inert);
      drag(
        row,
        'clientX',
        (d) => {
          row.style.transform = 'translateX(' + Math.min(0, Math.max(-55, d - (fav.inert ? 0 : 55))) + 'px)';
        },
        (d) => show(Math.abs(d) < 8 ? !fav.inert : d < 0),
      );
      modes(el, ['单行', '双行', '三行'], (i) => list(row, 'small').forEach((s, j) => (s.hidden = j >= i)), 1);
    },
  );
  add(
    'dismiss',
    'behavior/SwipeDismissBehavior',
    '滑动移除条目',
    'motion',
    '横向滑动通知卡，越过阈值后松手移除。可点击移除并撤销。',
    '拖动方向、消失距离和透明度区间独立配置。网页仅按位移判断，不采集系统甩动速度。',
    { 方向: '起始 / 末端 / 双向', 预览阈值: '50%' },
    (el) => {
      el.innerHTML =
        '<div class="mb-box">' +
        line(icon('bell'), '相册备份已完成', ico('x', '移除通知')) +
        '</div>' +
        btn('撤销移除');
      const card = q(el, '.mb-box'),
        [clear, undo] = list(el, 'button');
      const remove = (v) => {
        card.hidden = v;
        undo.hidden = !v;
        card.style.translate = '';
        card.style.opacity = '';
      };
      clear.onclick = () => remove(true);
      undo.onclick = () => remove(false);
      drag(
        card,
        'clientX',
        (d) => {
          card.style.translate = d + 'px';
          card.style.opacity = Math.max(0.16, 1 - Math.abs(d) / card.clientWidth);
        },
        (d) => remove(Math.abs(d) > card.clientWidth / 2),
      );
      remove(false);
    },
  );
  add(
    'hide',
    'behavior/HideViewOnScrollBehavior',
    '滚动隐藏操作栏',
    'motion',
    '在卡片内上下滚动，更改操作栏隐藏的边缘。',
    '上推内容时移出视野，下拉内容时从相同边缘显示。移动距离取决于控件尺寸。',
    { 边缘: '左 / 底 / 右' },
    (el) => {
      el.innerHTML =
        '<div class="mb-feed" tabindex="0" aria-label="滚动示例">' +
        Array.from({ length: 12 }, (_, i) => '<p>湖畔旅行 · ' + (i + 1) + ' 月</p>').join('') +
        '<i>' +
        icon('plus') +
        '</i></div>';
      const feed = q(el, '.mb-feed');
      let prev = 0;
      feed.onscroll = () => {
        feed.classList.toggle('mb-away', feed.scrollTop > prev);
        prev = feed.scrollTop;
      };
      modes(
        el,
        ['左侧', '底部', '右侧'],
        (i) => {
          feed.dataset.variant = i;
          feed.classList.remove('mb-away');
        },
        1,
      );
    },
  );
  add(
    'tip',
    'tooltip/TooltipDrawable',
    '工具提示位置',
    'overlay',
    '移入或聚焦图标，点击保持提示。移开后点击可收起。',
    '带三角标记的提示气泡靠近锚点。示例根据两侧位置移动标记，省略系统窗口测量。',
    { 内容: '文字与标记', 预览: '悬停 / 聚焦 / 点击' },
    (el) => {
      el.innerHTML = line(
        ...['pencil-line', 'heart', 'share-2'].map((g, i) =>
          btn(
            ['编辑', '收藏', '分享'][i],
            icon(g) + '<span>' + ['编辑照片', '加入收藏', '分享图片'][i] + '</span>',
            'mb-tip',
          ),
        ),
      );
      list(el, 'button').forEach((b) => toggle(b, () => {}));
    },
  );
  add(
    'menu',
    'menu/res/values/styles.xml',
    '弹出式菜单样式',
    'overlay',
    '点右上角三点打开菜单，选择视图后观察标记。',
    '此模块提供菜单的基础样式资源。网页把样式用于带图标的单选菜单，数据仅在预览中保存。',
    { 布局: '锚点弹出', 样式来源: 'Material 菜单资源' },
    (el) => {
      el.innerHTML =
        line(output, ico('ellipsis-vertical', '视图菜单')) +
        '<div class="mb-box">' +
        ['列表', '网格', '大图'].map((t, i) => btn(t, icon(['list', 'layout-grid', 'image'][i]) + t)).join('') +
        '</div>';
      const more = q(el, 'button'),
        menu = q(el, '.mb-box');
      const open = (v) => {
        menu.hidden = !v;
        more.setAttribute('aria-expanded', v);
      };
      more.onclick = () => open(menu.hidden);
      choose(list(menu, 'button'), (i) => {
        say(el, '当前视图 · ' + ['列表', '网格', '大图'][i]);
        open(false);
      });
      open(true);
    },
  );
  add(
    'progress',
    'progressindicator/LinearProgressIndicator',
    '直线与圆形进度',
    'controls',
    '切换进度种类，拖动进度值或选择不确定模式。',
    'LinearProgressIndicator 与 CircularProgressIndicator 共用进度状态。动画轨迹按网页缩略，减少动态效果时静止显示。',
    { 直线: '连续 / 分段', 圆形: '顺时针 / 逆时针' },
    (el) => {
      el.innerHTML = '<div class="mb-progress"><i></i>' + output + '</div>' + range('进度', 64);
      const r = q(el, 'input'),
        panel = q(el, '.mb-progress');
      const update = () => {
        r.style.setProperty('--value', r.value + '%');
        panel.style.setProperty('--n', r.disabled ? '28%' : r.value + '%');
        say(el, r.disabled ? '加载中' : r.value + '%');
      };
      r.oninput = update;
      modes(el, ['线形', '圆形', '不确定'], (i) => {
        panel.dataset.variant = i;
        r.disabled = i === 2;
        update();
      });
    },
  );
  add(
    'morph',
    'loadingindicator/LoadingIndicator',
    '变形加载图案',
    'motion',
    '点播放开始变形，再次点击暂停，也可以切换底座。',
    'LoadingIndicator 允许单独设置指示器颜色与容器颜色。网页近似旋转和轮廓变化，保留暂停能力。',
    { 显示: '独立 / 有容器', 循环: '手动启动' },
    (el) => {
      el.innerHTML = '<div class="mb-loading"><i></i></div>' + line(btn('播放'), btn('切换底座'));
      const [play, base] = list(el, 'button');
      toggle(play, (v) => {
        el.classList.toggle('mb-go', v);
        play.textContent = v ? '暂停' : '播放';
        play.setAttribute('aria-label', play.textContent);
      });
      toggle(base, (v) => el.classList.toggle('mb-tray', v), true);
    },
  );
  add(
    'type',
    'textview/MaterialTextView',
    '指定文字行高',
    'surfaces',
    '改变行高，观察三行文字的基线和段落高度。',
    'MaterialTextView 可从文字样式读取行高。示例使用等字号的浏览器字体。',
    { 字号: '演示 15px', 行高: '20 / 26 / 32px' },
    (el) => {
      el.innerHTML =
        '<div class="mb-box">山间清晨，薄雾浮起。<br>穿过树林，沿小径向下。<br>到达湖边，阳光映上水面。</div>';
      modes(el, ['20px', '26px', '32px'], (_, s) => (q(el, '.mb-box').style.lineHeight = s));
    },
  );
  add(
    'focus',
    'focus/FocusRingDrawable',
    '焦点轮廓',
    'motion',
    '点任一图标后按 Tab 移动焦点，也可以切换描边宽度。',
    '独立的外圈与内圈避免焦点边界融入背景。预览以 CSS 模拟焦点位置。',
    { 绘制: '内描边 / 外描边' },
    (el) => {
      el.innerHTML = line(actions()) + output;
      const row = q(el, '.mb-row');
      list(row, 'button').forEach((b, i) => {
        b.onfocus = () => say(el, '当前焦点 · ' + labels[i]);
        b.onclick = () => b.focus();
      });
      modes(el, ['细环', '粗环'], (i) => {
        row.dataset.variant = i;
        say(el, '点图标查看焦点');
      });
    },
  );
  add(
    'ripple',
    'ripple/RippleDrawableCompat',
    '触点波纹',
    'motion',
    '在面板不同位置按下，波纹从触点扩散。',
    'Compat 版本提供状态覆盖层。这里将其与支持触点动画的绘制方式并列。',
    { 反馈: '状态层 / 扩散' },
    (el) => {
      el.innerHTML = btn('轻触此处', '轻触此处', 'mb-ink');
      const b = q(el, 'button');
      function press(x, y) {
        const r = b.getBoundingClientRect();
        const ink = document.createElement('i');
        ink.style.left = x + 'px';
        ink.style.top = y + 'px';
        const radius = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
        ink.style.width = radius * 2 + 'px';
        b.append(ink);
        const effect = ink.animate(
          [
            { scale: b.dataset.variant === '1' ? 0 : 1, opacity: 0.4 },
            { scale: 1, opacity: 0 },
          ],
          { duration: reducedMotion.matches ? 50 : 460, easing: 'ease-out' },
        );
        effect.finished.then(() => ink.remove());
      }
      b.onpointerdown = (e) => press(e.offsetX, e.offsetY);
      b.onclick = (e) => {
        if (!e.detail) press(b.clientWidth / 2, b.clientHeight / 2);
      };
      variants(el, b, ['状态层', '波纹'], 1);
    },
  );
  add(
    'reveal',
    'circularreveal/CircularRevealWidget',
    '圆形揭示动画',
    'motion',
    '点击图片角落的箭头，展开或收回信息层。',
    'RevealInfo 由圆心和半径定义。不同布局容器共享揭示方法，网页使用圆形裁切路径。',
    { 核心参数: '中心 X、Y 和半径' },
    (el) => {
      el.innerHTML = btn('切换信息层', '<span>清晨 · 湖畔</span>' + icon('chevron-right'), 'mb-lake mb-reveal');
      toggle(q(el, 'button'), () => {});
    },
  );
  add(
    'transform',
    'transition/MaterialContainerTransform',
    '共享容器转换',
    'motion',
    '点击图片在缩略图和相册卡片之间切换，选择不同的交叉淡化模式。',
    '起点和终点共享形状与内容。示例只在同一容器中插值尺寸、圆角和透明度。',
    { 淡化模式: 'IN / OUT / CROSS / THROUGH' },
    (el) => {
      el.innerHTML =
        '<div class="mb-transform">' + btn('切换相册', '<span>湖畔旅行</span>', 'mb-lake') + '</div>';
      const b = q(el, 'button');
      toggle(b, (v) => {
        if (!b.dataset.variant || reducedMotion.matches) return;
        const frames = [
          [0.45, 1],
          [1, 0.5, 1],
          [1, 0.35, 1],
          [1, 0, 0, 1],
        ][+b.dataset.variant];
        b.animate({ opacity: v ? frames : frames.slice().reverse() }, { duration: 380 });
      });
      variants(el, b, ['淡入', '淡出', '交叉', '穿透']);
    },
  );
  add(
    'axis',
    'transition/MaterialSharedAxis',
    '共享轴与淡化',
    'motion',
    '选切换方式后点相册切换页面，观察空间轴和淡入效果。',
    'MaterialSharedAxis 可沿 X、Y 或 Z 轴运动。另附淡化、穿透淡化和高度缩放的网页近似。',
    { 轴向: 'X / Y / Z', 参考类: 'MaterialFade / FadeThrough / ElevationScale' },
    (el) => {
      el.innerHTML =
        btn('切换相册', '', 'mb-lake mb-axis') +
        '<select aria-label="选择过渡方式">' +
        ['X 轴', 'Y 轴', 'Z 轴', '淡化', '穿透淡化', '高度缩放']
          .map((t) => '<option>' + t + '</option>')
          .join('') +
        '</select>';
      const b = q(el, 'button'),
        sel = q(el, 'select');
      b.textContent = '清晨';
      let next = false;
      b.onclick = () => {
        next = !next;
        b.dataset.alt = next;
        const d = next ? 1 : -1,
          i = sel.selectedIndex;
        b.textContent = next ? '黄昏' : '清晨';
        if (reducedMotion.matches) return;
        const from = [
          'translateX(' + d * 60 + '%)',
          'translateY(' + d * 55 + '%)',
          'scale(' + (next ? 0.72 : 1.16) + ')',
          'none',
          'scale(.9)',
          'scale(.82)',
        ][i];
        b.animate(
          [
            { transform: from, opacity: i === 4 ? 0 : 0.25 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 340, easing: 'ease-out' },
        );
      };
    },
  );
  add(
    'expand',
    'transformation/FabTransformationBehavior',
    '浮动按钮展开',
    'motion',
    '点加号展开操作面板，再点关闭还原。',
    '示意旧版展开行为与遮罩联动。旧版行为仍在仓库中，示例没有调用系统动画。',
    { 状态: '收起 / 展开', 入口: '浮动按钮' },
    (el) => {
      el.innerHTML =
        btn('展开操作', icon('plus'), 'mb-fab') +
        '<div class="mb-box">新建' +
        line(actions(), ico('x', '关闭')) +
        '</div>' +
        output;
      const [fab, ...options] = list(el, 'button');
      const open = (v) => {
        fab.hidden = v;
        q(el, '.mb-box').hidden = !v;
        fab.setAttribute('aria-expanded', v);
      };
      fab.onclick = () => open(true);
      options.forEach(
        (b, i) =>
          (b.onclick = () => {
            say(el, i === 3 ? '已关闭' : '已创建' + labels[i]);
            open(false);
          }),
      );
      open(false);
    },
  );
  add(
    'back',
    'motion/MaterialSideContainerBackHelper',
    '返回进度预览',
    'motion',
    '拖动进度条，模拟从侧边返回时的缩放与位移。',
    '侧容器与底部容器会根据返回进度改变几何形状。网页仅演示方向和进度关系，不接管系统返回。',
    { 容器: '侧边 / 底部 / 主内容' },
    (el) => {
      el.innerHTML = '<div class="mb-back">' + album() + '</div>' + range('返回进度', 0);
      const r = q(el, 'input'),
        a = q(el, '.mb-lake');
      modes(el, ['侧边', '底部', '主内容'], (i) => {
        r.oninput = () => {
          const x = r.value / 100;
          r.style.setProperty('--value', r.value + '%');
          a.style.transform = [
            'translateX(' + -25 * x + '%) scaleX(' + (1 - 0.25 * x) + ')',
            'translateY(' + 35 * x + '%) scaleY(' + (1 - 0.2 * x) + ')',
            'scale(' + (1 - 0.28 * x) + ')',
          ][i];
        };
        r.oninput();
      });
    },
  );
  add(
    'tonal',
    'elevation/ElevationOverlayProvider',
    '表面层级与阴影',
    'surfaces',
    '选择层级，对比底色、边界和投影。',
    'SurfaceColors 与 ElevationOverlayProvider 决定不同层级的表面处理。示例用强调色混合近似层级，参数为演示值。',
    { 演示层级: '0 / 1 / 3 / 6' },
    (el) => {
      el.innerHTML = '<div class="mb-level"></div>';
      const b = q(el, '.mb-level');
      modes(el, ['0', '1', '3', '6'], (i, t) => {
        b.style.setProperty('--p', i * 5 + '%');
        b.style.boxShadow = '0 ' + t + 'px ' + +t * 3 + 'px #0f172a22';
        b.textContent = '层级 ' + t;
      });
    },
  );
  add(
    'color',
    'color/DynamicColors',
    '动态配色与对比度',
    'surfaces',
    '切换网站顶部的强调色，再选择常规或高对比度。',
    '用当前图鉴色演示主题角色变化。Android 的壁纸取色、HCT 和设备可用性判断需在原生环境核对。',
    { 模式: '模拟色彩角色', 输入: '图鉴强调色' },
    (el) => {
      el.innerHTML = line('<span>主色</span>', '<span>容器</span>', '<span>表面</span>');
      variants(el, q(el, '.mb-row'), ['常规', '高对比']);
    },
  );
  return all;
})();
