import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { storeDepth, storeWidth } from '../regional/places/plans/broadwayCottages'
import { sheet, type P3 } from '../regional/placeParts'
import { entrance, lights, run, slope, stack } from './grantchesterCottages'
import { arch } from './pembrokeCourts'
import type { BuildingDetail } from './types'

// The extra dormer stands north of the old end stack. The 1981 listing
// describes just the earlier pair above the segmental arches.
// https://www.geograph.org.uk/photo/6413541 and /photo/4264000
const wall = 'paintedStock:#e9e7de'
const straw = 'thatch:#493e35'
const edge = '#332e27'
const d = 5.474
const eaves = 2.695
const peak = 6.476
const low: Vec2 = [eaves, 0.421]
const high: Vec2 = [peak, -d / 2]

function scallops(k: Kit, w: number) {
  // The cut edge rises and falls in a continuous low wave.
  const at = (x: number, v: number, h = 0.118): P3 => [
    x,
    peak - v * 0.767 + h * 0.641,
    high[1] + v * 0.641 + h * 0.767,
  ]
  const point = (i: number) => {
    const x = -0.158 + ((w + 0.316) * i) / 52
    return { x, v: 0.714 + 0.086 * Math.cos((Math.PI / 2) * i) }
  }
  for (let i = 0; i < 52; i++) {
    const a = point(i),
      b = point(i + 1)
    sheet(k, [at(a.x, a.v), at(b.x, b.v), at(b.x, 0), at(a.x, 0)], 'thatch:#5c5044')
    sheet(k, [at(a.x, a.v, 0), at(b.x, b.v, 0), at(b.x, b.v), at(a.x, a.v)], '#382f28')
  }
}

function door(k: Kit, x: number) {
  entrance(k, x, 0.092, '#ece8dc')
  for (const side of [-1, 1]) {
    k.box(x + side * 0.491, 1.08, 0.097, 0.065, 2.069, 0.092, edge)
    k.box(x + side * 0.327, 2.216, 0.172, 0.713, 0.071, 0.432, 'agedClay:#655343', 0, 0, -side * 0.366)
  }
  k.box(x, 2.103, 0.103, 1.298, 0.077, 0.237, edge)
  k.box(x, 0.892, 0.121, 0.244, 0.062, 0.04, '#252123')
}

// The late-2023 alterations provide for a small store here. Its precise
// elevation is uncertain. Keep the closed, pale frontage seen from the lane.
function store(k: Kit) {
  const x = 0.19 + storeWidth / 2
  k.box(x, 1.032, storeDepth / 2, storeWidth, 2.958, storeDepth, 'render:#e6e3de')
  k.box(x, 2.546, storeDepth / 2, storeWidth + 0.106, 0.076, storeDepth + 0.104, 'metal:#565651')
  k.box(x, 1.111, storeDepth + 0.027, 1.986, 2.251, 0.062, '#37332d')
  for (let i = 0; i < 12; i++) {
    k.box(x + (i - 5.5) * 0.154, 1.08, storeDepth + 0.064, 0.149, 2.132, 0.058, '#73563e')
  }
}

export default {
  id: 'w179316415',
  name: 'Cobblers, Grantchester',
  view: [-1649.64, 2517.247, -1630.527, 2520.442, 2.842],
  wall,
  roof: straw,
  eaves,
  roofRise: peak - eaves,
  mass(k, site) {
    const p = site.points
    const grade = k.scope === 'district' ? k.ground(-1630.505, 2519.74) - foundationLevel(site) : 0
    k.at(0, grade, 0, 0, () =>
      run(k, p[2], p[3], (w) => {
        k.box(w / 2, (eaves - 0.54) / 2, -d / 2, w, eaves + 0.54, d, wall)
        const hoods = [
          { x: 1.087, face: -0.093, width: 1.019, head: 3.972, peak: 0.62 },
          { x: 4.658, face: 0.006, width: 1.032, head: 3.918, peak: 0.596 },
          { x: 7.902, face: 0.021, width: 1.04, head: 3.978, peak: 0.613 },
        ]
        slope(k, -0.172, w + 0.172, low, high, straw, hoods)
        scallops(k, w)
        for (const x of [4.615, 7.963]) {
          arch(k, x, 1.746, 0.012, 1.385, 0.143, edge)
          lights(k, x, 1.796, 1.302, 1.091, 6)
        }
        door(k, 6.104)
        store(k)
        for (const s of [-1, 1]) {
          const x = s < 0 ? 0 : w
          sheet(
            k,
            [
              [x, eaves, 0],
              [x, eaves, -d],
              [x, 3.144, -d],
              [x, peak - 0.103, -d / 2],
              [x, 3.144, 0],
            ],
            wall
          )
          for (const home of [0, -d]) {
            const z = home === 0 ? low[1] : -d - low[1]
            const a: P3 = [x + s * 0.172, eaves, z]
            const b: P3 = [x + s * 0.172, peak, -d / 2]
            const u: P3 = [a[0], eaves - 0.189, z]
            const v: P3 = [b[0], peak - 0.189, -d / 2]
            sheet(k, [u, v, b, a], 'thatch:#56493e')
            sheet(k, [u, v, [x, v[1], v[2]], [x, u[1], u[2]]], '#4d4137')
          }
        }
        k.at(w, 0, -d, Math.PI, () => {
          slope(k, -0.172, w + 0.172, low, high, straw)
          for (const x of [1.914, 4.846, 7.743, 9.982]) lights(k, x, 1.91, 1.129, 0.984)
        })
        k.box(w / 2, peak + 0.013, -d / 2, w + 0.314, 0.163, 0.236, 'thatch:#5e5347')
        stack(k, 2.643, -d / 2, 7.751, 0, 'stock:#928067')
        stack(k, w - 0.372, -d / 2, 7.786, 0, 'stock:#887760')
      })
    )
    return true
  },
} satisfies BuildingDetail
