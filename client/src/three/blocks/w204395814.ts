import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { lights, onPlan, railing, slab, stud, underside } from '../regional/boathouseParts'
import { towerGround, towerHedge } from '../regional/boathousePlan'
import { coat, flat, on, panel, slope, type Point } from '../regional/defrevilleParts'
import { sheet } from '../regional/homeFinish'
import { hedge } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The timber house at 48 Pretoria Road, beside the ramp of Fort St George
// Bridge: boxes of weathered boards piled up a little out of line over a pale
// ground floor with a glazed corner. The south and east sides follow a
// photograph of 28 January 2019 (https://www.geograph.org.uk/photo/6035170). The
// Environment Agency survey of 2022 gives a body of about 8.5 m square inside
// the mapped square of 10 m, and the fall of the roof to the north. The north and
// west sides are estimates.
const planks = ['#5e564e', '#544c45', '#655c53', '#595149'],
  pale = '#d9d6c8',
  render = '#c3b69c',
  glass = 'glass:#64767e'
const slip = -0.28
const lift = 3.1,
  shelf = 5.95,
  flatRoof = 8.8
/** Front and back of the timber boxes. */
const [front, back] = [0.95, 9.15]
/** Right edge of the tower, which leans in as it rises. */
const lean = (y: number) => 9.3 - 0.078 * (y - lift)
const tall = {
  left: 4.05,
  dip: 5.2,
  heights: [11.55, 11.25, 12.15] as [number, number, number],
  rear: [10.6, 10.4, 10.75] as [number, number, number],
}

/** Lapped boards, each a course of its own. */
function boards(
  k: Kit,
  low: number,
  top: number,
  run: (y: number) => Vec2,
  z: (y: number) => number = () => 0
) {
  const n = Math.round((top - low) / 0.165),
    h = (top - low) / n
  for (let i = 0; i < n; i++) {
    const y = low + h * (i + 0.5)
    const [a, b] = run(y)
    k.box((a + b) / 2, y, z(y) - 0.05, b - a, h * 0.93, 0.1, planks[(i * 7 + (i >> 2)) % 4])
  }
}
function pane(k: Kit, a: number, b: number, low: number, top: number, across = 2) {
  const x = (a + b) / 2,
    w = b - a
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 + 0.04), (low + top) / 2, 0.03, 0.08, top - low + 0.16, 0.16, pale)
  for (const y of [low - 0.04, top + 0.04]) k.box(x, y, 0.03, w + 0.16, 0.08, 0.16, pale)
  lights(k, x, low, top, w, [across, 1], pale, { z: 0.012, bar: 0.07, edge: 0.06, glass })
}

function south(k: Kit, foot: number) {
  k.at(0, 0, -front, 0, () => {
    boards(k, lift, shelf, () => [0.35, tall.left + 0.05])
    boards(k, shelf, flatRoof, () => [0.6, tall.left + 0.05])
    boards(
      k,
      lift,
      tall.heights[1],
      (y) => [tall.left, lean(y)],
      () => 0.12
    )
    // The boards run on into the rising roof.
    const [p, q, r] = tall.heights
    const y = q - 0.02
    k.tri([tall.left, y, 0.12], [tall.dip, y, 0.12], [tall.left, p, 0.12], planks[1])
    k.tri([tall.dip, y, 0.12], [lean(y), y, 0.12], [lean(r), r, 0.12], planks[0])
    for (const s of [0.18]) {
      stud(k, [tall.left - 0.06, p - 0.02], [tall.dip, q - 0.02], s, '#eceae4', 0.16, 0.12)
      stud(k, [tall.dip, q - 0.02], [lean(r) + 0.05, r - 0.02], s, '#eceae4', 0.16, 0.12)
    }
    k.box(2.3, flatRoof, 0, 3.6, 0.1, 0.14, '#4f473f')
    pane(k, 1.9, 4.0, 3.62, 4.72, 3)
    pane(k, 1.0, 2.75, 6.2, 7.3, 2)
    k.at(0, 0, 0.12, 0, () => {
      pane(k, 4.45, 5.55, 9.1, 10.45, 2)
      pane(k, 6.95, lean(10) - 0.12, 9.15, 11.05, 2)
      pane(k, 6.2, lean(7.6) - 0.12, 6.95, 8.2, 3)
      pane(k, 6.25, lean(4.5) - 0.12, 3.35, 5.65, 3)
      // Balcony with thin rails.
      slab(k, [5.2, 8.95], [-0.95, 0], 3.25, 0.14, '#4a4d4f')
      const rail = { high: 1.05, bay: 1.25, bars: [0.1], every: 0.13, thick: 0.04, tint: '#565b5d' }
      railing(k, [5.2, 3.25, -0.92], [8.95, 3.25, -0.92], rail)
      railing(k, [5.2, 3.25, -0.92], [5.2, 3.25, 0], rail)
      railing(k, [8.95, 3.25, -0.92], [8.95, 3.25, 0], rail)
    })
  })
  // Pale ground floor, with the garden room in the corner.
  const { l, r, corner: bay, ...plan } = towerGround
  on(k, [l, plan.front], [bay.u, plan.front], (w) => {
    panel(k, 0, w, foot, lift, 0, coat('render:' + render))
    pane(k, 0.15, 1.15, 1.45, 2.25, 2)
    pane(k, 3.2, 4.8, 0.95, 2.25, 2)
  })
  const corner = (w: number, n: number) => {
    sheet(k, 0, w, foot, lift, 0, 'glass:#5a6a68')
    for (let i = 0; i <= n; i++) k.box((w * i) / n, (foot + lift) / 2, 0.02, 0.09, lift - foot, 0.12, '#b9c4b8')
    for (const y of [0.1, 2.25, lift - 0.07])
      k.box(w / 2, y, 0.02, w, 0.1, 0.12, y > 2 && y < 3 ? '#3e4442' : '#b9c4b8')
  }
  on(k, [bay.u, bay.front], [r, bay.front], (w) => corner(w, 3))
  on(k, [r, bay.front], [r, front + 3.1], (w) => corner(w, 3))
}

