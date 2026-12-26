import type { Kit } from '../kit'
import { coat, cream, door, flightOf, front, gutter, iron, lead, sooty, stack, type Coat, type Look, type Sash, type Vec2 } from './causewayParts' // prettier-ignore
import type { Flight } from './causewayPlan'
import { flat, lid, onFacet, panel, rim, sides, skirt, splay, spread, stoneLights } from './defrevilleParts'
import type { Bay } from './newmarketNorthPlan'
import { downpipe } from './tenisonMasonry'

// Fronts on the north side of Newmarket Road: gault brick with stone bays, wide stone heads cut
// to a flat curve, slates and long stacks. Read from two undated photographs of No. 21 and its
// neighbours, taken in summer (https://www.rightmove.co.uk/properties/163895519, for looking only).
export const soot = '#26292b',
  tiles = '#9c5a46',
  brickRed = '#874a3a',
  welsh = coat('slate:#63676c'),
  oldSlate = coat('slate:#5b5a5c')
export const greyBrick = coat('gault:#887e6a'),
  yellowBrick = coat('gault:#b5a98a'),
  buffArch = coat('gault:#a39678')
export const greyLook: Look = { brick: greyBrick, red: buffArch, stone: '#e9dfca', frame: '#f1efe8' },
  yellowLook: Look = { brick: yellowBrick, red: coat('gault:#c9b88e'), stone: '#efede6', frame: '#f1efe8' }

/** Stone in the upper corners of an opening, which leaves a flat curve. With its underside. */
export function corners(k: Kit, x: number, w: number, head: number, rise: number, z: number, stone: string, deep = 0.14) {
  const n = 8
  const at = (i: number): Vec2 => [x + w * (i / n - 0.5), head - rise * (2 * (i / n) - 1) ** 2]
  for (let i = 0; i < n; i++) {
    const [[a, b], [c, d]] = [at(i), at(i + 1)]
    k.tri([a, b, z], [c, d, z], [c, head, z], stone)
    k.tri([a, b, z], [c, head, z], [a, head, z], stone)
    k.tri([a, b, z], [a, b, z - deep], [c, d, z - deep], stone)
    k.tri([a, b, z], [c, d, z - deep], [c, d, z], stone)
  }
}
/** One stone head over one or more openings, with ends that hang a little lower. */
export function stoneHead(k: Kit, spans: Vec2[], head: number, stone: string, { h = 0.32, over = 0.24, rise = 0.14 } = {}) {
  const l = Math.min(...spans.map(([x, w]) => x - w / 2)) - over,
    r = Math.max(...spans.map(([x, w]) => x + w / 2)) + over
  k.box((l + r) / 2, head + h / 2, 0.015, r - l, h, 0.09, stone)
  for (const x of [l + over * 0.36, r - over * 0.36]) k.box(x, head - 0.06, 0.012, over * 0.72, 0.14, 0.084, stone)
  for (const [x, w] of spans) corners(k, x, w, head + 0.002, rise, 0.058, stone)
}
const plain = (x: number, w: number, low: number, top: number): Sash => ({ x, w, low, top, head: 'none', sill: false }) // prettier-ignore

/** Stone canted bay of one storey: slates over a black scalloped board. In wall space. */
export function lowBay(
  k: Kit,
  { x, half, front, out }: Bay,
  look: Look,
  { base = -0.6, low = 1.12, top = 3.05, eaves = 3.5, crown = 4.2, cover = oldSlate, pier = 0.17 } = {}
) {
  const line = splay(x, half, front, out),
    stone = flat(look.stone)
  sides(k, line, (l) => {
    panel(k, 0, l, base, 0.42, 0, look.brick)
    rim(k, l, 0.42, 0.54, 0.05, look.stone)
    panel(k, 0, l, 0.54, low - 0.12, 0, stone)
    rim(k, l, low - 0.12, low, 0.08, look.stone)
    stoneLights(k, l, low, top, 1, { stone: look.stone, pier, frame: look.frame })
    corners(k, l / 2, l - 2 * pier, top + 0.002, 0.15, 0.004, look.stone, 0.11)
    panel(k, 0, l, top, eaves, 0, stone)
    rim(k, l, top + 0.17, top + 0.24, 0.05, look.stone)
  })
  const low2 = spread(line, 0.2),
    small = 0.56
  const high: Vec2[] = [[x - half * small, 0], [x - front * small, 0.05], [x + front * small, 0.05], [x + half * small, 0]] // prettier-ignore
  lid(k, low2, eaves - 0.04, '#3a3b3b', true)
  skirt(k, low2, eaves, high, crown, cover)
  low2.forEach((p, i) => {
    if (i) k.rod(p[0], eaves + 0.02, p[1], high[i][0], crown + 0.02, high[i][1], 0.035, lead, 5)
    if (i) boardOf(k, low2[i - 1], p, eaves)
  })
  k.box(x, crown + 0.02, 0.03, 2 * half * small + 0.1, 0.07, 0.12, lead)
}
/** Black board along an eave, cut to a row of scallops. */
function boardOf(k: Kit, a: Vec2, b: Vec2, y: number) {
  onFacet(k, a, b, (l) => {
    k.box(l / 2, y - 0.04, 0.005, l + 0.02, 0.13, 0.03, soot)
    const n = Math.max(2, Math.round(l / 0.21))
    for (let i = 0; i < n; i++) k.cyl(((i + 0.5) * l) / n, y - 0.1, 0.005, l / n / 2, l / n / 2, 0.024, soot, 8, Math.PI / 2) // prettier-ignore
  })
}

