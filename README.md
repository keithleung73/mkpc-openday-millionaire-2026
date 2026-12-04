# 環球學習挑戰｜誰是遊學百萬富翁

# Global Learning Challenge | Who Wants to Be a Study-Tour Millionaire

萬鈞伯裘書院（Man Kwan Pak Kau College）開放日（2026年12月4至5日）知識問答遊戲。形式參考「百萬富翁」：四選一、積分階梯遞增、有限次數提示。適合小五至小六參觀同學即場遊玩，亦可課堂重玩。

同一套 PWA 提供**繁體中文**同**英文**完整介面。首頁有清楚嘅「中文」／「English」切換掣，**預設係中文**。語言選擇會記喺呢部裝置嘅 `localStorage`（鍵名：`mkpc-millionaire-2026-lang`），唔會上傳，亦唔會收集個人資料。切換後整個介面、題目、選項、提示、解釋、救援同完成畫面都會跟所選語言；若遊戲進行中切換，會翻譯同一條題，唔會換題或重開一局。

This is one PWA with a full Chinese and a full English interface. The home screen has a clear **中文 / English** switch. **Chinese is the default.** The language choice is saved in `localStorage` on this device only. No personal data is collected.

**本題目係世界著名旅遊景點常識問答，不是學校行程題。** 題目只問公開、眾所周知、可核對嘅地理同景點知識，例如景點位於邊個國家或城市、明顯特徵或用途，以及點樣分辨容易混淆嘅著名景點。並非官方試題。

積分只屬虛擬「環球學習積分」（virtual Global Learning points），並非真實獎金，亦冇兌換承諾。遊戲不收集個人資料、不用登入、不顯示老師或學生姓名、成績亦不會上載。完成本遊戲並非必須蓋印；英文版同樣不會要求蓋印。

歡迎參觀環球自主學習計劃攤位（Global Self-Directed Learning Programme stall）。

## 點樣用 / How to try it

### 建議：用本機靜態伺服器（iPad／電腦都得）

喺呢個資料夾開啟終端機，然後執行：

```bash
python3 -m http.server 8080
```

再用 Safari 或 Chrome 打開：

`http://本機網址:8080/`

預設會見到中文介面。要直接示範英文介面，可以：

- 喺首頁撳 **English**；或
- 打開 `http://本機網址:8080/?lang=en`

iPad 同部電腦喺同一網絡時，用電腦嘅區域網 IP 取代「本機網址」。之後可喺 Safari 用「加到主畫面」，當作業面 App（PWA）。預設會註冊 service worker，支援離線重玩。切換語言時，加到主畫面嘅顯示名稱會跟 `manifest.webmanifest`（中文）或 `manifest-en.webmanifest`（英文）。

**攤位 iPad 如果之前開過 v4：** 積分階梯已加大（快取 `openday-millionaire-2026-v5`）。舊主畫面可能仍顯示 v4 嘅細階梯。請重新整理頁面；如果階梯仍然好細，刪走主畫面圖示，再開 Safari 加一次「加到主畫面」，確認見到較大嘅積分階梯先開始接待。

If an iPad already opened the v4 site, it may keep the smaller ladder until the service worker updates. Refresh the page, or remove the Home Screen icon and add it again, so the device loads cache `openday-millionaire-2026-v5` before the booth opens.

檔案協定（直接雙撃 `index.html`）通常都可以玩，但部分瀏覽器唔會啟用 service worker。公開攤位建議用伺服器或稍後由校方放上靜態網頁空間。

### 聲音

預設靜音。畫面右上角喇叭掣可以開聲或關閉，選擇會記喺呢部裝置嘅 localStorage，唔會上傳。

### 再玩一次 / Play again

完成或答錯後撳「再玩一次」（英文係 **Play again**），方便攤位接待下一位。進行中嘅進度只會暫存在呢次瀏覽嘅 sessionStorage，關閉分頁就會清除。職員請先撳「再玩一次」再交下一位小朋友。

## 玩法同關卡

