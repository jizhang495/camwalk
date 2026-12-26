import { paintLabourClub } from '../regional/romseyLabourClub'
import type { BuildingDetail } from './types'

// Romsey Town Labour Club at the corner of Mill Road and Coleridge Road. The stone over the door
// has the date 1928. The hall beside it is of 1932, by the page of Capturing Cambridge.
//
// Seen: all fronts on 30 August 2021, with an old view of the whole corner,
// https://capturingcambridge.org/mill-road-area/mill-road/romsey-labour-club/
// The front on 3 October 2020 and 3 March 2023, https://www.geograph.org.uk/photo/6927563
// https://www.geograph.org.uk/photo/6927560 https://www.geograph.org.uk/photo/7640148
// The windows had boards from 2021. They are drawn with their white frames, as in 2020.
// Measured: heights of the roofs and parapets, in the survey of the Environment Agency of 2019.
// Estimates: the walls to the yard, the roof lights and the finer carving of the stone.
export default {
  id: 'w132703006',
  name: 'Romsey Town Labour Club',
  aliases: ['Romsey Labour Club'],
  view: [2116.6, 755.4, 2115.8, 770, 2.6],
  eaves: 4.2,
  mass: paintLabourClub,
} satisfies BuildingDetail
