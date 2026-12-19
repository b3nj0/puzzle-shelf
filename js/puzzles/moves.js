{
  const { svg, at, g, jug, cauldron, text, critters, kid, monster, pic, tick } = Art;
  const ok = t => ({ pic: svg(200, 120, tick(100, 60, true, 2.3)), text: t });

  // --- jugs
  const J = { group: 'measure', accent: '#08796b', tap: true };
  Kinds.pour({
    ...J, id: 'jugs', title: 'The wizard’s potion', difficulty: 3, caps: [3, 5], names: ['small', 'big'], goal: s => s[1] === 4, won: 'Exactly 4 litres! No frogs today.',
    teaser: 'Measure exactly 4 litres with a 3 and a 5.', question: 'How can you measure exactly 4 litres using only a 3 litre jug and a 5 litre jug?', hello: 'Both jugs are empty. Try filling one and see what you can make!',
    picture: () => svg(640, 340, at(10, 20, .95, jug(3, 1)) + at(420, 20, .95, jug(5, 3)) + at(318, 296, 1.08, cauldron), 'A bubbling cauldron between a small jug and a big jug'),
    story: ['The wizard’s spell needs <strong>exactly 4 litres</strong> of pink potion.', 'A drop too much and everyone turns into frogs!', 'But the wizard only has two jugs: one holds 3 litres and one holds 5 litres.'],
    rules: [{ pic: svg(420, 300, jug(3, 3) + at(210, 0, 1, jug(5, 5))), text: 'The small jug holds 3 litres. The big jug holds 5 litres.' }, { pic: svg(240, 150, at(120, 144, 1, cauldron)), text: 'There is plenty of potion. Fill or empty a jug as often as you like.' },
      { pic: svg(420, 300, jug(3, 3) + at(210, 0, 1, jug(5, 2)) + '<path d="M130 70Q215 -20 300 34M276 12 304 36 270 50" stroke="#1466e0" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'), text: 'When you pour, stop when one jug is full or the other is empty.' }, { pic: svg(200, 120, text(100, 92, 100, '4', '#c21c84')), text: 'Finish with exactly 4 litres in the big jug.' }],
    hints: ['Fill the big jug, then pour it into the small one. How much is left behind in the big jug?', 'That leftover bit is useful! Can you keep it safe in the other jug while you fill the big one again?', 'You want to take just <em>1</em> litre out of a full big jug. How full would the small jug need to be so that only 1 more litre fits?'],
    solution: ['fill1', 'pour1.0', 'empty0', 'pour1.0', 'fill1', 'pour1.0'],
    notes: ['Fill the big jug to the top. That’s 5 litres.', 'Pour it into the small jug until that’s full. The small jug takes 3, so 2 litres stay behind.', 'Empty the small jug. We only want to keep those 2 litres.', 'Pour the 2 litres into the small jug. Now it has room for just <strong>1 more litre</strong>. That’s the secret!', 'Fill the big jug again. 5 litres.', 'Top up the small jug. Only 1 litre fits, so the big jug goes from 5 to 4. Exactly 4 litres!'],
    bigIdea: 'You can’t measure 4 in one go, but you can make it by taking away: 5 − 1 = 4. Leftovers can be just what you need.'
  });
  Kinds.pour({
    ...J, id: 'medicine', title: 'Medicine for a dragon', difficulty: 2, caps: [4, 7], unit: 36, names: ['small', 'big'], goal: s => s.includes(1), won: 'Exactly 1 litre! The dragon feels better already.',
    teaser: 'You have a 4 and a 7. You need just 1.', question: 'How can you measure exactly 1 litre with a 4 litre jug and a 7 litre jug?', hello: 'Both jugs are much bigger than 1 litre. What could you do?',
    story: ['The baby dragon has a tummy ache.', 'It needs <strong>exactly 1 litre</strong> of pink medicine.', 'But you only have a 4 litre jug and a 7 litre jug!'],
    rules: [{ pic: svg(440, 340, at(0, 40, 1, jug(4, 4, 36)) + at(220, 40, 1, jug(7, 7, 36))), text: 'The small jug holds 4 litres. The big jug holds 7 litres.' }, { pic: svg(240, 150, at(120, 144, 1, cauldron)), text: 'Fill or empty a jug as often as you like.' }, ok('Finish with exactly 1 litre in either jug.')],
    hints: ['The small jug is the useful one here. What happens if you keep pouring it into the big one?', 'How much is 4 + 4? How much does the big jug hold?', 'When the big jug gets full, look at what’s left in the small one.'],
    solution: ['fill0', 'pour0.1', 'fill0', 'pour0.1'], notes: ['Fill the small jug. 4 litres.', 'Pour it all into the big jug. There’s room for 3 more.', 'Fill the small jug again. Another 4 litres.', 'Pour it into the big jug. Only 3 litres fit, so <strong>1 litre stays behind</strong>. That’s the medicine!'],
    bigIdea: 'Two lots of 4 make 8, and that’s just 1 more than 7. Look for numbers that <em>nearly</em> match. The bit left over is your answer.'
  });
  Kinds.pour({
    ...J, id: 'sharing', title: 'Fair shares', tap: false, difficulty: 3, caps: [8, 5, 3], start: [8, 0, 0], unit: 30, names: ['big', 'middle', 'small'], goal: s => s[0] === 4 && s[1] === 4, won: '4 litres each. Perfectly fair!',
    teaser: 'Split 8 litres of juice into two equal halves.', question: 'How can you share 8 litres equally using only an 8, a 5 and a 3 litre jug?', hello: 'All 8 litres are in the big jug. There’s no more juice, so don’t spill any!',
    story: ['Two giants have one big jug with 8 litres of berry juice.', 'They want <strong>exactly 4 litres each</strong>, or there’ll be a very loud argument!', 'They only have two other jugs. One holds 5 litres and one holds 3.'],
    rules: [{ pic: svg(660, 290, at(0, -10, 1, jug(8, 8, 30)) + at(220, -10, 1, jug(5, 0, 30)) + at(440, -10, 1, jug(3, 0, 30))), text: 'The jugs hold 8, 5 and 3 litres. You can only pour from one to another.' }, { pic: svg(200, 120, tick(100, 60, false, 2.3)), text: 'No filling up and no tipping away. 8 litres is all there is!' }, ok('Finish with 4 litres in the big jug and 4 in the middle jug.')],
    hints: ['Does this feel like the wizard’s potion? There you also made 4 with a 3 and a 5.', 'To get 4 in the middle jug, fill it to 5, then take away just 1.', 'You can only pour away exactly 1 if the small jug already has 2 in it. How could you get 2?'],
    solution: ['pour0.1', 'pour1.2', 'pour2.0', 'pour1.2', 'pour0.1', 'pour1.2', 'pour2.0'],
    notes: ['Fill the middle jug from the big one. Now it’s 3, 5 and 0.', 'Fill the small jug from the middle one. 2 litres stay in the middle.', 'Pour the small jug back into the big one, so nothing’s wasted.', 'Move the 2 litres into the small jug. It has room for just 1 more. That’s the trick!', 'Fill the middle jug again from the big one. 5 litres.', 'Top up the small jug. It only takes 1, so the middle jug has 4!', 'Pour the small jug back into the big one: 1 + 3 = 4. Four each!'],
    bigIdea: 'This is the wizard’s potion in disguise! If a new puzzle reminds you of an old one, try the old trick.'
  });

  // --- crossings
  const X = { group: 'move' };
  Kinds.cross({
    ...X, id: 'bears', accent: '#0f76b5', title: 'The bear family boat', difficulty: 1, cap: 2, size: .75, verb: 'Row across',
    teaser: 'A small boat, two cubs and one very big mum.', question: 'How can Mum and both cubs get over the river in the little boat?',
    story: ['Mummy Bear and her two cubs want to cross the river to the red barn.', 'The boat is strong enough for <strong>two little cubs</strong> or <strong>one big bear</strong>.', 'If Mum gets in with a cub, it will sink!'],
    who: [{ id: 'mum', name: 'Mum', pic: critters.bear, size: 1.25 }, { id: 'pip', name: 'Pip', pic: critters.bear, size: .72 }, { id: 'bo', name: 'Bo', pic: critters.bear, size: .72 }],
    cant: l => l.includes('mum') && l.length > 1 ? 'Splosh! Mum and a cub are too heavy together.' : null, hello: 'Tap who gets in the boat. Then press Row.',
    rules: [{ pic: svg(220, 110, at(65, 60, .8, critters.bear) + at(155, 60, .8, critters.bear)), text: 'Two cubs can ride together, or one cub alone.' }, { pic: svg(200, 120, at(100, 64, 1.25, critters.bear)), text: 'Mum has to ride alone.' }, { pic: svg(240, 70, at(120, 36, 1, Art.boat)), text: 'The boat can’t cross by itself. Someone has to row it back!' }],
    hints: ['If Mum goes first, who can bring the boat back for the cubs? Try it and see!', 'You need someone waiting on the far side who can row the boat back.', 'Start with both cubs. One cub can stay there, ready to bring the boat back later.'],
    solution: [['pip', 'bo'], ['pip'], ['mum'], ['bo'], ['pip', 'bo']], notes: ['This way, there’s a cub on the far side to help later.', 'Bo waits by the barn.', 'Pip waits behind.', 'This is why we left Bo there!', ''], end: 'Everyone is across in 5 trips!',
    bigIdea: 'Think ahead! Before you send the boat over, ask who’ll be there to bring it back.'
  });
  Kinds.cross({
    ...X, id: 'bridge', accent: '#2b3a85', title: 'The bridge at night', difficulty: 3, cap: 2, night: true, time: 15, verb: 'Cross the bridge', empty: 'Someone has to carry the torch!',
    teaser: 'One torch, a wobbly bridge and 15 minutes.', question: 'How can all four get over the bridge in 15 minutes?',
    story: ['Four friends must cross a wobbly bridge in the dark. They have one torch, and it goes out in <strong>15 minutes</strong>.', 'Rabbit takes 1 minute, Cat takes 2, Pig takes 5 and Panda takes 8.', 'Two friends walk at the speed of the <strong>slower</strong> one.'],
    who: [{ id: 'rabbit', name: 'Rabbit', mins: 1, pic: critters.rabbit }, { id: 'cat', name: 'Cat', mins: 2, pic: critters.cat }, { id: 'pig', name: 'Pig', mins: 5, pic: critters.pig }, { id: 'panda', name: 'Panda', mins: 8, pic: critters.panda }], size: .72, hello: 'Tap one or two friends to cross with the torch.',
    rules: [{ pic: svg(220, 110, at(60, 60, .9, critters.rabbit) + at(160, 60, .9, critters.cat)), text: 'The bridge only holds two friends at once.' }, { pic: svg(240, 120, at(60, 60, .85, critters.rabbit) + at(130, 60, .85, critters.panda) + text(205, 76, 46, '8')), text: 'Together they go at the slower speed. Rabbit and Panda take 8 minutes.' }, { pic: svg(120, 110, at(60, 50, 1.2, `<circle r="46" fill="url(#g-glow)"/><path d="M-5 0H5L3 34H-3Z" fill="${g('wood')}"/><path d="M0-26Q15-4 0 4Q-15-4 0-26Z" fill="${g('gold')}"/>`)), text: 'You can’t cross without the torch, so someone has to bring it back.' }],
    hints: ['If Rabbit walks everyone over, one by one, it takes 17 minutes. Where is all that time going?', 'Pig and Panda are both slow. What if they cross <em>together</em>?', 'If Pig and Panda cross together, they shouldn’t be the ones to bring the torch back. Who could already be waiting over there?'],
    solution: [['rabbit', 'cat'], ['rabbit'], ['pig', 'panda'], ['cat'], ['rabbit', 'cat']], notes: ['The two fast ones go first.', 'Cat waits on the far side. That’s important!', 'The two slow ones go together, so we only count one slow trip.', 'Cat was waiting there, so nobody slow has to walk back.', ''], end: 'Everyone is over in exactly 15 minutes!',
    bigIdea: 'Put the slow ones together! Then Pig’s 5 minutes are hidden inside Panda’s 8. The first idea you think of isn’t always the fastest.'
  });
  const outnumbered = ([a, b]) => [a, b].some(s => { const m = s.filter(k => k[0] === 'm').length, n = s.length - m; return n && m > n; }) ? 'Uh-oh! There are more monsters than children over there, and the monsters start a tickle attack!' : null;
  Kinds.cross({
    ...X, id: 'monsters', accent: '#5a3796', title: 'Ticklish monsters', difficulty: 3, cap: 2, size: .62, verb: 'Row across',
    teaser: 'Three children, three monsters and one little boat.', question: 'How can three children and three monsters cross without a tickle attack?',
    story: ['Three children and three monsters are off to a party at the red barn.', 'The boat holds <strong>two</strong>. Anyone can row it.', 'If there are ever <strong>more monsters than children</strong> on one side, the monsters start tickling!'],
    who: [['c1', 'Mia', kid('mia')], ['c2', 'Leo', kid('leo')], ['c3', 'Zoe', kid('zoe')], ['m1', 'Grizzle', monster('green', 1)], ['m2', 'Blob', monster('blue', 2, 0)], ['m3', 'Fang', monster('potion', 3)]].map(([id, name, pic]) => ({ id, name, pic })),
    trouble: outnumbered, hello: 'Tap one or two to get in the boat. Then press Row.',
    rules: [{ pic: svg(220, 110, at(60, 58, .9, kid('mia')) + at(160, 58, .9, monster('green', 1))), text: 'The boat holds one or two. Someone always has to row.' }, { pic: svg(330, 110, at(50, 58, .85, monster('blue', 2, 0)) + at(130, 58, .85, monster('potion', 3)) + at(220, 58, .85, kid('leo')) + tick(295, 55, false, 1.1)), text: 'Never have more monsters than children on either side.' }, { pic: svg(220, 110, at(60, 58, .9, monster('green', 1)) + at(160, 58, .9, monster('potion', 3))), text: 'Monsters on their own are fine. There’s nobody to tickle!' }],
    hints: ['Try getting some monsters across first. Monsters by themselves don’t cause any trouble.', 'In the middle of this puzzle, you need one child and one monster to row <em>back</em> together. It feels wrong, but try it!', 'Once all the children are across, the monsters can ferry each other.'],
    solution: [['m1', 'm2'], ['m1'], ['m1', 'm3'], ['m1'], ['c1', 'c2'], ['c1', 'm2'], ['c1', 'c3'], ['m3'], ['m1', 'm2'], ['m1'], ['m1', 'm3']],
    notes: ['', 'Blob stays by the barn.', '', 'Now two monsters are across.', 'Two children and two monsters are safe together.', 'Here’s the surprising bit: two go <strong>back</strong>! It keeps both sides equal.', 'Now all the children are across!', 'Fang fetches the others.', '', '', ''], end: 'Everybody’s at the party, in 11 trips, with no tickling!',
    bigIdea: 'Sometimes it looks like you’re going the wrong way. If every other move breaks a rule, the strange one must be right!'
  });

  // --- car park
  const C = { group: 'move', accent: '#a3341f' };
  Kinds.cars({
    ...C, id: 'cars1', title: 'Stuck in the car park', difficulty: 2, teaser: 'Slide the cars to let the red one out.', question: 'Which cars have to move to let the red car out?',
    story: ['The red car needs to get home for tea, but the car park is jammed!', 'Every car can roll forwards and backwards, but nobody can turn.', 'Can you make a way out?'],
    cars: [[1, 2, 1, 2], [1, 4, 1, 3], [1, 0, 3, 2], [0, 0, 0, 3], [0, 4, 1, 2], [1, 0, 1, 2], [0, 4, 4, 2]], solution: [[3, 1], [5, -1], [2, -1], [4, -1], [0, 3]],
    first: 'Work backwards! The red car is only blocked by the <strong>pink</strong> car. Pink can’t go down, so it has to go up. But the yellow car is in its way.',
    notes: ['Yellow needs to go left, but purple is there. Purple needs to go left, but green is in the corner. So start with green!', 'Now there’s room for purple.', 'Now there’s room for yellow.', 'Now pink can get out of the way.', 'The road is clear!'],
    hints: ['Look at the red car’s road. Which car is in the way?', 'The pink car needs to go up. What’s stopping it?', 'Keep asking “and what’s blocking <em>that</em> one?” until you find a car that can move.'],
    bigIdea: 'Work backwards. Start from what you want, and ask “What’s stopping me?” again and again, until you find something you can do.'
  });
  Kinds.cars({
    ...C, id: 'cars2', title: 'The great big traffic jam', difficulty: 3, teaser: 'Nine cars. Even the red one has to reverse!', question: 'How can the red car get out of this terrible traffic jam?',
    story: ['Oh dear. This car park is even worse.', 'Nine cars are squashed in, and nobody can agree who should go first.', 'Can you untangle them?'],
    cars: [[1, 2, 1, 2], [0, 2, 4, 2], [0, 4, 2, 2], [0, 0, 1, 3], [0, 3, 1, 3], [0, 5, 4, 2], [1, 4, 3, 2], [1, 0, 1, 2], [0, 5, 0, 2]], solution: [[2, -2], [3, 2], [0, -1], [7, -1], [1, -4], [6, -2], [4, 2], [0, 4]],
    first: 'The <strong>yellow</strong> and <strong>pink</strong> cars block the red car’s road. Yellow can just go up. But pink is three squares long, so it has to go all the way down. The orange car is in its way.',
    notes: ['Yellow is easy.', 'Orange needs to go left, but blue is there. Blue has to go up, past the red car! So first, make space for red to reverse.', 'Red goes backwards to let blue past.', 'Grey is at the top of blue’s lane, so it moves over too.', 'Now blue can go right up to the top.', 'Now orange can slide left.', 'And now pink can go all the way down.', 'The road is clear!'],
    hints: ['Two cars block the red car’s road. One is easy to move. Which one is hard?', 'The pink car is long. The only place it’s out of the way is right at the bottom. What’s blocking it there?', 'The red car might need to go <em>backwards</em> first, to let another car past.'],
    bigIdea: 'A big jam is just lots of little jams. Find the last one first, then follow the chain back to the beginning.'
  });

  // --- cake tower (three posts; state is a list of tiers on each plate, biggest first)
  const tiers = ['', 'lid', 'gold', 'wrap'];
  Kinds.tap({
    ...X, id: 'tower-cake', accent: '#a12c6b', title: 'Move the cake tower', difficulty: 2, teaser: 'Move three layers, but never squash a small one.', question: 'How can you move the whole cake to the last plate in just 7 moves?',
    story: ['The baker has put a three-layer cake on the wrong plate!', 'It has to go to the plate with the star. You can only carry <strong>one layer at a time</strong>.', 'A big layer must never sit on a smaller one, or it will squash it!'],
    start: [[3, 2, 1], [], []], goal: s => s[2].length === 3, won: 'What a beautiful cake!', hello: 'Tap a plate to pick up its top layer. Then tap where to put it.', nudge: 'Good. What next?',
    moves: [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]],
    apply: (s, [a, b]) => { if (!s[a].length || s[b].at(-1) < s[a].at(-1)) return null; const t = s.map(x => [...x]); t[b].push(t[a].pop()); return t; },
    taps: v => v,
    tap(s, v, held) { if (held === null) return s[v].length ? { held: v } : { say: 'That plate is empty. Tap one with cake on it.' }; if (held === v) return {}; const t = this.apply(s, [held, v]); return t ? { state: t } : { say: 'Squash! That layer is bigger than the one on the plate.' }; },
    draw: (s, live, held) => svg(720, 300, `<rect width="720" height="300" fill="#ffe9f2"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 80} 0h80q-8 34-40 34T${i * 80} 0Z" fill="${i % 2 ? '#ffb3cd' : '#fff'}"/>`).join('')}<rect y="236" width="720" height="64" fill="${g('wood')}"/>${s.map((p, i) => `<g ${live ? `data-act="tap" data-v="${i}" role="button" tabindex="0" aria-label="Plate ${i + 1}, ${p.length ? p.length + ' layers, top one is size ' + p.at(-1) : 'empty'}"` : ''} transform="translate(${125 + i * 235} 0)"><rect x="-112" y="10" width="224" height="280" rx="20" fill="#fff" opacity="${held === i ? .8 : .01}"/>
      <ellipse cy="246" rx="108" ry="17" fill="${g('white')}" stroke="#a9aec6" stroke-width="2"/>${i === 2 ? `<g transform="translate(0 276) scale(.9)"><path d="M0-21 6.2-7.4 21-5.8 10 4.4 13 19 0 11.8-13 19-10 4.4-21-5.8-6.2-7.4Z" fill="${g('gold')}"/></g>` : ''}${p.map((t, k) => { const w = 44 + t * 50, y = 184 - k * 59 - (held === i && k === p.length - 1 ? 16 : 0); return Art.piece('tier' + t, `<rect x="${-w / 2}" y="${y}" width="${w}" height="58" rx="13" fill="${g(tiers[t])}" stroke="#241536" stroke-opacity=".35"/><path d="M${-w / 2 + 2} ${y + 14}${Array.from({ length: t * 2 + 2 }, () => `q${(w - 4) / (t * 4 + 4)} 14 ${(w - 4) / (t * 2 + 2)} 0`).join('')}V${y + 10}Q${w / 2 - 2} ${y + 2} ${w / 2 - 12} ${y + 2}H${-w / 2 + 12}Q${-w / 2 + 2} ${y + 2} ${-w / 2 + 2} ${y + 10}Z" fill="#fff" opacity=".85"/><circle cy="${y + 39}" r="14" fill="#fff"/>${text(0, y + 46, 21, t)}`, 'data-arc'); }).join('')}</g>`).join('')}`, '', 'crop'),
    rules: [{ pic: svg(200, 110, `<rect x="52" y="34" width="96" height="46" rx="12" fill="${g('lid')}"/>${text(100, 68, 30, '1')}`), text: 'Move one layer at a time, from the top.' }, { pic: svg(220, 130, `<rect x="30" y="14" width="160" height="46" rx="12" fill="${g('wrap')}"/><rect x="70" y="64" width="80" height="46" rx="12" fill="${g('lid')}"/>${tick(180, 92, false, 1.2)}`), text: 'Never put a big layer on a smaller one.' }, ok('Finish with the whole cake on the star plate.')],
    hints: ['The biggest layer has to move at some point. Where do the two smaller ones need to be when it does?', 'So first, you need to move the two small layers to the <em>middle</em> plate.', 'To get the two small ones to the middle, where should the very smallest layer go first?'],
    before: 'The biggest layer can only move when the star plate is empty. So the two smaller layers must go on the middle plate first.',
    solution: [[0, 2], [0, 1], [2, 1], [0, 2], [1, 0], [1, 2], [0, 2]], notes: ['The smallest layer goes to the star plate, just for now.', 'The middle layer goes to the middle plate.', 'The smallest one goes on top of it. Now the two small ones are out of the way!', 'The biggest layer goes to the star plate. Halfway there!', 'Now do the same trick again. Move the smallest out of the way.', 'The middle layer goes on top of the biggest.', 'And the smallest goes on top. Seven moves!'],
    bigIdea: 'To move three layers, first move two. To move two, first move one. Big problems are often made of smaller copies of themselves.'
  });

  // --- frogs: 1 hops right, 2 hops left, 0 is the empty lily pad
  const hop = (s, i) => { const d = s[i] === 1 ? 1 : -1; for (const k of [1, 2]) { const j = i + d * k; if (s[j] === 0 && (k === 1 || s[i + d])) { const t = [...s]; t[j] = t[i]; t[i] = 0; return t; } } return null; };
  Kinds.tap({
    ...X, id: 'frogs', accent: '#1f7a3a', title: 'Frog swap', difficulty: 2, teaser: 'Help the frogs and mice swap sides.', question: 'How can the frogs and mice swap places when nobody goes backwards?',
    story: ['Two frogs and two mice meet in the middle of a pond.', 'The frogs want to go right, and the mice want to go left.', 'There’s only one empty lily pad, and <strong>nobody will go backwards!</strong>'],
    start: [1, 1, 0, 2, 2], goal: s => s.join('') === '22011', won: 'Everyone’s on the right side!', hello: 'Tap an animal to make it move.', nudge: 'Splish! Who goes next?', moves: [0, 1, 2, 3, 4],
    apply: (s, i) => s[i] ? hop(s, i) : null, tap(s, i) { const t = this.apply(s, i); return t ? { state: t } : { say: s[i] ? 'That one can’t move right now. The way is blocked!' : 'That’s the empty pad. Tap an animal.' }; },
    stuck: s => s.every((_, i) => !s[i] || !hop(s, i)) ? 'Everyone is stuck! Press Undo, or Start again.' : '',
    draw: (s, live) => svg(720, 230, `<rect width="720" height="230" fill="${g('water')}"/><path d="M60 40q20-10 40 0t40 0M520 204q16-8 32 0t32 0M330 30q18-9 36 0t36 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>${s.map((v, i) => `<g transform="translate(${80 + i * 140} 120)" ${live ? `data-act="tap" data-v="${i}" role="button" tabindex="0" aria-label="Lily pad ${i + 1}: ${['empty', 'frog', 'mouse'][v]}"` : ''}><path d="M0 36L58 18A62 28 0 1 1 46 8Z" fill="${g('green')}" stroke="#13692c" stroke-width="2"/>${v ? Art.piece(`${v}-${s.slice(0, i).filter(x => x === v).length}`, at(0, -4, 1.1, v === 1 ? critters.frog : critters.mouse) + `<path d="M${v === 1 ? '-14 62H14M4 52 16 62 4 72' : '14 62H-14M-4 52-16 62-4 72'}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 'data-arc') : ''}</g>`).join('')}`, '', 'crop'),
    rules: [{ pic: svg(220, 110, at(60, 58, .9, critters.frog) + `<path d="M110 60H180M160 42 182 60 160 78" stroke="#1466e0" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: 'Slide forward onto the empty pad if it’s next to you.' }, { pic: svg(240, 120, at(50, 74, .75, critters.frog) + at(122, 74, .75, critters.mouse) + `<path d="M56 36Q122-18 190 50M168 48 192 54 196 28" stroke="#1466e0" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: 'Or jump over <em>one</em> animal onto the empty pad.' }, { pic: svg(200, 120, tick(100, 60, false, 2.3)), text: 'Nobody can go backwards.' }],
    hints: ['You’ll get stuck when two animals the same sit side by side in the middle. Try not to let that happen.', 'After a frog moves, it’s often a mouse’s turn. Try to make them take turns: frog, mouse, frog, mouse...', 'If you can jump over the <em>other</em> kind of animal, do it!'],
    solution: [1, 3, 4, 2, 0, 1, 3, 2],
    notes: ['A frog slides forward.', 'A mouse jumps over it.', 'The other mouse slides up behind.', 'Now the first frog can jump. See the pattern? Frog, mouse, frog, mouse!', 'The other frog jumps too.', 'A mouse slides home.', 'The last mouse jumps home.', 'And the last frog slides into place. Eight moves!'],
    bigIdea: 'Mix them up before you sort them out! Frog, mouse, frog, mouse is the magic pattern in the middle.'
  });

  // --- pancakes: top of the stack first; v is how many to flip
  const PAN = ['', 'lid', 'gold', 'leaf', 'wrap', 'owl'];
  Kinds.tap({
    ...X, id: 'pancakes', accent: '#9a5410', title: 'Pancake flip', difficulty: 2, teaser: 'Sort the pancakes using only a spatula.', question: 'How can you sort the pancakes from biggest to smallest by flipping?',
    story: ['The chef made a very wobbly stack of pancakes.', 'They need to go from the <strong>biggest at the bottom</strong> to the smallest at the top.', 'But you only have a spatula. You can slide it in anywhere and flip everything above it.'],
    start: [3, 1, 4, 2, 5], goal: s => s.join('') === '12345', won: 'Breakfast is ready!', hello: 'Tap a pancake. The spatula goes under it, and everything above flips over.', nudge: 'Flip! Is that better?', moves: [2, 3, 4, 5],
    apply: (s, k) => [...s.slice(0, k).reverse(), ...s.slice(k)], tap(s, k) { return k < 2 ? { say: 'Flipping only the top pancake doesn’t change anything!' } : { state: this.apply(s, k) }; },
    draw: (s, live) => svg(520, 330, `<rect width="520" height="330" fill="#fff0d2"/><ellipse cx="260" cy="304" rx="200" ry="18" fill="${g('white')}" stroke="#a9aec6" stroke-width="2"/>${s.map((v, i) => { const w = 100 + v * 48, y = 36 + i * 51; return `<g ${live ? `data-act="tap" data-v="${i + 1}" role="button" tabindex="0" aria-label="Pancake size ${v}, number ${i + 1} from the top"` : ''}><g data-k="pan${v}"><rect x="${260 - w / 2}" y="${y}" width="${w}" height="46" rx="23" fill="${g('wood')}"/><rect x="${260 - w / 2}" y="${y - 2}" width="${w}" height="33" rx="16" fill="${g('toffee')}"/><rect x="${260 - w * .34}" y="${y - 2}" width="${w * .68}" height="16" rx="8" fill="${g(PAN[v])}"/><circle cx="260" cy="${y + 24}" r="14" fill="#fff8e6" stroke="#b56a05" stroke-width="2"/>${text(260, y + 31, 21, v, '#4b2900')}</g></g>`; }).join('')}`, '', 'crop'),
    rules: [{ pic: svg(200, 120, `<rect x="60" y="20" width="80" height="26" rx="13" fill="${g('toffee')}"/><rect x="40" y="50" width="120" height="26" rx="13" fill="${g('toffee')}"/><rect x="20" y="80" width="160" height="26" rx="13" fill="${g('toffee')}"/>`), text: 'Finish with 5 at the bottom and 1 at the top.' }, { pic: svg(200, 120, `<path d="M50 70A52 52 0 0 1 150 66M128 56 152 70 162 42" stroke="#1466e0" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 98H140L190 108" stroke="#69708a" stroke-width="10" stroke-linecap="round" fill="none"/>`), text: 'Every flip turns over all the pancakes above the spatula.' }],
    hints: ['Start with the biggest one that’s in the wrong place. Where does it need to go?', 'To get a pancake to the bottom, first flip it to the very <em>top</em>. Then flip it down.', 'Once a big pancake is in the right place, leave it alone. Never put the spatula under it again.'],
    before: '5 is already at the bottom, so leave it there. The next biggest is 4. We want it just above 5.',
    solution: [2, 3, 4, 2], notes: (k, i, s) => [`Flip the top ${k}.`, s.indexOf(4) === 0 ? 'Now 4 is at the very top, ready to go down!' : s.indexOf(4) === 3 && i < 3 ? 'Now 4 is in its place.' : s.join('') === '12345' ? 'Perfect!' : ''].join(' '),
    bigIdea: 'Sort the biggest first: flip it to the top, then flip it down to its place. Then do the next biggest. This plan works for any stack!'
  });
}
