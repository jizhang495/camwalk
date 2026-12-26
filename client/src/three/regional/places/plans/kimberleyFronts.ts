import type { PlacePlan } from '../../places'
import { bushesOf } from '../../terraceYards'

// Front gardens of Kimberley Road. Their walls belong to the homes, and the plants
// stand behind them, clear of the doors.
/** Plants taller than a walker's waist: east, south, size and leaves. They stand before 42, 48, 76 and 55. */
export const tall: [x: number, z: number, size: number, tint: string][] = [
  [867.03, -1032.28, 1.75, '#3f5a34'],
  [865.19, -1018.79, 1.6, '#8f86a8'],
  [850.15, -920.45, 1.3, '#8b9684'],
  [848.95, -1000.91, 1.35, '#a3a045'],
]
export default { bounds: [833, -1155, 886, -888], solids: bushesOf(tall) } satisfies PlacePlan
