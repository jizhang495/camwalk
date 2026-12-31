import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, guards, parked, plot, thicketEnds, type Yard } from '../../yardPlan'

// Front edge of each run, looking in from the street. The nine houses
// turn twice at the junction. Keep the raised beds and gate openings
// well behind the kerbs of both roads and the shared drive w1576146005.
const east = frameAt([1467.2, -1589.6], Math.atan2(2.5, 4.4))
const west = frameAt([1425.3, -1594.2], -Math.atan2(2.9, 4))
const rear = frameAt([1447.6, -1627.1], -Math.atan2(5, -3.5))
export const projection = 0.676,
  half = 1.412,
  bayAt = 1.872,
  bayOut = 0.472
const paving: NonNullable<Yard['paving']> = []
const edges: NonNullable<Yard['edges']> = []
const solids: NonNullable<PlacePlan['solids']> = []
function strip(at: Frame, x: number, w: number, start: number, end: number, finish: string) {
  paving.push({
    ring: [at(x - w / 2, start), at(x + w / 2, start), at(x + w / 2, end), at(x - w / 2, end)],
    finish,
    y: -0.018,
  })
}
function box(name: string, at: Frame, x: number, w: number, depth: number, height: number) {
  const [a, b] = at(0, 0),
    [c, d] = at(1, 0)
  solids.push([name, plot(at(x, depth / 2), Math.atan2(b - d, c - a), w, depth), height])
}

export const gates: Vec2[][] = []
// Only the two cheeks are solid outside each surveyed footprint.
// The tiled threshold between them runs all the way to the closed door.
function fronts(at: Frame, starts: number[], length: number, h: number, prefix: string) {
  const gated = at === east,
    gap = gated ? 1.002 : 0.679
  let left = starts[0] - 0.431
  for (const [i, start] of starts.entries()) {
    const x = start + bayAt
    for (const side of [-1, 1])
      box(prefix + i + '-' + side, at, x + (side * (half + 0.741)) / 2, half - 0.741, projection, 7.862)
    strip(at, x, 1.116, 0.477, length + 1.973, 'flags:#c4b79e')
    edges.push({
      kind: 'leaves',
      sprays: gated ? 1.41 : 0.887,
      line: [at(left, length), at(x - gap, length)],
      depth: 0.696,
      height: h,
      tint: '#657939',
    })
    left = x + gap
    if (gated) gates.push([at(x + 0.644, length - 1.158), at(x + 0.644, length + 0.055)])
  }
  edges.push({
    kind: 'leaves',
    sprays: gated ? 1.41 : 0.887,
    line: [at(left, length), at(starts[starts.length - 1] + 5.181, length)],
    depth: 0.696,
    height: h,
    tint: '#5c7531',
  })
}
fronts(east, [-10.034, -5.061, 0], 8.215, 2.558, 'scotland')
fronts(west, [-4.948, 0, 4.94, 9.88, 14.82], 7.314, 1.037, 'union')

const south = frameAt([1441.7, -1582.6], -Math.atan2(0.4, 6))
box('paired-gables', south, 3.006, 6.012, 0.386, 7.862)
// Open iron rail over grass around the bend. Leave a separate entrance
// in the splay opposite No. 3. The hedge follows the straight sections.
export const railings: Vec2[][] = [
  [west(20.001, 7.314), [1449.49, -1571.39], [1455.83, -1572.52]],
  [[1457.25, -1572.96], east(-10.465, 8.215)],
]
edges.push({
  kind: 'wall',
  line: [east(6.774, 7.83), east(10.683, 7.83)],
  height: 1.772,
  depth: 0.284,
  tint: 'stock:#d0bea4',
})
edges.push({
  kind: 'leaves',
  line: [east(6.331, 6.829), east(9.342, 6.854)],
  height: 2.456,
  depth: 1.143,
  tint: '#55823c',
  sprays: 1.725,
})
strip(frameAt([1454, -1582.1], 0.273), 0, 1.061, -0.189, 11.174, 'flags:#bcad92')

// Door and parking strips alternate in the private drive. The outer
// brick pier is clear of w879060153. No gate across the access lane.
for (const [i, start] of [-12.65, -6.185, 0].entries()) {
  const w = [6.465, 6.185, 6.103][i]
  const hand = i === 1 ? -1 : 1
  const x = start + w / 2
  box('bay-' + i, rear, x - hand * 1.352, w - 2.704, bayOut, 5.485)
  strip(rear, x - hand * 1.352, w - 2.704, 0.428, 7.317, 'herringbone:#a48777')
  strip(rear, x + hand * (w / 2 - 1.352), 2.704, 0.013, 7.317, 'flags:#c4b798')
}
edges.push({
  kind: 'wall',
  line: [rear(6.09, 0.172), rear(7.421, 0.172)],
  height: 1.832,
  depth: 0.294,
  tint: 'stock:#dfd2b8',
})
export const grounds: Yard = {
  paving,
  edges,
  shrubs: [
    [...rear(3.351, 1.364), 1.475, '#71892e'],
    [...rear(3.323, 2.181), 0.645, '#839635'],
    ...[-6.221, -0.013].flatMap((u) =>
      [1.811, 2.588, 3.425, 4.233, 5.061].map((v, i): [number, number, number, string] => [
        ...rear(u, v),
        0.879 + i * 0.01,
        '#6f903e',
      ])
    ),
  ],
  bins: [[...east(6.095, 7.934), Math.atan2(2.5, 4.4), '#28578b']],
  // A short car in the drive of No. 14. Keep clear of the adjacent
  // arch and leave the front of the drive open to the shared lane.
  cars: [parked(rear(-1.564, 2.995), rear(-1.564, 3.995), 0, 0.864)],
}
const guardsAtDoors = guards(grounds)
export default {
  bounds: [1416, -1642, 1481, -1571],
  homes: [
    'w879060150',
    'w879060151',
    'w879060152',
    'w131664709',
    'w131664708',
    'w879060149',
    'w879060148',
    'w879060147',
    'w879060146',
    'w879060155',
    'w879060156',
    'w131664706',
  ],
  walls: [
    ...guardsAtDoors.walls,
    ...[...railings, ...gates].map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'rail-' + i,
      line,
      0.077,
      i < 2 ? 1.134 : 0.91,
    ]),
  ],
  solids: [...solids, ...guardsAtDoors.solids, ...bushes(grounds), ...thicketEnds(grounds)],
  trees: [
    [...rear(-0.045, 3.262), 6.044, 4.167],
    [...rear(-6.364, 3.223), 5.47, 3.595],
  ],
} satisfies PlacePlan
