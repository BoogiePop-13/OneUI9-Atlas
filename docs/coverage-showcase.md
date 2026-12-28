# One UI 9 Showcase 示例工程

按 [jonrazta89/one-ui-9-showcase 固定版本](https://github.com/jonrazta89/one-ui-9-showcase/tree/c4946555f153a6224ac938168c17e66dcfc9814a) 拆分为 6 个可操作的浏览器预览。样例把这些控件放在同一页，图鉴各卡片的状态独立。

## 覆盖范围

对照 [activity_main.xml](https://github.com/jonrazta89/one-ui-9-showcase/blob/c4946555f153a6224ac938168c17e66dcfc9814a/app/src/main/res/layout/activity_main.xml) 和 [MainActivity.kt](https://github.com/jonrazta89/one-ui-9-showcase/blob/c4946555f153a6224ac938168c17e66dcfc9814a/app/src/main/kotlin/com/example/oneui9app/MainActivity.kt)，表内行号对应以上固定版本。

| 图鉴 ID | XML / Kotlin 行号 | 可体验内容 |
| --- | --- | --- |
| showcase-header | 11–119 / 33–40 | CoordinatorLayout、AppBarLayout、可折叠标题与副标题、固定工具栏、嵌套滚动和介绍卡徽标 |
| showcase-switches | 120–261 / 42–75 | 主题切换、触感与流畅动效三个设置项，状态短消息 |
| showcase-brightness | 263–321 / 77–89 | 初值 75%、跟随拖动的读数和整十刻度提示，支持单独关闭反馈 |
| showcase-dialog | 323–333 / 91–117 | 强调色按钮、三项对话框、仓库地址提示、取消和确认 |
| showcase-snackbar | 334–345 / 119–131 | 色调按钮、短时消息条、撤销和撤销结果提示 |
| showcase-navigation | 346–390 / 133–169 | 底部首页、功能和设置入口，同页滚动定位、信息卡及样例中的组件版本 |

## 边界

- 示例采用网页样式重现布局。介绍卡缩写正文和来源说明，底栏按目标分组定位，保留三段之间的操作状态。未把 XML 之外的字符串资源当成独立组件。
- 样例卡片使用白底或深灰底、26dp 圆角和 1dp 描边。缩略窗口按可用面积压缩尺寸，主题强调色沿用图鉴设置。网页开关的具体轨道尺寸和动画仅作演示。
- 原生回调中的触感改为可见提示，屏幕亮度与刷新率只显示样例读数。主题开关只影响局部预览。版本信息沿用样例中的展示字符串，不检测当前设备或推定实际构建依赖。
- 未调用系统弹窗、硬件振动或原生活动重建。真实设备的窗口、手势、安全区与无障碍反馈仍需实机核对。
