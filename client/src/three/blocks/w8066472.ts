import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { glazed, sheet, walls, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// D11 B013-S1, Orchard Park Community Primary School. The 2018
// photographs show the dots on the green bays after the 2013 extension.
const yellow = 'render:#f2e4a6',
  leaf = 'enamel:#36983f',
  orange = 'enamel:#ee622d'
const roof = 'ribbedMetal:#c8ced1',
  edgeTrim = 'metal:#95a3b1',
  frame = 'metal:#707d84'
const eave = 3.16,
  high = 4.46
const bayEnds = [4, 9, 15]
function height(i: number) {
  return bayEnds.includes(i) || bayEnds.includes(i - 1) ? high : eave
}

function classrooms(k: Kit, site: Feature) {
  // The strip of low roofs bends three times between the original
  // south range and the later return. Join the hips to the mapped
  // eave corners, with separate, outward slopes on the three bays.
  // Ridge positions and levels from EA TL4060 last returns.
  const edge = site.points.map(([x, z], i): P3 => [x, height(i), z])
  const elbow: P3 = [-118.56, 4.96, -3273.91],
    east: P3 = [-99.53, 4.86, -3267.99],
    south: P3 = [-114.23, 4.59, -3286.51],
    middle: P3 = [-114.42, 4.51, -3304.18],
    north: P3 = [-115.21, 4.67, -3319.64],
    turn: P3 = [-118.25, 4.81, -3338.36],
    bend: P3 = [-128.02, 5.11, -3336.17],
    returnHip: P3 = [-126.01, 5.06, -3328.39],
    west: P3 = [-136.86, 4.74, -3274.62],
    farHip: P3 = [-136.32, 4.49, -3287.25],
    end: P3 = [-112.56, 4.84, -3339.64]
  const slope = (...points: (number | P3)[]) =>
    sheet(
      k,
      points.map((p) => (typeof p === 'number' ? edge[p] : p)),
      roof
    )
  slope(0, 1, east, elbow)
  slope(1, 2, east)
  slope(2, 3, east)
  slope(3, 6, east)
  slope(6, 7, elbow, east)
  slope(7, south, elbow)
  slope(7, 8, south)
  slope(8, 11, south)
  slope(11, 12, middle, south)
  slope(12, 13, middle)
  slope(13, 14, north, middle)
  slope(14, 17, north)
  slope(17, 18, turn, north)
  slope(18, 19, end, turn)
  slope(19, 20, end)
  slope(20, 21, bend, turn, end)
  slope(21, 22, returnHip, bend)
  slope(22, 23, returnHip)
  slope(23, bend, returnHip)
  slope(23, turn, bend)
  slope(23, 24, north, turn)
  slope(24, 25, middle, north)
  slope(25, 26, middle)
  slope(26, 27, middle)
  slope(27, 28, middle)
  slope(28, 29, south, middle)
  slope(29, elbow, south)
  slope(29, 30, west, elbow)
  slope(30, farHip, west)
  slope(30, 31, farHip)
  slope(31, 32, farHip)
  slope(32, 33, west, farHip)
  slope(33, 0, elbow, west)
  slope(3, 4, 5, 6)
  slope(8, 9, 10, 11)
  slope(14, 15, 16, 17)
}

function windows(k: Kit, x: number, w: number, door = false) {
  glazed(k, x, 0.817, w, 1.562, {
    frame,
    lights: w > 2 ? 3 : 1,
    transom: 0.744,
    sill: door ? '' : edgeTrim,
    glass: 'glass:#3a4853',
  })
  if (door) {
    k.box(x, 0.381, 0.038, w, 0.796, 0.074, frame)
    panel(k, x, 0.457, 0.078, w - 0.15, 0.553, 'glass:#32434f')
    k.box(x + w / 2 - 0.128, 1.047, 0.104, 0.025, 0.266, 0.055, edgeTrim)
  }
}

function classroomBay(k: Kit, i: number, w: number) {
  for (let j = 1; j < 4; j++) panel(k, w * (j / 4 - 0.5), 1.72, 0.003, 0.018, 2.71, '#267834')
  for (const y of [1.05, 2.12, 3.08]) panel(k, 0, y, 0.004, w, 0.016, '#267834')
  if (bayEnds.includes(i)) {
    panel(k, 0, 3.77, 0.003, 0.018, 1.301, '#267834')
    k.cyl(0, 2.07, 0.019, 0.996, 0.996, 0.023, orange, 32, Math.PI / 2)
    k.box(0, 3.756, 0.081, 0.131, 0.118, 0.176, '#38423d')
  } else {
    const s = bayEnds.includes(i + 1) ? -1 : 1
    windows(k, s * (w / 2 - 0.819), 0.982, true)
    windows(k, s * (w / 2 - 2.465), 1.024)
    k.box(s * (w / 2 - 0.819), 2.804, 0.056, 0.346, 0.119, 0.141, 'light:#e7e8da')
  }
}

// The canopy rises away from the entrance. Bright orange caps
// and shoes follow the September 2007 Ring Fort Road photograph.
function entrance(k: Kit) {
  for (const s of [-1, 1]) {
    windows(k, s * 0.501, 0.992, true)
    windows(k, s * 1.348, 0.681)
    const x = s * 1.71
    k.box(x, 1.376, 3.064, 0.284, 2.842, 0.287, leaf)
    for (const y of [0.077, 2.518]) k.box(x, y, 3.064, 0.299, y === 0.077 ? 0.32 : 0.483, 0.302, orange)
    sheet(
      k,
      [
        [x, 2.755, 0],
        [x, 2.755, 3.251],
        [x, 3.827, 3.251],
        [x, 3.043, 0],
      ],
      leaf
    )
    k.box(x, 3.446, 1.628, 0.092, 0.138, 3.394, edgeTrim, -0.236)
  }
  k.box(0, 2.776, 1.638, 3.484, 0.134, 3.288, leaf)
  k.box(0, 3.291, 3.238, 3.483, 1.014, 0.094, leaf)
  k.box(0, 3.471, 1.609, 3.583, 0.126, 3.429, roof, -0.236)
}

function elevation(k: Kit, i: number, w: number, base: number) {
  const a = height(i),
    b = height((i + 1) % 34),
    h = (a + b) / 2
  const bay = a === high || b === high
  sheet(
    k,
    [
      [-w / 2, base, 0],
      [w / 2, base, 0],
      [w / 2, b, 0],
      [-w / 2, a, 0],
    ],
    bay ? leaf : yellow
  )
  k.box(0, (base + 0.25) / 2, 0, w, 0.25 - base, 0.086, 'brick:#92533d')
  const slope = Math.atan2(b - a, w)
  k.box(0, h - 0.071, 0.121, Math.hypot(w, b - a) + 0.068, 0.18, 0.327, edgeTrim, 0, 0, slope)
  if (bay) return classroomBay(k, i, w)
  if (i === 33) k.at(6.45, 0, 0, 0, () => entrance(k))
  const n = Math.floor((w + 0.25) / 4.036),
    step = w / Math.max(1, n)
  for (let j = 0; j < n; j++) {
    const x = step * (j + 0.5) - w / 2
    if (i === 33 && Math.abs(x - 6.45) < 3.4) continue
    const exit = (i === 11 || i === 13 || i === 17) && j === 0
    if (exit) {
      windows(k, x, 0.929, true)
      for (const s of [-1, 1]) windows(k, x + s * 0.877, 0.823)
      // Pupil work and notices taped inside the lower panes.
      for (const [dx, y, tint] of [
        [-0.81, 1.66, '#99b8c1'],
        [-0.883, 1.374, '#cdc8ab'],
        [-0.164, 1.524, '#c4bcaa'],
        [0.784, 1.413, '#83ada5'],
        [0.93, 1.207, '#b6ba86'],
      ] as const)
        panel(k, x + dx, y, 0.076, 0.188, 0.221, tint)
    } else windows(k, x, 2.623)
    if (j % 2 && i < 21) k.cyl(x - step / 2, 2.72, 0.056, 0.142, 0.142, 0.146, 'metal:#939995', 12, Math.PI / 2)
  }
  if (w > 6.2) k.box(w / 2 - 0.156, 1.478, 0.053, 0.076, 3.143, 0.091, frame)
  // One bank of roof collectors above the south-facing classrooms.
  if (i === 0) {
    for (let j = 0; j < 5; j++) {
      const x = -5.44 + j * 1.108
      k.box(x, 3.808, -2.947, 1.1, 0.134, 2.026, edgeTrim, 0.192)
      k.box(x, 3.877, -2.928, 1.01, 0.031, 1.91, 'glass:#354d64', 0.192)
    }
  }
}

// The upper hall is the only tall element. Its two banks of high
// windows look across the lower roofs towards the car park and bank.
function hall(k: Kit, site: Feature) {
  const ring: Vec2[] = [[-134.06, -3275.71], [-120.64, -3274.18], site.points[29], site.points[30]]
  const peak: P3 = [-127.08, 9.265, -3281.12]
  const eaves = 7.28
  walls(
    k,
    site,
    eaves,
    ({ w }, _, i) => {
      // Along the north edge the upper wall starts exactly where the
      // yellow render finishes. The other sides rise through the roof.
      k.box(0, (eaves + eave) / 2, -0.059, w, eaves - eave, 0.118, orange)
      for (let j = 1; j < 6; j++) panel(k, w * (j / 6 - 0.5), 6.126, 0.003, 0.018, 2.282, '#c44f24')
      for (const y of [5.19, 6.884]) panel(k, 0, y, 0.004, w, 0.019, '#c44f24')
      if (i % 2 === 0)
        for (const x of [-3.893, 0, 3.893]) {
          glazed(k, x, 5.536, x ? 2.975 : 3.624, 1.062, {
            frame: '#4a4744',
            lights: x ? 3 : 4,
            glass: 'glass:#41494f',
            sill: '',
          })
        }
      k.box(0, eaves - 0.059, 0.138, w + 0.443, 0.172, 0.387, edgeTrim)
      k.box(w / 2 - 0.082, 5.628, 0.072, 0.119, 3.153, 0.133, edgeTrim)
    },
    ring
  )
  for (const [i, [x, z]] of ring.entries()) {
    const [u, v] = ring[(i + 1) % ring.length]
    sheet(k, [[x, eaves, z], [u, eaves, v], peak], roof)
    k.rod(x, eaves, z, ...peak, 0.051, edgeTrim, 6)
  }
}

export default {
  id: 'w8066472',
  name: 'Orchard Park Community Primary School',
  view: [-66.895, -3307.356, -104.83, -3290.15, 3.673],
  mass(k, site) {
    if (site.points.length !== 34) return false
    walls(k, site, eave, ({ w }, base, i) => elevation(k, i, w, base))
    classrooms(k, site)
    hall(k, site)
    return true
  },
} satisfies BuildingDetail
