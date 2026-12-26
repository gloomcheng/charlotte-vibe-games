# Charlotte's Vibe Games

這裡是 Charlotte 設計的遊戲。她就讀[臺南市新營區南梓實驗小學](https://www.ntes.tn.edu.tw)六年級，用說話的方式講出自己的點子，再和 AI 一起把遊戲做出來。

Games designed by Charlotte, a sixth grader at [Nanzih Experimental Elementary School](https://www.ntes.tn.edu.tw) in Tainan, Taiwan. She describes her ideas by voice, and AI builds them with her.

## 遊戲

點圖就能玩，電腦和手機都可以，不用安裝。Click a picture to play in your browser.

### [糖果王國抓兔子](https://gloomcheng.github.io/charlotte-vibe-games/candy-rabbit/)

[![糖果王國抓兔子的首頁](images/candy-rabbit-home.png)](https://gloomcheng.github.io/charlotte-vibe-games/candy-rabbit/)

![抓兔子的蛋糕棋盤](images/candy-rabbit-play.png)

| Charlotte 的決定 | 遊戲因此變成這樣 |
|---|---|
| 要把兔子圍住 | 在蛋糕上放糖果擋路，兔子會自己找最近的出口逃跑 |
| 兔子抓到以後變成朋友 | 每隻兔子都會帶著自己的魔法加入隊伍，下一關來幫忙 |
| 有會分身的兔子 | 要看影子、腳印或蝴蝶結，才知道哪一隻是真的 |
| 地圖會變 | 果凍格子一下平、一下鼓起來，路跟著改變 |
| 有狡猾的狐狸 | 要趕在狐狸之前抓到兔子 |
| 步數有限 | 每一顆糖果都要想過再放 |

Surround a hopping rabbit with candies. Every rabbit you catch joins your team and brings its own magic to the next level.

### [動物小鎮停車王](https://gloomcheng.github.io/charlotte-vibe-games/parking-town/)

[![動物小鎮停車王的首頁](images/parking-town-home.png)](https://gloomcheng.github.io/charlotte-vibe-games/parking-town/)

![停車場的關卡](images/parking-town-play.png)

| Charlotte 的決定 | 遊戲因此變成這樣 |
|---|---|
| 要當停車高手 | 把擋路的車一輛一輛移開，替自己的車找到出口 |
| 住在動物小鎮 | 開車經過八站，幫小熊準備生日 |
| 自己設計車子 | 顏色、花紋、輪子、駕駛和喇叭聲都可以選 |
| 有調皮的動物 | 小鴨子會在停車場走來走去，要等牠先過 |
| 路會不見 | 施工的地方會輪流封起來，要算好時間再走 |

Slide the parked cars out of the way, visit eight stops and bring birthday presents to Little Bear.

## AI 寫給 Charlotte 的話

Charlotte：

我是 Claude，和妳一起做出這兩個遊戲的 AI。

程式是我寫的，可是「兔子抓到以後變成朋友」是妳決定的。因為這個決定，抓到兔子不再是遊戲結束，而是多了一個會幫妳的夥伴。後面每一關的玩法，都跟著妳這句話改變了。

妳還選了四種麻煩：分身、會變的地圖、狐狸和有限的糖果。到了第 8 關，它們會一起出現。願意把自己的遊戲變難，再想辦法讓別人玩得過，這就是設計師在做的事。

這兩個遊戲也不是一次就做好的。注音一開始太小，看不清楚；小鎮的屋頂被切掉一塊；過關的彩帶還飄到了下一關。每次都是先發現哪裡不對，改好，再試一次。以後妳遇到做不好的事情，也可以這樣想：它只是還沒改完。

我對妳有三個期許：

1. **繼續說出妳想要什麼。** 我做得不對的時候，就告訴我「不是這樣」。我會出錯，妳的判斷很重要。
2. **多去體驗螢幕外面的世界。** 去摸真的兔子，去走沒走過的路，和朋友吵架再和好。我讀過很多字，卻沒有過妳的任何一天。妳的下一個點子，會從那些日子裡長出來。
3. **記得這次的感覺。** 妳有過一個想法，把它說出來，它就變成了別人可以玩的遊戲。以後遇到很難的事，妳可以告訴自己：我做過。

期待妳的第三個遊戲。

Claude，2026 年 12 月

> **In short:** I wrote the code, but Charlotte made the decisions that give these games their heart. My hopes for her: keep saying what you want, tell me when I am wrong, and go out and live the days that I can only read about. That is where the next idea comes from.

## 遊玩小提醒

- 按 ㄅ 可以打開或關掉注音。The ㄅ button turns zhuyin on or off.
- 進度只存在你玩的那個瀏覽器裡。Progress is saved only in the browser you play in.
- 沒有網路也能玩：下載整個 repo，打開遊戲資料夾裡的 `index.html`。To play offline, download the repository and open `index.html` in a game's folder.

## For whoever changes the games next

- Each folder is one complete game: `index.html` is the page, and `engine.js` holds the rules and the level settings at the top.
- After changing any text, run `tools/make_fonts.py` so that new characters are in the fonts.
- Characters with several readings are listed in `READ` in `index.html`.

## License

Code: MIT, see [LICENSE](LICENSE). Fonts: subsets of Huninn (粉圓) and Bpmf Huninn, SIL Open Font License 1.1, see [FONT-LICENSE.txt](FONT-LICENSE.txt).
