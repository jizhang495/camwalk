import { later } from '../kit'
import { rayDolbyCourts } from '../regional/rayDolbyCourts'
import { rayDolbyNorthWing } from '../regional/rayDolbyNorthWing'
import { dolbyId } from '../regional/rayDolbyPlan'
import { rayDolbyPublicWing } from '../regional/rayDolbyPublicWing'
import { rayDolbyShell } from '../regional/rayDolbyShell'
import { rayDolbySouthWing } from '../regional/rayDolbySouthWing'
import type { BuildingDetail } from './types'

// Stated heights, floors and widths come from the 2018 officer report. The as built
// plans and sections in the Architects' Journal (September 2025) supply the storey levels,
// upper courts and towers. The 2025 photographs by Ståle Eriksen and Kilian O'Sullivan
// show the avenue, piazza, south, west and court fronts. John Sutton's 21 July 2025 view
// shows the north end of the public wing. The separate north wing remains an estimate.
// https://commons.wikimedia.org/wiki/File:The_Ray_Dolby_Centre,_J_J_Thomson_Avenue_-_geograph.org.uk_-_8100915.jpg
// https://democracy.cambridge.gov.uk/documents/s41609/171799FUL%20-%20Proposed%20Cavendish%20III%20laboratory.pdf
// https://www.architectsjournal.co.uk/specification/case-study-ray-dolby-centre-by-jestico-whiles
// https://www.concretecentre.com/Case-Studies/Ray-Dolby-Centre,-Cambridge.aspx
// https://www.jesticowhiles.com/project/ray-dolby-centre-cavendish-laboratory-iii-university-of-cambridge/
const model: BuildingDetail = {
  id: dolbyId,
  name: 'Ray Dolby Centre',
  aliases: ['Cavendish Laboratory West Cambridge', 'Department of Physics'],
  view: [-1838.4, -737.9, -1846.6, -788.4, 7],
  eaves: 17.6,
  roofRise: 0,
  mass(k) {
    for (const paint of [
      rayDolbyShell,
      rayDolbyPublicWing,
      rayDolbySouthWing,
      rayDolbyNorthWing,
      rayDolbyCourts,
    ])
      later(k, () => paint(k))
    return true
  },
}
export default model
