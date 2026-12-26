import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { solidLine, solidQuad, type Solid } from './solidSpans'

// Places of the four middle blocks and the three hipped end houses of St Matthew's
// Gardens, with the bays, piers and railings a walker has to go round. This file
// holds no drawing code, because the route planner loads it.
//
// U runs along the front from the left end, seen from outside. V runs into the
// building, so whatever stands in front of the wall has a negative V.

export type Villa = {
  id: string
  /** Left and right end of the front on the map, and the depth of the outline. */
  a: Vec2
  b: Vec2
  d: number
  /** The free end of an end house is on the left. */
  turned?: boolean
  /** Low part of the outline behind: its two sides, seen from behind, and how far it stands out. */
  step?: [from: number, to: number, out: number]
}
export const villas: Record<string, Villa> = {
  // Middle of the northern and of the southern side of the lawn.
  w884149355: { id: 'w884149355', a: [1654.8, -344.7], b: [1670, -349.9], d: 9.95, step: [5.15, 10.97, 3.45] },
  w884149338: { id: 'w884149338', a: [1695.9, -275], b: [1680.6, -269.7], d: 9.05, step: [5.2, 11.2, 3.8] },
  // South side of the square and north side.
  w884149375: { id: 'w884149375', a: [1712.5, -225.4], b: [1697.2, -220.1], d: 9.5 },
  w884149417: { id: 'w884149417', a: [1639.5, -386.9], b: [1654.1, -394], d: 9.5, step: [5.7, 10.5, 6] },
  // East side.
  w884149395: { id: 'w884149395', a: [1710.6, -329.5], b: [1714.9, -317], d: 9.1 },
  // 27, 85 and 155.
  w884149431: { id: 'w884149431', a: [1616.7, -355.1], b: [1615.1, -359.8], d: 7.3 },
  w884149396: { id: 'w884149396', a: [1689.4, -396.2], b: [1691, -391.5], d: 7.3, turned: true },
  w884149381: { id: 'w884149381', a: [1737.8, -256.1], b: [1739.8, -250.4], d: 7.4 },
}
export const wide = ({ a, b }: Villa) => Math.hypot(b[0] - a[0], b[1] - a[1])
/** Turn of the front for `kit.at`. */
export const turnOf = ({ a, b }: Villa) => Math.atan2(a[1] - b[1], b[0] - a[0])
/** Map position of a plan point. */
export function onMap(villa: Villa, [u, v]: Vec2): Vec2 {
  const { a, b } = villa,
    w = wide(villa)
  const [x, z] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  // The way into the plot is to the left of the way along the front.
  return [a[0] + x * u + z * v, a[1] + z * u - x * v]
}
/** Plan point of a map position. */
export function onPlan(villa: Villa, [x, z]: Vec2): Vec2 {
  const { a, b } = villa,
    w = wide(villa)
  const [s, t] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [(x - a[0]) * s + (z - a[1]) * t, (x - a[0]) * t - (z - a[1]) * s]
}

/** A bay with splayed sides: middle, half its width at the wall, the width of its front and its depth. */
export type Canted = { at: number; half: number; front: number; out: number; from?: number }
/** Corners of a bay from left to right. A margin moves all three sides outwards. */
export function splay({ at, half, front, out, from = 0 }: Canted, margin = 0): Vec2[] {
  const run = half - front / 2,
    long = Math.hypot(run, out)
  const [x, y] = [out / long, run / long]
  // Where the moved sides meet the moved front, and the line of the wall.
  const f = front / 2 + (margin * (1 - y)) / x,
    h = half + margin / x
  return [
    [at - h, from],
    [at - f, from - out - margin],
    [at + f, from - out - margin],
    [at + h, from],
  ]
}

