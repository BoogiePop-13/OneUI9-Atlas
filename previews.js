const icon = (name, extra = '') =>
  `<svg aria-hidden="true" class="icon ${extra}"><use href="assets/icons.svg#${name}"></use></svg>`;
const action = (id, label, symbol) =>
  `<button type="button" class="demo-icon" data-act="${id}" aria-label="${label}">${icon(symbol)}</button>`;

function toggleRow(label, initial) {
  return `<button type="button" class="setting-line" role="switch" aria-checked="${initial}" data-act="toggle">
    ${label}<span class="toggle"></span>
  </button>`;
}

function range(label, name, value) {
  return `<label class="range-line">${icon(name)}
    <input type="range" aria-label="${label}" value="${value}" style="--value:${value}%">
  </label>`;
}

const panels = {
  navigation: () => `<div class="dock glass">
    ${['首页', '收藏', '我的']
      .map(
        (name, i) => `<button type="button" data-act="tab" aria-pressed="${i === 0}">
      ${icon(['house', 'heart', 'user-round'][i])}${name}</button>`,
      )
      .join('')}
    </div>`,
  switch: () => `<div class="preview-card">${toggleRow('自动播放', true)}${toggleRow('循环播放', false)}</div>`,
  slider: () => `<div class="sliders">${range('亮度', 'sun', 72)}${range('音量', 'volume-2', 42)}</div>`,
  button: () => `<div class="buttons">
    <button data-act="save" class="primary">保存</button>
    <button data-act="cancel" class="secondary">取消</button>
  </div>`,
  toolbar: () => `<div class="top-pills">
    <div class="glass">${action('back', '返回', 'chevron-left')}</div>
    <div class="glass tools-group">${action('find', '搜索', 'search')}${action('tools', '更多', 'ellipsis-vertical')}</div>
    </div>
    <div class="mini-search glass" hidden>${icon('search')}<input type="search" aria-label="搜索照片" placeholder="搜索照片">${action('close-find', '关闭', 'x')}</div>
    <div class="photo-options glass" hidden><button data-act="photo">查看详情</button><button data-act="favorite">收藏图片</button></div>
    <button data-act="view-photo" class="gallery-return" hidden>${icon('image')}查看照片</button>`,
  menu: () => `<div class="menu-demo">
      ${action('more', '切换菜单', 'ellipsis-vertical')}
      <div class="mini-menu">
        <button data-act="command">${icon('pencil-line')}编辑</button>
        <button data-act="command">${icon('share-2')}分享</button>
        <button data-act="command">${icon('trash-2')}删除</button>
      </div></div>`,
  header: () => `<div class="collapse-area" tabindex="0" aria-label="上下滚动或拖动设置列表">
    <div class="hero-title" aria-hidden="true">设置</div>
    <button class="compact" aria-expanded="true" aria-label="切换设置标题">
      <span class="header-tool">${icon('chevron-left')}</span>
      <b><span>设置</span></b>
      <span class="header-tool">${icon('search')}</span>
    </button>
    <div class="header-list">${[
      '连接',
      '声音与振动',
      '通知',
      '显示',
      '壁纸和样式',
      '主题',
      '主屏幕',
      '锁定屏幕',
    ]
      .map(
        (name, i) =>
          `<div>${icon(['wifi', 'volume-2', 'bell', 'sun', 'image', 'palette', 'house', 'lock'][i])}${name}</div>`,
      )
      .join('')}</div>
  </div>`,
  settings: () => `<div class="settings-pages">
      <div class="preview-card">
        <button data-act="play-mode" class="setting-line no-recoil">播放方式<small>顺序播放</small></button>
        <div class="setting-line split"><button data-act="subpage" class="no-recoil">后台播放</button>
        <button data-act="toggle" role="switch" aria-label="开启后台播放" aria-checked="true"><span class="toggle"></span></button></div>
      </div>
      <div class="preview-card subpage" inert><button class="setting-line no-recoil" data-act="return">${icon('chevron-left')}后台播放</button>${toggleRow('熄屏后继续播放', true)}</div>
    </div>
    <div class="setting-feedback" role="group" aria-label="设置行按压效果">
      <button class="no-recoil" data-act="feedback" value="ripple" aria-pressed="true">灰色波纹</button>
      <button class="no-recoil" data-act="feedback" value="row" aria-pressed="false">整行灰阶</button>
    </div>`,
  dialog: () => `<button class="secondary" data-act="restore" hidden>打开对话框</button>
    <div class="ask preview-card"><b>移至回收站？</b><p>可在 30 天内恢复此项目。</p>
      <div><button data-act="answer">取消</button><button data-act="answer">移入</button></div>
    </div>`,
  search: () => `<div class="search-demo">
      <div class="input-wrap">${icon('search')}<input aria-label="搜索示例相册" type="search" placeholder="搜索相册">${action('reset-search', '清空', 'x')}</div>
      <output>山间 · 海岸 · 日落</output></div>`,
  choice: () => `<div class="preview-card choices" role="group" aria-label="排序规则">
    ${['按日期', '按名称', '按大小'].map((t, i) => `<button data-act="choose" aria-pressed="${i === 0}"><i></i>${t}</button>`).join('')}</div>`,
  sheet: () => `<button class="secondary" data-act="restore" hidden>打开底部面板</button>
    <div class="bottom-sheet">
      <button data-act="handle" aria-label="收起面板"><i></i></button><b>分享至</b>
      <div>${['链接', '蓝牙', '设备'].map((t, i) => `<button data-act="share">${icon(['link', 'bluetooth', 'smartphone'][i])}${t}</button>`).join('')}</div>
    </div>`,
  colors: () =>
    `<div class="swatches">${['#F3F3F5', '#FCFCFF', '#E4E4E7', '#010102', '#17171A', '#3A3A3D', '#387AFF']
      .map(
        (value, i) =>
          `<button style="--paint:${value}" aria-label="复制 ${value}" data-copy="${value}" class="chip-${i}"></button>`,
      )
      .join('')}</div>`,
  typography: () => `<div class="type-demo">
    <output>山河 Aa</output><div>${[13, 17, 34].map((n) => `<button data-act="type" aria-pressed="${n === 34}">${n}sp</button>`).join('')}</div></div>`,
  glass: () =>
    `<div class="glass-sample glass"><span>26dp</span><input aria-label="模糊半径" type="range" min="0" max="40" value="26" style="--value:65%"></div>`,
  press: () =>
    `<button data-act="play" class="play primary" aria-label="播放" aria-pressed="false">${icon('play')}</button>`,
  transition: () => `<div class="slide-stack">
    <button data-act="push">${icon('folder')}旅行相册 ${icon('chevron-right')}</button>
    <button data-act="pop" inert>${icon('chevron-left')}山间湖泊 ${icon('image')}</button>
    </div>`,
  scroll: () => `<div class="scroll-demo"><div class="dates"></div>
    <input type="range" aria-label="按日期快滚" min="1" max="26" value="6"></div>`,
};

