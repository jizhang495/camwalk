import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Hole } from './franklinRange'
import { coat } from './homeFinish'
import { plane, ribbon, sides, type Point } from './newnhamLibrary'
import {
  black,
  capping,
  dark,
  eaves,
  footing,
  gable,
  glass,
  run,
  slopes,
  threshold,
  walled,
} from './newnhamWalk'
import { surgery, surgeryRing, surgeryWalls } from './newnhamWalkPlan'

// Newnham Walk Surgery: one storey of pale brick under low roofs of stone
// tiles, with timber windows close under wide eaves and a glazed or boarded
// triangle in the head of each hip. See blocks/w119609784.ts for the sources.
const wall = coat('gault:#b69a7c')
export const brick = wall.tint,
  tile = 'slate:#c3bbad'
const newer = 'slate:#9ba1a7',
  coping = 'stone:#d8cbb4',
  oak = 'matte:#8b6a4a',
  green = 'enamel:#24403c',
  boards = 'matte:#6d777b',
  soffit = 'matte:#43372c',
  lead = '#878b8d',
  red = 'matte:#b4634a'
const { north, spine, south, bins } = surgeryWalls

// Edges of the roofs, all with the same pitch and the same eaves.
const eave = 2.3,
  pitch = 0.8
const h = (reach: number) => eave + pitch * reach
const s = { n: 13.1, s: 25.8, e: 0.85, w: -16.65, ridge: 19.45 },
  o = { n: -0.25, s: 9.15, e: 0.95, w: -13, ridge: 4.45 },
  m = { e: -2.25, w: -11.15, ridge: -6.7 }
/** The upright triangles stand back from the ends of the ridges. */
const heads = { south: { east: -3.25, west: -12.55 }, north: -0.7, verge: 0.35 }

