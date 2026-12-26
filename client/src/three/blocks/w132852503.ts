import { paintRomseyMill } from '../regional/romseyMill'
import type { BuildingDetail } from './types'

// Romsey Mill Centre on the corner of Mill Road and Hemingford Road: a Wesleyan Methodist chapel of 1891,
// its hall of 1906 and the entrance between them, a community centre today.
//
// Seen: the two streets on photographs of 18 September 2017, 23 February 2021 and 10 October 2025,
// https://commons.wikimedia.org/wiki/File:2017_09_18_romsey_mill_cambridge_2.jpg
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Romsey_Mill_from_Mill_Road.jpg
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Romsey_Mill_from_ped_xing.jpg
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Romsey_Mill_from_Coleridge_Road.jpg
// https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_Romsey_Mill_from_Hemingford_Road.jpg
// https://commons.wikimedia.org/wiki/File:Former_Methodist_Mission_Church_(now_Romsey_Mill_Centre),_Mill_Road–Hemingford_Road,_Cambridge_(October_2025)_(1).jpg
// The dates are those of the building plans and stones in Allan Brigham's house histories of the road,
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.2.-Even-numbers.-Romsey-Mill-112.pdf
// Measured: roofs and depths, in the height survey of the Environment Agency of December 2019.
// Estimates: everything on the east side to the yard, the north side of the chapel beyond its first bays,
// the south side of the chapel in the yard of the entrance and the plant on the flat roof.
export default {
  id: 'w132852503',
  name: 'Romsey Mill Centre, Mill Road',
  view: [2098.6, 763.4, 2110.4, 751.4, 4.4],
  mass: (k, b) => {
    paintRomseyMill(k, b)
    return true
  },
} satisfies BuildingDetail
