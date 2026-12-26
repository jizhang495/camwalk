import { glasshouseOutline, range, tropicalCentre } from '../three/regional/places/plans/botanicWest'
import { cintra, cintraDeep, cintraOutline, gate } from '../three/regional/places/plans/russellStreet'
import type { Viewpoint } from './walkingRoute'

// These buildings have models and solid walls but no building in the regional
// extract. Draw their plans once on the atlas, without a second 3D building.
export const siteOutlines = [glasshouseOutline, cintraOutline]

export const siteViews: (Viewpoint & { address: string })[] = [
  // The visitor map marks the range as stop 11. Stay on Lynch Walk at the
  // junction with the short path to the porch, inside the ticketed garden.
  // https://assets.botanic.cam.ac.uk/wp-content/uploads/2022/05/Botanics-Visitor-Map.pdf
  // https://www.botanic.cam.ac.uk/visit-us/
  {
    name: 'Glasshouse Range',
    address: 'Lynch Walk · Botanic Garden · Admission required',
    pos: [609.6, 1081.2],
    view: range(tropicalCentre, 19),
    pitch: 0.22,
    aliases: [
      'Main Glasshouse Range',
      'Botanic Garden Glasshouses',
      'Cambridge University Botanic Garden Glasshouse Range',
    ],
  },
  // No. 12 is the postal address. The listed frontage covers Nos. 12–18.
  // Look across Hills Road from the east pavement, clear of the works.
  // https://www5.open.ac.uk/estates/our-estate/cambridge
  // https://historicengland.org.uk/listing/the-list/list-entry/1126029
  {
    name: 'Cintra House',
    address: '12–18 Hills Road · Exterior only',
    pos: [770.4, 681.6],
    view: cintra(gate.middle, -cintraDeep / 2),
    pitch: 0.3,
    aliases: ['Cintra', '12 Hills Road', '12–18 Hills Road'],
  },
]
