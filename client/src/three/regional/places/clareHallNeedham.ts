import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clipTerrainPolygon, type GroundPoint } from '../../terrainDrape'
import { turned } from '../clareHallParts'
import { boxAt } from '../laidStreet'
import { parkedCars } from '../parkingPlan'
import type { Place } from '../placePainters'
import { boardFence, hedge, lampColumn, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { panelVan } from '../panelVan'
import {
  boards,
  bust,
  columns,
  garden,
  hedges,
  herschel,
  lampHeight,
  sylvester,
  van,
  wood,
  yaw,
} from './plans/clareHallNeedham'

// The garden of the Needham Research Institute, and the hedges of Herschel Road to the east.
//   Flagstones before the porch, a path of brick pavers, low dark bollards and a bust on a brick pier:
//   https://www.nri.cam.ac.uk/about/ (photographs published in 2025)
//   Herschel Road in 2013 and 2025: tall hedges and close trees on both sides.
//   https://www.geograph.org.uk/photo/3739935 and https://www.geograph.org.uk/photo/8116026
// Estimates: the line and height of the hedges, the path on the garden side and the planting. Bin Brook runs
// under the building and through the garden, but no source gives its line, so it is left out.
const flags = 'flags:#cfc8b8',
  pavers = 'herringbone:#b9806a',
  gravel = 'aggregate:#b7a88e',
  dark = '#2f3437',
  bronze = 'metal:#6f6748'
const greens = ['#6d8a4a', '#7f9256', '#5d7f45', '#8a9a62']

// The left wheel track has a narrow irregular seam and patches of
// older surfacing. Fit the short runs to the 2025 photo, 7 mm above
// the standard road finish without changing the walking plane.
function repairs(k: Kit) {
  const patch = (paint: string, points: Vec2[]) =>
    pave(
      k,
      points.map(([s, r]) => herschel(s, r)),
      -0.002,
      'asphalt:' + paint
    )
  patch('#a19a90', [
    [81.5, 0.87],
    [82.1, 0.83],
    [83.2, 0.9],
    [83.3, 0.81],
    [82.35, 0.73],
    [81.6, 0.76],
  ])
  patch('#b7b2a8', [
    [84.3, 0.87],
    [86.1, 0.89],
    [86.32, 0.68],
    [84.24, 0.66],
  ])
  patch('#b3ada3', [
    [82.27, -0.1],
    [83.19, -0.12],
    [83.2, -0.56],
    [82.2, -0.5],
  ])
  patch('#c4b9ad', [
    [86.5, 0.89],
    [94.3, 0.86],
    [94.2, 0.66],
    [91.18, 0.63],
    [86.5, 0.74],
  ])
}

// Occlusion beneath the parked bodies. Clip the central patch and
// its falloff to the same terrain as the road, carrying the shade
// through the cuts. Keep the asphalt colour and metre UVs at the rim.
function contact(k: Kit, centre: Vec2, turn: number, length: number) {
  const ring = (long: number, wide: number, shade: number) =>
    boxAt(centre, turn, long, wide)
      .reverse()
      .map(([x, z]): GroundPoint => [x, shade, z])
  const inner = ring(length - 0.8, 1.59, 0.12)
  const outer = ring(length + 0.32, 1.98, 1)
  const onRoad = ([x, , z]: GroundPoint): GroundPoint => [x, k.ground(x, z) - 0.002, z]
  const face = (a: GroundPoint, b: GroundPoint, c: GroundPoint) =>
    k.tri(onRoad(a), onRoad(b), onRoad(c), 'asphalt:#c6c1b7', undefined, [a[1], b[1], c[1]])
  clipTerrainPolygon(inner, face)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    clipTerrainPolygon([outer[i], outer[j], inner[j], inner[i]], face)
  }
}

