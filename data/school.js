// 主題題庫：上學
// 情境叢集：學校場景裡的東西、地方、科目、動作混在一起
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。

(function () {
  var T_EXAM = "exam 是段考、期末考這種大考；test 是平常的測驗；quiz 是老師臨時出的小考，題目少、很快。";
  var T_UNI = "university 有大學部和研究所、規模大；college 可以是大學裡的學院，也可以是只有大學部的學校。";
  var T_LS = "learn 是學會、學到東西；study 是花時間念書、用功。";
  var T_LES = "lesson 是一堂課、一課；course 是整門課程，包含很多堂課。";

  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "school",
    title: "上學",
    groups: [
      { id: "tools", name: "文具", items: [
        { en: "pen", zh: "筆" },
        { en: "pencil", zh: "鉛筆" },
        { en: "crayon", zh: "蠟筆" },
        { en: "chalk", zh: "粉筆" },
        { en: "ink", zh: "墨水" },
        { en: "glue", zh: "膠水" },
        { en: "marker", zh: "簽字筆" },
        { en: "eraser", zh: "橡皮擦" },
        { en: "ruler", zh: "尺" }
      ]},
      { id: "books", name: "書本與紙張", items: [
        { en: "book", zh: "書" },
        { en: "textbook", zh: "課本" },
        { en: "notebook", zh: "筆記本（筆電）" },
        { en: "workbook", zh: "作業本" },
        { en: "dictionary", zh: "字典" },
        { en: "paper", zh: "紙" },
        { en: "page", zh: "頁" },
        { en: "map", zh: "地圖" },
        { en: "backpack", zh: "背包" },
        { en: "stationery", zh: "文具" }
      ]},
      { id: "campus", name: "教室與校園", items: [
        { en: "class", zh: "班級" },
        { en: "classmate", zh: "同班同學" },
        { en: "classroom", zh: "教室" },
        { en: "blackboard", zh: "黑板" },
        { en: "campus", zh: "校園" },
        { en: "library", zh: "圖書館" },
        { en: "gym", zh: "體育館" },
        { en: "playground", zh: "操場" },
        { en: "seesaw", zh: "蹺蹺板" }
      ]},
      { id: "subjects", name: "科目", items: [
        { en: "biology", zh: "生物學" },
        { en: "geography", zh: "地理" },
        { en: "chemistry", zh: "化學" },
        { en: "history", zh: "歷史" },
        { en: "physics", zh: "物理" },
        { en: "math", zh: "數學" },
        { en: "science", zh: "科學" },
        { en: "art", zh: "美術" },
        { en: "PE", zh: "體育" }
      ]},
      { id: "levels", name: "學校與學制", items: [
        { en: "school", zh: "學校" },
        { en: "kindergarten", zh: "幼稚園" },
        { en: "elementary school", zh: "小學" },
        { en: "junior high school", zh: "國中" },
        { en: "senior high school", zh: "高中" },
        { en: "college", zh: "學院", tip: T_UNI },
        { en: "university", zh: "大學", tip: T_UNI },
        { en: "semester", zh: "學期" }
      ]},
      { id: "exams", name: "考試與成績", items: [
        { en: "exam", zh: "大考", tip: T_EXAM },
        { en: "test", zh: "測驗", tip: T_EXAM },
        { en: "quiz", zh: "小考", tip: T_EXAM },
        { en: "score", zh: "分數（得分）" },
        { en: "grade", zh: "成績（年級）" },
        { en: "question", zh: "問題" },
        { en: "homework", zh: "家庭作業" }
      ]},
      { id: "actions", name: "課堂動作", items: [
        { en: "learn", zh: "學習", tip: T_LS },
        { en: "study", zh: "念書", tip: T_LS },
        { en: "teach", zh: "教導" },
        { en: "read", zh: "讀" },
        { en: "write", zh: "寫" },
        { en: "spell", zh: "拼字" },
        { en: "pronounce", zh: "發音" },
        { en: "underline", zh: "畫底線" },
        { en: "practice", zh: "練習" },
        { en: "review", zh: "複習（評論）" }
      ]},
      { id: "people", name: "人與課程內容", items: [
        { en: "student", zh: "學生" },
        { en: "principal", zh: "校長" },
        { en: "lesson", zh: "課", tip: T_LES },
        { en: "course", zh: "課程", tip: T_LES },
        { en: "language", zh: "語言" },
        { en: "alphabet", zh: "字母表" },
        { en: "vocabulary", zh: "字彙" },
        { en: "knowledge", zh: "知識" }
      ]}
    ]
  });
})();