/** Stone canted bay of two storeys under a flat dark cornice. In wall space. */
export function tallBay(
  k: Kit,
  { x, half, front, out }: Bay,
  look: Look,
  { base = -0.6, ground = [1.12, 3.15] as Vec2, first = [4.55, 6.45] as Vec2, top = 7.05, pier = 0.19 } = {}
) {
  const line = splay(x, half, front, out),
    stone = flat(look.stone)
  sides(k, line, (l, i) => {
    panel(k, 0, l, base, 0.42, 0, look.brick)
    rim(k, l, 0.42, 0.54, 0.05, look.stone)
    panel(k, 0, l, 0.54, ground[0] - 0.12, 0, stone)
    for (const [low, head] of [ground, first]) {
      rim(k, l, low - 0.13, low, 0.09, look.stone)
      stoneLights(k, l, low, head, 1, { stone: look.stone, pier, frame: look.frame })
      corners(k, l / 2, l - 2 * pier, head + 0.002, 0.15, 0.004, look.stone, 0.11)
      panel(k, 0, l, head, head + 0.3, 0, stone)
    }
    rim(k, l, ground[1] + 0.28, ground[1] + 0.42, 0.13, look.stone)
    panel(k, 0, l, ground[1] + 0.42, first[0] - 0.13, 0, stone)
    k.box(l / 2, (ground[1] + 0.42 + first[0]) / 2, 0.004, l * (i === 1 ? 0.66 : 0.52), 0.42, 0.03, look.stone)
    panel(k, 0, l, first[1] + 0.3, top - 0.12, 0, stone)
    rim(k, l, top - 0.24, top - 0.12, 0.08, look.stone)
  })
  const wide = spread(line, 0.2)
  sides(k, wide, (l) => k.box(l / 2, top - 0.05, -0.02, l + 0.06, 0.15, 0.09, soot))
  lid(k, wide, top - 0.11, '#4a4b4b', true)
  lid(k, wide, top + 0.02, '#4b4e50')
  // Small carved stops where the cornice meets the wall.
  for (const s of [-1, 1]) {
    k.box(x + s * (half + 0.24), top + 0.1, 0.03, 0.17, 0.32, 0.12, look.stone)
    k.ball(x + s * (half + 0.24), top + 0.3, 0.04, 0.09, 0.1, 0.07, look.stone)
  }
}

