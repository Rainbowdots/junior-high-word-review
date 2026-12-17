// 主題題庫：食材與下廚
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_BUTTER = "butter 是固體的奶油，抹麵包用；cream 是液態的鮮奶油，倒進咖啡或打發做蛋糕。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "food",
    title: "食材與下廚",
    groups: [
      { id: "tropical", name: "熱帶水果", items: [
        { en: "banana", zh: "香蕉" },
        { en: "guava", zh: "番石榴" },
        { en: "papaya", zh: "木瓜" },
        { en: "mango", zh: "芒果" },
        { en: "pineapple", zh: "鳳梨" },
        { en: "watermelon", zh: "西瓜" }
      ]},
      { id: "fruit", name: "柑橘與其他水果", items: [
        { en: "fruit", zh: "水果" },
        { en: "orange", zh: "柳橙" },
        { en: "tangerine", zh: "橘子" },
        { en: "lemon", zh: "檸檬" },
        { en: "apple", zh: "蘋果" },
        { en: "pear", zh: "梨子" },
        { en: "peach", zh: "桃子" },
        { en: "grape", zh: "葡萄" },
        { en: "strawberry", zh: "草莓" }
      ]},
      { id: "veg", name: "蔬菜", items: [
        { en: "vegetable", zh: "蔬菜" },
        { en: "cabbage", zh: "高麗菜" },
        { en: "lettuce", zh: "生菜" },
        { en: "carrot", zh: "紅蘿蔔" },
        { en: "onion", zh: "洋蔥" },
        { en: "potato", zh: "馬鈴薯" },
        { en: "tomato", zh: "番茄" },
        { en: "corn", zh: "玉米" },
        { en: "pumpkin", zh: "南瓜" },
        { en: "bean", zh: "豆" }
      ]},
      { id: "meat", name: "肉與海鮮", items: [
        { en: "meat", zh: "肉" },
        { en: "beef", zh: "牛肉" },
        { en: "pork", zh: "豬肉" },
        { en: "chicken", zh: "雞肉" },
        { en: "ham", zh: "火腿" },
        { en: "steak", zh: "牛排" },
        { en: "seafood", zh: "海鮮" },
        { en: "fish", zh: "魚" },
        { en: "shrimp", zh: "蝦子" }
      ]},
      { id: "staple", name: "米麵與豆製品", items: [
        { en: "rice", zh: "米飯" },
        { en: "noodle", zh: "麵條" },
        { en: "spaghetti", zh: "義大利麵" },
        { en: "dumpling", zh: "水餃" },
        { en: "tofu", zh: "豆腐" }
      ]},
      { id: "bakery", name: "麵包與穀類", items: [
        { en: "bread", zh: "麵包" },
        { en: "bun", zh: "小圓麵包" },
        { en: "toast", zh: "吐司" },
        { en: "flour", zh: "麵粉" },
        { en: "cereal", zh: "穀片" }
      ]},
      { id: "dairy", name: "蛋奶與抹醬", items: [
        { en: "egg", zh: "蛋" },
        { en: "milk", zh: "牛奶" },
        { en: "cheese", zh: "乳酪" },
        { en: "cream", zh: "鮮奶油", tip: T_BUTTER },
        { en: "butter", zh: "奶油", tip: T_BUTTER },
        { en: "jam", zh: "果醬（塞車）" }
      ]},
      { id: "taste", name: "調味與味道", items: [
        { en: "salt", zh: "鹽" },
        { en: "pepper", zh: "胡椒（甜椒）" },
        { en: "vinegar", zh: "醋" },
        { en: "soy-sauce", zh: "醬油" },
        { en: "oil", zh: "油" },
        { en: "sweet", zh: "甜的" },
        { en: "sour", zh: "酸的" },
        { en: "bitter", zh: "苦的" },
        { en: "hot", zh: "辣的" }
      ]},
      { id: "cooking", name: "食物與下廚", items: [
        { en: "food", zh: "食物" },
        { en: "bake", zh: "烘烤" },
        { en: "boil", zh: "煮沸" },
        { en: "burn", zh: "燃燒" },
        { en: "slice", zh: "切片" },
        { en: "spread", zh: "塗抹（散布）" }
      ]}
    ]
  });
})();