function preview(entry) {
  if (entry.native) return nativePreview(entry);
  return `<div class="stage demo-${entry.id}" data-demo="${entry.id}" role="group" aria-label="${entry.name}交互示例">
    ${panels[entry.id]()}</div>`;
}

function chooseInGroup(button) {
  for (const peer of button.parentElement.querySelectorAll('button')) {
    peer.setAttribute('aria-pressed', String(peer === button));
  }
}

function changePanel(stage, closed) {
  const panel = stage.querySelector('.ask, .bottom-sheet');
  const reopen = stage.querySelector('[data-act="restore"]');
  panel.classList.toggle('shut', closed);
  panel.inert = closed;
  reopen.hidden = !closed;
  if (closed) reopen.focus({ preventScroll: true });
  else panel.querySelector('button').focus({ preventScroll: true });
}

function showPhoto(stage, active) {
  stage.querySelector('.top-pills').hidden = !active;
  stage.querySelector('.gallery-return').hidden = active;
  stage.querySelector('.photo-options').hidden = true;
  stage.classList.toggle('away', !active);
}

function searchAlbums(field) {
  const names = ['山间', '海岸', '日落'].filter((t) => t.includes(field.value.trim()));
  field.closest('.search-demo').querySelector('output').textContent = names.join(' · ') || '没有匹配的相册';
}

