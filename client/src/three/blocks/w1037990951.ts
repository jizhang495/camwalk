import type { BuildingDetail } from './types'
import { blade, casement, storefront } from './kingStreet'
import { yippee } from './kingStreetMeals'
import { postOffice, kingsDough, tindalls } from './kingStreetNorthShops'

// One footprint shared by several businesses. Divisions are estimates between
// mapped shop points, measured east from the party wall at x = 340.32 m.
// https://ratings.food.gov.uk/business/1473870/yippee-noodle-bar-cambridge
// https://www.royalmail.com/find-locations/post-office/king-street-cb1-1lh
// https://cambridgelocal.org/places/shops/kings-dough/
// https://www.tindalls.co.uk/
const units = [
  {
    end: 9.68,
    paint: '#302925',
    room: yippee,
    entrance: 0.68,
    label: 'yippee! noodle bar',
    ink: '#ffd57e',
  },
  { end: 18.98, paint: '#901f24', room: postOffice, entrance: 0.4, label: 'POST OFFICE' },
  {
    end: 24.98,
    paint: '#355550',
    room: kingsDough,
    entrance: 0.72,
    label: 'King’s Dough',
    serif: true,
  },
  { end: 42.68, paint: '#202f43', room: tindalls, entrance: 0.44, label: 'TINDALLS', serif: true },
  { end: 56.77, paint: '#494540', room: 'retailWindow:#716962', entrance: 0.5 },
]

export default {
  id: 'w1037990951',
  name: 'Shops at 7–21 King Street',
  view: [345, -372, 349, -379, 3.1],
  wall: 'stock:#b4a080',
  shopOpenings: [{ from: [340.32, -378.97], to: [397.08, -377.95], head: 2.74, span: [0.001, 42.63 / 56.77] }],
  facade(k, { w, h, yaw }) {
    if (Math.cos(yaw) < 0.94 || w < 50) return false
    k.box(0, h - 0.131, 0.087, w, 0.18, 0.208, 'portland:#c7b596')
    for (let i = 0; i < 15; i++) {
      const x = w * ((i + 0.5) / 15 - 0.5)
      for (const y of [4.87, 6.963]) casement(k, x, y, 2.46, 1.21, '#ede8da', 3)
      if (i % 3 === 0) k.cyl(x - w / 30 + 0.076, 5.89, 0.145, 0.05, 0.05, 4.752, 'metal:#403d36', 8)
    }
    let start = 0
    for (const unit of units) {
      const end = (unit.end * w) / 56.77
      const width = end - start
      k.at((start + end - w) / 2, 0, 0, 0, () => {
        storefront(k, width, unit)
        if (unit.label === 'POST OFFICE') {
          blade(k, -width / 2 + 0.29, 'POST', unit.paint, '#fff')
        }
        if (unit.label === 'yippee! noodle bar') {
          for (const x of [-3.47, -2.45, -1.43]) {
            k.cyl(x, 2.48, 0.391, 0.014, 0.014, 0.53, '#271c12')
            k.ball(x, 2.193, 0.391, 0.168, 0.223, 0.168, '#c83b25')
            for (const y of [2.01, 2.375]) k.cyl(x, y, 0.391, 0.111, 0.111, 0.061, '#352821')
          }
        }
      })
      start = end
    }
    return true
  },
} satisfies BuildingDetail
