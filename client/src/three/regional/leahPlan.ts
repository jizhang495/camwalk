import type { Vec2 } from '../../geo'
import { frontOf } from './catharinePlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Walls of the town houses in Cavendish Place, of 1 and 2 Leah Manning Close and of
// 1A Wetenhall Road, where they leave their outlines on the map. U runs along one front
// from its left end, seen from outside, and v into the plot, in metres. The painters in
// blocks/ use the same figures. This file holds no drawing code, because the route
// planner loads it.

/** 2 to 16 Cavendish Place, from no. 16 at the south end. The last two homes stand back. */
export const westRow = {
  id: 'w133496579',
  edge: 0,
  step: 4.07,
  count: 8,
  back: [0, 0, 0, 0, 0, 0, 1.1, 1.1],
  /** Depth of a home with its garden room, and the end of the yards. */
  deep: 10.9,
  yard: 18.4,
  /** Two-storey wing of no. 16, and the gabled room behind it. */
  wing: { wide: 2.7, set: 0.3, deep: 6.4 },
  room: { from: 6.7, to: 10.9, near: -3.3, far: -3.7 },
  /** Kerb of the road before the south and the north end. */
  kerb: [7.35, 7.1] as Vec2,
  /** Brick wall and gate beside the forecourt of no. 16. */
  wall: [
    [-4.45, 0.55],
    [-4.45, -7.2],
  ] as Vec2[],
  gate: [
    [-4.45, 0.5],
    [-2.7, 0.5],
  ] as Vec2[],
  /** Lamp at the kerb, the tree before no. 10 and the car before no. 8. */
  lamp: [4.2, -7] as Vec2,
  tree: { at: [8.14, -5.1] as Vec2, girth: 0.09 },
  car: { u: 4 * 4.07 + 2.75, v: -3.7 },
}

/** 1 to 17 Cavendish Place. The row stands at the back of its outline. */
export const northRow = {
  id: 'w133496585',
  edge: 3,
  front: 3.7,
  back: 8.7,
  /** Ends of the seven tall homes, and of the row. */
  from: 5.7,
  to: 35.4,
  end: 41.33,
  /** The ends stand this much behind the tall homes. */
  set: 0.3,
  /** Back of its kerb at both ends. */
  kerb: [-2, -1.75] as Vec2,
  car: { u: 5.7 + 3 * 4.243 + 2.85, v: 0.35 },
}

/**
 * 1 and 2 Leah Manning Close. U runs from the corner of Clara Rackham Street along the
 * close, and v to the party wall. The map draws both two metres shorter than the plans.
 */
export const corners = {
  one: {
    id: 'w860620826',
    edge: 2,
    /** The corner is at the right end of the front, seen from the close. */
    right: false,
    deep: 9.75,
    party: [4.9, 4.81] as Vec2,
    /** Garden wall along the close, which starts with a gate, and the boards of the party line. */
    garden: [
      [9.75, 0.12],
      [12.65, -0.8],
    ] as Vec2[],
    fence: [
      [9.75, 4.75],
      [15.5, 4.75],
    ] as Vec2[],
    /** Corners of the lawn from the house to its foot. */
    lawn: [
      [9.75, 0.2],
      [12.65, -0.7],
      [15.5, -0.7],
      [15.5, 4.7],
      [9.75, 4.7],
    ] as Vec2[],
    shed: undefined as { u: Vec2; v: Vec2 } | undefined,
  },
  two: {
    id: 'w1168196176',
    edge: 0,
    right: true,
    deep: 8.9,
    party: [4.275, 4.585] as Vec2,
    garden: [
      [8.9, 0.12],
      [17.95, 0.45],
      [18.15, 3.35],
    ] as Vec2[],
    fence: [
      [8.9, 4.53],
      [15.95, 4.65],
      [18.2, 3.5],
    ] as Vec2[],
    lawn: [
      [8.9, 0.2],
      [17.9, 0.5],
      [18.1, 3.35],
      [15.95, 4.6],
      [8.9, 4.5],
    ] as Vec2[],
    shed: { u: [12.6, 14.6], v: [0.5, 2] } as { u: Vec2; v: Vec2 } | undefined,
  },
}
export type Corner = (typeof corners)['one'] | (typeof corners)['two']
/** Width of the gate beside the house, and heights of the garden wall and the boards. */
export const cornerGate = 0.95,
  cornerWall = 1.8

/** 1A Wetenhall Road with the garage of no. 3 on its right. */
export const workshop = {
  id: 'w133497714',
  edge: 5,
  /** Right end of the workshop, left end of its back part, and the right end of the garage. */
  wide: 7.06,
  left: 2.04,
  end: 9.46,
  /** Back of the street range on the left, and of the whole. */
  step: 4.6,
  deep: 10,
  /** Front of the garage behind the pavement. */
  apron: 1.2,
  gate: [
    [9.46, 1.45],
    [10.62, 1.45],
  ] as Vec2[],
}

