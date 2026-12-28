# OneCompose 组件清单

[浏览该库示例](https://boogiepop-13.github.io/OneUI9-Atlas/#/core/com) · [核对源码](https://github.com/fun7772ei/OneCompose/tree/ff3e7002c3f27b0a2b6aea8a33c07e6d6b4996e9/onecompose/src/main/kotlin/io/github/fun7772ei/onecompose)

范围为固定提交中 `onecompose/src/main/kotlin/io/github/fun7772ei/onecompose` 下有界面表现的组件、模板、效果和平台能力。公开重载、槽位和状态参数随所属控件合并。示例 ID 可在图鉴的 `#/item/ID` 中使用。共 53 条，含 51 个可操作示例及 2 条原生说明。网页交互采用独立实现，尺寸取自源文件与主题令牌，画布按可用空间调整。

## 常用控件

| 源码类或函数 | 示例 ID | 覆盖内容 |
| --- | --- | --- |
| OnePrimaryButton、OneTonalButton、OneOutlinedButton、OneTextButton、OneDestructiveButton、OneCircleButton | com-buttons | 六类按钮，危险操作含实色和文字两种，提供小号和禁用状态 |
| OneCheckbox、OneRadioButton、OneSwitch | checkbox、com-radio、com-switch | 复选、单选、短轨道开关。轨道采用 OneDimens 的 33 × 20dp，滑块按住拉宽 14% |
| OneSuggestionChip、OneFilterChip、OneInputChip、OneChipRow | chips | 建议、筛选、删除与标签行 |
| OneFab、OneExtendedFab | fab | 图标与带文字状态 |
| OneGoToTopButton、OneIndexScrollBar | com-chrome、com-index | 快速滚动显隐、回到顶部、字母拖选 |
| OneBadge、OneDotProgressIndicator、OneLinearProgressIndicator、OneCircularProgressIndicator | badge、progress、com-progress | 角标、加载、线性及圆环进度 |
| OnePillGridSelector、OneSteppedModeSelector、OneVerticalBandSliders、OneSlider | presets、stepped、bands、com-slider | 网格、分档、竖向多轨、平衡吸附和大音量警示 |
| OneSearchBar、OneFloatingSearchPill、OneTextField | com-search、com-text | 搜索、添加、聚焦和输入错误 |

## 布局、导航与弹层

| 源码类或函数 | 示例 ID | 覆盖内容 |
| --- | --- | --- |
| OneScaffold、OneFloatingIconButton、OneFloatingActionPill、OneTopBarAction | com-header、com-tools | 双标题交接、固定与悬浮、独立按钮和操作胶囊 |
| OneScrollChromeState、OneScrollChromeVisibility、oneObserveScrollChrome | com-chrome | 以浏览器滚动事件模拟快速滑动和停止恢复 |
| OneFloatingBottomBar、OneFloatingActionBar、OneFloatingDualActionBar | com-nav、editbar、dual | 图文及纯图标、编辑态、双操作面板 |
| OneNavigationDrawer、OneDrawerItem、OneDrawerDottedDivider、OneDrawerExpandableSection | drawer、com-drawer | 抽屉与分组 |
| OneMainTabs、OneSubTabs、OneSegmentedTabs | tabs | 主次标签和分段 |
| OnePredictiveBackHost、OneTransitions | com-transition、com-nav | 预览区侧滑、视差和返回。浏览器无法接收 Android 系统预测返回进度 |
| OneBottomSheet、OneDialog、OneChoiceDialog | com-sheet、com-dialog、com-choice | 悬浮和贴边、横排和竖排操作、单选 |
| OnePopupMenu、OnePopupMenuItem、OneToastBanner | com-popup、com-toast | 锚点菜单和可撤销提示 |

## 设置、卡片、主题与系统

| 源码类或函数 | 示例 ID | 覆盖内容 |
| --- | --- | --- |
| OneSettingsScreen、OneSettingsGroup、OneSettingsItem、OneSettingsSwitchItem、OneSettingsSplitSwitchItem | com-header、com-settings、com-related | 设置页面框架由标题与设置分组分别演示 |
| OneSettingsRadioItem、OneSettingsCheckboxItem、OneSettingsSliderItem、OneSettingsMasterSwitch、OneSettingsRelatedCard | com-radio、com-master、com-related | 单选、复选、滑杆、总开关和关联项 |
| OneCard、OneFloatingSurface、OneDivider、OneVerticalDivider、OneSectionHeader、OneGroupFooter | com-settings、com-blur、com-palette | 组卡片、分隔、标题与说明、浮层表面 |
| OneSectionHeaderAction、OneMetricRow、OneStatusHeroCard、OneStatTile、OneStatTileGrid | com-dashboard、status、stats | 分区操作、指标、状态和统计磁贴 |
| OneQuickActionGridCard、OneDismissibleBanner、OnePageIndicator、OneEmptyState | quick、banner、pages、empty | 快捷操作、提示卡、分页、空态 |
| OneArcGauge、OneDeviceHeroSection、OneAboutScreen | gauge、com-device、about | 弧形电量、设备仪表组合与关于页 |
| OneTheme、OneColors、OneShapes、OneDimens、OneTypography、OneIcons、OneBlur、OneMotion | com-palette、com-type、com-icons、com-blur、com-buttons、com-transition | 浅深色、取色、形状、文字、11 个基础图标、材质与动效。其他尺寸和动画令牌在各控件中展示 |
| OneLockWidgetPreviewTile、OneLockWidgetBitmapPreview、OneLockWidgetWallpaperFrame、OneLockWidgetTemplates、OneLockWidgetCanvas | widget、com-lock、com-canvas | 预览单格和双格，五类模板及单色仪表 |
| OneLockWidgetSpec、OneLockWidgetProvider、OneHaptics | com-provider、com-haptics | 原生说明。系统注册、授权槽位、RemoteViews、触感仍需在安卓设备验证 |

模拟边界包括系统取色、设备字体、系统模糊、键盘、惯性、物理弹簧、锁屏着色和平台事件。主题代表值与库内各形态共享，不逐个展开所有配色、字号、无障碍状态和可选槽位组合。内部绘制辅助类、测试和示例应用的页面未单独计数。
