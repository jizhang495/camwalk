import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { homePlans, toWorld } from '../homePlan'
import { kerbside, road, walk, type Kerbside } from '../kerbside'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { strip, thicket } from '../ruralParts'
import { walkTrees } from './plans/windsorVerges'

// Windsor Road towards Oxford Road, April 2026. Both asphalt walks
// run behind grass and trees. Marked parking bays on the left.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fmeLpWQSEVrXpQFiENCjXQ&heading=136.44&pitch=-6.30&fov=90
// https://www.google.com/maps/@?api=1&map_action=pano&pano=oCRr1X4p8E9bnvgu4nCAUg&heading=131.94&pitch=-6.30&fov=90
//
// Distances along the mapped roads to each bend in the parallel walks.
// The raised verge falls to ground level part way across some walks.
// Draw the inner half of each walk with the verge so they share this
// slope. The outer half meets the private drives at their original level.
// Drop widths and the lengths and occupancy of the bays are estimates.
const west: [Kerbside, Kerbside] = [
  {
    line: [
      [0, 3, 5.82, 6.641],
      [75.98, 3, 5.91, 6.732],
      [83.35, 3, 6.39, 7.208],
      [135.63, 3, 4.93, 5.751],
      [172.31, 3, 5.78, 6.598],
      [180.98, 3, 5.3, 6.119],
      [184.28, 3, 5.28, 6.096],
    ],
    drives: [
      [1.7, 5.4],
      [12.25, 16],
      [27.75, 31.45],
      [38.4, 42.25],
      [45.5, 49.3],
      [57.8, 61.6],
      [63.5, 68],
      [79.3, 87.1],
      [98.7, 103.3],
      [103.9, 107.6],
      [118.4, 122.7],
      [123.5, 127.4],
      [135.6, 139.5],
      [140.5, 144.75],
      [156.3, 160.85],
      [161.8, 165.75],
      [176.15, 179.75],
    ],
  },
  {
    line: [
      [0, 3, 5.47, 6.29],
      [3.9, 3, 5.23, 6.051],
      [39.23, 3, 5.72, 6.536],
      [171.23, 3, 5.99, 6.812],
      [172.31, 3, 5.92, 6.738],
      [184.28, 3, 6.06, 6.878],
    ],
    drives: [
      [7.4, 11.8],
      [15.6, 19.35],
      [23, 26.9],
      [35.7, 39.4],
      [44.6, 48.35],
      [55.3, 59.1],
      [63.45, 67.2],
      [74.6, 78.4],
      [82.15, 85.9],
      [92.7, 96.5],
      [98.1, 102.4],
      [110.35, 115.1],
      [116.4, 120.3],
      [128, 136.2],
      [144.5, 152.25],
      [160.8, 169.65],
      [179.3, 184.3],
    ],
  },
]
// The cycle link by the playing fields lands across the last drop on
// the right of the western way and the first on the right of this one.
const east: [Kerbside, Kerbside] = [
  {
    line: [
      [0, 3, 5.28, 6.096],
      [100.02, 3, 5.37, 6.189],
      [147.913, 3, 5.86, 5.956],
      [148.65, 3, 3.13, 5.244],
      [148.921, 3, 3.13, 4.982],
      [150.3, 3, 3.13, 4.334],
      [150.91, 3, 3.13, 4.046],
      [151.1, 3, 3.13, 4.06],
    ],
    drives: [
      [2.2, 6.15],
      [15.15, 20.1],
      [36.2, 44],
      [54.2, 61.35],
      [75.9, 83.8],
      [94.1, 97.9],
      [99.15, 103.55],
      [115.3, 123.1],
      [134.65, 138.4],
      [145.5, 150.3],
    ],
    open: [[148.65, 151.1]],
  },
  {
    line: [
      [0, 3, 6.06, 6.878],
      [74.76, 3, 6.3, 7.115],
      [126.64, 3, 5.23, 6.051],
      [145.11, 3, 5.28, 6.103],
      [146.4, 3, 3.13, 5.805],
      [148.6, 3, 3.13, 5.1],
      [151.1, 3, 3.13, 5.1],
    ],
    drives: [
      [0, 6.15],
      [20.45, 27.45],
      [39.2, 47.55],
      [59, 63.2],
      [71.45, 79.1],
      [90.5, 99.7],
      [109.8, 113.6],
      [115.55, 120.2],
      [131.55, 135.05],
      [142.4, 146.4],
    ],
    open: [[149.75, 151.1]],
  },
]

const westernBays: Vec2[] = [
  [17.5, 26.5],
  [32.15, 37.65],
  [50, 56.85],
  [68.9, 78.3],
  [88.2, 97.5],
  [108.6, 117.45],
  [128.65, 134.7],
  [145.9, 155.4],
  [166.9, 175.2],
]
const easternBays: Vec2[] = [
  [7.1, 14.2],
  [21.4, 34.95],
  [45.2, 53.05],
  [62.65, 74.5],
  [84.95, 92.9],
  [104.8, 114.05],
  [124.3, 133.4],
  [139.2, 144.55],
]

