import type { BuildingDetail } from './types'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { buildingLevel } from '../foundations'
import { length, yawOf } from '../roadPlan'
import { trinityOpenings } from '../trinityOpenings'
import { shopReveal } from '../trinityReveal'
import { panel } from '../wallPanel'
import { drain, iron } from './garretWindows'
import { courtWindow } from './laneWindows'
import { spray } from './planting'
import { sash } from './trumpingtonSashes'

// The photograph on Trinity Street belongs to w1288738587. Its narrow
// return is coincident with the end of Angel Court. Keep the one doorway,
// lane plate and corner trim here, in the plane of the college wall.
// https://www.theedkins.co.uk/jo/walks/listed/martr38.jpg (23 July 2019)
function corner(k: Kit, w: number, h: number) {
  const white = '#ede7d8'
  const buff = 'stock:#bbab90'
  const edge = w / 2
  panel(k, 0, h / 2, 0.042, w, h, buff)
  panel(k, 0, 2.878, 0.046, w, 6.221, 'stock:#97836c')
  panel(k, edge - 0.142, h / 2, 0.055, 0.284, h, 'brick:#ab7663')
  for (const [y, height] of [
    [4.626, 1.934],
    [7.481, 1.689],
  ])
    k.at(-1.941, y, 0.047, 0, () => sash(k, 0, 0, 1.042, height, 0, 3))
  // Dark recessed door and glazed fanlight. The shopfront turns the
  // corner for a short distance below the plate.
  const door = -0.982
  shopReveal(k, door, [0.471, 0.071], [0.567, 0.209], 2.811, white, 0.31)
  k.box(door, 1.079, 0.068, 0.949, 2.094, 0.063, '#232425')
  k.box(door, 2.453, 0.065, 0.945, 0.694, 0.05, 'glass:#484843')
  k.box(door, 2.109, 0.102, 0.945, 0.09, 0.063, '#332e2c')
  k.box(door, 2.868, 0.108, 1.33, 0.137, 0.218, white)
  for (const s of [-1, 1]) {
    k.box(door + s * 0.556, 1.417, 0.145, 0.079, 2.805, 0.142, white)
    for (const y of [0.609, 1.478]) k.box(door + s * 0.212, y, 0.113, 0.322, 0.699, 0.044, '#2e2b2b')
  }
  k.cyl(door - 0.346, 1.041, 0.163, 0.022, 0.022, 0.198, 'metal:#c19b60', 8)
  k.box(edge - 0.439, 1.692, 0.102, 0.872, 3.423, 0.149, '#cac1b3')
  k.box(edge - 0.429, 3.111, 0.18, 0.898, 0.458, 0.074, white)
  for (const y of [3.361, 3.438]) k.box(edge - 0.442, y, 0.14, 0.99, 0.056, 0.248, iron)
  for (const y of [0.765, 1.734, 2.498])
    k.box(edge - 0.621, y, 0.184, 0.276, y < 2 ? 0.87 : 0.456, 0.032, white)
  const plate = edge - 1.038
  k.sign(plate, 4.048, 0.107, 1.439, 0.224, 'TRINITY LANE', '#281e1e', '#faf0dd', 0, {
    font: 'Georgia',
    weight: 700,
    tracking: 0.055,
    border: true,
  })
  k.box(plate - 0.897, 3.999, 0.136, 0.186, 0.676, 0.217, '#8f8982')
  k.box(plate - 0.587, 1.905, 0.092, 0.028, 3.821, 0.035, iron)
  k.box(plate - 0.897, 4.579, 0.094, 0.033, 0.518, 0.035, iron)
  k.box(plate - 0.013, 4.838, 0.097, 1.818, 0.039, 0.036, iron)
  k.box(0, 3.533, 0.082, w, 0.027, 0.028, iron)
  k.box(-0.29, h + 1.172, -0.464, 1.693, 2.453, 0.979, buff)
  k.box(-0.29, h + 2.411, -0.464, 1.813, 0.201, 1.087, 'stock:#9f8c79')
}

