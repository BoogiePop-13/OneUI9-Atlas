# One UI 9 手机应用设计参考

适用于在 Android 上设计列表、媒体库、文件管理和设置界面。下文区分三种依据，方便设计时追溯每个参数。

- **三星指南**描述布局、任务优先级和交互原则。三星公开的 [One UI 设计系统][官网] 跨多个版本，尚未找到一份覆盖 9.0 全部控件、尺寸和动画曲线的官方规范。
- **SESL9 源码**给出开源组件的默认值和触发条件。以下链接固定在 tribalfs 的 AndroidX `3305971` 和 Material `c147277` 两个提交，便于复核。主题覆盖、自定义布局和设备配置会改变实际结果。
- **社区实测与实现**提供整屏排布和操作样例。数值由项目作者报告。本次核对了公开文档和代码，未在 One UI 9 设备复测。

## 1. 先确定页面结构

三星把页面上方留给浏览信息，把常用操作放到容易触达的区域。展开时标题居中，副信息排在下方。紧凑状态为内容让出空间，离开再返回时恢复原来的展开程度和滚动位置。顶栏主要动作建议最多三个，末端放更多操作。[基本布局][基本布局] · [顶栏指南][顶栏指南]

| 场景 | 首屏重点 | 滚动及返回 |
| --- | --- | --- |
| 媒体库、文件夹列表 | 浏览内容、切换视图、搜索、排序 | 保持当前标签和内容锚点。工具图标与背景可分别控制显隐 |
| 有封面的详情页 | 封面承载名称和统计，返回与工具悬浮在图像上 | 收拢封面时，首组内容跟随封面下边缘移动。返回上级恢复原位置 |
| 设置列表 | 分组卡片、当前值、直接可操作的开关 | 从子页返回时保留原组位置及标题状态 |
| 搜索、选择、重命名 | 显示当前任务的输入框或动作 | 退出时恢复来源页面。键盘位移只作用于需要跟随输入的控件 |

表中是面向应用的组合建议。首次进入是否展开、从列表中段滑回顶部后是否需要再次下拉、视频封面如何裁切，均需由产品明确。社区样例可参照 [导航观察][导航观察] 和 [页面组件][OneCompose 组件]。

## 2. 标题区、折叠手感与上下边缘

### 展开高度

SESL9 在 API 35 及以上的常规计算路径中，用**完整窗口高度**选比例，再用**扣除上下系统栏后的窗口高度**乘比例。左右分屏、横屏、折叠屏都应按当前窗口重算。下表的区间包含左端，不含右端。[高度分档][高度分档] · [高度计算][高度计算]

| 窗口高 dp | 比例 | 窗口高 dp | 比例 |
| --- | ---: | --- | ---: |
| 低于 441 | 使用折叠高度 | 750–780 | 36% |
| 441–545 | 59% | 780–830 | 34% |
| 545–580 | 51% | 830–960 | 32% |
| 580–616 | 48% | 960–1200 | 29% |
| 616–655 | 44% | 1200–1400 | 25% |
| 655–700 | 41% | 1400–1690 | 22% |
| 700–750 | 38% | 1690 及以上 | 20% |

例如完整窗口高 832dp、上下系统栏共 64dp，默认展开栏约为 `(832 − 64) × 0.32 = 245.76dp`。这个结果是栏的基础高度，包含其内部工具区。自定义高度和额外内容另有分支。默认折叠条件还会检查最小屏宽和显示高度，因此有展开高度的页面也可能以紧凑状态打开。

### 同一个页面上有三种高度

| 对象 | 参考值 | 适用范围 |
| --- | --- | --- |
| 展开标题文字 | 单标题 34sp，带副标题时主标题 30sp、副标题 15sp | SESL9 默认资源，长文本和字体缩放需单独检查 |
| 紧凑操作栏 | 56dp | SESL9 AppCompat 基础栏高 |
| 返回圆形与右上操作背景 | 48dp | SESL9 悬浮工具背景高度，起始侧返回区和末端菜单各有 12dp 的定位资源 |

社区资料还会列出 60dp 和 64dp 的紧凑栏或操作行。控件、容器和整行分别测量，避免把整行高度赋给药丸。[标题尺寸][标题尺寸] · [基础尺寸][尺寸] · [浮层尺寸][浮层尺寸] · [OneCompose 参数][OneCompose 参数] · [导航观察][导航观察]

