import type { Kit } from '../kit'
import { sashes } from '../regional/ainsworthParts'
import {
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// 79 Ainsworth Street, the corner shop at the south end of the terrace. White upper floor over
// a green shopfront across the whole front. The name of the present tenant is not confirmed,
// so the fascia stays blank.
// Seen on: https://capturingcambridge.org/sturton-town/ainsworth-street/79-ainsworth-street/
// (old photographs of the front) and https://capturingcambridge.org/sturton-town/ainsworth-street/81-ainsworth-street/
// (the south gable, online since 2021). Colours of the shopfront follow the old photographs.
const white = coat('board:#e6e4dc'),
  grey = coat('board:#d5d2c9'),
  slates = coat('slate:#66686d')
const green = '#2b4a3b',
  brown = '#5b4030',
  frame = '#efede6',
  iron = '#232427'
const eaves = 6.2,
  top = 8.3,
  head = 2.62
const front: Bands = [
    [0.12, coat('board:#5d5c58')],
    [2.9, coat('board:#2b4a3b')],
    [99, white],
  ],
  plain: Bands = [
    [0.3, coat('board:#a19d94')],
    [99, grey],
  ]

/** Shop window of two by two lights over a panelled base. */
function display(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o,
    z = -deep
  sheet(k, x - w / 2, x + w / 2, low, top, z + 0.01, 'plateGlass:#b9cbce')
  // A pale blind hangs half way down inside.
  sheet(k, x - w / 2 + 0.05, x + w / 2 - 0.05, top - 0.72, top - 0.04, z - 0.026, '#a9aca6')
  for (const e of [-1, 0, 1])
    k.box(x + e * (w / 2 - 0.035), (low + top) / 2, z + 0.05, 0.07, top - low, 0.09, green)
  for (const y of [low + 0.035, top - 0.035, top - 0.52]) k.box(x, y, z + 0.05, w, 0.06, 0.085, green)
  k.box(x, low - 0.03, 0.02, w + 0.1, 0.07, 0.16, dim(green, 1.15))
}
function shop(k: Kit, s: Site) {
  const w = s.width
  const step = s.grade(w / 2, 0.2) + 0.12
  const windows = [opening(1.47, 2.2, 0.82, head, 0.1), opening(w - 1.47, 2.2, 0.82, head, 0.1)],
    way = opening(w / 2, 0.98, step, head, 0.42)
  const beds = [opening(1.62, 1.05, 3.95, 5.45, 0.11), opening(4.3, 1.05, 3.95, 5.45, 0.11)]
  wall(k, s, [0, 0], [w, 0], { tops: eaves, bands: front, ops: [...windows, way, ...beds] }, () => {
    sashes(k, beds, { frame, lights: 2, stone: frame, head: 0 })
    for (const o of windows) {
      display(k, o)
      // Stall riser with two raised panels.
      const low = s.grade(o.x, 0.2) - 0.05
      k.box(o.x, (low + o.low - 0.06) / 2, 0.03, o.w + 0.14, o.low - 0.06 - low, 0.06, green)
      for (const e of [-0.54, 0.54]) {
        k.box(o.x + e, 0.44, 0.063, 0.92, 0.46, 0.01, dim(green, 0.72))
        k.box(o.x + e, 0.44, 0.07, 0.84, 0.38, 0.012, dim(green, 1.08))
      }
    }
    // Pilasters, frieze and cornice.
    for (const x of [0.17, w / 2 - 0.6, w / 2 + 0.6, w - 0.17]) {
      k.box(x, (head + 0.05) / 2, 0.055, 0.2, head + 0.15, 0.11, green)
      k.box(x, 0.12, 0.07, 0.24, 0.36, 0.14, dim(green, 0.9))
      k.box(x, head + 0.02, 0.09, 0.24, 0.12, 0.18, dim(green, 1.12))
    }
    k.box(w / 2, head + 0.3, 0.07, w - 0.08, 0.46, 0.14, green)
    k.box(w / 2, head + 0.29, 0.144, w - 0.5, 0.33, 0.012, dim(green, 1.1))
    k.box(w / 2, head + 0.57, 0.14, w, 0.08, 0.3, green)
    k.box(w / 2, head + 0.625, 0.15, w + 0.04, 0.035, 0.34, '#7f8588')
    // Glazed brown door back in its lobby.
    const { x, w: wide, low, top: high, deep } = way,
      z = -deep
    for (const e of [-1, 1])
      k.box(x + e * (wide / 2 - 0.035), (low + high) / 2, z + 0.05, 0.07, high - low, 0.1, green)
    k.box(x, high - 0.42, z + 0.05, wide - 0.14, 0.07, 0.1, green)
    sheet(k, x - 0.42, x + 0.42, high - 0.385, high, z + 0.02, 'plateGlass:#b9cbce')
    k.box(x, low + 0.39, z + 0.03, wide - 0.14, 0.78, 0.05, brown)
    k.box(x, high - 0.5175, z + 0.03, wide - 0.14, 0.125, 0.05, brown)
    for (const e of [-1, 1])
      k.box(x + e * 0.36, (low + high + 0.2) / 2, z + 0.03, 0.12, high - 1.36 - low, 0.05, brown)
    sheet(k, x - 0.3, x + 0.3, low + 0.78, high - 0.58, z + 0.03, 'plateGlass:#b9cbce')
    k.box(x, low + 0.42, z + 0.058, 0.58, 0.44, 0.012, dim(brown, 0.8))
    k.box(x + 0.34, low + 1.02, z + 0.075, 0.03, 0.2, 0.04, '#b9a56a')
    k.box(x, step / 2 - 0.1, -deep / 2 + 0.06, wide, step + 0.18, deep + 0.22, '#aaa69c')
    k.at(x, step, -0.1, 0, () => salon(k, w - 0.36))
    pipe(k, w - 0.08, head + 0.7, eaves - 0.2, 0.07, '#d8d6cf')
  })
}
// 79 Ainsworth Street. Manicure stations and polish racks inferred from the
// services at https://annet-nails-with-soul.book.app/book-now/customer.
function salon(k: Kit, w: number) {
  lining(k, w, 2.81, 5.23, '#dfc9b8', '#baa58b')
  const brass = 'metal:#b59163'
  const shades = ['#a13c4c', '#cf7864', '#edcece', '#76578b', '#3f625f', '#754456', '#ba5655']
  k.at(-0.54, 0, -4.34, 0, () => counter(k, 2.05, '#b68a83', frame))
  for (const s of [-1, 1]) {
    const a = s * 1.42
    // Small bottles in a mounted rack with dark lacquer caps.
    k.box(a, 1.71, -5.139, 2.09, 1.41, 0.08, green)
    for (let j = 0; j < 4; j++) {
      const y = 1.123 + j * 0.317
      k.box(a, y, -4.988, 1.94, 0.034, 0.23, frame)
      for (let i = 0; i < 10; i++) {
        const x = a + (i - 4.5) * 0.186
        k.box(x, y + 0.08, -4.96, 0.106, 0.126, 0.096, shades[(j * 2 + i + s + 1) % shades.length])
        k.box(x, y + 0.185, -4.96, 0.056, 0.084, 0.055, iron)
      }
    }
    k.at(a, 0, s < 0 ? -2.54 : -1.49, s * 0.17, () => {
      k.box(0, 0.772, 0, 1.25, 0.074, 0.58, frame)
      k.box(0, 0.847, 0, 0.43, 0.076, 0.21, '#c5968c')
      for (const e of [-1, 1]) {
        k.box(e * 0.5, 0.37, 0, 0.17, 0.74, 0.5, frame)
        k.cyl(0, 0.035, e * 0.68, 0.19, 0.23, 0.07, brass, 10)
        k.cyl(0, 0.25, e * 0.68, 0.036, 0.052, 0.37, brass, 8)
        k.cyl(0, 0.47, e * 0.68, 0.25, 0.24, 0.11, '#b7807b', 10)
        k.box(0, 0.7, e * 0.87, 0.43, 0.42, 0.1, '#ac7775', e * 0.12)
      }
      k.rod(-0.54, 0.81, 0, -0.49, 1.33, 0, 0.019, brass, 6)
      k.rod(-0.49, 1.33, 0, 0.09, 1.27, 0, 0.026, frame, 6)
      k.box(-0.12, 1.246, 0, 0.39, 0.02, 0.083, 'light:#fff3d5', 0, 0, -0.1)
      for (const x of [0.33, 0.47]) {
        k.cyl(x, 0.867, 0.1, 0.045, 0.045, 0.118, shades[x > 0.4 ? 3 : 0], 8)
        k.cyl(x, 0.96, 0.1, 0.024, 0.025, 0.068, iron, 8)
      }
    })
  }
}

function rest(k: Kit, s: Site) {
  const [, , far, near] = s.ring
  const deep = -near[1]
  // The free gable to the south has no window in the photograph.
  wall(k, s, near, [0, 0], { tops: [[0, eaves], [deep / 2, top], [deep, eaves]], bands: plain, phase: 8 }) // prettier-ignore
  const back = [opening(1.05, 0.9, 4, 5.3, 0.11)]
  wall(k, s, far, near, { tops: eaves, bands: plain, ops: back, phase: 16 }, () =>
    sashes(k, back, { frame, lights: 1, stone: frame, head: 0 })
  )
  const slope = { eaves, run: 3.24, rise: top - eaves, out: 0.2, paint: slates, trim: '#dedbd2', gutter: iron }
  pitch(k, s, [0, 0], [s.width, 0], { ...slope, ends: [0.08, 0] })
  pitch(k, s, far, near, { ...slope, ends: [0, 0.08] })
  ridge(k, [-0.08, top, -3.23], [s.width, top, -3.25], '#54565a')
  onEdge(
    k,
    near,
    [0, 0],
    (w) =>
    verge(k, [[-0.2, eaves - 0.13], [w / 2, top], [w + 0.2, eaves - 0.13]], 0.04, '#dedbd2', 0.16, 0.08) // prettier-ignore
  )
  // Upper gable towards the lower terrace.
  wall(k, s, [s.width, 0], far, { tops: [[0, eaves], [3.26, top], [6.53, eaves]], bands: plain, base: 5 }) // prettier-ignore
}

const model: BuildingDetail = {
  id: 'w37799369',
  name: '79 Ainsworth Street',
  tenantUnverified: true,
  view: [1680.4, 229.4, 1673.2, 223.6, 2.9],
  mass(k, building) {
    onFront(k, building, 0, (s) => {
      shop(k, s)
      rest(k, s)
    })
    return true
  },
}
export default model