function displayDates(input) {
  const day = Number(input.value);
  const dates = input.parentElement.querySelector('.dates');
  dates.innerHTML = [0, 1, 2].map((i) => `<div>${icon('image')}6月${day + i}日</div>`).join('');
  input.setAttribute('aria-valuetext', `6月${day}日`);
}

function operatePreview(stage, button) {
  const act = button.dataset.act;
  switch (act) {
    case 'tab':
      chooseInGroup(button);
      button.parentElement.style.setProperty('--index', [...button.parentElement.children].indexOf(button));
      break;
    case 'toggle':
      button.setAttribute('aria-checked', String(button.getAttribute('aria-checked') !== 'true'));
      break;
    case 'cancel':
    case 'save':
      stage.querySelector('.primary').textContent = act === 'save' ? '已保存' : '保存';
      notify(act === 'save' ? '示例已保存' : '已取消');
      break;
    case 'back':
    case 'view-photo':
      showPhoto(stage, act === 'view-photo');
      break;
    case 'find':
    case 'close-find':
      stage.querySelector('.top-pills').hidden = act === 'find';
      stage.querySelector('.mini-search').hidden = act !== 'find';
      stage.querySelector('.photo-options').hidden = true;
      if (act === 'find') {
        stage.querySelector('input').value = '';
        stage.classList.remove('no-match');
        stage.querySelector('input').focus();
      }
      break;
    case 'tools': {
      const options = stage.querySelector('.photo-options');
      options.hidden = !options.hidden;
      break;
    }
    case 'favorite':
      button.textContent = button.textContent === '收藏图片' ? '取消收藏' : '收藏图片';
      stage.querySelector('.photo-options').hidden = true;
      notify(button.textContent === '取消收藏' ? '示例图片已收藏' : '已取消图片收藏');
      break;
    case 'photo':
      stage.querySelector('.photo-options').hidden = true;
      notify('湖畔小屋 · Luca Bravo / Unsplash');
      break;
    case 'more':
    case 'command': {
      const menu = stage.querySelector('.mini-menu');
      menu.inert = !menu.inert;
      stage.classList.toggle('closed', menu.inert);
      stage.querySelector('[data-act="more"]').setAttribute('aria-expanded', String(!menu.inert));
      if (act === 'command') notify('已选择“' + button.textContent.trim() + '”');
      break;
    }
    case 'feedback':
      chooseInGroup(button);
      break;
    case 'play-mode': {
      const mode = button.querySelector('small');
      mode.textContent = mode.textContent === '顺序播放' ? '随机播放' : '顺序播放';
      break;
    }
    case 'return':
    case 'subpage':
      stage.querySelector('.preview-card').inert = act === 'subpage';
      stage.querySelector('.subpage').inert = act !== 'subpage';
      stage.querySelector('.preview-card:not([inert]) button').focus({ preventScroll: true });
      break;
    case 'answer':
    case 'share':
    case 'handle':
    case 'restore':
      changePanel(stage, act !== 'restore');
      if (act === 'share' || act === 'answer') notify('示例操作 · ' + button.textContent.trim());
      break;
    case 'reset-search': {
      const input = stage.querySelector('input');
      input.value = '';
      searchAlbums(input);
      input.focus();
      break;
    }
    case 'choose':
      chooseInGroup(button);
      break;
    case 'type':
      chooseInGroup(button);
      stage.querySelector('output').style.fontSize = parseInt(button.textContent, 10) + 'px';
      break;
    case 'play': {
      const playing = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(playing));
      button.setAttribute('aria-label', playing ? '暂停' : '播放');
      button.innerHTML = icon(playing ? 'pause' : 'play');
      break;
    }
    case 'push':
    case 'pop': {
      const open = act === 'push';
      stage.classList.toggle('forward', open);
      const [parent, child] = stage.querySelectorAll('button');
      parent.inert = open;
      child.inert = !open;
      (open ? child : parent).focus({ preventScroll: true });
      break;
    }
  }
}

