// Game rules only: no DOM here, so the levels can be solved and tested in node.

// ---- Settings: change a level here ----
// candies: how many candies you get.  seed/rocks: starting board.
// clones: number of fake rabbits.  tell: how to spot the real one (shadow, print, bow).
// jelly: number of jelly tiles.  jellyEvery: turns between jelly changes.
// fox: true to add the fox.  foxEvery: the fox moves once every N turns.
const LEVELS = [
  { name: '草莓鬆餅', candies: 14, seed: 60, rocks: 20, friend: 'sleep' },
  { name: '巧克力小徑', candies: 12, seed: 151, rocks: 15, friend: 'peek' },
  { name: '檸檬鏡子屋', candies: 12, seed: 262, rocks: 17, friend: 'truth', clones: 2, tell: 'shadow' },
  { name: '果凍沼澤', candies: 13, seed: 163, rocks: 14, friend: 'ice', jelly: 12, jellyEvery: 3 },
  { name: '狐狸麵包店', candies: 12, seed: 144, rocks: 16, friend: 'big', fox: true, foxEvery: 2 },
  { name: '葡萄迷霧', candies: 12, seed: 155, rocks: 14, friend: 'more', clones: 3, tell: 'print', jelly: 12, jellyEvery: 3 },
  { name: '汽水瀑布', candies: 12, seed: 226, rocks: 15, friend: 'bubble', clones: 3, tell: 'bow', fox: true, foxEvery: 2 },
  { name: '彩虹城堡', candies: 12, seed: 207, rocks: 14, friend: 'king', clones: 3, tell: 'print', jelly: 12, jellyEvery: 3, fox: true, foxEvery: 2 }
];

