// 主題題庫：衣物與配件
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_SHIRT = "blouse 是女生穿的襯衫，通常比較柔軟、合身；shirt 男女都能穿。";
  var T_PANTS = "pants 是美式用法，trousers 是英式用法；英式的 pants 指內褲。";
  var T_HAT = "hat 有一圈帽沿；cap 只有前面的帽舌（像棒球帽）。";
  var T_PURSE = "wallet 是放鈔票、卡片的皮夾；purse 美式指女生的手提包，英式指零錢包。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "clothes",
    title: "衣物與配件",
    groups: [
      { id: "clothes1", name: "上衣", items: [
        { en: "shirt", zh: "襯衫", tip: T_SHIRT },
        { en: "blouse", zh: "襯衫（女用）", tip: T_SHIRT },
        { en: "T-shirt", zh: "T 恤" },
        { en: "sweater", zh: "毛衣" },
        { en: "vest", zh: "背心" },
        { en: "uniform", zh: "制服" }
      ]},
      { id: "clothes2", name: "外套與雨具", items: [
        { en: "coat", zh: "大衣" },
        { en: "raincoat", zh: "雨衣" },
        { en: "jacket", zh: "夾克" },
        { en: "umbrella", zh: "雨傘" },
        { en: "scarf", zh: "圍巾" },
        { en: "glove", zh: "手套" }
      ]},
      { id: "clothes3", name: "褲子與裙子", items: [
        { en: "pants", zh: "長褲（美）", tip: T_PANTS },
        { en: "trousers", zh: "長褲（英）", tip: T_PANTS },
        { en: "shorts", zh: "短褲" },
        { en: "jeans", zh: "牛仔褲" },
        { en: "skirt", zh: "裙子" },
        { en: "dress", zh: "洋裝" }
      ]},
      { id: "clothes4", name: "鞋襪與貼身衣物", items: [
        { en: "shoes", zh: "鞋子" },
        { en: "sneakers", zh: "運動鞋" },
        { en: "slippers", zh: "拖鞋" },
        { en: "socks", zh: "襪子" },
        { en: "pajamas", zh: "睡衣" },
        { en: "underwear", zh: "內衣" },
        { en: "swimsuit", zh: "泳衣" }
      ]},
      { id: "clothes5", name: "頭上與臉上", items: [
        { en: "hat", zh: "帽子", tip: T_HAT },
        { en: "cap", zh: "帽子（無邊）", tip: T_HAT },
        { en: "mask", zh: "口罩（面具）" },
        { en: "comb", zh: "梳子" },
        { en: "glasses", zh: "眼鏡" },
        { en: "contact lens", zh: "隱形眼鏡" }
      ]},
      { id: "clothes6", name: "首飾與材料", items: [
        { en: "ring", zh: "戒指" },
        { en: "necklace", zh: "項鍊" },
        { en: "earrings", zh: "耳環" },
        { en: "diamond", zh: "鑽石" },
        { en: "gold", zh: "黃金" },
        { en: "silver", zh: "銀" },
        { en: "cotton", zh: "棉花" },
        { en: "iron", zh: "鐵（熨斗）" }
      ]},
      { id: "clothes7", name: "隨身的東西", items: [
        { en: "bag", zh: "袋子" },
        { en: "purse", zh: "錢包（女用）", tip: T_PURSE },
        { en: "wallet", zh: "皮夾", tip: T_PURSE },
        { en: "handkerchief", zh: "手帕" },
        { en: "belt", zh: "皮帶" }
      ]},
      { id: "clothes8", name: "穿著與衣服細節", items: [
        { en: "wear", zh: "穿" },
        { en: "clothes", zh: "衣服" },
        { en: "suit", zh: "西裝（v. 適合）" },
        { en: "tie", zh: "領帶（v. 綁）" },
        { en: "button", zh: "鈕扣（按鈕）" },
        { en: "pocket", zh: "口袋" }
      ]}
    ]
  });
})();