document.addEventListener('input', (event) => {
  const input = event.target;
  const stage = input.closest('.stage');
  if (!stage) return;
  if (input.type === 'range') {
    const amount = (input.valueAsNumber - Number(input.min)) / (Number(input.max || 100) - Number(input.min));
    input.style.setProperty('--value', amount * 100 + '%');
  }
  switch (stage.dataset.demo) {
    case 'glass':
      input.parentElement.style.setProperty('--blur', input.value + 'px');
      stage.querySelector('span').textContent = input.value + 'dp';
      break;
    case 'search':
      searchAlbums(input);
      break;
    case 'scroll':
      displayDates(input);
      break;
    case 'toolbar':
      stage.classList.toggle('no-match', !'湖畔小屋'.includes(input.value.trim()));
      break;
  }
});

// The title block and toolbar occupy the same scroll flow as the settings rows.
// Measure after layout so the card, expanded dialog and calculator use one motion model.
function setupHeader(box) {
  const hero = box.querySelector('.hero-title');
  const toolbar = box.querySelector('.compact');
  const clamp = (value) => Math.min(1, Math.max(0, value));
  box.style.setProperty('--bar-dp', headerSize(headerExample.height, headerExample.insets).expanded);

  let travel = 0;
  let barHeight = 0;
  let expanded = true;
  let drag = null;
  let touching = false;
  let dragged = false;
  let animation;
  let settleTimer;

  function draw() {
    const top = Math.max(0, box.scrollTop);
    if (!barHeight) return;
    const x = top / barHeight;
    // SESL9 CollapsingToolbarLayout uses two alpha ramps based on the entire bar.
    const large = travel === 0 ? 0 : clamp(1 - (100 * x) / (255 * 0.143));
    const small = top >= travel ? 1 : clamp((150 * (x - 0.35)) / (255 * 0.143));
    box.style.setProperty('--large-alpha', large);
    box.style.setProperty('--small-alpha', small);
    // Allow for fractional CSS pixels when the preview is scaled.
    toolbar.classList.toggle('floating', top > travel + 0.5);

    if (top === 0 || top >= travel) {
      expanded = travel > 0 && top === 0;
      toolbar.setAttribute('aria-expanded', String(expanded));
    }
  }

  function interrupt() {
    clearTimeout(settleTimer);
    animation?.cancel();
    animation = undefined;
  }

  function moveTo(target, velocity = 0) {
    interrupt();
    const from = box.scrollTop;
    const distance = target - from;
    if (reducedMotion.matches || Math.abs(distance) < 10) {
      box.scrollTop = target;
      draw();
      return;
    }

    // Drive the actual scroll position with a browser-evaluated easing curve.
    const speed = Math.abs(velocity);
    const duration = speed > 300 ? Math.min(450, Math.max(250, (3000 - speed) * 0.4)) : 250;
    const clock = box.animate([{}, {}], {
      duration,
      easing: 'cubic-bezier(0.17, 0.17, 0.2, 1)',
      fill: 'both',
    });
    animation = clock;
    function frame() {
      if (animation !== clock) return;
      if (!box.isConnected || clock.playState === 'finished') {
        interrupt();
        box.scrollTop = target;
        draw();
        return;
      }
      box.scrollTop = from + distance * clock.effect.getComputedTiming().progress;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function settle(velocity = 0) {
    if (touching || drag || animation || box.scrollTop <= 0 || box.scrollTop >= travel) return;
    const threshold = expanded ? 0.43 : 0.52;
    const collapse = Math.abs(velocity) > 300 ? velocity > 0 : box.scrollTop > travel * threshold;
    moveTo(collapse ? travel : 0, velocity);
  }

  function scheduleSettle() {
    clearTimeout(settleTimer);
    if (!drag && !touching && !animation) settleTimer = setTimeout(settle, 95);
  }

  const observer = new ResizeObserver(() => {
    if (!box.isConnected) {
      observer.disconnect();
      return;
    }
    if (!box.clientHeight) return;
    interrupt();
    const wasCompact = travel > 0 && box.scrollTop >= travel;
    const offset = box.scrollTop - travel;
    travel = hero.offsetHeight;
    barHeight = travel + toolbar.offsetHeight;
    toolbar.disabled = travel === 0;
    if (wasCompact) box.scrollTop = travel + offset;
    draw();
  });
  observer.observe(hero);
  observer.observe(toolbar);

  box.addEventListener(
    'scroll',
    () => {
      draw();
      scheduleSettle();
    },
    { passive: true },
  );
  box.addEventListener('wheel', interrupt, { passive: true });
  box.addEventListener('keydown', interrupt);
  box.addEventListener('click', (event) => {
    if (dragged && event.detail > 0) return;
    if (event.target.closest('.hero-title,.compact')) moveTo(box.scrollTop > travel / 2 ? 0 : travel);
  });

  // Native touch scrolling handles momentum. Settle only after the finger and momentum stop.
  box.addEventListener(
    'touchstart',
    () => {
      interrupt();
      touching = true;
    },
    { passive: true },
  );
  for (const type of ['touchend', 'touchcancel']) {
    box.addEventListener(
      type,
      (event) => {
        touching = event.touches.length > 0;
        scheduleSettle();
      },
      { passive: true },
    );
  }

  // Capture on the original control so a stationary click still reaches that control.
  box.addEventListener('pointerdown', (event) => {
    dragged = false;
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    interrupt();
    drag = { id: event.pointerId, y: event.clientY, top: box.scrollTop, time: event.timeStamp, velocity: 0 };
    const control = event.target.closest('.hero-title,.compact') || box;
    control.setPointerCapture(event.pointerId);
  });
  box.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return;
    const delta = drag.y - event.clientY;
    if (!dragged && Math.abs(delta) < 3) return;
    dragged = true;
    const next = drag.top + delta;
    const elapsed = Math.max(1, event.timeStamp - drag.time);
    drag.velocity = ((next - box.scrollTop) * 1000) / elapsed;
    drag.time = event.timeStamp;
    box.scrollTop = next;
  });
  box.addEventListener('lostpointercapture', (event) => {
    if (drag?.id !== event.pointerId) return;
    const { time, velocity } = drag;
    drag = null;
    if (dragged) settle(event.timeStamp - time < 90 ? velocity : 0);
  });
}

