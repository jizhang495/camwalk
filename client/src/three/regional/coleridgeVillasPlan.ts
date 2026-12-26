import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { bayRing, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Ground plan of the ten buildings on Coleridge Road and in Ashbury Terrace that have a design
// of their own. U runs along one front from its left end, seen from outside, and v into the plot,
// in metres. The outlines on the map lie one to eight metres beside the roofs of the height
// survey of 2019, so the houses keep their mapped places and take only sizes from the survey.
// This file holds no drawing code, because the route planner loads it.

const outline = (id: string) => region.buildings.find((b) => b.id === id)?.points
export type Frame = (u: number, v: number) => Vec2
export function frameOf({ id, edge }: { id: string; edge: number }): Frame | undefined {
  const p = outline(id)
  if (!p || p.length <= edge) return
  const [a, b] = [p[edge], p[(edge + 1) % p.length]]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / size, (b[1] - a[1]) / size]
  return (u, v) => [a[0] + c * u + s * v, a[1] + s * u - c * v]
}
export type Bay = { x: number; half: number; front: number; out: number }

/**
 * Terrace opposite Lichfield Road. The survey of the streets counted six homes. The photographs
 * show two wide homes, mirrored about the middle stack, between two houses with gambrel gables.
 */
export const terrace = {
  id: 'w170443944',
  edge: 2,
  /** Front of the two homes in the middle, and the depth of the range. */
  wide: 17.2,
  deep: 7,
  /** Middle of each gable, half its width, and how far it stands forward. */
  gables: [-3.3, 20.5],
  half: 3.3,
  forward: 1.08,
  /** Low rooms beside the north gable. */
  store: { to: 25.5, v: [0.5, 4.5] as Vec2, high: 2.5 },
  /** Low rooms behind the party wall. */
  back: { u: [5.6, 11.6] as Vec2, to: 11.5, high: 2.6 },
  /** Window boxes under a flat hood, as distances from the middle. */
  bays: [-3.08, 3.08],
  bay: { half: 1.07, out: 0.5 },
  /** Front wall on the back of the pavement: brick with gaps for four paths. */
  line: -14.35,
  walls: [
    [-6.3, 3.1],
    [4.25, 13.3],
    [14.45, 24.2],
  ] as Vec2[],
  wallHigh: 0.72,
  hedges: [
    [-1.2, 2.9],
    [9.6, 13.1],
    [14.65, 17.4],
  ] as Vec2[],
  hedgeHigh: 1.75,
}

/** 109 and 111: narrow houses with a gambrel gable to the road. */
export type Gambrel = {
  id: string
  edge: number
  from: number
  to: number
  deep: number
  bay: Bay
  /** Low room at the side: from the front, to the back, and out from the wall. */
  side?: { v: Vec2; out: number }
}
export const twins: Record<'north' | 'south', Gambrel> = {
  north: {
    id: 'w170463208',
    edge: 2,
    from: -0.3,
    to: 6,
    deep: 13,
    bay: { x: 2.85, half: 1.2, front: 0.84, out: 0.45 },
  },
  south: {
    id: 'w170463196',
    edge: 2,
    from: 0,
    to: 6.45,
    deep: 13,
    bay: { x: 3.22, half: 1.2, front: 0.84, out: 0.45 },
    side: { v: [5, 9], out: 1.15 },
  },
}
/** Hedge and pickets of 111 on the back of the pavement. */
export const hedge111 = { line: -3.2, u: [-0.2, 4.9] as Vec2, high: 1.8, pickets: [-1.35, -0.3] as Vec2 }

/** 113 on the corner of Radegund Road. Its south part is missing on the map. */
export const corner = {
  id: 'w170463191',
  edge: 2,
  wide: 11.2,
  deep: 8.6,
  /** Glazed porch and bay under one tiled roof. */
  porch: { u: [0.4, 5.2] as Vec2, out: 0.95 },
  stack: { v: 3.9, half: 0.62, out: 0.45 },
  /** Low boards beside Coleridge Road and round the corner, tall ones along Radegund Road, on the map. */
  low: [
    [2010.55, 1205.9],
    [2008.15, 1218.4],
    [2009.3, 1221.6],
    [2012.6, 1222.95],
  ] as Vec2[],
  lowHigh: 1.1,
  tall: [
    [2012.6, 1222.95],
    [2027.3, 1226.1],
  ] as Vec2[],
  tallHigh: 1.8,
  beech: { at: [2010.9, 1218.7] as Vec2, girth: 0.22 },
}

