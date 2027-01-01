import type { Kit } from '../kit'
import type { regionalDeck } from './bridgeDecks'

// A1307 at Girton. Twin lanterns and steel restraint in Ben Harris's
// westward view, 8 April 2017. The higher parapet in David Smith's
// 12 September 2023 view follows the widened shared path.
// https://www.geograph.org.uk/photo/5343321
// https://www.geograph.org.uk/photo/7652754
type Strip = NonNullable<ReturnType<typeof regionalDeck>>[number]
const zinc = 'metal:#a4a59d'
const dark = 'metal:#696d69'

export function twinLamp(k: Kit, x: number, y: number) {
  k.cyl(x, y + 0.91, 0, 0.106, 0.123, 1.88, dark, 9)
  k.cyl(x, y + 5.99, 0, 0.05, 0.095, 8.32, zinc, 8)
  for (const side of [-1, 1]) {
    k.rod(x, y + 10.11, 0, x, y + 10.35, side * 1.86, 0.039, dark, 6)
    k.box(x, y + 10.36, side * 1.98, 0.32, 0.13, 0.76, dark)
    k.box(x, y + 10.285, side * 2, 0.26, 0.028, 0.63, '#e4e0cd')
  }
}

// Follow the mitred edge itself so both the steel and the guard
// behind it stay level through each change of grade.
export function huntingdonRail(k: Kit, strip: Strip, last: boolean, median: boolean) {
  const { b, c, start, end } = strip
  const length = Math.hypot(c[0] - b[0], c[2] - b[2])
  const rise = c[1] - b[1]
  const yaw = Math.atan2(b[2] - c[2], c[0] - b[0])
  const screen = !median && start >= 0 && end <= 91.5
  k.at(b[0], b[1], b[2], yaw, () => {
    const beam = (h: number, height: number, width: number, finish: string) =>
      k.box(
        length / 2,
        rise / 2 + h,
        0,
        Math.hypot(length, rise),
        height,
        width,
        finish,
        0,
        0,
        Math.atan2(rise, length)
      )
    if (median) {
      beam(0.53, 0.29, 0.16, dark)
      for (const y of [0.43, 0.63]) beam(y, 0.087, 0.23, zinc)
      // About 38 m between the paired arms, estimated from perspective.
      for (let s = -32; s < end; s += 38)
        if (s >= start) {
          const t = (s - start) / (end - start)
          twinLamp(k, t * length, t * rise)
        }
    } else {
      beam(0.102, 0.21, 0.23, 'castConcrete:#b4afa2')
      for (const h of screen ? [0.32, 0.8, 1.29, 1.8] : [0.6, 1.12]) beam(h, 0.063, 0.08, zinc)
      // The fine infill is clear from the path and almost transparent
      // from below. Use two-sided strips instead of solid wire sections.
      if (screen) {
        const mesh = (x: number, h: number, w: number, d: number) => {
          const a = h + (rise * x) / length
          const b = h + (rise * (x + w)) / length
          k.tri([x, a, 0], [x + w, b, 0], [x + w, b + d, 0], dark)
          k.tri([x, a, 0], [x + w, b + d, 0], [x, a + d, 0], dark)
        }
        const wires = Math.ceil(length / 0.13)
        for (let i = 1; i < wires; i++) mesh((i * length) / wires, 0.2, 0.009, 1.6)
        for (let i = 1; i < 9; i++) if (i % 3) mesh(0, 0.32 + i * 0.164, length, 0.008)
      }
    }
    const n = Math.ceil(length / (screen ? 2.78 : 2.12))
    const high = median ? 0.72 : screen ? 1.82 : 1.14
    for (let j = 0; j < n + Number(last); j++)
      k.box((j / n) * length, (j / n) * rise + high / 2, 0, 0.085, high, 0.1, dark)
  })
}
