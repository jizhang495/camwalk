import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plate, pitch, rect, type Point } from '../regional/magdaleneRiver'
import { pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, gault, iron, lintel, pipe, pots, sash, slate, stone, tile, white } from './corfieldCourt'
import type { BuildingDetail } from './types'

// 70 Bridge Street, rear ranges. The 1842 brick house incorporates the
// much lower tiled building. See Historic England 1126230 and views N345,
// N346, N347, N428 in https://vhh.co.uk/project/corfield-court/.
const lime = 'plaster:#fbf8f1'
const smoke = 'stock:#c7bca0'
const low = 5.21,
  high = 8.38

function stair(k: Kit, w: number) {
  // Keep the stair profile and its rail against the wall. There is no
  // collision strip for the original projecting flight.
  const landing = w - 1.147,
    bottom = 1.238,
    top = 2.684
  const door = { x: w - 0.618, sill: top, w: 0.897, h: 2.107 }
  const window = { x: 3.041, sill: 3.182, w: 1.226, h: 1.495 }
  pierced(k, rect(0, -0.57, w, low), [window, door], lime)
  sash(k, window)
  boarded(k, door, 'enamel:#938b78', '#574f44')
  const rise = top / 16,
    tread = (landing - bottom) / 16
  plate(
    k,
    [
      [0, -0.46],
      [w, -0.46],
      [w, top],
      [landing, top],
      [bottom, 0],
      [0, 0.01],
    ],
    [],
    lime,
    0.168
  )
  for (let i = 0; i <= 16; i++) {
    const x = bottom + tread * i,
      y = rise * i
    if (i < 16) k.box(x + tread / 2, y + rise / 2, 0.081, tread + 0.004, rise + 0.014, 0.179, stone)
    k.box(x, y + 0.511, 0.185, 0.023, 1.028, 0.022, iron)
  }
  strip(k, [bottom, 0.02, 0.145], [landing, top + 0.02, 0.145], 0.144, 0.123, stone)
  strip(k, [bottom, 1.025, 0.186], [landing, top + 1.025, 0.186], 0.036, 0.044, iron)
  k.box(w - 0.568, top, 0.098, 1.146, 0.14, 0.227, stone)
  k.box(w - 0.568, top + 1.025, 0.185, 1.146, 0.039, 0.043, iron)
  for (let i = 1; i < 7; i++) k.box(landing + 0.177 * i, top + 0.503, 0.184, 0.019, 1.055, 0.025, iron)
  k.box(bottom, -0.019, 0.102, 0.391, 0.275, 0.222, stone)
  k.box(4.379, 4.371, 0.097, 0.203, 0.156, 0.18, iron)
  pipe(k, 0.109, low)
  k.box(w / 2, low - 0.01, 0.091, w, 0.115, 0.195, iron)
}

function oldInn(k: Kit, w: number) {
  // Yard gable beside the former schoolroom.
  const casements = [
    { x: w / 2, sill: 3.303, w: 1.402, h: 2.22 },
    { x: w / 2, sill: 6.659, w: 1.339, h: 1.43 },
  ]
  const door = { x: 4.591, sill: 0.081, w: 1.066, h: 2.525 }
  const ground = { x: 2.072, sill: 0.344, w: 1.203, h: 2.259 }
  pierced(
    k,
    [
      [0, -0.61],
      [w, -0.61],
      [w, high],
      [w / 2, 9.52],
      [0, high],
    ],
    [...casements, door, ground],
    smoke
  )
  for (const o of [...casements, ground]) {
    lintel(k, o, 'stock:#a59a80')
    sash(k, o, o === ground ? 2 : 3, o.h < 2 ? 4 : 6)
  }
  boarded(k, { ...door, h: 2.02 }, 'enamel:#92907c', '#555446')
  panel(k, door.x, 2.348, -0.1, door.w, 0.507, 'glass:#4b565b')
  for (let i = -2; i <= 2; i++) panel(k, door.x + i * 0.201, 2.366, -0.063, 0.039, 0.462, white)
  k.box(door.x, 0.019, 0.036, 1.243, 0.128, 0.315, stone)
  k.box(door.x, 2.108, -0.053, 1.071, 0.076, 0.064, white)
  panel(k, door.x, 1.617, -0.069, 0.834, 0.657, 'glass:#343b3d')
  for (let i = -1; i <= 1; i++) panel(k, door.x + i * 0.206, 1.621, -0.057, 0.035, 0.667, '#92907c')
  k.box(3.358, 2.246, 0.085, 0.222, 0.161, 0.172, iron)
  k.box(0.866, 1.411, 0.066, 0.242, 0.396, 0.09, 'metal:#736b5e')
  for (const s of [0, w]) strip(k, [s, high, 0], [w / 2, 9.52, 0], 0.112, 0.195, slate)
  pipe(k, 0.233, high)
}

function lights(k: Kit, bays: number[], sills: number[], w: number, h: number, wall: string) {
  const cuts: Hole[] = []
  for (const x of bays)
    for (const y of sills) {
      const o = { x, w: 1.079, sill: y, h: y < 5 ? 1.486 : 1.194 }
      cuts.push(o)
      sash(k, o, 3)
      if (wall !== lime) lintel(k, o, smoke)
    }
  pierced(k, rect(0, -0.61, w, h), cuts, wall)
  k.box(w / 2, h - 0.018, 0.064, w, 0.097, 0.164, iron)
}