function roofs(k: Kit) {
  const verge = heads.south.east + heads.verge,
    far = heads.south.west - heads.verge,
    near = heads.north + heads.verge
  const deepS = s.e - verge,
    deepW = far - s.w,
    deepN = o.e - near
  const inS = m.e - m.ridge
  slopes(
    k,
    [
      [(_, v) => h(s.s - v), [[s.w, s.s], [s.e, s.s], [verge, s.s - deepS], [verge, s.ridge], [far, s.ridge], [far, s.s - deepW]]], // prettier-ignore
      [
        (_, v) => h(v - s.n),
        [[s.e, s.n], [verge, s.n + deepS], [verge, s.ridge], [m.ridge, s.ridge], [m.ridge, s.n + inS], [m.e, s.n]], // prettier-ignore
        [[s.w, s.n], [far, s.n + deepW], [far, s.ridge], [m.ridge, s.ridge], [m.ridge, s.n + inS], [m.w, s.n]], // prettier-ignore
      ],
      [(u) => h(s.e - u), [[s.e, s.n], [s.e, s.s], [heads.south.east, s.s - s.e + heads.south.east], [heads.south.east, s.n + s.e - heads.south.east]]], // prettier-ignore
      [(u) => h(u - s.w), [[s.w, s.n], [s.w, s.s], [heads.south.west, s.s + s.w - heads.south.west], [heads.south.west, s.n - s.w + heads.south.west]]], // prettier-ignore
      [
        (_, v) => h(v - o.n),
        [[o.e, o.n], [near, o.n + deepN], [near, o.ridge], [m.ridge, o.ridge], [m.ridge, o.n + inS], [m.e, o.n]], // prettier-ignore
        [[o.w, o.n], [o.w, o.ridge], [m.ridge, o.ridge], [m.ridge, o.n + inS], [m.w, o.n]], // prettier-ignore
      ],
      [
        (_, v) => h(o.s - v),
        [[o.e, o.s], [near, o.s - deepN], [near, o.ridge], [m.ridge, o.ridge], [m.ridge, o.s - inS], [m.e, o.s]], // prettier-ignore
        [[o.w, o.s], [o.w, o.ridge], [m.ridge, o.ridge], [m.ridge, o.s - inS], [m.w, o.s]], // prettier-ignore
      ],
      [(u) => h(o.e - u), [[o.e, o.n], [o.e, o.s], [heads.north, o.s - o.e + heads.north], [heads.north, o.n + o.e - heads.north]]], // prettier-ignore
      [
        (u) => h(m.e - u),
        [
          [m.e, o.s],
          [m.e, s.n],
          [m.ridge, s.n + inS],
          [m.ridge, o.s - inS],
        ],
      ],
      [
        (u) => h(u - m.w),
        [
          [m.w, o.s],
          [m.w, s.n],
          [m.ridge, s.n + inS],
          [m.ridge, o.s - inS],
        ],
      ],
    ],
    tile
  )
  // The wing of about 2000 has a smoother, bluer slate.
  slopes(
    k,
    [
      [
        (u) => h(m.e - u),
        [
          [m.e, o.n],
          [m.ridge, o.n],
          [m.ridge, o.n + inS],
        ],
      ],
      [
        (u) => h(u - m.w),
        [
          [m.w, o.n],
          [m.ridge, o.n],
          [m.ridge, o.n + inS],
        ],
      ],
    ],
    newer
  )
  // Red ridge tiles, and lead in the valleys that can be seen from the car park.
  const topS = h(s.s - s.ridge) + 0.03,
    topO = h(o.s - o.ridge) + 0.03,
    topM = h(inS) + 0.03
  capping(k, [far, topS, s.ridge], [verge, topS, s.ridge], red)
  capping(k, [o.w, topO, o.ridge], [near, topO, o.ridge], red)
  capping(k, [m.ridge, topM, o.s - inS], [m.ridge, topM, s.n + inS], red)
  capping(k, [m.ridge, topM, o.n - 0.02], [m.ridge, topM, o.n + inS], red)
  k.box(m.ridge, topM + 0.04, o.n + 0.16, 0.26, 0.24, 0.34, red)
  const valley = (a: Vec2, b: Vec2) => k.rod(a[0], eave, a[1], b[0], h(inS), b[1], 0.045, lead, 6)
  valley([m.e, s.n], [m.ridge, s.n + inS])
  valley([m.e, o.s], [m.ridge, o.s - inS])
  valley([m.e, o.n], [m.ridge, o.n + inS])
  valley([m.w, s.n], [m.ridge, s.n + inS])
  // Dark boarded eaves with black gutters.
  const edge = (a: Vec2, b: Vec2, over: number) =>
    eaves(k, a, b, eave - 0.14, over, { fascia: green, soffit, high: 0.1 })
  edge([s.w, s.s], [s.e, s.s], s.s - south.south)
  edge([s.e, s.s], [s.e, s.n], s.e)
  edge([s.e, s.n], [m.e, s.n], south.north - s.n)
  edge([m.w, s.n], [s.w, s.n], south.north - s.n)
  edge([s.w, s.n], [s.w, s.s], south.west - s.w)
  edge([m.e, s.n], [m.e, o.s], m.e - spine.east)
  edge([m.w, o.s], [m.w, s.n], spine.west - m.w)
  edge([m.e, o.s], [o.e, o.s], o.s - north.south)
  edge([o.w, o.s], [m.w, o.s], o.s - north.south)
  edge([o.e, o.s], [o.e, o.n], o.e)
  edge([o.e, o.n], [m.e, o.n], north.north - o.n)
  edge([m.w, o.n], [o.w, o.n], north.north - o.n)
}

/** Green boards along the edges of a gable, and the underside of the tiles behind them. Z is the plane of its wall. */
function verges(k: Kit, half: number, foot: number, apex: number, out: number) {
  for (const t of sides) {
    ribbon(k, [[t * half, foot - 0.12], [0, apex - 0.12]], out - 0.03, 0.2, 0.06, green) // prettier-ignore
    plane(k, [[t * half, foot - 0.03, 0], [t * half, foot - 0.03, out], [0, apex - 0.03, out], [0, apex - 0.03, 0]], soffit) // prettier-ignore
  }
  k.box(0, apex - 0.24, out - 0.02, 0.09, 0.34, 0.09, '#d9d8d0')
}
/** Upright triangle in the head of a hip: timber lights, or boards. */
function head(k: Kit, u: number, v: number, turn: number, low: number, top: number, glazed: boolean) {
  const half = (top - low) / pitch
  k.at(u, 0, v, turn, () => {
    const line = (y: number) => (top - y) / pitch
    gable(k, [[-half, low], [half, low], [0, top - 0.02]], 0, glazed ? 'glass:#46545c' : boards) // prettier-ignore
    k.box(0, low + 0.03, 0.05, 2 * half - 0.06, 0.09, 0.12, glazed ? oak : lead)
    verges(k, half + 0.36, low - 0.36 * pitch, top, heads.verge)
    if (glazed) {
      for (const f of [-0.63, -0.2, 0.2, 0.63]) {
        const x = f * half,
          y = top - Math.abs(x) * pitch
        k.box(x, (low + y) / 2, 0.04, 0.085, y - low - 0.05, 0.09, oak)
      }
      for (const t of sides) ribbon(k, [[t * (half - 0.1), low + 0.02], [0, top - 0.1]], 0.045, 0.1, 0.1, oak) // prettier-ignore
      k.box(0, low + (top - low) * 0.5, 0.035, 2 * line(low + (top - low) * 0.5) - 0.1, 0.05, 0.07, oak)
    } else {
      for (const f of [-0.42, 0, 0.42]) {
        const x = f * half,
          y = top - Math.abs(x) * pitch
        k.box(x, (low + y) / 2, 0.005, 0.02, y - low - 0.06, 0.014, '#50595d')
      }
      k.box(-0.08, top - 0.72, 0.06, 0.18, 0.26, 0.12, '#8b9091')
    }
  })
}

