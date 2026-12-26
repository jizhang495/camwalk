import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import type { Fittings } from './graftonFittings'
import type { Place } from './placePainters'
import { along } from './placeParts'
import { bench, hoops } from './sidgwickFurniture'
import { stand, stripe } from './yardParts'

// Painters for graftonFittings.ts. Every piece stands upright on the ground at its own place.
const steel = 'metal:#9aa0a1',
  black = 'enamel:#1f2223',
  yellow = 'enamel:#d9a92c',
  railing = 'metal:#7d7468'

/** Steel post with a glass bowl under a wide shallow dish. */
export function dishLamp(k: Kit, tall = 5) {
  k.cyl(0, 0.55, 0, 0.075, 0.085, 1.3, steel, 10)
  k.cyl(0, (tall + 1.1) / 2, 0, 0.045, 0.055, tall - 1.1, steel, 10)
  k.cyl(0, tall + 0.16, 0, 0.13, 0.05, 0.42, 'glass:#dfe2dc', 10)
  k.cyl(0, tall + 0.42, 0, 0.5, 0.36, 0.05, steel, 18)
  k.cyl(0, tall + 0.48, 0, 0.1, 0.48, 0.08, steel, 18)
}
export function bandedPost(k: Kit) {
  k.cyl(0, 0.45, 0, 0.075, 0.075, 1.06, black, 12)
  k.cyl(0, 0.84, 0, 0.077, 0.077, 0.12, yellow, 12)
  k.cyl(0, 0.99, 0, 0.06, 0.075, 0.03, black, 12)
}
export function ironPost(k: Kit) {
  k.cyl(0, 0.08, 0, 0.095, 0.11, 0.3, black, 10)
  k.cyl(0, 0.52, 0, 0.055, 0.075, 0.76, black, 10)
  for (const y of [0.3, 0.78]) k.cyl(0, y, 0, 0.085, 0.085, 0.035, black, 10)
  k.ball(0, 0.96, 0, 0.075, 0.075, 0.075, black)
}
/** Guard rail in lengths of about two metres. */
export function guardRail(k: Kit, line: Vec2[], finish = railing) {
  along(k, line, 2, (size, _, last) => {
    for (const y of [0.14, 1.04]) k.box(0, y, 0, size, 0.045, 0.045, finish)
    const n = Math.round(size / 0.145)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, 0.59, 0, 0.018, 0.88, 0.018, finish)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.5, 0, 0.06, 1.16, 0.06, finish)
  })
}
/** Square litter bin of brushed steel with a round opening on two sides. */
export function litterBin(k: Kit) {
  k.box(0, 0.5, 0, 0.56, 1.02, 0.56, 'metal:#a8adad')
  k.box(0, 0.05, 0, 0.6, 0.14, 0.6, 'metal:#5d6262')
  k.box(0, 1.05, 0, 0.62, 0.09, 0.62, 'metal:#8d9393')
  for (const s of [-1, 1]) k.cyl(0, 0.76, s * 0.283, 0.13, 0.13, 0.012, '#17191a', 14, Math.PI / 2)
}
/** Rubbish bin on four wheels with a sloping lid. */
export function skip(k: Kit, tint: string) {
  const body = 'matte:' + tint
  k.box(0, 0.62, 0, 1.24, 0.94, 0.88, body)
  k.box(0, 1.14, 0.06, 1.3, 0.09, 0.98, body, 0.1)
  k.box(0, 1.06, 0, 1.3, 0.06, 0.94, 'matte:#24272a')
  for (const x of [-0.66, 0.66]) k.box(x, 0.9, 0, 0.05, 0.12, 0.5, 'matte:#24272a')
  for (const x of [-0.5, 0.5])
    for (const z of [-0.33, 0.33]) k.cyl(x, 0.07, z, 0.09, 0.09, 0.05, '#17191a', 10, 0, 0, Math.PI / 2)
}
/** Flush boards 2.3 m high in dark blue, with lighter bands at the foot and the head. */
export function hoardingRun(k: Kit, line: Vec2[]) {
  along(k, line, 2.44, (size, _, last) => {
    k.box(0, 1.1, 0, size + 0.01, 2.3, 0.05, 'matte:#1f3a63')
    for (const y of [0.13, 2.22]) k.box(0, y, 0, size + 0.02, 0.17, 0.075, 'matte:#4e86a8')
    k.box(-size / 2, 1.16, 0, 0.012, 1.9, 0.056, 'matte:#182d4d')
    if (last) k.box(size / 2, 1.1, 0, 0.08, 2.3, 0.08, 'matte:#1f3a63')
  })
}

export function* paintFittings(k: Kit, f: Fittings) {
  for (const [x, z, tall] of f.lamps ?? []) stand(k, [x, z], 0, () => dishLamp(k, tall))
  yield
  for (const p of f.posts ?? []) stand(k, p, 0, () => bandedPost(k))
  for (const p of f.iron ?? []) stand(k, p, 0, () => ironPost(k))
  yield
  for (const line of f.rails ?? []) {
    guardRail(k, line)
    yield
  }
  for (const [a, b, count, pattern] of f.stands ?? []) {
    hoops(k, a, b, count, pattern)
    yield
  }
  for (const [x, z, yaw] of f.litter ?? [])
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => litterBin(k)))
  for (const [x, z, yaw] of f.benches ?? []) bench(k, x, z, yaw)
  for (const [x, z, yaw, tint] of f.skips ?? [])
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => skip(k, tint)))
  yield
  if (f.hoarding) hoardingRun(k, f.hoarding)
}

/** A whole painted line, solid or in dashes, at the level of the surface it lies on. */
export function mark(
  k: Kit,
  line: Vec2[],
  options: { wide?: number; dash?: number; gap?: number; finish?: string; y?: number } = {}
) {
  let long = 0
  for (let i = 1; i < line.length; i++)
    long += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
  stripe(k, line, [0, long], 0, options)
}
/** Bars of a zebra crossing between two points, lying along the road and `wide` metres long. */
export function zebra(k: Kit, a: Vec2, b: Vec2, wide: number, y: number) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(2, Math.round(d / 1.1)),
    [u, v] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  terrain(k, () => {
    for (let i = 0; i < n; i++) {
      const at = (s: number, r: number): [number, number, number] => [
        a[0] + u * s - v * r,
        y,
        a[1] + v * s + u * r,
      ]
      const [from, to] = [(i + 0.2) * (d / n), (i + 0.75) * (d / n)]
      const [p, q, r, s] = [at(from, -wide / 2), at(to, -wide / 2), at(to, wide / 2), at(from, wide / 2)]
      k.tri(p, s, r, 'marking:#dcdacf')
      k.tri(p, r, q, 'marking:#dcdacf')
    }
  })
}
/** Raised kerb of dressed stone along the edge of a bed or a pavement. */
export function kerb(k: Kit, line: Vec2[], high = 0.09, finish = 'stone:#a9a49a') {
  along(k, line, 1.8, (size) => k.box(0, high / 2 - 0.09, 0, size + 0.02, high + 0.18, 0.14, finish))
}

/** Ribbon of a mapped way in another finish than the standard one, at the usual level of its kind. */
export const laid =
  (finish: string, y = -0.009): NonNullable<Place['ribbon']> =>
  (k, _, __, { point, half, d }) => {
    const n = Math.max(1, Math.ceil(d / 6))
    for (let i = 0; i < n; i++) {
      const a = point(i / n, -half, y),
        b = point((i + 1) / n, half, y)
      k.tri(a, point(i / n, half, y), b, finish)
      k.tri(a, b, point((i + 1) / n, -half, y), finish)
    }
  }
