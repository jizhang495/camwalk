import { band, envelope, graphite, lobby, silver } from '../regional/babbageParts'
import { panel } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// Arup, 2009. On the south side of Charles Babbage Road the 52.8 m face
// looks north, with the open courtyard set behind this range.
// https://www.cambridge2000.com/cambridge2000/html/2009/P40718095.html
// https://www.eng.cam.ac.uk/uploads/pages/files/issue-8engnl.pdf#page=13
// https://pol.sika.com/dms/getdocument.get/67d83c66-c1a3-3480-873e-1538ef6f9d8f/SaW_Institute%20of%20Manufacture_Uniwersytet%20Cambridge.pdf#page=2
const eaves = 7.7
const detail: BuildingDetail = {
  id: 'r2192008',
  name: 'Alan Reece Building',
  aliases: ['Institute for Manufacturing', 'IfM'],
  view: [-2074.5, -657.31, -2059, -637, 4.9],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(k, site, eaves, 'plaster:#dcd6c7', (face, i, court) => {
      const { w } = face
      const frontage = !court && i === 1
      const count = frontage ? 11 : Math.round(w / 4.2)
      panel(k, 0, 5.79, 0.021, w, 3.66, court ? '#b99069' : '#b57637')
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5),
          span = w / count
        if (frontage && j === 5) lobby(k, site, face, x)
        else if (court || i !== 3 || j % 3 !== 0) band(k, x, 1.89, span - 0.47, 2.57, 3)
        band(k, x, 5.73, span * 0.65, 2.14, 2)
        k.box(x, 6.87, 0.28, span * 0.74, 0.1, 0.69, graphite)
        for (const s of [-1, 1]) panel(k, x + s * span * 0.42, 5.79, 0.035, 0.09, 3.65, '#805331')
      }
      k.box(0, 3.89, 0.1, w, 0.19, 0.42, graphite)
      if (frontage) {
        k.box(0, 3.47, 0.88, 13.9, 0.173, 1.96, silver)
        for (const s of [-1, 1]) k.box(s * 6.9, 1.79, 0.125, 0.14, 3.54, 0.27, graphite)
      }
      // The surveyed high strip belongs to the deeper southern range.
      if (i === 3 && !court) {
        k.box(0, 8.79, -13, 39.8, 2.23, 9.4, 'metal:#8e9392')
        for (let j = -5; j <= 5; j++) k.box(j * 3.35, 9.98, -13, 2.79, 0.12, 8.4, 'glass:#687d80')
      }
    })
    return true
  },
}
export default detail
