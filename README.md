# Freno 的漫游档案

按国家 / 省份（仅中国）/ 城市分层的个人旅行照片与记录网站。纯静态、无构建。

公开页：https://workbuddy.link/p/UrUyO34MKOWLM0MfnbSbFH

## 上传照片

在 assets/photos/ 下按城市名建子文件夹，例如 assets/photos/杭州/01.jpg。
文件夹名与 data/trips.js 里的城市 name 一致，文件名建议 01.jpg 顺序编号。
照片放好后，在对应城市的 photos 数组里登记路径：

  { "src": "assets/photos/杭州/01.jpg", "caption": "图注", "alt": "描述" }

图注、日期、旅行随笔可之后再补。

## 文件说明

- data/trips.js：唯一需要编辑的文件，全部数据在这里
- index.html、assets/css/、assets/js/：页面与逻辑，通常不用改
- single/index.html：已发布公开页的单文件版（图片内嵌）

## 规则

中国三级：国家 -> 34 个省级行政区 -> 城市；海外两级：国家 -> 城市。
国家可切换大洲 / 首字母且中国置顶；中国页可切换行政类别 / 地理分区。
国内城市按 order 字段排序，海外城市按首字母排序。列表页只显示地名。
