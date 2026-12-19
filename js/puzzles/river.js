{
  const { svg, at, g, friends, farmer, boat, shadow, tick, text } = Art;
  const WHO = ['fox', 'hen', 'corn'];
  const logic = {
    start: () => ({ farmer: 0, fox: 0, hen: 0, corn: 0 }),
    row: (s, load) => { const t = { ...s, farmer: 1 - s.farmer }; if (load) t[load] = t.farmer; return t; },
    trouble: s => s.hen !== s.farmer && s.fox === s.hen ? 'hen' : s.hen !== s.farmer && s.corn === s.hen ? 'corn' : null,
    won: s => s.farmer && s.fox && s.hen && s.corn
  };
  const boatX = side => side ? 486 : 314;
  const place = (k, s, load) => load === k ? [boatX(s.farmer) + 42, 338] : [(s[k] ? 618 : 42) + WHO.indexOf(k) * 70, 318 + (k === 'hen' ? 22 : 0)];
  const move = ([x, y]) => `style="transform:translate(${x}px,${y}px)"`;
  const scene = (s, load, o = {}) => `${Art.river()}
    <g ${o.live ? 'id="boat"' : ''} class="glide" ${move([boatX(s.farmer), 358])}>${Art.piece('farmer', at(-38, -18, .95, farmer))}</g>
    ${WHO.map(k => `<g ${o.live ? `id="r-${k}"` : ''} class="glide" ${o.live ? `data-act="tap" data-v="${k}" role="button" tabindex="0" aria-label="${k}"` : ''} ${move(place(k, s, load))}><rect x="-36" y="-112" width="72" height="118" fill="transparent"/>${k === load ? '' : `<g class="foot">${shadow(0, 0, 26)}</g>`}${Art.piece(k, at(0, 0, .92, friends[k]))}</g>`).join('')}
    <g ${o.live ? 'id="hull"' : ''} class="glide" ${move([boatX(s.farmer), 358])} pointer-events="none">${Art.piece('hull', boat)}</g>${o.extra || ''}`;
  const still = (s, load, dir) => svg(800, 430, scene(s, load, { extra: dir ? `<path d="${dir > 0 ? 'M330 130H450M420 96 462 130 420 164' : 'M470 130H350M380 96 338 130 380 164'}" stroke="#1466e0" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : '' }), '', 'crop');
  const st = (farmer, fox, hen, corn) => ({ farmer, fox, hen, corn });
  const pair = (a, b, bad) => svg(230, 120, at(58, 112, .95, friends[a]) + at(172, 112, .95, friends[b]) + tick(115, 60, !bad, 1.1));

  App.add({
    id: 'river', kind: 'cross', group: 'move', title: 'Fox, hen and corn', accent: '#0f76b5', difficulty: 2, logic,
    teaser: 'Get everyone over the river with nobody eaten.',
    question: 'In what order can the farmer carry everything across so that nothing gets eaten?',
    picture: () => svg(800, 430, scene(logic.start()), 'A farmer in a boat, with a fox, a hen and some corn on the river bank', 'crop'),
    story: ['A farmer has to get a fox, a hen and some corn across the river to the red barn.', 'The boat is tiny. The farmer can only take <strong>one thing</strong> at a time.', 'But be careful what gets left behind!'],
    rules: [
      { pic: svg(230, 120, at(118, 86, .95, at(-38, -10, .68, farmer) + at(40, -10, .68, friends.hen) + boat)), text: 'The boat holds the farmer and one other thing.' },
      { pic: pair('fox', 'hen', 1), text: 'Without the farmer there, the fox eats the hen.' },
      { pic: pair('hen', 'corn', 1), text: 'Without the farmer there, the hen eats the corn.' },
      { pic: pair('fox', 'corn', 0), text: 'The fox and the corn are fine together.' }
    ],
    hints: ['Look for the troublemaker. Which one can’t be left with either of the others?',
      'The farmer is allowed to row back with an empty boat.',
      'Things can cross the river more than once! Sometimes you need to bring something <em>back</em>.'],
    mount(el, api) {
      let s = logic.start(), load = null, past = [], busy = false, stuck = false;
      el.innerHTML = `<div class="scene">${svg(800, 430, scene(s, null, { live: true }))}</div><p class="note" id="trips"></p><div class="row"><button class="btn big" data-act="row">Row across</button><button class="btn plain" data-act="undo">Undo last trip</button></div>`;
      // The scene is a picture with buttons in it, so it must not be hidden from screen readers.
      el.querySelector('svg').removeAttribute('aria-hidden');
      const q = x => el.querySelector(x);
      const render = () => {
        for (const x of ['#boat', '#hull']) q(x).style.transform = `translate(${boatX(s.farmer)}px,358px)`;
        for (const k of WHO) {
          const [x, y] = place(k, s, load), n = q('#r-' + k);
          n.style.transform = `translate(${x}px,${y}px)`; n.style.opacity = stuck === k ? .25 : 1;
          n.querySelector('.foot').style.opacity = load === k ? 0 : 1;
          n.setAttribute('aria-label', `${k}, ${load === k ? 'in the boat. Take out' : s[k] ? 'on the barn side' : 'on the starting side'}${load !== k && s[k] === s.farmer ? '. Put in the boat' : ''}`);
        }
        q('[data-act=row]').disabled = busy || !!stuck || logic.won(s);
        q('[data-act=row]').textContent = load ? `Row across with the ${load}` : 'Row across alone';
        q('[data-act=undo]').disabled = busy || !past.length || logic.won(s);
        q('#trips').textContent = `Trips across the river: ${past.length}`;
      };
      App.bind(el, (act, k) => {
        if (busy) return;
        if (act === 'tap') {
          if (stuck || logic.won(s)) return;
          if (s[k] !== s.farmer) { api.say(`The ${k} is on the other side of the river. The boat isn’t there!`, 'oops'); return; }
          load = load === k ? null : k;
          api.say(load ? `The ${k} is in the boat. Who is being left behind? Are they safe?` : 'Back on the bank. Who should go in the boat?');
        }
        if (act === 'undo') { s = past.pop(); load = null; stuck = false; api.say('Trip undone. What could you do differently?'); }
        if (act === 'row') {
          past.push(s); s = logic.row(s, load); busy = true; render();
          api.after(850, () => {
            busy = false; load = null; stuck = logic.trouble(s) || false; render();
            if (stuck) api.say(stuck === 'hen' ? 'Oh no! The fox was left with the hen, and gobbled it up! Undo that trip and try another way.' : 'Oh no! The hen was left with the corn, and pecked it all up! Undo that trip and try another way.', 'oops');
            else if (logic.won(s)) api.win(`Everyone made it, in ${past.length} trips!${past.length > 7 ? ' Can you find a way that takes only 7?' : ' That’s the fewest possible!'}`);
            else api.say('Safe across! Who goes next?');
          });
        }
        render();
      });
      api.say('Tap the fox, the hen or the corn to put it in the boat. Then press Row.');
      render();
    },
    answer: {
      steps: [
        { text: 'The hen is the troublemaker: she can’t stay with the fox <em>or</em> the corn. So take the hen first.', pic: still(st(0, 0, 0, 0), 'hen', 1) },
        { text: 'Leave the hen by the barn and row back alone. The fox and the corn were fine together.', pic: still(st(1, 0, 1, 0), null, -1) },
        { text: 'Now take the fox across.', pic: still(st(0, 0, 1, 0), 'fox', 1) },
        { text: 'Here’s the clever bit! The fox and hen can’t stay together, so bring the <strong>hen back</strong> with you.', pic: still(st(1, 1, 1, 0), 'hen', -1) },
        { text: 'Leave the hen at the start, and take the corn across.', pic: still(st(0, 1, 0, 0), 'corn', 1) },
        { text: 'The fox and the corn are safe together. Row back alone.', pic: still(st(1, 1, 0, 1), null, -1) },
        { text: 'Last of all, fetch the hen. That’s trip number 7!', pic: still(st(0, 1, 0, 1), 'hen', 1) },
        { text: 'Everyone is across and nobody got eaten. Taking the corn third and the fox fifth works too!', pic: still(st(1, 1, 1, 1)) }
      ],
      bigIdea: 'Sometimes you have to take a step <em>backwards</em> to move forwards. Bringing the hen back feels wrong, but it solves the puzzle.'
    }
  });
}
