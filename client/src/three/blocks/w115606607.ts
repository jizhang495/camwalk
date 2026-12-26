import { arched, cornice } from '../regional/pumpingStationLights'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Steam engine house, three bays with a centre entrance towards the yard.
// Historic England 1006896 amended 10 August 2026. The roof lantern and
// the taller lights distinguish it from the lower addition on Riverside.
// https://historicengland.org.uk/listing/the-list/list-entry/1006896
export default {
  id: 'w115606607',
  name: 'Museum of Technology steam engine house',
  partOf: 'w115607786',
  view: [1743.6, -960, 1741.6, -966.1, 3.68],
  extra(k, { points: p }) {
    along(k, p[1], p[2], (w) => {
      cornice(k, w, 6.42, 3)
      arched(k, w / 2, 0.94, 4.98, 1.63, 2)
    })
    along(k, p[2], p[3], (w) => arched(k, w / 2, 0.96, 4.91, 1.62, 2))
    along(k, p[4], p[0], (w) => {
      const x = w / 2
      cornice(k, w, 6.42, 3)
      arched(k, x, 0.05, 2.94, 1.88, 2, true)
      for (const sign of [-1, 1]) arched(k, x + (sign * w) / 3, 1.04, 4.96, 1.62, 2)
      k.box(x, 3.97, 0.054, 1.21, 0.52, 0.14, 'stone:#c5b9a5')
      // Lower the lantern sides into the slate slopes. Stop at both hips.
      k.box(x, 9.014, -8.36, 1.36, 1.35, 7.58, 'glass:#6b8589')
      for (let j = 0; j <= 10; j++) k.box(x, 9.05, -4.58 - j * 0.756, 1.46, 1.37, 0.064, 'metal:#56534d')
      k.box(x, 9.74, -8.36, 1.6, 0.12, 7.94, 'metal:#625e56')
    })
  },
} satisfies BuildingDetail
