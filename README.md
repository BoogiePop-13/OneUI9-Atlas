# One UI 9 Atlas · 交互设计图鉴

在浏览器中操作 74 个界面示例，查找尺寸、配色、动画时间和参考出处。社区独立整理，与三星官方无隶属关系。

[打开图鉴](https://boogiepop-13.github.io/OneUI9-Atlas/) · [中文参考手册](docs/guide.md) · [设计参数](https://boogiepop-13.github.io/OneUI9-Atlas/#/tokens) · [参考资料](https://boogiepop-13.github.io/OneUI9-Atlas/#/sources)

## 图标库

[图标库](https://boogiepop-13.github.io/OneUI9-Atlas/#/icons)收录 1,735 个 SVG，支持中文别名、英文文件名和 15 个分类。选中图标后可调整颜色与尺寸，复制或下载 SVG 和 Android VectorDrawable。图标来自多个版本，实际来源、许可和生成方式见[图标库说明](docs/icon-library.md)。

## 各个库示例

[各个库示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/core)按来源筛选 56 个演示。每个组件也能在[组件总览](https://boogiepop-13.github.io/OneUI9-Atlas/#/)中直接操作，点击名称可查看参数和对应版本的源码或手册。

| 来源 | 示例数 | 试一试 |
| --- | ---: | --- |
| [SESL9 AndroidX](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/ax) | 15 | [回到顶部按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/to-top) |
| [SESL9 Material](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/mat) | 4 | [带分隔线的按钮组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/divided) |
| [OneCompose](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/com) | 21 | [多选编辑药丸](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/editbar) · [睡眠时段圆盘](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/sleep) |
| [Design Updated 9.5](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/updated) | 8 | [单手下拉标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-header) · [六种按钮样式](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-button) · [逐字模糊显现](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-reveal) |
| [Design Skill 9](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/skill) | 8 | [随滚动收起的大标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-header) · [宽轨道开关](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-switch) · [底部搜索胶囊](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-search) |

所有交互均在网页本地模拟。选择、移除、更新和优化仅作用于示例数据。取色范围限于示例画布，锁屏卡片只展示布局。Android 的触觉、系统权限和窗口行为需要另行在设备上验证。

## 使用

- 在[滑动条对照](https://boogiepop-13.github.io/OneUI9-Atlas/#/sliders)里试用六种滑动条。横向亮度和竖向音量胶囊参考 [OneUIThickSlider](https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/OneUIThickSlider.java#L130-L261)，点三点可切换图标、数值和 80% 警示区。图鉴根据真机观察补充了按压动画，试用参数为按住时用 150 ms 放大至 105%，松手时用 250 ms 回弹。在[分档模式选择器](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/stepped)详情中可开启慢速播放。常用按钮的 SVG、Android 和 Compose 文件见[图标对照](docs/icons.md)。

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
- `previews.js` 和 `previews.css` 定义基础示例。`core-index.js` 登记各库示例及其来源。`core-demos.js`、`updated-demos.js` 和 `skill-demos.js` 与对应的样式文件实现交互。`app.js` 处理导航、查询、收藏及导出。
- 更正参数时，请附上可核对的公开链接、版本和测量条件。请在明暗主题及手机宽度下检查新增示例。

## 素材署名

- 湖景照片由 [Luca Bravo](https://unsplash.com/photos/zAjdgNXsMeg) 拍摄，适用 [Unsplash License](https://unsplash.com/license)。
- 线性图标选自 [Lucide](https://lucide.dev/)，保留[许可及署名](assets/lucide-LICENSE.txt)。
- GitHub 标记来自 [Simple Icons](https://github.com/simple-icons/simple-icons)，用于链接到本项目仓库。One UI 和 GitHub 的名称与标记归各自权利人所有。
