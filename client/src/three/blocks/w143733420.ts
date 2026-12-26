import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Hartington Grove Friends. The hipped house, brick meeting room and
// lower north-west wing follow the 2014 survey. Recessed entry off
// the court, sign and timber divisions estimated from the street.
export default {
  id: 'w143733420',
  name: 'Hartington Grove Friends Meeting House',
  aliases: ['Hartington Grove Quaker Meeting House'],
  view: [1820, 1860, 1821.7, 1849.5, 2.61],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, base, i) => {
      if (i === 4 || i === 3) {
        k.box(0, 0.27 + base / 2, 0.025, w, 0.54 - base, 0.12, 'brick:#91574a')
        k.box(0, 2.68, 0.043, w, 0.115, 0.143, 'brick:#934d35')
        const count = i === 4 ? 3 : 2
        for (let j = 0; j <= count; j++) {
          const x = (w - 0.33) * (j / count - 0.5)
          k.box(x, 1.58 + base / 2, 0.061, 0.33, 3.16 - base, 0.19, 'brick:#aa694d')
        }
        if (i === 4) {
          k.box(0, 3.72, 0.051, 1.34, 0.54, 0.118, 'board:#ebebdc')
          for (let j = -2; j <= 2; j++) k.box(0, 3.72 + j * 0.077, 0.121, 1.06, 0.036, 0.07, '#756c5f')
          for (const s of [-1, 1])
            k.box(s * 1.9, 4.45, 0.071, 4.43, 0.13, 0.12, 'board:#d9d8c7', 0, 0, -s * 0.54)
        }
      }
      if (i === 2) {
        k.box(0, 2.69, 0.23, 3.14, 0.39, 0.126, 'board:#394f49')
        k.sign(0, 2.7, 0.304, 2.9, 0.245, 'Friends Meeting House', 'transparent', '#eeeada', 0)
      }
    })
  },
} satisfies BuildingDetail
