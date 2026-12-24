# Leafmap Web · 呈贡与全球地理可视化

基于 [leafmap](https://leafmap.org) 的五个交互式 GIS 场景，打包为纯静态网页，可直接用 GitHub Pages 发布：

| 场景 | 内容 |
| --- | --- |
| 栅格裁剪 | 用矢量掩膜裁剪呈贡区卫星影像 |
| 时间序列 | Landsat 1984–2022 时间滑块与动图 |
| 左右同步 | 双地图联动对比 |
| 卷帘对比 | 影像左右卷帘 |
| 全球风场 | u/v 风场粒子流 |

入口文件为 `index.html`，所有路径均为相对路径，可直接部署到任意静态托管。

## 发布到 GitHub Pages

1. 新建公开仓库（例如 `leafmap-web`），把本目录的全部内容上传到仓库根目录。
2. 仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选 `main` 和 `/(root)`，保存。
3. 等待 1–2 分钟，访问 `https://<你的用户名>.github.io/leafmap-web/`。

`.nojekyll` 用于跳过 Jekyll 处理，请一并保留。
