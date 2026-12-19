{
  const { svg, at, g, coin, shadow, text, tick } = Art;
  const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const logic = {
    ALL,
    // The heavy coin isn't chosen in advance: each weighing keeps as many suspects as it can,
    // so a lucky guess never wins but good thinking always does.
    weigh(suspects, left, right) {
      const out = [
        { tilt: -1, suspects: suspects.filter(c => left.includes(c)) },
        { tilt: 1, suspects: suspects.filter(c => right.includes(c)) },
        { tilt: 0, suspects: suspects.filter(c => !left.includes(c) && !right.includes(c)) }
      ].filter(o => o.suspects.length);
      const most = Math.max(...out.map(o => o.suspects.length)), best = out.filter(o => o.suspects.length === most);
      return best[Math.random() * best.length | 0];
    }
  };
  const W = 660, H = 500, drop = tilt => [-tilt * 29, tilt * 29];
  const spot = (n, left, right, tilt) => {
    for (const [i, pan] of [left, right].entries()) {
      const k = pan.indexOf(n);
      if (k >= 0) return [(i ? 495 : 165) + (k - (pan.length - 1) / 2) * 69, 246 + drop(tilt)[i]];
    }
    return [42 + (n - 1) * 72, 440];
  };
  const pan = `<path d="M0-152-118 0M0-152 118 0" stroke="#8a6a1e" stroke-width="4"/><path d="M-142 0H142Q126 30 60 32H-60Q-126 30-142 0Z" fill="${g('gold')}" stroke="#a86a05" stroke-width="2"/><path d="M-124 8H70" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>`;
  const scene = (left, right, tilt, o = {}) => `<rect width="${W}" height="${H}" fill="#fff4d6"/><path d="M0 385H${W}V${H}H0Z" fill="${g('wood')}"/><path d="M0 390H${W}" stroke="#fff" stroke-opacity=".45" stroke-width="6"/>
    ${shadow(330, 384, 110, 10)}<path d="M316 92H344L352 350H308Z" fill="${g('gold')}" stroke="#a86a05" stroke-width="2"/><path d="M240 382Q246 346 330 344Q414 346 420 382Z" fill="${g('gold')}" stroke="#a86a05" stroke-width="2"/>
    <g ${o.live ? 'id="beam"' : ''} class="glide" style="transform-origin:330px 98px;transform:rotate(${tilt * 10}deg)"><rect x="150" y="89" width="360" height="18" rx="9" fill="${g('gold')}" stroke="#a86a05" stroke-width="2"/><path d="M164 94H480" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/></g>
    <circle cx="330" cy="98" r="19" fill="${g('red')}" stroke="#7a0f0c" stroke-width="2"/><ellipse cx="325" cy="90" rx="7" ry="4" fill="#fff" opacity=".7"/>
    ${[0, 1].map(i => `<g ${o.live ? `id="pan${i}"` : ''} class="glide" style="transform:translate(${i ? 495 : 165}px,${278 + drop(tilt)[i]}px)" ${o.live ? `data-act="pan" data-v="${i}" role="button" tabindex="0" aria-label="Choose the ${i ? 'right' : 'left'} pan"` : ''}>${o.live ? '<rect class="glowpan" x="-150" y="-74" width="300" height="116" rx="24" fill="#ffd95c" stroke="#e08a00" stroke-width="4" stroke-dasharray="12 9" opacity="0"/>' : ''}${pan}</g>`).join('')}
    ${ALL.map(n => { const [x, y] = spot(n, left, right, tilt); return `<g ${o.live ? `id="c${n}"` : ''} class="glide" style="transform:translate(${x}px,${y}px)" ${o.live ? `data-act="coin" data-v="${n}" role="button" tabindex="0" aria-label="Coin ${n}"` : ''}><circle class="halo" r="38" fill="${o.real?.includes(n) ? '#2fa84f' : '#e02626'}" opacity="${o.real?.includes(n) || o.maybe?.includes(n) ? 1 : 0}"/>${coin(n)}</g>`; }).join('')}`;
  const still = (l, r, t, o) => svg(W, H, scene(l, r, t, o), '', 'crop');
  const group = (nums, x) => nums.map((n, i) => at(x + (i % 3) * 68, 60, .95, coin(n))).join('');

  App.add({
    id: 'coins', kind: 'weigh', group: 'measure', title: 'The heavy coin', accent: '#b85400', difficulty: 3, logic,
    teaser: 'Find the odd coin with only two weighings.',
    question: 'How can you always find the one heavy coin out of nine, using the scales only twice?',
    picture: () => svg(W, H - 10, scene([1, 4, 7], [2, 5, 8], 1), 'Golden scales with coins in each pan', 'crop'),
    story: ['Here are nine gold coins. They look exactly the same.', 'But one is a trick coin, and it’s a tiny bit <strong>heavier</strong> than the others.', 'The old scales will only work twice more. Can you find the heavy coin?'],
    rules: [
      { pic: svg(240, 120, [[50, 36], [120, 36], [190, 36], [50, 92], [120, 92], [190, 92]].map(([x, y], i) => at(x, y, .72, coin(i + 1))).join('')), text: 'Eight coins weigh the same. One is heavier.' },
      { pic: svg(W, 388, scene([1, 2], [3, 4], -1), '', 'crop'), text: 'The heavier side goes down. If the sides weigh the same, the scales stay level.' },
      { pic: svg(200, 120, text(100, 92, 96, '2', '#b85400')), text: 'You can only use the scales twice. Put the same number of coins on each side.' }
    ],
    hints: ['You don’t have to put every coin on the scales. What could you learn about the coins you leave <em>off</em>?',
      'The scales can do three things: tip left, tip right, or stay level. Could you split the coins so each one tells you something?',
      'After the first weighing, you want as few suspects as possible, whatever the scales do. Try sharing the coins into equal groups.'],
    mount(el, api) {
      let side = 0, pans = [[], []], tilt = 0, suspects = ALL, log = [], mode = 'load', weighed = false;
      el.innerHTML = `<div class="scene">${svg(W, H, scene([], [], 0, { live: true }))}</div><p class="note" id="left"></p>
        <div class="row"><button class="btn big" data-act="weigh">Weigh them</button><button class="btn plain" data-act="clear">Clear the scales</button><button class="btn plain" data-act="guess"></button></div><ol class="log" aria-label="Your weighings"></ol>`;
      el.querySelector('svg').removeAttribute('aria-hidden');
      const q = x => el.querySelector(x);
      const names = a => a.join(', ').replace(/, (\d)$/, ' and $1');
      const render = (halo = []) => {
        q('#beam').style.transform = `rotate(${tilt * 10}deg)`;
        [0, 1].forEach(i => {
          q('#pan' + i).style.transform = `translate(${i ? 495 : 165}px,${278 + drop(tilt)[i]}px)`;
          q('#pan' + i).querySelector('.glowpan').setAttribute('opacity', mode === 'load' && log.length < 2 && side === i ? .6 : 0);
          q('#pan' + i).setAttribute('aria-pressed', side === i);
        });
        ALL.forEach(n => {
          const [x, y] = spot(n, ...pans, tilt), c = q('#c' + n);
          c.style.transform = `translate(${x}px,${y}px)`;
          c.setAttribute('aria-label', `Coin ${n}, ${pans[0].includes(n) ? 'in the left pan' : pans[1].includes(n) ? 'in the right pan' : 'on the table'}`);
          c.querySelector('.halo').setAttribute('opacity', halo.includes(n) ? 1 : 0);
        });
        const left = 2 - log.length;
        q('#left').textContent = mode === 'done' ? '' : mode === 'guess' ? 'Tap the coin you think is heavy.' : left ? `Weighings left: ${left}. Coins go in the ${side ? 'right' : 'left'} pan. Tap the other pan to swap.` : 'No weighings left. Which coin is it?';
        q('[data-act=weigh]').disabled = mode !== 'load' || !left || weighed;
        q('[data-act=clear]').disabled = mode === 'done' || !(pans[0].length + pans[1].length);
        q('[data-act=guess]').disabled = mode === 'done';
        q('[data-act=guess]').textContent = mode === 'guess' ? 'Wait, not yet' : 'I know which coin!';
        q('.log').innerHTML = log.map((w, i) => `<li>${i + 1}. ${names(w.l)} ${w.tilt < 0 ? 'were heavier than' : w.tilt > 0 ? 'were lighter than' : 'weighed the same as'} ${names(w.r)}</li>`).join('');
      };
      const level = () => { tilt = 0; weighed = false; };
      App.bind(el, (act, v) => {
        if (mode === 'done') return;
        if (act === 'guess') {
          mode = mode === 'guess' ? 'load' : 'guess';
          api.say(mode === 'guess' ? 'Tap the heavy coin. Are you sure you know?' : 'Good idea. Take your time.');
        }
        if (act === 'pan' && mode === 'load') { side = +v; }
        if (act === 'clear') { pans = [[], []]; level(); }
        if (act === 'coin') {
          const n = +v;
          if (mode === 'guess') {
            if (suspects.length === 1 && suspects[0] === n) { mode = 'done'; render([n]); api.win(`Coin ${n} is the heavy one! You found it by thinking, not by luck.`); return; }
            mode = 'load';
            if (!suspects.includes(n)) api.say(`It can’t be coin ${n}. Look at what your weighings told you.`, 'oops');
            else { api.say(`It might be coin ${n}, but it could be any of these: ${names(suspects)}. ${log.length < 2 ? 'Use the scales to find out more!' : 'Press Start again and try weighing different groups.'}`, 'oops'); render(suspects); return; }
          } else if (log.length >= 2) { api.say('The scales are worn out! If you know the heavy coin, press “I know which coin!”', 'oops'); }
          else {
            const on = pans.findIndex(p => p.includes(n)); level();
            if (on >= 0) pans[on] = pans[on].filter(c => c !== n);
            else if (pans[side].length >= 4) api.say(`The ${side ? 'right' : 'left'} pan is full. Tap the other pan to fill that one.`, 'oops');
            else pans[side] = [...pans[side], n];
          }
        }
        if (act === 'weigh') {
          const [l, r] = pans;
          if (!l.length || l.length !== r.length) { api.say(l.length + r.length ? 'Put the same number of coins on each side, or it isn’t a fair test.' : 'Put some coins on the scales first. Tap a coin to move it.', 'oops'); return; }
          const w = logic.weigh(suspects, l, r);
          suspects = w.suspects; tilt = w.tilt; weighed = true; log.push({ l, r, tilt });
          api.say((tilt ? `The ${tilt < 0 ? 'left' : 'right'} side went down!` : 'The scales stayed level!') + ' What does that tell you about every coin?');
        }
        render();
      });
      api.say('Tap a coin to put it on the scales. Tap it again to take it off.');
      render();
    },
    answer: {
      steps: [
        { text: 'Share the nine coins into three groups of three.', pic: svg(W, 360, [[1, 2, 3], [4, 5, 6], [7, 8, 9]].map((a, i) => at(225, 4 + i * 118, 1, `<rect x="-60" y="6" width="330" height="104" rx="26" fill="${['#ffe1ea', '#dff1ff', '#e4f7df'][i]}"/>` + group(a, 36))).join('')) },
        { text: 'Weigh one group against another, and leave the third on the table. If the scales tip, the heavy coin is in the side that went down.', pic: still([1, 2, 3], [4, 5, 6], -1, { maybe: [1, 2, 3] }) },
        { text: 'If they stay level, all six of those coins are normal. So the heavy coin must be in the group on the table!', pic: still([1, 2, 3], [4, 5, 6], 0, { maybe: [7, 8, 9] }) },
        { text: 'Either way, only three suspects are left, after one weighing. Now do the same trick: weigh one suspect against another.', pic: still([7], [8], 0, { maybe: [7, 8, 9] }) },
        { text: 'If one side goes down, that’s the heavy coin. If they stay level, it must be the coin you left out. Here, it’s coin 9!', pic: still([7], [8], 0, { real: [9] }) }
      ],
      bigIdea: 'The scales tell you about the coins you <em>didn’t</em> weigh, too! Three groups match the three things scales can do: tip left, tip right, or stay level.'
    }
  });
}
