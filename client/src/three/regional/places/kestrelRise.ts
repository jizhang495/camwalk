import type { Vec2 } from '../../../geo'
import { berwickFlats } from '../../blocks/kestrelRiseBerwick'
import type { Kit } from '../../kit'
import { clump } from '../../plants'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import {
  apron,
  bench,
  berwick,
  berwickDoor,
  berwickYaw,
  chest,
  doveDoor,
  hoops,
  lamps,
  planters,
  posts,
  school,
  sculpture,
  seats,
  shopYaw,
  side,
  sideYaw,
  timberPosts,
  yaw,
} from './plans/kestrelRise'

// The mapped pedestrian area w921305036 was a ribbon around a lawn.
// The paved grid runs all the way to the shop windows and school doors.
function square(k: Kit) {
  const uv = ([x, z]: Vec2): Vec2 => [
    (x * Math.cos(yaw) - z * Math.sin(yaw)) * 2.82,
    (x * Math.sin(yaw) + z * Math.cos(yaw)) * 2.82,
  ]
  const ring: Vec2[] = [
    [-902.5, 3842.6],
    [-899.3, 3835.6],
    [-868.3, 3847.4],
    [-867.2, 3843.7],
    [-853.1, 3848.9],
    [-847.1, 3846.5],
    [-842.7, 3842.6],
    [-838.6, 3844.3],
    school(2.54, 0),
    school(40.49, 0),
    [-860.2, 3875.6],
    [-865.2, 3873.6],
    [-887.4, 3856],
    [-902.6, 3843.5],
  ]
  pave(k, ring, 0.001, 'flags:#c3bdb1', uv)
  const band = (l: number, r: number, a: number, b: number, y: number) =>
    pave(k, [school(l, a), school(l, b), school(r, b), school(r, a)], y, 'flags:#f3efe3', uv)
  for (const [x, start, end] of [
    [7.8, 0.1, 11.93],
    [13.85, 0.1, 14.01],
    [19.9, 0.1, 25.88],
    [25.95, 0.1, 32.231],
    [32, 0.1, 49.221],
    [38.05, 0.1, 58.531],
  ])
    band(x - 0.223, x + 0.223, start, end, 0.006)
  for (const [i, left] of [
    2.7, 2.7, 15.38, 17.27, 19.05, 25.01, 26.82, 28.6, 30.396, 32.26, 34.078,
  ].entries()) {
    const z = 4.335 + i * 5.17
    band(left, z > 37 ? 43.27 : 42.26, z - 0.224, z + 0.224, 0.011)
  }
}

// Seven courses of Keith Wilson's Hopscotch, including the darker
// return bricks in the crosspieces. The individual bonds are approximate.
function hopscotch(k: Kit) {
  const courses = [
    ['#c9a27c'],
    ['#d4ad82', '#a4603e', '#f3d2a5'],
    ['#d4b078'],
    ['#b78c59', '#d4a36e'],
    ['#e1b774'],
    ['#d4ad78', '#907762'],
    ['#965839'],
  ]
  for (const [i, row] of courses.entries()) {
    const yawOffset = i === 1 ? Math.PI / 4 : i === 3 ? -Math.PI / 8 : Math.PI / 9
    k.at(0, i * 0.6 + 0.31, 0, yawOffset, () => {
      for (const [j, col] of row.entries()) {
        const x = (j - (row.length - 1) / 2) * 0.589
        k.box(x, 0, 0, 0.588, 0.599, 0.592, 'stock:' + col)
      }
    })
  }
}

function light(k: Kit) {
  const black = 'metal:#323134'
  k.cyl(0, 2.064, 0, 0.047, 0.066, 4.19, black, 8)
  k.cyl(0, 0.379, 0, 0.086, 0.09, 0.901, black, 8)
  for (const s of [-1, 1]) k.rod(0, 4.067, 0, s * 0.254, 4.52, 0, 0.027, black, 6)
  k.cyl(0, 4.531, 0, 0.327, 0.306, 0.081, black, 10)
  k.cyl(0, 4.586, 0, 0.047, 0.286, 0.062, black, 10)
  k.cyl(0, 4.477, 0, 0.237, 0.213, 0.034, 'light:#fff1d8', 10)
}

function grasses(k: Kit, w: number, d: number, h: number) {
  const rows = Math.ceil(d / 0.74)
  const cols = Math.ceil(w / 0.69)
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const x = w * ((j + 0.43 + 0.13 * (i % 2)) / cols - 0.5)
      const z = d * ((i + 0.5) / rows - 0.5)
      const seed = i * 17 + j * 13
      const colour = ['#a6a052', '#ccb461', '#d1bb85', '#6e813d', '#8c753a'][seed % 5]
      clump(k, [x, h, z], 0.36 + (seed % 4) * 0.069, 1.12, colour, { seed, cards: 8, spikes: j % 2 === 0 })
    }
}

function planter(k: Kit, w: number, d: number, h: number) {
  k.box(0, h / 2 - 0.061, 0, w, h + 0.119, d, 'metal:#aa6041')
  k.box(0, h - 0.013, 0, w - 0.107, 0.041, d - 0.114, '#554637')
  grasses(k, w, d, h)
}

