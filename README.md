# 力学课室

一个可部署到 GitHub Pages 的静态视频学习网站。打开 `index.html` 即可预览课程目录。

## 在 GitHub 上发布

1. 将本目录的内容上传到仓库根目录。
2. 打开仓库的 **Settings → Pages**，在 **Source** 选择 **Deploy from a branch**。
3. 选择 `main` 和 `/ (root)`，保存后等待 Pages 构建。上线地址会显示在 Pages 设置页。

## 上传或新增课程

1. 短视频可上传到仓库的 `videos/` 目录。建议使用 MP4（H.264 视频和 AAC 音频）。
2. 编辑 `lessons.js`。给现有课程补片源时，填入其 `video` 字段。新增课程时，复制一个条目并使用唯一的 `id`。
3. 将更新提交到 Pages 发布分支。部署完成后，打开线上课页试播并确认进度条可以拖动。

```js
{
  id: "strain-and-rotation",
  title: "小应变与微小转动",
  topic: "连续介质力学 · 小变形",
  description: "从位移梯度理解小应变与微小转动。",
  duration: "3:20",
  poster: "",
  video: "./videos/strain-and-rotation.mp4",
},
```

`poster` 可留空或填写封面路径。课程未上传时，将 `video` 留空即可。

较大或较多的视频可放到对象存储或视频 CDN，并将可公开访问的 HTTPS MP4 直链填入 `video`。用于拖动进度条的直链服务需要支持字节范围请求。GitHub Pages 对站点大小和流量设有限额，见 [GitHub Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。
