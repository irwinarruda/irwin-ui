export type Output = { path: string; text: string };

const Brick = '#B64D3F';
const White = '#FFFFFF';
const Slate = '#111418';
const Tones = ['dark', 'light', 'neutral'] as const;

type Tone = (typeof Tones)[number];
type Side = 'stem' | 'point' | 'bar' | 'diag' | 'tall' | 'arm' | 'open' | 'foot';
type Glyph = { d: string; width: number; left: Side; right: Side; dot?: boolean; drop?: number };
type Shape = { d: string; width: number; after: Partial<Record<Side, number>>; before: Partial<Record<Side, number>> };
type Colors = Record<Tone, { ink: string; fill: string }>;
type Word = { text: string; chevron: boolean; shape?: Shape; swap?: string; ink: string; fill: string; dots?: 'one' | 'two' | 'ink' };
type Box = [x: number, y: number, width: number, height: number];
type Drawing = { box: Box; label: string; body: string };

const Glyphs: Record<string, Glyph> = {
  a: { d: 'M93.53 -100H28.87L0 -50L28.87 0H93.53M93.53 -100V0', width: 93.53, left: 'point', right: 'stem' },
  b: { d: 'M0 -152V0H64.67L93.53 -50L64.67 -100H0', width: 93.53, left: 'stem', right: 'point' },
  c: { d: 'M93.53 -100H28.87L0 -50L28.87 0H93.53', width: 93.53, left: 'point', right: 'open' },
  d: { d: 'M93.53 -100H28.87L0 -50L28.87 0H93.53M93.53 -152V0', width: 93.53, left: 'point', right: 'stem' },
  f: { d: 'M30 0V-117.36L50 -152H80M0 -100H76', width: 80, left: 'bar', right: 'arm' },
  g: { d: 'M93.53 -100H28.87L0 -50L28.87 0H93.53M93.53 -100V17.36L73.53 52H20', width: 93.53, left: 'point', right: 'stem', drop: 52 },
  h: { d: 'M0 -152V0M0 -100H50L78.87 -50V0', width: 78.87, left: 'stem', right: 'stem' },
  i: { d: 'M0 0V-100', width: 0, left: 'stem', right: 'stem', dot: true },
  l: { d: 'M0 -152V-34.64L20 0H40', width: 40, left: 'tall', right: 'foot' },
  m: { d: 'M0 0V-100H94.87L123.74 -50V0M36 -94.8L61.87 -50V0', width: 123.74, left: 'stem', right: 'stem' },
  n: { d: 'M0 0V-100H50L78.87 -50V0', width: 78.87, left: 'stem', right: 'stem' },
  o: { d: 'M28.87 -100H78.87L107.74 -50L78.87 0H28.87L0 -50Z', width: 107.74, left: 'point', right: 'point' },
  p: { d: 'M0 52V-100H64.67L93.53 -50L64.67 0H0', width: 93.53, left: 'stem', right: 'point', drop: 52 },
  r: { d: 'M0 0V-65.36L20 -100H50', width: 50, left: 'stem', right: 'arm' },
  s: { d: 'M81 -100H14.43L0 -75L14.43 -50H69.57L84 -25L69.57 0H3', width: 84, left: 'point', right: 'point' },
  t: { d: 'M30 -140V-34.64L50 0H80M0 -100H76', width: 80, left: 'bar', right: 'open' },
  u: { d: 'M0 -100V-50L28.87 0H78.87V-100', width: 78.87, left: 'stem', right: 'stem' },
  v: { d: 'M0 -100L57.73 0L115.47 -100', width: 115.47, left: 'diag', right: 'diag' },
  w: { d: 'M0 -100L34 0L68 -100L102 0L136 -100', width: 136, left: 'diag', right: 'diag' },
};

