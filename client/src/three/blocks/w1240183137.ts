import type { BuildingDetail } from './types'
import { counter, lining } from './displayJoinery'
import { cool, frame, island, lights, orange, slidingPair, steel, storeName } from './coldhamsDisplays'
import { panel } from '../wallPanel'
import type { Kit } from '../kit'

// Coldhams Lane petrol station. The forecourt road w1419714667 and the
// fuel marker face edge 2, opposite the rear service lane. EA eaves 3.6 m.
// Sign proportions, sliding entrance, news rack and counter are estimates.
// https://stores.sainsburys.co.uk/0126/coldhams-lane-petrol-station
// https://streetguide.co.uk/fuel-prices/station/SAI-SAI-CB13HP
function kiosk(k: Kit) {
  lining(k, 10.16, 2.95, 9.4, '#eee9d8', '#c3bbb1')
  // Tills face the pumps and the queue alongside the shared snack island.
  k.at(-3.14, 0, -3.69, Math.PI / 2, () => counter(k, 2.85, '#625455', '#e2d9c9'))
  k.sign(-3.14, 2.12, -2.25, 1.89, 0.38, 'Pay here', '#67354b', '#fffbeb')
  for (const x of [-3.93, -2.35]) k.box(x, 2.62, -2.25, 0.018, 0.66, 0.018, steel)
  island(k, 0.75, -3.33, 3.18, 2, 1.34)

  // Press and motoring shelves flank the doors. Chilled cases and the
  // self-serve coffee machine stop short of the stockroom behind them.
  const drinks = ['#337767', '#ad4141', '#83a7ad', '#d98629', '#c1d5e3']
  k.at(4.7, 0, -4.96, -Math.PI / 2, () => {
    for (const x of [-1.38, 1.38]) shelvesAt(k, x, drinks)
    k.sign(1.38, 2.32, 0.14, 2.67, 0.36, 'Meal deal', '#703551', '#fffef6')
    for (let row = 0; row < 2; row++) {
      const y = 0.2 + row * 0.419
      k.box(3.54, y, 0, 1.55, 0.077, 0.339, frame)
      for (let j = 0; j < 3; j++) {
        const u = 3.54 + (j - 1) * 0.48
        k.box(u, y + 0.217, 0.024, 0.44, 0.356, 0.162, '#f1ede5')
        panel(k, u, y + 0.334, 0.109, 0.44, 0.094, drinks[(j + row) % 5])
        panel(k, u, y + 0.183, 0.109, 0.193, 0.128, '#626878')
      }
    }
  })
  k.at(-4.71, 0, -6.79, Math.PI / 2, () => shelvesAt(k, 0, ['#353734', '#c79b30', '#335788']))
  k.at(0, 0, -8.87, 0, () => {
    shelvesAt(k, -0.99, ['#ad703e', '#df9e5a', '#c2874e', '#edce97'])
    shelvesAt(k, 1.79, drinks)
    k.box(-3.19, 0.88, 0, 0.886, 1.76, 0.74, '#872137')
    k.sign(-3.19, 1.6, 0.38, 0.78, 0.16, 'COSTA', 'transparent', '#fffaf3')
    panel(k, -3.19, 1.137, 0.377, 0.658, 0.684, '#222121')
    panel(k, -3.19, 1.342, 0.385, 0.355, 0.184, cool)
    k.box(-3.19, 0.837, 0.448, 0.654, 0.061, 0.195, steel)
    k.cyl(-3.19, 0.949, 0.463, 0.058, 0.042, 0.153, '#f6eee3', 8)
  })
}

function shelvesAt(k: Kit, x: number, stock: string[]) {
  k.box(x, 1.045, 0, 2.733, 2.09, 0.333, frame)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 5; i++)
      panel(k, x + (i - 2) * 0.532, 0.348 + j * 0.492, 0.17, 0.508, 0.414, stock[(i + j) % stock.length])
  k.box(x, 2.087, 0.17, 2.67, 0.03, 0.039, cool)
}

export default {
  id: 'w1240183137',
  name: 'Sainsbury’s Petrol Station, Brooks Road',
  view: [2728.3, 391.8, 2816.75, 422.7, 1.81],
  wall: 'stock:#d8bc98',
  roof: 'metal:#999996',
  roofRise: 0,
  eaves: 3.6,
  shopOpenings: [{ from: [2819.4, 418.2], to: [2814.1, 427.2], span: [0.05, 0.95], head: 2.66 }],
  facade(k, { a, w }) {
    k.box(0, 3.53, 0.009, w + 0.04, 0.14, 0.08, steel)
    if (a[0] !== 2819.4) return true
    const end = 0.45 * w
    lights(k, -end, -0.891, 3, 2.66, 0.382)
    lights(k, 0.891, end, 3, 2.66, 0.382)
    slidingPair(k, 0, 1.782, 2.66)
    k.box(0, 3.06, 0.105, w, 0.8, 0.23, 'enamel:#f6f4ed')
    k.box(0, 2.69, 0.227, w, 0.06, 0.025, orange)
    storeName(k, 3.09, 0.234, 3.86)
    kiosk(k)
    return true
  },
} satisfies BuildingDetail
