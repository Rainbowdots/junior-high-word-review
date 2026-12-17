// 主題題庫：運動與嗜好
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_SOC = "美國說 soccer 才是我們講的足球；football 在美國指美式足球，在英國反而是足球。";
  var T_SKATE = "skate 是溜冰，冰刀或輪鞋都算；roller skate 特指有輪子的那種。";
  var T_EX = "exercise 是為了身體健康做的運動（跑步、伸展）；sports 指有規則、會比賽的運動項目。";
  var T_FILM = "movie 是美式說法，film 是英式；film 另外也指底片。";
  var T_TRIP = "trip 是一趟短程的來回（校外教學、出差）；travel 是旅行這件事本身，當動詞用得多。";
  var T_DRAW = "draw 是用筆畫線條（鉛筆、蠟筆）；paint 是用顏料塗（水彩、油畫）。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "sports",
    title: "運動與嗜好",
    groups: [
      { id: "teamball", name: "球類（團隊）", items: [
        { en: "baseball", zh: "棒球" },
        { en: "basketball", zh: "籃球" },
        { en: "volleyball", zh: "排球" },
        { en: "softball", zh: "壘球" },
        { en: "football", zh: "美式足球", tip: T_SOC },
        { en: "soccer", zh: "足球", tip: T_SOC },
        { en: "dodge ball", zh: "躲避球" }
      ]},
      { id: "racket", name: "球類與球具", items: [
        { en: "tennis", zh: "網球" },
        { en: "table tennis", zh: "桌球" },
        { en: "badminton", zh: "羽毛球" },
        { en: "bowling", zh: "保齡球" },
        { en: "golf", zh: "高爾夫球" },
        { en: "frisbee", zh: "飛盤" },
        { en: "ball", zh: "球（舞會）" }
      ]},
      { id: "move", name: "動起來", items: [
        { en: "swim", zh: "游泳" },
        { en: "surf", zh: "衝浪" },
        { en: "ski", zh: "滑雪" },
        { en: "skate", zh: "溜冰", tip: T_SKATE },
        { en: "roller skate", zh: "直排輪", tip: T_SKATE },
        { en: "climb", zh: "爬" },
        { en: "hike", zh: "徒步旅行" },
        { en: "jog", zh: "慢跑" }
      ]},
      { id: "compete", name: "比賽與輸贏", items: [
        { en: "sports", zh: "運動（球類比賽）", tip: T_EX },
        { en: "exercise", zh: "運動（鍛鍊身體）", tip: T_EX },
        { en: "run", zh: "跑" },
        { en: "race", zh: "賽跑" },
        { en: "game", zh: "比賽（遊戲）" },
        { en: "team", zh: "團隊" },
        { en: "win", zh: "贏" },
        { en: "winner", zh: "贏家" },
        { en: "lose", zh: "輸（遺失）" },
        { en: "loser", zh: "輸家" }
      ]},
      { id: "instr", name: "樂器", items: [
        { en: "piano", zh: "鋼琴" },
        { en: "violin", zh: "小提琴" },
        { en: "guitar", zh: "吉他" },
        { en: "drum", zh: "鼓" },
        { en: "flute", zh: "長笛" },
        { en: "trumpet", zh: "小喇叭" },
        { en: "instrument", zh: "樂器（儀器）" },
        { en: "band", zh: "樂團" }
      ]},
      { id: "perform", name: "音樂與表演", items: [
        { en: "music", zh: "音樂" },
        { en: "song", zh: "歌曲" },
        { en: "sing", zh: "唱歌" },
        { en: "dance", zh: "跳舞" },
        { en: "jazz", zh: "爵士樂" },
        { en: "pop music", zh: "流行音樂" },
        { en: "drama", zh: "戲劇" }
      ]},
      { id: "watch", name: "看的與讀的", items: [
        { en: "movie", zh: "電影（美）", tip: T_FILM },
        { en: "film", zh: "電影（英）", tip: T_FILM },
        { en: "cartoon", zh: "卡通" },
        { en: "comic", zh: "連環漫畫" },
        { en: "novel", zh: "小說" },
        { en: "puzzle", zh: "拼圖（謎題）" }
      ]},
      { id: "outdoor", name: "戶外", items: [
        { en: "camp", zh: "露營" },
        { en: "tent", zh: "帳篷" },
        { en: "picnic", zh: "野餐" },
        { en: "barbecue", zh: "烤肉" },
        { en: "kite", zh: "風箏" },
        { en: "travel", zh: "旅行", tip: T_TRIP },
        { en: "trip", zh: "短程旅行", tip: T_TRIP }
      ]},
      { id: "indoor", name: "在家玩與收集", items: [
        { en: "hobby", zh: "嗜好" },
        { en: "play", zh: "玩" },
        { en: "toy", zh: "玩具" },
        { en: "doll", zh: "洋娃娃" },
        { en: "card", zh: "卡片" },
        { en: "stamp", zh: "郵票" },
        { en: "chess", zh: "西洋棋" },
        { en: "draw", zh: "畫", tip: T_DRAW },
        { en: "paint", zh: "繪畫", tip: T_DRAW }
      ]}
    ]
  });
})();
