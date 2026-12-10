// 主題題庫：身體與健康
// 新增主題：複製此檔改內容，再到 index.html 加一行 <script src="data/新檔.js"></script>
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_SICK = "sick 口語常用，美式也能指噁心想吐；ill 較正式、偏書面，英式常用。兩個都是生病。";
  var T_SORE = "sore 多指喉嚨、肌肉這種局部的痠痛（a sore throat）；painful 泛指任何會痛的東西。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "body",
    title: "身體與健康",
    groups: [
      { id: "head", name: "頭與脖子", items: [
        { en: "head", zh: "頭" },
        { en: "hair", zh: "頭髮" },
        { en: "face", zh: "臉孔（v. 面對）" },
        { en: "chin", zh: "下巴" },
        { en: "beard", zh: "鬍鬚" },
        { en: "neck", zh: "脖子" },
        { en: "throat", zh: "喉嚨" }
      ]},
      { id: "senses", name: "五官", items: [
        { en: "eye", zh: "眼睛" },
        { en: "ear", zh: "耳朵" },
        { en: "nose", zh: "鼻子" },
        { en: "mouth", zh: "嘴巴" },
        { en: "lip", zh: "嘴唇" },
        { en: "tongue", zh: "舌頭" },
        { en: "tooth", zh: "牙齒" }
      ]},
      { id: "limbs", name: "手與腳", items: [
        { en: "arm", zh: "手臂（武裝）" },
        { en: "hand", zh: "手" },
        { en: "finger", zh: "手指" },
        { en: "thumb", zh: "大拇指" },
        { en: "wrist", zh: "手腕" },
        { en: "leg", zh: "腿" },
        { en: "knee", zh: "膝蓋" },
        { en: "foot", zh: "腳" },
        { en: "toe", zh: "腳趾" },
        { en: "ankle", zh: "腳踝" }
      ]},
      { id: "trunk", name: "身體其他部位", items: [
        { en: "body", zh: "身體" },
        { en: "shoulder", zh: "肩膀" },
        { en: "hip", zh: "臀部" },
        { en: "waist", zh: "腰" },
        { en: "stomach", zh: "胃" },
        { en: "heart", zh: "心" },
        { en: "bone", zh: "骨頭" },
        { en: "skin", zh: "皮膚" }
      ]},
      { id: "illness", name: "生病", items: [
        { en: "sick", zh: "生病的", tip: T_SICK },
        { en: "ill", zh: "患病的", tip: T_SICK },
        { en: "fever", zh: "發燒" },
        { en: "flu", zh: "流行性感冒" },
        { en: "cough", zh: "咳嗽" },
        { en: "dizzy", zh: "頭暈的" },
        { en: "pale", zh: "蒼白的" },
        { en: "cancer", zh: "癌症" }
      ]},
      { id: "ache", name: "哪裡痛", items: [
        { en: "headache", zh: "頭痛" },
        { en: "stomachache", zh: "胃痛" },
        { en: "toothache", zh: "牙痛" },
        { en: "pain", zh: "疼痛" },
        { en: "painful", zh: "疼痛的", tip: T_SORE },
        { en: "sore", zh: "痠痛的", tip: T_SORE },
        { en: "wound", zh: "傷口" }
      ]},
      { id: "recover", name: "健康與恢復", items: [
        { en: "health", zh: "健康" },
        { en: "healthy", zh: "健康的" },
        { en: "strong", zh: "強壯的" },
        { en: "weak", zh: "弱的" },
        { en: "tired", zh: "疲倦的" },
        { en: "comfortable", zh: "舒適的" },
        { en: "medicine", zh: "藥" },
        { en: "cure", zh: "治療" },
        { en: "recover", zh: "恢復" },
        { en: "death", zh: "死亡" }
      ]}
    ]
  });
})();
