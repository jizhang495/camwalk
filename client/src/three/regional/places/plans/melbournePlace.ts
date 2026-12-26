import type { Vec2 } from '../../../../geo'
import {
  boards,
  bollards,
  collegeRails,
  gates,
  lamps,
  leaves,
  melbourneYard,
  piers,
  trees,
} from '../../melbourneGardens'
import type { PlacePlan } from '../../places'
import { guards, plot } from '../../yardPlan'

// Melbourne Place with its front gardens, and the gateway of the college drive. The figures
// and photographs are in melbourneGardens.ts.
const closed = guards(melbourneYard)
/** Sprays spread beyond the drawn greenery, away from the path and most of all at both ends. */
const spread = (line: Vec2[]): Vec2[] => {
  const [a, b] = [line[0], line.at(-1)!],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return line.map(([x, z], i) => {
    const along = i === 0 ? -0.6 : i === line.length - 1 ? 0.6 : 0
    return [x + u * along - 0.3 * v, z + v * along + 0.3 * u]
  })
}
const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
export default {
  bounds: [718, -121, 828, 33],
  ways: ['w147495419'],
  unraised: ['w147495419'],
  trees,
  walls: [
    ...closed.walls.map(([id, line, depth, high]): [string, Vec2[], number, number] =>
      id.startsWith('leaves') ? [id, spread(line), 1.7, high] : [id, line, depth, high]
    ),
    ...collegeRails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.14, 1.65]),
  ],
  solids: [
    ...closed.solids,
    // Only shrubs that reach above the knee stop a walker.
    ...melbourneYard.shrubs!.flatMap(([x, z, size], i): [string, ReturnType<typeof plot>, number][] =>
      size > 0.94 ? [['shrub-' + i, plot([x, z], 0, 0.8 * size, 0.8 * size), 0.95 * size]] : []
    ),
    ...leaves.map(({ from, to }, i): [string, ReturnType<typeof plot>, number] => [
      'leaf-' + i,
      plot(
        middle(from, to),
        Math.atan2(from[1] - to[1], to[0] - from[0]),
        Math.hypot(to[0] - from[0], to[1] - from[1]),
        0.08
      ),
      1.1,
    ]),
    ...piers.map(({ at, yaw, high, size }, i): [string, ReturnType<typeof plot>, number] => [
      'pier-' + i,
      plot(at, yaw, size, size),
      high,
    ]),
    ...gates.map(({ from, to }, i): [string, ReturnType<typeof plot>, number] => [
      'gate-' + i,
      plot(
        middle(from, to),
        Math.atan2(from[1] - to[1], to[0] - from[0]),
        Math.hypot(to[0] - from[0], to[1] - from[1]),
        0.12
      ),
      2.2,
    ]),
    ...lamps.map(({ at }, i): [string, ReturnType<typeof plot>, number] => [
      'lamp-' + i,
      plot(at, 0, 0.18, 0.18),
      5,
    ]),
    ...bollards.map((at, i): [string, ReturnType<typeof plot>, number] => [
      'bollard-' + i,
      plot(at, 0, 0.18, 0.18),
      1,
    ]),
    ['board', plot(boards[1].at, 0.52, 0.85, 0.12), 1.6],
  ],
} satisfies PlacePlan
