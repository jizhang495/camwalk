import { paintStPhilips } from '../regional/stPhilipsChurch'
import type { BuildingDetail } from './types'

// St Philip's Church and church centre on Mill Road and Thoday Street, by E. P. Loftus-Brock, 1889.
//
// Seen: the south gable, the lobby and the porch on 31 August 2021 and 21 December 2023,
// https://capturingcambridge.org/mill-road-area/mill-road/st-philip/
// the side on Thoday Street on 3 October 2020, https://www.geograph.org.uk/photo/6927579
// the transepts on 17 October 2011, https://www.geograph.org.uk/photo/2655459
// the spire against the ridge on 5 January 2018, https://www.geograph.org.uk/photo/5644223
// Measured: ridge, eaves, café, porch and transepts, in the survey of the Environment Agency of
// December 2019. It has no spire. Its height is read from the photograph of 2018.
// Estimates: the west side, the north gable, the café window west of the pointed gable and the
// windows of the upper rooms next to Unity Court.
export default {
  id: 'w133631854',
  name: 'St Philip’s Church',
  aliases: ['St Philip’s Church Centre', 'Cornerstone Café'],
  view: [1955.5, 744.5, 1938, 730.6, 4.6],
  eaves: 5,
  mass: (k) => {
    paintStPhilips(k)
    return true
  },
} satisfies BuildingDetail
