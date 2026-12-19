{
  const { svg, at, g, text, critters, fruit, lamp, pic, tick } = Art;
  const ok = t => ({ pic: svg(200, 120, tick(100, 60, true, 2.3)), text: t });
  const set = (src, ids) => ids.map(id => ({ name: id, pic: src[id] }));

  // --- picture sudoku
  const Q = { group: 'shape', accent: '#1d7446' };
  const mini = hl => svg(120, 120, `<rect width="120" height="120" rx="12" fill="#2a1a4a"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${5 + i % 4 * 28}" y="${5 + (i >> 2) * 28}" width="25" height="25" rx="4" fill="${hl(i % 4, i >> 2) ? '#ffc928' : '#fff'}"/>`).join('')}`);
  const sudokuRules = [{ pic: mini((x, y) => y === 1 || x === 2), text: 'Every row and every column has one of each picture.' }, { pic: mini((x, y) => x > 1 && y < 2), text: 'Every box of four squares has one of each, too.' }, ok('You never need to guess. There’s always a square you can be sure about.')];
  Kinds.sudoku({
    ...Q, id: 'fruitgrid', title: 'Fruit salad squares', difficulty: 1, grid: '1000300203002043', items: set(fruit, ['apple', 'banana', 'strawberry', 'pear']), teaser: 'One of each fruit in every row, column and box.', question: 'How do you fill the grid so no fruit repeats?',
    story: ['The chef is arranging a very fancy fruit salad.', 'Every row, every column and every box of four must have <strong>one of each fruit</strong>.', 'Can you finish it?'], rules: sudokuRules,
    hints: ['Look for a row, column or box that’s nearly full. What’s missing?', 'Pick an empty square. Cross off every fruit in its row, then its column, then its box. Is there only one left?', 'Start with the bottom row. It only has two gaps!'],
    first: 'Don’t guess! Look for a square where three of the fruits are already in the same row, column or box.', bigIdea: 'For every square, ask “What <em>can’t</em> go here?” When only one thing is left, you’ve got it.'
  });
  Kinds.sudoku({
    ...Q, id: 'animalgrid', title: 'Animal hotel', difficulty: 3, grid: '0200001003000040', items: set(critters, ['cat', 'frog', 'pig', 'panda']), teaser: 'Only four clues to start with. Can you fill 16 rooms?', question: 'Which animal sleeps in each room?',
    story: ['The animal hotel has 16 rooms, and only four guests have arrived.', 'Every row, column and box of four rooms needs <strong>one of each animal</strong>.', 'Where should everyone else sleep?'], rules: sudokuRules,
    hints: ['There aren’t many clues, so find the square where they cross. Which empty square can “see” the most animals?', 'One square can see three different animals at once. Which animal is missing?', 'After every animal you place, look around it again. It might have made another square easy!'],
    first: 'There are only four clues, so look for an empty square that can “see” three different animals.', bigIdea: 'A puzzle that looks impossible may have just one way in. Find it, and everything else follows.'
  });

  // --- patchwork
  const MARK = { star: `<path d="M0-42 12-15 42-12 20 9 26 38 0 23-26 38-20 9-42-12-12-15Z" fill="#fff" opacity=".85"/>`, heart: `<path d="M0 36Q-46 4-34-22Q-18-40 0-16Q18-40 34-22Q46 4 0 36Z" fill="#fff" opacity=".85"/>`, dot: `<circle r="30" fill="none" stroke="#fff" stroke-width="15" opacity=".85"/>` };
  const INKS = [['red', 'lid', 'heart'], ['blue', 'wrap', 'dot'], ['yellow', 'gold', 'star']].map(([name, fill, m]) => ({ name, fill, mark: MARK[m], pic: `<rect x="-42" y="-42" width="84" height="84" rx="16" fill="${g(fill)}"/>${at(0, 0, .6, MARK[m])}` }));
  const quiltRules = [{ pic: svg(330, 110, INKS.map((c, i) => at(55 + i * 110, 56, .95, c.pic)).join('')), text: 'You only have three colours.' }, { pic: svg(200, 110, at(62, 56, .9, INKS[0].pic) + at(138, 56, .9, INKS[0].pic) + tick(100, 56, false, 1.2)), text: 'Patches that share an edge can’t be the same colour.' }, { pic: svg(170, 130, at(50, 34, .72, INKS[1].pic) + at(111, 95, .72, INKS[1].pic) + tick(140, 28, true, .9)), text: 'Touching only at a corner is fine.' }];
  const K = { group: 'shape', accent: '#a3305a', items: INKS, rules: quiltRules };
  Kinds.quilt({
    ...K, id: 'quilt1', title: 'Granny’s patchwork', difficulty: 1, map: ['AABBC', 'ADDBC', 'EDDFF', 'EEEFF'], start: { A: 1, D: 2 }, teaser: 'Colour the quilt, but no twins can touch.', question: 'How can you colour the quilt with only three colours?',
    story: ['Granny is sewing a patchwork quilt. She’s already done two of the patches.', 'She thinks it looks messy if two patches of the <strong>same colour</strong> are side by side.', 'Can you finish it for her?'],
    hints: ['Look for a white patch that touches both of the coloured ones.', 'If a patch touches red and blue, there’s only one colour it can be!', 'Every time you colour a patch, look at the patches next to it.'],
    first: 'Two patches are already done. Look for a patch that touches both of them.', bigIdea: 'Go where you have the <em>least</em> choice. If only one colour fits, you can’t go wrong.'
  });
  Kinds.quilt({
    ...K, id: 'quilt2', title: 'The royal quilt', difficulty: 2, map: ['FFFIDD', 'HFFIID', 'HBBCEE', 'GBBCEE', 'GGCCAA'], start: { B: 1, H: 2 }, teaser: 'Nine twisty patches and just three colours.', question: 'How can you colour all nine patches of the royal quilt?',
    story: ['The king has ordered a quilt with big, twisty patches.', 'He only likes three colours, and he’ll be furious if two patches of the <strong>same colour</strong> touch.', 'Two patches are done. Can you finish the rest?'],
    hints: ['Don’t start just anywhere. Find a patch that touches both coloured ones.', 'Some patches have two choices. Leave those until later!', 'Work outwards from the finished patches, like ripples in a pond.'],
    first: 'Two patches are done. Any patch that touches both of them has just one choice.', bigIdea: 'If a patch has two choices, don’t guess. Come back later, when its neighbours are done.'
  });

  // --- matchsticks
  const S = { group: 'shape', accent: '#b0471b' };
  const leftover = { pic: svg(200, 110, `<rect x="30" y="22" width="66" height="66" fill="none" stroke="#e0991f" stroke-width="10"/><path d="M96 88H160" stroke="#e0991f" stroke-width="10"/>${tick(160, 40, false, 1.1)}`), text: 'Every stick left must be part of a square. No loose ends!' };
  const big = { pic: svg(120, 120, `<rect x="10" y="10" width="100" height="100" fill="none" stroke="#e0991f" stroke-width="9"/><rect x="60" y="60" width="50" height="50" fill="none" stroke="#e0991f" stroke-width="9"/>`), text: 'Big squares count as well as small ones.' };
  const box = (r, c) => [`h${r}${c}`, `h${r + 1}${c}`, `v${r}${c}`, `v${r}${c + 1}`], boxes = l => [...new Set(l.flatMap(([r, c]) => box(r, c)))];
  Kinds.sticks({
    ...S, id: 'sticks1', title: 'Take two sticks', difficulty: 1, size: [2, 2], start: boxes([[0, 0], [0, 1], [1, 0], [1, 1]]), k: 2, goal: 2, solution: [['h10', 'v01']], won: 'Two squares: one big and one small!', teaser: 'Take away 2 sticks to leave 2 squares.', question: 'Which two sticks can you take away to leave exactly two squares?',
    story: ['These 12 sticks make a window with four panes.', 'There are really five squares: four small ones and <strong>one big one</strong> around the outside!', 'Can you take away just 2 sticks and leave exactly 2 squares?'],
    rules: [{ pic: svg(200, 110, text(100, 84, 80, '−2', '#b0471b')), text: 'Take away exactly 2 sticks.' }, big, leftover],
    hints: ['Two small squares won’t work, because you’d have loose ends. So what other kind of square is there?', 'Keep the big square! That means you can’t touch any stick on the outside.', 'There are four sticks in the middle. Which two could you take and still have one small square?'],
    notes: ['Count carefully. There are four small squares and one big one.', 'Leave the outside alone, so the big square is safe. Take two sticks from the inside that meet in a corner.', 'Now there’s one big square with one small square inside it. Two squares!'],
    bigIdea: 'If it seems impossible, check if you’ve made up a rule that isn’t there. Nobody said the squares had to be the same size!'
  });
  Kinds.sticks({
    ...S, id: 'sticks2', title: 'Three squares', difficulty: 3, move: true, same: true, size: [3, 3], start: boxes([[0, 0], [0, 1], [1, 0], [1, 1]]), k: 3, goal: 3, solution: [['h00', 'h21', 'v00'], ['h12', 'h22', 'v13']], won: 'Three perfect squares!', teaser: 'Move 3 sticks to make 3 squares.', question: 'Which three sticks can you move to make three squares the same size?',
    story: ['Here’s the window with four panes again.', 'This time, nothing gets taken away. You have to <strong>move 3 sticks</strong>.', 'Can you end up with exactly 3 squares, all the same size?'],
    rules: [{ pic: svg(200, 110, text(100, 84, 80, '3', '#b0471b')), text: 'Move exactly 3 sticks to new places.' }, { pic: svg(330, 110, [30, 130, 230].map(x => `<rect x="${x}" y="20" width="70" height="70" fill="none" stroke="#e0991f" stroke-width="9"/>`).join('')), text: 'Make 3 small squares, all the same size.' }, leftover],
    hints: ['There are 12 sticks. How many sticks does each of the 3 squares get?', '4 sticks each, so no stick can be <em>shared</em> by two squares. The squares can only touch at the corners.', 'Keep the top-right and bottom-left squares, because they only touch at a corner. Where could the third one go?'],
    notes: ['There are 12 sticks. Three squares need 4 sticks each, and 3 × 4 = 12. So no stick can be shared! Squares can only touch at their corners.', 'The top-right and bottom-left squares already touch only at a corner, so keep them. Pick up three of the sticks they don’t need.', 'One stick is already in the right place for a third square. Add your three to it, and there are three squares like a staircase.'],
    bigIdea: 'Count first! 12 sticks and 3 squares tells you nothing can be shared. That one fact does most of the work.'
  });
  Kinds.sticks({
    ...S, id: 'sticks3', title: 'Five into four', difficulty: 3, move: true, same: true, size: [4, 2], start: boxes([[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]]), k: 2, goal: 4, solution: [['h01', 'h22'], ['h02', 'v03']], won: 'Four squares, and every stick has a job!', teaser: 'Move 2 sticks to turn 5 squares into 4.', question: 'Which two sticks can you move to turn five squares into four?',
    story: ['There are five squares here, made from 16 sticks.', 'That’s one too many!', 'Can you <strong>move just 2 sticks</strong> to make exactly 4 squares, all the same size?'],
    rules: [{ pic: svg(200, 110, text(100, 84, 80, '2', '#b0471b')), text: 'Move exactly 2 sticks to new places.' }, { pic: svg(200, 110, text(100, 84, 70, '5→4', '#b0471b')), text: 'Finish with 4 small squares, all the same size.' }, leftover],
    hints: ['16 sticks and 4 squares. How many sticks does each square get? Can any be shared?', 'The squares at the end can only touch at their corners. Which squares here share a stick right now?', 'Break up two squares that share sticks with their neighbours, and build a new one in the gap at the top.'],
    notes: ['16 sticks shared between 4 squares is 4 each. So at the end, no stick can be in two squares.', 'These two sticks belong to squares that share sides with their neighbours. Moving them breaks up two squares.', 'Build one new square in the gap. Now there are four, and they only touch at the corners, like a zigzag.'],
    bigIdea: 'Work out what the <em>finish</em> has to look like before you move anything. Then you know what to aim for.'
  });

  // --- one line
  const L = { group: 'shape', accent: '#2f5aa8' };
  Kinds.trace({
    ...L, id: 'onehouse', title: 'Draw the house', difficulty: 2, w: 420, h: 430, ink: '#e02662', nodes: [[90, 380], [330, 380], [330, 170], [90, 170], [210, 50]], lines: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [3, 4], [4, 2]], solution: [0, 1, 2, 3, 0, 2, 4, 3, 1],
    teaser: 'Draw it without lifting your pencil.', question: 'How can you draw the house in one go, without going over any line twice?', won: 'A whole house in one line!', hello: 'Tap a dot to put your pencil down. Then tap the next dot to draw a line.', stuck: 'Stuck! There are no lines left from here, but the house isn’t finished. Does it matter where you start?',
    story: ['Can you draw this little house without taking your pencil off the paper?', 'You can go through a dot as often as you like, but you can only draw <strong>each line once</strong>.', 'Where you start really matters!'],
    rules: [{ pic: svg(200, 110, `<path d="M30 80 100 25 170 80" stroke="#e02662" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: 'Go from dot to dot without lifting your pencil.' }, { pic: svg(200, 110, `<path d="M30 48H170M30 62H170" stroke="#e02662" stroke-width="8" stroke-linecap="round"/>${tick(100, 55, false, 1.2)}`), text: 'Never draw the same line twice.' }, ok('Draw all 8 lines to finish. The two crossing lines don’t join in the middle.')],
    hints: ['Try starting at different dots. Do some starting places always get stuck?', 'Count how many lines meet at each dot. Are any of them different from the rest?', 'Two dots have an <em>odd</em> number of lines: the two at the bottom. Start at one of those!'],
    steps: [{ text: 'Count the lines at each dot. The bottom two have 3 lines each. All the others have 2 or 4. The odd ones are special: you have to start at one and finish at the other!', upto: 1 }, { text: 'Start at the bottom left and go right round the square.', upto: 5 }, { text: 'Now go up across the middle, and over the roof.', upto: 8 }, { text: 'One last line takes you down to the other odd dot. Finished!', upto: 9 }],
    bigIdea: 'Each time you go through a dot, you use two lines: one in and one out. So a dot with an odd number of lines has to be the start or the end.'
  });
  Kinds.trace({
    ...L, id: 'mousewalk', title: 'The mouse’s long walk', difficulty: 2, accent: '#4f7a1e', every: true, w: 520, h: 420, ink: '#e08a00', nodes: Array.from({ length: 20 }, (_, i) => [60 + i % 5 * 100, 60 + (i / 5 | 0) * 100]), lines: Array.from({ length: 20 }, (_, i) => [i % 5 < 4 ? [i, i + 1] : 0, i < 15 ? [i, i + 5] : 0]).flat().filter(Boolean),
    rocks: [8, 11], begin: 0, end: 9, hero: critters.mouse, prize: `<path d="M-32 16 30-18V22H-32Z" fill="${g('corn')}" stroke="#c98a00" stroke-width="2"/><circle cx="-8" cy="12" r="5" fill="#d18700"/><circle cx="16" cy="4" r="6" fill="#d18700"/>`,
    back: () => `${Array.from({ length: 20 }, (_, i) => `<rect x="${14 + i % 5 * 100}" y="${14 + (i / 5 | 0) * 100}" width="92" height="92" rx="16" fill="${i === 8 || i === 11 ? '#b9cf9c' : '#f7fbe9'}"/>`).join('')}${[8, 11].map(i => `<path d="M${24 + i % 5 * 100} ${92 + (i / 5 | 0) * 100}q2-50 30-58q34-4 44 58Z" fill="${g('iron')}"/>`).join('')}`,
    solution: [0, 1, 6, 5, 10, 15, 16, 17, 18, 19, 14, 13, 12, 7, 2, 3, 4, 9], teaser: 'Visit every square before you reach the cheese.', question: 'What path visits every square once and ends at the cheese?', won: 'What a walk! That cheese was worth it.', hello: 'Tap the square next to the mouse to take a step.', stuck: 'Stuck! Some squares haven’t been visited yet. Use Undo to go back a bit.',
    story: ['Mouse is on a long walk before lunch.', 'It wants to visit <strong>every grassy square exactly once</strong>, and finish at the cheese.', 'It can’t walk over the rocks!'],
    rules: [{ pic: svg(220, 110, at(60, 58, .85, critters.mouse) + `<path d="M110 60H190M168 40 192 60 168 80" stroke="#1466e0" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: 'Move one square up, down, left or right. No diagonals.' }, { pic: svg(120, 110, `<path d="M14 98q4-74 46-84q44-2 50 84Z" fill="${g('iron')}"/>`), text: 'Go round the rocks.' }, ok('Visit every square once, and end at the cheese.')],
    hints: ['Look at the corners. A corner only has two ways in and out, so you have to go in one and out the other.', 'Look at the squares next to the rocks. Some of them only have two ways in and out, too.', 'Go down the left side and along the bottom, then come back through the middle.'],
    steps: [{ text: 'Corners only have two neighbours. So once you’re in a corner, there’s only one way out. The first steps dip in and out around the first rock.', upto: 5 }, { text: 'Go down to the bottom corner and all the way along. Every bottom square gets visited.', upto: 10 }, { text: 'Come back through the middle, between the two rocks.', upto: 14 }, { text: 'Go up and along the top, and drop down to the cheese. All 18 squares!', upto: 18 }],
    bigIdea: 'Look for places with only two ways in and out. Your path <em>has</em> to go through them that way, so you get part of the answer for free.'
  });

  // --- lanterns: pressing one changes it and its neighbours
  const press = (s, i, w) => s.map((v, j) => j === i || (Math.abs(i - j) === 1 && (i / w | 0) === (j / w | 0)) || Math.abs(i - j) === w ? 1 - v : v);
  const lampKind = (w, n, c) => Kinds.tap({
    kind: 'lamps', group: 'shape', accent: '#37368f', start: Array(n).fill(0), goal: s => s.every(Boolean), won: 'Everything is glowing!', hello: 'Tap a lantern to press it. Watch what its neighbours do!', nudge: 'Interesting! What next?', moves: Array.from({ length: n }, (_, i) => i),
    apply: (s, i) => press(s, i, w), tap: (s, i) => ({ state: press(s, i, w) }),
    draw: (s, live) => svg(w * 100 + 20, n / w * 115 + 20, `<rect width="${w * 100 + 20}" height="${n / w * 115 + 20}" rx="22" fill="#1d2559"/>${s.map((v, i) => `<g transform="translate(${60 + i % w * 100} ${68 + (i / w | 0) * 115})" ${live ? `data-act="tap" data-v="${i}" role="button" tabindex="0" aria-label="Lantern ${i + 1}, ${v ? 'on' : 'off'}"` : ''}><rect x="-48" y="-54" width="96" height="108" fill="transparent"/>${Art.piece(`${i}:${v}`, lamp(v))}</g>`).join('')}`, '', 'crop'),
    rules: [{ pic: svg(330, 120, [1, 1, 1].map((v, i) => at(55 + i * 110, 62, .95, lamp(v))).join('')), text: 'Pressing a lantern changes it <em>and</em> the ones right next to it.' }, { pic: svg(260, 120, at(60, 62, .95, lamp(1)) + at(200, 62, .95, lamp(0)) + `<path d="M112 60H148M136 48 150 60 136 72" stroke="#1466e0" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`), text: 'If a lantern is on, it goes off. If it’s off, it comes on.' }, ok('Get every lantern glowing at once.')], ...c
  });
  lampKind(7, 7, {
    id: 'lanterns1', title: 'Seven lanterns', difficulty: 1, teaser: 'Every press changes the neighbours too!', question: 'Which lanterns should you press to light all seven?', solution: [0, 3, 6],
    story: ['Seven lanterns hang in a row for the night party.', 'But they’re magic! When you press one, <strong>its neighbours change too</strong>.', 'Can you light them all?'],
    hints: ['Press one at the end. How many change? Now press one in the middle. How many change?', 'Try not to press lanterns that are close together, or you’ll switch some off again.', 'There are 7 lanterns. Could you split them into a 2, a 3 and a 2?'],
    before: 'A lantern at the end changes 2. Any other lantern changes 3. And 2 + 3 + 2 = 7!', notes: ['Press the first one. The first two light up.', 'Press the fourth one. It lights three: third, fourth and fifth.', 'Press the last one. The last two light up. All seven!'],
    bigIdea: 'Split the job into pieces that don’t overlap. Then nothing you do spoils what you’ve already done.'
  });
  lampKind(3, 9, {
    id: 'lanterns2', title: 'The lantern wall', difficulty: 3, teaser: 'Nine lanterns, and they all affect each other.', question: 'Which five lanterns light up the whole wall?', solution: [0, 2, 6, 8, 4],
    story: ['Now there’s a whole wall of magic lanterns.', 'Press one, and it changes along with the ones <strong>above, below, left and right</strong> of it.', 'Can you light up the whole wall?'],
    hints: ['Pressing the same lantern twice puts everything back. So you never need to press one more than once.', 'The pattern you want looks the same from every side. So maybe the lanterns you press should, too.', 'Try pressing all four corners. What’s left to do?'],
    before: 'The finished wall looks the same from every side. So let’s press a pattern that looks the same from every side: start with the corners.', notes: ['Press the first corner.', 'Press the next corner. The one between them went on, then off again.', 'Press the third corner.', 'Press the last corner. Now the corners are on, and every edge was changed twice, so they’re off.', 'Now press the middle. It changes itself and all four edges, and they’re exactly the ones we need!'],
    bigIdea: 'When the finish has a pattern that matches on every side, try a way of getting there that matches too.'
  });

  // --- cats who can't see each other
  {
    const xy = i => [i % 4, i >> 2], sees = (a, b) => { const [x, y] = xy(a), [u, v] = xy(b); return a !== b && (x === u || y === v || Math.abs(x - u) === Math.abs(y - v)); };
    const cross = s => s.map((v, i) => v && s.some((w, j) => w && sees(i, j)));
    Kinds.tap({
      group: 'shape', accent: '#8b3fa0', id: 'cats', title: 'Four grumpy cats', difficulty: 2, teaser: 'Find a spot where no cat can see another.', question: 'Where can four cats sit so that none of them can see each other?', picture: () => svg(440, 110, [0, 1, 2, 3].map(i => at(55 + i * 110, 58, .95, critters.cat)).join('')),
      start: Array(16).fill(0), goal: s => s.filter(Boolean).length === 4 && !cross(s).includes(true), won: 'Purrfect! Nobody can see anybody.', hello: 'Tap a cushion to put a cat on it. Tap again to take it off.', nudge: 'So far, so good. Where’s the next cat going?', solution: [1, 7, 8, 14],
      apply: (s, i) => s.map((v, j) => j === i ? 1 - v : v), tap(s, i) { return !s[i] && s.filter(Boolean).length === 4 ? { say: 'You only have four cats! Take one off first.' } : { state: this.apply(s, i) }; },
      stuck: s => cross(s).includes(true) ? 'Hissss! The cats on red cushions can see each other.' : '',
      draw: (s, live) => { const bad = cross(s); return svg(416, 416, `<rect width="416" height="416" rx="24" fill="#5a3796"/>${s.map((v, i) => `<g transform="translate(${10 + i % 4 * 100} ${10 + (i >> 2) * 100})" ${live ? `data-act="tap" data-v="${i}" role="button" tabindex="0" aria-label="Row ${(i >> 2) + 1}, column ${i % 4 + 1}: ${v ? 'cat' : 'empty'}"` : ''}><rect width="95" height="95" rx="24" fill="${bad[i] ? '#ff8a80' : (i + (i >> 2)) % 2 ? '#e2d3f5' : '#fff'}"/>${v ? Art.piece('cat' + i, at(47, 52, .85, critters.cat)) : ''}</g>`).join('')}`); },
      story: ['Four grumpy cats share a room with 16 cushions.', 'They all hate being looked at!', 'Cats can see in straight lines: <strong>along rows, up and down columns, and diagonally</strong>.'],
      rules: [{ pic: svg(220, 110, at(60, 58, .9, critters.cat) + at(160, 58, .9, critters.cat) + tick(110, 24, false, .9)), text: 'No two cats can be in the same row or the same column.' }, { pic: svg(160, 130, at(40, 38, .65, critters.cat) + at(120, 98, .65, critters.cat) + tick(80, 68, false, .9)), text: 'No two cats can be on the same diagonal line.' }, ok('Find cushions for all four cats.')],
      hints: ['There are four rows and four cats. So how many cats go in each row?', 'Try the top row first. What happens if you put a cat in the corner?', 'Corners don’t work. Put the first cat on the second cushion of the top row, then find the only place left in the next row.'],
      before: 'There are four cats and four rows, so each row gets exactly one cat. If you start in the corner, you always get stuck later. So try the second cushion.', notes: ['Put the first cat on the second cushion.', 'In the second row, that cat can see the first three cushions. Only the last one is safe!', 'In the third row, only the first cushion is safe.', 'In the bottom row, the third cushion is safe. All four cats are happy!'],
      bigIdea: 'Go row by row, and cross off everything that can be seen. If you get stuck, go back and change the first choice.'
    });
  }
}
