# SESL9 Material 的三星定制组件

以 [tribalfs/sesl-material-components-android 的 c147277](https://github.com/tribalfs/sesl-material-components-android/tree/c147277e13fc56575118224ba4fff960157068f4/lib/java/com/google/android/material) 为基准，核对 `appbar`、`bottomnavigation`、`navigation`、`tabs`、`snackbar` 和 `oneui` 中的三星定制视图、策略和布局资源。共 21 个可操作条目，包括 4 个既有演示。底部面板、普通悬浮操作按钮等通用实现见 Material 基础部分。

| 演示 | 上游组件与展示范围 |
| --- | --- |
| [带分隔线的按钮组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/divided) | DividerButtonLayout。两项和三项分配 |
| [可停靠浮动面板](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/dock) | FloatingPaneLayout、FloatingPaneView、FloatingHandlerView。浮动、侧停、底停、最小化与拖动 |
| [自适应双栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/panes) | ResponsivePaneLayout。单栏、双栏与内容联动 |
| [短消息提示条](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/snackbar) | Snackbar 默认类型，移除与撤销 |
| [折叠相册标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-collapse) | CollapsingToolbarLayout、AppBarLayout、SeslAppBarHelper。单行与副标题、展开/折叠/上浮、慢滑吸附 |
| [标题场景栈](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-stack) | StackViewGroup。切入与返回时的可见性和透明度 |
| [标题区建议卡](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-suggest) | SuggestAppBarModel / SuggestAppBarView。单项或多项操作、插图与关闭 |
| [多页标题建议](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-pager) | ViewPagerAppBarModel、BasicViewPagerAppBarView、SuggestAppBarItemView 及 WhiteCase。触摸翻页与分页指示 |
| [分区悬浮工具栏](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-toolbar) | FloatingToolbarLayout、FloatingAware。返回、标题、末端操作的背景分区 |
| [悬浮多选标题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-selection) | FloatingToolbarLayout 的选择层。进入、退出和全选状态 |
| [悬浮栏滚动联动](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-float-scroll) | FloatingGroupLayout、FloatingTopLayout、FloatingAnimationConfig。反向滚动、停留与快慢时长 |
| [底栏与回顶避让](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-foot) | FloatingBottomLayout。底部渐隐、回顶与自定义高度 |
| [底栏三种显示策略](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-navbar) | BottomNavigationView、NavigationBarView、ViewTypeStrategy。图文、图标、纯文字、悬浮和贴底 |
| [底栏溢出菜单](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-overflow) | NavigationBarPresenter、OverflowPopup。末项与分组 |
| [导航提醒角标](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-nav-badge) | NavigationBarMenuView。圆点、N、数字和 999+ |
| [主标签宽度策略](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-tabs) | TabLayout、TabItem、SeslTabDotLineIndicator。两种自适应宽度、滚动和悬浮 |
| [双行次标签](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-subtabs) | SeslTabRoundRectIndicator。主副文字、圆点、数字和按压状态 |
| [建议型短消息](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-suggestion-snack) | SnackbarContentLayout、SeslSuggestionSnackbarAnimation。可选操作、文案延时和收起 |
| [可收窄导航抽屉](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-drawer) | ResponsiveDrawerLayout、ResponsivePanePresetConfigs。72dp 轨与 300dp 抽屉的中窗、大窗层级 |
| [悬浮层级与回退](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-tiers) | SeslElevationTier。五级高度、模糊与不支持时的底色透明度 |
| [悬浮分隔操作组](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/mat-divider) | DividerButtonLayout。内外层、短分隔线和长短文案 |

## 阅读边界

- 分页适配器、滚动监听、按压指示、投影背景和动画辅助类并入对应表面。主题资源、策略类、模型与过时兼容别名单独不计。原生沉浸式系统栏、窗口手势、屏幕阅读器反馈、触觉、实时模糊 API 及多窗口生命周期只能在设备验证。
- 级别数值和无模糊背景透明度来自配套 [SESL AndroidX](https://github.com/tribalfs/sesl-androidx/tree/3305971d6c54d91d35c686e766be2d7beade42d0/appcompat/appcompat/src/main/res/values)。浏览器以 CSS 模糊和阴影近似图层。可用面积、屏幕适配分支、位移动画和吸附采用缩略场景，尚未逐设备复刻全部窗口配置与速度分支。
- 每项均可从详情进入固定版本源文件。一个条目可组合若干变体，数量不能等同于源码类或布局文件数量。