const place: Place = {
  *paint(k) {
    // East from the drive. Mr Ignavy, 17 April 2025, Geograph 8116026.
    // Understorey on the north, a more tightly clipped garden opposite.
    thicket(k, ...wood, {
      core: ['#4c6d32', '#55743a', '#52692d'],
      rough: 0.084,
      sprays: 2.8,
      size: 0.64,
    })
    yield
    thicket(k, ...garden, {
      core: ['#394f2a', '#445a2d', '#324426'],
      rough: 0.036,
      sprays: 6,
      size: 0.48,
    })
    yield
    // Round out the crest in the gaps between stems. The photograph
    // also shows copper leaves above the dark clipped southern hedge.
    for (const [s, r, height, tint] of [
      [84, 6.12, 2.18, '#597139'],
      [94.8, 6.08, 2.48, '#577038'],
      [104.6, 6.11, 1.94, '#4a6729'],
      [118.4, 6.06, 2.46, '#627b3d'],
      [92, -6.12, 1.45, '#744638'],
    ] as const) {
      const [x, z] = herschel(s, r)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 2.5, z], height * 1.36, height, foliage(tint), { seed: s, cards: 92, size: 0.64 })
      )
    }
    for (const line of boards) boardFence(k, line, 1.82, '#847252')
    for (const [x, z] of columns) lampColumn(k, x, z, yaw, lampHeight)
    repairs(k)
    panelVan(k, van, yaw, -0.009)
    absolute(k, () => contact(k, van, yaw, 4.81))
    yield
    for (const car of parkedCars) {
      if (car.way !== 'w4678998') continue
      absolute(k, () => contact(k, car.centre, car.yaw - Math.PI / 2, 4.4 * car.scale))
      yield
    }
    for (const [line, height] of hedges) {
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]],
          n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 24)
        const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        for (let j = 0; j < n; j++) {
          hedge(k, [at(j / n), at((j + 1) / n)], height, 0.9, '#4d7038')
          yield
        }
      }
    }
    // Forecourt and the path to Sylvester Road.
    pave(
      k,
      [
        [-1094.2, -109.9],
        [-1090, -110.3],
        [-1088.7, -113],
        [-1087.7, -114.3],
        [-1089.4, -117.2],
        [-1093, -116],
        [-1095, -113.4],
      ],
      -0.01,
      flags
    )
    pave(
      k,
      [sylvester(31.7, 4.45), sylvester(33.7, 4.45), [-1094.4, -114.1], [-1095, -113.4], [-1094.6, -112]],
      -0.014,
      pavers
    )
    yield
    for (const [x, z] of [
      [-1098.2, -111.3],
      [-1096.2, -111.2],
      [-1098, -114.6],
      [-1095.6, -115],
      [-1093.4, -116.6],
    ])
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 0.28, z, 0.07, 0.08, 0.6, dark, 8)
        k.cyl(x, 0.61, z, 0.05, 0.09, 0.07, dark, 8)
      })
    const [x, z] = bust
    rigid(k, k.ground(x, z), () => {
      k.box(x, 0.55, z, 0.46, 1.3, 0.46, 'brick:#e3bfb6')
      k.box(x, 1.23, z, 0.52, 0.06, 0.52, 'stone:#cfc8ba')
      const head: [number, number][] = [
        [0.17, 1.26],
        [0.1, 1.42],
        [0.065, 1.49],
        [0.115, 1.6],
        [0.065, 1.71],
        [0, 1.71],
      ]
      turned(k, x, z, head, bronze)
    })
    yield
    // Gravel along the veranda, with low planting on its garden side.
    const line: Vec2[] = [
      [-1078.2, -87.4],
      [-1076.4, -105.4],
      [-1065.2, -112.6],
      [-1049.4, -107.2],
    ]
    const inner: Vec2[] = [
      [-1079.6, -87.3],
      [-1077.9, -106.2],
      [-1065.4, -114.1],
      [-1048.9, -108.5],
    ]
    for (let i = 1; i < line.length; i++)
      pave(k, [inner[i - 1], inner[i], line[i], line[i - 1]], -0.014, gravel)
    yield
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.7)
      for (let j = 1; j < n; j++) {
        if (j % 4 === 3) continue
        const t = j / n,
          out = 0.7 + (j % 2) * 0.4,
          d = Math.hypot(b[0] - a[0], b[1] - a[1])
        const [p, q] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
        shrub(
          k,
          p + (out * -(b[1] - a[1])) / d,
          q + (out * (b[0] - a[0])) / d,
          0.5 + ((j * 3) % 4) * 0.15,
          greens[(j * 3 + i) % 4]
        )
      }
      yield
    }
    for (const [x, z, size] of [
      [-1096.8, -104, 0.9],
      [-1097.2, -101.6, 1.1],
      [-1097.8, -97, 0.8],
      [-1098.4, -92.6, 1.2],
      [-1091, -121.4, 1.1],
      [-1088.4, -123, 0.9],
      [-1084.6, -125.4, 1.2],
    ])
      shrub(k, x, z, size, greens[Math.round(size * 10) % 4])
  },
}
export default place
