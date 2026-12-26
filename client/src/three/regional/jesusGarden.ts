import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'

// Clipped yews, conifers and shrubs of Second Court, Jesus College. Their
// places follow from the camera of the view of 2000 on the laser survey.
// https://www.geograph.org.uk/photo/7254897 (3 June 2022)
// https://cambridge2000.com/cambridge2000/html/0003/P3190305.html (2000)
type V = [number, number, number]

/** Clipped yew like an egg on its narrow end, with its head pushed to one side. */
export function eggYew(k: Kit, x: number, z: number, w: number, h: number, lean: Vec2, seed: number) {
  const r = rng(seed),
    { core, tints, light = 1 } = foliage('#7f953a')
  // Radius at a share of the height: a narrow foot, full shoulders and a flat crown.
  const girth = (t: number) =>
    (w / 2) *
    (t < 0.62
      ? 0.56 + 0.44 * Math.sin((Math.PI / 2) * (t / 0.62) ** 0.8)
      : Math.sqrt(Math.max(0, 1 - ((t - 0.62) / 0.38) ** 2.5)))
  const at = (a: number, t: number, by = 1): V => {
    const d = girth(t) * by * (1 + 0.035 * Math.sin(3 * a + seed) + 0.02 * Math.sin(7 * t + 2 * a)),
      s = t * t * (1.6 - 0.6 * t)
    return [lean[0] * s + d * Math.cos(a), 0.05 + t * h * by, lean[1] * s + d * Math.sin(a)]
  }
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.02, 0, w * 0.33, w * 0.36, 0.05, '#5c4a38', 16)
      const around = 18,
        rows = [0, 0.14, 0.32, 0.5, 0.66, 0.79, 0.89, 0.96, 1]
      for (let j = 1; j < rows.length; j++)
        for (let i = 0; i < around; i++) {
          const spot = (n: number, t: number): [V, Vec2] => [
            at((n / around) * Math.PI * 2, t, 0.96),
            [(n / around) * Math.PI * w, t * h],
          ]
          const [a, b, c, d] = [
              spot(i, rows[j - 1]),
              spot(i + 1, rows[j - 1]),
              spot(i + 1, rows[j]),
              spot(i, rows[j]),
            ],
            // The foot stands in its own shade.
            dim = (t: number) => 0.8 + 0.5 * Math.min(1, t * 2),
            [p, q] = [dim(rows[j - 1]), dim(rows[j])]
          k.tri(a[0], c[0], b[0], core, [a[1], c[1], b[1]], [p, q, p])
          if (j < rows.length - 1) k.tri(a[0], d[0], c[0], core, [a[1], d[1], c[1]], [p, q, q])
        }
      // Short shoots lie close, as a hedge looks some weeks after the shears.
      const n = Math.round(w * h * 190)
      for (let i = 0; i < n; i++) {
        const v = (i + 0.5) / n,
          t = v < 0.82 ? 0.02 + v : 1 - 0.16 * ((1 - v) / 0.18) ** 1.6,
          a = i * 2.39996 + r(0.3),
          [c, s] = [Math.cos(a), Math.sin(a)],
          crown = Math.max(0, (t - 0.7) / 0.3),
          roll = (r() - 0.5) * 1.7,
          l = 0.2 + r(0.08),
          p = at(a, t, 0.955)
        const up: V = [
          c * (0.3 - 1.1 * crown) - s * roll * 0.7,
          1 - 0.72 * crown,
          s * (0.3 - 1.1 * crown) + c * roll * 0.7,
        ]
        const side: V = [-s, -roll * 0.6, c]
        const bright = light * (0.85 + 0.3 * t)
        leafCard(
          k,
          (u, along) => [0, 1, 2].map((m) => p[m] + l * (up[m] * (along - 0.15) + side[m] * 0.3 * u)) as V,
          tints[Math.floor(r(tints.length))],
          [0.7 * bright, 1.1 * bright]
        )
      }
    })
  )
}

