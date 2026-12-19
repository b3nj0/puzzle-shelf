// Run with: node tests/logic.test.js
// Proves every puzzle can be solved, has one answer where it says so, and that "fewest moves" claims are true.
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.join(__dirname, '..'), P = {};
global.window = global;
global.App = { add(p) { assert(!P[p.id], 'two puzzles are called ' + p.id); P[p.id] = p; } };
const scripts = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/app.js');
for (const f of scripts) (0, eval)(fs.readFileSync(path.join(root, f), 'utf8'));

// Cheapest way from start to a win. next(state) gives [state, cost] pairs.
const cheapest = (start, next, won) => {
  const dist = new Map([[JSON.stringify(start), 0]]), todo = [[start, 0]];
  while (todo.length) {
    todo.sort((a, b) => b[1] - a[1]);
    const [s, d] = todo.pop();
    if (won(s)) return d;
    if (d > dist.get(JSON.stringify(s))) continue;
    for (const [t, c] of next(s)) { const k = JSON.stringify(t); if (d + c < (dist.get(k) ?? Infinity)) { dist.set(k, d + c); todo.push([t, d + c]); } }
  }
  return Infinity;
};
const seen = {};
for (const p of Object.values(P)) {
  const L = p.logic, is = (a, b, what) => assert.deepEqual(a, b, `${p.id}: ${what}`);
  for (const k of ['id', 'group', 'title', 'accent', 'difficulty', 'teaser', 'question']) assert(p[k], `${p.id} has no ${k}`);
  assert(p.hints.length === 3 && p.story.length && p.rules.length > 1 && p.answer.steps.length > 1 && p.answer.bigIdea, p.id + ' is incomplete');
  assert(!/undefined|NaN|\[object/.test([p.picture(), ...p.story, ...p.rules.flatMap(r => [r.pic, r.text]), ...p.answer.steps.flatMap(s => [s.pic, s.text])].join()), p.id + ' has a broken picture or text');
  assert(p.answer.steps.every(s => s.text && s.pic), p.id + ' has an empty answer step');
  if (L.solutions) is(L.solutions.length, 1, 'should have one answer');
  if (L.fits && Array.isArray(L.fits)) is(L.fits.length, 1, 'should have one answer');
  if (L.step) is(cheapest(L.start, s => L.moves.map(m => [L.step(s, m), 1]), L.won), L.best, 'fewest pours');
  if (L.apply && L.moves) is(cheapest(L.start, s => L.moves.map(m => L.apply(s, m)).filter(Boolean).map(t => [t, 1]), L.won), L.best, 'fewest moves');
  if (L.go) {
    const loads = L.ids.flatMap((a, i) => [[a], ...L.ids.slice(i + 1).map(b => [a, b])]);
    const next = s => loads.filter(l => l.every(k => s.at[k] === s.side) && !L.cant(l)).map(l => L.go(s, l)).filter(t => !L.wrong(t)).map(t => { const c = t.time; return [{ ...t, time: 0 }, c]; });
    is(cheapest(L.start(), next, s => L.ids.every(k => s.at[k])), L.best, 'cheapest crossing');
  }
  if (L.cars) {
    const slides = s => L.cars.flatMap((_, i) => [-1, 1].flatMap(d => { const out = []; let t = s; while (L.free(t, i, d)) { t = t.map((x, j) => j === i ? x + d : x); out.push([t, 1]); } return out; }));
    is(cheapest(L.start, slides, L.won), L.best, 'fewest slides');
  }
  if (L.verify) L.verify(assert);
  seen[p.group] = (seen[p.group] || 0) + 1;
}

// The puzzles that answer back: good thinking always wins and luck never does.
{
  const J = P.jars.logic, k = J.LABELS, all = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(a => a.map(i => k[i]));
  for (let t = 0; t < 100; t++) for (const j of [0, 1, 2]) { const d = J.take(j), n = r => all.filter(x => J.judge(x, d).result === r).length; assert.deepEqual([n('win'), n('unsure')], j === 1 ? [1, 0] : [0, 2]); }
  const K = P.coins.logic, some = n => [...K.ALL].sort(() => Math.random() - .5).slice(0, n);
  for (let t = 0; t < 1000; t++) { let w = K.weigh(K.ALL, [1, 2, 3], [4, 5, 6]); w = K.weigh(w.suspects, [w.suspects[0]], [w.suspects[1]]); assert.equal(w.suspects.length, 1); }
  for (let t = 0; t < 12000; t++) for (const n of [1, 2, 4]) { const f = some(2 * n), m = 1 + t % 4, h = some(2 * m), w = K.weigh(K.ALL, f.slice(0, n), f.slice(n)); assert(K.weigh(w.suspects, h.slice(0, m), h.slice(m)).suspects.length > 1); }
  const R = P.river.logic, next = s => [null, 'fox', 'hen', 'corn'].filter(l => !l || s[l] === s.farmer).map(l => R.row(s, l)).filter(t => !R.trouble(t)).map(t => [t, 1]);
  assert.equal(cheapest(R.start(), next, R.won), 7);
}
// The play order: easiest level first, every puzzle once, and never two of the same sort in a row.
{
  const list = Object.values(P).map(p => ({ kind: p.id, ...p })), seenOrders = new Set();
  (0, eval)(fs.readFileSync(path.join(root, 'js/app.js'), 'utf8'));
  for (let t = 0; t < 2000; t++) {
    const o = window.App.mix(list);
    seenOrders.add(o.map(p => p.id).join());
    assert.equal(new Set(o).size, list.length);
    o.forEach((p, i) => {
      if (!i) return;
      assert(o[i - 1].difficulty <= p.difficulty, 'levels out of order');
      assert(o[i - 1].group !== p.group, `${o[i - 1].id} and ${p.id} are both ${p.group} puzzles, side by side`);
      assert(o[i - 1].kind !== p.kind && o[i - 2]?.kind !== p.kind, `two ${p.kind} puzzles too close`);
    });
  }
  assert(seenOrders.size > 1900, 'the order is hardly random');
}
console.log(Object.keys(P).length + ' puzzles are sound', seen);
