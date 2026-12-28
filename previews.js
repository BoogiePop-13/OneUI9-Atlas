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
  header: () => `<div class="collapse-area" tabindex="0" aria-label="滚动或点击设置标题">
    <button class="hero-title" data-act="collapse">设置</button>
    <button class="compact" data-act="collapse">${icon('chevron-left')}<b>设置</b>${icon('search')}</button>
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
  settings: () => `<div class="preview-card">
      <button data-act="play-mode" class="setting-line">播放方式<small>顺序播放</small></button>
      <div class="setting-line split"><button data-act="subpage">后台播放</button>
      <button data-act="toggle" role="switch" aria-label="开启后台播放" aria-checked="true"><span class="toggle"></span></button></div>
    </div>
    <div class="preview-card subpage" hidden><button class="setting-line" data-act="return">${icon('chevron-left')}后台播放</button>${toggleRow('熄屏后继续播放', true)}</div>`,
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
    case 'collapse': {
      const box = button.parentElement;
      box.scrollTo({
        top: box.scrollTop > 40 ? 0 : 100,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
      break;
    }
    case 'play-mode': {
      const mode = button.querySelector('small');
      mode.textContent = mode.textContent === '顺序播放' ? '随机播放' : '顺序播放';
      break;
    }
    case 'return':
    case 'subpage':
      stage.querySelector('.preview-card').hidden = act === 'subpage';
      stage.querySelector('.subpage').hidden = act !== 'subpage';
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

function setupPreviews(root) {
  root.querySelectorAll('.scroll-demo input').forEach(displayDates);
  root.querySelectorAll('.collapse-area').forEach((box) => {
    box.addEventListener(
      'scroll',
      () => {
        box.style.setProperty('--fold', Math.min(1, box.scrollTop / 88));
      },
      { passive: true },
    );
  });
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
