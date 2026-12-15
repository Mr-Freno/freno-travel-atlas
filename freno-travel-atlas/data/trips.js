/* =============================================================================
 *  漫游档案 · 数据模板 (data/trips.js)
 * =============================================================================
 *  整个网站唯一需要编辑的文件。页面、层级导航、首字母排序与分组、首页随机推荐、
 *  统计数字、照片画廊全部由这里的数据自动生成。
 *
 *  【层级规则 —— 已按需求固定，请勿改动结构】
 *    · 中国：国家(中国) → 省份(34 个省级行政区，含直辖市/特别行政区/自治区/台湾省)
 *            → 城市  （三级页面）
 *    · 海外：国家 → 城市  （两级页面，不设省份）
 *    · 首页随机推荐照片，地点索引只显示国家；省份、城市在各自的下一级页面。
 *    · 国家索引可切换「大洲 / 首字母」，中国始终置顶；国家需填 continent。
 *    · 中国页面可切换「行政类别 / 地理分区」，省级条目需填 region。
 *    · 香港、澳门、台湾按地名本身的拼音首字母 X、A、T 排序。
 *    · 国内城市按 order 字段（省内重要程度 / 用户给定顺序）排列；海外城市按首字母 A–Z 排序。
 *
 *  【给接手的 AI 工具 / 编辑者：如何插入照片与记录】
 *  1. 把真实照片放进 assets/photos/，文件名建议英文小写 + 连字符，
 *     例如 assets/photos/xian-01.jpg。支持 jpg/png/webp/gif/svg，建议长边 1600–2400px。
 *  2. 在 countries 里按 id 找到对应国家 → provinces（仅中国）或 cities，
 *     再找到目标城市的 photos 数组，把 src 改成你的照片路径；caption 写图注，
 *     可任意追加多张，一个城市不限张数。
 *  3. 多次到访时可在城市里添加 records 数组，例如 records: [{date: "2025.05", title: "第一次到访", note: "当天的见闻"}]。
 *     只有一篇时也可以继续使用 note（随笔，可长可短）、date（如 "2024.05"）、
 *     coordinates（纯文字坐标）、tags（字符串数组）里。
 *  4. 新增城市 / 省份 / 国家时，复制下方空白模板，务必填 letter（名称的拼音首字母，
 *     大写 A–Z，用于首字母分组与排序）；不带 letter 的条目会被放到末尾「其他」组。
 *  5. 不需要改 index.html / style.css / app.js；图片加载失败会自动显示文字占位。
 *
 *  【空白模板（JSON 风格，复制后填入即可）】
 *  城市： { "id": "xian", "name": "西安", "letter": "X", "date": "2024.05",
 *           "coordinates": "", "tags": [], "note": "一段随笔",
 *           "photos": [ { "src": "assets/photos/xian-01.jpg", "caption": "图注", "alt": "描述" } ] }
 *  省份： { "id": "shaanxi", "name": "陕西", "letter": "S", "type": "省", "region": "西北", "cities": [ 城市, ... ] }
 *  海外国家： { "id": "xx", "name": "某国", "nameEn": "COUNTRY", "letter": "M",
 *              "continent": "亚洲", "hasProvinces": false, "cities": [ 城市, ... ] }
 *  中国： continent: "亚洲"，其余字段同海外国家；中国置顶由 id: "cn" 决定。
 *
 *  ⚠️ 目前所有城市条目、随笔文字与 placeholder-xx.svg 均为「演示占位内容」，
 *     仅用于展示版式与层级。正式使用时请替换 photos / note / date 等字段。
 * ========================================================================== */

