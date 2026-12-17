// 主題題庫：時間
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_PM = "a.m. / p.m. 接在鐘點後面（7 a.m.、3 p.m.）；morning、afternoon 是一天裡的時段，不加鐘點。";
  var T_AGO = "ago 一定接在時間後面（three days ago，三天前）；past 是已經過去的那段時間，也可以當「經過」。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "time",
    title: "時間",
    groups: [
      { id: "months1", name: "一到六月", items: [
        { en: "January", zh: "一月" },
        { en: "February", zh: "二月" },
        { en: "March", zh: "三月" },
        { en: "April", zh: "四月" },
        { en: "May", zh: "五月" },
        { en: "June", zh: "六月" }
      ]},
      { id: "months2", name: "七到十二月", items: [
        { en: "July", zh: "七月" },
        { en: "August", zh: "八月" },
        { en: "September", zh: "九月" },
        { en: "October", zh: "十月" },
        { en: "November", zh: "十一月" },
        { en: "December", zh: "十二月" }
      ]},
      { id: "weekdays", name: "星期", items: [
        { en: "Monday", zh: "星期一" },
        { en: "Tuesday", zh: "星期二" },
        { en: "Wednesday", zh: "星期三" },
        { en: "Thursday", zh: "星期四" },
        { en: "Friday", zh: "星期五" },
        { en: "Saturday", zh: "星期六" },
        { en: "Sunday", zh: "星期日" }
      ]},
      { id: "seasons", name: "季節與大單位", items: [
        { en: "spring", zh: "春天" },
        { en: "summer", zh: "夏天" },
        { en: "autumn", zh: "秋天" },
        { en: "winter", zh: "冬天" },
        { en: "season", zh: "季節" },
        { en: "year", zh: "年" },
        { en: "month", zh: "月份" },
        { en: "week", zh: "星期" }
      ]},
      { id: "daypart", name: "一天的時段", items: [
        { en: "dawn", zh: "黎明" },
        { en: "morning", zh: "早上" },
        { en: "noon", zh: "中午" },
        { en: "afternoon", zh: "下午" },
        { en: "evening", zh: "傍晚" },
        { en: "night", zh: "晚上" },
        { en: "midnight", zh: "午夜" }
      ]},
      { id: "clock", name: "看時鐘", items: [
        { en: "time", zh: "時間" },
        { en: "clock", zh: "時鐘" },
        { en: "watch", zh: "手錶（v. 看）" },
        { en: "o'clock", zh: "…點鐘" },
        { en: "hour", zh: "小時" },
        { en: "minute", zh: "分鐘" },
        { en: "quarter", zh: "15 分鐘（四分之一）" },
        { en: "half", zh: "一半" },
        { en: "a.m.", zh: "上午（接在鐘點後）", tip: T_PM },
        { en: "p.m.", zh: "下午（接在鐘點後）", tip: T_PM }
      ]},
      { id: "timeline", name: "現在、過去、未來", items: [
        { en: "now", zh: "現在" },
        { en: "today", zh: "今天" },
        { en: "tonight", zh: "今晚" },
        { en: "tomorrow", zh: "明天" },
        { en: "yesterday", zh: "昨天" },
        { en: "past", zh: "過去（經過）", tip: T_AGO },
        { en: "future", zh: "未來" },
        { en: "moment", zh: "片刻" },
        { en: "ago", zh: "以前", tip: T_AGO },
        { en: "later", zh: "稍後" }
      ]},
      { id: "days", name: "日子與行程", items: [
        { en: "day", zh: "日子" },
        { en: "weekday", zh: "平日" },
        { en: "weekend", zh: "週末" },
        { en: "calendar", zh: "日曆" },
        { en: "daily", zh: "每天的" }
      ]},
      { id: "order", name: "快慢與順序", items: [
        { en: "early", zh: "早的" },
        { en: "late", zh: "晚的" },
        { en: "soon", zh: "不久、即將" },
        { en: "already", zh: "已經" },
        { en: "once", zh: "一次" },
        { en: "next", zh: "下一個" },
        { en: "last", zh: "最後的" },
        { en: "current", zh: "目前的（水流）" }
      ]}
    ]
  });
})();
