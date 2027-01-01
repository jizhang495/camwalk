import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { curtains } from './clareHallParts'
import { paintBlockPlan } from './homeBlockPaint'
import { blockPlans, type Opening } from './homeBlockPlan'
import { coat, face, soldiers } from './homeFinish'
import { type P3, sheet } from './placeParts'
import { postSpace, projection } from './places/plans/wolfsonBarton'
import { climber, glass, hole, pierced, white } from './wychfieldParts'

// Fill the corners of a square opening with brick before turning the
// reveal into the circular frame. The dark centre is obscured glass.
function roundLight(k: Kit, o: Opening, wall: string, phase: number) {
  const y = (o.low + o.top) / 2
  const spoke = (i: number) => {
    const angle = (i * Math.PI) / 8
    const x = Math.cos(angle),
      z = Math.sin(angle)
    const at = (r: number, d: number): P3 => [o.x + r * x, y + r * z, d]
    return [
      at(o.w / 2 / Math.max(Math.abs(x), Math.abs(z)), 0),
      at(0.252, 0),
      at(0.229, -0.095),
      at(0.186, -0.095),
    ]
  }
  const masonry = coat(wall)
  let a = spoke(0)
  for (let i = 1; i <= 16; i++) {
    const b = spoke(i)
    const corner = [a[0], b[0], b[1], a[1]]
    face(
      k,
      corner,
      masonry,
      corner.map(([x, y]) => [x + phase, y])
    )
    sheet(k, [a[1], b[1], b[2], a[2]], 'brick:#b49987')
    sheet(k, [a[2], b[2], b[3], a[3]], white)
    k.tri(a[3], b[3], [o.x, y, -0.103], 'glass:#3e474a')
    a = b
  }
}