// Trinity Lane, N Chadwick, 16 July 2023 and 6 October 2013.
// https://www.geograph.org.uk/photo/7790588
// https://www.geograph.org.uk/photo/3803719
// The TL4055 last returns near the lane are 7.2–8.4 m over terrain
// before rising to 9.5–11 m about 11.15 m along edge 9→8. Cut both
// wall and roof back to the ridge, keeping the rail on the mapped edge.
const step: Vec2 = [12.129, -262.149]
const eastRidge: Vec2 = [12.5, -269.14]
const westRidge: Vec2 = [1.752, -269.14]
const inset = [step, eastRidge, westRidge]
const cornerPier: Vec2 = [4.5, -264.389]
const westBack: Vec2 = [1.527, -266.45]
const cheek: Vec2 = [4.455, -266.45]
const eastBack: Vec2 = [12.357, -266.45]
const oldStock = 'mixedStock:#c0cbd3:#88857e:0.94'
const band = 'portland:#898987'
const coping = 'tooledStone:#626460'

function face(k: Kit, a: Vec2, b: Vec2, draw: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => draw(length(a, b)))
}

// Two tiers of small, irregular folds hanging over the rail. The
// photographs do not establish the contents or any lettering.
function hangings(k: Kit) {
  const cloth = ['#948682', '#365466', '#a16379', '#e0e2dd', '#6679ac', '#597560', '#a38657', '#342e38']
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 13; i++) {
      const n = i * 5 + row * 7
      if (n % 11 === 1) continue
      const x = (i - 6) * 0.168 + 0.021 * Math.sin(n)
      const h = 0.236 + 0.032 * (n % 6)
      const y = 1.173 + row * 0.489 - h / 2
      const w = 0.078 + 0.021 * ((i * 3 + row) % 5)
      const tilt = 0.121 * Math.cos(n)
      const fold = cloth[(n + 3) % cloth.length]
      k.box(x, y, -0.067, w, h, 0.051, cloth[n % cloth.length], 0, 0, tilt)
      k.box(x - w * 0.19, y + 0.014, -0.039, w * 0.42, h * 0.91, 0.017, fold, 0, 0, tilt)
    }
}

function rail(k: Kit, w: number) {
  const level = k.scope === 'district' ? k.ground(0, 0) - buildingLevel('w680923107') + 0.041 : 0
  const paint = 'enamel:#252a2a'
  k.at(0, level, 0, 0, () => {
    k.box(0, 0.143, -0.185, w, 0.692, 0.37, 'mixedStock:#99a5a9:#868171:0.86')
    k.box(0, 0.505, -0.184, w, 0.089, 0.421, 'tooledStone:#85867d')
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - 0.232)
      // Sit the piers on the low wall without two coplanar brick faces.
      k.box(x, 1.242, -0.239, 0.451, 1.403, 0.478, 'stock:#c8ccc9:#969588:0.69')
      k.box(x, 1.915, -0.24, 0.497, 0.073, 0.513, band)
      k.box(x, 2.006, -0.24, 0.535, 0.124, 0.554, coping)
    }
    const span = w - 0.878
    for (const y of [0.63, 1.153, 1.642, 1.787]) k.box(0, y, -0.106, span, 0.036, 0.042, paint)
    for (let i = -9; i <= 9; i++) {
      const x = (i * span) / 20
      k.box(x, 1.193, -0.091, 0.022, 1.315, 0.026, paint)
      if (i % 2 === 0) k.cyl(x, 1.881, -0.091, 0.005, 0.033, 0.091, paint, 5)
    }
    hangings(k)
    // In the July view the leaves rise above the rail and spread back
    // towards its centre. Keep the tips behind the ironwork.
    k.rod(0.34, -0.14, -0.73, 0.73, 2.42, -0.49, 0.034, '#534634')
    for (let i = 0; i < 16; i++) {
      const x = Math.min(0.69, 0.52 + 0.419 * Math.sin(5 * i) + 0.118 * Math.cos(3 * i))
      const y = 1.276 + 0.077 * i + 0.119 * Math.sin(i)
      const t = (y - 0.01) / 2.56
      k.rod(0.34 + 0.39 * t, y - 0.15, -0.73 + 0.24 * t, x, y, -0.451, 0.014, '#534634', 4)
      spray(k, x, y, -0.451, 0.371 + 0.039 * Math.sin(i * 7))
    }
  })
}

