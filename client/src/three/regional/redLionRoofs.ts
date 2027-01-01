import type { Vec2 } from '../../geo'
import { panel, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'

// The thatcher's swept ridge and cut-work band are particularly distinct
// in the west view. https://www.geograph.org.uk/photo/7300907
export const straw = 'thatch:#594f46'
const ridge = 'thatch:#6b5e53'
const end = 'thatch:#524539'
export const lime = 'render:#f4f2ed'
export const gables = [
  { x: 9.83, half: 1.07, spring: 5.88, top: 6.98 },
  { x: 14.93, half: 2.63, spring: 4.72, top: 8.36 },
  { x: 20, half: 1.07, spring: 5.88, top: 6.98 },
]

function gable(k: Kit, x: number, half: number, spring: number, top: number, filled = true) {
  if (filled) k.tri([x - half, spring, 0], [x + half, spring, 0], [x, top, 0], lime)
  const slope = Math.atan2(top - spring, half)
  for (const s of [-1, 1]) {
    k.box(
      x + (s * half) / 2,
      (spring + top) / 2 - 0.106,
      0.057,
      Math.hypot(half, top - spring),
      0.115,
      0.093,
      'weatheredOak:#3b3129',
      0,
      0,
      -s * slope
    )
  }
}

// Local X runs along the ridge. The two slopes have metre UVs, with V
// running up the thatch. Turn the eaves down and close the underside and
// end grain, visible from below the porch and both ends of the lane.
function roof(k: Kit, l: number, r: number, run: number, low: number, high: number, front = false) {
  const angle = Math.atan2(high - low, run)
  const c = Math.cos(angle),
    s = Math.sin(angle)
  for (const side of [-1, 1]) {
    const point = (x: number, [d, y]: Vec2): Point => [x, y, d * side]
    const along = (d: number, rise = 0): Vec2 => [0.29 + c * d + s * rise, high + 0.28 - s * d + c * rise]
    const length = (run + 0.1) / c
    const fold: Vec2[] = [
      [0, high + 0.5],
      [0.092, high + 0.494],
      [0.175, high + 0.466],
      [0.242, high + 0.402],
      along(0),
      along(length),
      [run + 0.422, low + 0.09],
      [run + 0.424, low + 0.023],
      [run + 0.4, low - 0.054],
      [run + 0.338, low - 0.118],
      [run + 0.25, low - 0.136],
      [run - 0.04, low - 0.14],
    ]
    const band = (a: number, b: number, p: Vec2, q: Vec2, tint: string) => {
      // Measure each turn too, especially the vertical lip of the ridge.
      const v = p[1] * s - p[0] * c
      const w = v - Math.hypot(q[0] - p[0], q[1] - p[1])
      const A = point(a, p),
        B = point(b, p),
        C = point(b, q),
        D = point(a, q)
      k.tri(A, B, C, tint, [
        [a, v],
        [b, v],
        [b, w],
      ])
      k.tri(A, C, D, tint, [
        [a, v],
        [b, w],
        [a, w],
      ])
    }
    for (let i = 0; i < 4; i++) band(l, r, fold[i], fold[i + 1], ridge)
    for (const x of [l, r])
      for (let i = 1; i < fold.length; ++i) {
        const a = fold[i - 1],
          b = fold[i]
        k.tri([x, high, 0], point(x, a), point(x, b), end, [[0, high], a, b])
      }
    // Stop the main slope behind the dormer doors and central cross-gable.
    let start = l
    function drop(a: number, b: number) {
      band(a, b, fold[4], fold[5], straw)
      for (let i = 5; i < fold.length - 1; i++) band(a, b, fold[i], fold[i + 1], end)
      band(a, b, fold[fold.length - 1], [0, high], end)
    }
    if (front && side === 1) {
      for (const { x, half } of gables) {
        const clear = half > 2 ? 2.23 : half
        drop(start, x - clear)
        band(x - clear, x + clear, fold[4], along(length - 0.74 / c), straw)
        start = x + clear
      }
    }
    drop(start, r)

    // A raised skirt with short pointed cuts and narrow crossed hazel spars.
    band(l, r, along(-0.04, 0.04), along(0.48, 0.04), ridge)
    band(l, r, along(0.48, 0.04), along(0.48), end)
    const cuts = Math.max(1, Math.round((r - l) / 2))
    for (let i = 0; i < cuts; i++) {
      const x = l + ((i + 0.5) * (r - l)) / cuts
      k.tri(
        point(x - 0.4, along(0.479, 0.039)),
        point(x + 0.4, along(0.479, 0.039)),
        point(x, along(0.72, 0.039)),
        ridge
      )
    }
    const n = Math.round((r - l) / 0.29)
    for (let i = 0; i < n; ++i)
      for (const direction of [-1, 1]) {
        const x = l + ((r - l) * (i + 0.5)) / n,
          offset = direction * 0.127
        const top = along(0.02, 0.055),
          bottom = along(0.44, 0.055)
        const A = point(x + offset - 0.012, top),
          B = point(x + offset + 0.012, top)
        const C = point(x - offset + 0.012, bottom),
          D = point(x - offset - 0.012, bottom)
        k.tri(A, B, C, '#bead93')
        k.tri(A, C, D, '#bead93')
      }
  }
}

export function pubRoofs(k: Kit) {
  // 2022 EA 1 m returns put both lower ridges close to 8 m and the
  // long upper ridge just below 10 m. Keep the walls on the mapped lane.
  k.at(0, 0, -4.15, 0, () => {
    roof(k, -0.28, 8.07, 4.15, 2.84, 7.47)
    roof(k, 7.74, 22.52, 4.15, 4.72, 9.34, true)
    roof(k, 22.14, 31.2, 4.15, 2.74, 7.71)
    for (const [x, turn, low, high] of [
      [0, -1, 2.84, 7.47],
      [8, -1, 4.72, 9.34],
      [22.22, 1, 4.72, 9.34],
      [30.89, 1, 2.74, 7.71],
    ]) {
      k.at(x, 0, 0, (turn * Math.PI) / 2, () => gable(k, 0, 4.15, low, high))
    }
    for (const [x, h] of [
      [22.02, 11.83],
      [30.34, 9.76],
    ]) {
      const brick = 'stock:#d7b998:#ab937e'
      const z = x < 25 ? 0.93 : 0.28
      k.box(x, h - 2.6, z, 0.86, 5.2, 1.42, brick)
      for (const dy of [0.14, 0.52, 1.3]) k.box(x, h - dy, z, 0.98, 0.115, 1.55, brick)
      k.box(x, h + 0.01, z, 0.79, 0.04, 1.38, '#574b41')
    }
  })
  k.at(11.63, 0, 0, -Math.PI / 2, () => {
    roof(k, -15.74, -4.6, 3.17, 3.6, 7.84)
    k.at(-15.45, 0, 0, -Math.PI / 2, () => gable(k, 0, 3.17, 3.6, 7.84))
  })
  for (const { x, half, spring, top } of gables) {
    k.at(x, 0, 0, -Math.PI / 2, () => roof(k, -3.95, 0.34, half, spring, top))
    // Leave the central tympanum below the oculus for its recessed sashes.
    gable(k, x, half, spring, top, half < 2)
    for (const side of [-1, 1])
      k.at(x + side * half, 0, -0.87, (side * Math.PI) / 2, () =>
        panel(k, 0, (spring + 4.34) / 2, 0, 1.74, spring - 4.34, lime)
      )
  }
  k.at(5.84, 0, 0, -Math.PI / 2, () => roof(k, -2.4, 1.81, 1.69, 2.6, 4.29))
  k.at(0, 0, 1.55, 0, () => gable(k, 5.84, 1.69, 2.6, 4.29))
  k.box(31.69, 2.94, -3.05, 1.96, 0.18, 6.53, 'slate:#797978')
}
