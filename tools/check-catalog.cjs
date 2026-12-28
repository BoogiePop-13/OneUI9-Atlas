// Run "node tools/check-catalog.cjs --write" from a local checkout to refresh the public inventory.
// Optional: --sources DIR also checks pinned source trees at DIR/owner/repo/revision/.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8').replaceAll('\r\n', '\n');
const args = process.argv.slice(2);
const context = vm.createContext({ document: { addEventListener() {} }, window: {} });
const index = read('index.html');
for (const [, script] of index.matchAll(/<script src="([\w-]+\.js)\?/g)) {
  if (script === 'app.js') break;
  if (['oneui-shell.js', 'oneui-picker.js', 'icon-browser.js', 'icon-vector.js', 'sliders.js'].includes(script)) continue;
  vm.runInContext(read(script), context, { filename: script });
}
const { catalog, libraries, coreLabels, coreRepos, componentFamilies, sources, categories, panels, coreDemos } =
  vm.runInContext(
    '({catalog,libraries,coreLabels,coreRepos,componentFamilies,sources,categories,panels,coreDemos})',
    context,
  );
const groups = new Map(),
  entries = new Map(),
  tree = new Map();
if (args.includes('--sources')) {
  const base = path.resolve(args[args.indexOf('--sources') + 1]);
  for (const { repo, revision } of libraries) {
    const direct = path.join(base, repo, revision);
    const name = repo.split('/').pop() + '-' + revision;
    const local = fs
      .readdirSync(base, { withFileTypes: true })
      .find((d) => d.isDirectory() && fs.existsSync(path.join(base, d.name, name)));
    const dir = fs.existsSync(direct) ? direct : local && path.join(base, local.name, name);
    assert(dir, 'Source checkout missing for ' + repo);
    tree.set(repo, dir);
  }
}
for (const e of catalog) {
  const { id, category, native, lib, refs } = e;
  assert(/^[a-z0-9-]+$/.test(id) && !entries.has(id), 'Invalid/duplicate ID ' + id);
  entries.set(id, e);
  assert(
    categories[category] && e.name && e.en && e.note && e.try && Object.keys(e.params).length,
    'Incomplete ' + id,
  );
  assert(typeof panels[id] === 'function', id + ' panel');
  for (const key of refs) assert(sources[key]?.url, id + ' source ' + key);
  if (!lib) continue;
  assert(native || typeof coreDemos[id] === 'function', id + ' interaction');
  const repo = coreRepos[lib];
  const project = libraries.find((p) => p.repo === repo);
  const link = sources[refs[0]].url,
    prefix = 'https://github.com/' + repo + '/blob/' + project.revision + '/';
  assert(link.startsWith(prefix) && project.files[id], id + ' revision');
  if (tree.has(repo)) {
    const [relative, anchor] = link.slice(prefix.length).split('#');
    const file = path.join(tree.get(repo), decodeURIComponent(relative));
    assert(fs.existsSync(file), id + ' missing ' + file);
    if (anchor) {
      const lines = fs.readFileSync(file, 'utf8').trimEnd().split('\n').length;
      const m = anchor.match(/^L(\d+)(?:-L(\d+))?$/);
      assert(
        m && +m[1] >= 1 && +m[1] <= lines && (!m[2] || (+m[2] >= +m[1] && +m[2] <= lines)),
        id + ' ' + anchor + ' of ' + lines,
      );
    }
  }
}
for (const [title, list] of Object.entries(componentFamilies)) {
  assert(/[\u4e00-\u9fff]/u.test(title) && list.includes(' '), 'Invalid family label ' + title);
  for (const id of list.split(' ')) {
    assert(entries.has(id) && !groups.has(id), 'Unknown or repeated family entry ' + id);
    groups.set(id, title);
  }
}
for (const [, css] of index.matchAll(/href="([\w-]+\.css)\?/g)) read(css);
const url = 'https://boogiepop-13.github.io/OneUI9-Atlas/#';
const stats = (items) => {
  const frames = new Set(items.map((e) => groups.get(e.id) || e.id)).size;
  const native = items.filter((e) => e.native).length;
  return { frames, count: items.length, demos: items.length - native, native };
};
const libraryEntries = catalog.filter((e) => e.lib);
const all = stats(catalog),
  core = stats(libraryEntries);
const rows = [],
  sections = [];
const audit = {
  ax: ['ax', 'axextra'],
  mat: ['mat', 'base'],
  updated: ['updated', 'views'],
  flutter: ['flutter', 'dart'],
  nav: ['resources'],
  galaxy: ['resources'],
};
for (const [lib, label] of Object.entries(coreLabels)) {
  const items = libraryEntries.filter((e) => e.lib === lib);
  const repo = coreRepos[lib];
  const project = libraries.find((p) => p.repo === repo);
  const s = stats(items);
  assert(items.length, 'Empty library ' + lib);
  const docs = (audit[lib] || [lib]).map((name) => `[${name}](coverage-${name}.md)`).join(' · ');
  rows.push(`| [${label}](${url}/core/${lib}) | ${s.frames} | ${s.demos} | ${s.native} | ${docs} |`);
  sections.push(
    `<a name="${lib}"></a>\n\n## ${label}\n\n[${repo} · ${project.revision.slice(0, 8)}](https://github.com/${repo}/tree/${project.revision}) · [在图鉴中筛选](${url}/core/${lib})\n\n| 组件框 | 演示或说明 | 类型 | 来源 |\n| --- | --- | --- | --- |`,
  );
  for (const e of items) {
    const source = sources[e.refs[0]];
    sections.push(
      `| ${groups.get(e.id) || e.name} | [${e.name}](${url}/item/${e.id}) | ${e.native ? '原生说明' : '网页演示'} | [${source.name.replaceAll('|', '/')}](${source.url}) |`,
    );
  }
  sections.push('');
}
const report = `# One UI 9 Atlas 收录清单

[组件总览](${url}/)有 ${all.frames} 个组件框，内含 ${all.demos} 个网页演示和 ${all.native} 项原生说明。其中 ${all.count - core.count} 个基础示例综合了多份参考。

[各个库示例](${url}/core)按 ${libraries.length} 个来源分别收录 ${core.demos} 个演示和 ${core.native} 项原生说明。一个组件框可包含多个实现，筛选后仅保留匹配项。因此各行的组件框数量不能直接相加。

点组件框内的来源选项切换实现。打开详情可查看当前实现的参数、交互说明和固定版本的源码。收藏及分享链接指向当前实现。

## 范围和限制

按固定提交的用户可见组件、样式和交互整理，同一实现的状态、重载和组合用法可以共用演示。工具函数、测试、内部适配层等不单独计数。跨版本实现、通用 Material 控件、Flutter 移植和应用样例分别标注来源。系统窗口、真实触觉、设备接口与性能表现仍需在原生环境核对。

下表的分模块记录说明了具体覆盖边界。计数来自本站登记的条目，不能据此推算上游所有 API 的覆盖率。运行 node tools/check-catalog.cjs 可以检查清单、ID 和固定版本链接。增加 --sources DIR 可核对本地源码文件和引用行号。

| 来源 | 组件框 | 交互演示 | 原生说明 | 分模块记录 |
| --- | ---: | ---: | ---: | --- |
${rows.join('\n')}

${sections.join('\n')}`;
if (args.includes('--write')) fs.writeFileSync(path.join(root, 'docs/coverage.md'), report);
else assert(read('docs/coverage.md') === report, 'Regenerate docs/coverage.md with --write');
for (const [, name] of report.matchAll(/\]\((coverage-[\w-]+\.md)\)/g)) read('docs/' + name);
console.log(JSON.stringify({ all, core, libraries: rows.length, checkedTrees: tree.size }));
