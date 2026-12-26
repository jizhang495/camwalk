import type { Vec2 } from '../../geo'
import { length, yawOf } from '../streetPlan'
import { plate } from '../regional/bodleyMasonry'
import { wall } from '../regional/magdaleneCourt'
import {
  casement,
  coping,
  corner,
  covering,
  dormer,
  flank,
  footOf,
  frontOf,
  groundAt,
  groundFloor,
  gutter,
  holeOf,
  inFront,
  manorBrick,
  manorSlate,
  mansard,
  passage,
  rise,
  tower,
  type Light,
} from '../regional/manorPlaceStreet'
import { cabinets } from '../regional/manorPlan'
import type { BuildingDetail } from './types'

// Corner of Manor Street and King Street: a brick tower with a window round
// the angle on both floors, then the first dormer of the long range. Sources
// are with the shared range. The flank is measured from the view of 22
// February 2008, the front from the view of 2022. The gated way through the
// ground floor follows the mapped path. The side to the court is an estimate.
export default {
  id: 'w855161113',
  name: 'Manor Place, King Street',
  view: [409, -375, 419.6, -383.4, 4.2],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    const [bend, east, north, back, angle] = site.points as Vec2[]
    const f = frontOf(site, angle, bend),
      g = frontOf(site, bend, east)
    const base = footOf(k, f)
    // The tower ends on a line from the bend straight to the rear.
    const t = (() => {
      const [x, d] = f.local(north),
        [u, e] = f.local(back)
      const s = (f.w - u) / (x - u)
      return f.world(f.w, e + (d - e) * s)
    })()
    covering(k, f, [bend, t, back, angle], tower)
    covering(k, g, [east, north, t, bend], mansard)
    flank(k, f, tower, bend, t)
    flank(k, g, mansard, east, north, [], undefined, false)

    // Side to the court, with the gate of the passage beside the tower.
    const gate = f.w - 0.85,
      rear = (x: number) => {
        const [u, d] = f.local(t),
          [v, e] = f.local(back)
        return d + ((e - d) * (x - u)) / (v - u)
      }
    flank(
      k,
      g,
      mansard,
      north,
      t,
      [
        { x: 1.7, w: 1.25, low: 1.2, high: 2.35 },
        { x: 4.6, w: 0.7, low: 1.2, high: 2.35 },
        { x: 1.7, w: 1.25, low: 3.75, high: 4.8 },
        { x: 4.6, w: 0.7, low: 3.75, high: 4.8 },
      ],
      () => {
        for (const [y, h] of [
          [1.2, 1.15],
          [3.75, 1.05],
        ]) {
          casement(k, { x: 1.7, y, w: 1.25, h, lights: 2 })
          casement(k, { x: 4.6, y, w: 0.7, h, veil: y < 2 })
        }
      }
    )
    const exit = f.world(gate, rear(gate)),
      along = length(t, exit)
    k.at(t[0], f.lift, t[1], yawOf(t, back), () => {
      const w = length(t, back),
        foot = footOf(k, f, t, back),
        top = rise(tower, 9)
      plate(
        k,
        [
          [0, foot],
          [along - 0.72, foot],
          [along - 0.72, 2.5],
          [along + 0.72, 2.5],
          [along + 0.72, foot],
          [w, foot],
          [w, top],
          [0, top],
        ],
        [],
        0,
        manorBrick
      )
      coping(k, [
        [0, top],
        [w, top],
      ])
    })

    // Flank to Manor Street. Distances count from the corner in the photograph.
    const w = length(back, angle),
      lights: Light[] = [
        { x: w - 2.9, y: 6.77, w: 0.8, h: 1.08 },
        { x: w - 3.8, y: 4.2, w: 0.78, h: 1.02 },
        { x: w - 3.8, y: 1.42, w: 0.78, h: 1.05, veil: true },
        { x: w - 8.2, y: 4.2, w: 0.78, h: 1.02 },
        { x: w - 7.1, y: 1.42, w: 0.8, h: 1.02 },
      ]
    const high: Vec2[] = [
      [0, rise(tower, w)],
      [w - 8.05, 5.9],
      [w - 5.8, 8.35],
      [w, 8.35],
    ]
    k.at(back[0], f.lift, back[1], yawOf(back, angle), () => {
      const foot = footOf(k, f, back, angle)
      wall(k, w, foot, high, manorBrick, [
        ...lights.map(holeOf),
        { x: w - 0.95, w: 1.9, low: 3.05, high: 5.12 },
        { x: w - 0.7, w: 1.4, low: foot, high: 2.5 },
      ])
      lights.forEach((o) => casement(k, o))
      coping(k, high)
      corner(k, 'flank', w, foot)
      // The rain pipe comes round the corner below the band and then down.
      k.box(w - 1.5, 5.88, 0.05, 3.1, 0.07, 0.09, '#dcd6c6')
      k.box(w / 2 + 1.5, 6.0, 0.012, w - 3, 0.12, 0.05, 'stock:#dcc7a2')
      k.cyl(w - 3.05, (5.9 + foot) / 2, 0.08, 0.05, 0.05, 5.9 - foot, '#dcd6c6', 8)
      k.box(w - 1.5, 2.96, 0.012, 3, 0.03, 0.045, '#c6beab')
      k.sign(w - 0.85, 2.82, 0.03, 1.15, 0.17, 'MANOR STREET', '#e9e7df', '#26282a', 0, { font: 'Arial' })
      // Two service cabinets stand against the wall.
      for (const { from, w: wide, d, h } of cabinets)
        k.box(w - from, foot + 0.12 + h / 2, 0.03 + d / 2, wide, h, d, wide > 1 ? '#2f3a33' : '#23272a')
    })

    // Front of the tower.
    inFront(k, f, () => {
      wall(
        k,
        f.w,
        2.66,
        [
          [0, 8.35],
          [f.w, 8.35],
        ],
        manorBrick,
        [{ x: 1.35, w: 2.7, low: 3.05, high: 5.12 }]
      )
      coping(k, [
        [0, 8.35],
        [f.w, 8.35],
      ])
      corner(k, 'front', f.w, base)
      groundFloor(
        k,
        f.w,
        base,
        [
          { x: 0.12, z: -0.12, lights: 3, veil: 1 },
          { x: 5.5, z: -0.12 },
          { x: 5.5, z: -0.6 },
          { x: f.w, z: -0.6 },
        ],
        gate
      )
      passage(k, gate, rear, groundAt(k, f, f.world(gate, -0.6)) + 0.02)
      k.box(f.w / 2, 5.88, 0.05, f.w, 0.07, 0.09, '#dcd6c6')
      k.box(f.w / 2, 6.0, 0.012, f.w, 0.12, 0.05, 'stock:#dcc7a2')
      // Number plate beside the gate.
      k.box(6.1, 1.95, -0.57, 0.34, 0.24, 0.03, '#d8d7d0')
    })
    // Lower part with the first dormer.
    inFront(k, g, () => {
      const foot = footOf(k, g)
      const top: Light[] = [
        { x: 1.95, y: 3.82, w: 0.85, h: 1.06, back: 0.1 },
        { x: 4.75, y: 3.82, w: 0.58, h: 1.06, back: 0.2 },
        { x: 6.35, y: 3.82, w: 0.5, h: 1.06, back: 0.2 },
      ]
      wall(
        k,
        g.w,
        2.66,
        [
          [0, 6.02],
          [g.w, 6.02],
        ],
        manorBrick,
        top.map(holeOf)
      )
      top.forEach((o) => casement(k, o))
      groundFloor(k, g.w, foot, [
        { x: 0, z: -0.6 },
        { x: 0.7, z: -0.6, lights: 1 },
        { x: 2.2, z: -0.06, lights: 3, veil: 2 },
        { x: 5.7, z: -0.06 },
        { x: g.w, z: -0.06 },
      ])
      gutter(k, 0, g.w)
      dormer(k, 0.15, 5.2, 4, undefined, 1)
    })
    return true
  },
} satisfies BuildingDetail