/** Row of timber lights between brick, from the sill to the eaves. */
function lights(k: Kit, x0: number, x1: number, low: number, high: number, count: number, seed = 0) {
  const w = x1 - x0,
    z = -0.1,
    y = (low + high) / 2
  k.box((x0 + x1) / 2, y, z - 0.05, w, high - low, 0.03, glass)
  // Blinds at different heights.
  for (let i = 0; i < count; i++) {
    const drop = [0, 0.32, 0, 0.55, 0, 0.2][(i + seed) % 6] * (high - low)
    if (drop) k.box(x0 + ((i + 0.5) * w) / count, high - drop / 2, z - 0.03, w / count - 0.1, drop, 0.01, 'glass:#b9b6a8') // prettier-ignore
  }
  for (let i = 0; i <= count; i++) {
    const x = Math.min(x1 - 0.045, Math.max(x0 + 0.045, x0 + (i * w) / count))
    k.box(x, y, z, 0.09, high - low, 0.11, oak)
  }
  for (const v of [low + 0.04, high - 0.04]) k.box((x0 + x1) / 2, v, z + 0.003, w, 0.08, 0.1, oak)
}
const sill = (k: Kit, x0: number, x1: number, low: number) =>
  k.box((x0 + x1) / 2, low - 0.035, 0.01, x1 - x0 + 0.06, 0.07, 0.42, coping)
/** Printed notice. Its text is only given where it can be read in the photograph. */
function notice(k: Kit, x: number, y: number, w: number, tall: number, title?: string) {
  k.box(x, y, 0.012, w, tall, 0.024, '#eeece5')
  const lines = title ? 4 : 5
  for (let i = 0; i < lines; i++) {
    const v = y + tall * (title ? 0.1 - i * 0.13 : 0.32 - i * 0.16)
    k.box(x, v, 0.026, w * (i % 2 ? 0.62 : 0.78), tall * 0.045, 0.004, '#7c8086')
  }
  if (title)
    k.sign(x, y + tall * 0.3, 0.027, w * 0.86, tall * 0.2, title, '#eeece5', '#2b3440', 0, {
      border: false,
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.72,
      pixelsPerMetre: 380,
    })
}
/** Glazed timber door, one or two leaves. */
function glazedDoor(k: Kit, x0: number, x1: number, floor: number, high: number, leaves: number) {
  const w = x1 - x0,
    z = -0.12
  k.box((x0 + x1) / 2, floor - 0.2, -0.13, w, 0.4, 0.3, coping)
  k.box((x0 + x1) / 2, (floor + high) / 2, z - 0.05, w, high - floor, 0.03, glass)
  for (const x of [x0 + 0.045, x1 - 0.045]) k.box(x, (floor + high) / 2, z, 0.09, high - floor, 0.13, oak)
  k.box((x0 + x1) / 2, high - 0.04, z, w, 0.08, 0.13, oak)
  const step = (w - 0.18) / leaves
  for (let i = 0; i < leaves; i++) {
    const x = x0 + 0.09 + (i + 0.5) * step
    for (const t of sides) k.box(x + t * (step / 2 - 0.05), (floor + high) / 2 - 0.03, z - 0.01, 0.095, high - floor - 0.1, 0.06, oak) // prettier-ignore
    k.box(x, floor + 0.13, z - 0.008, step - 0.18, 0.22, 0.055, oak)
    k.box(x, floor + 1.02, z - 0.006, step - 0.18, 0.1, 0.055, oak)
    k.rod(x + (i ? -1 : 1) * (step / 2 - 0.05), floor + 0.86, z + 0.07, x + (i ? -1 : 1) * (step / 2 - 0.05), floor + 1.32, z + 0.07, 0.014, '#c7c9c6', 6) // prettier-ignore
  }
}

