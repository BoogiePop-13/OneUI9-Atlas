// SESL Material additions. Keep state local to the card or detail view.
const matMore = (() => {
  const root = 'lib/java/com/google/android/material/';
  const scene = (id, name, en, category, file, symbol, params, hint, note, mount) => ({
    id: 'mat-' + id,
    name,
    en,
    category,
    file: root + file,
    symbol,
    params,
    try: hint,
    note,
    mount,
  });
  const one = (el, s) => el.querySelector(s);
  const many = (el, s) => Array.from(el.querySelectorAll(s));
  const set = (b, on) => b.setAttribute('aria-pressed', String(on));
  const group = (xs, i) => xs.forEach((el, n) => set(el, n === i));
  const key = (symbol, name, css = '') =>
    `<button type="button" class="mm-key no-recoil ${css}" aria-label="${name}" title="${name}">${icon(symbol)}</button>`;
  function modes(el, labels, update, i = 0) {
    const div = document.createElement('div');
    div.className = 'mm-options';
    div.setAttribute('role', 'group');
    div.setAttribute('aria-label', '演示选项');
    div.innerHTML = labels.map((label) => `<button type="button" class="no-recoil">${label}</button>`).join('');
    el.append(div);
    const keys = many(div, 'button');
    function pick(n) {
      group(keys, n);
      update(n);
    }
    keys.forEach((b, n) => (b.onclick = () => pick(n)));
    pick(i);
    return pick;
  }
  const labels = ['照片', '相册', '收藏', '云端'];
  const symbols = ['images', 'book-open', 'heart', 'cloud'];
  const rows = (n = 12, offset = 0) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<div class="mm-line">${icon(symbols[(i + offset) % 4])}${['本周精选', '相机胶卷', '收藏照片', '同步相册', '最近添加', '旅行相册', '喜欢的视频', '存储空间'][(i + offset) % 8]}<small>${String(84 - i * 3)}</small></div>`,
    ).join('');
  const shelf = (n) => `<div class="mm-scroller" tabindex="0" aria-label="可滚动的相册列表">${rows(n)}</div>`;
  const motion = (el, frames, duration, delay = 0) => {
    if (!reducedMotion.matches)
      return el.animate(frames, { duration, delay, fill: 'backwards', easing: 'cubic-bezier(.22,.25,0,1)' });
  };
  const photo = '<div class="mm-lake"></div>';
  const clamp = (n) => Math.max(0, Math.min(n, 1));
  const floating = 'oneui/floatingactioncontainer/';
  const menu = (names = labels, icons = symbols) =>
    `<div class="mm-nav">${names.map((text, i) => `<button type="button" class="no-recoil" aria-label="${text}"><span>${icon(icons[i])}</span><b>${text}</b></button>`).join('')}</div>`;
  function bindMenu(el, cb) {
    const keys = many(el, '.mm-nav button');
    keys.forEach(
      (b, i) =>
        (b.onclick = () => {
          group(keys, i);
          cb(i, b);
        }),
    );
    group(keys, 0);
    return keys;
  }

  function header(el) {
    el.innerHTML = `<div class="mm-window">
      <div class="mm-scroller" tabindex="0" aria-label="拖动相册列表折叠标题">
        <button class="mm-hero no-recoil" type="button"><b>相册</b><small>共 28 个相册</small></button>
        <div class="mm-strip">${icon('chevron-left')}<b>相册</b>${icon('search')}</div>
        ${rows()}
      </div></div>`;
    const sc = one(el, '.mm-scroller');
    const hero = one(el, '.mm-hero');
    const toolbar = one(el, '.mm-strip');
    const title = one(toolbar, 'b');
    const h = () => hero.offsetHeight;
    let drag,
      timer,
      wasOpen = true;
    const paint = () => {
      const y = sc.scrollTop;
      const f = clamp(y / (h() || 1));
      hero.style.opacity = clamp(1 - 1.6 * f);
      title.style.opacity = clamp((f - 0.58) / 0.42) * clamp(1 - (y - h()) / 26);
      toolbar.classList.toggle('mm-lift', y > h() + 5);
      if (f === 0 || f === 1) wasOpen = f === 0;
    };
    function move(y) {
      clearTimeout(timer);
      sc.scrollTo({ top: y, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    }
    function schedule() {
      clearTimeout(timer);
      if (drag || sc.scrollTop >= h() || !sc.scrollTop) return;
      timer = setTimeout(() => {
        if (sc.isConnected) move(sc.scrollTop / h() > (wasOpen ? 0.43 : 0.52) ? h() : 0);
      }, 110);
    }
    sc.onscroll = () => {
      paint();
      schedule();
    };
    sc.onpointerdown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { y: e.clientY, top: sc.scrollTop };
      clearTimeout(timer);
    };
    sc.onpointermove = (e) => {
      if (!drag) return;
      if (Math.abs(e.clientY - drag.y) > 4) sc.setPointerCapture(e.pointerId);
      if (sc.hasPointerCapture(e.pointerId)) sc.scrollTop = drag.top - e.clientY + drag.y;
    };
    sc.onpointerup = sc.onpointercancel = () => {
      drag = null;
      schedule();
    };
    sc.onpointerleave = (e) => {
      if (!sc.hasPointerCapture(e.pointerId)) drag = null;
    };
    hero.onclick = () => move(h());
    modes(
      el,
      ['单行', '带副标题', '收起', '上浮'],
      (i) => {
        if (i < 2) hero.classList.toggle('mm-single', i === 0);
        move(i < 2 ? 0 : i === 2 ? h() : h() + 65);
        paint();
      },
      1,
    );
  }
  function stack(el) {
    el.innerHTML = `<div class="mm-stack"><div></div><button type="button"></button></div><div class="mm-footer">${key('chevron-left', '返回上一层')}<output></output>${key('plus', '压入下一层')}</div>`;
    const screens = [
      ['cloud', '云端备份', '查看备份'],
      ['images', '本周相册', '查看详情'],
      ['check', '12 张已备份', '返回上层'],
    ];
    const card = one(el, '.mm-stack');
    const [act, back, next] = many(el, 'button');
    let index = 0;
    function draw(n) {
      index = n;
      const [glyph, title, cta] = screens[n];
      card.firstElementChild.innerHTML = icon(glyph) + title;
      act.textContent = cta;
      back.disabled = n === 0;
      next.disabled = n === screens.length - 1;
      one(el, 'output').textContent = '第 ' + (n + 1) + ' 层';
    }
    function change(n) {
      if (!reducedMotion.matches) {
        const a = card.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 100 });
        act.disabled = back.disabled = next.disabled = true;
        a.onfinish = () => {
          act.disabled = false;
          draw(n);
          card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
        };
      } else draw(n);
    }
    act.onclick = () => change(index === 2 ? 1 : index + 1);
    back.onclick = () => change(index - 1);
    next.onclick = () => change(index + 1);
    draw(0);
  }
  function offer(el) {
    el.innerHTML = `<section class="mm-offer">${key('x', '关闭建议')}
      <div class="mm-offer-icon">${icon('cloud')}</div><strong>备份照片</strong>
      <small>接入无线网络后自动上传</small>
      <div class="mm-acts"><button type="button">稍后</button><button type="button">开启</button></div>
    </section><button class="mm-redo" type="button" hidden>恢复建议</button>`;
    const card = one(el, '.mm-offer');
    const [close, later, start, redo] = many(el, 'button');
    const show = (open) => {
      card.hidden = !open;
      redo.hidden = open;
    };
    close.onclick = () => {
      show(false);
      redo.textContent = '重新显示';
    };
    later.onclick = () => {
      show(false);
      redo.textContent = '已推迟 · 恢复';
    };
    start.onclick = () => {
      show(false);
      redo.textContent = '已开启 · 撤销';
    };
    redo.onclick = () => {
      show(true);
      start.focus({ preventScroll: true });
    };
    modes(
      el,
      ['单按钮', '双按钮', '带插图'],
      (i) => {
        later.hidden = i === 0;
        one(el, '.mm-offer-icon').hidden = i !== 2;
        show(true);
      },
      2,
    );
  }
  function pager(el) {
    const data = [
      ['cloud', '自动备份', '备份照片和视频'],
      ['heart', '整理收藏', '在相册中新建分组'],
      ['images', '释放空间', '查找重复的照片'],
    ];
    el.innerHTML = `<section class="mm-pager" tabindex="0" aria-label="左右滑动或按方向键翻页"><div></div>
      <div class="mm-dots">${data.map((_, i) => `<button type="button" aria-label="第 ${i + 1} 页"></button>`).join('')}</div></section>`;
    const box = one(el, '.mm-pager');
    const keys = many(box, 'button');
    let current = 0,
      x;
    function draw(i) {
      current = (i + data.length) % data.length;
      const [glyph, title, hint] = data[current];
      box.firstElementChild.innerHTML = `${icon(glyph)}<strong>${title}</strong><small>${hint}</small>`;
      group(keys, current);
      motion(
        box.firstElementChild,
        [
          { opacity: 0.25, translate: '6px 0' },
          { opacity: 1, translate: '0 0' },
        ],
        180,
      );
    }
    keys.forEach((b, i) => (b.onclick = () => draw(i)));
    box.onpointerdown = (e) => {
      if (!e.target.closest('button')) {
        x = e.clientX;
        box.setPointerCapture(e.pointerId);
      }
    };
    box.onpointerup = (e) => {
      if (x != null && Math.abs(e.clientX - x) > 24) draw(current + (e.clientX > x ? -1 : 1));
      x = null;
    };
    box.onpointercancel = () => (x = null);
    box.onkeydown = (e) => {
      if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault();
        draw(current + (e.key === 'ArrowRight' ? 1 : -1));
        keys[current].focus({ preventScroll: true });
      }
    };
    modes(el, ['主题底', '白底', '下一页'], (i) => {
      if (i < 2) box.classList.toggle('mm-white', i === 1);
      else draw(current + 1);
    });
    draw(0);
  }

  function toolbar(el) {
    el.innerHTML = `<div class="mm-scene">${photo}<div class="mm-head">
    ${key('chevron-left', '恢复初始工具栏')}<strong>相册</strong><span>${key('search', '搜索') + key('ellipsis-vertical', '切换更多工具')}</span>
      </div><output></output></div>`;
    const [back, find, more] = many(el, 'button');
    const msg = one(el, 'output');
    const title = one(el, 'strong');
    const scene = one(el, '.mm-scene');
    const pick = modes(el, ['页首', '悬浮', '分区'], (i) => {
      scene.dataset.style = String(i);
      title.textContent = i === 2 ? '12 项' : '相册';
      title.hidden = i === 1;
      find.hidden = false;
      msg.textContent = ['标题与工具共用底色', '内容进入工具栏下方', '左侧标题独立成组'][i];
    });
    back.onclick = () => pick(0);
    find.onclick = () => {
      title.hidden = false;
      title.textContent = '搜索';
      msg.textContent = '搜索相册';
    };
    more.onclick = () => {
      find.hidden = !find.hidden;
      msg.textContent = find.hidden ? '单项工具' : '组合工具';
    };
  }

  function selection(el) {
    el.innerHTML = `<div class="mm-pickbar"><span>最近添加</span><button type="button"></button></div>
      <div class="mm-grid">${Array.from({ length: 6 }, (_, i) => `<button type="button" aria-pressed="false" aria-label="照片 ${i + 1}" style="background-position:${i * 20}% ${(i % 2) * 80}%">${icon('check')}</button>`).join('')}</div>`;
    const all = one(el, '.mm-pickbar button');
    const keys = many(el, '.mm-grid button');
    let shown = false;
    const bar = one(el, '.mm-pickbar');
    function update() {
      const n = keys.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
      bar.firstElementChild.textContent = n ? '已选择 ' + n + ' 项' : '最近添加';
      all.textContent = n ? '清除' : '全选';
      bar.classList.toggle('mm-selecting', Boolean(n));
      if (Boolean(n) !== shown) {
        shown = Boolean(n);
        motion(bar, [{ opacity: 0 }, { opacity: 1 }], shown ? 150 : 50);
      }
    }
    all.onclick = () => {
      keys.forEach((b) => set(b, !shown));
      update();
    };
    keys.forEach(
      (b) =>
        (b.onclick = () => {
          set(b, b.getAttribute('aria-pressed') !== 'true');
          update();
        }),
    );
    update();
  }
  function scroll(el) {
    el.innerHTML = `<div class="mm-window mm-feed">${shelf(27)}
      <div class="mm-float">${icon('images')} 相册</div>
      <div class="mm-float">${icon('heart')} 收藏</div></div>`;
    const sc = one(el, '.mm-scroller');
    let prev = 0,
      total = 0,
      reset,
      restore;
    const show = (on) => one(el, '.mm-feed').classList.toggle('mm-faded', !on);
    function delay() {
      clearTimeout(restore);
      restore = setTimeout(() => show(true), 300);
    }
    sc.onscroll = () => {
      const dy = (sc.scrollTop - prev) * 3;
      prev = sc.scrollTop;
      total = dy > 0 ? total + dy : 0;
      clearTimeout(reset);
      reset = setTimeout(() => (total = 0), 50);
      if (dy < 0) show(true);
      if (total > 400) {
        show(false);
        total = 0;
      }
      delay();
    };
    modes(el, ['常速', '快速', '试滑'], (i) => {
      if (i !== 2) el.style.setProperty('--mm-speed', i ? '80ms' : '150ms');
      else sc.scrollTop += sc.scrollTop > sc.scrollHeight - sc.clientHeight - 260 ? -sc.scrollTop : 240;
    });
  }
  function bottom(el) {
    el.innerHTML = `<div class="mm-window mm-feed">${shelf(18)}
      ${key('chevron-left', '回到列表顶部', 'mm-go')}
      <button class="mm-foot no-recoil" type="button">${icon('plus')} 新建相册</button></div>`;
    const box = one(el, '.mm-window');
    const sc = one(el, '.mm-scroller');
    const [up, foot] = many(el, 'button');
    let n = 1;
    modes(el, ['默认', '加高', '隐藏'], (i) => {
      box.style.setProperty('--mm-offset', ['42px', '62px', '0px'][i]);
      foot.hidden = i === 2;
    });
    sc.onscroll = () => {
      up.hidden = sc.scrollTop <= 5;
    };
    up.onclick = () => sc.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    foot.onclick = () => {
      sc.insertAdjacentHTML(
        'afterbegin',
        `<div class="mm-line">${icon('folder')}新相册 ${n++}<small>0</small></div>`,
      );
      up.onclick();
    };
    sc.scrollTop = 84;
    requestAnimationFrame(() => {
      if (el.isConnected) sc.scrollTop = 84;
    });
  }

  function nav(el) {
    el.innerHTML = `<div class="mm-band"><output></output><button type="button">切换贴底</button></div>${menu()}`;
    const bar = one(el, '.mm-nav');
    const label = one(el, 'output');
    label.textContent = labels[0];
    bindMenu(el, (i) => (label.textContent = labels[i]));
    const toggle = one(el, '.mm-band button');
    toggle.onclick = () => (toggle.textContent = bar.classList.toggle('mm-flat') ? '切换悬浮' : '切换贴底');
    modes(el, ['图文', '仅图标', '仅文字'], (i) => {
      bar.dataset.mode = i;
      toggle.disabled = i === 2;
    });
  }
  function overflow(el) {
    el.innerHTML = `<output>照片</output>
      <div class="mm-pop"><button type="button">云端</button><button type="button">回收站</button><button type="button">设置</button></div>
      ${menu(['照片', '相册', '收藏', '更多'], ['images', 'book-open', 'heart', 'ellipsis-vertical'])}`;
    const pane = one(el, '.mm-pop');
    const msg = one(el, 'output');
    let active = 0;
    function show(value) {
      keys[3].setAttribute('aria-expanded', value);
      pane.hidden = !value;
      if (value)
        motion(
          pane,
          [
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1 },
          ],
          220,
        );
    }
    const keys = bindMenu(el, (i) => {
      if (i < 3) {
        active = i;
        msg.textContent = labels[i];
      } else group(keys, active);
      show(i === 3 ? pane.hidden : false);
    });
    many(pane, 'button').forEach(
      (b) =>
        (b.onclick = () => {
          active = 3;
          group(keys, 3);
          msg.textContent = b.textContent;
          show(false);
          keys[3].focus({ preventScroll: true });
        }),
    );
    el.onkeydown = (e) => {
      if (e.key === 'Escape' && !pane.hidden) {
        e.preventDefault();
        e.stopPropagation();
        show(false);
        keys[3].focus({ preventScroll: true });
      }
    };
    show(true);
  }
  function badge(el) {
    el.innerHTML = `<output></output>${menu()}`;
    const keys = bindMenu(el, (i, b) => {
      one(b, 'i').hidden = true;
      b.setAttribute('aria-label', labels[i] + '，已读');
      one(el, 'output').textContent = labels[i] + ' · 已读';
    });
    keys.forEach((b) => one(b, 'span').insertAdjacentHTML('beforeend', '<i></i>'));
    modes(
      el,
      ['圆点', '新内容', '数字', '混合'],
      (i) => {
        const choices = ['', 'N', '28', '999+'];
        keys.forEach((b, j) => {
          const tag = one(b, 'i');
          tag.hidden = false;
          tag.textContent = choices[i === 3 ? j : i];
          tag.setAttribute('aria-label', tag.textContent || '未读');
          b.setAttribute('aria-label', labels[j] + '，' + (tag.textContent || '未读'));
        });
        one(el, 'output').textContent = '点击标签清除提醒';
      },
      3,
    );
  }

  function tabs(el) {
    el.innerHTML = `<div class="mm-tabs">${['全部', '相册', '收藏夹'].map((s, i) => `<button type="button" class="no-recoil">${icon(symbols[i])}<span>${s}</span></button>`).join('')}</div><div class="mm-tab-demo"></div>`;
    const keys = many(el, '.mm-tabs button');
    const bar = one(el, '.mm-tabs');
    const dest = one(el, '.mm-tab-demo');
    function choose(i) {
      group(keys, i);
      dest.innerHTML = rows(2, i);
      motion(dest, [{ opacity: 0.4 }, { opacity: 1 }], 160);
    }
    keys.forEach((b, i) => (b.onclick = () => choose(i)));
    choose(0);
    modes(el, ['随内容', '等宽', '可滚动', '悬浮'], (i) => (bar.dataset.tab = i));
  }

  function sub(el) {
    el.innerHTML = `<output>全部项目</output><div class="mm-subnav">${['全部', '图片', '视频'].map((label, i) => `<button class="no-recoil" type="button"><b>${label}<i>${['', '', '8'][i]}</i></b><small>${[32, 20, 12][i]} 项</small></button>`).join('')}</div>`;
    const keys = many(el, '.mm-subnav button');
    keys.forEach(
      (b, i) =>
        (b.onclick = () => {
          group(keys, i);
          one(el, 'output').textContent = ['全部项目', '仅显示图片', '仅显示视频'][i];
        }),
    );
    group(keys, 0);
    modes(el, ['单行', '双行', '带角标'], (i) => (one(el, '.mm-subnav').dataset.depth = i), 2);
  }

  function suggestion(el) {
    el.innerHTML = `<div class="mm-toast">
      <span>发现重复照片</span><button type="button">查看</button>
    </div><output hidden>已打开重复照片</output>`;
    const panel = one(el, '.mm-toast');
    const action = one(el, 'button');
    const msg = one(el, 'output');
    function play(i) {
      panel.hidden = false;
      msg.hidden = true;
      action.hidden = i === 1;
      panel.getAnimations({ subtree: true }).forEach((a) => a.cancel());
      motion(
        panel,
        [
          { opacity: 0, translate: '0 44px', scale: '.6 .45' },
          { opacity: 1, translate: '0 0', scale: '1 1' },
        ],
        310,
      );
      many(panel, 'span,button').forEach((b) => motion(b, [{ opacity: 0 }, { opacity: 1 }], 150, 150));
    }
    modes(el, ['带操作', '纯文字', '收起'], (i) => {
      if (i < 2) play(i);
      else {
        const out = motion(
          panel,
          [
            { opacity: 1, translate: '0 0' },
            { opacity: 0, translate: '0 44px' },
          ],
          350,
        );
        const hide = () => {
          panel.hidden = true;
          msg.hidden = false;
          msg.textContent = '提示已收起';
        };
        if (out) out.onfinish = hide;
        else hide();
      }
    });
    action.onclick = () => {
      panel.hidden = true;
      msg.hidden = false;
      msg.textContent = '已打开重复照片';
    };
  }
  function drawer(el) {
    el.innerHTML = `<div class="mm-drawer"><aside>${key('menu', '展开或收起导航')}${labels
      .slice(0, 3)
      .map(
        (label, i) =>
          `<button aria-label="${label}" type="button">${icon(symbols[i])}<span>${label}</span></button>`,
      )
      .join('')}</aside>
      <section><strong>照片</strong><div></div><span></span></section></div>`;
    const box = one(el, '.mm-drawer');
    const [toggle, ...items] = many(box, 'button');
    function expand(on) {
      toggle.setAttribute('aria-expanded', on);
      box.classList.toggle('mm-open', on);
    }
    toggle.onclick = () => expand(!box.classList.contains('mm-open'));
    items.forEach(
      (b, i) =>
        (b.onclick = () => {
          group(items, i);
          one(box, 'strong').textContent = labels[i];
          if (box.dataset.pane === '0') expand(false);
        }),
    );
    group(items, 0);
    modes(el, ['中等窗口', '大窗口'], (i) => {
      box.dataset.pane = i;
      expand(true);
    });
  }
  function material(el) {
    el.innerHTML = `<div class="mm-surface">${photo}<b>${icon('images')}湖畔</b><button type="button" aria-pressed="true"></button></div>`;
    const box = one(el, '.mm-surface');
    const state = one(box, 'button');
    let tier = 2;
    let enabled = true;
    function render() {
      box.style.setProperty('--tier-z', [0, 2, 4, 8, 16][tier] + 'px');
      box.style.setProperty('--tier-a', [0, 88, 92, 96, 98][tier] + '%');
      box.style.setProperty('--tier-blur', (enabled ? [0, 7, 14, 21, 28][tier] : 0) + 'px');
      box.classList.toggle('mm-off', !enabled);
      set(state, enabled);
      state.textContent = enabled
        ? '模糊 · ' + [0, 2, 4, 8, 16][tier] + 'dp 阴影'
        : '实色 · ' + [0, 88, 92, 96, 98][tier] + '%';
    }
    state.onclick = () => {
      enabled = !enabled;
      render();
    };
    modes(
      el,
      ['0', 'SM', 'MD', 'LG', 'XL'],
      (i) => {
        tier = i;
        render();
      },
      2,
    );
  }

  function divider(el) {
    el.innerHTML = `<output>选择一个操作</output><div class="mm-divider"></div>`;
    const bar = one(el, '.mm-divider');
    modes(el, ['等长', '混合长度', '三项'], (i) => {
      bar.innerHTML = [
        ['取消', '保存'],
        ['跳过', '继续同步'],
        ['取消', '保留', '替换'],
      ][i]
        .map((x) => `<button type="button">${x}</button>`)
        .join('');
      many(bar, 'button').forEach(
        (b) => (b.onclick = () => (one(el, 'output').textContent = '已选 · ' + b.textContent)),
      );
    });
  }

  return [
    scene(
      'collapse',
      '折叠相册标题',
      'Extended title',
      'navigation',
      'appbar/CollapsingToolbarLayout.java#L2698-L2779',
      'CollapsingToolbarLayout',
      {
        单行标题: '34sp',
        带副标题: '30sp',
        副标题: '15sp',
        行间距: '4dp',
        展开侧吸附: '43%',
        折叠侧吸附: '52%',
      },
      '在相册内滚动或拖动，试试单行和带副标题时的字级变化。',
      '采用 SESL 的扩展标题资源和慢速吸附阈值。紧凑栏上移后，由悬浮按钮接替标题。预览固定窗口高度，触屏惯性由浏览器处理。',
      header,
    ),
    scene(
      'stack',
      '标题场景栈',
      'App bar scene stack',
      'motion',
      'appbar/StackViewGroup.kt#L18-L48',
      'StackViewGroup',
      { 新层淡入: '200ms', 旧层淡出: '100ms', 曲线: '线性' },
      '按加号逐层查看内容，再用返回箭头退回。',
      '切入子场景时，前一层保留在栈内。弹出顶部场景后重新显示上一层。示例以三层照片备份信息演示。',
      stack,
    ),
    scene(
      'suggest',
      '标题区建议卡',
      'App bar suggestion',
      'surfaces',
      'appbar/model/SuggestAppBarModel.kt#L40-L82',
      'SuggestAppBarModel',
      { 标题: '15dp', 副标题: '13dp', 有图总行数: '3 行', 无图总行数: '4 行', 按钮上距: '10dp' },
      '切换按钮数量和插图，选择稍后或开启，再点文字恢复。',
      '建议卡可插入折叠标题区域，包含可选图像、文案、关闭键与操作组。开启仅切换示例反馈。',
      offer,
    ),
    scene(
      'pager',
      '多页标题建议',
      'App bar pager',
      'navigation',
      'appbar/model/ViewPagerAppBarModel.kt',
      'ViewPagerAppBarModel',
      { 分页高度: '142dp', 圆角: '26dp', 指示点: '5 / 7dp' },
      '横向轻扫卡片或用左右方向键翻页。点白底切换卡片材质。',
      '主题底和白底来自两种分页视图。圆点表示当前页，网页用按钮扩大圆点的点击区域。',
      pager,
    ),
    scene(
      'toolbar',
      '分区悬浮工具栏',
      'Floating toolbar',
      'navigation',
      floating + 'FloatingToolbarLayout.kt#L48-L61',
      'FloatingToolbarLayout',
      { 工具高度: '48dp', 左间距: '12dp', 标题显示: '150ms', 标题隐藏: '100ms' },
      '从页首切到悬浮和分区。点右侧三个点改变工具数量，点返回复位。',
      '返回、标题和末端操作可各自控制背景。示例展示三块背景的合并与分离，浏览器使用局部模糊。',
      toolbar,
    ),
    scene(
      'selection',
      '悬浮多选标题',
      'Selection view',
      'controls',
      floating + 'FloatingToolbarLayout.kt#L48-L99',
      'showFloatingSelectionView / hideFloatingSelectionView',
      { 选择层显示: '150ms', 选择层隐藏: '50ms' },
      '选择图片或点全选，再清除。',
      '预览用六个本地取景表示可选内容。选择数量更新不重播动效，仅在进入与离开选择状态时切换标题。',
      selection,
    ),
    scene(
      'float-scroll',
      '悬浮栏滚动联动',
      'Floating group transitions',
      'motion',
      floating + 'FloatingGroupLayout.kt#L298-L336',
      'FloatingGroupLayout / FloatingTopLayout',
      { 累计阈值: '400dp', 累计重置: '50ms', 恢复延时: '300ms', 透明动画: '150 / 80ms', 缩小比例: '94%' },
      '快速向上滚动或点试滑，观察停止和反向时的恢复。切换常速与快速对比时长。',
      '无 AppBar 或 AppBar 已隐藏时，容器累计同向位移。预览把 1 CSS 像素映射为 3dp。设备特性决定的时长改由按钮选择，缩放用曲线近似。',
      scroll,
    ),
    scene(
      'foot',
      '底栏与回顶避让',
      'Bottom offset',
      'navigation',
      floating + 'FloatingBottomLayout.kt',
      'FloatingBottomLayout',
      { 额外留白: '8dp', 停靠位置: '底部' },
      '切换底栏高度，向下浏览后点上箭头，或新建一个示例相册。',
      '浮动底栏参与可用区域计算，调整回顶按钮位置和内容底部渐隐边缘。网页演示默认、高栏和隐藏三种占位。',
      bottom,
    ),
    scene(
      'navbar',
      '底栏三种显示策略',
      'Navigation view types',
      'navigation',
      'navigation/strategy/StrategyFactory.kt',
      'StrategyFactory / BottomNavigationView',
      {
        图标: '24dp',
        仅图标项: '48dp',
        图文单项: '56–96dp',
        悬浮标签: '10sp',
        贴底标签: '12sp',
        纯文字: '18sp',
      },
      '分别选择图文、仅图标与仅文字，再切换悬浮和贴底。',
      '图文与图标有独立悬浮策略，纯文字共用同一种布局。示例压缩窄屏边距。',
      nav,
    ),
    scene(
      'overflow',
      '底栏溢出菜单',
      'Navigation overflow',
      'overlay',
      'navigation/NavigationBarView.java#L1435-L1475',
      'NavigationBarView.seslShowOverflowMenu',
      { 悬浮菜单间距: '5dp', 分组线: '可选' },
      '点更多展开或收起，选择云端、回收站或设置。',
      '超出空间的项目通过溢出按钮访问。示例分割线区分内容操作和设置，菜单位置随演示窗口缩放。',
      overflow,
    ),
    scene(
      'nav-badge',
      '导航提醒角标',
      'Navigation badges',
      'controls',
      'navigation/NavigationBarMenuView.java#L2042-L2078',
      'NavigationBarMenuView.seslAddBadge',
      { 圆点: '6dp', 数字上限: '999+', 字母: 'N' },
      '试试圆点、字母、数字或混合提醒。选择目标项将其设为已读。',
      '原生视图检查纯数字，超过 999 时收束成 999+。点击清除为示例业务行为。',
      badge,
    ),
    scene(
      'tabs',
      '主标签宽度策略',
      'Main tabs',
      'navigation',
      'tabs/TabLayout.java#L304-L332',
      'TabLayout / SeslTabDotLineIndicator',
      { 主标签: '15sp', 图标: '24dp', 可滚动最小宽度: '72dp', 模式编号: '11 / 12 / 13' },
      '切换内容宽度、等宽、可滚动和悬浮样式，再点不同标签。',
      '自适应模式在宽度不足时允许横向滚动。悬浮主标签以独立选中底配合图文。',
      tabs,
    ),
    scene(
      'subtabs',
      '双行次标签',
      'Secondary tabs',
      'navigation',
      'tabs/SeslTabRoundRectIndicator.java#L46-L55',
      'SeslTabRoundRectIndicator / TabLayout',
      { 单行高度: '40dp', 双行高度: '50dp', 按下: '95% · 250ms', 松开: '350ms', 角标: '6 / 17dp' },
      '按住标签观察按压反馈。切换单行、双行和带角标状态。',
      '副标题单独占行，文字提醒和圆点附在各自主标签旁。选中指示底随按下缩小，松手还原。',
      sub,
    ),
    scene(
      'suggestion-snack',
      '建议型短消息',
      'Suggestion snackbar',
      'overlay',
      'snackbar/animation/SeslSuggestionSnackbarAnimation.kt#L107-L260',
      'SeslSuggestionSnackbarAnimation',
      { 圆角: '22dp', 按钮高度: '32dp', 文字延迟: '150ms', 文字淡入: '150ms', 退出位移: '44dp · 350ms' },
      '重复点击带操作或纯文字播放入场，点收起看离场。',
      '建议型背景先展开，文案和可选操作稍后浮现。浏览器以缩放近似原生背景边界弹簧，示例等待手动收起。',
      suggestion,
    ),
    scene(
      'drawer',
      '可收窄导航抽屉',
      'Responsive drawer',
      'navigation',
      'oneui/responsivepane/helper/ResponsivePanePresetConfigs.kt#L14-L54',
      'ResponsiveDrawerLayout / ResponsivePanePresetConfigs',
      { 闭合宽度: '72dp', 展开宽度: '300dp', 中窗展开层级: 'LG', 大窗层级: 'ZERO' },
      '用菜单键收窄或展开。切换中等窗口和大窗口，观察内容是否让位。',
      '抽屉收起后保留窄轨。中等窗口展开时使用高层级，大窗口保持平面。缩略图按比例缩小侧栏，选择项目后的收起由示例控制。',
      drawer,
    ),
    scene(
      'tiers',
      '悬浮层级与回退',
      'Elevation tiers',
      'surfaces',
      'oneui/common/helper/concept/elevation/SeslElevationTier.kt#L20-L54',
      'SeslElevationTier',
      { 层级: '0 / SM / MD / LG / XL', 高度: '0 / 2 / 4 / 8 / 16dp', 无模糊底色: '0 / 88 / 92 / 96 / 98%' },
      '切换五个层级，再点照片顶端的模式按钮关闭、恢复模糊。',
      '各层级映射到独立的明暗模糊预设。高度和无模糊透明度取自配套 AndroidX 资源。网页的阴影和模糊半径为视觉近似。',
      material,
    ),
    scene(
      'divider',
      '悬浮分隔操作组',
      'Floating divider buttons',
      'controls',
      'oneui/res/values/dimens.xml#L35-L49',
      'DividerButtonLayout · dimensions',
      { 按钮高度: '52dp', 分隔线: '1 × 16dp', 外层内距: '6dp', 单项宽度: '90.5–173.5dp' },
      '切换双项、不同文案长度和三项布局，点按任意一个操作。',
      '对照悬浮版本的圆角外壳、按钮高亮与短分隔线。三项总宽度超过预览窗口时，各项按可用宽度收缩。',
      divider,
    ),
  ];
})();