export type House = {
  /** Party lines on the lot, and the line of the front in the plot. */
  l: number
  r: number
  v: number
  look: Look
  /** Middle of the bays, of the single windows, and of the doors, on the lot. */
  bays: Bay[]
  tall?: boolean
  doors: Flight[]
  paint?: string
  single?: number[]
  second: number[]
  eaves: number
  /** Metres added to every level over the ground floor. */
  up?: number
  recess?: number
  pipes?: number[]
}
/** Front of one house in the row, drawn on the plan of its lot. */
export function house(k: Kit, h: House) {
  const { l, r, v, look, bays, tall, doors, single = [], second, eaves, up = 0, recess = 0.75 } = h
  const first: Vec2 = [4.45 + up, 6.35 + up],
    top: Vec2 = [7.42 + up, 8.64 + up],
    pairs = tall ? [] : bays.map((b) => b.x - l)
  const foot = (f: Flight) => f.steps * f.rise,
    head = 3.22
  front(k, [l, v], [r, v], eaves, look, {
    sashes: [
      ...pairs.flatMap((x) => [plain(x - 0.52, 0.86, ...first), plain(x + 0.52, 0.86, ...first)]),
      ...single.map((x) => plain(x - l, 0.9, ...first)),
      ...second.map((x): Sash => ({ x: x - l, w: 0.84, low: top[0], top: top[1], rise: 0.09 })),
    ],
    doors: doors.map((f) => ({ x: f.x - l, w: 1.02, foot: foot(f), top: head, deep: recess })),
    more: (w) => {
      for (const x of pairs) {
        stoneHead(k, [[x - 0.52, 0.86], [x + 0.52, 0.86]], first[1], look.stone) // prettier-ignore
        k.box(x, (first[0] + first[1]) / 2, 0.02, 0.18, first[1] - first[0], 0.07, look.stone)
        for (const y of [first[0] + 0.12, first[1] - 0.24]) k.box(x, y, 0.03, 0.25, 0.1, 0.1, look.stone)
        k.box(x, first[0] - 0.05, 0.03, 2.2, 0.11, 0.22, look.stone)
      }
      for (const x of single) {
        stoneHead(k, [[x - l, 0.9]], first[1], look.stone)
        k.box(x - l, first[0] - 0.05, 0.03, 1.14, 0.11, 0.22, look.stone)
      }
      for (const b of bays) (tall ? tallBay : lowBay)(k, { ...b, x: b.x - l }, look, tall ? { first: [4.55 + up, 6.42 + up], top: 7 + up } : {}) // prettier-ignore
      for (const f of doors) {
        const x = f.x - l,
          y = foot(f)
        door(k, { x, w: 1.02, foot: y, top: 2.72, light: 0.5, paint: h.paint ?? '#28315a', style: 'glazed', z: -recess + 0.05, frame: h.paint ?? '#28315a' }) // prettier-ignore
        k.box(x, y - 0.03, -recess / 2, 1.0, 0.07, recess, tiles)
        flightOf(k, { ...f, x }, tiles, brickRed)
      }
      // Gutter on short brackets, and the pipes.
      const n = Math.round(w / 0.48)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, eaves - 0.13, 0.08, 0.06, 0.16, 0.16, soot)
      k.box(w / 2, eaves - 0.3, 0.01, w, 0.07, 0.05, look.red.tint)
      for (const x of h.pipes ?? []) downpipe(k, x - l, eaves - 0.2, 0, iron)
    },
  })
}

/** Stone face of a recessed porch over one door or two: flat arches on imposts, and a shelf. */
export function porchFace(k: Kit, xs: number[], stone: string, w = 1.02, head = 3.22) {
  stoneHead(k, xs.map((x): Vec2 => [x, w]), head, stone, { h: 0.3, over: 0.2, rise: 0.42 })
  const l = xs[0] - w / 2 - 0.2,
    r = xs.at(-1)! + w / 2 + 0.2
  k.box((l + r) / 2, head + 0.34, 0.06, r - l + 0.14, 0.09, 0.22, stone)
  for (const x of xs)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.075), 2.72, 0.02, 0.17, 0.13, 0.12, stone)
  for (const x of [l + 0.08, r - 0.08]) k.box(x, 2.98, 0.05, 0.13, 0.42, 0.14, stone)
}

/** Long stack on a party line, with its pots in a row. */
export const rowStack = (k: Kit, u: number, [a, b]: Vec2, foot: number, top: number, pots: number, brick: Coat = sooty) =>
  stack(k, { u: [u - 0.36, u + 0.36], v: [a, b], foot, top, brick, flare: 0.14, pots, high: 0.55, tint: '#a79a83' }) // prettier-ignore

/** Dark strip at the foot of a wall that follows the pavement. */
export function skirting(k: Kit, l: number, r: number, ground: (x: number) => number, h: number, paint: string, gaps: Vec2[] = [], z = 0.02) { // prettier-ignore
  const cuts = [l, r, ...gaps.flat()]
  for (let x = l + 1.6; x < r; x += 1.6) cuts.push(x)
  cuts.sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]],
      mid = (a + b) / 2
    if (b - a < 0.01 || a < l - 1e-6 || b > r + 1e-6 || gaps.some(([p, q]) => mid > p && mid < q)) continue
    const top = ground(mid) + h
    k.box(mid, (top - 0.6) / 2, z / 2, b - a, top + 0.6, z + 0.02, paint)
  }
}
/** Moulding or tiles along both slopes of a small gable given as left foot, top, right foot or in outline order. */
export function boards(k: Kit, line: Vec2[], h: number, deep: number, paint: string, over = 0) {
  const [top] = line.slice().sort((a, b) => b[1] - a[1])
  for (const foot of line) {
    if (foot === top) continue
    const [dx, dy] = [top[0] - foot[0], top[1] - foot[1]]
    k.box((top[0] + foot[0]) / 2, (top[1] + foot[1]) / 2 + h / 2, deep / 2 - 0.02 - over * 0.12, Math.hypot(dx, dy) + h, h, deep, paint, 0, 0, Math.atan2(dy, dx)) // prettier-ignore
  }
}
export { cream, gutter }
