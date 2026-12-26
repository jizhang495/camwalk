import { arched, cornice } from '../regional/pumpingStationLights'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// West range from the approach to Equiano Bridge. Historic England
// 1006896, revised 10 August 2026, describes two generations of lights.
// https://historicengland.org.uk/listing/the-list/list-entry/1006896
export default {
  id: 'w115606611',
  name: 'Museum of Technology gas and electric engine houses',
  partOf: 'w115607786',
  view: [1724.7, -977, 1735.9, -974.7, 3.23],
  extra(k, { points: p }) {
    function electric(x: number) {
      k.box(x, 2.69, 0.011, 1.84, 3.26, 0.055, 'glass:#384955')
      for (let j = 0; j <= 4; j++) k.box(x - 0.9 + j * 0.45, 2.69, 0.059, 0.047, 3.26, 0.062, '#e5dbc4')
      for (let j = 1; j <= 7; j++) k.box(x, 1.06 + j * 0.41, 0.067, 1.84, 0.04, 0.056, '#e5dbc4')
      k.box(x, 4.42, 0.055, 2.18, 0.22, 0.17, 'brick:#c77a52')
      k.box(x, 1.06, 0.071, 2.13, 0.14, 0.2, 'stock:#edd594')
    }
    along(k, p[1], p[2], (w) => {
      cornice(k, w, 5.88, 3)
      for (let i = 0; i < 3; i++) arched(k, ((i + 0.5) * w) / 3, 0.94, 4.07, 1.8, 2)
    })
    along(k, p[2], p[3], (w) => {
      const end = 10.47
      cornice(k, end, 5.88, 3)
      for (let i = 0; i < 3; i++) arched(k, ((i + 0.5) * end) / 3, 1.03, 4.07, 1.8, 2)
      k.at(end, 0, 0, 0, () => {
        cornice(k, w - end, 5.2, 1)
        electric((w - end) / 2)
      })
    })
    along(k, p[3], p[0], (w) => {
      cornice(k, w, 5.2, 3)
      for (let i = 0; i < 3; i++) electric(((i + 0.5) * w) / 3)
    })
  },
} satisfies BuildingDetail
