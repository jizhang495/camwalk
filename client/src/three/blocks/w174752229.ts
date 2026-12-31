import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { alongRun, course, flatRoof, wallRun } from '../regional/bandedWall'
import { hipped } from '../regional/groveParts'
import {
  lights,
  onFront,
  opening,
  pipe,
  room,
  sill,
  stack,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { length } from '../streetPlan'
import type { BuildingDetail } from './types'

// Maitland House, Barton Road, looking east. The dark horizontal steel lights,
// curved balconies and paired entrance doors survive in recent letting photos.
// https://www.greatercambridgeplanning.org/media/sglbrhgx/suburbs-and-approaches-barton-road.pdf#page=14
const white = 'render:#fffdfa',
  tile = 'pantile:#5c4e48',
  steel = '#292728',
  eaves = 5.76
const bands: Bands = [
  [0.326, coat('render:#302d2c')],
  [6, coat(white)],
]
type Bay = [x: number, width: number, entrance?: boolean]

function elevation(k: Kit, s: Site, a: Vec2, b: Vec2, bays: Bay[], phase: number) {
  const units = bays.flatMap(([x, w, entry], i) =>
    [0, 1].map((level) => {
      const isDoor = entry && (phase !== 6 || level === 0)
      const low = (isDoor ? 0.145 : 0.864) + level * 2.814
      return { o: opening(x, w, low, 2.341 + level * 2.814, 0.122), key: phase + i + level * 3, entry: isDoor }
    })
  )
  wall(k, s, a, b, { tops: eaves, bands, ops: units.map(({ o }) => o) }, (w) => {
    for (const { o, key, entry } of units) {
      const wide = o.w > 2
      lights(k, o, {
        frame: steel,
        parts: wide || o.w < 1 ? 1 : 3,
        bars: entry ? 6 : 4,
        glass: entry ? 'glass:#89857f' : key % 3 === 0 ? 'glass:#758087' : room(key),
      })
      if (!entry && key % 7 === 3)
        sheet(k, o.x - o.w / 2 + 0.059, o.x + o.w / 2 - 0.059, o.top - 0.347, o.top - 0.055, -0.108, '#c3beb5')
      if (wide) {
        // Narrow opening lights at both ends of the long living room pane.
        for (const side of [-1, 1]) {
          k.box(
            o.x + side * (o.w / 2 - 0.433),
            (o.low + o.top) / 2,
            -0.084,
            0.046,
            o.top - o.low - 0.093,
            0.073,
            steel
          )
          k.box(o.x + side * 0.267, o.top - 0.207, -0.085, 0.032, 0.318, 0.049, steel)
        }
      }
      if (entry) {
        k.box(o.x, o.low + 0.128, -0.048, o.w - 0.064, 0.26, 0.056, steel)
        k.box(o.x + 0.347, o.low + 0.963, -0.004, 0.053, 0.237, 0.084, 'metal:#cfc7b3')
        k.box(o.x, o.low - 0.071, 0.091, o.w + 0.19, 0.14, 0.424, '#766556')
      } else sill(k, o, steel, 0.066, 0.061, 0.088)
    }
    if (phase === 6) {
      pipe(k, 0.218, 0.069, eaves, 0.07, '#28252a', 0.041)
      k.box(4.029, 2.583, 0.313, 2.036, 0.117, 0.877, white)
      for (const y of [2.628, 2.698]) k.box(4.029, y, 0.336, 2.078, 0.032, 0.891, '#d6d0c6')
    }
    if (phase === 11 || phase === 7 || phase === 15) pipe(k, w / 2, 0.02, eaves, 0.061, '#eeeae0')
  })
}

// Paired doors face each other across each return. A quarter-round slab spans
// the corner above. Its solid parapet carries two slim dark rails.
function balcony(k: Kit, x: number, z: number, side: 1 | -1) {
  const arc: Vec2[] = Array.from({ length: 11 }, (_, i) => {
    const angle = ((side === 1 ? i : 10 - i) * Math.PI) / 20
    return [x + side * 3.254 * Math.sin(angle), z + 3.254 * Math.cos(angle)]
  })
  const run = wallRun(arc)
  flatRoof(k, [[x, z], ...arc], 2.852, '#837b71')
  for (let i = 1; i < arc.length; i++) {
    const [a, b] = arc[i - 1],
      [c, d] = arc[i]
    k.tri([x, 2.537, z], [c, 2.537, d], [a, 2.537, b], '#e9e6de')
  }
  course(k, run, [2.533, 3.427], [-0.146, 0.017], white)
  course(k, run, [2.59, 2.656], [0.014, 0.067], '#fffef8')
  for (const y of [3.639, 3.871]) course(k, run, [y, y + 0.037], [-0.071, -0.029], steel)
  for (let i = 0; i <= 4; i++) {
    const [u, v] = alongRun(run, (run.length * i) / 4, -0.05)
    k.box(u, 3.655, v, 0.035, 0.494, 0.035, steel)
  }
}

export default {
  id: 'w174752229',
  name: 'Maitland House',
  view: [-530.95, 832.57, -522.76, 846.56, 3.28],
  wall: white,
  roof: tile,
  eaves,
  roofRise: 2.12,
  mass(k, building) {
    if (building.points.length !== 18) return false
    onFront(k, building, 11, (s) => {
      const fronts: Record<number, Bay[]> = {
        // Grantchester Street, behind the white garden wall.
        // https://www.geograph.org.uk/photo/7191671
        6: [
          [1.613, 2.086],
          [4.029, 1.156, true],
          [6.173, 1.774],
          [9.798, 1.961],
          [12.524, 1.321],
          [15.182, 1.674],
          [18.202, 1.754],
        ],
        7: [
          [1.696, 1.87],
          [4.325, 1.34],
        ],
        8: [
          [1.194, 1.44],
          [3.227, 0.66],
        ],
        9: [
          [1.34, 1.775],
          [3.35, 0.657],
          [5.295, 0.932, true],
        ],
        10: [
          [0.915, 0.929, true],
          [2.931, 0.609],
        ],
        11: [
          [0.974, 0.573],
          [3.024, 2.663],
          [6.426, 2.663],
          [8.476, 0.573],
        ],
        12: [
          [0.944, 0.609],
          [2.797, 0.93, true],
        ],
        13: [
          [0.91, 0.936, true],
          [2.53, 0.622],
          [4.71, 1.973],
        ],
        14: [
          [1.219, 0.578],
          [3.05, 1.557],
        ],
        15: [
          [1.412, 1.662],
          [4.58, 2.455],
        ],
      }
      s.ring.forEach((p, i) => {
        const q = s.ring[(i + 1) % s.ring.length],
          w = length(p, q)
        const n = Math.floor(w / 2.97)
        const bays =
          fronts[i] ??
          Array.from({ length: n }, (_, j): Bay => [((j + 0.5) * w) / n, j % 3 === 1 ? 0.74 : 1.52])
        elevation(k, s, p, q, bays, i)
      })
      balcony(k, ...s.ring[10], -1)
      balcony(k, ...s.ring[13], 1)
      flatRoof(k, s.ring, eaves - 0.031, '#6c5a4f')
      // The wings project at different depths, with lower linking roofs.
      const hips: [number, number, number, number, number][] = [
        [-11.94, -19.55, -6.28, 0.28, 7.68],
        [-6.28, -11.07, -0.04, -4.13, 7.12],
        [-0.04, -11.2, 9.46, 0, 7.88],
        [9.46, -10.93, 15.61, -3.69, 7.15],
        [15.6, -10.85, 21.8, 0.75, 7.65],
        [-6.3, -19.55, 0.94, -12.64, 7.51],
        [-6.29, -12.68, -2.95, -10.85, 6.29],
      ]
      for (const [l, b, r, f, y] of hips)
        hipped(k, [l, b, r, f], [eaves, y], tile, { over: 0.23, trim: '#efece4', gutter: steel })
      for (const x of [1.94, 7.48])
        stack(k, { x, z: -4.71, wide: 0.998, long: 0.578, low: 6.41, top: 8.047, pots: 0, brick: coat(white) })
    })
    return true
  },
} satisfies BuildingDetail
