import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney, ridgeTiles } from './earlStreetParts'
import { basket } from './gwydirParts'
import { glazedLeaf, kiteGlass } from './kiteJoinery'
import { pressBar } from './kiteTaprooms'
import { both, brick, downpipe, gable, onFront, wall } from './parkerParts'
import {
  black,
  buff,
  chalk,
  coat,
  coping,
  dim,
  face,
  iron,
  lamp,
  lead,
  letters,
  lid,
  plinth,
  red,
  slates,
  table,
  type Light,
} from './prospectParts'
import { press, pressTables } from './prospectPlan'
import { slope } from './wesleyCourt'

// The Free Press, 7 and 8 Prospect Row, on the local list of Cambridge.
// https://www.geograph.org.uk/photo/710691 (22 February 2008), the bar front and the west gable
// https://www.geograph.org.uk/photo/7526617 (28 June 2023), the same with the painted sign
// https://www.geograph.org.uk/photo/7866548 (28 July 2023), from farther off
// https://www.geograph.org.uk/photo/5810677 (17 June 2018), the east gable and its letters
// https://www.geograph.org.uk/photo/7784217 (28 May 2024), the rooms behind, from City Road
// The openings of the rear rooms towards the garden are estimates.
const gault = 'stock:#cdc6ac',
  patchy = 'stock:#e9dcbb',
  dark = 'enamel:#1b1c1f',
  tar = '#1f2124',
  gold = '#d2a24a',
  serif = 'Georgia,serif'

/** One painted light of three panes by three. */
function nine(k: Kit, x: number, low: number, high: number, w: number) {
  const h = high - low,
    y = (low + high) / 2
  panel(k, x, y, 0.018, w - 0.1, h - 0.1, kiteGlass, 1, 0.8)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.04), y, 0.035, 0.08, h, 0.07, chalk)
    k.box(x, y + s * (h / 2 - 0.045), 0.035, w, 0.09, 0.07, chalk)
    k.box(x + (s * w) / 6.4, y, 0.032, 0.035, h, 0.04, chalk)
    k.box(x, y + (s * h) / 6.2, 0.032, w, 0.035, 0.04, chalk)
  }
}

/** Black panelled front with glass above, a sill rail and gilt letters on the fascia. */
function front(k: Kit, w: number, base: number, y: number, count: number, sign: string, words: string[][], wide = 0.72) {
  k.box(0, (base + y + 1.18) / 2, -0.05, w, y + 1.18 - base, 0.1, dark)
  k.box(0, y + 2.47, -0.05, w, 0.1, 0.1, dark)
  k.box(0, y + 0.12, 0.03, w + 0.04, 0.24, 0.07, dark)
  k.box(0, y + 1.12, 0.045, w + 0.04, 0.09, 0.1, dark)
  const step = w / Math.max(1, count)
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * step - w / 2
    const width = Math.min(step - 0.2, wide * 1.25)
    nine(k, x, y + 1.18, y + 2.42, width)
    for (const s of both) k.box(x + s * (step + width) / 4, y + 1.8, -0.05, (step - width) / 2, 1.24, 0.1, dark)
    k.box(x, y + 0.62, 0.008, step - 0.26, 0.68, 0.02, '#0f1012')
    k.box(x, y + 0.62, 0.014, step - 0.34, 0.6, 0.02, dark)
    words[i]?.forEach((text, j) =>
      letters(k, x, y + 0.78 - 0.24 * j, 0.027, [Math.min(0.95, step - 0.36), j ? 0.22 : 0.17], text, gold, {
        font: serif,
        weight: j ? 700 : 500,
      })
    )
  }
  for (let i = 0; i <= count; i++) k.box((i - count / 2) * step, y + 1.3, 0.02, 0.15, 2.5, 0.07, dark)
  fascia(k, w, y, sign)
}
function fascia(k: Kit, w: number, y: number, sign: string) {
  k.box(0, y + 2.69, 0.0, w + 0.06, 0.38, 0.16, dark)
  k.box(0, y + 2.9, 0.06, w + 0.12, 0.07, 0.3, dark)
  k.box(0, y + 2.96, 0.1, w + 0.2, 0.06, 0.38, dark)
  const long = Math.min(w - 0.1, sign.length * 0.205)
  if (sign) letters(k, 0, y + 2.69, 0.084, [long, 0.29], sign, gold, { font: serif })
}

