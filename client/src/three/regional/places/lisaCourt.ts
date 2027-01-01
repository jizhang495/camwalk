import type { Feature, Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { coat, panel, soldiers } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, glazed, houseDoor, pitched, sheet, threshold, walls, type P3 } from '../placeParts'
import { picnicTable } from '../wolfsonFlatsParts'
import { paintYard } from '../yardParts'
import {
  bench,
  bicycleYaw,
  court,
  cycle,
  pier,
  rail,
  screens,
  yaw,
  westWalls,
  linkWalls,
  eastWalls,
} from './plans/lisaCourt'

// D10 B262. Buff stock, short red soldiers and dark casements at the
// stepped entrance. The three rises in the tiled roof follow the
// surface survey. The brickwork also appears behind 130 Green End Road.
// https://www.onthemarket.com/details/19008960/
// https://www.rightmove.co.uk/house-prices/details/09494c83-4ad2-44f0-b6e2-0c18d3ada87f
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const buff = coat('gault:#d2b57c:#b59472:0.58')
const red = coat('brick:#844836:#ad7d58:0.33')
const trim = 'enamel:#46332a',
  iron = 'metal:#433835'
const roof = 'slate:#817562'
const eaves = 5.374

function head(k: Kit, x: number, w: number, y: number) {
  const a = x - w / 2 - 0.039,
    b = x + w / 2 + 0.039
  const h = 0.214
  soldiers(
    k,
    [
      [a, y, 0.037],
      [b, y, 0.037],
      [b, y + h, 0.037],
      [a, y + h, 0.037],
    ],
    red,
    h,
    a,
    b
  )
}

// Two pairs of full-height doors, with a shallow iron Juliet railing
// above the rear patio. Warm red headers extend across the frames.
// https://www.cheffins.co.uk/property-auctions/lot-view%2C10-lisa-crt-cambridge_4432.htm
function juliet(k: Kit, x: number, w: number) {
  for (const y of [0.142, 2.883]) {
    glazed(k, x, y, w, 1.942, {
      lights: 2,
      frame: trim,
      sill: 'stone:#7f6851',
      glass: y < 1 ? 'glass:#615e59' : 'glass:#87817a',
    })
    head(k, x, w + 0.037, y + 1.954)
  }
  const width = w + 0.269
  for (const y of [2.958, 3.956]) k.box(x, y, 0.184, width, 0.035, 0.031, iron)
  for (const side of [-1, 1]) k.box(x + (side * width) / 2, 3.951, 0.092, 0.036, 0.04, 0.195, iron)
  const bars = Math.ceil(width / 0.126)
  for (let i = 0; i <= bars; i++) k.box(x + width * (i / bars - 0.5), 3.462, 0.187, 0.017, 1.016, 0.016, iron)
}

type Bay = [x: number, width: number, kind?: 'door' | 'high' | 'garden' | 'juliet']
// The aerials and receiver dishes in the older view help distinguish
// the central gable from the deeper one at the right.
function receivers(k: Kit, site: Feature, w: number) {
  const metal = 'metal:#606268'
  function dish(x: number, y: number, r: number) {
    k.rod(x, y - 0.126, 0, x, y, 0.301, 0.027, metal, 5)
    k.cyl(x, y, 0.323, r, r * 0.695, 0.065, metal, 14, 1.246)
    k.rod(x, y - r * 0.75, 0.381, x, y - 0.074, 0.65, 0.013, iron, 4)
    k.box(x, y - 0.053, 0.648, 0.052, 0.056, 0.082, iron)
    k.cyl(x - 0.052, y / 2 + 0.139, 0.034, 0.013, 0.013, y - 0.272, iron, 4)
  }
  if (site.id === 'w130127359') {
    dish(0.867, 3.84, 0.338)
    dish(0.895, 2.698, 0.185)
    return
  }
  const high = site.id === 'w781135430'
  const u = high ? w / 2 : w - 0.193,
    y = high ? 6.767 : 5.316
  dish(w - 0.557, 2.99, 0.231)
  k.rod(u, y - 0.122, 0.113, u + 0.046, y + 0.716, 0.118, 0.017, metal, 5)
  k.rod(u - 0.591, y + 0.667, 0.118, u + 0.155, y + 0.667, 0.118, 0.011, metal, 4)
  for (let j = 0; j < 6; j++) {
    const x = u - 0.567 + 0.122 * j
    k.rod(x, y + 0.609, 0.007, x, y + 0.724, 0.23, 0.009, iron, 4)
  }
}