// Small slatted storage box and a seat tucked inside the corner frame.
function terrace(k: Kit) {
  const timber = 'weatheredOak:#d9b88b'
  stand(k, chest, berwickYaw, () => {
    k.box(0, 0.348, 0, 0.619, 0.842, 0.717, timber)
    k.box(0, 0.81, 0, 0.663, 0.104, 0.748, 'metal:#50463c')
    for (let i = -3; i <= 3; i++) k.box(i * 0.081, 0.392, 0.36, 0.01, 0.74, 0.011, '#795a37')
  })
  stand(k, bench, berwickYaw - Math.PI / 2, () => {
    k.box(0, 0.399, 0, 1.05, 0.096, 0.596, timber)
    for (const s of [-1, 1]) {
      k.box(s * 0.501, 0.261, 0, 0.075, 0.668, 0.602, timber)
      k.box(s * 0.501, 0.609, 0, 0.074, 0.058, 0.568, timber)
    }
    for (let i = -4; i <= 4; i++) k.box(i * 0.116, 0.602, -0.253, 0.057, 0.382, 0.054, timber)
    k.box(0, 0.794, -0.251, 1.072, 0.068, 0.068, timber)
  })
}

function court(k: Kit) {
  // Open thresholds beneath the two upper floors. Neither footway
  // ends at the wall. Keep both mapped walking surfaces in place.
  for (const door of [doveDoor, berwickDoor]) pave(k, [...door], -0.008, 'flags:#bfb9ae')
  const apronUV = ([x, z]: Vec2): Vec2 => [
    x * Math.cos(berwickYaw) - z * Math.sin(berwickYaw),
    x * Math.sin(berwickYaw) + z * Math.cos(berwickYaw),
  ]
  const pad = (l: number, r: number, a: number, b: number, h: number, tint: string) =>
    pave(k, [berwick(l, a), berwick(r, a), berwick(r, b), berwick(l, b)], h, tint, apronUV)
  pad(-0.1, 47.933, 0.009, 9.994, -0.014, 'setts:#ede0c8')
  for (const x of [5.403, 12.764, 20.114, 27.473, 34.822, 43.733]) {
    pad(x - 1.454, x + 1.454, 0, 3.092, -0.004, 'flags:#ddd2bd')
  }
  for (const [start, n] of [
    [2.381, 6],
    [19.753, 4],
    [31.633, 5],
  ]) {
    for (let i = 0; i < n; i++) {
      const x = start + i * 2.495
      pad(x + 0.077, x + 2.414, 4.641, 9.486, -0.006, 'setts:#b6a78e')
    }
  }
  pad(45.617, 46.45, 6.78, 7.626, 0.004, 'aggregate:#796043')
  terrace(k)
  for (const x of [2.16, 2.82, 4.93, 5.65, 7.54, 11.77, 12.52, 20.88, 21.55, 24.07, 28.72]) {
    stand(k, side(x, 0.539), sideYaw, () => {
      clump(k, [0, 0, 0], 0.536 + 0.233 * Math.sin(x), 1.276, '#758240', { seed: x })
    })
  }
  pave(
    k,
    [side(-2.808, 1.049), side(33.39, 1.049), side(33.39, 2.893), side(-2.808, 2.893)],
    0.006,
    'asphalt:#a49d95'
  )
  pave(k, [side(13.222, 0), side(17.393, 0), side(17.393, 1.185), side(13.222, 1.185)], -0.005, 'flags:#d5cab4')
  for (const p of timberPosts)
    stand(k, p, sideYaw, () => {
      k.box(0, 0.376, 0, 0.184, 0.964, 0.184, 'weatheredOak:#967757')
      k.box(0, 0.862, 0, 0.182, 0.019, 0.183, 'weatheredOak:#b29978')
    })
}

export default {
  homes: { w620818161: berwickFlats },
  *paint(k) {
    square(k)
    stand(k, sculpture, yaw, () => hopscotch(k))
    for (const p of seats)
      stand(k, p, yaw, () => {
        k.box(0, 0.087, 0, 0.546, 0.223, 0.542, 'castConcrete:#98958e')
        k.box(0, 0.278, 0, 0.654, 0.421, 0.664, 'castConcrete:#efede2')
      })
    for (const p of lamps) stand(k, p, yaw, () => light(k))
    for (const p of posts)
      stand(k, p, shopYaw, () => {
        k.cyl(0, 0.457, 0, 0.107, 0.107, 1.114, 'enamel:#212325', 10)
        for (const y of [0.848, 0.966]) k.cyl(0, y, 0, 0.111, 0.111, 0.063, '#ffdc0f', 10)
      })
    yield
    for (const { at, width, depth, height } of planters)
      stand(k, at, yaw, () => planter(k, width, depth, height))
    for (const [x, z] of [
      [36.693, 42.454],
      [35.932, 55.781],
    ]) {
      pave(
        k,
        [
          school(x - 1.576, z - 0.614),
          school(x + 1.576, z - 0.614),
          school(x + 1.576, z + 0.614),
          school(x - 1.576, z + 0.614),
        ],
        0.015,
        'aggregate:#846b50'
      )
      stand(k, school(x, z), yaw, () => grasses(k, 3.1, 1.194, 0.018))
    }
    for (const [i, { at, bikes }] of hoops.entries())
      stand(k, at, yaw + (i < 5 ? Math.PI / 2 : 0), () => cycleStand(k, i + 1, bikes))
    yield
    court(k)
    yield* paintYard(k, apron)
  },
} satisfies Place
