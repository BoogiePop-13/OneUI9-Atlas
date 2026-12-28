# 导航转场和跨版本设计参数

## One UI Nav Transitions

[双层页面与返回手势](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/nav-stack) 结合 [OneUiMotion](https://github.com/rustamsafarovrs/oneui-nav-transitions/blob/3b78ed56fcf0a1da95bda51d0fe00e904222784c/assets/OneUiMotion.kt)、[NavHost](https://github.com/rustamsafarovrs/oneui-nav-transitions/blob/3b78ed56fcf0a1da95bda51d0fe00e904222784c/assets/OneUiNavHost.kt) 和 [NavDisplay](https://github.com/rustamsafarovrs/oneui-nav-transitions/blob/3b78ed56fcf0a1da95bda51d0fe00e904222784c/assets/OneUiNavDisplay.kt)。两个接入示例共用位移和遮暗参数。前进和返回按不同曲线运动，向右拖动子页可观察上一页的位移和遮暗。拖动提交门槛是网页示例值，浏览器没有接入 Android 的系统返回调度。

## One UI Kit Galaxy

按[固定版本的设计变量](https://github.com/lavazlife/one-ui-kit-galaxy/tree/97949a0412d0d4df60db871ef71d7e827d85025d/tokens)制作下列可操作参考。此资料跨越 One UI 8、8.5 与 9。仓库里的空白目录或仅有占位文档的组件不计入演示。

- [浅色主题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/galaxy-light)和[深色主题](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/galaxy-dark)按各自主题文件呈现背景、主要操作状态和语义色，点击可复制。独立的 colors.json 与主题文件部分数值不同。
- [字体与行高](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/galaxy-type)和[间距与圆角](https://boogiepop-13.github.io/OneUI9-Atlas/#/item/galaxy-shape)依据 tokens.global.json 预览，使用浏览器字体和像素。未将样式变量的每种组合或独立文件中的重复定义拆成组件。
