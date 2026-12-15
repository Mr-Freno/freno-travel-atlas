# 照片放这里

按城市名建子文件夹上传，例如：

```
assets/photos/
  杭州/    01.jpg  02.jpg
  西安/    01.jpg
  京都/    01.jpg
```

文件夹名用城市中文名，与 `data/trips.js` 里的 `name` 一致。文件名随意，建议顺序编号。

支持 jpg / png / webp / gif / svg，建议长边 1600–2400px。

`placeholder-01.svg` 到 `placeholder-14.svg` 是演示占位图，替换为真实照片后可删除。

照片放好后，还需要在 `data/trips.js` 对应城市的 `photos` 数组里登记路径，例如：

```js
{ "src": "assets/photos/杭州/01.jpg", "caption": "图注", "alt": "描述" }
```
