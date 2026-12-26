import type { BuildingDetail } from './types'
import { plainSash, sashWindow } from './sashWindow'
import { deck, dome, doubleDoor } from '../regional/observatoryParts'
import { walls, pave } from '../regional/placeParts'

// The CUAS guide (April 2025, p.2) shows a dark segmented dome,
// a pale surround and a red door between two large divided windows.
// https://cuastronomy.co.uk/obsguide2025.pdf
const stock = 'stock:#e0c49e',
  cream = 'portland:#eadfc7'
const model: BuildingDetail = {
  id: 'w137226447',
  name: 'Northumberland Telescope',
  partOf: 'w23439371',
  view: [-1588, -1129, -1580.8, -1135.9, 3.98],
  eaves: 4.12,
  roofRise: 4.32,
  mass(k, site) {
    walls(k, site, 4.12, ({ w, h }, base, i) => {
      k.box(0, (h + base) / 2, -0.095, w + 0.01, h - base, 0.19, stock)
      k.box(0, 0.265, 0, w + 0.09, 0.36, 0.17, 'brick:#88654f')
      k.box(0, h - 0.19, 0, w + 0.21, 0.18, 0.23, cream)
      k.box(0, h - 0.05, 0, w + 0.23, 0.1, 0.26, 'metal:#666562')
      if (i === 5) {
        for (const side of [-1, 1]) {
          k.box(side * (w / 2 - 0.22), 2.12, 0.02, 0.42, 3.59, 0.18, stock)
          k.box(side * 1.6, 2.12, 0.02, 0.38, 3.59, 0.18, stock)
          sashWindow(k, side * 3.69, 2.05, 0.028, 1.91, 2.28, 3)
          k.box(side * 3.69, 0.857, 0.04, 2.14, 0.126, 0.25, cream)
          k.box(side * 3.69, 3.31, 0.025, 2.19, 0.22, 0.14, 'stock:#d5b18a')
        }
        k.at(0, 0.1, 0.06, 0, () => doubleDoor(k, 1.53, 2.41, cream))
        for (const side of [-1, 1]) k.box(side * 1.01, 1.32, 0.17, 0.27, 2.66, 0.43, cream)
        k.box(0, 2.81, 0.18, 2.51, 0.27, 0.49, cream)
        k.box(0, 3.01, 0.21, 2.75, 0.15, 0.57, 'stone:#c2ba9f')
      } else if (i !== 2) {
        const bays = i === 1 ? 1 : 2
        for (let j = 0; j < bays; j++) plainSash(k, ((j + 0.5) / bays - 0.5) * w, 2.18, 0.013, 1.18, 1.68)
      }
    })
    deck(k, site.points, 4.12)
    k.at(-1580.89, 4.56, -1140.26, 0.25, () => {
      k.cyl(0, -0.36, 0, 4.13, 4.13, 0.34, 'metal:#4e5459', 32)
      dome(k, 4.26, 3.85, 'metal:#464c51', 'metal:#828480')
    })
    // Short apron meeting the south side path w23428884.
    if (k.scope !== 'building')
      pave(
        k,
        [
          [-1580.19, -1135.86],
          [-1578.12, -1135.87],
          [-1578.11, -1130.96],
          [-1580.18, -1129.84],
        ],
        0.019,
        'flags:#c4bba8'
      )
    return true
  },
}
export default model
