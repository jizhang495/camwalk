import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import {
  archLine,
  archRing,
  plate,
  reveal,
  ribbon,
  tileSlope,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { lodgeCentre, lodgeYaw } from '../regional/places/plans/grantchesterYard'
import type { BuildingDetail } from './types'

// Manor Farm Lodge, 2 Mill Way, Grantchester. Geograph 5002367 and
// 5002394 show the drive and east gable. The latter is still visible in
// 8188434 (7 November 2025). Historic England 1331096 describes both
// Y-casements, the dentils beneath the gable and the diagonal stack.
const brick = coat('brick:#8c5d48:#b2a791:0.84').tint
const low = coat('brick:#775143:#9a8a72:0.71').tint
const clay = coat('agedClay:#645043').tint
const tile = coat('mossyClay:#665043').tint
const oak = 'weatheredOak:#573932'
const paint = '#e0dfd6'
const dark = '#3f2b2a'
const iron = 'metal:#4b3d39'
const wide = 4.62,
  deep = 2.28,
  eave = 2.332,
  ridge = 4.417
const across = Math.PI / 2

function shield(k: Kit, y: number, z: number) {
  plate(
    k,
    [
      [-0.126, y + 0.089],
      [0, y + 0.147],
      [0.126, y + 0.089],
      [0.115, y - 0.104],
      [0, y - 0.145],
      [-0.115, y - 0.104],
    ],
    [],
    z,
    'render:#ede7db'
  )
}

// Short radiating headers around a real, recessed opening.
function voussoirs(k: Kit, a: Arch) {
  const inner = archLine(a, 0.001),
    outer = archLine(a, 0.124)
  ribbon(k, archLine(a, 0.064), 0.129, -0.027, 0.023, '#b6a48e')
  for (let i = 1; i < inner.length; i++) {
    const cut = ([x, y]: Pt, [u, v]: Pt): Pt => [0.93 * x + 0.07 * u, 0.93 * y + 0.07 * v]
    plate(
      k,
      [inner[i - 1], outer[i - 1], cut(outer[i], outer[i - 1]), cut(inner[i], inner[i - 1])],
      [],
      0.026,
      ['#8d503a', '#744233', '#955e49', '#834630'][i % 4]
    )
  }
}

function casement(k: Kit, a: Arch) {
  const ring = archRing(a)
  reveal(k, ring, ring, 0, 0.168, low)
  plate(k, ring, [], -0.165, 'leaded:#6d787c')
  voussoirs(k, a)
  const h = a.spring - a.sill,
    mid = (a.spring + a.sill) / 2
  k.box(a.x, a.sill - 0.039, 0.012, a.w + 0.19, 0.086, 0.263, low)
  for (const s of [-1, 1]) {
    k.box(a.x + s * (a.w / 2 - 0.024), mid, -0.095, 0.052, h, 0.104, dark)
    k.box(a.x + s * (a.w / 2 - 0.065), mid, -0.108, 0.033, h, 0.052, paint)
    k.rod(a.x, a.spring, -0.11, a.x + s * a.w * 0.298, a.apex - 0.198, -0.11, 0.033, paint, 5)
    for (const v of [0.36, 0.69, 0.993])
      k.box(a.x + (s * a.w) / 4, a.sill + h * v, -0.126, a.w / 2 - 0.065, 0.027, 0.042, paint)
    k.box(a.x + (s * a.w) / 4, mid, -0.133, 0.021, h, 0.024, paint)
  }
  ribbon(k, archLine(a, -0.017), 0.063, -0.159, -0.048, dark)
  k.box(a.x, mid, -0.092, 0.063, h + 0.096, 0.083, dark)
  k.box(a.x, a.sill + 0.029, -0.115, a.w, 0.056, 0.075, paint)
}

function elevation(k: Kit, w: number, top: number, light?: Arch, gable = false) {
  const outline: Pt[] = [
    [-w, -0.71],
    [w, -0.71],
    [w, top],
  ]
  if (gable) outline.push([0, ridge])
  outline.push([-w, top])
  plate(k, outline, light ? [archRing(light)] : [], 0, brick)
  if (light) casement(k, light)
  k.box(0, -0.106, -0.011, 2 * w, 0.979, 0.078, low)
  if (!gable) return
  k.box(0, top - 0.02, 0.019, 2 * w + 0.089, 0.094, 0.138, low)
  for (let i = -10; i <= 10; i++) k.box(i * 0.214, top + 0.095, 0.043, 0.112, 0.152, 0.132, brick)
  shield(k, top + 0.81, 0.046)
  ribbon(
    k,
    [
      [-w - 0.171, eave - 0.039],
      [0, ridge + 0.062],
      [w + 0.171, eave - 0.039],
    ],
    0.152,
    -0.02,
    0.185,
    oak
  )
}

function porch(k: Kit) {
  const a = { x: 0, w: 1.089, sill: 0.122, spring: 1.563, apex: 2.247 }
  const opening = archRing(a)
  const wall: Pt[] = [
    [-0.775, -0.321],
    [0.775, -0.321],
    [0.775, 1.995],
    [0, 2.692],
    [-0.775, 1.995],
  ]
  plate(k, wall, [opening], 0, brick)
  reveal(k, opening, opening, 0, 0.688, 'render:#ece8df')
  voussoirs(k, a)
  k.box(0, 0.021, -0.056, 1.163, 0.174, 0.257, 'flags:#9a9181')
  k.box(0, 1.132, -0.693, 1.074, 2.061, 0.026, 'render:#e1dfd1')
  k.box(0, 1.077, -0.657, 0.793, 1.911, 0.092, 'weatheredOak:#4a302c')
  for (let j = -3; j <= 3; j++) k.box(j * 0.102, 1.06, -0.603, 0.092, 1.767, 0.016, 'weatheredOak:#67483e')
  for (const y of [0.414, 1.614]) k.box(0, y, -0.591, 0.69, 0.063, 0.019, dark)
  k.box(0.252, 1.091, -0.56, 0.068, 0.063, 0.062, 'metal:#ad905d')
  for (const s of [-1, 1]) {
    k.box(s * 0.666, 0.856, -0.389, 0.219, 2.277, 0.778, brick)
    tileSlope(
      k,
      [s * 0.896, 1.922, 0.139],
      [s * 0.896, 1.922, -1.018],
      [0, 2.727, -1.489],
      [0, 2.727, 0.139],
      tile
    )
  }
  ribbon(
    k,
    [
      [-0.913, 1.869],
      [0, 2.734],
      [0.913, 1.869],
    ],
    0.113,
    -0.01,
    0.202,
    oak
  )
  shield(k, 2.485, 0.042)
}

function roof(k: Kit) {
  for (const s of [-1, 1]) {
    tileSlope(
      k,
      [-4.799, eave, s * 2.449],
      [4.799, eave, s * 2.449],
      [4.799, ridge, 0],
      [-4.799, ridge, 0],
      clay
    )
    if (s === 1) {
      k.box(-1.856, eave - 0.057, 2.441, 5.904, 0.099, 0.119, iron)
      k.box(3.813, eave - 0.057, 2.441, 1.973, 0.099, 0.119, iron)
    } else k.box(0, eave - 0.057, -2.441, 9.602, 0.099, 0.119, iron)
    k.cyl(4.49, 1.101, s * 2.363, 0.044, 0.044, 2.441, iron, 7)
  }
  k.box(0, ridge, 0, 9.597, 0.124, 0.148, low)
  k.at(0.077, 0, 0, 0, () => {
    k.box(0, 4.329, 0, 0.824, 0.933, 0.654, brick)
    k.box(0, 4.786, 0, 1.019, 0.124, 0.853, low)
    k.at(0, 0, 0, Math.PI / 4, () => {
      k.box(0, 5.416, 0, 0.474, 1.209, 0.474, low)
      for (const [y, w] of [
        [5.881, 0.547],
        [6.028, 0.618],
        [6.121, 0.543],
      ])
        k.box(0, y, 0, w, 0.111, w, brick)
    })
    k.cyl(0, 6.433, 0, 0.119, 0.156, 0.569, '#5c3f36', 10)
    k.cyl(0, 6.708, 0, 0.149, 0.148, 0.063, '#483530', 10)
  })
}

const model: BuildingDetail = {
  id: 'w1236034509',
  name: 'Manor Farm Lodge',
  aliases: ['2 Mill Way, Grantchester'],
  view: [-1477.11, 2802.26, -1485.07, 2815.05, 1.954],
  wall: brick,
  roof: clay,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    if (site.points.length !== 4) return false
    if (k.scope === 'district') {
      const level = foundationLevel(site)
      roofProfiles.set(site, (x, z) => {
        const u = (x - lodgeCentre[0]) * Math.sin(lodgeYaw) + (z - lodgeCentre[1]) * Math.cos(lodgeYaw)
        return level + ridge - ((ridge - eave) * Math.abs(u)) / 2.449
      })
    }
    k.at(lodgeCentre[0], 0, lodgeCentre[1], lodgeYaw, () => {
      const light = { x: 0, w: 1.029, sill: 0.591, spring: 1.592, apex: 2.198 }
      k.at(0, 0, deep, 0, () => elevation(k, wide, 2.479, { ...light, x: -2.37 }))
      k.at(0, 0, -deep, Math.PI, () => elevation(k, wide, 2.479))
      k.at(wide, 0, 0, across, () => elevation(k, deep, 2.479, light, true))
      k.at(-wide, 0, 0, -across, () => elevation(k, deep, 2.479, undefined, true))
      k.at(1.95, 0, 3.05, 0, () => porch(k))
      // The low return and narrow casement behind the east gable
      // show above the bank. Its depth against the wall is estimated.
      k.box(0.87, 0.895, -2.963, 3.638, 2.781, 1.397, low)
      for (const s of [-1, 1]) k.box(2.78, 0.895, -2.963 + s * 0.648, 0.227, 2.781, 0.094, low)
      k.at(2.894, 0, -2.963, across, () => elevation(k, 0.694, 2.278, { ...light, w: 0.856, apex: 2.114 }))
      k.box(0.967, 2.322, -2.963, 3.947, 0.108, 1.483, brick)
      roof(k)
    })
    return true
  },
}
export default model
