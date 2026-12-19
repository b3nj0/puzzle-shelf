// Page shell: routes, the template every puzzle shares, hints, answers, stars.
window.App = (() => {
  const puzzles = [];
  // The sections of the shelf, in order. Every puzzle names one of these as its group.
  const GROUPS = {
    detective: ['Detective work', 'Use the clues to find out what’s true.'],
    move: ['On the move', 'Get everything to the right place, one step at a time.'],
    measure: ['Weigh and measure', 'Scales, jugs and some clever thinking.'],
    number: ['Number tricks', 'You don’t need hard sums. You need good ideas.'],
    shape: ['Shapes and patterns', 'Look closely, then look again.']
  };
  const LEVELS = ['', 'Warm up', 'Tricky', 'Super tricky'];
  const $ = s => document.querySelector(s);
  const KEY = 'puzzle-shelf';
  let solved = {};
  try { solved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* private window: stars last until the page closes */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(solved)); } catch { } };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stopPuzzle = () => { }, filter = 'all';

  // Run fn(action, value, element) when anything with data-act is tapped or chosen by keyboard.
  const bind = (el, fn) => {
    const go = e => {
      const t = e.target.closest('[data-act]');
      if (!t || !el.contains(t) || t.disabled || t.getAttribute('aria-disabled') === 'true') return;
      if (e.type === 'keydown') {
        if (t.tagName === 'BUTTON' || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
      }
      fn(t.dataset.act, t.dataset.v, t);
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', go);
  };
  // Replace HTML without losing the keyboard user's place.
  const paint = (el, html) => {
    const f = el.contains(document.activeElement) && document.activeElement.dataset;
    el.innerHTML = html;
    if (f && f.act) {
      const again = [...el.querySelectorAll(`[data-act="${f.act}"]`)].find(b => b.dataset.v === f.v && !b.disabled);
      (again || el.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
    }
  };

  const drawStars = () => {
    const n = puzzles.filter(p => solved[p.id]).length;
    $('#stars').innerHTML = `${Art.star(n > 0)}<span><span class="sr">Stars won: </span>${n} of ${puzzles.length}</span>`;
  };
  const level = p => `<span class="level">${LEVELS[p.difficulty]}</span>`;
  const won = p => solved[p.id] ? `<span class="won">${Art.star()} Solved</span>` : '';
  const nextFor = p => {
    const i = puzzles.indexOf(p), rest = [...puzzles.slice(i + 1), ...puzzles.slice(0, i)];
    return rest.find(q => !solved[q.id]) || rest[0];
  };

  const home = () => {
    const { at } = Art;
    const pic = `<ellipse cx="330" cy="330" rx="320" ry="60" fill="#e9a400" opacity=".55"/>
      ${at(40, 92, .98, Art.jar('mixed', 'mixed'))}${at(398, 148, 1.05, Art.chest('wood', true))}${at(312, 338, 1.9, Art.owl)}
      ${at(212, 352, .9, Art.coin(7))}${at(262, 372, .9, Art.coin(3))}${at(420, 372, 1.15, Art.sweet('toffee'))}${at(482, 378, 1.1, Art.sweet('choc'))}${at(590, 372, .95, Art.friends.hen)}`;
    $('#main').innerHTML = `<header class="band hero"><div><h1 tabindex="-1">Can you crack these puzzles?</h1>
      <p>Poke things. Try things. Get things wrong. Every puzzle has something to play with, and a clever idea hiding inside.</p>
      <a class="btn big" href="#/puzzle/${([1, 2, 3].map(d => puzzles.find(p => p.difficulty === d && !solved[p.id])).find(Boolean) || puzzles[0]).id}">Start puzzling</a></div>${Art.svg(660, 400, pic, 'A wise owl with a jar of sweets, coins, a hen and a treasure chest')}</header>
      <section class="band shelves"><div class="pickhead"><h2>Pick a puzzle</h2><div class="filter" role="group" aria-label="Show puzzles">${[['all', 'All'], ...[1, 2, 3].map(d => [d, LEVELS[d]]), ['todo', 'Not solved yet']].map(([v, t]) => `<button class="chip" data-act="filter" data-v="${v}">${t}</button>`).join('')}</div></div>
      <div id="shelves"></div></section>`;
    const draw = () => {
      const show = puzzles.filter(p => filter === 'all' || (filter === 'todo' ? !solved[p.id] : p.difficulty === +filter));
      document.querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === filter));
      $('#shelves').innerHTML = Object.entries(GROUPS).map(([k, [name, blurb]]) => {
        const list = show.filter(p => p.group === k);
        return list.length ? `<section class="group"><h3>${name}</h3><p>${blurb}</p><div class="shelf">${list.map(p => `<a class="tile" style="--c:${p.accent}" href="#/puzzle/${p.id}">
        <div class="tilepic">${p.picture()}</div><div class="tiletext"><h4>${p.title}</h4><p>${p.teaser}</p>${level(p)}${won(p)}</div></a>`).join('')}</div></section>` : '';
      }).join('') || '<p class="note">You’ve solved every single one. Wow!</p>';
    };
    bind($('.filter'), (_, v) => { filter = v; draw(); });
    draw();
  };

  const confetti = () => {
    if (calm()) return;
    const c = document.createElement('canvas'), x = c.getContext('2d');
    c.className = 'confetti'; c.width = innerWidth; c.height = innerHeight; document.body.append(c);
    const bits = Array.from({ length: 130 }, () => ({ x: innerWidth / 2, y: innerHeight * .55, a: (Math.random() - .5) * 16, b: -Math.random() * 17 - 5, s: 7 + Math.random() * 8, r: Math.random() * 6, c: ['#e02662', '#ffc928', '#1f93c4', '#2fa84f', '#7a4bb5'][Math.random() * 5 | 0] }));
    let n = 0;
    const step = () => {
      x.clearRect(0, 0, c.width, c.height);
      for (const b of bits) { b.x += b.a; b.y += b.b; b.b += .42; b.a *= .985; b.r += .12; x.save(); x.translate(b.x, b.y); x.rotate(b.r); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); x.restore(); }
      ++n < 130 ? requestAnimationFrame(step) : c.remove();
    };
    step();
  };

  const puzzlePage = p => {
    document.body.style.setProperty('--c', p.accent);
    $('#main').innerHTML = `<header class="band story"><div>${level(p)}<h1 tabindex="-1">${p.title}</h1>${p.story.map(s => `<p>${s}</p>`).join('')}</div>${p.picture()}</header>
      <section class="band"><h2>The rules</h2><ul class="rules">${p.rules.map(r => `<li>${r.pic}<p>${r.text}</p></li>`).join('')}</ul></section>
      <section class="band playband"><div class="playhead"><h2>Try it out</h2><button class="btn plain" id="again">Start again</button></div>
        <div class="say" id="say"><svg viewBox="-62 -128 124 136" aria-hidden="true">${Art.owl}</svg><p role="status"></p></div>
        <div id="stage"></div><div id="won" hidden></div></section>
      <section class="band"><h2>Need a hint?</h2><ol class="hints" id="hints"></ol><button class="btn" id="hint"></button>
        <p class="after">Want to see how it works? The <a href="#/answers/${p.id}">answers page</a> keeps it hidden until you say so.</p></section>`;

    let shown = 0;
    const hintBtn = $('#hint');
    const label = () => { hintBtn.textContent = shown ? `Show hint ${shown + 1} of ${p.hints.length}` : 'Show me a little hint'; hintBtn.hidden = shown >= p.hints.length; };
    hintBtn.onclick = () => {
      $('#hints').insertAdjacentHTML('beforeend', `<li tabindex="-1">${p.hints[shown++]}</li>`); label(); $('#hints').lastElementChild.focus();
    };
    label();

    let timers = [];
    stopPuzzle = () => { timers.forEach(clearTimeout); timers = []; };
    const start = () => {
      stopPuzzle();
      const stage = $('#stage'), el = document.createElement('div');
      stage.replaceChildren(el);
      $('#won').hidden = true;
      const api = {
        say: (t, mood = '') => { $('#say').className = 'say ' + mood; $('#say p').textContent = t; },
        after: (ms, fn) => timers.push(setTimeout(fn, calm() ? Math.min(ms, 60) : ms)),
        win: t => {
          api.say(t, 'yes'); solved[p.id] = true; save(); drawStars(); confetti();
          const next = nextFor(p);
          $('#won').hidden = false;
          $('#won').innerHTML = `<div class="wonbox">${Art.star()}<h3>You did it!</h3><p>Could you explain to someone <em>how</em> you knew?</p><a class="btn" href="#/answers/${p.id}">See the big idea</a><a class="btn plain" href="#/puzzle/${next.id}">Next: ${next.title}</a></div>`;
        }
      };
      p.mount(el, api);
    };
    $('#again').onclick = start;
    start();
  };

  const answers = openId => {
    $('#main').innerHTML = `<header class="band answerhead"><div><h1 tabindex="-1">Answers</h1><p>Each answer stays hidden until you press its button. Have a proper go first: working it out yourself is the best bit!</p></div></header>
      <section class="band">${Object.entries(GROUPS).map(([k, [name]]) => `<section class="group"><h2>${name}</h2><div class="answers">${puzzles.filter(p => p.group === k).map(p => `<article class="answer" id="a-${p.id}" style="--c:${p.accent}"></article>`).join('')}</div></section>`).join('')}</section>`;
    puzzles.forEach(p => {
      const box = $('#a-' + p.id), steps = p.answer.steps;
      let i = -1, asking = false;
      const draw = () => {
        const head = `<div class="answertitle"><h3>${p.title}</h3>${won(p)}</div>`;
        box.classList.toggle('open', i >= 0);
        if (i < 0) return paint(box, head + (asking
          ? `<p>You haven't cracked this one yet. Another go, or are you ready to see?</p><div class="row"><a class="btn" href="#/puzzle/${p.id}">Have another go</a><button class="btn plain" data-act="open">Show me</button></div>`
          : `<p>${p.question}</p><button class="btn" data-act="reveal">Reveal the answer</button>`));
        const s = steps[i], last = i === steps.length - 1;
        paint(box, `${head}<div class="step"><div class="steppic">${s.pic}</div><div class="steptext" aria-live="polite"><p class="count">Step ${i + 1} of ${steps.length}</p><p class="big">${s.text}</p>
          ${last ? `<div class="idea"><h4>The big idea</h4><p>${p.answer.bigIdea}</p></div>` : ''}</div></div>
          <div class="row"><button class="btn plain" data-act="back">${i ? 'Back' : 'Hide'}</button>${last ? `<a class="btn" href="#/puzzle/${p.id}">Try it yourself</a>` : '<button class="btn" data-act="next">Next step</button>'}</div>`);
      };
      bind(box, a => {
        if (a === 'reveal') solved[p.id] ? i = 0 : asking = true;
        if (a === 'open') i = 0;
        if (a === 'next') i++;
        if (a === 'back') i--;
        if (i < 0 && a === 'back') asking = false;
        draw();
      });
      draw();
    });
    if (openId) $('#a-' + openId)?.scrollIntoView({ block: 'start' });
  };

  const route = () => {
    stopPuzzle(); stopPuzzle = () => { };
    document.body.style.removeProperty('--c');
    const [, page, id] = location.hash.split('/');
    if (page === undefined && location.hash) return;
    const p = puzzles.find(q => q.id === id);
    scrollTo(0, 0);
    if (page === 'puzzle' && p) puzzlePage(p); else if (page === 'answers') answers(p && p.id); else home();
    document.title = (page === 'puzzle' && p ? p.title + ' – ' : page === 'answers' ? 'Answers – ' : '') + 'Puzzle Shelf';
    drawStars();
    if (route.ready && !(page === 'answers' && p)) $('h1').focus({ preventScroll: true });
    route.ready = true;
  };
  const start = () => {
    const order = Object.keys(GROUPS);
    puzzles.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group) || a.difficulty - b.difficulty);
    document.body.insertAdjacentHTML('afterbegin', Art.defs());
    $('.skip').onclick = e => { e.preventDefault(); $('#main').focus(); };
    addEventListener('hashchange', route); route();
  };
  return { add: p => puzzles.push(p), puzzles, bind, paint, start };
})();