// Room uses follow the Wolfson guide, pp. 9–10. The rooms visible
// behind the glass are estimates. The houses remain closed.
export function collegeWindow(
  k: Kit,
  o: Opening,
  [low, top]: number[],
  wall: string,
  use: 'study' | 'office' | 'table',
  cool: boolean
) {
  const { x, w } = o
  const h = hole(x, w, low, top - low)
  const finish = coat(wall)
  pierced(k, [h.l, h.r], [low, top], [h], finish.tint, 0.14, finish.gain)
  glass(k, h, -0.14, { lights: o.lights, bar: 0.05, frame: white, tint: 'plateGlass:#a4b1b0' })
  const transom = use === 'study' ? (o.lights === 4 ? w / 2 : w / 3) : w
  k.box(x, top - 0.4, -0.112, transom, 0.05, 0.05, white)
  k.box(x, low - 0.031, -0.01, w + 0.13, 0.062, 0.31, 'portland:#cfcab9')
  if (wall.startsWith('brick:')) {
    const l = h.l - 0.08,
      r = h.r + 0.08
    soldiers(
      k,
      [
        [l, top, 0.008],
        [r, top, 0.008],
        [r, top + 0.21, 0.008],
        [l, top + 0.21, 0.008],
      ],
      finish,
      0.21,
      l,
      r
    )
  }
  const hand = x < 6 ? -1 : 1
  curtains(k, h, cool ? 0.32 : 0.17, cool ? ['#bfc4c1', '#8f9e9c'] : ['#d7cdbc', '#a49785'])
  k.at(x, 0, 0, 0, () => {
    // A shallow furnished room, closed to the street.
    const oak = 'matte:#966d47'
    const paint = cool ? '#8a8a7e' : '#958978'
    k.box(0, 1.43, -3.16, 2.66, 2.86, 0.08, paint)
    for (const side of [-1, 1]) k.box(side * 1.29, 1.43, -1.63, 0.08, 2.86, 3, paint)
    k.box(0, 2.76, -1.63, 2.58, 0.09, 3, '#c6c2b7')
    k.box(0, 0.03, -1.63, 2.58, 0.09, 3, '#74665a')
    if (use === 'table') {
      k.box(0, 0.81, -1.66, 1.72, 0.076, 0.92, oak)
      for (const side of [-1, 1]) {
        k.box(side * 0.69, 0.45, -1.66, 0.08, 0.72, 0.82, oak)
        k.box(side * 0.41, 0.84, -2.27, 0.56, 0.61, 0.078, cool ? '#596877' : '#895947')
      }
      k.box(0, 1.71, -3.09, 1.46, 0.87, 0.04, '#483929')
      k.box(0, 1.71, -3.06, 1.37, 0.79, 0.03, '#c4c5bb')
      k.box(-0.28, 0.89, -1.69, 0.33, 0.08, 0.28, '#687775', 0, 0.12)
      return
    }
    if (use === 'office') {
      k.box(-0.02, 1.15, -0.89, 0.07, 0.52, 0.07, '#434342')
      k.box(-0.02, 1.22, -0.87, 0.61, 0.36, 0.04, '#35373b')
    }
    // A notebook, reading lamp and a couple of cards pinned above the desk.
    k.box(0.08 * hand, 0.896, -0.63, 0.31, 0.028, 0.23, cool ? '#865649' : '#4b6461', 0, 0.17 * hand)
    k.cyl(0.53 * hand, 0.905, -0.6, 0.096, 0.096, 0.04, '#42413d', 8)
    k.box(-0.71 * hand, 1.98, -3.075, 0.66, 0.56, 0.04, cool ? '#815f4b' : '#6e7165')
    k.box(-0.79 * hand, 2.03, -3.04, 0.25, 0.27, 0.016, '#ddd5bc', 0, 0, 0.07)
    k.box(-0.556 * hand, 1.93, -3.04, 0.145, 0.18, 0.017, cool ? '#9da9ac' : '#afa173', 0, 0, -0.13)
    k.box(0.43 * hand, 0.85, -0.72, 1.48, 0.065, 0.67, oak)
    k.box(0.93 * hand, 0.46, -0.72, 0.42, 0.76, 0.61, oak)
    k.box(-0.25 * hand, 0.46, -0.72, 0.06, 0.76, 0.61, oak)
    k.box(0.19 * hand, 1.04, -1.35, 0.49, 0.58, 0.09, cool ? '#505f68' : '#7d4e44')
    k.box(0.19 * hand, 0.65, -1.16, 0.49, 0.2, 0.5, '#574b44')
    k.rod(0.53 * hand, 0.88, -0.6, 0.53 * hand, 1.21, -0.6, 0.017, '#383635', 5)
    k.rod(0.53 * hand, 1.21, -0.6, 0.53 * hand, 1.39, -0.6, 0.125, cool ? '#cfbf93' : '#d6d7cf')
    k.box(0.24 * hand, 1.54, -2.95, 1.75, 0.048, 0.32, oak)
    const books = ['#465268', '#b29671', '#8e5443', '#dfd2b6', '#4c6560']
    books.forEach((finish, i) => {
      const height = 0.23 + (i % 3) * 0.055
      k.box((0.68 - i * 0.122) * hand, 1.56 + height / 2, -2.94, 0.114, height, 0.21, finish)
    })
  })
}

