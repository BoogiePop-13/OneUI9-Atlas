// Flutter one_design_ui: public parts A–M, frozen at the revision in libraries.js.
const flutterMore = (() => {
  const list = [];
  const nav = 'navigation',
    ctrl = 'controls',
    input = 'input',
    surface = 'surfaces',
    overlay = 'overlay',
    motion = 'motion';
  function add(part, symbol, name, category, params, hint, note, mount, id = part) {
    list.push({
      id: 'flutter-' + id.replaceAll('_', '-'),
      file: 'packages/one_design_ui/lib/src/parts/' + part + '.dart',
      symbol,
      name,
      category,
      params,
      try: hint,
      note: 'Flutter 社区实现。' + note,
      en: symbol
        .split(' / ')[0]
        .replace(/^One/, '')
        .replace(/([a-z])([A-Z])/g, '$1 $2'),
      mount(el) {
        mount(el);
        for (const range of all(el, 'input[type="range"]')) {
          const pct =
            (range.valueAsNumber - Number(range.min)) / (Number(range.max || 100) - Number(range.min));
          range.style.setProperty('--value', pct * 100 + '%');
        }
      },
    });
  }
  const one = (el, s) => el.querySelector(s);
  const all = (el, s) => Array.from(el.querySelectorAll(s));
  const btn = (text, cls = '', label = '') =>
    `<button type="button" class="fl-b ${cls}" ${label ? 'aria-label="' + label + '"' : ''}>${text}</button>`;
  const key = (sym, l) => btn(icon(sym), 'fl-key', l);
  const label = (t = '') => `<output>${t}</output>`;
  const panel = (...children) => `<div class="fl-box">${children.join('')}</div>`;
  const run = (el, fn, selector = 'button') => {
    const keys = all(el, selector);
    keys.forEach((b, i) => (b.onclick = () => fn(i, b, keys)));
    return keys;
  };
  const selected = (keys, i) => keys.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  const check = (b, on) => b.setAttribute('aria-checked', on);
  const iconLabel = (sym, t) => icon(sym) + '<span>' + t + '</span>';
  const write = (el, t) => (one(el, 'output').textContent = t);
  const row = (t, end = '', c = '') => btn(`<span>${t}</span>${end}`, 'fl-row ' + c);
  const clamp = (x, l = 0, h = 1) => Math.min(h, Math.max(l, x));
  const pop = (
    el,
    frames = [
      { opacity: 0.2, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ],
    ms = 220,
  ) => {
    if (!reducedMotion.matches) el.animate(frames, { duration: ms, easing: 'cubic-bezier(.22,.25,0,1)' });
  };
  const tabs = (el, names, on, start = 0, style = '') => {
    const strip = document.createElement('div');
    strip.className = 'fl-tabs ' + style;
    strip.setAttribute('role', 'group');
    strip.setAttribute('aria-label', '切换示例状态');
    strip.innerHTML = names.map((n) => btn(n)).join('');
    el.append(strip);
    const keys = run(strip, pick);
    function pick(n) {
      selected(keys, n);
      on(n);
    }
    pick(start);
    return pick;
  };
  const choices = ['人像', '风景', '夜景'];
  const album = ['旅行', '相机', '收藏'];
  const avatars = '<i>江</i><i>苏</i><i>林</i>';
  const lake = '<div class="fl-lake"></div>';
  const end = icon('chevron-right');
  const keyboard = (el, action) =>
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && action()) {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  const reveal = (a, b, on) => {
    a.hidden = on;
    b.hidden = !on;
    pop(on ? b : a);
  };
  function collapsibles(el, single) {
    const names = single ? ['相册信息'] : ['资源位置', '文件格式', '可用空间'];
    const desc = single ? ['32 张照片，更新于今天'] : ['内部存储 / 相机', '照片与短片', '剩余 4.2 GB'];
    el.innerHTML = panel(
      ...names.map((n, i) => row(n, end) + `<div hidden class="fl-detail">${desc[i]}</div>`),
    );
    const keys = run(el, (i, b) => {
      const expand = b.nextElementSibling.hidden;
      if (single || !multiple) keys.forEach((k) => toggle(k, false));
      toggle(b, expand);
    });
    function toggle(k, on) {
      k.setAttribute('aria-expanded', on);
      k.nextElementSibling.hidden = !on;
      if (on) pop(k.nextElementSibling);
    }
    let multiple = true;
    keys.forEach((k, i) => toggle(k, i === 0));
    tabs(el, single ? ['普通行', '章节'] : ['可多开', '互斥'], (i) => {
      if (single) {
        el.classList.toggle('fl-section', !!i);
        toggle(keys[0], !!i);
      } else {
        multiple = !i;
        keys.forEach((k, j) => toggle(k, j === 0));
      }
    });
  }
  add(
    'accordion',
    'OneAccordion',
    '组合折叠行',
    input,
    { 默认多开: '开启', 默认可收起: '开启' },
    '切换互斥或多开，再展开两行。',
    '有边框的分组以细线隔开各项。预览默认展开首行。',
    (el) => collapsibles(el, false),
  );
  add(
    'action_sheet',
    'OneActionSheet / OneSheetAction',
    '操作列表与取消键',
    overlay,
    { 危险操作: '独立标志', 取消: '独立按钮' },
    '选择一个操作，或取消后重新打开。',
    '底部选项保留破坏性操作的颜色标记。所有操作只更新示例文本。',
    (el) => {
      el.innerHTML = `<div class="fl-sheet">${panel(row('存入相册'), row('分享副本'), row('删除副本', '', 'fl-danger'))}${btn('取消', 'fl-wide')}</div>${btn('打开操作菜单', 'fl-accent')}`;
      const pane = el.firstChild,
        open = el.lastChild;
      open.hidden = true;
      function show(on) {
        reveal(open, pane, on);
        (on ? one(pane, 'button') : open).focus({ preventScroll: true });
      }
      run(pane, (i, b) => {
        open.textContent = b.textContent + ' · 再次打开';
        show(false);
      });
      open.onclick = () => show(true);
      keyboard(el, () => {
        if (!pane.hidden) {
          show(false);
          return true;
        }
      });
    },
  );
  add(
    'animated_rows',
    'OneAnimatedRows',
    '行插入与移除',
    motion,
    { 行间距默认: '0', 演示上限: '3 行' },
    '点加号插入新记录，点任意一行移除。',
    '以记录编号识别各行，变动后只移动已有条目。',
    (el) => {
      el.innerHTML = panel() + btn(iconLabel('plus', '添加记录'));
      const box = el.firstChild;
      let n = 0;
      function update(remove) {
        const before = all(box, 'button').map((k) => [k, k.getBoundingClientRect().top]);
        if (remove) remove.remove();
        else {
          box.insertAdjacentHTML('afterbegin', row('备忘录 ' + ++n, icon('x')));
          const b = box.firstChild;
          b.onclick = () => update(b);
          pop(b);
        }
        el.lastChild.disabled = box.children.length >= 3;
        box.hidden = !box.children.length;
        before.forEach(([k, y]) => {
          if (k.isConnected)
            pop(k, [
              { transform: 'translateY(' + (y - k.getBoundingClientRect().top) + 'px)' },
              { transform: 'translateY(0)' },
            ]);
        });
      }
      el.lastChild.onclick = () => update();
      update();
      update();
    },
  );
  add(
    'app_bar',
    'OneAppBar / OneSliverAppBar',
    '滚动吸附应用栏',
    nav,
    { 宽屏断点: '760', 静置等待: '130ms', 吸附时长: '280ms', 小标题淡入段: '62%–92%' },
    '滚动列表，或切换到收起、展开和固定栏。',
    '滚动停在一半以内回到起点，超过一半收起，继续上滚小标题上移淡出。示例省略系统栏。',
    (el) => {
      el.innerHTML = `<div class="fl-head" tabindex="0" aria-label="相册列表"><div>我的相册</div><strong>${icon('chevron-left')}<b>我的相册</b>${icon('search')}</strong>${[...album, ...choices].map((x) => `<span>${x}</span>`).join('')}</div>`;
      const box = el.firstChild,
        small = one(box, 'b');
      let fixed = false,
        timer,
        anim;
      function draw() {
        const t = box.scrollTop;
        small.style.opacity = fixed ? 1 : clamp(Math.min((t / 80 - 0.62) / 0.3, 1 - (t - 84) / 34));
        small.style.translate = '0 ' + -0.6 * clamp(t - 80, 0, 40) + 'px';
        box.firstChild.style.opacity = 1 - clamp(t / 60);
      }
      function move(to) {
        cancelAnimationFrame(anim);
        clearTimeout(timer);
        if (reducedMotion.matches) {
          box.scrollTop = to;
          draw();
          return;
        }
        const t = performance.now(),
          from = box.scrollTop;
        function tick(now) {
          if (!el.isConnected) return;
          const p = clamp((now - t) / 280);
          box.scrollTop = from + (to - from) * (1 - (1 - p) ** 3);
          anim = p < 1 ? requestAnimationFrame(tick) : 0;
          draw();
        }
        anim = requestAnimationFrame(tick);
      }
      box.onscroll = () => {
        draw();
        clearTimeout(timer);
        if (!fixed && !anim && box.scrollTop > 0 && box.scrollTop < 80)
          timer = setTimeout(() => move(box.scrollTop < 40 ? 0 : 80), 130);
      };
      box.onpointerdown = box.onwheel = () => {
        cancelAnimationFrame(anim);
        anim = 0;
      };
      tabs(el, ['展开', '收起', '固定'], (i) => {
        fixed = i === 2;
        box.firstChild.hidden = fixed;
        move(i === 1 ? 80 : 0);
        draw();
      });
    },
  );
  add(
    'arriving_text',
    'OneArrivingText',
    '字幕逐句抵达',
    motion,
    { 清晰过渡: '420ms', 内容: '纯文本 / 富文本' },
    '点继续追加下一句，或点重播。',
    '已显示的部分保持不动，只淡入新片段。浏览器模拟富文本字幕。',
    (el) => {
      const parts = ['清晨的', '湖面', '泛起', '涟漪。'];
      let i = 0;
      el.innerHTML = panel('<strong class="fl-caption"></strong>') + btn('继续');
      const dest = one(el, 'strong');
      function addText() {
        if (i === parts.length) {
          dest.textContent = '';
          i = 0;
        }
        dest.insertAdjacentHTML('beforeend', '<span>' + parts[i++] + '</span>');
        pop(
          dest.lastChild,
          [
            { opacity: 0, filter: 'blur(9px)' },
            { opacity: 1, filter: 'blur(0)' },
          ],
          420,
        );
        el.lastChild.textContent = i === parts.length ? '重播' : '继续';
      }
      el.lastChild.onclick = addText;
      addText();
    },
  );
  add(
    'avatar_group',
    'OneAvatarGroup',
    '重叠成员头像',
    surface,
    { 默认直径: '36', 留边: '1' },
    '切换人数，观察剩余人数如何合并。',
    '三个头像后以数字汇总其他成员，重叠边缘用背景色隔开。',
    (el) => {
      el.innerHTML = '<div class="fl-people"></div>' + label();
      tabs(
        el,
        ['2 人', '3 人', '8 人'],
        (n) => {
          el.firstChild.innerHTML = avatars + (n === 2 ? '<i>+5</i>' : '');
          if (!n) el.firstChild.lastChild.remove();
          write(el, [2, 3, 8][n] + ' 位成员');
        },
        2,
      );
    },
  );
  add(
    'badge',
    'OneBadge',
    '圆点与计数标签',
    ctrl,
    { 点直径: '6', 数字最小尺寸: '18 × 18' },
    '更换角标，点铃铛清空。',
    '角标可独立展示，也可放在子项一角。强调色表示新内容。',
    (el) => {
      el.innerHTML = btn(icon('bell') + '<i></i>', 'fl-badge', '清空提醒');
      const tag = one(el, 'i');
      el.firstChild.onclick = () => (tag.hidden = true);
      tabs(
        el,
        ['圆点', '计数', '新内容'],
        (i) => {
          tag.hidden = false;
          tag.textContent = ['', '12', '新'][i];
          tag.classList.toggle('fl-new', i === 2);
        },
        1,
      );
    },
  );
  add(
    'banner',
    'OneBanner',
    '常驻消息横幅',
    surface,
    { 关闭入口: '可选', 操作: '多个' },
    '点修复或关闭，再恢复横幅。',
    '消息在用户处理前保持常驻，操作结果仅作用于预览。',
    (el) => {
      el.innerHTML =
        panel(
          `<div class="fl-flex"><b>同步已暂停</b>${key('x', '关闭横幅')}</div><small>设备存储空间不足</small>`,
          btn('释放空间', 'fl-soft'),
        ) + btn('恢复横幅');
      const p = el.firstChild,
        r = el.lastChild;
      r.hidden = true;
      r.onclick = () => reveal(r, p, true);
      run(p, (i) => {
        r.textContent = i ? '已清理 · 重置' : '重新显示';
        reveal(r, p, false);
      });
    },
  );
  add(
    'board',
    'OneBoard',
    '跨列任务看板',
    input,
    { 列宽默认: '256', 列内距: '6', 圆角: '20' },
    '拖动卡片交换列，点卡片或按回车也能移动。',
    '缩略图以两列演示跨列操作，保留键盘可用的移动按钮，省略原生拖动占位。',
    (el) => {
      el.innerHTML = `<div class="fl-board"><section>待办${btn('选照片') + btn('写说明')}</section><section>完成${btn('建相册')}</section></div>`;
      const cols = all(el, 'section');
      let active;
      function move(k, target) {
        if (k && k.parentElement !== target) {
          target.append(k);
          pop(k);
          k.focus({ preventScroll: true });
        }
      }
      all(el, 'button').forEach((k) => {
        k.draggable = true;
        k.onclick = () => move(k, k.parentElement === cols[0] ? cols[1] : cols[0]);
        k.ondragstart = (e) => {
          active = k;
          e.dataTransfer.setData('text/plain', k.textContent);
        };
        k.ondragend = () => (active = null);
      });
      cols.forEach((c) => {
        c.ondragover = (e) => e.preventDefault();
        c.ondrop = (e) => {
          e.preventDefault();
          move(active, c);
        };
      });
    },
  );
  add(
    'breadcrumb',
    'OneBreadcrumb / OneCrumb',
    '路径导航',
    nav,
    { 当前页: '末项' },
    '选上级目录缩短路径，点打开继续。',
    '每段路径独立响应，最后一段表示当前位置。',
    (el) => {
      const names = ['文件', '相机', '今年'];
      el.innerHTML = panel('<div class="fl-crumb"></div>') + btn('打开');
      const box = one(el, '.fl-crumb');
      function draw(i) {
        box.innerHTML = names
          .slice(0, i + 1)
          .map((x) => btn(x))
          .join(end);
        run(box, draw);
        box.lastChild.disabled = true;
        el.lastChild.textContent = i === 2 ? '回到文件' : '打开' + names[i + 1];
        el.lastChild.onclick = () => draw((i + 1) % 3);
      }
      draw(2);
    },
  );
  add(
    'button',
    'OneButton / OneIconButton / OneFootButtons',
    '三档胶囊按钮',
    ctrl,
    { 基础高度: '32 / 40 / 53', 加载循环: '1060ms' },
    '切换尺寸，点主按钮查看加载态，点图标切换主色与中性。',
    '大尺寸组合按页面底部的操作顺序排列，文字按钮放在主要操作前。',
    (el) => {
      el.innerHTML =
        `<div class="fl-buttons">${key('palette', '切换主色与中性') + btn('取消', 'fl-text') + btn('保存', 'fl-accent')}</div>` +
        label('主要操作');
      const [tone, cancel, save] = all(el, 'button');
      let timer;
      function clear(msg) {
        clearTimeout(timer);
        save.textContent = '保存';
        save.disabled = false;
        write(el, msg);
      }
      tone.onclick = () => write(el, save.classList.toggle('fl-accent') ? '主要操作' : '中性操作');
      save.onclick = () => {
        save.disabled = true;
        save.innerHTML = '<i></i>';
        write(el, '正在保存');
        timer = setTimeout(() => clear('已保存'), 1200);
      };
      cancel.onclick = () => clear('已取消');
      tabs(
        el,
        ['小', '中', '页脚'],
        (i) => {
          el.firstChild.style.setProperty('--fl-button-h', [32, 40, 53][i] + 'px');
          tone.hidden = i === 2;
        },
        1,
      );
    },
  );
  function dates(el, mode) {
    const range = mode === 'range';
    el.innerHTML = `<div class="fl-calendar"></div>${label()}`;
    const box = el.firstChild;
    let start = 10,
      finish = 14,
      picking = false;
    box.innerHTML = Array.from({ length: 21 }, (_, i) => btn(i + 1)).join('');
    const keys = run(box, (i) => {
      if (range && picking) {
        finish = Math.max(start, i + 1);
        start = Math.min(start, i + 1);
        picking = false;
      } else {
        start = i + 1;
        finish = start;
        picking = true;
      }
      paint();
    });
    function paint() {
      keys.forEach((b, i) =>
        b.setAttribute('aria-pressed', i + 1 >= start && i + 1 <= (range ? finish : start)),
      );
      write(el, '6 月 ' + start + (range ? ' 至 ' + finish : '') + ' 日');
    }
    paint();
  }
  add(
    'calendar',
    'OneCalendar / OneDateRange',
    '日历单日与区间',
    input,
    { 月份默认: '1', 月份间距: '24' },
    '选择某天或在区间模式依次选择起止日期。',
    '预览截取六月的前三周，区间包含首尾两天。',
    (el) => {
      const body = document.createElement('div');
      body.className = 'fl-days';
      el.append(body);
      tabs(el, ['单日', '区间'], (i) => dates(body, i ? 'range' : 'day'));
    },
  );
  add(
    'card',
    'OneCard',
    '可按压内容卡',
    surface,
    { 反馈: '可选按压' },
    '点卡片切换收藏。',
    '卡片作为单个热区，在浅深色模式切换底色。',
    (el) => {
      el.innerHTML = btn(lake + '<strong>清晨的湖面</strong>' + icon('heart'), 'fl-photo');
      const b = el.firstChild;
      b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      b.setAttribute('aria-pressed', false);
    },
  );
  add(
    'carousel',
    'OneCarousel / OneCarouselController',
    '图片轮播控制器',
    nav,
    { 初始页: '0', 默认循环: '关闭', 视口比例: '1' },
    '点击箭头或横向轻扫，切换是否循环。',
    '缩略图使用同一风景的不同取景，首尾页禁用越界按钮。',
    (el) => {
      el.innerHTML = `<div class="fl-carousel">${key('chevron-left', '上一张') + lake + key('chevron-right', '下一张')}</div>${label()}`;
      let current = 0,
        loop = false,
        x;
      const [prev, next] = all(el, 'button'),
        img = one(el, '.fl-lake');
      function draw(i) {
        current = loop ? (i + 3) % 3 : clamp(i, 0, 2);
        prev.disabled = !loop && !current;
        next.disabled = !loop && current === 2;
        img.style.backgroundPosition = current * 50 + '% center';
        write(el, current + 1 + ' / 3');
      }
      prev.onclick = () => draw(current - 1);
      next.onclick = () => draw(current + 1);
      img.onpointerdown = (e) => {
        img.setPointerCapture(e.pointerId);
        x = e.clientX;
      };
      img.onpointerup = (e) => {
        if (Math.abs(e.clientX - x) > 15) draw(current + (e.clientX > x ? -1 : 1));
      };
      tabs(el, ['首尾停止', '循环'], (i) => {
        loop = !!i;
        draw(current);
      });
    },
  );
  add(
    'charts',
    'OneLineChart / OneAreaChart / OneBarChart / OneScatterChart',
    '四种数据图表',
    surface,
    { 图形: '折线、面积、柱、散点', 默认横轴: '线性' },
    '切换图形，点图中任一列查看读数。',
    '同一组示例数据映射到不同图形。省略原生坐标轴格式化与多序列选择。',
    (el) => {
      const vs = [35, 58, 42, 76, 65, 89, 78];
      const path = vs.map((v, i) => i * 2 + 1 + ',' + (100 - v)).join(' ');
      el.innerHTML =
        label('本周步数') +
        `<div class="fl-chart">
 <svg viewBox="0 0 14 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="1,100 ${path} 13,100" fill="currentColor" fill-opacity=".16"/><polyline points="${path}" stroke="currentColor" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
 ${vs.map((v, i) => btn('<i style="--fl-n:' + v + '%"></i>', '', '第 ' + (i + 1) + ' 天')).join('')}</div>`;
      const box = one(el, '.fl-chart');
      run(box, (i, b, keys) => {
        selected(keys, i);
        write(el, '第 ' + (i + 1) + ' 天 · ' + vs[i] * 100 + ' 步');
      });
      tabs(el, ['折线', '面积', '柱状', '散点'], (i) => (box.dataset.graph = i));
    },
  );
  add(
    'chat_bubble',
    'OneChatBubble',
    '会话气泡与重试',
    surface,
    { 发件人: '消息末端', 失败: '允许重试' },
    '模拟发送、已读和失败，再点气泡重试。',
    '发送中的气泡颜色更淡，失败消息在原位置提供重试。',
    (el) => {
      el.innerHTML = `<div class="fl-chat"><span>照片收到了吗？</span>${btn('已经收到！', 'fl-accent')}</div>${label()}`;
      const b = one(el, 'button');
      let timer;
      const pick = tabs(
        el,
        ['发送中', '已读', '失败'],
        (i) => {
          clearTimeout(timer);
          b.disabled = i !== 2;
          b.style.opacity = i === 0 ? 0.6 : 1;
          b.textContent = i === 2 ? '发送失败 · 重试' : '已经收到！';
          write(el, ['正在发送', '已读', '未送达'][i]);
        },
        2,
      );
      b.onclick = () => {
        pick(0);
        timer = setTimeout(() => pick(1), 850);
      };
    },
  );

  function toggles(el, names, radio = false, required = false) {
    el.innerHTML = panel(...names.map((n) => row(n, '<i></i>', radio ? 'fl-radio' : 'fl-check'))) + label();
    const values = new Set();
    const keys = run(el, (i) => {
      if (radio) values.clear();
      if (values.has(i)) values.delete(i);
      else values.add(i);
      render();
    });
    function render() {
      keys.forEach((b, i) => check(b, values.has(i)));
      write(
        el,
        values.size ? Array.from(values, (i) => names[i]).join('、') : required ? '请至少选择一项' : '尚未选择',
      );
    }
    keys.forEach((k) => k.setAttribute('role', radio ? 'radio' : 'checkbox'));
    if (radio) el.firstChild.setAttribute('role', 'radiogroup');
    render();
  }
  add(
    'checkbox_group',
    'OneCheckboxGroup',
    '必填多选组',
    input,
    { 默认方向: '纵向', 默认必填: '否' },
    '选择项目后再次清空。',
    '示例打开必填校验，错误信息集中放在组底部。',
    (el) => toggles(el, choices, false, true),
  );
  add(
    'chip',
    'OneChip',
    '带描边的小标签',
    ctrl,
    { 默认选中: '否' },
    '点一个或多个分类，再取消。',
    '浅色强调底与细描边共同标记选中状态。',
    (el) => {
      el.innerHTML = '<div class="fl-chip">' + choices.map((n) => btn(n)).join('') + '</div>' + label('未筛选');
      run(el, (i, b) => {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        write(
          el,
          all(el, 'button[aria-pressed=true]')
            .map((k) => k.textContent)
            .join('、') || '未筛选',
        );
      }).forEach((k) => k.setAttribute('aria-pressed', false));
    },
  );
  add(
    'choices',
    'OneCheckbox / OneRadioGroup / OneRadio',
    '选择框与单选组',
    ctrl,
    { 复选维度: '二态 / 三态', 单选: '互斥' },
    '在复选和单选之间切换。三态模式可再次点击切换中间态。',
    '三态包含空白、对勾和横线。',
    (el) => {
      el.innerHTML = '<div class="fl-choice"></div>';
      const body = el.firstChild;
      tabs(el, ['复选', '三态', '单选'], (i) => {
        toggles(body, album.slice(0, 2), i === 2);
        if (i === 1)
          all(body, 'button').forEach(
            (b) =>
              (b.onclick = () => {
                const states = ['false', 'true', 'mixed'];
                const idx = (states.indexOf(b.getAttribute('aria-checked')) + 1) % 3;
                check(b, states[idx]);
                write(body, ['未选择', '已选择', '部分选择'][idx]);
              }),
          );
      });
    },
  );
  add(
    'choices',
    'OneSwitch',
    '可拖动短轨开关',
    ctrl,
    { 轨道: '32 × 20', 滑块行程: '12', 左内距: '2', 释放最小比例: '78%' },
    '点文字或横向拖动开关。',
    '拖动时滑块保持原尺寸，过半松手切换。释放过渡按源代码的收缩比例近似，仅滑块动。',
    (el) => {
      el.innerHTML = panel(row('自动备份', '<i><b></b></i>', 'fl-switch'));
      const b = one(el, 'button'),
        track = one(el, 'i'),
        knob = one(el, 'b');
      let current = false,
        x,
        value,
        drag = false;
      b.setAttribute('role', 'switch');
      check(b, false);
      function change(v) {
        const changed = v !== current;
        current = v;
        check(b, v);
        knob.style.left = 2 + 12 * Number(v) + 'px';
        if (changed) pop(knob, [{ scale: 1 }, { scale: 0.78 }, { scale: 1 }], 240);
      }
      b.onclick = (e) => {
        if (!drag || !e.detail) change(!current);
        drag = false;
      };
      track.onpointerdown = (e) => {
        drag = false;
        x = e.clientX;
        track.setPointerCapture(e.pointerId);
      };
      track.onpointermove = (e) => {
        if (x == null || (Math.abs(e.clientX - x) < 2 && !drag)) return;
        drag = true;
        value = clamp(+current + (e.clientX - x) / 12);
        knob.style.transition = 'none';
        knob.style.left = 2 + 12 * value + 'px';
      };
      track.onlostpointercapture = () => {
        x = null;
        knob.style.transition = '';
        if (drag) change(value >= 0.5);
      };
    },
    'switch',
  );
  add(
    'code_block',
    'OneCodeBlock / OneCodeLine',
    '带差异的代码块',
    surface,
    { 默认行号: '关闭', 可复制: '默认开启' },
    '切换差异与行号，复制示例。',
    '标注增删行，复制不含行号。',
    (el) => {
      el.innerHTML = panel('<pre></pre>', btn('复制'));
      const p = one(el, 'pre');
      one(el, 'button').onclick = () => copyValue('final width = 32;\nfinal height = 20;');
      tabs(
        el,
        ['原文', '行号', '差异'],
        (i) => {
          p.innerHTML =
            (i === 2
              ? '<s>− final width = 36;</s><br><em>+ final width = 32;</em>'
              : (i ? '1  ' : '') + 'final width = 32;') +
            '<br>' +
            (i === 1 ? '2  ' : '') +
            'final height = 20;';
        },
        2,
      );
    },
  );
  add(
    'color_picker',
    'OneColorPicker',
    '色相与明度面板',
    input,
    { 透明通道: '默认隐藏' },
    '拖动色板选择颜色，再调节色相与透明度。',
    '示例启用了透明度，以 HSV 色面近似色彩选择。',
    (el) => {
      el.innerHTML = `<button type="button" aria-label="色板，方向键微调" class="fl-sv no-recoil"><i></i></button><input type="range" aria-label="色相" min="0" max="360" value="213"><input type="range" aria-label="不透明度" value="100">${label()}`;
      let s = 0.76,
        v = 0.88;
      const box = el.firstChild,
        [h, a] = all(el, 'input');
      function paint() {
        const l = v * (1 - s / 2);
        box.style.backgroundColor = 'hsl(' + h.value + ' 100% 50%)';
        box.firstChild.style.left = s * 100 + '%';
        box.firstChild.style.top = 100 - v * 100 + '%';
        const color =
          'hsla(' +
          h.value +
          ',' +
          Math.round(((v - l) / (Math.min(l, 1 - l) || 1)) * 100) +
          '%,' +
          Math.round(l * 100) +
          '%,' +
          a.value / 100 +
          ')';
        write(el, color);
        el.lastChild.style.borderLeft = '20px solid ' + color;
      }
      function locate(e) {
        const r = box.getBoundingClientRect();
        s = clamp((e.clientX - r.left) / r.width);
        v = clamp(1 - (e.clientY - r.top) / r.height);
        paint();
      }
      box.onpointerdown = (e) => {
        box.setPointerCapture(e.pointerId);
        locate(e);
      };
      box.onpointermove = (e) => {
        if (box.hasPointerCapture(e.pointerId)) locate(e);
      };
      box.onkeydown = (e) => {
        if (e.key.startsWith('Arrow')) {
          e.preventDefault();
          s = clamp(s + (e.key === 'ArrowLeft' ? -0.04 : e.key === 'ArrowRight' ? 0.04 : 0));
          v = clamp(v + (e.key === 'ArrowDown' ? -0.04 : e.key === 'ArrowUp' ? 0.04 : 0));
          paint();
        }
      };
      h.oninput = a.oninput = paint;
      paint();
    },
  );
  function suggest(el, type) {
    const options =
      type === 0
        ? ['南京', '北京', '上海']
        : type === 1
          ? ['新建相册', '查看相册', '更改名称']
          : ['@林夏', '@江南', '/帮助'];
    el.innerHTML =
      panel(
        `<input type="text" placeholder="${['筛选城市', '搜索命令', '输入 @ 或 /'][type]}" aria-label="筛选建议"><div class="fl-results"></div>`,
      ) + label('选择建议或按回车');
    const field = one(el, 'input'),
      box = one(el, '.fl-results');
    let idx = 0;
    function show() {
      const text = field.value;
      const term = type === 2 ? (text.match(/[@/][^\s]*$/)?.[0] ?? '') : text;
      const items = options.filter((t) => t.includes(term));
      box.innerHTML = items.length ? items.map((v) => row(v, end)).join('') : '<small>未找到匹配项</small>';
      const keys = run(box, (i, b) => {
        field.value =
          type === 2 ? text.slice(0, text.length - term.length) + b.textContent + ' ' : b.textContent;
        write(el, type === 1 ? '已执行示例命令' : '已选择 ' + b.textContent);
        box.hidden = true;
      });
      idx = 0;
      selected(keys, idx);
      box.hidden = false;
      field.onkeydown = (e) => {
        if (!keys.length || box.hidden) return;
        if (e.key === 'Enter') keys[idx].click();
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + keys.length) % keys.length;
          selected(keys, idx);
        }
      };
    }
    field.oninput = field.onfocus = show;
    keyboard(el, () => {
      if (!box.hidden) {
        box.hidden = true;
        return true;
      }
    });
    show();
  }
  add(
    'combobox',
    'OneCombobox',
    '可筛选组合框',
    input,
    { 强制匹配: '默认关闭' },
    '输入“京”，再选择。',
    '允许输入与筛选，用方向键和回车确认选项。',
    (el) => suggest(el, 0),
  );
  add(
    'command_palette',
    'OneCommandPalette / OneCommand',
    '命令选择面板',
    overlay,
    { 命令: '可含关键词' },
    '输入“相册”，用方向键选择后按回车。',
    '命令仅在面板内反馈，未注册系统快捷键。',
    (el) => suggest(el, 1),
  );
  add(
    'confirm',
    'OneSlideToConfirm / OneHoldToConfirm',
    '滑动与长按确认',
    ctrl,
    { 滑轨高度: '56', 按住默认: '1100ms' },
    '滑到终点或按住按钮，提前松开取消。',
    '支持键盘。滑块可用 End 键，按住可用空格。',
    (el) => {
      el.innerHTML =
        '<div class="fl-confirm"><input type="range" value="0" aria-label="滑到终点确认">' +
        btn('按住确认', 'fl-accent no-recoil') +
        '</div>' +
        label('滑到右侧确认');
      const b = one(el, 'button'),
        range = one(el, 'input');
      let timer, done;
      function reset() {
        clearTimeout(timer);
        done = false;
        b.classList.remove('fl-holding');
        range.value = 0;
        range.style.setProperty('--value', '0%');
        write(el, b.hidden ? '滑到右侧确认' : '按住 1.1 秒');
      }
      function finish() {
        done = true;
        write(el, '已确认 · 可再次尝试');
      }
      function start() {
        reset();
        b.classList.add('fl-holding');
        timer = setTimeout(finish, 1100);
      }
      function stop() {
        if (!done) reset();
        b.classList.remove('fl-holding');
      }
      b.onpointerdown = (e) => {
        b.setPointerCapture(e.pointerId);
        start();
      };
      b.onlostpointercapture = b.onblur = stop;
      b.onkeydown = (e) => {
        if (['Enter', ' '].includes(e.key) && !e.repeat) start();
      };
      b.onkeyup = stop;
      range.oninput = () => {
        write(el, range.value + '%');
      };
      range.onchange = () => (range.value === '100' ? finish() : reset());
      tabs(el, ['滑动', '按住'], (i) => {
        b.hidden = !i;
        range.hidden = !!i;
        reset();
      });
    },
  );
  add(
    'counter',
    'OneCounter',
    '变化数字',
    motion,
    { 内容: '数值过渡' },
    '增减数量，连续点按改变目标。',
    '用短动画表达数值变化，进位按示例内容处理。',
    (el) => {
      let n = 98;
      el.innerHTML =
        '<div class="fl-count">' + key('chevron-left', '减少') + '<b>98</b>' + key('plus', '增加') + '</div>';
      run(el, (i) => {
        const b = one(el, 'b');
        b.textContent = n = Math.max(0, n + (i ? 1 : -1));
        pop(b, [
          { translate: '0 ' + (i ? 12 : -12) + 'px', opacity: 0.3 },
          { translate: '0 0', opacity: 1 },
        ]);
      });
    },
  );
  add(
    'data_table',
    'OneDataTable / OneDataColumn',
    '可排序数据表',
    input,
    { 可选择: '默认开启', 选择列: '40' },
    '点大小排序，再选中一行。',
    '排序后按记录身份保留选择状态。',
    (el) => {
      const items = [
        ['相机', 52],
        ['人像', 16],
        ['旅行', 38],
      ];
      let asc = false;
      const active = new Set();
      el.innerHTML = panel(row('相册', '大小 ' + icon('arrow-down-up')), '<div></div>');
      const box = one(el, '.fl-box div');
      function show() {
        box.innerHTML = items.map(([n, x]) => row(n, x + ' MB')).join('');
        run(box, (i, b) => {
          const k = items[i][0];
          if (active.has(k)) active.delete(k);
          else active.add(k);
          b.setAttribute('aria-pressed', active.has(k));
        }).forEach((b, i) => b.setAttribute('aria-pressed', active.has(items[i][0])));
      }
      one(el, 'button').onclick = () => {
        asc = !asc;
        items.sort((a, b) => (asc ? 1 : -1) * (a[1] - b[1]));
        show();
      };
      show();
    },
  );
  function dateFields(el, field) {
    const kinds = field ? ['日期', '时间', '含秒'] : ['日期', '区间', '日期时间'];
    el.innerHTML = panel('<div class="fl-date"></div>') + label();
    const holder = one(el, '.fl-date');
    tabs(el, kinds, (i) => {
      const types = field
        ? [['date'], ['time'], ['time']][i]
        : [['date'], ['date', 'date'], ['datetime-local']][i];
      holder.innerHTML = types
        .map(
          (type, j) =>
            `<input aria-label="${kinds[i] + (types.length > 1 ? (j ? '结束' : '开始') : '')}" type="${type}" step="${field && i === 2 ? 1 : type === 'date' ? 1 : 60}" value="${type === 'date' ? '2026-06-' + (j ? '16' : '12') : type === 'time' ? '09:25' : '2026-06-12T09:25'}">`,
        )
        .join('');
      const keys = all(holder, 'input');
      function show() {
        const vals = keys.map((k) => k.value);
        write(
          el,
          vals.some((v) => !v)
            ? '请选择时间'
            : vals[0] > vals[1] && vals.length > 1
              ? '结束不能早于开始'
              : vals.join(' 至 '),
        );
      }
      keys.forEach((k) => (k.oninput = show));
      show();
    });
  }
  add(
    'date_field',
    'OneDateField / OneTimeField',
    '日期与时间输入',
    input,
    { 显示秒: '默认关闭' },
    '切换日期、时间和秒，修改对应数值。',
    '字段分段与本地化交给浏览器，原生输入外观依系统而变。',
    (el) => dateFields(el, true),
  );
  add(
    'date_picker',
    'OneDatePicker / OneDateRangePicker / OneDateTimePicker',
    '日期和区间选择器',
    input,
    { 选择: '单日 / 区间 / 日期时间' },
    '切换模式，点日期字段选择。',
    '使用浏览器日期面板，区间校验保留在示例中。Flutter 月历布局另见日历组件。',
    (el) => dateFields(el, false),
  );
  add(
    'description_list',
    'OneDescriptionList / OneDescription',
    '说明键值列表',
    surface,
    { 堆叠默认: '关闭' },
    '切换并排和上下排布。',
    '同一组键值对适配宽窄布局。',
    (el) => {
      el.innerHTML = panel(
        ...[
          ['设备', '移动设备'],
          ['文件夹', '相机'],
          ['格式', 'MP4'],
        ].map(([k, v]) => `<div class="fl-desc"><small>${k}</small>${v}</div>`),
      );
      tabs(el, ['并排', '堆叠'], (i) => el.classList.toggle('fl-stack', !!i));
    },
  );
  add(
    'dialog',
    'OneDialog / showOneDialog',
    '小表单对话框',
    overlay,
    { 形态: '底部 / 宽屏居中' },
    '输入新名称后保存，或点取消。',
    '表单限制在预览区域，确认后显示新名称。',
    (el) => {
      el.innerHTML =
        panel(
          '<b>重命名</b><input type="text" aria-label="相册名" value="旅行" maxlength="12">',
          '<div class="fl-flex">' + btn('取消') + btn('保存', 'fl-accent') + '</div>',
        ) + btn('重新打开');
      const pane = el.firstChild,
        r = el.lastChild,
        field = one(el, 'input');
      r.hidden = true;
      let saved = '旅行';
      const close = () => {
        reveal(r, pane, false);
        r.textContent = saved + ' · 重新打开';
      };
      const keys = run(pane, (i) => {
        if (i) saved = field.value.trim();
        close();
      });
      field.oninput = () => (keys[1].disabled = !field.value.trim());
      r.onclick = () => {
        field.value = saved;
        field.oninput();
        reveal(r, pane, true);
      };
      keyboard(el, () => {
        if (!pane.hidden) {
          close();
          return true;
        }
      });
    },
  );
  add(
    'disclosure',
    'OneDisclosure / OneDisclosure.section',
    '展开详情行',
    input,
    { 默认展开: '行关闭，章节打开' },
    '点击标题，切换普通行和章节默认值。',
    '内容区紧贴触发项。',
    (el) => collapsibles(el, true),
  );
  add(
    'donut_chart',
    'OneDonutChart / OnePieSlice',
    '圆环分布图',
    surface,
    { 默认尺寸: '180', 图例: '默认显示' },
    '点图例或圆环查看读数。',
    '分段份额采用样例数值，圆环为适配卡片缩小。',
    (el) => {
      el.innerHTML = btn('', 'fl-ring', '轮换分段');
      let n = 0;
      const pick = tabs(el, choices, (i) => {
        n = i;
        el.firstChild.textContent = [50, 30, 20][i] + '%';
      });
      el.firstChild.onclick = () => pick((n + 1) % 3);
    },
  );
  add(
    'field',
    'OneField',
    '输入校验与提示',
    input,
    { 必填: '默认关闭' },
    '输入相册名，清空观察校验。',
    '示例切换辅助文字与错误信息，反馈仅在本页。',
    (el) => {
      el.innerHTML = panel(
        '<b>相册名称</b><input aria-label="相册名称" type="text" placeholder="输入至少两个字" maxlength="18">',
        label('最多 18 个字'),
      );
      const field = one(el, 'input');
      field.oninput = () => {
        let n = field.value.trim().length;
        field.setAttribute('aria-invalid', n < 2);
        write(el, n < 2 ? '名称太短' : n + ' / 18');
      };
    },
  );
  add(
    'file_upload',
    'OneFileUpload',
    '文件选择区',
    input,
    { 默认列表: '空', 内容间距: '12' },
    '选择本地文件或移除选择。',
    '只显示浏览器提供的文件数量，不读取文件内容，不向服务器上传。',
    (el) => {
      el.innerHTML = panel(
        '<input type="file" multiple aria-label="选择本地文件">',
        label('尚未选择文件'),
        btn('清除选择'),
      );
      const input = one(el, 'input');
      input.onchange = () => write(el, '已选择 ' + input.files.length + ' 项');
      one(el, 'button').onclick = () => {
        input.value = '';
        write(el, '已清除');
      };
    },
  );
  add(
    'floating_action_button',
    'OneFloatingActionButton',
    '浮动新建按钮',
    ctrl,
    { 最小尺寸: '56 × 56', 图标: '24', 图文间距: '10' },
    '切换按钮形态，点加号创建示例。',
    '有标签时沿横向展开，禁用时去除浮层效果。',
    (el) => {
      el.innerHTML = label('清单为空') + btn(icon('plus'), 'fl-fab', '添加项目');
      const b = one(el, 'button');
      let n = 0;
      b.onclick = () => write(el, '清单有 ' + ++n + ' 项');
      tabs(el, ['图标', '图文', '禁用'], (i) => {
        b.disabled = i === 2;
        b.innerHTML = icon('plus') + (i === 1 ? '新建' : '');
      });
    },
  );
  add(
    'follow_end',
    'OneFollowEnd',
    '聊天跟随到底',
    motion,
    { 初始未读数: '0' },
    '向上浏览，再点接收消息，点未读按钮回到底部。',
    '离开列表末端时，新增行保留在下方，避免中断阅读。',
    (el) => {
      el.innerHTML = `<div class="fl-log" tabindex="0" aria-label="会话记录"></div><div class="fl-flex">${btn('接收消息') + btn('到底部', 'fl-accent')}</div>`;
      const box = el.firstChild,
        [more, jump] = all(el, 'button');
      let n = 0,
        unread = 0;
      const atEnd = () => box.scrollHeight - box.scrollTop <= box.clientHeight + 2;
      function clear() {
        unread = 0;
        jump.textContent = '到底部';
      }
      function latest() {
        box.scrollTop = box.scrollHeight;
        clear();
      }
      more.onclick = () => {
        const pinned = atEnd();
        box.insertAdjacentHTML('beforeend', '<div>收到第 ' + ++n + ' 条消息</div>');
        if (pinned) latest();
        else jump.textContent = ++unread + ' 条未读';
      };
      box.onscroll = () => {
        if (atEnd()) clear();
      };
      jump.onclick = latest;
      for (let k = 0; k < 6; k++) more.onclick();
      requestAnimationFrame(latest);
    },
  );
  add(
    'gauge',
    'OneGauge',
    '开口仪表',
    surface,
    { 默认尺寸: '168', 数值范围: '0–1' },
    '拖动下方滑块。',
    '圆弧对应当前值，按缩略窗口调整显示尺寸。',
    (el) => {
      el.innerHTML = '<div class="fl-ring fl-gauge"></div><input type="range" aria-label="仪表" value="65">';
      const t = el.lastChild;
      t.oninput = () => {
        el.firstChild.style.setProperty('--fl-s', t.value * 2.7 + 'deg');
        el.firstChild.textContent = t.value + '%';
      };
      t.oninput();
    },
  );
  add(
    'groups',
    'OneButtonGroup / OneToggleGroup',
    '连排操作和选择组',
    ctrl,
    { 多选默认: '允许', 清空默认: '允许' },
    '切换操作、单选与多选，再点项目。',
    '相邻项目共享圆角容器。',
    (el) => {
      el.innerHTML = panel(album.map((x) => btn(x)).join('')) + label('请选择');
      const box = el.firstChild;
      box.classList.add('fl-group');
      tabs(el, ['操作', '单选', '多选'], (i) => {
        const keys = run(box, (n, b) => {
          if (i === 1) selected(keys, n);
          if (i === 2) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
          write(
            el,
            i
              ? all(box, '[aria-pressed=true]')
                  .map((x) => x.textContent)
                  .join('、') || '未选择'
              : '打开' + album[n],
          );
        });
        keys.forEach((b) => b.removeAttribute('aria-pressed'));
        write(el, '请选择');
      });
    },
  );
  add(
    'heatmap',
    'OneHeatmap / OneHeatmapCell',
    '时间热力图',
    surface,
    { 格高: '28', 间隔: '4' },
    '点任意色块查看时段和分钟数。',
    '颜色深度映射活动量，以三个时段、七天演示。',
    (el) => {
      const names = Array.from(
        { length: 21 },
        (_, i) => '周' + '一二三四五六日'[i % 7] + ['上午', '下午', '晚间'][Math.floor(i / 7)],
      );
      const vals = names.map((_, i) => (i * 37 + 15) % 60);
      el.innerHTML =
        '<div class="fl-heat">' +
        names.map((n, i) => btn('<i style="opacity:' + (vals[i] + 12) / 72 + '"></i>', '', n)).join('') +
        '</div>' +
        label('活动时间');
      run(el, (i, b, k) => {
        selected(k, i);
        write(el, names[i] + ' · ' + vals[i] + ' 分钟');
      });
    },
  );
  add(
    'image_viewer',
    'OneThumbnail / showOneImageViewer',
    '缩略图灯箱',
    overlay,
    { 宽屏按钮断点: '700', 底栏高度: '56' },
    '点缩略图放大，使用加号切换近景，点叉号退出。',
    '把原生全屏浏览限制在预览内部。',
    (el) => {
      el.innerHTML =
        btn(lake, 'fl-thumb', '查看湖畔') +
        '<div class="fl-view" hidden>' +
        lake +
        key('plus', '切换缩放') +
        key('x', '关闭图片') +
        '</div>';
      const [open, zoom, close] = all(el, 'button'),
        box = el.lastChild;
      const dismiss = () => {
        reveal(open, box, false);
        box.classList.remove('fl-zoom');
      };
      open.onclick = () => reveal(open, box, true);
      zoom.onclick = () => box.classList.toggle('fl-zoom');
      close.onclick = dismiss;
      keyboard(el, () => {
        if (!box.hidden) {
          dismiss();
          return true;
        }
      });
    },
  );
  add(
    'kbd',
    'OneKbd',
    '快捷键键帽',
    ctrl,
    { 最小尺寸: '22 × 22' },
    '切换平台和操作查看快捷键。',
    '只展示键位提示，不向浏览器注册快捷键。',
    (el) => {
      el.innerHTML = panel('<div class="fl-flex"></div>', btn('切换操作'));
      let mac = false,
        i = 0;
      function draw() {
        one(el, '.fl-flex').innerHTML =
          ['复制', '粘贴'][i] + '<kbd>' + (mac ? '⌘' : 'Ctrl') + '</kbd> + <kbd>' + ['C', 'V'][i] + '</kbd>';
      }
      one(el, 'button').onclick = () => {
        i = 1 - i;
        draw();
      };
      tabs(el, ['Windows', 'macOS'], (n) => {
        mac = n;
        draw();
      });
    },
  );
  add(
    'kit',
    'OneAvatar / OneTile / OneDivider',
    '头像、色块与分隔',
    surface,
    { 默认头像: '30', 默认图块: '27' },
    '切换分隔线和成员状态。',
    '圆形头像、图标色块与点状或实线分隔可组合使用。',
    (el) => {
      el.innerHTML = panel(
        '<div class="fl-kit"><i>苏</i>苏雨</div><div class="fl-kit">' + icon('folder') + '共享相册</div>',
      );
      tabs(el, ['实线', '点线', '活跃'], (i) => (el.dataset.kit = i));
    },
  );
  add(
    'link',
    'OneLink',
    '独立与行内链接',
    nav,
    { 样式: '独立 / 行内' },
    '点链接展开说明，再点收起。',
    '用本地帮助内容演示链接角色。',
    (el) => {
      el.innerHTML = panel('<div>使用前请阅读 <a href="#help">操作说明</a></div>', label());
      const a = one(el, 'a');
      a.onclick = (e) => {
        e.preventDefault();
        const out = one(el, 'output');
        out.textContent = out.textContent ? '' : '这里的编辑只影响预览。';
      };
      tabs(el, ['独立', '行内'], (i) => el.classList.toggle('fl-inline', !!i));
    },
  );
  add(
    'list_group',
    'OneListGroup / OneSliverListGroup',
    '命名列表分组',
    surface,
    { 分组默认: '有边框' },
    '切换嵌入与滚动展示，点行查看提示。',
    '滚动示例采用固定容器，不模拟按需构建。',
    (el) => {
      el.innerHTML =
        '<b>图片管理</b>' + panel(...album.concat(choices).map((n) => row(n, end))) + label('点击进入');
      const body = one(el, '.fl-box');
      body.classList.add('fl-small-list');
      run(body, (i, b) => write(el, '已选 ' + b.textContent));
      tabs(el, ['分组', '嵌入', '滚动'], (i) => {
        body.dataset.mode = i;
        body.scrollTop = 0;
        all(body, 'button').forEach((b, k) => (b.hidden = i !== 2 && k >= 3));
      });
    },
  );
  add(
    'list_tile',
    'OneListTile',
    '独立行尾操作',
    input,
    { 分区默认: '关闭' },
    '切换分区，再点行尾星标或主文字。',
    '整行选中与独立操作分别反馈。',
    (el) => {
      el.innerHTML =
        panel(
          '<div class="fl-flex">' +
            btn(iconLabel('folder', '旅行'), 'fl-text') +
            key('heart', '收藏旅行') +
            '</div>',
        ) + label('点击旅行');
      const [name, heart] = all(el, 'button');
      tabs(el, ['整行', '分区', '禁用'], (i) => {
        name.disabled = heart.disabled = i === 2;
        name.onclick = () => write(el, '已打开旅行');
        heart.onclick = () => {
          if (!i) return name.click();
          const on = heart.getAttribute('aria-pressed') !== 'true';
          heart.setAttribute('aria-pressed', on);
          write(el, on ? '已收藏' : '已取消收藏');
        };
        heart.classList.toggle('fl-split', i === 1);
      });
    },
  );
  add(
    'media',
    'OneMedia',
    '媒体封面与占位',
    surface,
    { 占位图标: '图片' },
    '切换图片、视频占位与加载失败。',
    '视频仅展示封面与播放入口，不加载外部视频。',
    (el) => {
      el.innerHTML = '<div class="fl-media">' + lake + '</div>' + label();
      const box = one(el, '.fl-lake');
      tabs(el, ['图片', '视频', '失败'], (i) => {
        box.style.backgroundImage = i === 2 ? 'none' : '';
        box.innerHTML = i ? icon(i === 1 ? 'circle-play' : 'image') : '';
        write(el, ['湖畔 · 清晨', '短片封面', '暂时无法载入'][i]);
      });
    },
  );
  add(
    'mentions',
    'OneMentions',
    '人员与命令补全',
    input,
    { 建议宽度: '284' },
    '输入 @ 或 /，选取人名或命令。',
    '替换当前触发词并保留前文。',
    (el) => suggest(el, 2),
  );
  add(
    'menu_bar',
    'OneMenuBar / OneContextMenu',
    '菜单栏与上下文菜单',
    overlay,
    { 入口: '菜单栏 / 右键' },
    '点顶栏或在预览中点右键，选择命令。',
    '用相同的菜单行呈现顶栏命令和上下文操作。',
    (el) => {
      el.innerHTML =
        '<div class="fl-flex">' +
        ['文件', '编辑', '更多'].map((x) => btn(x)).join('') +
        '</div>' +
        panel() +
        label('选择命令');
      const menu = one(el, '.fl-box');
      function draw(i) {
        menu.hidden = false;
        menu.innerHTML = [
          ['新建', '保存'],
          ['撤销', '全选'],
          ['重命名', '删除'],
        ][i]
          .map((t) => row(t, end))
          .join('');
        run(menu, (n, b) => {
          write(el, '已选 ' + b.textContent);
          menu.hidden = true;
        });
        pop(menu);
      }
      run(el.firstChild, draw);
      el.oncontextmenu = (e) => {
        e.preventDefault();
        draw(2);
      };
      draw(0);
    },
  );
  add(
    'meter',
    'OneMeter / OneMeter.parts',
    '占用量与分段比例',
    surface,
    { 默认范围: '0–1', 条高: '14' },
    '拖动改变使用量，切换分段显示。',
    '分段模式按示例比例将已使用空间分成图片和视频。',
    (el) => {
      el.innerHTML =
        label() + '<div class="fl-meter"></div><input type="range" aria-label="空间用量" value="68">';
      let multi = false;
      const input = one(el, 'input');
      input.oninput = () => {
        const n = +input.value;
        one(el, '.fl-meter').style.background =
          'linear-gradient(to right,var(--accent) ' +
          (multi ? n * 0.6 : n) +
          '%,#19ac8d 0 ' +
          n +
          '%,var(--ghost) 0)';
        write(el, '已用 ' + n + '%' + (multi ? ' · 照片与视频' : ''));
      };
      tabs(el, ['总量', '分段'], (i) => {
        multi = !!i;
        input.oninput();
      });
    },
  );
  return list;
})();
