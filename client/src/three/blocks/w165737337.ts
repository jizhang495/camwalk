import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { iron, stone } from './garretWindows'
import { plainSash } from './sashWindow'
import { downpipe, lead, panel } from './trinityHall'

// Flat-roofed return behind staircase H. Clare's north-range photographs
// look east across the Lodge, with only the south end of this wall clear.
const stock = 'stock:#c5b39d',
  weathered = 'stock:#ab9982',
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

function yardLight(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.016, w + 0.16, h + 0.172, 0.087, '#645949')
  k.box(x, y, 0.064, w, h, 0.068, 'metal:#837c6b')
  k.box(x, y, 0.099, w - 0.105, h - 0.104, 0.029, 'glass:#343c40')
  for (const s of [-1, 0, 1]) k.box(x + (s * w) / 4, y, 0.12, 0.047, h - 0.056, 0.052, '#726f64')
  k.box(x, y - h / 2 - 0.075, 0.083, w + 0.259, 0.138, 0.223, 'stone:#cec6b5')
}

export default {
  id: 'w165737337',
  name: 'Trinity Hall · Yard behind Avery Court',
  view: [-146.609, -148.802, -143.27, -152.775, 3.195],
  wall: stock,
  roof: 'metal:#55534f',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x > -140) return true
    k.box(0, h + 0.035, -0.046, w, 0.119, 0.222, stock)
    k.box(0, h + 0.123, -0.041, w + 0.026, 0.077, 0.311, 'metal:#aaa697')
    k.box(0, h - 0.098, 0.033, w, 0.152, 0.122, 'stone:#d5cdbd')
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
      // Broad dark lights at the Clare end. The Lodge hides the door
      // end and scaffolding obscures the precise divisions in the glass.
      yardLight(k, 3.476, 4.988, 3.426, 1.586)
      yardLight(k, 3.072, 2.139, 4.238, 0.934)
      louvre(k, -5.118, 2.124, 1.062)
      const door = -2.253
      k.box(door, 1.326, 0.041, 1.718, 2.691, 0.091, stone)
      k.box(door, 1.236, 0.106, 1.361, 2.511, 0.103, '#495047')
      k.box(door, 1.847, 0.157, 1.137, 0.965, 0.034, 'glass:#4e5955')
      k.box(door, 1.847, 0.184, 0.058, 0.967, 0.042, '#626354')
      for (let i = -3; i <= 3; i++) k.box(door + i * 0.154, 0.691, 0.158, 0.132, 1.111, 0.033, '#595d4d')
      k.box(door + 0.461, 1.184, 0.198, 0.134, 0.036, 0.083, iron)
      k.box(door, 2.719, 0.144, 1.903, 0.117, 0.407, lead)
      for (const u of [-6.439, 6.364]) downpipe(k, u, h)
    } else {
      light(k, -1.99, 5.318, 1.441, 1.366)
      light(k, 1.229, 5.318, 1.441, 1.366)
      louvre(k, 1.218, 2.115, 1.246)
      downpipe(k, 3.424, h)
    }
    return true
  },
} satisfies BuildingDetail
