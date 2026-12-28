// Pinned Compose and RemoteViews references. All interactions stay inside the preview.
const updatedMore = (() => {
  const components = 'oneui-compose/src/main/kotlin/dev/oneuiproject/oneui/compose/';
  const source = (key, lines) => {
    const base =
      key[0] === '@'
        ? 'oneui-widgets/src/main/kotlin/dev/oneuiproject/oneui/widgets/'
        : key[0] === '!'
          ? 'sample-app/src/main/kotlin/dev/oneuiproject/oneui/sample/'
          : components + (key[0] === '~' ? 'theme/' : 'components/');
    return base + (key[0] === '!' ? 'MainActivity' : 'OneUi' + key.replace(/^[@~]/, '')) + '.kt#L' + lines;
  };
  const item = (id, name, en, category, symbol, module, lines, params, hint, note, mount) => ({
    id: 'updated-' + id,
    name,
    en,
    category,
    symbol,
    file: source(module, lines),
    params,
    try: hint,
    note,
    ...(mount ? { mount } : { native: true }),
  });
  const b = (text, cls = '', attrs = '') =>
    `<button class="no-recoil ${cls}" type="button" ${attrs}>${text}</button>`;
  const control = (text, initial = false) =>
    `<label class="mu-enable"><input type="checkbox" ${initial ? 'checked' : ''}>${text}</label>`;
  const pick = (label, values, selected = 0) =>
    `<select aria-label="${label}">${values.map((name, i) => `<option value="${i}" ${selected === i ? 'selected' : ''}>${name}</option>`).join('')}</select>`;
  const row = (...parts) => `<div class="mu-line">${parts.join('')}</div>`;
  const deck = (body) => `<div class="mu-panel">${body}</div>`;
  const chipbar = (values) => `<div class="mu-tabs">${values.map((text) => b(text)).join('')}</div>`;
  const bind = (el, selector, update, initial = 0) => {
    const keys = el.querySelectorAll(selector);
    const set = (index) => {
      keys.forEach((key, i) => key.setAttribute('aria-pressed', index === i));
      update(index);
    };
    keys.forEach((key, i) => (key.onclick = () => set(i)));
    set(initial);
  };
  const switcher = (el, update, initial) => bind(el, '.mu-tabs button', update, initial);
  const title = (el, value) => (el.querySelector('output').textContent = value);
  const action = (b) => b.classList.toggle('mu-active');
  const nav = 'NavigationAndChrome',
    se = 'SeslControls',
    ch = 'SeslSelectionControls';
  const demos = [
    item(
      'sesl-button',
      '七种原生按钮',
      'SESL button styles',
      'controls',
      'OneUiSeslButton',
      'Buttons',
      '302-L401',
      { 样式: '7 种', 描边最小值: '196 × 36dp', 填充最小值: '220 × 52dp', 填充字号: '17sp', 文本上限: '2 行' },
      '切换底部样式，点按钮切换收藏状态，勾选禁用。',
      '七种样式来自 AppCompatButton 的主题和背景。网页模拟主题，窄窗口会压缩最小宽度。与六种纯 Compose 按钮分开呈现。',
      (el) => {
        const styles = ['默认', '彩色', '透明', '描边', '中性填充', '主色填充', '半透明填充'];
        el.innerHTML = deck(
          b('收藏', 'mu-sesl', 'aria-pressed="false"') + row(pick('按钮样式', styles, 5), control('禁用')),
        );
        const key = el.querySelector('button'),
          menu = el.querySelector('select');
        const style = () => (key.dataset.kind = menu.value);
        key.onclick = () => {
          const on = action(key);
          key.textContent = on ? '已收藏' : '收藏';
          key.setAttribute('aria-pressed', on);
        };
        menu.onchange = style;
        style();
        el.querySelector('input').onchange = (e) => (key.disabled = e.target.checked);
      },
    ),
    item(
      'actions',
      '分隔操作栏',
      'Divider buttons',
      'controls',
      'OneUiDividerButtonBar',
      'Buttons',
      '406-L440',
      { 布局: '横向满宽', 菜单: '按项重建', 画布模糊: '关闭' },
      '切换两项或三项布局，再点下方操作。',
      'Compose 用 AndroidView 托管 DividerButtonLayout。选项文字改变时重建菜单，按当前索引分派点击。示例按钮仅更新提示。',
      (el) => {
        el.innerHTML = chipbar(['两项', '三项']) + '<output></output><div class="mu-actions"></div>';
        const bar = el.querySelector('.mu-actions');
        switcher(el, (i) => {
          title(el, '照片编辑');
          bar.innerHTML = (i ? ['取消', '存草稿', '完成'] : ['取消', '完成']).map((x) => b(x)).join('');
          bar
            .querySelectorAll('button')
            .forEach((key) => (key.onclick = () => title(el, '已选择 · ' + key.textContent)));
        });
      },
    ),
    item(
      'switch',
      '设置开关与状态',
      'Interop switch',
      'controls',
      'OneUiSwitch',
      se,
      '34-L58',
      { 最小热区: '48 × 48dp', 开关文字: '隐藏', 原生类: 'SwitchCompat' },
      '点整行切换，然后禁用开关，检查状态是否保留。',
      '外部状态驱动 SwitchCompat。网页沿用图鉴的轨道与滑块模拟，触控区域独立于视觉宽度。禁用后不能更改数值。',
      (el) => {
        el.innerHTML = deck(
          b('自动备份<span class="toggle"></span>', 'mu-switch', 'role="switch" aria-checked="true"') +
            row('<output>已开启</output>', control('禁用')),
        );
        const key = el.querySelector('button');
        key.onclick = () => {
          const on = key.getAttribute('aria-checked') === 'false';
          key.setAttribute('aria-checked', on);
          title(el, on ? '已开启' : '已关闭');
        };
        el.querySelector('input').onchange = (e) => (key.disabled = e.target.checked);
      },
    ),
    item(
      'checks',
      '复选与单选',
      'Checkbox and radio',
      'input',
      'OneUiCheckbox / OneUiRadioButton',
      ch,
      '78-L127',
      { 最小热区: '48 × 48dp', 选中颜色: '强调色', 控件: 'AppCompat' },
      '分别选择图片与视频，对照复选、单选以及禁用状态。',
      '将两个原生选择控件放在同一预览中。切换模式时保留首个选项。网页借助原生表单支持键盘切换。',
      (el) => {
        el.innerHTML = deck(
          chipbar(['复选', '单选']) +
            '<form class="mu-pair">' +
            control('图片', true) +
            control('视频', true) +
            '</form>' +
            row('<output></output>', control('禁用')),
        );
        const keys = el.querySelectorAll('form input');
        const update = () => title(el, '已选 ' + [...keys].filter((k) => k.checked).length + ' 项');
        keys.forEach((k) => {
          k.name = 'media';
          k.onchange = update;
        });
        switcher(el, (i) => {
          const first = [...keys].find((k) => k.checked) || keys[0];
          keys.forEach((k) => (k.type = i ? 'radio' : 'checkbox'));
          if (i) first.checked = true;
          update();
        });
        el.querySelector('.mu-line input').onchange = (e) =>
          keys.forEach((k) => (k.disabled = e.target.checked));
      },
    ),
    item(
      'seek',
      '四种滑杆模式',
      'Seek bar modes',
      'input',
      'OneUiSeekBar',
      ch,
      '29-L75',
      { 最小高度: '40dp', 连续上限: '1000', 分段上限: 'steps + 1' },
      '选择标准、分档、加粗或双色，拖拽或按方向键调整。按住加粗模式的滑杆观察轨道。',
      '控件向 SeslSeekBar 传入模式。分档沿用示例的四个内部刻度。双色预览以 80% 为提示点，轨道尺寸和配色由网页模拟。',
      (el) => {
        el.innerHTML = deck(
          row('<strong>音量</strong>', '<output></output>') +
            '<input type="range" aria-label="音量" min="0" max="1000" value="600">' +
            row(pick('滑杆模式', ['标准', '分档', '加粗', '双色']), control('禁用')),
        );
        const r = el.querySelector('input'),
          mode = el.querySelector('select');
        const update = () => {
          const pct = Number((r.valueAsNumber / 10).toFixed(1));
          r.style.setProperty('--value', pct + '%');
          r.setAttribute('aria-valuetext', pct + '%');
          title(el, pct + '%');
        };
        r.oninput = update;
        mode.onchange = () => {
          r.dataset.mode = mode.value;
          r.step = mode.value === '1' ? 200 : 1;
          r.value = Math.round(r.valueAsNumber / r.step) * r.step;
          update();
        };
        el.querySelector('[type=checkbox]').onchange = (e) => (r.disabled = e.target.checked);
        update();
      },
    ),
    item(
      'progress',
      '圆形与线性进度',
      'Progress indicators',
      'controls',
      'OneUiCircularProgress / OneUiLinearProgress',
      se,
      '61-L104',
      { 圆形: '48dp', 线条高度: '4dp', 最大进度: '1000' },
      '点下一步更新进度条，点暂停冻结圆形动画。',
      '圆形表示持续等待，水平条表示已知完成量。原生动画由 OneUiLoadingSpinner 管理，网页只模拟循环效果。',
      (el) => {
        el.innerHTML = deck(
          row(
            '<i class="mu-spinner" aria-hidden="true"></i>',
            '<div class="mu-meter"><output></output><progress max="1000" aria-label="同步进度"></progress></div>',
          ) + row(b('暂停', 'mu-secondary'), b('下一步', 'mu-main')),
        );
        const [pause, step] = el.querySelectorAll('button'),
          bar = el.querySelector('progress');
        const advance = () => {
          bar.value = (bar.value + 200) % 1200;
          title(el, bar.value === 1000 ? '已同步' : '同步中 · ' + bar.value / 10 + '%');
          step.textContent = bar.value === 1000 ? '重新开始' : '下一步';
        };
        pause.onclick = () => {
          pause.textContent = el.classList.toggle('mu-paused') ? '继续' : '暂停';
        };
        step.onclick = advance;
        advance();
      },
    ),
    item(
      'search',
      '常驻搜索框',
      'Expanded search',
      'input',
      'OneUiSearchField',
      se,
      '107-L143',
      { 最小高度: '56dp', 初始图标化: '关闭', 提交: '清除焦点' },
      '输入“云”或“照片”筛选文件夹，回车提交，点叉号清空。',
      'SearchView 保持展开。输入时触发回调，提交后移除焦点。这里只在四个示例文件夹里搜索。',
      (el) => {
        el.innerHTML = deck(
          `<div class="mu-find">${icon('search')}<input placeholder="搜索文件夹" aria-label="示例文件夹">${b(icon('x'), '', 'aria-label="清空搜索"')}</div><output></output>`,
        );
        const input = el.querySelector('input'),
          clear = el.querySelector('button');
        input.oninput = () => {
          clear.hidden = !input.value;
          title(
            el,
            ['照片', '文档', '云端照片', '下载'].filter((n) => n.includes(input.value.trim())).join(' · ') ||
              '未找到文件夹',
          );
        };
        clear.onclick = () => {
          input.value = '';
          input.oninput();
          input.focus();
        };
        input.onkeydown = (e) => {
          if (!e.isComposing && e.key === 'Enter') input.blur();
        };
        input.oninput();
      },
    ),
    item(
      'spinner',
      '下拉选项',
      'AppCompat spinner',
      'input',
      'OneUiSpinner',
      se,
      '149-L187',
      { 最小高度: '48dp', 选中值: '索引', 适配器: 'ArrayAdapter' },
      '从四个样例选项中选择一项，观察索引与显示名称同步变化。',
      '条目顺序沿用示例工程。选择框借助浏览器原生控件，弹出样式由当前设备决定。',
      (el) => {
        el.innerHTML = deck(
          '<strong>示例样式</strong>' +
            pick('示例样式', ['One UI 9.5', 'SESL9 Native', 'Frosted Glass', 'Live Effect']) +
            '<output></output>',
        );
        const s = el.querySelector('select');
        s.onchange = () => title(el, '索引 ' + s.selectedIndex + ' · ' + s.selectedOptions[0].textContent);
        s.onchange();
      },
    ),
    item(
      'picker',
      '日期、时段与颜色',
      'Picker dialogs',
      'input',
      'ControlsAndPickersTab',
      '!',
      '559-L602',
      { 初始时段: '09:00 – 17:00', 初始颜色: '#387AFF', 备选色: '#0381FE' },
      '切换选择器类型，修改日期、起止时间和颜色，再切回来查看结果。',
      '示例工程调用 SESL 日期、起止时间和颜色对话框。网页使用浏览器的日期、时间和颜色控件，保留参数与回调流程。',
      (el) => {
        el.innerHTML = deck(
          chipbar(['日期', '时段', '颜色']) +
            '<div class="mu-fields"><input aria-label="日期" type="date"><input aria-label="开始" type="time" value="09:00"><input aria-label="结束" type="time" value="17:00"><input aria-label="颜色" type="color" value="#387aff"></div><output></output>',
        );
        const [date, from, to, color] = el.querySelectorAll('input');
        const now = new Date();
        date.value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
        const sets = [[date], [from, to], [color]];
        let index = 0;
        const update = () => title(el, sets[index].map((k) => k.value.toUpperCase() || '待选择').join(' – '));
        el.oninput = update;
        switcher(el, (i) => {
          index = i;
          el.querySelectorAll('input').forEach((k) => (k.hidden = !sets[i].includes(k)));
          update();
        });
      },
    ),

    item(
      'topbar',
      '双行顶栏与菜单',
      'Top app bar',
      'navigation',
      'OneUiTopAppBar / OneUiIconButton',
      nav,
      '347-L419',
      { 工具栏边距: '8dp', 按钮热区: '48dp', 标题前间距: '4 / 12dp' },
      '打开右侧菜单切换副标题或排序。点左箭头退回一级，再点进入相册。',
      '返回键、辅助操作和副标题各自可选。弹出菜单跟随右侧操作的锚点，卡片省略状态栏占位。',
      (el) => {
        el.innerHTML =
          deck(`<div class="mu-top">${b(icon('chevron-left'), '', 'aria-label="返回"')}<div><strong></strong><small>3 张照片</small></div>${b(icon('heart'), '', 'aria-label="收藏" aria-pressed="false"')}${b(icon('ellipsis-vertical'), '', 'aria-label="更多" aria-expanded="false"')}</div>
     ${b('进入相册', 'mu-secondary')}<output></output><div class="mu-menu" hidden>${b('隐藏副标题')}${b('倒序排列')}</div>`);
        const [back, heart, more, enter, sub, sort] = el.querySelectorAll('button');
        const menu = el.querySelector('.mu-menu'),
          small = el.querySelector('small');
        let reverse = false;
        const toggle = (open) => {
          menu.hidden = !open;
          more.setAttribute('aria-expanded', open);
          if (open) sub.focus({ preventScroll: true });
        };
        const page = (inside) => {
          toggle(false);
          back.hidden = heart.hidden = more.hidden = !inside;
          enter.hidden = inside;
          el.querySelector('strong').textContent = inside ? '旅行' : '全部相册';
          small.textContent = inside ? '3 张照片' : '1 个相册';
          title(el, inside ? (reverse ? '海岸 · 山巅 · 湖畔' : '湖畔 · 山巅 · 海岸') : '');
        };
        back.onclick = () => page(false);
        enter.onclick = () => page(true);
        heart.onclick = () => {
          heart.setAttribute('aria-pressed', action(heart));
          toggle(false);
        };
        more.onclick = () => toggle(menu.hidden);
        sub.onclick = () => {
          small.hidden = !small.hidden;
          sub.textContent = small.hidden ? '显示副标题' : '隐藏副标题';
          toggle(false);
          more.focus({ preventScroll: true });
        };
        sort.onclick = () => {
          reverse = !reverse;
          sort.textContent = reverse ? '正序排列' : '倒序排列';
          page(true);
          more.focus({ preventScroll: true });
        };
        el.onkeydown = (e) => {
          if (e.key === 'Escape' && !menu.hidden) {
            e.preventDefault();
            e.stopPropagation();
            toggle(false);
            more.focus({ preventScroll: true });
          }
        };
        el.onfocusout = (e) => {
          if (!el.contains(e.relatedTarget)) toggle(false);
        };
        page(true);
      },
    ),
    item(
      'inline-nav',
      '内嵌悬浮底栏',
      'Inline navigation',
      'navigation',
      'OneUiFloatingBottomNav',
      nav,
      '281-L341',
      { 水平内边距: '16dp', 垂直内边距: '10dp', 实时模糊: '关闭' },
      '切换底部三个入口，观察选中文字和上方内容。',
      '内嵌版用 FloatingBottomLayout 包裹导航视图。为避免 Compose 内部重入，它会清除实时模糊。另见使用 Activity 宿主的悬浮导航选中态。',
      (el) => {
        const choices = [
          ['folder', '文件', '12 个文件夹'],
          ['heart', '收藏', '8 项收藏'],
          ['cloud', '同步', '刚刚已同步'],
        ];
        el.innerHTML =
          '<output></output><div class="mu-inline">' +
          choices.map(([g, n]) => b(icon(g) + n)).join('') +
          '</div>';
        bind(el, 'button', (i) => title(el, choices[i][2]));
      },
    ),
    item(
      'pill',
      '悬浮标题材质',
      'Top blur pill',
      'navigation',
      'OneUiTopPillController / applyOneUiCanvasBlur',
      'CollapsingScaffold',
      '84-L190',
      { 文字: '16sp', 内边距: '18 × 10dp', 外边距: '16 × 8dp', 画布预设: 'API 35+' },
      '切换画布模拟、回退底色和隐藏三种状态。',
      '原生标题会避开状态栏与挖孔。画布模式在浏览器里用 CSS 模糊近似，回退模式只加半透明色与 1dp 描边。',
      (el) => {
        el.innerHTML = '<strong>旅行相册</strong>' + chipbar(['模糊', '回退', '隐藏']);
        switcher(el, (i) => {
          el.dataset.kind = i;
          el.querySelector('strong').hidden = i === 2;
        });
      },
    ),
    item(
      'alert',
      '两种确认弹窗',
      'Compose and SESL alerts',
      'overlay',
      'OneUiAlertDialog / showOneUiSeslAlertDialog',
      nav,
      '425-L517',
      { Compose圆角: '28dp', 水平边距: '16dp', 垂直边距: '24dp', 操作间距: '12dp' },
      '选择弹窗类型，试试单个确认键和双按钮。确认、取消或点背景关闭。',
      'Compose 版底部对齐，取消按钮透明，主按钮填色。SESL 版交给系统主题，网页模拟文字操作。卡片压缩了留白，不操作真实数据。',
      (el) => {
        el.innerHTML =
          deck(
            chipbar(['Compose', 'SESL']) +
              row(control('允许取消', true), b('打开弹窗', 'mu-main')) +
              '<output>尚未选择</output>',
          ) +
          `<div class="mu-dialog" hidden><section role="group" aria-label="同步确认"><strong>同步照片？</strong><span>共 3 张照片</span><div>${b('取消')}${b('同步')}</div></section></div>`;
        const sheet = el.querySelector('.mu-dialog'),
          form = el.querySelector('.mu-panel');
        const [open, no, yes] = el.querySelectorAll('.mu-main, section button');
        switcher(el, (i) => (sheet.dataset.kind = i));
        function show(on, text) {
          form.inert = on;
          sheet.hidden = !on;
          no.hidden = !form.querySelector('input').checked;
          if (text) title(el, text);
          (on ? yes : open).focus({ preventScroll: true });
        }
        open.onclick = () => show(true);
        no.onclick = () => show(false, '已取消');
        yes.onclick = () => show(false, '已确认同步');
        sheet.onclick = (e) => {
          if (e.target === sheet) show(false, '已关闭');
        };
        sheet.onkeydown = (e) => {
          if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            show(false, '已关闭');
          }
        };
      },
    ),
    item(
      'snack',
      '建议提示条',
      'Suggestion snackbar',
      'overlay',
      'showOneUiSnackbar',
      nav,
      '522-L545',
      { 类型: 'SUGGESTION', 原生时长: 'LENGTH_LONG', 锚点: '可选' },
      '点移除示例，再点撤回。勾选锚点后，提示条会移到操作栏上方。',
      '系统原生时长由宿主管理。此处用四秒演示消失，键盘焦点停在撤回时保留。操作只影响预览。',
      (el) => {
        el.innerHTML =
          row('<output></output>', control('锚点', true)) +
          '<div class="mu-snack" hidden>已移除示例' +
          b('撤回') +
          '</div>' +
          b('移除示例', 'mu-secondary');
        const [undo, remove] = el.querySelectorAll('button'),
          snack = el.querySelector('.mu-snack');
        let handle;
        function update(deleted) {
          clearTimeout(handle);
          snack.hidden = !deleted;
          title(el, deleted ? '剩余 2 项' : '共 3 项');
          remove.textContent = deleted ? '重放提示' : '移除示例';
          if (deleted)
            handle = setTimeout(() => {
              if (!snack.matches(':focus-within')) snack.hidden = true;
            }, 4000);
        }
        el.querySelector('input').onchange = (e) => el.classList.toggle('mu-bottom', !e.target.checked);
        remove.onclick = () => update(true);
        undo.onclick = () => {
          update(false);
          remove.focus({ preventScroll: true });
        };
        snack.onfocusout = () => (snack.hidden = true);
        update(false);
      },
    ),
    item(
      'rows',
      '图标与分组列表',
      'List rows and badges',
      'surfaces',
      'OneUiListRow / CircleIcon / SquircleIcon',
      'Surfaces',
      '172-L307',
      { 图标底座: '36dp', 内部图标: '20dp', 方形圆角: '12dp', 分割线: '1dp', 行内留白: '10dp' },
      '点分组名旁的选项切换图标轮廓。点设置行显示或收起副标题。',
      '分组标题水平留白 16dp，行首图标与标题之间留 14dp。每一行可独立放置尾部控件。图标为本站示例。',
      (el) => {
        el.innerHTML =
          row('<strong>连接</strong>', control('圆形图标', true)) +
          deck(
            [
              ['wifi', '无线网络', '已连接'],
              ['bluetooth', '蓝牙', '2 台设备'],
            ]
              .map(([g, t, s]) =>
                b(
                  `<i>${icon(g)}</i><span>${t}<small>${s}</small></span>${icon('chevron-right')}`,
                  'mu-row',
                  'aria-expanded="true"',
                ),
              )
              .join(''),
          );
        el.querySelector('input').onchange = (e) => el.classList.toggle('mu-square', !e.target.checked);
        el.querySelectorAll('button').forEach(
          (key) =>
            (key.onclick = () => {
              const s = key.querySelector('small');
              s.hidden = !s.hidden;
              key.setAttribute('aria-expanded', !s.hidden);
            }),
        );
      },
    ),
    item(
      'surfaces',
      '卡片与内缘高光',
      'Surfaces and corners',
      'surfaces',
      'oneUiCornerShape / OneUiCard',
      'Surfaces',
      '94-L165',
      { 卡片圆角: '22dp', 描边: '1dp', 默认内边距: '16dp', 标准尺寸: '8 / 12 / 18 / 22 / 28dp' },
      '拖动圆角滑杆，再打开统一圆角。留意 12 到 24 之间的输入如何映射。',
      '启用 oneUiCornerShape 时这个区间会采用主题卡片半径。内缘高光来自上下渐变。滑杆范围由网页设置。',
      (el) => {
        el.innerHTML = deck(
          row('<strong>卡片圆角</strong>', '<output></output>') +
            '<input aria-label="输入圆角" type="range" min="8" max="28" value="18" style="--value:50%">' +
            row(control('统一圆角', true), control('高光', true)),
        );
        const [radius, adapt, rim] = el.querySelectorAll('input');
        const update = () => {
          const n = radius.valueAsNumber,
            r = adapt.checked && n >= 12 && n <= 24 ? 22 : n;
          el.querySelector('.mu-panel').style.borderRadius = r + 'px';
          el.classList.toggle('mu-flat', !rim.checked);
          title(el, n + ' → ' + r + ' dp');
        };
        el.oninput = update;
        update();
      },
    ),
    item(
      'glow',
      '顶部光晕与主视觉',
      'Radial glow',
      'surfaces',
      'oneUiRadialGlow / oneUiHeroGradient',
      'Surfaces',
      '51-L91',
      { 顶部强调色: '28%', 光晕半径: '85%', 主视觉半径: '92%', 渐变位置: '0 / 45 / 85 / 100%' },
      '在光晕和主视觉之间切换，试试更换强调色与明暗主题。',
      '两种背景都从顶部中心向外扩散。主视觉使用库自带的渐变色，光晕跟随强调色。',
      (el) => {
        el.innerHTML = '<strong>美好的一天</strong>' + chipbar(['光晕', '主视觉']);
        switcher(el, (i) => (el.dataset.kind = i), 1);
      },
    ),
    item(
      'palette',
      '主题色板与层级',
      'Color roles',
      'surfaces',
      'OneUiPalette',
      '~Palette',
      '104-L169',
      { 浅色强调: '#0381FE', 深色强调: '#387AFF', 动态色: '可覆盖强调色' },
      '点击色块读取颜色值。切换明暗查看各层表面及状态色。',
      '采自固定版本的静态调色板。此处可独立切换明暗，未读取设备的壁纸取色。',
      (el) => {
        const names = ['背景', '表面', '次级', '药丸', '分割线', '文字', '次文字', '强调', '成功', '错误'];
        const tones = [
          ['F1F1F3', 'FCFCFF', 'EAEAEA', 'E5E5E9', 'E4E4E6', '010102', '848487', '0381FE', '3B9B55', 'E53935'],
          ['010102', '17171A', '252528', '303033', '3A3A3D', 'FFFFFF', 'A3A3A7', '387AFF', '67C582', 'FF6B6B'],
        ];
        el.innerHTML = deck(
          row(chipbar(['浅色', '深色']), '<output></output>') + '<div class="mu-paints"></div>',
        );
        let choice = 7;
        switcher(
          el,
          (i) => {
            el.querySelector('.mu-paints').innerHTML = tones[i]
              .map((hex, j) => b(names[j], '', `style="--pigment:#${hex}" aria-label="${names[j]} #${hex}"`))
              .join('');
            bind(
              el,
              '.mu-paints button',
              (j) => {
                choice = j;
                title(el, '#' + tones[i][j]);
              },
              choice,
            );
          },
          document.documentElement.dataset.theme === 'dark' ? 1 : 0,
        );
      },
    ),
    item(
      'type',
      '字重与等宽数字',
      'Typography and value',
      'surfaces',
      'OneUiTypography / OneUiSans',
      '~Typography',
      '17-L55',
      { 字重: '300 – 700', 正文: '16sp', 数值: '36sp', 数字特性: 'tnum' },
      '选择不同字重，点击数字切换到等宽数值模式，再次点击返回正文。',
      '字重采用 One UI Sans 的五档设置。OneUiValueText 固定粗体，并开启表格数字。网页沿用设备字体，实际粗细和等宽效果取决于字体支持。',
      (el) => {
        el.innerHTML = deck(
          b('', 'mu-value') + chipbar(['300', '400', '500', '600', '700']) + '<output></output>',
        );
        const key = el.querySelector('.mu-value');
        let number = false;
        switcher(
          el,
          (i) => {
            number = false;
            key.classList.remove('mu-number');
            key.style.fontWeight = 300 + i * 100;
            key.textContent = '星期三 12,480';
            title(el, '正文 · ' + (300 + i * 100));
          },
          1,
        );
        key.onclick = () => {
          number = !number;
          key.textContent = number ? '12,480' : '星期三 12,480';
          key.classList.toggle('mu-number', number);
          title(el, number ? '等宽数字 · 700' : '正文 · ' + key.style.fontWeight);
        };
      },
    ),

    item(
      'glyphs',
      '图标映射与呼吸动效',
      'Galaxy AI icon',
      'motion',
      'OneUiAnimatedAiIcon / OneUiIcon',
      'Icons',
      '27-L120',
      { 内置资源: '8 个', 缩放: '0.92 – 1.08', 缩放单程: '1400ms', 旋转: '±6°', 旋转单程: '1800ms' },
      '选一个内置图标，点图标切换着色。选星光图标时可播放和暂停动效。',
      '内置矢量由项目随附的八个 drawable 转换。四星图标的缩放与旋转各自往返。其他名称由图标依赖或原始 ImageVector 处理。',
      (el) => {
        const labels = ['语音助手', '发送', '麦克风', '银河星光', '安全', '编辑', '设置', 'AI 助手'];
        el.innerHTML =
          b('', 'mu-glyph', 'aria-label="切换图标着色" aria-pressed="false"') +
          row(pick('图标', labels, 3), b('播放', 'mu-secondary'));
        const [glyph, toggle] = el.querySelectorAll('button'),
          choice = el.querySelector('select');
        const playing = (on) => {
          el.classList.toggle('mu-play', on);
          toggle.textContent = on ? '暂停' : '播放';
          toggle.setAttribute('aria-pressed', on);
        };
        glyph.onclick = () => glyph.setAttribute('aria-pressed', action(glyph));
        toggle.onclick = () => playing(!el.classList.contains('mu-play'));
        choice.onchange = () => {
          glyph.innerHTML = Object.values(glyphs)[choice.selectedIndex];
          const ai = choice.selectedIndex === 3;
          el.classList.toggle('mu-ai', ai);
          toggle.hidden = !ai;
          toggle.disabled = reducedMotion.matches;
          playing(false);
          if (reducedMotion.matches) toggle.textContent = '已减弱动画';
        };
        choice.onchange();
      },
    ),
    item(
      'icon-map',
      '外部资源映射',
      'Icon aliases',
      'surfaces',
      'oneUiIconResource',
      'Icons',
      '27-L65',
      { 依赖映射: '26 项', 名称匹配: '末段', 无匹配: 'ImageVector' },
      '选择 Material 名称，查看它映射的资源。点查看同名图标打开图标库。',
      '这 26 项来自外部图标依赖。链接定位到本站社区合集中的同名文件，图形细节可能因版本而异。',
      (el) => {
        el.innerHTML = deck(
          pick(
            'Material 图标名',
            aliases.map(([name]) => name),
          ) +
            '<output></output><a>查看同名图标 ' +
            icon('arrow-up-right') +
            '</a>',
        );
        const select = el.querySelector('select');
        select.onchange = () => {
          const id = aliases[select.selectedIndex][1];
          title(el, 'ic_oui_' + id);
          el.querySelector('a').href = '#/icons/' + id;
        };
        select.onchange();
      },
    ),
    item(
      'widget',
      '壁纸模糊小组件',
      'Widget backdrop',
      'surfaces',
      'OneUiWidgetBlurHelper',
      '@WidgetBlurHelper',
      '11-L45',
      { 样例尺寸: '4 × 1', 默认底色: '#99121318', 回退底色: '#D917171A', 回退圆角: '22dp' },
      '在壁纸模糊与回退背景之间切换，比较能看到的壁纸细节。',
      '原生助手检测设备特性和 Android 12 以上环境，再交给 One UI Home 合成。这里只用静态风景图和 CSS 模拟，不读取壁纸。',
      (el) => {
        el.innerHTML =
          '<div class="mu-widget"><strong>One UI 9.5</strong><small></small></div>' +
          chipbar(['壁纸模糊', '回退背景']);
        switcher(el, (i) => {
          el.dataset.kind = i;
          el.querySelector('small').textContent = i ? '半透明圆角背景' : '桌面小组件 · 4 × 1';
        });
      },
    ),
    item(
      'shadow',
      '九宫格卡片阴影',
      'Card shadow',
      'surfaces',
      'OneUiCardShadow / setOneUiCardCornerRadius',
      '@CardShadow',
      '21-L105',
      { 默认模糊: '30dp', 向下偏移: '6dp', 留白: '36dp', 阴影颜色: '#28000000', 缓存: '4 MiB' },
      '拖动改变卡片宽度，切换圆角与阴影，观察四角的连续性。',
      '原生渲染器缓存一份小圆角位图，保留四角并拉伸直边。网页使用 CSS 阴影近似呈现，不测量原生缓存性能。',
      (el) => {
        el.innerHTML =
          '<div class="mu-shadow">' +
          icon('cloud') +
          '云端备份</div><input aria-label="阴影卡片宽度" type="range" min="60" max="96" value="80" style="--value:55.55%">' +
          row(control('大圆角', true), control('阴影', true));
        const [w, round, shadow] = el.querySelectorAll('input'),
          tile = el.querySelector('.mu-shadow');
        el.oninput = () => {
          tile.style.width = w.value + '%';
          tile.style.borderRadius = round.checked ? '22px' : '8px';
          tile.classList.toggle('mu-flat', !shadow.checked);
        };
      },
    ),
    item(
      'hold',
      '卡片按住反馈',
      'Card hold feedback',
      'motion',
      'OneUiCardHoldFeedback',
      '@CardHoldFeedback',
      '19-L92',
      {
        按压缩放: '0.975',
        小组件长按: '350ms',
        小组件还原: '160ms',
        Compose刚度: '520',
        Compose阻尼比: '0.78',
      },
      '按住卡片或长按空格，比较小组件计时与 Compose 按压。移动指针可取消长按。',
      '小组件区分点击、移动、长按。网页移动阈值为 8px，Compose 弹簧使用 CSS 近似。浏览器不发出原生触觉。',
      (el) => {
        el.innerHTML =
          chipbar(['小组件', 'Compose']) + b(icon('music-2') + '灵感歌单', 'mu-hold') + '<output></output>';
        const key = el.querySelector('.mu-hold');
        let active = null,
          timer,
          ended = false;
        function release(cancel = false) {
          if (!active) return;
          clearTimeout(timer);
          active = null;
          key.classList.remove('mu-down');
          if (!ended) title(el, cancel ? '操作取消' : '轻点完成');
        }
        function press(e) {
          if (active) return;
          active = { x: e.clientX, y: e.clientY, id: e.pointerId };
          ended = false;
          key.classList.add('mu-down');
          title(el, '按住中');
          if (el.dataset.kind === '0') {
            timer = setTimeout(() => {
              if (!el.isConnected) return;
              ended = true;
              title(el, '长按已触发');
            }, 350);
          }
        }
        switcher(el, (i) => {
          release(true);
          el.dataset.kind = i;
          title(el, i ? '按住观察弹簧缩放' : '按住 350ms 触发长按');
        });
        key.onpointerdown = (e) => {
          if (!e.isPrimary) {
            release(true);
            return;
          }
          if (e.button !== 0) return;
          key.setPointerCapture(e.pointerId);
          press(e);
        };
        key.onpointermove = (e) => {
          if (
            active?.id === e.pointerId &&
            Math.max(Math.abs(e.clientX - active.x), Math.abs(e.clientY - active.y)) > 8
          )
            release(true);
        };
        key.onpointerup = () => release();
        key.onpointercancel = key.onblur = key.onlostpointercapture = () => release(true);
        key.oncontextmenu = (e) => e.preventDefault();
        key.onkeydown = (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!e.repeat) press(e);
          }
        };
        key.onkeyup = (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            release();
          }
        };
      },
    ),
    item(
      'haptics',
      '原生触觉反馈',
      'Haptics',
      'motion',
      'OneUiHaptics',
      'Haptics',
      '25-L97',
      { 点击: 'CONTEXT_CLICK', 确认: 'CONFIRM', 快速上升: 'QUICK_RISE', 默认强度: '0.65', 卡片强度: '0.45' },
      '需在支持对应振动原语的 Android 设备上体验。',
      '点击、确认与快速上升使用设备触觉接口。快速上升检查 API、系统触觉偏好和振动器能力。浏览器无法等价呈现该波形。',
    ),
  ];
  // The eight internal vectors are adapted from the project's bundled XML resources.
  // Copyright (c) 2026 OneUI Icons. See assets/oneui/LICENSE.txt and docs/coverage-updated.md.
  const glyphs = {
    oneui_ic_audio_bixby:
      '<svg aria-hidden="true" viewBox="0 0 84.0 84.0"><path d="M21.7232,21C21.3306,21 21.0092,21.3145 21,21.7071L21.0069,43.787C21.3077,55.937 31.1135,65.9082 43.3301,66C43.3439,66 43.3599,66 43.376,66L43.624,66C55.9944,65.9334 66,55.8842 66,43.5C66,31.2375 56.1918,21.2686 43.9936,21.0046L43.989,21.0046C43.5321,20.9954 43.1579,21.3628 43.1579,21.8196L43.1579,39.838C43.1579,40.2375 43.4816,40.5635 43.8811,40.5635L50.4199,40.5635C56.0931,40.5635 60.6505,45.3574 60.2533,51.1202C59.9158,55.9806 55.9806,59.9181 51.1202,60.2533C45.3574,60.6505 40.5635,56.0954 40.5635,50.4199L40.5635,49.3753L40.5635,40.5635L40.5635,21.7255C40.5635,21.3237 40.2352,21 39.8357,21L21.7232,21Z" fill="currentColor" fill-rule="evenodd"/></svg>',
    oneui_ic_foldable_send:
      '<svg aria-hidden="true" viewBox="0 0 24.0 24.0"><path d="M8.554,14.756C8.877,14.865 9.13,15.117 9.238,15.44L11.134,21.113C11.499,22.164 12.098,22.334 12.425,22.344C13.027,22.36 13.596,21.859 13.948,21.003L20.168,6.197C20.492,5.4 20.357,4.609 19.871,4.123C19.385,3.638 18.596,3.504 17.797,3.828L2.991,10.045C2.136,10.398 1.634,10.967 1.651,11.57C1.661,11.895 1.83,12.496 2.882,12.86L8.554,14.756ZM13.922,10.072L9.067,14.927" fill="none" fill-rule="evenodd" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>',
    oneui_ic_foldable_voice:
      '<svg aria-hidden="true" viewBox="0 0 34.0 34.0"><g transform="translate(3.0 0.0)"><path d="M25.812,13.7069C26.64,13.7069 27.312,14.3789 27.312,15.2069C27.312,22.3569 21.34,28.1749 14,28.1749C6.66,28.1749 0.688,22.3569 0.688,15.2069C0.688,14.3789 1.36,13.7069 2.188,13.7069C3.018,13.7069 3.688,14.3789 3.688,15.2069C3.688,20.7029 8.314,25.1749 14,25.1749C19.686,25.1749 24.312,20.7029 24.312,15.2069C24.312,14.3789 24.982,13.7069 25.812,13.7069ZM14,0.4697C17.728,0.4697 20.75,1.6597 20.75,5.7457L20.75,5.7457L20.75,14.5717C20.75,18.6577 17.728,21.5157 14,21.5157C10.272,21.5157 7.25,18.6577 7.25,14.5717L7.25,14.5717L7.25,5.7457C7.25,1.6597 10.272,0.4697 14,0.4697ZM18.2504,33.5303L9.7504,33.5303C8.9224,33.5303 8.2504,32.8583 8.2504,32.0303C8.2504,31.2023 8.9224,30.5303 9.7504,30.5303L18.2504,30.5303C19.0784,30.5303 19.7504,31.2023 19.7504,32.0303C19.7504,32.8583 19.0784,33.5303 18.2504,33.5303" fill="currentColor"/></g></svg>',
    oneui_ic_galaxy_ai:
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7.78168 4.42714L8.34668 3.00014C8.41468 2.86714 8.60668 2.86714 8.67468 3.00014L9.23968 4.42714L10.3547 4.98914C10.4897 5.05614 10.4897 5.24714 10.3547 5.31514L9.23968 5.87714L8.67468 7.30414C8.60668 7.43714 8.41468 7.43714 8.34668 7.30414L7.78168 5.87714L6.66668 5.31514C6.53168 5.24714 6.53168 5.05614 6.66668 4.98914L7.78168 4.42714Z" fill="currentColor" fill-rule="evenodd"/><path d="M17.6088 18.0414L18.1738 16.6134C18.2418 16.4804 18.4338 16.4804 18.5018 16.6134L19.0668 18.0414L20.1818 18.6024C20.3158 18.6704 20.3158 18.8614 20.1818 18.9284L19.0668 19.4904L18.5018 20.9174C18.4338 21.0514 18.2418 21.0514 18.1738 20.9174L17.6088 19.4904L16.4938 18.9284C16.3588 18.8614 16.3588 18.6704 16.4938 18.6024L17.6088 18.0414Z" fill="currentColor" fill-rule="evenodd"/><path d="M7.64596 8.75827C7.79696 8.45427 8.22296 8.45427 8.37396 8.75827L8.88796 10.0923L8.47696 10.3023C7.04496 11.0543 7.31796 12.4543 8.44496 12.9503L8.47696 12.9673L11.247 14.3723L11.274 14.4423L9.62596 15.2953L8.37396 18.5383C8.22296 18.8423 7.79696 18.8423 7.64596 18.5383L6.39396 15.2953L3.92396 14.0193C3.62496 13.8653 3.62496 13.4313 3.92396 13.2773L6.39396 12.0013L7.64596 8.75827Z" fill="currentColor" fill-rule="evenodd"/><path d="M16.3277 9.46173L14.6337 5.14773C14.4287 4.74373 13.8527 4.74373 13.6477 5.14773L11.9527 9.46173L8.60866 11.1587C8.20466 11.3627 8.20466 11.9397 8.60866 12.1447L11.9527 13.8417L13.6477 18.1557C13.8527 18.5597 14.4287 18.5597 14.6337 18.1557L16.3277 13.8417L19.6727 12.1447C20.0757 11.9397 20.0757 11.3627 19.6727 11.1587L16.3277 9.46173Z" fill="currentColor" fill-rule="evenodd"/></svg>',
    oneui_security_glyph:
      '<svg aria-hidden="true" viewBox="0 0 18 18"><g transform="translate(-5 -5)"><path d="M16.941,19.07C18.633,17.631 19.491,15.896 19.491,13.911V9.762C19.493,9.402 19.226,9.123 18.96,9.077C17.469,8.85 15.782,7.971 14.479,7.357C14.175,7.214 13.821,7.214 13.516,7.357C12.213,7.97 10.527,8.85 9.036,9.077C8.603,9.143 8.5,9.428 8.504,9.762V13.911C8.504,15.896 9.363,17.631 11.054,19.07C12.044,19.911 13.099,20.445 13.708,20.693C13.894,20.769 14.101,20.769 14.288,20.693C14.896,20.445 15.953,19.911 16.941,19.07Z" fill="currentColor"/></g></svg>',
    oneui_tw_ic_ab_edit_mtrl:
      '<svg aria-hidden="true" viewBox="0 0 24.0 24.0"><path d="M13.262,6.42L17.547,10.679C17.187,11.039 16.835,11.391 16.493,11.733L14.301,13.925C14.072,14.154 13.849,14.377 13.631,14.595L9.794,18.432C9.711,18.515 9.481,18.672 9.259,18.735C9.191,18.755 9.121,18.775 9.05,18.795L8.61,18.92C7.097,19.351 5.214,19.88 4.717,20.022C4.349,20.126 3.919,19.696 4.015,19.32C4.164,18.741 4.767,16.251 5.221,14.695C5.286,14.473 5.442,14.241 5.527,14.156L13.262,6.42ZM15.125,4.558C15.814,3.772 17.085,3.765 17.863,4.543L19.411,6.092C20.189,6.87 20.183,8.043 19.397,8.829L18.572,9.654L14.299,5.383Z" fill="currentColor" fill-rule="evenodd"/></svg>',
    oneui_tw_ic_ab_setting_mtrl:
      '<svg aria-hidden="true" viewBox="0 0 24.0 24.0"><path d="M18.241,12.039C18.241,11.852 18.241,11.852 18.241,11.852C18.227,11.65 18.429,11.274 18.69,11.017L19.749,9.973C20.01,9.716 20.074,9.245 19.892,8.927L18.634,6.739C18.451,6.422 18.013,6.242 17.659,6.34L16.231,6.738C15.878,6.836 15.45,6.827 15.279,6.717C15.108,6.607 14.557,6.07 14.466,5.714L14.095,4.271C14.003,3.916 13.629,3.625 13.262,3.625L10.75,3.625C10.383,3.625 10.008,3.916 9.917,4.271L9.546,5.714C9.455,6.069 9.232,6.437 9.052,6.532C8.871,6.627 8.134,6.836 7.781,6.738L6.353,6.34C6,6.242 5.561,6.421 5.378,6.739L4.12,8.927C3.937,9.245 4.001,9.716 4.263,9.973L5.322,11.017C5.583,11.274 5.785,11.65 5.771,11.852C5.771,11.852 5.771,11.852 5.771,12.039C5.771,12.226 5.771,12.226 5.771,12.226C5.785,12.429 5.583,12.805 5.322,13.062L4.263,14.107C4.002,14.365 3.938,14.836 4.121,15.153L5.378,17.341C5.561,17.658 6,17.838 6.353,17.739L7.781,17.342C8.134,17.243 8.563,17.252 8.733,17.363C8.904,17.472 9.455,18.009 9.546,18.365L9.918,19.808C10.009,20.163 10.384,20.454 10.751,20.454L13.262,20.454C13.629,20.454 14.004,20.164 14.095,19.808L14.466,18.365C14.558,18.01 14.779,17.642 14.96,17.548C15.141,17.454 15.879,17.244 16.231,17.343L17.659,17.74C18.013,17.839 18.451,17.659 18.634,17.342L19.892,15.154C20.075,14.837 20.01,14.366 19.749,14.108L18.69,13.063C18.428,12.806 18.227,12.43 18.241,12.227C18.241,12.226 18.241,12.226 18.241,12.039ZM12.006,14.927C10.412,14.927 9.118,13.635 9.118,12.039C9.118,10.444 10.411,9.151 12.006,9.151C13.601,9.151 14.895,10.443 14.895,12.039C14.895,13.635 13.601,14.927 12.006,14.927Z" fill="currentColor"/></svg>',
    oneui_tw_ic_ai_assistant:
      '<svg aria-hidden="true" viewBox="0 0 24.0 24.0"><path d="M12,3C17.109,3 21.25,6.582 21.25,11C21.25,15.418 17.109,19 12,19C11.423,19 10.859,18.952 10.311,18.865C8.762,20.103 7.236,20.705 6.273,20.985C5.94,21.081 5.671,20.708 5.859,20.416C6.303,19.729 6.808,18.673 6.702,17.556C4.313,16.11 2.75,13.714 2.75,11C2.75,6.582 6.891,3 12,3ZM12,6.25C11.586,6.25 11.25,6.586 11.25,7L11.25,15C11.25,15.414 11.586,15.75 12,15.75C12.414,15.75 12.75,15.414 12.75,15L12.75,7C12.75,6.586 12.414,6.25 12,6.25ZM9,8.25C8.586,8.25 8.25,8.586 8.25,9L8.25,13C8.25,13.414 8.586,13.75 9,13.75C9.414,13.75 9.75,13.414 9.75,13L9.75,9C9.75,8.586 9.414,8.25 9,8.25ZM15,8.25C14.586,8.25 14.25,8.586 14.25,9L14.25,13C14.25,13.414 14.586,13.75 15,13.75C15.414,13.75 15.75,13.414 15.75,13L15.75,9C15.75,8.586 15.414,8.25 15,8.25ZM6,9.25C5.586,9.25 5.25,9.586 5.25,10L5.25,12C5.25,12.414 5.586,12.75 6,12.75C6.414,12.75 6.75,12.414 6.75,12L6.75,10C6.75,9.586 6.414,9.25 6,9.25ZM18,9.25C17.586,9.25 17.25,9.586 17.25,10L17.25,12C17.25,12.414 17.586,12.75 18,12.75C18.414,12.75 18.75,12.414 18.75,12L18.75,10C18.75,9.586 18.414,9.25 18,9.25Z" fill="currentColor"/></svg>',
  };
  const aliases = [
    ['Close', 'close'],
    ['ArrowBack', 'back'],
    ['Search', 'search'],
    ['AddPhotoAlternate', 'image_outline'],
    ['CheckCircle', 'checkbox_checked_outline'],
    ['ContentCopy', 'copy_outline'],
    ['DeleteOutline', 'delete_outline'],
    ['Download', 'download'],
    ['ErrorOutline', 'error'],
    ['Favorite', 'heart'],
    ['Language', 'internet_website'],
    ['Extension', 'puzzle'],
    ['FavoriteBorder', 'heart_outline'],
    ['Hub', 'nearby_devices'],
    ['KeyboardArrowDown', 'keyboard_arrow_down'],
    ['Lock', 'lock_outline'],
    ['Memory', 'device_outline'],
    ['NewReleases', 'notes'],
    ['OpenInFull', 'expand'],
    ['Compress', 'folder_shrink'],
    ['Refresh', 'refresh'],
    ['Screenshot', 'screenshot'],
    ['Share', 'share_outline'],
    ['Stop', 'control_stop'],
    ['VolumeUp', 'volume_up'],
    ['VolumeOff', 'sound_mute_outline'],
  ];
  return demos;
})();
