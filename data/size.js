// 主題題庫：尺寸與度量
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_BIG = "big 口語，什麼大都能用；large 正式，多用在尺寸、數量（a large size）。";
  var T_SMALL = "little 常帶著年紀小、可愛的感覺（a little girl）；small 只說尺寸小，中性。";
  var T_PACK = "pack 是一包、一盒的量詞，也能當「打包」；package 是寄送的包裹。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "size",
    title: "尺寸與度量",
    groups: [
      { id: "size1", name: "大小", items: [
        { en: "big", zh: "大的", tip: T_BIG },
        { en: "large", zh: "大的（正式）", tip: T_BIG },
        { en: "little", zh: "小的", tip: T_SMALL },
        { en: "small", zh: "小的（尺寸）", tip: T_SMALL },
        { en: "tiny", zh: "極小的" },
        { en: "medium", zh: "中號的" },
        { en: "size", zh: "尺寸" }
      ]},
      { id: "size2", name: "長短寬窄與直線", items: [
        { en: "long", zh: "長的" },
        { en: "short", zh: "短的" },
        { en: "wide", zh: "寬的" },
        { en: "narrow", zh: "窄的" },
        { en: "straight", zh: "直的" },
        { en: "line", zh: "線條（隊伍）" }
      ]},
      { id: "size3", name: "高低遠近", items: [
        { en: "high", zh: "高的" },
        { en: "low", zh: "低的" },
        { en: "height", zh: "高度" },
        { en: "deep", zh: "深的" },
        { en: "far", zh: "遠的" },
        { en: "distant", zh: "遙遠的" },
        { en: "distance", zh: "距離" }
      ]},
      { id: "size4", name: "長度單位", items: [
        { en: "centimeter", zh: "公分" },
        { en: "kilometer", zh: "公里" },
        { en: "meter", zh: "公尺" },
        { en: "inch", zh: "英吋" },
        { en: "mile", zh: "英里" }
      ]},
      { id: "size5", name: "形狀", items: [
        { en: "shape", zh: "形狀" },
        { en: "circle", zh: "圓圈" },
        { en: "round", zh: "圓形的" },
        { en: "square", zh: "正方形的" },
        { en: "rectangle", zh: "長方形" },
        { en: "triangle", zh: "三角形" },
        { en: "angle", zh: "角度" },
        { en: "dot", zh: "點" }
      ]},
      { id: "size6", name: "重量與容量", items: [
        { en: "weight", zh: "重量" },
        { en: "gram", zh: "公克" },
        { en: "kilogram", zh: "公斤" },
        { en: "pound", zh: "磅" },
        { en: "liter", zh: "公升" },
        { en: "measure", zh: "測量" }
      ]},
      { id: "size7", name: "一包一打", items: [
        { en: "dozen", zh: "一打" },
        { en: "pair", zh: "一雙" },
        { en: "piece", zh: "一片" },
        { en: "pack", zh: "一包", tip: T_PACK },
        { en: "package", zh: "包裹", tip: T_PACK },
        { en: "loaf", zh: "一條麵包" }
      ]},
      { id: "size8", name: "加減與數量", items: [
        { en: "number", zh: "號碼" },
        { en: "total", zh: "總計" },
        { en: "amount", zh: "數量" },
        { en: "plus", zh: "加" },
        { en: "minus", zh: "減" },
        { en: "maximum", zh: "最大的" },
        { en: "extra", zh: "額外的" }
      ]},
      { id: "size9", name: "百千萬與第幾", items: [
        { en: "hundred", zh: "百" },
        { en: "thousand", zh: "千" },
        { en: "million", zh: "百萬" },
        { en: "first", zh: "第一" },
        { en: "second", zh: "第二" },
        { en: "third", zh: "第三" }
      ]}
    ]
  });
})();
