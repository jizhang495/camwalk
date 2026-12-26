import type { PlacePlan } from '../../places'

// The four pines behind the garden wall of Brookfields Hospital and the two street
// trees before 297 Mill Road. The pines take the place of mapped trees which lie on the
// wall line, so they stand about a metre further back.
// Pines: https://capturingcambridge.org/mill-road-area/mill-road/isolation-hospital/ (2013),
// with heights and crowns from the Environment Agency survey of December 2019.
// Ginkgos: https://capturingcambridge.org/mill-road-area/mill-road/297-mill-road/, 31 August
// 2021. Their places come from the survey, their heights from the photograph.
export default {
  trees: [
    [2464.5, 829.9, 12, 9, 'Pinus'],
    [2469.6, 831.5, 14.8, 10, 'Pinus'],
    [2476.7, 833.6, 13.6, 9, 'Pinus'],
    [2482, 835, 12.8, 8.5, 'Pinus'],
    [2285, 774.2, 8.4, 4.6, 'Ginkgo'],
    [2290.1, 775.9, 8.8, 4.8, 'Ginkgo'],
  ],
} satisfies PlacePlan
