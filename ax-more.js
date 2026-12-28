// AndroidX AppCompat and Preference. Render a new, self-contained example on every mount.
const axMore = (() => {
  const entries = [];
  const app = 'appcompat/appcompat/src/main/';
  const source = (part) => app + 'java/androidx/appcompat/' + part;
  const pref = (part) => 'preference/preference/src/main/java/androidx/preference/' + part + '.java';
  const widget = (part) => source('widget/' + part + '.java');
  const register = (key, name, en, category, file, symbol, hint, note, params, mount) =>
    entries.push({
      id: 'ax-' + key,
      name,
      en,
      category,
      file,
      symbol,
      try: hint,
      note,
      params,
      mount,
    });
  const btn = (label, css = '', html = label) =>
    `<button type="button" class="${css}" aria-label="${label}">${html}</button>`;
  const glyph = (id, label, css = '') => btn(label, 'ax-icon ' + css, icon(id));
  const cell = (title, small = '') => `<span>${title}${small ? `<small>${small}</small>` : ''}</span>`;
  const list = (items) => `<div class="ax-list">${items.join('')}</div>`;
  const row = (title, small = '', action = '', css = '') =>
    btn(title, 'ax-row ' + css, cell(title, small) + action);
  const bar = (items) => `<div class="ax-bar">${items.join('')}</div>`;
  const choose = (options, label = '演示样式') =>
    `<select aria-label="${label}">${options.map((t, i) => `<option value="${i}">${t}</option>`).join('')}</select>`;
  const selected = (b, on) => b.setAttribute('aria-pressed', String(on));
  const group = (items, i) => Array.from(items).forEach((b, n) => selected(b, n === i));
  const bind = (el, selector, fn) =>
    el.querySelectorAll(selector).forEach((b, i) => (b.onclick = () => fn(b, i)));
  const toggle = (b, attr = 'aria-pressed') => {
    const on = b.getAttribute(attr) !== 'true';
    b.setAttribute(attr, on);
    return on;
  };
  const text = (el, s) => (el.querySelector('output').textContent = s);
  const status = (s) => `<output>${s}</output>`;
  const field = (label, placeholder, extra = '') =>
    `<input type="text" autocomplete="off" placeholder="${placeholder}" aria-label="${label}" ${extra}>`;
  const rail = (label, value = 56) =>
    `<input type="range" min="0" max="100" value="${value}" aria-label="${label}">`;
  const check = () => '<i class="ax-check">' + icon('check') + '</i>';
  const sy = () => '<i class="ax-slider"></i>';
  const sw = (title, on, css = '') =>
    `<button type="button" class="ax-row ${css}" role="switch" aria-checked="${on}" aria-label="${title}">${cell(title)}${sy()}</button>`;
  const switches = (el) => bind(el, '[role=switch]', (b) => toggle(b, 'aria-checked'));
  const fork = (el, choices, render) => {
    el.innerHTML = bar([choose(choices)]) + '<div class="ax-body"></div>';
    const sel = el.querySelector('select');
    sel.onchange = () => render(el.lastElementChild, +sel.value);
    sel.onchange();
  };
  const fill = (control) => {
    control.style.setProperty('--ax-fill', (100 * control.value) / control.max + '%');
  };

  register(
    'toggle',
    '滑动开关',
    'SwitchCompat',
    'controls',
    widget('SwitchCompat'),
    'SwitchCompat',
    '点按任一行，或左右拖动滑块。快速连点可逆转移动方向。',
    'Android 6 及以上用 300ms 插值过渡。轨道和滑块尺寸分别取自 sesl_switch_track_on 和 sesl_switch_thumb_on，按压时保持外框尺寸。',
    { 开关宽度: '32dp', 轨道高度: '20dp', 实心滑块: '16dp', 滑动时间: '300ms', 曲线: '0.22, 0.25, 0, 1' },
    (el) => {
      el.innerHTML = list([sw('显示通知', true), sw('静音提醒', false)]);
      switches(el);
      for (const b of el.querySelectorAll('button')) {
        const handle = b.querySelector('i');
        let down,
          dragged = false;
        handle.onpointerdown = (e) => {
          if (e.button || !e.isPrimary) return;
          dragged = false;
          down = e.clientX;
          handle.setPointerCapture(e.pointerId);
        };
        handle.onpointermove = (e) => {
          if (down === undefined || Math.abs(e.clientX - down) < 4) return;
          dragged = true;
          b.setAttribute('aria-checked', e.clientX > down);
        };
        handle.onlostpointercapture = () => {
          down = undefined;
        };
        handle.onpointercancel = () => {
          down = undefined;
          dragged = false;
        };
        b.onclick = (e) => {
          if (!dragged || !e.detail) toggle(b, 'aria-checked');
          dragged = false;
        };
        b.addEventListener('pointerdown', () => {
          dragged = false;
        });
      }
    },
  );

  register(
    'toggle-guard',
    '需确认的开关',
    'Toggle switch',
    'controls',
    widget('SeslToggleSwitch'),
    'SeslToggleSwitch',
    '开启时选择取消或允许，关闭时直接生效。',
    '打开前由监听器决定是否接受状态变化。确认步骤是网页给出的拦截场景。',
    { 拦截时机: '切换前', 开关宽度: '32dp' },
    (el) => {
      el.innerHTML = list([sw('同步相册', false)]) + bar([btn('取消'), btn('允许', 'ax-main')]);
      const [main, cancel, ok] = el.querySelectorAll('button'),
        actions = el.lastElementChild;
      actions.hidden = true;
      main.onclick = () => {
        if (main.getAttribute('aria-checked') === 'true') main.setAttribute('aria-checked', 'false');
        else actions.hidden = !actions.hidden;
      };
      cancel.onclick = () => {
        actions.hidden = true;
        main.focus({ preventScroll: true });
      };
      ok.onclick = () => {
        main.setAttribute('aria-checked', 'true');
        cancel.click();
      };
    },
  );

  register(
    'buttons',
    '常规与小号按钮',
    'Button and toggle button',
    'controls',
    widget('AppCompatButton'),
    'AppCompatButton / AppCompatToggleButton',
    '切换尺寸与边框样式，点击“收藏”切换选中，点击“保存”检查按下反馈。',
    '圆角取自当前分支的 sesl_button_corner_radius 与 sesl_button_small_corner_radius。按钮宽度随文本伸缩。',
    { 常规圆角: '18dp', 小号圆角: '16dp', 字号: '15sp', 水平内边距: '8dp' },
    (el) => {
      el.innerHTML =
        bar([btn('常规'), btn('小号'), choose(['实色', '无边框', '禁用'])]) +
        bar([btn('收藏', 'ax-soft'), btn('保存', 'ax-main')]) +
        status('未收藏');
      const [normal, small, save, f] = el.querySelectorAll('button');
      const resize = (i) => {
        group([normal, small], i);
        el.classList.toggle('ax-small', !!i);
      };
      normal.onclick = () => resize(0);
      small.onclick = () => resize(1);
      resize(0);
      el.querySelector('select').onchange = (e) => {
        el.classList.toggle('ax-plain', e.target.value === '1');
        save.disabled = f.disabled = e.target.value === '2';
      };
      selected(save, false);
      save.onclick = () => {
        save.textContent = toggle(save) ? '已收藏' : '收藏';
        text(el, save.textContent);
      };
      f.onclick = () => text(el, '已保存');
    },
  );

  register(
    'check',
    '复选与勾选文字',
    'Check box and checked text',
    'input',
    widget('AppCompatSeslCheckedTextView'),
    'AppCompatCheckBox / SeslCheckedTextView',
    '分别试试起始侧的复选框与末端的勾选图标。',
    '对照独立复选框和可勾选文字的布局。两种控件都能由整行切换。',
    { 文字侧留白: '18dp', 选择方式: '多选' },
    (el) => {
      el.innerHTML = list([
        btn('照片', 'ax-row', check() + '照片'),
        row('视频', '', icon('check'), 'ax-tick'),
        row('文档', '', icon('check'), 'ax-tick'),
      ]);
      bind(el, 'button', (b) => toggle(b));
      selected(el.querySelector('button'), true);
    },
  );

  register(
    'radio',
    '单选按钮组',
    'Radio button',
    'input',
    widget('AppCompatRadioButton'),
    'AppCompatRadioButton',
    '选择不同画质，观察圆环内实心点的切换。',
    '示例让三个独立按钮互斥，整行文字也能改变选中项。',
    { 状态: '选中 / 未选中', 示例选项: '3 项' },
    (el) => {
      el.innerHTML = list(['原始画质', '高清', '节省空间'].map((t) => row(t, '', '<i class="ax-radio"></i>')));
      const buttons = el.querySelectorAll('button');
      bind(el, 'button', (_, i) => group(buttons, i));
      group(buttons, 1);
    },
  );

  register(
    'rating',
    '星级评分条',
    'Rating bar',
    'input',
    widget('AppCompatRatingBar'),
    'AppCompatRatingBar',
    '拖动星星或用左右方向键微调，按钮可切换整星和半星。',
    '星形轨道按星数铺开。这里以五颗星演示步长和动态填充。',
    { 示例满分: '5 星', 示例步长: '0.5 / 1' },
    (el) => {
      el.innerHTML =
        '<div class="ax-stars"><span aria-hidden="true">★★★★★</span><input type="range" min="0" max="5" value="3.5" step="0.5" aria-label="星级评分"></div>' +
        bar([status('3.5 / 5'), btn('半星', 'ax-soft')]);
      const r = el.querySelector('input'),
        b = el.querySelector('button');
      r.oninput = () => {
        text(el, r.value + ' / 5');
        el.style.setProperty('--ax-fill', r.value * 20 + '%');
      };
      b.onclick = () => {
        const whole = r.step === '0.5';
        r.step = whole ? '1' : '0.5';
        b.textContent = whole ? '整星' : '半星';
        r.oninput();
      };
      r.oninput();
    },
  );

  register(
    'icon',
    '图像操作按钮',
    'Image button and image view',
    'controls',
    widget('AppCompatImageButton'),
    'AppCompatImageButton / AppCompatImageView',
    '点切换图标，或点爱心独立收藏当前照片。',
    '图像与操作按钮分开保存状态。示例通过同一湖景的不同比例取景模拟三张照片。',
    { 取景示例: '3 张', 状态: '独立收藏' },
    (el) => {
      el.innerHTML =
        '<div class="ax-photo">' +
        glyph('chevron-left', '上一张') +
        glyph('heart', '收藏照片') +
        glyph('chevron-right', '下一张') +
        '</div>' +
        status('1 / 3');
      const [a, heart, b] = el.querySelectorAll('button'),
        on = [false, false, false];
      let pos = 0;
      const show = () => {
        el.firstElementChild.style.backgroundPosition = pos * 50 + '% center';
        selected(heart, on[pos]);
        text(el, pos + 1 + ' / 3');
      };
      a.onclick = () => {
        pos = (pos + 2) % 3;
        show();
      };
      b.onclick = () => {
        pos = (pos + 1) % 3;
        show();
      };
      heart.onclick = () => {
        on[pos] = !on[pos];
        show();
      };
      show();
    },
  );

  register(
    'seek',
    '细轨、警告与双色滑杆',
    'Seek bar modes',
    'controls',
    widget('SeslAbsSeekBar'),
    'SeslSeekBar / AppCompatSeekBar',
    '切换滑杆类型并拖动。警告模式拉到最右端，双色模式可跨过 70% 分界。',
    '警告模式到最大值时变色。双色模式单独设置重叠阈值。分隔模式在滑块与中心标记处区分轨道。网页不输出设备振动。',
    { 细轨高度: '3dp', 按下高度: '13dp', 滑块半径: '6.5dp', 示例分界: '70%' },
    (el) => slider(el, ['标准', '警告', '双色', '分隔', '分档']),
  );
  register(
    'seek-expand',
    '宽轨与竖向滑杆',
    'Expanded and vertical seek bars',
    'controls',
    widget('SeslAbsSeekBar'),
    'SeslAbsSeekBar · MODE_EXPAND',
    '按住滑块观察宽度变化，也可切到竖向并上下拖动。',
    '展开模式横竖轨使用相同的粗细变化。竖向值从底部向上递增。',
    { 轨高: '14 → 22dp', 滑块半径: '10dp', 触摸波纹半径: '16dp' },
    (el) => slider(el, ['横向宽轨', '竖向宽轨', '竖向细轨']),
  );
  function slider(el, labels) {
    let value = 60;
    fork(el, labels, (box, i) => {
      const label = labels[i],
        level = label === '分档',
        vertical = label.startsWith('竖'),
        wide = label.endsWith('宽轨');
      box.innerHTML = `<div class="ax-track">${rail(label, value)}</div>${status('')}`;
      box.className =
        'ax-body ax-rail' +
        (vertical ? ' ax-upright' : '') +
        (wide ? ' ax-wide' : '') +
        (level ? ' ax-level' : '') +
        (label === '分隔' ? ' ax-split' : '');
      const control = box.querySelector('input');
      if (level) control.step = 20;
      control.oninput = () => {
        value = Number(control.value);
        const color = label === '警告' && value === 100 ? '#e65531' : 'var(--accent)';
        const v =
          label === '双色'
            ? `linear-gradient(90deg, var(--accent) 0 ${Math.min(value, 70)}%,var(--track) 0 70%, #e65531 70% ${Math.max(value, 70)}%,#e6553138 ${Math.max(value, 70)}%)`
            : `linear-gradient(90deg,${color} ${value}%,var(--track) 0)`;
        box.style.setProperty('--ax-band', v);
        box.style.setProperty('--ax-fill', value + '%');
        box.style.setProperty('--ax-knob', label === '双色' && value > 70 ? '#e65531' : color);
        text(box, level ? value / 20 + ' / 5' : value + '%');
      };
      control.oninput();
    });
  }

  register(
    'progress',
    '进度指示样式',
    'Progress bar modes',
    'controls',
    widget('SeslProgressBar'),
    'SeslProgressBar',
    '选进度模式，再拖动下方演示值。最后一项可预览不确定进度。',
    '圆形和水平渐变使用浏览器渐变近似。警告、双色、分隔与分档按同源滑杆语义演示，具体样式还取决于 Android drawable。',
    { 线高: '5dp', 大圆直径: '60dp', 小圆直径: '24dp', 模式常量: '11 种' },
    (el) => {
      const labels = [
        '水平',
        '渐变水平',
        '圆形',
        '渐变圆形',
        '竖向',
        '横向加宽',
        '竖向加宽',
        '警告',
        '双色',
        '分隔',
        '分档',
        '加载中',
      ];
      el.innerHTML =
        bar([choose(labels, '进度模式'), status('')]) +
        '<div class="ax-progress-demo"><i></i></div>' +
        bar([choose(['60dp', '16dp', '24dp', '75dp'], '圆形进度直径'), rail('演示进度', 64)]);
      const sel = el.querySelector('select'),
        r = el.querySelector('input'),
        track = el.querySelector('i');
      const size = el.querySelectorAll('select')[1];
      size.onchange = () => track.style.setProperty('--ax-size', [60, 16, 24, 75][+size.value] + 'px');
      sel.onchange = r.oninput = () => {
        const i = +sel.value;
        size.hidden = ![2, 3, 11].includes(i);
        track.className = 'ax-prog-' + i;
        track.style.setProperty('--ax-color', i === 7 && r.value === '100' ? '#da4b32' : 'var(--accent)');
        el.style.setProperty('--ax-fill', r.value + '%');
        r.disabled = i === 11;
        text(el, r.disabled ? '等待中' : r.value + '%');
      };
      r.oninput();
    },
  );

  register(
    'load-dialog',
    '任务进度对话框',
    'Progress dialog',
    'overlay',
    app + 'res/layout/sesl_progress_dialog.xml',
    'sesl_progress_dialog / sesl_progress_dialog_circle',
    '选择圆形或水平进度，按下一步推进示例任务，结束后可重来。',
    '布局资源区分普通进度、带说明的圆形进度。这里通过手动步进控制展示，方便观察中间状态。',
    { 圆形区域: '70dp', 文字: '14dp', 水平留白: '16dp' },
    (el) => {
      el.innerHTML =
        bar([choose(['圆形', '水平']), btn('下一步')]) +
        '<div class="ax-dialog"><b>同步文件</b><div class="ax-progress-demo"><i></i></div>' +
        status('') +
        '</div>';
      let progress = 20;
      const s = el.querySelector('select');
      s.onchange = () => {
        el.style.setProperty('--ax-fill', progress + '%');
        el.querySelector('i').className = 'ax-prog-' + (s.value === '0' ? 2 : 0);
        text(el, progress + '%');
      };
      el.querySelector('button').onclick = () => {
        progress = (progress + 20) % 120;
        s.onchange();
      };
      s.onchange();
    },
  );

  register(
    'dots',
    '双尺寸分页指示器',
    'Page indicator',
    'navigation',
    source('widget/SeslIndicator.kt'),
    'SeslIndicator',
    '点击任一圆点导航，点右侧按钮更改圆点大小。',
    '激活圆点与页面内容同步切换。每个圆点的触摸区大于实际图形。',
    { 大圆点: '7dp', 小圆点: '5dp', 水平留白: '12 / 8dp' },
    (el) => {
      const names = ['相册', '图片', '视频', '收藏'];
      el.innerHTML =
        '<div class="ax-pager"></div>' +
        bar(names.map((t) => btn(t, 'ax-dot', '<i></i>')).concat(btn('小圆点', 'ax-soft')));
      const dots = el.querySelectorAll('.ax-dot'),
        size = el.querySelector('.ax-soft');
      bind(el, '.ax-dot', (_, i) => {
        group(dots, i);
        el.firstElementChild.innerHTML = icon(['images', 'image', 'circle-play', 'heart'][i]) + names[i];
      });
      size.onclick = () => {
        size.textContent = el.classList.toggle('ax-tiny') ? '大圆点' : '小圆点';
      };
      dots[0].click();
    },
  );

  register(
    'toolbar',
    '操作栏与多选模式',
    'Toolbar and action mode',
    'navigation',
    widget('Toolbar'),
    'Toolbar / ActionBarContextView',
    '点编辑进入多选，点照片改变选中数。返回按钮退出，三横菜单可变成箭头。',
    '多选时关闭按钮、数量与操作替换普通工具栏。箭头用 CSS 线段模拟 DrawerArrowDrawable。',
    { 栏高: '56dp', 内容起始: '28dp', 带返回键: '60dp' },
    (el) => {
      const draw = (editing) => {
        el.innerHTML =
          '<div class="ax-toolbar">' +
          (editing ? glyph('x', '退出选择') : btn('菜单', 'ax-drawer', '<i></i>')) +
          '<b>' +
          (editing ? '已选 0 项' : '相册') +
          '</b>' +
          (editing ? btn('全选') : glyph('pencil-line', '编辑')) +
          '</div>' +
          '<div class="ax-pics">' +
          [1, 2, 3].map((n) => btn('照片 ' + n, '', icon('check'))).join('') +
          '</div>';
        const [left, right] = el.querySelectorAll('.ax-toolbar button'),
          pics = el.querySelectorAll('.ax-pics button');
        const refresh = () => {
          const n = el.querySelectorAll('.ax-pics [aria-pressed=true]').length;
          el.querySelector('b').textContent = '已选 ' + n + ' 项';
          right.textContent = n === pics.length ? '取消全选' : '全选';
        };
        left.onclick = () => {
          if (editing) draw(false);
          else el.querySelector('b').textContent = toggle(left) ? '我的文件' : '相册';
        };
        right.onclick = () => {
          if (!editing) return draw(true);
          const all = [...pics].some((b) => b.getAttribute('aria-pressed') !== 'true');
          pics.forEach((b) => selected(b, all));
          refresh();
          right.textContent = all ? '取消全选' : '全选';
        };
        bind(el, '.ax-pics button', (b, i) => {
          if (!editing) {
            draw(true);
            el.querySelectorAll('.ax-pics button')[i].click();
          } else {
            toggle(b);
            refresh();
          }
        });
      };
      draw(false);
    },
  );

  register(
    'tabs',
    '可滚动操作栏标签',
    'Scrolling tabs',
    'navigation',
    widget('ScrollingTabContainerView'),
    'ScrollingTabContainerView',
    '横向滚动标签，点选后滚入可视区域。切到紧凑模式查看下拉选项。',
    '宽度不足时，传统 ActionBar 支持将标签折入下拉选择。网页可手动切换两种布局。',
    { 显示方式: '滑动 / 下拉', 示例标签: '6 项' },
    (el) => {
      const names = ['全部', '照片', '视频', '收藏', '分享', '最近删除'];
      el.innerHTML =
        bar([choose(['横向标签', '下拉标签'])]) +
        '<div class="ax-tabs">' +
        names.map((n) => btn(n)).join('') +
        '</div>' +
        choose(names, '选择标签') +
        status('');
      const [mode, sel] = el.querySelectorAll('select'),
        tabs = el.querySelector('.ax-tabs');
      const select = (i) => {
        group(tabs.children, i);
        text(el, names[i] + ' · ' + [93, 65, 28, 19, 7, 2][i]);
        sel.value = i;
        tabs.scrollLeft = tabs.children[i].offsetLeft - (tabs.clientWidth - tabs.children[i].offsetWidth) / 2;
      };
      mode.onchange = () => {
        tabs.hidden = mode.value === '1';
        sel.hidden = !tabs.hidden;
        select(+sel.value);
      };
      sel.onchange = () => select(+sel.value);
      bind(tabs, 'button', (_, i) => select(i));
      mode.onchange();
    },
  );

  register(
    'badges',
    '操作菜单角标',
    'Action menu badges',
    'navigation',
    source('view/menu/ActionMenuItemViewBadgedWrapper.java'),
    'ActionMenuItemViewBadgedWrapper / SeslMenuItem',
    '点通知或收藏清除角标。点新增可恢复圆点并增加计数。',
    '同一操作栏内对比纯圆点与带数字的角标。状态只保存在演示中。',
    { 角标直径: '6dp', 数字字号: '11sp' },
    (el) => {
      el.innerHTML =
        '<div class="ax-toolbar"><b>动态</b>' +
        glyph('bell', '查看通知') +
        glyph('heart', '查看收藏') +
        '</div>' +
        bar([btn('新增', 'ax-main')]) +
        status('有新内容');
      const [dot, n, add] = el.querySelectorAll('button');
      let total = 3;
      function refresh() {
        dot.classList.add('ax-mark');
        n.dataset.num = total;
      }
      dot.onclick = () => {
        dot.classList.remove('ax-mark');
        text(el, '已读');
      };
      n.onclick = () => {
        delete n.dataset.num;
        total = 0;
        text(el, '已查看收藏');
      };
      add.onclick = () => {
        total++;
        refresh();
        text(el, '有新内容');
      };
      refresh();
    },
  );

  register(
    'menu',
    '分组与级联菜单',
    'Grouped popup menu',
    'overlay',
    widget('PopupMenu'),
    'PopupMenu / CascadingMenuPopup / SeslMenuDivider',
    '打开更多，勾选显示预览，或进入排序子菜单选择顺序。',
    '菜单组间按圆点直径和间距分配分隔线。小卡片将级联菜单放在原位以免超出边缘。',
    { 圆角: '26dp', 行高下限: '44dp', 分隔点: '1.5dp', 点间距: '3dp' },
    (el) => {
      let shown = true,
        sort = '修改日期';
      const draw = (level = 0) => {
        el.innerHTML = bar([status(sort + (shown ? ' · 预览' : '')), glyph('ellipsis-vertical', '更多')]);
        const trigger = el.querySelector('button');
        trigger.setAttribute('aria-expanded', !!level);
        trigger.onclick = () => draw(level ? 0 : 1);
        if (!level) return;
        const pane = document.createElement('div');
        pane.className = 'ax-menu';
        pane.innerHTML =
          level === 1
            ? row('排序', '', icon('chevron-right')) + '<hr>' + row('显示预览', '', check())
            : ['修改日期', '文件名', '文件大小'].map((t) => row(t, '', '<i class="ax-radio"></i>')).join('');
        el.append(pane);
        const opts = pane.querySelectorAll('button');
        if (level === 1) {
          selected(opts[1], shown);
          opts[0].onclick = () => draw(2);
          opts[1].onclick = () => {
            shown = !shown;
            draw();
          };
        } else
          opts.forEach((b) => {
            selected(b, b.textContent === sort);
            b.onclick = () => {
              sort = b.textContent;
              draw();
            };
          });
        opts[0].focus({ preventScroll: true });
      };
      el.onkeydown = (e) => {
        if (e.key === 'Escape' && el.querySelector('.ax-menu')) {
          e.preventDefault();
          e.stopPropagation();
          draw();
          el.querySelector('button').focus({ preventScroll: true });
        }
      };
      draw();
    },
  );

  register(
    'spinner',
    '下拉框与弹窗选择',
    'Spinner',
    'input',
    widget('AppCompatSpinner'),
    'AppCompatSpinner / SeslArrayAdapter / SeslDropDownItemTextView',
    '切换两种选择模式，点当前选项，再选择显示密度。',
    'Spinner 在下拉模式下锚定原控件，在对话框模式中列出单选项。选中的文字用强调色标识。',
    { 选项字号: '17sp', 箭头区域: '36dp', 窄箭头区域: '24dp' },
    (el) => {
      let value = 0;
      fork(el, ['下拉框', '对话框'], (box, i) =>
        picker(box, ['标准', '紧凑', '宽松'], value, (v) => (value = v), i === 0),
      );
    },
  );

  register(
    'share',
    '常用分享目标',
    'Activity chooser',
    'overlay',
    widget('ActivityChooserView'),
    'ActivityChooserView / ShareActionProvider',
    '打开列表，选取一个分享目标。再次点主按钮可复用目标。',
    '应用选择器可将常用操作留在主按钮，其他目标放在展开列表。示例按最近一次选择更新，不会调用设备应用。',
    { 预览目标: '3 项', 作用范围: '仅当前卡片' },
    (el) => {
      let target = '相册';
      const main = () => {
        el.innerHTML =
          bar([btn(target, 'ax-main', icon('share-2') + target), glyph('chevron-right', '更多应用')]) +
          status('本地预览');
        const [open, more] = el.querySelectorAll('button');
        open.onclick = () => text(el, '选择了' + target);
        more.onclick = () => {
          el.innerHTML = list(
            ['相册', '云端', '音乐'].map((n, i) => row(n, '', icon(['image', 'cloud', 'music-2'][i]))),
          );
          bind(el, 'button', (b) => {
            target = b.textContent;
            main();
          });
        };
      };
      main();
    },
  );

  register(
    'alert',
    '警告与操作对话框',
    'Alert dialog',
    'overlay',
    source('app/AlertDialog.java'),
    'AlertDialog / AlertController / ButtonBarLayout',
    '在双操作和三操作之间切换，选择任一项后可再次打开。',
    '窄屏预览将对话框限制在卡片内部。三按钮的字号资源比双按钮小 1sp。',
    { 标题: '17sp', 双按钮: '17sp', 三按钮: '16sp', 内容内边距: '24dp' },
    (el) =>
      fork(el, ['两个按钮', '三个按钮'], (box, i) => {
        const show = () => {
          box.innerHTML =
            '<div class="ax-dialog"><b>保存更改？</b><p>关闭前可以保留本次调整。</p>' +
            bar((i ? ['取消', '放弃', '保存'] : ['取消', '保存']).map((t) => btn(t))) +
            '</div>';
          bind(box, 'button', (b) => {
            box.innerHTML = bar([status('已选' + b.textContent), btn('再试一次', 'ax-soft')]);
            box.querySelector('button').onclick = show;
          });
        };
        show();
      }),
  );

  register(
    'suggest',
    '建议式对话框',
    'Suggestive dialog',
    'overlay',
    source('app/SuggestiveDialog.java'),
    'SuggestiveDialog.Builder',
    '选择稍后或开启，点击重试可重新查看。',
    '专用 Builder 随明暗模式选择建议式主题。网页简化了原生窗口的留白。',
    { 标题上距: '20dp', 水平内边距: '20dp', 窄边最小宽度: '84%' },
    (el) => {
      const show = () => {
        el.innerHTML =
          '<div class="ax-dialog ax-suggestion"><b>自动整理相册</b><p>将相似照片归在一起。</p>' +
          bar([btn('稍后', 'ax-soft'), btn('开启', 'ax-main')]) +
          '</div>';
        bind(el, 'button', (_, i) => {
          el.innerHTML = bar([status(i ? '已开启' : '稍后提醒'), btn('重试', 'ax-soft')]);
          el.querySelector('button').onclick = show;
        });
      };
      show();
    },
  );

  register(
    'tooltip',
    '图标悬停提示',
    'Tooltip',
    'overlay',
    widget('TooltipCompat'),
    'TooltipCompat / TooltipPopup',
    '悬停、键盘聚焦或点击图标，查看工具说明。',
    '桌面悬停与键盘聚焦可显示提示，触屏通过点按模拟长按。预览固定在图标下方。',
    { 左右内距: '16dp', 上下内距: '6.5dp', 触控偏移: '16dp' },
    (el) => {
      el.innerHTML =
        bar([glyph('pencil-line', '重命名'), glyph('share-2', '分享文件'), glyph('trash-2', '移至回收站')]) +
        '<output class="ax-bubble"></output>';
      for (const b of el.querySelectorAll('button')) {
        b.onfocus = b.onpointerenter = b.onclick = () => text(el, b.getAttribute('aria-label'));
        b.onblur = b.onpointerleave = () => text(el, '');
      }
    },
  );

  register(
    'toast',
    '短时悬浮通知',
    'Transient notification',
    'overlay',
    app + 'res/layout/sesl_transient_notification.xml',
    'sesl_transient_notification',
    '选择两种操作，连续触发时只显示最新提示。',
    '文字与圆底采用通知布局参数。显示时间为网页示例值，系统无障碍服务可改变实际时长。',
    { 字号: '14sp', 水平内距: '21dp', 垂直内距: '15dp', 预览时长: '2s' },
    (el) => {
      el.innerHTML =
        bar([btn('保存', 'ax-main'), btn('撤销', 'ax-soft')]) + '<output class="ax-bubble"></output>';
      let timer;
      bind(el, 'button', (_, i) => {
        clearTimeout(timer);
        text(el, i ? '已撤销' : '已保存');
        timer = setTimeout(() => text(el, ''), 2000);
      });
    },
  );

  register(
    'search',
    '顶部与底部搜索框',
    'SearchView',
    'input',
    widget('SearchView'),
    'SearchView / SuggestionsAdapter',
    '切换上下位置，输入“海”筛选内容。点结果填入名称或清除关键词。',
    '底部搜索使用带背景的输入区。预览让两种模式共用本地建议列表。语音识别需系统服务。',
    { 输入区: '52dp', 圆角: '26dp', 无底文字: '21sp', 有底文字: '17sp' },
    (el) => fork(el, ['上方搜索', '底部搜索'], (box, i) => suggest(box, i ? 'bottom' : 'top')),
  );

  register(
    'complete',
    '单项和多项自动补全',
    'Auto complete',
    'input',
    widget('AppCompatMultiAutoCompleteTextView'),
    'AppCompatAutoCompleteTextView / AppCompatMultiAutoCompleteTextView',
    '试试输入“海”后点建议，多项模式可继续追加。',
    '多项模式按逗号分词。输入与筛选都在预览内部完成。',
    { 分隔符: '逗号', 示例建议: '4 项' },
    (el) => fork(el, ['单项', '多项'], (box, i) => suggest(box, i ? 'multi' : 'single')),
  );
  function suggest(box, mode) {
    box.classList.toggle('ax-bottom', mode === 'bottom');
    box.innerHTML = `<div class="ax-entry">${icon('search')}${field('搜索示例相册', '搜索相册')}${glyph('x', '清除')}</div><div class="ax-suggestions"></div>`;
    const r = box.querySelector('input'),
      results = box.lastElementChild;
    const render = () => {
      const keys = r.value.split(/[,，]/),
        q = keys.at(-1).trim();
      const hits = ['海边', '海岛', '湖畔', '相机'].filter(
        (n) => n.includes(q) && !keys.slice(0, -1).includes(n),
      );
      results.innerHTML = hits.length ? hits.map((n) => btn(n)).join('') : status('没有匹配的相册');
      bind(results, 'button', (b) => {
        r.value = mode === 'multi' ? [...keys.slice(0, -1), b.textContent, ''].join('，') : b.textContent;
        render();
        r.focus({ preventScroll: true });
      });
    };
    r.oninput = render;
    box.querySelector('button').onclick = () => {
      r.value = '';
      render();
      r.focus({ preventScroll: true });
    };
    render();
  }

  register(
    'text',
    '自适应文字与编辑框',
    'Text and edit field',
    'input',
    widget('AppCompatTextView'),
    'AppCompatTextView / AppCompatEditText',
    '编辑名称并选择预览宽度，观察较长文字如何缩小。',
    '根据可用行宽分档改变字号。Android 的文本测量与网页字体略有差异。',
    { 编辑字号: '17sp', 光标宽度: '2px', 预览最小字号: '12px' },
    (el) => {
      el.innerHTML =
        field('修改名称', '文件名称', 'value="夏日海边旅行相册" maxlength="28"') +
        bar([choose(['完整宽度', '半宽'])]) +
        status('');
      const r = el.querySelector('input'),
        s = el.querySelector('select'),
        out = el.querySelector('output');
      s.onchange = r.oninput = () => {
        out.style.cssText =
          'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:' +
          (s.value === '0' ? 95 : 50) +
          '%';
        out.textContent = r.value;
        for (let n = 24; n >= 12; n -= 2) {
          out.style.fontSize = n + 'px';
          if (out.scrollWidth <= out.clientWidth) break;
        }
      };
      s.onchange();
      requestAnimationFrame(() => {
        if (el.isConnected) s.onchange();
      });
    },
  );

  register(
    'recoil',
    '按压缩放与回弹',
    'Recoil animator',
    'motion',
    source('animation/SeslRecoilAnimator.java'),
    'SeslRecoilAnimator / SeslRecoilDrawable',
    '按住相册行观察缩放，松开后恢复。',
    '动画时长取自当前版本。可以把缩放应用于整行或只缩放子项。此处演示整行。',
    { 按下: '100ms', 松开: '350ms', 缩放: '99%' },
    (el) => {
      el.innerHTML =
        btn(
          '旅行相册',
          'ax-row ax-recoil no-recoil',
          icon('images') + cell('旅行相册', '共 24 张') + icon('heart'),
        ) + status('按住预览');
      const b = el.querySelector('button');
      selected(b, false);
      b.onclick = () => text(el, toggle(b) ? '已收藏' : '已取消收藏');
    },
  );

  register(
    'corners',
    '列表圆角与按钮背景',
    'Rounded corners',
    'surfaces',
    source('util/SeslRoundedCorner.java'),
    'SeslRoundedCorner / SeslSubheaderRoundedCorner / SeslShowButtonShapesHelper',
    '点角落开关选择要裁切的角落，点按钮切换文字背景。',
    '圆角掩码允许分别控制四角。网页模拟用户开启按钮背景时的可见变化。',
    { 圆角开关: '4 个', 演示半径: '26px' },
    (el) => {
      el.innerHTML =
        '<div class="ax-corners">' +
        ['左上', '右上', '左下', '右下'].map((n) => btn(n)).join('') +
        '</div>' +
        btn('文字按钮背景', 'ax-bg');
      const shape = el.firstElementChild;
      bind(shape, 'button', (b, i) => {
        shape.style[
          ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'][
            i
          ]
        ] = toggle(b) ? '26px' : '0';
      });
      for (const b of shape.children) b.click();
      el.lastElementChild.onclick = () => toggle(el.lastElementChild);
    },
  );

  register(
    'blur',
    '窗口与画布模糊',
    'Window and canvas blur',
    'surfaces',
    source('oneui/common/internal/semblurinfo/SemBlurInfoStateWindow.kt'),
    'SemBlurInfoStateWindow / SemBlurInfoStateCanvas',
    '切换整块窗口、局部画布和实色回退，拖动滑杆比较模糊程度。',
    '浏览器只在预览内部使用 backdrop-filter。三星系统的底层采样、色调曲线和跨窗口内容依赖设备。',
    { 预览半径: '0–24px', 采样内容: '本地照片' },
    (el) => {
      el.innerHTML =
        bar([choose(['窗口', '画布', '关闭模糊']), status('')]) +
        '<div class="ax-blur"><b>旅行相册</b></div>' +
        rail('预览模糊半径', 12);
      const [s, box, r] = el.children;
      r.max = 24;
      s.firstChild.onchange = r.oninput = () => {
        box.dataset.mode = s.firstChild.value;
        r.disabled = box.dataset.mode === '2';
        box.style.setProperty('--ax-blur', r.value + 'px');
        text(el, r.disabled ? '实色' : r.value + 'px');
        fill(r);
      };
      r.oninput();
    },
  );

  // Preferences demonstrate local persistence while their child panel is open.
  const dialog = (title, body, buttons = ['取消', '确定']) =>
    `<div class="ax-dialog"><b>${title}</b>${body}${bar(buttons.map((t) => btn(t)))}</div>`;
  function picker(box, choices, active, set, dropdown = false, title = '选择一项') {
    const close = () => {
      box.innerHTML = list([row(title, choices[active], icon('chevron-right'))]);
      const trigger = box.querySelector('button');
      trigger.onclick = () => {
        box.innerHTML = `<div class="${dropdown ? 'ax-menu' : 'ax-dialog'}">${dropdown ? '' : '<b>' + title + '</b>'}${choices.map((t) => row(t, '', dropdown ? icon('check') : '<i class="ax-radio"></i>', dropdown ? 'ax-tick' : '')).join('')}</div>`;
        const opts = box.querySelectorAll('button');
        group(opts, active);
        bind(box, 'button', (_, i) => {
          active = i;
          set(i);
          close();
          box.querySelector('button').focus({ preventScroll: true });
        });
        opts[active].focus({ preventScroll: true });
      };
    };
    box.onkeydown = (e) => {
      if (e.key === 'Escape' && box.querySelector('.ax-dialog,.ax-menu')) {
        e.preventDefault();
        e.stopPropagation();
        close();
        box.querySelector('button').focus({ preventScroll: true });
      }
    };
    close();
  }

  register(
    'pref-group',
    '设置分组与说明',
    'Preference category',
    'input',
    pref('SeslPreferenceCaption'),
    'PreferenceCategory / SeslPreferenceCaption / Preference',
    '点设置项，观察说明文字、图标与更新圆点。',
    '普通分类用于划分设置，说明文字不作为无障碍标题。这里示范带图标的设置行和尾注。',
    { 图标槽: '34dp', 提示点区域: '10dp', 条目垂直内距: '12dp' },
    (el) => {
      el.innerHTML =
        '<div class="ax-caption" role="heading" aria-level="3">设备</div>' +
        list([
          btn(
            '软件更新',
            'ax-row',
            icon('smartphone') + cell('软件更新', '发现新版本') + '<i class="ax-new"></i>',
          ),
        ]) +
        '<small class="ax-caption">更新只在连接无线网络时下载。</small>';
      bind(el, 'button', (b) => {
        const on = toggle(b);
        b.querySelector('i').hidden = on;
        b.querySelector('small').textContent = on ? '已查看' : '发现新版本';
      });
    },
  );

  register(
    'pref-expand',
    '折叠偏好分组',
    'Expandable preference group',
    'input',
    pref('ExpandButton'),
    'PreferenceGroup / ExpandButton',
    '点展开查看隐藏项目，重置后可再次展开。',
    '展开前把其余设置项的标题合成摘要。重置是网页演示入口。',
    { 起始数量: '1 项', 隐藏项: '2 项' },
    (el) => {
      const draw = (open) => {
        el.innerHTML =
          list([
            sw('任务通知', true),
            ...(open
              ? [sw('消息预览', false), sw('振动', true)]
              : [row('展开', '消息预览、振动', icon('chevron-right'))]),
          ]) + (open ? btn('重置') : '');
        switches(el);
        el.querySelector('button:not([role])').onclick = () => draw(!open);
      };
      draw(false);
    },
  );

  register(
    'pref-switch',
    '偏好开关与依赖项',
    'Switch preference',
    'input',
    pref('SwitchPreferenceCompat'),
    'SwitchPreference / SwitchPreferenceCompat',
    '关掉自动更新，再尝试操作依赖的设置项。',
    '两种 SwitchPreference 共用双态逻辑。网页演示 Compat 样式，禁用时保留依赖项原本的值。',
    { 开关占位: '69dp', 垂直内距: '12dp' },
    (el) => {
      el.innerHTML = list([sw('自动更新', true), sw('仅在充电时', false)]);
      const [a, b] = el.querySelectorAll('button');
      a.onclick = () => (b.disabled = !toggle(a, 'aria-checked'));
      b.onclick = () => toggle(b, 'aria-checked');
    },
  );

  register(
    'pref-screen',
    '分区开关设置页',
    'Switch preference screen',
    'input',
    pref('SeslSwitchPreferenceScreen'),
    'SeslSwitchPreferenceScreen / PreferenceScreen',
    '左侧进入备份设置，右侧拨动总开关。返回后检查两者是否独立。',
    '文字和开关分属两处点击目标，中间有竖向分隔。此示例在卡片内模拟子页切换。',
    { 开关区域: '74dp', 垂直间距: '12dp', 分隔宽: '1px' },
    (el) => {
      let master = true,
        wifi = true;
      const home = () => {
        el.innerHTML =
          '<div class="ax-separate">' +
          row('相册备份', wifi ? '仅无线网络' : '不限制网络') +
          sw('启用', master) +
          '</div>';
        const [open, control] = el.querySelectorAll('button');
        control.onclick = () => (master = toggle(control, 'aria-checked'));
        open.onclick = () => {
          el.innerHTML =
            bar([glyph('chevron-left', '返回'), '<b>相册备份</b>']) + list([sw('仅无线网络', wifi)]);
          const [back, b] = el.querySelectorAll('button');
          b.onclick = () => (wifi = toggle(b, 'aria-checked'));
          back.onclick = home;
        };
      };
      home();
    },
  );

  register(
    'pref-check',
    '偏好复选框',
    'Checkbox preference',
    'input',
    pref('CheckBoxPreference'),
    'CheckBoxPreference',
    '点整行切换复选框，留意摘要随状态变化。',
    '每行独立储存一个布尔状态，摘要取决于当前选项。',
    { 状态: '选中 / 未选', 摘要顶距: '1dp' },
    (el) => {
      el.innerHTML = list(['下载完成提醒', '显示预览'].map((t) => row(t, '已关闭', check())));
      bind(el, 'button', (b) => (b.querySelector('small').textContent = toggle(b) ? '已开启' : '已关闭'));
      el.querySelector('button').click();
    },
  );

  register(
    'pref-list',
    '列表偏好与下拉偏好',
    'List and dropdown preferences',
    'input',
    pref('ListPreference'),
    'ListPreference / DropDownPreference',
    '切换偏好类型，点设置行更改通知内容。',
    '列表偏好打开单选弹窗，下拉偏好使用菜单。网页将两个选择器绑定到同一演示值。',
    { 选择方式: '单选', 示例选项: '3 项' },
    (el) => {
      let value = 1;
      fork(el, ['列表弹窗', '下拉菜单'], (box, i) =>
        picker(box, ['全部显示', '隐藏内容', '不显示'], value, (n) => (value = n), i === 1, '锁屏通知'),
      );
    },
  );

  register(
    'pref-multiple',
    '多选偏好对话框',
    'Multi-select list preference',
    'input',
    pref('MultiSelectListPreference'),
    'MultiSelectListPreference',
    '点同步范围，在弹窗内勾选多项。取消不会修改原来的范围。',
    '使用临时集合记录修改。只有确定后才把选择写回摘要。',
    { 提交方式: '明确确认', 预览内容: '3 项' },
    (el) => {
      const names = ['照片', '视频', '文档'];
      let saved = [true, false, false];
      function show() {
        el.innerHTML = list([
          row('同步范围', names.filter((_, i) => saved[i]).join('、') || '无', icon('chevron-right')),
        ]);
        el.querySelector('button').onclick = () => {
          const temp = saved.slice();
          el.innerHTML = dialog('同步范围', names.map((t) => row(t, '', check())).join(''));
          el.querySelectorAll('.ax-row').forEach((b, i) => {
            selected(b, temp[i]);
            b.onclick = () => (temp[i] = toggle(b));
          });
          bind(el, '.ax-bar button', (_, i) => {
            if (i) saved = temp;
            show();
          });
        };
      }
      show();
    },
  );

  register(
    'pref-edit',
    '文本偏好对话框',
    'Edit text preference',
    'input',
    pref('EditTextPreference'),
    'EditTextPreference / EditTextPreferenceDialogFragmentCompat',
    '点设备名称，输入文字后按确定或回车，也可点取消。',
    '设置行显示已确认的值。演示会忽略全空格输入。文本只停留在当前预览。',
    { 最长输入示例: '24 字', 示例光标: '2px' },
    (el) => {
      let name = '我的手机';
      function show() {
        el.innerHTML = list([row('设备名称', '名称', icon('pencil-line'))]);
        el.querySelector('small').textContent = name;
        el.querySelector('button').onclick = () => {
          el.innerHTML = dialog('设备名称', field('设备名称', '填写名称', 'maxlength="24"'));
          const r = el.querySelector('input');
          r.value = name;
          r.select();
          bind(el, 'button', (_, i) => {
            if (i && r.value.trim()) name = r.value.trim();
            show();
          });
          r.onkeydown = (e) => {
            if (e.key === 'Enter' && !e.isComposing) el.querySelector('button:last-child').click();
          };
        };
      }
      show();
    },
  );

  register(
    'pref-seek',
    '行内滑杆偏好',
    'Seek bar preference',
    'input',
    pref('SeekBarPreference'),
    'SeekBarPreference',
    '拖动调整音量。切换“实时更新”，对照拖动中和松手时的摘要。',
    '轨道反映手指位置，是否连续写回数值由更新选项决定。',
    { 数值栏: '36dp', 滑杆上下留白: '15dp' },
    (el) => {
      el.innerHTML =
        '<div class="ax-dialog">' +
        bar(['提示音量', status('56%')]) +
        rail('提示音量') +
        '</div>' +
        list([sw('实时更新', true)]);
      const r = el.querySelector('input'),
        b = el.querySelector('button');
      switches(el);
      r.onchange = () => text(el, r.value + '%');
      r.oninput = () => {
        fill(r);
        if (b.getAttribute('aria-checked') === 'true') r.onchange();
      };
      r.oninput();
    },
  );

  register(
    'pref-range',
    '弹窗滑杆偏好',
    'Seek bar dialog preference',
    'overlay',
    pref('SeslSeekBarDialogPreference'),
    'SeslSeekBarDialogPreference / DialogPreference',
    '点亮度后拖动滑杆，再点取消或确定查看差异。',
    '标题、可选图标和滑杆同处弹窗内。只控制示例亮度。',
    { 预览范围: '0–100%', 按钮: '取消 / 确定' },
    (el) => {
      let v = 64;
      const draw = () => {
        el.innerHTML = list([row('屏幕亮度', v + '%', icon('sun'))]);
        el.querySelector('button').onclick = () => {
          el.innerHTML = dialog('屏幕亮度', bar([icon('sun'), status(v + '%')]) + rail('示例亮度', v));
          const r = el.querySelector('input');
          r.oninput = () => {
            fill(r);
            text(el, r.value + '%');
          };
          r.oninput();
          bind(el, 'button', (_, i) => {
            if (i) v = r.value;
            draw();
          });
        };
      };
      draw();
    },
  );

  register(
    'pref-ring',
    '铃声选择偏好',
    'Ringtone preference',
    'input',
    pref('SeslRingtonePreference'),
    'SeslRingtonePreference',
    '点来电铃声，选择默认、静音或示例铃声。',
    '真实设备通过 Intent 启动系统铃声选择器。网页只模拟选项回填，不播放声音或修改系统设置。',
    { 系统可选项: '默认 / 静音', 回填内容: '选中项 URI' },
    (el) => picker(el, ['默认', '静音', '清晨'], 0, () => {}, false, '来电铃声'),
  );

  entries.push({
    id: 'ax-voice',
    name: '三星语音输入接入',
    en: 'Samsung voice input',
    category: 'input',
    file: widget('SearchView'),
    symbol: 'SearchView.seslSetSviEnabled',
    native: true,
    try: '查看源码中对系统版本、语音服务和地区的检查。',
    note: '三星语音助手依赖设备上的语音服务和当前语言配置。网页不读取麦克风，亦不代替原生输入服务。',
    params: { 检查项: '版本 / 服务 / 语言' },
  });

  return entries;
})();
