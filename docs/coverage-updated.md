# One UI Design Updated 9.5 的 Compose 与桌面小组件

以 [DaDevMikey/oneui-design-updated 固定提交 07f227a](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634) 为准。范围包含 [oneui-compose](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634/oneui-compose/src/main) 的 12 份组件和 4 份主题 Kotlin 文件、[oneui-widgets](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634/oneui-widgets/src/main) 的 3 份 Kotlin 文件、组件随附资源及 [Compose 示例](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634/sample-app/src/main/kotlin/dev/oneuiproject/oneui/sample/MainActivity.kt) 展示的选择器。`lib/` 的抽屉、导航栏、偏好设置与其他 Android View 独立统计。这里只记录来自这个社区版本的实现，不能据此推断 Samsung 系统应用的确切数值。

下表链接直接打开图鉴中的详情。共 33 个条目，其中 32 个可在网页操作，原生触觉为参数说明。相同功能的不同状态通常合在一张卡内。展台按可用空间缩放，详情中的 dp、sp、透明度和时长以对应源码为准。没有在浏览器内运行安卓程序。

## 导航、按钮与反馈

| 图鉴条目 | 源码入口 | 预览范围 |
| --- | --- | --- |
| [单手下拉标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-header) | OneUiCollapsingScaffold | 常规、下拉锁定与悬浮状态。预览省略系统窗口和惯性滚动 |
| [悬浮标题材质](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-pill) | OneUiTopPillController、installTopBlurPill、applyOneUiCanvasBlur | 画布模糊模拟、描边底色回退、隐藏 |
| [悬浮导航选中态](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-nav) | OneUiNavItem、setOneUiFloatingContent | Activity 悬浮层、选中色与图标变化 |
| [内嵌悬浮底栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-inline-nav) | OneUiFloatingBottomNav | 内嵌 FloatingBottomLayout，清除实时模糊 |
| [双行顶栏与菜单](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-topbar) | OneUiTopAppBar、OneUiMenuItem、OneUiIconButton、OneUiOverflowMenuButton | 返回、文字、可选副标题、收藏操作和锚定菜单。两种顶栏使用相同的菜单交互演示 |
| [六种按钮样式](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-button) | OneUiButton、OneUiButtonStyle | ContainedPrimary、ContainedNeutral、ContainedTransparent、Outlined、Transparent、TextColored 及禁用。OneUiContainedButton、OneUiNeutralButton、OneUiOutlinedButton、OneUiTransparentButton、OneUiTextButton 为快捷封装 |
| [七种原生按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-sesl-button) | OneUiSeslButton、OneUiSeslButtonStyle | Default、Colored、Transparent、Outlined、ContainedNeutral、ContainedPrimary、ContainedTransparent 与禁用 |
| [分隔操作栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-actions) | OneUiDividerButtonBar | 两项与三项操作栏、选中反馈 |
| [筛选标签组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-chip) | OneUiChip | 单选示例与多选演示，选中改变描边、背景和字重 |
| [两种确认弹窗](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-alert) | OneUiAlertDialog、showOneUiSeslAlertDialog | Compose 底部弹窗与主题对话框，支持单个确认按钮、双操作和外部关闭 |
| [底部视图面板](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-sheet) | OneUiBottomSheet | 顶部圆角、短条、点击背板关闭。原版只画出短条，没有提供拖拽处理 |
| [建议提示条](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-snack) | showOneUiSnackbar | 建议型提示条，按钮、锚点和自动消失，网页时长为示例值 |
| [原生触觉反馈](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-haptics) | OneUiHaptics | performClick、performConfirm、performQuickRise。仅说明 Android 系统能力和振动原语 |

## 输入、选择与进度

| 图鉴条目 | 源码入口 | 预览范围 |
| --- | --- | --- |
| [设置开关与状态](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-switch) | OneUiSwitch | SwitchCompat 的开、关和禁用，轨道与滑块使用图鉴的网页近似 |
| [复选与单选](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-checks) | OneUiCheckbox、OneUiRadioButton | 单选、复选、禁用、改变选择 |
| [四种滑杆模式](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-seek) | OneUiSeekBar | 标准、分档、加粗、双色模式，连续范围或分段量化。加粗轨道与提示点是网页示意 |
| [圆形与线性进度](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-progress) | OneUiCircularProgress、OneUiLinearProgress | 循环与确定进度，暂停和重新开始。浏览器以 CSS 模拟动画 |
| [常驻搜索框](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-search) | OneUiSearchField | 展开搜索、输入回调、清空、提交失焦 |
| [下拉选项](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-spinner) | OneUiSpinner | 示例工程的四个条目、索引回写。选项展开由浏览器处理 |
| [日期、时段与颜色](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-picker) | 示例 ControlsAndPickersTab | SeslDatePickerDialog、StartEndTimePickerDialog、SeslColorPickerDialog。浏览器原生选择器展示日期、时段和颜色值的修改，Android 布局及颜色历史未复现 |

