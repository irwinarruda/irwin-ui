# Brand

Seven marks, one family: Favo, Barro, Lila, Folha, The Chatbot, Mapagaio and Irwin Arruda. They share one lettering and one spacing table, and every file is generated from [`src/brand.ts`](src/brand.ts) into [`brand/`](brand), so a mark can be rebuilt, never redrawn.

<p align="center">
  <img src="assets/family-dark.svg#gh-dark-mode-only" alt="The marks of Favo, Barro, Lila, Folha, The Chatbot, Mapagaio and Irwin Arruda, with their small marks and icons" width="860">
  <img src="assets/family-light.svg#gh-light-mode-only" alt="The marks of Favo, Barro, Lila, Folha, The Chatbot, Mapagaio and Irwin Arruda, with their small marks and icons" width="860">
</p>

The marks identify Irwin Arruda and his projects. The MIT license of this repository covers the code and the documents, not the marks.

## The lettering

The marks are not set in a font. Each letter is drawn from straight strokes on one grid:

- **x-height 100 units, ascenders to 152.** Descenders mirror them, 52 below the baseline. Strokes are 20 units wide, with round ends and round joins.
- **Bowls are half hexagons.** The round parts of `a`, `b`, `c`, `d`, `g`, `o` and `p` turn at 60°, 28.87 units across and 50 up, so even round letters have corners. This is what [Chakra Petch](TYPE.md#why-chakra-petch) echoes.
- **The prompt chevron, `>`, leads product marks.** It is 26 units wide, a little heavier than the letters.
- **`p` is `b` hung from the x-height.** The bowl and the sides are `b`'s, and its stem runs down to 52 instead of up to 152. A logo with a descender is 239 units tall instead of 187, with the extra at the bottom. To line it up with another logo, match the scale, not the height.
- **`g` is `a` with a tail.** The stem runs down to the same 52, turns at 60° and ends in a bar, the way `t` and `l` end in a foot.
- **`o` is a hexagon a little wider than `b`:** 107.74 instead of 93.53. It holds the same white inside as `a`, `b` and `d`. At their width it held 18% less, because it has a point on both sides, and it looked small beside them.
- **`m` is two of `n`'s shoulders under one bar.** Each arch is 61.87 wide instead of 78.87, or the letter would be wider than `w`.
- **`s` is two half-height bowls,** one open to each side, turning at 60°. It is 84 wide: at 72 it looked squeezed between two `a`s.
- **`l` ends in a foot.** Its stem turns at 60° at the bottom into a short bar, like `t`'s foot, 40 units from the stem. Three plain stems in `lil` read as a fence; the foot tells `l` from `i`.

The drawn letters so far are `a b c d f g h i l m n o p r s t u v w`. A new word needs its missing letters drawn on the same grid and added to `Glyphs` in `brand.ts`. Folha is the only mark that sets `o` as a letter: in the others that have one, the shape takes its place. No mark sets `s` yet; it was drawn for a name that was not chosen.

## Spacing

Every mark is spaced by the same rule, so a new word comes out right without tuning. The gap between two letters depends on the shapes that face each other, because a pointed or open side leaves white space of its own. Each letter declares its two sides, and `brand.ts` looks the gap up. Gaps are measured between stroke centers, in units.

| Side    | What it looks like                  | Letters                                           |
| ------- | ----------------------------------- | ------------------------------------------------- |
| `stem`  | A straight vertical stroke          | Left of `b h i m n p r u`, right of `a d g h i m n u` |
| `point` | A bowl's corner, at mid height      | Left of `a c d g o s`, right of `b o p s`                     |
| `bar`   | The tip of a crossbar               | Left of `f t`                                     |
| `arm`   | A stroke at the top, empty below    | Right of `f r`                                    |
| `open`  | Arms at the top and the bottom      | Right of `c t`                                    |
| `diag`  | A diagonal stroke                   | Both sides of `v w`                               |
| `tall`  | A lone stroke up to the ascender    | Left of `l`                                       |
| `foot`  | A stroke at the bottom, empty above | Right of `l`                                      |

| Left letter ends in | Then `stem` | Then `point` | Then `bar` | Then `diag` | Then `tall` |
| ------------------- | ----------- | ------------ | ---------- | ----------- | ----------- |
| `stem`              | 38          | 34           | 32         | 36          | 46          |
| `point`             | 34          | 30           | 30         | 32          | 42          |
| `arm`               | 34          | 18           | 30         | 34          | 42          |
| `open`              | 34          | 30           | 30         | 32          | 42          |
| `diag`              | 36          | 28           | 30         | 30          | 44          |
| `foot`              | 34          | 18           | 30         | 18          | 42          |

- **Two straight strokes sit 38 apart.** Everything else is tighter, by how much white the shapes already leave.
- **A point tucks under an arm,** which is why `fa` is only 18.
- **A foot is an arm upside down,** so it takes an arm's gaps: a stem starts 34 after it, and a point tucks over it at 18. A diagonal leans over it too, because `v` is empty at its bottom left.
- **A lone ascender darkens its gap over its whole height,** so the `tall` side of `l` sits 8 further from anything than a `stem` would: 46 after a stem instead of 38. `b`, `d` and `h` keep `stem` sides, because their bowls and shoulders weigh against their ascender. In `lil` this puts `l` and `i` 74 apart and `i` and `l` 46, the rhythm Lila had when the flower dotted its `i`.
- **After the chevron,** a `stem` or a `tall` starts 84 from its tip, as `b` does in Barro, a `point` or a `bar` 69, and a `diag` 72. In a mark, the shape starts 48.82 from the tip.
- **Around a shape,** each shape lists its own gaps in `brand.ts`: the hexagon tucks into `v` at 5.59, the block sits 25.76 after `r`, the bubble sits 22 after `b` and 24 before `t`, and the flower sits 24 after `l`'s foot, so it keeps the air of the letters before it. The notches between the flower's petals leave more white than the bubble's full circle and less than the hexagon's corners, so its gaps fall between theirs: 24 from a stem on either side, 20 from a point. Mapagaio's parrot has a round head like the bubble's, so it takes the bubble's gaps: 26 after `i`. Folha's leaf leaves white at two corners, as the flower does between its petals, so it takes the flower's gaps: 24 after `h`.
- **A space between words is 46,** on top of the letter gap.

Favo's logo was set by hand and is the reference: the table reproduces it exactly, and Barro, Lila, Folha, The Chatbot, Mapagaio and Irwin Arruda follow it.

## Two families of marks

**Products** are the chevron, the name, and a last `o` replaced by a solid shape that says what the product is. Lila and Folha end in `a`, so there the shape replaces that `a`. A product's `i` keeps an ink dot, so the shape stays the only color in the mark:

| Product     | The shape                                    | Where                             |
| ----------- | -------------------------------------------- | --------------------------------- |
| Favo        | A honeycomb cell                             | [`brand/favo/`](brand/favo)       |
| Barro       | A brick block                                | [`brand/barro/`](brand/barro)     |
| Lila        | A lilac flower: five fused petals and a hole | [`brand/lila/`](brand/lila)       |
| Folha       | A leaf with an open rib                      | [`brand/folha/`](brand/folha)     |
| The Chatbot | A round speech bubble with a 60° tail        | [`brand/chatbot/`](brand/chatbot) |
| Mapagaio    | A map pin that is a parrot's head            | [`brand/mapagaio/`](brand/mapagaio) |

Each shape is as tall as a letter with its stroke, 120 units. The block is 112, because a rectangle looks bigger than a round shape of the same height. The flower is 125.6 from petal tip to petal, because the notches between its five petals leave white that a circle would fill. It is five equal circles around a center, 0.6 of the flower's radius out and 0.4 of it wide, fused into one outline with a hole 0.29 of the radius: the proportions of the Unicode florette `✿`, drawn as our own shape. The leaf is 122.4 tall and 100.4 wide. The bubble stays a full circle so it still reads as an `o`, and its tail is cut at 60° like the letters. The parrot is 121.6 tall and 120 wide: a round head whose two straight sides meet at the pin's tip, an eye 24 wide where a pin has its hole, and a beak that carries on the curve of the head after a cut 8 wide.

**Irwin Arruda**, the personal mark, has no chevron. Its dots are squares, and they carry the brick. It comes in two variants:

- **One dot,** the default: the dot of the first `i` is brick and the second is ink, so the mark has a single brick, its signature.
- **Two dots,** the `-duo` files: every dot is a brick. It was tried in the masthead of irwinarruda.com and set aside: one brick reads as a signature, and two read as decoration. The files stay for a place that wants them.

## Color

- **A mark has one color, its home theme's.** A product takes the color of the theme it was made with, and keeps it: The Chatbot and Irwin Arruda are Barro's brick, and Mapagaio is Folha's leaf green. Favo's cell is honey: `#F5A623`, and `#B8720A` on light backgrounds. Lila's flower is lilac: `#9F86F0` on dark backgrounds, and `#7A58CE` on light and unknown ones. Folha's leaf and Mapagaio's parrot are leaf green: `#57BF5A` on dark backgrounds, and `#26942F` on light and unknown ones. Every other mark uses the brick, `#B64D3F`, in both modes. It fills the shape or the dots.
- **The two greens, honeys or lilacs of a mark have to read as one color.** Keep their OKLCH lightness close: 0.13 apart in Lila and Folha, 0.17 in Favo. Folha got here in steps: a dark green on light backgrounds, `#3A7411`, was 0.25 from the other one and looked like a different brand, and a muted pair lost the color. The light one can go as far as Favo's 3.69:1 on a light background.
- **The rest is ink.** A `-dark` file has light ink for dark backgrounds, a `-light` file has dark ink, and a file with no suffix has a mid tone for a background that is unknown. The brick marks use `#E6EAEF`, `#21272D` and `#7E848A`; Favo uses `#F3E7CF`, `#33291A` and its dark honey; Lila uses `#EDEBF3`, `#22202B` and `#7F7A8F`; Folha and Mapagaio use `#E8EAE4`, `#252721` and `#7F8278`.
- **A mark never follows the theme.** A product that switches from Barro to Favo keeps its logo as it is: the brick in The Chatbot's bubble and in Irwin Arruda's dots stays brick.
- **Icons are slate tiles:** `#111418` with white ink and the family's color for dark backgrounds: the brick, Favo's honey, Lila's lilac or the leaf green of Folha and Mapagaio. Every product icon draws its chevron at the same size, so the tiles line up in a list. A brick-filled tile was tried for The Chatbot and rejected: in a browser tab it read as a red blob, and a dark tile matches the `ia` icon beside it.
- **Mark colors are constants in `brand.ts`,** not read from a theme's palette, so tuning a theme never recolors a logo by accident.

## Favo, Barro, Lila and Folha

The four themes have the same seven files each, in [`brand/favo/`](brand/favo), [`brand/barro/`](brand/barro), [`brand/lila/`](brand/lila) and [`brand/folha/`](brand/folha).

| File                                          | What it is                                                  | Used in                                                         |
| --------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------- |
| `logo.svg`, `logo-dark.svg`, `logo-light.svg` | The wordmark: `>favo`, `>barro`, `>lil` and the flower, or `>folh` and the leaf | The README of the theme, and of favo-cli for Favo               |
| `mark.svg`, `mark-dark.svg`, `mark-light.svg` | The chevron and the shape                                   | `mark.svg`, rendered at 512 px, is the theme's icon in VS Code |
| `icon.svg`                                    | The mark on a rounded slate tile                            | The project icon in T3 Code, through the theme's `t3.json`      |

Lila's mark reads as a word that ends in a flower. Five petals with a small hole keep it from reading as an `o`, which a four-lobed floret or a ring of petals did.

Folha is Portuguese for a leaf. It has no last `o`, so the leaf takes the place of the last `a`, as Lila's flower does, and its own `o` stays a letter. The leaf is two arcs that meet at a rounded tip, leaning at 30° on the letters' grid, with the rib cut open from the base. The rib is 14 units wide so that it survives at 16 px, and its two ends are rounded like the letters. Folha was chosen over Ramo, a sprig with a big leaf and a small one, and Musgo, a stem of moss.

## Irwin Arruda

| File                                                                  | What it is                        | Used in                                       |
| --------------------------------------------------------------------- | --------------------------------- | --------------------------------------------- |
| `irwin-arruda.svg`, `irwin-arruda-dark.svg`, `irwin-arruda-light.svg` | The wordmark, with one brick dot  | The masthead of irwinarruda.com, 22 px tall on desktop and 20 on phones, and its README |
| `irwin-arruda-duo.svg`, `irwin-arruda-duo-dark.svg`, `irwin-arruda-duo-light.svg` | The wordmark, with two brick dots | Nothing, kept as an alternative               |
| `irwin.svg`, `irwin-dark.svg`, `irwin-light.svg`, and the same three with `-duo` | The short form, `irwin` | Nothing yet. It hides the `a` the favicon needs |
| `ia.svg`, `ia-dark.svg`, `ia-light.svg`                               | The `ia` monogram                 | Nothing yet                                   |
| `i.svg`, `i-dark.svg`, `i-light.svg`                                  | The `i` monogram                  | Nothing yet                                   |
| `icon-ia.svg`, `icon-ia.ico`, `icon-ia-512.png`                       | `ia` on a rounded slate tile      | The favicon and the social image              |
| `icon-ia-square.svg`, `icon-ia-180.png`                               | The same tile, square             | The iPhone and iPad home screen               |
| `icon-i.svg`, `icon-i.ico`, `icon-i-180.png`, `icon-i-512.png`        | `i` on a slate tile               | Nothing yet                                   |

## The Chatbot

| File                                          | What it is                                      | Used in                                         |
| --------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `logo.svg`, `logo-dark.svg`, `logo-light.svg` | The `>chatbot` wordmark                         | The app's title bar and its README              |
| `mark.svg`, `mark-dark.svg`, `mark-light.svg` | The `>o` mark                                   | Places that set the mark on their own background |
| `icon.svg`, `favicon.ico`, `icon-512.png`     | `>o` on a rounded slate tile                    | The favicon and app icon                        |
| `icon-square.svg`, `apple-touch-icon.png`     | The same tile, square                           | The iPhone and iPad home screen                 |
| `avatar.svg`, `avatar-{1024,640,512,256,120}.png` | `>o` on a full slate square                 | WhatsApp (640), Google sign-in (120) and other profile pictures |

## Mapagaio

Mapagaio is a geography game: players watch a video of a place and drop a pin on the map. Its name joins two Portuguese words, *mapa*, a map, and *papagaio*, a parrot.

| File                                          | What it is                           | Used in                                          |
| --------------------------------------------- | ------------------------------------ | ------------------------------------------------ |
| `logo.svg`, `logo-dark.svg`, `logo-light.svg` | The wordmark: `>mapagai` and the parrot | The game's home and lobby                     |
| `mark.svg`, `mark-dark.svg`, `mark-light.svg` | The chevron and the parrot           | Places that set the mark on their own background |
| `icon.svg`, `favicon.ico`, `icon-512.png`     | The mark on a rounded slate tile     | The favicon and app icon                         |
| `icon-square.svg`, `apple-touch-icon.png`     | The same tile, square                | The iPhone and iPad home screen                  |

The mark joins the same two things as the name: a map pin that is a parrot's head. The pin reads first and the parrot second, so the beak is small. A beak as wide as the head hid the pin, and one a third narrower than this hid the parrot. Irwin chose it over these:

- **The same shape in one piece,** with no cut before the beak, says parrot less.
- **A parrot in the `p`, on the `i` or as the `i`** has no map in it.
- **A folded map that ends in a parrot's head,** before the name, is too wide for 16 px.
- **A beak inside a whole pin** looks like a clock, and a crest looks like a goat.

The game was called Pino while it was being built, and its mark was a pin with a globe for its head.

There is no avatar set: players pick an emoji, and the game has no profile of its own to dress.

The game uses the Folha theme, so its mark is Folha's leaf green, the way The Chatbot's is Barro's brick. It had a cooler green of its own before, and that made the game look like a second theme.

## Rules for icons and avatars

- **Tiles are 512 units with a corner radius of 112,** about 22%, and the mark fills about three quarters of the width, so it still reads at 16 px.
- **Touch icons are square.** iOS rounds the corners itself, and transparent corners turn black.
- **Avatars are full squares** with the mark at about half the width, so a circle crop never touches it.
- **Favicons carry 16, 32 and 48 px** in one `.ico`, beside the SVG icon.

## Changing a mark

1. Change `src/brand.ts`, never the files in `brand/`.
2. Run `bun run build` to write the SVGs, and `bun run check`. It fails while a generated file is stale, and when the spacing table stops setting Favo's logo the way it was drawn by hand.
3. Run `bun run render` to redraw every PNG and `.ico` from those SVGs. It needs Google Chrome (set `CHROME` for another path), on macOS or Linux. Add a folder's name to redraw one mark, as in `bun run render mapagaio`: the two systems smooth edges a little differently, so a full run on the other one rewrites every resized file with no visible change.
4. Copy the files into every project that uses them. Each project keeps its own copy, and never edits it.

| Mark         | Copied to                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| Favo         | [favo-theme](https://github.com/irwinarruda/favo-theme) `assets/`, and [favo-cli](https://github.com/irwinarruda/favo-cli) `docs/assets/` |
| Barro        | [barro-theme](https://github.com/irwinarruda/barro-theme) `assets/`                                    |
| Lila         | [lila-theme](https://github.com/irwinarruda/lila-theme) `assets/` and `vscode/icon.png`, and Pro Cris later |
| The Chatbot  | [the-chatbot-v2](https://github.com/irwinarruda/the-chatbot-v2) `public/brand/`, with `favicon.ico` at `public/` |
| Folha        | [folha-theme](https://github.com/irwinarruda/folha-theme) `assets/` and `vscode/icon.png`                      |
| Mapagaio     | The game's repository, which is not published yet                                                      |
| Irwin Arruda | [irwin-notes](https://github.com/irwinarruda/irwin-notes) `public/brand/`, with `icon-ia.ico` as `public/favicon.ico` |

When a theme's mark changes shape, render its `mark.svg` at 512 px into that theme's `vscode/icon.png` too.
