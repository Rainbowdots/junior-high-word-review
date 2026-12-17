// 主題題庫：個性與為人
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_GOOD = "good 最廣，什麼都能說好；nice 說人和善、事物讓人舒服；kind 是親切、肯幫忙。";
  var T_SMART = "intelligent 最正式，指腦袋好；smart 口語，也指反應快；clever 靠機智、點子多。";
  var T_STUPID = "stupid 最直接也最重；foolish 指做事沒腦、愚蠢；silly 比較輕鬆，傻氣、有點好笑。";
  var T_RUDE = "impolite 只是不合禮數；rude 是真的冒犯人，語氣比較重。";
  var T_WORK = "diligent 指一貫勤勉的個性，比較正式；hard-working 是口語，說人很努力工作。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "character",
    title: "個性與為人",
    groups: [
      { id: "nice", name: "好人與壞人", items: [
        { en: "good", zh: "好的", tip: T_GOOD },
        { en: "nice", zh: "好的（和善）", tip: T_GOOD },
        { en: "kind", zh: "親切的（種類）", tip: T_GOOD },
        { en: "friendly", zh: "友善的" },
        { en: "gentle", zh: "溫和的" },
        { en: "bad", zh: "壞的" },
        { en: "evil", zh: "邪惡的" },
        { en: "cruel", zh: "殘忍的" }
      ]},
      { id: "smart", name: "聰明與笨", items: [
        { en: "intelligent", zh: "聰明的", tip: T_SMART },
        { en: "smart", zh: "聰明的（口語）", tip: T_SMART },
        { en: "clever", zh: "聰明的（機靈）", tip: T_SMART },
        { en: "wise", zh: "明智的" },
        { en: "stupid", zh: "笨的", tip: T_STUPID },
        { en: "foolish", zh: "愚蠢的", tip: T_STUPID },
        { en: "silly", zh: "傻的", tip: T_STUPID }
      ]},
      { id: "polite", name: "禮貌與修養", items: [
        { en: "polite", zh: "有禮貌的" },
        { en: "impolite", zh: "不禮貌的", tip: T_RUDE },
        { en: "rude", zh: "無禮的", tip: T_RUDE },
        { en: "considerate", zh: "體貼的" },
        { en: "humble", zh: "謙虛的" },
        { en: "patient", zh: "有耐心的（病人）" }
      ]},
      { id: "honest", name: "誠實與鬼祟", items: [
        { en: "honest", zh: "誠實的" },
        { en: "dishonest", zh: "不誠實的" },
        { en: "sincere", zh: "真誠的" },
        { en: "frank", zh: "坦白的" },
        { en: "sneaky", zh: "鬼鬼祟祟的" }
      ]},
      { id: "generous", name: "大方與小心眼", items: [
        { en: "generous", zh: "慷慨的" },
        { en: "stingy", zh: "小氣的" },
        { en: "greedy", zh: "貪心的" },
        { en: "selfish", zh: "自私的" },
        { en: "jealous", zh: "嫉妒的" }
      ]},
      { id: "diligent", name: "勤勞、懶惰與活力", items: [
        { en: "diligent", zh: "勤勉的", tip: T_WORK },
        { en: "hard-working", zh: "努力工作的", tip: T_WORK },
        { en: "lazy", zh: "懶惰的" },
        { en: "busy", zh: "忙碌的" },
        { en: "active", zh: "活躍的（積極的）" },
        { en: "energetic", zh: "精力充沛的" }
      ]},
      { id: "careful", name: "膽量、細心與好奇", items: [
        { en: "brave", zh: "勇敢的" },
        { en: "shy", zh: "害羞的" },
        { en: "confident", zh: "有信心的" },
        { en: "careful", zh: "仔細的" },
        { en: "careless", zh: "粗心的" },
        { en: "curious", zh: "好奇的" }
      ]},
      { id: "playful", name: "調皮、搞笑與多話", items: [
        { en: "childish", zh: "幼稚的" },
        { en: "childlike", zh: "天真的" },
        { en: "naughty", zh: "頑皮的" },
        { en: "funny", zh: "好笑的" },
        { en: "humorous", zh: "幽默的" },
        { en: "talkative", zh: "愛說話的" }
      ]},
      { id: "status", name: "有錢、有名與驕傲", items: [
        { en: "rich", zh: "有錢的" },
        { en: "poor", zh: "貧困的（可憐的）" },
        { en: "successful", zh: "成功的" },
        { en: "famous", zh: "有名的" },
        { en: "proud", zh: "驕傲的" }
      ]}
    ]
  });
})();
