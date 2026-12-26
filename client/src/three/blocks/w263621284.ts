import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { gault, iron, pipe, slate, stone, white } from './corfieldCourt'
import type { BuildingDetail } from './types'

// The Old Schoolroom. vHH's section N307 places this small roof between
// the two courts. The outer arches and stack are visible in N428, the
// simpler segmental lintels of the inner pair in N473 and N338.
// https://vhh.co.uk/project/corfield-court/
const eaves = 3.57,
  ridge = 5.518,
  stock = 'stock:#c2b698',
  ochre = 'portland:#d2b782'

function arcade(k: Kit, w: number, front: boolean) {
  const holes = (front ? [1.366, 5.956] : [1.738, 6.328]).map((x) => ({
    x,
    sill: -0.092,
    w: 1.844,
    h: 3.303,
    arch: 0.211,
  }))
  pierced(k, rect(0, -0.57, w, eaves), holes, stock, 0.297, gault)
  k.at(w, 0, -0.292, Math.PI, () =>
    plate(
      k,
      rect(0, -0.43, w, eaves),
      holes.map((o) => outline({ ...o, x: w - o.x })),
      gault
    )
  )
  for (const o of holes) {
    const { x } = o
    if (front) {
      plate(k, outline({ ...o, h: 3.504, w: 2.177 }), [outline(o)], ochre, 0.029)
      for (const s of [-1, 1]) {
        k.box(x + s * 1.021, 1.559, 0.04, 0.123, 3.03, 0.088, stone)
        for (const y of [0.445, 1.643, 2.717]) k.box(x + s * 1.037, y, 0.038, 0.202, 0.286, 0.119, ochre)
      }
      plate(
        k,
        [
          [x - 0.092, 3.081],
          [x + 0.092, 3.081],
          [x + 0.149, 3.434],
          [x - 0.149, 3.434],
        ],
        [],
        stone,
        0.061
      )
    } else {
      plate(
        k,
        [...outline(o).slice(2), [x - 1.111, 3], [x - 1.111, 3.421], [x + 1.111, 3.421], [x + 1.111, 3]],
        [],
        stone,
        0.026
      )
    }
    // The mapped footprint is solid. Thin bars keep the sightlines to
    // the opposite court and make the blocked threshold visible.
    for (let i = -6; i <= 6; i++) k.box(x + i * 0.139, 1.007, -0.159, 0.026, 2.084, 0.028, iron)
    for (const y of [0.167, 0.993, 1.958]) k.box(x, y, -0.141, 1.857, 0.038, 0.042, iron)
    for (const s of [-1, 1]) k.box(x + s * 0.035, 1.032, -0.139, 0.03, 2.121, 0.066, iron)
    k.box(x, 1.128, -0.101, 0.16, 0.124, 0.035, iron)
    k.box(x, 0.007, -0.05, 1.919, 0.063, 0.533, 'flags:#cfccbd')
  }
  k.box(w / 2, eaves - 0.035, 0.082, w, 0.092, 0.181, iron)
  pipe(k, w - 0.147, eaves)
  k.box(w - 0.423, 2.076, 0.068, 0.233, 0.164, 0.163, iron)
  if (!front) return

  // Projecting brick breast between the two openings and a single pot.
  const c = 3.629
  k.box(c, 1.579, -0.104, 1.403, 3.501, 0.604, stock)
  k.box(c, 4.588, -0.147, 0.927, 3.792, 0.712, stock)
  for (const s of [-1, 1]) k.box(c + s * 0.571, 3.367, -0.098, 0.173, 0.419, 0.591, stock, 0, 0, s * 0.508)
  for (const [y, width] of [
    [3.978, 1.032],
    [6.219, 1.071],
    [6.332, 1.196],
    [6.517, 1.082],
  ])
    k.box(c, y, -0.121, width, 0.108, 0.92, stock)
  k.cyl(c, 6.824, -0.105, 0.128, 0.166, 0.688, stone, 8)
  k.cyl(c, 7.164, -0.105, 0.162, 0.162, 0.112, stone, 8)
  panel(k, c, 1.044, 0.218, 0.284, 0.089, iron)

  // Glazed strips let light into the passage from the south pitch.
  for (const x of [1.393, 5.831]) {
    const slope = Math.atan((ridge - eaves) / 3.166)
    k.box(x, 4.457, -1.281, 1.703, 0.115, 1.757, 'metal:#756f6a', slope)
    k.box(x, 4.521, -1.242, 1.562, 0.068, 1.635, 'glass:#9baebd', slope)
    for (const u of [-0.398, 0, 0.398]) k.box(x + u, 4.559, -1.223, 0.035, 0.066, 1.663, iron, slope)
  }
}
export default {
  id: 'w263621284',
  name: 'Old Schoolroom arches at Corfield Court',
  view: [64.783, -416.041, 69.269, -423.98, 2.865],
  wall: stock,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, { points: p }) {
    along(k, p[1], p[2], (w) => arcade(k, w, true))
    along(k, p[3], p[4], (w) => arcade(k, w, false))
    along(k, p[2], p[3], (w) => {
      const x = w / 2,
        o = { x, sill: 1.683, w: 1.571, h: 2.675, arch: 0.785 }
      const gable = [
        [0, -0.64],
        [w, -0.64],
        [w, eaves],
        [x, ridge],
        [0, eaves],
      ] as [number, number][]
      pierced(k, gable, [o], stock, 0.176)
      plate(k, outline(o), [], 'glass:#414d55', -0.128)
      plate(k, outline({ ...o, w: 1.834, h: 2.818, arch: 0.917 }), [outline(o)], stone, 0.027)
      for (const u of [x - 0.396, x, x + 0.396]) k.box(u, 2.922, -0.075, 0.042, 2.483, 0.052, white)
      for (const y of [2.317, 2.949, 3.581]) k.box(x, y, -0.073, o.w, 0.05, 0.062, white)
      k.box(x, 1.666, 0.026, 1.995, 0.115, 0.233, stone)
      for (const u of [0, w]) strip(k, [u, eaves, 0], [x, ridge, 0], 0.115, 0.161, slate)
      k.at(w, 0, -0.191, Math.PI, () => plate(k, gable, [outline(o)], gault))
    })
    const A: Point = [74.225, ridge, -424.47],
      B: Point = [66.083, ridge, -429.923]
    const [a, b, c, d, e] = p.map(([x, z]): Point => [x, eaves, z])
    pitch(k, [b, c, A, B, a], slate)
    pitch(k, [A, d, e, B], slate)
    strip(k, A, B, 0.127, 0.183, slate)
    along(k, p[4], p[0], (w) =>
      plate(
        k,
        [
          [0, -0.62],
          [w, -0.62],
          [w, eaves],
          [0.622 * w, ridge],
          [0, eaves],
        ],
        [],
        stock
      )
    )
    along(k, p[0], p[1], (w) => plate(k, rect(0, -0.62, w, eaves), [], stock))
    pitch(
      k,
      p.map(([x, z]): Point => [x, 0.002, z]),
      'flags:#c7bfab'
    )
    along(k, p[1], p[2], (w) => {
      k.box(w / 2 - 0.217, 3.482, -3.181, w - 0.296, 0.11, 6.136, 'plaster:#dad4c4')
      for (const u of [0.246, 2.781, 4.559, 7.331]) k.box(u, 3.403, -3.161, 0.137, 0.166, 6.001, '#817463')
      k.box(-0.102, 1.542, -3.17, 0.413, 3.854, 6.083, gault)
    })
    return true
  },
} satisfies BuildingDetail
