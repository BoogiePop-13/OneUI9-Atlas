# One UI 9 组件库与设计资料索引

核对日期 2026-12-28 · 面向 Android 手机应用和网页交互图鉴

**要核对开关，先看 SESL AndroidX。要核对折叠大标题和悬浮药丸，先看 SESL Material。要把一整页做成 Compose，再看 OneCompose。** 这三份资料各自回答不同的问题。

本次按公开仓库的依赖清单、源码、示例布局和发布页分类。源码链接固定到核对时的提交，仓库主页跟随上游更新。未编译第三方项目，也未在三星真机上逐个复测。[三星 One UI 设计系统][official]可查布局和交互原则，以下项目均为社区资料。标有 SESL9 代表对应开源分支或依赖版本，不能据此推定所有三星应用都使用相同参数。

[各个库示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/core)收录 56 项演示，可按 SESL9 AndroidX（15 项）、SESL9 Material（4 项）、OneCompose（21 项）、Design Updated 9.5（8 项）和 Design Skill 9（8 项）筛选。它们也都在组件总览中。点击组件名称可查看参数以及固定版本的参考文件。网页用示例数据重现交互，原生设备上的手势、触觉与系统集成需另行核对。

## 1. 项目索引

[组件库与样例](https://boogiepop-13.github.io/OneUI9-Atlas/#/libraries)收录 11 个项目。前三个核心组件库提供图鉴的核心示例。接下来的三个补充参考分别用于查看 Android View 的另一种实现、核对 One UI 9.5 的变化和查阅设计手册。

### 核心组件库

| 项目 | 交付形式 | 最有用的部分 | 使用时注意 |
| --- | --- | --- | --- |
| [tribalfs / sesl-androidx][ax] | Android View 组件和资源 | 开关、设置项、对话框、列表、快滚条、进度指示器 | [列出 16 个 SESL9 模块][jet]。按所需模块查具体实现 |
| [tribalfs / sesl-material-components-android][mat] | Android View 布局与控件 | 展开高度、大小标题交接、吸附、悬浮工具栏、底部导航、玻璃层 | [SESL9 Material 包][material]与上一行配套使用 |
| [fun7772ei / OneCompose][com] | Kotlin、Jetpack Compose，附演示工程 | [页面框架][sc]、[设置分组和分区开关][settings]、[尺寸与颜色][ct] | 有 [v1.3.0 发布记录][releases]。作者根据实机测量独立实现，动画和默认尺寸需单独核对 |

### 补充参考

| 项目 | 交付形式 | 最有用的部分 | 使用时注意 |
| --- | --- | --- | --- |
| [Revilo-Dev / OneUI9-Toolkit][tk] | Android View 组件、[组件与设置手册][tkdocs] | [标题展开手势][tkheader]、[开关样式][tkswitch]、[底栏的更多菜单][tknav] | 基于 OneUIProject 的社区分支，[版本号为 `ui9-v1.0`][tkversion]。其自定义行为不能作为三星官方 SESL9 规范 |
| [DaDevMikey / oneui-design-updated][ddu]（9.5） | Android View、Compose、桌面小组件 | [Compose 折叠框架][ddsrc]、[XML 演示页][ddx] | 此版本面向 One UI 9.5，[依赖采用 SESL9][dddep]。9.0 与 9.5 的具体尺寸分开核对 |
| [Nessuno6 / oneui-design-skill][nsk] | 设计手册、Compose 示例和 Web 样式 | [设计变量 JSON][ntok]、[CSS][ncss]、图标和[分组件说明][ncomponents] | 可对照视觉样式。开关等控件的尺寸与核心库有所差异 |

#### 两份补充参考的交互示例

| Design Updated 9.5 | Design Skill 9 |
| --- | --- |
| [单手下拉标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-header) | [随滚动收起的大标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-header) |
| [悬浮导航选中态](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-nav) | [即时换位导航胶囊](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-navigation) |
| [图文提示卡](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-tips) | [可收起的建议卡](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-suggestion) |
| [六种按钮样式](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-button) | [宽轨道开关](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-switch) |
| [筛选标签组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-chip) | [分区设置行](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-settings) |
| [柱线组合图](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-chart) | [底部搜索胶囊](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-search) |
| [逐字模糊显现](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-reveal) | [玻璃与降级材质](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-glass) |
| [底部视图面板](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-sheet) | [底部确认对话框](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/skill-dialog) |

### 示例与专项资料

| 项目 | 交付形式 | 最有用的部分 | 使用时注意 |
| --- | --- | --- | --- |
| [wenkaifan0720 / one_design_ui][fltread] | Flutter 控件包，位于 [flutter_design_systems][flt] | 单手布局、可折叠应用栏、分组列表、浮动操作 | [pub.dev 提供 0.2.0][pub]。这是 Flutter 的独立实现 |
| [jonrazta89 / one-ui-9-showcase][shw] | Android 示例应用 | 同一页看 [大标题、工具栏和两个开关的 XML 组合][slay] | [Gradle 直接引用 SESL9][sdep]，适合检查控件如何组合。接入时另核对依赖版本 |
| [rustamsafarovrs / oneui-nav-transitions][nav] | Compose 转场源码 | [进退场、旧页位移和压暗时长][motion]，支持 Navigation Compose 与 Navigation 3 | 按项目复制对应适配代码，范围限于页面导航 |

### 跨版本参考

| 项目 | 能借鉴什么 | 版本边界 |
| --- | --- | --- |
| [jaewondeveloper / One9][j9] | [OneUi9AppBarEffect][jbar] 把紧凑标题淡出、内容上移、边缘渐隐和按钮圆底拆开处理。另有[颜色角色与圆角表][jtok] | [基础依赖仍为 SESL8][jdep]，叠加了 One UI 9 的部分视觉效果。适合研究老项目如何逐步迁移 |
| [lavazlife / one-ui-kit-galaxy][lav] | [全局设计变量][lavt]、明暗主题的文件组织 | 同时覆盖 8、8.5、9。[导航目录][lavn]仍为占位说明，暂不作为交互实现依据 |

### Android 依赖怎么找

两个 tribalfs 基础库通过 GitHub Packages 分发，接入前看 [Maven 仓库配置][maven]。阅读公开源码可直接点下面的文件链接。以下是核对时 README 所列的几个常用版本，接入项目时应再核对依赖树。

| 依赖 | 版本 | 对应用途 |
| --- | --- | --- |
| [`sesl.androidx.appcompat:appcompat`][jet] | `1.8.0+1.0.38-sesl9+rev8` | 开关、基础主题、对话框 |
| [`sesl.androidx.preference:preference`][jet] | `1.2.1+1.0.5-sesl9+rev1` | 设置列表及分区开关 |
| [`sesl.androidx.recyclerview:recyclerview`][jet] | `1.4.0+1.0.25-sesl9+rev7` | 列表交互、快速滚动 |
| [`sesl.com.google.android.material:material`][material] | `1.14.0+1.0.47-sesl9+rev14` | 折叠标题、悬浮布局、导航 |

## 2. 按组件查源码

| 需要弄清的问题 | 优先查看 | 观察重点 |
| --- | --- | --- |
| 大标题为什么占这么高 | [SeslAppBarHelper][height]、[AppBarLayout][percent] | 先用完整窗口高度选比例，再按可用高度计算。API 35 及以上常规路径扣除上下系统栏，额外内容和自定义高度另算 |
| 松手后收起还是展开 | [AppBarLayout 的吸附分支][snap] | 展开和抬起状态分别有 0.43、0.52 两个判断系数，甩动方向也会改变结果 |
| 为什么回到列表顶部后还要再下拉一次 | [Toolkit 的 CollapsingHeaderBehavior][tkheader] | 这个社区实现会检查手势开始时列表是否已到顶。先下拉回到顶部，再松手重新下拉，才会展开大标题 |
| 大标题、小标题、返回圆圈如何交接 | [大小标题透明度][collapse]、[悬浮标题显隐][toolbar] | 大小标题各自随偏移变化。紧凑标题继续隐藏时，文字和工具背景可以各自变化 |
| 底部药丸什么时候浮起或隐藏 | [FloatingBottomLayout][bottom]、[FloatingGroupLayout][scroll] | 分开看底栏容器、滚动事件和快滚开始／结束事件 |
| 磨砂与投影怎样联动 | [悬浮层模糊策略][policy]、[SemBlurCompat][blur] | 模糊曲线与浮层高度有关。还要检查当前设备支持的渲染方式 |
| 原生风格对话框什么时候有模糊 | [AlertController][alert] | API、主题、自定义背景和设备能力都会影响该分支 |
| 设置项左边进子页、右边切开关 | [SeslSwitchPreferenceScreen][pref]、[OneSettings][settings] | View 版显式使用带竖分隔线的开关布局。Compose 版可看分区开关行 |
| 普通滑动条和粗滑动条如何配置 | Toolkit 的 [OneUISlider][tkslider]、[OneUIThickSlider][tkthick] | 前者可设置步长和刻度。两者都提供竖向模式、警示阈值和颜色设置 |
| 右侧快滚条如何响应触摸 | [SeslRecyclerViewFastScroller][fast] | 单独核对可见滑块、触摸范围和拖动偏移 |
| 二级页面的进入与返回 | [OneUiMotion][motion] | 此社区实现进入 450ms，返回 400ms，底页横移 120dp，压暗过程 150ms |

## 3. 两个最容易混用的参数

### 开关

| 依据 | 尺寸或行为 | 如何使用 |
| --- | --- | --- |
| SESL9 AndroidX | [开关宽度资源 32dp][dimen]。API 23 及以上的[时长常量为 300ms][duration]，按[指定曲线][profile]从[滑块当前位置过渡到目标端][speed] | 核对滑块位移和快速反向。整行按压反馈应单独判断 |
| OneCompose | [默认轨道 33 × 20dp，滑块直径 16dp][cd]。[可直接点击的滑块按住时宽度目标为 1.14 倍，位置采用弹簧][cs] | 可借用结构。追求平稳滑动时，别把这段拉伸或通用按钮缩放套到整行 |
| OneUI9-Toolkit | [轨道资源 48 × 22dp][tktrack]，[滑块圆形图案直径 18dp][tkthumb] | [ToggleStyle][tkswitch] 为 SwitchCompat 替换图案和状态色。实际触摸范围需另查布局 |
| Nessuno6 | [组件手册给出 44 × 24dp 轨道、20dp 滑块][nctrl] | 作为另一款参考样式保留。轨道、控件资源宽度和点击范围要分别记录 |

**图鉴采用的判断**　开关文字和轨道固定，滑块仅水平移动，轨道同步换色。这个选择结合了目标观感与 SESL9 位移动画，适用于当前图鉴示例。

### 折叠大标题

[SESL9][height] 和 [OneCompose][cd] 的默认高度逻辑不同。以窗口高 832dp、上下系统栏合计 64dp 为例，SESL9 常规基础栏高为 `(832 − 64) × 32% = 245.76dp`，该高度已包含内部工具区。OneCompose 的默认展开高度为 268dp、紧凑高度为 60dp。若把 268dp 写死到所有设备上，同一台手机的首个分组可能会低约 22dp。

复现时依次对齐展开态的标题中心、工具栏中心和首张卡片顶边，再看滚动中的透明度与松手吸附。这样可以区分初始留白问题和运动曲线问题。

## 4. 旧版依赖与核对建议

**之前使用的库**　[tribalfs / oneui-design][des] 的 [One UI 9 依赖位置][dread]仍标注 `Coming soon`，[主分支版本清单][ddep]仍采用 SESL8。它的示例适合保留作旧版对照。查 9.0 时应直接打开上面的两个 SESL9 基础库。

**建议的核对顺序**　先从 SESL9 文件确定默认行为，再用示例工程判断控件如何组合。遇到具体三星应用与社区库表现不同的地方，记录机型、系统版本、字体大小和操作状态，把该应用的实测效果单列。

[official]: https://developer.samsung.com/one-ui/index.html
[ax]: https://github.com/tribalfs/sesl-androidx
[jet]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/README.md#L12-L28
[mat]: https://github.com/tribalfs/sesl-material-components-android
[material]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/README.md#L5-L6
[com]: https://github.com/fun7772ei/OneCompose
[sc]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/scaffold/OneScaffold.kt#L478-L548
[settings]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/settings/OneSettings.kt
[ct]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/docs/design-tokens.md
[releases]: https://github.com/fun7772ei/OneCompose/releases/tag/v1.3.0
[tk]: https://github.com/Revilo-Dev/OneUI9-Toolkit
[tkdocs]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/docs/components-and-settings.md
[tkversion]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/manifest.gradle#L7-L8
[tkheader]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/CollapsingHeaderBehavior.java#L12-L41
[tkswitch]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/ToggleStyle.java#L9-L28
[tktrack]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/res/drawable/oui_toggle_track.xml
[tkthumb]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/res/drawable/oui_toggle_thumb.xml
[tknav]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/FloatingNavigationBar.java#L312-L347
[tkslider]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/OneUISlider.java#L106-L123
[tkthick]: https://github.com/Revilo-Dev/OneUI9-Toolkit/blob/d4043aa19f4ebb014372ac96924df225fc747d09/lib/src/main/java/dev/oneuiproject/oneui/widget/OneUIThickSlider.java#L88-L100
[nav]: https://github.com/rustamsafarovrs/oneui-nav-transitions
[motion]: https://github.com/rustamsafarovrs/oneui-nav-transitions/blob/3b78ed56fcf0a1da95bda51d0fe00e904222784c/assets/OneUiMotion.kt#L15-L32
[shw]: https://github.com/jonrazta89/one-ui-9-showcase
[slay]: https://github.com/jonrazta89/one-ui-9-showcase/blob/c4946555f153a6224ac938168c17e66dcfc9814a/app/src/main/res/layout/activity_main.xml
[sdep]: https://github.com/jonrazta89/one-ui-9-showcase/blob/c4946555f153a6224ac938168c17e66dcfc9814a/app/build.gradle
[nsk]: https://github.com/Nessuno6/oneui-design-skill
[ncomponents]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/references/07-components.md
[ntok]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/assets/tokens/oneui9.tokens.json
[ncss]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/assets/web/oneui.css
[fltread]: https://github.com/wenkaifan0720/flutter_design_systems/blob/3bc574a6d174fc79b55e7448a9e689a3a8e0ee73/packages/one_design_ui/README.md
[flt]: https://github.com/wenkaifan0720/flutter_design_systems
[pub]: https://pub.dev/packages/one_design_ui
[maven]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/README.md#L101-L122
[height]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/SeslAppBarHelper.kt#L54-L105
[percent]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L3793-L3852
[snap]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/AppBarLayout.java#L2446-L2506
[collapse]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/appbar/CollapsingToolbarLayout.java#L2465-L2515
[toolbar]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingToolbarLayout.kt#L717-L756
[bottom]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingBottomLayout.kt
[scroll]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/floatingactioncontainer/FloatingGroupLayout.kt#L300-L337
[policy]: https://github.com/tribalfs/sesl-material-components-android/blob/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material/oneui/common/internal/policy/SeslFloatingBlurElevationPolicy.kt#L36-L121
[blur]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/core/core/src/main/java/androidx/core/view/SemBlurCompat.kt
[alert]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/app/AlertController.java#L627-L651
[pref]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/preference/preference/src/main/java/androidx/preference/SeslSwitchPreferenceScreen.java#L82-L109
[fast]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/recyclerview/recyclerview/src/main/java/androidx/recyclerview/widget/SeslRecyclerViewFastScroller.java
[dimen]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values/dimens.xml#L436
[duration]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/widget/SwitchCompat.java#L223
[profile]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/widget/SwitchCompat.java#L356-L364
[speed]: https://github.com/tribalfs/sesl-androidx/blob/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/java/androidx/appcompat/widget/SwitchCompat.java#L1168-L1182
[cd]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/theme/OneDimens.kt#L36-L62
[cs]: https://github.com/fun7772ei/OneCompose/blob/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose/control/OneSwitch.kt#L44-L65
[nctrl]: https://github.com/Nessuno6/oneui-design-skill/blob/7684bdd00278e8f54e5b064f5433241b6032a746/references/07-components.md#L62-L66
[j9]: https://github.com/jaewondeveloper/One9
[jbar]: https://github.com/jaewondeveloper/One9/blob/fc7f1609fceb0d93a2229cfda0506f36b92fabc0/lib/src/main/java/dev/oneuiproject/oneui/layout/internal/util/OneUi9AppBarEffect.kt#L31-L65
[jtok]: https://github.com/jaewondeveloper/One9/blob/fc7f1609fceb0d93a2229cfda0506f36b92fabc0/docs/oneui9/design-tokens.md
[jdep]: https://github.com/jaewondeveloper/One9/blob/fc7f1609fceb0d93a2229cfda0506f36b92fabc0/gradle/libs.versions.toml#L22-L35
[ddu]: https://github.com/DaDevMikey/oneui-design-updated
[ddsrc]: https://github.com/DaDevMikey/oneui-design-updated/blob/07f227af37b53b18f1ac845ac0b183ef97f2f634/oneui-compose/src/main/kotlin/dev/oneuiproject/oneui/compose/components/OneUiCollapsingScaffold.kt
[ddx]: https://github.com/DaDevMikey/oneui-design-updated/blob/07f227af37b53b18f1ac845ac0b183ef97f2f634/sample-app/src/main/kotlin/dev/oneuiproject/oneui/sample/SeslXmlShowcaseActivity.kt
[dddep]: https://github.com/DaDevMikey/oneui-design-updated/blob/07f227af37b53b18f1ac845ac0b183ef97f2f634/gradle/libs.versions.toml
[lav]: https://github.com/lavazlife/one-ui-kit-galaxy
[lavt]: https://github.com/lavazlife/one-ui-kit-galaxy/blob/97949a0412d0d4df60db871ef71d7e827d85025d/tokens/tokens.global.json
[lavn]: https://github.com/lavazlife/one-ui-kit-galaxy/blob/97949a0412d0d4df60db871ef71d7e827d85025d/components/navigation/README.md
[des]: https://github.com/tribalfs/oneui-design
[dread]: https://github.com/tribalfs/oneui-design/blob/1befedd193025f2271f741e10fd12bc0f101b17e/README.md#L25-L35
[ddep]: https://github.com/tribalfs/oneui-design/blob/1befedd193025f2271f741e10fd12bc0f101b17e/gradle/libs.versions.toml