## 表面、主题和图形

| 图鉴条目 | 源码入口 | 预览范围 |
| --- | --- | --- |
| [图标与分组列表](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-rows) | OneUiSeparator、OneUiDivider、OneUiCircleIcon、OneUiSquircleIcon、OneUiListRow | 分组标题、分割、两种图标容器、带或不带副标题的设置行 |
| [卡片与内缘高光](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-surfaces) | OneUiSurface、OneUiCard、oneUiCornerShape、oneUiSurfaceRim、OneUiShapes | 标准圆角、主题映射与内缘高光，按住反馈另见下表 |
| [图文提示卡](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-tips) | OneUiTipsCard | 操作、关闭与恢复 |
| [顶部光晕与主视觉](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-glow) | oneUiRadialGlow、oneUiHeroGradient | 顶部透明强调色与主题多段径向渐变 |
| [主题色板与层级](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-palette) | OneUiTheme、OneUiPalette、LocalOneUiPalette | 静态浅深色的十个主要颜色角色。图鉴的全局强调色模拟可变强调色，没有调用 Android 壁纸或平台颜色接口 |
| [字重与等宽数字](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-type) | OneUiSans、OneUiTypography、OneUiValueText | 300 至 700 五档字重和 36sp 表格数字。用浏览器可用的字体预览，不分发原生系统字体 |
| [柱线组合图](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-chart) | OneUiChartPoint、OneUiMetricChart | 示例一周的数据、柱形、面积、趋势线、选中和取消 |
| [逐字模糊显现](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-reveal) | OneUiBlurRevealText、OneUiBlurRevealView | 标准和流式时序，逐字错峰。网页使用固定文本，缩放模糊半径，不做逐字符网络输入 |
| [图标映射与呼吸动效](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-glyphs) | OneUiAnimatedAiIcon、OneUiIcon | 内置的八个矢量资源、切换着色、星光的呼吸与旋转 |
| [外部资源映射](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-icon-map) | oneUiIconResource | 26 个外部依赖资源名，链接到图标库的同名图标。外部依赖的路径名相同不能证明图形逐像素相同 |

## 桌面、锁屏与按压

| 图鉴条目 | 源码入口 | 预览范围 |
| --- | --- | --- |
| [壁纸模糊小组件](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-widget) | OneUiWidgetBlurHelper、oneui_widget_fallback_bg.xml、示例 OneUiSampleWidgetProvider | 4 × 1 桌面小组件的模拟壁纸和回退底色。真实壁纸合成、宿主特性检测和锁屏策略需要设备 |
| [九宫格卡片阴影](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-shadow) | OneUiCardShadow、Renderer、setOneUiCardCornerRadius | 可调整卡片宽度和圆角，显示或隐藏阴影。Android 按九宫格拉伸并缓存位图，网页使用 CSS 阴影 |
| [卡片按住反馈](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/updated-hold) | OneUiCardHoldFeedback、oneUiCardHoldFeedback | 小组件的 350ms 长按、移动取消与释放，Compose 版的按压缩放。CSS 近似弹簧，未执行振动 |

## 许可与核验范围

`updated-more.js` 中的八个内置图形来自 [Compose drawable](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634/oneui-compose/src/main/res/drawable)，按 XML 路径、平移、填充规则和描边转换到网页。它们是语音助手、发送、麦克风、Galaxy AI、安全、编辑、设置和 AI 助手。其中 GalaxyAi 和 AutoAwesome 共用一个资源，Policy 和 Security 共用一个资源。保留 [上游随附的许可](https://github.com/DaDevMikey/oneui-design-updated/tree/07f227af37b53b18f1ac845ac0b183ef97f2f634/oneui-compose/src/main/assets/licenses/oneui-icons.txt) 与 [本仓库许可副本](../assets/oneui/LICENSE.txt)。Copyright (c) 2026 OneUI Icons。作品权利与社区包代码的许可说明见[图标库](icon-library.md)。

未单列内部委托、布局辅助、生命周期清理、原生主题装配及无界面的资源解析函数。系统手势、触觉、壁纸采样、复合模糊、字体、原生弹窗及系统栏尺寸应另在目标设备上核对。
