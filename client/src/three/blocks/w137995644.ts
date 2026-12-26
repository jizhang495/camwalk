import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, side } from '../regional/catharineParts'
import { ridged } from '../regional/clareCourtParts'
import { cased, tar, whiteBrick, whiteStack } from '../regional/clareWhiteHouses'
import { door } from '../regional/clareDoor'
import { lights, onFront, sill, type Bands, type Site } from '../regional/gwydirParts'
import { coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 1 Chesterton Lane, the lodge at the drive of Castle Court. It was Clare House on the
// Ordnance Survey map of the 1880s.
// Seen: the corner of the lane and the drive in the Cambridge Historic Core Appraisal 2016,
// https://www.greatercambridgeplanning.org/media/1488/historic-core-appraisal-2016-chesterton-lane.pdf ,
// page 2: white painted brick on a black plinth, two sashes to the lane, a
// dark window of many panes to the drive, mossy slates and two white chimneys.
// Measured: hipped roof and back wing in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the west side and the walls round the yard, with the door there.
const slates = coat('slate:#6b665a'),
  gutter = '#1f2123'

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s
  const y = s.grade(w - 1, 0.6) + 0.35,
    eaves = y + 3.05,
    bands: Bands = [
      [y + 0.42, tar],
      [99, whiteBrick],
    ]
  const window = (x: number) => cased(x, 1.28, y + 1.02, y + 2.7, { panes: 3, rows: 2, casing: '#d9d6cd' })
  side(k, s, p[2], p[3], { tops: eaves, bands, items: [window(5.5), window(11.75)] }, () => {
    for (const x of [5.5, 11.75]) {
      k.box(x, y + 0.98, 0.05, 1.5, 0.09, 0.18, '#2a2b2c')
      k.box(x, y + 0.12, 0.012, 0.75, 0.42, 0.03, '#15161a')
    }
    downpipe(k, 2.8, s.grade(2.8, 0.3), eaves - 0.2, 0.07, gutter)
    downpipe(k, w - 0.12, s.grade(w, 0.3), eaves - 0.2, 0.07, gutter)
  })
  side(k, s, p[3], p[4], {
    tops: eaves,
    bands,
    items: [
      {
        from: 2.3,
        to: 3.55,
        low: y + 1.1,
        top: y + 2.65,
        deep: 0.09,
        paint: (kit, o) => {
          lights(kit, o, { frame: '#3a3029', parts: 3, bars: 4 })
          sill(kit, o, '#2a2b2c')
        },
      },
    ],
  }, () => k.cyl(4.55, y + 1.55, 0.02, 0.13, 0.13, 0.03, '#23262b', 14, Math.PI / 2)) // prettier-ignore
  side(k, s, p[4], p[5], {
    tops: eaves,
    bands,
    items: [
      cased(1.5, 1.05, y + 1, y + 2.45, { casement: 2 }),
      {
        from: 3.7,
        to: 4.65,
        top: y + 2.35,
        deep: 0.12,
        paint: (kit, o) => door(kit, o, { paint: '#24282b', frame: '#e9e6dd', over: 0.3 }),
      },
    ],
  }) // prettier-ignore
  side(k, s, p[5], p[6], {
    tops: eaves - 0.1,
    bands,
    items: [cased(2.4, 1.05, y + 1, y + 2.4, { casement: 2 })],
  })
  side(k, s, p[6], p[7], { tops: eaves - 0.1, bands, items: [cased(2.6, 1.05, y + 1, y + 2.4), cased(6.2, 1.05, y + 1, y + 2.4)] }) // prettier-ignore
  side(k, s, p[7], p[0], { tops: eaves - 0.1, bands, items: [cased(2.2, 1.05, y + 1, y + 2.4), cased(5.9, 1.05, y + 1, y + 2.4)] }) // prettier-ignore
  side(k, s, p[0], p[1], { tops: eaves, bands })
  side(k, s, p[1], p[2], { tops: eaves, bands, items: [cased(2.5, 1.05, y + 1.02, y + 2.6)] })
  const roof = { paint: slates, trim: '#e4e1d8', gutter, cap: '#6d6a62', out: 0.26 }
  ridged(k, s, { ...roof, from: 0, to: w, near: 0, far: p[4][1] - 0.05, eaves, ridge: y + 5.5, hips: [3.9, 3.9], over: [0.26, 0.26] }) // prettier-ignore
  ridged(k, s, { ...roof, turn: true, from: p[6][1] - 0.1, to: -4.5, near: p[5][0] - 0.05, far: p[0][0], eaves: eaves - 0.1, ridge: y + 4.95, hips: [3.6, 0], over: [0.2, 0] }) // prettier-ignore
  whiteStack(k, 11.7, -4.3, y + 3.6, y + 7.1, { w: 0.66, d: 0.66, pots: 1, cap: '#3a3a3a' })
  whiteStack(k, 5.8, -6.2, y + 4, y + 6.7, { w: 0.6, d: 0.6, pots: 1, cap: '#3a3a3a' })
}

export default {
  id: 'w137995644',
  name: '1 Chesterton Lane',
  partOf: 'w137995633',
  view: [-99.8, -837.2, -110.5, -837.6, 2.2],
  wall: whiteBrick.tint,
  roof: slates.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 8) return false
    onFront(k, b, 2, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
