import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter, lining } from './displayJoinery'
import { pendant } from './greenStreetFittings'
import { plant } from './peasHillFronts'

const navy = '#143457',
  red = '#bd2531',
  ivory = '#f0ead9',
  brass = 'metal:#c6a05e',
  wood = '#452c27'

// A pair of suspended notices just inside a three-light window. The yellow
// lower band and dark ground are visible in the June 2024 Guildhall view.
function notice(k: Kit, x: number, h: number) {
  for (const dx of [-0.31, 0.31]) k.box(x + dx, (h + 2.08) / 2, -0.18, 0.009, h - 2.08, 0.009, '#333941')
  k.box(x, 1.262, -0.182, 0.841, 1.664, 0.026, navy)
  panel(k, x, 0.531, -0.166, 0.833, 0.191, '#e2c53b')
  panel(k, x, 0.761, -0.165, 0.756, 0.109, '#2c7ec6')
  for (const y of [1.763, 1.878]) panel(k, x, y, -0.165, 0.52, 0.053, '#e4c561')
  k.cyl(x, 1.322, -0.164, 0.294, 0.294, 0.009, '#d2b04a', 12, Math.PI / 2)
  k.cyl(x, 1.322, -0.155, 0.264, 0.264, 0.009, red, 12, Math.PI / 2)
  panel(k, x, 1.322, -0.148, 0.411, 0.103, ivory)
}

// The fixtures behind the signs are inferred. Keep an aisle from the
// recessed red doors to the service desk at the rear of the shop.
export function bookmaker(k: Kit, h: number) {
  k.at(0.38, 0, 0.075, 0, () => lining(k, 11.49, h, 4.48, '#c8c6bf', '#464453'))
  k.box(-4.115, 0.012, -0.724, 2.213, 0.024, 1.29, '#343139')
  k.at(-3.1, 0, -3.29, 0, () => counter(k, 3.98, navy, ivory))
  for (const x of [-1.807, -0.522, 2.624]) notice(k, x, h)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 1.287 + 0.386
    k.box(x, 1.838, -4.289, 1.258, 0.766, 0.104, '#242528')
    panel(k, x, 1.838, -4.228, 1.19, 0.693, navy)
    panel(k, x, 2.123, -4.223, 1.19, 0.101, i % 3 ? '#487093' : red)
    for (let row = 0; row < 4; row++) {
      const y = 1.969 - row * 0.123
      panel(k, x - 0.204, y, -4.221, 0.477 + ((i + row) % 3) * 0.079, 0.036, ivory)
      panel(k, x + 0.378, y, -4.221, 0.18, 0.056, row === 1 ? '#efb32c' : '#88b4c3')
    }
  }
  // Wide oak writing shelf and a row of slip dispensers.
  k.box(3.763, 0.989, -0.588, 3.746, 0.06, 0.49, '#c29464')
  for (const x of [2.084, 3.755, 5.439]) {
    k.box(x, 0.48, -0.581, 0.097, 0.963, 0.389, navy)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.162, 1.093, -0.54, 0.278, 0.142, 0.204, navy)
      k.box(x + s * 0.162, 1.169, -0.532, 0.251, 0.185, 0.068, ivory, 0.195)
    }
  }
  for (const x of [-0.865, 0.203, 1.271]) {
    k.box(x, 0.48, -2.312, 0.535, 0.96, 0.452, navy)
    k.box(x, 0.967, -2.23, 0.72, 0.079, 0.664, red)
    k.box(x, 1.317, -2.342, 0.654, 0.611, 0.163, '#242528', -0.21)
    k.box(x, 1.339, -2.255, 0.569, 0.486, 0.017, '#638ead', -0.21)
    k.box(x, 1.034, -2.028, 0.383, 0.048, 0.157, ivory)
    k.cyl(x, 0.324, -1.46, 0.044, 0.048, 0.648, 'metal:#acacad', 8)
    k.cyl(x, 0.689, -1.46, 0.203, 0.203, 0.116, red, 10)
  }
}

// The historic core appraisal puts the club above the bookmaker. Only
// the entrance and a stair turning away at the landing are visible here.
// Bamboo and tropical styling from https://kikivenue.com/about
// https://www.greatercambridgeplanning.org/media/mmfaehaw/guildhall-street-guildhall-place.pdf#page=2
export function clubLobby(k: Kit, h: number) {
  k.at(-1.286, 0, 0.034, 0, () => lining(k, 5.06, h, 5.693, '#2d3f3b', '#3e302d'))
  // The stair behind the right leaf rises to a half landing. Keep the
  // stairwell clear above the flight, behind the solid timber fascia.
  for (let i = 0; i < 9; i++) {
    const height = 0.172 * (i + 1),
      z = -1.68 - 0.289 * i
    k.box(0.164, height / 2, z, 1.76, height, 0.289, wood)
    k.box(0.164, height - 0.015, z + 0.138, 1.76, 0.031, 0.035, brass)
  }
  k.box(0.164, 0.774, -4.878, 1.76, 1.548, 1.461, wood)
  for (const x of [-0.686, 1.014]) {
    for (const i of [0, 4, 8]) k.box(x, 0.615 + 0.172 * i, -1.68 - i * 0.289, 0.046, 0.897, 0.046, brass)
    k.rod(x, 1.054, -1.68, x, 2.43, -3.992, 0.035, brass, 7)
  }
  k.at(-2.246, 0, -2.754, 0, () => counter(k, 2.12, wood, '#a77449'))
  for (let i = 0; i < 19; i++) {
    const x = -3.238 + 0.11 * i
    k.cyl(x, 0.484, -2.42, 0.049, 0.049, 0.759, i % 3 ? '#bc8a49' : '#a8753a', 6)
  }
  for (const x of [-2.956, -1.672]) pendant(k, x, -2.517, h, 1.88, '#ba724d')
  k.at(-2.185, 0, -4.799, 0, () => {
    k.box(0, h / 2, 0, 2.981, h, 0.127, '#182821')
    k.sign(0, 1.639, 0.072, 1.692, 0.478, 'KIKI', 'transparent', '#fcaf75', 0, {
      weight: 800,
      tracking: 0.23,
      border: false,
    })
  })
  k.at(-3.128, 0, -1.044, 0, () => plant(k, 0, 0, 2.914, '#9e603f'))
  k.at(-2.966, 0, -2.892, 0, () => plant(k, 0, 0.94, 0.945, brass))
}