window.TRAVEL_DATA = {
  "site": {
    "title": "Freno的漫游档案",
    "latin": "AN ATLAS OF PLACES I HAVE BEEN",
    "intro": "把走过的国家、停留过的城市，和那些舍不得删掉的照片，按自己的方式收进同一个地方。",
    "owner": "Freno",
    "footer": "A personal archive of countries, cities & photographs."
  },
  "countries": [
    {
      "id": "cn",
      "name": "中国",
      "nameEn": "CHINA",
      "letter": "Z",
      "hasProvinces": true,
      "provinces": [
        {
          "id": "anhui",
          "name": "安徽",
          "letter": "A",
          "type": "省",
          "cities": [
            {
              "id": "hefei",
              "name": "合肥",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于合肥的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "合肥 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "合肥 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "合肥 · 占位图 03"
                }
              ],
              "order": 19
            },
            {
              "id": "huangshan",
              "name": "黄山",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于黄山的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "黄山 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "黄山 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "黄山 · 占位图 03"
                }
              ],
              "order": 20
            }
          ],
          "region": "华东"
        },
        {
          "id": "aomen",
          "name": "澳门",
          "letter": "A",
          "type": "特别行政区",
          "cities": [
            {
              "id": "aomen",
              "name": "澳门",
              "letter": "A",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于澳门的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "澳门 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "澳门 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "澳门 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "华南"
        },
        {
          "id": "beijing",
          "name": "北京",
          "letter": "B",
          "type": "直辖市",
          "cities": [
            {
              "id": "beijing",
              "name": "北京",
              "letter": "B",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于北京的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "北京 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "北京 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "北京 · 占位图 03"
                }
              ],
              "order": 6
            }
          ],
          "region": "华北"
        },
        {
          "id": "chongqing",
          "name": "重庆",
          "letter": "C",
          "type": "直辖市",
          "cities": [
            {
              "id": "chongqing",
              "name": "重庆",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于重庆的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "重庆 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "重庆 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "重庆 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "西南"
        },
        {
          "id": "fujian",
          "name": "福建",
          "letter": "F",
          "type": "省",
          "cities": [
            {
              "id": "fuzhou",
              "name": "福州",
              "letter": "F",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于福州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "福州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "福州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "福州 · 占位图 03"
                }
              ],
              "order": 28
            },
            {
              "id": "xiamen",
              "name": "厦门",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于厦门的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "厦门 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "厦门 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "厦门 · 占位图 03"
                }
              ],
              "order": 29
            },
            {
              "id": "longyan",
              "name": "龙岩",
              "letter": "L",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于龙岩的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "龙岩 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "龙岩 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "龙岩 · 占位图 03"
                }
              ],
              "order": 30
            },
            {
              "id": "zhangzhou",
              "name": "漳州",
              "letter": "Z",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于漳州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "漳州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "漳州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "漳州 · 占位图 03"
                }
              ],
              "order": 31
            }
          ],
          "region": "华东"
        },
        {
          "id": "gansu",
          "name": "甘肃",
          "letter": "G",
          "type": "省",
          "cities": [
            {
              "id": "lanzhou",
              "name": "兰州",
              "letter": "L",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于兰州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "兰州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "兰州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "兰州 · 占位图 03"
                }
              ],
              "order": 63
            },
            {
              "id": "longnan",
              "name": "陇南",
              "letter": "L",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于陇南的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "陇南 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "陇南 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "陇南 · 占位图 03"
                }
              ],
              "order": 64
            }
          ],
          "region": "西北"
        },
        {
          "id": "guangdong",
          "name": "广东",
          "letter": "G",
          "type": "省",
          "cities": [
            {
              "id": "guangzhou",
              "name": "广州",
              "letter": "G",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于广州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "广州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "广州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "广州 · 占位图 03"
                }
              ],
              "order": 49
            },
            {
              "id": "shenzhen",
              "name": "深圳",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于深圳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "深圳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "深圳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "深圳 · 占位图 03"
                }
              ],
              "order": 50
            },
            {
              "id": "chaozhou",
              "name": "潮州",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于潮州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "潮州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "潮州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "潮州 · 占位图 03"
                }
              ],
              "order": 51
            },
            {
              "id": "shantou",
              "name": "汕头",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于汕头的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "汕头 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "汕头 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "汕头 · 占位图 03"
                }
              ],
              "order": 52
            },
            {
              "id": "huizhou",
              "name": "惠州",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于惠州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "惠州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "惠州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "惠州 · 占位图 03"
                }
              ],
              "order": 53
            }
          ],
          "region": "华南"
        },
        {
          "id": "guangxi",
          "name": "广西",
          "letter": "G",
          "type": "自治区",
          "cities": [
            {
              "id": "guilin",
              "name": "桂林",
              "letter": "G",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于桂林的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "桂林 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "桂林 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "桂林 · 占位图 03"
                }
              ],
              "order": 48
            }
          ],
          "region": "华南"
        },
        {
          "id": "guizhou",
          "name": "贵州",
          "letter": "G",
          "type": "省",
          "cities": [
            {
              "id": "guiyang",
              "name": "贵阳",
              "letter": "G",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于贵阳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "贵阳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "贵阳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "贵阳 · 占位图 03"
                }
              ],
              "order": 56
            },
            {
              "id": "anshun",
              "name": "安顺",
              "letter": "A",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于安顺的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "安顺 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "安顺 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "安顺 · 占位图 03"
                }
              ],
              "order": 57
            },
            {
              "id": "qianxinan",
              "name": "黔西南",
              "letter": "Q",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于黔西南的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "黔西南 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "黔西南 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "黔西南 · 占位图 03"
                }
              ],
              "order": 58
            }
          ],
          "region": "西南"
        },
        {
          "id": "hainan",
          "name": "海南",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "sanya",
              "name": "三亚",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于三亚的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "三亚 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "三亚 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "三亚 · 占位图 03"
                }
              ],
              "order": 54
            },
            {
              "id": "qionghai",
              "name": "琼海",
              "letter": "Q",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于琼海的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "琼海 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "琼海 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "琼海 · 占位图 03"
                }
              ],
              "order": 55
            }
          ],
          "region": "华南"
        },
        {
          "id": "hebei",
          "name": "河北",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "qinhuangdao",
              "name": "秦皇岛",
              "letter": "Q",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于秦皇岛的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "秦皇岛 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "秦皇岛 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "秦皇岛 · 占位图 03"
                }
              ],
              "order": 5
            },
            {
              "id": "shijiazhuang",
              "name": "石家庄",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于石家庄的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "石家庄 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "石家庄 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "石家庄 · 占位图 03"
                }
              ],
              "order": 8
            },
            {
              "id": "chengde",
              "name": "承德",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于承德的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "承德 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "承德 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "承德 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "华北"
        },
        {
          "id": "henan",
          "name": "河南",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "pingdingshan",
              "name": "平顶山",
              "letter": "P",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于平顶山的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "平顶山 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "平顶山 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "平顶山 · 占位图 03"
                }
              ],
              "order": 21
            },
            {
              "id": "luoyang",
              "name": "洛阳",
              "letter": "L",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于洛阳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "洛阳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "洛阳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "洛阳 · 占位图 03"
                }
              ],
              "order": 22
            }
          ],
          "region": "华中"
        },
        {
          "id": "heilongjiang",
          "name": "黑龙江",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "haerbin",
              "name": "哈尔滨",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于哈尔滨的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "哈尔滨 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "哈尔滨 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "哈尔滨 · 占位图 03"
                }
              ],
              "order": 1
            }
          ],
          "region": "东北"
        },
        {
          "id": "hubei",
          "name": "湖北",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "wuhan",
              "name": "武汉",
              "letter": "W",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于武汉的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "武汉 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "武汉 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "武汉 · 占位图 03"
                }
              ],
              "order": 27
            }
          ],
          "region": "华中"
        },
        {
          "id": "hunan",
          "name": "湖南",
          "letter": "H",
          "type": "省",
          "cities": [
            {
              "id": "changsha",
              "name": "长沙",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于长沙的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "长沙 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "长沙 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "长沙 · 占位图 03"
                }
              ],
              "order": 43
            },
            {
              "id": "xiangtan",
              "name": "湘潭",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于湘潭的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "湘潭 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "湘潭 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "湘潭 · 占位图 03"
                }
              ],
              "order": 44
            },
            {
              "id": "xiangxi",
              "name": "湘西",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于湘西的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "湘西 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "湘西 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "湘西 · 占位图 03"
                }
              ],
              "order": 45
            },
            {
              "id": "huaihua",
              "name": "怀化",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于怀化的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "怀化 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "怀化 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "怀化 · 占位图 03"
                }
              ],
              "order": 46
            },
            {
              "id": "yongzhou",
              "name": "永州",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于永州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "永州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "永州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "永州 · 占位图 03"
                }
              ],
              "order": 47
            }
          ],
          "region": "华中"
        },
        {
          "id": "jilin",
          "name": "吉林",
          "letter": "J",
          "type": "省",
          "cities": [
            {
              "id": "changchun",
              "name": "长春",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于长春的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "长春 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "长春 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "长春 · 占位图 03"
                }
              ],
              "order": 2
            }
          ],
          "region": "东北"
        },
        {
          "id": "jiangsu",
          "name": "江苏",
          "letter": "J",
          "type": "省",
          "cities": [
            {
              "id": "nanjing",
              "name": "南京",
              "letter": "N",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于南京的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "南京 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "南京 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "南京 · 占位图 03"
                }
              ],
              "order": 12
            },
            {
              "id": "suzhou",
              "name": "苏州",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于苏州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "苏州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "苏州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "苏州 · 占位图 03"
                }
              ],
              "order": 13
            },
            {
              "id": "wuxi",
              "name": "无锡",
              "letter": "W",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于无锡的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "无锡 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "无锡 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "无锡 · 占位图 03"
                }
              ],
              "order": 14
            },
            {
              "id": "changzhou",
              "name": "常州",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于常州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "常州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "常州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "常州 · 占位图 03"
                }
              ],
              "order": 15
            }
          ],
          "region": "华东"
        },
        {
          "id": "jiangxi",
          "name": "江西",
          "letter": "J",
          "type": "省",
          "cities": [
            {
              "id": "nanchang",
              "name": "南昌",
              "letter": "N",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于南昌的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "南昌 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "南昌 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "南昌 · 占位图 03"
                }
              ],
              "order": 32
            },
            {
              "id": "jingdezhen",
              "name": "景德镇",
              "letter": "J",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于景德镇的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "景德镇 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "景德镇 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "景德镇 · 占位图 03"
                }
              ],
              "order": 33
            },
            {
              "id": "pingxiang",
              "name": "萍乡",
              "letter": "P",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于萍乡的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "萍乡 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "萍乡 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "萍乡 · 占位图 03"
                }
              ],
              "order": 34
            },
            {
              "id": "jiujiang",
              "name": "九江",
              "letter": "J",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于九江的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "九江 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "九江 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "九江 · 占位图 03"
                }
              ],
              "order": 35
            },
            {
              "id": "xinyu",
              "name": "新余",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于新余的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "新余 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "新余 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "新余 · 占位图 03"
                }
              ],
              "order": 36
            },
            {
              "id": "yingtan",
              "name": "鹰潭",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于鹰潭的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "鹰潭 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "鹰潭 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "鹰潭 · 占位图 03"
                }
              ],
              "order": 37
            },
            {
              "id": "ganzhou",
              "name": "赣州",
              "letter": "G",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于赣州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "赣州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "赣州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "赣州 · 占位图 03"
                }
              ],
              "order": 38
            },
            {
              "id": "jian",
              "name": "吉安",
              "letter": "J",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于吉安的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "吉安 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "吉安 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "吉安 · 占位图 03"
                }
              ],
              "order": 39
            },
            {
              "id": "yichun",
              "name": "宜春",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于宜春的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "宜春 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "宜春 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "宜春 · 占位图 03"
                }
              ],
              "order": 40
            },
            {
              "id": "fuzhou",
              "name": "抚州",
              "letter": "F",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于抚州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "抚州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "抚州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "抚州 · 占位图 03"
                }
              ],
              "order": 41
            },
            {
              "id": "shangrao",
              "name": "上饶",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于上饶的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "上饶 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "上饶 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "上饶 · 占位图 03"
                }
              ],
              "order": 42
            }
          ],
          "region": "华东"
        },
        {
          "id": "liaoning",
          "name": "辽宁",
          "letter": "L",
          "type": "省",
          "cities": [
            {
              "id": "shenyang",
              "name": "沈阳",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于沈阳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "沈阳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "沈阳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "沈阳 · 占位图 03"
                }
              ],
              "order": 3
            },
            {
              "id": "dalian",
              "name": "大连",
              "letter": "D",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于大连的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "大连 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "大连 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "大连 · 占位图 03"
                }
              ],
              "order": 4
            }
          ],
          "region": "东北"
        },
        {
          "id": "neimenggu",
          "name": "内蒙古",
          "letter": "N",
          "type": "自治区",
          "cities": [
            {
              "id": "wulanchabu",
              "name": "乌兰察布",
              "letter": "W",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于乌兰察布的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "乌兰察布 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "乌兰察布 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "乌兰察布 · 占位图 03"
                }
              ],
              "order": 26
            },
            {
              "id": "huhehaote",
              "name": "呼和浩特",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于呼和浩特的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "呼和浩特 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "呼和浩特 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "呼和浩特 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "华北"
        },
        {
          "id": "ningxia",
          "name": "宁夏",
          "letter": "N",
          "type": "自治区",
          "cities": [
            {
              "id": "yinchuan",
              "name": "银川",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于银川的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "银川 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "银川 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "银川 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "西北"
        },
        {
          "id": "qinghai",
          "name": "青海",
          "letter": "Q",
          "type": "省",
          "cities": [
            {
              "id": "xining",
              "name": "西宁",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于西宁的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "西宁 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "西宁 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "西宁 · 占位图 03"
                }
              ],
              "order": 65
            }
          ],
          "region": "西北"
        },
        {
          "id": "shandong",
          "name": "山东",
          "letter": "S",
          "type": "省",
          "cities": [
            {
              "id": "jinan",
              "name": "济南",
              "letter": "J",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于济南的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "济南 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "济南 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "济南 · 占位图 03"
                }
              ],
              "order": 9
            },
            {
              "id": "qingdao",
              "name": "青岛",
              "letter": "Q",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于青岛的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "青岛 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "青岛 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "青岛 · 占位图 03"
                }
              ],
              "order": 10
            },
            {
              "id": "yantai",
              "name": "烟台",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于烟台的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "烟台 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "烟台 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "烟台 · 占位图 03"
                }
              ],
              "order": 11
            }
          ],
          "region": "华东"
        },
        {
          "id": "shanxi",
          "name": "山西",
          "letter": "S",
          "type": "省",
          "cities": [
            {
              "id": "taiyuan",
              "name": "太原",
              "letter": "T",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于太原的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "太原 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "太原 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "太原 · 占位图 03"
                }
              ],
              "order": 23
            },
            {
              "id": "jincheng",
              "name": "晋城",
              "letter": "J",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于晋城的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "晋城 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "晋城 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "晋城 · 占位图 03"
                }
              ],
              "order": 24
            },
            {
              "id": "datong",
              "name": "大同",
              "letter": "D",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于大同的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "大同 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "大同 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "大同 · 占位图 03"
                }
              ],
              "order": 25
            }
          ],
          "region": "华北"
        },
        {
          "id": "shaanxi",
          "name": "陕西",
          "letter": "S",
          "type": "省",
          "cities": [
            {
              "id": "xian",
              "name": "西安",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于西安的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "西安 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "西安 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "西安 · 占位图 03"
                }
              ],
              "order": 72
            }
          ],
          "region": "西北"
        },
        {
          "id": "shanghai",
          "name": "上海",
          "letter": "S",
          "type": "直辖市",
          "cities": [
            {
              "id": "shanghai",
              "name": "上海",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于上海的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "上海 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "上海 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "上海 · 占位图 03"
                }
              ],
              "order": 16
            }
          ],
          "region": "华东"
        },
        {
          "id": "sichuan",
          "name": "四川",
          "letter": "S",
          "type": "省",
          "cities": [
            {
              "id": "chengdu",
              "name": "成都",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于成都的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "成都 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "成都 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "成都 · 占位图 03"
                }
              ],
              "order": 61
            },
            {
              "id": "deyang",
              "name": "德阳",
              "letter": "D",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于德阳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "德阳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "德阳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "德阳 · 占位图 03"
                }
              ],
              "order": 62
            }
          ],
          "region": "西南"
        },
        {
          "id": "taiwan",
          "name": "台湾",
          "letter": "T",
          "type": "省",
          "cities": [
            {
              "id": "taibei",
              "name": "台北",
              "letter": "T",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于台北的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "台北 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "台北 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "台北 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "华东"
        },
        {
          "id": "tianjin",
          "name": "天津",
          "letter": "T",
          "type": "直辖市",
          "cities": [
            {
              "id": "tianjin",
              "name": "天津",
              "letter": "T",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于天津的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "天津 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "天津 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "天津 · 占位图 03"
                }
              ],
              "order": 7
            }
          ],
          "region": "华北"
        },
        {
          "id": "xizang",
          "name": "西藏",
          "letter": "X",
          "type": "自治区",
          "cities": [
            {
              "id": "lasa",
              "name": "拉萨",
              "letter": "L",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于拉萨的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "拉萨 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "拉萨 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "拉萨 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "西南"
        },
        {
          "id": "xianggang",
          "name": "香港",
          "letter": "X",
          "type": "特别行政区",
          "cities": [
            {
              "id": "xianggang",
              "name": "香港",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于香港的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "香港 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "香港 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "香港 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "华南"
        },
        {
          "id": "xinjiang",
          "name": "新疆",
          "letter": "X",
          "type": "自治区",
          "cities": [
            {
              "id": "wulumuqi",
              "name": "乌鲁木齐",
              "letter": "W",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于乌鲁木齐的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "乌鲁木齐 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "乌鲁木齐 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "乌鲁木齐 · 占位图 03"
                }
              ],
              "order": 66
            },
            {
              "id": "changji",
              "name": "昌吉",
              "letter": "C",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于昌吉的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "昌吉 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "昌吉 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "昌吉 · 占位图 03"
                }
              ],
              "order": 67
            },
            {
              "id": "yili",
              "name": "伊犁",
              "letter": "Y",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于伊犁的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "伊犁 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "伊犁 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "伊犁 · 占位图 03"
                }
              ],
              "order": 68
            },
            {
              "id": "shihezi",
              "name": "石河子",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于石河子的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "石河子 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-09.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "石河子 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "石河子 · 占位图 03"
                }
              ],
              "order": 69
            },
            {
              "id": "boertala",
              "name": "博尔塔拉",
              "letter": "B",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于博尔塔拉的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "博尔塔拉 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "博尔塔拉 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-03.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "博尔塔拉 · 占位图 03"
                }
              ],
              "order": 70
            },
            {
              "id": "bayinguoleng",
              "name": "巴音郭楞",
              "letter": "B",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于巴音郭楞的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "巴音郭楞 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "巴音郭楞 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-06.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "巴音郭楞 · 占位图 03"
                }
              ],
              "order": 71
            },
            {
              "id": "kashi",
              "name": "喀什",
              "letter": "K",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于喀什的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "喀什 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "喀什 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-12.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "喀什 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "西北"
        },
        {
          "id": "yunnan",
          "name": "云南",
          "letter": "Y",
          "type": "省",
          "cities": [
            {
              "id": "kunming",
              "name": "昆明",
              "letter": "K",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于昆明的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-11.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "昆明 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-02.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "昆明 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-07.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "昆明 · 占位图 03"
                }
              ],
              "order": 59
            },
            {
              "id": "xishuangbanna",
              "name": "西双版纳",
              "letter": "X",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于西双版纳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-14.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "西双版纳 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "西双版纳 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "西双版纳 · 占位图 03"
                }
              ],
              "order": 60
            },
            {
              "id": "dali",
              "name": "大理",
              "letter": "D",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于大理的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-05.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "大理 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-10.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "大理 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-01.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "大理 · 占位图 03"
                }
              ],
              "order": 1000
            }
          ],
          "region": "西南"
        },
        {
          "id": "zhejiang",
          "name": "浙江",
          "letter": "Z",
          "type": "省",
          "cities": [
            {
              "id": "hangzhou",
              "name": "杭州",
              "letter": "H",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "",
              "records": [
                {
                  "date": "",
                  "title": "湖畔散步 · 示例",
                  "note": "在这里写下第一次到访的所见，给最喜欢的一张照片留一句图注。"
                },
                {
                  "date": "",
                  "title": "再次到访 · 示例",
                  "note": "在这里另写一篇：上回走过的街，这次有什么不同？"
                }
              ],
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "杭州 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "杭州 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "杭州 · 占位图 03"
                }
              ],
              "order": 17
            },
            {
              "id": "shaoxing",
              "name": "绍兴",
              "letter": "S",
              "date": "",
              "coordinates": "",
              "tags": [],
              "note": "示例文字 · 在这里写下关于绍兴的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
              "photos": [
                {
                  "src": "assets/photos/placeholder-08.svg",
                  "caption": "示例照片 01 · 待替换为真实照片",
                  "alt": "绍兴 · 占位图 01"
                },
                {
                  "src": "assets/photos/placeholder-13.svg",
                  "caption": "示例照片 02 · 待替换为真实照片",
                  "alt": "绍兴 · 占位图 02"
                },
                {
                  "src": "assets/photos/placeholder-04.svg",
                  "caption": "示例照片 03 · 待替换为真实照片",
                  "alt": "绍兴 · 占位图 03"
                }
              ],
              "order": 18
            }
          ],
          "region": "华东"
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "sg",
      "name": "新加坡",
      "nameEn": "SINGAPORE",
      "letter": "X",
      "hasProvinces": false,
      "cities": [
        {
          "id": "singapore",
          "name": "新加坡",
          "letter": "X",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于新加坡的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "新加坡 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "新加坡 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "新加坡 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "my",
      "name": "马来西亚",
      "nameEn": "MALAYSIA",
      "letter": "M",
      "hasProvinces": false,
      "cities": [
        {
          "id": "kualalumpur",
          "name": "吉隆坡",
          "letter": "J",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于吉隆坡的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "吉隆坡 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "吉隆坡 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "吉隆坡 · 占位图 03"
            }
          ]
        },
        {
          "id": "yapi",
          "name": "亚庇",
          "letter": "Y",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于亚庇的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "亚庇 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "亚庇 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "亚庇 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "ge",
      "name": "格鲁吉亚",
      "nameEn": "GEORGIA",
      "letter": "G",
      "hasProvinces": false,
      "cities": [
        {
          "id": "tbilisi",
          "name": "第比利斯",
          "letter": "D",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于第比利斯的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "第比利斯 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "第比利斯 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "第比利斯 · 占位图 03"
            }
          ]
        },
        {
          "id": "xigenaji",
          "name": "西格纳吉",
          "letter": "X",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于西格纳吉的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "西格纳吉 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "西格纳吉 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "西格纳吉 · 占位图 03"
            }
          ]
        },
        {
          "id": "kazibiek",
          "name": "卡兹别克",
          "letter": "K",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于卡兹别克的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "卡兹别克 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "卡兹别克 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "卡兹别克 · 占位图 03"
            }
          ]
        },
        {
          "id": "geli",
          "name": "哥里",
          "letter": "G",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于哥里的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "哥里 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "哥里 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "哥里 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "am",
      "name": "亚美尼亚",
      "nameEn": "ARMENIA",
      "letter": "Y",
      "hasProvinces": false,
      "cities": [
        {
          "id": "yerevan",
          "name": "埃里温",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于埃里温的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "埃里温 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "埃里温 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "埃里温 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "az",
      "name": "阿塞拜疆",
      "nameEn": "AZERBAIJAN",
      "letter": "A",
      "hasProvinces": false,
      "cities": [
        {
          "id": "baku",
          "name": "巴库",
          "letter": "B",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于巴库的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "巴库 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "巴库 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "巴库 · 占位图 03"
            }
          ]
        },
        {
          "id": "balaken",
          "name": "巴拉肯",
          "letter": "B",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于巴拉肯的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "巴拉肯 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "巴拉肯 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "巴拉肯 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "ae",
      "name": "阿联酋",
      "nameEn": "UAE",
      "letter": "A",
      "hasProvinces": false,
      "cities": [
        {
          "id": "dubai",
          "name": "迪拜",
          "letter": "D",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于迪拜的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "迪拜 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "迪拜 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "迪拜 · 占位图 03"
            }
          ]
        },
        {
          "id": "abuzhabi",
          "name": "阿布扎比",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于阿布扎比的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "阿布扎比 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "阿布扎比 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "阿布扎比 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "kr",
      "name": "韩国",
      "nameEn": "REPUBLIC OF KOREA",
      "letter": "H",
      "hasProvinces": false,
      "cities": [
        {
          "id": "seoul",
          "name": "首尔",
          "letter": "S",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于首尔的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "首尔 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "首尔 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "首尔 · 占位图 03"
            }
          ]
        },
        {
          "id": "fushan",
          "name": "釜山",
          "letter": "F",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于釜山的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "釜山 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "釜山 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "釜山 · 占位图 03"
            }
          ]
        },
        {
          "id": "jizhou",
          "name": "济州",
          "letter": "J",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于济州的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "济州 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "济州 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "济州 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "au",
      "name": "澳大利亚",
      "nameEn": "AUSTRALIA",
      "letter": "A",
      "hasProvinces": false,
      "cities": [
        {
          "id": "sydney",
          "name": "悉尼",
          "letter": "X",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于悉尼的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "悉尼 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "悉尼 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "悉尼 · 占位图 03"
            }
          ]
        },
        {
          "id": "moerben",
          "name": "墨尔本",
          "letter": "M",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于墨尔本的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "墨尔本 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "墨尔本 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "墨尔本 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "大洋洲"
    },
    {
      "id": "at",
      "name": "奥地利",
      "nameEn": "AUSTRIA",
      "letter": "A",
      "hasProvinces": false,
      "cities": [
        {
          "id": "vienna",
          "name": "维也纳",
          "letter": "W",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于维也纳的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "维也纳 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "维也纳 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "维也纳 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "欧洲"
    },
    {
      "id": "de",
      "name": "德国",
      "nameEn": "GERMANY",
      "letter": "D",
      "hasProvinces": false,
      "cities": [
        {
          "id": "berlin",
          "name": "柏林",
          "letter": "B",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于柏林的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "柏林 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "柏林 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "柏林 · 占位图 03"
            }
          ]
        },
        {
          "id": "munihei",
          "name": "慕尼黑",
          "letter": "M",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于慕尼黑的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "慕尼黑 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "慕尼黑 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "慕尼黑 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "欧洲"
    },
    {
      "id": "it",
      "name": "意大利",
      "nameEn": "ITALY",
      "letter": "Y",
      "hasProvinces": false,
      "cities": [
        {
          "id": "rome",
          "name": "罗马",
          "letter": "L",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于罗马的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "罗马 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "罗马 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "罗马 · 占位图 03"
            }
          ]
        },
        {
          "id": "milan",
          "name": "米兰",
          "letter": "M",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于米兰的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "米兰 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "米兰 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "米兰 · 占位图 03"
            }
          ]
        },
        {
          "id": "kemo",
          "name": "科莫",
          "letter": "K",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于科莫的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "科莫 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "科莫 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "科莫 · 占位图 03"
            }
          ]
        },
        {
          "id": "xiermiaonei",
          "name": "锡尔苗内",
          "letter": "X",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于锡尔苗内的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "锡尔苗内 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "锡尔苗内 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "锡尔苗内 · 占位图 03"
            }
          ]
        },
        {
          "id": "weinisi",
          "name": "威尼斯",
          "letter": "W",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于威尼斯的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "威尼斯 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "威尼斯 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "威尼斯 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "欧洲"
    },
    {
      "id": "kz",
      "name": "哈萨克斯坦",
      "nameEn": "KAZAKHSTAN",
      "letter": "H",
      "hasProvinces": false,
      "cities": [
        {
          "id": "almaty",
          "name": "阿拉木图",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于阿拉木图的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "阿拉木图 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "阿拉木图 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "阿拉木图 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "uz",
      "name": "乌兹别克斯坦",
      "nameEn": "UZBEKISTAN",
      "letter": "W",
      "hasProvinces": false,
      "cities": [
        {
          "id": "samarkand",
          "name": "撒马尔罕",
          "letter": "S",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于撒马尔罕的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "撒马尔罕 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "撒马尔罕 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "撒马尔罕 · 占位图 03"
            }
          ]
        },
        {
          "id": "tashigan",
          "name": "塔什干",
          "letter": "T",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于塔什干的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "塔什干 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "塔什干 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "塔什干 · 占位图 03"
            }
          ]
        },
        {
          "id": "xiwa",
          "name": "希瓦",
          "letter": "X",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于希瓦的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "希瓦 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "希瓦 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "希瓦 · 占位图 03"
            }
          ]
        },
        {
          "id": "buhala",
          "name": "布哈拉",
          "letter": "B",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于布哈拉的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-06.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "布哈拉 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "布哈拉 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "布哈拉 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "tm",
      "name": "土库曼斯坦",
      "nameEn": "TURKMENISTAN",
      "letter": "T",
      "hasProvinces": false,
      "cities": [
        {
          "id": "ashgabat",
          "name": "阿什哈巴德",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于阿什哈巴德的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "阿什哈巴德 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "阿什哈巴德 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "阿什哈巴德 · 占位图 03"
            }
          ]
        },
        {
          "id": "malei",
          "name": "马雷",
          "letter": "M",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于马雷的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-09.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "马雷 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "马雷 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "马雷 · 占位图 03"
            }
          ]
        },
        {
          "id": "dawazha",
          "name": "达瓦札",
          "letter": "D",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于达瓦札的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "达瓦札 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-03.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "达瓦札 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "达瓦札 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "亚洲"
    },
    {
      "id": "eg",
      "name": "埃及",
      "nameEn": "EGYPT",
      "letter": "A",
      "hasProvinces": false,
      "cities": [
        {
          "id": "cairo",
          "name": "开罗",
          "letter": "K",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于开罗的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "开罗 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "开罗 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "开罗 · 占位图 03"
            }
          ]
        },
        {
          "id": "jisa",
          "name": "吉萨",
          "letter": "J",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于吉萨的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "吉萨 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "吉萨 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-12.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "吉萨 · 占位图 03"
            }
          ]
        },
        {
          "id": "heerheda",
          "name": "赫尔格达",
          "letter": "H",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于赫尔格达的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "赫尔格达 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "赫尔格达 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-01.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "赫尔格达 · 占位图 03"
            }
          ]
        },
        {
          "id": "lukesuo",
          "name": "卢克索",
          "letter": "L",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于卢克索的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-08.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "卢克索 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-13.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "卢克索 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-04.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "卢克索 · 占位图 03"
            }
          ]
        },
        {
          "id": "asiwang",
          "name": "阿斯旺",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于阿斯旺的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-11.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "阿斯旺 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-02.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "阿斯旺 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-07.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "阿斯旺 · 占位图 03"
            }
          ]
        },
        {
          "id": "abuxinbeile",
          "name": "阿布辛贝勒",
          "letter": "A",
          "date": "",
          "coordinates": "",
          "tags": [],
          "note": "示例文字 · 在这里写下关于阿布辛贝勒的旅行记录：去了哪里、看见了什么、想记住的瞬间。可写成任意长度的随笔。",
          "photos": [
            {
              "src": "assets/photos/placeholder-14.svg",
              "caption": "示例照片 01 · 待替换为真实照片",
              "alt": "阿布辛贝勒 · 占位图 01"
            },
            {
              "src": "assets/photos/placeholder-05.svg",
              "caption": "示例照片 02 · 待替换为真实照片",
              "alt": "阿布辛贝勒 · 占位图 02"
            },
            {
              "src": "assets/photos/placeholder-10.svg",
              "caption": "示例照片 03 · 待替换为真实照片",
              "alt": "阿布辛贝勒 · 占位图 03"
            }
          ]
        }
      ],
      "continent": "非洲"
    }
  ]
};
