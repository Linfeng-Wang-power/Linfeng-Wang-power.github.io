# Linfeng Wang 汪琳丰

[个人主页](https://linfeng-wang-power.github.io/) · [论文与预印本](https://linfeng-wang-power.github.io/#publications)

中英文静态学术主页，由 GitHub Pages 发布，无构建依赖。默认显示英文，右上角可切换语言，浏览器会记住选择。

## 日常维护

- 在 `content.js` 中维护英文资料和 `locales.zh` 中文资料。简介 `bio` 的每段由纯文本和可选的 `{ text, url, bold }` 片段组成。
- `papers` 按显示顺序排列。每项的 `description` 和 `descriptionZh` 分别是英文和中文简介，调整论文顺序无需同步修改其他数组。
- `badge` 是唯一的论文简称，转为小写后用作页内链接（例如 `#qiyao-i`、`#arise`）。`links` 中的第一项是标题指向的资源。
- 按正式顺序填写 `authors`。与 `profile.name` 同名的作者自动加粗，`equalContributors` 中的姓名显示星号。`tags` 决定筛选项与数量。可选的 `bibtex` 会显示引用复制按钮。
- 图片放在仓库根目录，`image` 填写文件名。论文缩略图支持点击放大，按 Esc 或关闭按钮返回。照片和简历路径在 `profile` 中。
- `experience`、`education`、`honors`、`news` 和 `service` 为空时，栏目和导航会自动隐藏。修改资料后同步更新 `updated`。
- `index.html` 维护页面结构和搜索摘要，`styles.css` 维护响应式布局，`app.js` 负责渲染和交互。

## 本地预览

在仓库根目录运行 `python3 -m http.server 8765 --bind 127.0.0.1`，打开 [本地预览](http://127.0.0.1:8765/)。按 Ctrl+C 停止。公开仓库中的所有内容均可被访问，请勿提交密钥或后台链接。

## 论文链接

- [QiYao-I](https://openreview.net/forum?id=gLOLx4Nluw) · [arXiv](https://arxiv.org/abs/2610.06936) · [合作者论文列表](https://binyangdk.github.io/)
- [ARISE](https://openreview.net/forum?id=ebI50xHToH) · [合作者论文列表](https://hujilin1229.github.io/Publications/)
- [QiYao-M](https://arxiv.org/abs/2609.34842)
- [BITS](https://arxiv.org/abs/2609.33303)
- [UVTD](https://ieeexplore.ieee.org/abstract/document/10850640) · [数据集](https://github.com/Underwater-Lab-SHU/UVTD)
