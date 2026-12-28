// Local browser previews. Each initializer owns its DOM and state, including in the detail dialog.
const coreDemos = (() => {
  const btn = (action, label, content = label, extra = '') =>
    `<button type="button" data-do="${action}" aria-label="${label}" ${extra}>${content}</button>`;
  const glyph = (action, name, label) => btn(action, label, icon(name), 'class="round-key"');
  const click = (el, handle) =>
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-do]');
      if (b && el.contains(b)) handle(b.dataset.do, b, e);
    });
  const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
  const pad = (n) => String(n).padStart(2, '0');
  const setSelected = (el, choice) =>
    el
      .querySelectorAll('[data-do]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.do === String(choice))));
  const choices = (labels, active = 0) =>
    `<div class="segments">${labels.map((label, i) => btn(i, label, label, `aria-pressed="${active === i}"`)).join('')}</div>`;
  const options = (el, fn) => {
    const group = el.querySelector('.segments');
    click(group, (id) => {
      setSelected(group, id);
      fn(+id);
    });
  };
  const row = (symbol, label, tail = '') =>
    `<div class="s-row">${icon(symbol)}<span>${label}</span>${tail}</div>`;
  const tip = (el, message) => {
    let dest = el.querySelector('.local-tip');
    if (!dest) {
      dest = document.createElement('output');
      dest.className = 'local-tip';
      el.append(dest);
    }
    dest.textContent = message;
    dest.hidden = false;
    clearTimeout(dest.timeout);
    dest.timeout = setTimeout(() => (dest.hidden = true), 1350);
  };
  const disk = (symbol) => `<span class="disk">${icon(symbol)}</span>`;
  const array = (count, render) => Array.from({ length: count }, (_, i) => render(i)).join('');
  const art = (i) => `<i class="art art-${i % 6}"></i>`;
  const dots = () => `<span class="dot-load"><i></i><i></i><i></i><i></i></span>`;
  const list = (items) =>
    items
      .map((item, i) => row(['folder', 'images', 'music-2', 'cloud', 'heart', 'lock'][i % 6], item))
      .join('');
  const folders = [
    '最近使用',
    '相机',
    '录音',
    '云端备份',
    '收藏',
    '私密文件夹',
    '下载',
    '截屏',
    '声音',
    '我的文件',
  ];
  function drag(el, handlers) {
    let current;
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || current || e.isPrimary === false) return;
      const rect = el.getBoundingClientRect();
      current = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        dx: 0,
        dy: 0,
        rect,
      };
      if (handlers.start?.(current, e) === false) {
        current = null;
        return;
      }
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', (e) => {
      if (current?.id !== e.pointerId) return;
      current.dx = e.clientX - current.startX;
      current.dy = e.clientY - current.startY;
      current.x = e.clientX - current.rect.left;
      current.y = e.clientY - current.rect.top;
      handlers.move?.(current, e);
    });
    function finish(e) {
      if (current?.id !== e.pointerId) return;
      const last = current;
      current = null;
      handlers.end?.(last, e.type !== 'pointerup', e);
    }
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(name, finish);
  }
  function editbar(el) {
    let chosen = new Set([1, 2]);
    const titles = ['分享', '移动', '删除', '更多'];
    el.innerHTML = `<div class="photo-strip">${array(4, (i) => btn(i, '相片 ' + (i + 1), art(i) + icon('check')))}</div>
 <div class="edit-pill glass">${titles.map((a, i) => btn('a' + i, a, icon(['share-2', 'folder', 'trash-2', 'ellipsis-vertical'][i]) + a)).join('')}</div>`;
    function update() {
      el.querySelectorAll('.photo-strip button').forEach((b, i) =>
        b.setAttribute('aria-pressed', chosen.has(i)),
      );
      el.querySelector('.edit-pill').hidden = !chosen.size;
    }
    click(el, (id) => {
      if (id.startsWith('a')) return tip(el, `${titles[+id[1]]} · 已选 ${chosen.size} 项`);
      chosen.has(+id) ? chosen.delete(+id) : chosen.add(+id);
      update();
    });
    update();
  }
  function dual(el) {
    el.innerHTML = `<div class="two-actions glass"></div>${choices(['保存', '保存副本'])}`;
    const bar = el.firstElementChild;
    function update(i) {
      bar.innerHTML = btn('cancel', '取消') + '<i></i>' + btn('ok', i ? '保存副本' : '保存');
    }
    update(0);
    options(el, update);
    click(bar, (id, b) => tip(el, id === 'ok' ? b.textContent + ' · 已完成' : '已取消'));
  }
  function divided(el) {
    el.innerHTML = `<div class="s-panel"><div class="s-head">共享文件${btn('change', '切换按钮数量', '3 项')}</div>
 <div class="divide"></div></div>`;
    let three = true;
    const update = () => {
      el.querySelector('.s-head button').textContent = three ? '改为两项' : '改为三项';
      el.querySelector('.divide').innerHTML = (three ? ['复制链接', '分享', '移除'] : ['取消', '创建链接'])
        .map((t) => btn(t, t))
        .join('<i></i>');
    };
    click(el, (id) => {
      if (id === 'change') {
        three = !three;
        update();
      } else tip(el, id + ' · 示例');
    });
    update();
  }
  function scrollList(el, fade) {
    el.innerHTML = `<div class="s-scroll" tabindex="0" aria-label="可滚动的文件夹">${list(folders)}</div>${fade ? '' : glyph('top', 'arrow-up-right', '回到顶部')}`;
    const box = el.firstElementChild;
    function sync() {
      if (fade) {
        box.style.setProperty('--ft', Math.min(32, box.scrollTop) + 'px');
        box.style.setProperty('--fb', Math.min(32, box.scrollHeight - box.scrollTop - box.clientHeight) + 'px');
      } else {
        const top = box.scrollTop > 32;
        el.lastElementChild.classList.toggle('raised', top);
        el.lastElementChild.inert = !top;
      }
    }
    box.addEventListener('scroll', sync, { passive: true });
    click(el, () => box.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' }));
    requestAnimationFrame(() => {
      box.scrollTop = fade ? 54 : 88;
      sync();
    });
  }
  function fab(el) {
    let total = 3;
    el.innerHTML = `<div class="s-head">备忘录${glyph('size', 'panels-top-left', '切换按钮形态')}</div><div class="memo"></div>
 ${btn('create', '新建', icon('plus') + '<span>新建</span>', 'class="s-fab primary"')}`;
    const update = () =>
      (el.querySelector('.memo').innerHTML = array(
        3,
        (i) =>
          `<div>${total - i === 1 ? '旅行计划' : total - i === 2 ? '书单' : total - i === 3 ? '周末安排' : '备忘录 ' + (total - i)}</div>`,
      ));
    click(el, (id) => {
      if (id === 'size') el.classList.toggle('expanded');
      else {
        total++;
        update();
      }
    });
    update();
  }
  function tabs(el) {
    const groups = [
      ['全部', '照片', '视频'],
      ['相机', '收藏', '下载'],
      ['人物', '地点', '故事'],
    ];
    el.innerHTML = `<div class="main-tabs">${['图片', '相册', '精选'].map((t, i) => btn(i, t)).join('')}<i></i></div>
 <div class="sub-tabs"></div><div class="tab-strip"></div>`;
    const [main, sub, strip] = el.children;
    function choose(i, j = 0) {
      setSelected(main, i);
      main.style.setProperty('--at', i);
      if (sub.dataset.current !== String(i)) {
        sub.dataset.current = i;
        sub.innerHTML = groups[i].map((t, n) => btn(n, t)).join('');
      }
      setSelected(sub, j);
      strip.innerHTML = array(4, (n) => art(i + j * 2 + n));
    }
    click(el, (id, b) => choose(main.contains(b) ? +id : +sub.dataset.current, main.contains(b) ? 0 : +id));
    choose(0);
  }
  function paneList(el, drawer) {
    const labels = drawer ? ['相机', '收藏', '下载'] : ['最近', '照片', '视频'];
    let selected = 1,
      open = true;
    const keys = labels.map((t, i) => btn(i, t, icon(['folder', 'images', 'circle-play'][i]) + t)).join('');
    el.innerHTML = `<div class="pane-inner"><div class="s-head">${glyph('layout', drawer ? 'menu' : 'panels-top-left', drawer ? '打开侧栏' : '切换单栏与双栏')}<b></b></div><div class="pane-images"></div></div>
 <div class="pane-nav">${drawer ? btn('folders', '展开或收起文件夹', '文件夹' + icon('chevron-right'), 'aria-expanded="true"') : '<strong>媒体库</strong>'}<div>${keys}</div></div>`;
    const nav = el.lastElementChild;
    function update() {
      nav.hidden = !open;
      el.classList.toggle('split-view', open && !drawer);
      setSelected(nav.lastElementChild, selected);
      el.querySelector('b').textContent = labels[selected];
      el.querySelector('.pane-images').innerHTML = array(open && !drawer ? 2 : 3, (i) => art(selected * 2 + i));
    }
    click(el, (id, b) => {
      if (id === 'layout') open = !open;
      else if (id === 'folders') {
        nav.lastElementChild.hidden = !nav.lastElementChild.hidden;
        b.setAttribute('aria-expanded', !nav.lastElementChild.hidden);
        return;
      } else {
        selected = +id;
        if (drawer) open = false;
      }
      update();
    });
    if (drawer) {
      el.addEventListener('click', (e) => {
        if (!e.target.closest('button') && !nav.contains(e.target)) {
          open = false;
          update();
        }
      });
    }
    update();
  }
  function dock(el) {
    el.innerHTML = `<div class="pane-images">${array(3, art)}</div><div class="dock-panel glass"><div class="dock-grip" role="button" tabindex="0" aria-label="拖动面板或用方向键移动"><i></i></div>
 <div class="dock-row">${icon('music-2')}<b>播放中</b>${glyph('size', 'panels-top-left', '调整大小')}${glyph('min', 'chevron-left', '最小化')}</div></div>${glyph('restore', 'music-2', '恢复面板')}`;
    const pane = el.querySelector('.dock-panel'),
      grip = pane.firstElementChild,
      restore = el.lastElementChild;
    restore.hidden = true;
    let x, y;
    function place(left, top, snap = false) {
      const maxX = el.clientWidth - pane.offsetWidth - 6,
        maxY = el.clientHeight - pane.offsetHeight - 6;
      const nextX = clamp(snap && left < 25 ? 6 : snap && left > maxX - 20 ? maxX : left, 6, maxX);
      pane.style.setProperty('--dock-x', nextX + 'px');
      pane.style.top = clamp(snap && top > maxY - 18 ? maxY : top, 6, maxY) + 'px';
    }
    drag(grip, {
      start() {
        x = pane.offsetLeft;
        y = pane.offsetTop;
      },
      move(d) {
        place(x + d.dx, y + d.dy);
      },
      end(d, cancel) {
        place(x + (cancel ? 0 : d.dx), y + (cancel ? 0 : d.dy), true);
      },
    });
    grip.addEventListener('keydown', (e) => {
      const delta = { ArrowUp: [0, -12], ArrowDown: [0, 12], ArrowLeft: [-12, 0], ArrowRight: [12, 0] }[e.key];
      if (!delta) return;
      e.preventDefault();
      place(pane.offsetLeft + delta[0], pane.offsetTop + delta[1]);
    });
    click(el, (id) => {
      if (id === 'size') pane.classList.toggle('wide');
      else {
        pane.hidden = id === 'min';
        restore.hidden = !pane.hidden;
      }
      if (!pane.hidden) place(pane.offsetLeft, pane.offsetTop);
    });
  }

  function choose(el, id = 0, multi = false) {
    const items = el.querySelectorAll('button');
    items.forEach((b, i) => b.setAttribute('aria-pressed', i === id));
    click(el, (key, b) =>
      multi ? b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true') : setSelected(el, key),
    );
  }
  function checks(el) {
    el.innerHTML = `<div class="s-panel">${['照片', '视频', '共享相册'].map((t) => btn(t, t, '<i>' + icon('check') + '</i>' + t)).join('')}</div>`;
    choose(el, 1, true);
  }
  function chips(el) {
    const tags = ['人像', '风景', '宠物', '夜景', '旅行', '美食'];
    el.innerHTML = `<div class="chip-list">${tags.map((t) => btn(t, t, t + icon('x'))).join('')}</div>`;
    choose(el, 1, true);
  }
  function stepped(el) {
    el.innerHTML = ['响铃', '振动', '静音']
      .map((t, i) => btn(i, t, disk(['volume-2', 'smartphone', 'bell'][i]) + t))
      .join('');
    choose(el, 0);
  }
  function presets(el) {
    el.innerHTML = ['均衡', '低音增强', '清晰', '柔和', '动感', '人声'].map((t) => btn(t, t)).join('');
    choose(el, 2);
  }
  function bands(el) {
    const levels = ['60', '230', '910', '3.6k', '14k'];
    el.innerHTML = `<div class="s-head"><output>均衡器</output>${btn('reset', '重置')}</div><div class="eq">${levels.map((h, i) => `<label><input type="range" aria-label="${h} Hz" min="-5" max="5" value="${[2, 1, -2, 1, 3][i]}">${h}</label>`).join('')}</div>`;
    el.addEventListener('input', (e) => {
      el.querySelector('output').textContent =
        `${e.target.getAttribute('aria-label')}　${e.target.value > 0 ? '+' : ''}${e.target.value} dB`;
    });
    click(el, () => {
      el.querySelectorAll('input').forEach((b) => (b.value = 0));
      el.querySelector('output').textContent = '均衡器';
    });
  }
  function calendar(el) {
    const chosen = new Date();
    chosen.setHours(12, 0, 0, 0);
    const shown = new Date(chosen);
    shown.setDate(1);
    el.innerHTML = `<div class="s-head">${glyph('prev', 'chevron-left', '上个月')}<output></output>${glyph('next', 'chevron-right', '下个月')}</div><div class="month"></div>`;
    function draw() {
      const y = shown.getFullYear(),
        m = shown.getMonth(),
        n = new Date(y, m + 1, 0).getDate();
      el.querySelector('output').textContent = `${y} 年 ${m + 1} 月`;
      el.lastElementChild.innerHTML =
        '日一二三四五六'
          .split('')
          .map((day) => `<small>${day}</small>`)
          .join('') +
        array(shown.getDay(), () => '<span></span>') +
        array(n, (i) =>
          btn(
            i + 1,
            `${m + 1} 月 ${i + 1} 日`,
            i + 1,
            `aria-pressed="${chosen.getMonth() === m && chosen.getFullYear() === y && chosen.getDate() === i + 1}"`,
          ),
        );
    }
    click(el, (id) => {
      if (+id) {
        chosen.setFullYear(shown.getFullYear(), shown.getMonth(), +id);
        setSelected(el.lastElementChild, id);
      } else {
        shown.setMonth(shown.getMonth() + (id === 'next' ? 1 : -1));
        draw();
      }
    });
    draw();
  }
  function wheel(el, time) {
    let hour = 9,
      minor = time ? 30 : 15,
      wide = true;
    el.innerHTML = `<div class="s-head"><output></output>${time ? btn('mode', '切换时间制', '12 小时制') : '<span>分钟</span>'}</div><div class="wheels"></div>`;
    const box = el.lastElementChild;
    function dial(kind, label) {
      const max = kind === 'h' ? 24 : time ? 60 : 30;
      const area = document.createElement('div');
      area.className = 'dial';
      area.tabIndex = 0;
      area.role = 'spinbutton';
      area.setAttribute('aria-label', label);
      area.setAttribute('aria-valuemin', time ? 0 : 1);
      area.setAttribute('aria-valuemax', time ? max - 1 : max);
      box.append(area);
      const view = (n) => (kind === 'h' && !wide ? pad(n % 12 || 12) : time ? pad(n) : String(n));
      const wrap = (n) => (time ? ((n % max) + max) % max : clamp(n, 1, max));
      function render() {
        const current = kind === 'h' ? hour : minor;
        area.setAttribute('aria-valuenow', current);
        area.setAttribute('aria-valuetext', view(current));
        area.innerHTML = [-1, 0, 1]
          .map((i) => `<span>${i && current === wrap(current + i) ? '' : view(wrap(current + i))}</span>`)
          .join('');
        el.querySelector('output').textContent = time
          ? wide
            ? '时间'
            : hour < 12
              ? '上午'
              : '下午'
          : '计时器';
      }
      function step(n) {
        if (kind === 'h') hour = wrap(hour + n);
        else minor = wrap(minor + n);
        render();
      }
      let count;
      drag(area, {
        start() {
          count = 0;
        },
        move(d) {
          const n = Math.round(-d.dy / 31);
          if (n !== count) {
            step(n - count);
            count = n;
          }
        },
        end(d, cancel) {
          if (!cancel && Math.abs(d.dy) < 6) step(Math.sign(Math.floor((d.y * 3) / d.rect.height) - 1));
        },
      });
      area.addEventListener(
        'wheel',
        (e) => {
          e.preventDefault();
          step(Math.sign(e.deltaY));
        },
        { passive: false },
      );
      area.addEventListener('keydown', (e) => {
        if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
          e.preventDefault();
          step(e.key === 'ArrowUp' ? 1 : -1);
        }
      });
      render();
      return render;
    }
    if (time) {
      const renderHour = dial('h', '小时');
      box.insertAdjacentHTML('beforeend', '<b>:</b>');
      click(el, (id, b) => {
        wide = !wide;
        b.textContent = wide ? '12 小时制' : '24 小时制';
        renderHour();
      });
    }
    dial('m', '分钟');
  }
  function sleep(el) {
    const times = [1320, 420],
      label = (m) => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
    el.innerHTML = `<div class="sleep-ring">${array(12, (i) => `<i style="--a:${i * 30}deg"></i>`)}${glyph(0, 'moon', '就寝时间')}${glyph(1, 'sun', '起床时间')}<output></output></div>
 <div class="sleep-info"><small>就寝</small><b></b><small>起床</small><b></b></div>`;
    const ring = el.firstElementChild,
      handles = ring.querySelectorAll('button');
    function draw() {
      const duration = (times[1] - times[0] + 1440) % 1440;
      ring.style.setProperty('--begin', times[0] / 4 + 'deg');
      ring.style.setProperty('--length', duration / 4 + 'deg');
      ring.querySelector('output').textContent =
        `${Math.floor(duration / 60)} 小时${duration % 60 ? ' ' + (duration % 60) + ' 分' : ''}`;
      handles.forEach((h, i) => {
        const a = (times[i] * Math.PI) / 720;
        h.style.left = 50 + Math.sin(a) * 44 + '%';
        h.style.top = 50 - Math.cos(a) * 44 + '%';
        el.querySelectorAll('b')[i].textContent = label(times[i]);
        h.setAttribute('aria-label', (i ? '起床 ' : '就寝 ') + label(times[i]));
      });
    }
    handles.forEach((h, i) => {
      function change(t) {
        const n = (t + 1440) % 1440;
        if (n !== times[1 - i]) times[i] = n;
        draw();
      }
      let rect;
      drag(h, {
        start() {
          rect = ring.getBoundingClientRect();
        },
        move(d, e) {
          const a = Math.atan2(e.clientX - rect.x - rect.width / 2, rect.y + rect.height / 2 - e.clientY);
          change(Math.round((a * 48) / Math.PI) * 15);
        },
        end(d, cancel) {
          if (!cancel && Math.hypot(d.dx, d.dy) < 3) change(times[i] + 15);
        },
      });
      h.addEventListener('click', (e) => {
        if (e.detail === 0) change(times[i] + 15);
      });
      h.addEventListener('keydown', (e) => {
        if (e.key.startsWith('Arrow')) {
          e.preventDefault();
          change(times[i] + (['ArrowLeft', 'ArrowDown'].includes(e.key) ? -15 : 15));
        }
      });
    });
    draw();
  }
  const hex = (n) => n.toString(16).padStart(2, '0').toUpperCase();
  function colorPicker(el) {
    const palette = [
      'EE526C',
      'FF994A',
      'FBD442',
      '6ECC5D',
      '00B98D',
      '15BED5',
      '357CFF',
      '7256DD',
      'B364E6',
      'ED82B8',
      '8B91A0',
      '273346',
    ];
    el.innerHTML = `<div class="s-head"><i></i><output></output></div><div class="swatches">${palette.map((c) => btn(c, '选择 #' + c, icon('check'), `style="background:#${c}"`)).join('')}</div><input type="range" min="0" max="100" value="100" aria-label="不透明度">`;
    let value = palette[6];
    function draw() {
      const c = '#' + value + hex(Math.round((+el.lastElementChild.value * 255) / 100));
      el.querySelector('output').textContent = c;
      el.querySelector('.s-head i').style.backgroundColor = c;
      setSelected(el.querySelector('.swatches'), value);
      el.style.setProperty('--swatch', '#' + value);
    }
    click(el, (c) => {
      value = c;
      draw();
    });
    el.addEventListener('input', draw);
    draw();
  }
  function eyedropper(el) {
    el.innerHTML =
      '<canvas width="320" height="150" tabindex="0" aria-label="取色画布，按方向键移动取样点"></canvas><i></i><output></output>';
    const canvas = el.firstElementChild,
      ctx = canvas.getContext('2d', { willReadFrequently: true });
    const g = ctx.createLinearGradient(0, 0, 320, 0);
    ['#ff476b', '#ffd256', '#1ad290', '#16aee8', '#6754e7', '#eb54b2'].forEach((c, i) =>
      g.addColorStop(i / 5, c),
    );
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 320, 150);
    const shade = ctx.createLinearGradient(0, 0, 0, 150);
    shade.addColorStop(0, '#ffffffe6');
    shade.addColorStop(0.48, '#ffffff00');
    shade.addColorStop(1, '#161333bf');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 320, 150);
    let x = 0.65,
      y = 0.4;
    function sample() {
      x = clamp(x, 0, 1);
      y = clamp(y, 0, 1);
      const rgb = ctx.getImageData(Math.round(x * 319), Math.round(y * 149), 1, 1).data;
      const c = '#' + Array.from(rgb).slice(0, 3).map(hex).join('');
      el.lastElementChild.textContent = c;
      Object.assign(el.querySelector('i').style, {
        left: x * 100 + '%',
        top: y * 100 + '%',
        backgroundColor: c,
      });
    }
    function locate(d) {
      x = d.x / d.rect.width;
      y = d.y / d.rect.height;
      sample();
    }
    drag(canvas, { start: locate, move: locate });
    canvas.addEventListener('keydown', (e) => {
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        x += (e.key === 'ArrowRight') * 0.025 - (e.key === 'ArrowLeft') * 0.025;
        y += (e.key === 'ArrowDown') * 0.05 - (e.key === 'ArrowUp') * 0.05;
        sample();
      }
    });
    sample();
  }
  function apps(el) {
    const names = ['相册', '音乐', '文件', '设置', '时钟', '云端', '阅读', '视频'];
    el.innerHTML = '<div class="picked"></div><div class="app-grid"></div>';
    const [picked, grid] = el.children;
    const buttons = names.map((name, i) =>
      btn(
        i,
        name,
        disk(['images', 'music-2', 'folder', 'settings', 'timer', 'cloud', 'book-open', 'circle-play'][i]),
        `style="--h:${[346, 258, 38, 216, 223, 199, 152, 235][i]}"`,
      ),
    );
    const chosen = new Set([0, 2]);
    grid.innerHTML = buttons.join('');
    function update() {
      picked.innerHTML =
        Array.from(chosen, (i) => buttons[i]).join('') + `<output>已选 ${chosen.size}</output>`;
      grid.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', chosen.has(i)));
    }
    click(el, (id) => {
      if (!chosen.delete(+id)) chosen.add(+id);
      update();
    });
    update();
  }

  function refresh(el) {
    el.innerHTML = `<div class="s-head"><output>最近更新</output>${glyph('refresh', 'arrow-down-up', '刷新')}</div>
 <div class="refresh-area"><div class="refresh-dot">${dots()}</div><div class="refresh-list">${list(folders.slice(0, 3))}</div></div>`;
    const area = el.lastElementChild,
      status = el.querySelector('output');
    let busy = false,
      cycle = 0;
    function pull(y) {
      area.style.setProperty('--pull', y + 'px');
    }
    function run() {
      if (busy) return;
      busy = true;
      pull(54);
      status.textContent = '正在刷新…';
      area.classList.add('busy');
      setTimeout(() => {
        cycle++;
        status.textContent = '已更新 · ' + cycle;
        const items = area.lastElementChild;
        items.prepend(items.lastElementChild);
        pull(0);
        area.classList.remove('busy');
        busy = false;
      }, 1100);
    }
    click(el, run);
    drag(area, {
      start() {
        if (busy) return false;
        area.classList.add('pulling');
      },
      move(d) {
        pull(clamp(d.dy * 0.78, 0, 75));
        status.textContent = d.dy >= 74 ? '松开刷新' : '继续下拉';
      },
      end(d, cancel) {
        area.classList.remove('pulling');
        if (!cancel && d.dy >= 74) run();
        else {
          pull(0);
          status.textContent = '最近更新';
        }
      },
    });
  }
  function progress(el) {
    el.innerHTML =
      btn('stop', '暂停或继续', dots(), 'class="progress-display" aria-pressed="false"') +
      choices(['圆点', '直线', '圆环']);
    const screen = el.firstElementChild;
    screen.onclick = () => screen.setAttribute('aria-pressed', screen.getAttribute('aria-pressed') !== 'true');
    options(
      el,
      (i) => (screen.innerHTML = [dots(), '<i class="progress-line"></i>', '<i class="progress-ring"></i>'][i]),
    );
  }
  function badge(el) {
    el.innerHTML =
      btn('clear', '清空通知', icon('bell') + '<i></i>', 'class="badge-icon"') +
      choices(['圆点', '3', '28', '99+']);
    const badge = el.querySelector('i');
    options(el, (i) => {
      badge.hidden = false;
      badge.textContent = ['', '3', '28', '99+'][i];
    });
    el.firstElementChild.onclick = () => {
      badge.hidden = true;
      setSelected(el.lastElementChild, -1);
    };
  }
  function indexList(el) {
    const alphabet = 'ABCDFG';
    const names = [
      ['安静的海', '傲慢与偏见'],
      ['北海', '白桦林'],
      ['晨光', '春风'],
      ['冬至', '大理'],
      ['风景', '飞行日记'],
      ['公园', '高山'],
    ];
    el.innerHTML = `<div class="s-scroll">${names.map((pair, i) => `<section><strong>${alphabet[i]}</strong>${list(pair)}</section>`).join('')}</div>
 <div class="alphabet">${alphabet
   .split('')
   .map((c) => btn(c, c))
   .join('')}</div>`;
    const [scroller, index] = el.children;
    function jump(i) {
      scroller.scrollTop = scroller.children[i].offsetTop;
      setSelected(index, alphabet[i]);
    }
    function seek(d) {
      jump(clamp(Math.floor((d.y * names.length) / d.rect.height), 0, names.length - 1));
    }
    drag(index, { start: seek, move: seek });
    click(index, (id, b, e) => {
      if (e.detail === 0) jump(alphabet.indexOf(id));
    });
    scroller.onscroll = () => {
      const i = [...scroller.children].findLastIndex((s) => s.offsetTop <= scroller.scrollTop + 2);
      setSelected(index, alphabet[Math.max(i, 0)]);
    };
    setSelected(index, 'A');
  }
  function indexTip(el) {
    el.innerHTML =
      '<div class="archive"></div><output></output><input type="range" min="1" max="12" value="4" aria-label="月份">';
    const [archive, label, range] = el.children;
    let hide,
      labelTimer,
      held = false;
    function show() {
      const m = +range.value;
      archive.innerHTML = [0, 1, 2].map((n) => row('images', `${m} 月 ${21 - n * 5} 日`)).join('');
      clearTimeout(labelTimer);
      const updateLabel = () => {
        label.textContent = m + ' 月';
      };
      if (label.classList.contains('shown') && held) labelTimer = setTimeout(updateLabel, 90);
      else updateLabel();
    }
    function pulse() {
      show();
      clearTimeout(hide);
      label.classList.add('shown');
      if (!held) hide = setTimeout(() => label.classList.remove('shown'), 300);
    }
    range.addEventListener('input', pulse);
    range.addEventListener('pointerdown', (event) => {
      held = true;
      range.setPointerCapture(event.pointerId);
      pulse();
    });
    range.addEventListener('lostpointercapture', () => {
      held = false;
      pulse();
    });
    show();
  }
  function swipe(el) {
    const contacts = ['云端备份', '旅行计划', '共享相册'];
    el.innerHTML = contacts
      .map(
        (name, i) =>
          `<div class="swipe-lane"><strong></strong>${btn(i, name, icon(['cloud', 'folder', 'images'][i]) + '<span>' + name + '</span>')}</div>`,
      )
      .join('');
    el.querySelectorAll('button').forEach((b) => {
      const lane = b.parentElement;
      let moved = false,
        mark = false,
        pin = false;
      function apply(right) {
        if (right) mark = !mark;
        else pin = !pin;
        b.innerHTML =
          icon(['cloud', 'folder', 'images'][+b.dataset.do]) +
          `<span>${contacts[+b.dataset.do]}</span>${pin ? icon('bookmark') : ''}${mark ? icon('check') : ''}`;
      }
      drag(b, {
        start() {
          b.style.transition = 'none';
          moved = false;
        },
        move(d) {
          moved = Math.abs(d.dx) > 4;
          lane.classList.toggle('reverse', d.dx < 0);
          lane.firstElementChild.textContent =
            d.dx < 0 ? (pin ? '取消收藏' : '收藏') : mark ? '标为未读' : '已读';
          b.style.translate = clamp(d.dx, -d.rect.width, d.rect.width) + 'px';
        },
        end(d, cancel) {
          const accepted = !cancel && Math.abs(d.dx) > d.rect.width / 2;
          if (accepted) apply(d.dx > 0);
          b.style.transition = 'translate ' + (accepted ? 100 : 250) + 'ms var(--ease)';
          b.style.translate = '0px';
        },
      });
      b.onclick = (e) => {
        if (!moved || e.detail === 0) apply(true);
      };
    });
  }
  function multiselect(el) {
    el.innerHTML = `<div class="s-head"><output></output>${btn('clear', '清空')}</div><div class="multi-grid">${array(8, (i) => btn(i, '选取第 ' + (i + 1) + ' 项', art(i) + icon('check')))}</div>`;
    const grid = el.lastElementChild;
    let held = false,
      timer,
      visited;
    function update() {
      el.querySelector('output').textContent =
        `已选择 ${grid.querySelectorAll('[aria-pressed=true]').length} 项`;
    }
    function select(b) {
      if (!b || !grid.contains(b) || visited.has(b)) return;
      visited.add(b);
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      update();
    }
    grid.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', false);
      drag(b, {
        start() {
          held = false;
          visited = new Set();
          timer = setTimeout(() => {
            held = true;
            select(b);
          }, 320);
        },
        move(d, e) {
          if (held) select(document.elementFromPoint(e.clientX, e.clientY)?.closest('button'));
          else if (Math.hypot(d.dx, d.dy) > 9) clearTimeout(timer);
        },
        end() {
          clearTimeout(timer);
        },
      });
      b.onclick = (e) => {
        if (!held || e.detail === 0) {
          visited = new Set();
          select(b);
        }
      };
    });
    el.querySelector('.s-head button').onclick = () => {
      setSelected(grid, -1);
      update();
    };
    update();
  }
  function snackbar(el) {
    el.innerHTML = `<div class="s-panel"><div class="s-head">最近打开${btn('delete', '移除一项')}</div><div class="recent"></div></div><div class="snack" hidden><span>已移除一项</span>${btn('undo', '撤销')}</div>`;
    const recent = el.querySelector('.recent'),
      snack = el.lastElementChild,
      control = el.querySelector('button');
    let count = 3,
      timer;
    function update() {
      recent.innerHTML = count ? list(folders.slice(0, count)) : '暂无记录';
      control.textContent = count ? '移除一项' : '重新载入';
      control.setAttribute('aria-label', control.textContent);
    }
    click(el, (id) => {
      clearTimeout(timer);
      const removed = id === 'delete' && count > 0;
      count = id === 'undo' ? Math.min(count + 1, 3) : removed ? count - 1 : 3;
      snack.hidden = !removed;
      if (removed) timer = setTimeout(() => (snack.hidden = true), 5000);
      update();
    });
    update();
  }
  function master(el) {
    el.innerHTML = `<button role="switch" class="master-toggle" aria-checked="true" aria-label="自动备份"><strong>自动备份</strong>${dots()}<span class="toggle"></span></button>
 <div class="s-panel">${row('wifi', '仅限 Wi-Fi', '<small>开启</small>')}</div>`;
    const toggle = el.firstElementChild;
    toggle.onclick = () => {
      toggle.disabled = true;
      toggle.setAttribute('aria-busy', true);
      setTimeout(() => {
        const on = toggle.getAttribute('aria-checked') !== 'true';
        toggle.setAttribute('aria-checked', on);
        toggle.disabled = false;
        toggle.removeAttribute('aria-busy');
        el.lastElementChild.style.opacity = on ? '1' : '.42';
      }, 650);
    };
  }
  function empty(el) {
    function draw(added) {
      el.innerHTML = added
        ? `<div class="s-panel">${row('folder', '旅行计划', glyph('remove', 'trash-2', '移除'))}</div>`
        : `${disk('folder')}<strong>暂无文件夹</strong><small>创建文件夹来整理收藏</small>${btn('add', '新建文件夹', '新建文件夹', 'class="primary"')}`;
    }
    click(el, (id) => draw(id === 'add'));
    draw(false);
  }
  function banner(el) {
    el.innerHTML = `<div class="s-head">同步${btn('restore', '恢复提示', '恢复提示', 'hidden')}</div>
 <div class="banner-box"><div>${row('cloud', '仅在 Wi-Fi 下同步', glyph('dismiss', 'x', '关闭提示'))}</div></div>
 <div class="s-panel">${row('images', '相册同步', '<small>已开启</small>')}</div>`;
    click(el, (id) => {
      const closed = id === 'dismiss';
      el.classList.toggle('dismissed', closed);
      el.querySelector('.banner-box').inert = closed;
      el.querySelector('[data-do=restore]').hidden = !closed;
    });
  }
  function quick(el) {
    const categories = ['图片', '视频', '音频', '下载'];
    const titles = ['山间日落.jpg', '城市漫步.mp4', '晨间录音.m4a', '旅行清单.pdf'];
    el.innerHTML = `<div class="s-head">我的文件</div><div class="quick-view"></div>`;
    function draw(i) {
      el.lastElementChild.innerHTML =
        i === undefined
          ? `<div class="app-grid">${categories.map((t, k) => btn(k, t, disk(['images', 'circle-play', 'music-2', 'download'][k]) + t, `style="--h:${[348, 241, 286, 160][k]}"`)).join('')}</div>`
          : row('folder', titles[i], glyph('back', 'chevron-left', '返回分类'));
    }
    click(el, (id) => draw(id === 'back' ? undefined : +id));
    draw();
  }
  function stats(el) {
    el.innerHTML = `<div class="stat-cards">${['今天', '已标记'].map((t, i) => btn(i, t, icon(i ? 'bookmark' : 'timer') + '<span>' + t + '</span><b>' + (i ? 3 : 5) + '</b>')).join('')}</div><output></output>`;
    function change(i) {
      setSelected(el.firstElementChild, i);
      el.lastElementChild.textContent = ['晨跑、读书、取件等 5 项', '出发准备、订票、预订房间'][i];
    }
    click(el, change);
    change(0);
  }
  function status(el) {
    el.innerHTML = `${disk('activity')}<strong>设备状态良好</strong>${btn('start', '优化', '立即优化', 'class="primary"')}`;
    const [indicator, label, b] = el.children;
    b.onclick = () => {
      if (el.classList.contains('done')) {
        el.classList.remove('done');
        b.textContent = '立即优化';
        label.textContent = '设备状态良好';
        indicator.innerHTML = icon('activity');
      } else {
        b.disabled = true;
        b.textContent = '优化中…';
        indicator.innerHTML = dots();
        setTimeout(() => {
          b.disabled = false;
          b.textContent = '重置';
          el.classList.add('done');
          label.textContent = '已优化';
          indicator.innerHTML = icon('check');
          b.setAttribute('aria-label', '重置');
        }, 950);
      }
      b.setAttribute('aria-label', b.textContent);
    };
  }
  function gauge(el) {
    el.innerHTML = `<div class="arc"><svg viewBox="0 0 120 100" aria-hidden="true"><path pathLength="100" d="M18.43 84 A48 48 0 1 1 101.57 84"/><path pathLength="100" d="M18.43 84 A48 48 0 1 1 101.57 84"/></svg><output></output></div>${choices(['手机', '手表', '耳机'])}`;
    function update(i) {
      const n = [76, 42, 92][i];
      el.querySelector('output').textContent = n + '%';
      el.querySelector('path:last-child').style.strokeDasharray = n + ' 100';
    }
    options(el, update);
    update(0);
  }
  function pages(el) {
    el.innerHTML = `<div class="page-swipe"><strong></strong></div><div>${array(4, (i) => btn(i, '第 ' + (i + 1) + ' 页', '<i></i>'))}</div>`;
    let active = 0;
    const view = el.firstElementChild;
    function show(n) {
      active = (n + 4) % 4;
      view.dataset.slide = active;
      view.firstElementChild.textContent = ['晴朗　26°', '多云　23°', '微风　21°', '夜间　18°'][active];
      setSelected(el.lastElementChild, active);
    }
    drag(view, {
      end(d, cancel) {
        if (!cancel && Math.abs(d.dx) > 20) show(active - Math.sign(d.dx));
      },
    });
    click(el, (id) => show(+id));
    show(0);
  }
  function about(el) {
    el.innerHTML = `${glyph('info', 'app-window', '应用信息')}<img src="assets/atlas.svg" width="42" height="42" alt=""><strong>One UI Atlas</strong><output>演示版本 1.0</output>${btn('update', '检查更新', '检查更新', 'class="secondary"')}`;
    const b = el.lastElementChild,
      out = el.querySelector('output');
    click(el, (id) => {
      if (id === 'info') {
        tip(el, 'One UI 9 · 社区交互图鉴');
        return;
      }
      b.disabled = true;
      out.textContent = '正在检查…';
      setTimeout(() => {
        out.textContent = '已是最新版本';
        b.disabled = false;
      }, 850);
    });
  }
  function widget(el) {
    el.innerHTML = `<b>08:26</b>${btn('size', '切换小组件尺寸', icon('activity') + '<span>6,240</span><i></i>', 'aria-pressed="false"')}`;
    click(el, (id, b) => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
  }
  return {
    editbar,
    dual,
    divided,
    'to-top': (el) => scrollList(el, false),
    fab,
    tabs,
    drawer: (el) => paneList(el, true),
    dock,
    panes: (el) => paneList(el, false),
    checkbox: checks,
    chips,
    stepped,
    presets,
    bands,
    calendar,
    time: (el) => wheel(el, true),
    number: (el) => wheel(el, false),
    sleep,
    'color-picker': colorPicker,
    eyedropper,
    'app-picker': apps,
    refresh,
    progress,
    badge,
    index: indexList,
    'index-tip': indexTip,
    swipe,
    multiselect,
    fade: (el) => scrollList(el, true),
    snackbar,
    master,
    empty,
    banner,
    quick,
    stats,
    status,
    gauge,
    pages,
    about,
    widget,
  };
})();
