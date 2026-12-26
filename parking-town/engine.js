// Game rules only: no DOM here, so every level can be solved and tested in node.
// The lot is 6 x 6. Cell number = row * 6 + column. Car 0 is the player's; it leaves on the right of row 2.
// ---- Settings: the eight stops. par is the fewest moves (checked by the solver). ----
// duck: the cells the duckling walks along, back and forth.
// dig: road works. Cells in a and b take turns being closed, swapping after every `every` moves.
const LEVELS = [
  { name: '麵包店', gift: 'cake', par: 5, cars: [[2,0,2,'h'],[1,3,3,'v'],[0,2,3,'v'],[5,2,2,'h'],[0,4,2,'v'],[2,5,3,'v'],[0,5,2,'v'],[3,4,2,'v']] },
  { name: '卡片店', gift: 'card', par: 8, cars: [[2,0,2,'h'],[5,1,3,'h'],[3,3,2,'h'],[4,2,2,'h'],[0,0,2,'v'],[0,1,2,'h'],[3,5,2,'v'],[3,1,2,'v'],[4,0,2,'v'],[0,3,3,'v'],[1,4,2,'v']] },
  { name: '冰淇淋店', gift: 'ice', par: 6, cars: [[2,0,2,'h'],[4,0,2,'h'],[0,5,2,'v'],[4,4,2,'v'],[0,1,2,'v'],[3,3,2,'v'],[3,2,3,'v'],[2,5,2,'v'],[2,4,2,'v']], duck: [29,28,27,26,25] },
  { name: '花店', gift: 'flower', par: 7, cars: [[2,0,2,'h'],[4,4,2,'v'],[1,1,2,'h'],[1,4,2,'h'],[4,1,2,'v'],[3,0,2,'h'],[2,5,3,'v'],[3,2,2,'h']], duck: [15,21,27,33] },
  { name: '書店', gift: 'book', par: 8, cars: [[2,1,2,'h'],[3,2,3,'h'],[2,0,2,'v'],[1,0,2,'h'],[0,1,2,'h'],[5,4,2,'h'],[0,5,3,'v'],[4,3,2,'v']], dig: { every: 4, a: [16,30], b: [24,15] } },
  { name: '玩具店', gift: 'ball', par: 10, cars: [[2,0,2,'h'],[0,4,3,'v'],[3,1,2,'h'],[3,3,2,'h'],[2,5,3,'v'],[4,0,3,'h']], dig: { every: 4, a: [18,35], b: [28,0] } },
  { name: '氣球店', gift: 'balloon', par: 10, cars: [[2,0,2,'h'],[1,0,2,'h'],[0,2,3,'h'],[3,2,3,'v'],[3,3,2,'v'],[1,3,2,'v'],[3,4,2,'h'],[4,0,2,'v']], duck: [1,7,13,19], dig: { every: 3, a: [28,33], b: [34,10] } },
  { name: '小熊的家', gift: 'hat', par: 14, cars: [[2,0,2,'h'],[3,0,2,'v'],[3,5,2,'v'],[1,2,3,'v'],[1,3,3,'v'],[0,2,3,'h'],[2,4,2,'v'],[4,2,2,'h']], duck: [11,17,23,29], dig: { every: 4, a: [1,32], b: [19,25] } }
];

const Lot = (() => {
  const N = 6, EXIT_ROW = 2;
  // A car is [row, column, length, 'h' or 'v'].  A state is { p: position of each car, t: moves made, a: duck step, d: duck direction }.
  const start = L => ({ p: L.cars.map(c => c[3] === 'h' ? c[1] : c[0]), t: 0, a: 0, d: 1 });
  const cells = (L, s, k) => { const [r, c, n, o] = L.cars[k], p = s.p[k]; return [...Array(n).keys()].map(i => o === 'h' ? r * N + p + i : (p + i) * N + c); };
  function grid(L, s, skip = -1) {
    const g = new Array(N * N).fill(-1);
    L.cars.forEach((_, k) => { if (k !== skip) for (const i of cells(L, s, k)) g[i] = k; });
    return g;
  }
  const duck = (L, s) => L.duck ? L.duck[s.a] : -1;
  // Two groups of cells take turns being closed. A cell with something on it stays open until it is empty.
  const turnsLeft = (L, s) => L.dig ? L.dig.every - s.t % L.dig.every : 0;
  const active = (L, s) => L.dig ? (Math.floor(s.t / L.dig.every) % 2 ? L.dig.b : L.dig.a) : [];
  function closed(L, s, skip = -1) {
    const g = grid(L, s), d = duck(L, s);
    return active(L, s).filter(i => (g[i] < 0) && i !== d);
  }
  // How far car k can slide: [lowest, highest] position.
  function range(L, s, k) {
    const g = grid(L, s, k), d = duck(L, s), shut = closed(L, s), [r, c, n, o] = L.cars[k];
    const ok = p => { const i = o === 'h' ? r * N + p : p * N + c; return p >= 0 && p < N && g[i] < 0 && i !== d && !shut.includes(i); };
    let lo = s.p[k], hi = s.p[k];
    while (ok(lo - 1)) lo--;
    while (ok(hi + n)) hi++;
    return [lo, hi];
  }
  const won = (L, s) => s.p[0] === N - L.cars[0][2];
  function duckNext(L, s) {
    let d = s.d; if (s.a + d < 0 || s.a + d >= L.duck.length) d = -d;
    return { a: s.a + d, d };
  }
  function tick(L, s) {
    s.t++;
    if (L.duck) {
      const n = duckNext(L, s), i = L.duck[n.a];
      if (grid(L, s)[i] < 0 && !closed(L, s).includes(i)) { s.a = n.a; s.d = n.d; }
    }
    return s;
  }
  function move(L, s, k, p) {
    const [lo, hi] = range(L, s, k);
    if (p === s.p[k] || p < lo || p > hi) return null;
    const n = { ...s, p: s.p.slice() }; n.p[k] = p;
    if (won(L, n)) { n.t++; return n; }
    return tick(L, n);
  }
  // Honking uses a move: nobody drives, but the duck takes a step.
  const honk = (L, s) => tick(L, { ...s, p: s.p.slice() });
  function options(L, s) {
    const out = [];
    L.cars.forEach((_, k) => { const [lo, hi] = range(L, s, k); for (let p = lo; p <= hi; p++) if (p !== s.p[k]) out.push([k, p]); });
    if (L.duck || L.dig) out.push([-1, 0]);
    return out;
  }
  const play = (L, s, m) => m[0] < 0 ? honk(L, s) : move(L, s, m[0], m[1]);
  const key = (L, s) => s.p.join('') + (L.duck ? '|' + s.a + s.d : '') + (L.dig ? '|' + s.t % (2 * L.dig.every) : '');
  // Shortest solution from any state, or null.
  function solve(L, from, cap = 250000) {
    const seen = new Set([key(L, from)]), q = [{ s: from, up: null, m: null }];
    for (let h = 0; h < q.length && q.length < cap; h++) for (const m of options(L, q[h].s)) {
      const n = play(L, q[h].s, m), e = { s: n, up: q[h], m };
      if (won(L, n)) { const path = []; for (let x = e; x.m; x = x.up) path.unshift(x.m); path.seen = q.length; return path; }
      const k = key(L, n); if (!seen.has(k)) { seen.add(k); q.push(e); }
    }
    return null;
  }
  return { N, EXIT_ROW, start, cells, grid, duck, duckNext, closed, active, turnsLeft, range, move, honk, won, solve, play };
})();
if (typeof module !== 'undefined') module.exports = { Lot, LEVELS };
