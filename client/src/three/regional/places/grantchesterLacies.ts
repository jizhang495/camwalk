import type { Feature } from '../../../geo'
import { run } from '../../blocks/grantchesterCottages'
import { shedRoof } from '../../blocks/sheepsGreen'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, gravelUV, pave, sheet, shrub, type P3 } from '../placeParts'
import { beside, thicket, tuft } from '../ruralParts'
import { hedges, rail } from './plans/grantchesterLacies'

// Lacies Farm, looking across Coton Road from Bridle Way, 28 April 2026.
// https://www.geograph.org.uk/photo/8306521. The small black shed follows
// the bend. Beyond it the two long roof pitches run back into the yard.
const tar = 'weatheredOak:#393539'
const edge = 'matte:#322d29'
const board = 'weatheredOak:#756e62'
const concrete = 'castConcrete:#c4b8a4'
const sheetRoof = 'castConcrete:#8e8b83'

function cartShed(k: Kit, { points: p }: Feature) {
  const height = 2.23
  for (let i = 0; i < 4; i++)
    run(k, p[i], p[(i + 1) % 4], (w) => {
      k.box(w / 2, 0.74, -0.075, w, 2.96, 0.15, tar)
      // The laps catch a narrow band of daylight below each board.
      for (let j = 0; j < 11; j++) {
        const top = height - j * 0.21
        k.box(w / 2, top - 0.103, 0.009, w, 0.203, 0.024, j % 3 ? tar : 'weatheredOak:#454143', -0.077)
        panel(k, w / 2, top - 0.198, 0.039, w, 0.019, '#262425')
      }
      k.box(0.04, 1.07, 0.031, 0.08, 2.3, 0.051, edge)
      k.box(w / 2, height - 0.024, 0.059, w + 0.08, 0.082, 0.137, edge)
    })
  shedRoof(k, [p[3], p[0], p[1], p[2]], height, 1.59, 'agedClay:#875841', tar, '#755342')
}

// Close the farm bays behind the reveal. The boards stop above a deep
// shadow and the light concrete plinth. There is no public entrance.
function gable(k: Kit, left: number, right: number, peak: number) {
  const eave = 4.94,
    head = 3.37
  const x = (left + right) / 2,
    w = right - left
  const rib: P3 = [x, peak, 0.13]
  const rear: P3 = [x, peak, -28]
  const cap = 'metal:#8b857b'
  for (const sign of [-1, 1]) {
    const end: P3 = [x + (sign * w) / 2, eave, 0.13]
    const back: P3 = [end[0], eave, -28]
    sheet(k, sign < 0 ? [back, end, rib, rear] : [end, back, rear, rib], sheetRoof)
    k.rod(...end, ...rib, 0.084, cap, 6)
    k.rod(...end, ...back, 0.074, edge, 6)
  }
  k.rod(...rib, ...rear, 0.138, cap, 8)
  for (const z of [0, -27.9]) {
    const face: P3[] = [
      [left, head, z],
      [right, head, z],
      [right, eave, z],
      [x, peak, z],
      [left, eave, z],
    ]
    sheet(k, z ? face.reverse() : face, board)
  }
  // The vertical boards are greyer than the tarred laps on the low shed.
  const count = Math.round(w / 0.188)
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const top = eave + (peak - eave) * (1 - Math.abs(2 * t - 1)) - 0.028
    const tint = ['#675f53', '#474340', '#5c574e', '#44413e', '#534d45'][(i * 3 + Math.floor(i / 4)) % 5]
    panel(k, left + w * t, (head + top) / 2, 0.023, w / count - 0.014, top - head, 'weatheredOak:' + tint)
  }
  k.box(x, head + 0.03, -0.4, w, 0.12, 0.84, edge)
  k.box(x, 1.32, -0.85, w, 4.39, 0.16, '#211f1e')
  k.box(x, 0.12, -0.066, w, 1.19, 0.165, concrete)
  // Return the boards into the left bay. Its side picks up much more
  // daylight than the dark recesses farther along the front.
  for (let i = 0; i < 11; i++)
    k.box(left + w * 0.13, 0.85 + 0.232 * i, -0.752, w * 0.24, 0.218, 0.044, 'weatheredOak:#4d4640')
  for (let i = 0; i <= 4; i++) {
    const u = left + w * (0.01 + i * 0.245)
    k.box(u, 1.57, -0.178, 0.19, 3.68, 0.49, i === 0 || i === 4 ? concrete : 'metal:#554f47')
    k.box(u, 2.89, 0.081, 0.195, 0.28, 0.058, 'metal:#9b978d')
  }
}

