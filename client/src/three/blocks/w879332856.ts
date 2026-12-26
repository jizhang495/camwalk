import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { roof, wall, type Light } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import { grey, metalWindow, mixed, newSlate, opening, speckle } from '../regional/trafalgarCorner'
import { onFront, planting } from '../regional/trafalgarParts'
import { cornerBeds, cornerWing } from '../regional/trafalgarPlan'
import type { BuildingDetail } from './types'

// The two-storey end of the new block on Trafalgar Road. A photograph of July
// 2020 (https://www.geograph.org.uk/photo/6535251) shows pale brick, a low
// slate roof and three tall dark windows on the first floor. The officers'
// report of 4 July 2018 on 17/2157/FUL describes a planted strip in front and
// only high windows toward 52 Chesterton Road. The ground floor is an estimate.
const eaves = 5.2,
  ridge = 6.35,
  crown = 9
const { front, step, far, inner, outer, west } = cornerWing
const first = (x: number) => opening(x, 1.0, 3.0, 4.75)

function faces(k: Kit, a: Vec2, b: Vec2, lights: Light[], more?: (w: number) => void) {
  wall(k, a, b, eaves, mixed, {
    base: -0.3,
    lights,
    more: (w) => {
      lights.forEach((h) => metalWindow(k, h, h.w > 1.2 ? 2 : 1, h.top - h.low > 2 ? 2.1 : undefined))
      speckle(k, w, 0, eaves - 0.15, lights)
      more?.(w)
    },
  })
}
function gable(k: Kit, a: Vec2, b: Vec2) {
  const left = a[0] > b[0]
  const w = Math.abs(b[0] - a[0]),
    x = Math.abs(crown - a[0])
  const lights = left ? [opening(4.2, 1.3, 0.9, 2.3), opening(4.2, 1, 3.2, 4.6)] : []
  wall(
    k,
    a,
    b,
    [
      [0, eaves],
      [x, ridge],
      [w, eaves],
    ],
    mixed,
    { base: -0.3, lights, more: () => lights.forEach((h) => metalWindow(k, h, 2)) }
  )
}
function range(k: Kit) {
  // From south to north along the road.
  faces(
    k,
    [outer, step],
    [outer, front],
    [
      opening(1.05, 1.0, 0.03, 2.35),
      opening(2.95, 1.4, 0.5, 2.4),
      opening(4.85, 1.4, 0.5, 2.4),
      first(1.05),
      first(2.95),
      first(4.85),
    ],
    (w) => {
      k.box(1.05, 1.05, -0.08, 0.84, 1.95, 0.04, '#4f5a57')
      k.box(0.8, 1.35, -0.055, 0.13, 1.1, 0.02, 'glass:#354153')
      k.box(1.05, 2.55, 0.3, 1.4, 0.1, 0.62, grey)
      downpipe(k, w - 0.25, eaves - 0.2, 0.05, grey)
    }
  )
  faces(k, [inner, far], [inner, step], [opening(2.2, 1.4, 0.5, 2.4), first(1.2), first(3.1)])
  faces(k, [inner, step], [outer, step], [])
  faces(
    k,
    [west, front],
    [west, far],
    [2.4, 5.2, 8].map((x) => opening(x, 1.3, 4.1, 4.8))
  )
  gable(k, [outer, front], [west, front])
  gable(k, [west, far], [inner, far])
  for (const [s, t, edge, end] of [
    [front, step, outer, 'plain'],
    [step, far, inner, 'gable'],
  ] as const)
    roof(k, {
      u: [edge, west],
      v: [s, t],
      along: 'v',
      at: crown,
      eaves,
      ridge,
      ends: [s === front ? 'gable' : 'plain', end],
      over: [0.24, 0.12],
      verge: 0.08,
      cover: newSlate,
      board: '#d9d7cf',
    })
  k.box(crown, ridge + 0.015, -(front + far) / 2, 0.2, 0.06, far - front + 0.1, '#5d6165')
  // Rooflights over the first floor on the slope to the west.
  const pitch = Math.atan((ridge - eaves) / (west - crown))
  for (const v of [front + 2, front + 5, front + 8])
    k.at(10.6, ridge - (10.6 - crown) * Math.tan(pitch), -v, 0, () => {
      k.box(0, 0.05, 0, 1.0, 0.07, 0.78, '#3b3d40', 0, 0, -pitch)
      k.box(0, 0.075, 0, 0.86, 0.05, 0.64, 'glass:#8297a1', 0, 0, -pitch)
    })
}

const model: BuildingDetail = {
  id: 'w879332856',
  name: 'Trafalgar Road wing of 56–58 Chesterton Road',
  partOf: 'w879332859',
  view: [647.4, -1154.4, 642.3, -1147.6, 3.4],
  wall: mixed.brick.tint,
  roof: newSlate.tint,
  eaves,
  mass(k) {
    onFront(k, 'corner', () => {
      range(k)
      if (k.scope === 'building') return
      for (const { from, to, high, n } of cornerBeds) planting(k, from, to, high, n)
    })
    return true
  },
}
export default model