type Frame = (u: number, v: number) => Vec2
/** Frame of a corner house, from its corner. */
export function cornerFrame({ id, edge, right }: Corner): Frame | undefined {
  const at = frontOf(id, edge)
  if (!at) return
  return right ? (u, v) => at(cornerWide - u, v) : at
}
/** Length of the mapped front of no. 2. */
const cornerWide = 6.92

const rings: [string, Vec2[]][] = [],
  solids: Solid[] = []
const mapped = (at: Frame, ring: Vec2[]) => ring.map(([u, v]) => at(u, v))
const block = (id: string, at: Frame, [a, b]: Vec2, [c, d]: Vec2, high: number) =>
  solidQuad(id, [at(a, c), at(b, c), at(b, d), at(a, d)], high)
{
  const { id, edge, step, count, back, deep, yard, wing, room, wall, gate, lamp, tree, car } = westRow,
    at = frontOf(id, edge)
  if (at) {
    const turn = 6 * step,
      end = count * step,
      set = back[count - 1]
    rings.push([
      id,
      mapped(at, [
        [-wing.wide, wing.set],
        [0, wing.set],
        [0, 0],
        [turn, 0],
        [turn, set],
        [end, set],
        [end, deep + set],
        [turn, deep + set],
        [turn, deep],
        [0, deep],
        [room.far, room.to],
        [room.near, room.from],
        [-wing.wide, room.from],
      ]),
    ])
    for (let i = 1; i <= count; i++)
      solids.push(
        ...solidLine(
          'cavendish-west-yard-' + i,
          mapped(at, [
            [i * step, deep + (i > 5 ? set : 0)],
            [i * step, yard],
          ]),
          0.12,
          1.75
        )
      )
    solids.push(
      ...solidLine(
        'cavendish-west-back',
        mapped(at, [
          [-4.4, yard],
          [end, yard],
        ]),
        0.12,
        1.75
      ),
      ...solidLine('cavendish-west-wall', mapped(at, wall), 0.24, 1.95),
      ...solidLine('cavendish-west-gate', mapped(at, gate), 0.1, 1.8),
      solidPost('cavendish-west-lamp', at(...lamp), 0.17, 3),
      solidPost('cavendish-west-tree', at(...tree.at), 2 * tree.girth, 3),
      block('cavendish-west-car', at, [car.u - 0.91, car.u + 0.91], [car.v - 2.2, car.v + 2.2], 1.46)
    )
  }
}
{
  const { id, edge, front, back, from, to, end, set, car } = northRow,
    at = frontOf(id, edge)
  if (at) {
    rings.push([
      id,
      mapped(at, [
        [0, front + set],
        [from, front + set],
        [from, front],
        [to, front],
        [to, front + set],
        [end, front + set],
        [end, back],
        [0, back],
      ]),
    ])
    solids.push(
      block('cavendish-north-car', at, [car.u - 0.91, car.u + 0.91], [car.v - 2.2, car.v + 2.2], 1.46)
    )
  }
}
for (const [name, plan] of Object.entries(corners)) {
  const at = cornerFrame(plan)
  if (!at) continue
  const { id, deep, party, garden, fence, shed } = plan
  rings.push([
    id,
    mapped(at, [
      [0, 0],
      [deep, 0],
      [deep, party[1]],
      [0, party[0]],
    ]),
  ])
  solids.push(
    ...solidLine(`leah-${name}-garden`, mapped(at, garden), 0.22, cornerWall),
    ...solidLine(`leah-${name}-fence`, mapped(at, fence), 0.1, cornerWall)
  )
  if (shed) solids.push(block(`leah-${name}-shed`, at, shed.u, shed.v, 2))
}
{
  const { id, edge, wide, left, end, step, deep, apron, gate } = workshop,
    at = frontOf(id, edge)
  if (at) {
    rings.push([
      id,
      mapped(at, [
        [0, 0],
        [wide, 0],
        [wide, apron],
        [end, apron],
        [end, deep],
        [left, deep],
        [left, step],
        [0, step],
      ]),
    ])
    solids.push(...solidLine('wetenhall-3-gate', mapped(at, gate), 0.1, 1.85))
  }
}
// 127 to 131 Cavendish Road end 2.4 m before the end of their outline, with a room behind the
// first and the third home. The kit draws them from streets/w43666135.ts.
{
  const id = 'w133494122',
    at = frontOf(id, 7)
  if (at)
    rings.push([
      id,
      mapped(at, [
        [0, 0],
        [14.2, 0],
        [14.2, 7.3],
        [12, 7.3],
        [12, 11.2],
        [9.5, 11.2],
        [9.5, 7.3],
        [4.7, 7.3],
        [4.7, 11.2],
        [1.9, 11.2],
        [1.9, 7.3],
        [0, 7.3],
      ]),
    ])
}
export const leahRings = rings
export const leahSolids = solids