function others(k: Kit, foot: number) {
  // The leaning east side of the tower is almost blank.
  const [, , r] = tall.heights,
    rr = tall.rear[2]
  on(k, [9.3, front - 0.12], [9.3, back], (w) => {
    const z = (y: number) => lean(y) - 9.3
    boards(k, lift, rr, () => [0, w], z)
    k.tri([0, rr, z(rr)], [w, rr, z(rr)], [0, r, z(r)], planks[1])
    k.at(0, 0, z(11.4), 0, () => stud(k, [-0.06, r - 0.02], [w + 0.05, rr - 0.02], 0.18, '#eceae4', 0.06, 0.12))
    // The boards lean out towards the foot, so the window stands clear of them at its sill.
    k.at(0, 0, z(4.3), 0, () => pane(k, 5.4, 6.4, 4.3, 5.3, 1))
  })
  on(k, [towerGround.r, front + 3.1], [towerGround.r, towerGround.corner.back], (w) =>
    panel(k, 0, w, foot, lift, 0, coat('render:' + render))
  )
  // West side over the low box, then the box itself.
  on(k, [tall.left, back], [tall.left, front - 0.1], (w) => {
    boards(k, flatRoof - 0.1, tall.rear[0], () => [0, w])
    k.tri([0, tall.rear[0], 0], [w, tall.rear[0], 0], [w, tall.heights[0], 0], planks[2])
    stud(k, [-0.05, tall.rear[0]], [w + 0.05, tall.heights[0]], 0.18, '#eceae4', 0.05, 0.12)
  })
  // The tower stands out behind the box, down to the ground floor.
  on(k, [tall.left, back], [tall.left, back - 0.4], (w) => boards(k, lift, flatRoof - 0.1, () => [0.012, w]))
  on(k, [0.35, back - 0.4], [0.35, front], (w) => {
    boards(k, lift, shelf, () => [0, w])
    pane(k, 2.2, 4, 3.9, 5.1, 2)
  })
  on(k, [0.6, back - 0.4], [0.6, front], (w) => {
    boards(k, shelf, flatRoof, () => [0, w])
    pane(k, 4.4, 6, 6.7, 7.9, 2)
  })
  on(k, [towerGround.l, towerGround.back], [towerGround.l, towerGround.front], (w) => {
    panel(k, 0, w, foot, lift, 0, coat('render:' + render))
    k.box(3.2, 1.1, 0.02, 1.0, 2.2, 0.08, '#4b4138')
    pane(k, 4.6, 5.8, 1.2, 2.3, 2)
  })
  on(k, [9.0, back], [tall.left, back], (w) => {
    const y = tall.rear[1] - 0.05
    boards(k, lift, y, (y) => [9 - lean(y) - 0.02, w])
    // Close the wall up to the slopes of the roof.
    const [p, q, r] = tall.rear,
      dip = 9 - tall.dip
    k.tri([9 - lean(y), y, 0], [dip, y, 0], [dip, q, 0], planks[1])
    k.tri([9 - lean(y), y, 0], [dip, q, 0], [9 - lean(r), r, 0], planks[1])
    k.tri([dip, y, 0], [w, y, 0], [w, p, 0], planks[1])
    k.tri([dip, y, 0], [w, p, 0], [dip, q, 0], planks[1])
    for (const [a, b, low, top] of [
      [1.4, 2.8, 4.1, 5.3],
      [1.4, 2.8, 6.9, 8.1],
      [2.6, 3.8, 8.9, 10],
    ])
      pane(k, a, b, low, top, 2)
  })
  on(k, [tall.left, back - 0.4], [0.35, back - 0.4], (w) => {
    boards(k, lift, flatRoof, () => [0, w - 0.1])
    pane(k, 1, 2.6, 4.1, 5.3, 2)
  })
  on(k, [towerGround.r, towerGround.corner.back], [towerGround.l, towerGround.back], (w) => {
    panel(k, 0, w, foot, lift, 0, coat('render:' + render))
    k.box(2.2, 1.1, 0.02, 1.0, 2.2, 0.08, '#4b4138')
    pane(k, 4.4, 5.6, 1.2, 2.3, 2)
  })
}

