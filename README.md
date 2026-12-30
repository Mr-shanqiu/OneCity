# OneCity · 一个人，一座城

**把个人网站做成一座可以逛的游戏小城。** 用一封信介绍自己，把作品、工具和文章放进建筑里，给愿意多逛一会儿的人留一个彩蛋。

[进入栖月城](https://mr-shanqiu.github.io/OneCity/) · [用这个模板建站](https://github.com/Mr-shanqiu/OneCity/generate) · [下载版本](https://github.com/Mr-shanqiu/OneCity/releases/latest) · [English](README.en.md)

[![月光下的栖月城，五座建筑分别通往个人介绍、作品、工具、随笔和联系方式](docs/city.png)](https://mr-shanqiu.github.io/OneCity/)

OneCity 沿用了山丘城个人网站的世界地图和五个房间。点击山顶庄园桌上的信封可以读信，在装备工坊打开工具箱可以下载文件。示例中，你会认识一位虚构的交互设计师林屿。你可以直接看[他的简历](https://mr-shanqiu.github.io/OneCity/#resume)，也可以去藏书馆，在望远镜里点亮北斗七星。

<p align="center">
  <img src="docs/mobile.png" width="27%" alt="手机上的城市地图">
  <img src="docs/letter.png" width="31%" alt="山顶庄园里给访客的信">
  <img src="docs/manor.png" width="31%" alt="山顶庄园里的信与简历">
</p>

## 十分钟搭起自己的城市

1. 选择 **Use this template** 创建自己的仓库，或下载 ZIP 解压。双击 `index.html` 就能看见地图。
2. 编辑 [city.js](city.js)。先改 `name`、`title`、`role` 和 `letter` 首段。保存后刷新页面。
3. 打开山顶庄园，检查信件和简历。然后按下表替换其余示例，最后照[部署指南](docs/setup.md)上线。

| 建筑 | 访客可以做什么 | 修改 city.js 中的字段 |
| --- | --- | --- |
| 山顶庄园 | 读信、看简历、前往作品和藏书馆 | `letter`、`resume`、`tagline` |
| 造物工厂 | 浏览项目并阅读背后的故事 | `projects` |
| 装备工坊 | 下载你愿意分享的文件 | `tools` |
| 藏书馆 | 读随笔、用望远镜找星星 | `posts`、`secret` |
| 通讯塔 | 找到邮箱或公开主页 | `contacts` |

**发布前只保留愿意公开的信息。** 把 `resume` 整项替换为 `null` 可以移除简历入口。星星背后的信也能从源文件读到。请勿在公开仓库里存放私人简历、密钥或未获授权的作品。

## 如何游览

- 点击建筑或招牌进入。键盘可用 Tab、回车和 Esc。点右下角「探索指南」可以快速跳转。
- 右上角切换白昼、黄昏、夜晚与晴、雨、雪。手机竖屏会自动换成纵向布局。
- 分享带锚点的链接，如 `#letter`、`#profile`、`#creations/0`、`#journal`。简历从首页和信件都能直接打开。
- 探索进度、星星和天气记在当前浏览器。没有后台、问卷、第三方字体或统计脚本。

## 开发

原生 HTML、CSS、JavaScript 和 SVG。无需安装依赖或构建。可选用 Python 3 在本地预览，访问 `http://127.0.0.1:8000/`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- [scenes.js](scenes.js) 标记建筑轮廓和手机取景位置。[style.css](style.css) 控制配色、动效和移动布局。
- [app.js](app.js) 负责导航、内容展示与进度存储。修改后可用 Node.js 18+ 运行 `node check.mjs` 检查示例配置、本地文件、场景和点击区域。
- [部署指南与 AI 改站提示词](docs/setup.md) 包含简历开关、换素材、发布和验收方法。欢迎通过 [Issues](https://github.com/Mr-shanqiu/OneCity/issues) 分享自己的城市。

## 许可

Copyright © 2026 Mr-shanqiu. 代码以 [GPL-3.0-only](LICENSE) 发布。原站地图、五张室内图及其截图适用[美术说明](media/ARTWORK.md)。仓库不含原站个人资料及产品安装包。
