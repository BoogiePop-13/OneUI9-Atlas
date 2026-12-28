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
    粗胶囊滑动条: {
      type: '社区',
      name: 'OneUI9-Toolkit · OneUIThickSlider',
      url: 'https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/OneUIThickSlider.java#L130-L261',
    },
    滑杆尺寸: source(ax, 'appcompat/appcompat/src/main/res/values/dimens.xml#L391-L403', '滑杆与刻度尺寸'),
    滑杆扩展: source(ax, seek + '#L2180-L2237', '轨道按压动画'),
    滑块收放: source(ax, seek + '#L2413-L2465', '滑块收放动画'),
    竖向滑杆: source(ax, seek + '#L1489-L1523', '竖向滑杆'),
    刻度轨道: source(ax, seek + '#L2002-L2014', '分档轨道与刻度'),
    中点吸附: source(compose, compose.files.slider[1] + '#L44-L60', '滑杆中点吸附'),
    平衡轨道: source(compose, compose.files.slider[1] + '#L266-L315', '双向轨道填充'),
  });
  catalog.find((entry) => entry.id === 'slider').refs.push('滑杆尺寸', '滑杆扩展', '中点吸附', '粗胶囊滑动条');
}

// Each control has an independent preview value.
const sliderVariants = [
  {
    id: 'thick-brightness',
    name: '横向胶囊 · 亮度',
    tab: '横向亮度',
    description: '轨道高 52dp，点右端的三点可调整显示。',
    value: 58,
    source: '粗胶囊滑动条',
    icon: 'sun',
    thick: true,
  },
  {
    id: 'thick-volume',
    name: '竖向胶囊 · 音量',
    tab: '竖向音量',
    description: '轨道宽 68dp，从底部向上填充。',
    value: 64,
    source: '粗胶囊滑动条',
    icon: 'volume-2',
    thick: true,
    vertical: true,
  },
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
    id: 'vertical',
    vertical: true,
    name: '竖向音量',
    description: '向上增大，向下减小。按住时轨道加粗，松手后恢复。',
    value: 62,
    source: '竖向滑杆',
    icon: 'volume-2',
  },
];

// The comparison, a gallery card and its open detail can coexist in the same document.
let capsuleSerial = 0;
function thickSlider({ id, name, description, value, source, icon: glyph, vertical }, embedded = false) {
  const key = embedded ? `${id}-${++capsuleSerial}` : id;
  return `<section class="slide-sample thick-sample ${vertical ? 'thick-vertical' : 'thick-horizontal'}" data-slider="${id}" aria-label="${name}">
    ${embedded ? '' : `<div class="sample-head"><h2>${name}</h2></div>`}
    <div class="mix-controls">
      <div class="mix-rail">
        <div class="mix-track">
          <div class="mix-fill"></div>
          ${icon(glyph)}
          <output for="mix-${key}"></output>
        </div>
        <input type="range" id="mix-${key}" aria-label="${name}" min="0" max="100" value="${value}"
          aria-orientation="${vertical ? 'vertical' : 'horizontal'}">
        <button type="button" class="thick-more no-recoil" aria-label="${name}选项" popovertarget="options-${key}">
          ${icon('ellipsis-vertical')}
        </button>
        <div id="options-${key}" class="thick-options" popover>
          <label>显示图标<input type="checkbox" name="glyph" checked></label>
          <label>显示数值<input type="checkbox" name="number" checked></label>
          <label>80% 警示区<input type="checkbox" name="warning"></label>
        </div>
      </div>
    </div>
    ${embedded ? '' : `<div class="sample-caption"><p>${description}</p>${external(sources[source].url, 'OneUIThickSlider')}</div>`}
  </section>`;
}