// The 2023 view shows short pale and dark runs on the west end,
// particularly above the damp foot. Group a few bricks per patch,
// following the stock map's 13 courses and three pairs per metre.
function weatheredEnd(k: Kit, w: number) {
  const stock = 'mixedStock:#dfe3e6:#aca9a3:1'
  for (let row = 7; row < 101; ) {
    const next = Math.min(101, row + (Math.cos(row * 8.81) < -0.53 ? 1 : 2))
    const a = row / 13
    const b = next / 13
    const stain = a < 2.5 ? 0.57 : a < 4.7 ? 0.8 : a < 6.5 ? 1.03 : 0.68
    for (let u = 0, i = 0; u < w; i++) {
      const v = Math.min(w, u + (Math.sin(2.83 * row + i * 1.69) < 0 ? 1 : 2) / 3)
      const light = stain * (1.14 + 0.69 * Math.sin(row * 7.82 + u * 8.19 + i * row))
      const grade: [number, number, number] = [light, light, light]
      k.tri([u, a, 0], [v, a, 0], [v, b, 0], stock, undefined, grade)
      k.tri([u, a, 0], [v, b, 0], [u, b, 0], stock, undefined, grade)
      u = v
    }
    row = next
  }
}

// Both faces share a deeply stained string course and a thin cap.
function lowWall(k: Kit, w: number, side: 'end' | 'front' | 'back') {
  k.box(0, 3.786, -0.124, w + 0.012, 8.02, 0.25, oldStock)
  if (side === 'end') k.at(-w / 2, 0, 0.013, 0, () => weatheredEnd(k, w))
  k.box(0, 0.214, -0.103, w, 0.699, 0.297, 'mixedStock:#879493:#75746b:0.91')
  k.box(0, 0.573, -0.072, w + 0.043, 0.096, 0.316, band)
  k.box(0, 6.849, -0.064, w + 0.043, 0.173, 0.305, 'rubble:#919596')
  k.box(0, 6.968, -0.055, w + 0.098, 0.106, 0.345, 'tooledStone:#787b77')
  k.box(0, 7.804, -0.128, w + 0.092, 0.109, 0.416, coping)
  if (side !== 'front') return
  const pale = 'portland:#d2cec2'
  for (const s of [-1, 1]) {
    const u = s * w * 0.25
    const lights = s < 0 ? 3 : 2
    courtWindow(k, u, 1.014, 2.27, lights, 0.662, pale, 11 + s)
    courtWindow(k, u, 4.278, 2.31, lights, 0.662, pale, 21 + s)
  }
  const pipe = 0.29 - w / 2
  drain(k, pipe, 7.034)
  k.rod(pipe, 6.866, 0.146, pipe, 7.106, -0.07, 0.066, iron)
  k.box(pipe, 6.895, 0.145, 0.295, 0.064, 0.295, iron)
  // A short pair of hooded pots above the blind return.
  const stack = 1.104 - w / 2
  k.box(stack, 8.047, -0.472, 1.135, 1.023, 0.61, 'mixedStock:#9ba7b0:#807d79:0.86')
  k.box(stack, 8.515, -0.469, 1.214, 0.134, 0.698, coping)
  for (const x of [stack - 0.26, stack + 0.26]) {
    for (const dz of [-0.085, 0.085]) k.cyl(x, 8.699, -0.47 + dz, 0.041, 0.061, 0.284, band, 6)
    k.cyl(x, 8.832, -0.47, 0.047, 0.047, 0.231, band, 6, Math.PI / 2)
  }
}

function lowerWing(k: Kit, join: Vec2) {
  face(k, join, cornerPier, (w) => rail(k, w))
  face(k, cheek, cornerPier, (w) => lowWall(k, w, 'end'))
  face(k, cornerPier, step, (w) => lowWall(k, w, 'front'))
  face(k, westBack, cheek, (w) => lowWall(k, w, 'back'))
  // Close the short party wall against the Great Court corner.
  face(k, join, westRidge, (w) => k.box(0, 3.78, 0.156, w, 8.026, 0.372, oldStock))
  type Point = [number, number, number]
  const top = ([x, z]: Vec2, y: number): Point => [x, y, z]
  const slate = 'slate:#a6a3a2'
  const ridge = top(westRidge, 9.51)
  const rear = top(eastBack, 7.726)
  const west = top(westBack, 7.726)
  const near = top(cornerPier, 7.563)
  k.tri(near, top(step, 7.563), rear, slate)
  k.tri(near, rear, top(cheek, 7.726), slate)
  k.tri(west, rear, top(eastRidge, 9.51), slate)
  k.tri(west, top(eastRidge, 9.51), ridge, slate)
  k.tri(west, ridge, top(westRidge, 7.726), oldStock, [
    [0, 0],
    [2.7, 1.784],
    [2.7, 0],
  ])
}

