// Puzzles solved with a list of moves: pouring, crossing, sliding, stacking, hopping and flipping.
// Each keeps its best solution as data, and the answer pictures are drawn by playing that solution.
{
  const { svg, at, g, text, jug, sink, river, boat } = Art;
  const litres = n => n === 1 ? '1 litre' : n + ' litres';
  const arrow = (x, y, dir, len = 110) => `<path d="M${x - dir * len / 2} ${y}H${x + dir * len / 2}M${x + dir * (len / 2 - 30)} ${y - 32}L${x + dir * len / 2} ${y}L${x + dir * (len / 2 - 30)} ${y + 32}" stroke="#1466e0" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const best = (n, min, what = 'moves') => n > min ? ` It can be done in ${min} ${what}. Can you find how?` : ' That’s the fewest possible!';

  // --- pouring. solution: ['fill1', 'pour1.0', ...]; tap: can jugs be filled and emptied?
  Kinds.pour = c => {
    const U = c.unit || 46, n = c.caps.length, start = c.start || c.caps.map(() => 0), H = Math.max(...c.caps) * U + 34;
    const step = (s, act) => {
      const t = [...s], i = +act.match(/\d/)[0];
      if (act.startsWith('fill')) t[i] = c.caps[i];
      else if (act.startsWith('empty')) t[i] = 0;
      else { const j = +act.slice(-1), k = Math.min(t[i], c.caps[j] - t[j]); t[i] -= k; t[j] += k; }
      return t;
    };
    const moves = c.caps.flatMap((_, i) => [...(c.tap ? ['fill' + i, 'empty' + i] : []), ...c.caps.map((_, j) => j).filter(j => j !== i).map(j => `pour${i}.${j}`)]);
    const row = (s, mark) => svg(n * 230, H + 46, s.map((v, i) => at(i * 230 + 10, H - 290, 1, jug(c.caps[i], v, U)) + text(i * 230 + 110, H + 36, 27, litres(v))).join('') + (mark || ''));
    const pour = act => act.startsWith('pour') ? (a => arrow((+act[4] + +act.slice(-1)) * 115 + 110, 24, +act[4] < +act.slice(-1) ? 1 : -1, 60).replace('stroke-width="15"', 'stroke-width="10"'))() : '';
    let s = start;
    const steps = c.solution.map((act, i) => { s = step(s, act); return { text: c.notes[i], pic: row(s, pour(act)) }; });
    App.add({
      kind: 'pour', ...c, logic: { start, moves, step, won: c.goal, best: c.solution.length, play: () => c.solution.map(a => [a]) }, picture: c.picture || (() => row(start)),
      mount(el, api) {
        let s = start, past = [], done = false;
        el.innerHTML = `<div class="jugs" style="--n:${n}">${c.caps.map((cap, i) => `<div class="cell">${svg(220, H + 10, at(0, H - 290, 1, jug(cap, 0, U)))}<p class="ask" id="amt${i}"></p>${c.tap ? `<button class="btn" data-act="fill${i}">Fill</button>` : ''}
          ${c.caps.map((_, j) => j === i ? '' : `<button class="btn" data-act="pour${i}.${j}">Pour into ${c.names[j]}</button>`).join('')}${c.tap ? `<button class="btn plain" data-act="empty${i}">Empty</button>` : ''}</div>`).join('')}</div><div class="row"><button class="btn plain" data-act="undo">Undo</button></div><ol class="log" aria-label="Your moves"></ol>`;
        const q = a => el.querySelector(`[data-act="${a}"]`);
        const render = () => {
          el.querySelectorAll('.liquid').forEach((x, i) => { x.style.transform = `translateY(${sink(c.caps[i], s[i], U)}px)`; el.querySelector('#amt' + i).textContent = litres(s[i]); });
          moves.forEach(a => { q(a).disabled = done || step(s, a).join() === s.join(); });
          q('undo').disabled = done || !past.length;
          el.querySelector('.log').innerHTML = past.map((p, i) => `<li>${i + 1}. ${p.say}</li>`).join('');
        };
        App.bind(el, act => {
          if (act === 'undo') { s = past.pop().from; api.say('Undone. What else could you try?'); return render(); }
          const from = s, i = +act.match(/\d/)[0], j = +act.slice(-1), verb = act.match(/[a-z]+/)[0];
          s = step(s, act); past.push({ from, say: verb === 'pour' ? `${c.names[i]} into ${c.names[j]}` : `${verb} ${c.names[i]}` });
          done = !!c.goal(s); render();
          if (done) return api.win(`${c.won} You did it in ${past.length} moves.${best(past.length, c.solution.length)}`);
          api.say(verb === 'fill' ? `The ${c.names[i]} jug is full to the top.` : verb === 'empty' ? `The ${c.names[i]} jug is empty now.` : s[i] ? `The ${c.names[j]} jug filled up, so ${litres(s[i])} stayed behind in the ${c.names[i]} jug.` : `All of it went in. The ${c.names[j]} jug now has ${litres(s[j])}.`);
        });
        api.say(c.hello); render();
      },
      answer: { steps, bigIdea: c.bigIdea }
    });
  };

  // --- crossing a river or bridge. State: { side, at: { id: 0 or 1 } }. trouble(here, there) gives a message or nothing.
  Kinds.cross = c => {
    const ids = c.who.map(w => w.id), who = id => c.who.find(w => w.id === id), start = () => ({ side: 0, at: Object.fromEntries(ids.map(k => [k, 0])), time: 0 });
    const go = (s, load) => ({ side: 1 - s.side, at: { ...s.at, ...Object.fromEntries(load.map(k => [k, 1 - s.side])) }, time: s.time + (c.time ? Math.max(...load.map(k => who(k).mins)) : 1) });
    const wrong = s => c.trouble?.([0, 1].map(b => ids.filter(k => s.at[k] === b)));
    const cant = load => load.length ? c.cant?.(load) : c.empty;
    const won = s => ids.every(k => s.at[k]) && !(c.time && s.time > c.time);
    const bx = side => c.night ? (side ? 530 : 270) : side ? 486 : 314, size = c.size || .82;
    const spot = (k, s, load) => {
      const i = load.indexOf(k), j = ids.indexOf(k);
      return i >= 0 ? [bx(s.side) + (load.length > 1 ? i * 70 - 35 : 0), c.night ? 262 : 312] : [(s.at[k] ? 618 : 42) + j % 3 * 70, j > 2 ? 352 : 262];
    };
    const mv = ([x, y]) => `style="transform:translate(${x}px,${y}px)"`;
    const bridge = `<path d="M196 298H604V318H196Z" fill="${g('wood')}" stroke="#5a2f0f" stroke-width="3"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${214 + i * 41} 298V318" stroke="#5a2f0f" stroke-width="3"/>`).join('')}<path d="M196 246Q400 290 604 246M214 298V250M586 298V250" stroke="#e6c391" stroke-width="6" fill="none"/>`;
    const torch = `<circle r="46" fill="url(#g-glow)"/><path d="M-5 0H5L3 34H-3Z" fill="${g('wood')}"/><path d="M0-26Q15-4 0 4Q-15-4 0-26Z" fill="${g('gold')}"/>`;
    const scene = (s, load, live, extra = '') => `${river(c.night)}${c.night ? bridge : ''}
      ${c.night ? `<g class="glide" ${live ? 'id="torch"' : ''} ${mv([s.side ? 576 : 224, 210])}>${Art.piece('torch', torch)}</g>` : ''}
      ${c.who.map(w => `<g class="glide" ${live ? `id="w-${w.id}" data-act="tap" data-v="${w.id}" role="button" tabindex="0"` : ''} ${mv(spot(w.id, s, load))}><g data-k="${w.id}"><rect x="-36" y="-44" width="72" height="90" fill="transparent"/>${at(0, 0, size * (w.size || 1), w.pic)}${w.mins ? `<circle cx="24" cy="30" r="15" fill="#fff" stroke="#2a1a4a" stroke-width="3"/>${text(24, 37, 20, w.mins)}` : ''}</g></g>`).join('')}
      ${c.night ? '' : `<g class="glide" ${live ? 'id="hull"' : ''} ${mv([bx(s.side), 358])} pointer-events="none">${Art.piece('hull', boat)}</g>`}${extra}`;
    const still = (s, load = [], mark = '') => svg(800, 430, scene(s, load, false, mark), '', 'crop');
    const names = load => Kinds.listOf(load.map(k => who(k).name)), cap = t => t[0].toUpperCase() + t.slice(1);
    let s = start();
    const steps = c.solution.map((load, i) => {
      const r = { text: `${cap(names(load))} ${load.length > 1 ? 'go' : 'goes'} ${s.side ? 'back' : 'across'}. ${c.notes[i] || ''}`, pic: still(s, load, arrow(400, 130, s.side ? -1 : 1)) };
      s = go(s, load); if (c.time) r.text += ` <strong>${s.time} minutes</strong> so far.`;
      return r;
    });
    App.add({
      kind: 'cross', ...c, logic: { ids, start, go, wrong, cant, won, time: c.time, cap: c.cap, best: c.time || c.solution.length, play: () => c.solution.flatMap(l => [...l.map(k => ['tap', k]), ['row']]) },
      picture: () => still(start()),
      mount(el, api) {
        let s = start(), load = [], past = [], busy = false, stuck = false, done = false;
        el.innerHTML = `<div class="scene">${svg(800, 430, scene(s, [], true))}</div><p class="note" id="trips"></p><div class="row"><button class="btn big" data-act="row">${c.verb}</button><button class="btn plain" data-act="undo">Undo last trip</button></div>`;
        el.querySelector('svg').removeAttribute('aria-hidden');
        const q = x => el.querySelector(x), put = (x, p) => { q(x).style.transform = `translate(${p[0]}px,${p[1]}px)`; };
        const render = () => {
          c.night ? put('#torch', [s.side ? 576 : 224, 210]) : put('#hull', [bx(s.side), 358]);
          ids.forEach(k => { put('#w-' + k, spot(k, s, load)); q('#w-' + k).setAttribute('aria-label', `${who(k).name}, ${load.includes(k) ? 'ready to cross' : s.at[k] ? 'on the far side' : 'on the starting side'}`); });
          q('[data-act=row]').disabled = busy || stuck || done || !load.length; q('[data-act=undo]').disabled = busy || done || !past.length;
          q('#trips').textContent = c.time ? `Minutes used: ${s.time} out of ${c.time}` : `Trips: ${past.length}`;
        };
        App.bind(el, (act, k) => {
          if (busy || done) return;
          if (act === 'tap') {
            if (stuck) return;
            if (s.at[k] !== s.side) return api.say(`${cap(who(k).name)} is on the other side, and the ${c.night ? 'torch' : 'boat'} isn’t there.`, 'oops');
            if (load.includes(k)) load = load.filter(x => x !== k);
            else if (load.length >= c.cap || cant([...load, k])) api.say(cant([...load, k]) || `Only ${c.cap} at a time!`, 'oops');
            else load = [...load, k];
          }
          if (act === 'undo') { ({ s } = past.pop()); load = []; stuck = false; api.say('Trip undone. What could you do differently?'); }
          if (act === 'row') {
            past.push({ s }); s = go(s, load); busy = true; render();
            return api.after(850, () => {
              busy = false; load = []; const bad = wrong(s); stuck = !!bad; done = won(s); render();
              if (bad) api.say(bad + ' Undo that trip and try another way.', 'oops');
              else if (done) api.win(c.time ? `Everyone is across in ${s.time} minutes, just in time!` : `Everyone made it, in ${past.length} trips!${best(past.length, c.solution.length, 'trips')}`);
              else if (ids.every(x => s.at[x])) { stuck = true; render(); api.say(`Everyone is across, but it took ${s.time} minutes and the torch went out at ${c.time}! Press Start again. Where could you save time?`, 'oops'); }
              else api.say(s.side ? `Now someone has to bring the ${c.night ? 'torch' : 'boat'} back. Who?` : 'Who goes next?');
            });
          }
          render();
        });
        api.say(c.hello); render();
      },
      answer: { steps: [...steps, { text: c.end, pic: still(s) }], bigIdea: c.bigIdea }
    });
  };

  // --- car park. cars: [across?, lane, position, length]; the first is the red car. solution: [[car, distance], ...]
  Kinds.cars = c => {
    const COL = ['red', 'blue', 'corn', 'green', 'potion', 'owl', 'fox', 'iron', 'wrap'], NAME = ['red', 'blue', 'yellow', 'green', 'pink', 'purple', 'orange', 'grey', 'sky blue'];
    const S = 80, start = c.cars.map(x => x[2]), grid = p => { const m = {}; c.cars.forEach(([h, l, , n], i) => { for (let k = 0; k < n; k++) m[h ? l * 6 + p[i] + k : (p[i] + k) * 6 + l] = i; }); return m; };
    const free = (p, i, d) => { const [h, l, , n] = c.cars[i], e = d < 0 ? p[i] - 1 : p[i] + n; return e >= 0 && e < 6 && grid(p)[h ? l * 6 + e : e * 6 + l] === undefined; };
    const won = p => p[0] + c.cars[0][3] === 6;
    const xy = (p, i) => c.cars[i][0] ? [p[i] * S, c.cars[i][1] * S] : [c.cars[i][1] * S, p[i] * S];
    const car = (i, flat) => { const [h, , , n] = c.cars[i], L = n * S - 10, side = `<rect x="5" y="9" width="${L}" height="62" rx="18" fill="${g(COL[i])}" stroke="#241536" stroke-opacity=".5" stroke-width="2"/><rect x="${L * .28}" y="17" width="${L * .5}" height="46" rx="11" fill="#fff" opacity=".35"/><rect x="${L * .74}" y="17" width="14" height="46" rx="5" fill="#d9f2ff"/><rect x="${L * .2}" y="17" width="10" height="46" rx="4" fill="#d9f2ff"/><rect x="16" y="13" width="${L - 24}" height="7" rx="3.5" fill="#fff" opacity=".55"/><circle cx="${L - 2}" cy="20" r="5" fill="#fff6b0"/><circle cx="${L - 2}" cy="60" r="5" fill="#fff6b0"/>`; return h || flat ? side : `<g transform="translate(80 0) rotate(90)">${side}</g>`; };
    const scene = (p, live, mark) => `<rect width="540" height="492" rx="22" fill="#4a5068"/><rect x="10" y="10" width="484" height="472" rx="12" fill="#69708a"/><rect x="484" y="172" width="56" height="76" fill="#69708a"/><path d="M500 210H528M516 196 530 210 516 224" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(8 6)">${Array.from({ length: 36 }, (_, k) => `<rect x="${k % 6 * S + 5}" y="${(k / 6 | 0) * S + 5}" width="70" height="70" rx="10" fill="#7d849e"/>`).join('')}
      ${c.cars.map((x, i) => { const [a, b] = xy(p, i), w = x[0] ? x[3] * S : S, h = x[0] ? S : x[3] * S; return `<g class="glide" ${live ? `id="car${i}" data-act="car" data-v="${i}" role="button" tabindex="0" aria-label="${NAME[i]} car"` : ''} style="transform:translate(${a}px,${b}px)"><g data-k="car${i}"><rect class="halo" x="1" y="4" width="${w - 2}" height="${h - 8}" rx="22" fill="#ffe14d" opacity="${mark === i ? 1 : 0}"/>${car(i)}</g></g>`; }).join('')}</g>`;
    const word = (i, d) => c.cars[i][0] ? (d < 0 ? 'left' : 'right') : d < 0 ? 'up' : 'down';
    let p = start;
    const steps = c.solution.map(([i, d], k) => { p = p.map((x, j) => j === i ? x + d : x); return { text: `${c.notes?.[k] || ''} Slide the <strong>${NAME[i]}</strong> car ${word(i, d)} ${Math.abs(d)}.`, pic: svg(540, 492, scene(p, false, i)) }; });
    App.add({
      kind: 'cars', ...c, logic: { won, start, free, cars: c.cars, best: c.solution.length, play: () => c.solution.flatMap(([i, d]) => [['car', i], ...Array(Math.abs(d)).fill(['go', d < 0 ? -1 : 1])]) },
      picture: () => svg(540, 492, scene(start)),
      rules: [{ pic: svg(250, 90, at(5, 5, 1, car(0))), text: 'Get the red car out through the gap on the right.' }, { pic: svg(250, 90, arrow(125, 45, 1, 160) + arrow(125, 45, -1, 160)), text: 'Cars only go forwards and backwards. They can’t turn!' }, { pic: svg(500, 90, at(0, 5, 1, car(0, true)) + at(c.cars[0][3] * S + 10, 5, 1, car(1, true))), text: 'Cars can’t jump over or drive through each other.' }],
      mount(el, api) {
        let p = start, sel = null, past = [], done = false;
        el.innerHTML = `<div class="scene mid">${svg(540, 492, scene(p, true))}</div><div class="row"><button class="btn big" data-act="go" data-v="-1"></button><button class="btn big" data-act="go" data-v="1"></button><button class="btn plain" data-act="undo">Undo</button></div>`;
        el.querySelector('svg').removeAttribute('aria-hidden');
        const render = () => {
          c.cars.forEach((_, i) => { const [a, b] = xy(p, i), n = el.querySelector('#car' + i); n.style.transform = `translate(${a}px,${b}px)`; n.querySelector('.halo').setAttribute('opacity', sel === i ? 1 : 0); n.setAttribute('aria-pressed', sel === i); });
          el.querySelectorAll('[data-act=go]').forEach(b => { const d = +b.dataset.v, h = sel === null || c.cars[sel][0]; b.textContent = h ? (d < 0 ? '◀ Left' : 'Right ▶') : d < 0 ? '▲ Up' : '▼ Down'; b.disabled = done || sel === null || !free(p, sel, d); });
          el.querySelector('[data-act=undo]').disabled = done || !past.length;
        };
        App.bind(el, (act, v) => {
          if (done) return;
          if (act === 'car') { sel = +v; api.say(free(p, sel, 1) || free(p, sel, -1) ? `The ${NAME[sel]} car is ready. Which way?` : `The ${NAME[sel]} car is stuck! Which car is blocking it?`, free(p, sel, 1) || free(p, sel, -1) ? '' : 'oops'); }
          if (act === 'go') { past.push(p); p = p.map((x, i) => i === sel ? x + +v : x); if (won(p)) { done = true; render(); return api.win('Vroom! The red car is free!'); } }
          if (act === 'undo') p = past.pop();
          render();
        });
        api.say('Tap a car, then use the arrow buttons to move it.'); render();
      },
      answer: { steps: [{ text: c.first, pic: svg(540, 492, scene(start, false, 0)) }, ...steps], bigIdea: c.bigIdea }
    });
  };

  // --- anything with a simple state you tap: draw(state, live, held), tap(state, v, held) -> { state } | { held } | { say }
  Kinds.tap = c => {
    let s = c.start;
    const steps = c.solution.map((v, i) => { s = c.apply(s, v); return { text: typeof c.notes === 'function' ? c.notes(v, i, s) : c.notes[i], pic: c.draw(s) }; });
    App.add({
      kind: c.id, ...c, logic: { start: c.start, won: c.goal, apply: c.apply, moves: c.moves, best: c.solution.length, play: () => c.solution.flatMap(v => (c.taps ? c.taps(v) : [v]).map(x => ['tap', x])) }, picture: c.picture || (() => c.draw(c.start)),
      mount(el, api) {
        let s = c.start, past = [], held = null, done = false;
        const render = () => App.paint(el, `<div class="scene mid">${c.draw(s, !done, held)}</div><p class="note">Moves: ${past.length}</p>${done ? '' : `<div class="row"><button class="btn plain" data-act="undo" ${past.length ? '' : 'disabled'}>Undo</button></div>`}`);
        App.bind(el, (act, v) => {
          if (act === 'undo') { s = past.pop(); held = null; api.say('Undone. Try something else!'); }
          if (act === 'tap') {
            const r = c.tap(s, +v, held); held = r.held ?? null;
            if (r.state) {
              past.push(s); s = r.state;
              if (c.goal(s)) { done = true; render(); return api.win(`${c.won} You did it in ${past.length} moves.${best(past.length, c.solution.length)}`); }
            }
            api.say(r.say || (r.state && c.stuck?.(s)) || c.nudge, r.say || (r.state && c.stuck?.(s)) ? 'oops' : '');
          }
          render();
        });
        api.say(c.hello); render();
      },
      answer: { steps: [...(c.before ? [{ text: c.before, pic: c.draw(c.start) }] : []), ...steps], bigIdea: c.bigIdea }
    });
  };
}
