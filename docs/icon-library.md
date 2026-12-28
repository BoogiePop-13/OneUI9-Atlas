# One UI 9 Atlas 图标库

[打开图标库](https://boogiepop-13.github.io/OneUI9-Atlas/#/icons) · [常用按钮来源对照](icons.md) · [查看上游 SVG 目录](https://github.com/thatjoshguy67/oneui-icons/tree/35dc3c38cd724ac657f47e18d938c8760f2d0bf0/SVG)

## 查找和导出

1. 输入“返回”“振动”“重命名”等中文词，或直接粘贴文件名，例如 `share_outline.svg`。可按 15 个分类过滤，也可把网格标签切换为文件名。
2. 点击图标，在右侧面板或手机底部面板查看原名和来源。尺寸控制导出图形的长边，短边按原比例计算。预览为了看清细节会放大显示。
3. 选“原色”保留源文件的填充和描边，或用预设色、色盘、十六进制颜色设置单色。单色可能合并多色图标内部的色块。切换预览底色只改变画布。选择“查看原图”可以找到未经修改的上游文件。
4. 选择 SVG 或 Android XML，再点复制或下载。复制的是代码文本。SVG 以 px 为单位，VectorDrawable 以 dp 为单位。每个 Android 资源文件名保留完整原始名称并加 `ic_oui_` 前缀，避免同名覆盖。
5. Android XML 可放入应用的 `res/drawable`。建议使用 Android 7.0（API 24）及以上，以支持奇偶填充和渐变。库中的单色蒙版会转换为裁剪路径，个别边缘的抗锯齿可能略有差异。转换器针对本合集所用的 SVG 特性编写。

## 来源与许可

图标来自 [thatjoshguy67/oneui-icons](https://github.com/thatjoshguy67/oneui-icons/tree/35dc3c38cd724ac657f47e18d938c8760f2d0bf0) 的提交 `35dc3c38cd724ac657f47e18d938c8760f2d0bf0`。按 `SVG/` 目录内的实际文件收录 1,735 项，别名不重复计入。合集跨越多个时期，不能用“图标库”所在的网站名称推断单个图标属于 One UI 9。该项目由社区整理，与三星官方无隶属关系。

Copyright (c) 2026 OneUI Icons。仓库保留[上游 MIT 许可全文](../assets/oneui/LICENSE.txt)。[上游许可说明](https://github.com/thatjoshguy67/oneui-icons/blob/35dc3c38cd724ac657f47e18d938c8760f2d0bf0/README.md#license)将包代码与原始图标作品的授权区分开。使用或再分发具体图标时，请核对相应权利和许可要求。中文名、分类和搜索别名由图鉴整理，部分专用状态或品牌缩写按文件名解释。

图鉴页面和交互示例的通用按钮继续使用 [Lucide](https://lucide.dev/)。图标库中的 SVG 按需从本站静态文件加载，搜索、着色和转换均在浏览器本地完成。

## 更新图标索引

使用 Python 3.10+，在图鉴仓库根目录执行以下命令。脚本会核对源提交、图标文件集合的摘要、许可摘要和图形元素类型。切换上游版本前需要重新检查这些参数及转换结果。

```sh
curl -fL https://codeload.github.com/thatjoshguy67/oneui-icons/zip/35dc3c38cd724ac657f47e18d938c8760f2d0bf0 -o oneui-icons.zip
python -B tools/build_icons.py oneui-icons.zip
```

`assets/oneui/catalog.json` 按原始文件名保存中文短名、分类、搜索别名和原始 SVG 文本。脚本不会把别名生成额外图标。替换图标包时同步更新页面的缓存版本号。