// Southern elevation of Angel Court. The 2016 appraisal identifies the
// two-storey Tudor Gothic range separately from the adjoining corner.
// https://www.greatercambridgeplanning.org/media/yhmj3edc/trinity-lane.pdf#page=5
export default {
  id: 'w680923107',
  // Angel Court and Nos. 35–37 share this wall, with foundations 0.493 m apart.
  shopOpenings: [
    {
      from: [42.92, -259.35],
      to: [46.88, -275.33],
      head: 3.84,
      span: [0.014, 0.976],
      districtOnly: true,
    },
    ...trinityOpenings.w680923107,
  ],
  name: 'Trinity College · Angel Court, Trinity Lane',
  view: [18.7, -256.1, 13.541, -261.734, 4.016],
  shell(b) {
    return { ...b, points: [...b.points.slice(0, 9), ...inset, ...b.points.slice(10)] }
  },
  extra(k, b) {
    lowerWing(k, b.points[9])
  },
  facade(k, { a, b, w, h, x, z, yaw }) {
    if (a !== step && (inset.includes(a) || inset.includes(b))) {
      // The lower wing hides these walls below the roof. Only the
      // strip rising above the slates faces the lane.
      panel(k, 0, (h + 7.48) / 2, 0.018, w, h - 7.48, oldStock)
      k.box(0, h - 0.103, 0.043, w, 0.162, 0.263, band)
      return true
    }
    if (z < -264 || Math.cos(yaw) < 0.91 || w < 6) return false
    if (x > 35) {
      // The two mapped buildings overlap. Carry the shop's sill line
      // around the corner, leaving Angel Court's parapet in place.
      const rise = k.scope === 'district' ? buildingLevel('w1288738587') - buildingLevel('w680923107') : 0
      k.at(0, rise, 0, 0, () => corner(k, w, h - rise))
      return true
    }
    const west = x < 20
    const brick = west ? 'stock:#c2b8a8' : 'brick:#c8947d'
    const stone = 'stone:#bf946a'
    panel(k, 0, h / 2, 0.023, w, h, brick)
    k.box(0, 0.129, 0.027, w, 0.553, 0.103, 'stock:#8b796a')
    k.box(0, 0.412, 0.058, w, 0.094, 0.134, 'portland:#b4a282', 0.229)
    k.box(0, 5.097, 0.044, w, 0.086, 0.101, 'stock:#a59485')
    k.box(0, h - 0.103, 0.043, w, 0.162, 0.263, stone)
    // Keep the two surviving tall bays at the original centres.
    const count = west ? 2 : 4
    const pitch = west ? (w + 11.15) / 5 : w / count
    for (let j = 0; j < count; j++) {
      const u = w / 2 - pitch * (count - j - 0.5)
      const lights = j % 2 === (west ? 1 : 0) ? 3 : 2
      courtWindow(k, u, 1.79, 2.644, lights, 0.676, stone)
      courtWindow(k, u, 5.922, 2.51, lights, 0.676, stone)
      if (lights === 3) {
        const at = u - pitch / 2 + 0.146
        drain(k, at, h - 0.166)
        k.box(at, 5.33, 0.135, 0.219, 0.324, 0.258, iron)
      }
      for (const s of [-1, 1]) {
        const cx = u + (s * pitch) / 4
        k.box(cx, h + 0.213, -0.143, 0.861, 0.526, 0.355, brick)
        k.box(cx, h + 0.487, -0.143, 0.945, 0.084, 0.444, stone)
      }
    }
    return true
  },
} satisfies BuildingDetail
