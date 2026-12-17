// 主題題庫：房子與房間
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_FIX = "fix 什麼問題都能修（電腦當機、水管不通）；repair 比較正式，多指實體壞掉要修復。";
  var T_LAMP = "lamp 是燈具本身（檯燈、立燈）；light 是光線，也可以當「輕的」。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "house",
    title: "房子與房間",
    groups: [
      { id: "living", name: "住處", items: [
        { en: "home", zh: "家" },
        { en: "house", zh: "房屋" },
        { en: "apartment", zh: "公寓" },
        { en: "building", zh: "建築物" },
        { en: "address", zh: "地址（演說）" }
      ]},
      { id: "rooms", name: "房間與空間", items: [
        { en: "room", zh: "房間" },
        { en: "bedroom", zh: "臥室" },
        { en: "bathroom", zh: "浴室" },
        { en: "kitchen", zh: "廚房" },
        { en: "living room", zh: "客廳" },
        { en: "dining room", zh: "飯廳" },
        { en: "hall", zh: "大廳（禮堂）" },
        { en: "garage", zh: "車庫" },
        { en: "basement", zh: "地下室" }
      ]},
      { id: "structure", name: "門窗、樓梯與構造", items: [
        { en: "door", zh: "門" },
        { en: "window", zh: "窗戶" },
        { en: "wall", zh: "牆壁" },
        { en: "floor", zh: "地板" },
        { en: "ceiling", zh: "天花板" },
        { en: "roof", zh: "屋頂" },
        { en: "stairs", zh: "樓梯" },
        { en: "upstairs", zh: "在樓上" },
        { en: "downstairs", zh: "在樓下" }
      ]},
      { id: "outdoor", name: "戶外", items: [
        { en: "gate", zh: "大門" },
        { en: "garden", zh: "花園" },
        { en: "yard", zh: "庭院" },
        { en: "fence", zh: "籬笆" },
        { en: "balcony", zh: "陽台" }
      ]},
      { id: "build", name: "蓋房子與修理", items: [
        { en: "build", zh: "建造" },
        { en: "brick", zh: "磚塊" },
        { en: "design", zh: "設計" },
        { en: "decorate", zh: "裝飾" },
        { en: "fix", zh: "修理", tip: T_FIX },
        { en: "repair", zh: "維修", tip: T_FIX },
        { en: "hammer", zh: "鐵鎚" }
      ]},
      { id: "chores", name: "打掃與家事", items: [
        { en: "clean", zh: "打掃" },
        { en: "wash", zh: "清洗" },
        { en: "sweep", zh: "掃地" },
        { en: "housework", zh: "家事" },
        { en: "soap", zh: "肥皂" },
        { en: "towel", zh: "毛巾" }
      ]},
      { id: "small", name: "照明與小東西", items: [
        { en: "light", zh: "燈光（輕的）", tip: T_LAMP },
        { en: "lamp", zh: "燈", tip: T_LAMP },
        { en: "candle", zh: "蠟燭" },
        { en: "flashlight", zh: "手電筒" },
        { en: "key", zh: "鑰匙" },
        { en: "mat", zh: "墊子" }
      ]}
    ]
  });
})();
