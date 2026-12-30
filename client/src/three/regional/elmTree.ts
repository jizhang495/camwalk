import type { Feature, Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { roundDoor, streetPlate } from './emmanuelRoadParts'
import { basket } from './gwydirParts'
import { kiteGlass } from './kiteJoinery'
import { elmBar } from './kiteTaprooms'
import { houseSash, roundHead } from './jesusLaneHouses'
import { both, brick, gable, onFront, wall } from './parkerParts'
import {
  arched,
  black,
  chalk,
  dim,
  face,
  iron,
  lamp,
  letters,
  lid,
  neck,
  plinth,
  raked,
  slates,
  tiles,
  type Light,
} from './prospectParts'
import { elm, elmPipe, elmPost, elmSign } from './prospectPlan'
import { slope } from './wesleyCourt'

// The Elm Tree, at the corner of Eden Street and Elm Street.
// https://www.geograph.org.uk/photo/5469301 (20 July 2017), both fronts from the north-east
// https://www.geograph.org.uk/photo/7299143 (2 October 2022), the Eden Street front straight on
// https://www.geograph.org.uk/photo/7527436 (28 June 2023), Elm Street with the gable and the vent
// https://www.geograph.org.uk/photo/8199575 (23 November 2025), the link and the wing beyond
// The lettering is that of 2022 to 2025. The windows towards the college and the west end are
// estimates, because no photograph shows them.
const cream = 'render:#f3eddf',
  green = 'render:#9cc49a',
  grey = '#8b93a1',
  foot = '#3f474a',
  sans = '"Gill Sans","Trebuchet MS",Arial,sans-serif'
/** Both colours meet at this height, and the slates begin here. */
const band = 3.5,
  top = 5.15

/** A wall in two colours, green below and cream above. */
function duo(k: Kit, a: Vec2, b: Vec2, base: number, y: number, high: number, low: Light[] = [], upper: Light[] = []) {
  face(k, a, b, base, y + band, green, low)
  face(k, a, b, y + band, high, cream, upper)
  plinth(k, a, b, base, y + 0.26, foot)
}
const pair = (x: number, w: number, sill: number, head: number, more: Partial<Light> = {}): Light => ({
  x,
  w,
  sill,
  head,
  cols: 2,
  rows: 1,
  ...more,
})

/** Bulging board in the shape of a barrel, with its hoops. */
function barrel(k: Kit, x: number, y: number, z: number, lines: string[]) {
  const n = 7,
    high = 1.02
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5
    k.box(x, y + t * high, z + 0.035, 0.6 - 0.62 * t * t, high / n + 0.004, 0.07, '#3b2a20')
  }
  for (const t of [-0.44, -0.27, 0.27, 0.44])
    k.box(x, y + t * high, z + 0.04, 0.615 - 0.62 * t * t, 0.045, 0.076, '#17181a')
  lines.forEach((text, i) =>
    letters(k, x, y + 0.14 - i * 0.17, z + 0.078, [0.5, 0.15], text, '#dcbd6a', { font: 'Georgia,serif' })
  )
}

/** Hop leaves with an ear of barley on either side, painted in the gable. */
function hops(k: Kit, x: number, y: number, z: number) {
  const leaf = (cx: number, cy: number, r: number, turn: number, tint: string, d: number) => {
    const shape: Vec2[] = [
      [0, -0.5],
      [0.34, -0.2],
      [0.3, 0.16],
      [0, 0.62],
      [-0.3, 0.16],
      [-0.34, -0.2],
    ]
    const at = shape.map(([u, v]): Point => {
      const [c, s] = [Math.cos(turn), Math.sin(turn)]
      return [cx + r * (u * c - v * s), cy + r * (u * s + v * c), z + d]
    })
    for (let i = 2; i < at.length; i++) k.tri(at[0], at[i - 1], at[i], tint)
  }
  for (const s of both)
    for (let i = 0; i < 9; i++) {
      const t = i / 8,
        cx = x + s * (0.28 + 0.92 * t),
        cy = y + 0.02 + 0.2 * Math.sin(t * 2.3)
      for (const u of both) leaf(cx, cy + u * 0.05, 0.13, -s * 1.35 + u * 0.5, '#d2a79b', 0.012 + 0.002 * (i % 2))
    }
  const turns = [-1.9, -1.1, -0.4, 0.4, 1.1, 1.9, 2.9]
  turns.forEach((a, i) =>
    leaf(x - 0.17 * Math.sin(a), y - 0.02 + 0.15 * Math.cos(a), 0.34, a, i % 2 ? '#3f8a7e' : '#5a9c8c', 0.02 + 0.002 * i)
  )
}

