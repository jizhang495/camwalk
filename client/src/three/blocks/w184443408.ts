import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { wall } from '../regional/magdaleneRiver'
import { pitched } from '../regional/placeParts'
import { columns, origin, recess, yaw } from '../regional/places/plans/waitrose'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'
import { displays } from './waitroseDisplays'

// D05 B822. The roof corners fix both views. Use the survey height of
// the sales floor canopy, reserving the taller roof for the rear range.
// https://www.geograph.org.uk/photo/767547 (2008)
// https://www.geograph.org.uk/photo/4469066 (2015)
const white = 'enamel:#eeeae0',
  cladding = 'enamel:#e8e6de',
  joints = 'metal:#b9b8af'
const silver = 'metal:#c6c9c7',
  mullion = 'enamel:#cfcec4',
  dark = 'metal:#565953',
  pane = 'plateGlass:#b4c7c9'
const roof = 'metal:#a5a6a1',
  green = '#166039'
const eaves = 6.86,
  soffit = 6.635,
  beam = 5.18

function sign(k: Kit, w: number, y: number, z: number) {
  k.sign(0, y, z, w, w * 0.219, 'Waitrose', 'transparent', green, 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    border: false,
    height: 0.91,
    raised: true,
  })
}

// Long pale panels laid over a darker backing. Shallow open joints and
// a separate metal base give the blank returns their scale.
function panels(k: Kit, w: number, h: number, lit = false) {
  k.box(0, (h - 0.26) / 2, -0.112, w, h + 0.26, 0.224, cladding)
  k.box(0, 0.006, 0.014, w, 0.373, 0.048, 'castConcrete:#a49e8e')
  for (let y = 0.206; y < h; y += 1.17) panel(k, 0, y, 0.003, w, 0.019, joints)
  const n = Math.max(1, Math.round(w / 4.23))
  for (let i = 1; i < n; i++) {
    const x = (i / n - 0.5) * w
    panel(k, x, h * 0.5, 0.005, 0.024, h, joints)
    if (lit && i % 2 === 1) {
      k.box(x, 2.97, 0.094, 0.132, 0.171, 0.216, dark)
      k.box(x, 2.969, 0.204, 0.241, 0.188, 0.076, dark, -0.472)
      k.box(x, 2.946, 0.247, 0.193, 0.124, 0.024, '#dfdbca', -0.472)
    }
  }
}

function glazing(k: Kit, w: number, h: number, n: number) {
  k.box(0, -0.112, -0.061, w, 0.296, 0.154, 'stone:#a49c8c')
  panel(k, 0, h / 2, -0.054, w, h, pane)
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * w, h / 2, -0.035, 0.072, h, 0.132, mullion)
  for (const y of [0.078, 1.562, 2.462, h - 0.045]) k.box(0, y, -0.025, w, 0.073, 0.136, mullion)
  k.box(0, (h + soffit) / 2, -0.114, w, soffit - h, 0.228, cladding)
}

function entrance(k: Kit) {
  glazing(k, 12.5, 4.84, 8)
  k.box(0, 3.38, -0.014, 12.5, 0.054, 0.106, mullion)
  for (const s of [-1, 1]) {
    const x = s * 2.34375
    // Sliding leaves remain closed. The lower rail is visible behind
    // the safety band and the sensor projects from its housing.
    for (const u of [-1, 0, 1]) k.box(x + u * 1.5625, 1.178, 0.054, 0.062, 2.356, 0.117, silver)
    for (const y of [0.097, 2.302]) k.box(x, y, 0.055, 3.125, 0.124, 0.125, silver)
    k.box(x, 2.429, 0.102, 3.45, 0.213, 0.226, silver)
    k.box(x, 2.411, 0.229, 0.242, 0.083, 0.081, '#292d2b')
    panel(k, x, 1.074, 0.121, 3.125, 0.052, green)
    for (const u of [-0.78, 0.78]) panel(k, x + u, 1.382, 0.122, 0.154, 0.154, '#f1efe4')
  }
  sign(k, 5.84, 4.088, 0.138)
}

function front(k: Kit) {
  wall(k, recess[0], recess[1], (w) => panels(k, w, soffit))
  for (const i of [1, 3]) wall(k, recess[i], recess[i + 1], (w) => glazing(k, w, 4.84, 2))
  wall(k, recess[2], recess[3], () => entrance(k))
  wall(k, recess[4], [43.25, 3.5], (w) => {
    panels(k, w, soffit)
    // Green trolley board to the west of the glazed lobby.
    k.box(-0.63, 2.08, 0.072, 0.91, 0.94, 0.102, 'enamel:#357449')
    for (const y of [2.016, 2.28]) panel(k, -0.63, y, 0.125, 0.545, 0.03, white)
    for (const s of [-1, 1]) {
      k.box(-0.63 + s * 0.236, 2.15, 0.127, 0.025, 0.281, 0.013, white, 0, 0, -s * 0.26)
      k.cyl(-0.63 + s * 0.165, 1.91, 0.126, 0.051, 0.051, 0.013, white, 8, Math.PI / 2)
    }
    panel(k, -0.94, 2.348, 0.127, 0.159, 0.036, white)
  })
  wall(k, [43.25, 3.5], [1.81, 3.5], (w) => glazing(k, w, 3.227, 27))
  wall(k, [1.81, 3.5], recess[5], (w) => panels(k, w, soffit))
  displays(k)
}

