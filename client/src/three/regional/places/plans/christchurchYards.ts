import { askew, bushes, shrubSolids } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, merge, parked, type Yard } from '../../yardPlan'

// Gardens and yards between James Street and Christchurch Street, behind Willers Cottages and Napier Street,
// and in Wellington Court. The garages on Tredgold Lane and two sheds behind 73 Maids' Causeway stand here too.
//
// Measured in the Environment Agency survey of 11 December 2019: the trees, and the heights of the two sheds.
// Estimates: party lines, paving, plants and cars. No photograph shows these yards.
// The survey shows open ground at the garages (w137144562), so they are later or low. Their form is an estimate.
const gardens: Yard = askew([1038.5, -384], [-0.055, -0.998], [-0.998, 0.055], {
  parties: [0, 6.6, 13, 20.6, 26.6, 32.4, 39.6, 45, 53],
  rears: [-4, 1, -3, -7.5, 0.5, -4, -5.5, -8.5],
  foot: [9, 12, 13, 13, 13, 13, 13, 13],
  seed: 3,
})
/** Behind the houses at the lane of the Grafton Centre. */
const south: Yard = askew([1048.5, -380.5], [-0.1, 0.995], [-0.995, -0.1], {
  parties: [0, 5.5, 11, 16.5, 22, 26],
  rears: [0, 0, 0, -2, -2],
  foot: [16, 16, 15, 12, 9.5],
  seed: 6,
})
const rest: Yard = {
  paving: [
    { ring: [[1012.7, -389.4], [1025, -390.4], [1022.4, -434], [1017, -434], [1016.2, -423.3], [1015.4, -419], [1011.3, -410.2], [1010.6, -409.8]], finish: 'aggregate:#b3a48c' }, // prettier-ignore
    { ring: [[1128.6, -421.4], [1128, -430.4], [1139.4, -431.6], [1141.8, -429.4], [1141, -437.4], [1138.8, -437.4], [1138.4, -443.4], [1136.6, -451], [1135.2, -448.6], [1124, -444.2], [1126.6, -440.2], [1127.2, -435.2], [1133.8, -435.8], [1134, -432.2], [1127.6, -431.4]], finish: 'flags:#b9b1a1' }, // prettier-ignore
    { ring: [[1138.4, -443.8], [1152.2, -445.2], [1154, -440.2], [1169.8, -441.8], [1166.8, -451], [1165.6, -447.4], [1149.4, -445.9], [1149.2, -448.2], [1146.8, -448.2], [1146.4, -452.2], [1136.9, -451.2]], finish: 'flags:#b3aca0' }, // prettier-ignore
    // Tredgold Lane
    { ring: [[1127.4, -415.6], [1142, -417.4], [1147.2, -417.4], [1147.2, -412.6], [1143.4, -412.4], [1131.8, -411.4], [1131.6, -414.2]], finish: 'asphalt:#b1aba1', y: -0.028 }, // prettier-ignore
    // Between the houses of Wellington Court
    { ring: [[1206.8, -418], [1214, -419.6], [1213, -424.8], [1222, -430], [1233.6, -433], [1236, -421.4], [1235.4, -412], [1224.4, -409.9], [1215.8, -407], [1214, -411.4], [1203, -408.6]], finish: 'herringbone:#cda08a' }, // prettier-ignore
  ],
  edges: [
    { kind: 'wall', line: [[1024.8, -391], [1022.4, -433.4]], height: 1.9, tint: 'gault:#a8946c', coping: 'gault:#8a7a5a' }, // prettier-ignore
    {
      kind: 'board',
      line: [
        [1138.6, -444],
        [1137, -450.6],
      ],
      height: 1.7,
      tint: '#8a7558',
    },
    {
      kind: 'board',
      line: [
        [1152.4, -445.4],
        [1152.6, -441],
      ],
      height: 1.7,
      tint: '#7d6c56',
    },
  ],
  shrubs: [
    ...bushes([1020.4, -396], [1019.4, -406], 4, 0.9),
    ...bushes([1140.6, -446.4], [1147, -447], 4, 0.7, 1),
    ...bushes([1155.8, -443], [1166, -444.2], 5, 0.7, 3),
    ...bushes([1216.6, -420.2], [1220.4, -427.6], 4, 0.7, 2),
    ...bushes([1226.6, -413.4], [1233, -415], 4, 0.7, 4),
  ],
  cars: [
    parked([1015.6, -394], [1012, -394], 1, 1),
    parked([1015.2, -397], [1012, -397], 4, 1.03),
    parked([1019.4, -414], [1019, -409], 0, 0.98),
  ],
}
export const yard = merge(gardens, south, rest)
const { walls, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]

export default {
  bounds: [1010, -453, 1237, -353],
  homes: ['w137144562', 'w171900527', 'w171900528'],
  trees: [
    [1018, -401, 13.9, 7],
    [1031, -397, 12.1, 6],
    [1032.5, -419, 11.8, 5.6],
    [1027.6, -424.6, 3.4, 3],
    // Set the trunk 0.8 m south of the surveyed crown centre, beside the Wellington Court drive.
    [1222, -415.8, 4.6, 3.6],
    // Measured 2 m further south-east, where the mapped path runs.
    [1135.2, -404.4, 3.4, 4],
    [1141, -464.8, 9.4, 4.4],
  ],
  walls,
  solids,
} satisfies PlacePlan
