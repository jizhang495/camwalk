import type { Vec2 } from '../../geo'
import { coreFrontage } from '../coreFrontage'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { arch, panel } from './pembrokeCourts'
import {
  gable,
  gate,
  iron,
  lights,
  oldStone,
  oriel,
  red,
  slate,
  stack,
  stone,
  stringCourse,
} from './pembrokePitt'
import type { BuildingDetail, Elevation } from './types'

// PEM019, the Pembroke Street front of the Pitt Building. The gate is
// at vertex 8, where the private path w136601324 meets w136601322.
// https://historicengland.org.uk/listing/the-list/list-entry/1087091
// https://www.geograph.org.uk/photo/5897643
// https://www.geograph.org.uk/photo/7818439
const id = 'r1840656',
  recess = 0.46,
  entrance = 18.228
const bays = [8.94, 24.69]

// At the end towards Caröe's screen a taller four-bay range interrupts
// the red wall. Keep it inside the Pembroke Street end of this footprint.
function arcade(k: Kit, base: number, h: number) {
  const w = 5.8
  k.box(w / 2, (4 + base) / 2, -0.145, w, 4 - base, 0.285, oldStone)
  k.box(w / 2, 5.67, -0.185, w, 3.39, 0.28, stone)
  for (let i = 0; i < 4; i++) {
    const u = (w * (i + 0.5)) / 4
    panel(k, u, 2.33, 0.009, 1.08, 2.64, 'portland:#a09480')
    panel(k, u, 5.27, -0.032, 1.067, 1.94, '#514a3d')
    arch(k, u, 6.238, -0.032, 1.067, 0.545, '#514a3d')
    for (let j = -2; j <= 2; j++) panel(k, u + j * 0.194, 5.394, -0.016, 0.023, 2.257, iron)
  }
  for (let i = 0; i <= 4; i++) {
    const u = 0.107 + (i * (w - 0.214)) / 4
    k.cyl(u, 5.415, 0.006, 0.116, 0.145, 2.68, stone, 8)
    k.box(u, 6.763, 0.016, 0.367, 0.163, 0.278, stone)
    k.box(u, 4.167, 0.016, 0.354, 0.317, 0.278, oldStone)
  }
  for (const y of [0.63, 3.978, 7.231]) k.box(w / 2, y, 0.016, w, 0.16, 0.229, stone)
  lights(k, w / 2, 7.31, w, 2.71, 5)
  gable(k, w / 2, w, 10.02, 2.073, h)
}

