/* 環球學習挑戰｜誰是遊學百萬富翁
 * 題庫：世界著名旅遊景點常識，適合小五至小六。
 * 只問公開、眾所周知、可核對嘅地理同景點知識；不是學校行程題。
 * 事實來源為廣為人知嘅世界地理／景點常識（所在國家或城市、明顯特徵或用途、容易混淆嘅著名景點分別）。
 * 不用年份冷門 trivia、入場費、遊客量、爭議數據或未公布資訊。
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
      explain: "巴黎鐵塔喺法國巴黎，係法國最著名嘅地標之一。"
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
      explain: "自由神像喺美國紐約，係呢個城市最為人熟悉嘅地標之一。"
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
      explain: "萬里長城喺中國，係全世界最著名嘅古代建築之一。"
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
      explain: "悉尼歌劇院喺澳洲悉尼，係大洋洲最著名嘅地標之一。"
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
      explain: "大笨鐘喺英國倫敦。大家通常用呢個名稱呼國會大廈旁邊嗰座鐘樓。"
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
      explain: "富士山喺日本，係日本最著名、最具代表性嘅山。"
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
      explain: "吉薩金字塔喺埃及，係古埃及最著名嘅遺跡。"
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
      explain: "台北 101 喺台灣台北，係亞洲好著名嘅摩天大樓。"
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
      explain: "金門大橋喺美國舊金山，係美國西岸好出名嘅大橋。"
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
      explain: "羅馬競技場喺意大利羅馬，係古羅馬流傳至今日最著名嘅建築之一。"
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
      explain: "魚尾獅喺新加坡，係呢個城市國家最為人熟悉嘅標誌之一。"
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
      explain: "東方明珠喺中國上海，企喺黃浦江畔，係上海最著名嘅地標之一。"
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
      explain: "里約熱內盧基督像喺巴西，企喺里約熱內盧一座山上，張開雙臂望住城市。"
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
      explain: "倫敦眼喺英國倫敦，係泰晤士河畔一個好出名嘅摩天輪。"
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
      explain: "維多利亞港喺香港，係香港最著名嘅海港同城市景色之一。"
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
      explain: "尼亞加拉瀑布喺北美洲，位於加拿大同美國之間。"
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
      explain: "比薩斜塔喺意大利比薩，因為塔身明顯傾斜而聞名世界。"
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
      explain: "泰姬陵喺印度阿格拉，係一座好著名嘅白色大理石陵墓。"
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
      explain: "巴黎鐵塔主要用鋼鐵建成，係一座可以登高望巴黎市景嘅高塔。"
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
      explain: "悉尼歌劇院最出名係個白色、好似貝殼或者船帆嘅屋頂，係用作表演嘅建築。"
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
      explain: "金門大橋橋身係好容易認嘅橙紅色，橫跨美國舊金山附近嘅海峽。"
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
      explain: "大笨鐘其實係鐘嘅名字，大家通常用呢個名稱呼倫敦國會大廈旁邊嗰座鐘樓。"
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
      explain: "大峽谷主要喺美國，係由河流長年切割岩石而形成嘅巨大谷地。"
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
      explain: "大堡礁喺澳洲東岸海域，係全世界最著名嘅珊瑚礁之一。"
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
      explain: "紫禁城又叫故宮，喺中國北京，以前係皇帝處理朝政同生活嘅宮殿。"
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
      explain: "兵馬俑喺中國西安，係同秦始皇陵有關嘅陶製兵士同馬匹。"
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
      explain: "廣州塔喺中國廣州，因為外形中間較幼，好多人都叫佢「小蠻腰」。"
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
      explain: "雙峰塔喺馬來西亞首都吉隆坡，係兩座由空中天橋連住嘅高樓。"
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
      explain: "獅身人面像喺埃及吉薩，同附近嘅金字塔一齊，係古埃及好著名嘅遺跡。"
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
      explain: "桌山喺南非開普敦，因為山頂睇落好平坦，好似一張桌子而得名。"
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
      explain: "金閣寺喺日本京都，因為寺廟外層鋪咗金箔，睇落金光閃閃。"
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
      explain: "哈爾濱以冬天嘅冰燈、雪雕同冰雪大世界出名，喺中國東北部。"
    },

    /* ——— 第三帶（較難）：容易混淆嘅著名景點配對或較易搞錯嘅所在地 ——— */
    {
      id: "opera-vs-bridge",
      band: 3,
      landmarks: ["sydney-opera", "harbour-bridge"],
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
      explain: "悉尼歌劇院係白色殼形嘅表演場地；悉尼海港大橋係一條拱形鋼橋。兩者一齊構成悉尼港口嘅著名景色。"
    },
    {
      id: "pisa-vs-eiffel",
      band: 3,
      landmarks: ["pisa", "eiffel"],
      region: "europe",
      q: "比薩斜塔同巴黎鐵塔，最大分別係？",
      options: [
        "比薩斜塔係傾斜嘅石塔，巴黎鐵塔係鋼鐵高塔",
        "比薩斜塔喺法國，巴黎鐵塔喺意大利",
        "兩座都喺法國，只係高度唔同",
        "兩座都係現代鋼鐵橋樑"
      ],
      answer: "比薩斜塔係傾斜嘅石塔，巴黎鐵塔係鋼鐵高塔",
      hint: "一座因為明顯傾斜而出名；另一座係另一個國家首都入面嘅金屬高塔。",
      explain: "比薩斜塔喺意大利比薩，係一座明顯傾斜嘅石塔；巴黎鐵塔喺法國巴黎，係鋼鐵建成嘅高塔。"
    },
    {
      id: "christ-vs-liberty",
      band: 3,
      landmarks: ["christ-redeemer", "statue-liberty"],
      region: "americas",
      q: "里約熱內盧基督像同紐約自由神像，點樣正確分辨？",
      options: [
        "基督像喺巴西，自由神像喺美國紐約",
        "基督像喺美國紐約，自由神像喺巴西",
        "兩座都喺美國，只係一座喺西岸",
        "兩座都喺巴西，只係一座企喺橋上"
      ],
      answer: "基督像喺巴西，自由神像喺美國紐約",
      hint: "一座張開雙臂，企喺南美洲一座山上；另一座就喺北美洲一個大港口歡迎旅客。",
      explain: "里約熱內盧基督像喺巴西；自由神像喺美國紐約。兩座都係好著名嘅大型雕像，但所在國家同城市都唔同。"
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
      explain: "吳哥窟喺柬埔寨，係東南亞好著名嘅古老寺廟遺跡。"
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
      explain: "馬丘比丘喺秘魯，係印加文明喺高山上留下來嘅著名遺跡。"
    },
    {
      id: "taipei101-vs-towers",
      band: 3,
      landmarks: ["taipei101"],
      region: "asia",
      q: "以下邊一項正確描述台北 101？",
      options: [
        "佢係台灣台北一座著名高樓",
        "佢係上海黃浦江畔一座有圓球嘅塔",
        "佢係吉隆坡兩座連住嘅雙子塔",
        "佢係廣州一座中間較幼嘅高塔"
      ],
      answer: "佢係台灣台北一座著名高樓",
      hint: "呢座高樓嘅名入面有城市名，亦有一個數字。",
      explain: "台北 101 喺台灣台北。上海有圓球嘅係東方明珠，吉隆坡雙子塔係雙峰塔，廣州中間較幼嘅係廣州塔。"
    },
    {
      id: "towerbridge-vs-bigben",
      band: 3,
      landmarks: ["tower-bridge", "big-ben"],
      region: "europe",
      q: "倫敦塔橋同大笨鐘，點樣最容易分辨？",
      options: [
        "塔橋係可以開合嘅橋，大笨鐘係有大鐘面嘅鐘樓",
        "塔橋係鐘樓，大笨鐘係可以開合嘅橋",
        "兩座都係巴黎塞納河上嘅橋",
        "兩座都喺紐約港口"
      ],
      answer: "塔橋係可以開合嘅橋，大笨鐘係有大鐘面嘅鐘樓",
      hint: "一個用嚟過河，橋面必要時可以打開讓船經過；另一個係高塔上面有鐘。",
      explain: "倫敦塔橋係泰晤士河上一條可以開合嘅橋；大笨鐘則係國會大廈旁邊有大鐘面嘅鐘樓。"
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
      explain: "聖家堂喺西班牙巴塞隆拿，係一座外觀好特別、至今仍在修建嘅教堂。"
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
      explain: "雅典衛城同帕特農神廟喺希臘雅典，係古希臘好著名嘅遺跡。"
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
      explain: "下龍灣喺越南，以海上一座座石灰岩島同奇岩出名。"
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
      explain: "景福宮喺韓國首爾，係朝鮮時代好著名嘅宮殿。"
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
      explain: "泰國大皇宮喺首都曼谷，係泰國好著名嘅皇家建築群。"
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
      explain: "烏魯魯喺澳洲內陸，係一塊非常巨大、顏色偏紅嘅岩石，亦係當地原住民嘅神聖之地。"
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
      explain: "尼亞加拉瀑布位於加拿大同美國之間，係北美洲好著名嘅大瀑布。"
    },
    {
      id: "pearl-vs-canton",
      band: 3,
      landmarks: ["oriental-pearl", "canton-tower"],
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
      explain: "東方明珠喺上海，塔身有幾粒大圓球；廣州塔喺廣州，外形中間較幼，所以有「小蠻腰」此外號。"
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
      explain: "新天鵝堡喺德國，因為外形好似童話城堡而聞名。"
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
      explain: "維多利亞瀑布喺非洲，主要位於贊比亞同津巴布韋邊界。尼亞加拉瀑布喺北美洲，伊瓜蘇瀑布同天使瀑布則喺南美洲。"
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
      explain: "吉薩金字塔屬於古埃及文明，附近就係尼羅河。"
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
      explain: "馬丘比丘喺秘魯，係印加文明留下來嘅著名古城遺跡，位於高山上。"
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
      explain: "維多利亞瀑布主要位於贊比亞同津巴布韋嘅邊界，喺贊比西河上。"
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
      explain: "吉力馬扎羅山主要喺坦桑尼亞，雖然佢靠近肯尼亞邊界，但主峰並唔係喺肯尼亞。"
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
      explain: "羅馬競技場喺古代主要用嚟舉行公開表演同競技，係一座大型圓形場館。"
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
      explain: "紫禁城喺古代係皇帝生活同處理朝政嘅宮殿，而家以故宮博物院形式開放參觀。"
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
      explain: "倫敦塔橋橫跨英國倫敦嘅泰晤士河。塞納河喺巴黎，萊茵河主要流經歐洲中部，尼羅河則喺非洲。"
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
      explain: "塞納河穿過法國巴黎，巴黎鐵塔就喺呢條河附近。"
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
      explain: "自由神像企喺美國紐約港口嘅一個島上，係早期坐船到達嘅旅客好熟悉嘅地標。"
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
      explain: "吳哥窟最初係一座寺廟，係柬埔寨好著名嘅宗教建築同古蹟。"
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
      explain: "萬里長城喺古代主要用嚟防守同邊界防禦，而家則係中國最著名嘅參觀景點之一。"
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
      explain: "美國大峽谷主要係由河流長年切割岩石而形成嘅巨大谷地。"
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
      explain: "大堡礁主要由珊瑚礁組成，喺澳洲東岸溫暖嘅淺海。"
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
      explain: "悉尼歌劇院企喺澳洲悉尼嘅港口旁邊，同海港大橋一齊構成港口美景。"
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
      explain: "上海外灘沿住黃浦江，一邊係歷史建築，對岸可見現代高樓，係上海好著名嘅景色。"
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
      explain: "巨石陣喺英國，係一圈非常古老嘅直立大石，同倫敦唔喺同一個地方。"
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

  function prepareQuestion(q, rng) {
    const opts = shuffle(q.options, rng);
    return Object.assign({}, q, { options: opts });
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
    school: "萬鈞伯裘書院",
    event: "開放日 2026",
    LADDER,
    QUESTIONS,
    BANDS: [1, 2, 3, 4],
    PER_BAND: 3,
    byId,
    questionsByBand,
    pickRound,
    shuffle,
    mulberry32
  };

  root.MKPC_MILLIONAIRE = data;
  if (typeof module !== "undefined" && module.exports) module.exports = data;
})(typeof window !== "undefined" ? window : globalThis);
