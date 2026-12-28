// Interactive browser approximations of the public components in the pinned community toolkit.
const tkMore = (() => {
  const items = [];
  function add(id, group, name, en, classes, params, hint, note, mount, refs = []) {
    const [origin, ...extra] = classes.split(' ');
    const [dir, first] = origin.includes('/') ? origin.split('/') : ['widget', origin];
    const file = `lib/src/main/java/dev/oneuiproject/oneui/${dir}/${first}.java`;
    items.push({
      id: 'tk-' + id,
      name,
      en,
      category: group,
      symbol: [first, ...extra].join(' / '),
      params,
      try: hint,
      note,
      file,
      refs,
      mount,
    });
  }
  const B = (label, cls = '', attrs = '') =>
    `<button type="button" class="no-recoil ${cls}" ${attrs}>${label}</button>`;
  const I = (glyph, label) => B(icon(glyph), 'tk-icon', `aria-label="${label}"`);
  const Q = (el, selector) => el.querySelector(selector);
  const all = (el, selector) => [...el.querySelectorAll(selector)];
  const line = (...parts) => `<div class="tk-row">${parts.join('')}</div>`;
  const panel = (body) => `<div class="tk-panel">${body}</div>`;
  const check = (name, on = false) =>
    `<label class="tk-option"><input type="checkbox" ${on ? 'checked' : ''}>${name}</label>`;
  const select = (name, values, start = 0) =>
    `<select aria-label="${name}">${values.map((v, i) => `<option value="${i}" ${i === start ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
  const range = (name, value = 50, step = 1, max = 100) =>
    `<input type="range" min="0" max="${max}" step="${step}" aria-label="${name}" value="${value}" style="--value:${(value / max) * 100}%">`;
  const tabs = (labels) => `<div class="tk-tabs">${labels.map((t) => B(t)).join('')}</div>`;
  const say = (el, text) => (Q(el, 'output').textContent = text);
  const active = (keys, i) => keys.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  function choose(el, run, i = 0, selector = '.tk-tabs button') {
    const keys = all(el, selector);
    const update = (index) => {
      active(keys, index);
      run(index, keys[index]);
    };
    keys.forEach((key, index) => (key.onclick = () => update(index)));
    update(i);
    return update;
  }
  const symbols = ['image', 'music-2', 'heart', 'folder', 'cloud', 'lock'];
  const destinations = ['相片', '音乐', '收藏', '文档', '云端', '私密'];
  const grid = (items, names = destinations) =>
    items.map((g, i) => B(icon(g) + '<span>' + names[i] + '</span>')).join('');
  const art = () => '<div class="tk-scenes" aria-hidden="true"><i></i><i></i><i></i></div>';
  const face = () => `<i class="tk-face">${icon('image')}</i>`;
  const nav = 'navigation',
    surf = 'surfaces',
    input = 'input',
    ctrl = 'controls',
    pop = 'overlay';
  function scrollList() {
    return (
      '<div class="tk-list" tabindex="0" aria-label="媒体文件夹">' +
      symbols
        .concat(symbols)
        .map((g, i) => `<div>${icon(g)}${destinations[i % 6]} · ${i < 6 ? '本地' : '备份'}</div>`)
        .join('') +
      '</div>'
    );
  }
  add(
    'toolbar',
    nav,
    '二次下拉顶栏',
    'Collapsing toolbar',
    'layout/ToolbarLayout CollapsingHeaderBehavior',
    { 操作项宽: '44dp', 表面内距: '4dp', 浮层圆角: '26dp' },
    '上推列表使标题吸顶。从中段下拉回顶，再次下拉才展开。也可直接点下方状态。',
    '按下时能否继续向上滚动决定这次下拉是否有展开资格。网页压缩了标题和工具按钮，同时保留底部固定操作。',
    (el) => {
      el.innerHTML = `<div class="tk-scrollbox"><div class="tk-title">我的文件${I('search', '查找文件')}</div>${scrollList()}</div>${tabs(['展开', '收起', '吸顶'])}`;
      const list = Q(el, '.tk-list'),
        box = Q(el, '.tk-scrollbox'),
        keys = all(el, '.tk-tabs button');
      function mode(i) {
        active(keys, i);
        box.dataset.mode = i;
      }
      keys.forEach(
        (k, i) =>
          (k.onclick = () => {
            list.scrollTop = i === 2 ? 110 : 0;
            mode(i);
          }),
      );
      const paint = () => mode(list.scrollTop > 0 ? 2 : box.dataset.mode === '0' ? 0 : 1);
      list.onscroll = paint;
      mode(1);
      let drag;
      box.onpointerdown = (e) => {
        if (e.button || e.target.closest('button')) return;
        drag = { y: e.clientY, top: list.scrollTop };
        box.setPointerCapture(e.pointerId);
      };
      box.onpointermove = (e) => {
        if (!drag) return;
        const dy = e.clientY - drag.y;
        if (dy < 0) mode(1);
        list.scrollTop = Math.max(0, drag.top - dy);
        if (!drag.top && dy > 25) mode(0);
        paint();
      };
      box.onlostpointercapture = () => (drag = null);
      Q(el, '.tk-title button').onclick = () => {
        const opened = box.classList.toggle('tk-finding');
        if (!opened) {
          Q(box, 'input').remove();
          all(list, 'div').forEach((d) => (d.hidden = false));
          return;
        }
        const search = document.createElement('input');
        search.type = 'search';
        search.placeholder = '搜索文件夹';
        search.setAttribute('aria-label', '搜索文件夹');
        box.append(search);
        search.oninput = () =>
          all(list, 'div').forEach((d) => (d.hidden = !d.textContent.includes(search.value.trim())));
        search.focus({ preventScroll: true });
      };
    },
  );
  add(
    'drawer',
    nav,
    '推移式抽屉',
    'Drawer',
    'layout/DrawerLayout',
    { 默认圆角: '15dp', 内容模式: '覆盖或推移' },
    '点菜单展开抽屉，选择页面后自动收起。勾选推移内容，再打开比较。',
    '开合动作会改变抽屉暴露的边角，推移模式同步移动后方内容。网页保留菜单角标。',
    (el) => {
      el.innerHTML = `<div class="tk-drawer"><div>${line(I('menu', '打开抽屉'), '<output>相片</output>')}${art()}</div>
     ${B('', 'tk-mask', 'aria-label="关闭抽屉" hidden')}<div class="tk-dest" inert>${grid(symbols.slice(0, 3))}</div></div>${check('推移内容')}`;
      const dest = Q(el, '.tk-dest'),
        mask = Q(el, '.tk-mask'),
        menu = Q(el, '.tk-icon');
      function open(on) {
        dest.inert = mask.hidden = !on;
        menu.inert = on;
        menu.setAttribute('aria-expanded', on);
        el.classList.toggle('tk-open', on);
        (on ? Q(dest, 'button') : menu).focus({ preventScroll: true });
      }
      menu.onclick = () => open(true);
      mask.onclick = () => open(false);
      Q(el, 'input').onchange = (e) => el.classList.toggle('tk-push', e.target.checked);
      all(dest, 'button').forEach(
        (k) =>
          (k.onclick = () => {
            say(el, k.textContent);
            open(false);
          }),
      );
      el.onkeydown = (e) => {
        if (e.key === 'Escape' && !mask.hidden) {
          e.preventDefault();
          e.stopPropagation();
          open(false);
        }
      };
    },
  );
  add(
    'app',
    nav,
    '应用信息状态',
    'App information',
    'layout/AppInfoLayout',
    { 状态数: '5', 状态编码: '−1 至 3' },
    '切换检查状态。发现新版或网络中断时，点击主按钮。',
    '包含不可更新、检查中、发现新版本、已是最新版和无网络五种状态。所有更新操作均为本地示例。',
    (el) => {
      const states = ['不可更新', '正在检查…', '有新版本', '已是最新版', '网络不可用'];
      el.innerHTML =
        face() + '<strong>相册 · 1.2</strong>' + line(select('应用状态', states, 2), B('更新', 'tk-main'));
      const s = Q(el, 'select'),
        btn = Q(el, 'button');
      const render = () => {
        btn.disabled = s.value === '0' || s.value === '1';
        btn.textContent = ['已停用', '检查中', '更新', '检查', '重试'][s.selectedIndex];
      };
      btn.onclick = () => {
        s.selectedIndex = [0, 1, 3, 2, 2][s.selectedIndex];
        render();
      };
      s.onchange = render;
      render();
    },
  );
  add(
    'splash',
    nav,
    '启动画面',
    'Splash screen',
    'layout/SplashLayout',
    { 资源形态: '静态 / 前景与背景', 动作: '支持自定义动画' },
    '选择静态或动画，点重播重新体验启动。',
    '静态版显示单幅图像，动画版分别控制图标的底板和前景。动画时序为网页样例。',
    (el) => {
      el.innerHTML = face() + '<strong>相册</strong>' + line(check('动画', true), B('重播', 'tk-alt'));
      const play = () => {
        const bg = Q(el, '.tk-face'),
          fg = Q(bg, 'svg');
        Q(el, 'strong').textContent = '相册';
        [bg, fg].forEach((node) => node.getAnimations().forEach((a) => a.cancel()));
        if (!Q(el, 'input').checked || reducedMotion.matches) {
          sayStatic();
          return;
        }
        bg.animate(
          [
            { opacity: 0, scale: '.55' },
            { opacity: 1, scale: 1 },
          ],
          { duration: 440, easing: 'ease-out' },
        );
        fg.animate(
          [
            { opacity: 0, transform: 'translateY(9px)' },
            { opacity: 1, transform: 'none' },
          ],
          { delay: 130, duration: 380, fill: 'backwards' },
        );
      };
      function sayStatic() {
        Q(el, 'strong').textContent = '相册 · 静态';
      }
      Q(el, 'input').onchange = (e) => {
        Q(el, 'strong').textContent = '相册';
        play();
      };
      Q(el, 'button').onclick = play;
    },
  );
  add(
    'switch',
    ctrl,
    '整行总开关',
    'Switch bar',
    'layout/SwitchBarLayout SwitchBarPreference ToggleStyle',
    { 轨道: '48 × 22dp', 滑块: '18dp', 轨道圆角: '11dp', 禁用透明度: '38% / 70%' },
    '点击整行切换，比较页面总开关和偏好项的排版，再禁用控件。',
    'ToggleStyle 保证滑块留在轨道内，选中轨道取主色，滑块取页面背景。网页只做水平滑动。',
    (el) => {
      el.innerHTML =
        tabs(['页面', '偏好项']) +
        B('<span></span><i></i>', 'tk-switch', 'role="switch" aria-checked="true"') +
        check('禁用');
      const key = Q(el, '.tk-switch');
      let mode;
      const update = () =>
        (Q(key, 'span').textContent =
          (mode ? '自动同步 · ' : '') + (key.getAttribute('aria-checked') === 'true' ? '开启' : '关闭'));
      choose(el, (i) => {
        mode = i;
        el.dataset.mode = i;
        update();
      });
      key.onclick = () => {
        key.setAttribute('aria-checked', key.getAttribute('aria-checked') !== 'true');
        update();
      };
      Q(el, 'input').onchange = (e) => (key.disabled = e.target.checked);
    },
  );
  add(
    'nav',
    nav,
    '悬浮导航与更多',
    'Floating navigation',
    'FloatingNavigationBar NavigationPageContainer',
    { 直达项: '3 + 更多', 默认项宽: '70dp', 栏高: '60dp', 选中内缩: '5dp', 翻页门槛: '18% 宽度' },
    '在页面标题处左右滑动，或点底栏切换。打开更多访问其余入口，勾选末尾操作试试加号。',
    '导航项与页面绑定。转场距离为宽度的 35%，旧页淡出 130ms，新页进入 150ms。滑动判定还考虑系统触摸阈值。',
    (el) => {
      el.innerHTML = `<div class="tk-page"></div><div class="tk-nwrap"><div class="tk-nav">${grid([...symbols.slice(0, 3), 'menu'], [...destinations.slice(0, 3), '更多'])}</div>${I('plus', '新增')}</div>
       ${line(check('标签', true), check('末尾操作'))}<div class="tk-options" hidden>${grid(symbols.slice(3), destinations.slice(3))}${I('x', '关闭更多')}</div>`;
      const page = Q(el, '.tk-page'),
        choices = Q(el, '.tk-options'),
        keys = all(el, '.tk-nav button'),
        [labels, extra] = all(el, 'input'),
        plus = Q(el, '.tk-nwrap>.tk-icon');
      let current = 0,
        down;
      const show = (i) => {
        const prev = Q(page, 'div'),
          dir = Math.sign(i - current);
        current = i;
        choices.hidden = true;
        active(keys, Math.min(i, 3));
        const tab = document.createElement('div');
        tab.textContent = destinations[i];
        page.replaceChildren(tab);
        if (prev && dir && !reducedMotion.matches) {
          page.append(prev);
          const anim = prev.animate(
            [
              { transform: 'none', opacity: 1 },
              { transform: `translateX(${-dir * 35}%)`, opacity: 0 },
            ],
            130,
          );
          anim.onfinish = () => prev.remove();
          tab.animate(
            [
              { transform: `translateX(${dir * 35}%)`, opacity: 0 },
              { transform: 'none', opacity: 1 },
            ],
            { duration: 150, easing: 'cubic-bezier(.2,.8,.4,1.08)' },
          );
        }
      };
      keys.forEach(
        (k, i) =>
          (k.onclick = () => {
            if (i < 3) show(i);
            else {
              choices.hidden = false;
              Q(choices, 'button').focus({ preventScroll: true });
            }
          }),
      );
      all(choices, 'button').forEach(
        (k, i) =>
          (k.onclick = () => {
            if (i < 3) show(i + 3);
            else choices.hidden = true;
            keys[3].focus({ preventScroll: true });
          }),
      );
      choices.onkeydown = (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        choices.hidden = true;
        keys[3].focus({ preventScroll: true });
      };
      page.onpointerdown = (e) => {
        down = e.clientX;
        page.setPointerCapture(e.pointerId);
      };
      page.onpointerup = (e) => {
        const d = down - e.clientX;
        if (Math.abs(d) > page.clientWidth * 0.18) show(Math.min(5, Math.max(0, current + Math.sign(d))));
      };
      labels.onchange = () =>
        keys.forEach((k) => {
          const text = Q(k, 'span');
          k.setAttribute('aria-label', text.textContent);
          text.hidden = !labels.checked;
        });
      extra.onchange = () => (plus.hidden = !extra.checked);
      plus.onclick = () => (Q(page, 'div').textContent = '已新增 · ' + destinations[current]);
      plus.hidden = true;
      show(0);
    },
  );
  add(
    'bars',
    nav,
    '导航与编辑栏切换',
    'Floating bar switcher',
    'FloatingBarSwitcher FloatingToolbar FloatingActionBar',
    { 工具栏上限: '5 项', 旧栏收起: '100ms', 新栏展开: '130ms', 确认中线: '1 × 24dp' },
    '切到编辑栏点任一操作，打开确认栏再取消。关闭标签可只保留图标。',
    '旧栏沿横轴收缩淡出，随后新栏展开。短标签、图标和操作结果由示例提供。',
    (el) => {
      el.innerHTML =
        tabs(['导航', '编辑', '确认']) +
        '<output></output><div class="tk-actions"></div>' +
        check('显示标签', true);
      const bar = Q(el, '.tk-actions'),
        labels = Q(el, 'input');
      let seq = 0;
      function fill(i) {
        bar.dataset.mode = i;
        bar.innerHTML =
          i === 2
            ? B('取消') + B('确定')
            : i === 1
              ? grid(
                  ['share-2', 'pencil-line', 'copy', 'trash-2', 'menu'],
                  ['分享', '编辑', '复制', '删除', '更多'],
                )
              : grid(symbols.slice(0, 3));
        labels.onchange = () =>
          all(bar, 'span').forEach((s) => {
            s.parentElement.setAttribute('aria-label', s.textContent);
            s.hidden = !labels.checked;
          });
        labels.onchange();
        all(bar, 'button').forEach(
          (k) =>
            (k.onclick = () => {
              if (i === 2) change(0);
              say(el, '已选 · ' + k.textContent);
            }),
        );
      }
      const change = choose(el, (i) => {
        const step = ++seq;
        say(el, ['浏览', '选中 3 项', '保存更改？'][i]);
        bar.getAnimations().forEach((a) => a.cancel());
        if (!bar.childElementCount || reducedMotion.matches) {
          fill(i);
          return;
        }
        const states = [
          { transform: 'scaleX(1)', opacity: 1 },
          { transform: 'scaleX(0)', opacity: 0 },
        ];
        const transition = bar.animate(states, 100);
        transition.onfinish = () => {
          if (step === seq) {
            fill(i);
            bar.animate(states.reverse(), 130);
          }
        };
      });
    },
  );
  add(
    'search',
    input,
    '悬浮与常驻搜索',
    'Floating search',
    'FloatingSearchBar',
    { 最小高度: '56dp', 圆角: '28dp', 打开: '180ms', 关闭: '130ms' },
    '勾选常驻或 AI 外观，输入“云”筛选。关闭常驻后点叉号收起。',
    'AI 模式使用蓝绿渐变。网页仅在示例中筛选，不调用语音、网络或智能服务。',
    (el) => {
      el.innerHTML = `<div class="tk-search">${icon('search')}<input type="search" aria-label="搜索示例" placeholder="搜索示例">${I('x', '清空或收起')}</div>${B('打开搜索', 'tk-main')}<output></output>${line(check('常驻', true), check('AI 外观'))}`;
      const [query, fixed, ai] = all(el, 'input'),
        [close, open] = all(el, 'button'),
        bar = Q(el, '.tk-search');
      const filter = () =>
        say(el, destinations.filter((n) => n.includes(query.value.trim())).join(' · ') || '无结果');
      function show(active) {
        bar.getAnimations().forEach((a) => a.cancel());
        open.hidden = active;
        if (active) bar.hidden = false;
        if (!reducedMotion.matches) {
          const frames = [
            { opacity: 0, transform: 'scaleX(.55)' },
            { opacity: 1, transform: 'none' },
          ];
          const animation = bar.animate(active ? frames : frames.reverse(), active ? 180 : 130);
          animation.onfinish = () => (bar.hidden = !active);
        } else bar.hidden = !active;
        if (active) query.focus({ preventScroll: true });
      }
      query.oninput = filter;
      fixed.onchange = () => {
        if (fixed.checked) show(true);
      };
      ai.onchange = () => bar.classList.toggle('tk-ai', ai.checked);
      close.onclick = () => {
        query.value = '';
        filter();
        if (!fixed.checked) show(false);
        else query.focus({ preventScroll: true });
      };
      open.onclick = () => show(true);
      open.hidden = true;
      filter();
    },
  );

  add(
    'scroll',
    nav,
    '列表边缘渐隐',
    'Edge fades',
    'ProgressiveBlurLayout FloatingScrollToTopButton',
    { 默认高度: '56dp', 图标: '24dp', 按钮投影: '16dp' },
    '滚动列表后点箭头回顶，切换上下渐隐。',
    '每一端仅在对应方向仍有内容时叠加渐变底色。按钮与渐变固定在列表上方。',
    (el) => {
      el.innerHTML =
        '<div class="tk-content">' +
        scrollList() +
        I('arrow-right', '回到顶部') +
        '</div>' +
        line(check('顶部', true), check('底部', true));
      const list = Q(el, '.tk-list'),
        [a, b] = all(el, 'input'),
        button = Q(el, 'button');
      el.onchange = list.onscroll = () => {
        button.hidden = list.scrollTop < 1;
        el.classList.toggle('tk-before', a.checked && !button.hidden);
        el.classList.toggle(
          'tk-after',
          b.checked && list.scrollTop + list.clientHeight < list.scrollHeight - 1,
        );
      };
      button.onclick = () => list.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      el.onchange();
    },
  );
  add(
    'glass',
    surf,
    '玻璃采样与叠色',
    'Glass backdrop',
    'GlassSurfaceView BlurSettings',
    { 默认半径: '40dp', 默认叠色: '60%', 采样缩放: '6' },
    '分别拖动半径和透明度，关掉模糊以单独观察叠色。',
    '用 CSS 在本地风景图上模拟采样，浏览器与 Android 的模糊半径单位没有直接换算关系。',
    (el) => {
      el.innerHTML =
        '<output></output>' +
        panel(line('模糊', range('半径', 40, 1, 40)) + line('叠色', range('不透明度', 60, 5)));
      const [r, o] = all(el, 'input');
      el.oninput = () => {
        el.style.setProperty('--tk-r', r.value + 'px');
        el.style.setProperty('--tk-a', o.value + '%');
        say(el, r.value + ' dp · ' + o.value + '%');
      };
      el.oninput();
    },
  );
  function meter(el, mode) {
    const pref = mode === 'pro',
      tick = mode === 'ticks',
      thick = mode === 'thick',
      std = mode === 'std';
    el.innerHTML = panel(
      line(
        icon(thick ? 'volume-2' : 'sun'),
        '<output></output>',
        thick ? I('ellipsis-vertical', '隐藏数值') : '',
      ) +
        line(
          pref ? B('−', 'tk-step', 'aria-label="减小"') : '',
          range('示例值', thick ? 30 : 50, thick ? 1 : 10),
          pref ? B('+', 'tk-step', 'aria-label="增加"') : '',
        ) +
        line(
          check(pref ? '展开' : tick ? '刻度' : '竖向', tick),
          check(std ? '填充' : pref ? '连续' : thick ? '警示' : '触点提示', !pref),
        ),
    );
    const [r, a, b] = all(el, 'input');
    const update = () => {
      r.step = (pref && b.checked) || thick ? 1 : 10;
      r.value = Math.round(r.value / r.step) * r.step;
      const v = r.valueAsNumber;
      r.style.setProperty('--value', v + '%');
      el.classList.toggle('tk-warn', !tick && v >= 80 && (!thick || b.checked));
      el.classList.toggle('tk-vertical', (std || thick) && a.checked);
      el.classList.toggle('tk-ticks', std || (tick && a.checked));
      el.classList.toggle('tk-unfilled', std && !b.checked);
      el.classList.toggle('tk-expand', pref && a.checked);
      say(el, (tick && b.checked && a.checked ? '刻度 · ' : '') + v + '%');
    };
    if (pref)
      all(el, 'button').forEach(
        (k, i) =>
          (k.onclick = () => {
            r.value = r.valueAsNumber + (i ? 1 : -1) * r.step;
            update();
          }),
      );
    if (thick)
      Q(el, 'button').onclick = (e) => {
        const value = Q(el, 'output');
        value.hidden = !value.hidden;
        e.currentTarget.setAttribute('aria-label', value.hidden ? '显示数值' : '隐藏数值');
      };
    el.oninput = update;
    update();
  }
  add(
    'slider',
    input,
    '分档与警示滑杆',
    'One UI slider',
    'OneUISlider OneUISliderPreference',
    { 轨道: '16dp', 滑块: '24dp', 内圆: '18dp', 警示示例: '80%' },
    '拖到警示区，再切换方向和填充。',
    '参考库示例取 10 为步长。数值只在当前卡片内保留，不写 Android 偏好。',
    (el) => meter(el, 'std'),
  );
  add(
    'thick',
    input,
    '胶囊滑动条',
    'Thick slider',
    'OneUIThickSlider',
    {
      横向亮度轨道高度: '52dp',
      竖向音量轨道宽度: '68dp',
      范围: '0 – 100',
      图标: '28dp',
      '按住放大 · 图鉴补充': '105%',
      '放大 / 回弹 · 图鉴补充': '150ms / 250ms',
    },
    '切换横向亮度和竖向音量。按住胶囊拖动，松手看回弹。点三点可以控制图标、数值和警示区。',
    '两个胶囊与「滑动条对照」共用同一实现，各自记住本次预览的数值和选项。整体放大是图鉴补充的交互示例。紧凑版把图标和数值移到轨道外。',
    (el) => {
      el.classList.replace('more-tk', 'tk-capsules');
      const controls = sliderVariants.filter((item) => item.thick);
      el.innerHTML =
        controls.map((item) => thickSlider(item, true)).join('') +
        '<div class="more-tk"></div>' +
        tabs([...controls.map((item) => item.tab), '紧凑版']);
      meter(Q(el, '.more-tk'), 'thick');
      const samples = all(el, '.slide-sample, .more-tk');
      choose(el, (index) => samples.forEach((sample, i) => (sample.hidden = index !== i)));
      setupComparison(el);
    },
  );
  add(
    'haptic',
    input,
    '刻度触点反馈',
    'Haptic seek bar',
    'HapticSeekBar',
    { 振动索引: '41', 触发: '用户调整' },
    '切换刻度与反馈，拖动或用方向键改变位置。',
    '启用刻度后，原生滑杆会在用户改值时请求触觉反馈。此处用提示文字表示，不发出振动。',
    (el) => meter(el, 'ticks'),
  );
  add(
    'seek',
    input,
    '可增减偏好滑杆',
    'Seek bar preference',
    'preference/SeekBarPreferencePro',
    { 模式: '标准 / 展开', 数值: '连续或分档', 单位: '自定义' },
    '点加减或拖动，比较连续调整与分档。展开模式在按住时加粗。',
    '带单位、警示点和步长的设置行。网页只保留当前值，不执行原生长按重复计时。',
    (el) => meter(el, 'pro'),
  );
  add(
    'tabs',
    nav,
    '自适应页签',
    'Margins tabs',
    'MarginsTabLayout',
    { 间距依据: '文字总宽与窗口' },
    '切换标签并试试禁用。',
    '原生页签按可用宽度和文字长度计算两侧留白。这里由浏览器自适应分配。',
    (el) => {
      el.innerHTML = tabs(['最近', '已下载', '我的收藏']) + '<output></output>' + check('禁用');
      choose(el, (i, k) => say(el, k.textContent + ' · ' + [21, 6, 15][i] + ' 项'));
      Q(el, 'input').onchange = (e) => all(el, 'button').forEach((k) => (k.disabled = e.target.checked));
    },
  );
  add(
    'icon',
    surf,
    '可展开图标行',
    'Icon row',
    'IconRowView',
    { 行高: '82dp', 徽标: '44dp', 图标: '25dp', 圆角: '28dp' },
    '点击整行展开说明，重复点击收起。',
    '标题、副标题和说明共用文本左边缘。',
    (el) => {
      el.innerHTML = panel(
        B(
          face() + '<span>相册同步<small>仅无线网络</small></span>' + icon('chevron-right'),
          'tk-expand-row',
          'aria-expanded="false"',
        ) + '<small hidden>连接无线网络后自动同步新照片。</small>',
      );
      const k = Q(el, 'button'),
        label = Q(el, '.tk-panel>small');
      k.onclick = () => {
        label.hidden = !label.hidden;
        k.setAttribute('aria-expanded', !label.hidden);
      };
    },
  );
  add(
    'tile',
    surf,
    '渐变图片磁贴',
    'Image tile',
    'ImageTileView',
    {
      'Toolkit · 默认圆角': '18dp',
      'Toolkit · 文字底距': '10dp',
      'Toolkit · 渐暗高度': '82dp',
      'Toolkit · 黑色遮罩': '0% → 73%',
      '视频库 · 模糊范围': '50% → 100%',
      '视频库 · 模糊半径': '0 → 8dp',
      '视频库 · 控制点': '64',
      '视频库 · 缓入曲线': 'cubic-bezier(0.563, 0, 1, 1)',
      '视频库 · 采样比例': '50%',
      '视频库 · 底部黑色遮罩': '0% → 20%',
      '内页顶部 22% · 黑色遮罩': '68% → 0%',
    },
    '切换小封面和内页大封面，留意湖岸的细节与底部白字。点封面可切换渐变占位。',
    '黑色渐变来自 Toolkit 的 ImageTileView。相册式渐进模糊参考视频库 0.226。两种封面都从中线开始模糊，到画面高度 75% 时半径约为 2dp，底边达到 8dp。内页顶部另有一层渐变衬托状态栏。网页用 Canvas 模拟 Haze，源码链接指向已公开相同曲线的 0.217。',
    (el) => {
      el.innerHTML =
        B(
          '<img src="assets/lake.jpg" alt=""><canvas aria-hidden="true" width="0" height="0"></canvas>' +
            `<span class="tk-status" aria-hidden="true">12:05${icon('wifi')}<b>100</b></span>` +
            '<strong>湖边散步</strong><small>12 张照片</small>',
          'tk-photo',
          'aria-pressed="false" aria-label="湖边散步，12 张照片，切换渐变占位"',
        ) + tabs(['黑色渐变', '相册小封面', '内页大封面']);
      const cover = Q(el, '.tk-photo');
      cover.onclick = () => cover.setAttribute('aria-pressed', cover.classList.toggle('tk-blank'));
      choose(
        el,
        (i) => {
          cover.classList.toggle('tk-progressive', i !== 0);
          cover.classList.toggle('tk-expanded', i === 2);
        },
        1,
      );
      setupCoverBlur(cover);
    },
    ['视频库封面', '视频库大封面'],
  );
  add(
    'related',
    surf,
    '关联操作卡',
    'Related actions',
    'RelatedCard',
    { 内容: '标题与关联操作' },
    '点相关操作切换说明，也可以移除投影。',
    '关联入口只在卡片内展示示例结果。',
    (el) => {
      el.innerHTML =
        panel('<strong>你可能正在找</strong>' + tabs(['照片备份', '回收站']) + '<output></output>') +
        check('显示阴影', true);
      choose(el, (i) => say(el, i ? '保留最近删除的照片' : '仅在无线网络下备份'));
      Q(el, 'input').onchange = (e) => el.classList.toggle('tk-flat', !e.target.checked);
    },
  );
  add(
    'round',
    surf,
    '圆角布局与投影',
    'Rounded layouts',
    'RoundFrameLayout RoundLinearLayout',
    { 容器: '层叠 / 线性', 阴影: '可开关' },
    '切换容器和边角范围。',
    '两种容器可以独立选择圆角边缘及投影。预览用叠放和横排色片表示子视图。',
    (el) => {
      el.innerHTML =
        tabs(['层叠', '线性']) +
        panel(art()) +
        line(select('圆角范围', ['全部', '上端', '下端', '无']), check('投影', true));
      choose(el, (i) => (el.dataset.mode = i));
      el.onchange = () => {
        Q(el, '.tk-panel').style.borderRadius = ['22px', '22px 22px 0 0', '0 0 22px 22px', '0'][
          Q(el, 'select').selectedIndex
        ];
        el.classList.toggle('tk-flat', !Q(el, 'input').checked);
      };
    },
  );
  add(
    'grid',
    pop,
    '网格菜单对话框',
    'Grid menu',
    'dialog/GridMenuDialog',
    { 默认列数: '4', 显现时长: '180ms' },
    '点操作收起，再次打开。云端显示角标，私密项禁用。',
    '网格在本地背景上展示，勾选模糊可切换菜单材质。',
    (el) => {
      el.innerHTML =
        B('打开菜单', 'tk-main') +
        '<output>请选择操作</output>' +
        check('模糊', true) +
        '<div class="tk-options">' +
        grid([...symbols, 'plus', 'x'], [...destinations, '添加', '关闭']) +
        '</div>';
      const menu = Q(el, '.tk-options'),
        trigger = Q(el, '.tk-main');
      const keys = all(menu, 'button');
      keys[5].disabled = true;
      const setOpen = (open) => {
        menu.hidden = !open;
        trigger.inert = Q(el, 'input').inert = open;
        trigger.setAttribute('aria-expanded', open);
      };
      setOpen(true);
      menu.onkeydown = (e) => {
        if (e.key !== 'Escape') return;
        e.preventDefault();
        e.stopPropagation();
        keys[7].click();
      };
      keys.forEach(
        (k) =>
          (k.onclick = () => {
            setOpen(false);
            say(el, k === keys[7] ? '已关闭' : '已选择 · ' + k.textContent);
            trigger.focus({ preventScroll: true });
          }),
      );
      Q(el, 'input').onchange = (e) => menu.classList.toggle('tk-flat', !e.target.checked);
      trigger.onclick = () => {
        setOpen(true);
        keys[0].focus({ preventScroll: true });
      };
    },
  );
  add(
    'progress',
    pop,
    '三种进度弹窗',
    'Progress dialog',
    'dialog/ProgressDialog',
    { 模式: '旋转 / 水平 / 圆形' },
    '切换样式，点下一步模拟更新。',
    '水平条和圆环显示确定进度，旋转样式用于等待状态。原生动画由系统资源驱动。',
    (el) => {
      el.innerHTML =
        tabs(['旋转', '水平', '圆形']) +
        panel('<div class="tk-prog"></div>' + line('<output></output>', B('下一步', 'tk-alt')));
      let n = 40;
      const render = () => {
        el.style.setProperty('--tk-progress', n + '%');
        say(el, el.dataset.mode === '0' ? '正在处理…' : '已完成 ' + n + '%');
      };
      choose(
        el,
        (i) => {
          el.dataset.mode = i;
          Q(el, '.tk-alt').textContent = i ? '下一步' : '完成等待';
          render();
        },
        1,
      );
      Q(el, '.tk-alt').onclick = () => {
        if (el.dataset.mode === '0') {
          n = 100;
          all(el, '.tk-tabs button')[1].click();
          return;
        }
        n = (n + 20) % 120;
        render();
      };
    },
  );
  add(
    'time',
    pop,
    '起止时间对话框',
    'Time interval',
    'dialog/StartEndTimePickerDialog',
    { 返回值: '当天分钟数', 时制: '12 / 24 小时' },
    '切换开始与结束，调整时间并确认。',
    '日期时间控件由浏览器提供，原生时间格式由设备设置决定。',
    (el) => {
      el.innerHTML = panel(
        tabs(['开始', '结束']) +
          '<input type="time" aria-label="时间">' +
          line('<output></output>', B('确定', 'tk-main')),
      );
      const values = ['09:00', '17:00'],
        field = Q(el, 'input');
      let index;
      const read = () => say(el, values.join(' – '));
      choose(el, (i) => {
        index = i;
        field.value = values[i];
        read();
      });
      field.oninput = () => {
        if (field.value) values[index] = field.value;
        read();
      };
      Q(el, '.tk-main').onclick = () => say(el, '已设定 ' + values.join(' – '));
    },
  );
  add(
    'tip',
    pop,
    '锚点气泡与提示',
    'Tip and toast',
    'TipPopup Toast',
    { 模式: '锚点提示 / 短提示' },
    '点气泡操作，再点短提示。',
    '气泡带按钮并靠近入口，短提示自动消失。位置和超时为页面示意。',
    (el) => {
      el.innerHTML =
        '<div class="tk-tip">试试添加收藏' +
        B('知道了') +
        '</div><output></output>' +
        line(B('查看气泡', 'tk-alt'), B('短提示', 'tk-main'));
      const tip = Q(el, '.tk-tip');
      let timer;
      Q(tip, 'button').onclick = () => (tip.hidden = true);
      Q(el, '.tk-alt').onclick = () => {
        tip.hidden = false;
        say(el, '');
      };
      Q(el, '.tk-main').onclick = () => {
        tip.hidden = true;
        say(el, '已添加收藏');
        clearTimeout(timer);
        timer = setTimeout(() => say(el, ''), 2200);
      };
    },
  );

  add(
    'color',
    input,
    '颜色与透明度',
    'Color preference',
    'preference/ColorPickerPreference',
    { 通道: 'ARGB', 透明度: '0 – 255' },
    '打开颜色选择器并拖动透明度。',
    '预览色块与十六进制值实时更新。颜色选择器由浏览器提供，不写入设备。',
    (el) => {
      el.innerHTML = panel(
        line('<input type="color" value="#3478fa" aria-label="选择颜色">', '<output></output>') +
          range('透明度', 204, 1, 255) +
          '<div class="tk-swatch"></div>',
      );
      const [color, a] = all(el, 'input');
      el.oninput = () => {
        const alpha = Number(a.value).toString(16).padStart(2, '0');
        say(el, ('#' + alpha + color.value.slice(1)).toUpperCase());
        el.style.setProperty('--tk-swatch', color.value + alpha);
      };
      el.oninput();
    },
  );
  add(
    'radio',
    input,
    '横向图文单选',
    'Horizontal radio',
    'preference/HorizontalRadioPreference',
    { 样式: '有图 / 无图', 附加文字: '可选' },
    '切换三种排列模式，勾选图示显示或隐藏预览。',
    '标题、说明和选中状态由同一组选择值驱动。',
    (el) => {
      el.innerHTML = panel(
        '<div class="tk-radio">' +
          grid(['list', 'layout-grid', 'image'], ['列表', '网格', '封面']) +
          '</div>' +
          line(check('图示', true), '<output></output>'),
      );
      choose(el, (i) => say(el, ['一列', '三列', '大图'][i]), 1, '.tk-radio button');
      Q(el, 'input').onchange = (e) =>
        all(el, 'svg').forEach((s) => (s.style.display = e.target.checked ? '' : 'none'));
    },
  );
  add(
    'tips',
    surf,
    '偏好提示卡',
    'Tips preference',
    'preference/TipsCardPreference',
    { 内容: '标题、摘要、操作' },
    '点了解详情，或关闭卡片后恢复。',
    '操作与关闭在本卡内独立处理。',
    (el) => {
      el.innerHTML =
        panel(
          line('<strong>整理相册</strong>', I('x', '关闭提示')) +
            '<output>将相似的照片放在一起。</output>' +
            B('了解详情', 'tk-alt'),
        ) + B('恢复提示', 'tk-main', 'hidden');
      const card = Q(el, '.tk-panel'),
        [close, detail, restore] = all(el, 'button');
      close.onclick = () => {
        card.hidden = true;
        restore.hidden = false;
      };
      restore.onclick = () => {
        restore.hidden = true;
        card.hidden = false;
      };
      detail.onclick = () => {
        const on = detail.textContent === '了解详情';
        detail.textContent = on ? '收起详情' : '了解详情';
        say(el, on ? '选中照片，创建相册后添加到同一组。' : '将相似的照片放在一起。');
      };
    },
  );
  add(
    'category',
    surf,
    '偏好分组与说明',
    'Preference layout',
    'preference/DescriptionPreference InsetPreferenceCategory LayoutPreference Separator',
    { 位置: '常规 / 首项 / 小标题' },
    '切换说明位置，勾选留白查看分组间距。',
    '分组内嵌自定义图标行。小标题位置调整只在卡片内演示。',
    (el) => {
      el.innerHTML =
        line(select('说明位置', ['常规', '首项', '小标题']), check('留白', true)) +
        '<div class="tk-group">' +
        panel(line(icon('image'), '相册')) +
        '<span>为照片添加说明</span>' +
        panel(line(icon('folder'), '文件夹')) +
        '</div>';
      el.onchange = () => {
        el.dataset.mode = Q(el, 'select').value;
        el.classList.toggle('tk-tight', !Q(el, 'input').checked);
      };
      el.onchange();
    },
  );
  add(
    'carousel',
    surf,
    '操作卡与横滑卡组',
    'Action card carousel',
    'ActionCardView CarouselView',
    { 卡片圆角: '24dp', 间隔: '12dp', 按钮高: '36dp' },
    '横向滑动或用方向键浏览卡片，点打开。切换到横向卡查看独立布局。',
    '竖向卡在滚动容器中排列，横向卡单独展示。图标区域按展台缩小。',
    (el) => {
      el.innerHTML =
        line(check('横向卡'), '<output></output>') +
        '<div class="tk-rail" tabindex="0" aria-label="快捷卡片">' +
        symbols
          .slice(0, 4)
          .map((g, i) =>
            panel(
              `<i>${icon(g)}</i><div><strong>${destinations[i]}</strong><small>常用项目</small></div>${B('打开', 'tk-alt')}`,
            ),
          )
          .join('') +
        '</div>';
      const cards = all(el, '.tk-panel'),
        track = Q(el, '.tk-rail');
      all(el, 'button').forEach((key, i) => (key.onclick = () => say(el, '已打开 · ' + destinations[i])));
      Q(el, 'input').onchange = (e) => {
        track.scrollLeft = 0;
        el.classList.toggle('tk-horizontal', e.target.checked);
        cards.slice(1).forEach((c) => (c.hidden = e.target.checked));
      };
      track.onkeydown = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          track.scrollBy({
            left: e.key === 'ArrowRight' ? 144 : -144,
            behavior: reducedMotion.matches ? 'instant' : 'smooth',
          });
        }
      };
    },
  );
  add(
    'shortcuts',
    surf,
    '双列快捷网格',
    'Shortcut grid',
    'ShortcutGridView',
    { 最多: '6 项', 列数: '2', 图标底座: '50dp', 卡片圆角: '26dp' },
    '点击常用入口，观察当前选择。',
    '三行两列，图标区和行高在网页中等比缩小。',
    (el) => {
      el.innerHTML = panel(grid(symbols)) + '<output></output>';
      choose(el, (i) => say(el, '当前 · ' + destinations[i]), 0, 'button');
    },
  );
  add(
    'palette',
    surf,
    '系统与自选配色',
    'Palette roles',
    'OneUIPalette MaterialColorSettings',
    { 系统配色: '默认开启', 角色: '8 种', 浅色背景: '#F6F6F6', 深色表面: '#171717' },
    '调整自选色，再切换系统配色，看哪些区域保留原值。',
    '深浅主题各自设定颜色角色。这里用图鉴强调色代替系统色，仅演示主色覆盖，保留图片原色。',
    (el) => {
      el.innerHTML = panel(
        line(face(), '<strong>照片同步</strong>') +
          line(check('系统配色', true), '<input type="color" value="#ad4b88" aria-label="自定义主色">') +
          '<output></output>',
      );
      const [sys, c] = all(el, 'input');
      el.oninput = () => {
        el.style.setProperty('--tk-tint', sys.checked ? 'var(--accent)' : c.value);
        say(el, sys.checked ? '跟随图鉴强调色' : '自选 · ' + c.value.toUpperCase());
      };
      el.oninput();
    },
  );
  return items;
})();