/** Blocks on the lawn: outer parts of the front, the wall set back between them, and three bays. */
export const lawn = {
  end: 4.4,
  back: 0.35,
  bay: { at: 2.2, half: 1.36, front: 1.34, out: 0.78 },
  middle: { half: 1.52, front: 1.36, out: 0.85 },
  /** Open recess before the doors, under the oriel. */
  porch: { half: 1.18, deep: 1 },
  /** Brick walls beside the entrance. */
  pier: { at: 1.22, out: 1.05 },
  /** Distance of the railings from the wall, and half the way in between the hedges. */
  rail: 1.75,
  gate: 1.45,
}
/** Blocks at the street: three splayed bays, the middle one over the entrance. */
export const street = {
  bay: { at: 2.45, half: 1.7, front: 1.4, out: 1 },
  middle: { half: 1.55, front: 1.3, out: 0.9 },
  /** Open recess before the door, under the middle bay. */
  porch: { half: 1.15, deep: 1.1 },
  /** Distance of the railings from the wall, and half the way in. */
  rail: { w884149375: 1.75, w884149417: 1.45 } as Record<string, number>,
  gate: 1.15,
  /** Projection in the middle of the court side: half its width, how far it stands out and its walls. */
  rear: {
    half: 2.85,
    out: { w884149375: 2.1, w884149417: 1 } as Record<string, number>,
    high: { w884149375: 10.5, w884149417: 5.3 } as Record<string, number>,
  },
}
/** Block with two gables: width of each, the wall between them, the porch in front of it and the projection behind. */
export const gabled = { w: 5.4, back: 0.45, porch: { half: 1.42, out: 0.6 }, rear: { half: 2.5, out: 0.9 } }
/** End houses: bay beside the row and the porch at the free end. */
export const endBay = (w: number): Canted =>
  w > 5.5 ? { at: 1.95, half: 1.5, front: 1.25, out: 0.9 } : { at: 1.68, half: 1.32, front: 1.1, out: 0.75 }

/** Porch of an end house: from the bay to the pier at the free end. */
export function endPorch(w: number) {
  const bay = endBay(w)
  const pier = w > 5.5 ? 0.5 : 0.42
  return { from: bay.at + bay.half + 0.02, to: w - pier, pier, deep: 1 }
}

/** Low sheds with a louvred front in the two courts: distance of their near ends from the middle, length and depth. */
export const shed = { near: 3.95, long: 4.3, deep: 1.25, gap: 0.55 }

export const railHigh = 0.98
/** Railings in plan points. */
export function rails(villa: Villa): Vec2[][] {
  const w = wide(villa),
    mid = w / 2,
    { id, d, step } = villa
  if (id === 'w884149355' || id === 'w884149338') {
    const v = -lawn.rail,
      { gate } = lawn
    const { at, out } = lawn.pier,
      pier = lawn.back - out - 0.2
    const [from, to, deep] = step!
    const line = d + deep - 0.2
    return [
      [
        [0.06, -0.04],
        [0.06, v],
        [mid - gate, v],
        [mid - gate, pier],
        [mid - at - 0.24, pier],
      ],
      [
        [mid + at + 0.24, pier],
        [mid + gate, pier],
        [mid + gate, v],
        [w - 0.06, v],
        [w - 0.06, -0.04],
      ],
      // Beside the entrance block in the court. The step is measured from behind.
      [
        [w - from, line],
        [w - 0.1, line],
      ],
      [
        [0.1, line],
        [w - to, line],
      ],
    ]
  }
  const v = -street.rail[id],
    { gate } = street
  if (street.rail[id])
    return [
      [
        [0.05, -0.04],
        [0.05, v],
        [mid - gate - 0.4, v],
      ],
      [
        [mid + gate + 0.4, v],
        [w - 0.05, v],
        [w - 0.05, -0.04],
      ],
    ]
  return []
}
/** Boxes that stand outside the outlines: brick piers, sheds, the walls of a porch and projections behind. */
export function blocks(villa: Villa): { from: Vec2; to: Vec2; high: number }[] {
  const w = wide(villa),
    mid = w / 2,
    { id, d, step } = villa
  if (id === 'w884149355' || id === 'w884149338') {
    const { at, out } = lawn.pier,
      v = d + step![2] + shed.gap
    // The low block stands a little to one side of the middle.
    const m = w - (step![0] + step![1]) / 2
    return [-1, 1].flatMap((s) => [
      { from: [mid + s * at - 0.24, lawn.back - out - 0.35], to: [mid + s * at + 0.24, lawn.back], high: 1.4 },
      {
        from: [Math.min(m + s * shed.near, m + s * (shed.near + shed.long)), v],
        to: [Math.max(m + s * shed.near, m + s * (shed.near + shed.long)), v + shed.deep],
        high: 1.5,
      },
    ])
  }
  if (street.rail[id]) {
    const v = -street.rail[id]
    const piers = [-1, 1].map((s): { from: Vec2; to: Vec2; high: number } => ({
      from: [mid + s * (street.gate + 0.2) - 0.24, v - 0.24],
      to: [mid + s * (street.gate + 0.2) + 0.24, v + 0.24],
      high: 1.4,
    }))
    const { half, out, high } = street.rear
    piers.push({ from: [mid - half, d], to: [mid + half, d + out[id]], high: high[id] })
    if (step) piers.push({ from: [w - step[1], d], to: [w - step[0], d + step[2]], high: 3.5 })
    return piers
  }
  if (id === 'w884149395') {
    const {
      porch: { half, out },
      rear,
    } = gabled
    return [
      ...[-1, 1].map((s): { from: Vec2; to: Vec2; high: number } => ({
        from: [mid + s * (half - 0.15) - 0.15, -out],
        to: [mid + s * (half - 0.15) + 0.15, 0],
        high: 3,
      })),
      { from: [mid - rear.half, d], to: [mid + rear.half, d + rear.out], high: 7 },
    ]
  }
  return []
}
/** Bays which reach the ground. */
export function bays(villa: Villa): Canted[] {
  const w = wide(villa),
    { id } = villa
  const pair = (bay: Canted) => [bay, { ...bay, at: w - bay.at }]
  if (id === 'w884149355' || id === 'w884149338') return pair(lawn.bay)
  if (street.rail[id]) return pair(street.bay)
  if (id === 'w884149395') return []
  const bay = endBay(w)
  return [villa.turned ? { ...bay, at: w - bay.at } : bay]
}

