import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import { poles, unit162 } from '../regional/places/plans/scienceParkEastCourt'
import { panel } from '../wallPanel'
import { frontRoom } from './scienceParkEastParts'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005. Two intersecting ranges, viewed from the parking court.
// The direction photographs locate the visitor door beside the blue
// fascia. Its exact place below the break in the roof is estimated.
const plan: Vec2[] = [
  [-15.342, -16.183],
  [-15.57, 1.302],
  [-0.056, 2.102],
  [0, 0],
  [16.592, 0],
  [16.753, 3.221],
  [20.287, 3.106],
  [29.114, 8.252],
  [38.95, -7.84],
  [25.799, -15.514],
]
const eave = 3.37,
  ridge = 6.08,
  brick = 'brick:#794e43',
  roof = 'concreteTile:#a39d96'
const metal = 'metal:#363741',
  blue = 'enamel:#32628b'

function band(k: Kit, w: number) {
  panel(k, w / 2, 2.592, 0.021, w, 1.328, blue)
  for (let i = 0; i < 7; i++) k.box(w / 2, 1.98 + 0.183 * i, 0.051, w, 0.024, 0.058, 'metal:#285272')
}

function range(k: Kit, w: number) {
  panel(k, w / 2, 1.29, 0, w, 4.318, brick)
  band(k, w)
  const n = Math.round(w / 4.136)
  if (w > 4)
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n
      k.at(x - 1.631, 0.487, 0.057, 0, () => glazing(k, 3.262, 1.55, 3, 'glass:#3f4949', metal))
      k.box(x, 0.481, 0.069, 3.357, 0.088, 0.148, silver)
    }
  k.box(w / 2, eave - 0.06, 0.107, w + 0.15, 0.195, 0.336, metal)
}

function roofing(k: Kit) {
  const left: Vec2 = [-15.456, -7.441],
    corner: Vec2 = [23.567, -6.782],
    end: Vec2 = [34.021, 0.208]
  const [a, b, c, , e, f, g, h, i, j] = plan
  const low = ([x, z]: Vec2): [number, number, number] => [x, eave, z]
  const high = ([x, z]: Vec2): [number, number, number] => [x, ridge, z]
  slope(k, [low(a), low(j), high(corner), high(left)], roof, metal)
  slope(k, [low(j), low(i), high(end), high(corner)], roof, metal)
  slope(k, [low(g), low(h), high(end), high(corner)], roof, metal)
  slope(k, [low(b), low(c), high([0, -7.19]), high(left)], roof, metal)
  // Behind the narrow roof over the door the 2022 surface falls to
  // the flat plant well. Its flues stand clear of the first pitch.
  slope(k, [low([6.4, 0]), low(e), high(corner), high([6.4, -7.08])], roof, metal)
  slope(k, [low(e), low(f), low(g), high(corner)], roof, metal)
  slope(k, [[0, 3.51, -5.17], [6.4, 3.51, -5.17], high([6.4, -7.08]), high([0, -7.19])], roof, metal)
  k.box(3.2, 3.372, -2.593, 6.4, 0.277, 5.191, 'ribbedMetal:#959597')
  for (const x of [0, 6.4]) {
    k.box(x, 4.057, -3.19, 0.152, 1.244, 3.956, metal)
    const top = x === 0 ? high([0, -7.19]) : high([6.4, -7.08])
    k.tri([x, 3.46, -5.17], top, [x, 3.46, -0.21], metal)
    k.tri([x, 3.46, -0.21], top, [x, 3.46, -5.17], metal)
  }
  for (const x of [1.48, 2.17, 3.091, 4.076]) {
    const y = 5.87 + (x % 1) * 0.83
    k.cyl(x, (3.457 + y) / 2, -4.677, 0.111, 0.111, y - 3.457, silver)
    k.cyl(x, y, -4.677, 0.148, 0.148, 0.114, charcoal)
  }
  for (const [start, stop] of [
    [left, corner],
    [corner, end],
  ])
    beam(k, high(start), high(stop), 0.158, 0.191, metal)
  k.tri(low(a), low(b), high(left), blue)
  k.tri(low(h), low(i), high(end), blue)
}

