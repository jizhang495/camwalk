import type { BuildingDetail } from './types'
import { walls } from '../regional/placeParts'

// https://www.cambridge2000.com/cambridge2000/html/0007/P7271896.html
// Elevations and heights in regional/streets/w104385724. The projecting
// fascia shelters the long row of glazed rooms beside the drive.
const model: BuildingDetail = {
  id: 'w23439161',
  name: 'Hoyle Building',
  aliases: ['Institute of Astronomy'],
  // Stay on permissive Madingley Rise, before private footway w104385724.
  view: [-1684.62, -1111, -1663.6, -1106.8, 2.6],
  extra(k, site) {
    walls(k, site, 3.8, ({ w }, _, i) => {
      if (i !== 26 && i !== 27) return
      k.box(0, 3.51, 0.43, w + 0.1, 0.12, 1.04, '#c7c1af')
      k.box(0, 3.595, 0.96, w + 0.13, 0.31, 0.12, 'metal:#4b4945')
      const n = i === 26 ? 12 : 5
      for (let j = 1; j < n; j++) k.box((j / n - 0.5) * w, 3.39, 0.45, 0.085, 0.15, 0.85, '#776b59')
    })
  },
}
export default model