export function walkSurgery(k: Kit, site: Feature) {
  const base = footing(k, site, surgeryRing),
    top = eave - 0.02,
    lintel = 2.15,
    low = 0.92
  k.at(surgery.at[0], 0, surgery.at[1], surgery.yaw, () => {
    roofs(k)
    head(k, heads.south.east, s.ridge, Math.PI / 2, h(s.e - heads.south.east), h(s.s - s.ridge), false)
    head(k, heads.south.west, s.ridge, -Math.PI / 2, h(heads.south.west - s.w), h(s.s - s.ridge), false)
    head(k, heads.north, o.ridge, Math.PI / 2, h(o.e - heads.north), h(o.s - o.ridge), true)

    // South block towards the car park.
    run(k, [0, south.south], [0, south.north], (w) => {
      const way: Hole = [5.05, 5.92, base, lintel],
        row: Hole = [6.95, w - 0.12, low, lintel]
      walled(k, [0, w], [base, top], [way, row], wall)
      glazedDoor(k, way[0], way[1], threshold(k, site, surgery.map(0.3, south.south - 5.5)) + 0.03, lintel, 1)
      lights(k, row[0], row[1], low, lintel, 4)
      sill(k, row[0], row[1], low)
      notice(k, 2.7, 1.52, 0.94, 0.66, 'PRIVATE CAR PARK')
      notice(k, 6.42, 1.56, 0.33, 0.42)
      for (const x of [1.3, 4.3]) k.box(x, 2.03, 0.05, 0.26, 0.09, 0.1, '#d9cf9a')
    })
    run(k, [0, south.north], [spine.east, south.north], (w) => {
      const row: Hole = [0.12, 1.35, low, lintel]
      walled(k, [0, w], [base, top], [row], wall)
      lights(k, row[0], row[1], low, lintel, 1, 1)
      sill(k, row[0], row[1], low)
    })
    // Entrance in the recess.
    run(k, [spine.east, south.north], [spine.east, north.south], (w) => {
      const row: Hole = [0.25, 2.3, low, lintel],
        way: Hole = [2.75, 4.55, base, lintel]
      walled(k, [0, w], [base, top], [row, way], wall)
      lights(k, row[0], row[1], low, lintel, 2, 3)
      sill(k, row[0], row[1], low)
      glazedDoor(k, way[0], way[1], threshold(k, site, surgery.map(spine.east + 0.3, 10)) + 0.03, lintel, 2)
    })
    run(k, [spine.east, north.south], [0, north.south], (w) => {
      walled(k, [0, w], [base, top], [], wall)
      notice(k, 1.85, 1.5, 0.36, 0.46)
    })
    // North block: lights on a dwarf wall, then the open bay for the bins.
    run(k, [0, north.south], [0, bins.south], (w) => {
      walled(k, [0, w], [base, top], [[0.1, w - 0.1, low - 0.05, lintel]], wall)
      lights(k, 0.1, w - 0.1, low - 0.05, lintel, 5, 2)
      sill(k, 0.02, w - 0.02, low - 0.05)
      k.box(0.24, 0.95, 0.06, 0.52, 0.09, 0.28, coping)
      notice(k, 4.4, 0.6, 0.26, 0.2)
    })
    run(k, [0, bins.south], [bins.back, bins.south], (w) => {
      walled(k, [0, w], [base, top], [], wall)
    })
    run(k, [bins.back, bins.south], [bins.back, north.north], (w) => {
      walled(k, [0, w], [base, top], [], wall)
      k.box(w / 2, 1.05, 0.02, 0.95, 2.05, 0.05, oak)
      k.box(w / 2, 1.05, 0.05, 0.86, 1.96, 0.03, 'matte:#6b4c33')
    })
    k.box(-0.08, (base + lintel) / 2, north.north + 0.08, 0.14, lintel - base, 0.14, oak)
    k.box(-0.08, 2.07, (bins.south + north.north) / 2, 0.12, 0.16, bins.south - north.north, oak)
    k.box(bins.back / 2, 2.07, north.north + 0.08, -bins.back, 0.16, 0.12, oak)
    k.box(bins.back / 2, 2.17, (bins.south + north.north) / 2, -bins.back, 0.03, bins.south - north.north, soffit) // prettier-ignore

    // Gable of the later wing on Newnham Walk.
    run(k, [bins.back, north.north], [north.west, north.north], (w) => {
      const x = (u: number) => bins.back - u,
        r = x(m.ridge)
      const rows: Hole[] = [
        [r - 2.9, r - 1, 1.35, 2.05],
        [r + 1, r + 2.9, 1.35, 2.05],
      ]
      walled(k, [0, w], [base, top], rows, wall)
      rows.forEach(([a, b, c, d], i) => {
        lights(k, a, b, c, d, 2, i)
        sill(k, a, b, c)
      })
      const foot = (y: number) => (h(inside) - y) / pitch,
        inside = m.e - m.ridge
      gable(k, [[r - foot(top), top], [r + foot(top), top], [r, h(inside) - 0.05]], 0, wall) // prettier-ignore
      const y = 3.75
      gable(k, [[r - foot(y) + 0.1, y], [r + foot(y) - 0.1, y], [r, h(inside) - 0.13]], 0.03, boards) // prettier-ignore
      k.box(r, y, 0.04, 2 * foot(y) - 0.14, 0.09, 0.1, lead)
      for (const f of [-0.5, 0, 0.5]) {
        const u = f * foot(y),
          v = h(inside) - Math.abs(u) * pitch - 0.1
        k.box(r + u, (y + v) / 2, 0.036, 0.02, v - y - 0.05, 0.014, '#50595d')
      }
      k.at(r, 0, 0, 0, () => verges(k, inside, eave, h(inside), north.north - o.n))
    })
    // West gable of the north block and the back of the building, which nobody has pictured.
    run(k, [north.west, north.north], [north.west, north.south], (w) => {
      const r = o.ridge - north.north,
        peak = h(o.s - o.ridge),
        at = (x: number) => peak - Math.abs(x - r) * pitch - 0.05
      const row: Hole = [r - 1.9, r + 1.9, 1.2, 2.05]
      walled(k, [0, w], [base, top], [row], wall)
      lights(k, row[0], row[1], row[2], row[3], 4, 1)
      sill(k, row[0], row[1], row[2])
      gable(k, [[0, top], [w, top], [w, at(w)], [r, peak - 0.05], [0, at(0)]], 0, wall) // prettier-ignore
      k.at(r, 0, 0, 0, () => verges(k, o.s - o.ridge, eave, peak, north.west - o.w))
    })
    run(k, [north.west, north.south], [spine.west, north.south], (w) => walled(k, [0, w], [base, top], [], wall)) // prettier-ignore
    for (const [
      a,
      b,
      rows,
    ] of [
      [[spine.west, north.south], [spine.west, south.north], [[1, 4.1, low, lintel]]],
      [[spine.west, south.north], [south.west, south.north], [[1.4, 4, low, lintel]]],
      [[south.west, south.north], [south.west, south.south], [[1.2, 4.4, low, lintel], [6.8, 10.2, low, lintel]]],
      [[south.west, south.south], [0, south.south], [[1.4, 4.8, 1.2, lintel], [6.4, 9.6, 1.2, lintel], [11.4, 14.4, 1.2, lintel]]],
    ] as [Vec2, Vec2, Hole[]][]) // prettier-ignore
      run(k, a, b, (w) => {
        walled(k, [0, w], [base, top], rows, wall)
        rows.forEach(([x0, x1, y0, y1], i) => {
          lights(k, x0, x1, y0, y1, 3, i + 2)
          sill(k, x0, x1, y0)
        })
      })

    // Rooflights and two pipes on the slopes.
    const roofLight = (u: number, v: number, y: number, turn: number) =>
      k.at(u, y, v, turn, () => {
        const tilt = Math.atan(pitch)
        k.box(0, 0.05, 0, 0.9, 0.09, 1.2, '#4c4f4e', tilt)
        k.box(0, 0.085, 0.02, 0.74, 0.06, 1.02, 'glass:#a9b7bf', tilt)
      })
    roofLight(-1.95, 19.05, h(s.e + 1.95), Math.PI / 2)
    roofLight(-8.9, 11.6, h(-8.9 - m.w), -Math.PI / 2)
    for (const v of [11.7, 12.35]) {
      const p: Point = [-4.3, h(m.e + 4.3), v]
      k.cyl(p[0], p[1] + 0.12, p[2], 0.05, 0.05, 0.5, black, 7)
      k.cyl(p[0], p[1] + 0.38, p[2], 0.075, 0.075, 0.08, dark, 7)
    }
  })
}