// Hugh Venables, 11 March 2013, https://www.geograph.org.uk/photo/3378980
// Both grey trunks broaden at the roots. Follow the existing seeded
// stems to the first boughs. Their crowns and walking guards stay put.
function bole(k: Kit, [x, z]: Vec2, dx: number, dz: number, width: number) {
  const ring = (y: number, r: number) =>
    Array.from({ length: 11 }, (_, i): P3 => {
      const a = (i * Math.PI) / 5 + 0.08 * y
      const radius = width * r * (1 + 0.09 * Math.sin(3 * a + y))
      return [x + dx * (y + 0.13) + radius * Math.cos(a), y, z + dz * (y + 0.13) + radius * Math.sin(a)]
    })
  rigid(k, k.ground(x, z), () => {
    let foot = ring(-0.08, 1.48)
    for (const [y, r] of [
      [0.23, 1.19],
      [1.18, 1],
      [1.97, 0.83],
      [2.62, 0.57],
      [2.96, 0.2],
    ]) {
      const top = ring(y, r)
      for (let i = 0; i < 10; i++) {
        const [a, b, c, d] = [foot[i], top[i], top[i + 1], foot[i + 1]]
        const bark = y < 0.3 ? 'bark:#514e41' : 'bark:#898680'
        const s = i / 10,
          t = (i + 1) / 10,
          v = a[1] * 0.84,
          u = y * 0.84
        k.tri(a, b, c, bark, [
          [s, v],
          [s, u],
          [t, u],
        ])
        k.tri(a, c, d, bark, [
          [s, v],
          [t, u],
          [t, v],
        ])
      }
      foot = top
    }
  })
}

// The street study already clips the hedges at every gate. Keep the
// sprays on those runs and give the near returns a softer, stepped top.
function* westHedges(k: Kit) {
  for (const id of ['w161887769', 'w886042250', 'w161887797', 'w886042249']) {
    for (const { frame, garden } of homePlans.get(id) ?? []) {
      for (const { kind, a, b, height } of garden?.items ?? []) {
        if (kind !== 'hedge') continue
        const length = Math.hypot(b[0] - a[0], b[1] - a[1])
        const along = (s: number) =>
          toWorld(frame, [a[0] + ((b[0] - a[0]) * s) / length, a[1] + ((b[1] - a[1]) * s) / length])
        const end = Math.abs(b[0] - a[0]) > 0.45 ? length : Math.min(length, 1.8)
        thicket(k, [along(0.18), along(end - 0.18)], 0.61, height + 0.11, {
          core: ['#415735', '#354c31', '#485835'],
          tints: ['#849370', '#687e58', '#98a084'],
          rough: 0.095,
          sprays: 17,
          size: 0.37,
        })
      }
    }
    yield
  }
}

export default {
  ribbon(k, f, index, section) {
    const { half, d } = section
    if (f.tags.highway === 'footway') {
      // These paths run in opposite directions. The garden edge is on
      // the right of each. Retain the full width beyond Windsor Road.
      const north = f.id === 'w1204501395'
      if (north ? index < 13 : index > 6) return strip(k, section, -half, half, road, -0.021)
      // At the west end the road stops part way along both path segments.
      // Match the fall of the kerbed half over its last 1.5 m.
      const back = (from: number, to: number, h: number, end = h) =>
        strip(k, section, 0, half, walk, [[h, end], -0.021], from, to)
      if (north && index === 18) {
        back(0, 0.91578, -0.008)
        back(0.91578, 0.93547, -0.008, -0.028)
        back(0.93547, 0.99585, -0.028)
        return strip(k, section, -half, half, road, -0.021, 0.99585, 1)
      }
      if (!north && index === 0) {
        strip(k, section, -half, half, road, -0.021, 0, 0.7594)
        return back(0.7594, 1, -0.028)
      }
      if (!north && index === 1) {
        back(0, 0.0196, -0.028)
        back(0.0196, 0.062, -0.028, -0.008)
        return back(0.062, 1, -0.008)
      }

      // Give back the full width where each path turns at Oxford Road.
      if (!north && index === 6) {
        strip(k, section, [0, -half], half, walk, [-0.008, -0.021], 0, 0.366)
        return strip(k, section, -half, half, road, [[-0.008, -0.021], -0.021], 0.366, 1)
      }
      if (north && index === 13) return strip(k, section, [-half, 0], half, walk, [-0.008, -0.021])
      return back(0, 1, -0.008)
    }
    const first = f.id === 'w4076085'
    const [left, right] = first ? west : east
    kerbside(k, f, index, section, -1, left)
    kerbside(k, f, index, section, 1, right)
    // The last drop opens flat into the cycle crossing. Carry the ramp
    // across the 13 cm that the kerb occupies on the rest of this side.
    if (!first) strip(k, section, -3.13, -3, walk, -0.001, 148.65 / d, 150.3 / d)
    streetParking(k, f.id, index)
    if (index) return

    // A slotted gully just before the south-west drive, looking west.
    // https://www.geograph.org.uk/photo/3378980 (11 March 2013)
    if (first) {
      strip(k, section, 2.57, 2.99, 'metal:#706e6a', -0.003, 78.75 / d, 79.29 / d)
      strip(k, section, 2.61, 2.95, 'grate:#514f4e', 0, 78.79 / d, 79.25 / d)
      k.later?.(function* () {
        bole(k, walkTrees[0], -0.067, 0.055, 0.107)
        bole(k, walkTrees[1], 0.054, -0.027, 0.096)
        yield
        yield* westHedges(k)
      })
    }

    // Break the white line at every drive. Two short returns face the
    // kerb at each end of a bay, leaving the road centre unmarked.
    const line = (a: number, b: number, r: number, R: number) =>
      strip(k, section, r, R, 'marking:#e3dfd2', -0.002, a / d, b / d)
    for (const [a, b] of first ? westernBays : easternBays) {
      for (const s of [a, b - 0.08]) {
        line(s, s + 0.08, -2.94, -2.35)
        line(s, s + 0.08, -1.64, -0.9)
      }
      const count = Math.round((b - a) / 1.2)
      const pitch = (b - a - 0.16) / (count + 0.5)
      for (let i = 0; i <= count; i++) {
        const start = a + 0.08 + i * pitch
        line(start, start + pitch / 2, -0.98, -0.9)
      }
    }
  },
} satisfies Place
