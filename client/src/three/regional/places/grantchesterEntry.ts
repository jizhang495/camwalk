import { rigid, type Kit } from '../../kit'
import { grate, stockFence } from '../grantchesterGates'
import type { Place } from '../placePainters'
import { alongParts, boardFence, gravelUV, pave, shrub } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import { at, back, boards, gate, wire, yaw } from './plans/grantchesterEntry'

// N Chadwick, https://www.geograph.org.uk/photo/5394733 (17 February
// 2017). OSM still records a grid in December 2026. Keep the shared path
// and motorcycle symbols, without copying the earlier temporary notices.
const steel = 'metal:#888c8c'
const oak = 'matte:#665638'

function roundels(k: Kit) {
  const white = '#eeeeda',
    blue = '#255a9b',
    black = '#262b29'
  for (const x of [-0.32, 0.32]) k.cyl(x, 1.32, 0, 0.034, 0.034, 3.03, steel, 7)
  k.box(0, 2.38, 0.066, 1.02, 0.81, 0.036, '#484d4d')
  k.box(0, 2.38, 0.086, 0.99, 0.78, 0.008, white)
  const disc = (x: number, y: number, r: number, z: number, tint: string) =>
    k.cyl(x, y, z, r, r, 0.004, tint, 18, Math.PI / 2)
  disc(-0.237, 2.54, 0.194, 0.094, blue)
  disc(0.237, 2.54, 0.194, 0.094, '#a43b36')
  disc(0.237, 2.54, 0.146, 0.099, white)
  for (const side of [-1, 1]) {
    const x = side * 0.237,
      y = side < 0 ? 2.59 : 2.51
    const ink = side < 0 ? white : black
    for (const dx of [-0.072, 0.072]) {
      disc(x + dx, y, 0.041, 0.104, ink)
      disc(x + dx, y, side < 0 ? 0.033 : 0.021, 0.109, side < 0 ? blue : white)
    }
    k.box(x, y + 0.032, 0.113, 0.124, side < 0 ? 0.014 : 0.042, 0.005, ink)
    k.box(x + 0.051, y + 0.047, 0.113, 0.014, 0.109, 0.005, ink, 0, 0, 0.38)
  }
  disc(-0.237, 2.515, 0.018, 0.113, white)
  k.box(-0.237, 2.461, 0.113, 0.031, 0.066, 0.005, white)
  for (const s of [-1, 1]) k.box(-0.237 + s * 0.024, 2.41, 0.113, 0.017, 0.076, 0.005, white, 0, 0, s * 0.61)
  k.sign(0, 2.16, 0.097, 0.83, 0.12, 'Public footpath', white, '#313735')
}

export default {
  ribbon(k, _way, _i, section) {
    strip(k, section, -section.half, section.half, 'aggregate:#93806b', -0.021)
  },
  *paint(k) {
    pave(
      k,
      [
        at(-1.08, -1.25),
        at(0.64, -2.45),
        at(4.51, -1.37),
        at(4.77, 1.63),
        at(3.82, 4.7),
        at(2.75, 8.1),
        at(2.14, 11.5),
        at(0.57, 15.8),
        at(-1.16, 15.5),
      ],
      -0.018,
      'aggregate:#80705f',
      gravelUV
    )
    grate(k, at, 0.89)
    rigid(k, k.ground(...gate), () =>
      k.at(gate[0], 0, gate[1], yaw, () => {
        for (const x of [0.96, 4.52]) {
          k.box(x, 0.58, 0, 0.205, 1.65, 0.205, oak)
          k.box(x, 1.4, 0, 0.206, 0.047, 0.206, '#847358')
        }
        for (const x of [1.16, 4.32]) k.box(x, 0.69, 0, 0.12, 1.21, 0.1, '#685d3f')
        for (const y of [0.18, 0.43, 0.68, 0.93, 1.19]) k.box(2.74, y, 0.071, 3.26, 0.086, 0.047, oak)
        for (const s of [-1, 1]) k.box(2.74, 0.69, s * 0.115, 3.32, 0.105, 0.042, '#665833', 0, 0, s * 0.316)
        for (const y of [0.16, 1.18]) {
          k.box(4.23, y, 0.112, 0.58, 0.061, 0.022, steel)
          k.cyl(4.415, y, 0.108, 0.024, 0.024, 0.17, steel, 6)
        }
        k.box(1.12, 1.04, 0.127, 0.35, 0.052, 0.042, steel)
        k.at(5.28, 0, 0.2, -0.08, () => roundels(k))
      })
    )
    yield
    boardFence(k, boards, 1.85, '#73654d')
    yield* alongParts(k, boards, 1.83, (w) => {
      const count = Math.round(w / 0.137)
      for (let i = 0; i < count; i++)
        k.box(
          ((i + 0.5) / count - 0.5) * w,
          0.99,
          0.025,
          w / count - 0.009,
          1.75,
          0.029,
          i % 3 ? '#766b57' : '#81735c'
        )
    })
    yield* stockFence(k, back)
    yield* stockFence(k, wire)
    thicket(k, [at(-2.58, 13.4), at(-2.34, 6.1), at(-2.35, 0.2)], 1.85, 2.37, { sprays: 3.1 })
    yield
    shrub(k, ...at(4.66, -0.17), 0.87, '#546530')
    for (let i = 0; i < 28; i++)
      tuft(k, ...at(4.25 + i * 0.09, 0.48 + Math.cos(i) * 0.21), 0.16 + (i % 5) * 0.061, '#788346')
  },
} satisfies Place
