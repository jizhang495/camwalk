import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { iron, stone } from './garretWindows'
import { plainSash } from './sashWindow'
import { downpipe, lead, panel } from './trinityHall'

// Lower flat-roofed return behind staircase H. The maps place the yard
// beside the Lodge. The yard joinery and the back wall are estimates.
const stock = 'stock:#d9ccb3',
  weathered = 'stock:#b7aa94',
  paint = '#ded8ca'

function light(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.027, w + 0.135, h + 0.13, 0.116, '#776e5c')
  plainSash(k, x, y, 0.09, w, h)
  panel(k, x, y, 0.152, 0.042, h - 0.077, paint)
  k.box(x, y + h / 2 + 0.135, 0.067, w + 0.314, 0.19, 0.149, weathered)
  k.box(x, y - h / 2 - 0.089, 0.098, w + 0.266, 0.123, 0.232, stone)
}

function louvre(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.032, w, 0.54, 0.095, '#4c4941')
  for (let i = -2; i <= 2; i++) k.box(x, y + i * 0.092, 0.088, w - 0.067, 0.061, 0.104, lead, 0.493)
}

export default {
  id: 'w165737337',
  name: 'Trinity Hall · Yard behind Avery Court',
  view: [-146.609, -148.802, -143.27, -152.775, 3.195],
  wall: stock,
  roof: 'metal:#86847e',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x > -140) return true
    k.box(0, h + 0.082, -0.046, w, 0.241, 0.222, stock)
    k.box(0, h + 0.253, -0.041, w + 0.026, 0.121, 0.357, stone)
    k.box(0, h - 0.395, 0.033, w, 0.159, 0.122, weathered)
    k.box(0, 0.363, 0.023, w, 0.768, 0.081, weathered)
    k.box(0, 0.769, 0.048, w, 0.111, 0.152, 'stone:#b4a081')
    if (z > -154) {
      // The private path continues beside Clare. Keep this flank largely
      // closed at eye level and turn the entrance into the yard instead.
      downpipe(k, -3.431, h)
      for (const u of [-1.938, 0.368, 2.745]) light(k, u, 5.058, 1.113, 1.669)
      for (const u of [-1.938, 0.368]) light(k, u, 2.458, 1.124, 0.787)
      louvre(k, 2.749, 1.291, 0.878)
      k.box(1.789, 1.762, 0.082, 0.468, 0.621, 0.158, 'metal:#979385')
      k.box(1.789, 0.719, 0.083, 0.064, 1.466, 0.091, iron)
    } else if (w > 10) {
      for (const u of [-5.093, -2.253, 0.702, 3.406, 5.748]) {
        light(k, u, 5.032, 1.282, 1.78)
        if (u > 0) light(k, u, 1.924, 1.282, 1.684)
      }
      louvre(k, -5.118, 2.124, 1.062)
      const door = -2.253
      k.box(door, 1.326, 0.041, 1.718, 2.691, 0.091, stone)
      k.box(door, 1.236, 0.106, 1.361, 2.511, 0.103, '#495047')
      k.box(door, 1.847, 0.157, 1.137, 0.965, 0.034, 'glass:#4e5955')
      k.box(door, 1.847, 0.184, 0.058, 0.967, 0.042, '#626354')
      for (let i = -3; i <= 3; i++) k.box(door + i * 0.154, 0.691, 0.158, 0.132, 1.111, 0.033, '#595d4d')
      k.box(door + 0.461, 1.184, 0.198, 0.134, 0.036, 0.083, iron)
      k.box(door, 2.719, 0.144, 1.903, 0.117, 0.407, lead)
      for (const u of [-6.439, 4.712]) downpipe(k, u, h)
    } else {
      light(k, -1.99, 5.318, 1.441, 1.366)
      light(k, 1.229, 5.318, 1.441, 1.366)
      louvre(k, 1.218, 2.115, 1.246)
      downpipe(k, 3.424, h)
    }
    return true
  },
  extra(k, _, h) {
    k.at(-142.994, h, -159.317, -0.038, () => {
      for (const z of [-3.366, 2.081]) {
        k.box(0, 0.127, z, 2.184, 0.267, 2.642, lead)
        k.box(0, 0.282, z, 1.981, 0.074, 2.418, 'glass:#68726e')
        k.box(0, 0.336, z, 0.086, 0.074, 2.497, lead)
      }
    })
  },
} satisfies BuildingDetail