function sliderComparison() {
  const panel = (variant) => {
    if (variant.thick) return thickSlider(variant);
    const { id, name, description, value, min = 0, max = 100, source, icon: glyph, vertical } = variant;
    const reference = external(sources[source].url, id === 'balance' ? 'OneCompose' : 'SESL9');
    return `<section class="slide-sample sample-${id}" data-slider="${id}">
      <div class="sample-head"><h2>${name}</h2><output for="mix-${id}"></output></div>
      <div class="mix-controls">
        ${id === 'balance' ? '<span>左</span>' : icon(glyph)}
        <div class="mix-rail">
          <div class="mix-track"><div class="mix-fill"></div></div>
          <div class="mix-path">
            ${id === 'levels' ? Array.from({ length: max }, (_, i) => `<i style="left:${(i / (max - 1)) * 100}%"></i>`).join('') : ''}
            ${id === 'balance' ? '<i style="left:50%"></i>' : ''}
            <b class="mix-knob"></b>
          </div>
          <input id="mix-${id}" type="range" aria-label="${name}" aria-orientation="${vertical ? 'vertical' : 'horizontal'}" min="${min}" max="${max}" step="1" value="${value}">
        </div>
        ${id === 'balance' ? '<span>右</span>' : ''}
      </div>
      <div class="sample-caption"><p>${description}</p>${reference}</div>
    </section>`;
  };
  return `<div class="mix-intro"><span>各滑动条独立调节，仅用于预览。</span>
  <button type="button" data-reset-mix>重置全部</button></div>
  <div class="mix-layout">
    <div class="mix-column">${sliderVariants.filter((v) => !v.vertical).map(panel).join('')}</div>
    <div class="mix-upright">${sliderVariants.filter((v) => v.vertical).map(panel).join('')}</div>
  </div>
    <div class="mix-notes">${external(sources.滑杆尺寸.url, 'SESL9 尺寸资源')}${external(sources.滑块收放.url, '滑块收放动画')}${external(sources.平衡轨道.url, '中点填充逻辑')}</div>`;
}

function setupComparison(root) {
  const inputs = root.querySelectorAll('.mix-rail input[type="range"]');
  // Compare the fill edge with the center of each inset control, including after a resize.
  function updateContrast(rail) {
    const input = rail.querySelector('input[type="range"]');
    const track = rail.querySelector('.mix-track');
    const vertical = input.getAttribute('aria-orientation') === 'vertical';
    const length = vertical ? track.clientHeight : track.clientWidth;
    const fill = length * input.valueAsNumber / 100;
    track.querySelector('.icon').classList.toggle('on-fill', fill >= (vertical ? 34 : 26));
    track.querySelector('output').classList.toggle('on-fill', fill >= length - (vertical ? 76 : 82));
    rail.querySelector('.thick-more').classList.toggle('on-fill', fill >= length - 28);
  }
  const railSize = new ResizeObserver((entries) => {
    for (const entry of entries) updateContrast(entry.target);
  });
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
    const options = sample.querySelector('.thick-options');
    const output = sample.querySelector('output');
    if (options) {
      const warning = options.querySelector('[name=warning]').checked;
      sample.classList.toggle('has-warning', warning);
      sample.classList.toggle('at-warning', warning && value >= 80);
      sample.querySelector('.mix-track > .icon').toggleAttribute('hidden', !options.querySelector('[name=glyph]').checked);
      output.hidden = !options.querySelector('[name=number]').checked;
      output.value = value;
      updateContrast(input.parentElement);
    } else {
      output.value = label;
    }
    input.setAttribute('aria-valuetext', type === 'levels' ? '第 ' + value + ' 档' : label);
  }
  for (const input of inputs) {
    const rail = input.parentElement;
    const options = rail.querySelector('.thick-options');
    if (options) {
      railSize.observe(rail);
      options.addEventListener('change', () => draw(input));
    }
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
  const reset = root.querySelector('[data-reset-mix]');
  if (!reset) return;
  reset.onclick = () => {
    for (const option of root.querySelectorAll('.thick-options input')) option.checked = option.defaultChecked;
    for (const input of inputs) {
      input.value = input.defaultValue;
      draw(input);
    }
  };
}
