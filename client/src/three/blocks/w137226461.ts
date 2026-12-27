import { deck } from '../regional/observatoryParts'
import { pitched, sheet, threshold, walls } from '../regional/placeParts'
import { fieldDoor, hutBoards, instrumentWindow, rainpipe } from './solarInstruments'
import type { BuildingDetail } from './types'

// North-west view, 29 Sep 2026. The white nine-light door is on the
// chamfer. A second door opens onto the path along the west.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_09.jpg
const white = '#e2ded2',
  lead = 'metal:#94aea2'
export default {
  id: 'w137226461',
  name: 'Spectrograph Huts, north bay',
  partOf: 'w23439371',
  view: [-1573.56, -1023.65, -1561.34, -1023.65, 1.53],
  eaves: 2.77,
  roofRise: 1.044,
  mass(k, site) {
    walls(k, site, 2.77, (face, base, i) => {
      const { w } = face
      const bay = i >= 2 && i <= 6
      const h = bay ? 2.622 : 2.77
      hutBoards(k, w, base, h, 0.373)
      if (bay) {
        // Lower polygonal roof tucked beneath the hip of the long hut.
        k.box(0, h - 0.061, 0.031, w + 0.166, 0.118, 0.227, white)
        k.box(0, h + 0.018, 0.053, w + 0.134, 0.056, 0.246, lead)
      }
      k.at(0, 0, 0.032, 0, () => {
        if (i === 4) instrumentWindow(k, 0, 1.253, 1.202, 1.154, 2, 1)
        if (i === 5 || i === 8) {
          const x = i === 5 ? 0 : -2.867
          const y = threshold(k, site, face, x) + 0.323
          fieldDoor(k, x, y, white, i === 5 ? 3 : 1, i === 5 ? 3 : 1)
          k.box(x, y - 0.235, 0.082, 1.217, 0.231, 0.25, 'stone:#a79981')
        }
        if (i === 8 || i === 0) {
          const x = i === 8 ? 1.586 : -1.661
          instrumentWindow(k, x, 1.307, 1.346, 1.129, 2, 1)
          // Closed white shutters on the long sides.
          for (const s of [-1, 1]) {
            k.box(x + s * 0.31, 1.873, 0.113, 0.601, 1.047, 0.053, '#c7c3b9')
            for (const y of [1.521, 2.212]) k.box(x + s * 0.31, y, 0.147, 0.596, 0.069, 0.04, white)
          }
        }
        if (i === 6 || i === 2 || i === 0 || i === 8) rainpipe(k, w / 2 - 0.173, base, h - 0.16)
      })
    })
    deck(k, site.points, 2.58)
    k.box(-1558.46, 2.667, -1029.285, 4.574, 0.202, 0.209, '#493b33')
    const bay = site.points.slice(2, 8)
    bay.forEach(([x, z], i) => {
      const [u, v] = bay[(i + 1) % bay.length]
      sheet(
        k,
        [
          [x, 2.624, z],
          [u, 2.624, v],
          [-1558.49, 2.99, -1029.975],
        ],
        lead
      )
    })
    k.at(-1558.5, 0, -1023.65, Math.PI / 2, () =>
      pitched(k, {
        w: 5.662,
        d: 2.9,
        eaves: 2.77,
        ridge: 3.814,
        finish: 'slate:#8d8b88',
        wall: '#4b3930',
        over: 0.215,
        hips: [2.838, 2.838],
        trim: white,
      })
    )
    return true
  },
} satisfies BuildingDetail
