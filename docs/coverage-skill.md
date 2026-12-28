# Design Skill 9 收录对照

依据 [Nessuno6/oneui-design-skill 固定版本](https://github.com/Nessuno6/oneui-design-skill/tree/7684bdd00278e8f54e5b064f5433241b6032a746)，按手册章节与实际控件核对。收录 49 项，包含 47 个浏览器预览和 2 个原生说明。原有 8 项仅计一次。多种状态共用一项时，切换控件或操作示例查看差异。

下列 ID 可接在 [图鉴](https://boogiepop-13.github.io/OneUI9-Atlas/) 的 `#/item/` 后。各条详情都给出上游文件与具体行号。网页使用示例数据、站点字体与通用图标，强调色跟随站点设置。尺寸按缩略窗口调整，Android 单位仅作来源对照。

## 06 · 导航

| 章节 | 演示 ID | 浏览器可体验的部分 |
| --- | --- | --- |
| 1 底部悬浮导航 | skill-navigation、skill-fab、skill-adaptive、skill-home | 图文与纯图标、选中底直接换位、旁置圆钮、宽屏切换、五项导航、圆点与徽标 |
| 2 顶部操作 | skill-islands | 单、双、三项，左侧菜单岛、头像、紧凑标题与留空 |
| 3 大标题 / 紧凑 / 子页 | skill-header、skill-compact、skill-suggestion | 滚动折叠、工具停靠、子页返回、建议卡收起 |
| 4 返回 | skill-push、skill-predictive | 两级页面移动，系统预测返回单列为原生说明 |
| 5 页内标签 | skill-tabs、skill-chips | 文字分段滚动、类别图标、筛选与建议描边 |
| 6 回到顶部 | skill-dates、skill-header | 回顶按钮及平滑滚动 |
| 7 日期 | skill-dates | 滚动定位、停下淡出、通话记录和 SIM 标记 |
| 8 快速定位 | skill-index | A–Z 点阵、首字母气泡、触摸与键盘定位 |

## 07 · 控件

| 章节 | 演示 ID | 操作与变体 |
| --- | --- | --- |
| 1–2 分组与行 | skill-settings、skill-dates、skill-index | 单双行、图标、值、独立开关区、头像和时间戳 |
| 3 按钮 | skill-buttons、skill-recoil | 灰色胶囊、文字、强调色、图标、圆形、禁用和按压 |
| 4 标签 | skill-chips、skill-tabs | 多选、建议、单选分组 |
| 5 底部输入 | skill-search、skill-calendar、skill-assist | 搜索、快捷添加和发送 |
| 6 圆形悬浮操作 | skill-fab、skill-record | 居中录音与导航、日历旁置按钮 |
| 7 建议卡 | skill-suggestion | 关闭、合并和撤回 |
| 8 相关设置 | skill-links | 文字入口、设置子页、返回 |
| 9 数值磁贴 | skill-stats | 活力和睡眠两列数据、环形进度 |
| 10 选择 | skill-switch、skill-radio、skill-checks | 开关、预览单选卡、带删除线的圆形复选框 |
| 11 滑杆 | skill-sliders | 设置细轨、面板粗轨、竖向音量和亮度 |
| 12 对话框 | skill-dialog | 取消、确认、重新打开 |
| 13 溢出菜单 | skill-popup | 顶部和底部两种变换中心 |
| 14 底部面板 | skill-sheet | 展开、选择、下拉或点击关闭 |
| 15 短消息 | skill-toast | 收藏、撤销与自动消失 |
| 16 进度与指示器 | skill-usage、skill-onboarding | 横条、分段环、页码点 |
| 17 空态和引导 | skill-onboarding | 逐屏导航和跳转 |
| 18 选取器 | skill-wheel | 时、分、秒滚轮和预设 |

## Compose 文件与其他章节

| 来源 | 演示 ID | 对照范围 |
| --- | --- | --- |
| 01–04、10、OneUiTheme.kt | skill-palette、skill-type、skill-corners、skill-atmosphere | 灰阶、字阶、圆角、层级、渐变文字和发光卡片。切换整站主题查看明暗变化 |
| 05、Glass.kt | skill-glass、skill-edge | 玻璃与高不透明度降级、上下渐进边缘 |
| SamsungWindowBlur.kt | skill-window-blur | 跨应用窗口模糊仅作原生说明 |
| Components.kt | skill-settings、skill-buttons、skill-chips、skill-search、skill-suggestion、skill-stats | 分组、行、胶囊和文字按钮、标签、输入、建议与数据磁贴 |
| HeroScaffold.kt、FloatingNavigation.kt | skill-header、skill-navigation、skill-islands、skill-dates | 大标题、悬浮导航、操作胶囊与回顶 |
| 08、OneUiMotion.kt、Recoil.kt | skill-push、skill-recoil、skill-popup、skill-dialog、skill-sheet | 进退场、按压反馈、悬停提示、弹出和收起时序 |
| ElasticEasing.kt、assets/interpolators | skill-easing | 十组弹性路径按归一化时间取 31 个点，el_50 的毫秒横轴按 1000 换算。统一演示时长，非逐帧原生回放 |
| 09 自适应窗口 | skill-adaptive | 紧凑、中等、展开三种模拟尺寸，保留选择状态 |
| 11 图标 | [图标库](https://boogiepop-13.github.io/OneUI9-Atlas/#/icons) | 多版本图形另列。这里的示例继续用全站通用图形，未将同名图标当成相同路径 |
| 00、13、14 | 无独立控件 | 来源说明、验收清单、平台接入与设备测试方法 |

## 12 · 应用场景

- 时钟用 skill-alarm、skill-wheel、skill-stopwatch 对照星期重复、睡眠时段、预设和计次。
- 电话与联系人用 skill-dates、skill-index，设置用 skill-settings、skill-radio、skill-links，文件用 skill-files、skill-search、skill-usage。
- 图库用 skill-edge、skill-navigation、skill-islands。健康用 skill-stats、skill-fab、skill-atmosphere。智能家居用 skill-home 切换房间和设备。
- 提醒、日历、笔记和录音分别见 skill-checks、skill-calendar、skill-notes、skill-record。
- 数字健康、设备维护与提示可对照 skill-usage、skill-atmosphere、skill-buttons。商店和游戏中心见 skill-store。语音助手见 skill-assist。
- 快捷控制、通知和最近任务分别见 skill-quick、skill-sliders、skill-recent。悬浮底座和壁纸材质仅在示例窗口内绘制。

## 边界

章节 12 的应用只提取可操作的 UI 模式，未复刻完整应用或全部组合布局。未单独演示浮动导航的可选滚动隐藏、原生手势吸附物理、系统桌面启动与关闭、分屏铰链、状态栏和任务栏避让。未模拟权限、真实数据、三星私有模糊接口或触觉。曲线、模糊和文字渲染受浏览器影响。原生表现仍需设备核验。