### 手势到画面的映射

1. **手指拖动时**，展开标题和紧凑标题各自按位移改变透明度。以标准路径为例，令 `x = abs(栏顶部偏移) / 栏总高度`。展开标题在 x 约 0.365 时淡完，紧凑标题在 x 约 0.35 时开始出现，在约 0.593 时达到满强度。这里的分母是栏总高度。实际边界还取决于折叠状态。[双标题][双标题] · [浮动标题][浮动标题]
2. **松手时**，先判断目标位置，再计算吸附时间。常规展开与抬起状态的阈值系数分别为 0.43 和 0.52，快速甩动、禁止吸附和允许隐藏会改变结果。常规偏移动画采用 `SINE_OUT_80`，时长受速度影响，通常 250–450ms，剩余距离小于 10px 时可直接到位。[阈值][阈值] · [吸附][吸附] · [速度][速度]
3. **紧凑栏继续隐藏时**，浮动工具栏的标题淡出分支为 100ms，重新显示为 150ms。进入完全隐藏状态也有立即隐藏分支。图标、文字与背后的玻璃可以独立变化。[状态切换][状态切换] · [浮动标题][浮动标题]
4. **边缘处理**跟随实际栏位置。SESL9 在偏移变化时同步更新顶部渐隐边界、滚动条起点和内容可见范围。实现时把系统栏安全区、滚动内容留白、浮层自身高度分别计量，避免重复留白。[边缘联动][边缘联动]

## 3. 色彩、莫奈和玻璃

SESL9 通用色值适合用作主题默认值。颜色按用途命名，取色、深色和按压状态各自映射。[SESL9 色板][色板]

| 用途 | 浅色 | 深色 |
| --- | --- | --- |
| 页面背景 | `#F3F3F5` | `#010102` |
| 普通表面 | `#FCFCFF` | `#17171A` |
| 容器表面 | `#E4E4E7` | `#3A3A3D` |
| 基础强调色 | `#387AFF` | `#387AFF` |
| 普通表面按压层 | 黑色约 10% | 白色约 20% |

**动态取色。** OneCompose 的实现将强调色、标题、浅色画布和深色卡片分开映射。浅色模式把取色轻微混入画布，深色模式把取色轻微混入卡片。其文档给出的混合比例约为 5.5% 和 7.5%。这是该库的配色方案。验证时分别查看动态取色开关、亮暗主题，以及标题、返回箭头、开关、禁用态和选中态。[OneCompose 参数][OneCompose 参数]

**玻璃。** 分开调节背景采样、模糊、颜色曲线、表面叠色及外部遮罩。SESL9 的悬浮组件通过高度层级选择明暗两套模糊参数，层级之间可以插值。常见高度档为 0、2、4、8、16dp，菜单和工具栏悬浮背景的默认中档为 4dp。对话框还会检查设备支持、主题和背景条件。[视觉层级][视觉层级] · [层次模糊][层次模糊] · [尺寸][尺寸] · [对话框模糊][对话框模糊]

OneCompose 的参考起点是悬浮表面 26dp 模糊、浅色叠色 85%、深色叠色 82%，弹窗 32dp 模糊、浅色叠色 84%、深色叠色 86%。这些是社区实现参数。对图像封面单独校验白字可读性，边缘渐隐、整窗变暗和药丸内部叠色分别测量。[OneCompose 参数][OneCompose 参数]

### 图片磁贴、文件夹小封面和内页大封面

在[图片磁贴](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/tk-tile)中切换「黑色渐变」「相册小封面」「内页大封面」。前两种保持同一裁切和字号，适合比较文字背后的纹理。内页示例用宽幅裁切展示顶部状态栏。

