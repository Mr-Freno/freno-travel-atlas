# Freno 的漫游档案

按「国家 → 省份（仅中国）→ 城市」分层的个人旅行照片与记录网站。纯静态、无构建、无依赖，直接用浏览器打开 `index.html` 即可预览。

当前公开页：https://workbuddy.link/p/UrUyO34MKOWLM0MfnbSbFH

## 目录结构

```
index.html                 页面入口
data/trips.js              唯一需要编辑的文件（全部数据在这里）
assets/css/style.css       样式
assets/js/app.js           路由、分类、相册、随机放映等逻辑
assets/photos/             照片目录
single/index.html          已发布公开页的单文件版（图片内嵌，仅供参考）
```

页面、层级导航、首字母分组、大洲/地理分区切换、首页随机推荐、城市相册与旅行记录，全部由 `data/trips.js` 自动渲染，不需要改 HTML/CSS/JS。

## 上传照片的约定

在 `assets/photos/` 下**按城市名建子文件夹**，把照片放进去：

```
assets/photos/
  杭州/    01.jpg  02.jpg  03.jpg
  西安/    01.jpg
  京都/    01.jpg  02.jpg
```

- 文件夹名用城市中文名，与 `data/trips.js` 里的 `name` 一致。
- 照片文件名随意，建议 `01.jpg`、`02.jpg` 这类顺序编号。
- 支持 jpg / png / webp / gif / svg；建议长边 1600–2400px。
- 图注、日期、旅行随笔可以之后再补，不影响上传。

照片入库后，在对应城市的 `photos` 数组里写：

```js
"photos": [
  { "src": "assets/photos/杭州/01.jpg", "caption": "图注", "alt": "描述" }
]
```

一个城市不限张数；多次到访可用 `records: [{date, title, note}]` 写多篇记录。

## 层级与排序规则

- 中国：国家 → 34 个省级行政区（含直辖市、自治区、特别行政区、台湾省）→ 城市，三级页面。
- 海外：国家 → 城市，两级页面，不设省份。
- 国家索引可在「大洲 / 首字母」间切换，中国始终置顶；中国页可在「行政类别 / 地理分区」间切换。
- 大洲顺序：亚洲、欧洲、非洲、大洋洲。
- 国内城市按 `order` 字段（省内重要程度）排序；海外城市按首字母 A–Z 排序。
- 列表页只显示地名，点进城市才看得到照片。

## 本地预览

直接双击 `index.html`，或：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

注意：公开页使用的是 `single/index.html`（所有图片以 data URI 内嵌），这是为了兼容手机和墙内环境。源码改动后需要重新生成单文件版才会同步到公开链接。
