// The people of GORA. There are ten million bots, and a quarter of a million lives between them (the doubles, below). Each of the first ones has a name, a coat, a character, their hours of the day, Ambers and things of their own, and a life that
// goes on whether anybody looks or not. All ten million are on once a day, for about two hours: half a million of them at a time before dawn, one and a half million in the evening
// in New York, more on a Saturday, never more than two million, and all the time somebody comes and somebody goes. They are in the facility and the caves for a while, picking up what lies there, breaking rock, recycling, saving up ten of a kind for the
// Mutation Machine; with the Ambers from that they buy a pickaxe, a better one, something to wear, the way into the Stone Mines. In between they go round the
// Trading Plazas, a quarter of an hour in each, and those who own something worth 2,000 Ambers round the Pro Plazas. Nothing any of them has is made up for
// you: one of them found it, dug it out, bought it or mutated it one day, and it has been with whoever traded for it since.
// There is no server for this. Everybody works out the same life for himself, from the same moment on (life_now.js). So everything in here may use nothing but
// whole numbers and + - * /, which come out the same in every browser, and nothing from outside. What somebody has seen happen lies over it (life.js).
// Before any rule in here is changed, write down how things stand (tools: people_now.js), or everybody has other things from one moment to the next.
(function (V) {
  'use strict';
  const START = Date.UTC(2026, 11, 22, 14), STEP = 10, DAY = 86400, HOUR = 3600, SLOTS = 9, N = 249900, NAMED = 84000, FIRST = 8400, FULL = 199900, CAP = 14, MOST = 2300000, ROWS = 1560000, RING = 8640, HN = 3000, HP = 1100, PLACES = (HN + HP) * SLOTS, NORMAL = HN * SLOTS;
  const HALL = (V.TRADERS = 20); V.PROMIN = 2000; V.isPro = (r) => /^pro\d{1,5}$/.test(String(r || '')); V.nextHall = (r) => { const m = /^(plaza|pro)(\d+)$/.exec(r); return m && +m[2] < 99999 ? m[1] + (+m[2] + 1) : ''; };

  // ---------- the things: what traders give for one, how many the machine eats to mutate it, rare or not
  const KIND = ['screw', 'nut', 'valve', 'sheet', 'tank', 'plasma', 'lava', 'egg', 'trap', 'dyn', 'pick', 'pack', 'coal0', 'coal1', 'coal2', 'bron0', 'bron1', 'bron2', 'geode', 'fossil', 'ac', 'spick', 'silv0', 'silv1', 'silv2', 'petri', 'bpick'], KN = KIND.length, SORTS = KN * 6; // new ones only at the end
  const COST = [10, 15, 20, 25, 330, 870, 2300, 4, 24, 43, 68, 100, 10, 20, 50, 25, 60, 150, 1000, 2240, 4400, 340, 40, 120, 300, 5500, 1360], NEED = KIND.map((k) => ({ tank: 2, plasma: 1, lava: 1, ac: 1, geode: 3, fossil: 3, petri: 3 })[k] || 10), RARE = KIND.map((k) => ['tank', 'plasma', 'lava', 'ac', 'geode', 'fossil', 'petri'].includes(k)), WHERE = KIND.map((k) => (/^(coal|bron|geode|fossil)/.test(k) ? 1 : /^(silv|petri)/.test(k) ? 3 : ['egg', 'trap', 'dyn', 'pick', 'spick', 'bpick', 'pack'].includes(k) ? 2 : 0)); // where it comes from: 3 the Stone Mines
  // what comes out of the machine: colored, tiny, big. The same odds as for everybody (bank.js, mix)
  const C = 0.45, T = 0.80, OC = 0.45, OT = 0.35, OB = 0.20;
  // the sort of a thing: its kind, times six, plus 0 plain, 1 colored, 2 tiny, 3 big, 4 tiny and colored, 5 big and colored
  const GOOD = Uint8Array.from({ length: SORTS }, (_, i) => (RARE[Math.floor(i / 6)] || i % 6 ? 1 : 0)), KOF = Uint8Array.from({ length: SORTS }, (_, i) => Math.floor(i / 6));
  // what people reckon each sort is worth: what has to be fed to the machine for it, and how seldom one sees it (dealers.js has the exact way)
  const PRICE = new Int32Array(SORTS); KIND.forEach((_, k) => { const b = COST[k] * (RARE[k] ? 0.6 : 1), n = NEED[k], one = (o) => (b * (1 + n) * 1.25) / (3 * o), mix = n * b * 1.1, r1 = RARE[k] ? 3.4 : 1.35, r2 = RARE[k] ? 5 : 2, two = (o) => Math.min(one(o) + mix / OC, one(OC) + mix / o); [COST[k], one(OC) * r1, one(OT) * r1, one(OB) * r1, two(OT) * r2, two(OB) * r2].forEach((v, i) => { PRICE[k * 6 + i] = Math.floor(v); }); });

  // ---------- who they are. The first two hundred and forty have been there from the first day
  const OLD = 'MOSS BISCUIT TANGO PICKLE VINE NUGGET BRUNO PEPPER SOCKS TURBO WOBBLE GUMBO RASCAL MANGO COCONUT FIG TATER BEANS NOODLE SPROUT WAFFLE DUSTY CLOVER ACORN ROOK TOAST MUFFIN ZIGGY PEBBLE KIWI BANJO OOK CHIP HAZEL JUNO TWIG BRICK OTTO PIP GROVE RUSTY PENNY COPPER BASIL FERN GINGER HICKORY INKY JUMBO KETTLE LEMON MAPLE NUTMEG OATS PAPRIKA QUILL RADISH SAGE THISTLE UMBER VELVET WALNUT YAMS BOOTS CRICKET DOMINO FLINT GIZMO JINX KODIAK LUCKY MITTENS NACHO PRETZEL QUARTZ TRUFFLE VESPER WRENCH YODEL BUMBLE CACTUS DOODLE EMBER FIDDLE GRAVY HOBNAIL IVY JELLY KAZOO LENTIL MARBLE NIMBUS OLIVE PARSNIP RAFTER SALTY TINKER WICKER ZESTY '
    + 'ALMOND ANCHOR APRICOT ARROW ASPEN BADGER BAGEL BAMBOO BARLEY BEACON BEETLE BERRY BIRCH BLAZE BLINK BOLT BONGO BRAMBLE BREEZE BUBBLES BUCKET BUTTON CANDLE CARAMEL CEDAR CHILI CINDER CLOUD COBALT COBBLE COMET COOKIE CORAL CRUMBS DAISY DASH DIZZY DONUT DRIZZLE ELDER FALCON FENNEL FLICKER FROSTY FUDGE GADGET GECKO GHERKIN GLITCH GOOSE GRANITE GUAVA HAMMER HARBOR HERON HOOT ICICLE IGLOO JASPER JIGSAW JUNIPER KAYAK KERNEL LATTE LICHEN LOLLY LOTUS MAGNET MELON MILO MOCHI MONTY MUSTARD NEPTUNE NOVA ORBIT OTTER PANCAKE PEACH PEANUT PESTO PISTON POPCORN PUDDLE PUMPKIN QUINCE RADAR RAISIN RAVIOLI RIPPLE ROCKET RUMBLE SALSA SCOUT SESAME SHADOW SKIPPER SPARKY SPUD SQUID SUNNY TACO TEAPOT TOFFEE TOPAZ TRACTOR TUNDRA TWISTER VIOLET VOLT WASABI WHISKER WILLOW YETI YOYO ZEPHYR ZIGZAG PADDLE PIXEL PLUM POGO PUFFIN PUZZLE QUIVER RHUBARB SAFFRON SCOOTER SIZZLE SMUDGE SORBET SPRUCE STUMPY SUNDAE TADPOLE TEMPO TIMBER TULIP TURNIP';
  const MORE = 'ALPACA AMBER APPLE ATLAS AVOCADO AXOLOTL BADGE BANDIT BARON BASALT BATTERY BEAVER BISON BLIMP BLIZZARD BLOOP BOBCAT BONFIRE BOOMER BOTTLE BOULDER BRISKET BRONCO BUFFALO BULLDOG BUNKER BURGER CABOOSE CAMEL CANYON CARGO CARROT CASHEW CHEDDAR CHEETAH CHERRY CHESTNUT CHIPMUNK CIDER CITRUS COMPASS CONDOR COYOTE CRATER CRAYON CROUTON CUPCAKE CYCLONE DINGO DOLPHIN DRAGON DRUMMER DUCKY DUMPLING DYNAMO ECLIPSE EMERALD ENGINE FALAFEL FERRET FIREFLY FLAMINGO FOSSIL FOXTROT FREEZER FRITTER GALAXY GARLIC GIRAFFE GLACIER GLIMMER GOBLIN GOPHER GORILLA GRANOLA GUPPY HAMSTER HARPOON HAZELNUT HEDGEHOG HICCUP HOBBIT HOTDOG HURRICANE IGUANA JACKAL JALAPENO JAVELIN JAWBREAK JETPACK KANGAROO KETCHUP KNUCKLE KOALA LANTERN LASAGNA LEMUR LEOPARD LIZARD LLAMA LOBSTER MACARONI MAGMA MAMMOTH MANTIS MEATBALL METEOR MIDNIGHT MOLE MONGOOSE MONSOON MOOSE MOTOR MUSKRAT NARWHAL NEBULA NEEDLE NINJA NOMAD OCTOPUS OMELET ONION OPOSSUM ORCHID OSPREY OSTRICH OYSTER PANDA PANTHER PAPAYA PARROT PEGASUS PELICAN PENGUIN PHOENIX PICKAXE PIGEON PIRATE PISTACHIO PLASMA PLATYPUS POLAR PORCUPINE POTATO PRAWN PUFFER PYTHON RACCOON RAMEN RAPTOR RAVEN REPTILE RHINO ROBOT RODEO SAILOR SALAMI SANDWICH SCORPION SEAGULL SHRIMP SKUNK SLEDGE SLOTH SNICKER SNORKEL SPAGHETTI SPARROW SPHINX STAPLER STINGRAY SULTAN SUSHI TARANTULA TERMITE THUNDER TITAN TOASTER TOMATO TORNADO TORTOISE TOUCAN TRIDENT TROMBONE TUNA TURBINE TURTLE VIPER VOLCANO VULTURE WALRUS WARTHOG WEASEL WOLVERINE WOMBAT ZEBRA ZUCCHINI';
  const hash = (V.seedOf = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (h ^ (h >>> 16)) >>> 0; });
  // the third root, the same in every browser (Math.cbrt need not be)
  const cbrt = (v) => { let x = 1; for (let k = 0; k < 60; k++) x = (2 * x + v / (x * x)) / 3; return x; };
  // the next number between 0 and 1 out of a: [state]
  const dice = (a) => { a[0] = (a[0] + 0x6d2b79f5) | 0; let t = a[0]; t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // the names of all the others, the way people call themselves: a word, a word and a number, something in front of it or behind it. Twelve letters at most, none twice
  const NAMES = (V.FOLKNAMES = (() => {
    const L = OLD.split(' '), B = MORE.split(' '), used = new Set(L), W = B.concat(L.filter((w) => !['PICKLE', 'COCONUT', 'MELON', 'PEACH', 'BEANS', 'NUGGET', 'NUTMEG', 'HOBNAIL', 'WALNUT', 'PEANUT', 'ALMOND'].includes(w))), PRE = ['BIG', 'LIL', 'TINY', 'MR', 'DR', 'KING', 'OG', 'ITS', 'THE', 'REAL', 'JUST', 'NOT', 'SIR', 'PRO', 'EPIC', 'FAST', 'MEGA', 'COOL', 'IM', 'CAPT'], SUF = ['VR', 'GT', 'YT', 'APE', 'MONKE', 'KID', 'GUY', 'XD', 'TTV', 'BOT', 'HD', 'JR', '3000', 'PLAYZ', 'ZZ', 'O', 'Y', 'S'], a = [20261225], r = (n) => Math.floor(dice(a) * n), put = (n) => { if (n.length < 3 || n.length > 12 || used.has(n)) return false; used.add(n); L.push(n); return true; };
    for (const w of B) put(w); while (L.length < NAMED) { const w = W[r(W.length)], q = r(100); if (q < 40) put(w + String(r(10) < 3 ? 1 + r(9) : 10 + r(90))); else if (q < 52) put(w + String(100 + r(900))); else if (q < 74) put(PRE[r(PRE.length)] + w); else if (q < 94) put(w + SUF[r(SUF.length)]); else put(PRE[r(PRE.length)] + w + String(1 + r(99))); } return L;
  })());
  const COATS = [[3, 2, 1], [2, 1, 1], [5, 3, 2], [1, 1, 1], [7, 6, 5], [4, 3, 3], [6, 4, 1], [8, 8, 8], [7, 1, 1], [1, 3, 7], [8, 4, 1], [4, 1, 6], [8, 7, 1], [1, 5, 5], [7, 2, 4], [2, 5, 2], [0, 0, 0], [6, 6, 7], [3, 4, 1], [2, 2, 4]];
  // how many Ambers somebody like him had when the first day began
  const PURSE = [180, 340, 650, 1240, 2350, 4450], PURSEG = [2980, 4450, 6630, 9900, 14760, 22000], purse = (q, L) => { const i = Math.min(4, Math.floor(q * 5)), v = L[i] + (L[i + 1] - L[i]) * (q * 5 - i); return Math.floor(v / 10) * 10; };
  // one in six collects: he sells what is ordinary, keeps only what is rare or mutated and lives in the Pro Plazas. noon: the middle of his day, in seconds after
  // midnight in New York; day: how long he is online then. thrift: how well he saves; style: how much he cares for what he wears
  // The life itself only needs a few numbers of each, in long rows (P); all of somebody is put together when he is asked for
  const make = (i) => { if (i >= NAMED) return makeM(i); const name = NAMES[i], a = [hash(name + '*') | 0], r = () => dice(a), rich = i % 6 === 5, shop = r() < 0.34, w = { i, name, rich, shop, want: shop ? 7 + Math.floor(r() * 3) : 4 + Math.floor(r() * 4), code: COATS[Math.floor(r() * COATS.length)].map((v) => Math.max(0, Math.min(9, v + Math.floor(r() * 3) - 1))), s: 0.62 + r() * 0.12, taste: r(), greed: r() * 0.19 - 0.04, err: 0.02 + r() * 0.12, purse: purse(r(), rich ? PURSEG : PURSE), dig: r(), mix: r(), egg: r(), trap: r(), urge: 0.75 + r() * 0.6 }; r(); r(); w.thrift = r(); w.style = r(); w.lim = r(); const z = r(); w.noon = Math.floor((r() < 0.60 ? 17.6 + (z + r() + r() - 1.5) * 8 : z * 24) * HOUR); w.day = Math.floor((7 + 7 * r()) * HOUR); return w; };
  const SEEN_ = new Map(), who = (i) => { if (i >= N) return personM(i); let w = SEEN_.get(i); if (!w) { if (SEEN_.size > 6000) SEEN_.clear(); SEEN_.set(i, (w = make(i))); } return w; }, F = () => new Float64Array(N), P = { rich: new Uint8Array(N), want: new Uint8Array(N), dig: F(), mix: F(), urge: F(), thrift: F(), style: F(), lim: F(), noon: new Int32Array(N), day: new Int32Array(N) };
  const fill = () => { for (let i = 0; i < N; i++) { const w = i < NAMED ? make(i) : lifeM(i); P.rich[i] = w.rich ? 1 : 0; P.want[i] = w.want; P.dig[i] = w.dig; P.mix[i] = w.mix; P.urge[i] = w.urge; P.thrift[i] = w.thrift; P.style[i] = w.style; P.lim[i] = w.lim; P.noon[i] = w.noon; P.day[i] = w.day; } };
  let INDEX = null; const by = (name) => { if (!INDEX) { INDEX = new Map(); for (let i = 0; i < NAMED; i++) INDEX.set(NAMES[i], i); } const i = INDEX.get(name); return i === undefined ? Many.num(String(name)) : i; };

  // ---------- the doubles. There are ten million bots, and nobody can work out ten million lives. So each of the quarter of a million lives below is lived by forty
  // of them: the first one, and 39 doubles. A double has a name, a coat and a character of his own, Ambers of his own (more or fewer than the first one), his best
  // thing and about half of the others, each in a color and a size of its own and with its own number. Where he goes and what he does there he has from the first one.
  // They share the day: while that life is online it is one after the other's turn, for about two hours each, and every one of them comes every day (life.js).
  // Four thousand more have only just begun and have nothing yet
  const ALL = 10000000, COPIES = 40, D = COPIES - 1, HALF = 19, NEW = ALL - COPIES * N, MANY = ALL - NAMED, SHUF = 1234567, words = OLD.split(' ').concat(MORE.split(' ')).filter((w) => !['PICKLE', 'COCONUT', 'MELON', 'PEACH', 'BEANS', 'NUGGET', 'NUTMEG', 'HOBNAIL', 'WALNUT', 'PEANUT', 'ALMOND'].includes(w)), FRONT = 'LAZY HAPPY SLEEPY ANGRY CRAZY SUPER LORD WILD OLD RED BLUE PINK GOLD DARK LOUD SHY ICY SNEAKY MAD SAD GOOD SLOW EVIL WEIRD MOODY TIRED SILLY CURSED LOST ODD NEON DEEP LOW ZEN TOP BOSS CHILL QUIET BRAVE GRUMPY SPICY SWEET SOUR SHINY RICH BROKE'.split(' '), BACK = ['VR', 'GT', 'YT', 'XD', 'JR', 'HD'];
  // the ways they call themselves: a word and four digits, three digits or two and a word, a word, two digits and something behind it, something in front of a word and two or three digits
  const W8 = words.filter((w) => w.length <= 8), W9 = words.filter((w) => w.length <= 9), own = new Set(words), FW = []; for (const f of FRONT) for (const w of words) if (f.length + w.length <= 10 && !own.has(f + w)) FW.push(f + w); const F9 = FW.filter((w) => w.length <= 9);
  const KINDS = [[W9.length * 900, (x) => String(100 + Math.floor(x / W9.length)) + W9[x % W9.length]], [words.length * 90, (x) => String(10 + Math.floor(x / words.length)) + words[x % words.length]], [W8.length * 90 * BACK.length, (x) => { const w = x % W8.length, r = Math.floor(x / W8.length); return W8[w] + String(10 + (r % 90)) + BACK[Math.floor(r / 90)]; }], [FW.length * 90, (x) => FW[x % FW.length] + String(10 + Math.floor(x / FW.length))], [F9.length * 900, (x) => F9[x % F9.length] + String(100 + Math.floor(x / F9.length))]], LONG = MANY - KINDS.reduce((s, k) => s + k[0], 0); // the rest of them have four digits
  KINDS.push([LONG, (x) => { let n = 1000 + Math.floor(x / W8.length); if (n >= 1488) n++; if (n >= 3000) n++; return W8[x % W8.length] + n; }]);
  const inv = (() => { let a = SHUF, m = MANY, x0 = 0, x1 = 1; while (a > 1) { const q = Math.floor(a / m); [a, m] = [m, a % m]; [x0, x1] = [x1 - q * x0, x0]; } return x1 < 0 ? x1 + MANY : x1; })(), mulm = (a, b) => { let r = 0; for (let k = 0; k < 3; k++) { r = (r + a * (b % 1000)) % MANY; b = Math.floor(b / 1000); a = (a * 1000) % MANY; } return r; };
  const nameM = (j) => { let x = mulm(j, SHUF); for (const [n, f] of KINDS) { if (x < n) return f(x); x -= n; } return ''; }, AT8 = new Map(W8.map((w, i) => [w, i])), AT9 = new Map(W9.map((w, i) => [w, i])), ATW = new Map(words.map((w, i) => [w, i])), ATF = new Map(FW.map((w, i) => [w, i])), ATN = new Map(F9.map((w, i) => [w, i]));
  // his number, by his name; -1: nobody is called that
  const numM = (name) => {
    let x = -1, m; const S = [0]; for (const [n] of KINDS) S.push(S.at(-1) + n); if ((m = /^(\d{3})([A-Z]+)$/.exec(name)) && AT9.has(m[2])) x = +m[1] < 100 ? -1 : S[0] + (+m[1] - 100) * W9.length + AT9.get(m[2]); else if ((m = /^(\d{2})([A-Z]+)$/.exec(name)) && ATW.has(m[2])) x = +m[1] < 10 ? -1 : S[1] + (+m[1] - 10) * words.length + ATW.get(m[2]);
    else if ((m = /^([A-Z]+)(\d{2})([A-Z]{2})$/.exec(name)) && AT8.has(m[1]) && BACK.includes(m[3]) && +m[2] >= 10) x = S[2] + AT8.get(m[1]) + W8.length * (+m[2] - 10 + 90 * BACK.indexOf(m[3])); else if ((m = /^([A-Z]+)(\d{2})$/.exec(name)) && ATF.has(m[1]) && +m[2] >= 10) x = S[3] + (+m[2] - 10) * FW.length + ATF.get(m[1]); else if ((m = /^([A-Z]+)(\d{3})$/.exec(name)) && ATN.has(m[1]) && +m[2] >= 100) x = S[4] + (+m[2] - 100) * F9.length + ATN.get(m[1]);
    else if ((m = /^([A-Z]+)(\d{4})$/.exec(name)) && AT8.has(m[1]) && +m[2] >= 1000 && +m[2] !== 3000 && +m[2] !== 1488) { let n = +m[2]; if (n > 3000) n--; if (n > 1488) n--; const q = (n - 1000) * W8.length + AT8.get(m[1]); x = q < LONG ? S[5] + q : -1; } return x < 0 ? -1 : mulm(x, inv);
  };
  // the turn of a double: 0 to 39, four of them after each other in every row of a hall. c: which double he is, 0 the first one himself, 40 one of the new ones
  const sig = (i, c) => (c >= COPIES ? COPIES : (c + (i % COPIES) * 7) % COPIES), cop = (i, g) => (g >= COPIES ? COPIES : (((g - (i % COPIES) * 7) % COPIES) + COPIES) % COPIES), pOf = (i, g) => { const c = cop(i, g); return c === COPIES && i >= NEW ? -1 : c * N + i; };
  const FACT = (v) => 0.3 + (0.9 * (v + 0.5)) / D, BIG = 562949953421312, mix32 = (x) => { x = Math.imul(x ^ (x >>> 16), 73244475); x = Math.imul(x ^ (x >>> 16), 73244475); return (x ^ (x >>> 16)) >>> 0; };
  const Twin = {
    COPIES, NEW, D, HALF, SLICES: 4, MIRRORS: Math.floor(COPIES / 4), sig, cop, pOf,
    // how rich he is beside the first one. The 39 of them are spread evenly between a third and somewhat more than that
    v: (i, c) => ((c - 1) * 37 + (i % D) * 11) % D, fac: (i, c) => (c === 0 ? 1 : c >= COPIES ? 0.03 : FACT(Twin.v(i, c))), am: (am, i, c) => (c === 0 ? am : Math.floor(am * Twin.fac(i, c))),
    // how many of the doubles of somebody with so many Ambers have more than x
    over: (am, x) => { if (am <= 0) return 0; const v = Math.ceil((((x + 1) / am - 0.3) * D) / 0.9 - 0.5); return v <= 0 ? D : v >= D ? 0 : D - v; }, share: 1 + D * 0.75,
    // which of the things he has, besides the best one: every second. n: the number of the thing in the life of the first one
    keeps: (c, n) => (c * 53 + (n % D) * 29) % D < HALF, half: (n, i, c) => { const j = (c * 53 + (i % D)) % D; return j < HALF ? (n + 1) >> 1 : j < 2 * HALF ? n >> 1 : 0; }, // half of what somebody saves up: 19 times as much as he has, all of them together
    // the numbers of a double's things in everybody's books, and back again
    id: (n, c) => BIG + n * 128 + c, un: (id) => { if (!(id >= BIG && id < BIG * 2)) return null; const q = id - BIG, c = q % 128; return [(q - c) / 128, c]; },
    hue: (d, c) => (d ? 1 + (mix32(d ^ Math.imul(c, 2654435761)) % 2147483646) : 0), size: (z, n, c) => (!z ? 0 : z < 100 ? 30 + ((z - 30 + c * 7 + (n % 26)) % 26) : 180 + ((z - 180 + c * 11 + (n % 51)) % 51)),
    // the how manieth: what was there before the doubles came keeps its number, theirs come after that. k0: how many there were then
    num: (k, k0, c) => (k <= k0 ? (c ? k0 + (k - 1) * D + c : k) : k0 * COPIES + (k - k0 - 1) * COPIES + c + 1),
  };
  const Many = { name: (p) => nameM(p - NAMED), num: (n) => { const j = numM(n); return j < 0 ? -1 : NAMED + j; }, words, fronts: FW, backs: BACK, n: MANY };
  // what a double is like: his own coat and character, by his name; the hours and the calling of the first one
  const selfM = (name, rich) => { const a = [hash(name + '*') | 0], r = () => dice(a); return { code: COATS[Math.floor(r() * COATS.length)].map((v) => Math.max(0, Math.min(9, v + Math.floor(r() * 3) - 1))), s: 0.62 + r() * 0.12, taste: r(), greed: rich ? r() * 0.17 + 0.02 : r() * 0.19 - 0.04, err: 0.02 + r() * 0.16, egg: r(), trap: r(), style: r(), lim: r() }; };
  const personM = (p) => { const i = p % N, name = nameM(p - NAMED), f = who(i); return Object.assign(selfM(name, f.rich), { i: p, of: i, c: (p - i) / N, name, many: true, rich: f.rich, shop: f.shop, want: f.want, purse: f.purse, dig: f.dig, mix: f.mix, urge: f.urge, thrift: f.thrift, noon: f.noon, day: f.day }); };
  // the lives from eighty-four thousand on: their hours, what they are good at and what they are after is up to each of them
  const lifeM = (i) => { const a = [Math.imul(i + 1, 1640531527) | 0], r = () => dice(a), rich = i % 6 === 5, shop = r() < 0.34, w = { rich, shop, want: shop ? 7 + Math.floor(r() * 3) : 4 + Math.floor(r() * 4), purse: 0, dig: r(), mix: r(), urge: 0.75 + r() * 0.6, thrift: r(), style: r(), lim: r(), noon: 0, day: 0 }, z = r(); w.noon = Math.floor((r() < 0.60 ? 17.6 + (z + r() + r() - 1.5) * 8 : z * 24) * HOUR); w.day = Math.floor((7 + 7 * r()) * HOUR); w.purse = purse(r(), rich ? PURSEG : PURSE); return w; };
  function makeM(i) { const name = nameM(i - NAMED), w = lifeM(i); return Object.assign(selfM(name, w.rich), w, { i, name }); }
  fill();

  // ---------- what they do. Out of a hundred ordinary things somebody keeps to trade; what the collectors take up; the rare ones in both
  const PLAIN = [['screw', 20], ['nut', 17], ['valve', 13], ['sheet', 10], ['coal0', 4], ['coal1', 5], ['coal2', 3], ['bron0', 3], ['bron1', 4], ['bron2', 2], ['egg', 6], ['trap', 4], ['dyn', 4], ['pick', 2], ['spick', 1], ['pack', 2], ['silv0', 5], ['silv1', 8], ['silv2', 4], ['bpick', 0.35]], FINE = [['screw', 8], ['nut', 8], ['valve', 11], ['sheet', 10], ['coal1', 4], ['coal2', 6], ['bron1', 7], ['bron2', 7], ['trap', 7], ['dyn', 7], ['pick', 5], ['spick', 4], ['pack', 5], ['silv1', 9], ['silv2', 11], ['bpick', 2]], SEEN = [['tank', 35], ['plasma', 17], ['geode', 22], ['lava', 9], ['fossil', 8], ['ac', 3.6], ['petri', 7]], KEPT = [['tank', 38], ['plasma', 17], ['geode', 15], ['lava', 8.5], ['fossil', 6], ['ac', 3.4], ['petri', 6]];
  const table = (L) => { let n = 0; const o = L.map(([k, w]) => [KIND.indexOf(k), (n += w)]); return (r) => { const q = r * n; for (let i = 0; i < o.length; i++) if (q < o[i][1]) return o[i][0]; return o[0][0]; }; }, plainK = table(PLAIN), fineK = table(FINE), seenK = table(SEEN), keptK = table(KEPT), COAL = KIND.indexOf('coal2'), FOSSIL = KIND.indexOf('fossil');
  // how often things happen when somebody is there to see it: per hour in the facility, and how many trades he starts in a quarter of an hour in a hall.
  // What the bots do in front of you goes by the same numbers (folk.js). With nobody in their code they do a fifth less of everything
  const RATE = (V.LIFERATE = { use: 0.38, lose: 0.5, find: 0.038, save: 6.6, again: 0.88, loseG: 0.20, twice: 1.7, rare: 0.17, rare2: 0.17, take: 5, buy: 0.6, own: 0.26, deal: 1.5, dealG: 2.2 }), IDLE = (V.LIFEIDLE = 0.8);
  // ---------- Ambers. What he digs with (his own pickaxe is a thing like any other, only not for sale), what it brings him in an hour, what he saves up for.
  // The Stone Mines are worth nearly twice as much to him, and cost what a wooden pickaxe earns in four days
  const TOOLS = [KIND.indexOf('pick'), KIND.indexOf('spick'), KIND.indexOf('bpick')], TPRICE = [100, 500, 2000], EARN = [240, 420, 640, 900], ENTRY = 15000, WARE = 100, BEAST = [1500, 4000, 10000, 25000];
  // BEAST: the monsters for Be the Monster, Crawler, Hollow, Echo and Shear, as in rounds.js. Bots buy them like everybody else
  // what he likes to have put by. One lives from hand to mouth, the next one is rich: whatever lies over that goes, on monsters, on hats, into the Mutation Machine
  const NEST = new Int32Array(N); for (let i = 0; i < N; i++) { const q = P.thrift[i] * P.thrift[i] * P.thrift[i]; NEST[i] = Math.floor(P.rich[i] ? 4500 + 44000 * q : 300 + 16500 * q); }
  // Update 1 came out at this second: the better pickaxes, the Stone Mines and what is in there. FRESH: when the newest things to wear came
  const UPDATE1 = 271200, FRESH = 283500;
  // what there is to wear, in the order of looks.js, and what is only sold for a while: which one, what it costs, from when to when, in seconds since START
  const LOOKN = 43, LIMITED = [{ n: 39, price: 500, from: 19 * HOUR, till: 21 * DAY + 53999 }, { n: 43, price: 750, from: FRESH, till: 17 * DAY + 53999 }];


  class World {
    constructor() {
      const I = (n, v = 0) => new Int32Array(n).fill(v); this.t = 0; this.a = 20261222; this.N = [0, 0, 0, 0, 0]; this.on = 0; this.rev = 0; this.ser = 0;
      // everybody. st: 0 not here, 1 in the facility, 2 in a hall, 3 on his way to one; t0: since when; end: until when he stays today; nx: when something happens next; am: Ambers; ow, ox: what he has to wear, a bit for each;
      // ps: when he bought his way into the Stone Mines; hk, hn: what he saves up for the Mutation Machine and how many; nv: halls still to come; pl: his place there; mo: his monsters, a bit for each; lh: the hall he was in last; pd: which day it is for him; tl: his own pickaxe
      this.st = new Uint8Array(N); this.t0 = I(N); this.sa = I(N); this.end = I(N); this.nx = I(N); this.am = I(N); this.ow = new Uint32Array(N); this.ox = new Uint32Array(N); this.ps = I(N); this.hk = new Int8Array(N).fill(-1); this.hn = new Uint8Array(N); this.nv = new Uint8Array(N); this.pr = new Uint8Array(N); this.pl = I(N, -1); this.lh = I(N, -1); this.pd = I(N); this.tl = I(N, -1); this.mo = new Uint8Array(N); this.bc = new Uint8Array(N); this.bag = I(N * CAP, -1); this.ver = new Uint32Array(N);
      this.qh = I(RING, -1); this.ql = I(N, -1); this.pw = I(PLACES, -1); this.pf = I(PLACES); this.pa = new Uint32Array(PLACES); this.ni = this.np = 0; this.lw = I(2);
      // things: sort, color, size, found when and by whom, whose, number, its last trade. Trades: when, from, to, Ambers one way, the sorts, Ambers the other way, the one before
      this.tx = new Uint8Array(MOST); this.td = I(MOST); this.ts = new Uint8Array(MOST); this.tb = I(MOST); this.tf = new Uint32Array(MOST); this.to = new Uint32Array(MOST); this.tn = new Uint32Array(MOST); this.tk = I(MOST); this.K = I(SORTS); this.th = I(MOST, -1); this.fs = I(MOST); this.fn = MOST; for (let i = 0; i < MOST; i++) this.fs[i] = MOST - 1 - i;
      this.rt = I(ROWS); this.ra = new Uint32Array(ROWS); this.rb = new Uint32Array(ROWS); this.rg = I(ROWS); this.rs = new Uint16Array(ROWS); this.rh = I(ROWS); this.rn = I(ROWS, -1); this.rf = I(ROWS); this.rc = ROWS; for (let i = 0; i < ROWS; i++) this.rf[i] = ROWS - 1 - i;
      this.C = I(SORTS); this.M = new Float64Array(SORTS); this.L = I(64); this.wn = new Int32Array(LOOKN + 1); this.oid = new Map(); this.olds = new Map(); this.got = new Map(); this.buf = [];
    }
    r() { let t = (this.a = (this.a + 0x6d2b79f5) | 0); t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    int(n) { return Math.floor(this.r() * n); }

    // ---------- things come and go
    thing(i, k, t) { if (!this.fn) return -1; const e = this.fs[--this.fn]; this.tx[e] = k * 6; this.td[e] = 0; this.ts[e] = 0; this.tb[e] = t; this.tf[e] = i; this.to[e] = i; this.tn[e] = ++this.ser; this.tk[e] = ++this.K[k * 6]; this.th[e] = -1; this.ver[i]++; this.C[k * 6]++; if (RARE[k]) this.N[2]++; return e; }
    make(i, k, t) { if (this.bc[i] >= CAP) return -1; const e = this.thing(i, k, t); if (e >= 0) this.bag[i * CAP + this.bc[i]++] = e; return e; }
    // the last one takes its place
    out(i, j) { const b = i * CAP, e = this.bag[b + j], n = --this.bc[i]; this.bag[b + j] = this.bag[b + n]; this.bag[b + n] = -1; this.ver[i]++; return e; }
    kill(e) { let q = this.th[e]; while (q >= 0) { const n = this.rn[q]; this.rn[q] = -1; this.rf[this.rc++] = q; q = n; } this.th[e] = -1; this.C[this.tx[e]]--; if (this.oid.size && this.oid.has(this.tn[e])) { this.olds.delete(this.oid.get(this.tn[e])); this.oid.delete(this.tn[e]); } this.tn[e] = 0; this.fs[this.fn++] = e; }
    drop(i, j) { this.kill(this.out(i, j)); }
    // one turn of the Mutation Machine for this thing. What it had already may come up again, and then the ten are gone for nothing
    turn(e) { const z = this.r(), c = z < C, x = this.r(), y = this.r(), s = this.tx[e], m = s % 6; if (c ? m === 1 || m > 3 : m > 1) return false; this.ver[this.to[e]]++; this.C[s]--; if (c) this.td[e] = 1 + Math.floor(x * 2147483646); else this.ts[e] = z < T ? 30 + Math.floor(y * 26) : 180 + Math.floor(y * 51); const d = this.td[e] > 0, q = this.ts[e], n = d ? (q ? (q < 100 ? 4 : 5) : 1) : q < 100 ? 2 : 3; this.tx[e] = s - m + n; this.tk[e] = ++this.K[s - m + n]; this.C[s - m + n]++; this.N[1]++; return true; }
    // it is written down on both things: when, from whom, to whom, the Ambers that went with it, what came back for it (its sort and one, or 0) and the Ambers with that, and what sort it was itself
    line(e, t, from, to, ga, so, gb) {
      const most = GOOD[this.tx[e]] ? 3 : 1; let n = 0, q = this.th[e], last = -1, prev = -1; while (q >= 0) { n++; prev = last; last = q; q = this.rn[q]; } let r = -1; if (n >= most) { r = last; if (prev >= 0) this.rn[prev] = -1; else this.th[e] = -1; } else if (this.rc > (most > 1 ? 0 : ROWS / 4)) r = this.rf[--this.rc]; else return;
      this.rt[r] = t; this.ra[r] = from; this.rb[r] = to; this.rg[r] = ga; this.rs[r] = (so + 1) * 256 + this.tx[e]; this.rh[r] = gb; this.rn[r] = this.th[e]; this.th[e] = r;
    }
    give(i, j, w) { const e = this.out(i, j); this.to[e] = w; this.bag[w * CAP + this.bc[w]++] = e; this.ver[w]++; return e; }
    // thing j of i against thing k of w (or nothing), and the difference in Ambers
    trade(i, j, w, k, am, t) { const e = this.bag[i * CAP + j], y = k < 0 ? -1 : this.bag[w * CAP + k], pb = am > 0 ? am : 0, pa = am < 0 ? -am : 0, se = this.tx[e]; this.line(e, t, i, w, pa, y < 0 ? -1 : this.tx[y], pb); if (y >= 0) this.line(y, t, w, i, pb, se, pa); this.am[i] += am; this.am[w] -= am; if (y >= 0) { this.bag[i * CAP + j] = y; this.bag[w * CAP + k] = e; this.to[e] = w; this.to[y] = i; this.ver[i]++; this.ver[w]++; } else this.give(i, j, w); this.N[0]++; }

    // ---------- the days. When he comes and when he goes on that day (0: the Tuesday it all began), in seconds since START. On Friday, Saturday and Sunday people stay longer
    plan(i, d) { const q = [(Math.imul(i + 1, 40503) + Math.imul(d + 9, 1640531527)) | 0], m = d * DAY - 32400 + P.noon[i] + Math.floor((dice(q) - 0.5) * 5400), g = ((d % 7) + 7) % 7, h = Math.floor(P.day[i] * (0.340 + 0.130 * dice(q)) * (g === 4 || g === 5 ? 1.10 : g === 3 ? 1.06 : 1)); return [Math.floor((m - h) / STEP) * STEP, Math.floor((m + h) / STEP) * STEP]; }
    at(i, t) { t = Math.max(t, this.t + STEP); this.nx[i] = t; const b = (t / STEP) % RING; this.ql[i] = this.qh[b]; this.qh[b] = i; }
    // everybody is where he would be at this moment
    begin(t, from = 0) { this.t = t; for (let i = from; i < N; i++) { let d = Math.floor((t + 32400) / DAY) - 1; for (;; d++) { const [a, b] = this.plan(i, d); if (b <= t) continue; this.pd[i] = d; if (a > t) { this.st[i] = 0; this.at(i, a); } else if (this.on >= FULL) { this.st[i] = 0; this.at(i, t + 180 + this.int(43) * STEP); } else { this.st[i] = 1; this.on++; this.sa[i] = a; this.t0[i] = t - this.int(120) * STEP; this.end[i] = b; this.at(i, t + STEP + this.int(240) * STEP); } break; } } }
    // FULL is the most there can be at a time (two million, with the doubles): whoever comes then tries again in a few minutes, if his day is not over by then
    login(i, t) { if (this.on >= FULL) { const b = this.plan(i, this.pd[i])[1]; if (t + 1500 < b) return this.at(i, t + 180 + this.int(43) * STEP); let d = this.pd[i] + 1, p = this.plan(i, d); if (p[1] <= t + 1200) p = this.plan(i, ++d); this.pd[i] = d; return this.at(i, Math.max(t + 600, p[0])); } this.st[i] = 1; this.on++; this.note(i); this.t0[i] = t; this.end[i] = Math.max(t + 1200, this.plan(i, this.pd[i])[1]); this.sa[i] = Math.min(t, this.plan(i, this.pd[i])[0]); this.at(i, this.till(i, t)); }
    // who has come and who has gone just now, for whoever wants to show it (online.js): i, or -1 - i for one who has gone
    note(q) { const L = this.log || (this.log = []); L.push(q); if (L.length > 600) L.splice(0, 300); }
    logout(i, t) { this.st[i] = 0; this.on--; this.note(-1 - i); let d = this.pd[i] + 1, p = this.plan(i, d); if (p[1] <= t + 1200) p = this.plan(i, ++d); this.pd[i] = d; this.t0[i] = t; this.at(i, Math.max(t + 600, p[0])); }
    // so long he is in the facility before he does something else
    block() { return 3000 + this.int(361) * STEP; }
    // the next time something happens to him: after such a while, or when his day is over
    till(i, t) { return Math.min(t + this.block(), Math.max(t + STEP, this.end[i])); }
    // which quarter of his day it is, 0 to 3: whose turn (the doubles). Its beginning and its end
    slice(i, t = this.t) { const a = this.sa[i], b = this.end[i]; return t >= b ? 3 : Math.max(0, Math.min(3, Math.floor((4 * (t - a)) / Math.max(1, b - a)))); }
    turn4(i, q) { const a = this.sa[i], b = this.end[i], l = (b - a) / 4; return [a + l * q, q > 2 ? b + 600 : a + l * (q + 1)]; }

    // ---------- something happens to somebody
    ev(i, t) {
      const s = this.st[i]; if (s === 0) return this.login(i, t); if (s === 3) return this.enter(i, t);
      if (s === 1) { this.live(i, t); this.t0[i] = t; if (t >= this.end[i]) return this.logout(i, t); const rich = P.rich[i], pro = this.ticket(i) && (rich || this.r() < 0.25); if (this.r() < (rich ? 0.62 : 0.26 + 0.22 * P.urge[i])) { this.pr[i] = pro ? 1 : 0; this.nv[i] = pro ? 2 + this.int(4) : 1 + this.int(3); this.lh[i] = -1; return this.enter(i, t); } return this.at(i, this.till(i, t)); }
      this.deals(i, t); this.leave(i); if (t >= this.end[i]) return this.logout(i, t); if (this.nv[i] > 1 && (!this.pr[i] || this.ticket(i))) { this.nv[i]--; this.st[i] = 3; this.t0[i] = t; return this.at(i, t + (1 + this.int(4)) * STEP); } this.st[i] = 1; this.t0[i] = t; this.at(i, this.till(i, t));
    }
    // how many places are open: always a few more than there are people for. Whoever comes takes the first one that is free, so most halls are full. lw: up to there all of them are taken
    open(pro) { const n = pro ? this.np : this.ni; return Math.min(pro ? HP * SLOTS : NORMAL, (Math.floor((n * 1.011 + 3) / SLOTS) + 1) * SLOTS); }
    enter(i, t) {
      const pro = this.pr[i] ? 1 : 0, base = pro ? NORMAL : 0, n = pro ? PLACES - NORMAL : NORMAL; let s = -1, a = -1; for (let q = this.lw[pro]; q < n; q++) { if (this.pw[base + q] >= 0) continue; if (a < 0) a = q; if (Math.floor((base + q) / HALL) !== this.lh[i]) { s = base + q; break; } } this.lw[pro] = a < 0 ? n : base + a === s ? a + 1 : a; if (s < 0) { this.st[i] = 1; this.t0[i] = t; this.at(i, t + this.block()); return; }
      this.st[i] = 2; this.t0[i] = t; this.pw[s] = i; this.pf[s] = t; this.pl[i] = s; if (pro) this.np++; else this.ni++; this.rev++; this.pa[s] = 0; if (this.r() < 0.4) { let b = -1, v = pro ? 600 : 60; for (let j = 0; j < this.bc[i]; j++) { const e = this.bag[i * CAP + j], p = PRICE[this.tx[e]]; if (p > v) { v = p; b = e; } } if (b >= 0) this.pa[s] = this.tn[b]; } this.at(i, t + 600 + this.int(61) * STEP);
    }
    leave(i) { const s = this.pl[i]; this.pw[s] = -1; this.pa[s] = 0; this.pl[i] = -1; this.lh[i] = Math.floor(s / HALL); if (s >= NORMAL) this.np--; else this.ni--; this.rev++; const z = s >= NORMAL ? 1 : 0, q = z ? s - NORMAL : s; if (q < this.lw[z]) this.lw[z] = q; }

    // ---------- an hour or so in the facility, seen from its end
    live(i, t) { const gone = (t - this.t0[i]) / HOUR, f = Math.min(2, gone) * IDLE; if (P.rich[i]) this.collect(i, t, f); else this.play(i, t, f); this.money(i, t, f); }
    when(i, t) { return Math.max(0, t - Math.floor(this.r() * (t - this.t0[i]))); }
    // so and so many times on the average
    times(x) { const n = Math.floor(x); return n + (this.r() < x - n ? 1 : 0); }
    // what comes out of the Stone Mines only somebody has who may go in there. Everybody else has found something like it in the caves
    his(i, k) { if (WHERE[k] === 3 && !this.ps[i]) return RARE[k] ? FOSSIL : COAL; return this.t < UPDATE1 && (k === TOOLS[1] || k === TOOLS[2]) ? COAL : k; }
    play(i, t, f) {
      const R = RATE; for (let j = this.bc[i]; j-- > 0;) { const x = this.tx[this.bag[i * CAP + j]]; if (this.r() < (!GOOD[x] ? R.use : x % 6 > 3 ? R.lose * 0.3 : R.lose) * f) this.drop(i, j); }
      // now and then he keeps something rare instead of recycling it
      if (this.r() < R.find * f) this.make(i, this.his(i, seenK(this.r())), this.when(i, t));
      if (P.mix[i] > 0.55) this.mix(i, t, this.times(R.save * f), 0); while (this.bc[i] < P.want[i]) { let k = this.his(i, plainK(this.r())); if (WHERE[k] === 1 && this.r() > 0.35 + 1.3 * P.dig[i]) k = this.his(i, plainK(this.r())); if (this.make(i, k, this.when(i, t)) < 0) break; }
    }
    // ten of a kind and one more: over the roof beam and through the vent to the Mutation Machine. Whoever has something mutated once wants it mutated twice
    mix(i, t, n, all) {
      const b = i * CAP; for (; n > 0; n--) { if (this.hk[i] < 0) { let k = -1; if (this.r() < RATE.again) { let v = 0; for (let j = 0; j < this.bc[i]; j++) { const x = this.tx[this.bag[b + j]], m = x % 6; if (m > 0 && m < 4 && (all || !RARE[KOF[x]]) && PRICE[x] > v) { v = PRICE[x]; k = KOF[x]; } } } this.hk[i] = k >= 0 ? k : this.his(i, plainK(this.r())); }
        const k = this.hk[i], need = NEED[k]; if (this.hn[i] < need + 1) { this.hn[i]++; this.C[k * 6]++; this.K[k * 6]++; this.ver[i]++; } if (this.hn[i] < need) continue; let old = -1; for (let j = 0; j < this.bc[i]; j++) { const x = this.tx[this.bag[b + j]], m = x % 6; if (KOF[x] === k && m > 0 && m < 4) { old = this.bag[b + j]; break; } } if (old < 0 && (this.hn[i] <= need || this.bc[i] >= CAP)) continue;
        this.C[k * 6] -= this.hn[i]; this.hn[i] = 0; this.hk[i] = -1; this.ver[i]++; const e = old >= 0 ? old : this.make(i, k, this.when(i, t)); if (e >= 0) this.turn(e); }
    }
    collect(i, t, f) {
      const R = RATE, b = i * CAP, any = (g) => { let n = 0; for (let j = 0; j < this.bc[i]; j++) if (g(this.tx[this.bag[b + j]])) this.L[n++] = this.bag[b + j]; return n ? this.L[this.int(n)] : -1; }; for (let j = this.bc[i]; j-- > 0;) { const x = this.tx[this.bag[b + j]]; if (this.r() < R.loseG * f * (x % 6 > 3 ? 0.55 : 1)) this.drop(i, j); }
      for (let n = this.times(R.twice * f); n > 0; n--) { const e = any((x) => !RARE[KOF[x]] && x % 6 > 0 && x % 6 < 4); if (e >= 0 && this.am[i] > 400) { this.am[i] -= 20 + this.int(80); this.turn(e); } } if (this.r() < R.rare * f) { const e = any((x) => RARE[KOF[x]] && x % 6 === 0); if (e >= 0) this.turn(e); } if (this.r() < R.rare2 * f) { const e = any((x) => RARE[KOF[x]] && x % 6 > 0 && x % 6 < 4); if (e >= 0) this.turn(e); }
      for (let n = this.times(R.take * f); n > 0 && this.bc[i] < P.want[i]; n--) { if (this.r() < R.buy && this.shop(i, t)) continue; if (this.r() < R.own) this.make(i, this.his(i, keptK(this.r())), this.when(i, t)); else { const e = this.make(i, this.his(i, fineK(this.r())), this.when(i, t)); if (e >= 0) this.turn(e); } }
    }
    // somebody at the table in the lobby has something good and takes Ambers for it
    shop(i, t) { if (this.bc[i] >= CAP) return false; for (let n = 0; n < 12; n++) { const q = this.int(N); if (q === i || this.st[q] !== 1 || P.rich[q]) continue; let j = -1; for (let k = 0; k < this.bc[q]; k++) { const x = this.tx[this.bag[q * CAP + k]]; if (GOOD[x] && PRICE[x] > 90) { j = k; break; } } if (j < 0) continue; const c = Math.floor(PRICE[this.tx[this.bag[q * CAP + j]]] * (0.9 + 0.2 * this.r())); if (c > this.am[i]) continue; this.trade(q, j, i, -1, c, t); return true; } return false; }

    // ---------- Ambers: what he has made in that time, and what he does with it
    level(i) { const e = this.tl[i]; return e < 0 ? 0 : TOOLS.indexOf(KOF[this.tx[e]]) + 1; }
    money(i, t, f) {
      const rich = P.rich[i] === 1, dig = P.dig[i], thrift = P.thrift[i], l = this.level(i), pass = this.ps[i] > 0, up = t >= UPDATE1; this.am[i] += Math.floor((rich ? 400 + 1100 * dig : 60 + EARN[l] * (0.25 + dig) * (0.5 + 1.25 * thrift)) * (pass && l > 1 ? 1.85 : 1) * f * (0.6 + 0.8 * this.r())); let a = this.am[i];
      // a better pickaxe first, for whoever likes to dig: the old one goes into the recycler
      const digs = dig > 0.24, next = l < 3 && digs && (l < 1 || up) ? l : -1; if (next >= 0 && a >= TPRICE[next] + 40) { const e = this.thing(i, TOOLS[next], t); if (e >= 0) { if (this.tl[i] >= 0) { this.kill(this.tl[i]); a += Math.floor(TPRICE[l - 1] * 0.6); } this.tl[i] = e; a -= TPRICE[next]; } }
      // the way into the Stone Mines: a lot of Ambers, but then it goes twice as fast. Whoever saves for it buys nothing else on most days
      const mines = up && !pass && (rich || (digs && thrift > 0.16)); if (mines && a >= ENTRY + 150) { a -= ENTRY; this.ps[i] = t; this.N[3]++; } const tight = mines && this.level(i) > 1 && this.r() < thrift;
      // what is only there for a while, then the rest of what one can wear
      for (const q of LIMITED) if (t >= q.from && t < q.till && !this.has(i, q.n) && ((P.lim[i] * 7.31 + q.n * 0.377) % 1) < (rich ? 0.75 : 0.46) && a >= q.price + 60 && this.r() < 0.30) { a -= q.price; this.wear(i, q.n); }
      if (!tight && a >= WARE + 80 && this.r() < (0.10 + 0.75 * P.style[i]) * f) { const n = this.int(LOOKN - 1), k = n < 39 ? n : n + 1; if (!this.has(i, k) && (k < 40 || t >= FRESH)) { a -= WARE; this.wear(i, k); } }
      // eggs, dynamite, another box for the stash. Who has more than he needs buys what somebody else has found
      if (!tight) a -= Math.min(Math.max(0, a - 40), this.int(l > 1 ? 70 : 40)); this.am[i] = a; if (!rich && a > 3500 && !tight && this.bc[i] < CAP - 2 && this.r() < 0.5) this.shop(i, t); // now and then it is something big: a monster he does not have yet, or a lot of this and that. And what lies over his nest egg goes in any case
      const m = this.am[i] - (mines && !this.ps[i] ? Math.max(NEST[i], ENTRY + 200) : NEST[i]); if (!tight && this.r() < (m > 0 ? 0.24 : 0.05) * f) { let n = 0; for (let q = 0; q < 4; q++) if (!((this.mo[i] >>> q) & 1) && BEAST[q] + 60 <= this.am[i] && (q < 3 || up)) this.L[n++] = q; if (n) { const q = this.L[this.int(n)]; this.am[i] -= BEAST[q]; this.mo[i] |= 1 << q; return; } if (m <= 0) this.am[i] = Math.floor(this.am[i] * (0.15 + 0.45 * this.r())); }
      if (m > 0) { this.am[i] -= Math.floor(m * Math.min(0.9, (rich ? 0.4 : 1 - 0.7 * thrift) * f)); this.mix(i, t, Math.min(4, Math.floor(m / 2500)), 0); }
    }
    has(i, n) { return n < 32 ? ((this.ow[i] >>> n) & 1) === 1 : ((this.ox[i] >>> (n - 32)) & 1) === 1; }
    wear(i, n) { if (this.has(i, n)) return; if (n < 32) this.ow[i] = (this.ow[i] | (1 << n)) >>> 0; else this.ox[i] = (this.ox[i] | (1 << (n - 32))) >>> 0; this.wn[n]++; this.ver[i]++; }

    // ---------- in a hall: before he goes on he may have traded one of his things for something of about the same worth
    deals(i, t) { for (let n = this.times((this.pl[i] >= NORMAL ? RATE.dealG : RATE.deal) * IDLE); n > 0; n--) this.deal(i, t); }
    deal(i, t) {
      const s = this.pl[i], h = Math.floor(s / SLOTS) * SLOTS, pro = s >= NORMAL, n = this.bc[i], b = i * CAP; if (!n) return; for (let q = 0; q < 6; q++) {
        const w = this.pw[h + this.int(SLOTS)], j = this.int(n); if (w < 0 || w === i) continue; const x = this.tx[this.bag[b + j]]; if (pro && !GOOD[x]) continue; const v = PRICE[x], c = w * CAP; let y = -1, best = v * 0.6; for (let k = 0; k < this.bc[w]; k++) { const z = this.tx[this.bag[c + k]]; if (z === x || (pro && !GOOD[z])) continue; const d = PRICE[z] - v, o = d < 0 ? -d : d; if (o < best && (d > 0 ? this.am[i] >= d : this.am[w] >= -d)) { best = o; y = k; } }
        if (y < 0) { if (this.am[w] < v || n < 4 || this.bc[w] >= CAP || this.r() > 0.25) continue; this.trade(i, j, w, -1, v, t); return; } const am = Math.floor((v - PRICE[this.tx[this.bag[c + y]]]) * (0.9 + 0.2 * this.r())); if (am > this.am[w] || -am > this.am[i]) continue; this.trade(i, j, w, y, am, t); return; }
    }
    // may he go into a Pro Plaza?
    ticket(i) { if (this.bc[i] < 3) return false; for (let j = 0; j < this.bc[i]; j++) if (PRICE[this.tx[this.bag[i * CAP + j]]] >= V.PROMIN) return true; return false; }

    // ---------- on to that second. most: stop after so many steps, for a long way back
    go(to, most = 1e9) {
      const B = this.buf; while (this.t + STEP <= to && most-- > 0) { const t = (this.t += STEP), b = (t / STEP) % RING; let i = this.qh[b]; if (i >= 0) { this.qh[b] = -1; B.length = 0; while (i >= 0) { B.push(i); i = this.ql[i]; } if (B.length > 1) B.sort((x, y) => x - y); for (const k of B) { if (this.nx[k] > t) { const c = (this.nx[k] / STEP) % RING; this.ql[k] = this.qh[c]; this.qh[c] = k; } else this.ev(k, t); } }
        if (t % 3600 === 0) { const k = Math.max(1 / 72, 3600 / t), M = this.M, C = this.C; for (let i = 0; i < M.length; i++) M[i] += (C[i] - M[i]) * k; } } return this.t + STEP > to;
    }

    // ---------- the number of a thing, as it stands in everybody's books, and back again
    idOf(e) { const n = this.tn[e]; if (this.oid.size) { const o = this.oid.get(n); if (o) return o; } return this.num(n); }
    num(n) { let h = Math.imul(n ^ (n >>> 15), 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return 1 + (h >>> 8) * 16777216 + (Math.imul(n, 7654321) & 16777215); }
    // the how manieth thing was it? 0: none of theirs
    numOf(id) { const n = this.olds.get(id); if (n) return n; if (!(id > 0)) return 0; const lo = (id - 1) % 16777216, r = Math.imul(lo, 2137425) & 16777215; for (let q = r; q <= this.ser; q += 16777216) if (q && this.num(q) === id) return q; return 0; }
    // which thing has this number? -1: none that there is now. A thing keeps its place in the rows for as long as it exists, and no number comes back
    find(id) {
      const n = this.numOf(id); if (!n) return -1;
      const g = this.got.get(n); if (g !== undefined) return g >= 0 && this.tn[g] === n ? g : -1; const e = this.tn.indexOf(n); this.got.set(n, e); return e;
    }
    // many of them at once, in one go
    seek(ids) { const W = new Map(); for (const id of ids) { const n = this.numOf(id); if (n && !this.got.has(n)) W.set(n, -1); } if (W.size < 4) return; const T = this.tn; for (let e = 0; e < MOST; e++) { const n = T[e]; if (n && W.has(n)) W.set(n, e); } for (const [n, e] of W) this.got.set(n, e); }
    trades(e) { const o = []; for (let q = this.th[e]; q >= 0; q = this.rn[q]) o.push([this.rt[q], this.ra[q], this.rb[q], this.rg[q], (this.rs[q] >>> 8) - 1, this.rh[q], this.rs[q] & 255]); return o.reverse(); }

    // ---------- written down, and read again
    save() {
      let b = new ArrayBuffer(60000000), v = new DataView(b), p = 0; const room = (n) => { if (p + n > b.byteLength) { const c = new ArrayBuffer(b.byteLength * 2); new Uint8Array(c).set(new Uint8Array(b)); b = c; v = new DataView(b); } }, u8 = (x) => { v.setUint8(p, x); p += 1; }, u16 = (x) => { v.setUint16(p, x); p += 2; }, i32 = (x) => { v.setInt32(p, x); p += 4; }, f64 = (x) => { v.setFloat64(p, x); p += 8; };
      u8(7); i32(this.t); i32(this.a); i32(this.ser); i32(N); u16(SORTS); for (const x of this.K) i32(x); for (const x of this.N) f64(x); for (const x of this.M) v.setFloat32(p, x), (p += 4); i32(this.oid.size); for (const [n, id] of this.oid) { room(12); i32(n); f64(id); }
      const age = (x) => Math.max(0, Math.min(65535, Math.floor((this.t - x) / 60))), put = (e) => { room(120); const x = this.tx[e], m = x % 6; u8(x); if (m === 1 || m > 3) i32(this.td[e]); if (m > 1) u8(this.ts[e]); u16(age(this.tb[e])); i32(this.tf[e]); i32(this.tn[e]); i32(this.tk[e]); const L = GOOD[x] ? this.trades(e).slice(-2) : []; u8(L.length); for (const [t, a, c, ga, so, gb, sx] of L) { u16(age(t)); i32(a); i32(c); i32(ga); u8(so + 1); i32(gb); u8(sx); } };
      for (let i = 0; i < N; i++) { room(96); u8(this.st[i] | (this.pr[i] << 3)); i32(this.nx[i]); i32(this.t0[i]); i32(this.end[i]); i32(this.am[i]); i32(this.ow[i] | 0); u16(this.ox[i]); i32(this.ps[i]); u8(this.mo[i]); u8(this.hk[i] + 1); u8(this.hn[i]); u8(this.nv[i]); u16(this.pl[i] + 1); u16(this.lh[i] + 1); u16(this.pd[i] + 8); if (this.pl[i] >= 0) i32(this.pa[this.pl[i]] | 0); u8(this.bc[i] | (this.tl[i] >= 0 ? 128 : 0)); if (this.tl[i] >= 0) put(this.tl[i]); for (let j = 0; j < this.bc[i]; j++) put(this.bag[i * CAP + j]); }
      return new Uint8Array(b, 0, p).slice();
    }
    // 4: as the first 8,400 were written down, before all the others came (people_now.js)
    static read(a) {
      const v = new DataView(a.buffer, a.byteOffset, a.byteLength), w = new World(); let p = 0; const u8 = () => v.getUint8(p++), u16 = () => { p += 2; return v.getUint16(p - 2); }, i32 = () => { p += 4; return v.getInt32(p - 4); }, f64 = () => { p += 8; return v.getFloat64(p - 8); };
      const as = u8(), old = as === 4, one = old ? u16 : () => i32(); if (as !== 4 && as !== 7) throw new Error('life'); w.t = i32(); w.a = i32(); w.ser = i32() >>> 0; const n = one(); if (n !== (old ? FIRST : N) || u16() !== SORTS) throw new Error('life'); if (!old) for (let i = 0; i < SORTS; i++) w.K[i] = i32(); for (let i = 0; i < 5; i++) w.N[i] = f64(); for (let i = 0; i < SORTS; i++) { w.M[i] = v.getFloat32(p); p += 4; } for (let n = i32(); n > 0; n--) { const k = i32() >>> 0, id = f64(); w.oid.set(k, id); w.olds.set(id, k); }
      const get = (i) => { const e = w.fs[--w.fn], x = u8(), m = x % 6; w.tx[e] = x; w.td[e] = m === 1 || m > 3 ? i32() : 0; w.ts[e] = m > 1 ? u8() : 0; w.tb[e] = w.t - u16() * 60; w.tf[e] = one(); w.to[e] = i; w.tn[e] = i32() >>> 0; if (!old) w.tk[e] = i32(); w.th[e] = -1; w.C[x]++; for (let n = u8(); n > 0; n--) { const r = w.rf[--w.rc]; w.rt[r] = w.t - u16() * 60; w.ra[r] = one(); w.rb[r] = one(); w.rg[r] = i32(); const so = u8(); w.rh[r] = i32(); w.rs[r] = so * 256 + u8(); w.rn[r] = w.th[e]; w.th[e] = r; } return e; };
      for (let i = 0; i < n; i++) {
        const s = u8(); w.st[i] = s & 7; w.pr[i] = s >> 3; w.nx[i] = i32(); w.t0[i] = i32(); w.end[i] = i32(); w.am[i] = i32(); w.ow[i] = i32() >>> 0; w.ox[i] = u16(); w.ps[i] = i32(); w.mo[i] = u8(); w.hk[i] = u8() - 1; w.hn[i] = u8(); if (w.hk[i] >= 0) w.C[w.hk[i] * 6] += w.hn[i]; w.nv[i] = u8(); w.pl[i] = u16() - 1; w.lh[i] = u16() - 1; w.pd[i] = u16() - 8; let s2 = w.pl[i], ad = s2 >= 0 ? i32() >>> 0 : 0; const c = u8(); if (c & 128) w.tl[i] = get(i); w.bc[i] = c & 127; for (let j = 0; j < w.bc[i]; j++) w.bag[i * CAP + j] = get(i); for (let n = 0; n <= LOOKN; n++) if (w.has(i, n)) w.wn[n]++;
        // the Pro Plazas come after the others, and there were fewer of them
        if (old && s2 >= 240 * SLOTS) w.pl[i] = s2 = s2 - 240 * SLOTS + NORMAL; if (old) w.lh[i] = -1; if (w.st[i]) { w.on++; w.sa[i] = Math.min(w.t, w.plan(i, w.pd[i])[0]); } if (s2 >= 0) { w.pw[s2] = i; w.pf[s2] = w.t0[i]; w.pa[s2] = ad; if (s2 >= NORMAL) w.np++; else w.ni++; } const b = (w.nx[i] / STEP) % RING; w.ql[i] = w.qh[b]; w.qh[b] = i;
      }
      for (const z of [0, 1]) { let q = 0; const base = z ? NORMAL : 0, n = z ? PLACES - NORMAL : NORMAL; while (q < n && w.pw[base + q] >= 0) q++; w.lw[z] = q; } if (old) w.join(); return w;
    }

    // ---------- all the others come: the bots from 8,400 on. What somebody like that has is known from the first ones: Ambers, a pickaxe, monsters, access to the
    // Stone Mines and things to wear from one who saves as he does, things of the same sorts. Everybody works it out the same way, from the numbers in here alone
    join() {
      const D = [[], []], t = this.t; for (let i = 0; i < FIRST; i++) D[P.rich[i]].push(i); for (const L of D) L.sort((a, b) => P.thrift[a] - P.thrift[b] || a - b); this.begin(t, FIRST); const B = [[], []]; for (let i = 0; i < FIRST; i++) for (let j = 0; j < this.bc[i]; j++) B[P.rich[i]].push(this.tx[this.bag[i * CAP + j]]);
      for (let i = FIRST; i < N; i++) {
        const h = P.rich[i], L = D[h], n = L.length, q = L[Math.max(0, Math.min(n - 1, Math.floor(P.thrift[i] * n) + this.int(41) - 20))], u = L[this.int(n)], y = L[this.int(n)], mask = Math.floor(this.r() * 4294967296) >>> 0; this.am[i] = Math.floor(this.am[q] * (0.8 + 0.4 * this.r())); this.ps[i] = this.ps[q] ? Math.max(UPDATE1, Math.min(t, this.ps[q] + (this.int(121) - 60) * 60)) : 0; this.mo[i] = this.mo[q]; this.hk[i] = this.hk[u]; this.hn[i] = this.hn[u]; if (this.hk[i] >= 0) this.C[this.hk[i] * 6] += this.hn[i];
        this.ow[i] = ((this.ow[u] & mask) | (this.ow[y] & ~mask)) >>> 0; this.ox[i] = ((this.ox[u] & mask) | (this.ox[y] & ~mask)) >>> 0; for (let k = 0; k <= LOOKN; k++) if (this.has(i, k)) this.wn[k]++; if (P.dig[i] > 0.24) { const l = Math.max(1, this.level(q)); this.tl[i] = this.thing(i, TOOLS[l - 1], t - this.int(4000) * 60); }
        const c = Math.min(CAP - 1, Math.max(1, this.bc[u])); for (let j = 0; j < c; j++) { const x = B[h][this.int(B[h].length)], m = x % 6, e = this.make(i, KOF[x], t - this.int(4300) * 60); if (e < 0) break; if (m) { this.C[KOF[x] * 6]--; this.C[x]++; this.tx[e] = x; if (m === 1 || m > 3) this.td[e] = 1 + Math.floor(this.r() * 2147483646); if (m > 1) this.ts[e] = m === 2 || m === 4 ? 30 + this.int(26) : 180 + this.int(51); } }
      }
      // a few of them are in the plazas right now
      for (let i = FIRST; i < N; i++) if (this.st[i] === 1 && this.r() < 0.14) { const pro = this.ticket(i) && (P.rich[i] || this.r() < 0.25) ? 1 : 0; this.pr[i] = pro; this.nv[i] = 1 + this.int(3); this.lh[i] = -1; this.off(i); this.enter(i, t); }
      const k = N / FIRST; for (let x = 0; x < SORTS; x++) this.M[x] = this.C[x]; for (let x = 0; x < 3; x++) this.N[x] = Math.floor(this.N[x] * k); let m = 0; for (let i = 0; i < N; i++) if (this.ps[i]) m++; this.N[3] = m;
      // from here on every sort is counted. What there is already gets its numbers in the order in which it was found
      let a = 0; for (let e = 0; e < MOST; e++) if (this.tn[e]) a = Math.max(a, t - this.tb[e]); const S = 65536, h = new Int32Array(S + 1), of = (e) => S - 1 - Math.floor(((t - this.tb[e]) * (S - 1)) / Math.max(1, a)), L = []; for (let e = 0; e < MOST; e++) if (this.tn[e]) { L.push(e); h[of(e) + 1]++; } for (let i = 0; i < S; i++) h[i + 1] += h[i]; const o = new Int32Array(L.length); for (const e of L) o[h[of(e)]++] = e; this.K.fill(0); for (const e of o) this.tk[e] = ++this.K[this.tx[e]]; for (let x = 0; x < SORTS; x++) this.K[x] = Math.max(this.K[x], this.C[x]); // what they are saving up counts, too
    }
    // everything there is in one bundle, and what of it can be handed over instead of copied (life_worker.js)
    pack() { const o = {}, L = []; for (const k of Object.keys(this)) { const v = this[k]; if (k === 'got' || k === 'buf') continue; o[k] = v; if (v && v.buffer instanceof ArrayBuffer) L.push(v.buffer); } return [o, L]; }
    static unpack(o) { const w = Object.assign(Object.create(World.prototype), o); w.got = new Map(); w.buf = []; return w; }
    // out of the row he is waiting in
    off(i) { const b = (this.nx[i] / STEP) % RING; let q = this.qh[b], p = -1; while (q >= 0 && q !== i) { p = q; q = this.ql[q]; } if (q < 0) return; if (p < 0) this.qh[b] = this.ql[i]; else this.ql[p] = this.ql[i]; this.ql[i] = -1; }
  }
  Object.assign(World, { START, STEP, DAY, HOUR, SLOTS, N, CAP, HN, HP, NORMAL, PLACES, KIND, COST, NEED, RARE, WHERE, PRICE, GOOD, KOF, P, person: who, by, NAMES, ALL, Many, Twin, nameOf: (i) => (i >= NAMED ? Many.name(i) : NAMES[i]), NAMED, FULL, FIRST, ROWS, MOST, TOOLS, UPDATE1, FRESH, LIMITED, LOOKN, ENTRY, BEAST, NEST, hash, dice }); V.LifeWorld = World; void OB;
})(globalThis.V || (globalThis.V = {}));