- **黑色渐变**沿用 [ImageTileView](https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/ImageTileView.java#L44-L73) 的做法。底部 82dp 从透明渐变到约 73% 黑色，照片细节保持清晰。
- **相册小封面和内页大封面**参考 VideoLib 0.226。两者共用下半幅的渐进模糊和线性黑色遮罩。文字绘制在它们上方。内页另外在顶部叠加独立的黑色渐变，从顶边的 68% 降到封面高度 22% 处的 0%，确保白色状态栏清晰。

| 距封面顶部的高度 | 模糊半径（约） | 底部黑色遮罩 |
| --- | --- | --- |
| 0% 至 50% | 0dp | 0% |
| 62.5% | 0.51dp | 5% |
| 75% | 2dp | 10% |
| 87.5% | 4.45dp | 15% |
| 100% | 8dp | 20% |

VideoLib 使用 Haze，封面和导航药丸分别设定半径。0.226 的导航药丸使用 26dp，封面上限为 8dp。封面按宽高各 50% 采样，不加白纱、噪点或额外色调。以封面高度比例 `y` 为输入，取 `p = clamp(2y − 1, 0, 1)`。在 `[0, 1]` 上等距取 64 个点，计算 `cubic-bezier(0.563, 0, 1, 1)`，对相邻控制点的值做线性插值，再乘 8dp 得到模糊半径。底部遮罩的透明度独立按 `0.20 × p` 计算。

这套参数可对照公开版 0.217 的[封面绘制](https://github.com/BoogiePop-13/VideoLib/blob/3129ba2433d229f44f2d314c31b1b178c83c7b4f/app/src/main/java/com/local/videolib/ui/FolderCoverImage.kt#L29-L76)与[顶部遮罩](https://github.com/BoogiePop-13/VideoLib/blob/3129ba2433d229f44f2d314c31b1b178c83c7b4f/app/src/main/java/com/local/videolib/ui/FolderExpandedCover.kt#L42-L72)。网页通过 Canvas 按行近似 Haze 的效果，预览中用 1 个 CSS 像素对应 1dp。

## 4. 导航药丸和快速滚动条

- **底部导航。** 两份社区资料均给出可见高度 56dp、距底部安全区 8dp、选中层上下各缩进 4dp，内层高 48dp。SESL9 图文模式的图标为 24dp、标签 10sp，单项宽度资源为 56–96dp，悬浮导航最大宽度 430dp。纯文字模式有独立的 18sp 文本资源。[导航尺寸][导航尺寸] · [导航观察][导航观察] · [OneCompose 参数][OneCompose 参数]
- **滚动显隐。** SESL9 浮动容器启用滚动联动后，存在 AppBar 时会先检查其隐藏状态。持续向内容深处滚动累计超过 400dp 可触发淡出，反向滚动可恢复。源码中 50ms 用于重置滚动累计，300ms 用于延后重新显示。快速滚动另有开始和结束回调。这些时间分别描述触发时机和计数窗口。[滚动触发][滚动触发] · [显隐][显隐] · [延时][延时] · [浮层尺寸][浮层尺寸]
- **右侧滑块。** 默认绘制宽度从 3dp 增至 5dp，宽度变化 350ms，颜色变化 150ms，拖动时使用约 60% 不透明的主题主色。记录触点与滑块中心的偏差可避免按住时跳位。带分组预览的列表可在区段变化时根据速度切换振动反馈。资源中的最小高度 40dp 与绘制宽度分别控制。[滑块尺寸][滑块尺寸] · [快速滚动][快速滚动]

## 5. 设置、弹窗与微交互

在[设置列表示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/settings)中，按住同一行的不同位置，可以对照两种按压反馈。分区行的灰色止于竖线，右侧开关单独响应。用键盘操作时，波纹从行中心展开。

- **灰色波纹**沿用 [SESL 的列表波纹资源][列表波纹]。网页示例用 260ms 从触点扩散到最远的角，按住保持，松手后用 350ms 淡出。浅色模式叠黑约 10%，深色模式叠白约 16%。
- **整行灰阶**对应 [Android 10 起的 SESL 默认主题][列表灰阶]。按下时[整行蒙层][灰阶蒙层]在 100ms 内显现，松手后用 350ms 淡出。浅色模式叠黑约 10%，深色模式叠白 20%。[色板][色板] · [按压时间][按压时间]

| 用户要做的事 | 控件和交互 | 依据 |
| --- | --- | --- |
| 切换单个功能 | 单开关行，点击行或开关只触发一次。文字、轨道和整行保持原位 | [OneCompose 组件][OneCompose 组件] |
| 开关一组功能，并配置子项 | 左侧文字进入子页，竖线隔开右侧独立开关。左、右各有可访问的点击目标 | [OneCompose 组件][OneCompose 组件] · [设置间距][设置间距] |
| 从几种互斥选项中选择 | 展示当前值，点击后打开底部选择对话框。多项联动时可使用取消和完成 | [弹窗指南][弹窗指南] |
| 对当前内容执行命令 | 更多菜单从触发位置附近展开。需要确认的删除等动作再进入底部确认框 | [顶栏指南][顶栏指南] · [弹窗指南][弹窗指南] |
| 只看进度或重要信息 | 需要阻断当前任务时可用居中信息框 | [弹窗指南][弹窗指南] |

**组件尺寸。** 默认分组圆角、普通对话框和菜单圆角资源为 26dp。普通按钮圆角为 18dp。设置列表水平留白资源 10dp，设置项垂直内边距 12dp。通用列表主文字 17sp、次文字 12sp、分组小标题 13sp。普通对话框标题 17sp、正文 14sp，背景外缩横向 10dp、纵向 8dp。SESL9 的开关宽度资源为 32dp，现代系统上的滑块位移动画为 300ms。[基础尺寸][尺寸] · [设置间距][设置间距] · [开关][切换]

| 动作 | 可核对的实现 |
| --- | --- |
| 按压与释放 | 默认按下 100ms、释放 350ms。按钮缩至 96%，卡片 98%，列表项 99%。[时间][按压时间] · [按钮][按钮] · [卡片][分组卡片] · [列表][列表项] |
| 开关 | 滑块沿轨道水平滑动，轨道颜色同步过渡。网页示例使用 300ms 和 `cubic-bezier(0.22, 0.25, 0, 1)`，整行和轨道不做按压缩放。快速连点时从当前位置反向。[滑块动画][切换] · [缓动曲线][开关曲线] |
| SESL9 弹出菜单 | 进入时从约 80% 放大至 100%，缩放 350ms，透明度 200ms。退出时缩回约 80% 并淡出，两者均为 200ms。[进入][菜单进入] · [退出][菜单离开] |
| 进入与返回子页 | 两份社区资料均给出进入 450ms、返回 400ms。进入曲线为 `(0.22, 0.5, 0, 1)`，返回为 `(0.22, 0.25, 0, 1)`。旧页位移有固定 120dp 和窗口宽度三分之一两种实现，在 360dp 窗口下恰好相同。换宽屏再比较。[导航转场][导航转场] · [动效观察][动效观察] |

### 视频库的「更多」菜单

VideoLib 0.226 根据入口决定菜单怎样出现。复用时先确定原药丸是否继续可见，再选择动画。

| 入口 | 展开方式 | 操作时机 |
| --- | --- | --- |
| 媒体库右上角 | 整颗 128 × 48dp 药丸变为宽 170dp 的菜单，展开 350ms，收起 200ms | 普通命令等收完再执行。排序和菜单收起同时开始 |
| 底部编辑药丸 | 维持原位。宽 170dp 的菜单在上方独立弹出，末端对齐，净距 12dp | 点选立即切换目标状态，退场时原文字保持稳定 |
| 内置播放器右上角 | 104 × 44dp 的音频工具药丸整体展开，菜单按内容定宽 | 收完再打开详情、章节或音轨面板 |

[查看视频库菜单记录](videolib-more.md)可核对单选和多选的命令、排序下方的点线、首帧交接、深浅色玻璃参数、阴影留白和按压反馈。[图鉴基础示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/menu)演示通用缩放菜单。

### 胶囊滑动条的按压反馈

[胶囊滑动条](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/tk-thick)和[滑动条对照](https://boogiepop-13.github.io/OneUI9-Atlas/#/sliders)共用两种预览。横向亮度的可见轨道高 52dp，竖向音量的可见轨道宽 68dp。点三点可切换图标、数值和 80% 警示区。每种预览单独保存本次操作的数值。

图鉴补充了按住放大的效果。按下后用 150ms 放大至 105%，轨道、图标、数值和三点一起缩放。松手或取消触摸后用 250ms 回弹，周围内容保持原位。系统开启减少动态效果时仍可拖动调值，胶囊保持原尺寸。

## 6. 资料入口和选用方法

| 需求 | 直接入口 |
| --- | --- |
| 布局原则与控件语义 | [三星 One UI 设计系统][官网] |
| 按主题、尺寸、导航、动效查资料 | [Nessuno6 的 15 章参考](https://github.com/Nessuno6/oneui-design-skill/tree/main/references) · [机器可读的 JSON][设计参数 JSON] |
| 用 Kotlin 和 Compose 看完整页面组合 | [OneCompose](https://github.com/fun7772ei/OneCompose) · [实测规格表][OneCompose 参数] · [设置与关于页 API][OneCompose 组件] |
| 核对原生 View 和资源值 | [SESL9 AndroidX](https://github.com/tribalfs/sesl-androidx) · [SESL9 Material](https://github.com/tribalfs/sesl-material-components-android) |
| 研究返回手势和多级页面 | [oneui-nav-transitions](https://github.com/rustamsafarovrs/oneui-nav-transitions) |
| 查找 SESL9 示例工程 | [One UI 9 Showcase](https://github.com/jonrazta89/one-ui-9-showcase) |
| 补充阅读 9.5 社区实现 | [OneUI9-Toolkit](https://github.com/Revilo-Dev/OneUI9-Toolkit) · [oneui-design-updated](https://github.com/DaDevMikey/oneui-design-updated) |

复核时记录组件名、来源版本、窗口尺寸、字体缩放、系统栏、动态取色和交互状态。遇到数值差异，先确认测量的是容器、可见轮廓、文字还是触摸区。例如 SESL9 的 56dp 操作栏、社区测得的 60–64dp 整行和 48dp 的悬浮背景可以出现在不同层级。若实施时选择了自定义行为，注明触发条件和原因，便于日后与上游对照。

[官网]: https://developer.samsung.com/one-ui/index.html
[基本布局]: https://developer.samsung.com/one-ui/layout/basic.html
[顶栏指南]: https://developer.samsung.com/one-ui/comp/app-bar.html
[弹窗指南]: https://developer.samsung.com/one-ui/comp/dialog.html
[视觉层级]: https://developer.samsung.com/one-ui/structure/visual-depth.html
[色板]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values/colors.xml#L316-L409
[尺寸]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values/dimens.xml
[标题尺寸]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/res/values/dimens.xml#L42-L57
[高度分档]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/SeslAppBarHelper.kt#L54-L117
[高度计算]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L3793-L3852
[双标题]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/CollapsingToolbarLayout.java#L2465-L2515
[浮动标题]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingToolbarLayout.kt#L717-L800
[状态切换]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingToolbarLayout.kt#L300-L318
[边缘联动]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingToolbarLayout.kt#L521-L545
[速度]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L2265-L2359
[吸附]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L2388-L2506
[阈值]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L283-L284
[浮层尺寸]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/res/values/dimens.xml#L50-L64
[导航尺寸]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/bottomnavigation/res/values/dimens.xml#L46-L79
[滚动触发]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingGroupLayout.kt#L302-L337
[显隐]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingGroupLayout.kt#L903-L919
[延时]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingGroupLayout.kt#L129-L135
[层次模糊]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/common/internal/policy/SeslFloatingBlurElevationPolicy.kt#L36-L121
[对话框模糊]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/app/AlertController.java#L627-L651
[设置间距]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/preference/preference/res/values/dimens.xml#L22-L31
[开关曲线]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/widget/SwitchCompat.java#L356-L364
[切换]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/widget/SwitchCompat.java#L1165-L1183
[快速滚动]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/recyclerview/recyclerview/src/main/java/androidx/recyclerview/widget/SeslRecyclerViewFastScroller.java
[滑块尺寸]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/recyclerview/recyclerview/res/values/dimens.xml#L30-L50
[菜单进入]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/anim/sesl_menu_popup_enter.xml
[菜单离开]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/anim/sesl_menu_popup_exit.xml
[按压时间]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values/integers.xml#L39-L40
[按钮]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/animator/sesl_recoil_button_selector.xml
[分组卡片]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/animator/sesl_recoil_card_selector.xml
[列表项]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/animator/sesl_recoil_list_selector.xml
[列表波纹]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/drawable/sesl_list_selector_light.xml
[列表灰阶]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values-v29/themes_base.xml#L25-L44
[灰阶蒙层]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/drawable-v29/sesl_list_item_recoil_background_light.xml
[OneCompose 参数]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/docs/design-tokens.md
[OneCompose 组件]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/docs/public-api.md
[导航观察]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/references/06-navigation.md
[动效观察]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/references/08-motion.md
[设计参数 JSON]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/assets/tokens/oneui9.tokens.json
[导航转场]: https://github.com/rustamsafarovrs/oneui-nav-transitions/blob/3b78ed56fcf0a1da95bda51d0fe00e904222784c/assets/OneUiMotion.kt
