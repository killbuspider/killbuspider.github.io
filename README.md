# Yukako 的个人主页

Yukako 的静态个人主页源码，托管在 GitHub Pages，并通过 Cloudflare Pages 提供自定义域名访问。

- GitHub Pages：<https://killbuspider.github.io/>
- 自定义域名：<https://me.yukako.xx.kg/>
- GitHub：<https://github.com/killbuspider>
- B 站：<https://space.bilibili.com/42217817>

## 页面内容

- 首屏：`Yukako.` 大字、手绘下划线、头像卡片与「NOW」状态卡
- 「三件让我乐在其中」：折腾网络、热爱游戏、享受生活
- 「SAY HELLO」：B 站与 GitHub 主页入口、一键复制本站链接
- 自定义 404 页面、响应式布局、键盘焦点、`prefers-reduced-motion`

## 技术说明

- 纯静态 HTML / CSS / JS，无构建步骤、无运行时依赖
- 自托管 `Inter`（正常 + 斜体）与 `Noto Sans SC` 变量字体，不请求外部字体 CDN
- 头像为本地 `webp + jpg` 双格式；支持深色主页区域的移动端适配
- 含 OG / Twitter 分享图、favicon、Apple Touch Icon、PWA manifest、`robots.txt`、`sitemap.xml`
- `_headers` 提供 Cloudflare Pages 的 CSP 与缓存策略；GitHub Pages 会忽略该文件

## 本地预览

```powershell
python -m http.server 8765 --directory .
# http://127.0.0.1:8765
```

## 更新与发布

- GitHub Pages：把改动提交并推送到 `main` 分支即可，GitHub 会自动重新构建。
- Cloudflare Pages：在项目控制台通过「直接上传」发布打包后的站点文件。
- 修改 `index.html` 的内联 JSON-LD 后，需要同步更新 `_headers` 里的 CSP 哈希。
- 更换 `styles.css`、`fonts.css`、`og-image.png` 或字体文件时，请同步修改 HTML / CSS 里的版本查询串，避免 CDN 缓存旧资源。
