import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// St Mary the Virgin, Fen Ditton. Local x runs east along the south
// aisle, z out through the porch. The walls follow w211713408, set
// back beside Church Street to clear the walk to the north gate.
export const origin: Vec2 = [3516.6, -1951.3]
export const yaw = Math.atan2(5.1, 23.2)
export const at = frameAt(origin, yaw)
const map = (line: Vec2[]) => line.map(([x, z]) => at(x, z))
export const main = at(42.968, 28.806),
  east = at(44.214, 26.288),
  north = at(36.322, -20.16)
export const southSide = [
  ...map([
    [-11.107, 9.538],
    [25.231, 30.076],
    [33.509, 34.362],
    // The wall turns in before the gate. The grass shoulder beside the
    // memorial is visible from this corner in Geograph 7350777.
    [39.733, 29.23],
    [41.746, 28.274],
  ]),
  main,
]
export const street = [
  east,
  ...map([
    [44.403, 24.531],
    [41.607, 2.112],
    [40.063, -5.126],
    [39.11, -9.729],
  ]),
]
export const back = [north, at(27.469, -27.651), at(16.673, -28.79)]
// The northern iron gate swings back into the churchyard. The main
// opening is kept clear over the whole width of the path w211713396.
export const openGate = [north, at(35.801, -18.98)]
export const lantern = at(34.28, -20.865)
export const lamp = at(28.844, 32.53)
export const poles = [at(24.243, 29.968), at(42.638, 7.934)]
export const boards = [at(26.742, 31.459), at(29.632, 32.991)]
export const boardYaw = yaw - Math.atan2(4.286, 8.278)
// Return the eastern buttresses on the chancel walls so the walk past
// the east window stays open. The present path runs close to both angles.
export const chancel = [28.174, 32.462, 35.934]
export const aisle = [0.371, 4.705, 18.461, 23.267]

// The two chest tombs stand against the aisle in the REACH Ely
// photograph. Positions of the smaller stones are approximate. Keep
// the staggered line off both arms of the path, including w367700634.
export const chests = [at(19.607, 1.26), at(22.124, 1.291)]
export const stones: [at: Vec2, height: number][] = [
  [at(26.139, -2.109), 1.096],
  [at(28.031, -1.165), 0.743],
  [at(29.688, -2.524), 0.686],
  [at(31.924, -3.035), 0.941],
  [at(24.28, -1.472), 1.281],
  [at(24.841, 4.875), 0.541],
  [at(27.526, 3.036), 0.806],
  [at(29.315, 4.721), 0.653],
  [at(31.236, 4.884), 1.23],
  [at(28.54, 2.415), 0.883],
  [at(25.465, 6.21), 0.57],
  [at(28.97, 11.325), 1.015],
  [at(29.81, 9.925), 1.056],
  [at(31.906, 9.971), 0.835],
  [at(35.257, 6.139), 0.693],
  [at(14.533, 1.311), 0.823],
  [at(6.783, 3.054), 0.863],
  [at(5.62, 4.813), 0.728],
  [at(4.128, 4.447), 0.631],
]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [3507, -1985, 3567, -1924],
  walls: [
    ['yard', southSide, 0.465, 1.851],
    ['street', street, 0.452, 1.792],
    ['back', back, 0.378, 1.271],
    ['open-gate', openGate, 0.065, 1.232],
  ],
  solids: [
    ...[main, east, north].map((p, i): Solid => ['pier-' + i, post(p, 0.484), i === 2 ? 1.406 : 1.853]),
    ['lantern', post(lantern, 0.136), 2.958],
    ['lamp', post(lamp, 0.131), 6.623],
    ...poles.map((p, i): Solid => ['pole-' + i, post(p, 0.235), 8.106]),
    ...boards.map((p, i): Solid => ['notice-' + i, plot(p, boardYaw, 1.319, 0.167), 2.078]),
    ...chests.map((p, i): Solid => ['chest-' + i, plot(p, yaw, 1.93, 0.904), i ? 2.568 : 0.938]),
    ...stones.map(([p, h], i): Solid => ['stone-' + i, plot(p, yaw, 0.177, 0.589), h]),
    ...chancel.flatMap((u, i): Solid[] => [
      ['south-chancel-' + i, plot(at(u, -4.303), yaw, 0.699, 0.811), 4.634],
      ['north-chancel-' + i, plot(at(u, -13.042), yaw, 0.699, 0.811), 4.634],
    ]),
    ...aisle.flatMap((u, i): Solid[] => [
      ['south-aisle-' + i, plot(at(u, 0.318), yaw, 0.514, 0.657), 4.232],
      ['north-aisle-' + i, plot(at(u, -17.694), yaw, 0.514, 0.657), 4.232],
    ]),
  ],
  // Crown heights read from the 1 m surface survey. The southern pair
  // frame the porch, as in John Sutton's view from the path (7106564).
  trees: [
    [...at(10.974, 14.195), 10.79, 6.115, 'Taxus'],
    [...at(16.243, 18.194), 13.11, 5.41, 'Cupressus'],
    [...at(36.28, 30.33), 13.418, 8.792, 'Taxus'],
    [...at(38.812, 27.901), 11.191, 7.924, 'Taxus'],
    [...at(-3.014, -24.104), 18.42, 11.125],
    [...at(21.84, -24.28), 12.08, 9.03],
    [...at(29.67, -22.2), 12.11, 8.724],
    [...at(13.03, -22.38), 7.88, 5.419],
  ],
} satisfies PlacePlan
