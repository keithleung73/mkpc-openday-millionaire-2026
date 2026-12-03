/* 環球學習挑戰｜誰是遊學百萬富翁
 * 題庫：世界著名旅遊景點常識，適合小五至小六。
 * 只問公開、眾所周知、可核對嘅地理同景點知識；不是學校行程題。
 * 事實來源為廣為人知嘅世界地理／景點常識（所在國家或城市、明顯特徵或用途、容易混淆嘅著名景點分別）。
 * 不用年份冷門 trivia、入場費、遊客量、爭議數據或未公布資訊。
 * 每題由同一物件提供中文（q / options / answer / hint / explain）同英文（qEn / optionsEn / answerEn / hintEn / explainEn），
 * 正確答案同難度帶不變；中英選項順序對應，方便核對。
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

  /* band: 1=Q1–Q3 易；2=Q4–Q6 中（Q6 保底前）；3=Q7–Q9 較難；4=Q10–Q12 最難但仍適合小五小六
   * landmarks: 同一局唔會重複同一景點（或本質相同嘅景點組，例如吉薩金字塔同獅身人面像）
   * region: asia | europe | americas | africa | oceania
   */
  const QUESTIONS = [
    /* ——— 第一帶（易）：非常著名景點嘅國家或城市 ——— */
    {
      id: "eiffel-country",
      band: 1,
      landmarks: ["eiffel"],
      region: "europe",
      q: "巴黎鐵塔（艾菲爾鐵塔）喺邊個國家？",
      options: ["法國", "意大利", "英國", "西班牙"],
      answer: "法國",
      hint: "呢座鐵塔喺歐洲一個以浪漫同藝術出名嘅國家，就喺呢個國家嘅首都。",
      explain: "巴黎鐵塔喺法國巴黎，係法國最著名嘅地標之一。",
      qEn: "In which country is the Eiffel Tower?",
      optionsEn: ["France", "Italy", "the UK", "Spain"],
      answerEn: "France",
      hintEn: "This iron tower stands in a European country famous for romance and art, in that country's capital city.",
      explainEn: "The Eiffel Tower is in Paris, France. It is one of France's most famous landmarks."
    },
    {
      id: "liberty-city",
      band: 1,
      landmarks: ["statue-liberty"],
      region: "americas",
      q: "自由神像喺邊個城市？",
      options: ["紐約", "倫敦", "悉尼", "里約熱內盧"],
      answer: "紐約",
      hint: "呢座雕像企喺美國東岸一個好大嘅港口城市，早期好多坐船到達嘅旅客都會見到佢。",
      explain: "自由神像喺美國紐約，係呢個城市最為人熟悉嘅地標之一。",
      qEn: "In which city is the Statue of Liberty?",
      optionsEn: ["New York", "London", "Sydney", "Rio de Janeiro"],
      answerEn: "New York",
      hintEn: "This statue stands in a large port city on the east coast of the United States. Many travellers arriving by ship used to see it first.",
      explainEn: "The Statue of Liberty is in New York, in the United States. It is one of the city's best-known landmarks."
    },
    {
      id: "wall-country",
      band: 1,
      landmarks: ["great-wall"],
      region: "asia",
      q: "萬里長城喺邊個國家？",
      options: ["中國", "日本", "印度", "韓國"],
      answer: "中國",
      hint: "呢度城牆非常長，同呢個東亞大國古代嘅防禦有關。",
      explain: "萬里長城喺中國，係全世界最著名嘅古代建築之一。",
      qEn: "In which country is the Great Wall?",
      optionsEn: ["China", "Japan", "India", "South Korea"],
      answerEn: "China",
      hintEn: "This very long wall is linked to the ancient defences of a large country in East Asia.",
      explainEn: "The Great Wall is in China. It is one of the most famous ancient structures in the world."
    },
    {
      id: "opera-country",
      band: 1,
      landmarks: ["sydney-opera"],
      region: "oceania",
      q: "悉尼歌劇院喺邊個國家？",
      options: ["澳洲", "紐西蘭", "英國", "美國"],
      answer: "澳洲",
      hint: "呢座白色、好似幾個貝殼疊埋嘅建築，喺南半球一個四面環海嘅大國。",
      explain: "悉尼歌劇院喺澳洲悉尼，係大洋洲最著名嘅地標之一。",
      qEn: "In which country is the Sydney Opera House?",
      optionsEn: ["Australia", "New Zealand", "the UK", "the USA"],
      answerEn: "Australia",
      hintEn: "This white building looks like a group of shells. It stands in a large country in the Southern Hemisphere that is surrounded by sea.",
      explainEn: "The Sydney Opera House is in Sydney, Australia. It is one of the most famous landmarks in Oceania."
    },
    {
      id: "bigben-city",
      band: 1,
      landmarks: ["big-ben"],
      region: "europe",
      q: "大笨鐘喺邊個城市？",
      options: ["倫敦", "巴黎", "羅馬", "柏林"],
      answer: "倫敦",
      hint: "呢座有大鐘面嘅高塔，喺英國首都一條好有名嘅河附近。",
      explain: "大笨鐘喺英國倫敦。大家通常用呢個名稱呼國會大廈旁邊嗰座鐘樓。",
      qEn: "In which city is Big Ben?",
      optionsEn: ["London", "Paris", "Rome", "Berlin"],
      answerEn: "London",
      hintEn: "This tall tower with a large clock face stands in the capital of the United Kingdom, near a famous river.",
      explainEn: "Big Ben is in London, in the United Kingdom. People usually use this name for the clock tower beside the Houses of Parliament."
    },
    {
      id: "fuji-country",
      band: 1,
      landmarks: ["fuji"],
      region: "asia",
      q: "富士山喺邊個國家？",
      options: ["日本", "韓國", "中國", "菲律賓"],
      answer: "日本",
      hint: "呢座外形好似倒轉雪糕筒嘅高山，係呢個東亞島國最出名嘅山。",
      explain: "富士山喺日本，係日本最著名、最具代表性嘅山。",
      qEn: "In which country is Mount Fuji?",
      optionsEn: ["Japan", "South Korea", "China", "the Philippines"],
      answerEn: "Japan",
      hintEn: "This high mountain looks a bit like an upside-down ice-cream cone. It is the most famous mountain in this East Asian island country.",
      explainEn: "Mount Fuji is in Japan. It is Japan's most famous and most iconic mountain."
    },
    {
      id: "pyramids-country",
      band: 1,
      landmarks: ["giza"],
      region: "africa",
      q: "吉薩金字塔群主要喺邊個國家？",
      options: ["埃及", "希臘", "意大利", "印度"],
      answer: "埃及",
      hint: "呢啲三角形古墓喺非洲東北部，同古代法老王文明有關。",
      explain: "吉薩金字塔喺埃及，係古埃及最著名嘅遺跡。",
      qEn: "In which country are the main Pyramids of Giza?",
      optionsEn: ["Egypt", "Greece", "Italy", "India"],
      answerEn: "Egypt",
      hintEn: "These triangle-shaped ancient tombs are in the north-east of Africa and are linked to the civilisation of the pharaohs.",
      explainEn: "The Pyramids of Giza are in Egypt. They are the most famous remains of ancient Egypt."
    },
    {
      id: "taipei101-city",
      band: 1,
      landmarks: ["taipei101"],
      region: "asia",
      q: "台北 101 喺邊個城市？",
      options: ["台北", "東京", "上海", "新加坡"],
      answer: "台北",
      hint: "呢座超高樓嘅名已經寫出佢喺邊個城市，位置喺台灣。",
      explain: "台北 101 喺台灣台北，係亞洲好著名嘅摩天大樓。",
      qEn: "In which city is Taipei 101?",
      optionsEn: ["Taipei", "Tokyo", "Shanghai", "Singapore"],
      answerEn: "Taipei",
      hintEn: "The name of this very tall building already tells you the city. It is in Taiwan.",
      explainEn: "Taipei 101 is in Taipei, Taiwan. It is a well-known skyscraper in Asia."
    },
    {
      id: "goldengate-country",
      band: 1,
      landmarks: ["golden-gate"],
      region: "americas",
      q: "金門大橋喺邊個國家？",
      options: ["美國", "英國", "澳洲", "加拿大"],
      answer: "美國",
      hint: "呢條橙紅色大橋喺北美洲西岸一個靠海嘅大城市附近。",
      explain: "金門大橋喺美國舊金山，係美國西岸好出名嘅大橋。",
      qEn: "In which country is the Golden Gate Bridge?",
      optionsEn: ["the USA", "the UK", "Australia", "Canada"],
      answerEn: "the USA",
      hintEn: "This orange-red bridge is near a large coastal city on the west coast of North America.",
      explainEn: "The Golden Gate Bridge is in San Francisco, in the United States. It is a famous bridge on the country's west coast."
    },
    {
      id: "colosseum-country",
      band: 1,
      landmarks: ["colosseum"],
      region: "europe",
      q: "羅馬競技場喺邊個國家？",
      options: ["意大利", "希臘", "法國", "西班牙"],
      answer: "意大利",
      hint: "呢座圓形古劇場喺南歐一個以古羅馬文明聞名嘅國家，就喺佢嘅首都。",
      explain: "羅馬競技場喺意大利羅馬，係古羅馬流傳至今日最著名嘅建築之一。",
      qEn: "In which country is the Colosseum?",
      optionsEn: ["Italy", "Greece", "France", "Spain"],
      answerEn: "Italy",
      hintEn: "This ancient circular arena is in a southern European country famous for ancient Rome, and it stands in that country's capital.",
      explainEn: "The Colosseum is in Rome, Italy. It is one of the most famous buildings left from ancient Rome."
    },
    {
      id: "merlion-city",
      band: 1,
      landmarks: ["merlion"],
      region: "asia",
      q: "魚尾獅喺邊個城市？",
      options: ["新加坡", "曼谷", "吉隆坡", "香港"],
      answer: "新加坡",
      hint: "呢座獅子頭、魚身嘅雕像，喺東南亞一個城市國家嘅海邊。",
      explain: "魚尾獅喺新加坡，係呢個城市國家最為人熟悉嘅標誌之一。",
      qEn: "In which city is the Merlion?",
      optionsEn: ["Singapore", "Bangkok", "Kuala Lumpur", "Hong Kong"],
      answerEn: "Singapore",
      hintEn: "This statue has a lion's head and a fish's body. It stands by the water in a city-state in Southeast Asia.",
      explainEn: "The Merlion is in Singapore. It is one of the best-known symbols of this city-state."
    },
    {
      id: "pearl-city",
      band: 1,
      landmarks: ["oriental-pearl"],
      region: "asia",
      q: "東方明珠廣播電視塔喺邊個城市？",
      options: ["上海", "北京", "廣州", "台北"],
      answer: "上海",
      hint: "呢座有一粒粒圓球嘅高塔，企喺中國一個沿海大都市、黃浦江附近。",
      explain: "東方明珠喺中國上海，企喺黃浦江畔，係上海最著名嘅地標之一。",
      qEn: "In which city is the Oriental Pearl Tower?",
      optionsEn: ["Shanghai", "Beijing", "Guangzhou", "Taipei"],
      answerEn: "Shanghai",
      hintEn: "This tall tower has large round balls along its body. It stands in a big coastal city in China, near the Huangpu River.",
      explainEn: "The Oriental Pearl Tower is in Shanghai, China. It stands by the Huangpu River and is one of Shanghai's most famous landmarks."
    },
    {
      id: "christ-country",
      band: 1,
      landmarks: ["christ-redeemer"],
      region: "americas",
      q: "里約熱內盧基督像喺邊個國家？",
      options: ["巴西", "秘魯", "墨西哥", "美國"],
      answer: "巴西",
      hint: "呢座張開雙臂嘅巨大雕像，喺南美洲一個以足球同森巴舞出名嘅國家。",
      explain: "里約熱內盧基督像喺巴西，企喺里約熱內盧一座山上，張開雙臂望住城市。",
      qEn: "In which country is the statue of Christ the Redeemer in Rio de Janeiro?",
      optionsEn: ["Brazil", "Peru", "Mexico", "the USA"],
      answerEn: "Brazil",
      hintEn: "This huge statue with open arms is in a South American country famous for football and samba.",
      explainEn: "Christ the Redeemer is in Brazil. It stands on a mountain in Rio de Janeiro, with its arms open towards the city."
    },
    {
      id: "londoneye-city",
      band: 1,
      landmarks: ["london-eye"],
      region: "europe",
      q: "「倫敦眼」呢個巨型摩天輪喺邊個城市？",
      options: ["倫敦", "巴黎", "紐約", "悉尼"],
      answer: "倫敦",
      hint: "呢個巨型摩天輪嘅名已經提示咗所在城市，佢喺英國首都一條大河嘅岸邊。",
      explain: "倫敦眼喺英國倫敦，係泰晤士河畔一個好出名嘅摩天輪。",
      qEn: "In which city is the London Eye, the giant Ferris wheel?",
      optionsEn: ["London", "Paris", "New York", "Sydney"],
      answerEn: "London",
      hintEn: "The name of this giant Ferris wheel already hints at the city. It stands beside a large river in the capital of the United Kingdom.",
      explainEn: "The London Eye is in London, in the United Kingdom. It is a famous Ferris wheel beside the River Thames."
    },
    {
      id: "victoriaharbour-place",
      band: 1,
      landmarks: ["victoria-harbour"],
      region: "asia",
      q: "維多利亞港喺邊度？",
      options: ["香港", "新加坡", "悉尼", "倫敦"],
      answer: "香港",
      hint: "呢個港口就喺我哋日常生活附近，兩岸有好多高樓，夜晚景色好出名。",
      explain: "維多利亞港喺香港，係香港最著名嘅海港同城市景色之一。",
      qEn: "Where is Victoria Harbour?",
      optionsEn: ["Hong Kong", "Singapore", "Sydney", "London"],
      answerEn: "Hong Kong",
      hintEn: "This harbour is close to everyday life here. Tall buildings stand on both sides, and the night view is very famous.",
      explainEn: "Victoria Harbour is in Hong Kong. It is one of Hong Kong's most famous harbour and city views."
    },
    {
      id: "niagara-continent",
      band: 1,
      landmarks: ["niagara"],
      region: "americas",
      q: "尼亞加拉瀑布喺邊個洲？",
      options: ["北美洲", "非洲", "歐洲", "大洋洲"],
      answer: "北美洲",
      hint: "呢個大瀑布唔係喺非洲，而係喺西半球一個由兩個國家接壤嘅地方。",
      explain: "尼亞加拉瀑布喺北美洲，位於加拿大同美國之間。",
      qEn: "On which continent is Niagara Falls?",
      optionsEn: ["North America", "Africa", "Europe", "Oceania"],
      answerEn: "North America",
      hintEn: "This great waterfall is not in Africa. It is in the Western Hemisphere, where two countries meet.",
      explainEn: "Niagara Falls is in North America. It lies between Canada and the United States."
    },

    /* ——— 第二帶（中）：再精準啲嘅城市／國家，或明顯特徵同用途 ——— */
    {
      id: "pisa-place",
      band: 2,
      landmarks: ["pisa"],
      region: "europe",
      q: "比薩斜塔喺邊個國家邊個城市？",
      options: ["意大利比薩", "意大利羅馬", "法國巴黎", "西班牙巴塞隆拿"],
      answer: "意大利比薩",
      hint: "呢座塔因為明顯向一邊傾斜而出名，佢唔係喺意大利首都。",
      explain: "比薩斜塔喺意大利比薩，因為塔身明顯傾斜而聞名世界。",
      qEn: "In which country and city is the Leaning Tower of Pisa?",
      optionsEn: ["Pisa, Italy", "Rome, Italy", "Paris, France", "Barcelona, Spain"],
      answerEn: "Pisa, Italy",
      hintEn: "This tower is famous because it clearly leans to one side. It is not in the capital of Italy.",
      explainEn: "The Leaning Tower of Pisa is in Pisa, Italy. It is world-famous because the tower clearly leans."
    },
    {
      id: "taj-country",
      band: 2,
      landmarks: ["taj-mahal"],
      region: "asia",
      q: "泰姬陵喺邊個國家？",
      options: ["印度", "柬埔寨", "泰國", "埃及"],
      answer: "印度",
      hint: "呢座白色大理石陵墓喺南亞，唔係東南亞，亦唔係非洲。",
      explain: "泰姬陵喺印度阿格拉，係一座好著名嘅白色大理石陵墓。",
      qEn: "In which country is the Taj Mahal?",
      optionsEn: ["India", "Cambodia", "Thailand", "Egypt"],
      answerEn: "India",
      hintEn: "This white marble tomb is in South Asia. It is not in Southeast Asia, and it is not in Africa.",
      explainEn: "The Taj Mahal is in Agra, India. It is a famous tomb built of white marble."
    },
    {
      id: "eiffel-material",
      band: 2,
      landmarks: ["eiffel"],
      region: "europe",
      q: "巴黎鐵塔（艾菲爾鐵塔）主要用咩建成？",
      options: ["鋼鐵", "大理石", "木材", "玻璃"],
      answer: "鋼鐵",
      hint: "呢座塔睇落係深色金屬骨架，可以行樓梯或坐升降機上去望城市。",
      explain: "巴黎鐵塔主要用鋼鐵建成，係一座可以登高望巴黎市景嘅高塔。",
      qEn: "What is the Eiffel Tower mainly made of?",
      optionsEn: ["steel", "marble", "wood", "glass"],
      answerEn: "steel",
      hintEn: "This tower looks like a dark metal frame. You can climb the stairs or take a lift to look out over the city.",
      explainEn: "The Eiffel Tower is mainly made of steel. It is a tall tower that people can climb to see the view of Paris."
    },
    {
      id: "opera-shape",
      band: 2,
      landmarks: ["sydney-opera"],
      region: "oceania",
      q: "悉尼歌劇院最容易認嘅外形，比較似咩？",
      options: ["白色貝殼", "三角形金字塔", "橙色大橋", "獅子魚身"],
      answer: "白色貝殼",
      hint: "佢嘅屋頂由幾塊彎曲、淺色嘅殼狀結構組成，就企喺海邊。",
      explain: "悉尼歌劇院最出名係個白色、好似貝殼或者船帆嘅屋頂，係用作表演嘅建築。",
      qEn: "The Sydney Opera House is easiest to recognise because its shape looks most like what?",
      optionsEn: [
        "white shells",
        "a triangle-shaped pyramid",
        "an orange-red bridge",
        "a lion with a fish body"
      ],
      answerEn: "white shells",
      hintEn: "Its roof is made of several curved, light-coloured shell-like parts, and it stands by the water.",
      explainEn: "The Sydney Opera House is best known for its white roof, which looks like shells or ship sails. It is a building used for performances."
    },
    {
      id: "goldengate-color",
      band: 2,
      landmarks: ["golden-gate"],
      region: "americas",
      q: "金門大橋最為人熟悉嘅顏色係？",
      options: ["橙紅色", "純白色", "金黃色", "深藍色"],
      answer: "橙紅色",
      hint: "雖然名叫「金門」，橋身並唔係金色，而係一種好醒目、偏暖嘅顏色。",
      explain: "金門大橋橋身係好容易認嘅橙紅色，橫跨美國舊金山附近嘅海峽。",
      qEn: "What is the best-known colour of the Golden Gate Bridge?",
      optionsEn: ["orange-red", "pure white", "golden yellow", "dark blue"],
      answerEn: "orange-red",
      hintEn: "Although its name has the word “Golden”, the bridge itself is not gold. It is a bright, warm colour that is easy to spot.",
      explainEn: "The Golden Gate Bridge is a very easy-to-recognise orange-red colour. It crosses a strait near San Francisco, in the United States."
    },
    {
      id: "bigben-use",
      band: 2,
      landmarks: ["big-ben"],
      region: "europe",
      q: "大笨鐘最主要係一件咩用途嘅建築？",
      options: ["鐘樓", "橋樑", "歌劇院", "摩天輪"],
      answer: "鐘樓",
      hint: "大家認得佢，多數因為高塔上面有幾個好大嘅鐘面。",
      explain: "大笨鐘其實係鐘嘅名字，大家通常用呢個名稱呼倫敦國會大廈旁邊嗰座鐘樓。",
      qEn: "What is Big Ben mainly used as?",
      optionsEn: ["a clock tower", "a bridge", "an opera house", "a Ferris wheel"],
      answerEn: "a clock tower",
      hintEn: "Most people recognise it because of the large clock faces near the top of a tall tower.",
      explainEn: "Big Ben is actually the name of the bell. People usually use this name for the clock tower beside the Houses of Parliament in London."
    },
    {
      id: "canyon-country",
      band: 2,
      landmarks: ["grand-canyon"],
      region: "americas",
      q: "大峽谷呢個自然奇觀主要喺邊個國家？",
      options: ["美國", "巴西", "澳洲", "埃及"],
      answer: "美國",
      hint: "呢個由河流長年切割岩石形成嘅巨大谷地，喺北美洲。",
      explain: "大峽谷主要喺美國，係由河流長年切割岩石而形成嘅巨大谷地。",
      qEn: "In which country is the natural wonder called the Grand Canyon mainly found?",
      optionsEn: ["the USA", "Brazil", "Australia", "Egypt"],
      answerEn: "the USA",
      hintEn: "This huge valley was formed as a river cut through rock over a very long time. It is in North America.",
      explainEn: "The Grand Canyon is mainly in the United States. It is a huge valley formed as a river cut through rock over a very long time."
    },
    {
      id: "reef-country",
      band: 2,
      landmarks: ["great-barrier"],
      region: "oceania",
      q: "大堡礁主要喺邊個國家附近嘅海域？",
      options: ["澳洲", "日本", "巴西", "南非"],
      answer: "澳洲",
      hint: "呢個超大型珊瑚礁喺南半球一個大國嘅東岸海域。",
      explain: "大堡礁喺澳洲東岸海域，係全世界最著名嘅珊瑚礁之一。",
      qEn: "Near which country is the Great Barrier Reef mainly found?",
      optionsEn: ["Australia", "Japan", "Brazil", "South Africa"],
      answerEn: "Australia",
      hintEn: "This very large coral reef is in the sea off the east coast of a large country in the Southern Hemisphere.",
      explainEn: "The Great Barrier Reef is in the sea off the east coast of Australia. It is one of the most famous coral reefs in the world."
    },
    {
      id: "forbidden-city",
      band: 2,
      landmarks: ["forbidden-city"],
      region: "asia",
      q: "紫禁城（故宮）喺中國邊個城市？",
      options: ["北京", "上海", "西安", "廣州"],
      answer: "北京",
      hint: "呢度以前係皇帝住嘅宮殿建築群，就喺而家中國嘅首都。",
      explain: "紫禁城又叫故宮，喺中國北京，以前係皇帝處理朝政同生活嘅宮殿。",
      qEn: "In which Chinese city is the Forbidden City (the Palace Museum)?",
      optionsEn: ["Beijing", "Shanghai", "Xi'an", "Guangzhou"],
      answerEn: "Beijing",
      hintEn: "This large group of palaces was once where the emperor lived. It is in the present-day capital of China.",
      explainEn: "The Forbidden City, also called the Palace Museum, is in Beijing, China. In the past it was the palace where the emperor lived and governed."
    },
    {
      id: "terracotta-city",
      band: 2,
      landmarks: ["terracotta"],
      region: "asia",
      q: "兵馬俑主要喺中國邊個城市出土同展出？",
      options: ["西安", "北京", "上海", "南京"],
      answer: "西安",
      hint: "呢啲陶製兵士同馬匹，同中國古代一位皇帝嘅陵墓有關，喺西北一個古都。",
      explain: "兵馬俑喺中國西安，係同秦始皇陵有關嘅陶製兵士同馬匹。",
      qEn: "In which Chinese city was the Terracotta Army mainly found and put on display?",
      optionsEn: ["Xi'an", "Beijing", "Shanghai", "Nanjing"],
      answerEn: "Xi'an",
      hintEn: "These clay soldiers and horses are linked to the tomb of an ancient Chinese emperor, in an old capital in the north-west.",
      explainEn: "The Terracotta Army is in Xi'an, China. The figures are clay soldiers and horses linked to the tomb of China's first emperor."
    },
    {
      id: "canton-tower-city",
      band: 2,
      landmarks: ["canton-tower"],
      region: "asia",
      q: "廣州塔（外號「小蠻腰」）喺邊個城市？",
      options: ["廣州", "深圳", "上海", "香港"],
      answer: "廣州",
      hint: "呢座高塔嘅正式名稱已經寫出城市，外形中間較幼，睇落好似扭咗一樣。",
      explain: "廣州塔喺中國廣州，因為外形中間較幼，好多人都叫佢「小蠻腰」。",
      qEn: "In which city is Canton Tower (nicknamed “Slim Waist”)?",
      optionsEn: ["Guangzhou", "Shenzhen", "Shanghai", "Hong Kong"],
      answerEn: "Guangzhou",
      hintEn: "The tower's name is linked to the city's older English name, Canton. It is thinner in the middle, as if it has been twisted.",
      explainEn: "Canton Tower is in Guangzhou, China. Because it is thinner in the middle, many people nickname it “Slim Waist”."
    },
    {
      id: "petronas-city",
      band: 2,
      landmarks: ["petronas"],
      region: "asia",
      q: "雙峰塔（兩座由空中天橋連住嘅高樓）喺邊個城市？",
      options: ["吉隆坡", "新加坡", "台北", "曼谷"],
      answer: "吉隆坡",
      hint: "呢兩座連住一齊嘅高樓喺馬來西亞嘅首都。",
      explain: "雙峰塔喺馬來西亞首都吉隆坡，係兩座由空中天橋連住嘅高樓。",
      qEn: "In which city are the Petronas Twin Towers (two tall buildings joined by a skybridge)?",
      optionsEn: ["Kuala Lumpur", "Singapore", "Taipei", "Bangkok"],
      answerEn: "Kuala Lumpur",
      hintEn: "These two connected towers stand in the capital of Malaysia.",
      explainEn: "The Petronas Twin Towers are in Kuala Lumpur, the capital of Malaysia. They are two tall buildings joined by a skybridge."
    },
    {
      id: "sphinx-country",
      band: 2,
      landmarks: ["giza"],
      region: "africa",
      q: "獅身人面像喺邊個國家？",
      options: ["埃及", "希臘", "印度", "中國"],
      answer: "埃及",
      hint: "呢座石像有人面同獅子身，就喺非洲東北部嗰啲大金字塔附近。",
      explain: "獅身人面像喺埃及吉薩，同附近嘅金字塔一齊，係古埃及好著名嘅遺跡。",
      qEn: "In which country is the Great Sphinx?",
      optionsEn: ["Egypt", "Greece", "India", "China"],
      answerEn: "Egypt",
      hintEn: "This stone statue has a human face and a lion's body. It stands near the great pyramids in the north-east of Africa.",
      explainEn: "The Great Sphinx is at Giza, in Egypt. Together with the nearby pyramids, it is a famous remain of ancient Egypt."
    },
    {
      id: "tablemountain-country",
      band: 2,
      landmarks: ["table-mountain"],
      region: "africa",
      q: "桌山（山頂睇落好平坦）主要喺邊個國家？",
      options: ["南非", "肯尼亞", "埃及", "澳洲"],
      answer: "南非",
      hint: "呢座山頂好平坦嘅山，喺非洲南端一個沿海城市後面。",
      explain: "桌山喺南非開普敦，因為山頂睇落好平坦，好似一張桌子而得名。",
      qEn: "In which country is Table Mountain, whose top looks very flat, mainly found?",
      optionsEn: ["South Africa", "Kenya", "Egypt", "Australia"],
      answerEn: "South Africa",
      hintEn: "This mountain with a very flat top stands behind a coastal city at the southern end of Africa.",
      explainEn: "Table Mountain is in Cape Town, South Africa. It is named for its flat top, which looks like a table."
    },
    {
      id: "kinkakuji-city",
      band: 2,
      landmarks: ["kinkakuji"],
      region: "asia",
      q: "金閣寺喺日本邊個城市？",
      options: ["京都", "東京", "大阪", "名古屋"],
      answer: "京都",
      hint: "呢座外面鋪咗金箔嘅寺廟，喺日本一個以古寺廟同庭園出名嘅古都，唔係而家嘅首都。",
      explain: "金閣寺喺日本京都，因為寺廟外層鋪咗金箔，睇落金光閃閃。",
      qEn: "In which Japanese city is Kinkaku-ji (the Golden Pavilion)?",
      optionsEn: ["Kyoto", "Tokyo", "Osaka", "Nagoya"],
      answerEn: "Kyoto",
      hintEn: "This temple is covered with gold leaf on the outside. It is in an old Japanese capital famous for historic temples and gardens, not the present-day capital.",
      explainEn: "Kinkaku-ji, the Golden Pavilion, is in Kyoto, Japan. The outside of the temple is covered with gold leaf, so it shines brightly."
    },
    {
      id: "harbin-ice",
      band: 2,
      landmarks: ["harbin-ice"],
      region: "asia",
      q: "以大型冰燈、雪雕同冰雪大世界出名嘅冰雪節，主要喺中國邊個城市舉辦？",
      options: ["哈爾濱", "北京", "上海", "深圳"],
      answer: "哈爾濱",
      hint: "呢個冰燈同雪雕節慶喺中國東北一個冬天非常寒冷嘅城市。",
      explain: "哈爾濱以冬天嘅冰燈、雪雕同冰雪大世界出名，喺中國東北部。",
      qEn: "Which Chinese city is best known for a winter festival of large ice lanterns, snow sculptures and an ice-and-snow world?",
      optionsEn: ["Harbin", "Beijing", "Shanghai", "Shenzhen"],
      answerEn: "Harbin",
      hintEn: "This ice-lantern and snow-sculpture festival is held in a north-eastern Chinese city where winter is extremely cold.",
      explainEn: "Harbin is famous for its winter ice lanterns, snow sculptures and Ice and Snow World. The city is in north-east China."
    },

    /* ——— 第三帶（較難）：容易混淆嘅著名景點配對或較易搞錯嘅所在地 ——— */
    {
      id: "opera-vs-bridge",
      band: 3,
      landmarks: ["sydney-opera","harbour-bridge"],
      region: "oceania",
      q: "悉尼歌劇院同悉尼海港大橋，點樣最容易分辨？",
      options: [
        "歌劇院係白色殼形建築，海港大橋係拱形鋼橋",
        "歌劇院係拱形鋼橋，海港大橋係白色殼形建築",
        "兩座都係白色殼形建築，只係顏色深淺唔同",
        "兩座都係橙色大橋，只係一條較長"
      ],
      answer: "歌劇院係白色殼形建築，海港大橋係拱形鋼橋",
      hint: "一個係海邊用嚟睇表演嘅建築，外形似殼；另一個係俾車同行人過海嘅大橋。",
      explain: "悉尼歌劇院係白色殼形嘅表演場地；悉尼海港大橋係一條拱形鋼橋。兩者一齊構成悉尼港口嘅著名景色。",
      qEn: "What is the easiest way to tell the Sydney Opera House and the Sydney Harbour Bridge apart?",
      optionsEn: [
        "The Opera House is a white, shell-shaped building; the Harbour Bridge is a steel arch bridge",
        "The Opera House is a steel arch bridge; the Harbour Bridge is a white, shell-shaped building",
        "Both are white, shell-shaped buildings, and they only differ in how dark the colour is",
        "Both are orange-red bridges, and one is simply longer"
      ],
      answerEn: "The Opera House is a white, shell-shaped building; the Harbour Bridge is a steel arch bridge",
      hintEn: "One is a building by the water used for performances, and it looks like shells. The other is a large bridge for cars and people to cross the harbour.",
      explainEn: "The Sydney Opera House is a white, shell-shaped place for performances. The Sydney Harbour Bridge is a steel arch bridge. Together they make up the famous view of Sydney Harbour."
    },
    {
      id: "pisa-vs-eiffel",
      band: 3,
      landmarks: ["pisa","eiffel"],
      region: "europe",
      q: "比薩斜塔同巴黎鐵塔，最大分別係？",
      options: ["比薩斜塔係傾斜嘅石塔，巴黎鐵塔係鋼鐵高塔", "比薩斜塔喺法國，巴黎鐵塔喺意大利", "兩座都喺法國，只係高度唔同", "兩座都係現代鋼鐵橋樑"],
      answer: "比薩斜塔係傾斜嘅石塔，巴黎鐵塔係鋼鐵高塔",
      hint: "一座因為明顯傾斜而出名；另一座係另一個國家首都入面嘅金屬高塔。",
      explain: "比薩斜塔喺意大利比薩，係一座明顯傾斜嘅石塔；巴黎鐵塔喺法國巴黎，係鋼鐵建成嘅高塔。",
      qEn: "What is the biggest difference between the Leaning Tower of Pisa and the Eiffel Tower?",
      optionsEn: [
        "The Leaning Tower of Pisa is a leaning stone tower; the Eiffel Tower is a tall steel tower",
        "The Leaning Tower of Pisa is in France; the Eiffel Tower is in Italy",
        "Both are in France, and they only differ in height",
        "Both are modern steel bridges"
      ],
      answerEn: "The Leaning Tower of Pisa is a leaning stone tower; the Eiffel Tower is a tall steel tower",
      hintEn: "One is famous because it clearly leans. The other is a metal tower in the capital of a different country.",
      explainEn: "The Leaning Tower of Pisa is in Pisa, Italy, and is a stone tower that clearly leans. The Eiffel Tower is in Paris, France, and is a tall tower made of steel."
    },
    {
      id: "christ-vs-liberty",
      band: 3,
      landmarks: ["christ-redeemer","statue-liberty"],
      region: "americas",
      q: "里約熱內盧基督像同紐約自由神像，點樣正確分辨？",
      options: ["基督像喺巴西，自由神像喺美國紐約", "基督像喺美國紐約，自由神像喺巴西", "兩座都喺美國，只係一座喺西岸", "兩座都喺巴西，只係一座企喺橋上"],
      answer: "基督像喺巴西，自由神像喺美國紐約",
      hint: "一座張開雙臂，企喺南美洲一座山上；另一座就喺北美洲一個大港口歡迎旅客。",
      explain: "里約熱內盧基督像喺巴西；自由神像喺美國紐約。兩座都係好著名嘅大型雕像，但所在國家同城市都唔同。",
      qEn: "How can you correctly tell Christ the Redeemer in Rio de Janeiro and the Statue of Liberty in New York apart?",
      optionsEn: [
        "Christ the Redeemer is in Brazil; the Statue of Liberty is in New York, in the USA",
        "Christ the Redeemer is in New York, in the USA; the Statue of Liberty is in Brazil",
        "Both are in the USA, and one is simply on the west coast",
        "Both are in Brazil, and one simply stands on a bridge"
      ],
      answerEn: "Christ the Redeemer is in Brazil; the Statue of Liberty is in New York, in the USA",
      hintEn: "One has open arms and stands on a mountain in South America. The other stands in a large harbour in North America, welcoming travellers.",
      explainEn: "Christ the Redeemer is in Brazil. The Statue of Liberty is in New York, in the United States. Both are famous giant statues, but they are in different countries and cities."
    },
    {
      id: "angkor-country",
      band: 3,
      landmarks: ["angkor"],
      region: "asia",
      q: "吳哥窟係邊個國家嘅著名古蹟？",
      options: ["柬埔寨", "泰國", "越南", "印度"],
      answer: "柬埔寨",
      hint: "呢座大型古老寺廟群喺東南亞，但唔係泰國，亦唔係越南。",
      explain: "吳哥窟喺柬埔寨，係東南亞好著名嘅古老寺廟遺跡。",
      qEn: "Angkor Wat is a famous historic site in which country?",
      optionsEn: ["Cambodia", "Thailand", "Vietnam", "India"],
      answerEn: "Cambodia",
      hintEn: "This large group of ancient temples is in Southeast Asia, but it is not in Thailand and not in Vietnam.",
      explainEn: "Angkor Wat is in Cambodia. It is a very famous ancient temple site in Southeast Asia."
    },
    {
      id: "machu-country",
      band: 3,
      landmarks: ["machu-picchu"],
      region: "americas",
      q: "馬丘比丘係邊個國家嘅著名古蹟？",
      options: ["秘魯", "巴西", "墨西哥", "埃及"],
      answer: "秘魯",
      hint: "呢度遺跡喺南美洲高山上，同印加文明有關，但唔係喺以基督像出名嗰個國家。",
      explain: "馬丘比丘喺秘魯，係印加文明喺高山上留下來嘅著名遺跡。",
      qEn: "Machu Picchu is a famous historic site in which country?",
      optionsEn: ["Peru", "Brazil", "Mexico", "Egypt"],
      answerEn: "Peru",
      hintEn: "These ruins stand high in the mountains of South America and are linked to the Inca civilisation. They are not in the country famous for the statue of Christ the Redeemer.",
      explainEn: "Machu Picchu is in Peru. It is a famous site left by the Inca civilisation, high in the mountains."
    },
    {
      id: "taipei101-vs-towers",
      band: 3,
      landmarks: ["taipei101"],
      region: "asia",
      q: "以下邊一項正確描述台北 101？",
      options: ["佢係台灣台北一座著名高樓", "佢係上海黃浦江畔一座有圓球嘅塔", "佢係吉隆坡兩座連住嘅雙子塔", "佢係廣州一座中間較幼嘅高塔"],
      answer: "佢係台灣台北一座著名高樓",
      hint: "呢座高樓嘅名入面有城市名，亦有一個數字。",
      explain: "台北 101 喺台灣台北。上海有圓球嘅係東方明珠，吉隆坡雙子塔係雙峰塔，廣州中間較幼嘅係廣州塔。",
      qEn: "Which of these correctly describes Taipei 101?",
      optionsEn: [
        "It is a famous tall building in Taipei, Taiwan",
        "It is a tower with round balls beside the Huangpu River in Shanghai",
        "It is a pair of joined twin towers in Kuala Lumpur",
        "It is a tall tower in Guangzhou that is thinner in the middle"
      ],
      answerEn: "It is a famous tall building in Taipei, Taiwan",
      hintEn: "The name of this tall building includes a city name and a number.",
      explainEn: "Taipei 101 is in Taipei, Taiwan. The tower with round balls in Shanghai is the Oriental Pearl Tower. The twin towers in Kuala Lumpur are the Petronas Twin Towers. The tower in Guangzhou that is thinner in the middle is Canton Tower."
    },
    {
      id: "towerbridge-vs-bigben",
      band: 3,
      landmarks: ["tower-bridge","big-ben"],
      region: "europe",
      q: "倫敦塔橋同大笨鐘，點樣最容易分辨？",
      options: ["塔橋係可以開合嘅橋，大笨鐘係有大鐘面嘅鐘樓", "塔橋係鐘樓，大笨鐘係可以開合嘅橋", "兩座都係巴黎塞納河上嘅橋", "兩座都喺紐約港口"],
      answer: "塔橋係可以開合嘅橋，大笨鐘係有大鐘面嘅鐘樓",
      hint: "一個用嚟過河，橋面必要時可以打開讓船經過；另一個係高塔上面有鐘。",
      explain: "倫敦塔橋係泰晤士河上一條可以開合嘅橋；大笨鐘則係國會大廈旁邊有大鐘面嘅鐘樓。",
      qEn: "What is the easiest way to tell Tower Bridge and Big Ben apart?",
      optionsEn: [
        "Tower Bridge is a bridge that can open; Big Ben is a clock tower with large clock faces",
        "Tower Bridge is a clock tower; Big Ben is a bridge that can open",
        "Both are bridges on the River Seine in Paris",
        "Both are in New York Harbour"
      ],
      answerEn: "Tower Bridge is a bridge that can open; Big Ben is a clock tower with large clock faces",
      hintEn: "One is used to cross a river, and the roadway can open to let ships through. The other is a tall tower with a clock.",
      explainEn: "Tower Bridge is a bridge on the River Thames that can open. Big Ben is the clock tower with large clock faces beside the Houses of Parliament."
    },
    {
      id: "sagrada-city",
      band: 3,
      landmarks: ["sagrada"],
      region: "europe",
      q: "聖家堂呢座有好多尖塔、外觀好特別嘅教堂，喺邊個城市？",
      options: ["巴塞隆拿", "馬德里", "羅馬", "巴黎"],
      answer: "巴塞隆拿",
      hint: "佢喺西班牙，但唔係首都，而係一個靠地中海、以獨特建築出名嘅城市。",
      explain: "聖家堂喺西班牙巴塞隆拿，係一座外觀好特別、至今仍在修建嘅教堂。",
      qEn: "In which city is the Sagrada Família, the church with many spires and a very unusual look?",
      optionsEn: ["Barcelona", "Madrid", "Rome", "Paris"],
      answerEn: "Barcelona",
      hintEn: "It is in Spain, but not in the capital. It is in a Mediterranean city famous for its unusual buildings.",
      explainEn: "The Sagrada Família is in Barcelona, Spain. It is a church with a very unusual look, and it is still being built."
    },
    {
      id: "acropolis-country",
      band: 3,
      landmarks: ["acropolis"],
      region: "europe",
      q: "雅典衛城同上面嘅帕特農神廟，喺邊個國家？",
      options: ["希臘", "意大利", "埃及", "土耳其"],
      answer: "希臘",
      hint: "呢啲古神廟喺南歐一個被視為西方古典文明源頭嘅國家，就喺佢嘅首都山上。",
      explain: "雅典衛城同帕特農神廟喺希臘雅典，係古希臘好著名嘅遺跡。",
      qEn: "In which country are the Acropolis of Athens and the Parthenon on top of it?",
      optionsEn: ["Greece", "Italy", "Egypt", "Turkey"],
      answerEn: "Greece",
      hintEn: "These ancient temples are in a southern European country often seen as a source of classical Western civilisation. They stand on a hill in its capital.",
      explainEn: "The Acropolis and the Parthenon are in Athens, Greece. They are famous remains of ancient Greece."
    },
    {
      id: "halong-country",
      band: 3,
      landmarks: ["ha-long"],
      region: "asia",
      q: "下龍灣呢個有好多石灰岩島嘅海上奇觀，喺邊個國家？",
      options: ["越南", "泰國", "菲律賓", "日本"],
      answer: "越南",
      hint: "呢個灣喺東南亞，靠近中國南邊一個形狀狹長嘅國家。",
      explain: "下龍灣喺越南，以海上一座座石灰岩島同奇岩出名。",
      qEn: "Ha Long Bay, a sea landscape with many limestone islands, is in which country?",
      optionsEn: ["Vietnam", "Thailand", "the Philippines", "Japan"],
      answerEn: "Vietnam",
      hintEn: "This bay is in Southeast Asia, in a long, narrow country just south of China.",
      explainEn: "Ha Long Bay is in Vietnam. It is famous for its limestone islands and unusual rock shapes in the sea."
    },
    {
      id: "gyeongbok-city",
      band: 3,
      landmarks: ["gyeongbokgung"],
      region: "asia",
      q: "景福宮呢座著名宮殿喺邊個城市？",
      options: ["首爾", "東京", "北京", "台北"],
      answer: "首爾",
      hint: "佢喺韓國首都，係朝鮮時代好有名嘅宮殿。",
      explain: "景福宮喺韓國首爾，係朝鮮時代好著名嘅宮殿。",
      qEn: "In which city is Gyeongbokgung Palace?",
      optionsEn: ["Seoul", "Tokyo", "Beijing", "Taipei"],
      answerEn: "Seoul",
      hintEn: "It is in the capital of South Korea, and it was a well-known royal palace in earlier times.",
      explainEn: "Gyeongbokgung Palace is in Seoul, South Korea. It is a famous historic royal palace."
    },
    {
      id: "grandpalace-city",
      band: 3,
      landmarks: ["grand-palace"],
      region: "asia",
      q: "泰國大皇宮主要喺邊個城市？",
      options: ["曼谷", "清邁", "新加坡", "金邊"],
      answer: "曼谷",
      hint: "佢喺泰國首都，建築金碧輝煌，附近仲有好出名嘅玉佛。",
      explain: "泰國大皇宮喺首都曼谷，係泰國好著名嘅皇家建築群。",
      qEn: "In which city is Thailand's Grand Palace mainly found?",
      optionsEn: ["Bangkok", "Chiang Mai", "Singapore", "Phnom Penh"],
      answerEn: "Bangkok",
      hintEn: "It is in the capital of Thailand. The buildings look very grand and golden, and a famous Emerald Buddha is nearby.",
      explainEn: "Thailand's Grand Palace is in the capital, Bangkok. It is a famous group of royal buildings in Thailand."
    },
    {
      id: "uluru-country",
      band: 3,
      landmarks: ["uluru"],
      region: "oceania",
      q: "烏魯魯（一座喺沙漠中間好巨大嘅紅岩石）喺邊個國家？",
      options: ["澳洲", "美國", "南非", "埃及"],
      answer: "澳洲",
      hint: "呢塊巨大紅岩喺南半球一個大國嘅內陸沙漠。",
      explain: "烏魯魯喺澳洲內陸，係一塊非常巨大、顏色偏紅嘅岩石，亦係當地原住民嘅神聖之地。",
      qEn: "In which country is Uluru, a huge red rock in the middle of the desert?",
      optionsEn: ["Australia", "the USA", "South Africa", "Egypt"],
      answerEn: "Australia",
      hintEn: "This huge red rock is in the inland desert of a large country in the Southern Hemisphere.",
      explainEn: "Uluru is in the inland of Australia. It is a huge reddish rock, and it is a sacred place for Aboriginal people there."
    },
    {
      id: "niagara-countries",
      band: 3,
      landmarks: ["niagara"],
      region: "americas",
      q: "尼亞加拉瀑布主要位於邊兩個國家之間？",
      options: ["加拿大同美國", "美國同墨西哥", "英國同法國", "巴西同秘魯"],
      answer: "加拿大同美國",
      hint: "呢個大瀑布喺北美洲東部，其中一邊係一個英語為主嘅大國，另一邊係佢北面嘅鄰國。",
      explain: "尼亞加拉瀑布位於加拿大同美國之間，係北美洲好著名嘅大瀑布。",
      qEn: "Between which two countries is Niagara Falls mainly found?",
      optionsEn: ["Canada and the USA", "the USA and Mexico", "the UK and France", "Brazil and Peru"],
      answerEn: "Canada and the USA",
      hintEn: "This great waterfall is in the east of North America. One side is a large mainly English-speaking country; the other is its neighbour to the north.",
      explainEn: "Niagara Falls lies between Canada and the United States. It is a famous great waterfall in North America."
    },
    {
      id: "pearl-vs-canton",
      band: 3,
      landmarks: ["oriental-pearl","canton-tower"],
      region: "asia",
      q: "東方明珠同廣州塔，點樣正確分辨？",
      options: [
        "東方明珠喺上海，塔身有幾粒大圓球；廣州塔喺廣州，外形中間較幼",
        "東方明珠喺廣州，廣州塔喺上海",
        "兩座都喺北京，只係一座較高",
        "兩座都喺台北，只係顏色唔同"
      ],
      answer: "東方明珠喺上海，塔身有幾粒大圓球；廣州塔喺廣州，外形中間較幼",
      hint: "一座企喺黃浦江附近，外形有圓球；另一座喺珠江附近，外號同腰身有關。",
      explain: "東方明珠喺上海，塔身有幾粒大圓球；廣州塔喺廣州，外形中間較幼，所以有「小蠻腰」此外號。",
      qEn: "How can you correctly tell the Oriental Pearl Tower and Canton Tower apart?",
      optionsEn: [
        "The Oriental Pearl Tower is in Shanghai and has several large balls on its body; Canton Tower is in Guangzhou and is thinner in the middle",
        "The Oriental Pearl Tower is in Guangzhou; Canton Tower is in Shanghai",
        "Both are in Beijing, and one is simply taller",
        "Both are in Taipei, and they only differ in colour"
      ],
      answerEn: "The Oriental Pearl Tower is in Shanghai and has several large balls on its body; Canton Tower is in Guangzhou and is thinner in the middle",
      hintEn: "One stands near the Huangpu River and has round balls on its body. The other stands near the Pearl River and has a nickname about its waist.",
      explainEn: "The Oriental Pearl Tower is in Shanghai and has several large balls on its body. Canton Tower is in Guangzhou and is thinner in the middle, which is why it has the nickname “Slim Waist”."
    },
    {
      id: "neuschwanstein-country",
      band: 3,
      landmarks: ["neuschwanstein"],
      region: "europe",
      q: "新天鵝堡呢座好似童話城堡嘅建築，喺邊個國家？",
      options: ["德國", "法國", "瑞士", "英國"],
      answer: "德國",
      hint: "呢座城堡喺中歐，唔係喺以巴黎鐵塔出名嘅國家，亦唔係喺阿爾卑斯山中間嗰個內陸國。",
      explain: "新天鵝堡喺德國，因為外形好似童話城堡而聞名。",
      qEn: "In which country is Neuschwanstein Castle, the building that looks like a fairy-tale castle?",
      optionsEn: ["Germany", "France", "Switzerland", "the UK"],
      answerEn: "Germany",
      hintEn: "This castle is in Central Europe. It is not in the country famous for the Eiffel Tower, and it is not in the landlocked country in the Alps.",
      explainEn: "Neuschwanstein Castle is in Germany. It is famous because it looks like a castle from a fairy tale."
    },
    {
      id: "victoriafalls-which",
      band: 3,
      landmarks: ["victoria-falls"],
      region: "africa",
      q: "以下邊個著名瀑布喺非洲？",
      options: ["維多利亞瀑布", "尼亞加拉瀑布", "伊瓜蘇瀑布", "天使瀑布"],
      answer: "維多利亞瀑布",
      hint: "正確嗰個喺非洲南部一條大河上，唔係喺北美洲，亦唔係南美洲。",
      explain: "維多利亞瀑布喺非洲，主要位於贊比亞同津巴布韋邊界。尼亞加拉瀑布喺北美洲，伊瓜蘇瀑布同天使瀑布則喺南美洲。",
      qEn: "Which of these famous waterfalls is in Africa?",
      optionsEn: ["Victoria Falls", "Niagara Falls", "Iguazu Falls", "Angel Falls"],
      answerEn: "Victoria Falls",
      hintEn: "The correct one is on a large river in southern Africa. It is not in North America, and it is not in South America.",
      explainEn: "Victoria Falls is in Africa, mainly on the border of Zambia and Zimbabwe. Niagara Falls is in North America. Iguazu Falls and Angel Falls are in South America."
    },

    /* ——— 第四帶（最難但仍適合小五小六）：稍準確嘅著名事實，不是偏僻冷知識 ——— */
    {
      id: "pyramids-nile",
      band: 4,
      landmarks: ["giza"],
      region: "africa",
      q: "埃及吉薩金字塔主要屬於邊個古文明嘅遺跡，並且靠近邊一條著名大河？",
      options: ["古埃及文明，靠近尼羅河", "古羅馬文明，靠近台伯河", "古希臘文明，靠近地中海島嶼", "印加文明，靠近亞馬遜河"],
      answer: "古埃及文明，靠近尼羅河",
      hint: "呢啲金字塔喺非洲東北部，附近有一條由南向北流入地中海、令兩岸可以耕田嘅大河。",
      explain: "吉薩金字塔屬於古埃及文明，附近就係尼羅河。",
      qEn: "The Pyramids of Giza in Egypt mainly belong to which ancient civilisation, and they stand near which famous river?",
      optionsEn: [
        "ancient Egyptian civilisation, near the Nile",
        "ancient Roman civilisation, near the Tiber",
        "ancient Greek civilisation, near Mediterranean islands",
        "Inca civilisation, near the Amazon"
      ],
      answerEn: "ancient Egyptian civilisation, near the Nile",
      hintEn: "These pyramids are in the north-east of Africa, near a great river that flows north into the Mediterranean and made farming possible on both banks.",
      explainEn: "The Pyramids of Giza belong to ancient Egyptian civilisation, and they stand near the Nile."
    },
    {
      id: "machu-civilization",
      band: 4,
      landmarks: ["machu-picchu"],
      region: "americas",
      q: "馬丘比丘主要係邊個古文明留下來嘅遺跡？",
      options: ["印加文明", "古埃及文明", "古羅馬文明", "瑪雅文明"],
      answer: "印加文明",
      hint: "呢度遺跡喺南美洲安第斯山區，唔係中美洲，亦唔係非洲。",
      explain: "馬丘比丘喺秘魯，係印加文明留下來嘅著名古城遺跡，位於高山上。",
      qEn: "Machu Picchu was mainly left behind by which ancient civilisation?",
      optionsEn: [
        "Inca civilisation",
        "ancient Egyptian civilisation",
        "ancient Roman civilisation",
        "Maya civilisation"
      ],
      answerEn: "Inca civilisation",
      hintEn: "These ruins are in the Andes Mountains of South America. They are not in Central America, and they are not in Africa.",
      explainEn: "Machu Picchu is in Peru. It is a famous ancient city left by the Inca civilisation, high in the mountains."
    },
    {
      id: "victoriafalls-border",
      band: 4,
      landmarks: ["victoria-falls"],
      region: "africa",
      q: "維多利亞瀑布主要位於非洲邊兩個國家嘅邊界？",
      options: ["贊比亞同津巴布韋", "埃及同蘇丹", "肯尼亞同坦桑尼亞", "南非同納米比亞"],
      answer: "贊比亞同津巴布韋",
      hint: "呢個大瀑布喺非洲南部，唔係喺金字塔所在嘅北非，亦唔係喺東非最高峰附近。",
      explain: "維多利亞瀑布主要位於贊比亞同津巴布韋嘅邊界，喺贊比西河上。",
      qEn: "On the border of which two African countries is Victoria Falls mainly found?",
      optionsEn: [
        "Zambia and Zimbabwe",
        "Egypt and Sudan",
        "Kenya and Tanzania",
        "South Africa and Namibia"
      ],
      answerEn: "Zambia and Zimbabwe",
      hintEn: "This great waterfall is in southern Africa. It is not in North Africa where the pyramids are, and it is not near Africa's highest mountain in the east.",
      explainEn: "Victoria Falls is mainly on the border of Zambia and Zimbabwe, on the Zambezi River."
    },
    {
      id: "kilimanjaro-country",
      band: 4,
      landmarks: ["kilimanjaro"],
      region: "africa",
      q: "非洲最高峰吉力馬扎羅山主要喺邊個國家？",
      options: ["坦桑尼亞", "肯尼亞", "南非", "埃及"],
      answer: "坦桑尼亞",
      hint: "呢座高山喺東非。好多人都會以為佢喺旁邊嗰個以草原野生動物出名嘅國家，但其實主峰唔係喺嗰度。",
      explain: "吉力馬扎羅山主要喺坦桑尼亞，雖然佢靠近肯尼亞邊界，但主峰並唔係喺肯尼亞。",
      qEn: "In which country is Mount Kilimanjaro, the highest mountain in Africa, mainly found?",
      optionsEn: ["Tanzania", "Kenya", "South Africa", "Egypt"],
      answerEn: "Tanzania",
      hintEn: "This high mountain is in East Africa. Many people think it is in the neighbouring country famous for grassland wildlife, but the main summit is not there.",
      explainEn: "Mount Kilimanjaro is mainly in Tanzania. It is close to the border with Kenya, but the main summit is not in Kenya."
    },
    {
      id: "colosseum-use",
      band: 4,
      landmarks: ["colosseum"],
      region: "europe",
      q: "羅馬競技場喺古時候最主要嘅用途係？",
      options: ["舉行公開表演同競技", "作為皇帝日常居住嘅宮殿", "作為跨河大橋", "作為天文觀測塔"],
      answer: "舉行公開表演同競技",
      hint: "呢度係一座圓形嘅大型場館，中間有表演場地，四周有好多層座位。",
      explain: "羅馬競技場喺古代主要用嚟舉行公開表演同競技，係一座大型圓形場館。",
      qEn: "In ancient times, what was the Colosseum mainly used for?",
      optionsEn: [
        "holding public shows and contests",
        "serving as the everyday palace where the emperor lived",
        "serving as a bridge across a river",
        "serving as a tower for watching the stars"
      ],
      answerEn: "holding public shows and contests",
      hintEn: "It is a large circular arena, with a performance space in the middle and many rows of seats all around.",
      explainEn: "In ancient times the Colosseum was mainly used for public shows and contests. It is a large circular arena."
    },
    {
      id: "forbidden-use",
      band: 4,
      landmarks: ["forbidden-city"],
      region: "asia",
      q: "北京紫禁城（故宮）喺古代最主要係用嚟做咩？",
      options: ["皇帝生活同處理朝政嘅宮殿", "防守邊疆嘅萬里城牆", "存放兵馬俑嘅地宮", "現代廣播電視塔"],
      answer: "皇帝生活同處理朝政嘅宮殿",
      hint: "呢度係一大片宮殿建築群，以前普通百姓唔可以隨便入去。",
      explain: "紫禁城喺古代係皇帝生活同處理朝政嘅宮殿，而家以故宮博物院形式開放參觀。",
      qEn: "In the past, what was the Forbidden City (the Palace Museum) in Beijing mainly used for?",
      optionsEn: [
        "a palace where the emperor lived and governed",
        "a very long wall for defending the frontier",
        "an underground palace for the Terracotta Army",
        "a modern radio and television tower"
      ],
      answerEn: "a palace where the emperor lived and governed",
      hintEn: "This is a huge group of palace buildings. In the past, ordinary people could not go in freely.",
      explainEn: "In the past the Forbidden City was the palace where the emperor lived and governed. Today it is open to visitors as the Palace Museum."
    },
    {
      id: "towerbridge-river",
      band: 4,
      landmarks: ["tower-bridge"],
      region: "europe",
      q: "倫敦塔橋橫跨邊一條著名嘅河？",
      options: ["泰晤士河", "塞納河", "萊茵河", "尼羅河"],
      answer: "泰晤士河",
      hint: "呢條河穿過英國首都，大笨鐘同倫敦眼都喺呢條河附近。",
      explain: "倫敦塔橋橫跨英國倫敦嘅泰晤士河。塞納河喺巴黎，萊茵河主要流經歐洲中部，尼羅河則喺非洲。",
      qEn: "Which famous river does Tower Bridge cross?",
      optionsEn: ["the River Thames", "the River Seine", "the Rhine", "the Nile"],
      answerEn: "the River Thames",
      hintEn: "This river runs through the capital of the United Kingdom. Big Ben and the London Eye are also near it.",
      explainEn: "Tower Bridge crosses the River Thames in London, in the United Kingdom. The Seine is in Paris, the Rhine flows mainly through central Europe, and the Nile is in Africa."
    },
    {
      id: "eiffel-river",
      band: 4,
      landmarks: ["eiffel"],
      region: "europe",
      q: "巴黎鐵塔附近流過、穿過巴黎市區嘅著名河流係？",
      options: ["塞納河", "泰晤士河", "多瑙河", "黃浦江"],
      answer: "塞納河",
      hint: "呢條河穿過法國首都，兩岸有好多著名博物館同橋樑。",
      explain: "塞納河穿過法國巴黎，巴黎鐵塔就喺呢條河附近。",
      qEn: "Which famous river flows through Paris, near the Eiffel Tower?",
      optionsEn: ["the River Seine", "the River Thames", "the Danube", "the Huangpu River"],
      answerEn: "the River Seine",
      hintEn: "This river runs through the capital of France. There are many famous museums and bridges along its banks.",
      explainEn: "The River Seine flows through Paris, France, and the Eiffel Tower stands nearby."
    },
    {
      id: "liberty-site",
      band: 4,
      landmarks: ["statue-liberty"],
      region: "americas",
      q: "自由神像主要企喺邊一類地方，歡迎早期坐船到美國嘅旅客？",
      options: ["紐約港口嘅一個島上", "舊金山金門大橋橋面", "大峽谷谷底", "尼亞加拉瀑布旁邊"],
      answer: "紐約港口嘅一個島上",
      hint: "雕像唔係企喺美國西岸，而係東岸一個大城市嘅出海口。",
      explain: "自由神像企喺美國紐約港口嘅一個島上，係早期坐船到達嘅旅客好熟悉嘅地標。",
      qEn: "Where does the Statue of Liberty mainly stand, welcoming early travellers who arrived in the United States by ship?",
      optionsEn: [
        "on an island in New York Harbour",
        "on the roadway of the Golden Gate Bridge in San Francisco",
        "at the bottom of the Grand Canyon",
        "beside Niagara Falls"
      ],
      answerEn: "on an island in New York Harbour",
      hintEn: "The statue does not stand on the west coast of the United States. It is at the harbour entrance of a large city on the east coast.",
      explainEn: "The Statue of Liberty stands on an island in New York Harbour, in the United States. It was a familiar landmark for early travellers who arrived by ship."
    },
    {
      id: "angkor-use",
      band: 4,
      landmarks: ["angkor"],
      region: "asia",
      q: "吳哥窟最初主要係一座咩用途嘅建築？",
      options: ["寺廟（宗教建築）", "火車站", "現代體育場", "跨海大橋"],
      answer: "寺廟（宗教建築）",
      hint: "呢度有好多石塔、回廊同浮雕，係東南亞一個古老王國留下嚟做禮拜同宗教用途嘅地方。",
      explain: "吳哥窟最初係一座寺廟，係柬埔寨好著名嘅宗教建築同古蹟。",
      qEn: "What was Angkor Wat first built mainly as?",
      optionsEn: [
        "a temple (a religious building)",
        "a railway station",
        "a modern sports stadium",
        "a bridge across the sea"
      ],
      answerEn: "a temple (a religious building)",
      hintEn: "There are many stone towers, corridors and carvings. It was a place for worship left by an ancient kingdom in Southeast Asia.",
      explainEn: "Angkor Wat was first built as a temple. It is a famous religious building and historic site in Cambodia."
    },
    {
      id: "wall-use",
      band: 4,
      landmarks: ["great-wall"],
      region: "asia",
      q: "萬里長城喺古代最主要嘅用途係？",
      options: ["防守同邊界防禦", "作為皇帝居住嘅宮殿", "作為橋樑過河", "一開始就為咗俾旅客參觀而起"],
      answer: "防守同邊界防禦",
      hint: "佢係一條好長嘅城牆同關口系統，同保護國家邊界有關。",
      explain: "萬里長城喺古代主要用嚟防守同邊界防禦，而家則係中國最著名嘅參觀景點之一。",
      qEn: "In ancient times, what was the Great Wall mainly used for?",
      optionsEn: [
        "defence and guarding the border",
        "a palace where the emperor lived",
        "a bridge for crossing a river",
        "it was first built so that travellers could visit it"
      ],
      answerEn: "defence and guarding the border",
      hintEn: "It is a very long system of walls and passes, and it was linked to protecting the country's border.",
      explainEn: "In ancient times the Great Wall was mainly used for defence and for guarding the border. Today it is one of China's most famous places to visit."
    },
    {
      id: "canyon-formation",
      band: 4,
      landmarks: ["grand-canyon"],
      region: "americas",
      q: "美國大峽谷主要係點樣形成嘅？",
      options: ["河流長年切割岩石", "近代人工挖掘", "火山一次爆出一條谷", "冰川喺海邊掘出嚟"],
      answer: "河流長年切割岩石",
      hint: "呢個過程好漫長，同一條流經谷地嘅河有關。",
      explain: "美國大峽谷主要係由河流長年切割岩石而形成嘅巨大谷地。",
      qEn: "How was the Grand Canyon in the United States mainly formed?",
      optionsEn: [
        "a river cut through the rock over a very long time",
        "people dug it out in modern times",
        "a volcano blasted out a valley in one go",
        "a glacier carved it out beside the sea"
      ],
      answerEn: "a river cut through the rock over a very long time",
      hintEn: "This process took a very long time, and it is linked to a river that runs through the valley.",
      explainEn: "The Grand Canyon in the United States is a huge valley mainly formed as a river cut through the rock over a very long time."
    },
    {
      id: "reef-composition",
      band: 4,
      landmarks: ["great-barrier"],
      region: "oceania",
      q: "大堡礁主要由咩組成？",
      options: ["珊瑚礁", "沙漠岩石", "人工填海", "冰河"],
      answer: "珊瑚礁",
      hint: "佢喺溫暖嘅淺海，同海洋生物建造嘅石灰質結構有關。",
      explain: "大堡礁主要由珊瑚礁組成，喺澳洲東岸溫暖嘅淺海。",
      qEn: "What is the Great Barrier Reef mainly made of?",
      optionsEn: ["coral reefs", "desert rock", "land filled in by people", "glaciers"],
      answerEn: "coral reefs",
      hintEn: "It is in warm, shallow seas, and it is linked to limestone structures built by sea life.",
      explainEn: "The Great Barrier Reef is mainly made of coral reefs. It lies in the warm, shallow seas off the east coast of Australia."
    },
    {
      id: "opera-site",
      band: 4,
      landmarks: ["sydney-opera"],
      region: "oceania",
      q: "悉尼歌劇院主要企喺邊一類位置？",
      options: ["港口旁邊", "沙漠中間", "高山頂上", "大峽谷谷底"],
      answer: "港口旁邊",
      hint: "呢座白色殼形建築附近係水面同城市，唔係喺內陸沙漠或山谷深處。",
      explain: "悉尼歌劇院企喺澳洲悉尼嘅港口旁邊，同海港大橋一齊構成港口美景。",
      qEn: "Where does the Sydney Opera House mainly stand?",
      optionsEn: [
        "beside the harbour",
        "in the middle of a desert",
        "on a high mountain top",
        "at the bottom of a great canyon"
      ],
      answerEn: "beside the harbour",
      hintEn: "This white, shell-shaped building is near water and the city. It is not in an inland desert or deep in a valley.",
      explainEn: "The Sydney Opera House stands beside the harbour in Sydney, Australia. Together with the Harbour Bridge, it makes up the famous harbour view."
    },
    {
      id: "bund-view",
      band: 4,
      landmarks: ["the-bund"],
      region: "asia",
      q: "上海外灘最為人熟悉嘅景色係？",
      options: ["沿黃浦江一排歷史建築，對岸有現代高樓", "一整條萬里城牆", "一圈直立巨石", "沙漠中間嘅巨大紅岩"],
      answer: "沿黃浦江一排歷史建築，對岸有現代高樓",
      hint: "呢度喺中國一個沿海大都市嘅江邊，一邊係較舊嘅大樓，對面係新發展嘅高樓同塔。",
      explain: "上海外灘沿住黃浦江，一邊係歷史建築，對岸可見現代高樓，係上海好著名嘅景色。",
      qEn: "What is the best-known view of the Bund in Shanghai?",
      optionsEn: [
        "a row of historic buildings along the Huangpu River, with modern towers on the other side",
        "one long stretch of the Great Wall",
        "a ring of standing stones",
        "a huge red rock in the middle of a desert"
      ],
      answerEn: "a row of historic buildings along the Huangpu River, with modern towers on the other side",
      hintEn: "This place is along the river in a large coastal city in China. One side has older buildings, and the opposite side has newer towers.",
      explainEn: "The Bund in Shanghai runs along the Huangpu River. On one side are historic buildings, and across the river you can see modern towers. It is a famous view of Shanghai."
    },
    {
      id: "stonehenge-country",
      band: 4,
      landmarks: ["stonehenge"],
      region: "europe",
      q: "巨石陣（一圈直立大石）喺邊個國家？",
      options: ["英國", "法國", "埃及", "意大利"],
      answer: "英國",
      hint: "呢圈大石喺西歐一個島國，同大笨鐘唔喺同一個城市，但係同一個國家。",
      explain: "巨石陣喺英國，係一圈非常古老嘅直立大石，同倫敦唔喺同一個地方。",
      qEn: "In which country is Stonehenge, the ring of large standing stones?",
      optionsEn: ["the UK", "France", "Egypt", "Italy"],
      answerEn: "the UK",
      hintEn: "This ring of stones is in an island country in Western Europe. It is not in the same city as Big Ben, but it is in the same country.",
      explainEn: "Stonehenge is in the United Kingdom. It is a very ancient ring of large standing stones, and it is not in the same place as London."
    }
  ];

  function byId(id) {
    return QUESTIONS.find((q) => q.id === id);
  }

  function questionsByBand(band) {
    return QUESTIONS.filter((q) => q.band === band);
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

  /* 中英選項一齊按同一順序洗牌，避免答案對唔上。 */
  function prepareQuestion(q, rng) {
    const idxs = shuffle(q.options.map((_, i) => i), rng);
    return Object.assign({}, q, {
      options: idxs.map((i) => q.options[i]),
      optionsEn: idxs.map((i) => q.optionsEn[i])
    });
  }

  /* 每局 12 題：四個難度帶各抽 3 題。
   * 同一局唔重複同一景點；抽題時優先補齊未出現過嘅大洲／地區，令一局盡量跨越多個地區。 */
  function pickRound(seed) {
    const rng = mulberry32(seed == null ? (Math.random() * 0xffffffff) >>> 0 : seed);
    const usedLandmarks = new Set();
    const picked = [];

    function pickFromBand(band, need) {
      const pool = shuffle(questionsByBand(band), rng);
      const chosen = [];

      function available() {
        return pool.filter((q) => {
          if (chosen.some((c) => c.id === q.id)) return false;
          return q.landmarks.every((m) => !usedLandmarks.has(m));
        });
      }

      while (chosen.length < need) {
        const cand = available();
        if (!cand.length) {
          throw new Error("Band " + band + " 無法抽夠題（景點唔重複）");
        }
        const regionCounts = {};
        picked.concat(chosen).forEach((q) => {
          regionCounts[q.region] = (regionCounts[q.region] || 0) + 1;
        });
        let min = Infinity;
        cand.forEach((q) => {
          const c = regionCounts[q.region] || 0;
          if (c < min) min = c;
        });
        const best = cand.filter((q) => (regionCounts[q.region] || 0) === min);
        const q = best[0];
        chosen.push(q);
        q.landmarks.forEach((m) => usedLandmarks.add(m));
      }
      return chosen;
    }

    [1, 2, 3, 4].forEach((band) => {
      pickFromBand(band, 3).forEach((q) => {
        picked.push(prepareQuestion(q, rng));
      });
    });

    return picked;
  }

  const data = {
    title: "環球學習挑戰｜誰是遊學百萬富翁",
    titleEn: "Global Learning Challenge | Who Wants to Be a Study-Tour Millionaire",
    school: "萬鈞伯裘書院",
    schoolEn: "Man Kwan Pak Kau College",
    event: "開放日 2026",
    eventEn: "Open Day 2026",
    LADDER,
    QUESTIONS,
    BANDS: [1, 2, 3, 4],
    PER_BAND: 3,
    byId,
    questionsByBand,
    pickRound,
    prepareQuestion,
    shuffle,
    mulberry32
  };

  root.MKPC_MILLIONAIRE = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