export default {
  id: 'w1288738600',
  name: 'Former Flying Stag ranges in Corfield Court',
  view: [83.162, -437.417, 85.216, -428.988, 3.823],
  wall: gault,
  roof: tile,
  eaves: 7.1,
  roofRise: 2.4,
  mass(k, { points: p }) {
    along(k, p[0], p[1], (w) => stair(k, w))
    along(k, p[1], p[3], (w) => {
      const door = { x: 0.583, sill: 0.071, w: 0.889, h: 2.147 }
      const openings = [1.012, 3.325].map((x) => ({ x, w: 1.052, sill: 3.182, h: 1.419 }))
      openings.push({ x: 3.325, w: 1.052, sill: 0.812, h: 1.427 })
      pierced(k, rect(0, -0.61, w, low), [door, ...openings], lime)
      boarded(k, door, 'enamel:#666356', '#403e36')
      for (const o of openings) sash(k, o)
      k.box(door.x, 0.03, 0.022, 1.125, 0.099, 0.375, stone)
      k.box(w / 2, low - 0.029, 0.058, w, 0.106, 0.162, iron)
      pipe(k, w - 0.155, low)
    })
    // A short tiled return meets the taller grey brick cross-wing.
    const seam: Vec2 = [79.782, -428.603],
      rear: Vec2 = [86.947, -420.764]
    along(k, p[3], seam, (w) => lights(k, [1.671], [0.812, 3.182], w, low, lime))
    along(k, seam, p[4], (w) => {
      lights(k, [1.081, 3.448], [0.689, 3.685, 6.572], w, high, gault)
      pipe(k, w - 0.123, high)
    })
    along(k, p[4], p[5], (w) => oldInn(k, w))
    along(k, p[5], p[6], (w) => lights(k, [w / 2], [0.812, 3.612, 6.572], w, high, smoke))
    along(k, p[6], p[7], (w) => {
      plate(
        k,
        [
          [0, -0.61],
          [w, -0.61],
          [w, high],
          [w / 2, 9.52],
          [0, high],
        ],
        [],
        smoke
      )
      for (const x of [0, w]) strip(k, [x, high, 0], [w / 2, 9.52, 0], 0.105, 0.166, slate)
      pots(k, w / 2, -0.425, 8.015, 10.03, smoke, 4)
    })
    along(k, p[7], rear, (w) => lights(k, [1.882, 4.857], [0.932, 3.717, 6.554], w, high, gault))
    along(k, rear, p[8], (w) => {
      lights(k, [1.811, 4.68, 7.86], [1.013, 3.295], w, low, lime)
      pipe(k, w - 0.184, low)
    })
    along(k, p[8], p[0], (w) =>
      plate(
        k,
        [
          [0, -0.61],
          [w, -0.61],
          [w, low],
          [w / 2, 7.515],
          [0, low],
        ],
        [],
        lime
      )
    )
    along(k, rear, seam, (w) => {
      // The stack projects above both lower roofs.
      plate(
        k,
        [
          [0, 4.837],
          [w, 4.837],
          [w, high],
          [0, high],
        ],
        [],
        gault
      )
      for (const x of [6.965, 9.398]) {
        k.at(x, 0, 0.139, 0, () => sash(k, { x: 0, sill: 6.816, h: 1.13, w: 0.961 }))
      }
      pots(k, 4.712, -0.507, 7.11, 9.623, gault, 3)
    })
    const eave = ([x, z]: Vec2, h = high): Point => [x, h, z]
    const A: Point = [78.455, 9.52, -423.245],
      B: Point = [81.95, 9.52, -426.51]
    const C: Point = [80.585, 9.52, -417.925],
      D: Point = [85.428, 9.52, -422.392]
    const junction: Point = [83.819, high, -424.144]
    pitch(k, [eave(seam), eave(p[4]), A, B], slate)
    pitch(k, [A, eave(p[5]), junction, B], slate)
    pitch(k, [eave(p[5]), eave(p[6]), C, D, junction], slate)
    pitch(k, [C, eave(p[7]), eave(rear), D], slate)
    pitch(k, [eave(seam), B, junction], slate)
    pitch(k, [eave(rear), D, junction], slate)
    for (const [a, b] of [
      [A, B],
      [C, D],
    ])
      strip(k, a, b, 0.109, 0.161, slate)
    const end: Point = [92.085, 7.515, -429.69],
      meet: Point = [84.916, 7.515, -422.982]
    const L = eave(p[1], low),
      M: Point = [82.955, low, -425.133]
    pitch(k, [end, eave(p[0], low), L, M, meet], tile)
    pitch(k, [end, meet, eave(rear, low), eave(p[8], low)], tile)
    strip(k, end, meet, 0.131, 0.183, tile)
    const hip: Point = [82.06, 7.016, -428.464]
    pitch(k, [L, eave(p[3], low), hip, M], tile)
    pitch(k, [eave(p[3], low), eave(seam, low), hip], tile)
    pitch(k, [eave(seam, low), M, hip], tile)
    return true
  },
} satisfies BuildingDetail
