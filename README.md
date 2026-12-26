# 耶利米哀歌：每早晨，這都是新的

走進耶利米哀歌的像素體驗遊戲（HD-2D 風格）。你是一位旅人，走進剛剛被燒過的耶路撒冷。書裡把這座城比作一個獨自坐著的婦人，夜裡哭，沒有人安慰她。你會走過長滿草的路、陷進地裡的城門、夜裡換班的城牆、很深的坑，也會走到第三章的山上，看見天亮，聽見「每早晨，這都是新的」。前面四首詩照著希伯來文的二十二個字母排列，所以每走完一章，散在地上的石頭就會飛起來，疊成兩排刻著字母的牆；第三章是金色的，第五章的石頭歪歪的，一直到「求你復新我們的日子」才排整齊。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/lamentations/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)、[歷代志上](https://goodlife-techmj.github.io/1-chronicles/)、[歷代志下](https://goodlife-techmj.github.io/2-chronicles/)、[以斯拉記](https://goodlife-techmj.github.io/ezra/)、[尼希米記](https://goodlife-techmj.github.io/nehemiah/)、[以斯帖記](https://goodlife-techmj.github.io/esther/)、[約伯記](https://goodlife-techmj.github.io/job/)、[詩篇](https://goodlife-techmj.github.io/psalms/)、[箴言](https://goodlife-techmj.github.io/proverbs/)、[傳道書](https://goodlife-techmj.github.io/ecclesiastes/)、[雅歌](https://goodlife-techmj.github.io/song-of-songs/)、[以賽亞書](https://goodlife-techmj.github.io/isaiah/)、[耶利米書](https://goodlife-techmj.github.io/jeremiah/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 已經做好的

全卷 5 章、154 節都走得到。

- 第一章「獨坐的城」
- 第二章「淚流如河」
- 第三章「早晨都是新的」
- 第四章「失光的黃金」
- 第五章「求你記念」

## 帶學生讀之前

這是一卷哭泣的書，說到城被攻破以後的饑荒和死亡，連母親和孩子都說到了。經文照原樣呈現，畫面只用黑雲、影子、關上的門、冷掉的爐子和空了的搖籃來表現，沒有受傷和死亡的畫面，也不畫出上帝的樣子，只有光、雲和聲音。比較沉重的章節，開始前會先提醒。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/lamentationsstage.js`：一章疊兩排的字母牆、燒過的錫安、陷下去的城門、守夜的火把、眼淚流成的河、射向靶子的箭、慢慢失光的金子
- `js/lamentationsthings.js`：刻著希伯來字母的石頭、燒過的錫安、斷掉的門閂、箭靶子、失光的金條、冷掉的爐子、淚珠和露水
- `js/jeremiahstage.js`、`js/psalmroads.js`：從《耶利米書》借來的泥坑、馬隊和大鷹，從《詩篇》借來的二十二個字母
- `js/kingdom.js`、`elah.js`、`wild.js`：人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
