// Shared glossy drawings. Every function returns a string of SVG shapes.
window.Art = (() => {
  const G = {
    toffee: ['#ffe08a', '#f5a91f', '#c96f06'], choc: ['#a9683f', '#6e3a1c', '#43200d'],
    lid: ['#ff8fae', '#e02662', '#9d0f40'], wrap: ['#7fd6ee', '#1f93c4', '#0d5f8c'],
    gold: ['#fff3a6', '#f9c22b', '#c77f05'], goldDark: ['#f0b21f', '#cf8a08', '#a56300'],
    fox: ['#ffb066', '#f2761c', '#c24f08'], white: ['#ffffff', '#f4f4fa', '#cfd3e4'],
    red: ['#ff8a80', '#e5322d', '#9c1411'], blue: ['#85c6ff', '#2a7fe0', '#114a99'],
    green: ['#8fe39a', '#2fa84f', '#13692c'], corn: ['#fff08f', '#ffcf24', '#e09a00'],
    leaf: ['#a6e06a', '#4fa62f', '#2a6d18'], wood: ['#d99a5c', '#a9652e', '#6f3c15'],
    water: ['#6fd3f2', '#1f9ad6', '#0b5f9e'], potion: ['#ff9be0', '#e0359f', '#9a1470'],
    sky: ['#bfeaff', '#e2f6ff', '#fff6dc'], grass: ['#a8de62', '#62b13b', '#3b8427'],
    iron: ['#8b93ac', '#4a5068', '#242838'], skin: ['#ffdcb8', '#f5b98a', '#d98f5d'],
    owl: ['#b98be0', '#7a4bb5', '#4c2a80'], jeans: ['#7ea4f0', '#3b62c4', '#213d86']
  };
  let uid = 0;
  const g = n => `url(#g-${n})`;
  const defs = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
    Object.entries(G).map(([n, c]) => `<linearGradient id="g-${n}" x1="0" y1="0" x2=".25" y2="1">${
      c.map((v, i) => `<stop offset="${[0, .5, 1][i]}" stop-color="${v}"/>`).join('')}</linearGradient>`).join('')
  }<linearGradient id="g-shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>
  <linearGradient id="g-glass" x1="0" x2="1"><stop offset="0" stop-color="#d9f2ff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#a9d8f0" stop-opacity=".8"/></linearGradient>
  <radialGradient id="g-glow"><stop offset="0" stop-color="#fff6b0"/><stop offset="1" stop-color="#ffe14d" stop-opacity="0"/></radialGradient></defs></svg>`;

  const at = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
  // A piece that moves: App.paint slides it from wherever the same key was last drawn.
  const piece = (key, inner, more = '') => `<g data-k="${key}" ${more}>${inner}</g>`;
  const svg = (w, h, inner, label = '', cls = '') =>
    `<svg class="art ${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${cls === 'crop' ? `<clipPath id="crop${++uid}"><rect width="${w}" height="${h}" rx="${w * .035}"/></clipPath><g clip-path="url(#crop${uid})">${inner}</g>` : inner}</svg>`;
  const shadow = (x, y, rx, ry = rx * .16) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1b1440" opacity=".2"/>`;
  const text = (x, y, size, t, fill = '#2a1a4a', anchor = 'middle') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" fill="${fill}">${t}</text>`;

  // --- sweets: toffees are wrapped, chocolates are square, so shape tells them apart
  const toffee = `<path d="M-15 0-34-14Q-29 0-34 14ZM15 0 34-14Q29 0 34 14Z" fill="${g('gold')}" stroke="#b56a05" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="-21" y="-15" width="42" height="30" rx="13" fill="${g('toffee')}" stroke="#b56a05" stroke-width="1.5"/>
    <path d="M-6-14Q-11 0-6 14M7-14Q2 0 7 14" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none"/>
    <ellipse cx="-4" cy="-8" rx="12" ry="4" fill="#fff" opacity=".8"/>`;
  const choc = `<rect x="-19" y="-17" width="38" height="34" rx="9" fill="${g('choc')}" stroke="#34170a" stroke-width="1.5"/>
    <path d="M-11 6Q-5-8 0 3T11-3" stroke="#f3cfa6" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-4" cy="-11" rx="11" ry="3.5" fill="#fff" opacity=".6"/>`;
  const sweet = (kind, x = 0, y = 0, s = 1) => kind === 'mixed'
    ? at(x, y, s, at(-19, 0, .8, toffee) + at(19, 0, .8, choc)) : at(x, y, s, kind === 'toffee' ? toffee : choc);

  const NAMES = { toffee: 'Toffee', choc: 'Chocolate', mixed: 'Mixed' };
  // 200 x 250. contents null = the jar is covered, so nobody can peek.
  const jar = (contents, label, o = {}) => {
    const body = 'M34 58Q14 72 14 98V210Q14 238 42 238H158Q186 238 186 210V98Q186 72 166 58Z';
    let s = shadow(100, 240, 90, 9);
    if (contents) {
      s += `<path d="${body}" fill="#eaf8ff"/>`;
      [[48, 144], [83, 148], [118, 144], [152, 148], [60, 115], [100, 119], [140, 115], [80, 88], [122, 88]].forEach(([x, y], i) => {
        s += at(x, y, .82, `<g transform="rotate(${(i * 47) % 50 - 25})">${sweet(contents === 'mixed' ? (i % 2 ? 'choc' : 'toffee') : contents)}</g>`);
      });
      s += `<path d="${body}" fill="${g('glass')}" opacity=".4"/><path d="${body}" fill="none" stroke="#7fb9d6" stroke-width="4"/>`;
    } else {
      s += `<path d="${body}" fill="${g('wrap')}" stroke="#0b4f76" stroke-width="3"/>` + text(100, 144, 76, '?', '#fff');
    }
    s += `<path d="M30 92Q32 76 44 72Q38 110 38 148Q30 152 28 144Z" fill="url(#g-shine)"/><path d="M172 100Q178 130 174 152" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/>`;
    s += `<rect x="30" y="28" width="140" height="34" rx="11" fill="${g('lid')}" stroke="#7c0b32" stroke-width="2"/><rect x="40" y="33" width="106" height="8" rx="4" fill="#fff" opacity=".6"/>
      <circle cx="100" cy="18" r="13" fill="${g('lid')}" stroke="#7c0b32" stroke-width="2"/><ellipse cx="96" cy="12" rx="6" ry="3.5" fill="#fff" opacity=".75"/>`;
    if (label) {
      s += `<rect x="20" y="164" width="160" height="54" rx="10" fill="#fffdf4" stroke="${o.good ? '#1d8a45' : '#c9b98e'}" stroke-width="${o.good ? 5 : 2}"/>`;
      s += label === 'mixed' ? sweet('mixed', 62, 191, .72) + text(98, 199, 24, 'Mixed', undefined, 'start')
        : sweet(label, 47, 191, .68) + text(label === 'toffee' ? 78 : 69, 199, label === 'toffee' ? 24 : 21, NAMES[label], undefined, 'start');
      if (o.wrong) s += `<path d="M26 212 174 170" stroke="#e02626" stroke-width="7" stroke-linecap="round"/>`;
    }
    if (o.ring) s += `<rect x="4" y="2" width="192" height="244" rx="30" fill="none" stroke="#ffb400" stroke-width="7" stroke-dasharray="14 9"/>`;
    return s;
  };

  // --- river friends: origin is the middle of the feet
  const eye = (x, y, r = 4.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#241536"/><circle cx="${x - r * .3}" cy="${y - r * .4}" r="${r * .38}" fill="#fff"/>`;
  const fox = `<path d="M18-8Q52-6 46-46Q62-30 54-8Q44 8 18 2Z" fill="${g('fox')}"/><path d="M46-46Q62-34 56-18Q52-30 44-30Z" fill="#fff"/>
    <path d="M-24 0Q-28-46 0-50Q28-46 24 0Z" fill="${g('fox')}"/><path d="M-11 0Q-14-34 0-38Q14-34 11 0Z" fill="#fff6ea"/>
    <path d="M-30-72-30-106-8-90H8L30-106 30-72Q26-44 0-38Q-26-44-30-72Z" fill="${g('fox')}" stroke="#a94306" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M-25-82-25-96-14-88ZM25-82 25-96 14-88Z" fill="#5b2a12"/><path d="M-28-64Q-12-66 0-50Q12-66 28-64Q22-44 0-38Q-22-44-28-64Z" fill="#fff6ea"/>
    ${eye(-12, -70)}${eye(12, -70)}<ellipse cx="0" cy="-48" rx="5.5" ry="4" fill="#241536"/><ellipse cx="-12" cy="-84" rx="8" ry="3" fill="#fff" opacity=".5"/>`;
  const hen = `<path d="M-12-2V-16M10-2V-16M-18 0H-6M4 0H16" stroke="#ee8a00" stroke-width="5" stroke-linecap="round"/>
    <path d="M-14-84Q-18-98-6-94Q-2-106 6-95Q18-98 12-82Z" fill="${g('red')}"/>
    <path d="M-20-66Q-20-88 0-88Q20-88 20-64Q36-52 34-34Q30-8 0-8Q-32-8-34-34Q-42-52-46-62Q-28-58-20-66Z" fill="${g('white')}" stroke="#b9bdd2" stroke-width="1.5"/>
    <path d="M-22-38Q0-52 12-36Q4-16-12-18Q-24-22-22-38Z" fill="#dfe2f0"/>${eye(6, -70)}
    <path d="M18-70 35-63 18-57Z" fill="${g('corn')}" stroke="#d18700"/><path d="M18-57Q26-46 18-44Q12-48 18-57Z" fill="${g('red')}"/><ellipse cx="-4" cy="-80" rx="8" ry="3" fill="#fff"/>`;
  const corn = `<path d="M0-104Q24-92 22-46Q20-10 0-6Q-20-10-22-46Q-24-92 0-104Z" fill="${g('corn')}" stroke="#d18700" stroke-width="1.5"/>
    ${[-88, -76, -64, -52, -40].map((y, r) => [-12, -4, 4, 12].map(x => `<circle cx="${x * (r ? 1.15 : .8)}" cy="${y}" r="4.6" fill="#ffe36b" stroke="#e5a100" stroke-width="1"/>`).join('')).join('')}
    <path d="M0 0Q-36-8-30-62Q-10-44 0 0ZM0 0Q36-8 30-62Q10-44 0 0Z" fill="${g('leaf')}" stroke="#2a6d18" stroke-width="1.5"/><path d="M-24-46Q-18-20-4-6M24-46Q18-20 4-6" stroke="#d6f5a8" stroke-width="2.5" fill="none"/>`;
  const farmer = `<path d="M-16 0V-34H16V0H4V-20H-4V0Z" fill="${g('jeans')}"/><path d="M-20-30Q-22-66 0-66Q22-66 20-30Z" fill="${g('red')}"/><path d="M-12-30V-60M12-30V-60" stroke="#3b62c4" stroke-width="7"/><rect x="-16" y="-46" width="32" height="18" rx="4" fill="${g('jeans')}"/>
    <circle cx="0" cy="-82" r="20" fill="${g('skin')}"/>${eye(-7, -82, 3)}${eye(7, -82, 3)}<path d="M-7-73Q0-67 7-73" stroke="#8c4a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="-94" rx="33" ry="8" fill="${g('gold')}" stroke="#b97a0a"/><path d="M-18-95Q-16-118 0-118Q16-118 18-95Z" fill="${g('gold')}" stroke="#b97a0a"/><path d="M-18-98H18" stroke="#d62a50" stroke-width="5"/>`;
  const boat = `<path d="M-92-22H92Q82 26 50 28H-50Q-82 26-92-22Z" fill="${g('wood')}" stroke="#5a2f0f" stroke-width="3"/><path d="M-84-5H84" stroke="#5a2f0f" stroke-opacity=".45" stroke-width="3"/><path d="M-84-15H74" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`;
  const friends = { fox, hen, corn };

  // The owl: '' is curious (and blinks), 'yes' is delighted, 'oops' is puzzled.
  const OWL_EYES = {
    '': eye(-16, -81, 9) + eye(16, -81, 9) + `<g class="lids"><circle cx="-19" cy="-82" r="17" fill="#8a5cc4"/><circle cx="19" cy="-82" r="17" fill="#8a5cc4"/></g>`,
    yes: `<path d="M-28-79Q-19-94-10-79M10-79Q19-94 28-79" stroke="#241536" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    oops: eye(-13, -87, 8) + eye(25, -87, 8) + `<path d="M-34-104-8-108M8-114 33-104" stroke="#3a1c66" stroke-width="6" stroke-linecap="round"/>`
  };
  const owlFeels = mood => `${shadow(0, 2, 46)}<path d="M-46-50Q-50-112-34-122L-16-108H16L34-122Q50-112 46-50Q42 0 0 0Q-42 0-46-50Z" fill="${g('owl')}"/><path d="M-26-30Q-26-62 0-62Q26-62 26-30Q24-4 0-4Q-24-4-26-30Z" fill="#f1e2ff"/>
    <path d="M-12-42Q-7-34-2-42M2-42Q7-34 12-42M-7-28Q0-20 7-28" stroke="#a884cf" stroke-width="3" fill="none"/>
    <circle cx="-19" cy="-82" r="19" fill="#fff" stroke="#ffc928" stroke-width="5"/><circle cx="19" cy="-82" r="19" fill="#fff" stroke="#ffc928" stroke-width="5"/>${OWL_EYES[mood] || OWL_EYES['']}
    <path d="M-7-72H7L0-58Z" fill="${g('corn')}"/><path d="${mood === 'yes' ? 'M-42-46Q-74-62-66-100Q-44-86-38-62ZM42-46Q74-62 66-100Q44-86 38-62Z' : 'M-46-58Q-62-34-44-14Q-36-34-46-58ZM46-58Q62-34 44-14Q36-34 46-58Z'}" fill="#5b3395"/><path d="M-30-108Q-20-104-12-102" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>`;
  const owl = owlFeels('');

  // --- jugs. UNIT is the height of one litre; the bottom sits at y = 290.
  const UNIT = 46;
  const sink = (cap, level, unit = UNIT) => (cap - level) * unit + (level ? 0 : 12);
  const jug = (cap, level, unit = UNIT) => {
    const h = cap * unit, top = 290 - h, id = 'jug' + uid++;
    const body = `M30 ${top - 16}V268Q30 290 52 290H148Q170 290 170 268V${top - 16}Z`;
    const marks = Array.from({ length: cap }, (_, i) => `<path d="M144 ${290 - (i + 1) * unit}H168" stroke="#35506b" stroke-width="3"/>${text(134, 297 - (i + 1) * unit, 20, i + 1, '#1f3850')}`).join('');
    return `${shadow(100, 292, 84, 9)}<path d="M168 ${top + 14}Q210 ${top + 14} 206 ${top + 60}T168 ${top + 106}" fill="none" stroke="#9dd0e8" stroke-width="13"/><path d="${body}" fill="#f1fbff"/>
      <clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><g class="liquid" style="transform:translateY(${sink(cap, level, unit)}px)"><g data-k="liquid${cap}" data-at="${sink(cap, level, unit)} 0">
      <rect x="28" y="${top}" width="144" height="${h + 6}" fill="${g('potion')}"/><ellipse cx="100" cy="${top}" rx="70" ry="7" fill="#ffc4ec"/>
      <circle cx="62" cy="${top + 28}" r="5" fill="#fff" opacity=".5"/><circle cx="104" cy="${top + 18}" r="3.5" fill="#fff" opacity=".5"/><circle cx="84" cy="${top + 80}" r="6" fill="#fff" opacity=".35"/></g></g></g>
      ${marks}<path d="${body}" fill="url(#g-glass)" opacity=".28"/><path d="${body}" fill="none" stroke="#7fb9d6" stroke-width="4"/><ellipse cx="100" cy="${top - 16}" rx="70" ry="8" fill="#fff" fill-opacity=".6" stroke="#7fb9d6" stroke-width="4"/>
      <rect x="40" y="${top + 4}" width="11" height="${h - 30}" rx="5.5" fill="url(#g-shine)"/>`;
  };
  const cauldron = `${shadow(0, 4, 78)}<path d="M-50-6-58 8M50-6 58 8" stroke="#242838" stroke-width="11" stroke-linecap="round"/><path d="M-70-84Q-104 0 0 0Q104 0 70-84Z" fill="${g('iron')}"/><ellipse cx="0" cy="-84" rx="78" ry="17" fill="${g('iron')}"/><ellipse cx="0" cy="-86" rx="64" ry="11" fill="${g('potion')}"/>
    <circle cx="-20" cy="-96" r="10" fill="${g('potion')}"/><circle cx="14" cy="-104" r="14" fill="${g('potion')}"/><circle cx="34" cy="-128" r="8" fill="${g('potion')}"/><circle cx="9" cy="-109" r="4" fill="#fff" opacity=".8"/><path d="M-62-62Q-74-26-44-14" stroke="#fff" stroke-opacity=".45" stroke-width="9" stroke-linecap="round" fill="none"/>`;

  const coin = (n, r = 32) => `<circle cy="3" r="${r}" fill="#965800"/><circle r="${r}" fill="${g('gold')}" stroke="#b87505" stroke-width="2"/><circle r="${r * .76}" fill="${g('goldDark')}" opacity=".5"/><circle r="${r * .76}" fill="none" stroke="#fff3a6" stroke-width="2"/>
    ${text(0, r * .32, r * .95, n, '#4b2900')}<path d="M${-r * .7}${-r * .35}A${r * .8} ${r * .8} 0 0 1 ${r * .2} ${-r * .76}" stroke="#fff" stroke-width="${r * .15}" stroke-linecap="round" fill="none" opacity=".85"/>`;

  const gem = (x, y, s, c = 'blue') => at(x, y, s, `<path d="M-18-6-10-17H10L18-6 0 17Z" fill="${g(c)}" stroke="#fff" stroke-width="1.5"/><path d="M-10-17-5-6H5L10-17M-18-6H18M-5-6 0 17 5-6" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none"/>`);
  // 200 x 190
  const chest = (colour, open) => {
    const band = (x, y, h) => `<rect x="${x}" y="${y}" width="16" height="${h}" fill="${g('gold')}" stroke="#a86a05"/>`;
    let s = shadow(100, 182, 94, 10);
    if (open) s += `<circle cx="100" cy="78" r="98" fill="url(#g-glow)"/><path d="M22 92Q16 22 58 18H142Q184 22 178 92Z" fill="${g(colour)}"/><path d="M36 92Q32 36 62 32H138Q168 36 164 92Z" fill="#3a1c0c"/>${band(44, 18, 14)}${band(140, 18, 14)}
      ${[[50, 88, 18], [76, 78, 20], [104, 72, 22], [130, 80, 20], [152, 88, 17]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${g('gold')}" stroke="#b87505"/>`).join('')}${gem(88, 66, 1)}${gem(124, 70, .85, 'red')}`;
    else s += `<path d="M18 96Q14 36 58 34H142Q186 36 182 96Z" fill="${g(colour)}"/>${band(44, 35, 61)}${band(140, 35, 61)}<path d="M34 72Q36 48 58 44H136" stroke="#fff" stroke-opacity=".65" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    return s + `<path d="M18 94H182V166Q182 180 168 180H32Q18 180 18 166Z" fill="${g(colour)}"/>${band(44, 94, 86)}${band(140, 94, 86)}<rect x="14" y="88" width="172" height="13" rx="5" fill="${g('gold')}" stroke="#a86a05"/><rect x="82" y="84" width="36" height="42" rx="8" fill="${g('gold')}" stroke="#a86a05" stroke-width="2"/><circle cx="100" cy="102" r="6" fill="#3a1c0c"/><path d="M100 102V115" stroke="#3a1c0c" stroke-width="5"/><path d="M28 112H40M66 112H76" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round"/>`;
  };
  const star = (on = true) => `<svg viewBox="-24 -24 48 48" class="star" aria-hidden="true"><path d="M0-21 6.2-7.4 21-5.8 10 4.4 13 19 0 11.8-13 19-10 4.4-21-5.8-6.2-7.4Z" fill="${on ? g('gold') : '#fff'}" fill-opacity="${on ? 1 : .35}" stroke="${on ? '#b56a05' : '#6b4d00'}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  const tick = (x, y, good, s = 1) => at(x, y, s, `<circle r="18" fill="${good ? '#1d8a45' : '#d42323'}" stroke="#fff" stroke-width="3"/><path d="${good ? 'M-8 0-2 7 9-7' : 'M-7-7 7 7M7-7-7 7'}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  // The river scene's backdrop, shared by every crossing puzzle.
  const river = night => `<rect width="800" height="430" fill="${night ? '#1d2559' : g('sky')}"/>${night
    ? [[60, 40], [150, 130], [250, 50], [330, 120], [390, 28], [540, 120], [590, 44], [770, 140], [40, 170]].map(([x, y], i) => `<path class="twinkle" style="animation-delay:${i * -.7}s" d="M${x} ${y - 8}l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4Z" fill="#fff6c9"/>`).join('') + `<circle cx="690" cy="66" r="62" fill="url(#g-glow)" opacity=".35"/><path d="M706 32A36 36 0 1 0 724 84A30 30 0 1 1 706 32Z" fill="#fff6c9"/>`
    : `<circle cx="690" cy="66" r="62" fill="url(#g-glow)"/><circle cx="690" cy="66" r="32" fill="${g('corn')}"/>`}
    <path d="M90 92Q92 62 124 66Q140 38 170 58Q204 54 202 92ZM420 66Q422 44 444 48Q458 26 480 42Q506 42 504 66Z" fill="#fff" opacity="${night ? .25 : .9}"/>
    <path d="M0 250Q140 160 300 236T600 220T800 236V330H0Z" fill="#a9dcae"/><path d="M0 270Q200 220 400 262T800 254V330H0Z" fill="#83c97f"/>
    <rect y="292" width="800" height="138" fill="${g('water')}"/><path d="M250 400q20-10 40 0t40 0M420 312q16-8 32 0t32 0M460 408q18-9 36 0t36 0" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M0 282H190Q226 286 224 320Q240 380 206 430H0Z" fill="${g('wood')}"/><path d="M0 276H190Q230 280 226 312Q190 330 150 352Q80 366 0 360Z" fill="${g('grass')}"/>
    <path d="M800 282H610Q574 286 576 320Q560 380 594 430H800Z" fill="${g('wood')}"/><path d="M800 276H610Q570 280 574 312Q610 330 650 352Q720 366 800 360Z" fill="${g('grass')}"/>
    <g transform="translate(-16 0)"><path d="M712 276V216L752 172 792 216V276Z" fill="${g('red')}"/><path d="M698 226 752 164 806 226" stroke="#fff" stroke-width="9" fill="none" stroke-linejoin="round"/><rect x="738" y="234" width="28" height="42" fill="${night ? '#ffd95c' : '#6f1512'}"/></g>${night ? '<path d="M0 250Q140 160 300 236T600 220T800 236V430H0Z" fill="#141a4a" opacity=".42"/>' : ''}`;
  return { river, piece, owlFeels, g, at, svg, defs, shadow, text, sweet, jar, NAMES, friends, farmer, boat, owl, jug, sink, cauldron, coin, gem, chest, star, tick };
})();