const Engine = (() => {
  const N = 9, CELLS = N * N, CENTER = 40;
  const NB = [], EDGE = [];
  for (let i = 0; i < CELLS; i++) {
    const r = Math.floor(i / N), c = i % N, o = r % 2;
    EDGE[i] = r === 0 || c === 0 || r === N - 1 || c === N - 1;
    NB[i] = [[r, c - 1], [r, c + 1], [r - 1, c - 1 + o], [r - 1, c + o], [r + 1, c - 1 + o], [r + 1, c + o]]
      .filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N).map(([a, b]) => a * N + b);
  }
  const clone = s => ({ ...s, wall: s.wall.slice(), jelly: s.jelly.slice(), clones: s.clones.slice(), prints: s.prints.slice(), used: s.used.slice() });
  const rand = s => { s.rng = (s.rng * 1103515245 + 12345) % 2147483648; return s.rng / 2147483648; };
  // jelly: 0 none, 1 flat, 2 solid
  const blocked = (s, i) => s.wall[i] > 0 || s.jelly[i] === 2;

  function dist(s, from, extra = -1) {
    const d = new Array(CELLS).fill(Infinity), q = [];
    for (const f of from) if (!blocked(s, f) && f !== extra) { d[f] = 0; q.push(f); }
    for (let h = 0; h < q.length; h++) for (const n of NB[q[h]])
      if (d[n] === Infinity && !blocked(s, n) && n !== extra) { d[n] = d[q[h]] + 1; q.push(n); }
    return d;
  }
  const edges = [...Array(CELLS).keys()].filter(i => EDGE[i]);

  function region(s) {
    const seen = new Set([s.rabbit]), q = [s.rabbit];
    for (let h = 0; h < q.length; h++) for (const n of NB[q[h]]) if (!seen.has(n) && !blocked(s, n)) { seen.add(n); q.push(n); }
    return seen;
  }
  function trapped(s) {
    const a = region(s);
    for (const i of a) if (EDGE[i] || i === s.fox) return false;
    return true;
  }
  function rabbitNext(s, at = s.rabbit) {
    const d = dist(s, edges, s.fox);
    const opts = NB[at].filter(n => !blocked(s, n) && n !== s.fox);
    if (!opts.length) return at;
    const best = Math.min(...opts.map(n => d[n]));
    if (best === Infinity) {
      if (s.fox < 0) return opts[0];
      const f = dist(s, [s.fox]);
      return opts.reduce((a, b) => (f[b] > f[a] ? b : a));
    }
    const ways = n => NB[n].filter(m => d[m] === d[n] - 1).length;
    return opts.filter(n => d[n] === best).reduce((a, b) => (ways(b) > ways(a) ? b : a));
  }
  function rabbitPath(s) {
    const p = [s.rabbit];
    while (!EDGE[p[p.length - 1]] && p.length < 12) {
      const n = rabbitNext(s, p[p.length - 1]);
      if (p.includes(n)) break;
      p.push(n);
    }
    return p;
  }
  function foxNext(s) {
    if (s.fox < 0) return -1;
    const d = dist(s, [s.rabbit]);
    return NB[s.fox].filter(n => !blocked(s, n)).reduce((a, b) => (d[b] < (a < 0 ? Infinity : d[a]) ? b : a), -1);
  }
  const foxMovesNow = s => s.fox >= 0 && !s.ice && (s.turn + 1) % s.foxEvery === 0;
  const jellyIn = s => (s.jellyEvery ? s.jellyEvery - (s.jellyClock % s.jellyEvery) : 0);

  function start(level, index = 0) {
    const s = {
      level: index, wall: new Array(CELLS).fill(0), jelly: new Array(CELLS).fill(0), rabbit: CENTER, fox: -1, clones: [], prints: [],
      candies: level.candies, turn: 0, jellyClock: 0, jellyEvery: level.jelly ? level.jellyEvery : 0, foxEvery: level.foxEvery || 2,
      ice: 0, sleep: 0, big: false, peek: false, used: [], status: 'play', rng: level.seed * 7919 + 17
    };
    for (let k = 0; k < 5; k++) rand(s);
    const pick = ok => { let i; do i = Math.floor(rand(s) * CELLS); while (!ok(i)); return i; };
    const near = i => i === CENTER || NB[CENTER].includes(i);
    const free = i => !near(i) && !s.wall[i] && !s.jelly[i] && !s.clones.includes(i);
    for (let k = 0; k < level.rocks; k++) s.wall[pick(free)] = 1;
    for (let k = 0; k < (level.jelly || 0); k++) s.jelly[pick(free)] = k % 2 ? 1 : 2;
    for (let k = 0; k < (level.clones || 0); k++) s.clones.push(pick(i => i !== CENTER && !s.wall[i] && !s.jelly[i] && !EDGE[i] && !s.clones.includes(i)));
    if (level.fox) s.fox = pick(i => EDGE[i] && free(i));
    return s;
  }
  const canPlace = (s, i) => s.status === 'play' && !s.wall[i] && !s.jelly[i] && i !== s.rabbit && i !== s.fox && !s.clones.includes(i);

  // One full turn. The order here is the rule book.
  function place(prev, i) {
    if (!canPlace(prev, i)) return null;
    const s = clone(prev);
    s.wall[i] = 2;
    if (s.big) { for (const n of [i - 1, i + 1]) if (NB[i].includes(n) && canPlace(s, n)) s.wall[n] = 2; s.big = false; }
    s.candies--;
    if (trapped(s)) { s.status = 'win'; return s; }
    if (s.sleep) s.sleep--;
    else {
      const n = rabbitNext(s);
      if (n !== s.rabbit) { s.prints = [s.rabbit, ...s.prints].slice(0, 3); s.rabbit = n; }
      if (EDGE[s.rabbit]) { s.status = 'escaped'; return s; }
    }
    if (foxMovesNow(s)) { const n = foxNext(s); if (n >= 0) s.fox = n; }
    if (s.fox === s.rabbit) { s.status = 'fox'; return s; }
    s.clones = moveClones(s);
    s.turn++;
    if (s.jellyEvery && !s.ice) {
      s.jellyClock++;
      if (s.jellyClock % s.jellyEvery === 0) s.jelly = s.jelly.map((j, k) =>
        j === 2 ? 1 : j === 1 && k !== s.rabbit && k !== s.fox && !s.clones.includes(k) ? 2 : j);
    }
    if (s.ice) s.ice--;
    if (trapped(s)) s.status = 'win';
    else if (s.candies <= 0) s.status = 'empty';
    return s;
  }
  function moveClones(s) {
    const out = [];
    s.clones.forEach((c, k) => {
      const taken = i => i === s.rabbit || i === s.fox || out.includes(i) || s.clones.slice(k + 1).includes(i);
      const opts = NB[c].filter(n => !blocked(s, n) && !taken(n) && !EDGE[n]);
      if (opts.length) out.push(opts[Math.floor(rand(s) * opts.length)]);
      else if (!taken(c)) out.push(c);
    });
    return out;
  }
  function useFriend(prev, id) {
    if (prev.status !== 'play' || prev.used.includes(id)) return null;
    const s = clone(prev);
    s.used.push(id);
    if (id === 'sleep') s.sleep = 1;
    if (id === 'peek') s.peek = true;
    if (id === 'truth') s.clones = [];
    if (id === 'ice') s.ice = 3;
    if (id === 'big') s.big = true;
    if (id === 'more') s.candies += 3;
    if (id === 'bubble') {
      const ok = i => !blocked(s, i) && i !== s.fox && !s.clones.includes(i);
      s.rabbit = ok(CENTER) ? CENTER : NB[CENTER].find(ok) ?? s.rabbit;
      if (trapped(s)) s.status = 'win';
    }
    return s;
  }
  return { N, CELLS, NB, EDGE, start, place, canPlace, useFriend, trapped, rabbitPath, foxNext, foxMovesNow, jellyIn, blocked, dist, edges, region };
})();
if (typeof module !== 'undefined') module.exports = { LEVELS, Engine };
