import { rigid, type Kit } from '../../kit'
import {
  boards,
  bollards,
  collegeRails,
  gates,
  gateYaw,
  gateway,
  lamps,
  leaves,
  melbourneYard,
  pathHalf,
  piers,
} from '../melbourneGardens'
import { bollard } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, lampColumn } from '../placeParts'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'

// Melbourne Place and the gateway of Parkside College. The photographs stand in
// melbourneGardens.ts.
const iron = 'enamel:#1f2326',
  blue = 'enamel:#23406f'

/** Tall rails with pointed heads between two bars. */
function tallRails(k: Kit, line: (typeof collegeRails)[number], high: number) {
  along(k, line, 2.6, (size) => {
    for (const y of [0.18, high - 0.2]) k.box(0, y, 0, size + 0.01, 0.045, 0.02, iron)
    const n = Math.round(size / 0.14)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * size
      k.box(x, high / 2 - 0.02, 0, 0.018, high - 0.04, 0.018, iron)
      k.cyl(x, high + 0.03, 0, 0.002, 0.02, 0.1, iron, 4)
    }
    k.box(-size / 2, high / 2, 0, 0.055, high + 0.06, 0.055, iron)
  })
}

/** Blue steel gate leaf: a frame filled with crossing flats. */
function lattice(k: Kit, w: number, high: number) {
  for (const x of [0.03, w - 0.03]) k.box(x, high / 2 + 0.1, 0, 0.07, high, 0.07, blue)
  for (const y of [0.14, high * 0.5 + 0.1, high + 0.06]) k.box(w / 2, y, 0, w, 0.06, 0.05, blue)
  const n = 5,
    p = (w - 0.06) / n
  for (let i = 0; i < n; i++)
    for (const [low, up] of [
      [0.16, high * 0.5 + 0.08],
      [high * 0.5 + 0.12, high + 0.04],
    ])
      for (const s of [-1, 1]) {
        const x = 0.03 + (i + 0.5) * p
        k.rod(x + (s * p) / 2, low, 0.012 * s, x - (s * p) / 2, up, 0.012 * s, 0.016, blue, 4)
      }
  for (let i = 0; i <= n; i++) k.cyl(0.03 + i * p, high + 0.17, 0, 0.002, 0.03, 0.18, blue, 4)
}

const place: Place = {
  ribbon(k, _f, _i, s) {
    // Large slabs in long courses, worn darker at both edges.
    strip(k, s, -pathHalf, pathHalf, 'flags:#b7b0a4', -0.012)
    for (const side of [-1, 1])
      strip(k, s, side * pathHalf, side * (pathHalf + 0.3), 'pavement:#8f887b', -0.016)
  },
  *paint(k) {
    yield* paintYard(k, melbourneYard)
    for (const { at, yaw, high, size, tint } of piers)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], yaw, () => {
          k.box(0, high / 2 - 0.1, 0, size, high + 0.1, size, tint)
          k.box(0, high - 0.02, 0, size + 0.07, 0.08, size + 0.07, 'stone:#a8a295')
          k.box(0, high + 0.05, 0, size - 0.06, 0.05, size - 0.06, 'stone:#a8a295')
        })
      )
    yield
    for (const { from, to } of leaves)
      rigid(k, k.ground(...from), () =>
        k.at(from[0], 0, from[1], Math.atan2(from[1] - to[1], to[0] - from[0]), () => {
          const w = Math.hypot(to[0] - from[0], to[1] - from[1])
          for (const y of [0.12, 0.62, 1.05]) k.box(w / 2, y, 0, w, 0.03, 0.025, iron)
          for (let i = 0; i <= 8; i++) k.box((i / 8) * w, 0.58, 0, 0.016, 1.05, 0.016, iron)
        })
      )
    yield
    for (const line of collegeRails) tallRails(k, line, 1.6)
    yield
    for (const { at, yaw } of lamps) lampColumn(k, at[0], at[1], yaw, 5.2, 'metal:#979c9d')
    for (const at of bollards) bollard(k, at, 0)
    for (const { from, to } of gates)
      rigid(k, k.ground(...from), () =>
        k.at(from[0], 0, from[1], Math.atan2(from[1] - to[1], to[0] - from[0]), () =>
          lattice(k, gateway.leaf, 2.1)
        )
      )
    for (const { at, w, h, y } of boards)
      rigid(k, k.ground(...at), () =>
        k.at(at[0], 0, at[1], gateYaw, () => {
          if (y < 1.2)
            for (const s of [-1, 1]) k.box(s * (w / 2 - 0.05), 0.75, -0.03, 0.05, 1.6, 0.05, 'metal:#a5aaac')
          k.box(0, y, 0, w, h, 0.05, '#eceeec')
          k.box(0, y - h * 0.32, 0.027, w - 0.06, h * 0.28, 0.006, '#4f8fc4')
          k.cyl(0, y + h * 0.2, 0.03, w * 0.2, w * 0.2, 0.01, '#4f8fc4', 20, Math.PI / 2)
          k.cyl(0, y + h * 0.2, 0.037, w * 0.12, w * 0.12, 0.01, '#eceeec', 20, Math.PI / 2)
        })
      )
  },
}
export default place
