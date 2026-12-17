// 主題題庫：天氣與自然
//
// en   英文
// zh   中文（一字多義：主義在前，另一義放括號，動詞加 v.）
// tip  （選填）撞義字的提示。答錯時自動顯示，卡片上的 ? 也可以點。
//
// 組內排序：同字尾的字垂直相鄰。
// 撞義字（中文會撞或容易混）一律放同一組，共用一條 tip。

(function () {
  var T_HILL = "hill 走得上去，mountain 要爬，差的就是高度。";
  var T_FOREST = "forest 又大又密，野生動物住的地方；woods 比較小，像家附近的那片樹林。";
  var T_SEA = "ocean 是太平洋、大西洋那種大洋；sea 比較小，多半靠著陸地，說「去海邊」也用 sea。";
  var T_BEACH = "beach 是腳踩得到的那片沙灘；coast 是地圖上陸地和海相接的整條海岸線。";
  var T_LAKE = "pond 小，池塘一眼就看得完；lake 大得多。";
  var T_RIVER = "stream 窄，能跨過去；river 寬，要靠橋。";
  window.WORDBANK = window.WORDBANK || [];
  window.WORDBANK.push({
    id: "weather",
    title: "天氣與自然",
    groups: [
      { id: "weather1", name: "天氣與氣溫", items: [
        { en: "weather", zh: "天氣" },
        { en: "climate", zh: "氣候" },
        { en: "temperature", zh: "溫度（體溫）" },
        { en: "degree", zh: "度（學位）" },
        { en: "hot", zh: "熱的（辣的）" },
        { en: "warm", zh: "溫暖的" }
      ]},
      { id: "weather2", name: "晴天", items: [
        { en: "sun", zh: "太陽" },
        { en: "sunny", zh: "晴朗的" },
        { en: "shine", zh: "照耀" },
        { en: "rainbow", zh: "彩虹" },
        { en: "dry", zh: "乾的" }
      ]},
      { id: "weather3", name: "下雨與潮濕", items: [
        { en: "rain", zh: "下雨" },
        { en: "rainy", zh: "下雨的" },
        { en: "shower", zh: "陣雨（淋浴）" },
        { en: "wet", zh: "濕的" },
        { en: "humid", zh: "潮濕的" }
      ]},
      { id: "weather4", name: "雲、霧與風", items: [
        { en: "cloud", zh: "雲" },
        { en: "cloudy", zh: "多雲的" },
        { en: "fog", zh: "霧" },
        { en: "foggy", zh: "多霧的" },
        { en: "wind", zh: "風" },
        { en: "windy", zh: "多風的" },
        { en: "blow", zh: "吹" },
        { en: "air", zh: "空氣" }
      ]},
      { id: "weather5", name: "暴風雨與天災", items: [
        { en: "storm", zh: "暴風雨" },
        { en: "stormy", zh: "暴風雨的" },
        { en: "thunder", zh: "雷" },
        { en: "lightning", zh: "閃電" },
        { en: "typhoon", zh: "颱風" },
        { en: "earthquake", zh: "地震" }
      ]},
      { id: "weather6", name: "冷與下雪", items: [
        { en: "cold", zh: "寒冷的（感冒）" },
        { en: "cool", zh: "涼爽的" },
        { en: "freezing", zh: "極冷的" },
        { en: "snow", zh: "下雪" },
        { en: "snowy", zh: "下雪的" },
        { en: "snowman", zh: "雪人" }
      ]},
      { id: "weather7", name: "天上與大自然", items: [
        { en: "sky", zh: "天空" },
        { en: "earth", zh: "地球" },
        { en: "moon", zh: "月亮" },
        { en: "star", zh: "星星" },
        { en: "nature", zh: "自然" },
        { en: "natural", zh: "自然的" },
        { en: "environment", zh: "環境" }
      ]},
      { id: "weather8", name: "山林與瀑布", items: [
        { en: "mountain", zh: "山", tip: T_HILL },
        { en: "hill", zh: "山丘", tip: T_HILL },
        { en: "valley", zh: "山谷" },
        { en: "waterfalls", zh: "瀑布" },
        { en: "forest", zh: "森林", tip: T_FOREST },
        { en: "woods", zh: "樹林", tip: T_FOREST },
        { en: "desert", zh: "沙漠" },
        { en: "plain", zh: "平原（樸素的）" }
      ]},
      { id: "weather9", name: "海、湖與河", items: [
        { en: "sea", zh: "海", tip: T_SEA },
        { en: "ocean", zh: "海洋", tip: T_SEA },
        { en: "beach", zh: "海灘", tip: T_BEACH },
        { en: "coast", zh: "海岸", tip: T_BEACH },
        { en: "island", zh: "島嶼" },
        { en: "lake", zh: "湖", tip: T_LAKE },
        { en: "pond", zh: "池塘", tip: T_LAKE },
        { en: "river", zh: "河", tip: T_RIVER },
        { en: "stream", zh: "小溪", tip: T_RIVER }
      ]}
    ]
  });
})();
