// 主題題庫：用餐與飲料
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_DINNER = "dinner 是一天裡最主要的晚餐，通常比較正式；supper 是比較簡單、隨意的晚餐，現在比較少用。";
  var T_SNACK = "snack 是正餐之間吃的小東西，不一定甜；dessert 是正餐吃完最後上的甜點。";
  var T_SUGAR = "sugar 是調味用的糖，粉狀或方塊；candy 是做好的糖果，直接含著吃。";
  var T_SODA = "soda 是有氣泡的汽水；soft drink 是不含酒精的飲料總稱，汽水、果汁都算。";
  var T_CUP = "cup 有把手，裝茶、咖啡這種熱飲；glass 是透明玻璃杯，裝水、果汁、冷飲。";
  var T_YUM = "delicious 是正式一點的「美味」，什麼場合都能用；yummy 是口語，小孩子和朋友之間常說。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "meal",
    title: "用餐與飲料",
    groups: [
      { id: "meals", name: "餐與點心", items: [
        { en: "breakfast", zh: "早餐" },
        { en: "brunch", zh: "早午餐" },
        { en: "lunch", zh: "午餐" },
        { en: "dinner", zh: "晚餐", tip: T_DINNER },
        { en: "supper", zh: "晚餐（簡便）", tip: T_DINNER },
        { en: "meal", zh: "一餐" },
        { en: "snack", zh: "點心", tip: T_SNACK },
        { en: "dessert", zh: "甜點", tip: T_SNACK }
      ]},
      { id: "western", name: "西式餐點", items: [
        { en: "hamburger", zh: "漢堡" },
        { en: "hot dog", zh: "熱狗" },
        { en: "sandwich", zh: "三明治" },
        { en: "pizza", zh: "披薩" },
        { en: "fries", zh: "炸薯條" },
        { en: "salad", zh: "沙拉" },
        { en: "soup", zh: "湯" },
        { en: "pie", zh: "派" },
        { en: "ketchup", zh: "番茄醬" }
      ]},
      { id: "sweets", name: "甜食與零嘴", items: [
        { en: "sugar", zh: "糖", tip: T_SUGAR },
        { en: "candy", zh: "糖果", tip: T_SUGAR },
        { en: "cake", zh: "蛋糕" },
        { en: "cookie", zh: "餅乾" },
        { en: "doughnut", zh: "甜甜圈" },
        { en: "chocolate", zh: "巧克力" },
        { en: "ice cream", zh: "冰淇淋" },
        { en: "popcorn", zh: "爆米花" },
        { en: "nut", zh: "堅果" }
      ]},
      { id: "drinks", name: "飲料與冰", items: [
        { en: "water", zh: "水" },
        { en: "tea", zh: "茶" },
        { en: "coffee", zh: "咖啡" },
        { en: "juice", zh: "果汁" },
        { en: "cola", zh: "可樂" },
        { en: "soda", zh: "汽水", tip: T_SODA },
        { en: "soft drink", zh: "無酒精飲料", tip: T_SODA },
        { en: "beer", zh: "啤酒" },
        { en: "ice", zh: "冰" },
        { en: "liquid", zh: "液體" }
      ]},
      { id: "tableware", name: "碗盤與筷叉", items: [
        { en: "bowl", zh: "碗" },
        { en: "plate", zh: "盤子" },
        { en: "saucer", zh: "茶碟" },
        { en: "chopsticks", zh: "筷子" },
        { en: "fork", zh: "叉子" },
        { en: "knife", zh: "刀子" },
        { en: "spoon", zh: "湯匙" }
      ]},
      { id: "vessels", name: "杯瓶、吸管與餐巾", items: [
        { en: "cup", zh: "茶杯", tip: T_CUP },
        { en: "glass", zh: "玻璃杯", tip: T_CUP },
        { en: "bottle", zh: "瓶子" },
        { en: "straw", zh: "吸管（稻草）" },
        { en: "napkin", zh: "餐巾紙" }
      ]},
      { id: "eating", name: "吃喝與飽餓", items: [
        { en: "eat", zh: "吃" },
        { en: "drink", zh: "喝" },
        { en: "hungry", zh: "飢餓的" },
        { en: "thirsty", zh: "口渴的" },
        { en: "full", zh: "飽的（滿的）" }
      ]},
      { id: "ordering", name: "點餐與好吃", items: [
        { en: "menu", zh: "菜單" },
        { en: "order", zh: "點餐（秩序）" },
        { en: "dish", zh: "菜餚" },
        { en: "diet", zh: "飲食（節食）" },
        { en: "delicious", zh: "美味的", tip: T_YUM },
        { en: "yummy", zh: "好吃的", tip: T_YUM }
      ]}
    ]
  });
})();
