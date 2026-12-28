// Public Android View surfaces in DaDevMikey/oneui-design-updated, pinned in libraries.js.
// All examples are isolated: no real account, storage, camera or system settings.
const viewsMore = (() => {
  const entries = [];
  const add = (code, name, category, source, params, hint, render, note) => {
    const [path, lines] = source.split(':');
    const symbol = path.split('/').pop();
    entries.push({
      id: 'views-' + code,
      name,
      en: symbol.replace(/([a-z])([A-Z])/g, '$1 $2') + ' · View',
      category,
      file: 'lib/src/main/java/dev/oneuiproject/oneui/' + path + '.kt#L' + lines,
      symbol,
      params,
      try: hint,
      note,
      ...(render
        ? {
            mount(el) {
              el.classList.add('vv-' + code);
              render(el);
            },
          }
        : { native: true }),
    });
  };
  const control = 'controls',
    nav = 'navigation',
    input = 'input',
    overlay = 'overlay',
    surface = 'surfaces',
    motion = 'motion';
  const btn = (label, cls = '', content = label) =>
    `<button type="button" class="${cls}" aria-label="${label}">${content}</button>`;
  const key = (symbol, label, cls = '') => btn(label, 'vv-key ' + cls, icon(symbol));
  const line = (symbol, text, sub = '', tail = '') =>
    btn(
      text,
      'vv-line',
      `${symbol ? icon(symbol) : ''}<span>${text}${sub ? `<small>${sub}</small>` : ''}</span>${tail}`,
    );
  const group = (items, cls = '') => `<div class="vv-box ${cls}">${items}</div>`;
  const find = (el, sel) => el.querySelector(sel);
  const each = (el, sel, fn) => el.querySelectorAll(sel).forEach(fn);
  const select = (el, sel, index) => each(el, sel, (b, i) => b.setAttribute('aria-pressed', i === index));
  const choose = (el, sel, action) => each(el, sel, (b, i) => (b.onclick = () => action(i, b)));
  const choices = (names, style = '') =>
    `<div class="vv-tabs ${style}">${names.map((n) => btn(n, 'no-recoil')).join('')}</div>`;
  function modes(el, names, draw, style = '') {
    el.innerHTML = `<div class="vv-view"></div>${choices(names, style)}`;
    const zone = find(el, '.vv-view'),
      tabs = find(el, '.vv-tabs');
    const update = (i) => {
      select(tabs, 'button', i);
      draw(zone, i, update);
    };
    choose(tabs, 'button', update);
    update(0);
  }
  const options = (el, names, icons, callback) => {
    el.innerHTML = group(names.map((s, i) => line(icons?.[i], s, '', icon('check'))).join(''), 'vv-radio');
    choose(el, '.vv-line', (i) => {
      select(el, '.vv-line', i);
      callback?.(i);
    });
    select(el, '.vv-line', 0);
  };
  const switchKey = (label, on = true) =>
    `<button type="button" role="switch" aria-checked="${on}" aria-label="${label}" class="vv-switch"></button>`;
  function toggle(el, fn) {
    const b = find(el, '.vv-switch');
    b.onclick = () => {
      const value = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', value);
      fn?.(value);
    };
    return b;
  }
  const titles = ['最近使用', '相机', '下载', '收藏', '云端', '音乐', '回收站'];
  const glyphs = ['timer', 'image', 'download', 'heart', 'cloud', 'music-2', 'trash-2'];
  const list = (start = 0, size = 7) =>
    titles
      .slice(start, start + size)
      .map((s, i) => line(glyphs[start + i], s))
      .join('');
  function mark(el) {
    choose(el, '.vv-line', (i) => select(el, '.vv-line', i));
  }
  const scroll = (items) => `<div class="vv-scroll" tabindex="0" aria-label="可滚动的示例列表">${items}</div>`;
  const pad = (n) => String(n).padStart(2, '0');
  const range = (name, min, max, val, step = 1) =>
    `<input aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
  function slider(el, fn) {
    const r = find(el, 'input[type="range"]');
    r.oninput = () => {
      r.style.setProperty('--value', (100 * (r.valueAsNumber - r.min)) / (r.max - r.min) + '%');
      fn(r.valueAsNumber);
    };
    r.oninput();
  }
  const splash = `<img width="50" height="50" src="assets/atlas.svg" alt="">`;
  add(
    'splash',
    '双层启动图',
    surface,
    'layout/SplashLayout:43-L164',
    { 样式: '静态 / 动画', 图层: '前景 + 背景' },
    '点击分段切换，重复点击动画可重播。',
    (el) => {
      modes(
        el,
        ['静态', '动画'],
        (view, i) =>
          (view.innerHTML = `<div class="vv-brand ${i ? 'vv-animate' : ''}">${splash}<strong>One UI Atlas</strong></div>`),
      );
    },
    '静态样式使用单幅图，动画样式分离前景和背景。用图鉴标志替代应用素材，进场曲线为网页示意。',
  );
  add(
    'about',
    '关于应用布局',
    nav,
    'layout/AppInfoLayout:43-L364',
    { 应用名: '34sp', 副文字: '13sp', 按钮宽度: '60%–90%', 默认连点: '7 次' },
    '点检查更新切换状态，连续点七次标题查看示例版本。',
    (el) => {
      el.innerHTML =
        splash + btn('One UI Atlas', 'vv-big') + '<output>版本 1.0</output>' + btn('检查更新', 'vv-primary');
      let taps = 0,
        previous = 0;
      const out = find(el, 'output');
      find(el, '.vv-big').onclick = () => {
        const now = performance.now();
        if (now - previous > 1000) taps = 0;
        previous = now;
        out.textContent = ++taps % 7 ? '连点 ' + (taps % 7) + ' / 7' : '演示构建 95';
      };
      find(el, '.vv-primary').onclick = (e) => {
        const fresh = e.currentTarget.textContent === '检查更新';
        out.textContent = fresh ? '已是最新版本' : '版本 1.0';
        e.currentTarget.textContent = fresh ? '返回' : '检查更新';
      };
    },
    '应用图标、名称、版本和更新状态使用同一竖轴。检查更新和连点回调只改变预览文字。',
  );
  add(
    'drawer',
    '分类导航抽屉',
    nav,
    'layout/DrawerLayout:53-L420',
    { 分类圆角: '26dp', 分类最小高度: '52dp', 选中底圆角: '8dp' },
    '点击分类展开或收起，选择一行后用菜单重新打开。',
    (el) => {
      let selected = 0;
      function open() {
        el.innerHTML = group(
          btn('我的文件', 'vv-line', icon('folder') + '我的文件' + icon('chevron-right')) +
            '<div>' +
            titles
              .slice(0, 3)
              .map((t, i) => line(glyphs[i], t, '', `<small>${[22, 9, 13][i]}</small>`))
              .join('') +
            '</div>',
        );
        const top = find(el, '.vv-line'),
          box = top.nextElementSibling;
        top.setAttribute('aria-expanded', true);
        top.onclick = () => {
          box.hidden = !box.hidden;
          top.setAttribute('aria-expanded', !box.hidden);
        };
        select(box, 'button', selected);
        choose(box, 'button', (i) => {
          selected = i;
          el.innerHTML = group(key('menu', '展开导航') + '<b>' + titles[i] + '</b>', 'vv-flex');
          find(el, 'button').onclick = open;
          find(el, 'button').focus({ preventScroll: true });
        });
      }
      open();
    },
    '抽屉使用可展开的分类、计数和选中行。预览省略原生的边缘拖动返回。',
  );
  add(
    'rail',
    '双栏导航与侧轨',
    nav,
    'layout/NavDrawerLayout:53-L395',
    { 列表权重: '50', 详情权重: '50', 折叠选中宽: '44dp' },
    '点击左侧图标，切换侧轨与双栏模式。',
    (el) => {
      let current = 1;
      modes(el, ['侧轨', '双栏'], (v, i) => {
        v.innerHTML = group(
          '<div>' +
            titles
              .slice(0, 3)
              .map((n, j) => btn(n, '', icon(glyphs[j]) + (i ? n : '')))
              .join('') +
            '</div><output></output>',
          'vv-split ' + (i ? 'vv-half' : ''),
        );
        const set = (j) => {
          current = j;
          select(v, 'button', j);
          find(v, 'output').innerHTML = icon(glyphs[j]) + titles[j];
        };
        choose(v, 'button', set);
        set(current);
      });
    },
    '窄侧轨只保留图标。双栏采用默认资源的等权宽度，原生依可用空间切换。',
  );
  add(
    'toolbar',
    '工具栏三种模式',
    nav,
    'layout/ToolbarLayout:167-L334',
    { 模式: '常规 / 搜索 / 操作', 徽标: '数字或圆点' },
    '切换模式，在搜索框输入“相”或点行多选。',
    (el) => {
      modes(el, ['常规', '搜索', '选择'], (v, i) => {
        v.innerHTML = group(
          (i === 1
            ? '<input aria-label="示例搜索" type="search" placeholder="搜索文件夹">'
            : `<strong>${i ? '已选择 0 项' : '我的文件'}</strong>`) + list(0, 2),
        );
        if (i === 1)
          find(v, 'input').oninput = (e) =>
            each(v, '.vv-line', (b) => (b.hidden = !b.textContent.includes(e.target.value.trim())));
        if (i === 2)
          choose(v, 'button', (_, b) => {
            b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
            find(v, 'strong').textContent =
              '已选择 ' + v.querySelectorAll('[aria-pressed=true]').length + ' 项';
          });
        else mark(v);
      });
    },
    '同一工具区在标题、搜索和选择计数之间切换。默认模式的预览只保留标题和两条样例。',
  );
  add(
    'bottom-tabs',
    '底栏与溢出菜单',
    nav,
    'widget/BottomTabLayout:80-L164',
    { 点击反馈: '选中 / 重选', 更多面板: '网格', 图标: '24dp' },
    '点击更多选择收藏或云端，也可直接切换底部标签。',
    (el) => {
      el.innerHTML = '<output>相机</output>' + group(choices(['相机', '下载', '更多']), 'vv-frost');
      const out = find(el, 'output');
      choose(el, '.vv-tabs button', (i) => {
        select(el, '.vv-tabs button', i);
        if (i < 2) {
          out.textContent = titles[i + 1];
          return;
        }
        out.innerHTML = group(line('heart', '收藏') + line('cloud', '云端'), 'vv-pair');
        choose(out, 'button', (j) => (out.textContent = titles[j + 3]));
      });
      select(el, '.vv-tabs button', 0);
    },
    '底栏将超出的项目交给 GridMenuDialog。这里用两项加更多展示，项目数为演示设置。',
  );
  add(
    'tabs',
    '圆角与留边标签',
    nav,
    'widget/RoundedTabLayout:37-L120',
    { 最小高度: '40dp', 默认侧距: '10dp', 标签内距: '8dp' },
    '分别试用两种布局，切换照片与视频。',
    (el) => {
      let active = 0;
      modes(el, ['圆角', '留边'], (v, i) => {
        v.innerHTML = group(choices(['照片', '视频', '收藏'], i ? 'vv-underline' : '') + '<output></output>');
        const pick = (j) => {
          active = j;
          select(v, 'button', j);
          find(v, 'output').textContent = ['108 张照片', '12 个视频', '16 项收藏'][j];
        };
        choose(v, 'button', pick);
        pick(active);
      });
    },
    'RoundedTabLayout 绘制圆角选中底。MarginsTabLayout 按文字宽度分配留白。预览用下划线标明第二组选择。',
  );
  add(
    'action',
    '双按钮悬浮操作栏',
    nav,
    'widget/FloatingActionBar:51-L248',
    { 高度: '46dp', 图标: '20dp', 滑动时长: '400ms', 按钮圆角: '12dp' },
    '在列表和网格间切换，观察选中背景。',
    (el) => {
      el.innerHTML =
        '<output></output>' +
        group(
          btn('列表', 'no-recoil', icon('list') + '列表') +
            btn('网格', 'no-recoil', icon('layout-grid') + '网格'),
          'vv-action',
        );
      const pick = (i) => {
        find(el, 'output').textContent = i ? '按网格排列' : '按列表排列';
        select(el, 'button', i);
        find(el, '.vv-action').style.setProperty('--side', i * 100 + '%');
      };
      choose(el, 'button', pick);
      pick(0);
    },
    '前层横向移动到所选按钮中心，底层保留两个操作的标签。单项宽度随预览区收缩。',
  );
  add(
    'grid',
    '网格操作弹窗',
    overlay,
    'dialog/GridMenuDialog:77-L221',
    { 图标: '24dp', 间隔: '8dp', 文字: '12sp', 最小单项宽度: '56dp' },
    '选择一项，再点更多操作重新打开。',
    (el) => {
      function open() {
        el.innerHTML = group(
          ['下载', '分享', '收藏', '编辑', '移动', '删除']
            .map((t, i) =>
              btn(t, '', icon(['download', 'share-2', 'heart', 'pencil-line', 'folder', 'trash-2'][i]) + t),
            )
            .join(''),
          'vv-grid',
        );
        choose(el, 'button', (_, b) => {
          el.innerHTML = '<output>已选 · ' + b.textContent + '</output>' + btn('更多操作', 'vv-primary');
          find(el, 'button').onclick = open;
        });
      }
      open();
    },
    '图文纵向排列，按容器宽度计算列数。此处使用三列，不执行实际文件操作。',
  );
  add(
    'progress',
    '三种进度对话框',
    overlay,
    'dialog/ProgressDialog:44-L165',
    { 样式: '等待 / 水平 / 环形', 计数: '当前值与总量' },
    '切换类型，拖动进度条调节可确定进度。',
    (el) => {
      let value = 38;
      modes(el, ['等待', '水平', '环形'], (v, i) => {
        if (!i) {
          v.innerHTML = group('<i class="vv-spin"></i>正在准备…', 'vv-flex');
          return;
        }
        v.innerHTML = group(
          '<div class="vv-flex">' +
            (i === 2 ? '<i class="vv-ring"></i>' : '') +
            '<output></output></div>' +
            range('示例进度', 0, 100, value),
        );
        slider(v, (n) => {
          value = n;
          v.style.setProperty('--arc', n + '%');
          find(v, 'output').textContent = '下载 · ' + n + '%';
        });
      });
    },
    '等待样式只表示进行中。水平条和环形显示进度，网页用可拖动的输入条代替后台任务。',
  );
  add(
    'time',
    '开始和结束时间',
    input,
    'dialog/StartEndTimePickerDialog:40-L206',
    { 标签高度: '53dp', 选择区高度: '155dp', 侧距: '24dp' },
    '点开始或结束，分别调整小时与分钟。',
    (el) => {
      const times = ['22:15', '07:30'];
      modes(el, ['开始', '结束'], (v, i) => {
        v.innerHTML = group(
          `<input aria-label="${i ? '结束' : '开始'}时间" type="time" value="${times[i]}"><output></output>`,
        );
        const field = find(v, 'input');
        field.oninput = () => {
          if (field.value) times[i] = field.value;
          find(v, 'output').textContent = times[0] + ' – ' + (times[1] < times[0] ? '次日 ' : '') + times[1];
        };
        field.oninput();
      });
    },
    '两个标签共用一个选择器并保留各自的值。浏览器提供时间输入器，次日提示属于演示数据。',
  );
  add(
    'date',
    '日期与滚轮输入',
    input,
    'ktx/SeslDatePicker:11-L54',
    { 方式: '日历 / 滚动日期', 格式: '年 · 月 · 日' },
    '在两种输入间切换，点前一天或后一天。',
    (el) => {
      let value = '2026-03-22';
      modes(el, ['日历', '逐日'], (v, i) => {
        v.innerHTML = group(
          i
            ? key('chevron-left', '前一天') + '<output>' + value + '</output>' + key('chevron-right', '后一天')
            : `<input type="date" aria-label="选择日期" min="0001-01-01" max="9999-12-31" value="${value}">`,
          'vv-flex',
        );
        if (i)
          choose(v, 'button', (j) => {
            const date = new Date(value);
            date.setUTCDate(date.getUTCDate() + 2 * j - 1);
            if (date.getUTCFullYear() > 0 && date.getUTCFullYear() <= 9999)
              value = date.toISOString().slice(0, 10);
            find(v, 'output').textContent = value;
          });
        else
          find(v, 'input').oninput = (e) => {
            if (e.target.value && e.target.validity.valid) value = e.target.value;
          };
      });
    },
    '日期扩展分别初始化 SeslDatePicker 与 SeslSpinningDatePicker。这里使用网页日期控件和逐日按钮表示同一日期状态。',
  );
  add(
    'groups',
    '带内缩的设置分组',
    surface,
    'preference/DescriptionPreference:40-L133',
    { 文字左右: '24dp', 顶部: '0 / 6 / 20dp', 底部: '20dp' },
    '切换文字在首项、分组和普通行时的留白。',
    (el) => {
      modes(el, ['首项', '分组', '普通'], (v, i) => {
        v.innerHTML =
          `<div class="vv-caption" style="padding-top:${[0, 6, 20][i]}px">${i === 1 ? '连接偏好' : '允许无线网络连接附近设备'}</div>` +
          group('<div class="vv-flex">无线网络' + switchKey('无线网络') + '</div>');
        toggle(v);
      });
    },
    '说明行本身不可点。卡片通过 InsetPreferenceCategory 和 InsetPreferenceFragment 分组，Separator 在没有文字时只占最小高度。',
  );
  add(
    'custom',
    '设置自定义尾部',
    input,
    'preference/UpdatableWidgetPreference:33-L56',
    { 容器: 'LayoutPreference', 更新: '替换尾部布局' },
    '选择尾部类型。切换至开关后可单独操作。',
    (el) => {
      modes(el, ['文字', '徽标', '开关'], (v, i) => {
        v.innerHTML = group(
          '<div class="vv-flex">' +
            icon('cloud') +
            '同步备份' +
            ['<small>刚刚</small>', '<i class="vv-badge">3</i>', switchKey('同步备份')][i] +
            '</div>',
        );
        if (i === 2) toggle(v);
      });
    },
    '布局偏好承载自定义视图，更新控件偏好在绑定后替换右侧内容。这里示范同一行的三种尾部。',
  );
  add(
    'color',
    '带透明度的颜色偏好',
    input,
    'preference/ColorPickerPreference:39-L148',
    { 选色: '预览与透明度', 防连点间隔: '600ms' },
    '选择颜色，再拖动透明度滑杆。',
    (el) => {
      const paints = ['#2276ef', '#7659e4', '#e14c78', '#f28635', '#139679'];
      el.innerHTML = group(
        '<div class="vv-flex">' +
          paints
            .map((c, i) =>
              btn(['蓝', '紫', '粉', '橙', '绿'][i], 'vv-color', '<i style="background:' + c + '"></i>'),
            )
            .join('') +
          '</div>' +
          range('透明度', 0, 100, 100) +
          '<div class="vv-flex"><i class="vv-swatch"></i><output></output></div>',
      );
      let c = 0;
      function refresh(n) {
        const value = paints[c];
        find(el, 'output').textContent = value + ' · ' + n + '%';
        find(el, '.vv-swatch').style.background =
          value +
          Math.round(n * 2.55)
            .toString(16)
            .padStart(2, '0');
      }
      const chooseColor = (i) => {
        c = i;
        select(el, 'button', i);
        refresh(find(el, 'input').valueAsNumber);
      };
      choose(el, 'button', chooseColor);
      slider(el, refresh);
      chooseColor(0);
    },
    '原生偏好在弹窗里调整颜色。网页内联展示色样，不读写设备最近颜色。',
  );
  add(
    'horizontal',
    '图形横向单选偏好',
    input,
    'preference/HorizontalRadioPreference:45-L206',
    { 上距: '18dp', 下距: '14dp', 按住透明度: '60%' },
    '选择排列方式，查看下方单选状态。',
    (el) => {
      el.innerHTML = group(
        ['list', 'layout-grid', 'image']
          .map((s, i) => {
            const name = ['列表', '网格', '封面'][i];
            return btn(name, 'vv-column', icon(s) + name + '<i class="vv-dot"></i>');
          })
          .join(''),
        'vv-flex',
      );
      select(el, 'button', 1);
      choose(el, 'button', (i) => select(el, 'button', i));
    },
    '横向容器为每个选项提供缩略示意和单选圆点。按住时降低透明度。',
  );
  add(
    'seek',
    '带加减键的分档偏好',
    input,
    'preference/SeekBarPreferencePro:56-L140',
    { 模式: '分档', 按钮: '增量加减', 数值: '可自定义单位' },
    '拖动或点击两端，调整字体预览。',
    (el) => {
      el.innerHTML = group(
        '<output></output><div class="vv-flex">' +
          btn('缩小', 'vv-key', '−') +
          range('文字大小', 12, 24, 17) +
          key('plus', '放大') +
          '</div>',
      );
      const r = find(el, 'input');
      slider(el, (n) => {
        const o = find(el, 'output');
        o.textContent = '文字大小 · ' + n + 'sp';
        o.style.fontSize = n + 'px';
        each(el, 'button', (b, i) => (b.disabled = n === (i ? 24 : 12)));
      });
      choose(el, 'button', (i) => {
        r.valueAsNumber += i ? 1 : -1;
        r.oninput();
      });
    },
    '步长和单位可由应用自定义。演示限定为 12–24sp，未改变浏览器字号。',
  );
  add(
    'balance',
    '中点式滑杆',
    control,
    'widget/SeekBarPlus:27-L110',
    { 标志位: '左端 / 中点 / 右端', 反馈: '到达标志位' },
    '拖动左右平衡，尝试回到中央。',
    (el) => {
      el.innerHTML = group(
        '<output></output><div class="vv-meter">' +
          range('声道平衡', -10, 10, 0) +
          '</div><div class="vv-flex">左' +
          btn('居中', 'vv-text') +
          '右</div>',
      );
      const r = find(el, 'input');
      slider(el, (n) => {
        find(el, 'output').textContent = n ? (n > 0 ? '右 ' : '左 ') + Math.abs(n) : '左右平衡';
        r.style.setProperty('--a', Math.min(50, 50 + n * 5) + '%');
        r.style.setProperty('--b', Math.max(50, 50 + n * 5) + '%');
      });
      find(el, 'button').onclick = () => {
        r.value = 0;
        r.oninput();
      };
    },
    '中心模式只保留两端与中点刻度。浏览器模拟刻度与进度，不触发系统振动。',
  );
  add(
    'master',
    '顶部分组总开关',
    control,
    'preference/SwitchBarPreference:23-L48',
    { 控制方式: '整栏', 关联项: '示例联动' },
    '点开关或标题，然后试点组内设置。',
    (el) => {
      el.innerHTML =
        '<div class="vv-flex vv-master">' +
        btn('护眼模式') +
        switchKey('护眼模式') +
        '</div>' +
        group(line('moon', '睡前启用', '已开启'));
      const b = toggle(el, (on) => {
        b.parentElement.classList.toggle('vv-off', !on);
        find(el, '.vv-line').disabled = !on;
      });
      find(el, '.vv-master button').onclick = () => b.click();
      const sub = find(el, 'small');
      find(el, '.vv-line').onclick = () =>
        (sub.textContent = sub.textContent === '已开启' ? '已关闭' : '已开启');
    },
    '总开关以独立的宽栏展示。下方依赖项随示例状态变灰。',
  );
  add(
    'switch',
    '带竖线的开关行',
    control,
    'widget/SwitchItemView:75-L220',
    { 点击范围: '整行 / 分离', 图标底: '38dp' },
    '点左侧文字更改网络，右侧独立开关。再试整行模式。',
    (el) => {
      let mode = 0,
        on = true;
      modes(el, ['分离', '整行'], (v, i) => {
        v.innerHTML = group(line('cloud', '同步相册', '') + switchKey('相册同步', on), 'vv-pair');
        const title = find(v, '.vv-line');
        const update = () => {
          find(v, '.vv-line span').innerHTML =
            '同步相册<small>' + (!on ? '已关闭' : mode ? '所有网络' : '仅 Wi-Fi') + '</small>';
        };
        const b = toggle(v, (val) => {
          on = val;
          update();
        });
        update();
        v.classList.toggle('vv-split-row', !i);
        title.onclick = () => {
          if (i) b.click();
          else {
            mode = 1 - mode;
            update();
          }
        };
      });
    },
    'separateSwitch 决定行和开关能否独立响应。用摘要切换模拟设置选择，保留开关值。',
  );
  add(
    'radio',
    '纵向单选行组',
    input,
    'widget/RadioItemViewGroup:43-L195',
    { 选择: '互斥', 分隔线起点: '64dp' },
    '点选不同画质，观察勾选位置。',
    (el) => options(el, ['原始画质', '节省空间', '仅预览'], ['image', 'cloud', 'images']),
    'RadioItemViewGroup 维护单项选择，RadioItemView 负责显示标题和摘要。',
  );
  add(
    'card',
    '信息行卡片',
    surface,
    'widget/CardItemView:62-L193',
    { 图标: '38dp', 图文间距: '16dp', 上下留白: '8dp' },
    '切换分隔线。点第一项可以消除提醒。',
    (el) => {
      let read = false;
      modes(el, ['内缩', '贯通'], (v, i) => {
        v.innerHTML = group(
          line('bell', '通知', '最新消息', read ? '' : '<i class="vv-badge">N</i>') +
            line('lock', '隐私', '仅自己可见'),
          i ? 'vv-wide' : 'vv-inset',
        );
        choose(v, 'button', (j, b) => {
          if (!j) {
            read = true;
            find(b, '.vv-badge')?.remove();
            find(b, 'small').textContent = '已读';
          } else {
            const sub = find(b, 'small');
            sub.textContent = sub.textContent === '仅自己可见' ? '好友可见' : '仅自己可见';
          }
        });
      });
    },
    '标题、摘要、角标和图标可按内容组合。分隔线能避让图标，也可横跨卡片。',
  );
  add(
    'select',
    '列表选择与覆盖层',
    input,
    'widget/SelectableLinearLayout:64-L185',
    { 选择模式: '勾选 / 遮罩', 列表: '可连续选择' },
    '切换视觉模式，点击或按住后滑过多个项目。',
    (el) => {
      const selected = new Set([0]);
      modes(el, ['勾选', '遮罩'], (v, i) => {
        v.innerHTML = group(list(1, 3), 'vv-check ' + (i ? 'vv-overlay' : ''));
        const render = () => each(v, 'button', (b, j) => b.setAttribute('aria-pressed', selected.has(j)));
        render();
        let drag;
        function set(j, on) {
          if (on) selected.add(j);
          else selected.delete(j);
          render();
        }
        choose(v, 'button', (j) => {
          if (!drag?.moved) set(j, !selected.has(j));
          drag = null;
        });
        v.onpointerdown = (e) => {
          const b = e.target.closest('button');
          drag = null;
          if (!b || e.button !== 0) return;
          const j = [...v.querySelectorAll('button')].indexOf(b);
          drag = { j, on: !selected.has(j) };
        };
        v.onpointermove = (e) => {
          if (!drag || !e.buttons) return;
          const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('button');
          if (!b || !v.contains(b)) return;
          const j = [...v.querySelectorAll('button')].indexOf(b);
          if (j === drag.j) return;
          drag.moved = true;
          for (let k = Math.min(j, drag.j); k <= Math.max(j, drag.j); k++) set(k, drag.on);
        };
        v.onpointercancel = () => (drag = null);
        v.onpointerup = () => setTimeout(() => (drag = null), 0);
      });
    },
    '复选框与整行遮罩是两种选择反馈。网页直接拖动即可连续选择，省略原生长按等待。',
  );
  add(
    'swipe',
    '双向滑动操作',
    motion,
    'delegates/SwipeItemCallbackDelegate:30-L152',
    { 方向: '起点 / 终点', 预览触发: '48px' },
    '水平拖动这一行，也可点下方按钮。',
    (el) => {
      el.innerHTML =
        '<div class="vv-swipe"><span>收藏</span><span>归档</span>' +
        group(line('music-2', '今日录音', '滑动试试')) +
        '</div>' +
        choices(['向左', '还原', '向右']);
      const row = find(el, '.vv-box');
      let x;
      function finish(dx) {
        row.style.transform = '';
        find(row, 'small').textContent = dx > 48 ? '已收藏' : dx < -48 ? '已归档' : '滑动试试';
      }
      row.onpointerdown = (e) => {
        x = e.clientX;
        row.setPointerCapture(e.pointerId);
      };
      row.onpointermove = (e) => {
        if (x != null) row.style.transform = 'translateX(' + Math.max(-92, Math.min(92, e.clientX - x)) + 'px)';
      };
      row.onpointerup = (e) => {
        if (x != null) finish(e.clientX - x);
        x = null;
      };
      row.onpointercancel = () => {
        finish(0);
        x = null;
      };
      choose(el, '.vv-tabs button', (i) => finish((i - 1) * 64));
      find(row, 'button').onclick = (e) => {
        if (!e.detail) finish(70);
      };
    },
    '委托把起点和终点的滑动交给列表动画与操作回调。收藏和归档为示例映射。',
  );
  add(
    'index',
    '自动隐藏索引条',
    nav,
    'widget/AutoHideIndexScrollView:288-L372',
    { 索引: '自动隐藏 / 常驻', 分组: '按首字母' },
    '滚动列表并点击右侧字母。可将索引固定。',
    (el) => {
      const names = ['Album', 'Audio', 'Bluetooth', 'Books', 'Camera', 'Cloud', 'Docs', 'Download'];
      el.innerHTML =
        scroll(names.map((n) => line('folder', n)).join('')) +
        '<div class="vv-index">' +
        Array.from('ABCD', (c) => btn(c)).join('') +
        '</div>' +
        btn('固定索引', 'vv-text');
      const bar = find(el, '.vv-index'),
        area = find(el, '.vv-scroll'),
        lock = find(el, '.vv-text');
      let timer;
      const show = () => {
        bar.classList.remove('vv-silent');
        clearTimeout(timer);
        if (lock.getAttribute('aria-pressed') !== 'true')
          timer = setTimeout(() => bar.classList.add('vv-silent'), 1800);
      };
      choose(bar, 'button', (i) => {
        area.scrollTop = area.children[i * 2].offsetTop;
        show();
      });
      area.onscroll = show;
      area.onfocusin = show;
      area.onclick = show;
      lock.onclick = () => {
        const hold = lock.getAttribute('aria-pressed') !== 'true';
        lock.setAttribute('aria-pressed', hold);
        lock.textContent = hold ? '自动隐藏' : '固定索引';
        show();
      };
      mark(el);
      show();
    },
    '索引条响应滚动与索引触摸。使用四个拉丁字母分组，1.8 秒隐藏为预览参数。',
  );
  add(
    'fab',
    '滚动联动添加按钮',
    nav,
    'widget/ScrollAwareFloatingActionButton:103-L228',
    { 绑定对象: 'RecyclerView', 滚动阈值常量: '4f' },
    '滚动列表，停止后点加号新增示例条目。',
    (el) => {
      el.innerHTML = scroll(list()) + key('plus', '新增', 'vv-fab');
      const b = find(el, '.vv-fab'),
        area = find(el, '.vv-scroll');
      let timer,
        n = 0;
      let top = 0;
      area.onscroll = () => {
        const diff = area.scrollTop - top;
        top = area.scrollTop;
        if (Math.abs(diff) > 4) b.classList.toggle('vv-silent', diff > 0);
        clearTimeout(timer);
        timer = setTimeout(() => b.classList.remove('vv-silent'), 1500);
      };
      b.onclick = () => {
        area.insertAdjacentHTML('afterbegin', line('folder', '新文件夹 ' + ++n));
        area.scrollTop = 0;
        mark(area);
      };
      mark(area);
    },
    '按钮与列表滚动状态联动，原生也会监听快速滚动条和索引。网页在停止滚动后短暂等待再恢复。',
  );
  add(
    'tips',
    '帮助提示与建议偏好',
    surface,
    'widget/TipsCard:50-L126',
    { 标题: '可隐藏', 操作区: '文本 / 胶囊', 建议按钮圆角: '22dp' },
    '切换两种卡片，点操作或关闭，随后可以恢复。',
    (el) => {
      modes(el, ['提示', '建议'], (v, i, draw) => {
        v.innerHTML = group(
          key('x', '关闭') +
            '<b>释放存储空间</b><small>检查可能重复的照片和视频</small>' +
            btn('查看建议', i ? 'vv-primary' : 'vv-text'),
          'vv-tip ' + (i ? 'vv-centered' : ''),
        );
        find(v, '.vv-key').onclick = () => {
          v.innerHTML = btn('恢复提示', 'vv-primary');
          find(v, 'button').onclick = () => draw(i);
        };
        find(v, '.vv-tip button:last-child').onclick = (e) => {
          const back = e.currentTarget.textContent !== '查看建议';
          find(v, 'small').textContent = back ? '检查可能重复的照片和视频' : '发现 3 项相似内容 · 28 MB';
          e.currentTarget.textContent = back ? '查看建议' : '返回';
        };
      });
    },
    'TipsCard 与 TipsCardPreference 使用可选关闭入口和文字操作。SuggestionCardPreference 强调圆角操作按钮，仅展示样例容量。',
  );
  add(
    'onboard',
    '引导图文与底部提示',
    surface,
    'widget/OnboardingTipsItemView:32-L114',
    { 图文最小宽: '260dp', 图文最大宽: '300dp', 底部提示上下距: '20dp' },
    '切换展示方式，点击提示链接。',
    (el) => {
      modes(el, ['使用引导', '底部提示'], (v, i) => {
        v.innerHTML = group(
          (i ? '' : icon('cloud')) +
            '<b>跨设备同步</b><small>在其他设备上查看你的笔记</small>' +
            btn('了解详情', 'vv-text'),
          'vv-tip ' + (!i ? 'vv-centered' : ''),
        );
        find(v, 'button').onclick = (e) => {
          const detail = e.currentTarget.textContent === '了解详情';
          find(v, 'small').textContent = detail ? '在两台设备上使用同一账户。' : '在其他设备上查看你的笔记';
          e.currentTarget.textContent = detail ? '返回' : '了解详情';
        };
      });
    },
    '引导项有图标、标题、说明和自定义颜色。BottomTipView 带独立链接。此处把引导的下一步也设为文字操作。',
  );
  add(
    'links',
    '关联设置卡',
    nav,
    'widget/RelativeLinksCard:114-L240',
    { 标题: '18sp', 链接: '17sp', 横向留白: '24dp' },
    '点链接打开对应的示例设置，再返回卡片。',
    (el) => {
      function home() {
        el.innerHTML = group(
          '<b>还在寻找其他设置？</b>' + ['声音和振动', '通知'].map((t) => btn(t, 'vv-text')).join(''),
          'vv-tip',
        );
        choose(el, 'button', (i) => {
          el.innerHTML = group(
            key('chevron-left', '返回') + ['触摸振动', '通知提示'][i] + switchKey('示例开关'),
            'vv-flex',
          );
          toggle(el);
          find(el, '.vv-key').onclick = home;
        });
      }
      home();
    },
    '在一组偏好设置下方展示其他设置入口。网页只在这张卡片内切换。',
  );
  add(
    'balloon',
    '锚点气泡提示',
    overlay,
    'widget/TipPopup:181-L232',
    { 提示点: '31dp', 箭头: '16 × 12dp', 展开: '500ms', 文字延时: '333ms' },
    '点问号展开，再切换普通和半透明材质。',
    (el) => {
      modes(el, ['普通', '半透明'], (v, i) => {
        function closed() {
          v.innerHTML = btn('展开提示', 'vv-bubble', '?');
          find(v, 'button').onclick = () => {
            v.innerHTML = group(
              '向右滑动即可收藏' + btn('知道了', 'vv-text'),
              'vv-balloon ' + (i ? 'vv-frost' : ''),
            );
            find(v, 'button').onclick = closed;
          };
        }
        closed();
      });
    },
    'TipPopup 包含提示点、展开与关闭三态。选择一种下方锚点位置，预览不自动超时。',
  );
  add(
    'toast',
    '短时与长时提示',
    overlay,
    'widget/SemToast:15-L44',
    { 文字: '16sp', 时长选项: 'SHORT / LONG' },
    '选择短时或长时，等待提示消失。',
    (el) => {
      el.innerHTML = choices(['短时', '长时']) + '<output></output>';
      let timer;
      choose(el, 'button', (i) => {
        clearTimeout(timer);
        const out = find(el, 'output');
        out.innerHTML = `<span class="vv-toast">${i ? '已保存到下载文件夹' : '已保存'}</span>`;
        timer = setTimeout(() => out.replaceChildren(), i ? 3500 : 2000);
      });
    },
    'SemToast 使用自定义文字布局，时长交给系统管理。网页以 2 秒和 3.5 秒展示长短差异。',
  );
  add(
    'bottom-sheet',
    '自适应底部对话框',
    overlay,
    'app/SemBottomSheetDialogFragment:91-L127',
    { 宽度阈值: '640dp', 宽屏单侧: '56dp' },
    '切换模拟屏宽，观察面板两侧。',
    (el) => {
      modes(el, ['390dp', '640dp', '720dp'], (v, i) => {
        v.innerHTML = group(
          '<b>分享给</b><div class="vv-flex">' +
            ['cloud', 'folder', 'share-2'].map((s, j) => key(s, ['云端', '文件夹', '更多'][j])).join('') +
            '</div>',
          'vv-sheet',
        );
        find(v, '.vv-sheet').style.marginInline = i === 2 ? (56 / 720) * 100 + '%' : '0';
        choose(v, 'button', (_, b) => (find(v, 'b').textContent = '已选 · ' + b.getAttribute('aria-label')));
      });
    },
    '这里展示非平板、非桌面路径。超过 640dp 后，每边减去 56dp。预览不会发送文件。',
  );
  add(
    'popover',
    '悬浮窗口锚点',
    overlay,
    'popover/PopOverOptions:205-L283',
    { 竖屏: '360 × 731dp', 横屏: '360 × 574dp', 锚点: '9 处' },
    '点击九宫格内的不同位置，调整浮窗锚点。',
    (el) => {
      el.innerHTML =
        '<div class="vv-anchors">' +
        ['左上', '中上', '右上', '左中', '中心', '右中', '左下', '中下', '右下']
          .map((n) => btn(n, '', n))
          .join('') +
        '</div>';
      choose(el, 'button', (i) => select(el, 'button', i));
      select(el, 'button', 4);
    },
    '保留九种位置关系，选中项代表浮窗位置。三星多窗口的尺寸、偏移和转场需在设备上核对。',
  );
  add(
    'loading',
    '加载指示与按钮等待',
    motion,
    'ktx/Button:22-L143',
    { 按钮: '固定原有尺寸', 等待状态: '禁用', 转圈: '可见时运行' },
    '点击保存，等待进度结束后再次尝试。',
    (el) => {
      el.innerHTML = btn('保存设置', 'vv-primary') + '<output>就绪</output>';
      const b = find(el, 'button'),
        out = find(el, 'output');
      b.onclick = () => {
        b.disabled = true;
        out.textContent = '正在保存';
        b.innerHTML = '<i class="vv-spin"></i>';
        setTimeout(() => {
          b.disabled = false;
          b.textContent = '保存设置';
          out.textContent = '已保存';
        }, 1600);
      };
    },
    '按钮扩展保留原有宽高，等待结束后恢复。OneUiLoadingSpinner 会管理循环播放。网页以 CSS 动画和模拟任务展示。',
  );
  add(
    'search',
    '搜索高亮与匹配',
    input,
    'utils/SearchHighlighter:22-L153',
    { 原生处理: '文字片段高亮', 示例: '首段匹配' },
    '输入“旅行”或“周末”，查看文字高亮和空结果。',
    (el) => {
      el.innerHTML = group(
        '<input aria-label="搜索示例标题" type="search" placeholder="搜索" value="旅行"><div></div>',
      );
      const field = find(el, 'input'),
        dest = field.nextElementSibling;
      field.oninput = () => {
        const word = field.value.trim();
        dest.replaceChildren();
        for (const t of ['周末旅行', '旅行计划', '周末安排']) {
          const pos = t.indexOf(word);
          if (pos < 0) continue;
          const row = document.createElement('div'),
            m = document.createElement('mark');
          m.textContent = word;
          row.append(t.slice(0, pos), m, t.slice(pos + word.length));
          dest.append(row);
        }
        if (!dest.childElementCount) dest.textContent = '没有匹配的文件';
      };
      field.oninput();
    },
    '搜索结果保留上下文并强调匹配文字。此处按字面查找，不复现系统搜索服务。',
  );
  add(
    'adaptive',
    '自适应内容边距',
    nav,
    'widget/AdaptiveCoordinatorLayout:240-L281',
    { 窄屏: '0%', 中屏: '5%', 宽屏: '12.5% / 25%' },
    '拖动模拟宽度，切换屏幕高度观察侧距。',
    (el) => {
      let width = 960;
      modes(el, ['高 800dp', '高 2100dp'], (v, i) => {
        v.innerHTML =
          group('<b>设置</b>', 'vv-demo-width') + '<output></output>' + range('模拟宽度', 320, 2200, width);
        slider(v, (n) => {
          width = n;
          const ratio = n < 589 ? 0 : n <= 959 ? 5 : !i ? 12.5 : n >= 1920 ? 25 : 0;
          find(v, 'output').textContent = n + 'dp · 每侧 ' + ratio + '%';
          find(v, '.vv-box').style.marginInline = ratio + '%';
        });
      });
    },
    '按源码条件顺序计算，589dp 以下不缩进。高度不超过 1919dp 且宽度至少 960dp 时优先走 12.5% 分支。动态内边距容器也能接受独立提供器。',
  );
  add(
    'corners',
    '分角圆角容器',
    surface,
    'delegates/ViewRoundedCornerDelegate:59-L157',
    { 独立控制: '四个角', 底色: '跟随容器' },
    '分别点击四个角，开启或取消圆角。',
    (el) => {
      el.innerHTML = group(['左上', '右上', '左下', '右下'].map((label) => btn(label)).join(''), 'vv-corners');
      function paint() {
        find(el, '.vv-box').style.borderRadius = [0, 1, 3, 2]
          .map((i) => (el.querySelectorAll('button')[i].getAttribute('aria-pressed') === 'true' ? '26px' : '0'))
          .join(' ');
      }
      each(el, 'button', (b, i) => {
        b.setAttribute('aria-pressed', i !== 2);
        b.onclick = () => {
          b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
          paint();
        };
      });
      paint();
    },
    '七种 Rounded 容器共用四角代理，预览使用 26px 标出开启的角。原生采用绘制阶段遮盖。',
  );
  add(
    'stroke',
    '描边文字',
    surface,
    'widget/StrokedTextView:12-L82',
    { 可调属性: '线宽 / 颜色' },
    '滑动调节文字边缘粗细。',
    (el) => {
      el.innerHTML = '<strong>One UI</strong>' + range('文字描边', 0, 5, 2) + '<output></output>';
      slider(el, (n) => {
        find(el, 'strong').style.webkitTextStroke = n + 'px var(--accent)';
        find(el, 'output').textContent = '描边 ' + n + 'px';
      });
    },
    '控件把文字轮廓和填充分开绘制。网页用文字描边预览，像素值为示例设置。',
  );
  add(
    'badge',
    '菜单徽标',
    nav,
    'layout/ToolbarLayout:2152-L2170',
    { 标记: '无 / 圆点 / 计数' },
    '切换角标样式，点击铃铛清空提醒。',
    (el) => {
      modes(el, ['计数', '圆点', '无'], (v, i, draw) => {
        v.innerHTML = btn(
          '清空提醒',
          'vv-bell',
          icon('bell') + (i === 2 ? '' : `<i class="vv-badge">${i ? '' : '12'}</i>`),
        );
        find(v, 'button').onclick = () => draw(2);
      });
    },
    'ToolbarLayout 用数字、圆点、无标三种状态表示菜单提醒。角标只更新当前示例。',
  );
  add(
    'scan',
    '扫码框与识别反馈',
    surface,
    'qr/widget/QrCodeScannerView:83-L199',
    { 取景区: '330 × 440dp', 说明文字: '17dp', 按钮: '60dp' },
    '切换扫描、成功和失败状态。点手电筒图标模拟补光。',
    (el) => {
      modes(el, ['扫描', '成功', '失败'], (v, i) => {
        v.innerHTML = `<div class="vv-camera"><span>${['取景演示', '已识别示例', '无法识别'][i]}</span>${i ? icon(i === 1 ? 'check' : 'x') : key('sun', '模拟补光')}</div>`;
        if (!i) find(v, 'button').onclick = () => find(v, '.vv-camera').classList.toggle('vv-lit');
      });
    },
    '仅模拟取景遮罩、扫描线与识别状态。不会访问相机、相册、闪光灯或解码图像。',
  );
  add(
    'qr',
    '二维码绘制与相机接入',
    surface,
    'qr/widget/QrImageView:85-L290',
    { 外观: '边框 / 定位点 / 图标', 输入: '文本与图像' },
    '查看源码中的原生绘制选项。',
    null,
    '实际编码使用 QrEncoder 与 QrImageView，扫码依赖相机、解码与系统合同。网页不生成可扫描内容，交互可参考扫码框与识别反馈。',
  );
  add(
    'floating',
    '悬浮容器显隐',
    nav,
    'widget/BottomFloatingLayout:36-L166',
    { 进入: '200ms', 退出: '200ms', 约束: '最大子项宽度' },
    '点击隐藏或显示，试试容器中的两项操作。',
    (el) => {
      el.innerHTML =
        btn('隐藏操作栏', 'vv-text') +
        '<output>已选择一项</output>' +
        group(btn('分享') + btn('复制'), 'vv-flex vv-tray');
      const tray = find(el, '.vv-tray');
      find(el, '.vv-text').onclick = (e) => {
        tray.inert = !tray.inert;
        e.currentTarget.textContent = tray.inert ? '显示操作栏' : '隐藏操作栏';
      };
      choose(tray, 'button', (_, b) => (find(el, 'output').textContent = '已选 · ' + b.textContent));
    },
    '容器约束子项的最大宽度，并整体进出底部。示例以父容器下边缘作为动画边界。',
  );
  add(
    'nav-glass',
    '原生底栏选中层',
    nav,
    'layout/compat/Sesl9ToolbarCompatibility:222-L365',
    { 单项内缩: '4dp', 浅色选中: '#14000000', 深色选中: '#24FFFFFF' },
    '切换标签并按住，比较选中层与按压覆盖范围。',
    (el) => {
      el.innerHTML =
        '<output></output>' +
        group(
          ['首页', '相册', '收藏']
            .map((s, i) => btn(s, 'no-recoil', icon(['house', 'images', 'heart'][i]) + s))
            .join(''),
          'vv-flex vv-trail vv-frost',
        );
      const pick = (i) => {
        select(el, 'button', i);
        find(el, 'output').textContent = ['最近加入', '我的相册', '收藏夹'][i];
      };
      choose(el, 'button', pick);
      pick(0);
    },
    'XML 兼容层将 BottomNavigationView 放入悬浮容器，保留高光边线和选中底色。预览用 CSS 近似系统模糊和按压覆盖层。',
  );
  add(
    'font',
    '自定义字体与输入',
    input,
    'widget/OneUiViewInflater:24-L62',
    { 应用范围: '文本 / 按钮 / 输入项', 字体: 'One UI Sans' },
    '输入预览文本，切换输入行和按钮文字。',
    (el) => {
      let text = '我的相册';
      modes(el, ['标题', '按钮', '已选项'], (v, i) => {
        v.innerHTML = group('<input maxlength="18" aria-label="预览文字"><output></output>', 'vv-font');
        const f = find(v, 'input');
        f.value = text;
        f.oninput = () => {
          text = f.value;
          find(v, 'output').textContent = (i === 2 ? '✓  ' : '') + text;
        };
        f.oninput();
        find(v, 'output').className = ['vv-large', 'vv-fill', 'vv-label'][i];
      });
    },
    '原生在布局创建和窗口挂载时给文字类控件应用字体。示例使用浏览器系统字体，只演示文字角色。',
  );
  add(
    'spinner',
    '下拉选择与提示文字',
    input,
    'ktx/Spinner:11-L74',
    { 来源: '条目数组', 回调: '选择新项' },
    '从下拉框中选择一个排序规则，观察列表。',
    (el) => {
      el.innerHTML = group(
        '<select aria-label="排列规则"><option>名称升序</option><option>名称降序</option><option>最近使用</option></select><div></div>',
      );
      const field = find(el, 'select');
      field.onchange = () => {
        field.nextElementSibling.innerHTML = [
          [1, 2, 0],
          [0, 2, 1],
          [2, 1, 0],
        ][field.selectedIndex]
          .map((n) => line('folder', ['旅行', '办公', '家庭'][n]))
          .join('');
        mark(el);
      };
      field.onchange();
    },
    'Android 扩展将条目绑定至适配器，并在选择时调用监听器。这里使用浏览器的原生下拉框。',
  );
  add(
    'pressure',
    '行按压与取消反馈',
    motion,
    'utils/SemTouchFeedbackAnimator:18-L51',
    { 输入: '触屏或笔', 阶段: '按下 / 抬起 / 取消' },
    '按住行查看按压反馈，松开选择，再点击撤销。',
    (el) => {
      el.innerHTML = group(line('bookmark', '稍后阅读', '点按切换状态'));
      const b = find(el, 'button');
      b.setAttribute('aria-pressed', false);
      b.onclick = () => {
        const read = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', read);
        find(el, 'small').textContent = read ? '已保存' : '未保存';
      };
    },
    '触摸与手写笔按下时同时改变背景和缩放，抬起或取消时释放。浏览器采用图鉴按压曲线，省略笔专用事件。',
  );
  add(
    'window-blur',
    '窗口模糊与回退',
    surface,
    'ktx/View:234-L264',
    { 模式: '窗口', 预设: '超厚浅色 / 深色' },
    '点击卡片，切换模糊与纯色底。',
    (el) => {
      el.innerHTML = btn('切换背景模糊', 'vv-box vv-frost', '背景模糊 · 开');
      const b = find(el, 'button');
      b.setAttribute('aria-pressed', true);
      b.onclick = () => {
        const on = b.classList.toggle('vv-frost');
        b.textContent = '背景模糊 · ' + (on ? '开' : '关');
        b.setAttribute('aria-pressed', on);
      };
    },
    '原生使用 SemBlurCompat 的窗口预设。浏览器只处理本地演示图片，实际模糊曲线和圆角由系统决定。',
  );
  add(
    'edge',
    '边到边系统栏',
    nav,
    'utils/EdgeToEdge:24-L154',
    { 处理对象: '状态栏 / 导航栏', 显示: '原生窗口' },
    '查看原生系统栏和窗口适配代码。',
    null,
    '需要 Android Window 与 Insets。网页不接管设备的系统栏，也不模拟系统手势。',
  );
  return entries;
})();
