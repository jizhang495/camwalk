import type { BuildingDetail } from './types'
import { walls, threshold } from '../regional/placeParts'
import { deck } from '../regional/observatoryParts'
import { fieldDoor, instrumentWindow, rainpipe, telescopeRoof } from './solarInstruments'

// 29 September 2026, Commons series 12–14. The red door is on the east
// side of the flat-roofed north projection, opposite the paired casements.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_13.jpg
const brick = 'paintedStock:#f5f2e4'
const rail = 'metal:#d9d7cd'
export default {
  id: 'w28950233',
  name: '36″ Telescope Dome',
  partOf: 'w23439371',
  view: [-1597.195, -1058.022, -1603.46, -1058.454, 2.95],
  eaves: 3.09,
  roofRise: 5.26,
  mass(k, site) {
    walls(k, site, 2.81, (face, base, i) => {
      const { w } = face
      const porch = i >= 11 && i <= 13
      const h = porch ? 2.64 : 2.81
      k.box(0, (h + base) / 2, -0.115, w + 0.018, h - base, 0.23, brick)
      if (porch) {
        k.box(0, 2.57, 0.018, w + 0.18, 0.125, 0.305, '#ded9c9')
        k.box(0, 2.685, 0.04, w + 0.28, 0.106, 0.37, rail)
        k.box(0, 2.755, 0.034, w + 0.32, 0.044, 0.404, 'metal:#5a5a54')
      }
      if (i === 11) {
        const step = threshold(k, site, face, -0.41) + 0.05
        fieldDoor(k, -0.41, step, 'enamel:#903630', 2, 2)
        rainpipe(k, -1.22, base, 2.52)
        k.box(0.79, 2.31, 0.035, 0.19, 0.19, 0.092, rail)
        k.cyl(0.79, 2.31, 0.087, 0.064, 0.064, 0.04, '#4c4540', 12, Math.PI / 2)
      }
      if (i === 13) {
        instrumentWindow(k, -0.32, 1.52, 1.246, 0.78, 4, 2)
        k.box(-0.32, 1.91, 0.074, 0.083, 0.743, 0.099, '#e4ded2')
        rainpipe(k, 1.28, base, 2.51)
      }
      // Round shuttered openings, one on each side of the drum.
      if (i === 5 || i === 17) {
        k.cyl(0, 2.41, 0.048, 0.34, 0.34, 0.132, rail, 20, Math.PI / 2)
        k.cyl(0, 2.41, 0.114, 0.308, 0.308, 0.036, 'metal:#383731', 20, Math.PI / 2)
        k.box(0, 2.41, 0.141, 0.029, 0.603, 0.043, 'metal:#746e63')
        k.box(0, 1.94, 0.07, 0.65, 0.064, 0.174, 'stone:#d5d0bc')
      }
      if (i === 2) rainpipe(k, -0.47, base, 2.88)
    })
    deck(k, site.points, 2.65)
    k.cyl(-1605, 2.99, -1058.95, 0.096, 0.096, 0.71, 'metal:#727577', 10)
    k.cyl(-1605, 3.32, -1058.95, 0.121, 0.121, 0.112, rail, 10)
    k.at(-1605.45, 3.56, -1053, 0, () => {
      k.cyl(0, -0.643, 0, 4.732, 4.732, 0.355, '#eae7da', 32)
      k.cyl(0, -0.786, 0, 4.76, 4.76, 0.058, 'metal:#bebdb3', 32)
      telescopeRoof(k, 4.8, 4.67, 0.1)
    })
    return true
  },
} satisfies BuildingDetail
