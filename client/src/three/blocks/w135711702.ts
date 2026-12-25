import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { houseSash } from '../regional/jesusLaneHouses'
import { copedGable } from '../regional/jesusLaneWest'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, panel, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Squash court in the Fellows’ Garden of Sidney Sussex College. Its upper half
// shows over the garden wall: coped gables with flat shoulders, brick panels
// between piers and a band of patent glazing in the slates.
// https://www.geograph.org.uk/photo/7865653 (28 July 2023, lane side)
// https://www.geograph.org.uk/photo/4360423 (24 February 2015, east gable)
// https://www.geograph.org.uk/photo/5402886 (18 February 2017, east gable at night)
// https://www.geograph.org.uk/photo/5275128 (3 February 2017, garden side)
const brick = 'brick:#a7afbb',
  sunk = 'brick:#a9a39f',
  coping = 'stone:#8c857a',
  slates = 'slate:#a9a398',
  gutter = '#cfccc2',
  dark = '#1f1d1c'
const both = [-1, 1]
const eaves = 4.9,
  ridge = 7,
  shoulder = 5.45,
  peak = 7.4,
  flat = 0.72,
  bays = 3

/** One long side. Broad piers divide it into three panels of brick set back half a brick. */
function side(k: Kit, w: number, base: number) {
  const pier = 0.42,
    bay = (w - pier) / bays,
    head = eaves - 0.24
  const holes = Array.from({ length: bays }, (_, i) =>
    opening((i + 0.5) * bay + pier / 2 - w / 2, bay - pier, 0.5, head, 0.15)
  )
  masonry(k, w, base, eaves, brick, holes, brick)
  for (const o of holes) {
    panel(k, o.x, (o.sill + o.head) / 2, -0.15, o.w, o.head - o.sill, sunk)
    k.box(o.x, head - 0.05, -0.06, o.w, 0.1, 0.09, brick)
  }
  k.box(0, eaves - 0.02, 0.09, w - 0.5, 0.11, 0.17, gutter)
}

function gable(k: Kit, w: number, base: number) {
  const top: [number, number][] = [
    [0, shoulder],
    [flat, shoulder],
    [w / 2, peak],
    [w - flat, shoulder],
    [w, shoulder],
  ]
  return {
    top,
    wall: (holes = [] as ReturnType<typeof opening>[]) => masonry(k, w, base, shoulder, brick, holes, brick),
  }
}

