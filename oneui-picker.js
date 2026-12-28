// Keep Atlas's own selects as the source of truth. Demos retain their original controls.
(() => {
  if (!window.HTMLDialogElement?.prototype.showModal) return;
  const triggers = '.ib-category select, .ib-pages select, #library-topic, #core-kind, select[data-variant]';
  const small = matchMedia('(max-width: 840px)');
  const dialog = document.createElement('dialog');
  dialog.className = 'atlas-picker';
  dialog.innerHTML = `
    <div class="picker-head">
      <h2></h2>
      <button type="button" class="icon-button" aria-label="关闭选择面板">${icon('x')}</button>
    </div>
    <label class="picker-search">${icon('search')}
      <input type="search" placeholder="搜索组件" aria-label="搜索组件" autocomplete="off" />
    </label>
    <div class="picker-list" role="listbox" tabindex="0" autofocus></div>
    <p role="status" hidden>没有匹配的组件</p>`;
  document.body.append(dialog);
  const list = dialog.querySelector('.picker-list');
  const search = dialog.querySelector('input');
  const empty = dialog.querySelector('[role=status]');
  let source, active, rows;

  function position() {
    if (!dialog.open) return;
    if (!source.isConnected) return finish();
    if (small.matches) {
      const view = window.visualViewport;
      const inset = view ? Math.max(0, innerHeight - view.height - view.offsetTop) : 0;
      dialog.style.setProperty('--keyboard', inset + 'px');
      return;
    }
    const rect = source.getBoundingClientRect();
    const above = rect.top - 20;
    const below = window.innerHeight - rect.bottom - 20;
    const flip = below < Math.min(430, source.options.length * 44 + 16) && above > below;
    const width = Math.max(rect.width, source.matches('#library-topic, [data-variant]') ? 336 :
      source.closest('.ib-pages') ? 154 : 204);
    const fits = rect.left + width <= document.documentElement.clientWidth - 12;
    const left = Math.max(12, fits ? rect.left : rect.right - width);
    dialog.style.setProperty('--picker-width', width + 'px');
    dialog.style.setProperty('--picker-left', left + 'px');
    dialog.style.setProperty('--picker-space', Math.max(100, flip ? above : below) + 'px');
    dialog.style.setProperty('--picker-edge', (flip ? innerHeight - rect.top : rect.bottom) + 8 + 'px');
    dialog.classList.toggle('above', flip);
  }

  function highlight(row) {
    active?.classList.remove('highlight');
    active = row;
    if (!row) {
      list.removeAttribute('aria-activedescendant');
      return;
    }
    row.classList.add('highlight');
    list.setAttribute('aria-activedescendant', row.id);
    const top = row.offsetTop;
    const end = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (end > list.scrollTop + list.clientHeight) list.scrollTop = end - list.clientHeight;
  }

  function open(select, keyboard) {
    if (dialog.open || !select.options.length) return;
    source = select;
    const title = source.getAttribute('aria-label');
    dialog.setAttribute('aria-label', title);
    dialog.classList.toggle('from-keyboard', keyboard);
    dialog.querySelector('h2').textContent = title;
    list.setAttribute('aria-label', title);
    search.value = '';
    search.parentElement.hidden = source.id !== 'library-topic';
    const terms = source.id === 'library-topic' ? new Map(catalog.map(entry => [entry.id, entry.en])) : null;
    empty.hidden = true;
    rows = Array.from(source.options, option => {
      const row = document.createElement('div');
      row.setAttribute('role', 'option');
      row.id = 'atlas-option-' + option.index;
      row.dataset.index = option.index;
      if (terms) row.dataset.terms = [option.label, option.value, terms.get(option.value)].join(' ').toLowerCase();
      row.setAttribute('aria-selected', option.selected);
      row.textContent = option.label;
      if (option.selected) row.insertAdjacentHTML('beforeend', icon('check'));
      return row;
    });
    list.replaceChildren(...rows);
    source.focus({ preventScroll: true });
    source.setAttribute('aria-expanded', 'true');
    dialog.showModal();
    position();
    list.scrollTop = 0;
    highlight(rows[source.selectedIndex] || rows[0]);
  }

  function finish(choice) {
    if (!dialog.open) return;
    const select = source;
    source = active = rows = null;
    select.removeAttribute('aria-expanded');
    dialog.close();
    if (!choice || !select.isConnected || choice.getAttribute('aria-selected') === 'true') return;
    select.selectedIndex = Number(choice.dataset.index);
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Suppress the native mouse popup, then handle touch, mouse and accessibility clicks alike.
  document.addEventListener('mousedown', event => {
    if (event.button === 0 && event.target.matches(triggers)) event.preventDefault();
  });
  document.addEventListener('click', event => {
    if (!event.target.matches(triggers)) return;
    event.preventDefault();
    open(event.target, false);
  });
  document.addEventListener('keydown', event => {
    if (!event.target.matches(triggers) || event.ctrlKey || event.metaKey) return;
    if ([' ', 'Enter', 'ArrowDown', 'ArrowUp', 'F4'].includes(event.key)) {
      event.preventDefault();
      open(event.target, true);
    }
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    finish();
  });
  dialog.addEventListener('click', event => {
    const row = event.target.closest('[role=option]');
    if (row) return finish(row);
    if (event.target.closest('button')) return finish();
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) finish();
  });
  search.addEventListener('input', () => {
    const term = search.value.trim().toLowerCase();
    for (const row of rows) row.hidden = !row.dataset.terms.includes(term);
    const match = rows.find(row => !row.hidden);
    empty.hidden = !!match;
    highlight(match);
  });
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.isComposing) return;
    dialog.classList.add('from-keyboard');
    const key = event.key;
    if (key === 'Enter' || (key === ' ' && event.target === list)) {
      if (event.target.closest('button')) return;
      event.preventDefault();
      if (active) finish(active);
      return;
    }
    if (event.target !== list && !['ArrowUp', 'ArrowDown'].includes(key)) return;
    if (!search.parentElement.hidden && key.length === 1 && !event.ctrlKey && !event.metaKey) {
      search.focus({ preventScroll: true });
      return;
    }
    const visible = rows.filter(row => !row.hidden);
    const index = visible.indexOf(active);
    const step = Math.max(1, Math.floor(list.clientHeight / 44));
    const next = { ArrowUp: index - 1, ArrowDown: event.target === search ? index : index + 1, Home: 0, End: visible.length - 1,
      PageUp: index - step, PageDown: index + step }[key];
    if (next === undefined) return;
    event.preventDefault();
    list.focus({ preventScroll: true });
    highlight(visible[Math.min(visible.length - 1, Math.max(0, next))]);
  });
  window.addEventListener('resize', position);
  window.visualViewport?.addEventListener('resize', position);
  window.addEventListener('hashchange', () => finish());
})();
