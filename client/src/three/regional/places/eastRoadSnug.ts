import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { kerb } from '../graftonFittingsParts'
import { coat } from '../homeFinish'
import { underDecks } from '../robertsFlatsPlan'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import {
  apron,
  bollards,
  corner,
  gate,
  hoarding,
  lane,
  pavement,
  rails,
  rear,
  road,
  site,
  verge,
  walls,
  yard,
} from './plans/eastRoadSnug'

// The black hoarding round the site of Abbeygate House, its bollards and the paving are in
// https://www.geograph.org.uk/photo/8298265 (9 April 2026). Where the boards run behind the
// substation is an estimate. The wall and the railing before the flats are in
// https://www.geograph.org.uk/photo/6671284 (2019) and in the view of the sister blocks,
// https://www.cambridge2000.com/ (photograph P7111628).
const black = 'matte:#17181a',
  soot = '#1f2022',
  brick = coat('gault:#94794c').tint

function boards(k: Kit, line: Vec2[], lamps: number) {
  let n = 0
  along(k, line, 1.22, (size) => {
    k.box(0, 1.2, 0, size + 0.005, 2.5, 0.05, n % 5 === 2 ? 'painted:#1c1d20' : 'painted:#18191b')
    k.box(-size / 2, 1.2, 0, 0.012, 2.42, 0.056, '#0c0d0e')
    k.box(0, 2.43, 0, size + 0.01, 0.05, 0.11, soot)
    k.box(0, 0.09, 0, size + 0.01, 0.2, 0.09, soot)
    // Small lamps below the top rail on the street side.
    if (lamps && n % lamps === 1) {
      k.box(0, 2.16, 0.055, 0.2, 0.07, 0.06, n % (2 * lamps) === 1 ? '#b8bdb9' : '#8d2325')
      k.box(0, 2.16, 0.03, 0.24, 0.1, 0.03, '#2c2d30')
    }
    n++
  })
}

/** Iron rail on a low brick wall. */
function railing(k: Kit, line: Vec2[]) {
  along(k, line, 2.4, (size) => {
    k.box(0, 0.05, 0, size + 0.01, 0.4, 0.23, brick)
    k.box(0, 0.27, 0, size + 0.01, 0.05, 0.28, 'stone:#9c9384')
    for (const y of [0.42, 1.12]) k.box(0, y, 0, size + 0.01, 0.035, 0.035, black)
    k.box(-size / 2, 0.72, 0, 0.05, 0.9, 0.05, black)
    const bars = Math.round(size / 0.14)
    for (let i = 1; i < bars; i++) k.box(-size / 2 + (size * i) / bars, 0.77, 0, 0.016, 0.7, 0.016, black)
  })
}

export default {
  // The painter lays the apron below the steps, and the building draws the deck above it.
  ribbon() {},
  *paint(k) {
    pave(k, site, -0.012, 'aggregate:#a19480')
    yield
    pave(k, pavement, -0.012, 'herringbone:#d2c5ba')
    pave(k, yard, -0.012, 'herringbone:#d2c5ba')
    pave(k, corner, -0.032, 'flags:#c4bfb4')
    kerb(k, lane, 0.015)
    pave(k, verge, -0.012, 'pavement:#b3aea4')
    pave(k, [road(56, 1.5), road(56, 3.2), road(79, 3.2), road(79, 1.5)], -0.012, 'flags:#a39e94')
    for (const ring of underDecks) pave(k, ring, -0.016, 'pavement:#aaa69c')
    pave(k, apron, -0.012, 'pavement:#b3aea4')
    yield
    boards(k, hoarding, 5)
    boards(k, rear, 0)
    yield
    along(k, gate, 1.17, (size) => {
      k.box(0, 1.15, 0, size - 0.03, 2.2, 0.05, 'painted:#1b1c1f')
      for (const y of [0.3, 1.15, 2.05]) k.box(0, y, 0.035, size - 0.06, 0.1, 0.03, soot)
    })
    for (const line of rails) {
      railing(k, line)
      yield
    }
    for (const line of walls) {
      gardenWall(k, line, 1.3, brick, coat('gault:#6f5f45').tint, 0.23)
      // Red bricks at the foot.
      along(k, line, 3, (size) => k.box(0, 0.05, 0, size + 0.02, 0.34, 0.245, coat('brick:#93543f').tint))
    }
    yield
    for (const [i, [x, z]] of bollards.entries())
      terrain(k, () =>
        k.at(x, 0, z, 0, () => {
          k.cyl(0, 0.45, 0, 0.05, 0.055, 1.05, black, 8)
          if (i % 3 === 1) k.cyl(0, 0.86, 0, 0.056, 0.056, 0.1, '#d2952c', 8)
        })
      )
  },
} satisfies Place
