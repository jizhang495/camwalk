import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { guards, post, type Yard } from '../../yardPlan'

// Grafton Street from City Road to Adam and Eve Street. Its fronts stand straight on the pavement, 1.8 to 5.2 m
// from the mapped line, so the road has its own kerbs. Jubilee Hall stands farther forward than 2 to 10.
//
// Seen: https://www.geograph.org.uk/photo/6455909 (27 April 2020) from the east end: a row of cars on the south
// side, white bay marks, a telegraph pole on the north side and brown bricks on the road at the end.
// Estimates: kerbs to about 0.3 m, single cars, the wall of the garden behind 15 City Road and the length of the bricks.
export const street = 'w3986837'
export const line: Vec2[] = [
  [919.1, -169.9],
  [1047.4, -113.3],
]
export const on = wayFrame(line)
const at = (s: number, r: number) => on(s, r).at

type Side = -1 | 1
export const kerbs: Record<Side, Edge> = {
  [-1]: [
    [0, 0.72, 1.76],
    [3.2, 0.72, 1.8],
    [11, 0.86, 1.98],
    [22.6, 1.62, 2.8],
    [66.2, 2, 3.26],
    [67, 0.82, 1.9],
    [136.2, 1.12, 2.22],
    [140.2, 1.4, 2.6],
  ],
  1: [
    [0, 3.86, 5.24],
    [66, 3.02, 4.36],
    [100, 2.68, 3.88],
    [131.4, 2.3, 3.42],
    [140.2, 2.3, 3.42],
  ],
}
export const mouths: Record<Side, Vec2[]> = {
  [-1]: [
    [0, 2.4],
    [137, 140.2],
  ],
  1: [
    [0, 2.4],
    [137, 140.2],
  ],
}
export const yellow: [side: Side, from: number, to: number][] = [
  [-1, 3, 136],
  [1, 3, 11.4],
  [1, 101.6, 128],
]
export const bays: [side: Side, from: number, to: number][] = [[1, 12.4, 100.6]]
/** Bricks on the road at the east end, up to the line of the kerb in Adam and Eve Street, with a row of setts at both ends. */
export const table: Vec2[][] = [
  [at(127.6, -1.06), at(136.75, -1.14), at(136.05, 2.25), at(127.6, 2.3)],
  [at(127.2, -1.06), at(127.6, -1.06), at(127.6, 2.3), at(127.2, 2.3)],
  [at(136.75, -1.14), at(137.15, -1.16), at(136.45, 2.25), at(136.05, 2.25)],
]
export const poles: Vec2[] = [at(65.4, -3.12), at(23.1, -2.735)]
export const yard: Yard = {
  edges: [
    { kind: 'wall', line: [at(13.9, -2.2), at(22.9, -2.98)], height: 1.9, tint: 'gault:#a08b65', coping: 'gault:#7f7055' },
  ],
}

export default {
  bounds: [916, -172, 1049, -109],
  ways: [street],
  kerbs: { [street]: kerbs },
  walls: guards(yard).walls,
  solids: poles.map((p, i): [string, ReturnType<typeof post>, number] => ['pole-' + i, post(p, 0.2), 8]),
} satisfies PlacePlan
