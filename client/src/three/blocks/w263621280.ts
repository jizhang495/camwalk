import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, iron, pipe, slate, stone } from './corfieldCourt'
import type { BuildingDetail } from './types'

// 67a Bridge Street. Gault and stone, 1876–7. The deep projection facing
// the court is a low lean-to, with the upper triplet behind the roof.
// https://www.greatercambridgeplanning.org/media/ajqhfgg0/bridge-street.pdf
// https://vhh.co.uk/project/corfield-court/ — N338 and N341.
const brick = 'stock:#d2c6a7',
  buff = 'portland:#ebcd92',
  trim = 'portland:#d3b280'
const eave = 6.7,
  ridge = 8.6

function dressed(k: Kit, o: Hole, lights: number) {
  const { x, sill, w, h } = o,
    y = sill + h / 2
  const span = w / lights
  panel(k, x, y, -0.143, w, h, 'glass:#303943')
  for (let i = 0; i < lights; i++) {
    const u = x + (i + 0.5) * span - w / 2
    for (const s of [-1, 1]) {
      panel(k, u + s * (span / 2 - 0.063), y, -0.108, 0.039, h, '#625846')
      panel(k, u, y + s * (h / 2 - 0.044), -0.113, span - 0.08, 0.052, '#534839')
    }
    if (i > 0) {
      const a = u - span / 2
      k.box(a, y, -0.056, 0.146, h, 0.229, trim)
      k.box(a, y, 0.044, 0.079, h, 0.054, buff)
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.084), y, 0.012, 0.17, h + 0.323, 0.117, buff)
    k.box(x + s * (w / 2 + 0.013), y, 0.056, 0.052, h, 0.071, trim)
    for (const dy of [-0.263, 0.217]) panel(k, x + s * (w / 2 + 0.085), y + dy, 0.077, 0.178, 0.014, '#998873')
  }
  k.box(x, sill - 0.093, 0.052, w + 0.396, 0.182, 0.185, buff)
  k.box(x, sill + h + 0.081, 0.044, w + 0.355, 0.163, 0.142, buff)
  k.box(x, sill + h + 0.213, 0.079, w + 0.428, 0.104, 0.201, stone)
  if (h > 1.8) k.box(x, sill + h * 0.727, -0.022, w, 0.137, 0.182, buff)
}
function roofEnd(k: Kit, w: number) {
  plate(
    k,
    [
      [0, eave - 0.006],
      [w, eave - 0.006],
      [w / 2, ridge],
    ],
    [],
    brick
  )
  for (const x of [0, w]) {
    strip(k, [x, eave, 0], [w / 2, ridge + 0.09, 0], 0.178, 0.286, stone)
    k.box(x, eave - 0.011, 0.028, 0.302, 0.227, 0.305, buff)
  }
}