- 一局 **12 題**，每題四選一。揀答案後再撳「確定答案」（Confirm answer）。
- 錯題即完局。
- **保底關（safe level）：** 第 3 題（$500）同第 6 題（$5,000）。答對該關後，即使之後答錯，都可以保住最近一次保底積分。未過第 3 題就答錯，今局積分為 0。
- 積分階梯（虛擬）：$100、$200、**$500（保底）**、$1,000、$2,000、**$5,000（保底）**、$10,000、$20,000、$50,000、$100,000、$250,000、$1,000,000。
- 提示每局三種各限一次：
  - **50:50**：去掉兩個錯誤選項。
  - **觀眾投票 / Ask the audience**：以長條顯示傾向。呢個只係遊戲效果，並非真實民調；正確答案多數會較高，但唔保證。
  - **提示卡 / Hint card**：一句真實景點常識提示，唔會直接讀出完整答案。
- 目標一輪約 3 至 6 分鐘。

## 題庫說明

題庫係世界著名旅遊景點常識。中文用繁體中文（香港用語）景點名稱，例如巴黎鐵塔（艾菲爾鐵塔）、自由神像、大笨鐘、悉尼歌劇院、萬里長城、泰姬陵、吳哥窟、富士山、台北 101、東方明珠、金門大橋等。英文用常見名稱，例如 the Eiffel Tower、the Statue of Liberty、Big Ben、the Sydney Opera House、the Great Wall、the Taj Mahal、Angkor Wat、Mount Fuji、Taipei 101、the Oriental Pearl Tower、the Golden Gate Bridge。

65 題全部由**同一題目物件**提供中英文，正確答案同難度帶不變。每局按階梯由淺入深抽題：

- **第 1 至 3 題（易）：** 非常著名景點位於邊個國家或城市。
- **第 4 至 6 題（中）：** 再精準啲嘅城市／國家，或明顯特徵（外形、顏色）同基本用途。第 6 題仍係保底關。
- **第 7 至 9 題（較難）：** 容易混淆嘅著名景點配對，或較易搞錯嘅所在地。
- **第 10 至 12 題（最難，但仍適合小五至小六）：** 稍準確嘅著名事實，例如靠近邊條河、屬於邊個古文明、兩個相似景點點樣分。不是偏僻冷知識，亦不用年份 trivia、入場費或遊客量統計。

**抽題方式：** 每局從四個難度帶各隨機抽 3 題，合成 12 題。同一局唔會重複同一景點（或本質相同嘅景點組，例如吉薩金字塔同獅身人面像）。抽題時會優先補齊未出現過嘅大洲／地區，所以一局通常會跨越多個地區，例如亞洲、歐洲、美洲、非洲同大洋洲嘅著名建築、自然奇觀或古蹟。因為題庫比每局所需題數大，唔同局組合會唔同，避免每位小朋友都問完全相同嘅 12 題。

干擾項只用其他真實著名地或景點名稱，不會虛構地名。答對或答錯後會有一句淺白、正確、適合小學生嘅說明。

題庫可以包括學校有出訪活動嘅城市（例如倫敦、台北、上海、廣州、哈爾濱等）嘅公開景點，但只問眾所周知嘅地理同景點知識，不會寫成學校行程，亦不會連繫未公布嘅學校事實。

香港景點只佔少數（例如維多利亞港 / Victoria Harbour），題庫主體仍係世界各地著名景點。南極並無收入題庫。

## 檔案說明

相對路徑一律用 `./...`，方便之後放上靜態網站。Service worker 快取名稱為 `openday-millionaire-2026-v5`（由 v4 更新，積分階梯加大，避免 iPad 仍停留細階梯）。啟動時只會清理本遊戲此前綴（`openday-millionaire-2026-`）嘅舊快取，唔會影響校內其他開放日遊戲，亦唔會刪走 `openday-exchange-2026-v2-boardgame`。資料夾內有空白 `.nojekyll`，方便之後用 GitHub Pages 發佈。

```
index.html
manifest.webmanifest
manifest-en.webmanifest
sw.js
css/style.css
js/questions.js
js/i18n.js
js/app.js
assets/school-logo.png
icons/
.nojekyll
README.md
screenshots/
scripts/selftest.js
```

本遊戲係獨立作品，並不修改其他開放日遊戲資料夾。

截圖示範可用 `?demo=home|help|question|5050|vote|correct|wrong|safe|complete`，再加 `&lang=en` 即可穩定重現英文首頁、答題同完成畫面。
