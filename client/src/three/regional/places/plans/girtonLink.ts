import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'
import { at, line } from './northwestRoadside'

// December 2026 OSM. Keep the two openings into the northern field
// distinct. The public path at n14087543614 continues past an open leaf,
// while the gate east of it (n14087540531) is private.
// Follow the stock fence to the turn near the access track. The hedge
// on the opposite side is visible in TL4060 all the way to that bend.
export const wire = [
  ...line(-749.78, -53.98, -748.46, -63.84, -746.84, -74.52, -745.52, -85.64),
  ...line(-744.6, -98.56, -741.92, -178.5, -740.89, -198.59, -740.1, -229.98),
]
export const field = line(-747.21, -52.94, -744.33, -52.86)
export const foot = line(-749.59, -54.01, -749.51, -55.56)
export const farm = line(-728.59, -19.17, -722.23, -18.93)
export const yard = line(-729.85, 8.8, -723.01, 9.06)
export const farmRail = line(-728.59, -19.17, -728.99, -13.74, -729.41, -4.69, -729.85, 8.8)
export const rows: NonNullable<PlacePlan['walls']> = [
  ['path-north', line(-736.6, -229.9, -737.36, -198.51, -738.33, -178.44, -739.45, -145), 1.84, 3.56],
  ['path-bend', line(-739.45, -145, -740.48, -123.64, -741.05, -98.49, -741.58, -85.52), 1.79, 3.17],
  ['footpath', line(-741.58, -85.52, -742.51, -74.91, -744.99, -62.66, -746.31, -55.18), 1.65, 2.79],
  ['copse', line(-734.6, -55.08, -724.14, -54.04, -714.17, -53.85, -706.36, -52.54), 2.18, 2.55],
  ['college', line(-689.37, -51.24, -683.41, -50.16, -671.08, -48.36, -663.06, -47.06), 1.67, 1.86],
  ['station', line(-729.12, -20.54, -737.31, -21.73, -747.29, -21.68, -754.61, -22.83), 1.48, 2.05],
  ['cottages', line(-712.16, -20.58, -717.1, -20.18, -721.62, -19.91), 1.87, 2.13],
]
// The entrance bollards and paired arms follow the 2012 westward view.
// Estimate their offsets from the two turn openings. Keep the crossing
// at n7683157986 and n24655042 completely free of posts.
// https://www.geograph.org.uk/photo/3185401
export const lamp = at(-749.84, -37.8)
export const column = at(-686.9, -46.46)
export const bollards: Vec2[] = [at(-729.61, -37.21), at(-722.39, -36.96)]
const walls: NonNullable<PlacePlan['walls']> = [
  ...rows,
  ['wire', wire, 0.1, 1.15],
  ['foot', foot, 0.12, 1.13],
  ['field', field, 0.12, 1.18],
  // n1676123030 at the driveway mouth lies beyond the through path.
  // The higher metal gate by the yard is n12294280418.
  ['farm', farm, 0.14, 1.15],
  ['yard', yard, 0.14, 2.01],
  ['farm-rail', farmRail, 0.12, 1.12],
]
const solids: NonNullable<PlacePlan['solids']> = [
  ['lamp', post(lamp, 0.23), 10.2],
  ['column', post(column, 0.2), 9.2],
  ...bollards.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['island-' + i, post(p, 0.36), 1.02]),
]
export default {
  bounds: [-2689, -3072, -2542, -2856],
  ways: ['w103805125', 'w910642502'],
  unraised: ['w103805125'],
  // Only the gated access=no service drive to the research station.
  closed: ['w103805134'],
  walls,
  solids,
  // EA TL4060 last return minus bare earth, 1 m. The two southern
  // rows stand out beside the research station. Keep the mature tree
  // in the existing 301/303 model. Species and spread are estimates.
  // The conifer belt continues west of the site in the 2025 VP32 frame.
  // https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ESVOL2_LVIA_SEPTEMBER-2025_part_4.pdf#page=20
  trees: [
    [...at(-732.84, -201.48), 14.1, 10.5],
    [...at(-735.82, -123.94), 6.1, 5.7],
    [...at(-735.34, -83.22), 7.9, 5.4],
    [...at(-743.82, -65.47), 4.8, 3.3],
    [...at(-743.11, -54.34), 4.8, 3.2],
    [...at(-728.89, -55.18), 8.8, 6.8],
    [...at(-724.64, -53.74), 10.6, 7.1],
    [...at(-720.28, -49.78), 7.42, 6.4],
    [...at(-716.77, -55.04), 6.41, 5.9],
    [...at(-714.01, -48.81), 7.6, 6.3],
    [...at(-708.98, -49.94), 6.8, 6.1],
    [...at(-706.72, -52.87), 5.7, 4.1],
    [...at(-694.72, -53.78), 5.3, 4.4],
    [...at(-687.29, -53.3), 11.1, 8.6],
    [...at(-683.27, -50.25), 6.4, 5.8],
    [...at(-671.06, -51.39), 5.1, 4.2],
    [...at(-753.44, -20.88), 7.4, 5.3, 'Taxus'],
    [...at(-748.4, -22.04), 8.1, 6.7, 'Taxus'],
    [...at(-743.32, -21.64), 7.9, 5.7, 'Taxus'],
    [...at(-738.84, -21.06), 7.2, 6.1, 'Taxus'],
    [...at(-735.28, -21.04), 6.4, 5.2, 'Taxus'],
    [...at(-730.67, -20.64), 8.2, 7.6, 'Taxus'],
    [...at(-752.09, -14.44), 7.7, 6.8],
    [...at(-747.11, -14.54), 7.4, 6.7],
    [...at(-741.41, -13.11), 8.5, 6.9],
    [...at(-736.67, -13.11), 7.6, 6.7],
    [...at(-731.6, -12.57), 7.4, 6.3],
    [...at(-714.06, -20.68), 6.2, 5.8],
    [...at(-683.03, -15.6), 15.8, 12.1],
    [...at(-684.38, -6.53), 5.7, 4.8],
  ],
} satisfies PlacePlan
