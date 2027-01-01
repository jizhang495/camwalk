import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { floodlight, surface, wirePanel } from './orchardParkSports'
import { boundary, courts, gate, lighting, park } from './plans/orchardParkPadel'

// The club photograph shows a black cage, glass returns at both ends,
// and open gates either side of the net. Follow the 2025 plan rather
// than the older tennis lines in the council's aerial photograph.
const black = 'enamel:#171d26',
  white = 'marking:#eeeee0'

function wall(k: Kit, w: number, glazed: boolean) {
  const low = glazed ? 3 : 0,
    high = glazed ? 4 : 3
  const n = Math.round(w / 2)
  if (glazed) panel(k, 0, 1.51, 0, w, 2.98, 'plateGlass:#9eb6bc')
  for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), high / 2 - 0.023, 0, 0.069, high + 0.126, 0.067, black)
  for (const y of [0.063, high]) k.box(0, y, 0, w, 0.069, 0.064, black)
  if (glazed) k.box(0, 3, 0, w, 0.049, 0.049, black)
  else for (const y of [1, 2]) k.box(0, y, 0, w, 0.034, 0.034, black)
  wirePanel(k, w, low, high, black, 0.153)
}

function* court(k: Kit, { centre, angle, half }: (typeof courts)[number]) {
  const fit = (paint: () => void) => terrain(k, () => k.at(centre[0], 0, centre[1], angle, paint))
  fit(() => {
    surface(k, -half, -10, half * 2, 20, -0.012, 'asphalt:#8fb253')
    for (const s of [-1, 1]) {
      surface(k, -half, 6.95 * s - 0.027, half * 2, 0.054, -0.004, white)
      k.box(s * half, 0.492, 0, 0.084, 1.135, 0.084, black)
      k.box(s * half, 2.219, 0, 0.066, 0.056, 2.818, black)
    }
    surface(k, -0.027, -7.147, 0.054, 14.294, -0.004, white)
    k.box(0, 0.917, 0, half * 2, 0.059, 0.037, '#dddccc')
    wirePanel(k, half * 2, 0.017, 0.893, '#232524', 0.089)
  })
  yield
  for (const s of [-1, 1]) {
    fit(() => {
      k.at(0, 0, s * 10, 0, () => wall(k, 2 * half, true))
      for (const side of [-1, 1]) {
        k.at(side * half, 0, s * 8, Math.PI / 2, () => wall(k, 4, true))
        k.at(side * half, 0, s * 3.685, Math.PI / 2, () => wall(k, 4.63, false))
      }
    })
    yield
  }
}

export default {
  *paint(k) {
    pave(k, [park(0, 0), park(32.63, 0), park(32.63, 35.26), park(0, 35.26)], -0.029, 'asphalt:#837b7a')
    for (const site of courts) yield* court(k, site)
    for (const p of lighting) floodlight(k, p, park(16.32, 17.65), 9.7)
    yield
    const green = 'enamel:#396558'
    yield* alongParts(k, boundary, 3, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 1.354, 0, 0.065, 2.865, 0.065, green)
      k.box(0, 2.735, 0, size, 0.034, 0.041, green)
      wirePanel(k, size, 0.041, 2.741, green, 0.226)
    })
    yield* alongParts(k, gate, 2, (size) => {
      for (const x of [-0.762, 0.762]) k.box(x, 1.355, 0, 0.081, 2.681, 0.081, green)
      for (const y of [0.082, 2.23, 2.672]) k.box(0, y, 0, size, 0.067, 0.067, green)
      k.box(0, 1.707, -0.052, 1.28, 0.458, 0.045, '#243d5d')
      k.sign(0, 1.707, -0.077, 1.164, 0.237, 'Padel United', '#243d5d', '#f6f5ea', Math.PI, {})
      k.box(-0.718, 1.239, -0.064, 0.147, 0.264, 0.074, black)
      panel(k, -0.718, 1.26, -0.105, 0.114, 0.113, '#9caaa9')
      wirePanel(k, size, 0.084, 2.676, green, 0.128)
    })
  },
} satisfies Place
