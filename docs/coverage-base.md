# SESL Material 仓库中的 Material 基础组件

核对[固定版本的 Material 源码目录](https://github.com/tribalfs/sesl-material-components-android/tree/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material)。此处的 44 张交互卡片用于区分该仓库继承的 Material 组件和三星定制部分。One UI、appbar、bottomnavigation、navigation、tabs 和 snackbar 六个目录见[对应清单](coverage-mat.md)。

每行代表一个独立网页演示。形态、状态、选择模式或底层容器相近时共用演示，详情链接指向主要实现。颜色、取景、日期及动效是浏览器示意，不作为三星手机的实测参数。

| 操作示例 | 图鉴 ID | 源码类型或演示范围 |
| --- | --- | --- |
| [角标边缘与计数](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-badge) | `base-badge` | BadgeDrawable |
| [图标与文字按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-button) | `base-button` | MaterialButton / MaterialButtonGroup |
| [双段操作按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-split) | `base-split` | MaterialSplitButton |
| [相连的切换按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-group) | `base-group` | MaterialButtonToggleGroup |
| [操作组溢出](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-overflow) | `base-overflow` | MaterialButtonGroup / OverflowLinearLayout |
| [浮动操作与扩展按钮](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-fab) | `base-fab` | FloatingActionButton / ExtendedFloatingActionButton |
| [三态复选与校验](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-check) | `base-check` | MaterialCheckBox |
| [主题单选组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-radio) | `base-radio` | MaterialRadioButton |
| [两代 Material 开关](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-switch) | `base-switch` | MaterialSwitch / SwitchMaterial |
| [标签组与移除](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-chips) | `base-chips` | Chip / ChipDrawable / ChipGroup |
| [浮动标签与字数](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-field) | `base-field` | TextInputLayout / TextInputEditText |
| [联想与下拉选择](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-autocomplete) | `base-autocomplete` | MaterialAutoCompleteTextView |
| [搜索栏展开与回退](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-search) | `base-search` | SearchBar / SearchView |
| [连续与分档滑动条](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-slider) | `base-slider` | Slider |
| [双端区间选择](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-range) | `base-range` | RangeSlider |
| [日历与日期区间](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-date) | `base-date` | MaterialDatePicker / MaterialCalendar / SingleDateSelector / RangeDateSelector / MaterialTextInputPicker |
| [时钟与键盘输入](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-time) | `base-time` | MaterialTimePicker |
| [提示与列表对话框](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-alert) | `base-alert` | MaterialAlertDialogBuilder |
| [侧边面板](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-side) | `base-side` | SideSheetBehavior / SideSheetDialog |
| [可拖动底部面板](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-sheet) | `base-sheet` | BottomSheetBehavior / BottomSheetDragHandleView / BottomSheetDialog / BottomSheetDialogFragment |
| [底部栏与浮动入口](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-bottom) | `base-bottom` | BottomAppBar / BottomAppBarTopEdgeTreatment |
| [贴边与悬浮工具栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-tools) | `base-tools` | DockedToolbarLayout / FloatingToolbarLayout |
| [展开式侧边导航](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-rail) | `base-rail` | NavigationRailView / NavigationRailFrameLayout / NavigationRailMenuView |
| [四种轮播布局](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-carousel) | `base-carousel` | CarouselLayoutManager / MaskableFrameLayout / 四种 CarouselStrategy |
| [可勾选图片卡片](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-card) | `base-card` | MaterialCardView |
| [图片裁切与形状](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-shape) | `base-shape` | ShapeableImageView / MaterialShapeDrawable / 圆角、切角、拱形 |
| [列表分隔与缩进](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-divider) | `base-divider` | MaterialDivider / MaterialDividerItemDecoration |
| [多行列表与侧滑](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-listing) | `base-listing` | ListItemLayout / ListItemCardView / ListItemRevealLayout / 旧单、双、三行 ViewHolder |
| [滑动移除条目](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-dismiss) | `base-dismiss` | SwipeDismissBehavior |
| [滚动隐藏操作栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-hide) | `base-hide` | HideBottomViewOnScrollBehavior / HideViewOnScrollBehavior |
| [工具提示位置](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-tip) | `base-tip` | TooltipDrawable |
| [弹出式菜单样式](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-menu) | `base-menu` | Widget.MaterialComponents.PopupMenu.Overflow |
| [直线与圆形进度](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-progress) | `base-progress` | LinearProgressIndicator / CircularProgressIndicator |
| [变形加载图案](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-morph) | `base-morph` | LoadingIndicator |
| [指定文字行高](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-type) | `base-type` | MaterialTextView |
| [焦点轮廓](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-focus) | `base-focus` | FocusRingDrawable |
| [触点波纹](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-ripple) | `base-ripple` | RippleDrawableCompat |
| [圆形揭示动画](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-reveal) | `base-reveal` | CircularRevealWidget / CircularReveal*Layout / CircularRevealCardView |
| [共享容器转换](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-transform) | `base-transform` | MaterialContainerTransform |
| [共享轴与淡化](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-axis) | `base-axis` | MaterialSharedAxis / MaterialFade / MaterialFadeThrough / MaterialElevationScale |
| [浮动按钮展开](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-expand) | `base-expand` | ExpandableWidget / FabTransformationBehavior / FabTransformationSheetBehavior |
| [返回进度预览](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-back) | `base-back` | MaterialSideContainerBackHelper / BottomContainer / MainContainer |
| [表面层级与阴影](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-tonal) | `base-tonal` | ElevationOverlayProvider / SurfaceColors / 阴影 |
| [动态配色与对比度](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/base-color) | `base-color` | DynamicColors / ColorContrast / MaterialThemeOverlay |

## 边界与缺口

- 日期选择器使用固定月份对照单日、范围与输入。没有实现日历约束、完整跨月面板、装饰器、系统日期对话框或时区转换。时间选择器的表盘采用十二小时制。搜索框、数字键盘、日期输入和自动补全在浏览器中运行。
- 进度示例覆盖两类进度和不确定模式。分段连续与分离、波形轨道、圆形进退轨迹等细分动画没有逐帧复现。加载图案、轮播关键线、滚动隐藏、滑动移除、浮动按钮凹口、焦点环、状态层及共享元素的形状和时间曲线均为近似。菜单以 XML 样式为参考。图形仅选取少量常见外形，未逐个绘制 MaterialShapes 中的全部多边形。
- 侧滑与底部面板共用各自的行为演示，省略 Activity、Fragment、系统栏、窗口尺寸和返回手势栈。列表以一至三行示意，省略 RecyclerView 回收过程。触摸反馈只模拟可见部分。系统颜色、HCT、字体、主题、阴影和动态对比仅展示视觉角色，需在安卓上验证。
- animation、canvas、drawable、internal、math、resources、shadow、stateful、theme、typography、util 等目录中的属性、适配器、绘制工具、样式资源、监听器与内部子部件不单独计数。transition 与 transition/platform 复用动效族，旧版 transformation 使用一个展开示意。此表按控件族组织，不能据此推断每个 API 或样式均有独立预览。