// Wei Wang has a small swept copper hood. Four slopes turn up to a
// nearly upright crown. Chadwick's flat porch supports climbing stems.
function porch(k: Kit, x: number, deep: number, copper: boolean) {
  k.at(x, 0, 0, 0, () => {
    const wood = '#e1ded2'
    k.box(0, 2.395, 0.526, 2.07, 0.112, 1.055, wood)
    for (const s of [-1, 1]) {
      k.box(s * postSpace, 1.15, projection, 0.08, 2.49, 0.08, wood)
      k.box(s * postSpace, 2.29, projection, 0.139, 0.12, 0.139, wood)
    }
    // Screen the private hallway beyond the glass.
    k.box(0, 1.17, -0.4, 1.17, 2.41, 0.12, '#433d32')
    if (copper) {
      const cap = (w: number, y: number, z: number): P3[] => [
        [-w, y, 0],
        [-w, y, z],
        [w, y, z],
        [w, y, 0],
      ]
      let bottom = cap(1.06, 2.449, 1.077)
      for (const top of [
        cap(0.77, 2.55, 0.82),
        cap(0.596, 2.68, 0.653),
        cap(0.481, 2.84, 0.528),
        cap(0.438, 3.04, 0.46),
      ]) {
        for (let i = 0; i < 3; i++) sheet(k, [bottom[i], bottom[i + 1], top[i + 1], top[i]], 'zinc:#90b4a4')
        for (let i = 1; i <= 2; i++) k.rod(...bottom[i], ...top[i], 0.02, '#608676', 4)
        bottom = top
      }
      k.box(0, 3.05, 0.233, 0.93, 0.045, 0.47, 'zinc:#79a494')
    } else {
      k.box(0, 2.46, 0.537, 2.12, 0.04, 1.08, 'zinc:#6e9882')
      k.rod(-1.29, 0, 0.27, -1.02, 1.92, 0.48, 0.043, '#756342', 5)
      k.rod(-1.02, 1.92, 0.48, -0.41, 2.68, 0.21, 0.031, '#816744', 5)
      k.box(0, 1.14, 0.067 - deep, 0.74, 1.85, 0.042, wood)
      k.box(0.19, 1.46, 0.092 - deep, 0.127, 0.52, 0.027, 'glass:#423f3d')
      k.rod(-1.25, 0.66, 0.33, -1.97, 2.34, 0.32, 0.029, '#70563e', 5)
      k.rod(-1.97, 2.34, 0.32, -0.94, 3.28, 0.18, 0.018, '#70563e', 5)
      k.rod(-1.02, 1.92, 0.48, -0.35, 2.91, 0.28, 0.027, '#70563e', 5)
      climber(k, [-1.82, -0.93], [0, 3.51], { rooted: true, seed: 42, size: 0.42 })
      climber(k, [-1.58, 1.01], [2.45, 3.74], { seed: 11, size: 0.58, leaves: 14 })
    }
  })
}

export function wallLight(k: Kit, x: number, y: number) {
  k.rod(x, y, 0, x, y, 0.062, 0.131, '#615e54', 10)
  k.rod(x, y, 0.061, x, y, 0.134, 0.108, '#f5efdd', 10)
}

export function roadHouse(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const copper = site.id === 'w192972948'
  const edge = copper ? 3 : 5
  const front = plan.volumes[0].walls.find((w) => w.source.includes(edge))!
  const opening = plan.options.displayWindows![edge]
  const wall = plan.options.wall!
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    if (copper) {
      k.box(-1.29, 2.22, -0.566, 2.5, 0.189, 0.127, 'portland:#b2a999')
      climber(k, [0.23, 1.01], [0, 1.99], { seed: 40, rooted: true, size: 0.34 })
      climber(k, [2.92, 4.67], [0, 1.95], { seed: 9, rooted: true, size: 0.37 })
    } else {
      wallLight(k, 9.9, 3.02)
      k.rod(13.86, 0, 0.048, 13.86, 5.74, 0.048, 0.04, '#433931', 6)
      k.box(15.34, 2.24, 0.037, 2.13, 0.181, 0.138, 'portland:#978573')
    }
    for (const o of front.openings) {
      if (o.floor) continue
      if (o.letter === 'n') roundLight(k, o, wall, x * dx + z * dz)
      if (o.letter === 'W' && Array.isArray(opening))
        collegeWindow(k, o, opening, wall, 'study', copper ? o.x > 6 : o.x < 6)
      if (o.letter === 'D') porch(k, o.x, o.deep, copper)
    }
  })
}
