// 主題題庫：外表與心情
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_THIN = "thin 就是瘦，中性；skinny 瘦過頭，有點負面；slim 瘦得好看；slender 是細長優雅，手指、脖子也能用。";
  var T_CUTE = "lovely 是討人喜歡、美好；cute 是嬌小可愛的那種可愛，像嬰兒和小動物。";
  var T_MAD = "mad 字表是瘋狂的，但口語很常拿來說生氣，意思接近 angry；crazy 比較口語，瘋狂、荒唐都能用。";
  var T_ED = "-ed 說人的感受（I am bored.）；-ing 說讓人有這種感受的事物（The movie is boring.）。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "appearance",
    title: "外表與心情",
    groups: [
      { id: "shape", name: "胖瘦高矮", items: [
        { en: "fat", zh: "胖的" },
        { en: "chubby", zh: "圓胖的" },
        { en: "overweight", zh: "過重的" },
        { en: "heavy", zh: "重的" },
        { en: "thin", zh: "瘦的", tip: T_THIN },
        { en: "skinny", zh: "很瘦的", tip: T_THIN },
        { en: "slim", zh: "苗條的", tip: T_THIN },
        { en: "slender", zh: "苗條的（細長）", tip: T_THIN },
        { en: "tall", zh: "高的" },
        { en: "short", zh: "矮的" }
      ]},
      { id: "looks", name: "外表與氣質", items: [
        { en: "beautiful", zh: "美麗的" },
        { en: "pretty", zh: "漂亮的（非常）" },
        { en: "lovely", zh: "可愛的", tip: T_CUTE },
        { en: "cute", zh: "可愛的（嬌小）", tip: T_CUTE },
        { en: "handsome", zh: "英俊的" },
        { en: "nice-looking", zh: "好看的" },
        { en: "cool", zh: "酷的" },
        { en: "ugly", zh: "醜的" }
      ]},
      { id: "body", name: "年齡與身體狀況", items: [
        { en: "old", zh: "老的" },
        { en: "young", zh: "年輕的" },
        { en: "blind", zh: "瞎的" },
        { en: "deaf", zh: "聾的" },
        { en: "dumb", zh: "啞的" }
      ]},
      { id: "mood", name: "開心、難過與生氣", items: [
        { en: "happy", zh: "快樂的" },
        { en: "unhappy", zh: "不快樂的" },
        { en: "sad", zh: "悲傷的" },
        { en: "lonely", zh: "寂寞的" },
        { en: "angry", zh: "生氣的", tip: T_MAD },
        { en: "mad", zh: "瘋狂的", tip: T_MAD },
        { en: "crazy", zh: "瘋狂的（口語）", tip: T_MAD }
      ]},
      { id: "feel", name: "緊張、興奮與無聊", items: [
        { en: "excited", zh: "感到興奮的", tip: T_ED },
        { en: "exciting", zh: "令人興奮的", tip: T_ED },
        { en: "bored", zh: "感到厭煩的", tip: T_ED },
        { en: "boring", zh: "無聊的", tip: T_ED },
        { en: "interested", zh: "感興趣的", tip: T_ED },
        { en: "nervous", zh: "緊張的" },
        { en: "scared", zh: "害怕的" }
      ]}
    ]
  });
})();
