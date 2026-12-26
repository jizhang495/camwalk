import type { Vec2 } from '../../geo'
import { offset } from './yardPlan'

/** Seymour Street from the bungalows round Brook House to the bend by Brookfields, as mapped. */
export const seymour: Vec2[] = [
  [2512.1, 616.2],
  [2517.6, 617.5],
  [2522.7, 617.8],
  [2528.6, 617.1],
  [2563.2, 610.7],
  [2574.4, 610.1],
  [2583, 612.6],
  [2588, 618.2],
  [2587.8, 625.5],
  [2583.7, 650.4],
  [2560.9, 749.6],
  [2553.1, 788.5],
  [2554.1, 792.6],
  [2557.2, 795.9],
  [2561.7, 799.2],
  [2589.5, 805.2],
]
/** From the mapped line to the kerb and to the back of the pavement. */
export const kerb = 2.95,
  back = 4.43
/** Metres from the start of the straight part south of the bend, then to its west side. */
export const west = (s: number, r: number): Vec2 => offset(seymour.slice(9), s, r)
/** The same as four corners, from one distance to another and between two offsets. */
export const plotWest = (s: number, S: number, r: number, R: number): Vec2[] => [
  west(s, r),
  west(S, r),
  west(S, R),
  west(s, R),
]
