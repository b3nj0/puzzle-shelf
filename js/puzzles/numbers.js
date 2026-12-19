{
  const { svg, at, g, text, critters, fruit, pic, sock, sweet, owl, tick } = Art;
  const nums = (a, w = 300) => svg(w, 110, a.map((n, i) => `<g transform="translate(${w / a.length * (i + .5)} 55)"><circle r="${Math.min(30, w / a.length / 2 - 3)}" fill="${g('gold')}" stroke="#8a5a06" stroke-width="2"/>${text(0, 10, 28, n, '#3b2200')}</g>`).join(''));
  const N = { group: 'number', accent: '#8a5200' };

  Kinds.circles({
    ...N, id: 'plus', title: 'The magic plus', difficulty: 1, teaser: 'Make both lines add up to the same.', question: 'How can you put 1 to 5 in the plus so both lines have the same total?', w: 460, h: 420,
    nodes: [[230, 60], [80, 210], [230, 210], [380, 210], [230, 360]], lines: [[1, 2, 3], [0, 2, 4]], links: [[1, 3], [0, 4]], solution: [1, 2, 3, 4, 5], won: 'Both lines match!',
    nearly: 'All the numbers are in, but the two lines don’t match yet. Which numbers could you swap?', story: ['A magician has a plus sign made of five circles.', 'It only works if the line going <strong>across</strong> and the line going <strong>down</strong> add up to the same number.', 'Can you switch on the magic?'],
    rules: [{ pic: nums([1, 2, 3, 4, 5]), text: 'Use each number from 1 to 5 once.' }, { pic: svg(200, 120, `<path d="M100 14V106M54 60H146" stroke="#b9aede" stroke-width="14" stroke-linecap="round"/><circle cx="100" cy="60" r="20" fill="${g('gold')}"/>`), text: 'The across line and the down line must have the same total. The middle number is in both!' }],
    hints: ['The middle number is in both lines, so it doesn’t make a difference. Just think about the two <em>pairs</em> around it.', 'You need two pairs with the same total. If 3 is in the middle, which pairs can you make from 1, 2, 4 and 5?', 'Try putting the smallest number with the biggest number.'],
    steps: [{ text: 'The middle number counts in both lines. So we only need the two pairs around it to match. Let’s put 3 in the middle.', show: [2] }, { text: 'Now put the smallest with the biggest: 1 + 5 = 6.', show: [0, 2, 4] }, { text: 'The other two make 2 + 4 = 6 as well. Both lines add up to 9! It works with 1 or 5 in the middle too.' }],
    bigIdea: 'Pair the smallest with the biggest, then the next smallest with the next biggest. The totals balance out!'
  });
  Kinds.circles({
    ...N, id: 'triangle', title: 'The magic triangle', difficulty: 2, teaser: 'Every side has to make 9.', question: 'How can you put 1 to 6 on the triangle so each side makes 9?', w: 520, h: 440, total: 9,
    nodes: [[260, 60], [170, 215], [350, 215], [80, 370], [260, 370], [440, 370]], lines: [[0, 1, 3], [3, 4, 5], [0, 2, 5]], solution: [1, 6, 5, 2, 4, 3], won: 'Every side makes 9!',
    nearly: 'All the numbers are in, but not every side makes 9 yet. Look at the totals below.', story: ['This old stone triangle opens a secret passage.', 'Each side has three numbers, and <strong>every side must add up to 9</strong>.', 'Which number goes where?'],
    rules: [{ pic: nums([1, 2, 3, 4, 5, 6]), text: 'Use each number from 1 to 6 once.' }, { pic: svg(200, 120, text(100, 92, 96, '9', '#8a5200')), text: 'The three numbers along every side must make 9.' }],
    hints: ['The numbers in the corners are special. How many sides is each corner in?', 'Corner numbers get counted twice. If you want small totals, should the corners be big or small?', 'Try putting the three smallest numbers in the corners.'],
    steps: [{ text: 'Each corner is part of two sides, so it gets counted twice. Nine is quite small, so put the smallest numbers in the corners: 1, 2 and 3.', show: [0, 3, 5] }, { text: 'The side with 1 and 2 needs 6 more. The side with 2 and 3 needs 4 more.', show: [0, 1, 3, 4, 5] }, { text: 'The side with 1 and 3 needs 5 more, and 5 is just what’s left!' }],
    bigIdea: 'Look for the special places. The corners do two jobs at once, so decide about those first.'
  });
  Kinds.circles({
    ...N, id: 'magicsquare', title: 'The magic square', difficulty: 3, teaser: 'A puzzle thousands of years old.', question: 'How can you fill the square so every line makes 15?', w: 440, h: 440, total: 15, given: { 0: 2 },
    nodes: [0, 1, 2].flatMap(y => [0, 1, 2].map(x => [80 + x * 140, 80 + y * 140])), lines: [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], solution: [2, 7, 6, 9, 5, 1, 4, 3, 8], won: 'Every line makes 15. That’s real magic!',
    nearly: 'All the numbers are in, but some lines don’t make 15. Look at the totals below.', story: ['An old story says a turtle crawled out of a river with this pattern on its shell.', 'Every row, every column and both diagonals <strong>add up to 15</strong>.', 'The 2 is already there. Can you find the rest?'],
    rules: [{ pic: nums([1, 2, 3, 4, 5, 6, 7, 8, 9]), text: 'Use each number from 1 to 9 once.' }, { pic: svg(200, 120, `${[20, 60, 100].map(y => `<path d="M40 ${y}H160M${y + 40} 10V110" stroke="#b9aede" stroke-width="7"/>`).join('')}<path d="M50 10 150 110M150 10 50 110" stroke="#e08a00" stroke-width="7"/>`), text: 'All 8 lines must make 15: across, down and corner to corner.' }],
    hints: ['The middle circle is in more lines than any other. Which number is in the middle of 1 to 9?', 'With 5 in the middle, the two ends of each line through it must make 10. So what’s opposite the 2?', 'The other corners are even numbers too. Try 4 and 6.'],
    steps: [{ text: 'The middle is in four lines, so it needs the number in the middle of 1 to 9. That’s 5.', show: [0, 4] }, { text: 'Now the ends of every line through 5 have to make 10. Opposite the 2 goes 8.', show: [0, 4, 8] }, { text: '4 and 6 also make 10. Put them in the other two corners.', show: [0, 2, 4, 6, 8] }, { text: 'Each side now has just one gap. 2 + 6 needs 7, 2 + 4 needs 9, 6 + 8 needs 1, and 4 + 8 needs 3.' }],
    bigIdea: '5 is in the middle, and everything else comes in pairs that make 10: 1 and 9, 2 and 8, 3 and 7, 4 and 6.'
  });
  {
    const nodes = [[200, 70], [320, 70], [80, 190], [200, 190], [320, 190], [440, 190], [200, 310], [320, 310]];
    const links = nodes.flatMap(([x, y], i) => nodes.flatMap(([u, v], j) => j > i && Math.abs(x - u) < 130 && Math.abs(y - v) < 130 ? [[i, j]] : []));
    const bad = v => [...new Set(links.filter(([a, b]) => v[a] && v[b] && Math.abs(v[a] - v[b]) === 1).flat())];
    Kinds.circles({
      ...N, id: 'neighbours', title: 'Grumpy neighbours', difficulty: 3, teaser: 'Keep numbers that are next to each other apart.', question: 'How can you place 1 to 8 so no joined circles have next-door numbers?', w: 520, h: 380,
      nodes, links, bad, fits: v => !bad(v).length, solution: [3, 5, 7, 1, 8, 2, 4, 6], won: 'Peace at last! No grumpy neighbours.', nearly: 'Some grumpy neighbours are still joined. They’re shown in red.', oops: 'Uh-oh, the red ones are next-door numbers. They’re joined by a line, so they’ll argue!',
      story: ['Numbers that come next to each other when you count don’t get on at all!', '3 can’t stand 2 or 4. And 7 can’t stand 6 or 8.', 'Put all eight numbers in the circles, but <strong>never join two grumpy neighbours</strong>.'],
      rules: [{ pic: nums([1, 2, 3, 4, 5, 6, 7, 8]), text: 'Use each number from 1 to 8 once.' }, { pic: svg(300, 100, `<path d="M60 50H240" stroke="#b9aede" stroke-width="9"/>${[[60, 3], [240, 4]].map(([x, n]) => `<g transform="translate(${x} 50)"><circle r="32" fill="${g('red')}"/>${text(0, 12, 34, n, '#fff')}</g>`).join('')}${tick(150, 50, false, 1.1)}`), text: 'A line can’t join numbers like 3 and 4, or 7 and 8.' }],
      hints: ['Look at the two circles in the very middle. How many lines does each one have?', 'Those two are joined to nearly everything. Which two numbers have only <em>one</em> grumpy neighbour?', '1 only argues with 2. 8 only argues with 7. Put 1 and 8 in the middle! Then where must 2 and 7 go?'],
      steps: [{ text: 'The two middle circles are joined to almost everyone. So they need the calmest numbers. 1 only argues with 2, and 8 only argues with 7.', show: [3, 4] }, { text: 'There’s just one circle that isn’t joined to 1. That’s where 2 has to go. In the same way, 7 goes in the only circle not joined to 8.', show: [2, 3, 4, 5] }, { text: 'Now 3, 4, 5 and 6 are left. Keep 3 away from 2, and 6 away from 7. Everyone’s happy!' }],
      bigIdea: 'Do the hardest place first. If you leave it until the end, nothing will fit.'
    });
  }

  // --- number machines
  const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const M = { group: 'number', accent: '#0f6d7a' };
  Kinds.machine({
    ...M, id: 'machine1', title: 'The number-munching machine', difficulty: 2, colour: 'wrap', teaser: 'Feed it numbers and find its secret rule.', question: 'What does the machine do to every number?', rule: n => n * 2 + 1, tests: [12, 20, 100], won: 'You found the rule! It doubles the number, then adds 1.',
    story: ['This hungry machine eats a number and spits out a different one.', 'It does <strong>the same thing</strong> to every number, but it won’t say what.', 'Feed it, watch carefully, and find its secret rule.'],
    hints: ['Feed it 1, then 2, then 3, in order. How much does the answer go up each time?', 'It goes up in twos, so something is being doubled. Compare “double the number” with what comes out.', 'Double 5 is 10. What came out when you put in 5?'],
    steps: [{ text: 'Try the numbers in order: 1, 2, 3, 4. The answers are 3, 5, 7, 9. They go up by 2 each time.', at: 4, show: [1, 2, 3, 4] }, { text: 'Going up in twos means doubling. But double 5 is 10, and the machine says 11. That’s always 1 more!', at: 5, show: [3, 4, 5] }, { text: 'The rule is: double it, then add 1. So 12 gives 25, 20 gives 41 and 100 gives 201.', at: 10, show: [12, 20, 100] }],
    bigIdea: 'Don’t try numbers at random. Change just a little bit each time, and patterns jump out.'
  });
  Kinds.machine({
    ...M, id: 'machine2', title: 'The sneaky word machine', difficulty: 3, colour: 'potion', teaser: 'This machine isn’t doing sums at all...', question: 'What is the sneaky machine’s rule?', rule: n => WORDS[n].length, tests: [11, 13, 20], won: 'You got it! It counts the letters in the number’s name.',
    story: ['This machine looks just like the other one, but it’s much sneakier.', 'The answers go up, then down, then up again!', 'It still follows <strong>one simple rule</strong>. Can you spot it?'],
    hints: ['No adding or multiplying will work here. Try all ten numbers and look at the list.', '4 gives 4! It’s the only number that does. What’s special about the word “four”?', 'Write the numbers as words: one, two, three. Now look at the answers again.'],
    steps: [{ text: 'The answers jump about: 3, 3, 5, 4, 4. No sum does that. So maybe it isn’t about sums at all!', at: 3, show: [1, 2, 3, 4, 5] }, { text: 'Write them as words. O-N-E has 3 letters. T-H-R-E-E has 5 letters. F-O-U-R has 4 letters!', at: 4, show: [1, 3, 4] }, { text: 'The machine counts letters. “Eleven” has 6, “thirteen” has 8 and “twenty” has 6.', at: 7, show: [11, 13, 20] }],
    bigIdea: 'If an idea isn’t working, try a totally different kind of idea. Puzzles love to make you look the wrong way!'
  });

  // --- the last sweet: the owl always plays perfectly, so only the trick can beat it
  {
    const TOTAL = 12, owlMove = n => n % 4 || 1 + Math.floor(Math.random() * Math.min(3, n));
    const row = (n, o = {}) => svg(640, 230, Array.from({ length: TOTAL }, (_, i) => { const x = 60 + i % 4 * 70 + (i >> 2) * 0, y = 45 + (i >> 2) * 70; return `${i % 4 === 0 && o.groups ? `<rect x="20" y="${y - 32}" width="292" height="64" rx="18" fill="${['#ffe1ea', '#dff1ff', '#e4f7df'][i >> 2]}"/>` : ''}<g opacity="${i < n ? 1 : .13}">${sweet(i % 2 ? 'choc' : 'toffee', x, y, .95)}</g>`; }).join('') + at(480, 205, 1.35, owl) + (o.say ? text(480, 225, 24, o.say) : ''));
    App.add({
      ...N, accent: '#9b2d5b', id: 'lastsweet', title: 'Beat the owl', difficulty: 3, teaser: 'Take the last sweet to win. But the owl is very clever!', question: 'How can you win every single time?', picture: () => row(TOTAL),
      logic: { special: 'nim', verify: a => { for (let t = 0; t < 500; t++) { let n = TOTAL; while (n) { const k = owlMove(n); a(k >= 1 && k <= 3 && k <= n); n -= k; a(n > 0); n -= 4 - k; } } } },
      story: ['The owl wants to play a game with 12 sweets.', 'You take turns. Each time, you can take <strong>1, 2 or 3</strong> sweets.', 'Whoever takes the <strong>very last sweet</strong> wins. And the owl never makes a mistake!'],
      rules: [{ pic: svg(300, 110, sweet('toffee', 50, 58, 1) + sweet('choc', 150, 58, 1.1) + sweet('toffee', 250, 58, 1)), text: 'Take 1, 2 or 3 sweets on your turn.' }, { pic: svg(200, 120, sweet('choc', 100, 60, 2)), text: 'If you take the last sweet, you win!' }, { pic: svg(120, 130, at(60, 124, .95, owl)), text: 'You choose who goes first. Choose carefully...' }],
      hints: ['Play a few times and watch the end of the game. How many sweets are left when you know you’ve lost?', 'If it’s your turn and there are 4 left, you can’t win. So try to leave the <em>owl</em> with 4! What number should you leave before that?', 'You want to leave the owl with 8, and then with 4. With 12 sweets, would you rather go first or second?'],
      mount(el, api) {
        let n = TOTAL, turn = null, over = false, last = '';
        const render = () => App.paint(el, `<div class="scene mid" style="padding:10px">${row(n)}</div><p class="note">${over ? '' : `Sweets left: ${n}. ${last}`}</p><div class="row">${turn === null ? '<button class="btn big" data-act="first" data-v="me">I’ll go first</button><button class="btn big" data-act="first" data-v="owl">You go first, Owl</button>' : over ? '<button class="btn big" data-act="more">Play again</button>' : [1, 2, 3].map(k => `<button class="btn big" data-act="take" data-v="${k}" ${turn === 'me' && n >= k ? '' : 'disabled'}>Take ${k}</button>`).join('')}</div>`);
        const owls = () => api.after(1100, () => { const k = owlMove(n); n -= k; last = `The owl took ${k}.`; if (!n) { over = true; api.say('I took the last sweet, so I win! Want to try again? Watch for the number where it all goes wrong.', 'oops'); } else { turn = 'me'; api.say(`I’ll take ${k}. That leaves ${n}. Your turn!`); } render(); });
        App.bind(el, (act, v) => {
          if (act === 'more') { n = TOTAL; turn = null; over = false; last = ''; api.say('Twelve fresh sweets! Who goes first this time?'); }
          if (act === 'first') { turn = v; if (v === 'owl') { api.say('Me first? Hmm, let me think...'); owls(); } else api.say('Off you go! Take 1, 2 or 3.'); }
          if (act === 'take') { n -= +v; last = `You took ${v}.`; if (!n) { over = true; render(); return api.win('You took the last sweet. You beat the owl! Can you do it every time?'); } turn = 'owl'; api.say('Hmm, let me think...'); owls(); }
          render();
        });
        api.say('I love this game, and I never lose! Well, almost never. Who goes first?'); render();
      },
      answer: {
        steps: [{ text: 'Start at the end. If there are <strong>4 left</strong> and it’s the owl’s turn, the owl can’t take them all. And whatever it leaves, you can take!', pic: row(4, { groups: 1 }) }, { text: 'So how do you make sure the owl gets 4? Leave it with <strong>8</strong> first. Whatever it takes, you take enough to make 4 together.', pic: row(8, { groups: 1 }) }, { text: 'If the owl takes 1, you take 3. If it takes 2, you take 2. If it takes 3, you take 1. That’s one whole row each time!', pic: row(8, { groups: 1 }) }, { text: '12 is three rows of 4. So let the <strong>owl go first</strong>, and finish off the row every time. You’ll always get the last sweet!', pic: row(12, { groups: 1 }) }],
        bigIdea: 'To win a game, think backwards from the end. Find the position you want to leave, then work out how to get there.'
      }
    });
  }

  // --- socks in the dark: the drawer is always as unlucky as it can be
  {
    const COL = ['red', 'blue', 'corn'], luck = n => Array.from({ length: n }, (_, i) => i % 3), NEED = 4;
    const show = (l, o = {}) => svg(640, 200, `<rect width="640" height="200" rx="22" fill="${o.light ? '#fff3c2' : '#2b2f52'}"/>${l.length ? l.map((c, i) => { const s = Math.min(1.15, 6.2 / l.length); return (o.pair?.includes(i) ? `<circle cx="${640 / l.length * (i + .5)}" cy="100" r="${56 * s}" fill="#ffc928"/>` : '') + Art.piece('sock' + i, at(640 / l.length * (i + .5) - 8 * s, 102, s, sock(COL[c]))); }).join('') : `${[[90, 60], [200, 130], [330, 70], [440, 140], [560, 80]].map(([x, y], i) => at(x, y, .8, `<g opacity=".28" transform="rotate(${i * 50})">${sock('white')}</g>`)).join('')}${text(320, 120, 60, '?', '#fff')}`}`);
    const twins = l => { for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) if (l[i] === l[j]) return [j, i]; return null; };
    App.add({
      ...N, accent: '#39428c', id: 'socks', title: 'Socks in the dark', difficulty: 1, teaser: 'How many must you grab to be sure of a pair?', question: 'What’s the smallest number of socks you can take and be certain of a matching pair?', picture: () => show([0, 1, 2], {}),
      logic: { play: () => [...Array(NEED - 1).fill(['plus']), ['grab']], verify: a => { a(!twins(luck(NEED - 1))); for (let i = 0; i < 81; i++) a(twins([i % 3, (i / 3 | 0) % 3, (i / 9 | 0) % 3, (i / 27 | 0) % 3])); } },
      story: ['It’s early, it’s dark and you can’t turn on the light.', 'In the drawer there are lots of red, blue and yellow socks, all mixed up.', 'What’s the <strong>smallest number</strong> you can grab and be <strong>completely sure</strong> that two of them match?'],
      rules: [{ pic: svg(330, 110, [0, 1, 2].map(i => at(55 + i * 110, 56, .95, sock(COL[i]))).join('')), text: 'There are three colours, and at least ten socks of each.' }, { pic: svg(200, 110, `<rect width="200" height="110" rx="16" fill="#2b2f52"/>${text(100, 78, 60, '?', '#fff')}`), text: 'It’s too dark to see which colour you’re taking.' }, { pic: svg(240, 110, at(70, 56, .95, sock('red')) + at(170, 56, .95, sock('red'))), text: 'You need two the same. Any colour will do!' }],
      hints: ['You might be lucky with just 2. But what if you’re <em>not</em> lucky?', 'Imagine the unluckiest grab ever. How many socks could you have without any two matching?', 'If you have one of every colour, what happens when you take just one more?'],
      mount(el, api) {
        let k = 1, got = null, done = false;
        const render = () => App.paint(el, `<div class="scene mid">${show(got || [], { light: !!got, pair: got && twins(got) })}</div><div class="row" style="margin-bottom:18px"><button class="btn plain" data-act="minus" aria-label="One fewer" ${k > 1 && !done ? '' : 'disabled'}>−</button><p class="big">${k} ${k === 1 ? 'sock' : 'socks'}</p><button class="btn plain" data-act="plus" aria-label="One more" ${k < 12 && !done ? '' : 'disabled'}>+</button></div>${done ? '' : `<div class="row"><button class="btn big" data-act="grab">Grab ${k}</button></div>`}`);
        App.bind(el, act => {
          if (act === 'plus' || act === 'minus') { k += act === 'plus' ? 1 : -1; got = null; }
          if (act === 'grab') {
            got = luck(k);
            if (k === NEED) { done = true; render(); return api.win('Four socks! Even with the worst luck in the world, two of them have to match.'); }
            if (k < 2) api.say('One sock can’t be a pair all by itself!', 'oops');
            else if (k < NEED) api.say(`Bad luck, no two match! It might have worked, but you couldn’t be sure with ${k}.`, 'oops');
            else api.say(`Yes, there’s a pair. But did you really need ${k}? Could you be sure with fewer?`, 'oops');
          }
          render();
        });
        api.say('I’m a very unlucky owl. Choose how many socks to grab, and let’s see!'); render();
      },
      answer: { steps: [{ text: 'Think about the worst luck you could have. With 2 socks, they might be different.', pic: show([0, 1], { light: 1 }) }, { text: 'With 3 socks, you could still be unlucky and get one of each colour.', pic: show([0, 1, 2], { light: 1 }) }, { text: 'But there are only three colours! So the 4th sock <em>has</em> to match one you’ve already got. The answer is 4.', pic: show([0, 1, 2, 0], { light: 1, pair: [0, 3] }) }], bigIdea: 'To be <em>sure</em> of something, imagine the worst luck possible. If it works even then, it always works.' }
    });
  }

  // --- balances
  const B = { group: 'measure', accent: '#7b4a12' };
  const F = (name, plural, weight, id = name) => ({ name, plural, weight, pic: fruit[id] || critters[id] });
  const level = { pic: svg(400, 250, Art.balance([fruit.apple], [fruit.apple])), text: 'When the scales are level, both sides weigh the same.' };
  const same = { pic: svg(330, 110, [0, 1, 2].map(i => at(55 + i * 110, 60, .9, fruit.apple)).join('')), text: 'Two things that look the same always weigh the same.' };
  Kinds.weigh({
    ...B, id: 'melon', title: 'The heavy melon', difficulty: 1, teaser: 'How many apples weigh the same as a melon?', question: 'How many apples balance one melon?', rules: [level, same],
    things: { melon: F('melon', 'melons', 6), pineapple: F('pineapple', 'pineapples', 3), apple: F('apple', 'apples', 1) }, facts: [[['melon'], ['pineapple*2']], [['pineapple'], ['apple*3']]], ask: ['melon'], unit: 'apple', askText: 'How many apples balance the melon?',
    story: ['The greengrocer has lost all the little weights for the scales.', 'So now everything gets weighed with fruit!', 'Use the two sets of scales to work out how many apples weigh the same as a melon.'],
    hints: ['Look at the first scales. What could you swap the melon for?', 'Now look at the second scales. What could you swap each pineapple for?', 'There are two pineapples, and each one is 3 apples.'],
    steps: [{ text: 'One melon weighs the same as two pineapples.', show: [['melon'], ['pineapple*2']] }, { text: 'Each pineapple weighs the same as 3 apples. So two pineapples are 3 + 3 = 6 apples.', show: [['pineapple*2'], ['apple*6']] }, { text: 'So one melon weighs the same as 6 apples!', show: [['melon'], ['apple*6']] }],
    bigIdea: 'If two things weigh the same, you can swap one for the other, and the scales stay level.'
  });
  Kinds.weigh({
    ...B, id: 'banana', title: 'Going bananas', difficulty: 2, teaser: 'Use the pears to find out about the banana.', question: 'How many strawberries balance one banana?', rules: [level, same],
    things: { pear: F('pear', 'pears', 3), banana: F('banana', 'bananas', 4), strawberry: F('strawberry', 'strawberries', 1) }, facts: [[['pear*2'], ['strawberry*6']], [['pear', 'banana'], ['strawberry*7']]], ask: ['banana'], unit: 'strawberry', askText: 'How many strawberries balance the banana?',
    story: ['A monkey wants to swap its banana for some strawberries.', 'But it has to be a <strong>fair swap</strong>!', 'How many strawberries weigh the same as one banana?'],
    hints: ['Nothing shows a banana on its own. But can you find out about <em>one</em> pear?', 'Two pears are 6 strawberries. Share them out equally!', 'Now you know how much of the 7 belongs to the pear. The rest must belong to the banana.'],
    steps: [{ text: 'Two pears weigh 6 strawberries. Cut everything in half: one pear weighs 3 strawberries.', show: [['pear'], ['strawberry*3']] }, { text: 'A pear and a banana together weigh 7 strawberries.', show: [['pear', 'banana'], ['strawberry*7']] }, { text: 'Take the pear off one side and its 3 strawberries off the other. 7 − 3 = 4, so a banana weighs 4 strawberries!', show: [['banana'], ['strawberry*4']] }],
    bigIdea: 'You can take the same weight off both sides and the scales stay level. Grown-ups call this algebra!'
  });
  Kinds.weigh({
    ...B, id: 'seesaw', title: 'Animal seesaw', difficulty: 3, teaser: 'How many mice does it take to lift a dog?', question: 'How many mice balance one dog?', rules: [{ ...level, pic: svg(400, 250, Art.balance([critters.cat], [critters.cat])) }, { pic: svg(330, 110, [0, 1, 2].map(i => at(55 + i * 110, 60, .9, critters.mouse)).join('')), text: 'All the mice weigh the same, and so do all the cats.' }],
    things: { dog: F('dog', 'dogs', 4), cat: F('cat', 'cats', 2), mouse: F('mouse', 'mice', 1) }, facts: [[['dog'], ['cat*2']], [['dog', 'cat'], ['mouse*6']]], ask: ['dog'], unit: 'mouse', askText: 'How many mice balance the dog?',
    story: ['The animals have found a giant set of scales in the park.', 'A dog weighs the same as two cats. A dog and a cat together weigh the same as six mice.', 'So how many mice would it take to balance <strong>just the dog</strong>?'],
    hints: ['The first scales say you can swap a dog for something. Try that swap on the <em>second</em> scales.', 'Swap the dog for two cats. Now how many cats are on the second scales?', 'If 3 cats balance 6 mice, how many mice is one cat?'],
    steps: [{ text: 'A dog is the same as two cats. So on the second scales, swap the dog for two cats. Now it’s 3 cats and 6 mice!', show: [['cat*3'], ['mouse*6']] }, { text: 'Share the 6 mice between the 3 cats. Each cat weighs the same as 2 mice.', show: [['cat'], ['mouse*2']] }, { text: 'A dog is two cats, so a dog weighs 2 + 2 = 4 mice!', show: [['dog'], ['mouse*4']] }],
    bigIdea: 'If there are too many different things, swap until everything is the same kind. Then it’s easy to share out.'
  });
}
