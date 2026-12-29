# 焱 / Yan

AI 全栈工程师的个人主页、公开简历、项目回顾与技术随笔。
[访问主页](https://yan-wangjw.github.io/) · [联系焱](mailto:yan_wangjw@163.com)

> A quiet corner of the web. Here I keep my experience, and the unfinished world I still walk.

## 浏览与发布

直接打开 index.html 即可预览。网站使用原生 HTML 和 CSS，图片随站点提供，无需安装依赖。

在 GitHub 仓库的 Settings → Pages 中选择 Deploy from a branch，指定 main 分支和 /(root)。保存后可在 Actions 查看部署结果。

## 更新内容

- 首页 index.html 展示头像、简介和联系方式，简历在 resume.html。theme.js 管理主题和指针反馈，动效会遵循系统的减少动态效果设置。
- 导航栏的 EN / 中 按钮切换全站语言，默认中文。中文写在 HTML 中，英文放在同一元素的 data-en 属性里。标题、摘要和图片说明也用这个属性。有图标或换行时，把需要翻译的文字单独放在 span 中，保留原有结构。
- 新增项目时，复制 workflow.html，修改文件名、页面标题、摘要、正文和返回链接，然后在 projects.html 增加入口。
- 新增文章时，参照 shared.html 创建独立页面，在 articles.html 顶部添加链接。
- 配图使用相对路径，建议按文章建目录，提供图片说明，上传前清除定位等元数据。个人头像为 avatar.jpg。
- style.css 控制全站排版。发布前检查手机布局、站内链接以及图片文件名的大小写。

## 版权

头像由站主提供，相关权利归原权利人所有。

© 2026 焱 / Yan。除另有注明外，本站原创代码、文章和图像保留所有权利。转载或复用请先联系作者。
