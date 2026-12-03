/* 環球學習挑戰｜誰是遊學百萬富翁
 * 題庫只根據學校已公布交流團資料，並非官方試題。
 * 來源：
 *  1. 交流團安排_已確定_2026-2027_9月至1月.docx（性質「學生交流團」為主；IT 比賽／展覽作加分題）
 *  2. 哈爾濱長春交流團_學生出發備忘（只用已公開團名、日期、中國東北；不用航班／酒店／名單）
 * 官方錯字已更正：褔州→福州、廣洲→廣州。
 * 9–12 月年份用 2026，1 月用 2027。
 * 不含教職員進修團或未確認行程，亦不顯示師生姓名。
 */
(function (root) {
  const LADDER = [
    { level: 1, prize: 100, safe: false },
    { level: 2, prize: 200, safe: false },
    { level: 3, prize: 500, safe: true },
    { level: 4, prize: 1000, safe: false },
    { level: 5, prize: 2000, safe: false },
    { level: 6, prize: 5000, safe: true },
    { level: 7, prize: 10000, safe: false },
    { level: 8, prize: 20000, safe: false },
    { level: 9, prize: 50000, safe: false },
    { level: 10, prize: 100000, safe: false },
    { level: 11, prize: 250000, safe: false },
    { level: 12, prize: 1000000, safe: false }
  ];

  const TOURS = {
    "sz-band": { name: "深圳 銀樂隊少青團", kind: "main" },
    "sz-guangming": { name: "深圳光明姊妹學校交流", kind: "main" },
    nagoya: { name: "名古屋自主學習考察團", kind: "main" },
    zhangjiagang: { name: "張家港 Steam會議", kind: "main" },
    "gz-zengcheng": { name: "廣州增城姊妹學校交流活動", kind: "main" },
    fuzhou: { name: "福州姊妹學校 足球隊交流活動", kind: "main" },
    "harbin-changchun": { name: "哈爾濱、長春的歷史文化及經濟發展探索之旅", kind: "main" },
    taiwan: { name: "台灣閱讀及歷史文化交流團", kind: "main" },
    changsha: { name: "公民科、S4 IAL長沙團", kind: "main" },
    shanghai: { name: "公民科、S5上海團", kind: "main" },
    qingyuan: { name: "清遠自然探索文化團", kind: "main" },
    "bett-uk": { name: "英國 BETT show", kind: "main" },
    shenyang: { name: "「九一八事變95周年」— 瀋陽歷史文化探索之旅", kind: "main" },
    "seoul-maker": { name: "韓國首爾 MAKER FAIRE", kind: "bonus" },
    "hackmit-usa": { name: "HackMIT, USA", kind: "bonus" },
    "id-science-oct": { name: "印尼 學生科學比賽（十月團）", kind: "bonus" },
    "id-science-dec": { name: "印尼 學生科學比賽（十二月團）", kind: "bonus" },
    "gz-maker": { name: "廣州 Maker Fair", kind: "bonus" },
    "sz-drone": { name: "深圳 無人機培訓", kind: "bonus" },
    "taipei-maker": { name: "台北 Maker Fair", kind: "bonus" }
  };



  const QUESTIONS = [
    {
      id: "nagoya-country",
      topic: "nagoya",
      covers: ["nagoya"],
      bonus: false,
      q: "「名古屋自主學習考察團」去邊個國家？",
      options: ["日本", "韓國", "英國", "美國"],
      answer: "日本",
      hint: "官方團名係「名古屋自主學習考察團」。",
      explain: "官方已公布嘅學生交流團「名古屋自主學習考察團」去日本名古屋，日期係2026年9月29日至10月5日。",
      source: { tour: "名古屋自主學習考察團", fact: "國家／地區：日本；日期：2026年9月29日至10月5日", field: "國家／地區" }
    },
    {
      id: "nagoya-date",
      topic: "nagoya",
      covers: ["nagoya"],
      bonus: false,
      q: "「名古屋自主學習考察團」嘅公布行程日期係？",
      options: [
        "2026年9月29日至10月5日",
        "2026年9月15日至19日",
        "2027年1月17日至27日",
        "2026年11月19日至22日"
      ],
      answer: "2026年9月29日至10月5日",
      hint: "呢個考察團喺2026年9月底出發，到10月上旬結束。",
      explain: "「名古屋自主學習考察團」嘅公布日期係2026年9月29日至10月5日。",
      source: { tour: "名古屋自主學習考察團", fact: "日期：2026年9月29日至10月5日", field: "日期" }
    },
    {
      id: "taiwan-place",
      topic: "taiwan-place",
      covers: ["taiwan"],
      bonus: false,
      q: "「台灣閱讀及歷史文化交流團」去邊度？",
      options: ["台灣", "日本", "英國", "印尼"],
      answer: "台灣",
      hint: "官方團名已經寫出目的地，同閱讀及歷史文化有關。",
      explain: "官方學生交流團「台灣閱讀及歷史文化交流團」去台灣，日期係2026年12月3日至6日。",
      source: { tour: "台灣閱讀及歷史文化交流團", fact: "地點：台灣；日期：2026年12月3日至6日", field: "城市／地區" }
    },
    {
      id: "qingyuan-city",
      topic: "qingyuan-place",
      covers: ["qingyuan"],
      bonus: false,
      q: "「清遠自然探索文化團」去邊個城市？",
      options: ["清遠", "長沙", "上海", "福州"],
      answer: "清遠",
      hint: "官方團名已經寫出城市，活動重點同自然探索有關。",
      explain: "官方學生交流團「清遠自然探索文化團」去清遠，日期係2026年12月17日至20日。",
      source: { tour: "清遠自然探索文化團", fact: "城市：清遠；日期：2026年12月17日至20日", field: "城市" }
    },
    {
      id: "fuzhou-place",
      topic: "fuzhou",
      covers: ["fuzhou"],
      bonus: false,
      q: "福州姊妹學校足球隊交流活動，福州喺邊度？",
      options: ["中國福建", "英國", "日本", "美國"],
      answer: "中國福建",
      hint: "福州係中國一個省份嘅省會，呢個團亦係姊妹學校交流。",
      explain: "「福州姊妹學校 足球隊交流活動」去福州，福州喺中國福建。公布日期係2026年11月19日至22日。",
      source: { tour: "福州姊妹學校 足球隊交流活動", fact: "城市：福州；地區：中國福建；日期：2026年11月19日至22日", field: "國家／地區" }
    },
    {
      id: "fuzhou-nature",
      topic: "fuzhou",
      covers: ["fuzhou"],
      bonus: false,
      q: "「福州姊妹學校 足球隊交流活動」嘅活動性質，以下邊項最準確？",
      options: ["姊妹學校足球隊交流", "Steam會議", "自然探索文化", "BETT show"],
      answer: "姊妹學校足球隊交流",
      hint: "官方團名同時提到姊妹學校，亦提到一種球類隊伍。",
      explain: "官方團名係「福州姊妹學校 足球隊交流活動」，屬已確定學生交流團，日期係2026年11月19日至22日。",
      source: { tour: "福州姊妹學校 足球隊交流活動", fact: "活動性質：姊妹學校足球隊交流；日期：2026年11月19日至22日", field: "活動性質" }
    },
    {
      id: "sz-distinguish",
      topic: "shenzhen-pair",
      covers: ["sz-band", "sz-guangming"],
      bonus: false,
      q: "學校有兩個去深圳嘅已確定學生交流團。點樣正確分辨佢哋？",
      options: [
        "9月係銀樂隊少青團，10月係光明姊妹學校交流",
        "9月係光明姊妹學校交流，10月係銀樂隊少青團",
        "兩團都係銀樂隊少青團，只係日期唔同",
        "兩團都係無人機培訓（比賽／展覽加分題），只係日期唔同"
      ],
      answer: "9月係銀樂隊少青團，10月係光明姊妹學校交流",
      hint: "兩個都去深圳，但月份唔同；較早嗰團，官方名稱同音樂隊伍有關。",
      explain: "「深圳 銀樂隊少青團」喺2026年9月15日至19日舉行；「深圳光明姊妹學校交流」喺2026年10月28日至29日舉行。兩者都係已確定學生交流團，不要同「深圳 無人機培訓」（比賽／展覽加分題）混淆。",
      source: {
        tour: "深圳 銀樂隊少青團；深圳光明姊妹學校交流",
        fact: "銀樂隊少青團：2026年9月15日至19日；光明姊妹學校交流：2026年10月28日至29日",
        field: "團名／日期對比"
      }
    },
    {
      id: "sz-band-date",
      topic: "shenzhen-pair",
      covers: ["sz-band"],
      bonus: false,
      q: "「深圳 銀樂隊少青團」嘅公布行程日期係？",
      options: [
        "2026年9月15日至19日",
        "2026年10月28日至29日",
        "2026年10月16日至20日",
        "2026年12月17日至20日"
      ],
      answer: "2026年9月15日至19日",
      hint: "呢個學生交流團喺2026年9月中舉行，唔係10月。",
      explain: "「深圳 銀樂隊少青團」嘅公布日期係2026年9月15日至19日。10月28日至29日係「深圳光明姊妹學校交流」。",
      source: { tour: "深圳 銀樂隊少青團", fact: "日期：2026年9月15日至19日", field: "日期" }
    },
    {
      id: "sz-gm-name",
      topic: "shenzhen-pair",
      covers: ["sz-guangming"],
      bonus: false,
      q: "2026年10月28日至29日去深圳嘅已確定學生交流團，官方名稱係？",
      options: [
        "深圳光明姊妹學校交流",
        "深圳 銀樂隊少青團",
        "深圳 無人機培訓（比賽／展覽加分題）",
        "清遠自然探索文化團"
      ],
      answer: "深圳光明姊妹學校交流",
      hint: "10月底呢團去深圳，官方名稱提到光明同姊妹學校。",
      explain: "2026年10月28日至29日舉行嘅係「深圳光明姊妹學校交流」。9月15日至19日先至係「深圳 銀樂隊少青團」。",
      source: { tour: "深圳光明姊妹學校交流", fact: "日期：2026年10月28日至29日；性質：姊妹學校交流", field: "團名／日期" }
    },
    {
      id: "zjg-nature",
      topic: "zhangjiagang",
      covers: ["zhangjiagang"],
      bonus: false,
      q: "「張家港 Steam會議」屬於邊一種已公布活動？",
      options: ["Steam會議（學生交流團）", "足球隊交流", "自然探索文化", "BETT show"],
      answer: "Steam會議（學生交流團）",
      hint: "官方團名已經寫出會議類型，呢團屬已確定學生交流團。",
      explain: "「張家港 Steam會議」係已確定學生交流團，公布日期係2026年10月29日至11月1日。",
      source: { tour: "張家港 Steam會議", fact: "活動性質：Steam會議（學生交流團）；日期：2026年10月29日至11月1日", field: "活動性質" }
    },
    {
      id: "zjg-date",
      topic: "zhangjiagang",
      covers: ["zhangjiagang"],
      bonus: false,
      q: "「張家港 Steam會議」嘅公布行程日期係？",
      options: [
        "2026年10月29日至11月1日",
        "2026年10月30日至11月1日",
        "2026年10月28日至29日",
        "2026年11月19日至22日"
      ],
      answer: "2026年10月29日至11月1日",
      hint: "呢團喺2026年10月底出發，到11月1日結束；出發日比廣州增城姊妹學校交流活動早一日。",
      explain: "「張家港 Steam會議」嘅公布日期係2026年10月29日至11月1日。「廣州增城姊妹學校交流活動」則係2026年10月30日至11月1日。",
      source: { tour: "張家港 Steam會議", fact: "日期：2026年10月29日至11月1日", field: "日期" }
    },
    {
      id: "harbin-cities",
      topic: "harbin-changchun",
      covers: ["harbin-changchun"],
      bonus: false,
      q: "「哈爾濱、長春的歷史文化及經濟發展探索之旅」包括邊啲城市？",
      options: [
        "哈爾濱同長春（同一個官方團）",
        "只去哈爾濱",
        "只去長春",
        "哈爾濱同瀋陽（同一個官方團）"
      ],
      answer: "哈爾濱同長春（同一個官方團）",
      hint: "官方團名用頓號連住兩座城市，佢哋同屬一個已公布交流團。",
      explain: "呢個已公布交流團同時包括哈爾濱同長春，並唔係兩個獨立團。日期係2026年11月27日至12月1日，地點喺中國東北。",
      source: {
        tour: "哈爾濱、長春的歷史文化及經濟發展探索之旅",
        fact: "城市：哈爾濱、長春（同一官方團）；地區：中國東北；日期：2026年11月27日至12月1日",
        field: "團名／城市"
      }
    },
    {
      id: "harbin-region",
      topic: "harbin-changchun",
      covers: ["harbin-changchun"],
      bonus: false,
      q: "「哈爾濱、長春的歷史文化及經濟發展探索之旅」喺中國邊個地區？",
      options: ["中國東北", "中國福建", "英國", "日本"],
      answer: "中國東北",
      hint: "哈爾濱同長春都位於中國較北嘅地區。",
      explain: "呢個已公布交流團去哈爾濱同長春，兩座城市都喺中國東北。日期係2026年11月27日至12月1日。",
      source: {
        tour: "哈爾濱、長春的歷史文化及經濟發展探索之旅",
        fact: "地區：中國東北；日期：2026年11月27日至12月1日",
        field: "國家／地區"
      }
    },
    {
      id: "harbin-date",
      topic: "harbin-changchun",
      covers: ["harbin-changchun"],
      bonus: false,
      q: "「哈爾濱、長春的歷史文化及經濟發展探索之旅」嘅公布行程日期係？",
      options: [
        "2026年11月27日至12月1日",
        "2026年11月19日至22日",
        "2027年1月25日至29日",
        "2026年12月3日至6日"
      ],
      answer: "2026年11月27日至12月1日",
      hint: "呢團喺2026年11月下旬出發，到12月1日結束。",
      explain: "已公布日期係2026年11月27日至12月1日。呢個係同一個官方團，同時包括哈爾濱同長春。",
      source: {
        tour: "哈爾濱、長春的歷史文化及經濟發展探索之旅",
        fact: "日期：2026年11月27日至12月1日",
        field: "日期"
      }
    },
    {
      id: "cs-sh-diff",
      topic: "changsha-shanghai",
      covers: ["changsha", "shanghai"],
      bonus: false,
      q: "「公民科、S4 IAL長沙團」同「公民科、S5上海團」有咩分別？",
      options: [
        "兩個都係公民科；S4 IAL去長沙，S5去上海",
        "兩個都係公民科；S4 IAL去上海，S5去長沙",
        "只有長沙團屬於公民科",
        "兩團去同一個城市，只係年級唔同"
      ],
      answer: "兩個都係公民科；S4 IAL去長沙，S5去上海",
      hint: "兩團官方名稱都寫咗公民科；城市名同年級一齊寫喺團名入面。",
      explain: "兩團都係已確定學生交流團，同屬公民科。「公民科、S4 IAL長沙團」去長沙（2026年12月8日至11日）；「公民科、S5上海團」去上海（2026年12月8日至12日）。",
      source: {
        tour: "公民科、S4 IAL長沙團；公民科、S5上海團",
        fact: "兩者皆為公民科；S4 IAL長沙團：2026年12月8日至11日；S5上海團：2026年12月8日至12日",
        field: "團名／對象／城市對比"
      }
    },
    {
      id: "changsha-city",
      topic: "changsha-shanghai",
      covers: ["changsha"],
      bonus: false,
      q: "「公民科、S4 IAL長沙團」去邊個城市？",
      options: ["長沙", "上海", "長春", "清遠"],
      answer: "長沙",
      hint: "官方團名寫咗年級／課程同城市；呢團係 S4 IAL。",
      explain: "「公民科、S4 IAL長沙團」去長沙，公布日期係2026年12月8日至11日。去上海嘅係「公民科、S5上海團」。",
      source: { tour: "公民科、S4 IAL長沙團", fact: "城市：長沙；對象：S4 IAL；日期：2026年12月8日至11日", field: "城市／對象" }
    },
    {
      id: "shanghai-city",
      topic: "changsha-shanghai",
      covers: ["shanghai"],
      bonus: false,
      q: "「公民科、S5上海團」去邊個城市？",
      options: ["上海", "長沙", "深圳", "福州"],
      answer: "上海",
      hint: "官方團名寫咗年級同城市；呢團係 S5。",
      explain: "「公民科、S5上海團」去上海，公布日期係2026年12月8日至12日。去長沙嘅係「公民科、S4 IAL長沙團」。",
      source: { tour: "公民科、S5上海團", fact: "城市：上海；對象：S5；日期：2026年12月8日至12日", field: "城市／對象" }
    },
    {
      id: "zengcheng-date",
      topic: "gz-zengcheng",
      covers: ["gz-zengcheng"],
      bonus: false,
      q: "2026年10月30日至11月1日舉行嘅已確定學生交流團，官方名稱係？",
      options: [
        "廣州增城姊妹學校交流活動",
        "張家港 Steam會議",
        "廣州 Maker Fair（比賽／展覽加分題）",
        "深圳光明姊妹學校交流"
      ],
      answer: "廣州增城姊妹學校交流活動",
      hint: "呢團去廣州增城，屬姊妹學校交流；日期由10月30日開始，唔係10月29日。",
      explain: "2026年10月30日至11月1日舉行嘅係「廣州增城姊妹學校交流活動」。2026年10月29日至11月1日舉行嘅係「張家港 Steam會議」。廣州 Maker Fair 屬比賽／展覽加分題，日期係2026年10月16日至19日。",
      source: { tour: "廣州增城姊妹學校交流活動", fact: "日期：2026年10月30日至11月1日；性質：姊妹學校交流", field: "團名／日期" }
    },
    {
      id: "zengcheng-name",
      topic: "gz-zengcheng",
      covers: ["gz-zengcheng"],
      bonus: false,
      q: "去廣州增城嘅已確定學生交流團，官方名稱係？",
      options: [
        "廣州增城姊妹學校交流活動",
        "廣州 Maker Fair（比賽／展覽加分題）",
        "深圳光明姊妹學校交流",
        "福州姊妹學校 足球隊交流活動"
      ],
      answer: "廣州增城姊妹學校交流活動",
      hint: "呢團屬姊妹學校交流，目的地寫咗廣州一個區名。不要同廣州嘅 Maker Fair 加分題混淆。",
      explain: "已確定學生交流團係「廣州增城姊妹學校交流活動」，日期為2026年10月30日至11月1日。「廣州 Maker Fair」係比賽／展覽加分題，唔是呢個學生交流團。",
      source: { tour: "廣州增城姊妹學校交流活動", fact: "地點：廣州增城；性質：姊妹學校交流；日期：2026年10月30日至11月1日", field: "團名／城市" }
    },
    {
      id: "taiwan-nature",
      topic: "taiwan-nature",
      covers: ["taiwan"],
      bonus: false,
      q: "「台灣閱讀及歷史文化交流團」嘅活動重點係？",
      options: ["閱讀及歷史文化", "足球隊交流", "Steam會議", "自然探索"],
      answer: "閱讀及歷史文化",
      hint: "官方團名已經寫出活動重點，同書本同歷史有關。",
      explain: "官方團名係「台灣閱讀及歷史文化交流團」，屬已確定學生交流團，日期係2026年12月3日至6日。",
      source: { tour: "台灣閱讀及歷史文化交流團", fact: "活動性質：閱讀及歷史文化；日期：2026年12月3日至6日", field: "活動性質" }
    },
    {
      id: "qingyuan-nature",
      topic: "qingyuan-nature",
      covers: ["qingyuan"],
      bonus: false,
      q: "「清遠自然探索文化團」嘅活動重點係？",
      options: ["自然探索文化", "足球隊交流", "Steam會議", "BETT show"],
      answer: "自然探索文化",
      hint: "官方團名已經寫出活動重點，同大自然探索有關。",
      explain: "官方團名係「清遠自然探索文化團」，屬已確定學生交流團，日期係2026年12月17日至20日。",
      source: { tour: "清遠自然探索文化團", fact: "活動性質：自然探索文化；日期：2026年12月17日至20日", field: "活動性質" }
    },
    {
      id: "qingyuan-date",
      topic: "qingyuan-nature",
      covers: ["qingyuan"],
      bonus: false,
      q: "「清遠自然探索文化團」嘅公布行程日期係？",
      options: [
        "2026年12月17日至20日",
        "2026年12月3日至6日",
        "2026年12月8日至11日",
        "2027年1月17日至27日"
      ],
      answer: "2026年12月17日至20日",
      hint: "呢團喺2026年12月中下旬舉行，遲過台灣團同長沙團。",
      explain: "「清遠自然探索文化團」嘅公布日期係2026年12月17日至20日。",
      source: { tour: "清遠自然探索文化團", fact: "日期：2026年12月17日至20日", field: "日期" }
    },
    {
      id: "bett-year",
      topic: "bett-uk",
      covers: ["bett-uk"],
      bonus: false,
      q: "「英國 BETT show」呢個已確定學生交流團，喺邊個年份舉行？",
      options: ["2027年", "2026年", "2025年", "2028年"],
      answer: "2027年",
      hint: "學校已公布交流團安排入面，1月嘅行程屬於2026–2027學年嘅第二個年度。",
      explain: "「英國 BETT show」嘅公布日期係2027年1月17日至27日。9月至12月嘅已確定交流團則用2026年。",
      source: { tour: "英國 BETT show", fact: "日期：2027年1月17日至27日；國家：英國", field: "年份／日期" }
    },
    {
      id: "bett-date",
      topic: "bett-uk",
      covers: ["bett-uk"],
      bonus: false,
      q: "「英國 BETT show」嘅公布行程日期係？",
      options: [
        "2027年1月17日至27日",
        "2026年1月17日至27日",
        "2027年1月25日至29日",
        "2026年9月29日至10月5日"
      ],
      answer: "2027年1月17日至27日",
      hint: "呢團喺英國舉行，日期喺1月中至下旬，年份唔係2026。",
      explain: "「英國 BETT show」喺英國舉行，公布日期係2027年1月17日至27日。2027年1月25日至29日係瀋陽團。",
      source: { tour: "英國 BETT show", fact: "國家：英國；日期：2027年1月17日至27日", field: "日期" }
    },
    {
      id: "bett-country",
      topic: "bett-uk",
      covers: ["bett-uk"],
      bonus: false,
      q: "「英國 BETT show」喺邊個國家舉行？",
      options: ["英國", "日本", "韓國", "美國"],
      answer: "英國",
      hint: "官方團名已經寫出國家，活動名稱係 BETT show。",
      explain: "「英國 BETT show」喺英國舉行，屬已確定學生交流團，日期係2027年1月17日至27日。",
      source: { tour: "英國 BETT show", fact: "國家：英國；日期：2027年1月17日至27日", field: "國家／地區" }
    },
    {
      id: "shenyang-theme",
      topic: "shenyang",
      covers: ["shenyang"],
      bonus: false,
      q: "去瀋陽嘅已確定學生交流團，官方名稱提到邊個歷史主題？",
      options: ["九一八事變95周年", "Steam會議", "BETT show", "銀樂隊少青團"],
      answer: "九一八事變95周年",
      hint: "官方團名用引號寫出一個以「九一八」開頭嘅紀念主題，後面再寫瀋陽歷史文化探索之旅。",
      explain: "官方團名係「『九一八事變95周年』— 瀋陽歷史文化探索之旅」，去瀋陽，公布日期係2027年1月25日至29日。",
      source: {
        tour: "「九一八事變95周年」— 瀋陽歷史文化探索之旅",
        fact: "城市：瀋陽；主題：九一八事變95周年；日期：2027年1月25日至29日",
        field: "團名／活動性質"
      }
    },
    {
      id: "shenyang-city",
      topic: "shenyang",
      covers: ["shenyang"],
      bonus: false,
      q: "「『九一八事變95周年』— 瀋陽歷史文化探索之旅」去邊個城市？",
      options: ["瀋陽", "長春", "哈爾濱", "長沙"],
      answer: "瀋陽",
      hint: "官方團名後半部分已經寫出城市，呢團屬歷史文化探索。",
      explain: "呢個已確定學生交流團去瀋陽，公布日期係2027年1月25日至29日。哈爾濱同長春屬另一個官方團。",
      source: {
        tour: "「九一八事變95周年」— 瀋陽歷史文化探索之旅",
        fact: "城市：瀋陽；日期：2027年1月25日至29日",
        field: "城市"
      }
    },
    {
      id: "shenyang-year",
      topic: "shenyang",
      covers: ["shenyang"],
      bonus: false,
      q: "「『九一八事變95周年』— 瀋陽歷史文化探索之旅」喺邊個年份舉行？",
      options: ["2027年", "2026年", "2025年", "2028年"],
      answer: "2027年",
      hint: "呢團喺1月下旬出發，屬於2026–2027學年裡1月嘅行程。",
      explain: "瀋陽團嘅公布日期係2027年1月25日至29日。同年1月17日至27日則係「英國 BETT show」。",
      source: {
        tour: "「九一八事變95周年」— 瀋陽歷史文化探索之旅",
        fact: "日期：2027年1月25日至29日",
        field: "年份／日期"
      }
    },
    {
      id: "jan-2027",
      topic: "shenyang",
      covers: ["shenyang", "bett-uk"],
      bonus: false,
      q: "以下邊個已確定學生交流團喺2027年舉行？",
      options: [
        "英國 BETT show",
        "名古屋自主學習考察團",
        "台灣閱讀及歷史文化交流團",
        "福州姊妹學校 足球隊交流活動"
      ],
      answer: "英國 BETT show",
      hint: "9月至12月已確定交流團用2026年；1月嘅學生交流團先至用2027年。",
      explain: "2027年1月嘅已確定學生交流團包括「英國 BETT show」（1月17日至27日）同「『九一八事變95周年』— 瀋陽歷史文化探索之旅」（1月25日至29日）。其他三個選項都喺2026年舉行。",
      source: {
        tour: "英國 BETT show；「九一八事變95周年」— 瀋陽歷史文化探索之旅",
        fact: "兩者皆為2027年1月：BETT 17–27/1/2027；瀋陽 25–29/1/2027",
        field: "年份對比"
      }
    },

    /* —— 比賽／展覽加分題 —— */
    {
      id: "seoul-place",
      topic: "bonus",
      covers: ["seoul-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「韓國首爾 MAKER FAIRE」喺邊度舉行？",
      options: ["韓國", "英國", "美國", "日本"],
      answer: "韓國",
      hint: "官方名稱寫咗國家同城市，呢項係 IT 展覽，唔是已確定學生交流團。",
      explain: "「韓國首爾 MAKER FAIRE」係 IT 展覽（加分題，並非已確定學生交流團），喺韓國首爾舉行，日期係2026年9月17日至21日。",
      source: { tour: "韓國首爾 MAKER FAIRE", fact: "性質：IT 展覽；地點：韓國首爾；日期：2026年9月17日至21日", field: "國家／性質" }
    },
    {
      id: "seoul-kind",
      topic: "bonus",
      covers: ["seoul-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「韓國首爾 MAKER FAIRE」喺官方安排入面嘅性質係？",
      options: ["IT 展覽", "IT 比賽", "學生交流團", "足球隊交流"],
      answer: "IT 展覽",
      hint: "呢項喺韓國首爾舉行，官方性質屬於展覽，唔是比賽。",
      explain: "「韓國首爾 MAKER FAIRE」嘅官方性質係 IT 展覽，日期係2026年9月17日至21日。呢項係加分題，並非已確定學生交流團。",
      source: { tour: "韓國首爾 MAKER FAIRE", fact: "性質：IT 展覽；日期：2026年9月17日至21日", field: "活動性質" }
    },
    {
      id: "hackmit-place",
      topic: "bonus",
      covers: ["hackmit-usa"],
      bonus: true,
      q: "【比賽／展覽加分題】「HackMIT, USA」喺邊個國家舉行？",
      options: ["美國", "英國", "日本", "韓國"],
      answer: "美國",
      hint: "官方名稱末段用 USA 標示國家，呢項係 IT 比賽。",
      explain: "「HackMIT, USA」係 IT 比賽（加分題，並非已確定學生交流團），喺美國舉行，日期係2026年9月18日至23日。",
      source: { tour: "HackMIT, USA", fact: "性質：IT 比賽；國家：美國；日期：2026年9月18日至23日", field: "國家／性質" }
    },
    {
      id: "hackmit-kind",
      topic: "bonus",
      covers: ["hackmit-usa"],
      bonus: true,
      q: "【比賽／展覽加分題】「HackMIT, USA」喺官方安排入面嘅性質係？",
      options: ["IT 比賽", "IT 展覽", "學生交流團", "自然探索文化"],
      answer: "IT 比賽",
      hint: "呢項喺美國舉行，官方性質屬於比賽，唔是展覽。",
      explain: "「HackMIT, USA」嘅官方性質係 IT 比賽，日期係2026年9月18日至23日。呢項係加分題，並非已確定學生交流團。",
      source: { tour: "HackMIT, USA", fact: "性質：IT 比賽；日期：2026年9月18日至23日", field: "活動性質" }
    },
    {
      id: "id-oct-date",
      topic: "bonus",
      covers: ["id-science-oct"],
      bonus: true,
      q: "【比賽／展覽加分題】官方名單入面，「印尼 學生科學比賽」有兩次行程。十月團嘅公布日期係？",
      options: [
        "2026年10月12日至19日",
        "2026年12月7日至11日",
        "2026年10月16日至19日",
        "2026年9月17日至21日"
      ],
      answer: "2026年10月12日至19日",
      hint: "兩次都係印尼學生科學比賽，但日期唔同；十月團由12日去到19日。",
      explain: "「印尼 學生科學比賽」係 IT 比賽，有兩次獨立行程，唔好當成同一個團。十月團日期係2026年10月12日至19日；十二月團日期係2026年12月7日至11日。呢項係加分題，並非已確定學生交流團。",
      source: { tour: "印尼 學生科學比賽（十月團）", fact: "性質：IT 比賽；十月團日期：2026年10月12日至19日", field: "日期（兩次行程須分清）" }
    },
    {
      id: "id-dec-date",
      topic: "bonus",
      covers: ["id-science-dec"],
      bonus: true,
      q: "【比賽／展覽加分題】官方名單入面，「印尼 學生科學比賽」有兩次行程。十二月團嘅公布日期係？",
      options: [
        "2026年12月7日至11日",
        "2026年10月12日至19日",
        "2027年1月17日至27日",
        "2026年12月8日至12日"
      ],
      answer: "2026年12月7日至11日",
      hint: "十二月呢次由7日去到11日，年份仍然係2026，唔好同上海團日期混淆。",
      explain: "十二月團日期係2026年12月7日至11日。十月團則係2026年10月12日至19日。兩次都係 IT 比賽加分題，並非已確定學生交流團。",
      source: { tour: "印尼 學生科學比賽（十二月團）", fact: "性質：IT 比賽；十二月團日期：2026年12月7日至11日", field: "日期（兩次行程須分清）" }
    },
    {
      id: "gz-maker-kind",
      topic: "bonus",
      covers: ["gz-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「廣州 Maker Fair」喺官方安排入面嘅性質係？",
      options: ["IT 展覽", "IT 比賽", "姊妹學校交流", "Steam會議"],
      answer: "IT 展覽",
      hint: "呢項喺廣州舉行，官方性質屬於展覽；唔好當成廣州增城姊妹學校交流活動。",
      explain: "「廣州 Maker Fair」係 IT 展覽，日期係2026年10月16日至19日。呢項係加分題，並非已確定學生交流團。去廣州增城嘅學生交流團係「廣州增城姊妹學校交流活動」。",
      source: { tour: "廣州 Maker Fair", fact: "性質：IT 展覽；日期：2026年10月16日至19日", field: "活動性質" }
    },
    {
      id: "gz-maker-date",
      topic: "bonus",
      covers: ["gz-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「廣州 Maker Fair」嘅公布日期係？",
      options: [
        "2026年10月16日至19日",
        "2026年10月30日至11月1日",
        "2026年10月23日至26日",
        "2026年9月17日至21日"
      ],
      answer: "2026年10月16日至19日",
      hint: "呢項喺2026年10月中舉行，早過廣州增城姊妹學校交流活動。",
      explain: "「廣州 Maker Fair」日期係2026年10月16日至19日。2026年10月30日至11月1日係「廣州增城姊妹學校交流活動」。",
      source: { tour: "廣州 Maker Fair", fact: "性質：IT 展覽；日期：2026年10月16日至19日", field: "日期" }
    },
    {
      id: "drone-kind",
      topic: "bonus",
      covers: ["sz-drone"],
      bonus: true,
      q: "【比賽／展覽加分題】「深圳 無人機培訓」喺官方安排入面嘅性質係？",
      options: ["IT 比賽", "IT 展覽", "學生交流團", "姊妹學校交流"],
      answer: "IT 比賽",
      hint: "呢項喺深圳舉行，官方列作資訊科技比賽項目，唔是銀樂隊或光明姊妹學校嗰兩個學生交流團。",
      explain: "「深圳 無人機培訓」嘅官方性質係 IT 比賽，日期係2026年10月16日至20日。呢項係加分題，並非已確定學生交流團。",
      source: { tour: "深圳 無人機培訓", fact: "性質：IT 比賽；日期：2026年10月16日至20日", field: "活動性質" }
    },
    {
      id: "drone-date",
      topic: "bonus",
      covers: ["sz-drone"],
      bonus: true,
      q: "【比賽／展覽加分題】「深圳 無人機培訓」嘅公布日期係？",
      options: [
        "2026年10月16日至20日",
        "2026年9月15日至19日",
        "2026年10月28日至29日",
        "2026年10月16日至19日"
      ],
      answer: "2026年10月16日至20日",
      hint: "呢項喺2026年10月中舉行，結束日係20日，唔好同廣州 Maker Fair 嘅結束日混淆。",
      explain: "「深圳 無人機培訓」日期係2026年10月16日至20日。9月15日至19日係銀樂隊少青團；10月28日至29日係光明姊妹學校交流。",
      source: { tour: "深圳 無人機培訓", fact: "性質：IT 比賽；日期：2026年10月16日至20日", field: "日期" }
    },
    {
      id: "taipei-kind",
      topic: "bonus",
      covers: ["taipei-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「台北 Maker Fair」喺官方安排入面嘅性質係？",
      options: ["IT 展覽", "IT 比賽", "閱讀及歷史文化交流", "學生交流團"],
      answer: "IT 展覽",
      hint: "呢項喺台北舉行，官方性質屬於展覽；唔好當成12月嘅台灣閱讀及歷史文化交流團。",
      explain: "「台北 Maker Fair」係 IT 展覽，日期係2026年10月23日至26日。呢項係加分題，並非已確定學生交流團。台灣閱讀及歷史文化交流團則係2026年12月3日至6日。",
      source: { tour: "台北 Maker Fair", fact: "性質：IT 展覽；日期：2026年10月23日至26日", field: "活動性質" }
    },
    {
      id: "taipei-date",
      topic: "bonus",
      covers: ["taipei-maker"],
      bonus: true,
      q: "【比賽／展覽加分題】「台北 Maker Fair」嘅公布日期係？",
      options: [
        "2026年10月23日至26日",
        "2026年12月3日至6日",
        "2026年10月16日至19日",
        "2026年9月17日至21日"
      ],
      answer: "2026年10月23日至26日",
      hint: "呢項喺2026年10月下旬舉行，早過12月初嘅台灣閱讀及歷史文化交流團。",
      explain: "「台北 Maker Fair」日期係2026年10月23日至26日。2026年12月3日至6日係「台灣閱讀及歷史文化交流團」。",
      source: { tour: "台北 Maker Fair", fact: "性質：IT 展覽；日期：2026年10月23日至26日", field: "日期" }
    }
  ];

  /* 每局 12 題：11 個主線主題（覆蓋全部已確定學生交流團）+ 第 12 題加分題。 */
  const TOPICS = [
    { id: "nagoya", level: 1, ids: ["nagoya-country", "nagoya-date"] },
    { id: "place-easy-a", level: 2, ids: ["taiwan-place", "qingyuan-city"] },
    { id: "fuzhou", level: 3, ids: ["fuzhou-place", "fuzhou-nature"] },
    { id: "shenzhen-pair", level: 4, ids: ["sz-distinguish"] },
    { id: "zhangjiagang", level: 5, ids: ["zjg-nature", "zjg-date"] },
    { id: "harbin-changchun", level: 6, ids: ["harbin-cities", "harbin-region", "harbin-date"] },
    { id: "changsha-shanghai", level: 7, ids: ["cs-sh-diff"] },
    { id: "gz-zengcheng", level: 8, ids: ["zengcheng-date", "zengcheng-name"] },
    { id: "place-easy-b", level: 9, ids: ["taiwan-nature", "qingyuan-nature", "qingyuan-date"] },
    { id: "bett-uk", level: 10, ids: ["bett-year", "bett-date", "bett-country", "jan-2027"] },
    { id: "shenyang", level: 11, ids: ["shenyang-theme", "shenyang-city", "shenyang-year"] },
    { id: "bonus", level: 12, ids: [
      "seoul-place", "seoul-kind", "hackmit-place", "hackmit-kind",
      "id-oct-date", "id-dec-date", "gz-maker-kind", "gz-maker-date",
      "drone-kind", "drone-date", "taipei-kind", "taipei-date"
    ] }
  ];

  function byId(id) {
    return QUESTIONS.find((q) => q.id === id);
  }

  function shuffle(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function mulberry32(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      let x = t;
      x = Math.imul(x ^ (x >>> 15), x | 1);
      x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function prepareQuestion(q, rng) {
    const opts = shuffle(q.options, rng);
    return Object.assign({}, q, { options: opts });
  }

  /* 第 2 題同第 9 題要分別覆蓋台灣同清遠，避免同一局漏咗其中一處。 */
  function pickRound(seed) {
    const rng = mulberry32(seed == null ? (Math.random() * 0xffffffff) >>> 0 : seed);
    const usedIds = new Set();
    const picked = [];

    const preferTaiwanFirst = rng() < 0.5;
    const topicPicks = {};

    TOPICS.forEach((topic) => {
      let pool = topic.ids.filter((id) => !usedIds.has(id));
      if (topic.id === "place-easy-a") {
        pool = preferTaiwanFirst ? ["taiwan-place"] : ["qingyuan-city"];
      } else if (topic.id === "place-easy-b") {
        pool = preferTaiwanFirst
          ? ["qingyuan-nature", "qingyuan-date"]
          : ["taiwan-nature"];
      }
      const id = pool[Math.floor(rng() * pool.length)];
      usedIds.add(id);
      topicPicks[topic.id] = id;
      const q = byId(id);
      if (!q) throw new Error("Missing question: " + id);
      picked.push(prepareQuestion(q, rng));
    });

    return picked;
  }

  const data = {
    title: "環球學習挑戰｜誰是遊學百萬富翁",
    school: "萬鈞伯裘書院",
    event: "開放日 2026",
    LADDER,
    TOURS,
    QUESTIONS,
    TOPICS,
    byId,
    pickRound,
    shuffle,
    mulberry32
  };

  root.MKPC_MILLIONAIRE = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
