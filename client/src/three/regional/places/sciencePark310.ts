import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { accessiblePairs } from '../orchardHotelBays'
import type { Place } from '../placePainters'
import { cycleStand, pave, sheet } from '../placeParts'
import { picnic } from '../scienceParkParts'
import { paintYard } from '../yardParts'
import { bank, benches, front310, lamps, lawn, returnBed, shelter, yard } from './plans/sciencePark310'

const trim = 'metal:#ddd9cd',
  slate = 'slate:#82817a',
  court = 'herringbone:#b5a485'

// The low pale roof in the forecourt photograph belongs to the separate
// store at the parking edge in the aerial. Keep the doorways behind it.
function cycles(k: Kit) {
  const e = 2.294,
    top = 3.071,
    l = -1.882,
    r = 1.882,
    a = -3.933,
    b = 3.933
  k.box(0, -0.053, 0, 3.779, 0.218, 7.924, 'castConcrete:#aaa499')
  for (const x of [l, r]) {
    for (let i = 0; i < 4; i++) k.box(x * 0.947, 1.083, a + 0.214 + 2.48 * i, 0.123, 2.527, 0.128, trim)
    k.box(x, e, 0, 0.113, 0.14, b - a, trim)
    sheet(
      k,
      [
        [x, e, a],
        [x, e, b],
        [0, top, b - 1.933],
        [0, top, a + 1.933],
      ],
      slate
    )
  }
  for (const z of [a, b]) {
    k.box(0, e, z, r - l, 0.146, 0.131, trim)
    k.tri([l, e, z], [r, e, z], [0, top, z > 0 ? b - 1.933 : a + 1.933], slate)
  }
  k.box(0, e - 0.086, 0, r - l, 0.051, b - a, 'metal:#8a8a82')
  k.at(0, 0.051, 0, Math.PI / 2, () => {
    for (let i = 0; i < 7; i++) cycleStand(k, i * 1.042 - 3.126, 0)
  })
}

function drives(k: Kit) {
  pave(
    k,
    [
      [0.094, -22.784],
      [30.207, -22.778],
      [30.056, -26.888],
      [28.197, -29.458],
      [26.599, -34.241],
      [21.549, -36.839],
      [18.315, -42.337],
      [11.768, -50.625],
      [4.216, -46.861],
      [12.733, -42.566],
      [15.729, -39.423],
      [15.218, -36.197],
      [9.647, -34.533],
      [6.984, -31.983],
      [2.104, -27.566],
      [0.105, -27.554],
    ],
    -0.018,
    court
  )
  accessiblePairs(k, 1, 6.374, (x, z) => [17.409 + x, -24.243 - z])
  pave(
    k,
    [
      [-18.146, -26.87],
      [-9.103, -26.711],
      [-9.073, -18.317],
      [-18.134, -18.311],
    ],
    -0.017,
    'asphalt:#74746e'
  )
  pave(
    k,
    [
      [61.03, -61.536],
      [70.515, -61.599],
      [70.45, -67.947],
      [61.034, -67.814],
    ],
    -0.016,
    court
  )
  pave(
    k,
    [
      [48.613, -47.49],
      [60.921, -47.832],
      [60.854, -54.581],
      [53.801, -54.322],
      [53.545, -51.675],
      [48.537, -51.55],
    ],
    0.037,
    'flags:#ada391'
  )
}

function lawnLights(k: Kit) {
  for (const [x, z] of lamps)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 2.197, z, 0.039, 0.061, 4.673, 'metal:#3e4146', 7)
      k.cyl(x, 4.506, z, 0.231, 0.056, 0.177, 'light:#dddfcd', 10)
      k.cyl(x, 4.612, z, 0.096, 0.242, 0.105, trim, 10)
    })
  for (const [i, line] of [lawn, returnBed, bank].entries())
    clippedHedge(k, line, 0.981, 1.219, i === 1 ? '#586330' : '#707243')
  for (const [x, z] of benches) picnic(k, x, z)
}

export default {
  *paint(k) {
    k.at(...front310, () => drives(k))
    yield
    k.at(...front310, () => {
      rigid(k, k.ground(shelter[0], shelter[1]), () =>
        k.at(shelter[0], 0, shelter[1], shelter[2], () => cycles(k))
      )
      lawnLights(k)
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
