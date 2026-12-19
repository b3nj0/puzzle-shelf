// More drawings: animals, children, fruit and other things. Each is centred on 0,0 and about 90 wide.
Object.assign(Art, (() => {
  const { g, at, svg, text } = Art;
  const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#241536"/><circle cx="${x - r * .3}" cy="${y - r * .4}" r="${r * .38}" fill="#fff"/>`;
  const smile = (y = 18, w = 8) => `<path d="M${-w} ${y}Q0 ${y + 8} ${w} ${y}" stroke="#241536" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const shine = (x = -14, y = -24, r = 12) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .38}" fill="#fff" opacity=".55"/>`;
  const pair = f => f(-1) + f(1);
  const head = (c, ry = 34) => `<ellipse rx="38" ry="${ry}" fill="${g(c)}" stroke="#241536" stroke-opacity=".35" stroke-width="1.5"/>`;
  const point = (c, inner) => pair(s => `<path d="M${s * 34}-8 ${s * 34}-44 ${s * 8}-28Z" fill="${g(c)}" stroke="#241536" stroke-opacity=".35" stroke-linejoin="round"/><path d="M${s * 29}-18 ${s * 29}-35 ${s * 16}-27Z" fill="${inner}"/>`);
  const round = (c, inner, r = 14) => pair(s => `<circle cx="${s * 28}" cy="-28" r="${r}" fill="${g(c)}"/><circle cx="${s * 28}" cy="-28" r="${r * .55}" fill="${inner}"/>`);
  const nose = (y = 6, c = '#241536') => `<ellipse cx="0" cy="${y}" rx="6" ry="4.5" fill="${c}"/>`;
  const eyes = (y = -6, x = 15) => eye(-x, y) + eye(x, y);
  const critters = {
    cat: point('gold', '#ffb3c4') + head('gold') + eyes() + nose(6, '#e0527a') + smile(13) + pair(s => `<path d="M${s * 22} 8 ${s * 44} 4M${s * 22} 13 ${s * 43} 16" stroke="#7a4a00" stroke-width="2"/>`) + `<path d="M-6-32V-22M6-32V-22M0-33V-20" stroke="#b56a05" stroke-width="4" stroke-linecap="round"/>`,
    dog: head('wood') + pair(s => `<path d="M${s * 24}-30Q${s * 50}-34 ${s * 46} 8Q${s * 34} 18 ${s * 30}-8Z" fill="${g('choc')}"/>`) + `<ellipse cy="12" rx="19" ry="15" fill="#ffe9cf"/>` + eyes(-9) + nose(4) + smile(13) + shine(0, -24),
    rabbit: pair(s => `<ellipse cx="${s * 14}" cy="-40" rx="10" ry="24" fill="${g('white')}" stroke="#b9bdd2"/><ellipse cx="${s * 14}" cy="-38" rx="5" ry="16" fill="#ffb3c4"/>`) + head('white', 31) + eyes() + nose(5, '#e0527a') + smile(12) + `<path d="M-4 18H4V26H-4Z" fill="#fff" stroke="#b9bdd2"/>`,
    frog: pair(s => `<circle cx="${s * 20}" cy="-28" r="14" fill="${g('green')}"/><circle cx="${s * 20}" cy="-28" r="9" fill="#fff"/>` + eye(s * 20, -27, 5)) + head('green', 30) + smile(6, 20) + pair(s => `<circle cx="${s * 27}" cy="6" r="5" fill="#ff8fae" opacity=".7"/>`) + shine(0, -18, 14),
    pig: point('lid', '#ffc9d8') + `<ellipse rx="38" ry="34" fill="#ff9dba" stroke="#c9547a" stroke-width="1.5"/>` + eyes(-10) + `<ellipse cy="8" rx="15" ry="11" fill="#ff7fa5" stroke="#c9547a"/>` + pair(s => `<ellipse cx="${s * 5}" cy="8" rx="2.6" ry="4" fill="#7c2545"/>`) + smile(22) + shine(),
    bear: round('choc', '#d9a06c') + head('choc') + `<ellipse cy="11" rx="17" ry="13" fill="#e9bd8d"/>` + eyes(-9) + nose(5) + smile(12, 6) + shine(),
    panda: round('iron', '#242838', 13) + head('white') + pair(s => `<ellipse cx="${s * 15}" cy="-5" rx="10" ry="12" fill="#343a52"/>`) + eye(-14, -5, 4.5) + eye(14, -5, 4.5) + nose(9) + smile(16, 6),
    mouse: round('white', '#ffb3c4', 18) + `<path d="M-32-6Q-26-32 0-32Q26-32 32-6Q24 30 0 32Q-24 30-32-6Z" fill="${g('white')}" stroke="#a9aec6" stroke-width="1.5"/>` + eyes(-6, 12) + nose(16, '#e0527a') + smile(22, 5)
  };
  const HAIR = { mia: ['choc', 'lid'], leo: ['iron', 'blue'], zoe: ['fox', 'green'], sam: ['gold', 'potion'] };
  const kid = n => {
    const [hair, top] = HAIR[n], long = n === 'mia' || n === 'zoe';
    return `<path d="M-32 44Q-32 20 0 20Q32 20 32 44Z" fill="${g(top)}"/>` + (long ? `<path d="M-29-10Q-34 26-24 24H24Q34 26 29-10Z" fill="${g(hair)}"/>` : '') + (n === 'zoe' ? pair(s => `<circle cx="${s * 33}" cy="-14" r="13" fill="${g(hair)}"/>`) : '') +
      `<circle cy="-6" r="27" fill="${g('skin')}"/>` + (n === 'leo' ? [-22, -11, 0, 11, 22].map(x => `<circle cx="${x}" cy="${-26 + Math.abs(x) / 3}" r="11" fill="${g(hair)}"/>`).join('') : `<path d="M-28-8Q-30-38 0-38Q30-38 28-8Q18-24-4-23Q-20-21-28-8Z" fill="${g(hair)}"/>`) +
      eye(-10, -5, 3.6) + eye(10, -5, 3.6) + smile(5, 8) + pair(s => `<circle cx="${s * 18}" cy="3" r="4" fill="#ff8a80" opacity=".5"/>`);
  };
  const monster = (c, n = 2, horns = 1) => (horns ? pair(s => `<path d="M${s * 14}-30Q${s * 18}-48 ${s * 34}-44Q${s * 30}-34 ${s * 28}-22Z" fill="${g('corn')}"/>`) : `<path d="M0-30V-42" stroke="#241536" stroke-width="3"/><circle cy="-44" r="6" fill="${g('gold')}"/>`) +
    `<path d="M-36 38V-2Q-36-36 0-36Q36-36 36-2V38L24 28 12 38 0 28-12 38-24 28Z" fill="${g(c)}" stroke="#241536" stroke-opacity=".3"/>` + (n === 1 ? `<circle cy="-10" r="14" fill="#fff"/>` + eye(0, -9, 8) : (n === 3 ? [-20, 0, 20] : [-13, 13]).map(x => `<circle cx="${x}" cy="-10" r="10" fill="#fff"/>` + eye(x, -9, 5)).join('')) +
    `<path d="M-16 11H16Q12 24 0 24Q-12 24-16 11Z" fill="#5b1030"/><path d="M-10 11 -6 17-2 11M4 11 8 17 12 11" fill="#fff"/>`;
  const stalk = `<path d="M0-24Q2-38 12-42" stroke="#6f3c15" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4-32Q20-46 32-32Q18-24 4-32Z" fill="${g('leaf')}"/>`;
  const fruit = {
    apple: stalk + `<path d="M0-22Q-38-38-38 0Q-32 38-10 38Q0 34 10 38Q32 38 38 0Q38-38 0-22Z" fill="${g('red')}"/>` + shine(-18, -14, 11),
    pear: stalk + `<path d="M0-30Q16-30 16-10Q36 4 32 22Q26 40 0 40Q-26 40-32 22Q-36 4-16-10Q-16-30 0-30Z" fill="${g('leaf')}"/>` + shine(-12, 4, 10),
    banana: `<path d="M-34-28Q-24 24 34 22Q42 30 36 36Q-34 46-44-24Z" fill="${g('corn')}" stroke="#c98a00" stroke-width="2"/><path d="M-44-24-42-34-34-34-34-28Z" fill="#6f3c15"/><path d="M-32-10Q-20 26 26 29" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none"/>`,
    strawberry: `<path d="M0 42Q-40 12-34-12Q-26-28 0-22Q26-28 34-12Q40 12 0 42Z" fill="${g('red')}"/>` + [[-16, -4], [0, 4], [16, -4], [-9, 18], [9, 18]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.4" fill="#ffe36b"/>`).join('') + `<path d="M0-18-26-26-12-30-8-42 0-32 8-42 12-30 26-26Z" fill="${g('leaf')}"/>`,
    melon: `<ellipse rx="44" ry="37" fill="${g('green')}"/><path d="M-22-31Q-38 0-22 31M0-37Q-8 0 0 37M22-31Q38 0 22 31" stroke="#0f5a24" stroke-width="5" fill="none"/>` + shine(-14, -22),
    pineapple: `<path d="M0-12-24-34-8-30 0-48 8-30 24-34Z" fill="${g('leaf')}"/><ellipse cy="14" rx="26" ry="30" fill="${g('gold')}"/><path d="M-20-4 14 40M-6-14 25 22M20-4-14 40M6-14-25 22" stroke="#b56a05" stroke-width="2.5"/>` + shine(-9, -4, 8)
  };
  const ice = c => `<path d="M-19 0H19L0 46Z" fill="${g('wood')}"/><path d="M-12 6 8 28M12 6-8 28" stroke="#6f3c15" stroke-width="2"/><circle cy="-14" r="27" fill="${g(c)}" stroke="#241536" stroke-opacity=".2"/><path d="M-27-10Q-20 8-10-2Q0 12 10-2Q20 8 27-10Z" fill="${g(c)}"/>` + shine(-9, -28, 10);
  const house = c => `<rect x="-34" y="-8" width="68" height="48" fill="${g(c)}"/><path d="M-44-6 0-42 44-6Z" fill="${g('iron')}"/><rect x="-9" y="12" width="18" height="28" rx="3" fill="${g('wood')}"/><rect x="-28" y="2" width="14" height="14" fill="#fff3a6"/><rect x="14" y="2" width="14" height="14" fill="#fff3a6"/>`;
  const cake = n => `<rect x="-38" y="-2" width="76" height="40" rx="8" fill="${g('choc')}"/><path d="M-38 6Q-28 20-19 8Q-9 22 0 8Q9 22 19 8Q28 20 38 6V-4Q38-12 30-12H-30Q-38-12-38-4Z" fill="${g('lid')}"/><path d="M0-12V-28" stroke="#1f93c4" stroke-width="6"/><path d="M0-44Q8-32 0-28Q-8-32 0-44Z" fill="${g('gold')}"/>` + (n ? text(0, 34, 21, n, '#fff') : '');
  const sock = c => `<path d="M-14-42H16V4Q20 12 36 16Q42 38 22 38H0Q-16 34-14 8Z" fill="${g(c)}" stroke="#241536" stroke-opacity=".3"/><path d="M-16-42H18V-28H-16Z" fill="#fff"/><path d="M-14-16H16M-14-4H16" stroke="#fff" stroke-opacity=".6" stroke-width="5"/>`;
  const lamp = on => `${on ? '<circle r="50" fill="url(#g-glow)"/>' : ''}<path d="M-14-32H14V-42H-14Z" fill="${g('iron')}"/><rect x="-28" y="-32" width="56" height="62" rx="20" fill="${on ? g('corn') : '#69708a'}" stroke="#242838" stroke-width="4"/><path d="M-10-28V28M10-28V28" stroke="#242838" stroke-opacity=".45" stroke-width="3"/><rect x="-20" y="30" width="40" height="9" rx="3" fill="${g('iron')}"/>${on ? `<path d="M0-12Q14 6 0 18Q-14 6 0-12Z" fill="#fff"/>` : ''}<path d="M-20-16V8" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
  const door = (n, open) => `<path d="M-40 48V-10Q-40-48 0-48Q40-48 40-10V48Z" fill="${g('iron')}"/>` + (open ? `<path d="M-31 48V-8Q-31-38 0-38Q31-38 31-8V48Z" fill="#ffe98c"/>${at(0, 14, .62, critters.frog)}<path d="M-14-6-8-16 0-8 8-16 14-6Z" fill="${g('gold')}" stroke="#a86a05"/>` : `<path d="M-31 48V-8Q-31-38 0-38Q31-38 31-8V48Z" fill="${g('wood')}"/><path d="M-10-34V48M10-34V48" stroke="#5a2f0f" stroke-width="2"/><circle cx="22" cy="14" r="4.5" fill="${g('gold')}"/>${text(0, 8, 34, n, '#fff')}`);
  const scaleItems = (items, x, y, key) => {
    const n = items.length, per = n > 5 ? Math.ceil(n / 2) : n, s = Math.min(.62, 1.7 / per);
    return items.map((it, i) => { const row = i / per | 0, inRow = Math.min(per, n - row * per), one = at(x + (i % per - (inRow - 1) / 2) * 92 * s, y - 42 * s - row * 84 * s, s, it); return key ? Art.piece(key + i, one) : one; }).join('');
  };
  // A balance: two lists of drawings and which way it tips. With live, App.paint swings it when the tilt changes.
  const balance = (l, r, tilt = 0, live) => {
    const d = tilt * 16, part = (key, at, inner) => live ? Art.piece(key, inner, `data-at="${at}"`) : inner;
    const pan = x => `<path d="M${x} 58L${x - 78} 158M${x} 58L${x + 78} 158" stroke="#8a6a1e" stroke-width="3"/><path d="M${x - 92} 158H${x + 92}Q${x + 80} 180 ${x + 40} 180H${x - 40}Q${x - 80} 180 ${x - 92} 158Z" fill="${g('gold')}" stroke="#a86a05"/>`;
    const side = (key, x, dy, items) => `<g transform="translate(0 ${dy})">${part(key, dy + ' 0', pan(x) + scaleItems(items, x, 158, live && key))}</g>`;
    return `<path d="M192 50H208L214 222H186Z" fill="${g('gold')}" stroke="#a86a05"/><path d="M140 238Q146 216 200 216Q254 216 260 238Z" fill="${g('gold')}" stroke="#a86a05"/><g transform="rotate(${tilt * 9.1} 200 52)">${part('beam', '0 ' + tilt * 9.1, '<path d="M100 52H300" stroke="#a86a05" stroke-width="14" stroke-linecap="round"/><path d="M100 51H300" stroke="#f9c22b" stroke-width="10" stroke-linecap="round"/>')}</g>${side('left', 100, -d, l)}${side('right', 300, d, r)}<circle cx="200" cy="52" r="12" fill="${g('red')}"/>`;
  };
  const pic = (inner, label, key) => svg(100, 100, at(50, 52, 1, inner), label).replace('<svg ', key ? `<svg data-k="${key}" ` : '<svg ');
  const line = (items, w = 110, h = 130, label = '') => svg(items.length * w, h, items.map((x, i) => at(w * (i + .5), h / 2 + 4, 1, x)).join(''), label);
  return { critters, kid, monster, fruit, ice, house, cake, sock, lamp, door, balance, pic, line, eye };
})());
