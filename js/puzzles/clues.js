// Who-goes-where puzzles.
{
  const { critters, kid, monster, ice, house, cake, lamp } = Art;
  const animal = (id, name) => ({ id, name: name || 'the ' + id, pic: critters[id] });
  const KIDS = { mia: 'Mia', leo: 'Leo', zoe: 'Zoe', sam: 'Sam' };
  const child = id => ({ id, name: KIDS[id], pic: kid(id) });
  const next = (a, b) => Math.abs(a - b) === 1;
  const base = { group: 'detective', accent: '#b3265e' };

  Kinds.place({
    ...base, id: 'cinema', title: 'Cinema seats', difficulty: 1, teaser: 'Five friends, five seats. Who sits where?',
    question: 'Which seat does each animal sit in?', story: ['Five friends are going to see a film.', 'They are all very fussy about where they sit!', 'Can you find the right seat for everyone?'],
    goal: 'Put one animal in each seat. Seat 1 is on the left.', slots: ['Seat 1', 'Seat 2', 'Seat 3', 'Seat 4', 'Seat 5'], sets: [['bear', 'pig', 'mouse', 'panda', 'cat'].map(x => animal(x))],
    clues: [{ text: 'The cat is not next to the bear.', fits: p => !next(p.cat, p.bear) }, { text: 'The pig is next to the mouse.', fits: p => next(p.pig, p.mouse) }, { text: 'The bear is in the middle seat.', fits: p => p.bear === 2 }, { text: 'The mouse is in seat 1.', fits: p => p.mouse === 0 }],
    hints: ['You don’t have to use the clues in order. Which clues tell you <em>exactly</em> where someone sits?', 'Once the mouse is sitting down, how many seats are next to the mouse?', 'There are two seats left at the end. Which one can’t be the cat’s?'],
    steps: [{ text: 'Start with the clues that leave no doubt. The bear is in the middle, and the mouse is in seat 1.', clues: [2, 3], show: ['bear', 'mouse'] }, { text: 'The pig is next to the mouse. Only seat 2 is next to seat 1.', clues: [1], show: ['bear', 'mouse', 'pig'] }, { text: 'The cat can’t be next to the bear, so the cat has seat 5. That leaves seat 4 for the panda.', clues: [0] }],
    bigIdea: 'Start with the clue that tells you the <em>most</em>, not the clue that comes first.'
  });
  Kinds.place({
    ...base, id: 'race', title: 'The big race', difficulty: 1, teaser: 'Work out who won from three little clues.',
    question: 'In what order did the four animals finish?', story: ['Four animals had a race, but the photo of the finish is all blurry!', 'Luckily, three birds were watching. Each one remembers something.', 'Who came first, second, third and fourth?'],
    goal: 'Put the animals in the order they finished.', slots: ['1st', '2nd', '3rd', '4th'], sets: [['cat', 'dog', 'frog', 'rabbit'].map(x => animal(x))],
    clues: [{ text: 'The frog was not first and not last.', fits: p => p.frog === 1 || p.frog === 2 }, { text: 'The dog finished straight after the rabbit.', fits: p => p.dog === p.rabbit + 1 }, { text: 'The cat did not win.', fits: p => p.cat !== 0 }],
    hints: ['The rabbit and the dog are stuck together, like two train carriages. Where could that pair fit?', 'Try putting the pair in 2nd and 3rd. Is there still a place for the frog?', 'Two ways are left for the pair. What does the clue about the cat tell you?'],
    steps: [{ text: 'The rabbit and dog came one after the other. They can’t be 2nd and 3rd, because the frog has to be one of those.', clues: [0, 1], show: [] }, { text: 'So the pair is either 1st and 2nd, or 3rd and 4th. If they were 3rd and 4th, the cat would win. But the cat didn’t win! So they are 1st and 2nd.', clues: [1, 2], show: ['rabbit', 'dog'] }, { text: 'The frog wasn’t last, so the frog was 3rd and the cat was 4th.', clues: [0] }],
    bigIdea: 'When two things go together, move them around as one big piece. There are far fewer ways to try.'
  });
  Kinds.place({
    ...base, id: 'houses', title: 'Three houses, three pets', difficulty: 2, teaser: 'Match the children, their houses and their pets.',
    question: 'Who lives in each house, and which pet do they have?', story: ['Mia, Leo and Zoe live side by side, in a red, a blue and a green house.', 'Each of them has one pet.', 'Who lives where, and who has which pet?'],
    goal: 'Each house needs one child and one pet.', slots: ['Red house', 'Blue house', 'Green house'], slotPic: i => house(['red', 'blue', 'green'][i]), sets: [['mia', 'leo', 'zoe'].map(child), ['cat', 'dog', 'rabbit'].map(x => animal(x))],
    clues: [{ text: 'Mia lives in the middle house.', fits: p => p.mia === 1 }, { text: 'Leo does not live with the dog.', fits: p => p.leo !== p.dog }, { text: 'The dog lives in the red house.', fits: p => p.dog === 0 }, { text: 'The cat is not Mia’s pet.', fits: p => p.cat !== p.mia }],
    hints: ['Two of the clues tell you exactly where to put someone. Find those first.', 'You know where the dog lives. So which house can’t be Leo’s?', 'Use the same trick for the cat: where can’t it be?'],
    steps: [{ text: 'Mia is in the middle house, and the dog is in the red house.', clues: [0, 2], show: ['mia', 'dog'] }, { text: 'Leo doesn’t live with the dog, so he isn’t in the red house. Mia has the blue one. So Leo is in the green house, and Zoe has the red one.', clues: [1], show: ['mia', 'dog', 'leo', 'zoe'] }, { text: 'The cat isn’t Mia’s, and the red house has the dog. So the cat lives with Leo, and Mia has the rabbit.', clues: [3] }],
    bigIdea: 'Crossing out places where something <em>can’t</em> go is just as good as being told where it does go.'
  });
  Kinds.place({
    ...base, id: 'icecream', title: 'Ice cream muddle', difficulty: 2, teaser: 'Four ice creams. Who ordered which?',
    question: 'Which ice cream belongs to each child?', story: ['Four children ordered four different ice creams.', 'Now the ice cream seller has forgotten who wanted what, and they’re starting to melt!', 'Quick, use the clues!'],
    goal: 'Give every child the right ice cream.', slots: ['Mia', 'Leo', 'Zoe', 'Sam'], slotPic: i => kid(['mia', 'leo', 'zoe', 'sam'][i]), sets: [[['strawberry', 'lid'], ['mint', 'green'], ['chocolate', 'choc'], ['vanilla', 'corn']].map(([id, col]) => ({ id, name: id, pic: ice(col) }))],
    clues: [{ text: 'Mia’s is not strawberry and not chocolate.', fits: p => p.strawberry !== 0 && p.chocolate !== 0 }, { text: 'Leo’s is mint or vanilla.', fits: p => p.mint === 1 || p.vanilla === 1 }, { text: 'Zoe’s is not strawberry.', fits: p => p.strawberry !== 2 }, { text: 'Leo doesn’t like mint.', fits: p => p.mint !== 1 }],
    hints: ['Two clues are about Leo. What do you know when you put them together?', 'Mia’s clue leaves two flavours. Has one of them already gone?', 'Make a list of what’s left for Zoe, then use her clue.'],
    steps: [{ text: 'Leo has mint or vanilla, but he doesn’t like mint. So Leo has vanilla.', clues: [1, 3], show: ['vanilla'] }, { text: 'Mia doesn’t have strawberry or chocolate, and vanilla has gone. So Mia has mint.', clues: [0], show: ['vanilla', 'mint'] }, { text: 'Zoe doesn’t have strawberry, so hers is chocolate. Strawberry is Sam’s.', clues: [2] }],
    bigIdea: 'Every time you solve one bit, the other bits get easier. Go back and read the old clues again!'
  });
  Kinds.place({
    ...base, id: 'birthdays', title: 'How old are they?', difficulty: 2, teaser: 'The children are 6, 7, 8 and 9. But who is who?',
    question: 'How old is each child?', story: ['Four birthday cakes are ready. One says 6, one says 7, one says 8 and one says 9.', 'Nobody will tell you their age. They’ll only give you clues!', 'Who gets which cake?'],
    goal: 'Put each child by the cake with their age on it.', slots: ['Age 6', 'Age 7', 'Age 8', 'Age 9'], slotPic: i => cake(6 + i), sets: [['mia', 'leo', 'zoe', 'sam'].map(child)],
    clues: [{ text: 'Sam is older than Leo.', fits: p => p.sam > p.leo }, { text: 'Zoe is exactly two years older than Mia.', fits: p => p.zoe === p.mia + 2 }, { text: 'Leo is not the youngest.', fits: p => p.leo !== 0 }],
    hints: ['Zoe’s clue is the strongest. If Mia were 6, how old would Zoe be? What other ages could they be?', 'There are only two ways for Mia and Zoe to fit. Try each one.', 'If Mia is 7 and Zoe is 9, who would have to be 6? Is that allowed?'],
    steps: [{ text: 'Zoe is two years older than Mia. So they are 6 and 8, or 7 and 9. Nothing else fits.', clues: [1], show: [] }, { text: 'Pretend they’re 7 and 9. Then Leo and Sam are 6 and 8. Sam is older, so Leo would be 6. But Leo isn’t the youngest! So Mia is 6 and Zoe is 8.', clues: [0, 1, 2], show: ['mia', 'zoe'] }, { text: 'That leaves 7 and 9. Sam is older than Leo, so Leo is 7 and Sam is 9.', clues: [0] }],
    bigIdea: 'If there are only two possibilities, try one. If it breaks a clue, you’ve just proved it’s the other!'
  });
  Kinds.place({
    ...base, id: 'tower', title: 'Monster tower', difficulty: 3, teaser: 'Five monsters, five floors and some sneaky clues.',
    question: 'Which floor does each monster live on?', story: ['Five monsters live in a tall, wobbly tower. There’s one on each floor.', 'The postman needs to know who lives where.', 'Floor 5 is at the top and floor 1 is at the bottom.'],
    goal: 'Put one monster on each floor.', tall: true, slots: ['Floor 5', 'Floor 4', 'Floor 3', 'Floor 2', 'Floor 1'],
    sets: [[['red', 'Red', 1], ['blue', 'Blue', 2], ['green', 'Green', 3], ['yellow', 'Yellow', 2], ['pink', 'Pink', 1]].map(([id, name, n]) => ({ id, name, pic: monster({ yellow: 'corn', pink: 'potion' }[id] || id, n, n !== 2) }))],
    clues: [{ text: 'Blue has the same number of monsters above and below.', fits: p => p.blue === 2 }, { text: 'Pink and Green live on floors next to each other.', fits: p => next(p.pink, p.green) }, { text: 'Green lives lower down than Red.', fits: p => p.green > p.red }, { text: 'Red lives next to Blue.', fits: p => next(p.red, p.blue) }, { text: 'Pink does not live next to Blue.', fits: p => !next(p.pink, p.blue) }],
    hints: ['Which floor has the same number of floors above it and below it?', 'Once Blue is home, there are two floors at the top and two at the bottom. Pink and Green need a pair. Which pair?', 'Red is higher than Green. So can Pink and Green be at the top?'],
    steps: [{ text: 'Only the middle floor has the same number above and below. So Blue is on floor 3.', clues: [0], show: ['blue'] }, { text: 'Pink and Green are next-door neighbours, so they have the top pair or the bottom pair. But Red is above Green. So they have the bottom pair, and Red is up high.', clues: [1, 2], show: ['blue'] }, { text: 'Red is next to Blue, so Red is on floor 4. Yellow must be on floor 5.', clues: [3], show: ['blue', 'red', 'yellow'] }, { text: 'Pink isn’t next to Blue, so Pink is at the very bottom and Green is on floor 2.', clues: [4] }],
    bigIdea: 'A clue can be hiding what it really means. Ask yourself, “What does this tell me that it isn’t saying?”'
  });

  // --- true or fib
  const COL = ['red', 'blue', 'green'];
  Kinds.truth({
    id: 'chests', group: 'detective', title: 'Three treasure chests', accent: '#4a3fc0', difficulty: 1, count: 1, word: 'sign', w: 200, h: 190,
    teaser: 'Three signs, but only one tells the truth.', question: 'Only one sign is true. Which chest has the treasure?', draw: (i, on) => Art.chest(COL[i], on),
    story: ['A pirate hid the treasure in one of these three chests, and put a sign on each.', 'But pirates are sneaky. <strong>Only one sign is true.</strong> The other two are fibs!', 'Which chest has the treasure?'],
    who: [{ name: 'Red chest', says: 'The treasure is in here', true: t => t === 0 }, { name: 'Blue chest', says: 'The treasure is not in here', true: t => t !== 1 }, { name: 'Green chest', says: 'The treasure is not in the red chest', true: t => t !== 0 }],
    pretend: n => `The treasure is in the ${n.toLowerCase()}.`, reveal: 'The treasure is in the blue chest!',
    rules: [{ pic: Art.svg(200, 190, Art.chest('wood', true)), text: 'The treasure is in just one chest.' }, { pic: Art.svg(200, 120, Art.tick(100, 60, true, 2.4)), text: 'One sign tells the truth.' }, { pic: Art.svg(200, 120, Art.tick(54, 60, false, 2.1) + Art.tick(146, 60, false, 2.1)), text: 'The other two signs are fibs.' }],
    hints: ['You can play pretend! Put the pretend treasure in a chest. Then ask about each sign: would it be true or a fib?', 'Count the true signs. If there are two, or none, the treasure can’t be in that chest.', 'There are only three places it can be. Test them one at a time and cross off the ones that break the rule.'],
    bigIdea: 'When you don’t know the answer, <em>pretend</em> you do and see if it breaks a rule. Cross off everything that breaks, and what’s left must be right.'
  });
  Kinds.truth({
    id: 'cakethief', group: 'detective', title: 'Who ate the cake?', accent: '#4a3fc0', difficulty: 1, count: 2, word: 'animal’s words',
    teaser: 'Two tell the truth. One tells a fib.', question: 'Only one animal is fibbing. Who ate the cake?', draw: i => critters[['cat', 'dog', 'mouse'][i]],
    story: ['The birthday cake has vanished! There are only crumbs.', 'Three animals were in the kitchen, and one of them ate it.', '<strong>Two are telling the truth, and one is fibbing.</strong>'],
    who: [{ name: 'Cat', says: '“The dog ate it!”', true: t => t === 1 }, { name: 'Dog', says: '“The mouse ate it!”', true: t => t === 2 }, { name: 'Mouse', says: '“It wasn’t me!”', true: t => t !== 2 }],
    pretend: n => `The ${n.toLowerCase()} ate it.`, reveal: 'The dog ate the cake!',
    rules: [{ pic: Art.pic(cake()), text: 'One animal ate all of the cake.' }, { pic: Art.svg(200, 120, Art.tick(54, 60, true, 2.1) + Art.tick(146, 60, true, 2.1)), text: 'Two animals are telling the truth.' }, { pic: Art.svg(200, 120, Art.tick(100, 60, false, 2.4)), text: 'One animal is fibbing. It might not be the one who ate the cake!' }],
    hints: ['Pretend the cat did it. How many animals would be telling the truth?', 'Look at what the dog and the mouse say. Can they both be true?', 'The dog and the mouse disagree, so one of them is the fibber. What does that tell you about the cat?'],
    bigIdea: 'There’s a shortcut! The dog and mouse say opposite things, so the one fibber is one of <em>them</em>. That means the cat must be telling the truth.'
  });
  Kinds.truth({
    id: 'balloon', group: 'detective', title: 'The runaway balloon', accent: '#4a3fc0', difficulty: 2, count: 1, word: 'animal’s words',
    teaser: 'Four friends, and only one is telling the truth.', question: 'Only one animal is telling the truth. Who let go of the balloon?', draw: i => critters[['frog', 'pig', 'rabbit', 'bear'][i]],
    story: ['Somebody let go of the big red balloon, and now it’s stuck in a tree!', 'All four friends have something to say.', 'But <strong>only one of them is telling the truth.</strong>'],
    who: [{ name: 'Frog', says: '“Pig did it!”', true: t => t === 1 }, { name: 'Pig', says: '“Bear did it!”', true: t => t === 3 }, { name: 'Rabbit', says: '“It wasn’t me!”', true: t => t !== 2 }, { name: 'Bear', says: '“Pig is fibbing!”', true: t => t !== 3 }],
    pretend: n => `${n} let go of it.`, reveal: 'Rabbit let go of the balloon!',
    rules: [{ pic: Art.pic(`<path d="M0 20Q8 30 0 44" stroke="#241536" stroke-width="2" fill="none"/><path d="M0 22Q-34 6-30-18Q-26-44 0-44Q26-44 30-18Q34 6 0 22Z" fill="${Art.g('red')}"/><ellipse cx="-10" cy="-28" rx="9" ry="5" fill="#fff" opacity=".7"/>`), text: 'One of the four let go of the balloon.' }, { pic: Art.svg(200, 120, Art.tick(100, 60, true, 2.4)), text: 'Exactly one animal is telling the truth.' }, { pic: Art.svg(200, 110, [36, 100, 164].map(x => Art.tick(x, 55, false, 1.6)).join('')), text: 'The other three are fibbing.' }],
    hints: ['Test them one at a time. Pretend, then count how many are telling the truth.', 'Look at Pig and Bear. Bear says Pig is fibbing. Can they both be telling the truth? Can they both be fibbing?', 'Either Pig or Bear is the one telling the truth. So what are Frog and Rabbit doing?'],
    bigIdea: 'Pig and Bear say opposite things, so one of them has to be the truth-teller. That makes Rabbit a fibber, and Rabbit said “It wasn’t me!”'
  });
  Kinds.truth({
    id: 'doors', group: 'detective', title: 'The frog prince’s doors', accent: '#4a3fc0', difficulty: 3, count: 2, word: 'sign',
    teaser: 'Four doors. Two signs are true and two are fibs.', question: 'Exactly two signs are true. Which door is the frog prince behind?', draw: (i, on) => Art.door(i + 1, on),
    story: ['The frog prince is hiding behind one of four doors.', 'Every door has a sign. <strong>Two signs are true and two are fibs.</strong>', 'Which door will you open?'],
    who: [{ name: 'Door 1', says: 'He’s behind door 2 or door 4', true: t => t === 1 || t === 3 }, { name: 'Door 2', says: 'He’s not behind this door', true: t => t !== 1 }, { name: 'Door 3', says: 'He’s behind door 3 or door 4', true: t => t === 2 || t === 3 }, { name: 'Door 4', says: 'He’s not behind door 1', true: t => t !== 0 }],
    pretend: n => `The frog prince is behind ${n.toLowerCase()}.`, reveal: 'The frog prince is behind door 2!',
    rules: [{ pic: Art.pic(critters.frog), text: 'The frog prince is behind one door.' }, { pic: Art.svg(200, 120, Art.tick(54, 60, true, 2.1) + Art.tick(146, 60, true, 2.1)), text: 'Exactly two signs are true.' }, { pic: Art.svg(200, 120, Art.tick(54, 60, false, 2.1) + Art.tick(146, 60, false, 2.1)), text: 'Exactly two signs are fibs.' }],
    hints: ['Test one door at a time, and be careful with the word “not”.', 'Remember, you need exactly two true signs. One is too few and three is too many.', 'Pretend he’s behind door 4. How many signs are true then?'],
    bigIdea: 'Being careful beats being quick. If you test every possibility in order, you can’t miss the answer.'
  });

  // --- codes
  const code = { group: 'detective', accent: '#5b4a2f' };
  Kinds.code({
    ...code, id: 'code1', title: 'The diary lock', difficulty: 1, teaser: 'Crack a three-number code.', question: 'What three numbers open the diary?',
    story: ['You’ve found a secret diary with a lock on it!', 'Someone has already tried some codes, and the lock gave a clue each time.', 'Can you work out the real code?'],
    clues: [{ try: [1, 2, 3], right: 0, wrong: 0 }, { try: [4, 5, 6], right: 1, wrong: 2 }, { try: [6, 4, 1], right: 0, wrong: 2 }],
    hints: ['Look at the first clue. Which numbers can you forget all about?', 'Only three numbers are left, so you know <em>what</em> is in the code. Now you just need the order.', 'One number in 4 5 6 is already in the right place. Try each one, and test it with the last clue.'],
    steps: [{ text: '1, 2 and 3 aren’t in the code. So it must use 4, 5 and 6!', clues: [0], code: [0, 0, 0] }, { text: 'In 4 5 6, one number is in the right place and the other two need to swap. That gives 4 6 5, or 6 5 4, or 5 4 6.', clues: [1], code: [0, 0, 0] }, { text: 'The last clue says 6 isn’t first, and 4 isn’t second. That crosses off 6 5 4 and 5 4 6. The code is 4 6 5!', clues: [2], code: [4, 6, 5] }],
    bigIdea: 'A clue that says “all wrong” is fantastic news. It tells you so much!'
  });
  Kinds.code({
    ...code, id: 'code2', title: 'The robot’s password', difficulty: 2, teaser: 'Four clues, three numbers, one sleepy robot.', question: 'What three-number password wakes the robot?',
    story: ['The robot has gone to sleep, and only the password will wake it up.', 'Its screen shows four old guesses.', 'Put the clues together to find the password.'],
    clues: [{ try: [1, 2, 3], right: 1, wrong: 0 }, { try: [4, 1, 5], right: 0, wrong: 1 }, { try: [2, 6, 4], right: 0, wrong: 2 }, { try: [3, 4, 1], right: 0, wrong: 0 }],
    hints: ['One of the clues says “none”. Use it to cross out numbers in all the other clues.', 'Now look at the first clue again. Only one number in it can be right, and you know its place!', 'Each clue now points to just one number. Then you only need to find where they go.'],
    steps: [{ text: 'The last clue says 3, 4 and 1 aren’t in the code. Cross them out everywhere!', clues: [3], code: [0, 0, 0] }, { text: 'In the first clue, only 2 is left. It’s in the right place, so 2 goes in the middle.', clues: [0], code: [0, 2, 0] }, { text: 'In the second clue, only 5 is left. It’s in the wrong place, so 5 isn’t last. It must be first!', clues: [1], code: [5, 2, 0] }, { text: 'In the third clue, 2 and 6 are left. So 6 goes in the last space. The password is 5 2 6!', clues: [2], code: [5, 2, 6] }],
    bigIdea: 'Use one clue to make the other clues simpler. Cross things out, and the answer starts to appear.'
  });
  Kinds.code({
    ...code, id: 'code3', title: 'The dragon’s vault', difficulty: 3, teaser: 'A four-number code for expert code-crackers.', question: 'What four numbers open the dragon’s vault?',
    story: ['The dragon’s gold is behind a huge steel door with four dials.', 'Other explorers have tried and failed. They scratched their clues into the wall.', 'Can you do what they couldn’t?'],
    clues: [{ try: [1, 2, 5, 4], right: 0, wrong: 2 }, { try: [2, 3, 4, 6], right: 0, wrong: 2 }, { try: [3, 5, 6, 1], right: 1, wrong: 3 }, { try: [4, 6, 2, 5], right: 2, wrong: 0 }],
    hints: ['In the third clue, add up the “right place” and “wrong place” numbers. How many of those four are in the code?', 'So now you know all four numbers! Which ones does the last clue put in exactly the right place?', 'Two numbers are still looking for a place. Try them both ways, and check the first clue.'],
    steps: [{ text: 'In the third clue, 1 right and 3 wrong makes 4. So <em>all</em> of them are in the code: 3, 5, 6 and 1!', clues: [2], code: [0, 0, 0, 0] }, { text: 'So 4 and 2 aren’t in it. In the last clue, the two numbers in the right place must be 6 and 5.', clues: [3], code: [0, 6, 0, 5] }, { text: 'Now 3 and 1 are left. The first clue says 1 isn’t in the first place. So 3 is first and 1 is third. The code is 3 6 1 5!', clues: [0], code: [3, 6, 1, 5] }],
    bigIdea: 'Finding out <em>which</em> numbers comes first. Finding out <em>where</em> they go comes second. Two small puzzles are easier than one big one.'
  });
}
