import { foundationLevel } from '../foundations'
import { dormer } from '../regional/homeModern'
import { frame, plate } from '../regional/magdaleneRiver'
import { outline } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// No. 151 across the drive from the Marque. Mr Ignavy, 14 March 2026.
// https://www.geograph.org.uk/photo/8271460
// The ground floor and tiled slope are part of the plan on w594768855.
// Estimate the two box dormers from the low eave on the 8 m front.
export default {
  id: 'w172139893',
  name: '151 Hills Road',
  view: [1307.6, 1746.2, 1315.7, 1743.15, 3.34],
  eaves: 6.1,
  roofRise: 2.4,
  extra(k, site) {
    const a = site.points[9],
      b = site.points[0]
    along(k, a, b, (w) => {
      for (const u of [2.53, 5.88]) {
        dormer(k, {
          u,
          w: 1.68,
          low: 4.14,
          high: 1.21,
          lights: 3,
          v: 1.46,
          back: 3.76,
          foot: 3.89,
          frame: '#492520',
          wall: 'render:#eee9dd',
          glazing: 'plain',
          seed: Math.round(u * 23),
          far: false,
        })
      }

      // Spring the segmental fanlight from the shared door's actual head.
      const [px, pz] = frame(a, b).world([0, 0.4])
      const step = k.scope === 'district' ? walkHeight(px, pz) - foundationLevel(site) + 0.06 : 0.03
      const x = w / 2
      const head = step + 2.24
      const surround = '#39231f'
      plate(k, outline({ x, sill: head - 0.035, w: 2.35, h: 0.43, arch: 0.36 }), [], surround, 0.025)
      plate(k, outline({ x, sill: head + 0.032, w: 2.19, h: 0.299, arch: 0.28 }), [], 'glass:#667677', 0.032)
      for (const s of [-1, 1]) {
        k.box(x + s * 1.137, step + 1.12, 0.009, 0.076, 2.24, 0.074, surround)
        k.box(x + s * 0.495, head + 0.138, 0.04, 0.038, 0.248, 0.024, surround)
      }
      k.sign(x - 1.32, step + 2.04, 0.023, 0.253, 0.171, '151', 'transparent', '#392b25', 0, {
        height: 0.92,
        weight: 600,
        border: false,
      })
    })
  },
} satisfies BuildingDetail
