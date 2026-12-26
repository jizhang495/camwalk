import type { Place } from '../placePainters'
import { alongParts, hedge, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, hedges, palings } from './plans/thorntonClose'

// Thornton Close looking southeast, April 2026. Dark palings with a high
// hedge behind, and a broken centre line down to the T. See w4076059 for
// the grass and drive cuts in the asphalt footways.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=jHL9U4osEDL4hEjFTbzpfw&heading=119.41&pitch=-6.30&fov=90
// Heights and breaks follow the Environment Agency 2022 1 m composite,
// TL4060, flight P_10771 of 11 December 2019. Timber, clipping, position
// of the tree and the pitch and extent of the paint are estimates.
const timber = ['#473933', '#52423a', '#423733']

export default {
  *paint(k) {
    // The carriageway lies 9 mm below the terrain, the paint 6 mm above it.
    for (const s of [4.2, 10.2, 16.2, 22.2, 28.2])
      pave(k, [at(s, -0.05), at(s, 0.05), at(s + 4, 0.05), at(s + 4, -0.05)], -0.003, 'marking:#dfddd3')
    yield
    yield* alongParts(k, palings, 1.83, (bay, i, last) => {
      for (const x of last ? [-bay / 2, bay / 2] : [-bay / 2]) k.box(x, 0.48, 0, 0.1, 1.12, 0.1, timber[2])
      for (const y of [0.24, 0.76]) k.box(0, y, -0.016, bay - 0.1, 0.08, 0.04, timber[0])
      for (let j = -5; j <= 5; j++)
        k.box((j * (bay - 0.1)) / 11, 0.51, 0.022, 0.105, 0.96, 0.036, timber[(i + j + 6) % 3])
    })
    for (const [line, depth, height, colour, unclipped] of hedges) {
      // Taller, less even growth opposite the lamp.
      if (unclipped)
        thicket(k, line, depth, height, { core: [colour, '#5c7b41'], rough: 0.09, sprays: 3, size: 0.56 })
      else hedge(k, line, height, depth, colour)
      yield
    }
  },
} satisfies Place
