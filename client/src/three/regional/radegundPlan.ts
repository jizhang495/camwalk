import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameOf, solidBox, solidLine, solidPost, type Frame, type Solid } from './solidSpans'

// 47 to 61 Jesus Lane in figures: doors, flights of steps, area railings, the
// gates beside No. 49 and the garden wall on Manor Street. The painters and
// the route planner both read them, so this file holds no drawing code.
// Openings were measured in several photographs at once, with the lens and
// the standpoint of each view fitted to the mapped party lines. The sources
// stand with the painters. Distances run from the left end of each front as
// seen from the street, which is the east end on Jesus Lane.

export type Front = {
  number: number
  /** Side of the outline that faces the street. */
  edge: number
  /** Axis of the door, and of the flight of steps that leads up to it. */
  door: number
  flight: number
}
export const fronts: Record<string, Front> = {
  w100355823: { number: 48, edge: 1, door: 6.62, flight: 6.62 },
  w100355797: { number: 47, edge: 1, door: 1.25, flight: 1.25 },
  w100357135: { number: 49, edge: 1, door: 6.08, flight: 6.08 },
  // A landing in front of the door, and the steps beside it.
  w100355798: { number: 50, edge: 1, door: 1.4, flight: 2.46 },
  w100355799: { number: 51, edge: 1, door: 1.4, flight: 2.46 },
  w100355800: { number: 52, edge: 1, door: 1.4, flight: 2.46 },
  w100355801: { number: 53, edge: 1, door: 1.4, flight: 2.46 },
  w100355802: { number: 54, edge: 1, door: 1.34, flight: 1.34 },
  w100355803: { number: 55, edge: 1, door: 1.14, flight: 1.14 },
  w100355804: { number: 56, edge: 1, door: 6.32, flight: 6.32 },
  w100355805: { number: 57, edge: 1, door: 6.2, flight: 6.2 },
  w100355806: { number: 58, edge: 1, door: 6.5, flight: 5.44 },
  w100355807: { number: 59, edge: 1, door: 6.45, flight: 5.4 },
  w27370202: { number: 60, edge: 1, door: 6.55, flight: 5.49 },
  w100355808: { number: 61, edge: 1, door: 8.43, flight: 7.37 },
}
export const wingId = 'w100357131',
  manorId = 'w104112880'
/** The railings stand this far from the wall. */
export const reach = 1.95
/** Half the opening in the railings at the steps. */
export const gap = 0.52
/** Height of the ground floor above the pavement. */
export const floor = 1.32

const sites = new Map<string, Vec2[]>()
for (const { id, points } of region.buildings)
  if (id in fronts || id === wingId || id === manorId) sites.set(id, points)
export const corners = (id: string) => sites.get(id)!

export type Line = { at: Frame; w: number; a: Vec2; b: Vec2 }
/** A wall of one outline. U runs from its left end, V out into the street. */
export function wallOf(id: string, edge: number): Line {
  const p = corners(id),
    a = p[edge],
    b = p[(edge + 1) % p.length],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = frameOf(a, b)
  return { at: (u, v) => mid(u - w / 2, v), w, a, b }
}
export const frontOf = (id: string) => wallOf(id, fronts[id].edge)

/** No. 49 has a wing in the angle behind its west end. The railings enclose both. */
export const corner = { right: 15.5, back: -3.6 }
/** Lengths of the railings on either side of the steps. */
export function railings(id: string): [number, number][] {
  const { w } = frontOf(id),
    { flight, number } = fronts[id]
  return [
    [0, flight - gap],
    [flight + gap, number === 49 ? corner.right : w],
  ]
}

/** Iron gates of about 1830 across the lane between Nos 49 and 50, standing open. */
export const laneGate = { back: 0.55, pier: 0.46, high: 2.62, leaf: 1.5, tall: 2.35 }
/** Low wall round the corner of No. 47 and along Manor Street, from the pier at the corner. */
export const gardenWall = { pier: 7.55, out: 2.62, high: 0.72, thick: 0.26 }
export function gardenLine(): Vec2[] {
  const front = frontOf('w100355797'),
    side = wallOf('w100355797', 2),
    manor = wallOf(manorId, 2)
  const { out, pier } = gardenWall
  return [
    front.at(pier, reach),
    front.at(front.w + out - 0.9, reach),
    side.at(-reach + 0.9, out),
    side.at(side.w, out),
    manor.at(manor.w, out),
    manor.at(manor.w, 0.1),
  ]
}
/** Square bay at the north end of the house on Manor Street, and the steps beside it. */
export const bay = { w: 2.05, out: 2.3, door: 6.02, step: 7.7 }

function terrace(): Solid[] {
  return Object.keys(fronts).flatMap((id) => {
    const { at, w } = frontOf(id),
      { flight, number } = fronts[id],
      d = reach + 0.12
    const box = (part: string, l: number, r: number, h: number, back = 0) =>
      r - l < 0.2 ? [] : [solidBox(`${number}-${part}`, at, (l + r) / 2, (d + back) / 2, r - l, d - back, h)]
    return [
      ...box('left', 0, flight - gap, 1.3),
      ...box('steps', flight - gap, flight + gap, floor),
      ...box('right', flight + gap, w, 1.3),
      ...(number === 49 ? box('corner', w, corner.right, 1.4, corner.back) : []),
    ]
  })
}
function lane(): Solid[] {
  const east = frontOf('w100355798'),
    west = frontOf('w100357135'),
    { back, pier, high, leaf, tall } = laneGate
  const yaw = Math.atan2(west.a[1] - west.b[1], west.b[0] - west.a[0])
  return [
    solidPost('lane-pier-east', east.at(east.w + pier / 2, -back), pier, high, yaw),
    solidPost('lane-pier-west', west.at(-pier / 2, -back), pier, high, yaw),
    solidBox('lane-leaf-east', east.at, east.w + pier - 0.05, -back - 0.3 - leaf / 2, 0.1, leaf, tall),
    solidBox('lane-leaf-west', west.at, 0.05 - pier, -back - 0.3 - leaf / 2, 0.1, leaf, tall),
  ]
}
function manor(): Solid[] {
  const { at } = wallOf(manorId, 2)
  return [
    ...solidLine('manor-wall', gardenLine(), gardenWall.thick, gardenWall.high),
    solidBox('manor-bay', at, bay.w / 2, bay.out / 2, bay.w, bay.out, 4.3),
    solidBox('manor-steps', at, (bay.door - 0.55 + bay.step) / 2, 0.55, bay.step - bay.door + 0.55, 1.1, 1.2),
  ]
}
export const radegundSolids: Solid[] = [...terrace(), ...lane(), ...manor()].map((s) => ({
  ...s,
  id: 'radegund-' + s.id,
}))
