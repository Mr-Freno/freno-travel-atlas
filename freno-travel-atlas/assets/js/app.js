/* =============================================================================
 *  漫游档案 · Atlas — 层级路由与渲染
 *  数据来源：data/trips.js (window.TRAVEL_DATA)。本文件一般无需改动。
 *  路由： #/  首页  ·  #/country/<国家>  国家页  ·  #/province/<国家>/<省>
 *        省份页  ·  #/city/<国家>/<省>/<城市> 或 #/city/<国家>/<城市>  城市页
 * ========================================================================== */
(function () {
  "use strict";

  var DATA = window.TRAVEL_DATA || { site: {}, countries: [] };
  var SITE = DATA.site || {};
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  var pad = function (n) { return String(n).padStart(2, "0"); };
  var assetURL = function (src) {
    var s = String(src == null ? "" : src), q = location.search || "";
    if (/^(data:|blob:|https?:)/i.test(s)) return s;
    return q && s.indexOf("?") === -1 ? s + q : s;
  };
  var collator;
  try {
    collator = new Intl.Collator("zh-Hans-u-co-pinyin");
  } catch (e1) {
    try {
      collator = new Intl.Collator("zh-CN");
    } catch (e2) {
      collator = { compare: function (a, b) { return String(a).localeCompare(String(b), "zh-CN"); } };
    }
  }
  var byName = function (a, b) {
    var la = a.letter || "~", lb = b.letter || "~";
    return la < lb ? -1 : la > lb ? 1 : collator.compare(a.name, b.name);
  };
  var byOrder = function (a, b) {
    var oa = typeof a.order === "number" ? a.order : 1000000;
    var ob = typeof b.order === "number" ? b.order : 1000000;
    return oa === ob ? collator.compare(a.name, b.name) : oa - ob;
  };
  var sorted = function (list) { return list.slice().sort(byName); };
  var sortedByOrder = function (list) { return list.slice().sort(byOrder); };
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var CONTINENTS = ["亚洲", "欧洲", "非洲", "大洋洲"];
  var REGIONS = ["华北", "华东", "华中", "华南", "东北", "西北", "西南"];
  var TYPES = ["省", "自治区", "直辖市", "特别行政区"];
  function savedMode(key, allowed, fallback) {
    try {
      var v = localStorage.getItem(key);
      if (allowed.indexOf(v) !== -1) return v;
    } catch (e) {}
    return fallback;
  }
  var modes = {
    countries: savedMode("atlas-mode-countries", ["continent", "letter"], "continent"),
    china: savedMode("atlas-mode-china", ["type", "region"], "type")
  };

  /* ---------- 规范化数据，建立索引 ---------- */
  var countryById = {}, provinceById = {}, cityByKey = {};
  var allPhotos = [], lastBatch = new Set();
  var stat = { countries: 0, provinces: 0, cities: 0, photos: 0 };

  function normCity(c, country, province) {
    var photos = (c.photos || []).filter(function (p) { return p && p.src; }).map(function (p) {
      return { src: String(p.src), caption: p.caption || "", alt: p.alt || p.caption || "" };
    });
    var key = province ? country.id + "/" + province.id + "/" + c.id : country.id + "/" + c.id;
    var city = {
      id: c.id, name: c.name, letter: c.letter || "", order: c.order, key: key,
      date: c.date || "", coordinates: c.coordinates || "", tags: c.tags || [],
      note: c.note || "", records: Array.isArray(c.records) ? c.records.filter(function (r) { return r && (r.note || r.title); }) : [], photos: photos, cover: photos[0] ? photos[0].src : "",
      country: country, province: province
    };
    city.trail = province ? country.name + " · " + province.name : country.name;
    return city;
  }
  function countOf(list) {
    return list.reduce(function (n, c) { return n + c.photos.length; }, 0);
  }
  function firstPhoto(list) {
    for (var i = 0; i < list.length; i++) if (list[i].cover) return list[i].cover;
    return "";
  }

  var countries = (DATA.countries || []).map(function (c) {
    var country = {
      id: c.id, name: c.name, nameEn: c.nameEn || "", letter: c.letter || "",
      continent: c.continent || "其他", hasProvinces: !!c.hasProvinces, provinces: [], cities: []
    };
    country.provinces = sorted((c.provinces || []).map(function (p) {
      var province = { id: p.id, name: p.name, letter: p.letter || "", type: p.type || "省", region: p.region || "其他", country: country, cities: [] };
      province.cities = sortedByOrder((p.cities || []).map(function (x) { return normCity(x, country, province); }));
      province.photoCount = countOf(province.cities);
      province.cover = firstPhoto(province.cities);
      provinceById[country.id + "/" + province.id] = province;
      stat.provinces++;
      province.cities.forEach(indexCity);
      return province;
    }));
    country.cities = sorted((c.cities || []).map(function (x) { return normCity(x, country, null); }));
    country.cities.forEach(indexCity);
    var list = country.hasProvinces ? country.provinces.reduce(function (a, p) { return a.concat(p.cities); }, []) : country.cities;
    country.cityList = sorted(list);
    country.cityCount = list.length;
    country.photoCount = countOf(list);
    country.cover = firstPhoto(list);
    countryById[country.id] = country;
    stat.countries++;
    return country;
  });
  countries = sorted(countries);

  function indexCity(city) {
    cityByKey[city.key] = city;
    stat.cities++;
    stat.photos += city.photos.length;
    city.photos.forEach(function (p) { allPhotos.push({ photo: p, city: city }); });
  }

  /* ---------- 通用片段 ---------- */
  function crumb(items) {
    return '<nav class="crumb" aria-label="面包屑">' + items.map(function (it, i) {
      var last = i === items.length - 1;
      return (i ? '<span class="crumb__sep">/</span>' : "") +
        (last ? '<span class="crumb__current">' + esc(it.label) + "</span>"
              : '<a href="' + esc(it.href) + '">' + esc(it.label) + "</a>");
    }).join("") + "</nav>";
  }
  function sectionHead(index, title, en) {
    return '<div class="section-head"><h2 class="section-head__title">' + esc(title) + '</h2>' +
      (en ? '<span class="section-head__en">' + esc(en) + "</span>" : "") + "</div>";
  }
  function alphaBar(items) {
    var used = {};
    items.forEach(function (x) { if (x.letter) used[x.letter] = 1; });
    return '<div class="alpha-bar">' + LETTERS.map(function (L) {
      return used[L] ? '<button type="button" class="alpha-bar__key" data-letter="' + L + '">' + L + "</button>"
                     : '<span class="alpha-bar__key is-off">' + L + "</span>";
    }).join("") + "</div>";
  }
  function groupsHTML(items, rowFn) {
    var map = {};
    items.forEach(function (x) {
      var L = /^[A-Z]$/.test(x.letter || "") ? x.letter : "其他";
      (map[L] = map[L] || []).push(x);
    });
    var keys = Object.keys(map).filter(function (k) { return k !== "其他"; }).sort();
    if (map["其他"]) keys.push("其他");
    var n = 0;
    return keys.map(function (L) {
      return '<section class="alpha-group" id="group-' + esc(L) + '">' +
        '<div class="alpha-group__letter">' + esc(L) + "</div>" +
        '<div class="alpha-group__items">' + map[L].map(function (x) { n++; return rowFn(x, n); }).join("") + "</div></section>";
    }).join("");
  }
  function labelledGroupsHTML(groups, rowFn) {
    var n = 0;
    return groups.map(function (g) {
      if (!g.items.length) return "";
      return '<section class="alpha-group alpha-group--labelled" id="group-' + esc(g.id || g.label) + '">' +
        '<div class="alpha-group__letter alpha-group__letter--word">' + esc(g.label) + "</div>" +
        '<div class="alpha-group__items">' + g.items.map(function (x) { n++; return rowFn(x, n); }).join("") + "</div></section>";
    }).join("");
  }
  function modeSwitch(scope, options, active) {
    return '<div class="mode-switch" role="group" aria-label="分类方式">' + options.map(function (o) {
      return '<button type="button" data-mode-scope="' + esc(scope) + '" data-mode="' + esc(o[0]) + '"' +
        (active === o[0] ? ' class="is-active" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(o[1]) + "</button>";
    }).join("") + "</div>";
  }
  function photoBox(src, alt, extra) {
    return '<div class="photo-box ' + (extra || "") + '"><img src="' + esc(assetURL(src)) + '" alt="' + esc(alt) + '" loading="lazy">' +
      '<span class="photo-box__fallback">PHOTO PENDING</span></div>';
  }
  function placeRow(x, n, href, kind, sub, count, thumb) {
    return '<a class="place-row' + (thumb ? " place-row--city" : "") + '" href="' + esc(href) + '">' +
      '<span class="place-row__idx">' + pad(n) + "</span>" +
      (thumb ? '<span class="place-row__thumb">' + photoBox(thumb, x.name) + "</span>" : "") +
      '<span class="place-row__name">' + esc(x.name) + "</span>" +
      (sub ? '<span class="place-row__sub">' + esc(sub) + "</span>" : "") +
      (kind ? '<span class="place-row__kind">' + esc(kind) + "</span>" : "") +
      (count ? '<span class="place-row__count">' + esc(count) + "</span>" : "") +
      '<span class="place-row__arrow" aria-hidden="true">↗</span></a>';
  }
  function pageHead(label, title, latin, meta, cover) {
    return '<section class="page-head' + (cover ? "" : " page-head--plain") + '">' +
      '<div class="page-head__text"><div class="page-head__label">' + esc(label) + "</div>" +
      '<h1 class="page-head__title">' + esc(title) + "</h1>" +
      (latin ? '<div class="page-head__latin">' + esc(latin) + "</div>" : "") +
      '<div class="page-head__meta">' + meta.map(function (m) {
        return '<span><b>' + esc(m[0]) + "</b> " + esc(m[1]) + "</span>";
      }).join("") + "</div></div>" +
      (cover ? '<div class="page-head__cover">' + photoBox(cover, title) + "</div>" : "") +
      "</section>";
  }

  /* ---------- 首页 ---------- */
  function featuredHTML() {
    var real = allPhotos.filter(function (x) { return !/(^|\/)placeholder-\d+\.svg$/i.test(x.photo.src); });
    var pool = (real.length ? real : allPhotos).slice();
    for (var j = pool.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1)), tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
    }
    var seen = new Set(), fresh = [], again = [];
    pool.forEach(function (x) {
      if (seen.has(x.photo.src)) return;
      seen.add(x.photo.src); (lastBatch.has(x.photo.src) ? again : fresh).push(x);
    });
    var picks = fresh.concat(again).slice(0, 6);
    lastBatch = new Set(picks.map(function (x) { return x.photo.src; }));
    if (!picks.length) return '<p class="empty">暂无照片</p>';
    return '<div class="featured__grid">' + picks.map(function (x, i) {
      var c = x.city;
      return '<a class="featured__item featured__item--' + (i + 1) + ' reveal" href="#/city/' + esc(c.key) + '">' +
        photoBox(x.photo.src, x.photo.alt) +
        '<span class="featured__num">FRAME ' + pad(i + 1) + "</span>" +
        '<span class="featured__cap"><b>' + esc(c.name) + "</b><i>" + esc(c.trail) + "</i></span>" +
        '<span class="featured__arrow" aria-hidden="true">↗</span></a>';
    }).join("") + "</div>";
  }
  function arrangeFeatured() {
    var grid = $("#featuredGrid");
    if (!grid) return;
    var items = Array.prototype.slice.call(grid.querySelectorAll(".featured__item"));
    if (!items.length) return;
    var result = [], pending = items.length;
    function finish() {
      var groups = { landscape: [], portrait: [] };
      items.forEach(function (item, i) { groups[result[i]].push(item); });
      var frag = document.createDocumentFragment();
      ["landscape", "portrait"].forEach(function (kind) {
        if (!groups[kind].length) return;
        var row = document.createElement("div");
        row.className = "featured__row featured__row--" + kind;
        groups[kind].forEach(function (item) { row.appendChild(item); });
        frag.appendChild(row);
      });
      grid.innerHTML = "";
      grid.appendChild(frag);
      observeReveals();
    }
    items.forEach(function (item, i) {
      var img = item.querySelector("img");
      function done(kind) { result[i] = kind; if (--pending === 0) finish(); }
      if (!img) { done("portrait"); return; }
      if (img.complete) {
        done(img.naturalWidth && img.naturalWidth >= img.naturalHeight ? "landscape" : "portrait");
        return;
      }
      img.addEventListener("load", function () {
        done(img.naturalWidth >= img.naturalHeight ? "landscape" : "portrait");
      }, { once: true });
      img.addEventListener("error", function () { done("portrait"); }, { once: true });
    });
  }
  function countryRow(c, n) {
    return placeRow(c, n, "#/country/" + c.id, "", c.nameEn, "", "")
      .replace('class="place-row"', 'class="place-row place-row--country"');
  }
  function homeHTML() {
    return '<section class="home-intro"><p class="eyebrow"><span class="eyebrow__line"></span> PERSONAL TRAVEL ARCHIVE</p>' +
      '<h1>Freno的漫游档案<em>.</em></h1><p>从一张照片出发，翻开一座城市的旅行手记。</p></section>' +
      '<section class="featured" id="featured"><div class="section-head"><h2 class="section-head__title">随机放映</h2><button type="button" class="shuffle-btn" data-action="shuffle">换一批 ↻</button></div>' +
      '<div id="featuredGrid">' + featuredHTML() + '</div>' +
      '<div class="featured__foot"><a id="index-link" href="#/countries">地点索引 ↗</a></div></section>';
  }
  function countriesHTML() {
    var china = countryById.cn;
    var rest = countries.filter(function (c) { return c.id !== "cn"; });
    var m = modes.countries;
    var groups = m === "letter"
      ? groupsHTML(rest, countryRow)
      : labelledGroupsHTML(CONTINENTS.concat("其他").map(function (label) {
          return { label: label, items: rest.filter(function (c) { return c.continent === label; }) };
        }), countryRow);
    var pinned = china ? '<div class="pinned-block"><span class="pinned-block__label">置顶</span><div class="pinned-block__items">' +
      countryRow(china, 1) + "</div></div>" : "";
    return '<header class="index-intro"><p class="eyebrow"><span class="eyebrow__line"></span> INDEX OF PLACES</p><h1>地点索引</h1></header>' +
      '<section class="index" id="countries">' + sectionHead("01", "国家", "COUNTRIES") +
        '<div class="toolbar"><label class="search" for="searchInput">' +
          '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M12.8 12.8 17.5 17.5" stroke="currentColor" stroke-width="1.2"/></svg>' +
          '<input type="search" id="searchInput" placeholder="搜索国家" autocomplete="off"></label>' +
          modeSwitch("countries", [["continent", "大洲"], ["letter", "首字母"]], m) + "</div>" +
        '<div id="countryGroups">' + pinned + (m === "letter" ? alphaBar(rest) : "") + groups + "</div>" +
        '<div id="searchResults" hidden></div></section>';
  }

  /* ---------- 国家页 ---------- */
  function countryHTML(c) {
    var isCN = c.hasProvinces;
    var crumbHTML = crumb([{ label: "首页", href: "#/" }, { label: c.name, href: "" }]);
    if (!isCN) {
      return crumbHTML +
        pageHead("COUNTRY", c.name, c.nameEn, [["城市", c.cityCount + " 个"]], "") +
        '<section class="group-section">' + sectionHead("01", "城市", "CITIES A–Z") +
          alphaBar(c.cities) + groupsHTML(c.cities, function (x, n) {
            return placeRow(x, n, "#/city/" + x.key, "", x.date || "", "", "");
          }) + "</section>";
    }
    var m = modes.china;
    var keys = m === "region" ? REGIONS : TYPES;
    var field = m === "region" ? "region" : "type";
    var groups = keys.concat("其他").map(function (label) {
      return { label: label, items: c.provinces.filter(function (p) { return p[field] === label; }) };
    });
    var rowFn = function (p, n) {
      return placeRow(p, n, "#/province/" + c.id + "/" + p.id, "", p.type, "", "")
        .replace('class="place-row"', 'class="place-row place-row--province"');
    };
    return crumbHTML +
      pageHead("COUNTRY", c.name, c.nameEn, [["省级行政区", c.provinces.length + " 个"], ["城市", c.cityCount + " 个"]], "") +
      '<section class="group-section">' +
        '<div class="section-head"><h2 class="section-head__title">省级行政区</h2>' +
          modeSwitch("china", [["type", "行政类别"], ["region", "地理分区"]], m) + "</div>" +
        labelledGroupsHTML(groups, rowFn) + "</section>";
  }

  /* ---------- 省份页 ---------- */
  function provinceHTML(p) {
    var c = p.country;
    return crumb([{ label: "首页", href: "#/" }, { label: c.name, href: "#/country/" + c.id }, { label: p.name, href: "" }]) +
      pageHead("PROVINCE", p.name, p.type, [["所属", c.name], ["城市", p.cities.length + " 个"]], "") +
      '<section class="group-section">' + sectionHead("01", "城市", pad(p.cities.length) + " CITIES") +
        '<div class="city-list">' + p.cities.map(function (x, i) {
          return placeRow(x, i + 1, "#/city/" + x.key, "", x.date || "", "", "");
        }).join("") + "</div>" +
        '<div class="back-line"><a href="#/country/' + esc(c.id) + '">← 返回 ' + esc(c.name) + "</a></div></section>";
  }

  /* ---------- 城市页 ---------- */
  function cityHTML(x) {
    var c = x.country, p = x.province;
    var trail = [{ label: "首页", href: "#/" }, { label: c.name, href: "#/country/" + c.id }];
    if (p) trail.push({ label: p.name, href: "#/province/" + c.id + "/" + p.id });
    trail.push({ label: x.name, href: "" });
    var siblings = p ? p.cities : c.cityList;
    var idx = siblings.findIndex(function (y) { return y.key === x.key; });
    var prev = idx > 0 ? siblings[idx - 1] : null;
    var next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

    var gallery = x.photos.length ? '<div class="gallery">' + x.photos.map(function (ph, i) {
      return '<figure class="gallery__item reveal" data-shot="' + i + '" tabindex="0">' +
        photoBox(ph.src, ph.alt) +
        (ph.caption ? '<figcaption><span>' + pad(i + 1) + "</span>" + esc(ph.caption) + "</figcaption>" : "") +
        '<span class="gallery__zoom" aria-hidden="true">＋</span></figure>';
    }).join("") + "</div>"
      : '<div class="empty-box">暂无照片</div>';

    var facts = [["所属国家", c.name]].concat(p ? [["省级行政区", p.name]] : [], x.date ? [["时间", x.date]] : [], x.coordinates ? [["坐标", x.coordinates]] : [], [["照片", x.photos.length + " 张"]]);
    return crumb(trail) +
      '<section class="city-hero">' +
        (x.cover ? '<div class="city-hero__media">' + photoBox(x.cover, x.name) + "</div>" : "") +
        '<div class="city-hero__text"><div class="city-hero__label">CITY / 城市 · ' + esc(x.letter || "") + "</div>" +
          '<h1 class="city-hero__title">' + esc(x.name) + "</h1>" +
          '<div class="city-hero__trail">' + esc(x.trail) + "</div>" +
          '<div class="city-hero__tags">' + (x.date ? '<span class="card__tag">' + esc(x.date) + "</span>" : "") +
            x.tags.map(function (t) { return '<span class="card__tag">' + esc(t) + "</span>"; }).join("") + "</div></div>" +
      "</section>" +
      '<section class="city-record"><div class="city-record__label">TRAVEL NOTE / 旅行记录</div>' +
        (x.note || !x.records.length ? '<p class="city-record__note">' + esc(x.note || "还没有写下记录。") + '</p>' : '') +
        x.records.map(function (r) { return '<article class="visit"><small>' + esc(r.date || '') + '</small><h3>' + esc(r.title || '旅行随记') + '</h3><p class="city-record__note">' + esc(r.note || '') + '</p></article>'; }).join('') +
        '<div class="detail__facts">' + facts.map(function (f) {
          return '<div class="detail__fact"><span>' + esc(f[0]) + "</span><b>" + esc(f[1]) + "</b></div>";
        }).join("") + "</div></section>" +
      '<section class="gallery-section">' + sectionHead("01", "影像", "PHOTOGRAPHS / " + pad(x.photos.length) + " FRAMES") + gallery + "</section>" +
      '<nav class="city-nav">' +
        (prev ? '<a href="#/city/' + esc(prev.key) + '"><small>← 上一城市</small><b>' + esc(prev.name) + "</b></a>" : '<span></span>') +
        (next ? '<a href="#/city/' + esc(next.key) + '"><small>下一城市 →</small><b>' + esc(next.name) + "</b></a>" : '<span></span>') +
      "</nav>";
  }

  /* ---------- 搜索 ---------- */
  function searchHTML(q) {
    var k = q.trim().toLowerCase();
    if (!k) return "";
    var hits = [];
    countries.forEach(function (c) {
      if ((c.name + c.nameEn).toLowerCase().indexOf(k) !== -1)
        hits.push({ name: c.name, sub: "国家 · " + c.nameEn, href: "#/country/" + c.id, kind: "国家" });
      // 搜索始终停留在当前国家目录，不展开下一级地点。
    });
    hits = hits.slice(0, 30);
    return '<div class="search-results"><div class="result-line">SEARCH / "' + esc(q) + '" · ' + pad(hits.length) + " RESULTS</div>" +
      (hits.length ? hits.map(function (h, i) {
        return '<a class="place-row" href="' + esc(h.href) + '"><span class="place-row__idx">' + pad(i + 1) +
          '</span><span class="place-row__name">' + esc(h.name) + '</span><span class="place-row__sub">' + esc(h.sub) +
          '</span><span class="place-row__kind">' + esc(h.kind) + '</span><span class="place-row__count"></span>' +
          '<span class="place-row__arrow" aria-hidden="true">↗</span></a>';
      }).join("") : '<p class="empty">没有匹配的地点。</p>') + "</div>";
  }

  /* ---------- 路由 ---------- */
  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (!parts.length || parts[0] === "home") return { type: "home" };
    if (parts[0] === "countries") return { type: "countries" };
    if (parts[0] === "country") return { type: "country", id: parts[1] };
    if (parts[0] === "province") return { type: "province", id: parts[1] + "/" + parts[2] };
    if (parts[0] === "city") return { type: "city", key: parts.slice(1).join("/") };
    return { type: "home" };
  }
  function goTop() {
    var root = document.documentElement;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = "";
  }
  function render(keepScroll) {
    var r = parseHash(), html, title = SITE.title || "漫游档案";
    if (r.type === "country" && countryById[r.id]) {
      var c = countryById[r.id]; html = countryHTML(c); title = c.name;
    } else if (r.type === "province" && provinceById[r.id]) {
      var p = provinceById[r.id]; html = provinceHTML(p); title = p.name;
    } else if (r.type === "city" && cityByKey[r.key]) {
      var x = cityByKey[r.key]; html = cityHTML(x); title = x.name;
    } else if (r.type === "countries") {
      html = countriesHTML(); title = "地点索引";
    } else {
      html = homeHTML();
    }
    if (!$("#lightbox").hidden) closeLightbox();
    $("#app").innerHTML = html;
    document.title = title + " · ATLAS";
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("is-active", a.dataset.nav === (r.type === "home" ? "home" : "countries"));
    });
    observeReveals();
    arrangeFeatured();
    if (keepScroll !== true) goTop();
  }

  /* ---------- 灯箱 ---------- */
  var currentPhotos = [], lightboxIndex = 0, lockedScrollY = 0;
  function openLightbox(i) {
    var r = parseHash();
    var city = r.type === "city" && cityByKey[r.key];
    currentPhotos = city ? city.photos : [];
    if (!currentPhotos.length) return;
    lightboxIndex = i; paintLightbox();
    $("#lightbox").hidden = false;
    lockedScrollY = window.scrollY;
    document.body.style.top = -lockedScrollY + "px";
    document.body.classList.add("is-locked");
  }
  function paintLightbox() {
    var p = currentPhotos[lightboxIndex];
    if (!p) return;
    $("#lightboxImg").src = assetURL(p.src);
    $("#lightboxImg").alt = p.alt;
    $("#lightboxCaption").textContent = p.caption || "";
    $("#lightboxCounter").textContent = pad(lightboxIndex + 1) + " / " + pad(currentPhotos.length);
  }
  function stepLightbox(d) {
    if (!currentPhotos.length) return;
    lightboxIndex = (lightboxIndex + d + currentPhotos.length) % currentPhotos.length;
    paintLightbox();
  }
  function closeLightbox() {
    $("#lightbox").hidden = true;
    if (document.body.classList.contains("is-locked")) {
      document.body.classList.remove("is-locked");
      document.body.style.top = "";
      var root = document.documentElement;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, lockedScrollY);
      root.style.scrollBehavior = "";
    }
  }

  /* ---------- 主题 / 动效 / 事件 ---------- */
  function initTheme() {
    try {
      var saved = localStorage.getItem("atlas-theme");
      if (saved === "dark" || saved === "light") document.documentElement.dataset.theme = saved;
    } catch (e) {}
    $("#themeToggle").addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("atlas-theme", next); } catch (e) {}
    });
  }
  function observeReveals() {
    var items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -5% 0px", threshold: .05 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  }
  function bind() {
    window.addEventListener("hashchange", function () { render(); });
    document.addEventListener("click", function (e) {
      var t = e.target;
      var closeBtn = t.closest("[data-close]");
      if (closeBtn) { closeLightbox(); return; }
      var modeBtn = t.closest("[data-mode]");
      if (modeBtn) {
        var scope = modeBtn.dataset.modeScope, value = modeBtn.dataset.mode;
        if (modes[scope] !== value) {
          modes[scope] = value;
          try { localStorage.setItem("atlas-mode-" + scope, value); } catch (err) {}
          render(true);
        }
        return;
      }
      var action = t.closest("[data-action]");
      if (action && action.dataset.action === "shuffle") {
        $("#featuredGrid").innerHTML = featuredHTML();
        arrangeFeatured();
        return;
      }
      var letter = t.closest("[data-letter]");
      if (letter) {
        var g = $("#group-" + letter.dataset.letter);
        if (g) g.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var shot = t.closest("[data-shot]");
      if (shot) { openLightbox(Number(shot.dataset.shot)); return; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
      if (!$("#lightbox").hidden) {
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement &&
          document.activeElement.matches("[data-shot]")) {
        e.preventDefault(); openLightbox(Number(document.activeElement.dataset.shot));
      }
    });
    document.addEventListener("input", function (e) {
      if (e.target.id !== "searchInput") return;
      var q = e.target.value, res = $("#searchResults"), groups = $("#countryGroups");
      res.innerHTML = searchHTML(q);
      res.hidden = !q.trim();
      groups.hidden = !!q.trim();
    });
    $("#lightboxPrev").addEventListener("click", function () { stepLightbox(-1); });
    $("#lightboxNext").addEventListener("click", function () { stepLightbox(1); });
    window.addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      $("#scrollProgress").style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    }, { passive: true });
    document.addEventListener("error", function (e) {
      var img = e.target;
      if (img && img.tagName === "IMG" && img.parentElement && img.parentElement.classList.contains("photo-box")) {
        img.parentElement.classList.add("is-fallback");
        img.removeAttribute("src");
      }
    }, true);
  }

  $("#footerNote").textContent = SITE.footer || "";
  initTheme();
  bind();
  render();
})();
