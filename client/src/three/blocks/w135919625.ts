import type { Kit } from '../kit'
import { panel } from '../regional/millPanels'
import { bistro, counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// D10 B291, 150B Scotland Road. The covered terrace and screen
// are in scotlandRoadCafe. The double door turns onto w135919639.
// https://www.geograph.org.uk/photo/7815959
const white = '#ece8dc'
const frame = 'metal:#403630'
const oak = 'weatheredOak:#816044'
const head = 2.663

function dining(k: Kit) {
  k.at(3.168, 0, -0.052, 0, () => lining(k, 6.203, 2.727, 4.441, '#9a886f', 'slate:#625b52'))
  k.at(2.223, 0, -3.416, 0, () => counter(k, 3.48, oak, '#e5dfd1'))
  for (const x of [1.642, 3.136]) {
    k.box(x, 1.972, -4.353, 1.341, 0.784, 0.053, '#293230')
    for (let i = 0; i < 5; i++)
      panel(k, x - 0.062, 2.187 - i * 0.11, -4.323, 0.916 - i * 0.059, 0.024, '#cabd96')
  }
  k.box(4.864, 1.036, -4.031, 1.237, 2.082, 0.744, 'metal:#62594f')
  for (let i = 0; i < 4; i++) {
    k.box(4.864, 0.591 + i * 0.391, -3.656, 1.121, 0.319, 0.038, 'glass:#9bb0b0')
    k.box(4.864, 0.682 + i * 0.391, -3.616, 1.089, 0.033, 0.059, 'light:#f5e8ce')
  }
  for (const x of [1.28, 3.222, 5.167]) {
    k.at(x, 0, -1.071, 0, () => bistro(k, oak, '#4e4240'))
    k.cyl(x, 2.484, -1.069, 0.015, 0.015, 0.483, frame, 6)
    k.cyl(x, 2.263, -1.069, 0.074, 0.198, 0.166, frame, 10)
    k.cyl(x, 2.154, -1.069, 0.087, 0.054, 0.089, 'light:#ffd495', 8)
  }
}

function window(k: Kit, w: number) {
  dining(k)
  panel(k, w / 2, 1.604, -0.029, w - 0.061, 2.022, 'plateGlass:#8c999a')
  k.box(w / 2, 0.288, 0.017, w, 0.797, 0.145, oak)
  for (let x = 0.084; x < w; x += 0.184) k.box(x, 0.315, 0.102, 0.162, 0.732, 0.045, 'weatheredOak:#8f6648')
  k.box(w / 2, 0.741, 0.068, w, 0.086, 0.224, frame)
  for (const x of [0.061, 2.438, 4.681, w - 0.059]) k.box(x, 1.703, 0.005, 0.055, 1.951, 0.114, frame)
  k.box(w / 2, 2.595, 0.052, w, 0.164, 0.145, frame)
  k.box(w / 2, 3.102, 0.065, w, 1.043, 0.227, 'weatheredOak:#9e8a78')
  for (let i = 0; i < 32; i++)
    k.box(
      ((i + 0.5) * w) / 32,
      3.157,
      0.196,
      w / 32 - 0.014,
      1.054,
      0.069,
      i % 3 ? 'weatheredOak:#ad9a85' : 'weatheredOak:#948271'
    )
}

function casement(k: Kit, x: number) {
  const y = 4.513
  panel(k, x, y, 0.032, 1.354, 1.612, 'glass:#8f9390')
  for (const u of [-0.665, 0, 0.665]) k.box(x + u, y, 0.062, 0.059, 1.656, 0.086, white)
  for (const h of [-0.784, 0.276, 0.786]) k.box(x, y + h, 0.076, 1.333, 0.062, 0.102, white)
  k.box(x, y - 0.868, 0.091, 1.489, 0.092, 0.209, 'stone:#c6ba9d')
}

export default {
  id: 'w135919625',
  name: 'CB4 Café',
  view: [1949.929, -1821.117, 1946.978, -1814.634, 1.722],
  wall: 'stock:#d8c49f',
  roof: 'concreteTile:#9b624c',
  eaves: 5.526,
  roofRise: 2.346,
  shopOpenings: [{ from: [1950.4, -1813.1], to: [1944.6, -1815.7], head }],
  facade(k, { a, w }) {
    k.box(0, 5.475, 0.084, w + 0.177, 0.108, 0.244, white)
    if (a[0] === 1950.4) {
      k.at(-w / 2, 0, 0, 0, () => {
        window(k, w)
        casement(k, 1.714)
        casement(k, 4.349)
        k.box(0.168, 4.647, 0.142, 0.207, 0.279, 0.272, '#847564')
        k.box(0.168, 4.672, 0.243, 0.135, 0.235, 0.118, '#e6d5af')
      })
      return true
    }
    if (a[0] === 1944.6) return true
    if (w > 7) {
      casement(k, 0.219)
      k.box(w / 2 - 0.107, 2.729, 0.084, 0.088, 5.516, 0.113, '#373739')
      return true
    }
    casement(k, 0.995)
    casement(k, -1.127)
    return true
  },
} satisfies BuildingDetail
