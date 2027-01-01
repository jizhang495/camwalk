import type { Vec2 } from '../../geo'
import { absolute, rigid, type Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { alongParts, pave } from './placeParts'
import type { cattleGrid } from './places/plans/grantchesterMeadows'
import type { Frame } from './solidSpans'

// Galvanised fittings on FP 1. The closer 2013 view shows the square pen
// bars and lower mesh, the 2024 view the lighter round tubes on the field gate.
// https://www.geograph.org.uk/photo/3543201 and /photo/7753757
const zinc = 'metal:#c6cacc',
  worn = 'metal:#999d9c',
  dark = 'metal:#656867'

export function grate(k: Kit, at: Frame, half: number) {
  // Keep the grate flush across a slope. Lay the steel strips on the same
  // terrain facets as the road, with a dark recess between them.
  const plate = (w: number, z: number, d: number, y: number, colour: string) =>
    pave(k, [at(-w, z - d), at(w, z - d), at(w, z + d), at(-w, z + d)], y, colour)
  plate(half + 0.01, 0, 0.88, -0.009, zinc)
  plate(half - 0.08, 0, 0.83, -0.004, '#302f2a')
  for (let i = -7; i <= 7; i++) plate(half - 0.08, i * 0.109, 0.029, 0.004, i % 3 ? dark : worn)
}

export function gridAndGate(k: Kit, { origin, at, half, rails, pen, swing }: ReturnType<typeof cattleGrid>) {
  grate(k, at, half)
  rigid(k, k.ground(...origin), () => {
    for (const [[x, z], [u, v]] of rails) {
      for (const [a, b] of [
        [x, z],
        [u, v],
      ]) {
        k.box(a, 0.53, b, 0.1, 1.41, 0.1, worn)
        k.box(a, 1.24, b, 0.11, 0.018, 0.11, zinc)
      }
      for (const y of [0.39, 0.76, 1.14]) k.rod(x, y, z, u, y, v, 0.024, zinc, 6)
    }
    for (const [i, p] of pen.entries()) {
      if (!(i % 2)) k.box(p[0], 0.545, p[1], 0.041, 1.36, 0.041, worn)
      if (!i) continue
      const q = pen[i - 1]
      for (const y of [0.25, 0.49, 0.73, 0.97, 1.21])
        k.box((p[0] + q[0]) / 2, y, (p[1] + q[1]) / 2, length(p, q) + 0.01, 0.029, 0.029, zinc, 0, yawOf(q, p))
    }
    const [hinge, end] = swing
    const w = length(hinge, end)
    k.at(hinge[0], 0, hinge[1], yawOf(hinge, end), () => {
      k.box(0, 0.53, 0, 0.092, 1.4, 0.092, zinc)
      for (const y of [0.23, 1.13]) {
        k.box(0.073, y, 0, 0.107, 0.03, 0.04, dark)
        k.cyl(0.104, y, 0, 0.022, 0.022, 0.08, worn, 6)
      }
      for (const x of [0.14, w - 0.04]) k.box(x, 0.7, 0, 0.035, 1.04, 0.035, zinc)
      for (const y of [0.2, 0.45, 0.7, 0.95, 1.2]) k.box(w / 2 + 0.05, y, 0, w - 0.19, 0.029, 0.029, zinc)
      for (let x = 0.21; x < w - 0.07; x += 0.1) k.box(x, 0.33, 0, 0.008, 0.25, 0.008, worn)
      for (const y of [0.28, 0.36]) k.box(w / 2 + 0.05, y, 0, w - 0.19, 0.008, 0.008, worn)
      k.box(w - 0.12, 1.055, 0.032, 0.17, 0.035, 0.038, dark)
    })
  })
}

/** Six-bar farm gate, the lower tubes set closer together. */
export function fieldGate(k: Kit, [a, b]: Vec2[]) {
  const w = length(a, b),
    x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      const r = w / 2 - 0.145
      for (const side of [-1, 1]) {
        k.cyl((side * w) / 2, 0.47, 0, 0.066, 0.066, 1.62, worn, 7)
        for (const y of [0.25, 1.03]) k.box(side * (r + 0.055), y, 0, 0.13, 0.036, 0.042, dark)
      }
      for (const y of [0.13, 0.27, 0.44, 0.64, 0.88, 1.14])
        k.rod(-r, y, 0, r, y, 0, y === 1.14 ? 0.026 : 0.019, zinc, 6)
      for (let i = -2; i <= 2; i++) k.box((i * r) / 2, 0.64, 0, 0.033, 1.06, 0.04, zinc)
    })
  )
}

/** Split timber posts and four strands of stock wire, following the bank. */
export function* stockFence(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 2.6, (w, i, last) => {
    const l = -w / 2,
      r = w / 2,
      a = k.ground(l, 0),
      b = k.ground(r, 0)
    k.box(l, 0.48, 0, 0.103, 1.34, 0.103, i % 2 ? '#716549' : '#82745a')
    if (last) k.box(r, 0.5, 0, 0.13, 1.36, 0.13, '#7b684e')
    absolute(k, () => {
      for (const y of [0.23, 0.48, 0.75, 1.04]) k.rod(l, a + y, 0.045, r, b + y, 0.045, 0.006, worn, 4)
    })
  })
}