/** Lavatories on the recreation ground. */
export const lavatories = {
  id: 'w170463282',
  edge: 0,
  wide: 10.46,
  deep: 7.65,
  /** Recess before the doors in the south gable. */
  entry: { v: [2.75, 4.9] as Vec2, deep: 0.9 },
}

/** 169. A low room under the long roof stands forward at the north end, then the gable. */
export const sweptHouse = {
  id: 'w170440502',
  edge: 2,
  wide: 9.8,
  low: 3.4,
  gable: { to: 6.75, front: 1.35 },
  front: 1.6,
  deep: 8.2,
  /** Low wall along the pavement, with a gap for the drive. */
  wall: { line: -11.5, u: [6.9, 9.7] as Vec2, high: 0.62 },
}

/** 187 on the corner of Lichfield Road, seen from there: the east end is on the left. */
export const lichfield = {
  id: 'w170441319',
  edge: 1,
  wide: 9.1,
  deep: 6.4,
  bay: { u: [0.15, 2.35] as Vec2, out: 0.9 },
  garage: { u: [4.9, 8.8] as Vec2, out: 3.3, high: 2.35 },
  /** Boards along the pavement of Lichfield Road. */
  fence: { line: -4.75, u: [-9.6, 9.3] as Vec2, high: 1.8 },
  end: { u: [9.3, 12.8] as Vec2, high: 1.15 },
  tree: { at: [-4, -1.6] as Vec2, girth: 0.1 },
}

/**
 * 203 and 205. Widths and depths come from the picture of 2017, measured by the fence posts, which
 * stand 1.93 m apart. The boxes of the upper floor stand in steps behind the fence.
 */
export const modern = {
  north: 'w326366990',
  south: 'w326366992',
  /** Third house of the row. No picture shows it, so it repeats 205. */
  last: 'w326366991',
  edge: 2,
  wide: 7.96,
  wideSouth: 8.4,
  deep: 8,
  /** Metal wing of 203 beside the drive, and the front of its boarded box. */
  black: [-0.6, 3] as Vec2,
  back: 5,
  /** Ground floor of both houses behind the yard. */
  low: { front: 2.4, high: 2.35 },
  /** Upper floor of 205: a gap, a set-back part and a box that stands forward. */
  mid: { u: [1.1, 4.7] as Vec2, front: 5.8 },
  box: 3,
  fence: { line: -3.3, from: 2.65, high: 1.85 },
  /** Shared gate on the boundary, standing open: its ends on the ground of 203 and of 205. */
  gate: [7.36, 0.43] as Vec2,
  /** Way in to the third house, beside the fence of 205. */
  lastGate: 1.5,
  carport: { u: [-13, -7.4] as Vec2, v: [-2.6, 2.8] as Vec2, store: -15.6, high: 2.25 },
  /** Three wheeled bins beside the open end of the garage. */
  bins: { u: [-6.85, -6.2, -5.55], v: 2.1 },
}

/** Ashbury Terrace, in the frame of its longest front to the drive. Blocks as u from, to and v from, to. */
export const ashbury = {
  id: 'w173057743',
  edge: 4,
  south: { u: [-12.85, -7.3] as Vec2, v: [4.15, 12.6] as Vec2 },
  link: { u: [-7.3, -5.2] as Vec2, v: [3.4, 11.6] as Vec2 },
  middle: { u: [-5.2, 4.6] as Vec2, v: [2.65, 12] as Vec2 },
  /** Gable of the middle house on the front. */
  gable: { u: [0, 4.6] as Vec2, v: 0 },
  low: { u: [4.6, 7.8] as Vec2, v: [1.2, 9] as Vec2 },
  north: { u: [7.8, 23.2] as Vec2, v: [0, 9] as Vec2 },
  lean: { u: [14.6, 23.2] as Vec2, v: -4.1 },
}

export const coleridgeVillaRings: [string, Vec2[]][] = []
export const coleridgeVillaSolids: Solid[] = []
const rings = coleridgeVillaRings,
  solids = coleridgeVillaSolids
const area = (ring: Vec2[]) =>
  ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