const Gaps: Record<string, number> = {
  'stem>stem': 38,
  'stem>point': 34,
  'stem>bar': 32,
  'stem>diag': 36,
  'stem>tall': 46,
  'point>stem': 34,
  'point>point': 30,
  'point>bar': 30,
  'point>diag': 32,
  'point>tall': 42,
  'arm>stem': 34,
  'arm>point': 18,
  'arm>bar': 30,
  'arm>diag': 34,
  'arm>tall': 42,
  'open>stem': 34,
  'open>point': 30,
  'open>bar': 30,
  'open>diag': 32,
  'open>tall': 42,
  'diag>stem': 36,
  'diag>point': 28,
  'diag>bar': 30,
  'diag>diag': 30,
  'diag>tall': 44,
  'foot>stem': 34,
  'foot>point': 18,
  'foot>bar': 30,
  'foot>diag': 18,
  'foot>tall': 42,
};

const Lead: Partial<Record<Side, number>> = { stem: 84, point: 69, bar: 69, diag: 72, tall: 84 };
const LeadToShape = 48.82;
const WordSpace = 46;
const ChevronTip = 44.18;
const Chevron = 'M13 -104L44.18 -50L13 4';

const Hexagon: Shape = {
  d: 'M135.56 -55.2Q138.56 -50 135.56 -44.8L106.92 4.8Q103.92 10 97.92 10L40.64 10Q34.64 10 31.64 4.8L3 -44.8Q0 -50 3 -55.2L31.64 -104.8Q34.64 -110 40.64 -110L97.92 -110Q103.92 -110 106.92 -104.8Z',
  width: 138.56,
  after: { diag: 5.59, stem: 22, arm: 14, point: 18, open: 18 },
  before: { stem: 22, point: 18, bar: 18, diag: 14 },
};
const Block: Shape = {
  d: 'M16 -106H120A16 16 0 0 1 136 -90V-10A16 16 0 0 1 120 6H16A16 16 0 0 1 0 -10V-90A16 16 0 0 1 16 -106Z',
  width: 136,
  after: { arm: 25.76, stem: 28, point: 24, open: 24, diag: 14 },
  before: { stem: 28, point: 24, bar: 24, diag: 20 },
};
const Bubble: Shape = {
  d: 'M60 10H10.39A6 6 0 0 1 5.2 1L13.06 -12.63A60 60 0 1 1 60 10Z',
  width: 120,
  after: { point: 22, stem: 26, arm: 18, open: 22, diag: 10 },
  before: { bar: 24, stem: 28, point: 22, diag: 22 },
};
const Floret: Shape = {
  d: 'M37.23 -82.9A26.84 26.84 0 1 1 90.55 -82.9A26.84 26.84 0 1 1 107.03 -32.18A26.84 26.84 0 1 1 63.89 -0.84A26.84 26.84 0 1 1 20.75 -32.18A26.84 26.84 0 1 1 37.23 -82.9ZM83.34 -46.2A19.45 19.45 0 1 0 44.44 -46.2A19.45 19.45 0 1 0 83.34 -46.2Z',
  width: 127.74,
  after: { foot: 24, stem: 24, arm: 16, point: 20, open: 20, diag: 8 },
  before: { stem: 24, point: 20, bar: 20, diag: 18 },
};
const Leaf: Shape = {
  d: 'M26.49 4.91Q22.99 10.98 35.38 10.05A77.2 77.2 0 0 0 87.44 -109.4A6 6 0 0 0 82.89 -112.03A77.2 77.2 0 0 0 5.47 -7.22Q10.86 3.98 14.36 -2.09L49.91 -63.65A7 7 0 0 1 62.03 -56.65Z',
  width: 100.94,
  after: Floret.after,
  before: Floret.before,
};
const Parrot: Shape = {
  d: 'M43.6 9.2L11.1 -26.2A50 50 0 0 1 48 -110H64A56 56 0 0 1 76.6 -108.56Q80 -107.7 80 -104.2V-23.5Q80 -20.9 78.2 -18.9L52.4 9.2Q48 14 43.6 9.2ZM58 -62A12 12 0 1 0 34 -62A12 12 0 1 0 58 -62ZM88 -101Q88 -104.6 91.5 -102.78A56 56 0 0 1 120 -54V-35A4 4 0 0 1 113 -32Q104 -45 91 -46Q88 -46.2 88 -49Z',
  width: 120,
  after: Bubble.after,
  before: Bubble.before,
};