/** White window of three lights, frosted below. */
function bar(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    z = 0.02 - depth,
    h = head - sill
  panel(k, x, (sill + head) / 2, z, w, h, kiteGlass, 1, 0.8)
  panel(k, x, sill + h * 0.42, z + 0.012, w - 0.1, h * 0.41, '#c3cbc7', 0.95, 0.88)
  for (const u of [-0.5, -0.17, 0.17, 0.5])
    k.box(x + u * (w - 0.07), (sill + head) / 2, z + 0.03, 0.08, h, 0.07, chalk)
  for (const y of [sill + 0.04, head - 0.04]) k.box(x, y, z + 0.03, w, 0.08, 0.07, chalk)
  k.box(x, sill - 0.05, 0.05 - depth / 2, w + 0.16, 0.09, 0.14 + depth, chalk)
  for (const [t, d] of [
    ['WELLS', 0.5],
    ['& Co', 0.32],
  ] as const)
    letters(k, x, sill + h * d, z + 0.02, [0.42, 0.15], t, '#6b767c', { font: sans })
}

export function elmTree(k: Kit, site: Feature) {
  onFront(k, site, elm.edge, (_, base, grade) => {
    const y = grade(6, 0.3),
      { deep, main, link, wing, end, splay } = elm,
      [l, r, out] = elm.gable,
      back = -deep

    const room: Vec2[] = [
      [0, main], [l, main], [l, out], [r, out], [r, link], [splay[0], link],
      [splay[1], wing], [end, wing], [end - 0.02, back], [0, back],
    ]
    lid(k, room, y + 0.11, '#8d6a4a')
    lid(k, room, y + 3.13, '#d7c39d')
    k.at(0, y + 0.11, 0, 0, () => elmBar(k))
    // Eden Street: three round lights between half columns under a pair of sashes.
    const east: [Vec2, Vec2] = [
        [0, back],
        [0, main],
      ],
      wide = deep + main,
      mid = 2.72
    const lights = [
      [-0.98, 2.76],
      [0, 3.02],
      [0.98, 2.76],
    ].map(([u, head]) => opening(mid + u, 0.8, y + 0.98, y + head, 0.16))
    brick(k, ...east, base, y + band, green, lights, (o) => arched(k, o, green, { frost: 0.62, glass: kiteGlass }), chalk)
    face(k, ...east, y + band, y + top, cream, [pair(mid, 1.32, y + 3.68, y + 4.68, { cols: 2 })])
    plinth(k, ...east, base, y + 0.3, foot)
    wall(k, ...east, () => {
      const x = mid - wide / 2
      for (const u of [-0.49, 0.49]) {
        k.cyl(x + u, y + 1.66, 0.02, 0.066, 0.072, 1.36, chalk, 10)
        k.box(x + u, y + 2.4, 0.03, 0.2, 0.13, 0.17, chalk)
        k.box(x + u, y + 1.0, 0.03, 0.18, 0.08, 0.16, chalk)
      }
      for (const u of [-1.46, 1.46]) k.box(x + u, y + 2.36, 0.02, 0.2, 0.1, 0.07, chalk)
      k.box(x, y + 0.9, 0.05, 3.1, 0.15, 0.2, chalk)
      for (let i = 0; i < 5; i++) k.box(x + (i - 2) * 0.66, y + 0.78, 0.05, 0.09, 0.1, 0.1, chalk)
      // The board of the brewery, with its corners cut off.
      const [u, v] = [wide / 2 - 0.72, y + 4.3]
      k.box(u, v, 0.02, 1.04, 0.84, 0.03, '#5f6d86')
      k.box(u, v, 0.02, 0.86, 1.02, 0.03, '#5f6d86')
      letters(k, u, v + 0.17, 0.042, [0.92, 0.3], 'WELLS', '#ece8de', { font: sans })
      letters(k, u, v - 0.17, 0.042, [0.7, 0.32], '& Co', '#ece8de', { font: sans })
      for (const [s, words] of [
        [-1, ['FINEST', 'CASK', 'ALES']],
        [1, ['BELGIAN', 'BEERS']],
      ] as const)
        words.forEach((text, i) =>
          letters(k, x + s * 1.98, y + 2.3 - i * 0.3, 0.008, [0.66, 0.2], text, '#c3d0bb', { font: sans })
        )
      basket(k, -wide / 2 + 0.55, y + 2.6, 0.45, ['#c43a78', '#b04a9a', '#e0c85c', '#d8568a', '#8a4fa8'])
      neck(k, u, y + 4.9)
      neck(k, -wide / 2 + 0.9, y + 4.9)
    })

    // The corner room towards Elm Street.
    const corner: [Vec2, Vec2] = [
      [0, main],
      [l, main],
    ]
    brick(k, ...corner, base, y + band, green, [opening(1.55, 0.98, y + 1.02, y + 2.48, 0.16)], (o) => {
      arched(k, o, green, { frost: 0.66, glass: kiteGlass })
      k.box(o.x, o.sill - 0.05, 0.05, o.w + 0.22, 0.13, 0.2, chalk)
      letters(k, o.x, o.sill + 0.5, -0.115, [0.6, 0.17], 'WELLS', '#6b767c', { font: sans })
      letters(k, o.x, o.sill + 0.3, -0.115, [0.44, 0.17], '& Co', '#6b767c', { font: sans })
    }, chalk)
    face(k, ...corner, y + band, y + top, cream)
    plinth(k, ...corner, base, y + 0.3, foot)
    wall(k, ...corner, () => {
      ;[
        ['THE', 0.72],
        ['ELM', 0.8],
        ['TREE', 1.06],
      ].forEach(([text, w], i) =>
        letters(k, 0.42, y + 4.76 - i * 0.42, 0.01, [w as number, 0.36], text as string, grey, { font: sans, raised: true })
      )
      basket(k, 0.95, y + 2.62, 0.45, ['#e8e2ee', '#c43a78', '#e6e0ea', '#d8568a'])
      neck(k, 0.42, y + 5.02)
    })
    for (const [a, b] of [
      [[l, main], [l, out]],
      [[r, out], [r, link]],
    ] as [Vec2, Vec2][]) {
      brick(k, a, b, base, y + band, green)
      brick(k, a, b, y + band, y + 5.42, cream)
    }

    // The gable with its great blind arch.
    const front: [Vec2, Vec2] = [
        [l, out],
        [r, out],
      ],
      half = (r - l) / 2,
      a = 1.8,
      shoulder = 0.95,
      rise = 0.82
    brick(k, ...front, base, y + band, green, [opening(half, 1.96, y + 1.18, y + 2.1, 0.12)], (o) => bar(k, o), chalk)
    plinth(k, ...front, base, y + 0.3, foot)
    wall(k, ...front, () => {
      const edge = (x: number) => y + 5.45 + rise * Math.min(1, (half - Math.abs(x)) / (half - shoulder))
      const part = (p: number, q: number, low: number) => raked(k, p, q, y + low, edge(p), edge(q), 0, cream)
      part(-half, -a, band)
      part(a, half, band)
      part(-a, -shoulder, band + a)
      part(-shoulder, shoulder, band + a)
      part(shoulder, a, band + a)
      roundHead(k, 0, y + band, a, a, 0.15, cream, cream)
      sheet(k, [-a, y + band, 0], [a, y + band, 0], [a, y + band, -0.15], [-a, y + band, -0.15], green)
      k.at(0, 0, -0.15, 0, () => {
        const o = opening(0, 0.62, y + 3.62, y + 4.78, 0.1)
        masonry(k, 2 * a, y + band, y + band + a, cream, [o], chalk)
        houseSash(k, o, { columns: 1, rows: 1, trim: chalk, glass: dim })
      })
      // Coping of both slopes, then the square block on top.
      for (const s of both) {
        const [p, q] = [half + 0.05, shoulder],
          tilt = Math.atan2(rise, half - shoulder)
        k.box((s * (p + q)) / 2, y + 5.47 + rise / 2, -0.13, (p - q) / Math.cos(tilt), 0.1, 0.38, cream, 0, 0, -s * tilt)
      }
      k.box(0, y + 6.35, -0.58, 1.78, 1.9, 1.14, cream)
      k.box(0, y + 7.33, -0.58, 1.98, 0.12, 1.34, cream)
      k.box(0, y + 7.23, -0.58, 1.88, 0.08, 1.24, cream)
      hops(k, 0, y + 5.72, 0.002)
      letters(k, 0, y + 2.68, 0.012, [2.5, 0.34], 'ALE HOUSE', grey, { font: sans, raised: true })
      k.box(0, y + 3.02, 0.1, 3.9, 0.07, 0.1, black)
      barrel(k, -half + 0.72, y + 1.9, 0.01, ['FINEST', 'CASK ALES'])
      barrel(k, half - 0.66, y + 1.9, 0.01, ['BELGIAN', 'BEERS'])
      for (const x of [-1.2, 1.15, half - 0.25]) basket(k, x, y + 2.62, 0.45, ['#7f9a52', '#8aa65c', '#c9d28a', '#6f8c4a'])
      neck(k, 0.1, y + 6.5)
      k.box(half - 0.2, (y + 5.3 + y) / 2, 0.05, 0.075, 5.2, 0.075, green)
    })

    // The link set back beside it, and the wing, whose corner turns out towards the lane.
    duo(k, [r, link], [splay[0], link], base, y, y + 4.95, [], [pair(0.72, 0.86, y + 3.62, y + 4.72)])
    duo(k, [splay[0], link], [splay[1], wing], base, y, y + 5.6)
    const tall = (x: number, low: number, high: number): Light => pair(x, 0.5, y + low, y + high, { cols: 1, glass: low < 3 ? kiteGlass : dim })
    duo(
      k,
      [splay[1], wing],
      [end, wing],
      base,
      y,
      y + 5.6,
      [tall(0.95, 1.12, 2.42), tall(1.68, 1.12, 2.42)],
      [tall(0.95, 3.72, 5.0), tall(1.68, 3.72, 5.0), pair(3.15, 0.6, y + 4.4, y + 4.92, { cols: 1 }), pair(4.65, 0.95, y + 4.1, y + 4.98)]
    )
    wall(k, [splay[1], wing], [end, wing], (w) => {
      // A doorway walled up behind its round head.
      const x = 4.05 - w / 2
      panel(k, x, y + 1.05, 0.004, 0.72, 2, 'plaster:#83a881')
      for (let i = 0; i < 10; i++) {
        const [p, q] = [i, i + 1].map((j) => (j * Math.PI) / 10)
        k.tri(
          [x, y + 2.05, 0.004],
          [x + 0.36 * Math.cos(p), y + 2.05 + 0.36 * Math.sin(p), 0.004],
          [x + 0.36 * Math.cos(q), y + 2.05 + 0.36 * Math.sin(q), 0.004],
          'plaster:#83a881'
        )
      }
      k.box(w / 2 - 0.12, y + 2.8, 0.06, 0.07, 5.5, 0.07, iron)
    })
    duo(k, [end, wing], [end - 0.02, back], base, y, y + 5.6)

    // Towards the college: a round-headed door near the corner, then plain windows.
    const south: [Vec2, Vec2] = [
      [end - 0.02, back],
      [0, back],
    ]
    const at = end - 1.02,
      floor = grade(1, back - 0.3) + 0.14
    brick(
      k,
      ...south,
      base,
      y + band,
      green,
      [
        opening(at, 0.96, floor, y + 2.42, 0.18),
        opening(3, 1.2, y + 1.1, y + 2.2, 0.12),
        opening(6.6, 1.2, y + 1.1, y + 2.2, 0.12),
        opening(11.6, 1.5, y + 1.1, y + 2.2, 0.12),
      ],
      (o) => {
        if (o.sill !== floor) {
          houseSash(k, o, { columns: 2, rows: 1, trim: chalk, glass: kiteGlass })
          return
        }
        roundDoor(k, o.x, floor, {
          a: 0.48,
          spring: y + 2.42 - 0.48,
          depth: 0.18,
          wall: green,
          lining: green,
          tint: 'enamel:#23282a',
          rows: [
            [0.07, 0.4],
            [0.5, 0.92],
          ],
          groove: '#101213',
        })
      },
      chalk
    )
    face(k, ...south, y + band, y + top, cream, [
      pair(2.4, 0.95, y + 3.7, y + 4.75),
      pair(4.9, 0.95, y + 3.7, y + 4.75),
      pair(9.3, 1.1, y + 3.7, y + 4.75),
      pair(12.4, 1.1, y + 3.7, y + 4.75),
    ])
    plinth(k, ...south, base, y + 0.26, foot)
    wall(k, ...south, (w) => {
      const x = w / 2 - 2.5
      ;[
        ['THE', 0.72],
        ['ELM', 0.8],
        ['TREE', 1.06],
      ].forEach(([text, wide], i) =>
        letters(k, x, y + 4.76 - i * 0.42, 0.01, [wide as number, 0.36], text as string, grey, { font: sans, raised: true })
      )
      streetPlate(k, w / 2 - 0.75, y + 3.75, 1.05, 'EDEN STREET')
      lamp(k, w / 2 - 1.75, y + 2.7)
      k.box(w / 2 - 1.95, y + 1.75, 0.05, 0.5, 0.8, 0.08, '#2b2521')
      panel(k, w / 2 - 1.95, y + 1.75, 0.095, 0.4, 0.68, '#cfc9b4')
      k.box(w / 2 - 0.12, y + 2.6, 0.06, 0.08, 5, 0.08, '#8f9d8c')
    })

    // Slates: hipped at the corner, then higher over the wing.
    const pitch = 0.577,
      ridge = -3.5,
      line = (z: number) => y + top + (main - z) * pitch,
      crown = line(ridge),
      n = main + 0.2,
      s = back - 0.2,
      e = -0.2,
      hip = e + (n - ridge)
    slope(k, slates, [e, line(n), n], [l, line(n), n], [l, crown, ridge], [hip, crown, ridge])
    slope(k, slates, [l, line(-0.96), -0.96], [splay[1], line(-0.96), -0.96], [splay[1], crown, ridge], [l, crown, ridge])
    slope(k, slates, [splay[1], line(n), s], [e, line(n), s], [hip, crown, ridge], [splay[1], crown, ridge])
    slope(k, slates, [e, line(n), s], [e, line(n), n], [hip, crown, ridge])
    for (const z of [n, s]) k.rod(e, line(n) + 0.02, z, hip, crown + 0.02, ridge, 0.075, tiles, 6)
    k.box((hip + splay[1]) / 2, crown + 0.02, ridge, splay[1] - hip, 0.09, 0.2, tiles)
    k.ball(hip, crown + 0.12, ridge, 0.09, 0.14, 0.09, tiles)
    // Deep black gutter boards.
    k.box(-0.1, y + 5.06, (n + s) / 2, 0.24, 0.16, n - s, black)
    k.box(l / 2, y + 5.06, main + 0.1, l, 0.16, 0.24, black)
    k.box((r + splay[0]) / 2, y + 4.95, link + 0.12, splay[0] - r, 0.14, 0.26, black)
    k.box((end - 0.02) / 2, y + 5.06, back - 0.1, end, 0.14, 0.22, black)

    const eaves = y + 5.6,
      peak = y + 7.1,
      middle = (wing + back) / 2,
      fall = (peak - eaves) / (wing - middle),
      over = 0.16
    for (const d of both) {
      const z = d > 0 ? wing + over : back - over
      slope(
        k,
        slates,
        [splay[1] - 0.1, eaves - fall * over, z],
        [end + 0.12, eaves - fall * over, z],
        [end + 0.12, peak, middle],
        [splay[1] - 0.1, peak, middle]
      )
    }
    k.box((splay[1] + end) / 2, peak + 0.02, middle, end - splay[1] + 0.2, 0.09, 0.2, tiles)
    const peaked: [number, number][] = [
      [0, eaves - 0.03],
      [(wing - back) / 2, peak - 0.03],
      [wing - back, eaves - 0.03],
    ]
    gable(k, [splay[1], back], [splay[1], wing], y + 4.9, peaked, cream)
    gable(k, [end, wing], [end, back], eaves - 0.04, peaked, cream)
    gable(k, [end, back - 0.004], [splay[1], back - 0.004], y + top - 0.05, [[0, eaves - 0.02], [end - splay[1], eaves - 0.02]], cream)
    lid(k, [[splay[0], link], [splay[1], wing], [splay[1], link]], eaves)
    wall(k, [splay[1], wing], [end, wing], (w) => k.box(0, eaves - 0.02, 0.1, w + 0.1, 0.17, 0.24, black))
    wall(k, [splay[0], link], [splay[1], wing], (w) => k.box(0, eaves - 0.02, 0.09, w + 0.12, 0.17, 0.22, black))

    vent(k, ...elmPipe, grade(...elmPipe))
    sign(k, ...elmSign, grade(...elmSign))
    const p = grade(...elmPost)
    k.cyl(elmPost[0], p + 0.5, elmPost[1], 0.085, 0.095, 1.05, '#212326', 10)
    k.cyl(elmPost[0], p + 1.04, elmPost[1], 0.05, 0.085, 0.05, '#212326', 10)
  })
  return true
}