function tops(k: Kit) {
  const felt = flat('#6f7274')
  const [a, b, c] = tall.heights,
    [d, e, f] = tall.rear
  const at = (u: number, v: number, y: number): Point => [u, y, -v]
  slope(
    k,
    [
      at(tall.left - 0.05, front - 0.2, a),
      at(tall.dip, front - 0.2, b),
      at(tall.dip, back, e),
      at(tall.left - 0.05, back, d),
    ],
    felt
  )
  slope(
    k,
    [
      at(tall.dip, front - 0.2, b),
      at(lean(c) + 0.05, front - 0.2, c),
      at(lean(f) + 0.05, back, f),
      at(tall.dip, back, e),
    ],
    felt
  )
  slope(
    k,
    [
      at(0.6, front, flatRoof),
      at(tall.left, front, flatRoof),
      at(tall.left, back - 0.4, flatRoof),
      at(0.6, back - 0.4, flatRoof),
    ],
    felt
  )
  // The shelf between the two boxes on the left, and the underside of the lowest one.
  slab(k, [0.342, 0.65], [front - 0.008, back - 0.392], shelf + 0.02, 0.05, '#4f473f')
  slab(k, [0.342, 9.25], [front - 0.1, back + 0.008], lift + 0.02, 0.12, '#4a433b')
  // Solar panels lean on the tower.
  slope(k, [at(1.7, 2.4, 9.1), at(1.7, 7.4, 9.1), at(4.0, 7.4, 10.15), at(4.0, 2.4, 10.15)], flat('#23303f'))
  underside(k, [at(1.7, 2.4, 9.08), at(1.7, 7.4, 9.08), at(4.0, 7.4, 10.13), at(4.0, 2.4, 10.13)], '#1d242c')
  for (const v of [2.4, 3.65, 4.9, 6.15, 7.4]) {
    k.rod(1.7, 9.12, -v, 4.0, 10.17, -v, 0.03, '#a4abb0', 5)
    k.box(2.85, 9.2, -v, 0.05, 0.8, 0.05, '#7f878c')
  }
  k.cyl(6.4, 12.15, -5, 0.09, 0.09, 1.3, '#b8bcbd', 8)
}

const model: BuildingDetail = {
  id: 'w204395814',
  name: '48 Pretoria Road',
  view: [780, -916.7, 763.7, -944.5, 6],
  wall: planks[1],
  roof: '#6f7274',
  eaves: 8.8,
  mass(k, site) {
    onPlan(k, site, 3, slip, (grade) => {
      const foot = Math.min(-0.2, grade(0, 0), grade(10, 0), grade(0, 10)) - 0.2
      south(k, foot)
      others(k, foot)
      tops(k)
      if (k.scope !== 'district') return
      const { l, r, v } = towerHedge
      k.at(0, -slip, 0, 0, () => hedge(k, l, r, -v, 1.25, 0.9, 5, { core: '#6f7f48', rough: 0.2 }))
    })
    return true
  },
}
export default model
