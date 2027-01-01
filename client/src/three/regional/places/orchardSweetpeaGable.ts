import type { Feature } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { casement } from '../orchardAsterParts'
import { pipe, terrace } from '../orchardFacades'
import { entrance, keyed, red, slate, stock, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, pitched, stack, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { beds, garden, lamp, yaw } from './plans/orchardSweetpeaGable'

const buff = coat('gault:#caae80')
const trim = 'castConcrete:#bda889'

function basket(k: Kit, x: number) {
  for (const s of [-1, 1]) k.rod(x + s * 0.168, 2.031, 0.428, x, 2.384, 0.268, 0.012, 'metal:#403d32', 4)
  k.ball(x, 1.98, 0.415, 0.243, 0.149, 0.238, '#583930')
  k.ball(x, 2.101, 0.407, 0.282, 0.148, 0.267, '#456034')
  for (const s of [-1, 1])
    k.ball(x + s * 0.166, 2.053, 0.577, 0.087, 0.068, 0.081, s < 0 ? '#ae5749' : '#bb836e')
}

// The high gable is over no. 3. The lower red brick wing runs into its
// left wall, well behind the two windows on the street.
function gable(k: Kit, site: Feature) {
  const low = 5.478,
    ridge = 8.584
  walls(k, site, low, ({ w }, b, i) => {
    if (i >= 3 && i <= 5) {
      panel(k, -w / 2, w / 2, b, 3.073, 0, red)
      return
    }
    panel(k, -w / 2, w / 2, b, low, 0, buff)
    if (i === 1) {
      for (const u of [-1.246, 1.246]) for (const y of [1.417, 4.181]) casement(k, u, y)
    }
    if (i !== 7) return
    k.at(0, 0, -5.243, Math.PI / 2, () =>
      pitched(k, {
        w: 5.259,
        d: w / 2,
        eaves: low,
        ridge,
        finish: slate,
        wall: buff.tint,
        verge: 0.051,
        over: 0.119,
        trim,
      })
    )
    k.at(-w / 2 - 2.096, 0, -6.416, Math.PI / 2, () =>
      pitched(k, {
        w: 2.359,
        d: 2.258,
        eaves: 3.073,
        ridge: 5.841,
        finish: slate,
        wall: red.tint,
        verge: 0.015,
        over: 0.139,
      })
    )
    for (const u of [-1.138, 1.028]) keyed(k, u, 4.029, 1.001, 1.385)
    keyed(k, -1.15, 1.356, 1.533, 1.628, 3)
    entrance(k, 1.091, '#203733', 2.334)
    basket(k, 0.212)
    basket(k, 2.065)
    stack(k, 1.431, -2.675, 6.326, 8.494, stock.tint, 1)
  })
  // The side wall behind the low wing reaches the main pitched roof.
  const [x, z] = site.points[3],
    [a, b] = site.points[6]
  k.at((x + a) / 2, 0, (z + b) / 2, Math.atan2(z - b, a - x), () =>
    panel(k, -2.423, 2.423, 3.018, low, 0, buff)
  )
}

function pair(k: Kit, site: Feature) {
  const five = site.id === 'w262596862'
  const high = five ? 8.357 : 7.434
  terrace(
    k,
    site,
    2,
    5.517,
    high,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, 5.517, 0, buff)
      const x = five ? 1.261 : 0
      entrance(k, x, five ? '#394444' : '#494539')
      keyed(k, x, 4.161, 0.729, 1.226, 1)
      for (const u of five ? [-1.317] : [-2.635, 2.669]) {
        keyed(k, u, 1.375, 1.262, 1.137)
        casement(k, u, 4.128, 1.245, 1.195)
      }
      if (five) {
        verge(k, w / 2 - 0.095, d, 5.517, high)
        pipe(k, w / 2 - 0.304, 5.49)
      } else pipe(k, w / 2 - 0.178, 5.511)
    },
    { colour: buff }
  )
}

export default {
  homes: { w262596788: gable, w262596862: pair, w262596785: pair },
  *paint(k) {
    yield* paintYard(k, garden)
    terrain(k, () =>
      k.at(199.2, 0, -3213.9, yaw, () => {
        for (const [a, b] of beds) {
          k.box((a + b) / 2, 0.084, 1.596, b - a, 0.411, 0.24, 'brick:#8a6c4a')
          k.box((a + b) / 2, 0.286, 1.594, b - a + 0.034, 0.063, 0.252, '#957953')
        }
      })
    )
    lampColumn(k, ...lamp, yaw, 6.188, 'metal:#888780')
  },
} satisfies Place
