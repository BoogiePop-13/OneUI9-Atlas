// Pinned paths use the same checkouts as the project index.
{
  const ax = libraries.find((item) => item.repo === coreRepos.ax);
  const compose = libraries.find((item) => item.repo === coreRepos.com);
  const seek = 'appcompat/appcompat/src/main/java/androidx/appcompat/widget/SeslAbsSeekBar.java';
  const source = (library, file, name) => ({
    type: library === ax ? 'SESL9' : '社区',
    name,
    url: `https://github.com/${library.repo}/blob/${library.revision}/${file}`,
  });
  Object.assign(sources, {
    滑杆尺寸: source(ax, 'appcompat/appcompat/src/main/res/values/dimens.xml#L391-L403', '滑杆与刻度尺寸'),
    滑杆扩展: source(ax, seek + '#L2180-L2237', '轨道按压动画'),
    滑块收放: source(ax, seek + '#L2413-L2465', '滑块收放动画'),
    竖向滑杆: source(ax, seek + '#L1489-L1523', '竖向滑杆'),
    刻度轨道: source(ax, seek + '#L2002-L2014', '分档轨道与刻度'),
    中点吸附: source(compose, compose.files.slider[1] + '#L44-L60', '滑杆中点吸附'),
    平衡轨道: source(compose, compose.files.slider[1] + '#L266-L315', '双向轨道填充'),
  });
  catalog.find((entry) => entry.id === 'slider').refs.push('滑杆尺寸', '滑杆扩展', '中点吸附');
}

// The five controls have separate values and never access the system mixer.
const sliderVariants = [
  {
    id: 'expand',
    name: '按压扩展',
    description: '按住时轨道从 14dp 加粗到 22dp，圆形滑块收起。',
    value: 58,
    source: '滑杆扩展',
    icon: 'volume-2',
  },
  {
    id: 'balance',
    name: '左右平衡',
    description: '从中点向两侧填充，拖到零点附近自动吸附。',
    value: -24,
    min: -100,
    source: '中点吸附',
    icon: 'sliders-horizontal',
  },
  {
    id: 'levels',
    name: '分档刻度',
    description: '拖动或点按圆点，滑块停在最近的一档。',
    value: 4,
    min: 1,
    max: 7,
    source: '刻度轨道',
    icon: 'activity',
  },
  {
    id: 'capsule',
    name: '图标内嵌胶囊',
    description: '没有独立滑块，整条胶囊都能拖动。',
    value: 66,
    icon: 'volume-2',
  },
  {
    id: 'vertical',
    name: '竖向音量',
    description: '向上增大，向下减小。按住时轨道加粗，松手后恢复。',
    value: 62,
    source: '竖向滑杆',
    icon: 'volume-2',
  },
];

function sliderComparison() {
  const panel = ({ id, name, description, value, min = 0, max = 100, source, icon: glyph }) => {
    const vertical = id === 'vertical';
    const reference = source
      ? external(sources[source].url, id === 'balance' ? 'OneCompose' : 'SESL9')
      : '<small>外观模拟</small>';
    return `<section class="slide-sample sample-${id}" data-slider="${id}">
      <div class="sample-head"><h2>${name}</h2><output for="mix-${id}"></output></div>
      <div class="mix-controls">
        ${id !== 'capsule' && id !== 'balance' ? icon(glyph) : ''}
        ${id === 'balance' ? '<span>左</span>' : ''}
        <div class="mix-rail">
          <div class="mix-track"><div class="mix-fill"></div>${id === 'capsule' ? icon(glyph) : ''}</div>
          <div class="mix-path">
            ${id === 'levels' ? Array.from({ length: max }, (_, i) => `<i style="left:${(i / (max - 1)) * 100}%"></i>`).join('') : ''}
            ${id === 'balance' ? '<i style="left:50%"></i>' : ''}
            ${id !== 'capsule' ? '<b class="mix-knob"></b>' : ''}
          </div>
          <input id="mix-${id}" type="range" aria-label="${name}" aria-orientation="${vertical ? 'vertical' : 'horizontal'}" min="${min}" max="${max}" step="1" value="${value}">
        </div>
        ${id === 'balance' ? '<span>右</span>' : ''}
      </div>
      <div class="sample-caption"><p>${description}</p>${reference}</div>
    </section>`;
  };
  return `<div class="mix-intro"><span>各滑动条独立调节，不改变设备音量。</span>
  <button type="button" data-reset-mix>重置全部</button></div>
  <div class="mix-layout"><div class="mix-column">${sliderVariants.slice(0, -1).map(panel).join('')}</div>
    ${panel(sliderVariants.at(-1))}</div>
    <div class="mix-notes">${external(sources.滑杆尺寸.url, 'SESL9 尺寸资源')}${external(sources.滑块收放.url, '滑块收放动画')}${external(sources.平衡轨道.url, '中点填充逻辑')}</div>`;
}

function setupComparison(root) {
  const inputs = root.querySelectorAll('.mix-rail input');
  function draw(input) {
    const sample = input.closest('[data-slider]');
    const type = sample.dataset.slider;
    const value = input.valueAsNumber;
    const portion = (value - Number(input.min)) / (Number(input.max) - Number(input.min));
    const label =
      type === 'balance'
        ? value === 0
          ? '居中'
          : (value < 0 ? '左 ' : '右 ') + Math.abs(value)
        : type === 'levels'
          ? value + ' / ' + input.max
          : value + '%';
    sample.style.setProperty('--position', portion * 100 + '%');
    sample.querySelector('output').value = label;
    input.setAttribute('aria-valuetext', type === 'levels' ? '第 ' + value + ' 档' : label);
  }
  for (const input of inputs) {
    const rail = input.parentElement;
    input.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !e.isPrimary) return;
      input.setPointerCapture(e.pointerId);
      rail.classList.add('adjusting');
    });
    input.addEventListener('lostpointercapture', () => rail.classList.remove('adjusting'));
    input.addEventListener('input', () => {
      if (
        input.id === 'mix-balance' &&
        rail.classList.contains('adjusting') &&
        Math.abs(input.valueAsNumber) <= 5
      )
        input.value = 0;
      draw(input);
    });
    draw(input);
  }
  root.querySelector('[data-reset-mix]').onclick = () => {
    for (const input of inputs) {
      input.value = input.defaultValue;
      draw(input);
    }
  };
}