/** Tall black vent of the sewer, on a fluted foot. */
function vent(k: Kit, x: number, z: number, y: number) {
  k.cyl(x, y + 0.3, z, 0.12, 0.17, 0.7, iron, 12)
  k.cyl(x, y + 0.7, z, 0.15, 0.15, 0.09, iron, 12)
  k.cyl(x, y + 3.8, z, 0.09, 0.105, 6.3, iron, 12)
  for (const v of [2.4, 4.6]) k.cyl(x, y + v, z, 0.125, 0.125, 0.08, iron, 12)
  k.cyl(x, y + 7, z, 0.15, 0.1, 0.16, iron, 12)
  k.cyl(x, y + 7.12, z, 0.11, 0.15, 0.08, iron, 12)
}

/** The hanging sign on its grey post, seen from both ways along Eden Street. */
function sign(k: Kit, x: number, z: number, y: number) {
  k.cyl(x, y + 2.35, z, 0.045, 0.05, 4.8, 'metal:#767c7f', 8)
  k.at(x, y + 4.05, z, 0, () => {
    // The board hangs out over the street and is seen from both ends of it.
    k.box(-0.62, 0.72, 0, 1.3, 0.05, 0.05, black)
    k.box(-0.64, 0.02, 0, 0.94, 1.24, 0.06, black)
    k.box(-0.64, 0.86, 0, 0.94, 0.24, 0.05, '#252a2c')
    for (const s of both)
      k.at(-0.64, 0, s * 0.032, s > 0 ? 0 : Math.PI, () => {
        k.sign(0, 0.86, 0.002, 0.88, 0.19, 'WELLS & Co', '#252a2c', '#e6e2d6', 0, { font: sans, border: false, height: 0.6, pixelsPerMetre: 300 })
        panel(k, 0, 0.09, 0.002, 0.82, 0.98, '#7fc0c9')
        panel(k, 0, -0.28, 0.004, 0.82, 0.24, '#6f9a56')
        k.box(0, -0.12, 0.006, 0.07, 0.32, 0.006, '#5a4634')
        for (let i = 0; i < 12; i++) {
          const a = i * 2.4,
            q = 0.075 * Math.sqrt(i)
          k.ball(q * Math.cos(a), 0.2 + q * Math.sin(a) * 1.1, 0.006, 0.12, 0.12, 0.008, i % 3 ? '#3d7450' : '#57925a')
        }
        k.sign(0, -0.5, 0.004, 0.84, 0.17, 'THE ELM TREE', '#1f2a33', '#e9d9a0', 0, { font: 'Georgia,serif', border: false, height: 0.66, pixelsPerMetre: 340 })
      })
  })
}
