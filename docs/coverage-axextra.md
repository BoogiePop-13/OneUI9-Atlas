# SESL AndroidX · 列表、选择器与窗口组件

按 [tribalfs/sesl-androidx 固定提交 3305971](https://github.com/tribalfs/sesl-androidx/tree/3305971d6c54d91d35c686e766be2d7beade42d0) 核对。本表负责 AndroidX 的 14 个顶层源码目录。`picker` 内含三个子模块。`appcompat` 和 `preference` 见[控件与偏好设置清单](coverage-ax.md)。

计入 28 个新增演示和 14 个已有演示。一个独立交互可以覆盖多个源码类，也可以包含同一控件的不同模式。类、构造方法、内部绘制代理和颜色常量均不单独计数。点击表格内的标识可试用，详情中的来源链接指向固定提交的主文件。

## 选择器

| 源码目录 | 公开界面和主要变体 | 演示 |
| --- | --- | --- |
| apppickerview | 旧 AppPickerView 的九种 TYPE，包括原始列表、操作按钮、复选与全选、单选、开关与全选、网格与复选网格 | [axextra-legacy](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-legacy) |
| picker/picker-app | SeslAppPickerView、SeslAppPickerListView 的组别、展开收起、多选、单选和限选 | [axextra-apps](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-apps) |
| picker/picker-app | SeslAppPickerGridView 的图标、复选及移除网格，名称过滤 | [axextra-app-grid](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-app-grid) |
| picker/picker-app | SeslAppPickerSelectLayout 的已选区与可选网格 | [app-picker](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/app-picker) |
| picker/picker-basic | SeslDatePicker、SeslSimpleMonthView 的公历月视图、单日、起点、终点和整周 | [calendar](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/calendar) · [axextra-date-span](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-date-span) |
| picker/picker-basic | SeslDatePickerSpinnerLayout 的年月日三列，SeslSpinningDatePicker 的连续日期列，跨月和闰年边界 | [axextra-date-spin](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-date-spin) |
| picker/picker-basic | SeslNumberPicker 的范围、滚动和键盘输入，SeslTimePicker 的 12/24 小时制及 1/5 分钟间隔 | [number](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/number) · [time](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/time) · [axextra-time-step](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-time-step) |
| picker/picker-basic | SeslDatePickerDialog 与 SeslTimePickerDialog 的完成、取消和重开 | [axextra-confirm](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-confirm) |
| picker/picker-basic | SeslSleepTimePicker 与 SeslCircularSeekBarView 的双端点、跨午夜与睡眠目标内圈 | [sleep](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/sleep) · [axextra-goal](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-goal) |
| picker/picker-color | picker 包的 SeslColorSwatchView 11 列 × 10 行色表，SeslOpacitySeekBar、SeslRecentColorInfo 和 SeslColorPickerDialog 的历史色与提交 | [axextra-swatch](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-swatch) · [axextra-recent](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-recent) |
| picker/picker-color | picker3 包的 SeslColorPicker、SeslColorSpectrumView、SeslGradientColorSeekBar 和透明度滑杆 | [color-picker](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/color-picker) · [axextra-spectrum](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-spectrum) |
| picker/picker-color | SeslEyeDropperActivity 与 SeslMagnifyingView 的取样和局部放大 | [eyedropper](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/eyedropper) |

## 窗口、页面和列表

| 源码目录 | 公开界面和主要变体 | 演示 |
| --- | --- | --- |
| coordinatorlayout | CoordinatorLayout 与 AppBarLayoutBehavior 消费嵌套滚动，内容与标题联动 | [axextra-coordinator](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-coordinator) |
| core | SeslGoToTopController、SeslFadingEdgeHelper、NestedScrollView 的回顶、渐隐、边缘悬停滚动 | [to-top](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/to-top) · [fade](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/fade) · [axextra-hover](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-hover) |
| core | SeslEdgeEffect 上下边界吸收与退回 | [axextra-edge](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-edge) |
| core | SemBlurCompat 的窗口、窗口捕获、画布局部模糊 | [axextra-blur](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-blur) |
| core | ProtectionLayout、ColorProtection 和 GradientProtection 的边缘保护 | [axextra-insets](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-insets) |
| customview、drawerlayout | ViewDragHelper 的拖动和释放通过 DrawerLayout 演示。悬浮抽屉、菜单键和遮罩 | [axextra-drawer](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-drawer) |
| fragment | SeslFragmentTransactionAnimationSet、SeslFragmentTransitionHelper。普通水平切换、RTL、浮窗与返回 | [axextra-fragment](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-fragment) |
| glance/glance-oneui-common | AppWidgetSize 的七档与超长横竖分支，AppWidgetStyle 彩色和单色 | [axextra-glance](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-glance) |
| indexscroll | SeslIndexScrollView 的字母、简单索引、点模式与左右侧位置。SeslArrayIndexer 和 SeslCursorIndexer 仅区分数据源 | [index](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/index) · [axextra-index](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-index) |
| recyclerview | RecyclerView、LinearLayoutManager、GridLayoutManager、StaggeredGridLayoutManager 的线性、网格与瀑布流 | [axextra-layout](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-layout) |
| recyclerview | ItemTouchHelper 的拖动排序，SeslSwipeListAnimator 的左右操作和 RecyclerView 的连续多选 | [axextra-reorder](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-reorder) · [swipe](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/swipe) · [multiselect](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/multiselect) |
| recyclerview | LinearSnapHelper 与 PagerSnapHelper 的居中和整页定位 | [axextra-snap](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-snap) |
| recyclerview | SeslRecyclerViewFastScroller 滑块、浮动提示、贴近滑块与上方提示，SeslIndexTipView 的快滚提示 | [axextra-fast](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-fast) · [index-tip](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/index-tip) |
| slidingpanelayout | SlidingPaneLayout、SPLToolbarContainer、SlidingPaneRoundedCorner 的展开、紧凑栏及分隔位置 | [axextra-split](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-split) |
| swiperefreshlayout | SwipeRefreshLayout 与 CircularProgressDrawable。下拉触发和四点刷新普通、大号形态 | [refresh](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/refresh) · [axextra-loading](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-loading) |
| viewpager | ViewPager 的 PagerTitleStrip 和 PagerTabStrip | [axextra-pager](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-pager) |
| viewpager2 | ViewPager2 的横竖方向和 seslSetSuggestionPaging 的缩放 | [axextra-pager2](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/axextra-pager2) |

## 覆盖边界

- 应用包列表、文件和天气均为示例数据。应用名的拼音排序、企业用户分区和已安装包读取没有接入。选色吸管只读取示例画布。
- 日期使用公历，未连接三星农历转换、系统地区与无障碍播报。确认对话框的输入区使用浏览器自身的日期或时间输入。颜色对话框的 Fragment 宿主与 Activity 宿主复用确认示例，颜色空间和屏幕取样不做系统级校准。
- 模糊通过浏览器图层近似，悬停用鼠标或长按代替手写笔。触觉、按键音、光标、系统返回、瞬时速度、惯性和手势边缘冲突需在 Android 设备核对。
- 小组件格数来自 AppWidgetSize.toSpan。设备上实际的 dp 尺寸、折叠屏铰链位置、主副屏同步、第三方启动器策略、壁纸颜色和主机注册由 Android 决定。
- Fragment 与自定义视图的生命周期、协调布局锚点、底层资源装载、反射适配、状态保存、数据差分、缓存、动画实现细节以及辅助功能代理没有独立可视界面，未人为拆分成演示。
