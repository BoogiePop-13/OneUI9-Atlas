# One UI 9 Atlas · 交互设计图鉴

在 159 个组件框中查看 533 个网页演示和 10 项原生说明，查询设计参数、交互逻辑和来源。社区独立整理，与三星官方无隶属关系。

[打开图鉴](https://boogiepop-13.github.io/OneUI9-Atlas/) · [中文参考手册](docs/guide.md) · [设计参数](https://boogiepop-13.github.io/OneUI9-Atlas/#/tokens) · [参考资料](https://boogiepop-13.github.io/OneUI9-Atlas/#/sources)

## 图标库

[图标库](https://boogiepop-13.github.io/OneUI9-Atlas/#/icons)收录 1,735 个 SVG，支持中文别名、英文文件名和 15 个分类。选中图标后可调整颜色与尺寸，复制或下载 SVG 和 Android VectorDrawable。图标来自多个版本，实际来源、许可和生成方式见[图标库说明](docs/icon-library.md)。

## 各个库示例

[各个库示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/core)按 11 个来源筛选。打开[组件总览](https://boogiepop-13.github.io/OneUI9-Atlas/#/)还能看到 18 个综合参考的基础示例。两处共用组件框，卡片左下方的来源菜单可切换同类实现。点击标题打开详情，参数、源码、收藏和链接都对应当前选择。

- 看[开关](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/switch)时，可以切到 Design Skill 观察 44 × 24dp 的宽轨道，再换到 OneCompose，试试按住时的滑块形变。
- 打开[折叠大标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/header)，对照 SESL9 的吸附、Design Updated 9.5 的二次展开和 One9 的标题离场。
- [收录清单](docs/coverage.md)按来源列出每个演示、仅原生可用的功能、固定版本和核对范围。同一组件的不同状态可以在一个演示里切换，各库的实现仍分别记录。

所有交互均在网页本地模拟。选择、移除、更新和优化仅作用于示例数据。取色范围限于示例画布，锁屏卡片只展示布局。Android 的触觉、系统权限和窗口行为需要另行在设备上验证。

## 使用

- [视频库 0.226 的「更多」菜单](docs/videolib-more.md)记录顶部药丸变形、编辑菜单独立弹出和播放器按内容定宽三种行为。
- 在[图片磁贴](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/tk-tile)上切换 Toolkit 的黑色渐变和参考视频库实现的相册式渐进模糊。
- 在[滑动条对照](https://boogiepop-13.github.io/OneUI9-Atlas/#/sliders)里试用六种滑动条。[横向亮度和竖向音量胶囊](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/tk-thick)参考 [OneUIThickSlider](https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/OneUIThickSlider.java#L130-L261)，点三点可切换图标、数值和 80% 警示区。图鉴根据真机观察补充了按压动画，试用参数为按住时用 150 ms 放大至 105%，松手时用 250 ms 回弹。在[分档模式选择器](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/stepped)详情中可开启慢速播放。常用按钮的 SVG、Android 和 Compose 文件见[图标对照](docs/icons.md)。

- 直接操作卡片中的示例，点击组件名查看详情。可以从详情页复制单个参数或分享当前组件链接。
- 按 Ctrl K 或 ⌘ K 搜索组件、用途与参数。主题、强调色、显示方式和收藏保存在当前浏览器中。
- [折叠标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/header) 支持输入窗口高度和系统栏尺寸。[页面转场](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/transition) 可以慢速播放。
- 在[组件库与样例](https://boogiepop-13.github.io/OneUI9-Atlas/#/libraries)按平台和组件筛选项目。可直接对照[开关](https://boogiepop-13.github.io/OneUI9-Atlas/#/libraries/switch)或[折叠大标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/libraries/header)，也可以阅读[完整源码索引](docs/libraries.md)。
- 在设计参数页导出 JSON，保留每个组件的参考链接。示例在网页中按容器适配，标注的 dp、sp 对应 Android 的尺寸和文字单位。

## 资料依据

三星公开指南用于解释布局与交互原则。精确参数主要参考 [SESL9 AndroidX](https://github.com/tribalfs/sesl-androidx)、[SESL9 Material](https://github.com/tribalfs/sesl-material-components-android) 的指定提交，以及 [OneCompose](https://github.com/fun7772ei/OneCompose)、[Nessuno6](https://github.com/Nessuno6/oneui-design-skill) 和 [Compose 页面转场](https://github.com/rustamsafarovrs/oneui-nav-transitions) 等社区资料。数值适用范围及各家测量差异见手册。交互预览用 HTML、CSS 和 JavaScript 独立实现，浏览器效果受字体、设备和渲染方式影响。

## 本地预览与维护

在仓库根目录运行 `python -m http.server 8000`，打开 http://localhost:8000/ 。站点为静态文件，GitHub Pages 从 main 分支根目录发布。

- `catalog.js` 保存组件、参数和资料来源。新增条目时使用稳定的英文 id，标明数据来源及适用场景。
- `libraries.js` 记录项目、平台和组件对应的文件。引用已有来源时复用 `catalog.js` 的键，新增源码路径时固定到核对过的提交，并同步 `docs/libraries.md`。
- `core-index.js` 登记来源和演示模块，`families.js` 按稳定 ID 把相近实现收进同一个组件框，`variants.js` 处理实现切换。新增或调整条目后运行 `node tools/check-catalog.cjs --write` 更新清单，再用 `node tools/check-catalog.cjs` 核对登记结果。
- 更正参数时，请附上可核对的公开链接、版本和测量条件。请在明暗主题及手机宽度下检查新增示例。

## 素材署名

- Design Updated 演示中按上游 XML 转换的图形见[资源对照](docs/coverage-updated.md)，保留[项目许可](assets/design-updated-LICENSE.txt)和[图标包许可](assets/oneui/LICENSE.txt)。

- 湖景照片由 [Luca Bravo](https://unsplash.com/photos/zAjdgNXsMeg) 拍摄，适用 [Unsplash License](https://unsplash.com/license)。
- 线性图标选自 [Lucide](https://lucide.dev/)，保留[许可及署名](assets/lucide-LICENSE.txt)。
- GitHub 标记来自 [Simple Icons](https://github.com/simple-icons/simple-icons)，用于链接到本项目仓库。One UI 和 GitHub 的名称与标记归各自权利人所有。