function visitorDoor(k: Kit) {
  k.at(0, 0, -0.31, 0, () => {
    panel(k, 1.681, 1.146, 0, 3.362, 4.192, brick)
    panel(k, 5.94, 1.146, 0, 0.92, 4.192, brick)
    panel(k, 3.945, -0.067, 0, 1.168, 1.919, brick)
    panel(k, 4.418, 2.677, 0, 2.121, 1.073, brick)
    k.at(4.417, 0, 0, 0, () => frontRoom(k, 2.114, 3.48))
    k.at(3.36, 0.887, 0, 0, () => glazing(k, 1.15, 1.279, 1, clear, metal))
    k.at(4.51, 0.006, 0, 0, () => glazing(k, 0.972, 2.166, 1, clear, metal))
    k.box(3.935, 1.537, 0.039, 1.15, 0.05, 0.048, metal)
    for (const y of [0.133, 0.751, 1.721])
      k.box(4.997, y, 0.039, 0.97, y === 1.721 ? 0.048 : 0.122, 0.053, metal)
    k.box(4.703, 0.784, 0.081, 0.248, 0.054, 0.025, silver)
    k.box(4.615, 1.087, 0.093, 0.032, 0.288, 0.061, charcoal)
    k.box(4.989, 1.276, 0.048, 0.207, 0.263, 0.008, '#eae8dd')
    // The bell on the white panel, beside the notices behind the glass.
    k.box(4.392, 1.118, 0.057, 0.236, 0.579, 0.027, 'enamel:#ebe9dc')
    for (const x of [4.34, 4.429]) k.box(x, 1.135, 0.079, 0.037, 0.089, 0.04, charcoal)
    k.box(4.412, 2.462, 0.05, 2.245, 0.572, 0.091, 'enamel:#f1efeb')
    for (const [i, label] of ['OWLSTONE', 'MEDICAL'].entries())
      k.sign(4.479, 2.478 - 0.105 * i, 0.116, 0.749, 0.113, label, 'transparent', '#27324a', 0, {
        weight: 700,
        height: 0.88,
      })
    for (const x of [4.078, 4.131]) {
      k.rod(x, 2.587, 0.121, x - 0.035, 2.478, 0.121, 0.011, blue, 5)
      k.rod(x - 0.035, 2.478, 0.121, x + 0.028, 2.287, 0.121, 0.011, blue, 5)
    }
    k.box(4.387, 2.907, 0.171, 5, 0.217, 0.686, metal)
    k.box(3.227, 3.096, 0.246, 6.476, 0.193, 0.994, 'ribbedMetal:#767373')
    for (const x of [2.517, 2.704, 2.891]) k.box(x, 2.378, 0.069, 0.137, 0.138, 0.082, silver)
  })
  for (const x of [2.932, 5.967, 7.191]) {
    const z = x > 6.4 ? 0 : -0.31
    k.cyl(x, 1.716, z + 0.106, 0.147, 0.147, 0.121, metal, 12, Math.PI / 2)
    k.cyl(x, 1.716, z + 0.18, 0.124, 0.124, 0.071, 'light:#efebd1', 12, Math.PI / 2)
  }
  k.box(0, 1.506, -0.155, 0.168, 3.789, 0.326, brick)
  panel(k, 11.496, 1.273, 0, 10.192, 4.325, brick)
  k.at(6.4, 0, 0, 0, () => band(k, 10.192))
  k.box(9.622, 3.067, 1.373, 6.461, 0.212, 3.336, metal)
  k.box(9.622, 3.144, 3.045, 6.553, 0.32, 0.144, 'metal:#818484')
  for (const [x, z] of poles) k.box(x, 1.47, z, 0.238, 3.126, 0.246, metal)
  k.box(6.401, 1.604, -0.119, 0.35, 3.407, 0.629, brick)
  k.box(8.311, 1.089, 0.118, 1.049, 2.236, 0.113, metal)
  k.box(8.311, 1.068, 0.184, 0.911, 2.092, 0.034, 'enamel:#29374a')
  k.sign(8.311, 1.487, 0.216, 0.583, 0.238, 'Fire exit', '#4f757a', '#ffffff')
}

const model: BuildingDetail = {
  id: 'w28875318',
  name: 'OMED Health Cambridge Clinic',
  aliases: ['162 Cambridge Science Park', 'Owlstone Medical, 162 Cambridge Science Park'],
  view: [2167.87, -3250.72, 2161.176, -3247.501, 1.169],
  wall: brick,
  roof,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k) {
    k.at(...unit162, () => {
      for (let i = 0; i < plan.length; i++)
        if (i !== 3) along(k, plan[i], plan[(i + 1) % plan.length], (w) => range(k, w))
      roofing(k)
      visitorDoor(k)
    })
    return true
  },
}
export default model
