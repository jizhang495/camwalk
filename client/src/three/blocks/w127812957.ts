import type { Kit } from '../kit'
import { on, pane, pierced, sash, type Hole } from '../regional/groveParts'
import { coat } from '../regional/homeFinish'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { cover, strip } from '../regional/wallFrame'
import { bistro, lining } from './displayJoinery'
import { brassPendant, pubBar } from './stAndrewBar'
import type { BuildingDetail } from './types'

// The landlord's photos and Pubs Galore 457120 and 457121 (posted October 2025)
// show the clock over the recessed wing. The middle bay has a fanlight motif
// in the glazing and the entrance is on the return.
// https://www.sirisaacnewton-cambridge.co.uk/gallery/
// https://www.pubsgalore.co.uk/pubpictures/2705/
const brick = 'stock:#e2bda0:#a88e77:0.7',
  red = 'brick:#986a58:#806a5e:0.62',
  cream = '#f3ede3',
  blue = 'paintedStock:#4a97a5',
  bottle = '#163e37',
  iron = '#272b2d'
const eaves = 5.18,
  ridge = 6.9,
  low = 4.42
const glass = 'plateGlass:#9baab0'

function barWindow(k: Kit, { x, w, y, h }: Hole, n: number) {
  const l = x - w / 2
  sash(k, x, y, w, h, -0.14, {
    cols: 1,
    rows: 1,
    rail: false,
    paint: cream,
    fine: true,
    frame: 0.065,
    glass: y > 3 ? 'glass:#4d5051' : glass,
  })
  for (let i = 1; i < n; i++) k.box(l + (w * i) / n, y + h / 2, -0.083, 0.059, h, 0.085, cream)
  k.box(x, y + h - 0.41, -0.083, w, 0.059, 0.085, cream)
  k.box(x, y - 0.047, -0.035, w + 0.14, 0.093, 0.248, cream)
}

// Tables by tall windows, cast iron posts and a dark timber bar seen through
// the closed joinery. The depth and positions of the fittings are estimates.
function room(k: Kit, w: number, places: number[]) {
  lining(k, w, 2.69, 5.73, '#675d54', '#623e37')
  k.at(0.53, 0, -4.08, 0, () => pubBar(k, 3.3, '#514337'))
  for (const x of places) {
    k.at(x, 0, -1.09, 0, () => bistro(k, '#593b2a', '#763735'))
    k.at(x, 0, -1.09, 0, () => brassPendant(k, 2.69, bottle))
  }
  for (const x of [-2.04, 2.04]) k.cyl(x, 1.33, -2.2, 0.078, 0.092, 2.7, iron, 8)
}

/** The coping follows the same arc as both faces of the parapet. */
function curvedHead(k: Kit, x: number, w: number, y: number, rise: number, z: number, wall: string) {
  const radius = ((w * w) / 4 + rise ** 2) / (2 * rise),
    half = Math.asin(w / (2 * radius))
  const at = (j: number, depth: number, extra = 0): P3 => {
    const a = half * (j / 6 - 1),
      r = radius + extra
    return [x + r * Math.sin(a), y + rise - radius + r * Math.cos(a), depth]
  }
  const stone = 'stone:#a5937d'
  for (let i = 0; i < 12; i++) {
    const a = at(i, z),
      b = at(i + 1, z),
      c = at(i + 1, z - 0.31),
      d = at(i, z - 0.31)
    const A = at(i, z, 0.11),
      B = at(i + 1, z, 0.11),
      C = at(i + 1, z - 0.31, 0.11),
      D = at(i, z - 0.31, 0.11)
    k.tri([x, y, z], b, a, wall)
    k.tri([x, y, z - 0.31], d, c, wall)
    sheet(k, [a, b, B, A], stone)
    sheet(k, [c, d, D, C], stone)
    sheet(k, [A, B, C, D], stone)
    if (!i) sheet(k, [a, A, D, d], stone)
    if (i === 11) sheet(k, [b, c, C, B], stone)
  }
}