/** Conifer in whorls of level branches. The golden kind is a dense upright column. */
export function conifer(
  k: Kit,
  x: number,
  z: number,
  h: number,
  reach: number,
  seed: number,
  golden = false,
  tint = golden ? '#b5a93c' : '#7a8a70'
) {
  const r = rng(seed),
    { core, tints, light = 1 } = foliage(tint)
  const edge = (t: number) =>
    golden
      ? reach * Math.max(0, Math.sin(Math.PI * (0.2 + 0.78 * t))) ** 0.6 + 0.05
      : reach * (1 - t) ** 0.85 + 0.06
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, h * 0.42, 0, 0.03, golden ? 0.06 : 0.13, h * 0.9, '#6b5a4a', 7)
      // A shaded heart keeps the light from passing straight through.
      const heart = golden ? 0.72 : 0.5
      for (let i = 0; i < 4; i++) {
        const [a, b] = [0.04 + i * 0.22, 0.04 + (i + 1) * 0.22]
        k.cyl(0, (h * (a + b)) / 2, 0, edge(b) * heart, edge(a) * heart, h * 0.22, core, 8)
      }
      const put = (p: V, up: V, side: V, l: number, bright: number) =>
        leafCard(
          k,
          (u, along) => [0, 1, 2].map((m) => p[m] + l * (up[m] * along + side[m] * 0.42 * u)) as V,
          tints[Math.floor(r(tints.length))],
          [0.6 * bright * light, 1.15 * bright * light]
        )
      const rings = Math.round(h / (golden ? 0.17 : 0.27))
      for (let j = 0; j < rings; j++) {
        const t = (j + 0.5) / rings,
          y = 0.12 + (h - 0.4) * t,
          d = edge(t),
          arms = Math.max(5, Math.round((golden ? 12 : 15) * Math.sqrt(d / reach)))
        for (let i = 0; i < arms; i++) {
          const a = ((i + (j % 2) * 0.5 + r(0.5)) / arms) * Math.PI * 2,
            [c, s] = [Math.cos(a), Math.sin(a)],
            long = d * (0.84 + r(0.3))
          if (golden) {
            put(
              [c * long * 0.72, y, s * long * 0.72],
              [c * 0.5, 0.95, s * 0.5],
              [-s, 0, c],
              0.42,
              0.9 + 0.2 * t
            )
            continue
          }
          // Branches droop from the stem and lift again at the tip.
          const n = Math.max(1, Math.round(long / 0.5)),
            fall = -0.14 * (1 - t)
          for (let m = 0; m < n; m++) {
            const f = 1 - (m * 0.42) / Math.max(1, long),
              from: V = [c * long * (f - 0.34), y + fall * long * f, s * long * (f - 0.34)]
            put(from, [c, 0.14 + 0.5 * t, s], [-s, 0.1 - r(0.2), c], 0.62, 0.85 + 0.3 * f)
            put(from, [c * 0.8, -0.28, s * 0.8], [s * 0.35, 0.9, -c * 0.35], 0.5, 0.7 + 0.2 * f)
          }
        }
      }
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4
        put([0, h - 0.62, 0], [0, 1, 0], [Math.cos(a) * 0.7, 0, Math.sin(a) * 0.7], 0.66, 1.1)
      }
    })
  )
}

/** Low evergreens in the bed below the windows. */
export function bedShrub(k: Kit, x: number, z: number, w: number, h: number, seed: number) {
  const tone = ['#7f9140', '#6d8462', '#8d9a4c'][seed % 3]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => leafyShrub(k, [0, 0, 0], w, h, foliage(tone), { seed }))
  )
}

/** Black standard with a square lantern. */
export function collegeLamp(k: Kit, x: number, z: number, height: number) {
  const iron = 'enamel:#1f2324'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.3, () => {
      k.cyl(0, 0.35, 0, 0.075, 0.12, 0.8, iron, 10)
      k.cyl(0, height / 2, 0, 0.036, 0.055, height - 0.6, iron, 8)
      const y = height - 0.42
      k.cyl(0, y, 0, 0.1, 0.05, 0.08, iron, 6)
      k.at(0, 0, 0, Math.PI / 4, () => {
        k.cyl(0, y + 0.24, 0, 0.2, 0.12, 0.4, 'glass:#dcdcca', 4)
        k.cyl(0, y + 0.51, 0, 0.05, 0.24, 0.15, iron, 4)
      })
      k.cyl(0, y + 0.62, 0, 0.012, 0.03, 0.1, iron, 5)
    })
  )
}