function openings(k: Kit, site: Feature, ring: Vec2[], faces: Bay[][], height = eaves) {
  walls(
    k,
    site,
    height,
    (face, base, i) => {
      const w = face.w
      k.box(0, (height + base) / 2, -0.071, w + 0.028, height - base, 0.13, buff.tint)
      panel(k, -w / 2, w / 2, base, height, 0, buff)
      k.box(0, (0.149 + base) / 2, 0.004, w, 0.149 - base, 0.024, 'brick:#916a4e')
      k.at(-w / 2, 0, 0, 0, () => {
        for (const [x, width, kind] of faces[i]) {
          if (kind === 'juliet') {
            juliet(k, x, width)
            continue
          }
          const paint = { frame: trim, sill: 'stone:#907357', lights: width < 0.826 ? 1 : 2 }
          glazed(k, x, 3.656, width, 1.085, { ...paint, glass: 'glass:#756968' })
          head(k, x, width, 4.751)
          if (kind === 'door') {
            const y = threshold(k, site, face, x - w / 2)
            houseDoor(k, x, y, trim, 'enamel:#352924')
            head(k, x, 1.089, y + 2.148)
          } else if (kind !== 'high') {
            const sill = kind === 'garden' ? 0.135 : 1.042
            glazed(k, x, sill, width, 2.122 - sill, { ...paint, glass: 'glass:#534941' })
            head(k, x, width, 2.131)
          }
        }
        if (i === 7) receivers(k, site, w)
        if (w > 4.56) k.cyl(0.186, 2.576, 0.065, 0.041, 0.053, 5.389, iron, 7)
      })
    },
    ring
  )
}

// Each line joins the two consecutive hip points above its wall.
// Repeat a point at the short end to form one triangular slope.
function cap(k: Kit, e: Vec2[], top: P3[], gable = false) {
  const feet = e.map(([x, z], i): P3 => {
    const [l, b] = e[(i + e.length - 1) % e.length],
      [r, f] = e[(i + 1) % e.length]
    const u = 0.246 / Math.hypot(x - l, z - b),
      v = 0.246 / Math.hypot(r - x, f - z)
    return [x + u * (b - z) + v * (z - f), eaves - 0.046, z + u * (x - l) + v * (r - x)]
  })
  for (const [i, a] of feet.entries()) {
    const j = (i + 1) % feet.length
    const b = feet[j],
      p = top[i],
      q = top[j]
    if (gable && i === 7) {
      sheet(k, [[e[i][0], eaves - 0.01, e[i][1]], [e[j][0], eaves - 0.01, e[j][1]], p], buff.tint)
      for (const corner of [a, b]) k.rod(...corner, ...p, 0.104, red.tint, 5)
      continue
    }
    sheet(k, [a, b, q, p], roof)
    sheet(k, [[e[i][0], eaves - 0.051, e[i][1]], [e[j][0], eaves - 0.051, e[j][1]], b, a], trim)
    k.rod(...a, ...b, 0.068, iron, 6)
    k.rod(...a, ...p, 0.041, 'matte:#70604d', 5)
    if (p !== q) k.rod(...p, ...q, 0.051, 'matte:#675743', 5)
  }
}

function north(k: Kit, site: Feature) {
  const far: P3 = [2137.963, 7.257, -2015.376],
    cross: P3 = [2134.919, 7.257, -2017.354]
  const side: P3 = [2137.319, 7.257, -2021.046],
    end: P3 = [2131.549, 7.257, -2019.545]
  cap(k, westWalls, [far, far, cross, side, side, cross, end, end])
  openings(k, site, westWalls, [
    [
      [0.969, 0.685],
      [4.883, 1.329],
    ],
    [[1.582, 0.649]],
    [
      [1.375, 1.063, 'door'],
      [3.293, 0.68],
    ],
    [
      [1.578, 1.093, 'door'],
      [3.117, 0.638],
      [5.837, 1.482],
      [7.596, 0.723],
    ],
    [[3.436, 1.075, 'door']],
    [[1.377, 0.723]],
    [
      [1.798, 1.051, 'door'],
      [3.376, 0.672],
      [6.486, 0.645, 'high'],
    ],
    [
      [2.017, 1.518],
      [5.54, 1.931, 'garden'],
      [9.147, 1.471],
      [12.612, 1.449, 'juliet'],
    ],
  ])
  k.at(2130.5, 0, -2024.5, yaw, () => {
    // The aerial drops beside the narrow landing light.
    k.rod(4.827, 0.213, 0.053, 4.827, 6.455, 0.396, 0.019, iron, 5)
    k.rod(4.827, 6.455, 0.396, 6.21, 6.533, 0.396, 0.018, iron, 5)
    k.box(4.827, 4.562, 0.292, 0.133, 0.144, 0.456, iron)
    k.box(0.284, 2.819, 0.086, 0.173, 0.239, 0.186, iron, -0.31)
  })
}

