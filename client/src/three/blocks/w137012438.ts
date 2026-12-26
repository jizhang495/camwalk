import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { type Hole, band, lining, panel, pierced } from '../regional/libraryParts'
import { flatCap, grid } from '../regional/parkSideLights'
import { threshold, walls } from '../regional/placeParts'

// The fire service asset list records four appliance bays. Keep the broad
// apron clear. The upper flats and their recessed strips continue round
// to the much taller independent corner footprint w992027356.
const stone = 'stone:#d8cbb5',
  bronze = 'metal:#76675a',
  scarlet = 'metal:#a4332c'
const glass = 'glass:#3e5058',
  frame = 'metal:#454847'

function appliance(k: Kit, holes: Hole[], x: number, y: number) {
  const opening: Hole = [x - 2.29, x + 2.29, y, 4.35]
  holes.push(opening)
  lining(k, opening, 0, -0.38, bronze)
  panel(k, x - 2.29, x + 2.29, y, 4.35, scarlet, -0.38)
  for (let j = 0; j < 4; j++) {
    const c = x + 1.13 * (j - 1.5)
    panel(k, c - 0.485, c + 0.485, y + 0.62, 4.19, glass, -0.35)
    for (const h of [1.51, 2.42, 3.34]) {
      k.box(c, h, -0.333, 0.99, 0.078, 0.07, scarlet)
    }
    k.box(c - 0.566, (4.35 + y) / 2, -0.332, 0.049, 4.35 - y, 0.083, 'metal:#752e2a')
    panel(k, c - 0.5, c + 0.5, y + 0.43, y + 0.51, '#d9ccb2', -0.33)
  }
  k.box(x, y, -0.12, 4.63, 0.074, 0.68, 'stone:#a0988b')
}

const station: BuildingDetail = {
  id: 'w137012438',
  name: 'Cambridge Fire Station',
  view: [895.4, 137.58, 902.3, 124.7, 5.4],
  eaves: 12.2,
  roofRise: 0,
  wall: stone,
  roof: 'metal:#757675',
  mass(k, site) {
    flatCap(k, site, 12.2, 'metal:#777474')
    walls(k, site, 12.2, (face, base, i) => {
      const { w } = face,
        holes: Hole[] = []
      if (i === 0 || i === 1) {
        panel(k, -w / 2, w / 2, base, 12.2, stone)
        return
      }
      const count = i === 4 ? 11 : i === 2 ? 10 : 7
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        const half = (w / count) * 0.414
        for (const y of [5.48, 8.88]) {
          grid(k, holes, [x - half, x + half, y, y + 2.64], 3, 1, frame, bronze, glass, 0.31)
          band(k, x - half - 0.06, x + half + 0.06, y - 0.09, y, 0.073, bronze)
          if (i === 4 && j % 3 !== 1) {
            k.box(x, y + 0.97, 0.096, half * 2 + 0.07, 0.045, 0.06, frame)
            for (let b = -6; b <= 6; b++) {
              const u = x + (half * b) / 6
              panel(k, u - 0.018, u + 0.018, y, y + 0.97, frame, 0.097)
            }
          }
        }
      }
      band(k, -w / 2, w / 2, 5.1, 5.4, 0.15, stone)
      band(k, -w / 2, w / 2, 8.52, 8.76, 0.12, stone)
      band(k, -w / 2, w / 2, 11.91, 12.29, 0.14, stone)
      band(k, -w / 2, w / 2, 12.29, 12.38, 0.15, bronze)
      if (i === 4) {
        for (let j = 0; j < 4; j++) {
          const x = -12.82 + j * 5.34
          appliance(k, holes, x, threshold(k, site, face, x))
        }
        band(k, -15.6, 5.99, 4.42, 5.1, 0.22, bronze)
        k.sign(-4.82, 4.75, 0.234, 10.7, 0.52, 'CAMBRIDGE FIRE STATION', 'transparent', '#f5f0db')
        for (let j = 0; j < 3; j++) {
          const x = 7.96 + j * 3.56,
            s = j === 1 ? threshold(k, site, face, x) : 0.47
          grid(k, holes, [x - 1.51, x + 1.51, s, 4.34], 2, 2, frame, bronze, glass, 0.27)
          if (j === 1) {
            k.box(x, s, -0.045, 3.11, 0.076, 0.58, stone)
            for (const side of [-1, 1]) k.box(x + 0.13 * side, s + 1.11, -0.14, 0.054, 0.77, 0.09, stone)
          }
        }
        band(k, 9.55, 13.52, 3.01, 3.2, 0.96, bronze)
        // Recessed metal attic behind a stone parapet.
        k.box(-0.57, 13.64, -10.9, 31.42, 2.88, 15.1, bronze)
        for (let j = 0; j < 10; j++) {
          const x = -14.29 + j * 3.05
          k.box(x, 13.72, -3.32, 2.42, 2.04, 0.085, glass)
          k.box(x, 13.72, -3.27, 0.074, 2.04, 0.091, frame)
        }
        k.box(-0.57, 15.14, -10.9, 31.94, 0.24, 15.59, frame)
      } else {
        for (let j = 0; j < count; j++) {
          const x = w * ((j + 0.5) / count - 0.5)
          if (i === 2 && j > 3 && j < 8) continue
          const s = j === 1 ? threshold(k, site, face, x) : 1.1
          grid(k, holes, [x - 1.19, x + 1.19, s, 3.85], 2, 2, frame, stone, glass)
        }
      }
      pierced(k, [-w / 2, w / 2], [base, 12.2], holes, stone)
    })
    return true
  },
}
export default station