function yard(k: Kit, { points: p }: Feature) {
  run(k, p[0], p[1], (w) => {
    gable(k, 0, 21.03, 7.75)
    gable(k, 21.03, w, 7.26)
    k.box(0.048, 2.12, -13.94, 0.102, 5.64, 27.88, board)
    k.box(0.96, 4.79, 0.124, 0.48, 0.152, 0.317, '#555350')
    k.box(0.96, 4.706, 0.155, 0.4, 0.045, 0.26, '#e6e5d8')
  })
  // Retain the two side wings and the notch beside the surveyed lane.
  for (let i = 1; i < p.length; i++)
    run(k, p[i], p[(i + 1) % p.length], (w) => {
      if (i === 8) {
        // Open-sided lower return behind the small roadside shed.
        k.box(w / 2, 1.22, -0.54, w, 3.7, 0.11, '#29251f')
        for (let j = 0; j < 4; j++)
          k.box(w / 2, 3.635 - j * 0.187, -0.056, w, 0.176, 0.138, 'weatheredOak:#544e4b')
        for (let j = 0; j <= 3; j++) k.box((j * w) / 3, 1.37, -0.092, 0.15, 3.29, 0.18, edge)
        return
      }
      const top = i < 3 ? 4.94 : 3.72
      k.box(w / 2, (top + 0.87) / 2, -0.07, w, top - 0.87, 0.14, board)
      k.box(w / 2, 0.071, -0.065, w, 1.89, 0.15, concrete)
      k.box(w / 2, top - 0.063, 0.033, w, 0.11, 0.088, edge)
    })
  shedRoof(k, [p[8], p[0], p[6], p[7]], 3.72, 0.79, sheetRoof, board, edge)
  const cap: P3[] = [p[3], p[4], p[5], p[2]].map(([x, z]) => [x, 3.72, z])
  sheet(k, cap, sheetRoof)
}

function* paint(k: Kit) {
  pave(
    k,
    [
      [-1971.3, 2462.4],
      [-1949, 2465],
      [-1951.4, 2478.4],
      [-1970.7, 2471],
    ],
    0.009,
    'looseGravel:#c5b69b',
    gravelUV
  )
  along(k, rail, 2.12, (w, _, last) => {
    for (const side of last ? [-1, 1] : [-1])
      k.box((side * w) / 2, 0.46, 0, 0.122, 1.16, 0.128, 'weatheredOak:#624a34')
    for (const y of [0.41, 0.94]) k.box(0, y, 0.067, w + 0.007, 0.104, 0.045, 'weatheredOak:#875d41')
  })
  yield
  for (const line of hedges) {
    thicket(k, line, 1.05, 1.14, { rough: 0.038, sprays: 1.75, size: 0.76 })
    yield
  }
  for (const s of [2.65, 5.21, 6.08, 7.56, 10.08, 10.8, 11.4, 14.38, 16.19, 18.3]) {
    const { x, z } = beside(rail, s, -0.86 + 0.38 * Math.sin(s))
    shrub(k, x, z, 1.17 + 0.28 * Math.cos(s * 1.52), s < 9 ? '#875e40' : '#68703e')
  }
  yield
  for (let i = 0; i < 112; i++) {
    const { x, z } = beside(rail, 0.184 * i, 0.39 + 0.42 * Math.sin(8.71 * i))
    tuft(k, x, z, 0.29 + 0.124 * Math.cos(8.227 * i), i % 4 ? '#8d974f' : '#a5aa5b')
    if (i % 40 === 39) yield
  }
}

export default { paint, homes: { w179316419: cartShed, w179316480: yard } } satisfies Place
