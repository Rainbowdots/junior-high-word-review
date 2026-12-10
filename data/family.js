// 主題題庫：家庭與稱呼
// 新增主題：複製此檔改內容，再到 index.html 加一行 <script src="data/新檔.js"></script>
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_SIR = "Mr. 要接姓氏（Mr. Chen），不能單獨用；sir 是直接稱呼對方，後面不接名字。";
  var T_MAAM = "Ms. 要接姓氏（Ms. Lin），不確定對方已婚未婚時用；ma'am 是直接稱呼對方，後面不接名字。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "family",
    title: "家庭與稱呼",
    groups: [
      { id: "core", name: "直系家人", items: [
        { en: "family", zh: "家庭" },
        { en: "parent", zh: "父母" },
        { en: "father", zh: "父親" },
        { en: "mother", zh: "母親" },
        { en: "son", zh: "兒子" },
        { en: "daughter", zh: "女兒" },
        { en: "brother", zh: "兄弟" },
        { en: "sister", zh: "姊妹" }
      ]},
      { id: "marriage", name: "夫妻與婚姻", items: [
        { en: "husband", zh: "丈夫" },
        { en: "wife", zh: "妻子" },
        { en: "marry", zh: "結婚" },
        { en: "married", zh: "已婚的" },
        { en: "born", zh: "出生" }
      ]},
      { id: "grand", name: "祖孫", items: [
        { en: "grandfather", zh: "祖父" },
        { en: "grandmother", zh: "祖母" },
        { en: "grandson", zh: "孫子" },
        { en: "granddaughter", zh: "孫女" },
        { en: "elder", zh: "年長的（長輩）" }
      ]},
      { id: "relatives", name: "親戚", items: [
        { en: "uncle", zh: "叔叔" },
        { en: "aunt", zh: "阿姨" },
        { en: "nephew", zh: "姪子" },
        { en: "niece", zh: "姪女" },
        { en: "cousin", zh: "堂表兄弟姊妹" },
        { en: "relative", zh: "親戚" }
      ]},
      { id: "address", name: "稱呼", items: [
        { en: "Mr.", zh: "先生（接姓氏）", tip: T_SIR },
        { en: "sir", zh: "先生（直接尊稱）", tip: T_SIR },
        { en: "Mrs.", zh: "太太" },
        { en: "Ms.", zh: "女士（接姓氏）", tip: T_MAAM },
        { en: "ma'am", zh: "女士（直接尊稱）", tip: T_MAAM },
        { en: "Miss", zh: "小姐（v. 想念）" },
        { en: "name", zh: "名字" }
      ]}
    ]
  });
})();
