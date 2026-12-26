import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidLine, type Frame, type Solid } from './solidSpans'

// Dutch's Corner and 1 to 5 Holland Place, built in 2022: where the drawn walls stand.
// The map has the site right, but it cuts across the steps of the fronts and knows
// nothing of the courts of the small houses. The sizes come from the drawings and the
// pictures of the architect, https://cdcstudio.co.uk/projects/dutchs-corner.
// This file holds no drawing code, because the route planner loads it.

const outlines = new Map<string, Vec2[]>()
const outline = (id: string) => {
  if (!outlines.size)
    for (const b of region.buildings)
      if (b.id === dutch.id || (houses as readonly string[]).includes(b.id)) outlines.set(b.id, b.points)
  return outlines.get(id)
}
/** Frame on an edge of the outline: x to the right as seen from outside, z out of the wall. */
export function edgeFrame(a: Vec2, b: Vec2): Frame {
  return frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
}

/**
 * Dutch's Corner, 213 Mill Road. X runs along the straight back wall from Ross Street to
 * No. 215, Z from there to Mill Road. Four bays step forwards and back along the street.
 */
export const dutch = {
  id: 'w1093985822',
  /** Corners of the outline at the two ends of the back wall. */
  from: 7,
  to: 6,
  /** Party lines of the bays and the end walls. */
  x: [0.15, 5.4, 12.2, 14.9, 19.6, 25.4],
  /** Fronts of the four bays, and the wall between the second and the third. */
  front: [12, 15.2, 14, 11.9],
  recess: 12.7,
  /** Iron gate between the east gable and No. 215. */
  side: { z: 6.4, to: 26.1 },
  /** Brick screen of the car park along Ross Street, with a gate beside the house. */
  screen: { x: 0.28, gate: [-0.05, -1.75] as Vec2, wall: [-1.75, -5.8] as Vec2, high: 1.85 },
  /** Wall between the strip behind the house and the parked cars, open at a gate. */
  court: {
    z: -1.86,
    walls: [
      [0.4, 13.2],
      [14.3, 25.4],
    ] as Vec2[],
    high: 1.75,
  },
}
export const dutchFrame = () => {
  const p = outline(dutch.id)
  return p && p.length > 7 ? edgeFrame(p[dutch.from], p[dutch.to]) : undefined
}
const dutchRing = (): Vec2[] => {
  const [a, b, c, d, e, f] = dutch.x,
    [one, two, three, four] = dutch.front,
    { recess, side } = dutch
  return [
    [a, 0],
    [a, one],
    [b, one],
    [b, two],
    [c, two],
    [c, recess],
    [d, recess],
    [d, three],
    [e, three],
    [e, four],
    [f, four],
    [f, side.z],
    [side.to, side.z],
    [side.to, 0],
  ]
}

/** The five court houses from the south. Edge 2 of each is the front on the path. */
export const houses = ['w1093985823', 'w1093985824', 'w1093985825', 'w1093985826', 'w1093985827'] as const
/**
 * One house seen from the path. X runs from the party wall on its left, which it draws
 * itself, to the wall of the next house. D is the depth behind the front line.
 */
export const court = {
  edge: 2,
  party: 0.33,
  /** Low block with the narrow window. */
  block: { to: 3.35, front: 0.6, top: 2.9 },
  /** Wall with the front door. */
  door: { to: 5.75, front: 2.05, top: 3.3 },
  /** Glass wall behind the court. */
  glass: 4.2,
  /** Parapet round the light well of the lower floor, with a rail on its right. */
  well: { from: 4.35, to: 5.6, front: 0.6, high: 1.12 },
  gate: [5.65, 6.75] as Vec2,
  /** Wall of the court on the path. */
  wall: { from: 6.75, high: 1.72, thick: 0.22 },
}
export const courtFrame = (id: string) => {
  const p = outline(id)
  if (!p) return
  const [a, b, c, d] = [p[2], p[3], p[0], p[1]]
  const size = Math.hypot(b[0] - a[0], b[1] - a[1])
  return {
    at: edgeFrame(a, b),
    wide: size,
    deep: (Math.hypot(d[0] - a[0], d[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1])) / 2,
  }
}

const rings: [string, Vec2[]][] = [],
  solids: Solid[] = []
{
  const at = dutchFrame()
  if (at) {
    rings.push([dutch.id, dutchRing().map((p) => at(...p))])
    const { x, gate, wall, high } = dutch.screen,
      { z, walls, high: tall } = dutch.court
    solids.push(
      ...solidLine('dutch-screen', [at(x, wall[0]), at(x, wall[1])], 0.24, high),
      ...solidLine('dutch-gate', [at(x, gate[0]), at(x, gate[1])], 0.08, high),
      ...walls.flatMap(([a, b], i) => solidLine('dutch-court-' + i, [at(a, z), at(b, z)], 0.22, tall)),
      ...solidLine('dutch-court-gate', [at(walls[0][1], z), at(walls[1][0], z)], 0.08, tall)
    )
  }
}
for (const id of houses) {
  const frame = courtFrame(id)
  if (!frame) continue
  const { at, wide, deep } = frame,
    { party, block, door, glass, well, gate, wall } = court,
    end = id === houses[0] ? wide - party : wide
  const ring: Vec2[] = [
    [0, 0],
    [party, 0],
    [party, block.front],
    [block.to, block.front],
    [block.to, door.front],
    [door.to, door.front],
    [door.to, glass],
    [end, glass],
  ]
  if (end < wide) ring.push([end, 0], [wide, 0])
  ring.push([wide, deep], [0, deep])
  rings.push([id, ring.map(([x, d]) => at(x, -d))])
  const name = 'court-' + (houses.indexOf(id) + 1)
  solids.push(
    ...solidLine(
      name + '-well',
      [
        at(well.from + 0.1, -door.front),
        at(well.from + 0.1, -well.front - 0.1),
        at(well.to, -well.front - 0.1),
      ],
      0.2,
      well.high
    ),
    ...solidLine(name + '-rail', [at(well.to, -well.front), at(well.to, -door.front)], 0.06, well.high),
    ...solidLine(name + '-gate', [at(gate[0], -0.12), at(gate[1], -0.12)], 0.08, 1.15),
    ...solidLine(
      name + '-wall',
      [at(wall.from, -wall.thick / 2), at(end, -wall.thick / 2)],
      wall.thick,
      wall.high
    )
  )
}
export const hollandRings = rings
export const hollandSolids: Solid[] = solids
