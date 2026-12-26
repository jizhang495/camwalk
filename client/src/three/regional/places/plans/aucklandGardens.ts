import type { Vec2 } from '../../../../geo'
import { askew, bushes, type Fittings, fittingSolids, leafEnds, shrubSolids } from '../../graftonFittings'
import type { PlacePlan } from '../../places'
import { guards, merge, type Yard } from '../../yardPlan'

// Gardens behind 17 to 37 Newmarket Road, Auckland Cottages and Auckland Road, the planting at Evening
// Court and the hostel, and the pavements of Auckland Road.
//
// Measured in the Environment Agency survey of 11 December 2019: trees, larger bushes and the hedges at the feet of
// the gardens. Estimates: party lines, terraces, kinds of plants and the paving. None of the gardens has a photograph.
const slabs = 'flags:#c9c5bb'
const villas: Yard = askew([1110.6, -487.3], [0.981, -0.195], [-0.195, -0.981], {
  parties: [0, 3.9, 7.8, 11.7, 15.6, 19.5, 23.4, 27.3, 31.2, 35.4],
  rears: [0.2, 0.2, 3.1, 3.1, 0.3, 3.1, 0.3, 0.3, 0.3],
  foot: [9.6, 9.6, 9.6, 9.6, 8.4, 8.4, 8.4, 8.4, 8.4],
  seed: 2,
  deep: 2.2,
})
const cottages: Yard = askew([1116.9, -521.2], [0.96, -0.278], [-0.278, -0.96], {
  parties: [2.4, 5, 9.9, 14.9, 19.6],
  rears: [0.2, 0.2, 2, 2],
  foot: 7.8,
  seed: 5,
  deep: 2,
})
const road: Yard = askew([1112, -529.5], [-0.298, -0.954], [0.954, -0.298], {
  parties: [0.8, 5, 9.5, 13, 17.6, 21.4],
  rears: [-1.8, 1.2, -2, 6.9, -1.8],
  foot: 15.5,
  seed: 9,
  deep: 3,
})
const rest: Yard = {
  paving: [
    { ring: [[1095.3, -544.7], [1103.7, -549.3], [1099.4, -556], [1096.5, -564.2], [1090, -563.2], [1087.4, -571], [1088, -575], [1083.2, -588.4], [1083.4, -590], [1078.4, -605.6], [1077.2, -604.4]], finish: slabs }, // prettier-ignore
    { ring: [[1115.8, -505.4], [1119.6, -506.2], [1122.8, -501.2], [1120.2, -510], [1116.8, -521], [1113.4, -522], [1116.2, -519.8], [1112.8, -518.4], [1114, -513.6], [1118.2, -514.6], [1119.6, -509.8], [1115, -508.6]], finish: 'brick:#97705c' }, // prettier-ignore
    { ring: [[1155, -484.6], [1160.4, -489.6], [1168.8, -491.6], [1176.6, -488.4], [1172, -482.4], [1155.4, -479.2]], finish: slabs }, // prettier-ignore
    // Path round the building of the building society
    {
      ring: [
        [1182, -513],
        [1209.8, -523.2],
        [1210.4, -521.6],
        [1184, -512.6],
      ],
      finish: slabs,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [
        [1112.8, -496.8],
        [1121.6, -498.4],
      ],
      height: 1.3,
      depth: 0.7,
      tint: '#557540',
    },
    {
      kind: 'hedge',
      line: [
        [1126.4, -497.6],
        [1143, -502.6],
      ],
      height: 1.5,
      depth: 0.8,
      tint: '#4c6a35',
    },
    // Front gardens of Auckland Cottages, south of their path
    { kind: 'leaves', line: [[1123.8, -504.8], [1131.6, -506.6], [1139.8, -510.6]], height: 1.1, depth: 1.1, tint: '#6c8544' }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [1141, -511.4],
        [1146.4, -517.6],
      ],
      height: 1.3,
      depth: 1,
      tint: '#5d7a42',
    },
    // Hedge on the north side of the offices, and the planting at Evening Court
    { kind: 'leaves', line: [[1188.4, -519.4], [1198.4, -523.4], [1204.4, -525.4]], height: 1.7, depth: 1.3, tint: '#4f6e38' }, // prettier-ignore
    { kind: 'leaves', line: [[1174.4, -527.4], [1170.4, -537.6], [1167.6, -546.4]], height: 1.3, depth: 1, tint: '#6a8343' }, // prettier-ignore
    {
      kind: 'leaves',
      line: [
        [1194.4, -553],
        [1201.8, -555.2],
      ],
      height: 1.2,
      depth: 1.5,
      tint: '#7d9150',
    },
    {
      kind: 'hedge',
      line: [
        [1214.6, -549.4],
        [1212.4, -558.4],
      ],
      height: 1.6,
      depth: 1,
      tint: '#4c6a35',
    },
    {
      kind: 'leaves',
      line: [
        [1219.4, -536.4],
        [1221.4, -519.6],
      ],
      height: 1.4,
      depth: 1.1,
      tint: '#5f7a40',
    },
  ],
  shrubs: [
    ...bushes([1181.4, -526.4], [1184.6, -517], 5, 1),
    ...bushes([1192.6, -544.8], [1191.2, -549.4], 3, 1.1, 2),
    ...bushes([1171.4, -545.4], [1174, -540.4], 3, 1, 1),
    [1206.6, -537, 1.5, '#7f9a4c'],
    [1163.6, -485.4, 0.9, '#6f8a45'],
    [1167.6, -486.6, 1.1, '#587a4c'],
    [1177.6, -487.2, 1, '#5d7f45'],
  ],
}
export const yard = merge(villas, cottages, road, rest)
export const fittings: Fittings = { stands: [[[1158.6, -486], [1162.2, -487], 3, [1, 1, 0]]] }
/** Square bed of the tree in Evening Court. */
export const bed: Vec2[] = [[1200, -537], [1202, -537], [1202, -535], [1200, -535]] // prettier-ignore
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1076, -607, 1223, -478],
  trees: [
    [1143, -504.6, 6.4, 5.2],
    [1118.5, -524.8, 5.5, 3.6],
    [1126.5, -552.5, 6.8, 4.4],
    [1124, -545.5, 4.5, 3],
    [1201, -536, 10.5, 6, 'Betula'],
    [1215.5, -544.5, 5.4, 4.8],
    [1173.5, -486.4, 7.6, 5, 'Platanus'],
    [1183.8, -490, 4, 3],
    [1198, -575.5, 4.4, 4.4, 'Malus'],
    [1180.5, -573.5, 3.8, 3, 'Malus'],
  ],
  walls,
  solids: [...solids, ...fittingSolids(fittings)],
} satisfies PlacePlan