function street(k: Kit, w: number, base: number) {
  const bays = [1.13, 3.86, 7.15]
  const holes = bays.flatMap((x, i) => [
    { x, w: [1.07, 2.24, 2.08][i], y: 0.72, h: 1.63, deep: 0.14 },
    { x, w: [1.13, 1.47, 1.61][i], y: 3.34, h: 1.33, deep: 0.14 },
  ])
  pane(k, 0, w, base, 0.51, 0, 'brick:#8f786a')
  pierced(k, [0, w], [0.51, eaves], blue, holes)
  holes.forEach((hole, i) => barWindow(k, hole, i < 2 ? 2 : i === 2 ? 4 : 3))
  k.at(w / 2, 0, -0.14, 0, () =>
    room(
      k,
      w - 0.16,
      bays.map((x) => x - w / 2)
    )
  )
  const mid = bays[1]
  for (const x of [mid - 1.68, mid + 1.68]) {
    k.box(x, 2.63, 0.036, 0.37, 5.34, 0.16, red)
    for (let v = 0.19; v < 5; v += 0.36) k.box(x, v, 0.058, 0.46, 0.15, 0.18, red)
    k.box(x, 5.06, 0.11, 0.57, 0.14, 0.33, 'stone:#9f937e')
  }
  // Low curved pediment, with a smaller triangular moulding below.
  k.box(mid, 5.17, 0.08, 3.93, 0.19, 0.41, 'stone:#99866f')
  curvedHead(k, mid, 3.5, 5.23, 0.86, 0.18, 'stone:#b59e80')
  for (const s of [-1, 1]) strip(k, [mid, 5.01, 0.075], [mid + s * 0.67, 4.77, 0.075], 0.065, 0.096, '#2e7884')
  k.box(mid, 4.76, 0.06, 1.63, 0.061, 0.14, '#2e7884')
  k.box(mid, 2.68, 0.135, 3.86, 0.57, 0.19, bottle)
  k.sign(mid, 2.68, 0.24, 3.62, 0.44, 'SIR ISAAC NEWTON', bottle, cream, 0, {
    font: 'Arial,sans-serif',
    height: 0.77,
    border: false,
  })
  const pt = (j: number): P3 => [
    mid + 0.245 * Math.cos((j * Math.PI) / 8),
    1.72 + 0.245 * Math.sin((j * Math.PI) / 8),
    -0.021,
  ]
  for (let i = 0; i < 16; i++) {
    k.rod(...pt(i), ...pt(i + 1), 0.018, cream, 5)
  }
  for (const x of [0.19, w - 0.42]) k.cyl(x, 2.54, 0.065, 0.059, 0.059, 5.29, iron, 7)
  for (let x = 0.31; x < w; x += 0.435)
    if (Math.abs(x - mid) > 1.99) k.box(x, 5.01, 0.098, 0.083, 0.16, 0.22, cream)
  k.box(w / 2, eaves, 0.086, w + 0.06, 0.14, 0.28, iron)
}

function clockBay(k: Kit, w: number, base: number) {
  const x = 2.3
  const windows = [1.04, 3.45].map((x) => ({ x, w: 1.77, y: 0.68, h: 1.62, deep: 0.14 }))
  pierced(k, [0, 4.64], [base, low], brick, windows)
  for (const win of windows) barWindow(k, win, 3)
  k.at(x, 0, -0.14, 0, () => {
    lining(k, 4.44, 2.66, 4.47, '#88735d', '#6e413e')
    k.at(0, 0, -1.32, 0, () => bistro(k, '#5a4135', '#813e38'))
  })
  sheet(
    k,
    [
      [0, low, 0],
      [4.64, low, 0],
      [x, 5.24, 0],
    ],
    brick
  )
  k.box(x, 3.65, 0.14, 1.67, 1.99, 0.36, '#367a87')
  sash(k, x, 2.79, 1.36, 1.76, 0.33, { paint: cream, frame: 0.055, cols: 3, rows: 4 })
  for (const s of [-1, 1]) strip(k, [x, 4.97, 0.21], [x + s * 0.91, 4.63, 0.21], 0.096, 0.39, '#276b75')
  k.box(x, 5.43, 0.06, 1.56, 1.24, 0.34, 'metal:#949692')
  k.cyl(x, 5.79, 0.08, 0.78, 0.78, 0.44, 'metal:#9c9d96', 24, Math.PI / 2)
  k.cyl(x, 5.79, 0.32, 0.59, 0.59, 0.058, bottle, 24, Math.PI / 2)
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6
    k.box(x + 0.514 * Math.cos(a), 5.79 + 0.514 * Math.sin(a), 0.36, 0.059, 0.025, 0.018, '#c9b477', 0, 0, a)
  }
  k.rod(x, 5.79, 0.381, x - 0.29, 5.96, 0.381, 0.027, '#e8d99d')
  k.rod(x, 5.79, 0.38, x + 0.29, 6.12, 0.38, 0.023, '#e8d99d')
  k.box(x, 2.44, 0.64, 4.58, 0.078, 1.39, '#146958', 0.18)
  k.box(x, 2.29, 1.31, 4.58, 0.105, 0.079, cream)
  // Single storey glazed link beside the clock tower.
  pane(k, 4.64, w, base, low, 0, brick)
  pane(k, 4.65, w, 0.37, 2.39, 0.044, 'glass:#414648')
  for (const u of [4.71, 5.53, 6.33, w - 0.05]) k.box(u, 1.41, 0.078, 0.072, 2.11, 0.09, cream)
  k.box((w + 4.64) / 2, 2.79, 0.095, w - 4.54, 0.71, 0.22, cream)
}

