# 力学课室

一个可部署到 GitHub Pages 的静态视频学习网站。打开 `index.html` 即可预览课程目录。

## 在 GitHub 上发布

1. 将本目录的内容上传到仓库根目录。
2. 打开仓库的 **Settings → Pages**，在 **Source** 选择 **Deploy from a branch**。
3. 选择 `main` 和 `/ (root)`，保存后等待 Pages 构建。上线地址会显示在 Pages 设置页。

## 上传或新增课程

1. 短视频可上传到仓库的 `videos/` 目录。建议使用 MP4（H.264 视频和 AAC 音频）。
2. 编辑 `lessons.js`。给现有课节补片源时，填入其 `video` 字段。新增课节时，把条目加入对应章的 `lessons` 列表并使用唯一的 `id`。新增章时，在 `chapters` 中添加一项，设置章标题 `title` 和课节列表 `lessons`。
3. 将更新提交到 Pages 发布分支。部署完成后，打开线上课页试播并确认进度条可以拖动。

```js
{
  id: "s1-4",
  code: "S1-4",
  title: "矢量与张量代数",
  description: "从直角坐标系出发理解矢量和张量的基本运算。",
  duration: "3:20",
  poster: "",
  video: "./videos/s1-4.mp4",
},
```

`poster` 可留空或填写封面路径。课程未上传时，将 `video` 留空即可。

较大或较多的视频可放到对象存储或视频 CDN，并将可公开访问的 HTTPS MP4 直链填入 `video`。用于拖动进度条的直链服务需要支持字节范围请求。GitHub Pages 对站点大小和流量设有限额，见 [GitHub Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。