export default {
  id: 'w263621280',
  name: 'The gault range at 67a Bridge Street',
  view: [81.435, -441.053, 73.458, -446.643, 3.591],
  wall: brick,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, { points: p }) {
    const inner: Vec2 = [71.055, -442.978]
    const at = ([x, z]: Vec2, h: number): Point => [x, h, z]
    const left: Point = [67.638, ridge, -445.004],
      right: Point = [73.44, ridge, -454.99]
    pitch(k, [at(inner, eave), at(p[8], eave), right, left], slate)
    pitch(k, [at(p[0], eave), at(p[10], eave), at(p[9], eave), right, left], slate)
    strip(k, left, right, 0.117, 0.176, slate)

    along(k, inner, p[7], (w) => {
      const tri = { x: 2.641, sill: 4.866, w: 2.258, h: 1.143 },
        one = { x: 5.681, sill: 4.883, w: 0.825, h: 1.129 }
      pierced(k, rect(0, 2.916, w, eave), [tri, one], brick, 0.177, buff)
      dressed(k, tri, 3)
      dressed(k, one, 1)
      k.box(w / 2, eave - 0.067, 0.08, w, 0.124, 0.199, iron)
      panel(k, 5.667, 4.497, 0.017, 0.378, 0.125, iron)
      const slope = Math.atan((ridge - eave) / 4.01)
      k.box(4.571, 7.298, -0.985, 1.104, 0.1, 0.833, 'metal:#737675', slope)
      k.box(4.571, 7.339, -0.953, 0.96, 0.074, 0.712, 'glass:#9aa8b6', slope)
    })
    along(k, p[7], p[8], (w) => {
      const tri = { x: 2.016, sill: 4.866, w: 2.22, h: 1.143 }
      const lower = { x: 2.151, sill: 1.121, w: 0.967, h: 2.056 }
      pierced(k, rect(0, -0.65, w, eave), [tri, lower], brick, 0.177, buff)
      dressed(k, tri, 3)
      dressed(k, lower, 1)
      pipe(k, 0.174, eave)
      k.box(w / 2, eave - 0.067, 0.08, w, 0.124, 0.199, iron)
      k.box(3.653, 2.216, 0.042, 0.271, 0.204, 0.1, '#276857')
      panel(k, 3.65, 2.229, 0.102, 0.181, 0.027, '#edece5')
    })
    // Continuous blind store with a single vent, light and one downpipe.
    along(k, p[5], p[6], (w) => {
      plate(k, rect(0, -0.65, w, 3.128), [], brick)
      k.box(w / 2, 3.077, 0.074, w, 0.105, 0.169, iron)
      k.box(1.817, 2.248, 0.083, 0.237, 0.142, 0.174, iron)
      panel(k, 4.811, 2.36, 0.011, 0.287, 0.144, '#514c41')
      pipe(k, w - 0.122, 3.144)
    })
    pitch(k, [at(p[5], 3.128), at(p[6], 3.128), at(p[7], 4.137), at(inner, 4.137)], slate)
    along(k, p[6], p[7], (w) =>
      plate(
        k,
        [
          [0, -0.65],
          [w, -0.65],
          [w, 4.137],
          [0, 3.128],
        ],
        [],
        brick
      )
    )
    along(k, inner, p[5], (w) =>
      plate(
        k,
        [
          [0, -0.65],
          [w, -0.65],
          [w, 3.128],
          [0, 4.137],
        ],
        [],
        brick
      )
    )

    along(k, p[0], inner, (w) => {
      plate(k, rect(0, -0.65, w, eave), [], brick)
      roofEnd(k, w)
      k.box(w - 0.29, 6.144, -0.313, 0.701, 4.445, 0.707, buff)
      for (const y of [7.824, 8.317, 8.576]) k.box(w - 0.29, y, -0.313, 0.865, 0.115, 0.853, stone)
      k.box(w - 0.29, 8.712, -0.313, 0.587, 0.262, 0.62, stone)
    })
    for (const i of [1, 2, 3]) {
      along(k, p[i], p[i + 1], (w) => {
        const door = { x: 1.275, sill: 0.048, w: 1.153, h: 2.362 }
        const upper = { x: w / 2, sill: 4.682, w: 1.627, h: 1.267 }
        if (i === 2) {
          pierced(k, rect(0, -0.65, w, 6.34), [door, upper], brick, 0.166)
          boarded(k, door, 'enamel:#645646', '#413931')
          dressed(k, upper, 2)
          k.box(door.x, 2.528, 0.049, 1.54, 0.197, 0.151, stone)
          k.box(door.x, 0.033, 0.019, 1.411, 0.096, 0.404, stone)
          pipe(k, w - 0.142, 6.337)
        } else plate(k, rect(0, -0.65, w, 6.34), [], brick)
      })
    }
    pitch(k, [at(p[1], 6.586), at(p[2], 6.341), at(p[3], 6.341), at(p[4], 6.586)], slate)
    along(k, p[8], p[9], (w) => {
      // Seen behind the round iron gates in the 11 January 2020
      // photograph at https://www.geograph.org.uk/photo/6365549.
      const x = w / 2
      const entry = { x, sill: 0.083, h: 2.784, w: 1.473, arch: 0.263 }
      const upper = { x, sill: 3.731, h: 2.04, w: 1.073 }
      const openings = [x - 2.395, x + 2.395].map((x) => ({ x, sill: 0.884, h: 1.929, w: 1.162 }))
      pierced(k, rect(0, -0.65, w, eave), [entry, upper, ...openings], brick, 0.174)
      for (const o of openings) dressed(k, o, 2)
      dressed(k, upper, 2)
      k.box(x, 3.976, -0.084, upper.w, 0.448, 0.058, 'enamel:#797b5b')
      for (const y of [5.015, 5.411]) panel(k, x, y, -0.048, upper.w, 0.036, '#76634f')
      plate(k, outline(entry), [], '#48493c', -0.157)
      plate(
        k,
        rect(x - 0.991, 0.083, x + 0.991, 3.061),
        [outline({ ...entry, sill: 0.101, h: 2.766 })],
        stone,
        0.022
      )
      for (const s of [-1, 1]) {
        k.box(x + s * 0.915, 1.496, 0.047, 0.134, 3.038, 0.143, buff)
        k.box(x + s * 0.318, 1.878, -0.105, 0.53, 1.176, 0.044, 'glass:#475046')
      }
      k.box(x, 2.966, 0.074, 2.123, 0.106, 0.151, buff)
      k.box(x - 1.202, 2.137, 0.072, 0.217, 0.183, 0.149, iron)
      k.box(x, 0.039, 0.021, 1.822, 0.108, 0.306, stone)
      roofEnd(k, w)
    })
    along(k, p[9], p[10], (w) => {
      const lights = [2.284, 6.346].map((x) => ({ x, sill: 4.744, w: 1.652, h: 1.185 }))
      pierced(k, rect(0, -0.65, w, eave), lights, brick, 0.171)
      for (const o of lights) dressed(k, o, 2)
      pipe(k, 0.218, eave)
      k.box(w / 2, eave - 0.036, 0.072, w, 0.123, 0.182, iron)
    })
    along(k, p[10], p[0], (w) => plate(k, rect(0, -0.65, w, eave), [], brick))
    return true
  },
} satisfies BuildingDetail
