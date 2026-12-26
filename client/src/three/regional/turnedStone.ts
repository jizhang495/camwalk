import type { Kit } from '../kit'

// Turned stone ornaments: garden vases, urns and ball finials. They are drawn
// as faces, so that a whole street of them shares one mesh.
export type Profile = readonly (readonly [radius: number, height: number, lobes?: number])[]

/** A shape of revolution on (x, y, z). `scale` sizes the profile. Radii with a
 * third figure swell into that many upright lobes. Each profile runs upwards. */
export function turned(
  k: Kit,
  profile: Profile,
  x: number,
  y: number,
  z: number,
  scale: number,
  tint: string,
  sides = 20
) {
  const ring = ([r, h, lobes = 0]: Profile[number], i: number): [number, number, number] => {
    // Neighbouring corners alternate between the crest and the groove of a lobe.
    const e = r * scale * (lobes && i % 2 ? 1 - lobes : 1),
      t = (-i * 2 * Math.PI) / sides
    return [x + e * Math.cos(t), y + h * scale, z + e * Math.sin(t)]
  }
  for (let j = 1; j < profile.length; j++) {
    const low = profile[j - 1],
      high = profile[j]
    for (let i = 0; i < sides; i++) {
      const [a, b, c, d] = [ring(low, i), ring(low, i + 1), ring(high, i + 1), ring(high, i)]
      const u = (n: number) => (n * 2 * Math.PI * Math.max(low[0], high[0]) * scale) / sides
      const [v, w] = [low[1] * scale, high[1] * scale]
      if (low[0] > 0)
        k.tri(a, b, c, tint, [
          [u(i), v],
          [u(i + 1), v],
          [u(i + 1), w],
        ])
      if (high[0] > 0)
        k.tri(a, c, d, tint, [
          [u(i), v],
          [u(i + 1), w],
          [u(i), w],
        ])
    }
  }
}

/** Gadrooned bowl, swagged belly, narrow neck and a pine cone. One unit tall. */
const vaseLine: Profile = [
  [0.165, 0],
  [0.165, 0.03],
  [0.145, 0.05],
  [0.1, 0.1],
  [0.083, 0.16],
  [0.083, 0.195],
  [0.115, 0.215],
  [0.17, 0.27, 0.13],
  [0.195, 0.335, 0.13],
  [0.187, 0.36, 0.08],
  [0.205, 0.385],
  [0.222, 0.44],
  [0.205, 0.52],
  [0.15, 0.58],
  [0.108, 0.605],
  [0.116, 0.645],
  [0.112, 0.67],
  [0.062, 0.695],
  [0.05, 0.75],
  [0.066, 0.785],
  [0.082, 0.83, 0.12],
  [0.083, 0.89, 0.12],
  [0.055, 0.95, 0.12],
  [0, 1],
]
/** Carved vase of the given height. Drapery hangs from the shoulder in six swags. */
export function carvedVase(k: Kit, x: number, y: number, z: number, h: number, tint: string) {
  turned(k, vaseLine, x, y, z, h, tint)
  const n = 6
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) * 2 * Math.PI) / n
    const at = (a: number, r: number, v: number, w: number, d: number) =>
      k.ball(x + r * h * Math.cos(a), y + v * h, z + r * h * Math.sin(a), w * h, d * h, w * h, tint)
    at(t, 0.196, 0.43, 0.052, 0.034)
    at(t + 0.3, 0.19, 0.465, 0.046, 0.032)
    at(t - 0.3, 0.19, 0.465, 0.046, 0.032)
    at(t + Math.PI / n, 0.165, 0.535, 0.04, 0.045)
  }
}

/** A stone ball on a short neck. `r` is its radius. */
export function ballFinial(k: Kit, x: number, y: number, z: number, r: number, tint: string) {
  const line: [number, number][] = [
    [0.62, 0],
    [0.62, 0.12],
    [0.34, 0.24],
    [0.3, 0.42],
  ]
  for (let i = 1; i <= 10; i++) {
    const t = -Math.PI / 2 + 0.3 + ((Math.PI - 0.3) * i) / 10
    line.push([i === 10 ? 0 : Math.cos(t), 1.34 + Math.sin(t)])
  }
  turned(k, line, x, y, z, r, tint, 20)
}