function front(k: Kit, face: Elevation) {
  const { w, h } = face
  const grade = coreFrontage(k, face, buildingLevel(id), entrance - w / 2, 3.36, true)
  const base = grade?.plinth ?? 0,
    step = grade?.step ?? 0
  // Paint the face up to each reveal on a continuous brick grid. The
  // pitched dormers stand in front of the measured 9.3–12.1 m roof.
  function skin(a: number, b: number, lo: number, hi: number) {
    if (b > a && hi > lo) panel(k, (a + b) / 2, (lo + hi) / 2, 0, b - a, hi - lo, red)
  }
  type Opening = [centre: number, width: number, bottom: number, top: number, count: number]
  function storey(lo: number, hi: number, openings: Opening[]) {
    let last = 5.8
    for (const [x, width, y, head, n] of openings) {
      const a = x - width / 2,
        b = x + width / 2
      skin(last, a, lo, hi)
      if (n === 0) gate(k, x, step, hi)
      else {
        skin(a, b, lo, y)
        skin(a, b, head, hi)
        lights(k, x, y, width, head - y, n)
      }
      last = b
    }
    skin(last, w, lo, hi)
  }
  arcade(k, base, h)
  storey(base, 4.18, [
    [bays[0], 2.73, 1.31, 2.73, 3],
    [11.71, 0.77, 1.44, 2.87, 1],
    [15.12, 1.98, 1.28, 2.97, 3],
    [entrance, 2.98, step, 4.18, 0],
    [bays[1], 2.79, 1.31, 2.73, 3],
  ])
  storey(4.18, 6.7, [
    [11.71, 0.77, 4.87, 6.31, 1],
    [15.12, 1.98, 4.76, 6.52, 2],
    [18.53, 1.98, 4.76, 6.52, 2],
    [21.03, 0.77, 4.87, 6.31, 1],
  ])
  for (const [l, r] of [
    [5.8, entrance - 1.49],
    [entrance + 1.49, w],
  ]) {
    k.box((l + r) / 2, (base + 0.46) / 2, -0.071, r - l, 0.46 - base, 0.212, oldStone)
    k.box((l + r) / 2, 0.46, 0.018, r - l, 0.079, 0.096, stone)
  }
  stringCourse(k, (5.8 + w) / 2, w - 5.8)
  skin(5.8, w, 6.7, 7.846)
  // Enclose the cheeks from the glass reveal to the setback roof.
  function cheeks(x: number, width: number, top: number) {
    for (const s of [-1, 1])
      k.box(x + s * (width / 2 - 0.036), (7.812 + top) / 2, -recess / 2 - 0.04, 0.072, top - 7.812, recess, red)
  }
  cheeks(2.9, 5.8, 10.02)
  for (const x of bays) {
    skin(x - 1.71, x + 1.71, 7.846, 8.084)
    cheeks(x, 3.42, 9.728)
    oriel(k, x, h)
  }
  for (const x of [15.12, 18.53]) {
    cheeks(x, 2.28, 9.438)
    lights(k, x, 7.846, 2.28, 1.592, 2)
    gable(k, x, 2.28, 9.438, 1.662, h)
  }
  // Only the oriels extend appreciably over the pavement. No projecting
  // posts or broad thresholds along the narrowest part of the bend.
  for (const x of [12.87, 16.614, 20.16]) {
    const foot = x > entrance ? 3.31 : (grade?.outlet(x - w / 2) ?? 0)
    k.cyl(x, (foot + 7.92) / 2, 0.075, 0.047, 0.047, 7.92 - foot, iron, 8)
    for (const y of [0.43, 3.36, 6.53, 7.89]) if (y >= foot) k.box(x, y, 0.066, 0.137, 0.126, 0.162, iron)
    k.box(x, 6.731, 0.086, 0.224, 0.214, 0.18, iron)
    k.rod(x, 7.9, 0.075, x, 8.039, 0.237, 0.055, iron, 7)
    if (x > entrance) k.box(x, foot, 0.07, 0.22, 0.143, 0.22, iron)
  }
  // Fit separate slate pitches between the gables. The former continuous
  // strip across this setback passed straight through the recessed panes.
  for (const [a, b] of [
    [5.8, 7.23],
    [10.67, 13.98],
    [16.26, 17.39],
    [19.67, 22.96],
    [26.4, w],
  ]) {
    const x = (a + b) / 2,
      run = recess + 0.249,
      rise = h + 0.063 - 8.04
    skin(a, b, 7.846, 8.465)
    k.box(
      x,
      8.04 + rise / 2,
      0.219 - run / 2,
      b - a,
      0.097,
      Math.hypot(run, rise),
      slate,
      Math.atan2(rise, run)
    )
    k.rod(a, 8.022, 0.228, b, 8.022, 0.228, 0.083, iron, 8)
    k.box(x, 8.097, 0.237, b - a, 0.041, 0.176, 'metal:#777675')
  }
  for (const x of [0.013, w - 0.013])
    k.box(x, (base + h) / 2, -recess / 2, 0.034, h - base, recess + 0.023, red)
  stack(k, 11.03, -2.85, h, 13.83)
  k.cyl(11.03, 14.006, -3.04, 0.094, 0.129, 0.382, '#995e45', 8)
  // Looking east the near shafts stand one behind the other in plan,
  // with all three visible above the nearer pediment.
  k.at(19.87, 0, -1.58, Math.PI / 2, () => stack(k, 0, 0, h, 14.47, 0.9))
}

export default {
  id,
  name: 'Chimney Court gate, Pembroke College',
  view: [116.34, 184.61, 122.72, 187.47, 5.22],
  wall: red,
  roof: slate,
  shell(site) {
    // Inset the visual backing alone. Keep the door and street on the
    // mapped line from the east corner to the passage beside Ivy Court.
    const yaw = yawOf(site.points[7], site.points[9])
    const points = site.points.map(
      ([x, z], i): Vec2 =>
        i >= 7 && i <= 9 ? [x - recess * Math.sin(yaw), z - recess * Math.cos(yaw)] : site.points[i]
    )
    return { ...site, points }
  },
  facade(k, face) {
    // The intermediate gate vertex is collinear with the two end points.
    if (Math.abs(face.w - 27.827) > 0.02 || Math.sin(face.yaw) > -0.6) return false
    const dx = recess * Math.sin(face.yaw),
      dz = recess * Math.cos(face.yaw)
    const back = ([x, z]: Vec2): Vec2 => [x + dx, z + dz]
    k.at(-face.w / 2, 0, recess, 0, () =>
      front(k, { ...face, x: face.x + dx, z: face.z + dz, a: back(face.a), b: back(face.b) })
    )
    return true
  },
} satisfies BuildingDetail
