import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Hugh Venables, 26 January 2024, https://www.geograph.org.uk/photo/7700557.
// The openings belong to the fitted store in streets/w370695829. The two
// longer groups of high lights have projecting horizontal grilles.
function grille(k: Kit, x: number, w: number) {
  const l = x - w / 2,
    r = x + w / 2
  for (const u of [l, x, r]) k.box(u, 2.37, 0.058, 0.038, 0.48, 0.098, 'metal:#49474a')
  for (let i = 0; i < 6; i++) {
    const y = 2.14 + i * 0.077
    sheet(
      k,
      [
        [l, y, 0.107],
        [r, y, 0.107],
        [r, y + 0.061, 0.03],
        [l, y + 0.061, 0.03],
      ],
      'metal:#595653'
    )
  }
}

export default {
  id: 'w370695821',
  name: 'Howes Close Sports Pavilion',
  aliases: ['Howes Close Sports Ground'],
  // Remain on Whitehouse Lane, outside the locked service gate.
  view: [-1480.95, -2269.36, -1509.8, -2297.4, 2.15],
  extra(k, { points: [a, b] }) {
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      // TL4060 last returns over the rear left corner rise 1.72 m
      // above the flat roof. Estimate the thin overhanging cap.
      k.box(2.12, 3.8, -10.89, 3.16, 1.8, 2.96, 'ribbedMetal:#302829')
      k.box(2.12, 4.75, -10.89, 3.36, 0.12, 3.16, 'metal:#888786')
      k.box(2.12, 3, -10.89, 3.26, 0.14, 3.06, 'metal:#423f40')

      grille(k, 2.76, 3.8)
      grille(k, 7.38, 1.71)
      for (const x of [0.86, 2.84, 9.13, 12.6]) k.cyl(x, 1.33, 0.083, 0.038, 0.038, 2.77, 'metal:#514f4c', 6)
      for (const x of [1.04, 4.72, 6.51, 9.15, 10.96, 12.59]) k.box(x, 2.8, 0.027, 0.032, 0.3, 0.028, '#6f7072')
      // Blue entrance, a pale notice and metal shutters. The lettering
      // on the wall is unreadable from the lane.
      k.box(9.6, 2.29, 0.025, 0.82, 0.07, 0.065, '#c4c6bc')
      k.box(10.5, 1.58, 0.032, 0.68, 1.93, 0.045, 'enamel:#283a58')
      k.box(10.5, 1.71, 0.066, 0.57, 0.51, 0.025, '#afb4b7')
      k.box(1.94, 1.87, 0.023, 0.27, 0.32, 0.034, 'enamel:#9b8045')
      for (const x of [10.86, 11.7, 12.54]) k.box(x, 1.29, -0.022, 0.041, 2.5, 0.09, 'metal:#39393c')
    })
  },
} satisfies BuildingDetail
