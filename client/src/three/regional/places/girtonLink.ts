import { terrain, type Kit } from '../../kit'
import { fieldGate, stockFence } from '../grantchesterGates'
import { twinLamp } from '../huntingdonBridge'
import { bollard, column } from '../madingleyFurniture'
import { dropped, kerb, landing, lip, low, stripe, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { beside, thicket, tuft } from '../ruralParts'
import {
  bollards,
  column as lampPost,
  farm,
  farmRail,
  field,
  foot,
  lamp,
  rows,
  wire,
  yard,
} from './plans/girtonLink'
import { at, line, yaw } from './plans/northwestRoadside'

// The west end picks up the deck approach at station 268.87, the east
// meets girtonCollegeVerge. The real dual carriageway narrows to three
// lanes at the farm track. Estimate offsets between the mapped axes.
const north = line(
  -754.51,
  -47.66,
  -725.24,
  -46.33,
  -708.78,
  -45.39,
  -686.71,
  -43.02,
  -674.7,
  -41.26,
  -663,
  -37.31
)
const south = line(
  -754.85,
  -28.2,
  -725.09,
  -27.78,
  -709.38,
  -27.02,
  -688.17,
  -26.14,
  -675.15,
  -25.89,
  -663.22,
  -27.93
)
const white = 'marking:#e0ddcd'

function lanes(k: Kit) {
  pave(k, [...north, ...[...south].reverse()], -0.0067, 'asphalt:#a8a59f')
  const n = at(-708.57, -45.4),
    s = at(-709.56, -27)
  const top = low(dropped(north, [n], 1.75), 0.26)
  const bottom = low(dropped(south, [s, at(-725.32, -27.8), at(-665.83, -27.14)], 3.15), 0.27)
  kerb(k, top, -1)
  lip(k, top, -1, 2.42, 0.002, 'asphalt:#a8a499')
  kerb(k, bottom, 1)
  lip(k, bottom, 1, 1.88, 0.002, 'asphalt:#a79e91')
  // A1307 crossing w910642502. Both ends have tactile drops, with no
  // cycle markings or signal island. The toucan in §14.2.1 is proposed.
  // https://eddington-cambridge.co.uk/wp-content/uploads/NWC.10_TRANSPORT-ASSESSMENT_September-2025_FINAL.pdf#page=129
  for (const [edge, p, d] of [
    [north, n, -0.8],
    [south, s, 0.8],
  ] as const)
    landing(k, edge, p, d, 'tactile:#cdb38a')

  stripe(k, line(-754.5, -47.16, -725.21, -45.83, -711.01, -45.04), 0, 0.095, white)
  stripe(k, line(-754.84, -28.7, -729.26, -28.33), 0, 0.095, white)
  stripe(k, line(-729.24, -28.32, -721.44, -28.1), 0, 0.1, white, 0.95, 1.04)
  // The dashed inbound divider becomes the edge of the bus lane.
  stripe(k, line(-754.51, -43.66, -724.6, -42.32, -709.78, -41.65, -686.36, -39.35), 0, 0.11, white, 1.985, 4)
  stripe(k, line(-686.36, -39.35, -674.7, -37.64, -660.3, -34.13), 0, 0.2, white, 1.45, 1.37)
  stripe(k, line(-754.86, -32.2, -725.08, -31.78, -710.41, -31.08, -690.25, -30.11), 0, 0.11, white, 1.985, 4)
  stripe(k, line(-682.28, -32.14, -662.84, -31.08), 0, 0.12, white, 2, 4)
}

function median(k: Kit) {
  // Leave the opening at w103805125 and taper out before the cycle
  // crossing. Both ends of the turn have short keep-left posts.
  const beds = [
    line(-754.64, -39.39, -730.01, -38.33, -728.99, -37.89, -728.96, -36.62, -730, -36.06, -754.72, -36.47),
    line(
      -723.05,
      -37.35,
      -722.27,
      -37.93,
      -713.14,
      -37.56,
      -712.01,
      -36.92,
      -712.04,
      -35.99,
      -713.19,
      -35.25,
      -722.38,
      -35.62,
      -723.08,
      -36.13
    ),
    line(
      -706.62,
      -36.56,
      -705.4,
      -37.12,
      -686.71,
      -34.58,
      -680.24,
      -32.53,
      -680.37,
      -32.11,
      -687.11,
      -32.71,
      -705.45,
      -34.85,
      -706.67,
      -35.42
    ),
  ]
  for (const bed of beds) {
    pave(k, bed, 0.01, 'grass:#959e62')
    kerb(k, { line: bed, lift: bed.map(() => 0.22) }, 1, true)
  }
  k.at(lamp[0], 0, lamp[1], yaw, () => twinLamp(k, 0, 0.01))
  column(k, ...lampPost, yaw)
  bollards.forEach((p, i) => bollard(k, ...p, yaw + (i ? Math.PI / 2 : -Math.PI / 2)))
}

// Low timber leaves at the road, steel bars by the sheds. Keep the
// private gate shut despite the open position in the old photograph.
// Hugh Venables, 13 October 2012, https://www.geograph.org.uk/photo/3185413
function driveway(k: Kit) {
  pave(
    k,
    line(
      -728.42,
      -27.65,
      -722.09,
      -27.45,
      -722.02,
      -18.93,
      -721,
      -10,
      -721.96,
      2.45,
      -723.02,
      9.24,
      -729.85,
      8.98,
      -728.59,
      -19.19
    ),
    0.005,
    'asphalt:#9b8c7b'
  )
  // Cast in strips, with grass and dirt collecting along the joints.
  for (const seam of [
    line(-726.5, -27.54, -726.61, -19.04, -727.55, 8.98),
    line(-724.31, -27.5, -724.46, -19.01, -725.5, 9.06),
  ])
    strip(k, seam, -0.016, 0.016, 0.009, 0.009, 'asphalt:#5d5745')
  const oak = 'weatheredOak:#756650'
  along(k, farm, 3.21, (w, i, last) => {
    const r = w / 2
    k.box(-r, 0.5, 0, 0.14, 1.39, 0.14, oak)
    if (last) k.box(r, 0.5, 0, 0.14, 1.39, 0.14, oak)
    for (const y of [0.17, 0.38, 0.6, 0.83, 1.07]) k.box(0, y, 0, w - 0.09, 0.073, 0.047, oak)
    for (const side of [-1, 1]) k.box(side * (r - 0.133), 0.63, -0.045, 0.095, 1.02, 0.047, oak)
    const span = w - 0.26
    k.box(
      0,
      0.62,
      -0.052,
      Math.hypot(span, 0.88),
      0.082,
      0.05,
      oak,
      0,
      0,
      (i ? -1 : 1) * Math.atan2(0.88, span)
    )
    k.box((i ? 1 : -1) * (r - 0.11), 0.83, -0.083, 0.33, 0.055, 0.025, 'metal:#59584c')
  })
  const zinc = 'metal:#b1b4af'
  along(k, yard, 3.43, (w, _i, last) => {
    const r = w / 2
    k.box(-r, 0.94, 0, 0.134, 2.16, 0.134, zinc)
    if (last) k.box(r, 0.94, 0, 0.134, 2.16, 0.134, zinc)
    for (const y of [0.15, 1.96]) k.box(0, y, 0, w, 0.064, 0.055, zinc)
    for (let j = 1; j < 23; j++) k.box(-r + (j * w) / 23, 1.05, 0, 0.024, 1.78, 0.026, zinc)
  })
  along(k, farmRail, 2.32, (w, _i, last) => {
    k.box(-w / 2, 0.47, 0, 0.12, 1.32, 0.12, '#7f7762')
    if (last) k.box(w / 2, 0.47, 0, 0.12, 1.32, 0.12, '#7f7762')
    for (const y of [0.24, 0.61, 1.01]) k.box(0, y, 0.07, w, 0.091, 0.049, '#8a806a')
  })
}

export default {
  *paint(k) {
    terrain(k, () => lanes(k))
    yield
    terrain(k, () => median(k))
    terrain(k, () => driveway(k))
    yield
    // The field boundary in Hugh Venables, 23 August 2014, survives
    // beside w4372689. Leave the public leaf open along the fence.
    // https://www.geograph.org.uk/photo/4136593
    fieldGate(k, field)
    fieldGate(k, foot)
    yield* stockFence(k, wire)
    for (const [name, points, depth, h] of rows) {
      thicket(k, points, depth, h, { rough: 0.19, sprays: name.startsWith('path-') ? 0.88 : 2.2, size: 0.77 })
      yield
    }
    terrain(k, () => strip(k, wire, -4.8, 0.49, -0.055, -0.028, 'grass:#a8aa62'))
    for (let i = 0; i < 245; i++) {
      const { x, z } = beside(wire, i * 0.72 + 0.09, 0.45 * Math.cos(i * 4.77) - 0.19)
      tuft(k, x, z, 0.33 + 0.17 * Math.sin(3.75 * i), i % 3 ? '#8c934d' : '#c4b274')
      if (i % 32 === 31) yield
    }
  },
} satisfies Place
