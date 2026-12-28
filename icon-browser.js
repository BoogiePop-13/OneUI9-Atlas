// Only the icon route loads the catalog. All previews use image URLs, never live upstream markup.
const iconBrowser = (() => {
  const rowsPerPage = 60;
  const mobile = matchMedia('(max-width: 900px)');
  const featured =
    'search back add more close settings home_outline share_outline copy_outline move_outline delete_outline edit_outline folder_outline gallery image_outline video_outline camera_outline album list list_grid list_sort heart_outline bookmark_outline download cloud info_outline go_to_top notification_outline calendar alarm_outline control_play control_pause sound_outline ic_notifications_vibrate ic_notifications_mute wifi bluetooth lock_outline contact_outline rotate_outline'.split(
      ' ',
    );
  const presets = [
    ['原色', ''],
    ['墨黑', '#181A20'],
    ['白色', '#FFFFFF'],
    ['蓝色', '#3478FA'],
    ['紫色', '#8659E9'],
    ['橙色', '#F37929'],
    ['绿色', '#139B79'],
  ];
  const normalize = (text) =>
    text
      .toLowerCase()
      .normalize('NFKC')
      .replace(/\.svg$/, '')
      .replace(/[\s_\-.]+/g, '');
  const imageURL = (source) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
  const sheet = document.createElement('dialog');
  sheet.id = 'glyph-sheet';
  sheet.setAttribute('aria-labelledby', 'glyph-mobile-title');
  document.body.append(sheet);

  let pending, items, categories, revision, current, shown, root;
  let page = 0,
    group = '',
    filename = false,
    tint = '',
    size = 24,
    format = 'svg',
    words = '',
    seq = 0;
  let inspector,
    exportText = '',
    exportName = '';
  const repo = 'https://github.com/thatjoshguy67/oneui-icons';
  const manual = 'https://github.com/BoogiePop-13/OneUI9-Atlas/blob/main/docs/icon-library.md';

  async function readCatalog() {
    const embedded = document.getElementById('embedded-icons');
    if (embedded) return JSON.parse(embedded.textContent);
    const response = await fetch('assets/oneui/catalog.json?v=35dc3c38');
    if (!response.ok) throw new Error('Icon catalog ' + response.status);
    return response.json();
  }

  async function loadData() {
    const catalog = await readCatalog();
    revision = catalog.commit;
    categories = catalog.categories;
    items = Object.entries(catalog.icons).map(([id, [label, category, aliases, svg]]) => {
      const i = featured.indexOf(id);
      return {
        id,
        label,
        category,
        svg,
        safeLabel: label.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;'),
        rank: i < 0 ? featured.length : i,
        key: normalize(id),
        local: normalize(label),
        tags: normalize(aliases + ' ' + category),
        monochrome:
          !/(?:fill|stroke|stop-color)="(?!#000(?:000)?\b|black|currentColor|none|rgb\(0,\s*0,\s*0\))[^"]+"/i.test(
            svg,
          ),
      };
    });
    items.sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id, 'en'));
  }

  function findMatches() {
    const tokens = words.trim().split(/\s+/).map(normalize).filter(Boolean);
    const hits = [];
    for (const item of items) {
      if (group && item.category !== group) continue;
      let score = 0;
      for (const token of tokens) {
        if (item.key === token || item.local === token) continue;
        if (item.key.startsWith(token) || item.local.startsWith(token)) score += 1;
        else if (item.key.includes(token) || item.local.includes(token)) score += 2;
        else if (item.tags.includes(token)) score += 3;
        else {
          score = -1;
          break;
        }
      }
      if (score >= 0) hits.push({ item, score });
    }
    return hits.sort((a, b) => a.score - b.score).map((hit) => hit.item);
  }

  const action = (key, title, symbol) =>
    `<button class="icon-button" type="button" data-ib="${key}" title="${title}" aria-label="${title}">${icon(symbol)}</button>`;
  function buildPage() {
    root.innerHTML = `<div class="ib-shell">
      <div class="ib-list">
        <div class="ib-tools">
          <label class="ib-category">${icon('sliders-horizontal')}
            <select aria-label="图标分类"><option value="">全部分类</option>${categories.map((c) => `<option>${c}</option>`).join('')}</select>
            ${icon('chevron-right')}
          </label>
          <div class="ib-switch" role="group" aria-label="图标名称">
            <button data-ib="zh">中文名</button><button data-ib="en">文件名</button>
          </div>
        </div>
        <div class="ib-grid" aria-label="图标列表"></div>
        <div class="ib-pages"></div>
      </div>
      <aside class="ib-side" aria-label="图标预览与导出"></aside>
    </div>`;
    root.querySelector('.ib-category select').value = group;
    root.querySelector('.ib-shell').addEventListener('click', handleClick);
    root.querySelector('.ib-shell').addEventListener('change', (e) => {
      if (e.target.matches('.ib-category select')) {
        group = e.target.value;
        page = 0;
        drawList();
      }
      if (e.target.matches('.ib-pages select')) jump(+e.target.value);
    });
  }

  function drawList(focusID) {
    shown = findMatches();
    const position = focusID ? shown.findIndex((x) => x.id === focusID) : -1;
    const total = Math.ceil(shown.length / rowsPerPage);
    page = position >= 0 ? Math.floor(position / rowsPerPage) : Math.max(0, Math.min(total - 1, page));
    const first = page * rowsPerPage,
      visible = shown.slice(first, first + rowsPerPage);
    current = visible.find((x) => x.id === (focusID || current?.id)) || visible[0];
    document.querySelector('.total').textContent = shown.length.toLocaleString('en-US');
    root.querySelector('[data-ib=zh]').setAttribute('aria-pressed', !filename);
    root.querySelector('[data-ib=en]').setAttribute('aria-pressed', filename);
    const grid = root.querySelector('.ib-grid');
    grid.innerHTML =
      visible
        .map(
          (
            item,
          ) => `<button type="button" data-glyph="${item.id}" aria-label="${item.safeLabel} · ${item.id}.svg" title="${item.safeLabel} · ${item.id}.svg" aria-pressed="${current === item}">
      <img src="${imageURL(item.svg)}" width="32" height="32" alt="" class="${item.monochrome ? 'ib-mono' : ''}" decoding="async">
      <span>${filename ? item.id : item.safeLabel.replace(/（(线框|实心)）$/, '·$1')}</span></button>`,
        )
        .join('') ||
      `<div class="empty">${icon('search-x')}<h2>没有找到图标</h2><p>换个名称，或清除当前分类和关键词。</p><button class="primary" data-ib="reset">清除筛选</button></div>`;
    const nav = root.querySelector('.ib-pages');
    nav.hidden = total <= 1;
    nav.innerHTML = `<span>${first + 1}–${first + visible.length} / ${shown.length.toLocaleString('en-US')}</span>
      <div>${action('prev', '上一页', 'chevron-left')}
      <select aria-label="图标页码">${Array.from({ length: total }, (_, i) => `<option value="${i}" ${i === page ? 'selected' : ''}>第 ${i + 1} 页</option>`).join('')}</select>
      ${action('next', '下一页', 'chevron-right')}</div>`;
    nav.querySelector('[data-ib=prev]').disabled = page === 0;
    nav.querySelector('[data-ib=next]').disabled = page + 1 >= total;
    root.querySelector('.ib-shell').classList.toggle('no-icons', !current);
    if (current && !mobile.matches) showInspector();
    else if (!current) root.querySelector('.ib-side').replaceChildren();
  }

  function jump(index) {
    page = index;
    drawList();
    window.scrollTo({ top: 0, behavior: 'instant' });
    root.querySelector('[data-glyph]')?.focus({ preventScroll: true });
  }

  function setActive() {
    root
      .querySelectorAll('[data-glyph]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.glyph === current.id));
    showInspector();
  }
  function selectIcon(id) {
    const selection = shown.find((x) => x.id === id);
    if (!selection) return;
    current = selection;
    if (mobile.matches && !sheet.open) {
      history.pushState({ atlasGlyph: true }, '', '#/icons/' + id);
    }
    setActive();
  }

  // Keep the intrinsic viewBox and all transparency. Tint painted shapes, never clip/mask geometry.
  function customize(text, color, edge) {
    const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    const [, , w, h] = svg.getAttribute('viewBox').trim().split(/[ ,]+/).map(Number);
    const factor = edge / Math.max(w, h);
    svg.setAttribute('width', Number((w * factor).toFixed(5)));
    svg.setAttribute('height', Number((h * factor).toFixed(5)));
    if (color) {
      if (!svg.hasAttribute('fill') || svg.getAttribute('fill') !== 'none') svg.setAttribute('fill', color);
      for (const node of svg.querySelectorAll('path,rect,stop')) {
        if (node.closest('mask,clipPath')) continue;
        for (const attribute of ['fill', 'stroke', 'stop-color']) {
          const value = node.getAttribute(attribute);
          if (value && value !== 'none' && !value.startsWith('url(')) node.setAttribute(attribute, color);
        }
      }
    }
    return new XMLSerializer().serializeToString(svg);
  }

  function showInspector() {
    const small = mobile.matches;
    const box = small ? sheet : root.querySelector('.ib-side');
    if (!current || !box) return;
    box.innerHTML = `<div class="ib-inspector">
       <div class="ib-name"><div><h2 id="${small ? 'glyph-mobile-title' : 'glyph-desktop-title'}">${current.safeLabel}</h2>
       <span title="${current.id}.svg">${current.id}.svg</span></div>
       ${action('copyname', '复制文件名', 'copy')}${small ? action('close', '关闭预览', 'x') : ''}</div>
       <div class="ib-art">
         <img alt="${current.safeLabel}预览">
         ${action('contrast', '切换预览底色', 'sun')}
       </div>
       <div class="ib-adjust">
         <div class="ib-line"><label for="ib-size-${small}">尺寸</label><output></output></div>
         <input id="ib-size-${small}" type="range" aria-label="图标长边" min="12" max="96" step="1" value="${size}">
         <div class="ib-line"><span>颜色</span><input type="text" class="ib-hex" aria-label="十六进制颜色" placeholder="原色" maxlength="7" spellcheck="false" autocomplete="off"></div>
         <div class="ib-swatches" role="group" aria-label="导出颜色">
          ${presets.map(([label, value]) => `<button data-paint="${value}" aria-label="${label}" title="${label}" style="--paint:${value || 'transparent'}">${value ? '' : label}</button>`).join('')}
          <label class="ib-picker" title="自定义颜色"><input type="color" aria-label="自定义颜色" value="${tint || '#3478FA'}"></label>
         </div>
         <div class="ib-switch ib-format" role="group" aria-label="文件格式">
          <button data-format="svg">SVG</button><button data-format="xml">Android XML</button>
         </div>
         <div class="ib-buttons">
          <button data-ib="copy">${icon('copy')}复制 SVG</button>
          <button data-ib="download">${icon('download')}下载 SVG</button>
         </div>
         <p class="ib-hint" hidden></p>
       </div>
       <div class="ib-foot"><span>${current.category}</span>${external(`${repo}/blob/${revision}/SVG/${current.id}.svg`, '查看原图')}</div>
    </div>${small ? '<div class="modal-notice" role="status"></div>' : ''}`;
    inspector = box.querySelector('.ib-inspector');
    inspector.querySelector('[type=range]').oninput = (e) => {
      size = e.target.valueAsNumber;
      updatePreview();
    };
    inspector.querySelector('[type=color]').oninput = (e) => setTint(e.target.value);
    const hex = inspector.querySelector('.ib-hex');
    hex.oninput = () => {
      if (/^#?[\da-f]{6}$/i.test(hex.value)) setTint(hex.value);
      else if (!hex.value) setTint('');
    };
    hex.onchange = () => {
      if (/^#?[\da-f]{3}$/i.test(hex.value))
        setTint(
          hex.value
            .replace('#', '')
            .split('')
            .map((c) => c + c)
            .join(''),
        );
      else hex.value = tint;
    };
    hex.onkeydown = (e) => {
      if (e.key === 'Enter') hex.blur();
    };
    setTint(tint);
    if (small && !sheet.open) sheet.showModal();
  }

  function setTint(value) {
    tint = value ? '#' + value.replace('#', '').toUpperCase() : '';
    const field = inspector.querySelector('.ib-hex');
    if (field !== document.activeElement) field.value = tint;
    inspector.querySelector('[type=color]').value = tint || '#3478fa';
    inspector
      .querySelectorAll('[data-paint]')
      .forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.paint === tint));
    const rgb = tint
      ? tint
          .slice(1)
          .match(/../g)
          .map((x) => parseInt(x, 16))
      : null;
    const needsDark = rgb ? rgb[0] * 0.299 + rgb[1] * 0.587 + rgb[2] * 0.114 > 187 : false;
    inspector.querySelector('.ib-art').classList.toggle('dark-board', needsDark);
    updatePreview();
  }
  function updatePreview() {
    const customized = customize(current.svg, tint, size);
    const img = inspector.querySelector('.ib-art img');
    const android = format === 'xml';
    const range = inspector.querySelector('[type=range]');
    const short = android ? 'XML' : 'SVG';
    img.src = imageURL(customized);
    const previewSize = Math.min(132, size * 2.5);
    img.style.width = img.style.height = previewSize + 'px';
    inspector.querySelector('output').value = size + (android ? ' dp' : ' px');
    range.style.setProperty('--ib-range', ((size - 12) / 84) * 100 + '%');
    inspector
      .querySelectorAll('[data-format]')
      .forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.format === format));
    const msg = inspector.querySelector('.ib-hint');
    const copy = inspector.querySelector('[data-ib=copy]');
    const download = inspector.querySelector('[data-ib=download]');
    copy.lastChild.nodeValue = '复制 ' + short;
    download.lastChild.nodeValue = '下载 ' + short;
    msg.hidden = !android;
    try {
      exportText = android ? window.atlasVector(customized, size) : customized + '\n';
      exportName = android ? 'ic_oui_' + current.id + '.xml' : current.id + '.svg';
      if (android)
        msg.textContent = window.atlasVectorNote(customized) || '建议使用 Android 7.0 及以上版本（API 24+）。';
      copy.disabled = download.disabled = false;
    } catch {
      exportText = '';
      copy.disabled = download.disabled = true;
      msg.hidden = false;
      msg.textContent = '该图标转换失败，请切换为 SVG。';
    }
  }
  function downloadFile() {
    if (!exportText) return;
    const blob = new Blob([exportText], {
      type: format === 'xml' ? 'application/xml;charset=utf-8' : 'image/svg+xml;charset=utf-8',
    });
    const a = document.createElement('a');
    a.download = exportName;
    a.href = URL.createObjectURL(blob);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }

  function handleClick(event) {
    const b = event.target.closest('button');
    if (!b) return;
    if (b.dataset.glyph) return selectIcon(b.dataset.glyph);
    if (b.hasAttribute('data-paint')) return setTint(b.dataset.paint);
    if (b.dataset.format) {
      format = b.dataset.format;
      updatePreview();
      return;
    }
    switch (b.dataset.ib) {
      case 'reset':
        group = '';
        page = 0;
        query.value = '';
        render();
        break;
      case 'zh':
      case 'en':
        filename = b.dataset.ib === 'en';
        drawList();
        break;
      case 'prev':
      case 'next':
        jump(page + (b.dataset.ib === 'prev' ? -1 : 1));
        break;
      case 'close':
        dismiss();
        break;
      case 'contrast':
        inspector.querySelector('.ib-art').classList.toggle('dark-board');
        break;
      case 'copyname':
        copyValue(current.id + '.svg');
        break;
      case 'copy':
        if (exportText) copyValue(exportText);
        break;
      case 'download':
        downloadFile();
        break;
    }
  }

  function dismiss() {
    if (history.state?.atlasGlyph) {
      history.back();
      return;
    }
    history.replaceState(null, '', '#/icons');
    sheet.close();
  }
  sheet.addEventListener('click', (event) => {
    if (event.target === sheet) {
      const b = sheet.getBoundingClientRect();
      if (
        event.clientX < b.left ||
        event.clientX > b.right ||
        event.clientY < b.top ||
        event.clientY > b.bottom
      )
        dismiss();
    } else handleClick(event);
  });
  sheet.addEventListener('cancel', (e) => {
    e.preventDefault();
    dismiss();
  });
  mobile.addEventListener('change', () => {
    if (!root || !current || !root.querySelector('.ib-shell')) return;
    if (mobile.matches) root.querySelector('.ib-side').replaceChildren();
    else {
      if (sheet.open) sheet.close();
      sheet.replaceChildren();
      showInspector();
    }
  });

  async function renderPage(container, search, id) {
    const token = ++seq;
    const fresh = !container.querySelector('.ib-shell');
    root = container;
    if (!items) {
      root.innerHTML = '<p class="ib-loading" role="status">正在载入图标…</p>';
      try {
        pending ??= loadData();
        await pending;
      } catch {
        pending = null;
        if (seq !== token) return;
        root.innerHTML =
          '<div class="empty"><h2>图标未能加载</h2><button class="primary">重新加载</button></div>';
        root.querySelector('button').onclick = () => renderPage(container, search, id);
        return;
      }
    }
    if (seq !== token) return;
    if (fresh) {
      page = 0;
      group = '';
      buildPage();
    } else if (!id && sheet.open) {
      sheet.close();
      return;
    }
    if (words !== search) page = 0;
    words = search;
    drawList(id);
    if (mobile.matches && id && current?.id === id) showInspector();
  }
  function leave() {
    ++seq;
    if (sheet.open) sheet.close();
    root = null;
    inspector = null;
    sheet.replaceChildren();
  }
  return { renderPage, leave, manual };
})();
