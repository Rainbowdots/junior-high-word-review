// 主題題庫：家裡的東西
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_SOFA = "sofa 比較正式，扶手和椅背都完整；couch 比較口語，坐起來鬆軟，適合躺著。";
  var T_FIX = "fix 什麼問題都能修（電腦當機、水管不通）；repair 比較正式，多指實體壞掉要修復。";
  var T_LAMP = "lamp 是燈具本身（檯燈、立燈）；light 是光線，也可以當「輕的」。";
  var T_TUB = "tub 是浴缸或桶子；tube 是管子（也有牙膏管）。拼字只差一個 e，小心。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "stuff",
    title: "家裡的東西",
    groups: [
      { id: "furniture", name: "家具", items: [
        { en: "furniture", zh: "家具" },
        { en: "table", zh: "桌子" },
        { en: "chair", zh: "椅子" },
        { en: "desk", zh: "書桌" },
        { en: "bed", zh: "床" },
        { en: "sofa", zh: "沙發", tip: T_SOFA },
        { en: "bench", zh: "長椅" },
        { en: "lamp", zh: "燈", tip: T_LAMP }
      ]},
      { id: "soft", name: "寢具與布料", items: [
        { en: "couch", zh: "沙發（口語）", tip: T_SOFA },
        { en: "armchair", zh: "扶手椅" },
        { en: "blanket", zh: "毯子" },
        { en: "pillow", zh: "枕頭" },
        { en: "sheet", zh: "床單（一張紙）" },
        { en: "curtain", zh: "窗簾" },
        { en: "carpet", zh: "地毯" }
      ]},
      { id: "storage", name: "收納與針線", items: [
        { en: "closet", zh: "衣櫥" },
        { en: "drawer", zh: "抽屜" },
        { en: "dresser", zh: "梳妝台" },
        { en: "bookcase", zh: "書櫃" },
        { en: "shelf", zh: "架子" },
        { en: "hanger", zh: "衣架" },
        { en: "basket", zh: "籃子" },
        { en: "needle", zh: "針" }
      ]},
      { id: "kitchen", name: "廚房電器", items: [
        { en: "refrigerator", zh: "冰箱" },
        { en: "freezer", zh: "冷凍庫" },
        { en: "microwave", zh: "微波爐" },
        { en: "oven", zh: "烤箱" },
        { en: "stove", zh: "爐子" },
        { en: "wok", zh: "炒菜鍋" }
      ]},
      { id: "pots", name: "鍋具與水槽", items: [
        { en: "pot", zh: "鍋子（罐、壺）" },
        { en: "teapot", zh: "茶壺" },
        { en: "pan", zh: "平底鍋" },
        { en: "sink", zh: "水槽（v. 下沉）" },
        { en: "faucet", zh: "水龍頭" },
        { en: "bucket", zh: "水桶" },
        { en: "tube", zh: "管子", tip: T_TUB }
      ]},
      { id: "bath", name: "浴室", items: [
        { en: "bath", zh: "洗澡" },
        { en: "toilet", zh: "馬桶（廁所）" },
        { en: "tub", zh: "浴缸（桶）", tip: T_TUB },
        { en: "toothbrush", zh: "牙刷" },
        { en: "mirror", zh: "鏡子" }
      ]},
      { id: "media", name: "3C 與影音", items: [
        { en: "computer", zh: "電腦" },
        { en: "printer", zh: "印表機" },
        { en: "telephone", zh: "電話" },
        { en: "television", zh: "電視" },
        { en: "radio", zh: "收音機" },
        { en: "camera", zh: "照相機" },
        { en: "video", zh: "錄影帶" },
        { en: "tape", zh: "錄音帶" }
      ]},
      { id: "appliance", name: "家電", items: [
        { en: "machine", zh: "機器" },
        { en: "fan", zh: "扇子（擁護者）" },
        { en: "heater", zh: "暖氣機" },
        { en: "air conditioner", zh: "冷氣機" },
        { en: "dryer", zh: "烘乾機（吹風機）" },
        { en: "speaker", zh: "喇叭（演講者）" }
      ]}
    ]
  });
})();
