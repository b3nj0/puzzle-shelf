{
  const { svg, at, jar, sweet, tick, text, NAMES } = Art;
  const LABELS = ['toffee', 'mixed', 'choc'];
  // The only two ways to fill the jars so that every label is wrong.
  const WORLDS = [['mixed', 'choc', 'toffee'], ['choc', 'toffee', 'mixed']];
  const fits = (world, draw) => !draw || world[draw.jar] === 'mixed' || world[draw.jar] === draw.sweet;
  const logic = {
    LABELS, WORLDS, fits,
    // The two unhelpful jars always give the sweet that leaves both worlds possible.
    take: j => ({ jar: j, sweet: ['choc', Math.random() < .5 ? 'toffee' : 'choc', 'toffee'][j] }),
    judge(choice, draw) {
      const same = choice.findIndex((c, i) => c === LABELS[i]);
      if (same >= 0) return { result: 'label', jar: same };
      if (!fits(choice, draw)) return { result: 'sweet' };
      const other = WORLDS.find(w => w.join() !== choice.join() && fits(w, draw));
      return other ? { result: 'unsure', other } : { result: 'win' };
    }
  };
  const row = (jars, extra = '') => svg(660, 300, jars.map((j, i) => at(10 + i * 220, 46, 1, jar(j.in, j.label, j))).join('') + extra);

  App.add({
    id: 'jars', group: 'detective', title: 'The muddled sweet jars', accent: '#d81e5b', difficulty: 2, logic,
    teaser: 'Every label is wrong. You may take just one sweet.',
    question: 'Which jar should you take a sweet from, and how does one sweet sort out all three jars?',
    picture: () => svg(660, 300, [0, 1, 2].map(i => at(10 + i * 220, 46, 1, jar(null, LABELS[i]))).join(''), 'Three covered jars labelled Toffee, Mixed and Chocolate'),
    story: ['A cheeky monkey got into the sweet shop and swapped the labels on three jars.', 'Now <strong>every single label is wrong!</strong>', 'Can you work out what is really in each jar by taking out just one sweet?'],
    rules: [
      { pic: svg(330, 120, sweet('toffee', 55, 60, 1.35) + sweet('choc', 165, 60, 1.35) + sweet('mixed', 275, 60, 1.25)), text: 'One jar is all toffees, one is all chocolates, and one is a mix of both.' },
      { pic: svg(200, 120, `<rect x="10" y="26" width="180" height="66" rx="12" fill="#fffdf4" stroke="#c9b98e" stroke-width="3"/>${text(100, 71, 34, 'Label')}<path d="M18 88 182 30" stroke="#e02626" stroke-width="9" stroke-linecap="round"/>`), text: 'Every label is on the wrong jar.' },
      { pic: svg(200, 120, sweet('toffee', 56, 62, 1.4) + text(152, 80, 54, '×1')), text: 'You may take one sweet from one jar. No peeking inside!' }
    ],
    hints: ['Read the labels again. Each one is <em>wrong</em>. So what can you say about the jar labelled “Mixed” before you even touch it?',
      'Pretend you took a toffee from the jar labelled “Chocolate”. It might be all toffees, but could it be the mixed jar too? Would you know for sure?',
      'Look for a jar that can’t possibly be the mixed one. In that jar, one sweet tells you about <em>all</em> the sweets.'],
    mount(el, api) {
      let draw = null, choice = [null, null, null], other = null, done = false;
      api.say('Which jar will you take your one sweet from? Think before you pick!');
      const render = () => App.paint(el, `<div class="three">${LABELS.map((l, i) => `<div class="cell">
          ${svg(200, 250, jar(done ? choice[i] : null, done ? choice[i] : l, { good: done }), done ? 'Really ' + NAMES[choice[i]] : 'Covered jar with the wrong label: ' + NAMES[l])}
          ${draw ? `<div class="slot">${draw?.jar === i ? `<div class="pop">${svg(80, 60, sweet(draw.sweet, 40, 30, 1.15), 'You took a ' + (draw.sweet === 'choc' ? 'chocolate' : 'toffee'))}</div>` : ''}</div><p class="ask">What’s really inside?</p><div class="choices">${LABELS.map(k => `<button class="choice" data-act="choose" data-v="${i}${k}" aria-pressed="${choice[i] === k}" aria-label="Jar labelled ${NAMES[l]} is really ${NAMES[k]}" ${done ? 'disabled' : ''}>${svg(80, 40, sweet(k, 40, 20, k === 'mixed' ? 1 : 1.1))}${NAMES[k]}</button>`).join('')}</div>`
            : `<button class="btn" data-act="take" data-v="${i}">Take a sweet</button>`}</div>`).join('')}</div>
        ${draw && !done ? `<div class="row"><button class="btn big" data-act="check" ${choice.every(Boolean) ? '' : 'disabled'}>Check my answer</button><button class="btn plain" data-act="back">Put the sweet back</button></div>` : ''}
        ${other ? `<div class="maybe"><p class="ask">It could also be like this:</p><div class="three">${other.map(k => svg(200, 250, jar(k, k), NAMES[k])).join('')}</div></div>` : ''}`);
      App.bind(el, (act, v) => {
        if (act === 'take') {
          draw = logic.take(+v);
          api.say(`It’s a ${draw.sweet === 'choc' ? 'chocolate' : 'toffee'}! What does that tell you? Choose what is really in each jar.`);
        }
        if (act === 'back') { draw = null; other = null; choice = [null, null, null]; api.say('Sweet returned. Which jar would tell you the most?'); }
        if (act === 'choose') {
          const i = +v[0], k = v.slice(1);
          choice = choice.map((c, j) => c === k && j !== i ? null : c);
          choice[i] = choice[i] === k ? null : k; other = null;
        }
        if (act === 'check') {
          const r = logic.judge(choice, draw);
          if (r.result === 'label') api.say(`Hmm, you kept ${NAMES[LABELS[r.jar]]} in the jar labelled ${NAMES[LABELS[r.jar]]}. But every label is wrong!`, 'oops');
          if (r.result === 'sweet') api.say(`Look at the sweet you took. Could a ${draw.sweet === 'choc' ? 'chocolate' : 'toffee'} come out of the jar you chose for it?`, 'oops');
          if (r.result === 'unsure') { other = r.other; api.say('You might be right, but there is another way that fits too! Can you take a sweet that makes you sure?', 'oops'); }
          if (r.result === 'win') { done = true; render(); api.win('Yes! And you weren’t guessing. That one sweet made you completely sure.'); return; }
        }
        render();
      });
      render();
    },
    answer: {
      steps: [
        { text: 'Every label is wrong. So the jar labelled “Mixed” is <strong>not</strong> mixed. It must be all toffees or all chocolates.', pic: row([{ label: 'toffee' }, { label: 'mixed', ring: 1 }, { label: 'choc' }]) },
        { text: 'Take your sweet from that jar. Let’s say it’s a toffee. Then the whole jar must be toffees!', pic: row([{ label: 'toffee' }, { in: 'toffee', label: 'toffee', good: 1 }, { label: 'choc' }], sweet('toffee', 330, 24, 1.2)) },
        { text: 'Now look at the jar labelled “Chocolate”. It isn’t chocolate, because its label is wrong. It isn’t toffee, because we’ve found the toffees. So it’s the mixed jar!', pic: row([{ label: 'toffee' }, { in: 'toffee', label: 'toffee', good: 1 }, { in: 'mixed', label: 'mixed', good: 1 }]) },
        { text: 'Only chocolate is left, so it goes in the last jar. If your sweet was a chocolate instead, the same trick works with the two sweets swapped.', pic: row([{ in: 'choc', label: 'choc', good: 1 }, { in: 'toffee', label: 'toffee', good: 1 }, { in: 'mixed', label: 'mixed', good: 1 }]) }
      ],
      bigIdea: 'A wrong label is still a clue! Knowing what something <em>isn’t</em> can help you work out what it <em>is</em>.'
    }
  });
}
