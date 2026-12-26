import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Norfolk Street seen from the top of Blossom Street. Signage and banners
// after the 2023 and June 2025 views in the site record. Keep all lettering
// on the signs. The survey outline and window grids live in w54624718.
const violet = '#413470'
const white = '#faf6e7'
const joinery = '#25345d'
const iron = 'metal:#242637'

export default {
  id: 'w134385094',
  name: 'The Blue Moon',
  view: [1305.1, -75.65, 1308.9, -85.02, 2.9],
  extra(k, building, eaves) {
    walls(k, building, eaves, ({ w }, _base, side) => {
      if (side === 0) {
        // Fascia with two lead edges and painted end pilasters.
        k.box(0, 2.9, 0.1, w, 0.78, 0.19, joinery)
        for (const y of [2.51, 3.29]) k.box(0, y, 0.126, w + 0.05, 0.075, 0.255, iron)
        k.sign(0, 2.9, 0.205, 6.6, 0.7, 'THE BLUE MOON', violet, white, 0, {
          font: 'Arial,sans-serif',
          weight: 800,
          tracking: 0.07,
        })
        for (const hand of [-1, 1]) {
          k.box(hand * (w / 2 - 0.22), 1.2, 0.09, 0.32, 2.55, 0.17, joinery)
          k.sign(hand * 4.85, 2.9, 0.206, 2.32, 0.49, 'FREE HOUSE', violet, white, 0, {
            weight: 500,
            tracking: 0.07,
          })
          for (const x of [1.72, 4.83]) {
            k.box(hand * x, 3.4, 0.24, 0.046, 0.046, 0.5, iron)
            k.box(hand * x, 3.34, 0.46, 0.21, 0.13, 0.17, iron, -hand * 0.16, -0.3)
          }
        }
        // The small rail carries two cloth banners draped towards the street.
        k.box(0, 3.37, 0.31, 3.25, 0.085, 0.64, iron)
        for (const x of [-1.55, 0, 1.55]) k.box(x, 3.89, 0.6, 0.045, 1.06, 0.045, iron)
        k.box(0, 4.4, 0.6, 3.18, 0.055, 0.055, iron)
        const banner = (x: number, colours: string[]) => {
          const h = 0.88 / colours.length
          colours.forEach((colour, i) => k.box(x, 4.39 - h * (i + 0.5), 0.631, 1.43, h, 0.012, colour))
        }
        banner(-0.77, ['#cc413b', '#e68d3b', '#f3d85d', '#48925a', '#3556a2', '#653884'])
        banner(0.77, ['#70c9e7', '#eba6bd', '#fffaf3', '#eba6bd', '#70c9e7'])
        // No prices, names of acts or opening times on the chalkboard.
        k.box(-1.08, 1.46, 0.146, 0.55, 0.94, 0.097, '#705041')
        k.box(-1.08, 1.46, 0.2, 0.46, 0.85, 0.016, '#242b2b')
        for (const i of [0, 1, 3, 4, 5])
          k.box(
            -1.08,
            1.75 - 0.106 * i,
            0.213,
            i % 2 ? 0.29 : 0.35,
            0.023,
            0.01,
            i === 0 ? '#d7ad70' : '#c7c4b1'
          )
      }
      if (side === 4) {
        // Name board towards Staffordshire Street, clear of the return lights.
        const x = w / 2 - 7.07
        k.box(x, 3.47, 0.08, 0.9, 3.92, 0.15, joinery)
        k.sign(x, 3.47, 0.166, 3.78, 0.81, 'THE BLUE MOON', violet, white, 0, {
          vertical: true,
          font: 'Arial,sans-serif',
          weight: 800,
        })
      }
    })
  },
} satisfies BuildingDetail
