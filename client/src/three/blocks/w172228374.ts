import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The flat-roofed club abuts Glen Villa. Keep the entrance and
// parapet on that part only. The join and arches follow the Council
// report and 2024 street photo. Sill levels and relief estimated.
const trim = 'stone:#dcd0b3'
const cream = 'gault:#d2b98a'
export default {
  id: 'w172228374',
  name: 'Cherry Hinton Constitutional Club',
  aliases: ['Cherry Cons Club'],
  // From the north pavement, just west of the turn into Old Swiss.
  view: [1785.6, 1754.48, 1782.2, 1774.4, 3.51],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, base, i) => {
      if (i !== 5) return
      const left = 6.32 - w / 2,
        span = w - 6.32
      for (const y of [0.54, 3.07, 6.21, 7.05]) k.box(left + span / 2, y, 0.071, span, 0.15, 0.22, trim)
      for (const x of [left + 0.24, left + 4.63, w / 2 - 0.25]) {
        k.box(x, 3.55 + base / 2, 0.064, 0.45, 7.1 - base, 0.208, cream)
        k.box(x, 7.19, 0.09, 0.57, 0.23, 0.34, trim)
      }
      for (const u of [1, 5.96, 8.15, 10.16]) {
        const x = left + u
        k.box(x, 1.48, 0.05, 1.25, 1.58, 0.071, 'glass:#444f53')
        k.box(x, 0.65, 0.084, 1.56, 0.15, 0.23, trim)
        k.box(x, 1.46, 0.11, 0.075, 1.6, 0.086, trim)
        for (let j = 0; j < 12; j++) {
          const a = ((j + 0.5) * Math.PI) / 12
          k.box(
            x + Math.cos(a) * 0.713,
            2.26 + Math.sin(a) * 0.713,
            0.104,
            0.19,
            0.145,
            0.18,
            j === 5 || j === 6 ? trim : cream,
            0,
            0,
            a - Math.PI / 2
          )
          k.tri(
            [x, 2.27, 0.078],
            [x + Math.cos((j * Math.PI) / 12) * 0.64, 2.27 + Math.sin((j * Math.PI) / 12) * 0.64, 0.078],
            [
              x + Math.cos(((j + 1) * Math.PI) / 12) * 0.64,
              2.27 + Math.sin(((j + 1) * Math.PI) / 12) * 0.64,
              0.078,
            ],
            'glass:#444f53'
          )
        }
      }
      k.box(left + 3.16, 2.69, 0.151, 2.47, 0.46, 0.2, 'board:#373933')
      k.sign(left + 3.16, 2.69, 0.26, 2.16, 0.26, 'THE ALBION ROOMS', 'transparent', '#f2eacc', 0)
    })
  },
} satisfies BuildingDetail