function entrance(k: Kit, w: number, base: number, floor: number) {
  const x = w / 2
  pierced(k, [0, w], [base, eaves], blue, [{ x, w: 1.34, y: floor, h: 2.4, deep: 0.23, back: bottle }])
  pane(k, x - 0.52, x + 0.52, floor + 0.83, floor + 2.27, -0.2, 'glass:#344548')
  k.box(x, floor + 2.04, -0.15, 1.11, 0.075, 0.08, cream)
  k.box(x + 0.49, floor + 1.08, -0.116, 0.035, 0.22, 0.08, 'metal:#bd9f66')
  k.box(x, floor - 0.057, 0, 1.58, 0.15, 0.55, 'stone:#b9afa3')
  k.box(x, 2.69, 0.23, 1.77, 0.13, 0.56, bottle)
  k.box(x, 3.66, 0.09, 0.93, 1.43, 0.17, bottle)
  k.sign(x, 3.72, 0.188, 0.81, 0.22, 'NEWTON', 'transparent', cream, 0, { border: false })
  for (const u of [x - 0.96, x + 0.96]) {
    k.cyl(u, 2.15, 0.16, 0.088, 0.068, 0.24, 'light:#f4e6bf', 5)
    k.cyl(u, 2.34, 0.16, 0.035, 0.135, 0.14, iron, 5)
  }
  // Short swept parapet above the doorway.
  curvedHead(k, x, w, eaves, 0.88, 0, blue)
}

export default {
  id: 'w127812957',
  name: 'Sir Isaac Newton',
  view: [-371.9, -1032.9, -365.3, -1039, 3.12],
  wall: brick,
  roof: 'slate:#66646a',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 10) return false
    const p = site.points
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      k.at(-w / 2, 0, 0, 0, () => {
        if (i === 0) return clockBay(k, w, base)
        if (i === 1) return entrance(k, w, base, threshold(k, site, face, 0) + 0.05)
        if (i === 2) return street(k, w, base)
        const h = i < 5 ? eaves : low
        const n = i === 3 ? 0 : Math.floor(w / 3.2)
        const windows = Array.from({ length: n }, (_, j) => ({
          x: (w * (j + 0.5)) / n,
          y: 1.08,
          w: 1.34,
          h: 1.32,
          deep: 0.12,
        }))
        pierced(k, [0, w], [base, h], brick, windows)
        for (const { x, y, w, h } of windows)
          sash(k, x, y, w, h, -0.12, { paint: cream, cols: 2, rows: 1, rail: false })
        if (i === 3)
          sheet(
            k,
            [
              [0, eaves, 0],
              [w, eaves, 0],
              [w / 2, ridge, 0],
            ],
            brick
          )
        k.box(w / 2, h - 0.01, 0, w + 0.06, 0.14, 0.21, iron)
      })
    })
    // The main ridge runs along the street between the two blue stacks.
    on(k, p[5], p[2], (w) =>
      sheet(
        k,
        [
          [0, low, 0],
          [w, low, 0],
          [w, eaves, 0],
          [w / 2, ridge, 0],
          [0, eaves, 0],
        ],
        blue
      )
    )
    const at = (i: number, h: number): P3 => [p[i][0], h, p[i][1]]
    const peak = (a: number, b: number): P3 => [(p[a][0] + p[b][0]) / 2, ridge, (p[a][1] + p[b][1]) / 2]
    const a = peak(2, 5),
      b = peak(3, 4)
    const slate = coat('slate:#6e6964')
    cover(k, [at(2, eaves), at(3, eaves), b, a], slate)
    cover(k, [at(4, eaves), at(5, eaves), a, b], slate)
    strip(k, a, b, 0.13, 0.17, '#5a5450')
    on(k, p[2], p[3], (w) => {
      for (const x of [0.98, w - 0.76]) {
        const top = x < 2 ? 8 : 8.45
        k.box(x, (5.31 + top) / 2, -3.32, 0.68, top - 5.31, 0.78, blue)
        for (const y of [top - 0.38, top]) k.box(x, y, -3.32, 0.76, 0.088, 0.86, red)
        if (x > 2) k.cyl(x, top + 0.19, -3.32, 0.109, 0.127, 0.39, '#a39685', 8)
      }
    })
    // Estimated low roof over the former yard. The clock gable and small
    // flat-topped link step back from the taller street frontage.
    const hub: P3 = [-365.9, 5.32, -1051.7]
    const rim: P3[] = [
      ...[5, 6, 7, 8, 9, 0].map((i) => at(i, low)),
      [-372.36, 5.24, -1048.39],
      [-370.69, low, -1046.75],
      at(1, low),
      at(2, low),
    ]
    rim.forEach((q, j) => cover(k, [q, rim[(j + 1) % rim.length], hub], slate))
    return true
  },
} satisfies BuildingDetail
