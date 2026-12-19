// Puzzles played on a board: filling grids and patchwork, placing numbers, matchsticks, one-line paths, balances and number machines.
{
  const { svg, at, g, text, tick, pic, balance } = Art;
  const listOf = Kinds.listOf;

  // --- fill every space so that no two partners match. partners[i] lists the spaces that i must differ from.
  Kinds.fill = c => {
    const n = c.given.length, opts = (s, i) => c.items.map((_, k) => k + 1).filter(v => !c.partners[i].some(j => s[j] === v));
    let s = [...c.given];
    const steps = [{ text: c.first, pic: c.draw(s) }], order = [];
    // Always take a space with only one choice left, so each answer step has a reason.
    for (let i; (i = s.findIndex((v, k) => !v && opts(s, k).length === 1)) >= 0;) {
      const near = [...new Set(c.partners[i].map(j => s[j]).filter(Boolean))].map(v => c.items[v - 1].name), v = opts(s, i)[0];
      s = s.map((x, k) => k === i ? v : x); order.push(i);
      steps.push({ text: `Look at the glowing ${c.space}. It can’t be ${listOf(near).replace(/ and /, ' or ')}, because ${c.because} So it must be <strong>${c.items[v - 1].name}</strong>.`, pic: c.draw(s, { now: i }) });
    }
    const keep = steps.length > 7 ? steps.slice(0, 5) : steps, answer = s;
    keep.push({ text: keep.length < steps.length ? `Keep going in the same way. Every time you fill one ${c.space}, another gets easier. Here’s the finished one!` : 'And that’s the finished one!', pic: c.draw(s) });
    const clashes = s => s.map((v, i) => v && c.partners[i].some(j => s[j] === v));
    App.add({
      kind: 'fill', ...c, logic: { play: () => order.flatMap(i => [['item', answer[i]], ['cell', i]]), verify(a) {
        a(!answer.includes(0) && !clashes(answer).includes(true), c.id + ': answer is wrong');
        const count = (s, i = s.indexOf(0)) => i < 0 ? 1 : opts(s, i).reduce((t, v) => t + count(s.map((x, k) => k === i ? v : x)), 0); a.equal(count([...c.given]), 1, c.id + ': should have one answer'); } },
      picture: () => c.draw(c.given),
      mount(el, api) {
        let s = [...c.given], use = 1, done = false;
        const render = () => App.paint(el, `<div class="tray">${c.items.map((x, k) => `<button class="pick" data-act="item" data-v="${k + 1}" aria-pressed="${use === k + 1}" ${done ? 'disabled' : ''}>${pic(x.pic)}${x.name}</button>`).join('')}</div>${c.draw(s, { live: !done, clash: clashes(s) })}`);
        App.bind(el, (act, v) => {
          if (done) return;
          if (act === 'item') use = +v;
          if (act === 'cell') {
            if (c.given[v]) return api.say(`That ${c.space} is already done for you.`);
            s[v] = s[v] === use ? 0 : use;
            const bad = clashes(s);
            if (!s.includes(0) && !bad.includes(true)) { done = true; render(); return api.win(c.won); }
            bad[v] ? api.say(c.clash, 'oops') : api.say(s.includes(0) ? `Good. Which ${c.space} has only one choice left?` : 'Nearly! Two that match are still too close.');
          }
          render();
        });
        api.say(`Choose one from the top, then tap a ${c.space}. Tap again to take it away.`); render();
      },
      answer: { steps: keep, bigIdea: c.bigIdea }
    });
  };
  // A 4 x 4 picture sudoku.
  Kinds.sudoku = c => Kinds.fill({
    kind: 'sudoku', ...c, given: [...c.grid].map(Number), space: 'square', because: 'those are already in its row, column or box.', clash: 'Oops! There’s already one of those in the same row, column or box.', won: 'Every row, column and box is perfect!',
    partners: Array.from({ length: 16 }, (_, i) => Array.from({ length: 16 }, (_, j) => j).filter(j => j !== i && ((i >> 2) === (j >> 2) || i % 4 === j % 4 || ((i >> 3) === (j >> 3) && (i % 4 >> 1) === (j % 4 >> 1))))),
    draw: (s, o = {}) => 'live' in o ? `<div class="scene mid">${svg(416, 416, grid4(s, c, o))}</div>` : svg(416, 416, grid4(s, c, o))
  });
  const grid4 = (s, c, o = {}) => `<rect width="416" height="416" rx="24" fill="#2a1a4a"/>${s.map((v, i) => { const x = 8 + i % 4 * 99 + (i % 4 > 1 ? 4 : 0), y = 8 + (i >> 2) * 99 + (i > 7 ? 4 : 0); return `<g transform="translate(${x} ${y})" ${o.live ? `data-act="cell" data-v="${i}" role="button" tabindex="0" aria-label="Row ${(i >> 2) + 1}, column ${i % 4 + 1}: ${v ? c.items[v - 1].name : 'empty'}"` : ''}><rect width="96" height="96" rx="10" fill="${o.now === i ? '#ffe14d' : o.clash?.[i] ? '#ffb9b0' : c.grid[i] > 0 ? '#e4dff3' : '#fff'}"/>${v ? Art.piece(`${i}:${v}`, at(48, 50, .8, c.items[v - 1].pic)) : ''}</g>`; }).join('')}`;

  // --- patchwork: map is rows of letters; touching patches must differ.
  Kinds.quilt = c => {
    const W = c.map[0].length, H = c.map.length, names = [...new Set(c.map.join(''))].sort(), S = 80, cell = (x, y) => c.map[y]?.[x];
    const touch = names.map(() => new Set());
    c.map.forEach((r, y) => [...r].forEach((a, x) => [[x + 1, y], [x, y + 1]].forEach(([u, v]) => { const b = cell(u, v); if (b && b !== a) { touch[names.indexOf(a)].add(names.indexOf(b)); touch[names.indexOf(b)].add(names.indexOf(a)); } })));
    const shape = names.map(a => c.map.flatMap((r, y) => [...r].flatMap((b, x) => b === a ? [[x, y]] : [])));
    const draw = (s, o = {}) => {
      const art = svg(W * S + 16, H * S + 16, `<rect width="${W * S + 16}" height="${H * S + 16}" rx="26" fill="#2a1a4a"/><g transform="translate(8 8)">${names.map((a, i) => {
        const fill = s[i] ? g(c.items[s[i] - 1].fill) : '#fff';
        return `<g ${o.live ? `data-act="cell" data-v="${i}" role="button" tabindex="0" aria-label="Patch ${i + 1}: ${s[i] ? c.items[s[i] - 1].name : 'empty'}"` : ''}><g data-k="${s[i] ? `${i}:${s[i]}` : 'bare' + i}">${shape[i].map(([x, y]) => `<rect x="${x * S}" y="${y * S}" width="${S + .5}" height="${S + .5}" fill="${o.clash?.[i] ? '#ffb9b0' : '#fff'}"/>${s[i] ? `<rect x="${x * S}" y="${y * S}" width="${S + .5}" height="${S + .5}" fill="${fill}" opacity="${o.clash?.[i] ? .5 : 1}"/>${at(x * S + 40, y * S + 40, .34, c.items[s[i] - 1].mark)}` : ''}`).join('')}</g>${shape[i].map(([x, y]) => [[x, y - 1, 'h80'], [x - 1, y, 'v80'], [x + 1, y, 'v80', 80, 0], [x, y + 1, 'h80', 0, 80]].map(([u, v, d, dx = 0, dy = 0]) => cell(u, v) === a ? '' : `<path d="M${x * S + dx} ${y * S + dy}${d}" stroke="${o.now === i ? '#ffc928' : '#2a1a4a'}" stroke-width="${o.now === i ? 16 : 7}" stroke-linecap="round"/>`).join('')).join('')}</g>`;
      }).join('')}</g>`);
      return 'live' in o ? `<div class="scene mid">${art}</div>` : art;
    };
    Kinds.fill({ kind: 'quilt', ...c, draw, given: names.map(a => c.start[a] || 0), partners: touch.map(t => [...t]), space: 'patch', because: 'it touches those colours.', clash: 'Oops! That patch touches another one the same colour.', won: 'What a beautiful quilt! No matching patches touch.' });
  };

  // --- put numbers in circles. nodes: [x, y]; lines: groups to add up; fits(values) if the rule isn't about sums.
  Kinds.circles = c => {
    const n = c.nodes.length, sum = (v, l) => l.reduce((t, i) => t + (v[i] || 0), 0);
    const good = v => !v.includes(0) && (c.fits ? c.fits(v) : c.lines.every(l => sum(v, l) === (c.total || sum(v, c.lines[0]))));
    const draw = (v, o = {}) => svg(c.w, c.h, `<rect width="${c.w}" height="${c.h}" rx="22" fill="#fff"/>${(c.links || c.lines.map(l => [l[0], l[l.length - 1]])).map(([a, b]) => `<path d="M${c.nodes[a]}L${c.nodes[b]}" stroke="#b9aede" stroke-width="9"/>`).join('')}
      ${c.nodes.map(([x, y], i) => `<g transform="translate(${x} ${y})" ${o.live ? `data-act="node" data-v="${i}" role="button" tabindex="0" aria-label="Circle ${i + 1}: ${v[i] || 'empty'}"` : ''}><circle cy="4" r="38" fill="#1b1440" opacity=".2"/><g ${v[i] ? `data-k="n${v[i]}"` : ''}><circle r="38" fill="${v[i] ? g(o.bad?.includes(i) ? 'red' : c.given?.[i] ? 'iron' : 'gold') : '#f4f1fb'}" stroke="${v[i] ? '#8a5a06' : '#8f83b3'}" stroke-width="3" ${v[i] ? '' : 'stroke-dasharray="8 7"'}/>${v[i] ? `<ellipse cx="-8" cy="-22" rx="17" ry="7" fill="#fff" opacity=".6"/>${text(0, 14, 40, v[i], o.bad?.includes(i) || c.given?.[i] ? '#fff' : '#3b2200')}` : ''}</g></g>`).join('')}`);
    const start = Array.from({ length: n }, (_, i) => c.given?.[i] || 0);
    App.add({
      kind: 'circles', ...c, logic: { play: () => c.solution.flatMap((v, i) => c.given?.[i] ? [] : [['num', v], ['node', i]]), verify: a => { a(good(c.solution), c.id + ': answer is wrong'); a.deepEqual([...c.solution].sort((x, y) => x - y), c.solution.map((_, i) => i + 1)); } },
      picture: () => draw(c.peek || start),
      mount(el, api) {
        let v = [...start], held = null, done = false;
        const bad = () => c.bad ? c.bad(v) : [];
        const render = () => App.paint(el, `<div class="scene mid">${draw(v, { live: !done, bad: bad() })}</div>${c.lines ? `<ul class="sums">${c.lines.map(l => `<li class="${c.total && l.every(i => v[i]) && sum(v, l) === c.total ? 'ok' : ''}">${l.map(i => v[i] || '?').join(' + ')} = ${l.every(i => v[i]) ? sum(v, l) : '…'}</li>`).join('')}</ul>` : ''}
          <div class="tray" style="min-height:64px">${c.solution.map((_, i) => i + 1).filter(k => !v.includes(k)).map(k => `<button class="pick numtok" data-k="n${k}" data-act="num" data-v="${k}" aria-pressed="${held === k}">${k}</button>`).join('')}</div>`);
        App.bind(el, (act, x) => {
          if (done) return;
          x = +x;
          if (act === 'num') held = held === x ? null : x;
          if (act === 'node') {
            if (c.given?.[x]) api.say('That number is stuck on. Work around it!');
            else if (held) { v[x] = held; held = null; } else if (v[x]) { held = v[x]; v[x] = 0; } else api.say('Tap a number at the bottom first.');
            if (good(v)) { done = true; render(); return api.win(c.won); }
            if (!v.includes(0)) api.say(c.nearly, 'oops'); else if (bad().length) api.say(c.oops, 'oops');
          }
          render();
        });
        api.say('Tap a number, then tap a circle. Tap a circle again to pick its number back up.'); render();
      },
      answer: { steps: c.steps.map(s => ({ text: s.text, pic: draw(c.solution.map((x, i) => c.given?.[i] || (s.show || c.nodes.map((_, k) => k)).includes(i) ? x : 0)) })), bigIdea: c.bigIdea }
    });
  };

  // --- matchsticks. 'h12' is the stick along the top of row 1, column 2; 'v12' is the stick down its left side.
  Kinds.sticks = c => {
    const [W, H] = c.size, S = 100, slots = [];
    for (let r = 0; r <= H; r++) for (let x = 0; x <= W; x++) { if (x < W) slots.push(`h${r}${x}`); if (r < H) slots.push(`v${r}${x}`); }
    const cells = []; for (let k = 1; k <= Math.min(W, H); k++) for (let r = 0; r + k <= H; r++) for (let x = 0; x + k <= W; x++) cells.push({ r, x, k, sides: Array.from({ length: k }, (_, i) => [`h${r}${x + i}`, `h${r + k}${x + i}`, `v${r + i}${x}`, `v${r + i}${x + k}`]).flat() });
    const squares = s => cells.filter(q => q.sides.every(a => s.has(a)) && !(q.k > 1 && c.same));
    const good = s => { const f = squares(s); return f.length === c.goal && new Set(f.flatMap(q => q.sides)).size === s.size && (!c.same || !cells.some(q => q.k > 1 && q.sides.every(a => s.has(a)))); };
    const start = new Set(c.start), gone = s => [...start].filter(a => !s.has(a)), [minus, plus = []] = c.solution;
    const end = new Set([...start].filter(a => !minus.includes(a)).concat(plus));
    const stick = `<rect x="8" y="-6" width="84" height="13" rx="4" fill="${g('toffee')}" stroke="#9a5a08"/><ellipse cx="90" cy="0" rx="11" ry="9" fill="${g('red')}"/><path d="M14-2H74" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`;
    const draw = (s, o = {}) => svg(W * S + 60, H * S + 60, `<rect width="${W * S + 60}" height="${H * S + 60}" rx="22" fill="#f3ead8"/><g transform="translate(30 30)">${o.tint ? squares(s).map((q, i) => `<rect x="${q.x * S + 6}" y="${q.r * S + 6}" width="${q.k * S - 12}" height="${q.k * S - 12}" rx="10" fill="${['#ff8fae', '#7fd6ee', '#a6e06a', '#ffd95c', '#b98be0'][i]}" opacity="${q.k > 1 ? .45 : .75}"/>`).join('') : ''}${slots.map(a => {
      const on = s.has(a), r = +a[1], x = +a[2], hot = o.mark?.includes(a);
      if (!on && !o.live && !hot) return '';
      return `<g transform="translate(${x * S} ${r * S})${a[0] === 'v' ? ' rotate(90)' : ''}" ${o.live ? `data-act="stick" data-v="${a}" role="button" tabindex="0" aria-label="${on ? 'Stick' : 'Gap'}, ${a[0] === 'h' ? 'across' : 'down'}, row ${r + 1}, column ${x + 1}"` : ''}><rect x="6" y="-19" width="88" height="38" fill="transparent"/>${hot ? `<rect x="2" y="-13" width="98" height="26" rx="13" fill="${on ? '#e02626' : '#2fa84f'}" opacity=".55"/>` : ''}${on ? Art.piece(a, stick) : o.gaps ? '<path d="M16 0H84" stroke="#8f83b3" stroke-width="5" stroke-dasharray="9 8" stroke-linecap="round"/>' : ''}</g>`;
    }).join('')}</g>`);
    App.add({
      kind: 'sticks', ...c, logic: { play: () => c.k === minus.length && plus.length ? minus.flatMap((a, i) => [['stick', a], ['stick', plus[i]]]) : minus.map(a => ['stick', a]), verify: a => { a(good(end), c.id + ': answer is wrong'); a.equal(minus.length, c.k); a(!good(start)); } },
      picture: () => draw(start),
      mount(el, api) {
        let s = new Set(start), done = false;
        const render = () => {
          const hand = start.size - s.size;
          App.paint(el, `<div class="scene mid">${draw(s, { live: !done, gaps: true, tint: true })}</div><p class="note">${c.move ? `Sticks in your hand: ${hand}. Sticks moved: ${gone(s).length} of ${c.k}.` : `Sticks taken away: ${hand} of ${c.k}.`} Squares now: ${squares(s).length}.</p>`);
        };
        App.bind(el, (act, a) => {
          if (done) return;
          if (s.has(a)) {
            if (start.has(a) && gone(s).length >= c.k) return api.say(`You’ve already used ${c.k} sticks. Put one back first, or press Start again.`, 'oops');
            s.delete(a); api.say(c.move ? 'Picked up! Tap a dotted gap to put it down.' : 'Gone! Tap the gap to put it back.');
          } else {
            if (s.size >= start.size) return api.say('Your hand is empty. Tap a stick to pick it up first.', 'oops');
            if (!c.move && !start.has(a)) return api.say('You can only take sticks away in this puzzle.', 'oops');
            s.add(a);
          }
          const used = gone(s).length === c.k && (!c.move || s.size === start.size);
          if (used && good(s)) { done = true; render(); return api.win(c.won); }
          if (used) api.say(squares(s).length === c.goal ? 'That’s the right number of squares, but some sticks aren’t part of a square. No leftovers allowed!' : `That makes ${squares(s).length} squares, and you need ${c.goal}. Try moving a different stick.`, 'oops');
          render();
        });
        api.say(c.move ? 'Tap a stick to pick it up, then tap a gap to put it down.' : 'Tap a stick to take it away.'); render();
      },
      answer: { steps: [{ text: c.notes[0], pic: draw(start, { tint: true }) }, { text: c.notes[1], pic: draw(start, { mark: minus }) }, { text: c.notes[2], pic: draw(end, { tint: true, mark: plus }) }], bigIdea: c.bigIdea }
    });
  };

  // --- one line. By lines: use every line once. By places (c.every): visit every place once and finish at c.end.
  Kinds.trace = c => {
    const has = (a, b) => c.lines.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    const used = (p, a, b) => p.some((x, i) => i && ((p[i - 1] === a && x === b) || (p[i - 1] === b && x === a)));
    const ok = (p, b) => { const a = p[p.length - 1]; return !p.length || (has(a, b) && (c.every ? !p.includes(b) : !used(p, a, b))); };
    const places = c.nodes.map((_, i) => i).filter(i => !c.rocks?.includes(i)), won = p => c.every ? p.length === places.length && p[p.length - 1] === c.end : p.length === c.lines.length + 1;
    const draw = (p, o = {}) => svg(c.w, c.h, `<rect width="${c.w}" height="${c.h}" rx="22" fill="${c.every ? '#dff0c8' : '#fff'}"/>${c.back ? c.back() : ''}${c.every ? '' : c.lines.map(([a, b]) => `<path d="M${c.nodes[a]}L${c.nodes[b]}" stroke="#c9c1e0" stroke-width="12" stroke-linecap="round"/>`).join('')}
      <path d="${p.map((i, k) => (k ? 'L' : 'M') + c.nodes[i]).join('')}" fill="none" stroke="${c.ink}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      ${places.map(i => `<g transform="translate(${c.nodes[i]})" ${o.live ? `data-act="node" data-v="${i}" role="button" tabindex="0" aria-label="${c.every ? 'Square' : 'Dot'} ${i + 1}${p.includes(i) ? ', visited' : ''}"` : ''}><circle r="${c.every ? 42 : 34}" fill="transparent"/>${c.every && i !== p[p.length - 1] ? (i === c.end ? c.prize : `<circle r="9" fill="${p.includes(i) ? c.ink : '#fff'}"/>`) : c.every ? Art.piece('hero', at(0, 0, .75, c.hero)) : `<circle r="20" fill="${i === p[p.length - 1] ? g('gold') : g('white')}" stroke="#2a1a4a" stroke-width="4"/>`}</g>`).join('')}`);
    const first = c.every ? [c.begin] : [];
    const steps = c.steps.map(s => ({ text: s.text, pic: draw(c.solution.slice(0, s.upto)) }));
    App.add({
      kind: 'trace', ...c, logic: { play: () => c.solution.slice(first.length).map(i => ['node', i]), verify: a => { let p = []; for (const i of c.solution) { a(ok(p, i), c.id + ': broken path'); p.push(i); } a(won(p), c.id + ': path does not finish'); } },
      picture: () => draw(first),
      mount(el, api) {
        let p = [...first], done = false;
        const render = () => App.paint(el, `<div class="scene mid">${draw(p, { live: !done })}</div><p class="note">${c.every ? `Squares visited: ${p.length} of ${places.length}` : `Lines drawn: ${Math.max(0, p.length - 1)} of ${c.lines.length}`}</p>${done ? '' : `<div class="row"><button class="btn plain" data-act="undo" ${p.length > first.length ? '' : 'disabled'}>Undo</button></div>`}`);
        App.bind(el, (act, v) => {
          if (done) return;
          if (act === 'undo') { p.pop(); api.say('Rubbed out. Try another way.'); }
          else if (!ok(p, +v)) api.say(p[p.length - 1] === +v ? 'You’re already there!' : c.every ? (p.includes(+v) ? 'You’ve already been there.' : 'That’s too far. Move one square at a time.') : has(p[p.length - 1], +v) ? 'You’ve already drawn that line.' : 'There’s no line from here to there.', 'oops');
          else {
            p.push(+v);
            if (won(p)) { done = true; render(); return api.win(c.won); }
            if (!places.some(i => ok(p, i)) || (c.every && +v === c.end)) api.say(c.stuck, 'oops'); else api.say(p.length < 3 ? 'Good. Keep going!' : 'Where next?');
          }
          render();
        });
        api.say(c.hello); render();
      },
      answer: { steps, bigIdea: c.bigIdea }
    });
  };

  // --- balances. things: { id: { name, pic, weight } }; facts and steps are [left, right] lists like ['cat', 'mouse*3'].
  Kinds.weigh = c => {
    const open = l => l.flatMap(x => { const [id, k = 1] = x.split('*'); return Array(+k).fill(id); });
    const weight = l => open(l).reduce((t, id) => t + c.things[id].weight, 0);
    const show = ([l, r], tilt = 0, live) => balance(open(l).map(id => c.things[id].pic), open(r).map(id => c.things[id].pic), tilt, live);
    const one = c.things[c.unit], answer = weight(c.ask) / one.weight, many = k => `${k} ${k === 1 ? one.name : one.plural}`;
    App.add({
      kind: 'weigh', ...c, logic: { play: () => [...Array(answer).fill(['add']), ['test']], verify: a => { for (const [l, r] of [...c.facts, ...c.steps.map(s => s.show)]) a.equal(weight(l), weight(r), c.id + ': a scale should balance'); a(Number.isInteger(answer)); } },
      picture: () => svg(400, 250, show(c.facts[0])),
      mount(el, api) {
        let k = 0, tilt = null, done = false;
        const render = () => App.paint(el, `<div class="facts">${c.facts.map(f => `<div class="scene">${svg(400, 250, '<rect width="400" height="250" fill="#fff"/>' + show(f))}</div>`).join('')}</div><p class="note">${c.askText}</p>
          <div class="scene mid">${svg(400, 250, `<rect width="400" height="250" fill="#fff4d6"/>${show([c.ask, k ? [c.unit + '*' + k] : []], tilt || 0, true)}${tilt === null ? text(200, 30, 20, '?') : ''}`)}</div><p class="note">${many(k)} on the scales</p>
          ${done ? '' : `<div class="row"><button class="btn plain" data-act="less" ${k ? '' : 'disabled'}>Take one off</button><button class="btn plain" data-act="add" ${k < 12 ? '' : 'disabled'}>Add one</button><button class="btn big" data-act="test" ${k ? '' : 'disabled'}>Let go!</button></div>`}`);
        App.bind(el, act => {
          if (done) return;
          if (act === 'add') { k++; tilt = null; }
          if (act === 'less') { k--; tilt = null; }
          if (act === 'test') {
            tilt = Math.sign(k - answer);
            if (!tilt) { done = true; render(); return api.win(`Perfectly balanced! It takes ${many(answer)}. How could you have known without trying?`); }
            api.say(tilt > 0 ? `Clunk! ${many(k)} is too heavy. Look at the other scales again.` : `Clunk! ${many(k)} isn’t heavy enough. Look at the other scales again.`, 'oops');
          }
          render();
        });
        api.say('I’m holding the scales still. Work it out first, then press “Let go!” to see if you’re right.'); render();
      },
      answer: { steps: c.steps.map(s => ({ text: s.text, pic: svg(400, 250, show(s.show)) })), bigIdea: c.bigIdea }
    });
  };

  // --- number machines. rule(n) is the secret; tests are numbers the machine won't take.
  Kinds.machine = c => {
    const draw = (a = '?', b = '?') => svg(460, 220, `<path d="M20 170H120M340 170H440" stroke="#4a5068" stroke-width="16" stroke-linecap="round"/><rect x="110" y="40" width="240" height="160" rx="28" fill="${g(c.colour)}" stroke="#241536" stroke-opacity=".4" stroke-width="3"/><rect x="130" y="52" width="180" height="14" rx="7" fill="#fff" opacity=".5"/><circle cx="185" cy="112" r="24" fill="#fff"/><circle cx="275" cy="112" r="24" fill="#fff"/>${Art.eye(188, 114, 11)}${Art.eye(272, 114, 11)}<path d="M195 158Q230 182 265 158" stroke="#241536" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M230 40V16" stroke="#4a5068" stroke-width="7"/><circle cx="230" cy="13" r="11" fill="${g('red')}"/>${[[58, a], [402, b]].map(([x, t]) => Art.piece(`${x}-${t}`, `<circle cx="${x}" cy="128" r="34" fill="${g('gold')}" stroke="#a86a05" stroke-width="3"/>${text(x, 141, 36, t, '#3b2200')}`)).join('')}`);
    const table = ns => `<ul class="sums">${ns.map(n => `<li>${n} → ${c.rule(n)}</li>`).join('')}</ul>`;
    App.add({
      kind: 'machine', ...c, logic: { play: () => [['feed', 3], ['ready'], ...c.tests.map(n => ['type', n, c.rule(n)]), ['check']] }, picture: () => draw(),
      rules: [{ pic: draw(5, '?'), text: 'Put in a number from 1 to 10. See what comes out!' }, { pic: svg(200, 120, text(100, 88, 80, '?', '#2a1a4a')), text: 'The machine always follows the same secret rule.' }, { pic: svg(200, 120, tick(100, 60, true, 2.3)), text: 'Think you know it? Work out three numbers by yourself.' }],
      mount(el, api) {
        let fed = [], last = null, quiz = false, done = false, typed = {}, wrong = [];
        const render = () => App.paint(el, `<div class="scene mid" style="padding:14px">${last ? draw(last, c.rule(last)) : draw()}</div><div class="tray" style="min-height:0">${Array.from({ length: 10 }, (_, i) => `<button class="pick numtok ${fed.includes(i + 1) ? 'on' : ''}" data-act="feed" data-v="${i + 1}" ${done ? 'disabled' : ''}>${i + 1}</button>`).join('')}</div>
          ${table([...fed].sort((a, b) => a - b))}${quiz ? `<div class="quiz">${c.tests.map(n => `<label>${n} goes in. What comes out?<input class="num" id="q${n}" data-q="${n}" inputmode="numeric" maxlength="4" autocomplete="off" value="${typed[n] || ''}" ${done ? 'disabled' : ''} ${wrong.includes(n) ? 'style="border-color:#f08a24"' : ''}></label>`).join('')}</div>` : ''}
          ${done ? '' : `<div class="row">${quiz ? '<button class="btn big" data-act="check">Check my answers</button>' : `<button class="btn" data-act="ready" ${fed.length ? '' : 'disabled'}>I know the rule!</button>`}</div>`}`);
        el.addEventListener('input', e => { if (e.target.dataset.q) typed[e.target.dataset.q] = e.target.value.replace(/\D/g, ''); });
        App.bind(el, (act, v) => {
          if (done) return;
          if (act === 'feed') { last = +v; if (!fed.includes(last)) fed.push(last); api.say(`In goes ${last}, and out comes ${c.rule(last)}. ${fed.length < 3 ? 'Try some more!' : 'Can you see a pattern?'}`); }
          if (act === 'ready') { quiz = true; api.say('These numbers won’t fit in the machine. What would come out?'); }
          if (act === 'check') {
            wrong = c.tests.filter(n => +typed[n] !== c.rule(n));
            if (!wrong.length) { done = true; render(); return api.win(c.won); }
            api.say(wrong.length === 3 ? 'Not quite. Feed the machine some more numbers and look at them in order.' : `You’ve got ${3 - wrong.length} right! Look again at the ones in orange.`, 'oops');
          }
          render();
        });
        api.say('Tap a number to feed the machine. What does it do to it?'); render();
      },
      answer: { steps: c.steps.map(s => ({ text: s.text, pic: draw(s.at, c.rule(s.at)) + table(s.show) })), bigIdea: c.bigIdea }
    });
  };
}
