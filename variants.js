// A family is the viewing unit, an entry remains the unit for citations, export and favorites.
const indexedEntries = new Map(catalog.map((entry) => [entry.id, entry]));
const familyById = new Map();
const visibleFamilies = new Map();
const selectedVariants = new Map();
const currentFamily = (entry) => familyById.get(entry.id) || entry.id;
for (const [title, ids] of Object.entries(componentFamilies)) {
  for (const id of ids.split(' ')) familyById.set(id, title);
}

function groupEntries(entries) {
  visibleFamilies.clear();
  for (const entry of entries) {
    const key = currentFamily(entry);
    if (!visibleFamilies.has(key)) visibleFamilies.set(key, []);
    visibleFamilies.get(key).push(entry);
  }
  return Array.from(
    visibleFamilies.values(),
    (variants) =>
      variants.find((entry) => entry.id === selectedVariants.get(currentFamily(entry))) ||
      variants.find((entry) => !entry.native) ||
      variants[0],
  );
}

const originOf = (entry) => entry.origin || '图鉴基础示例';
function variantLabel(entry, variants) {
  let name = originOf(entry);
  if (variants.some((other) => other !== entry && originOf(other) === name)) {
    name += ' · ' + entry.name;
  }
  return name + (entry.native ? '（原生说明）' : '');
}

function variantPicker(entry, variants) {
  if (!variants || variants.length < 2) return '';
  const title = currentFamily(entry);
  const options = variants.map(
    (item) =>
      `<option value="${item.id}" ${item.id === entry.id ? 'selected' : ''}>${originOf(item)} · ${item.name}${item.native ? '（原生说明）' : ''}</option>`,
  );
  return `<label class="variant-picker">
    <span class="variant-count">${variants.length} 款</span>
    <span class="variant-value">${variantLabel(entry, variants)}</span>${icon('chevron-right')}
    <select aria-label="切换${title}的实现" data-variant>${options.join('')}</select>
  </label>`;
}
function variantsForDetail(entry) {
  const key = currentFamily(entry);
  if (!familyById.has(entry.id)) return [];
  const visible = visibleFamilies.get(key);
  if (visible?.includes(entry)) return visible;
  return catalog.filter((other) => currentFamily(other) === key);
}

function makeCard(entry) {
  const variants = visibleFamilies.get(currentFamily(entry));
  const multiple = variants.length > 1;
  return `<article class="card${multiple ? ' has-variants' : ''}" data-card="${entry.id}">
    ${preview(entry)}
    <div class="card-info">
      <div class="variant-meta">
        <a href="#/item/${entry.id}" data-open="${entry.id}">
          <h2>${multiple ? currentFamily(entry) : entry.name}</h2>
          ${multiple ? '' : `<span class="single-origin" lang="en">${entry.en}${entry.origin ? ' · ' + entry.origin : ''}</span>`}
        </a>
        ${variantPicker(entry, variants)}
      </div>
      ${bookmark(entry)}
    </div>
  </article>`;
}

function nativePreview(entry) {
  return `<div class="stage native-sample" data-demo="${entry.id}">
    <div>${icon('smartphone')}<span>原生说明</span>
    <strong>${entry.name}</strong><small>${sources[entry.refs[0]].name}</small></div>
  </div>`;
}

function changeVariant(select) {
  const entry = indexedEntries.get(select.value);
  const key = currentFamily(entry);
  selectedVariants.set(key, entry.id);
  const onDetail = panel.contains(select);
  const currentCard = onDetail
    ? Array.from(gallery.querySelectorAll('[data-card]')).find(
        (card) => currentFamily(indexedEntries.get(card.dataset.card)) === key,
      )
    : select.closest('.card');
  if (currentCard && visibleFamilies.get(key)?.includes(entry)) {
    const view = currentCard.querySelector('.stage');
    const oldId = currentCard.dataset.card;
    const link = currentCard.querySelector('[data-open]');
    const source = currentCard.querySelector('[data-variant]');
    if (source && oldId !== entry.id) {
      previewObserver?.unobserve(view.firstElementChild);
      currentCard.dataset.card = entry.id;
      view.outerHTML = preview(entry);
      link.href = '#/item/' + entry.id;
      link.dataset.open = entry.id;
      source.value = entry.id;
      currentCard.querySelector('.variant-value').textContent = variantLabel(entry, visibleFamilies.get(key));
      currentCard.querySelector('.bookmark').outerHTML = bookmark(entry);
      setupPreviews(currentCard);
    }
  }
  if (onDetail) {
    history.replaceState(history.state, '', '#/item/' + entry.id);
    showDetail(entry);
    panel.querySelector('[data-variant]')?.focus({ preventScroll: true });
  }
}