const model: BuildingDetail = {
  id: 'w135711702',
  name: 'Sidney Sussex College squash court',
  view: [185.3, -476, 193.5, -471.55, 5],
  eaves,
  mass(k, site) {
    const p = site.points
    const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    elevation(k, site, p[0], p[1], (w, base) => side(k, w, base))
    elevation(k, site, p[2], p[3], (w, base) => {
      side(k, w, base)
      k.cyl(w / 2 - 0.26, eaves / 2, 0.07, 0.045, 0.045, eaves, '#3a3734', 8)
    })
    // East gable, above the junction with Park Street.
    elevation(k, site, p[1], p[2], (w, base) => {
      const { top, wall } = gable(k, w, base)
      const slit = opening(w / 2 - 0.42, 0.24, 4.3, 4.72, 0.12)
      wall([slit])
      panel(k, slit.x, 4.51, -0.12, 0.24, 0.42, dark)
      for (let i = -2; i <= 2; i++)
        k.box(
          slit.x + 0.19 * Math.sin(i * 0.5),
          4.68 + 0.17 * Math.cos(i * 0.5),
          0.006,
          0.085,
          0.17,
          0.02,
          'brick:#858b93',
          0,
          0,
          -i * 0.5
        )
      copedGable(k, w, shoulder, top, brick, coping, eaves)
      vent(k, -0.3)
      k.box(slit.x - 0.05, 4.1, 0.09, 0.34, 0.16, 0.18, '#a9aaa6')
      k.rod(slit.x - 0.1, 4.02, 0.09, slit.x - 0.42, 3.86, 0.09, 0.045, '#a9aaa6', 8)
      k.rod(slit.x - 0.42, 3.86, 0.09, slit.x - 0.42, 0.1, 0.09, 0.045, '#a9aaa6', 8)
    })
    // West gable, with the garden window and a plain door.
    elevation(k, site, p[3], p[0], (w, base, grade) => {
      const { top, wall } = gable(k, w, base)
      const light = opening(w / 2 - 2.15, 0.9, 1.35, 2.4, 0.1)
      const floor = grade(-0.9)
      const door = opening(-0.9, 0.95, base, floor + 2.05, 0.12)
      wall([light, door])
      houseSash(k, light, { columns: 2, rows: 1 })
      k.box(door.x, floor + 1.02, -0.1, 0.95, 2.05, 0.05, 'matte:#4a4037')
      for (const v of [0.5, 1.45]) k.box(door.x, floor + v, -0.07, 0.68, 0.75, 0.02, 'matte:#41382f')
      k.box(door.x, floor - 0.02, 0.05, 1.1, 0.1, 0.34, 'stone:#9b9284')
      copedGable(k, w, shoulder, top, brick, coping, eaves)
      vent(k, 0)
    })
    // Slates run between the two gables. The coping covers their ends.
    const between = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    const [a, b] = [mid(p[3], p[0]), mid(p[1], p[2])]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      half = Math.hypot(p[0][0] - a[0], p[0][1] - a[1])
    const yaw = Math.atan2(-(b[1] - a[1]), b[0] - a[0])
    const [x, z] = between(a, b, 0.5)
    k.at(x, 0, z, yaw, () => {
      const l = long / 2 - 0.1,
        e = half + 0.12,
        foot = eaves - (0.12 * (ridge - eaves)) / half
      for (const s of both) {
        const point = (u: number, t: number, lift = 0): Point => [
          u,
          foot + (ridge - foot) * t + lift,
          s * e * (1 - t) + s * lift * 0.6,
        ]
        slope(k, slates, point(-l, 0), point(l, 0), point(l, 1), point(-l, 1))
        // Under the eaves.
        k.tri(
          ...((s > 0
            ? ([
                [-l, foot, s * e],
                [-l, foot, s * half],
                [l, foot, s * half],
              ] as const)
            : ([
                [-l, foot, s * e],
                [l, foot, s * half],
                [-l, foot, s * half],
              ] as const)
          ).map((v) => [...v] as Point) as [Point, Point, Point]),
          gutter
        )
        if (s > 0) continue
        // Patent glazing towards the lane. The sheets have weathered unevenly.
        const panes = ['#79817f', '#aab0ab', '#868d8a', '#c3c7c1', '#c9ccc6', '#b9beb8', '#7f8785', '#8d9490']
        const from = l - 1.1,
          step = (2 * l - 2.2) / panes.length
        panes.forEach((tint, i) => {
          const u = from - i * step,
            v = u - step
          slope(
            k,
            'glass:' + tint,
            point(v, 0.46, 0.05),
            point(u, 0.46, 0.05),
            point(u, 0.9, 0.05),
            point(v, 0.9, 0.05)
          )
        })
        // Rain off the old glazing has left pale runs on the slates below it.
        for (const [at, wide, low, tint] of [
          [0.3, 0.5, 0.06, '#c9c4b8'],
          [1.3, 0.34, 0.2, '#bdb8ad'],
          [2.2, 0.62, 0.03, '#d1ccc0'],
          [3.4, 0.4, 0.12, '#c4bfb4'],
          [4.3, 0.7, 0.05, '#cdc8bc'],
          [5.6, 0.3, 0.24, '#bab5aa'],
          [6.5, 0.55, 0.08, '#c7c2b6'],
        ] as const) {
          const u = from - (at * (2 * l - 2.2)) / 7.2,
            v = u - wide
          slope(
            k,
            'slate:' + tint,
            point(v, low, 0.012),
            point(u, low, 0.012),
            point(u, 0.45, 0.012),
            point(v, 0.45, 0.012)
          )
        }
        for (let i = 0; i <= panes.length * 2; i++) {
          const u = from - (i * step) / 2
          k.rod(...point(u, 0.45, 0.07), ...point(u, 0.91, 0.07), 0.018, 'metal:#a7aaa8', 4)
        }
        for (const t of [0.455, 0.905])
          k.rod(...point(-from, t, 0.05), ...point(from, t, 0.05), 0.035, 'metal:#8f9391', 4)
      }
      k.rod(-l, ridge + 0.02, 0, l, ridge + 0.02, 0, 0.08, 'slate:#6b6964', 6)
    })
    return true
  },
}

function vent(k: Kit, x: number) {
  const y = 5.95
  k.box(x, y, 0.004, 0.66, 0.92, 0.03, dark)
  for (let i = 0; i < 8; i++) k.box(x, y - 0.4 + i * 0.115, 0.03, 0.62, 0.1, 0.018, '#8f8f88', 0.6)
  for (const s of both) k.box(x + s * 0.32, y, 0.025, 0.05, 0.94, 0.06, '#a3a29a')
}

export default model