// Skin both sides of the canopy, including its short angled end. The
// edge seen from the car park is much thinner than the recessed beam.
function covering(k: Kit, ring: Vec2[], top: number) {
  const point = (i: number, y: number): [number, number, number] => [ring[i][0], y, ring[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(
    ring.map((p) => new Vector2(...p)),
    []
  )) {
    k.tri(point(a, top), point(c, top), point(b, top), roof)
    k.tri(point(a, top - 0.225), point(b, top - 0.225), point(c, top - 0.225), white)
  }
  ring.forEach((p, i) =>
    wall(k, p, ring[(i + 1) % ring.length], (w) => {
      k.box(0, top - 0.101, -0.019, w + 0.048, 0.248, 0.151, white)
      k.box(0, top - 0.014, -0.013, w + 0.057, 0.068, 0.178, silver)
      k.box(0, top - 0.195, 0.056, w + 0.049, 0.031, 0.023, joints)
    })
  )
}

function canopy(k: Kit) {
  for (const [u, v] of columns) {
    k.cyl(u, (beam - 0.26) / 2, v, 0.138, 0.138, beam + 0.26, white, 10)
    k.cyl(u, 0.446, v, 0.145, 0.149, 1.225, silver, 10)
    k.cyl(u, beam - 0.047, v, 0.184, 0.155, 0.127, white, 10)
  }
  const beams: Vec2[] = [[0.07, 0.96], columns[9], columns[14], columns[16], [66.54, 38.58]]
  for (let i = 1; i < beams.length; i++)
    wall(k, beams[i - 1], beams[i], (w) => {
      k.box(0, beam + 0.39, 0, w + 0.17, 0.78, 0.434, white)
      k.box(0, beam + 0.023, 0, w + 0.184, 0.071, 0.45, cladding)
      k.box(0, 6.218, 0.358, w, 0.844, 0.107, 'enamel:#aaa89f')
    })
  for (const [u, v] of columns.slice(10)) {
    const w = u - 66.5
    k.box(u - w / 2, 5.822, v, w, 0.436, 0.27, white)
    k.box(u - w / 2, 6.33, v, w, 0.588, 0.129, cladding)
    k.cyl(u - w / 2, 6.597, v - 1.53, 0.162, 0.162, 0.069, silver, 10)
  }
  // Ribbed soffit in the overhang. Taper the ribs to the angled eaves.
  for (let v = 0.98; v < 38.86; v += 0.229) {
    const end = v < 31.24 ? 69.94 + 0.0947 * v : 72.9 - 0.46 * (v - 31.24)
    k.box((end + 66.55) / 2, soffit - 0.021, v, end - 66.55, 0.047, 0.038, 'enamel:#d1d1c8')
  }
  for (let u = 0.2; u < 66.55; u += 0.264) {
    const back = u > 46.7 && u < 59.2 ? 0.93 : 3.48
    k.box(u, soffit - 0.019, (back + 0.19) / 2, 0.044, 0.044, back - 0.19, 'enamel:#d7d6cd')
  }
}

function serviceRange(k: Kit, points: Vec2[]) {
  // 1 m DSM TL4050. The low projection and the taller hipped range
  // behind it are absent from the frontal views. Roof edges estimated.
  covering(k, points.slice(0, 4), 4.59)
  for (let i = 0; i < 3; i++) wall(k, points[i], points[i + 1], (w) => panels(k, w, 4.59))
  wall(k, points[0], points[3], (w) => panels(k, w, eaves))
  k.box(25.24, 7.488, 67.23, 34.69, 1.846, 25.24, cladding)
  k.at(25.24, 0, 67.23, 0, () =>
    pitched(k, {
      w: 17.36,
      d: 12.65,
      eaves: 8.4,
      ridge: 10.64,
      finish: roof,
      wall: cladding,
      hips: [12.54, 12.54],
      trim: silver,
    })
  )
  for (let i = 3; i < 7; i++)
    wall(k, points[i], points[i + 1], (w) => {
      panels(k, w, soffit, true)
      if (i === 6) {
        k.at(3.09, 0, 0, 0, () => sign(k, 5.31, 4.17, 0.096))
        k.box(0, eaves - 0.111, 0.645, w, 0.213, 1.29, white)
        k.box(0, eaves - 0.037, 1.296, w, 0.09, 0.046, silver)
        for (let x = 0.165; x < w; x += 0.219)
          k.box(x - w / 2, soffit - 0.018, 0.64, 0.036, 0.044, 1.274, 'enamel:#d1d1c8')
      }
    })
  wall(k, points[13], points[0], (w) => panels(k, w, eaves))
  wall(k, recess[5], points[13], (w) => panels(k, w, soffit, true))
}

export default {
  id: 'w184443408',
  name: 'Waitrose & Partners, Cambridge',
  aliases: ['Waitrose', 'Waitrose Cambridge'],
  view: [-414.562, 3563.284, -416.522, 3579.584, 2.42],
  wall: cladding,
  roof,
  eaves,
  roofRise: 3.78,
  mass(k, b) {
    if (b.points.length !== 14) return false
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const points = b.points.map(
      ([x, z]): Vec2 => [c * (x - origin[0]) - s * (z - origin[1]), s * (x - origin[0]) + c * (z - origin[1])]
    )
    k.at(origin[0], 0, origin[1], yaw, () => {
      covering(k, [points[0], ...points.slice(3)], eaves)
      serviceRange(k, points)
      wall(k, points[7], recess[0], (w) => {
        panels(k, w, soffit, true)
        k.box(-7, 1.3, 0.041, 1.32, 2.21, 0.074, 'enamel:#226244')
        k.sign(-7, 1.54, 0.088, 1.218, 0.21, 'Click & Collect', 'transparent', '#f2efe2', 0, { weight: 600 })
      })
      front(k)
      canopy(k)
    })
    return true
  },
} satisfies BuildingDetail
