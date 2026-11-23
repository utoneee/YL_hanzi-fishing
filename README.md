# 國字釣魚

給小一孩子練習國字的點陣風格釣魚遊戲，手機、平板用手指操作。用瀏覽器開啟 `index.html` 就能玩。

## 玩法

1. 選檔案（玩家一、玩家二、訪客），新檔案要選動物、輸入名字
2. 點水面放下魚鉤，魚咬鉤後一直點畫面把魚拉上來
3. 魚身上有國字，魚的大小代表這個字學到哪裡，釣到後進入對應的關卡：
   - 小魚 → 第一關：看圖選字
   - 中魚 → 第二關：描紅
   - 大魚 → 第三關：抄寫
   - 金色的魚 → 已經學會，偶爾出現讓孩子複習（抄寫）
4. 過關魚就會長大，右上角的記錄本可以看每個字的魚
5. 場景：一開始在「小湖」，小湖的 10 個字都長成大魚以上，就會解鎖「溪邊」（溪邊除了魚，還有蝦子）。左上角的地圖可以換場景

## 檔案

- `index.html`：釣魚（遊戲入口）
- `level1.html`：第一關，看圖選字
- `level2.html`：第二關，描紅（需要網路）
- `level3.html`：第三關，抄寫（需要網路）
- `game-data.js`：共用的字表（分場景）、存檔、筆順修正。**新增練習的字請改這裡的 `SCENES`**
- `game-sound.js`：8-bit 音效（用瀏覽器即時產生，不用音效檔）
- `game-style.css`：共用樣式。說明文字用 Google Fonts 的「注音粉圓」（Bpmf Huninn），每個字旁邊有注音
- `stroke-data-tw.js`：教育部標準筆順的字形資料（Hanzi Writer 的資料筆畫數不同的字，例如「這」11 畫），來自 [g0v zh-stroke-data](https://github.com/g0v/zh-stroke-data)
- `scene-background.js`：點陣風景（小湖、溪邊），釣魚畫面和關卡頁面共用
- `TODO.md`：待辦清單

## 用到的開源工具

- [Hanzi Writer](https://hanziwriter.org/)：字形、筆順資料和筆順動畫
- [注音粉圓 Bpmf Huninn](https://fonts.google.com/specimen/Bpmf+Huninn)：有注音的字型