type Four = [Vec2, Vec2, Vec2, Vec2]
export const matthewsVillaEdges: Solid[] = Object.values(villas).flatMap((villa) => {
  const map = (p: Vec2) => onMap(villa, p)
  return [
    ...bays(villa).map((bay, i) => solidQuad(`${villa.id}-bay-${i}`, splay(bay).map(map) as Four, 7)),
    ...blocks(villa).map(({ from: [u, v], to: [s, t], high }, i) =>
      solidQuad(
        `${villa.id}-block-${i}`,
        [
          [u, v],
          [s, v],
          [s, t],
          [u, t],
        ].map((p) => map(p as Vec2)) as Four,
        high
      )
    ),
    ...rails(villa).flatMap((line, i) => solidLine(`${villa.id}-rail-${i}`, line.map(map), 0.06, railHigh)),
  ]
})

/** Front of a block or house at the ground, from its left end. The map closes the open porches. */
function frontLine(villa: Villa): Vec2[] | undefined {
  const w = wide(villa),
    mid = w / 2,
    { id } = villa
  const recess = (from: number, to: number, v: number, deep: number): Vec2[] => [
    [from, v],
    [from, v + deep],
    [to, v + deep],
    [to, v],
  ]
  const ends = (line: Vec2[]): Vec2[] => [[0, 0], ...line, [w, 0]]
  if (id === 'w884149355' || id === 'w884149338') {
    const { end, back, porch } = lawn
    return ends([
      [end, 0],
      [end, back],
      ...recess(mid - porch.half, mid + porch.half, back, porch.deep),
      [w - end, back],
      [w - end, 0],
    ])
  }
  if (street.rail[id]) return ends(recess(mid - street.porch.half, mid + street.porch.half, 0, street.porch.deep))
  if (id === 'w884149395') return
  const { from, to, deep } = endPorch(w)
  return ends(villa.turned ? recess(w - to, w - from, 0, deep) : recess(from, to, 0, deep))
}
/** Walking outlines. A resurvey of the map falls back to its own outline. */
export const matthewsVillaRings = new Map<string, Vec2[]>()
for (const villa of Object.values(villas)) {
  const line = frontLine(villa)
  const ring = region.buildings.find((f) => f.id === villa.id)?.points ?? []
  const start = ring.findIndex(([x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return x === villa.a[0] && z === villa.a[1] && u === villa.b[0] && v === villa.b[1]
  })
  if (!line || start < 0) continue
  const rest = [...ring.slice(start), ...ring.slice(0, start)].slice(2)
  matthewsVillaRings.set(villa.id, [...line.map((p) => onMap(villa, p)), ...rest])
}