/** Keeps the turn of the mapped outline. */
function open(id: string, ring: Vec2[]) {
  rings.push([id, area(ring) * area(outline(id)!) < 0 ? ring.slice().reverse() : ring])
}
const box = (at: Frame, id: string, [u0, u1]: Vec2, [v0, v1]: Vec2, high: number) =>
  solidQuad(id, [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)], high)
const line = (at: Frame, id: string, [u0, u1]: Vec2, v: number, deep: number, high: number) =>
  solidLine(id, [at(u0, v), at(u1, v)], deep, high)

{
  const at = frameOf(terrace),
    { wide, deep, gables, half, forward: f, store, back, bays, bay, walls, hedges } = terrace
  if (at) {
    const [l, r] = [gables[0] - half, gables[1] + half]
    open(
      terrace.id,
      (
        [
          [l, -f],
          [0, -f],
          [0, 0],
          [wide, 0],
          [wide, -f],
          [r, -f],
          [r, store.v[0]],
          [store.to, store.v[0]],
          [store.to, store.v[1]],
          [r, store.v[1]],
          [r, deep],
          [back.u[1], deep],
          [back.u[1], back.to],
          [back.u[0], back.to],
          [back.u[0], deep],
          [l, deep],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
    solids.push(
      ...bays.map((x, i) => {
        const m = wide / 2 + x
        return box(at, 'coleridge-box-' + i, [m - bay.half, m + bay.half], [-bay.out, 0], 2.5)
      }),
      ...walls.flatMap((u, i) => line(at, 'coleridge-front-' + i, u, terrace.line, 0.24, terrace.wallHigh)),
      ...hedges.flatMap((u, i) =>
        line(at, 'coleridge-front-hedge-' + i, u, terrace.line + 0.5, 0.7, terrace.hedgeHigh)
      )
    )
  }
}
for (const [name, house] of Object.entries(twins)) {
  const at = frameOf(house)
  if (!at) continue
  const { from, to, deep, bay, side } = house
  open(
    house.id,
    (
      [
        [from, 0],
        [to, 0],
        ...(side
          ? [
              [to, side.v[0]],
              [to + side.out, side.v[0]],
              [to + side.out, side.v[1]],
              [to, side.v[1]],
            ]
          : []),
        [to, deep],
        [from, deep],
      ] as Vec2[]
    ).map((p) => at(...p))
  )
  solids.push(
    solidQuad(
      'coleridge-bay-' + name,
      bayRing(bay.x, bay).map((p) => at(...p)) as [Vec2, Vec2, Vec2, Vec2],
      5.2
    )
  )
  if (name === 'south')
    solids.push(
      ...line(at, 'coleridge-111-hedge', hedge111.u, hedge111.line, 0.75, hedge111.high),
      ...line(at, 'coleridge-111-pickets', hedge111.pickets, hedge111.line + 0.25, 0.1, 0.95)
    )
}
{
  const at = frameOf(corner)
  if (at) {
    const { wide, deep, porch, stack } = corner
    open(
      corner.id,
      (
        [
          [0, 0],
          [wide, 0],
          [wide, deep],
          [0, deep],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
    solids.push(
      box(at, 'coleridge-113-porch', porch.u, [-porch.out, 0], 3),
      box(at, 'coleridge-113-stack', [wide, wide + stack.out], [stack.v - stack.half, stack.v + stack.half], 6),
      ...solidLine('coleridge-113-low', corner.low, 0.12, corner.lowHigh),
      ...solidLine('coleridge-113-tall', corner.tall, 0.12, corner.tallHigh),
      solidPost('coleridge-113-beech', corner.beech.at, 0.55, 3)
    )
  }
}
{
  const at = frameOf(lavatories)
  if (at) {
    const { wide, deep, entry } = lavatories
    open(
      lavatories.id,
      (
        [
          [0, 0],
          [wide, 0],
          [wide, deep],
          [0, deep],
          [0, entry.v[1]],
          [entry.deep, entry.v[1]],
          [entry.deep, entry.v[0]],
          [0, entry.v[0]],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
  }
}
{
  const at = frameOf(sweptHouse)
  if (at) {
    const { wide, low, gable, front, deep, wall } = sweptHouse
    open(
      sweptHouse.id,
      (
        [
          [0, 0],
          [low, 0],
          [low, gable.front],
          [gable.to, gable.front],
          [gable.to, front],
          [wide, front],
          [wide, deep],
          [0, deep],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
    solids.push(...line(at, 'coleridge-169-wall', wall.u, wall.line, 0.24, wall.high))
  }
}
{
  const at = frameOf(lichfield)
  if (at) {
    const { bay, garage, fence, end, tree } = lichfield
    solids.push(
      box(at, 'coleridge-187-bay', bay.u, [-bay.out, 0], 5),
      box(at, 'coleridge-187-garage', garage.u, [-garage.out, 0], 3),
      ...line(at, 'coleridge-187-boards', fence.u, fence.line, 0.12, fence.high),
      ...line(at, 'coleridge-187-low', end.u, fence.line, 0.12, end.high),
      solidPost('coleridge-187-tree', at(...tree.at), 0.3, 3)
    )
  }
}
{
  const at = frameOf({ id: modern.north, edge: modern.edge }),
    next = frameOf({ id: modern.south, edge: modern.edge }),
    last = frameOf({ id: modern.last, edge: modern.edge })
  if (at && next && last) {
    const { wide, wideSouth, deep, black, low, fence, gate, carport, lastGate } = modern
    open(
      modern.north,
      (
        [
          [black[0], 0],
          [black[1], 0],
          [black[1], low.front],
          [wide, low.front],
          [wide, deep],
          [black[0], deep],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
    for (const [id, map] of [
      [modern.south, next],
      [modern.last, last],
    ] as const)
      open(
        id,
        (
          [
            [0, low.front],
            [wideSouth, low.front],
            [wideSouth, deep],
            [0, deep],
          ] as Vec2[]
        ).map((p) => map(...p))
      )
    const { u, v, store, high } = carport,
      { bins } = modern
    solids.push(
      ...solidLine(
        'coleridge-203-fence',
        [at(black[1], 0), at(fence.from, fence.line), at(gate[0], fence.line)],
        0.12,
        fence.high
      ),
      // The open leaf of the gate stands inside the yard.
      ...solidLine('coleridge-203-gate', [next(gate[1], fence.line), next(gate[1], fence.line + 1)], 0.08, 1.8),
      ...line(next, 'coleridge-205-fence', [gate[1], wideSouth], fence.line, 0.12, fence.high),
      ...solidLine('coleridge-205-end', [next(wideSouth, fence.line), next(wideSouth, 0)], 0.12, fence.high),
      ...line(last, 'coleridge-last-fence', [lastGate, wideSouth], fence.line, 0.12, fence.high),
      ...solidLine('coleridge-last-end', [last(wideSouth, fence.line), last(wideSouth, 0)], 0.12, fence.high),
      ...solidLine('coleridge-carport-back', [at(u[1], v[1]), at(u[0], v[1])], 0.14, high),
      ...solidLine('coleridge-carport-front', [at(u[1], v[0]), at(u[0], v[0])], 0.14, high),
      ...solidLine('coleridge-carport-end', [at(u[0], v[0]), at(u[0], v[1])], 0.14, high),
      box(at, 'coleridge-bins', [bins.u[0] - 0.29, bins.u[2] + 0.29], [bins.v - 0.35, bins.v + 0.33], 1.1),
      box(at, 'coleridge-carport-store', [store, u[0]], [v[0] + 0.4, v[1] - 1.2], 2.1)
    )
  }
}
{
  const at = frameOf(ashbury)
  if (at) {
    const { south: s, link, middle: m, gable, low, north: n, lean } = ashbury
    open(
      ashbury.id,
      (
        [
          [s.u[0], s.v[0]],
          [s.u[1], s.v[0]],
          [link.u[0], link.v[0]],
          [link.u[1], link.v[0]],
          [m.u[0], m.v[0]],
          [gable.u[0], m.v[0]],
          [gable.u[0], gable.v],
          [gable.u[1], gable.v],
          [low.u[0], low.v[0]],
          [low.u[1], low.v[0]],
          [n.u[0], n.v[0]],
          [lean.u[0], n.v[0]],
          [lean.u[0], lean.v],
          [lean.u[1], lean.v],
          [n.u[1], n.v[1]],
          [m.u[1], n.v[1]],
          [m.u[1], m.v[1]],
          [m.u[0], m.v[1]],
          [link.u[1], link.v[1]],
          [link.u[0], link.v[1]],
          [s.u[1], s.v[1]],
          [s.u[0], s.v[1]],
        ] as Vec2[]
      ).map((p) => at(...p))
    )
  }
}
