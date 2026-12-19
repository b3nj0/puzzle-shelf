// Puzzles solved by reading clues: who goes where, who is fibbing, and secret codes.
window.Kinds = window.Kinds || {};
{
  const { svg, pic, line, tick, at } = Art;
  const perms = a => a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])) : [[]];
  const listOf = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join('');
  Kinds.listOf = listOf;
  const clueList = (texts, bad, hi) => `<ul class="clues">${texts.map((t, i) => `<li class="${i === bad ? 'bad' : hi?.includes(i) ? 'hi' : ''}">${t}</li>`).join('')}</ul>`;

  // --- who goes where. sets: lists of items that each fill the slots once. clues: { text, fits(p) } where p[id] is a slot number.
  Kinds.place = c => {
    const all = c.sets.flat(), setOf = id => c.sets.findIndex(s => s.some(x => x.id === id)), item = id => all.find(x => x.id === id);
    let solutions = [{}];
    for (const set of c.sets) solutions = solutions.flatMap(p => perms(set.map((_, i) => i)).map(o => ({ ...p, ...Object.fromEntries(set.map((x, i) => [x.id, o[i]])) })));
    solutions = solutions.filter(p => c.clues.every(q => q.fits(p)));
    const answer = solutions[0] || {};
    const board = (p, live) => `<div class="slots n${c.slots.length} ${c.tall ? 'tall' : ''}" style="--n:${c.slots.length}">${c.slots.map((s, i) => `<div class="slotcard">${c.slotPic ? pic(c.slotPic(i)) : ''}<span>${s}</span>${c.sets.map((set, k) => {
      const x = set.find(y => p[y.id] === i), tag = live ? 'button' : 'div';
      return `<${tag} class="cellbox ${x ? 'full' : ''}" ${live ? `data-act="slot" data-v="${i}.${k}" aria-label="${s}: ${x ? x.name : 'empty'}"` : ''}>${x ? pic(x.pic, '', x.id) + `<span>${x.name}</span>` : '?'}</${tag}>`;
    }).join('')}</div>`).join('')}</div>`;
    App.add({
      kind: 'place', ...c, logic: { solutions, play: () => [...Object.entries(answer).flatMap(([id, i]) => [['item', id], ['slot', `${i}.${setOf(id)}`]]), ['check']] },
      picture: () => c.sets.length > 1 ? svg(330, 250, c.sets.map((s, r) => s.map((x, i) => at(55 + i * 110, 66 + r * 122, 1, x.pic)).join('')).join('')) : line(c.sets[0].map(x => x.pic)),
      rules: [{ pic: line(c.sets[0].slice(0, 3).map(x => x.pic)), text: c.goal }, { pic: svg(200, 120, tick(100, 60, true, 2.3)), text: 'Every clue is true. Use them all!' }],
      mount(el, api) {
        let p = {}, held = null, bad = -1, done = false;
        const render = () => App.paint(el, `${clueList(c.clues.map(q => q.text), bad)}
          <div class="tray">${all.filter(x => p[x.id] === undefined).map(x => `<button class="pick" data-act="item" data-v="${x.id}" aria-pressed="${held === x.id}">${pic(x.pic, '', x.id)}${x.name}</button>`).join('')}</div>${board(p, !done)}
          ${done ? '' : `<div class="row"><button class="btn big" data-act="check" ${Object.keys(p).length < all.length ? 'disabled' : ''}>Check the clues</button></div>`}`);
        App.bind(el, (act, v) => {
          bad = -1;
          if (act === 'item') { held = held === v ? null : v; if (held) api.say(`Where does ${item(v).name} go?`); }
          if (act === 'slot') {
            const [i, k] = v.split('.').map(Number), set = held ? c.sets[setOf(held)] : c.sets[k], there = set.find(x => p[x.id] === i);
            if (there) delete p[there.id];
            if (held) { p[held] = i; held = null; } else if (!there) api.say('First tap someone or something from the top, then tap a place.');
          }
          if (act === 'check') {
            bad = c.clues.findIndex(q => !q.fits(p));
            if (bad < 0) { done = true; render(); return api.win(c.won || 'Every clue fits. Brilliant detective work!'); }
            api.say('Nearly! Look at the clue I’ve marked in orange. It doesn’t fit yet.', 'oops');
          }
          render();
        });
        api.say('Read the clues. Tap a picture, then tap where it goes.');
        render();
      },
      answer: { bigIdea: c.bigIdea, steps: c.steps.map(s => ({ text: s.text, pic: clueList(c.clues.map(q => q.text), -1, s.clues) + board(Object.fromEntries((s.show || all.map(x => x.id)).map(id => [id, answer[id]]))) })) }
    });
  };

  // --- true or fib. who: { name, says, true(t) }; t is the number of the pretend answer; exactly `count` are true.
  Kinds.truth = c => {
    const names = c.who.map(w => w.name), truth = t => c.who.map(w => !!w.true(t)), total = t => truth(t).filter(Boolean).length;
    const n = c.who.length, fits = names.map((_, i) => i).filter(t => total(t) === c.count), right = fits[0];
    const W = c.w || 100, H = c.h || 100;
    const face = (i, on) => svg(W, H, (on && !c.w ? '<circle cx="50" cy="50" r="49" fill="#ffe14d"/>' : '') + (c.w ? c.draw(i, on) : at(50, 54, .95, c.draw(i, on))));
    const still = t => `<div class="three n${n}" style="grid-template-columns:repeat(${n === 4 ? 2 : n},minmax(0,1fr))">${c.who.map((w, i) => `<div class="cell">${t === undefined ? '' : svg(44, 40, tick(22, 20, truth(t)[i]), truth(t)[i] ? 'true' : 'fib', 'mark')}${face(i, i === t)}<p class="ask">${w.name}</p><p class="sign">${w.says}</p></div>`).join('')}</div>`;
    const many = k => k === 1 ? 'only 1 is true' : k ? `${k} are true` : 'none are true';
    App.add({
      kind: 'truth', ...c, logic: { fits, truth, play: () => [['put', right], ...truth(right).map((b, i) => ['mark', i + (b ? 't' : 'f')]), ['check']] },
      picture: () => svg(n * (W + 14), H + 12, c.who.map((_, i) => at(i * (W + 14) + 7, 6, 1, c.w ? c.draw(i) : at(50, 54, .95, c.draw(i)))).join('')),
      mount(el, api) {
        let put = null, marks = c.who.map(() => null), out = [], done = false;
        const render = () => App.paint(el, `<div class="three n${n}" ${n === 4 ? 'style="--n:4"' : ''}>${c.who.map((w, i) => `<div class="cell">
            <button class="chestbtn" data-act="put" data-v="${i}" aria-pressed="${put === i}" aria-label="${c.pretend(w.name)}${out.includes(i) ? ' (crossed off)' : ''}" ${done ? 'disabled' : ''}><span style="display:block;position:relative">${face(i, put === i)}${out.includes(i) ? `<span class="crossed" data-k="out${i}">${svg(40, 40, tick(20, 20, false))}</span>` : ''}</span>${w.name}</button>
            <p class="sign">${w.says}</p>${put === null ? '' : `<div class="tf">${[true, false].map(b => `<button class="choice ${b ? '' : 'no'}" data-act="mark" data-v="${i}${b ? 't' : 'f'}" aria-pressed="${marks[i] === b}" aria-label="${w.name}: ${b ? 'true' : 'fib'}" ${done ? 'disabled' : ''}>${b ? '✓ True' : '✗ Fib'}</button>`).join('')}</div>`}</div>`).join('')}</div>
          ${put === null || done ? '' : `<div class="row"><button class="btn big" data-act="check" ${marks.includes(null) ? 'disabled' : ''}>Does it fit the rule?</button></div>`}`);
        App.bind(el, (act, v) => {
          if (act === 'put') { put = +v; marks = marks.map(() => null); api.say(`Let’s pretend: ${c.pretend(names[put])} Now read each ${c.word}. Would it be true, or a fib?`); }
          if (act === 'mark') marks[+v[0]] = v[1] === 't';
          if (act === 'check') {
            const real = truth(put), bad = marks.findIndex((m, i) => m !== real[i]), k = total(put);
            if (bad >= 0) api.say(`Have another look at “${c.who[bad].says}” (${names[bad]}). We’re pretending: ${c.pretend(names[put])} Is that true?`, 'oops');
            else if (k !== c.count) { if (!out.includes(put)) out.push(put); api.say(`Good checking! That way, ${many(k)}. But the rule says exactly ${c.count}. Cross it off!`, 'oops'); }
            else { done = true; render(); return api.win(`It fits the rule! ${c.reveal}${out.length < n - 1 ? ' Can you show why it can’t be any of the others?' : ''}`); }
          }
          render();
        });
        api.say(`Tap a picture to pretend that’s the answer. Then test each ${c.word}!`);
        render();
      },
      answer: { bigIdea: c.bigIdea, steps: [{ text: `There are only ${n} possible answers. So let’s pretend, and test each one.`, pic: still() },
        ...names.map((_, i) => i).filter(i => i !== right).map(i => ({ text: `${c.pretend(names[i])} Then ${many(total(i))}. The rule says exactly ${c.count}, so that’s not it.`, pic: still(i) })),
        { text: `${c.pretend(names[right])} Then ${many(total(right))}, just like the rule says. ${c.reveal}`, pic: still(right) }] }
    });
  };

  // --- secret codes. clues: { try: [digits], right, wrong } = how many are in the right / wrong place.
  Kinds.code = c => {
    const n = c.clues[0].try.length, nums = [1, 2, 3, 4, 5, 6];
    const score = (code, guess) => { const right = guess.filter((d, i) => code[i] === d).length; return [right, guess.filter(d => code.includes(d)).length - right]; };
    const fits = (code, q) => { const [a, b] = score(code, q.try); return a === q.right && b === q.wrong; };
    const all = k => k ? all(k - 1).flatMap(a => nums.filter(d => !a.includes(d)).map(d => [...a, d])) : [[]];
    const solutions = all(n).filter(code => c.clues.every(q => fits(code, q))), answer = solutions[0] || [];
    const say = q => !q.right && !q.wrong ? 'None of these numbers are in the code.' : [q.right && `${q.right} number${q.right > 1 ? 's are' : ' is'} right and in the <strong>right place</strong>.`, q.wrong && `${q.wrong} number${q.wrong > 1 ? 's are' : ' is'} in the code but in the <strong>wrong place</strong>.`].filter(Boolean).join(' ');
    const rows = c.clues.map(q => `<span class="digits">${q.try.map(d => `<b>${d}</b>`).join('')}</span>${say(q)}`);
    const show = d => `<div class="dials">${d.map(x => `<div class="dial"><output>${x || '?'}</output></div>`).join('')}</div>`;
    const safe = svg(300, 170, `<rect x="10" y="8" width="280" height="154" rx="22" fill="${Art.g('iron')}"/><rect x="24" y="22" width="252" height="126" rx="14" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>${Array.from({ length: n }, (_, i) => `<rect x="${150 + (i - n / 2) * 58 + 4}" y="48" width="50" height="62" rx="10" fill="${Art.g('gold')}"/>${Art.text(150 + (i - n / 2) * 58 + 29, 92, 38, '?')}`).join('')}<circle cx="150" cy="132" r="7" fill="#f9c22b"/>`);
    App.add({
      kind: 'code', ...c, logic: { solutions, play: () => [...answer.flatMap((d, i) => Array.from({ length: d - 1 }, () => ['up', i])), ['check']] },
      picture: () => safe,
      rules: [{ pic: safe, text: `The code has ${n} numbers, from 1 to 6. No number is used twice.` }, { pic: svg(200, 120, tick(100, 60, true, 2.3)), text: '“Right place” means the number is in the code, in exactly that spot.' }, { pic: svg(200, 110, `<path d="M40 40H150M126 18 152 40 126 62M160 84H50M74 62 48 84 74 106" stroke="#e08a00" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: '“Wrong place” means the number is in the code, but in a different spot.' }],
      mount(el, api) {
        let d = Array(n).fill(1), bad = -1, done = false;
        const render = () => App.paint(el, `${clueList(rows, bad)}<div class="dials">${d.map((x, i) => `<div class="dial"><button class="btn plain" data-act="up" data-v="${i}" aria-label="Dial ${i + 1} up" ${done ? 'disabled' : ''}>▲</button><output aria-label="Dial ${i + 1}">${x}</output><button class="btn plain" data-act="down" data-v="${i}" aria-label="Dial ${i + 1} down" ${done ? 'disabled' : ''}>▼</button></div>`).join('')}</div>${done ? '' : '<div class="row"><button class="btn big" data-act="check">Try this code</button></div>'}`);
        App.bind(el, (act, v) => {
          bad = -1;
          if (act === 'up') d[v] = d[v] % 6 + 1;
          if (act === 'down') d[v] = (d[v] + 4) % 6 + 1;
          if (act === 'check') {
            if (new Set(d).size < n) api.say('Remember, no number is used twice.', 'oops');
            else {
              bad = c.clues.findIndex(q => !fits(d, q));
              if (bad < 0) { done = true; render(); return api.win('Click! The lock springs open. You cracked the code!'); }
              api.say('The lock stays shut. Your code doesn’t match the clue I’ve marked.', 'oops');
            }
          }
          render();
        });
        api.say('These are codes someone already tried. Use the clues to turn the dials to the right code.');
        render();
      },
      answer: { bigIdea: c.bigIdea, steps: c.steps.map(s => ({ text: s.text, pic: clueList(rows, -1, s.clues) + show(s.code) })) }
    });
  };
}