// The short linking block is stepped by half its depth. Its pitches
// fall to two parallel gutters between the larger blocks.
function middle(k: Kit, site: Feature) {
  openings(
    k,
    site,
    linkWalls,
    [
      [
        [1.826, 0.687],
        [3.341, 1.026, 'door'],
        [6.056, 1.212],
      ],
      [],
      [
        [1.644, 1.363],
        [4.658, 1.116, 'door'],
        [6.247, 0.731],
      ],
      [[2.365, 0.78]],
      [
        [2.177, 1.215],
        [5.353, 1.722, 'garden'],
      ],
      [],
      [
        [2.097, 1.493],
        [5.508, 1.693, 'garden'],
      ],
      [[1.987, 1.263, 'juliet']],
    ],
    5.173
  )
  k.at(2146.411, 0, -2020.698, 0.97624, () => {
    pitched(k, {
      w: 4.034,
      d: 2.224,
      eaves: 5.173,
      ridge: 7.287,
      finish: roof,
      wall: buff.tint,
      trim,
      hips: [0.328, 0.29],
      over: 0.182,
    })
  })
  k.at(2144.02, 0, -2012.929, 0.98409, () => {
    pitched(k, {
      w: 3.761,
      d: 2.018,
      eaves: 5.173,
      ridge: 6.931,
      finish: roof,
      wall: buff.tint,
      trim,
      hips: [0, 0.302],
      over: 0.142,
    })
  })
}

function east(k: Kit, site: Feature) {
  const end: P3 = [2148.455, 7.503, -2006.361],
    far: P3 = [2156.549, 7.295, -2018.115]
  const cross: P3 = [2155.225, 7.329, -2016.192],
    side: P3 = [2150.476, 7.329, -2019.277]
  cap(k, eastWalls, [end, far, far, cross, side, side, cross, end], true)
  openings(k, site, eastWalls, [
    [
      [1.576, 1.316],
      [4.569, 1.105, 'door'],
      [6.272, 0.753],
      [9.91, 1.547],
      [12.58, 1.08],
      [14.988, 1.491],
    ],
    [
      [1.906, 1.224],
      [4.418, 1.078, 'door'],
    ],
    [],
    [
      [1.122, 0.642],
      [3.353, 1.295],
    ],
    [
      [1.597, 1.06, 'door'],
      [3.143, 0.672],
      [5.785, 1.168],
    ],
    [],
    [
      [2.08, 1.573],
      [4.397, 0.617],
      [6.626, 1.281],
    ],
    [
      [2.212, 1.532, 'juliet'],
      [5.729, 1.042, 'door'],
      [7.641, 0.675],
    ],
  ])
}

// Keep a gap between the slab screen and the open post-and-rail
// fence beside the bicycle. The concrete spans follow the slope.
function screen(k: Kit, line: Vec2[]) {
  along(k, line, 1.997, (size, _, last) => {
    const stone = 'stone:#aaa494'
    for (let j = 0; j < 5; j++)
      k.box(0, j * 0.34 + 0.125, 0, size - 0.058, 0.333, 0.088, j % 2 === 0 ? stone : 'stone:#a49e90')
    k.box(-size / 2, 0.771, 0, 0.109, 1.935, 0.137, stone)
    if (last) k.box(size / 2, 0.771, 0, 0.109, 1.935, 0.137, stone)
  })
}

export default {
  homes: { w130127361: north, w781135430: middle, w130127359: east },
  *paint(k) {
    yield* paintYard(k, court)
    for (const line of screens) screen(k, line)
    along(k, rail, 1.957, (size, _, last) => {
      const wood = 'wood:#756045'
      for (const y of [0.39, 0.838]) k.box(0, y, 0.06, size, 0.1, 0.063, wood)
      k.box(-size / 2, 0.396, 0, 0.109, 1.093, 0.109, wood)
      if (last) k.box(size / 2, 0.396, 0, 0.109, 1.093, 0.109, wood)
    })
    onGround(k, pier, yaw, () => {
      k.box(0, 1.154, 0, 0.672, 2.421, 0.559, buff.tint)
      k.box(0, 2.371, 0, 0.718, 0.058, 0.597, 'stone:#5f5042')
    })
    yield
    onGround(k, cycle, bicycleYaw, () => bicycle(k, '#394050', false))
    onGround(k, bench, yaw, () => picnicTable(k))
  },
} satisfies Place