// Keep the feedback inside the action that was pressed, never across a split switch.
function setupSettingFeedback(stage) {
  const selector = '.settings-pages button, .ax-list > button.ax-row, .ax-separate > button.ax-row';
  let release;
  function press(event) {
    const key = event.key;
    if (key ? event.repeat || !['Enter', ' '].includes(key) : event.button !== 0 || !event.isPrimary) return;
    const row = event.target.closest(selector);
    if (!row || row.matches(':disabled, [role="switch"], [aria-disabled="true"]')) return;

    release?.();
    row.querySelector('.setting-ink')?.remove();
    const ink = document.createElement('span');
    ink.className = 'setting-ink';
    ink.setAttribute('aria-hidden', 'true');
    const slow = stage.classList.contains('slow') ? 3 : 1;
    const reduced = reducedMotion.matches;
    const ripple = stage.querySelector('.setting-feedback [value="ripple"][aria-pressed="true"]');
    if (ripple) ink.classList.add('radial');
    row.append(ink);
    if (!reduced && ripple) {
      const rect = row.getBoundingClientRect();
      const x = key ? rect.width / 2 : event.clientX - rect.left;
      const y = key ? rect.height / 2 : event.clientY - rect.top;
      const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
      const circle = (r) => `circle(${r}px at ${x}px ${y}px)`;
      ink.animate(
        { clipPath: [circle(0), circle(radius)] },
        {
          duration: 260 * slow,
          easing: 'cubic-bezier(.2, 0, .2, 1)',
        },
      );
    } else if (!reduced) {
      ink.animate({ opacity: [0, 1] }, 100 * slow);
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    const started = performance.now();
    release = (end) => {
      if (end?.type === 'keyup' && end.key !== key) return;
      if (end?.pointerId != null && end.pointerId !== event.pointerId) return;
      controller.abort();
      release = null;
      const cancelled = end?.type !== 'pointerup' && end?.type !== 'keyup';
      const delay = cancelled || reduced ? 0 : Math.max(0, 100 * slow - (performance.now() - started));
      // Let taps reach full strength, but don't flash when a press turns into a scroll.
      const opacity = cancelled ? Number(getComputedStyle(ink).opacity) : 1;
      const fade = ink.animate(
        { opacity: [opacity, 0] },
        {
          delay,
          duration: reduced ? 0 : (cancelled ? 100 : 350) * slow,
          easing: 'cubic-bezier(.17,.17,.67,1)',
        },
      );
      fade.onfinish = () => ink.remove();
    };
    window.addEventListener(key ? 'keyup' : 'pointerup', release, options);
    window.addEventListener('blur', release, options);
    row.addEventListener('blur', release, options);
    if (!key) {
      row.addEventListener('pointerleave', release, options);
      row.addEventListener('pointercancel', release, options);
    }
  }
  stage.addEventListener('pointerdown', press);
  stage.addEventListener('keydown', press);
}

function mountPreview(element) {
  if (!element.isConnected || element.dataset.mounted) return;
  const stage = element.parentElement;
  element.dataset.mounted = 'true';
  coreDemos[stage.dataset.demo](element);
}

const previewObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (records, observer) => {
          for (const { target, isIntersecting } of records) {
            if (!isIntersecting) continue;
            observer.unobserve(target);
            mountPreview(target);
          }
        },
        { rootMargin: '500px 0px' },
      )
    : null;

function setupPreviews(root) {
  root
    .querySelectorAll('.demo-settings, .demo-ax-pref-group, .demo-ax-pref-screen')
    .forEach(setupSettingFeedback);
  for (const element of root.querySelectorAll('.stage > :is(.spec, .supp-demo)')) {
    element.parentElement.classList.add('core-demo');
    if (root === gallery && previewObserver) previewObserver.observe(element);
    else mountPreview(element);
  }
  root.querySelectorAll('.scroll-demo input').forEach(displayDates);
  root.querySelectorAll('.collapse-area').forEach(setupHeader);
  root.querySelectorAll('[data-act="handle"]').forEach((handle) => {
    const panel = handle.parentElement;
    let start;
    handle.addEventListener('pointerdown', (event) => {
      start = event.clientY;
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', (event) => {
      if (start === undefined) return;
      panel.style.translate = '0 ' + Math.max(0, event.clientY - start) + 'px';
    });
    for (const type of ['pointerup', 'pointercancel'])
      handle.addEventListener(type, (event) => {
        const moved = event.clientY - start;
        start = undefined;
        panel.style.translate = '';
        if (type === 'pointerup' && moved > 25) changePanel(panel.closest('.stage'), true);
      });
  });
}