const Honey: Colors = {
  dark: { ink: '#F3E7CF', fill: '#F5A623' },
  light: { ink: '#33291A', fill: '#B8720A' },
  neutral: { ink: '#B8720A', fill: '#F5A623' },
};
const Clay: Colors = {
  dark: { ink: '#E6EAEF', fill: Brick },
  light: { ink: '#21272D', fill: Brick },
  neutral: { ink: '#7E848A', fill: Brick },
};
const Lilac: Colors = {
  dark: { ink: '#EDEBF3', fill: '#9F86F0' },
  light: { ink: '#22202B', fill: '#7A58CE' },
  neutral: { ink: '#7F7A8F', fill: '#7A58CE' },
};
const Foliage: Colors = {
  dark: { ink: '#E8EAE4', fill: '#57BF5A' },
  light: { ink: '#252721', fill: '#26942F' },
  neutral: { ink: '#7F8278', fill: '#26942F' },
};

function number(value: number) {
  return String(Number(value.toFixed(2)));
}

function file(path: string, { box, label, body }: Drawing): Output {
  const text = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.map(number).join(' ')}" role="img" aria-label="${label}">\n<title>${label}</title>\n${body}\n</svg>\n`;
  return { path, text };
}

function chevron(ink: string) {
  return `<path d="${Chevron}" fill="none" stroke="${ink}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function strokes(ink: string, paths: string[]) {
  const lines = paths.map((path) => `\n  ${path}`).join('');
  return `<g fill="none" stroke="${ink}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">${lines}\n</g>`;
}

function set(word: Word) {
  let x = word.chevron ? ChevronTip : 25;
  let previous: Side | 'chevron' | 'shape' | 'start' = word.chevron ? 'chevron' : 'start';
  const paths: string[] = [];
  const solids: string[] = [];
  let firstDot = true;
  let drop = 0;
  for (const char of word.text) {
    if (char === ' ') {
      x += WordSpace;
      continue;
    }
    if (char === (word.swap ?? 'o') && word.shape) {
      if (previous === 'chevron') x += LeadToShape;
      else if (previous !== 'start' && previous !== 'shape') x += word.shape.after[previous]!;
      solids.push(`<path transform="translate(${number(x)} 0)" d="${word.shape.d}" fill="${word.fill}"/>`);
      x += word.shape.width;
      previous = 'shape';
      continue;
    }
    const glyph = Glyphs[char]!;
    if (previous === 'chevron') x += Lead[glyph.left]!;
    else if (previous === 'shape') x += word.shape!.before[glyph.left]!;
    else if (previous !== 'start') x += Gaps[`${previous}>${glyph.left}`]!;
    paths.push(`<path transform="translate(${number(x)} 0)" d="${glyph.d}"/>`);
    if (glyph.dot) {
      const accent = word.dots !== 'ink' && (firstDot || word.dots === 'two');
      const fill = accent ? Brick : word.ink;
      solids.push(`<rect x="${number(x - 15)}" y="-153" width="30" height="30" rx="7" fill="${fill}"/>`);
      firstDot = false;
    }
    x += glyph.width;
    drop = Math.max(drop, glyph.drop ?? 0);
    previous = glyph.right;
  }
  const parts = [...(word.chevron ? [chevron(word.ink)] : []), ...(paths.length ? [strokes(word.ink, paths)] : []), ...solids];
  return { body: parts.join('\n'), parts, right: previous === 'shape' ? x : x + 10, drop };
}

function suffix(tone: Tone) {
  return tone === 'neutral' ? '' : `-${tone}`;
}

function tile(label: string, inner: string, radius = 112): Drawing {
  const corner = radius ? ` rx="${radius}"` : '';
  return { box: [0, 0, 512, 512], label, body: `<rect width="512" height="512"${corner} fill="${Slate}"/>\n${inner}` };
}

function product(label: string, text: string, shape: Shape, colors: Colors, swap = 'o') {
  const center = (ChevronTip + LeadToShape + shape.width) / 2;
  const logo = (tone: Tone): Drawing => {
    const { body, right, drop } = set({ text, chevron: true, shape, swap, dots: 'ink', ...colors[tone] });
    return { box: [-4, -166, right + 8, 187 + drop], label, body };
  };
  const mark = (tone: Tone): Drawing => {
    const { body } = set({ text: swap, chevron: true, shape, swap, ...colors[tone] });
    return { box: [center - 124, -174, 248, 248], label, body };
  };
  const onTile = (scale: number, ink: string, at = 256) => {
    const { parts } = set({ text: swap, chevron: true, shape, swap, ink, fill: colors.dark.fill });
    return `<g transform="translate(${at} ${at}) scale(${scale}) translate(${number(-center)} 50)">${parts.join('')}</g>`;
  };
  const icon = tile(label, onTile(1.8, White));
  const files = (folder: string) =>
    Tones.flatMap((tone) => [file(`${folder}/logo${suffix(tone)}.svg`, logo(tone)), file(`${folder}/mark${suffix(tone)}.svg`, mark(tone))]);
  const square = tile(label, onTile(1.8, White), 0);
  return { logo, mark, onTile, icon, square, files };
}

function theme(mark: ReturnType<typeof product>, folder: string): Output[] {
  return [...mark.files(folder), file(`${folder}/icon.svg`, mark.icon)];
}

function app(mark: ReturnType<typeof product>, folder: string): Output[] {
  return [...theme(mark, folder), file(`${folder}/icon-square.svg`, mark.square)];
}

const Favo = product('favo', 'favo', Hexagon, Honey);
const Barro = product('barro', 'barro', Block, Clay);
const Chatbot = product('The Chatbot', 'chatbot', Bubble, Clay);
const Lila = product('lila', 'lila', Floret, Lilac, 'a');
const Folha = product('folha', 'folha', Leaf, Foliage, 'a');
const Mapagaio = product('mapagaio', 'mapagaio', Parrot, Foliage);

const Irwin = {
  label: 'Irwin Arruda',
  wordmark(text: string, tone: Tone, dots: 'one' | 'two' = 'one'): Drawing {
    const { body, right } = set({ text, chevron: false, dots, ...Clay[tone] });
    return { box: [0, -170, right + 10, 190], label: text === 'irwin' ? 'irwin' : Irwin.label, body };
  },
  monogramI(tone: Tone): Drawing {
    const body = `<path d="M64 112V60" fill="none" stroke="${Clay[tone].ink}" stroke-width="20" stroke-linecap="round"/>\n<rect x="47" y="10" width="34" height="34" rx="8" fill="${Brick}"/>`;
    return { box: [0, 0, 128, 128], label: Irwin.label, body };
  },
  monogramIA(tone: Tone): Drawing {
    const { body, right } = set({ text: 'ia', chevron: false, ...Clay[tone] });
    const size = right + 15 + 60;
    return { box: [-30, -178, size, size], label: Irwin.label, body };
  },
  tileI(radius: number): Drawing {
    const inner = `<path d="M256 392V236" fill="none" stroke="${White}" stroke-width="64" stroke-linecap="round"/>\n<rect x="203" y="96" width="106" height="106" rx="24" fill="${Brick}"/>`;
    return tile(Irwin.label, inner, radius);
  },
  tileIA(radius: number): Drawing {
    const { body, right } = set({ text: 'ia', chevron: false, ink: White, fill: Brick });
    const center = (15 + right) / 2;
    return tile(Irwin.label, `<g transform="translate(256 262) scale(2.05) translate(${number(-center)} 64)">${body}</g>`, radius);
  },
};

function chatbot(): Output[] {
  const avatar: Drawing = {
    box: [0, 0, 1024, 1024],
    label: 'The Chatbot',
    body: `<rect width="1024" height="1024" fill="${Slate}"/>\n${Chatbot.onTile(2.3, Clay.dark.ink, 512)}`,
  };
  return [...app(Chatbot, 'brand/chatbot'), file('brand/chatbot/avatar.svg', avatar)];
}

function irwin(): Output[] {
  return [
    ...Tones.flatMap((tone) => [
      file(`brand/irwin/irwin${suffix(tone)}.svg`, Irwin.wordmark('irwin', tone)),
      file(`brand/irwin/irwin-duo${suffix(tone)}.svg`, Irwin.wordmark('irwin', tone, 'two')),
      file(`brand/irwin/irwin-arruda${suffix(tone)}.svg`, Irwin.wordmark('irwin arruda', tone)),
      file(`brand/irwin/irwin-arruda-duo${suffix(tone)}.svg`, Irwin.wordmark('irwin arruda', tone, 'two')),
      file(`brand/irwin/i${suffix(tone)}.svg`, Irwin.monogramI(tone)),
      file(`brand/irwin/ia${suffix(tone)}.svg`, Irwin.monogramIA(tone)),
    ]),
    file('brand/irwin/icon-i.svg', Irwin.tileI(112)),
    file('brand/irwin/icon-ia.svg', Irwin.tileIA(112)),
    file('brand/irwin/icon-ia-square.svg', Irwin.tileIA(0)),
  ];
}

const SheetScale = 80 / 187;

function place({ box, body }: Drawing, x: number, y: number, height: number) {
  const width = (box[2] * height) / box[3];
  return `<svg x="${number(x)}" y="${number(y)}" width="${number(width)}" height="${number(height)}" viewBox="${box.map(number).join(' ')}">${body}</svg>`;
}

function family(tone: 'dark' | 'light'): Output {
  const surface = tone === 'dark' ? Slate : '#F9FAFC';
  const edge = tone === 'dark' ? '#2C3136' : '#D2D6DB';
  const logos = [Favo.logo(tone), Barro.logo(tone), Lila.logo(tone), Folha.logo(tone), Chatbot.logo(tone), Mapagaio.logo(tone), Irwin.wordmark('irwin arruda', tone)];
  const marks = [Favo.mark(tone), Barro.mark(tone), Lila.mark(tone), Folha.mark(tone), Chatbot.mark(tone), Mapagaio.mark(tone), Irwin.monogramIA(tone)];
  const icons = [Favo.icon, Barro.icon, Lila.icon, Folha.icon, Chatbot.icon, Mapagaio.icon, Irwin.tileIA(112)];
  const top = 216;
  const framed = (icon: Drawing, x: number, y: number, size: number) =>
    `${place(icon, x, y, size)}<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${number(size * 0.22)}" fill="none" stroke="${edge}"/>`;
  const parts = [
    `<rect x="0.5" y="0.5" width="1567" height="803" rx="20" fill="${surface}" stroke="${edge}"/>`,
    ...logos.map((logo, row) => place(logo, 48, 36 + row * 104, logo.box[3] * SheetScale)),
    ...marks.map((mark, column) => place(mark, 660 + column * 124, top, 112)),
    ...icons.map((icon, column) => framed(icon, 668 + column * 124, top + 152, 96)),
    ...icons.map((icon, column) => framed(icon, 660 + column * 124, top + 276, 48)),
    ...icons.map((icon, column) => framed(icon, 660 + column * 124 + 56, top + 284, 32)),
    ...icons.map((icon, column) => framed(icon, 660 + column * 124 + 96, top + 292, 16)),
    ...marks.map((mark, column) => place(mark, 660 + column * 62, top + 356, 56)),
    ...marks.map((mark, column) => place(mark, 660 + marks.length * 62 + 20 + column * 40, top + 368, 32)),
  ];
  const label = 'The marks of Favo, Barro, Lila, Folha, The Chatbot, Mapagaio and Irwin Arruda, with their small marks and icons';
  return file(`assets/family-${tone}.svg`, { box: [0, 0, 1568, 804], label, body: parts.join('\n') });
}

export function brand(): Output[] {
  return [...theme(Favo, 'brand/favo'), ...theme(Barro, 'brand/barro'), ...theme(Lila, 'brand/lila'), ...theme(Folha, 'brand/folha'), ...chatbot(), ...app(Mapagaio, 'brand/mapagaio'), ...irwin(), family('dark'), family('light')];
}
