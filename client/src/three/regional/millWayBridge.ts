import type { Kit } from '../kit'
import type { regionalDeck } from './bridgeDecks'

// Mill Way, w4159691. The ramp, deck, pavement and walking guards share
// the surveyed profile. Stations run west from the Trumpington end.
// https://www.geograph.org.uk/photo/3423726  David P Howard, 21 April 2013
// https://www.geograph.org.uk/photo/6797797  John Sutton, 5 April 2021
// https://www.geograph.org.uk/photo/7753773  Mr Ignavy, 11 February 2024
type Point = [number, number, number]
type Deck = NonNullable<ReturnType<typeof regionalDeck>>
const wall = 'mixedStock:#e5e6d8:#acae9f:0.59'
const damp = 'mixedStock:#9c9b85:#797660:0.68'
const coping = 'castConcrete:#777367'
const iron = 'metal:#725044'

// The narrow round-headed opening and the low segmental arch are visible
// from the opposite bank. Splay the reveals back to the two mapped races.
function arches(k: Kit, w: number, height: (x: number) => number, start: number, end: number) {
  const station = (x: number) => (w * (x - start)) / (end - start)
  const face = 0.455
  const front = (x: number, y: number): Point => [x, y, face]
  const foot = (x: number): Point => front(x, 1.68)
  const quad = (a: Point, b: Point, c: Point, d: Point, finish: string) => {
    k.tri(a, b, c, finish)
    k.tri(a, c, d, finish)
  }
  const pier = (l: number, r: number) => {
    const a = front(l, 2.21),
      b = front(r, 2.21)
    quad(foot(l), foot(r), b, a, damp)
    quad(a, b, front(r, height(r)), front(l, height(l)), wall)
  }
  // The change of bearing and the crown split the span into three
  // strips. Only the strips containing a race get an opening.
  const narrow = start <= 5.8 && end > 5.8
  const broad = start <= 12.25 && end > 12.25
  if (!narrow && !broad) pier(0, w)
  else {
    const centre = station(narrow ? 5.8 : 12.25)
    const radius = narrow ? 0.45 : 2.07
    const inner = station(narrow ? 7.27 : 10.17)
    const spring = narrow ? 2.87 : 2.31
    const rise = narrow ? 0.45 : 1.02
    const count = narrow ? 10 : 18
    const arc = (i: number, back: boolean): Point => {
      const a = Math.PI * (i / count - 0.5)
      const x = back ? inner + 0.93 * Math.sin(a) : centre + radius * Math.sin(a)
      return [x, spring + rise * Math.cos(a), back ? -3.8 : face]
    }
    const left = arc(0, false),
      right = arc(count, false)
    const l = arc(0, true),
      r = arc(count, true)
    const shade = 'stock:#4a463e'
    pier(0, left[0])
    pier(right[0], w)
    // A wet stone sill at the lip hides the sliver of bank between the
    // wider opening and the narrower mapped channel.
    const sill = ([x, , z]: Point): Point => [x, 2.071, z]
    quad(sill(left), sill(right), sill(r), sill(l), 'stone:#272a25')
    quad(foot(left[0]), [l[0], 1.68, l[2]], l, left, shade)
    quad(foot(right[0]), right, r, [r[0], 1.68, r[2]], shade)
    for (let i = 0; i < count; i++) {
      const a = arc(i, false),
        b = arc(i + 1, false)
      quad(a, b, front(b[0], height(b[0])), front(a[0], height(a[0])), wall)
      quad(a, arc(i, true), arc(i + 1, true), b, shade)
      const rim = ([x, y]: Point, h: number): Point => [x + (h * (x - centre)) / radius, y + h, face + 0.009]
      quad(rim(a, 0), rim(b, 0), rim(b, 0.14), rim(a, 0.14), i % 3 ? '#82755d' : '#98876e')
    }
  }
  for (const s of [-4.3, -2.24, -0.34, 1.64, 3.53]) {
    if (s <= start || s >= end) continue
    const x = station(s)
    for (const angle of [-0.64, 0.64])
      k.box(x, 2.88, face + 0.025, 0.033, 0.65, 0.039, 'metal:#44372f', 0, 0, angle)
    k.box(x, 2.88, face + 0.05, 0.095, 0.095, 0.06, 'metal:#433b31')
  }
}

export function millWayBridge(k: Kit, deck: Deck) {
  for (const { a, b, c, d, start, end, rails } of deck) {
    for (const pond of [true, false]) {
      if (!(rails & (pond ? 2 : 1))) continue
      const p = pond ? b : a,
        q = pond ? c : d
      const dx = q[0] - p[0],
        dz = q[2] - p[2],
        w = Math.hypot(dx, dz)
      const pitch = Math.atan2(q[1] - p[1], w)
      const level = (x: number) => p[1] + ((q[1] - p[1]) * x) / w
      const side = pond ? 1 : -1
      k.at(p[0], 0, p[2], Math.atan2(-dz, dx), () => {
        // Concrete posts with two pipe rails continue onto the dry banks.
        const cut = end <= -5.5 || start > 20 ? w : start < -5.5 ? (w * (-5.5 - start)) / (end - start) : 0
        if (cut) {
          const n = Math.ceil(cut / 2.1)
          for (let j = start > 22 ? 1 : 0; j <= n; j++) {
            const x = (cut * j) / n
            k.box(x, level(x) + 0.44, side * 0.07, 0.128, 1.03, 0.125, 'castConcrete:#b0a998')
          }
          for (const h of [0.43, 0.85])
            k.rod(0, level(0) + h, 0, cut, level(cut) + h, 0, 0.027, 'metal:#858275', 6)
          if (cut === w) return
        }
        const span = w - cut,
          mid = (cut + w) / 2
        const band = (y: number, z: number, h: number, depth: number, finish: string) =>
          k.box(mid, level(mid) + y, side * z, span / Math.cos(pitch) + 0.018, h, depth, finish, 0, 0, pitch)
        if (!pond) {
          // High garden boundary on the mill side, right against the lane.
          const brick = 'mixedStock:#b3b4a6:#777773:0.62'
          band(-0.17, 0.13, 3.78, 0.32, brick)
          band(1.75, 0.13, 0.092, 0.36, coping)
          if (cut) {
            k.box(cut + 0.15, level(cut) - 0.17, -2.13, 0.32, 3.78, 4.22, brick)
            k.box(cut + 0.15, level(cut) + 1.75, -2.13, 0.36, 0.092, 4.26, coping)
          }
          return
        }
        k.at(cut, 0, 0, 0, () => arches(k, span, (x) => level(x + cut), Math.max(start, -5.5), end))
        band(0.27, 0.207, 0.72, 0.49, wall)
        band(0.648, 0.207, 0.091, 0.532, coping)
        band(1.029, 0.185, 0.047, 0.055, iron)
        const bays = Math.ceil(span / 2.04)
        for (let j = 0; j < bays; j++) {
          const x = cut + ((j + 0.5) * span) / bays,
            y = level(x)
          k.box(x, y + 0.854, 0.185, 0.057, 0.35, 0.064, iron)
          k.box(x, y + 0.705, 0.185, 0.114, 0.047, 0.133, iron)
          k.box(x, y + 1.03, 0.185, 0.081, 0.082, 0.093, iron)
        }
      })
    }
  }
}
