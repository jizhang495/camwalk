import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { pave, sheet } from '../placeParts'
import type { Place } from '../placePainters'
import { pavementMargin } from '../pavementMargin'
import { noWaiting, paintYard, stand, stripe } from '../yardParts'
import { notice, yard } from './plans/pretoriaGardens'

// Behind the houses of Pretoria Road. See the plan for what is measured.
// The fence of the passage beside Ferry Path stands in
//   https://www.geograph.org.uk/photo/7396135 (3 February 2023)
// and the yellow lines and dashes at the river end of Pretoria Road in
//   https://www.geograph.org.uk/photo/4839849 (25 February 2016)
// The oriel of 41, the nameplate and the notice to cyclists are in an agent's
// photograph of 2018.
const cream = '#ebe8e2',
  board = 'painted:#cdc6b8',
  slate = 'slate:#5f646b'

/** White timber oriel on the flank of 41, along local X, out toward local +Z. */
function oriel(k: Kit) {
  const w = 1.02,
    out = 0.84,
    [low, eaves, peak] = [3.42, 5.6, 6.72]
  k.box(0, (low + eaves) / 2, out / 2 - 0.02, 2 * w - 0.06, eaves - low, out - 0.02, board)
  // Studs and rails.
  for (let i = 0; i < 6; i++) k.box(-w + (i * 2 * w) / 5, (low + eaves) / 2, out, 0.075, eaves - low, 0.07, cream)
  for (const s of [-1, 1]) for (const z of [0.05, 0.43]) k.box(s * w, (low + eaves) / 2, z, 0.07, eaves - low, 0.075, cream)
  for (const [y, h] of [
    [low + 0.03, 0.1],
    [4.62, 0.075],
    [eaves - 0.04, 0.1],
  ])
    k.box(0, y, out / 2, 2 * w + 0.09, h, out + 0.09, cream)
  // Stepped foot.
  k.box(0, low - 0.1, out / 2 - 0.03, 2 * w, 0.18, out - 0.04, cream)
  k.box(0, low - 0.23, out / 2 - 0.09, 2 * w - 0.22, 0.1, out - 0.18, cream)
  for (let i = 0; i < 4; i++) k.box(-0.72 + i * 0.48, low - 0.1, out - 0.02, 0.09, 0.17, 0.12, cream)
  // One light to the street.
  k.box(-w - 0.015, 5.1, 0.24, 0.05, 0.86, 0.36, cream)
  k.box(-w - 0.035, 5.1, 0.24, 0.02, 0.74, 0.26, 'glass:#46525a')
  // Gable with two slim lights, then the roof and its red finial.
  const z = out + 0.01
  sheet(k, [[-w, eaves, z], [w, eaves, z], [0, peak - 0.06, z]], board)
  for (const s of [-1, 1]) {
    k.box(s * 0.2, eaves + 0.42, z + 0.01, 0.2, 0.62, 0.02, 'glass:#46525a')
    k.box(s * 0.36, eaves + 0.34, z + 0.02, 0.06, 0.66, 0.05, cream)
  }
  k.box(0, eaves + 0.5, z + 0.02, 0.06, 1, 0.05, cream)
  const over = 0.16,
    rise = (peak - eaves) / w,
    foot = eaves - over * rise,
    lip = out + 0.2
  for (const s of [-1, 1]) {
    const ring: [number, number, number][] = [
      [0, peak + 0.05, lip],
      [0, peak + 0.05, -0.05],
      [s * (w + over), foot + 0.05, -0.05],
      [s * (w + over), foot + 0.05, lip],
    ]
    sheet(k, s > 0 ? ring.slice().reverse() : ring, slate)
    sheet(k, (s > 0 ? ring : ring.slice().reverse()).map(([x, y, v]) => [x, y - 0.05, v]), cream)
    // Barge board.
    k.box((s * (w + over)) / 2, (peak + foot) / 2 - 0.03, lip - 0.01, Math.hypot(w + over, peak - foot), 0.13, 0.04, cream, 0, 0, -s * Math.atan(rise))
    k.box(s * (w + over), foot + 0.02, lip / 2, 0.09, 0.08, lip, 'metal:#35383a')
  }
  k.rod(0, peak + 0.07, -0.05, 0, peak + 0.07, lip, 0.06, 'brick:#a8553c', 6)
  k.cyl(0, peak + 0.22, lip - 0.08, 0.045, 0.1, 0.3, 'brick:#a8553c', 8)
  k.ball(0, peak + 0.42, lip - 0.08, 0.075, 0.075, 0.075, 'brick:#a8553c')
  k.cyl(0, peak + 0.56, lip - 0.08, 0.015, 0.04, 0.18, 'brick:#a8553c', 8)
}

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  // Tarmac between both fences of the passage, under the mapped path.
  const lane: Vec2[] = [
    [720, -1018.2],
    [746.6, -1018.35],
    [746.8, -1018.65],
    [756.5, -1018.65],
    [756.5, -1013.2],
    [740.9, -1012.95],
    [740.8, -1013.55],
    [720, -1013.65],
  ]
  pave(k, lane, -0.034, 'asphalt:#a7a49e')
  // The corner at its mouth, between the walls of 37 and 41 and the footway.
  pave(
    k,
    [
      [756.5, -1018.65],
      [762.6, -1018.7],
      [762.7, -1013.1],
      [756.5, -1013.2],
    ],
    -0.036,
    'asphalt:#a7a49e'
  )
  // The footway of Aylestone Road runs on to the garden wall of its corner.
  pavementMargin(
    k,
    'w3994643',
    -1,
    [
      [24.8, 6.65],
      [42.8, 7.2],
    ],
    'asphalt:#aaa6a0'
  )
  yield
  // Short dashes and yellow lines towards the corner of Aylestone Road.
  const road: Vec2[] = [
    [765.7, -1146.9],
    [767.1, -1015.1],
    [766.1, -990.2],
  ]
  stripe(k, road, [112, 153.5], 0, { wide: 0.08, dash: 0.42, gap: 0.85 })
  noWaiting(k, road, [131, 154.5], 2.95)
  noWaiting(k, road, [134, 149], -2.95)
  yield
  const north = Math.PI
  rigid(k, k.ground(757, -1010.5), () => k.at(749.2, 0, -1013.07, north, () => oriel(k)))
  const print = { border: false, font: 'Arial,sans-serif', pixelsPerMetre: 420 }
  stand(k, [757.6, -1013.75], north, () => {
    for (const s of [-1, 1]) k.box(s * 0.42, 0.42, -0.03, 0.06, 1.05, 0.05, 'enamel:#1f2224')
    k.box(0, 0.83, 0, 1.12, 0.21, 0.02, 'enamel:#1f2224')
    k.box(0, 0.83, 0.004, 1.1, 0.19, 0.02, '#e9e8e1')
    k.sign(0, 0.83, 0.016, 1.04, 0.16, 'FERRY PATH', '#e9e8e1', '#1b1d1f', 0, { ...print, height: 0.72 })
  })
  stand(k, notice, north - 0.5, () => {
    k.cyl(0, 1.05, 0, 0.03, 0.03, 2.3, 'metal:#8d9292', 8)
    k.box(0, 2.12, 0.04, 0.6, 0.25, 0.015, 'enamel:#1f2224')
    k.sign(0, 2.17, 0.049, 0.57, 0.1, 'Cyclists give way', '#e6e6df', '#1b1d1f', 0, { ...print, height: 0.7 })
    k.sign(0, 2.07, 0.049, 0.57, 0.1, 'to Pedestrians', '#e6e6df', '#1b1d1f', 0, { ...print, height: 0.7 })
  })
}

export default { paint } satisfies Place