/** Old red bricks scattered through the patched gable. */
function patches(k: Kit, w: number, low: number, top: (x: number) => number, holes: [x: number, half: number, low: number, high: number][]) {
  for (let i = 0; i < 190; i++) {
    const r = (n: number) => ((Math.sin(i * n + n) * 43758.5453) % 1 + 1) % 1
    const x = (r(12.9898) - 0.5) * (w - 0.5),
      row = Math.floor(r(78.233) * ((top(x) - low - 0.4) / 0.075)),
      y = low + 0.2 + row * 0.075
    if (holes.some(([u, half, from, to]) => Math.abs(x - u) < half && y > from && y < to)) continue
    k.box(x, y, 0.001, 0.21, 0.063, 0.006, ['#b9826a', '#c08c70', '#cfa98a', '#a9775f'][i % 4])
  }
}

export function freePress(k: Kit, site: Feature) {
  onFront(k, site, press.edge, (_, base, grade) => {
    const y = grade(5, 0.3),
      { w, wall: z, bar, corner, side, deep } = press,
      top = y + 4.9,
      peak = y + 6.5,
      middle = (z - deep) / 2,
      plain: [Vec2, Vec2] = [
        [0, z],
        [w, z],
      ]
    // Upper wall and the narrow part of the front beside the bar.
    const sash = (x: number): Light => ({ x, w: 1.02, sill: y + 3.12, head: y + 4.62, cols: 3, rows: 2 })
    // The roof of the bar meets it here. Below that the bar takes the place of the corner.
    const cap = y + 2.96
    face(k, ...plain, cap, top, gault, [sash(2.05), sash(7.15)])
    const floor = grade(8.6, z + 0.4) + 0.1
    face(k, [bar, z], [w, z], base, cap, gault, [], [
      { x: 2.55, w: 0.92, floor, head: floor + 2.12, tint: 'enamel:#e6e2d6', light: 0.28 },
    ])
    k.at(bar, 0, z, 0, () => {
      basket(k, 1.4, y + 2.1, 0.4, ['#e8e2ee', '#c8508a', '#e6e0ea', '#d8c04e'])
      basket(k, 0.55, y + 2.1, 0.4, ['#7f9a52', '#d8568a', '#c9d28a', '#6f8c4a'])
    })

    // The bar: a short return on the alley, the door across the corner, three lights and the east end.
    const [cx, cz] = corner
    const room: Vec2[] = [[0, cz], [cx, 0], [bar, 0], [bar, z], [w, z], [w, -deep], [0, -deep]]
    lid(k, room, y + 0.096, '#966e51')
    lid(k, room, y + 2.772, '#d8c5a3')
    k.box(w / 2, y + 1.434, -deep + 0.05, w - 0.03, 2.676, 0.095, '#d4bd96')
    k.at(0, y + 0.096, 0, 0, () => pressBar(k))
    wall(k, [cx, 0], [bar, 0], (v) => front(k, v, base, y, 3, 'THE FREE PRESS', [
      ['Non-Smoking', 'GARDEN'],
      ['Freshly Prepared', 'FOOD'],
      ['Traditional', 'CASK ALES'],
    ], 0.9))
    wall(k, [bar, 0], [bar, z], (v) => front(k, v, base, y, 1, 'CASK ALES', [], 0.6))
    wall(k, [-0.1, side], [-0.1, cz], (v) => {
      k.box(0, (base + y + 2.52) / 2, -0.03, v, y + 2.52 - base, 0.06, dark)
      fascia(k, v, y, '')
      letters(k, 0, y + 2.69, 0.084, [v - 0.02, 0.2], 'GARDEN', gold, { font: serif })
    })
    wall(k, [-0.1, cz], [cx, 0], (v) => {
      const step = grade(0.7, -0.4) + 0.1
      for (const s of both) k.box(s * (v / 2 - 0.2), (base + y + 2.52) / 2, -0.06, 0.4, y + 2.52 - base, 0.12, dark)
      // The door stands back in a dark lobby below a light with a board across it.
      const d = -0.3,
        half = v / 2 - 0.4
      for (const s of both) k.box(s * (half - 0.04), y + 1.25, d, 0.09, 2.6, 0.06, '#17181a')
      k.box(0, y + 2.463, d, 2 * half, 0.146, 0.06, '#17181a')
      for (const s of both) k.box(s * (half + 0.01), y + 1.25, d / 2, 0.03, 2.6, -d, '#1b1c1f')
      k.box(0, y + 2.5, d / 2, 2 * half, 0.05, -d, '#141517')
      panel(k, 0, y + 2.24, d + 0.03, 2 * half - 0.16, 0.3, kiteGlass)
      k.box(0, y + 2.04, d + 0.04, 2 * half, 0.09, 0.07, dark)
      glazedLeaf(k, 0, step, d, 0.886, y + 2 - step, dark, 0.62, 0.76, 0.98)
      letters(k, 0, step + 1.35, d + 0.042, [0.56, 0.2], 'Free Press', '#cfd6d8', { font: serif, weight: 500 })
      k.box(0, step - 0.08, d / 2 + 0.05, 2 * half + 0.02, 0.18, -d + 0.1, 'stone:#a39b8a')
      fascia(k, v, y, 'GOOD FOOD')
      for (const s of both) lamp(k, s * (v / 2 - 0.06), y + 2.2, 0.36)
    })
    // Corner block between both boards
    k.box(cx - 1.36, y + 2.72, cz + 0.02, 0.24, 0.46, 0.24, dark)
    lid(k, [[-0.1, side], [-0.1, cz], [cx, 0], [bar, 0], [bar, z], [0, z], [0, side]], y + 2.98, lead)
    lamp(k, bar + 0.3, y + 2.25, z + 0.45)

    // West gable, white over a tarred foot, with the painted sign of the brewery.
    const west: [Vec2, Vec2] = [
        [0, -deep],
        [0, z],
      ],
      span = z + deep
    const lights = [
      { x: span - 1.6, w: 0.86, sill: y + 1.42, head: y + 2.42, cols: 1, rows: 1, rise: 0.12, frost: 0.4, glass: kiteGlass },
      { x: 0.75, w: 0.7, sill: y + 1.3, head: y + 2.5, cols: 1, rows: 1, glass: kiteGlass },
    ] as Light[]
    const foot: [Vec2, Vec2] = [west[0], [0, cz]]
    face(k, ...foot, base, cap, coat, lights)
    const slopeTo = (long: number): [number, number][] => [
      [0, top],
      [long / 2, peak],
      [long, top],
    ]
    gable(k, ...west, cap, slopeTo(span), coat)
    plinth(k, ...foot, base, y + 1.28, tar)
    wall(k, ...west, () => {
      const at = (d: number) => span / 2 - d,
        x = at(4)
      panel(k, x, y + 2.05, 0.006, 2.1, 1.36, '#d9dccf')
      panel(k, x, y + 2.05, 0.004, 2.2, 1.46, '#4c6f86')
      ;(
        [
          ['The FREE PRESS', 0.56, 0.9, 0.2],
          ['BAILEY TEBBUTT', 0.3, 1.9, 0.3],
          ['SPARKLING', 0.1, 0.8, 0.13],
          ['ALES & STOUT', -0.15, 1.75, 0.3],
          ['WINES, SPIRITS', -0.46, 1.85, 0.3],
        ] as [string, number, number, number][]
      ).forEach(([text, d, long, high]) =>
        letters(k, x, y + 2.05 + d, 0.011, [long, high], text, '#3d6b8c', { font: serif })
      )
      // A doorway closed long ago, a faded notice, the oval plaque and the case below it.
      panel(k, at(5.65), y + 1.22, 0.012, 0.76, 2.1, '#cdd2c2')
      k.box(at(5.65), y + 2.3, 0.012, 0.86, 0.07, 0.02, coat)
      panel(k, at(6.35), y + 2.35, 0.005, 0.5, 1.2, '#cfc7ae')
      k.cyl(at(1.02), y + 2.12, 0.02, 0.26, 0.26, 0.03, '#d9cfa4', 14, Math.PI / 2)
      k.cyl(at(1.02), y + 2.12, 0.03, 0.17, 0.17, 0.03, '#7f9159', 12, Math.PI / 2)
      k.box(at(1.05), y + 1.55, 0.03, 0.44, 0.44, 0.05, '#1b1c1f')
      panel(k, at(1.05), y + 1.55, 0.057, 0.34, 0.34, '#d5d5cc')
      k.box(at(4.7), y + 0.35, 0.09, 0.24, 0.42, 0.12, '#8f9496')
    })

    // East gable with its raised letters and a striped awning over the garden.
    const east: [Vec2, Vec2] = [
      [w, z],
      [w, -deep],
    ]
    const small: Light = { x: 4.7, w: 0.84, sill: y + 3.48, head: y + 4.46, cols: 2, rows: 1, rise: 0.12 }
    face(k, ...east, base, y + 2.55, patchy, [
      { x: 4, w: 1.05, sill: y + 1.12, head: y + 2.14, cols: 3, rows: 1, glass: kiteGlass },
    ])
    face(k, ...east, y + 2.55, y + 4.6, patchy, [small])
    gable(k, ...east, y + 4.6, slopeTo(span), patchy)
    wall(k, ...east, () => {
      const at = (d: number) => d - span / 2
      patches(k, span, y + 0.3, (x) => y + 4.9 + 1.5 * (1 - Math.abs(x) / (span / 2)) - 0.2, [
        [at(4), 0.72, y + 0.95, y + 2.3],
        [at(4.7), 0.62, y + 3.3, y + 4.6],
      ])
      ;['THE', 'FREE', 'PRESS'].forEach((text, i) =>
        letters(k, at(1.75), y + 4.0 - i * 0.44, 0.03, [[0.95, 1.12, 1.4][i], 0.42], text, '#f1efe8', { raised: true })
      )
      letters(k, at(1.75), y + 4.42, 0.02, [1.1, 0.17], 'GREENE KING', '#2a2724')
      for (const u of [-0.07, 0.07]) k.ball(at(1.75) + u, y + 4.66 + Math.abs(u) * 0.4, 0.02, 0.09, 0.09, 0.03, '#a2542f')
      // The awning, half rolled in.
      const [l, r] = [at(0.45), at(5.85)],
        n = 27
      k.box((l + r) / 2, y + 2.72, 0.09, r - l, 0.15, 0.18, '#d6d3ca')
      for (let i = 0; i < n; i++) {
        const x = l + ((i + 0.5) / n) * (r - l),
          tint = i % 2 ? '#e9e5dc' : '#a83b41'
        k.box(x, y + 2.62, 0.45, (r - l) / n, 0.02, 0.76, tint, 0.24)
        k.box(x, y + 2.44, 0.82, (r - l) / n, 0.2, 0.02, tint)
      }
      k.box(at(2.75), y + 1.62, 0.03, 0.62, 0.95, 0.05, '#1e2022')
      for (let i = 0; i < 5; i++) k.box(at(2.75), y + 1.92 - i * 0.14, 0.057, 0.44 - 0.07 * (i % 3), 0.03, 0.005, '#b9bdb8')
    })

    // Slates over the house and the wall towards the yard, which carries the name in gilt letters.
    const fall = (peak - top) / (span / 2)
    for (const s of both) {
      const v = s > 0 ? z + 0.18 : -deep - 0.16,
        low = top - fall * 0.17 + 0.03
      slope(k, slates, [-0.06, low, v], [w + 0.06, low, v], [w + 0.06, peak + 0.03, middle], [-0.06, peak + 0.03, middle])
    }
    ridgeTiles(k, -0.06, w + 0.06, -middle, peak + 0.03)
    k.box(w / 2, top - 0.05, z + 0.12, w, 0.11, 0.13, black)
    face(k, [w, -deep], [0, -deep], base, top, 'stock:#b9b8ae', [
      { x: 8.3, w: 1.1, sill: y + 3.5, head: y + 4.55, cols: 2, rows: 1 },
    ])
    wall(k, [w, -deep], [0, -deep], () => {
      k.box(-2.7, y + 4.35, 0.03, 2.5, 0.36, 0.05, '#1d1e20')
      letters(k, -2.7, y + 4.35, 0.058, [2.35, 0.3], 'THE FREE PRESS', gold, { font: serif })
    })
    chimney(k, 0.42, -middle, [0.66, 1.45], y + 5.9, y + 7.75, [red, red, '#7c4030'], 'stock:#aaa695', 0.72)
    chimney(k, 5.5, -middle + 0.15, [1.15, 0.72], y + 6.1, y + 7.5, [buff, buff], 'stock:#aaa695', 0.72)

    // Flat rooms behind: brick towards the alley and the garden.
    const flat = y + 3.15,
      ring: Vec2[] = [
        [w, -deep],
        [9.77, -12.51],
        [5.59, -12.54],
        [5.65, -17.23],
        [0.08, -17.2],
        [0, -deep],
      ]
    const openings: (Light[] | undefined)[] = [
      [
        { x: 1.5, w: 1.1, sill: y + 1, head: y + 2.2, cols: 2, rows: 1 },
        { x: 3.3, w: 0.95, sill: y + 0.2, head: y + 2.2, cols: 1, rows: 1 },
      ],
      [{ x: 2.1, w: 1.2, sill: y + 1.1, head: y + 2.2, cols: 2, rows: 1 }],
      [{ x: 2.3, w: 1.2, sill: y + 1, head: y + 2.2, cols: 2, rows: 1 }],
    ]
    for (let i = 0; i < 5; i++) {
      const [a, b] = [ring[i], ring[i + 1]]
      if (i < 4) face(k, a, b, base, flat, 'stock:#c4bda6', openings[i])
      else {
        const g = grade(-0.3, -11.3) + 0.06
        brick(k, a, b, base, flat, 'stock:#c4bda6', [opening(5.6, 0.9, g, g + 2.05, 0.12)], (o: Opening) => {
          k.box(o.x, (o.sill + o.head) / 2, -0.1, 0.9, 2.05, 0.05, '#2c2f31')
          for (let j = -2; j <= 2; j++) k.box(o.x + j * 0.16, (o.sill + o.head) / 2, -0.07, 0.012, 2, 0.012, '#17191a')
        })
      }
      coping(k, a, b, flat - 0.02, 'stock:#a39c88', 0.24, 0.09)
    }
    lid(k, ring, flat - 0.16, lead)
    k.box(3, flat + 0.25, -10.4, 1.3, 0.75, 0.9, '#b9bcba')
    k.box(2.4, flat + 0.05, -14, 1.2, 0.45, 1.2, dim)
    downpipe(k, w - 0.12, z, y + 0.1, top - 0.1)
    wall(k, ...west, () => {
      // Hanging sign on the corner: a red picture between two irons.
      k.at(span / 2 - 0.1, y + 3.9, 0, 0, () => {
        k.box(0, 0.62, 0.45, 0.04, 0.05, 0.95, iron)
        k.box(0, -0.1, 0.5, 0.05, 1.08, 0.8, '#1d1e20')
        for (const s of both)
          k.at(s * 0.027, -0.1, 0.5, (s * Math.PI) / 2, () => {
            panel(k, 0, 0.08, 0.002, 0.68, 0.74, '#d9742c')
            k.ball(0, 0.12, 0.004, 0.2, 0.24, 0.008, '#2a1d18')
            k.box(0, -0.14, 0.006, 0.4, 0.1, 0.008, '#7d2a1d')
            k.sign(0, -0.42, 0.003, 0.72, 0.17, 'THE FREE PRESS', '#1d1e20', '#dcb562', 0, { font: serif, border: false, height: 0.6, pixelsPerMetre: 340 })
          })
      })
    })

    // Tables in the garden beside the pavement.
    for (const [[u, v], yaw] of pressTables) k.at(u, grade(u, v), v, yaw, () => table(k))
  })
  return true
}
