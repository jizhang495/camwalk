import type { PlacePlan } from '../../places'
import { guards, parked } from '../../yardPlan'

// A small blue hatchback sits between the slab path and the right fence in the letting view.
// Size and occupancy are estimates. The access path remains beside the car.
// https://www.onthemarket.com/details/17484141/
export const drive = { cars: [parked([-556.5, -2336.83], [-559.8, -2339.09], 1, 0.92)] }

// Two surviving cherries beside No. 9A, estimated from the crowns
// at the back of the plot in the EA TL4060 survey. The 2025 consent
// for pruning makes the current heights uncertain.
// https://planning-records.uk/cambridge/2025/ (25/0515/TTPO)
// https://democracy.cambridge.gov.uk/Data/Planning/20030122/Agenda/C021115FP%209%20Holyrood%20Close.pdf
export default {
  ...guards(drive),
  bounds: [-573, -2347, -512, -2308],
  trees: [
    // High crown between the approaches to the combined outline
    // w163036892. Position inferred from the 2022 first returns.
    [-546.46, -2346.42, 7.52, 5.72],
    [-591.74, -2327.17, 10.87, 5.34, 'Prunus'],
    [-586.18, -2330.73, 7.86, 5.97, 'Prunus'],
  ],
} satisfies PlacePlan
