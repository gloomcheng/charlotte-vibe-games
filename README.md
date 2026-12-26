# Charlotte's Vibe Games

Games designed by Charlotte. She describes her ideas by voice, and AI builds them with her.

## Games

| Game | What you do | Charlotte's ideas |
|---|---|---|
| [糖果王國抓兔子](candy-rabbit/) | Place candies on a cake to surround a hopping rabbit. Every rabbit you catch becomes a friend with a special skill. | Catching rabbits, the candy kingdom, rabbits that become friends, fake rabbits, a changing map, a sly fox, limited candies |
| [動物小鎮停車王](parking-town/) | Slide parked cars out of the way, drive to eight stops and bring birthday presents to Little Bear. | Driving, parking puzzles, an animal town, designing your own car, naughty animals, roads that disappear |

## How to play

Download the repository and open `index.html` in a game's folder with a browser. Nothing to install, and it works without the internet.
The ㄅ button turns zhuyin on or off. Progress is saved only in the browser you play in.

## For whoever changes the games next

- Each folder is one complete game: `index.html` is the page, and `engine.js` holds the rules and the level settings at the top.
- After changing any text, run `tools/make_fonts.py` so that new characters are in the fonts.
- Characters with several readings are listed in `READ` in `index.html`.

## License

Code: MIT, see [LICENSE](LICENSE). Fonts: subsets of Huninn (粉圓) and Bpmf Huninn, SIL Open Font License 1.1, see [FONT-LICENSE.txt](FONT-LICENSE.txt).
