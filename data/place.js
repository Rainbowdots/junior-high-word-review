// 主題題庫：地點與場所
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_MID = "middle 是正中間的位置；central 是一個區域的核心（central station）。";
  var T_STORE = "store 是美式用法，shop 是英式用法；shop 也常指專賣的小店。";
  var T_BUF = "buffet 是自己夾菜、吃到飽的方式；cafeteria 是學校、公司裡排隊取餐的餐廳。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "place",
    title: "地點與場所",
    groups: [
      { id: "place1", name: "地方與道路", items: [
        { en: "here", zh: "這裡" },
        { en: "there", zh: "那裡" },
        { en: "place", zh: "地方" },
        { en: "area", zh: "地區" },
        { en: "position", zh: "位置（職位）" },
        { en: "road", zh: "道路" },
        { en: "street", zh: "街道" }
      ]},
      { id: "place2", name: "前後左右", items: [
        { en: "back", zh: "在…後面（背部）" },
        { en: "front", zh: "前面" },
        { en: "left", zh: "左邊" },
        { en: "right", zh: "右邊（對的）" },
        { en: "middle", zh: "中間", tip: T_MID },
        { en: "central", zh: "中央的", tip: T_MID },
        { en: "top", zh: "頂端" }
      ]},
      { id: "place3", name: "東南西北", items: [
        { en: "east", zh: "東方" },
        { en: "west", zh: "西方" },
        { en: "south", zh: "南方" },
        { en: "north", zh: "北方" },
        { en: "forward", zh: "向前" },
        { en: "backward", zh: "向後" }
      ]},
      { id: "place4", name: "城市、鄉下與國際", items: [
        { en: "city", zh: "城市" },
        { en: "town", zh: "城鎮" },
        { en: "village", zh: "村莊" },
        { en: "country", zh: "鄉村（國家）" },
        { en: "downtown", zh: "市中心" },
        { en: "local", zh: "當地的" },
        { en: "international", zh: "國際的" }
      ]},
      { id: "place5", name: "商店", items: [
        { en: "store", zh: "商店（美）", tip: T_STORE },
        { en: "shop", zh: "商店（英）", tip: T_STORE },
        { en: "bookstore", zh: "書店" },
        { en: "bakery", zh: "麵包店" },
        { en: "market", zh: "市場" }
      ]},
      { id: "place6", name: "逛街與辦事", items: [
        { en: "supermarket", zh: "超級市場" },
        { en: "convenience store", zh: "便利商店" },
        { en: "department store", zh: "百貨公司" },
        { en: "mall", zh: "購物中心" },
        { en: "post office", zh: "郵局" },
        { en: "bank", zh: "銀行" }
      ]},
      { id: "place7", name: "餐廳、飯店與洗手間", items: [
        { en: "restaurant", zh: "餐館" },
        { en: "buffet", zh: "自助餐", tip: T_BUF },
        { en: "cafeteria", zh: "自助餐廳", tip: T_BUF },
        { en: "hotel", zh: "飯店" },
        { en: "restroom", zh: "洗手間" },
        { en: "men's room", zh: "男廁" },
        { en: "women's room", zh: "女廁" }
      ]},
      { id: "place8", name: "工作與看病", items: [
        { en: "office", zh: "辦公室" },
        { en: "factory", zh: "工廠" },
        { en: "farm", zh: "農田" },
        { en: "hospital", zh: "醫院" },
        { en: "drugstore", zh: "藥局" }
      ]},
      { id: "place9", name: "假日的去處", items: [
        { en: "park", zh: "公園（v. 停車）" },
        { en: "zoo", zh: "動物園" },
        { en: "museum", zh: "博物館" },
        { en: "theater", zh: "戲院" },
        { en: "temple", zh: "寺廟" },
        { en: "church", zh: "教堂" },
        { en: "pool", zh: "游泳池" }
      ]}
    ]
  });
})();
