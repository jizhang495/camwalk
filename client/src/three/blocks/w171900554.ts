import {
  archedDoor,
  coat,
  door,
  iron,
  placed,
  range,
  slates,
  type Look,
  type Sash,
} from '../regional/causewayParts'
import { sixtyEight } from '../regional/causewayPlan'
import { stack } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 68 Maids' Causeway, once a greengrocer's shop, beside Fitzroy Lane.
//
// Seen: only its white side wall, under dark slates with a brown bargeboard, at the left edge of the picture on
// https://capturingcambridge.org/barnwell/maids-causeway/66-maids-causeway-midsummer-place/ (undated,
// read on 25 December 2026). The former shop is on the same site.
// Measured: the ridge that runs back from the street, its hipped end and the cross
// range behind, in the Environment Agency survey of 11 December 2019.
// Estimates: the whole front and all openings.
const white = coat('painted:#dfe0e0'),
  look: Look = { brick: white, red: white, stone: '#cfd0ce', frame: '#eceae3' }
const sash = (x: number, low: number, top: number, w = 0.98): Sash => ({ x, w, low, top, cols: 2, rows: 1 })

export default {
  id: sixtyEight.id,
  name: "68 Maids' Causeway",
  view: [952.2, -443.8, 951, -432.9, 3],
  eaves: 5.3,
  roofRise: 2.2,
  mass: (k) => {
    placed(k, sixtyEight, () => {
      const way = archedDoor(1.1, 0.92, 0.2, 2.15)
      range(k, {
        u: [0, 6.6],
        v: [0, 8.2],
        look,
        along: 'v',
        eaves: 5.3,
        ridge: 7.55,
        ends: ['hip', 'plain'],
        hip: 2.4,
        cover: slates,
        board: '#6d5848',
        skip: ['back'],
        sashes: {
          front: [
            sash(1.6, 3.55, 5),
            sash(5, 3.55, 5),
            { x: 4.4, w: 2.1, low: 0.85, top: 2.55, cols: 3, rows: 1 },
          ],
          left: [sash(3, 3.55, 5), sash(6, 1, 2.6)],
          right: [sash(2.2, 3.55, 5), sash(5.6, 3.55, 5), sash(2.2, 1, 2.6)],
        },
        doors: { front: [way] },
        more: {
          front: (w) => {
            door(k, { x: 1.1, w: 0.92, foot: 0.2, top: 2.15, paint: '#34474b', fan: 0.44, style: 'four' })
            k.box(1.1, 0.0, 0.2, 1.15, 0.34, 0.42, 'stone:#8f887b')
            // A plain board where the shop had its name.
            k.box(4.4, 2.86, 0.05, 2.7, 0.3, 0.1, '#d3d2cb')
            k.box(4.4, 3.04, 0.09, 2.85, 0.07, 0.2, '#e3e1d8')
            downpipe(k, w - 0.15, 5.1, 0, iron)
          },
        },
      })
      range(k, {
        u: [-1.8, 6.5],
        v: [8.2, 13],
        look,
        eaves: 5.3,
        ridge: 7.55,
        cover: slates,
        board: '#6d5848',
        sashes: { front: [], back: [sash(2, 3.55, 5), sash(6, 3.55, 5), sash(2, 1, 2.6), sash(6, 1, 2.6)], left: [sash(2.4, 3.55, 5), sash(2.4, 1, 2.6)] }, // prettier-ignore
      })
      // Lower store in the corner between them.
      range(k, { u: [-1.75, 0], v: [6.1, 8.2], look, along: 'v', eaves: [2.6, 3.4], ridge: 3.45, at: -0.05, over: [0.15, 0], ends: ['plain', 'plain'], skip: ['right', 'back'] }) // prettier-ignore
      stack(k, { u: [5.6, 6.3], v: [9.9, 11.1], foot: 6, top: 8.7, brick: coat('gault:#9d8b67'), flare: 0.1, pots: 3, high: 0.5 }) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
