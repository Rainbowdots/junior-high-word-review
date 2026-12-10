// 主題題庫：動物與昆蟲
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_RAT = "mouse 是小老鼠，也是電腦滑鼠；rat 是體型比較大的老鼠，也可以拿來罵人（鼠輩）。";
  var T_INS = "insect 是昆蟲的正式說法（六隻腳）；bug 是口語，泛指各種小蟲。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "animal",
    title: "動物與昆蟲",
    groups: [
      { id: "pets", name: "寵物與家裡", items: [
        { en: "pet", zh: "寵物" },
        { en: "dog", zh: "狗" },
        { en: "puppy", zh: "小狗" },
        { en: "cat", zh: "貓" },
        { en: "kitten", zh: "小貓" },
        { en: "bird", zh: "鳥" },
        { en: "parrot", zh: "鸚鵡" },
        { en: "mouse", zh: "老鼠", tip: T_RAT }
      ]},
      { id: "farm", name: "農場", items: [
        { en: "cow", zh: "母牛" },
        { en: "ox", zh: "公牛" },
        { en: "horse", zh: "馬" },
        { en: "donkey", zh: "驢子" },
        { en: "pig", zh: "豬" },
        { en: "goat", zh: "山羊" },
        { en: "sheep", zh: "綿羊" },
        { en: "lamb", zh: "小羊（羊肉）" },
        { en: "hen", zh: "母雞" }
      ]},
      { id: "birds", name: "鳥類", items: [
        { en: "duck", zh: "鴨" },
        { en: "goose", zh: "鵝" },
        { en: "turkey", zh: "火雞" },
        { en: "swan", zh: "天鵝" },
        { en: "pigeon", zh: "鴿子" },
        { en: "eagle", zh: "老鷹" }
      ]},
      { id: "sea", name: "海裡", items: [
        { en: "dolphin", zh: "海豚" },
        { en: "whale", zh: "鯨魚" },
        { en: "shark", zh: "鯊魚" },
        { en: "crab", zh: "螃蟹" },
        { en: "turtle", zh: "烏龜" }
      ]},
      { id: "wild", name: "野生動物", items: [
        { en: "lion", zh: "獅子" },
        { en: "tiger", zh: "老虎" },
        { en: "bear", zh: "熊" },
        { en: "wolf", zh: "狼" },
        { en: "fox", zh: "狐狸" },
        { en: "deer", zh: "鹿" },
        { en: "elephant", zh: "大象" },
        { en: "monkey", zh: "猴子" },
        { en: "zebra", zh: "斑馬" }
      ]},
      { id: "zoo", name: "動物園與想像", items: [
        { en: "panda", zh: "貓熊" },
        { en: "koala", zh: "無尾熊" },
        { en: "kangaroo", zh: "袋鼠" },
        { en: "hippo", zh: "河馬" },
        { en: "dinosaur", zh: "恐龍" },
        { en: "dragon", zh: "龍" },
        { en: "monster", zh: "怪物" }
      ]},
      { id: "insects", name: "昆蟲", items: [
        { en: "insect", zh: "昆蟲", tip: T_INS },
        { en: "bug", zh: "小蟲", tip: T_INS },
        { en: "ant", zh: "螞蟻" },
        { en: "bee", zh: "蜜蜂" },
        { en: "butterfly", zh: "蝴蝶" },
        { en: "mosquito", zh: "蚊子" },
        { en: "cockroach", zh: "蟑螂" },
        { en: "spider", zh: "蜘蛛" }
      ]},
      { id: "small", name: "小動物", items: [
        { en: "snail", zh: "蝸牛" },
        { en: "worm", zh: "蚯蚓" },
        { en: "frog", zh: "青蛙" },
        { en: "snake", zh: "蛇" },
        { en: "rabbit", zh: "兔子" },
        { en: "bat", zh: "蝙蝠" },
        { en: "rat", zh: "大老鼠", tip: T_RAT }
      ]},
      { id: "parts", name: "動作與身體", items: [
        { en: "animal", zh: "動物" },
        { en: "bite", zh: "咬" },
        { en: "bark", zh: "吠叫（樹皮）" },
        { en: "swallow", zh: "燕子（v. 吞）" },
        { en: "tail", zh: "尾巴" },
        { en: "wing", zh: "翅膀" }
      ]}
    ]
  });
})();
