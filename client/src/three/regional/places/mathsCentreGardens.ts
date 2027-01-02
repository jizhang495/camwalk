import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { front, gate, sides } from './plans/mathsCentreGardens'

// Front gardens on the south side of Madingley Road, from the cycle way to
// No. 31. Trees: Environment Agency 1 m first return survey, 11 December 2019.
// John Sutton's westward photograph of 7 January 2024 records the pale
// gate and hedge. Estimate the width and positions of the other openings.
// https://www.geograph.org.uk/photo/7685495
// The house behind shares the western drive. No. 25 has a wider gravel
// apron in madingleyVilla, reaching the revised gap in the hedge here.
const drives: Vec2[][] = [
  [
    [-971.7, -812.3],
    [-968.3, -812.2],
    [-967.6, -807],
    [-968.4, -802.2],
    [-978.4, -803.9],
    [-978.3, -801.2],
    [-981, -801.7],
    [-982, -807.4],
    [-973, -807.6],
  ],
  [
    [-1032.7, -815.9],
    [-1029.3, -815.6],
    [-1028.6, -809],
    [-1029.4, -803],
    [-1037.5, -804.3],
    [-1038, -809.4],
    [-1033, -809.6],
  ],
  [
    [-1057.2, -820.9],
    [-1053.8, -820.1],
    [-1052.6, -800],
    [-1051.4, -785.8],
    [-1038, -783.6],
    [-1038.4, -777.7],
    [-1052.2, -779.8],
    [-1055.2, -783],
    [-1056, -800],
    [-1056.5, -810.4],
    [-1060.6, -809],
    [-1074.2, -810.2],
    [-1075, -807.6],
    [-1078.6, -808.2],
    [-1079.3, -813.4],
    [-1072.1, -813.9],
    [-1069.8, -824.1],
    [-1065.3, -823],
    [-1067.3, -814.3],
    [-1058, -814.9],
  ],
]

export default {
  *paint(k) {
    for (const drive of drives) {
      pave(k, drive, -0.034, 'aggregate:#cdb892')
      yield
    }
    for (const line of front) {
      hedge(k, line, 1.9, 1)
      yield
    }
    along(k, gate, 5, (width) => {
      for (const side of [-1, 1]) {
        const post = side * (width / 2 - 0.17)
        k.box(post, 0.85, 0, 0.34, 1.93, 0.34, 'render:#ded9cd')
        k.box(post, 1.86, 0, 0.41, 0.1, 0.41, 'stone:#cfcac1')
        k.box((side * (width - 0.68)) / 4, 0.9, 0, (width - 0.7) / 2, 1.69, 0.09, 'plank:#e2dfd6')
        for (const y of [0.2, 1.65])
          k.box((side * (width - 0.68)) / 4, y, 0.045, (width - 0.7) / 2, 0.11, 0.044, '#d4d3c8')
      }
    })
    for (const line of sides) {
      hedge(k, line, 1.7, 0.8)
      yield
    }
  },
} satisfies Place
