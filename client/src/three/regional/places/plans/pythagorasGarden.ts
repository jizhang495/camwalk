import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Garden, yard and gates of the School of Pythagoras and Merton Hall. The
// painter in places/pythagorasGarden.ts lists the photographs.
//
// Tree positions and heights, the street wall and the height of the hedge come
// from the Environment Agency 1 m height survey of 2022. The gates and the drive
// wall were fitted to the view of 27 April 2024, to about 0.2 m. Crown widths in
// the closed wood, and every genus but birch, are estimates.

/** Metres from the gates down the drive to the street, then to the right of its middle (west). */
export const drive = (s: number, r: number): Vec2 => [
  -311 - 0.582 * s - 0.8132 * r,
  -671 - 0.8132 * s + 0.582 * r,
]
/** Yaw of anything square to the drive. */
export const across = 0.6212
/** Metres along the garden front of the School from its south-west corner, then away from the wall. */
export const school = (u: number, out: number): Vec2 => [
  -286.2 + 0.7227 * u + 0.6911 * out,
  -633.5 - 0.6911 * u + 0.7227 * out,
]
/** Metres along the garden front of the hall from its shaped gable, then away from the wall. */
export const hall = (u: number, out: number): Vec2 => [
  -312.9 + 0.6699 * u - 0.7425 * out,
  -662.5 + 0.7425 * u + 0.6699 * out,
]

/** The gate line lies half a metre down the drive. Both leaves stand open towards the street. */
export const gates = {
  line: 0.5,
  pier: -3.07,
  hinges: [-2.35, 1.35] as Vec2,
  leaf: 1.83,
  /** Turn of each leaf from closed, in radians. */
  open: [1.08, 1.5] as Vec2,
  end: 2.03,
}
export const leafEnd = (i: 0 | 1): Vec2 => {
  const way = i ? -1 : 1
  return drive(
    gates.line + gates.leaf * Math.sin(gates.open[i]),
    gates.hinges[i] + way * gates.leaf * Math.cos(gates.open[i])
  )
}

export const redWall: Vec2[] = [drive(0.8, 1.96), drive(21.95, 1.96)]
/** Brown pier where the drive meets the street. Its square is 0.75 m wide. */
export const streetPier = { at: drive(22.3, 2.12), wide: 0.75, height: 2.9 }
export const streetWall: Vec2[] = [
  [-325.95, -687.62],
  [-329.4, -686.3],
  [-335.1, -684.35],
  [-338.8, -682.85],
]
/** Evergreens from the end of the wall to the garden path. */
export const evergreens: Vec2[] = [
  [-338.9, -682.45],
  [-343.2, -680.7],
  [-346.6, -679.3],
]
/** The clipped hedge between the lawns. It was 2 m high in 2008 and knee high in 2022. */
export const lawnHedge: Vec2[] = [
  [-296.4, -635.6],
  [-299, -633.3],
  [-301.2, -631.8],
  [-303, -629],
  [-305.5, -626.4],
]

export const birch: Vec2 = [-280.4, -626.9]
export const copper: Vec2 = [-264.9, -638.9]
export const yardTree: Vec2 = [-287.5, -654.8]

/** Evergreen and flowering shrubs, with their width in metres: before the screen of the squash court, at the shaped gable and left of the gates. */
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [-265.9, -658.1, 1.5, '#5b6f45'],
  [-267, -659.3, 1.1, '#6a7a4c'],
  [...drive(-3.6, 2.1), 1.5, '#4f7340'],
  [...drive(-3.95, 3.7), 1.2, '#5b7c44'],
  [...drive(-4.2, 5.1), 1.35, '#4c6e3e'],
  [...drive(0.2, -4.15), 1.9, '#5c7d42'],
  [...drive(1.7, -4.4), 1.8, '#67854a'],
  [...drive(3.2, -4.3), 1.5, '#5c7d42'],
]

const plan: PlacePlan = {
  bounds: [-350, -691, -262, -624],
  ways: ['w158932461', 'w128363777', 'w158932482'],
  trees: [
    [...birch, 7.2, 3.8, 'Betula'],
    [...copper, 7, 4.6],
    [...yardTree, 3.2, 2.4],
    [-290.4, -669.2, 4.3, 3.6],
    [-291.4, -674, 5.5, 4.2],
    // Round the hall lawn and the pond. The large dark evergreen shows in 2007 and 2008.
    [-326.3, -650.6, 15, 11.5, 'Taxus'],
    [-332, -616, 21.6, 10.5],
    [-319, -604, 20.7, 10.5],
    [-319, -620, 13.7, 8.5],
    [-311, -622.8, 10.5, 4.5],
    [-325.5, -624.5, 9.1, 4.5],
    [-336, -633.5, 9.3, 7.5],
    [-339, -638.5, 11.1, 5.5],
    [-337, -677, 9.4, 4.4],
    [-342, -677.6, 8.3, 5.2],
    [-318.1, -662.4, 4.4, 3.2],
    [-337.6, -668.5, 3.7, 3.2],
    // The wood south of the lawns, up to the Scholars' Garden.
    [-311, -605, 14.2, 6.5],
    [-319, -591.5, 9.6, 7.5],
    [-317.5, -584.8, 7.3, 6.5],
    [-325.5, -571.2, 9.4, 7],
    [-331, -576.5, 12.4, 7.5],
    [-339.5, -574, 11.8, 5.5],
    [-336.5, -606.8, 6.4, 5],
    [-340, -597, 7.2, 6],
    [-299, -577.5, 7.5, 6],
    [-291, -589.5, 6.4, 5],
  ],
  walls: [
    ['red', redWall, 0.3, 2.25],
    ['street', streetWall, 0.34, 2.3],
    ['evergreens', evergreens, 1.2, 2.6],
    ['hedge', lawnHedge, 0.7, 0.72],
    ['left-panel', [drive(gates.line, gates.pier), drive(gates.line, gates.hinges[0])], 0.1, 2.6],
    ['left-leaf', [drive(gates.line, gates.hinges[0]), leafEnd(0)], 0.1, 3],
    ['right-panel', [drive(gates.line, gates.hinges[1]), drive(gates.line, gates.end)], 0.1, 2.6],
    ['right-leaf', [drive(gates.line, gates.hinges[1]), leafEnd(1)], 0.1, 3],
  ],
  solids: [
    ['gate-pier', plot(drive(gates.line, gates.pier), across, 0.46, 0.46), 2.2],
    ['street-pier', plot(streetPier.at, across, streetPier.wide, streetPier.wide), streetPier.height],
    ...shrubs.map(([x, z, size], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub-' + i,
      plot([x, z], across, 0.6 * size, 0.6 * size),
      size,
    ]),
  ],
}
export default plan
