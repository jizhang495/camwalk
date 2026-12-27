import { rng } from '../../art/pixel'
import { bridgeStart, hallEnd, hallHalf, hallStart } from '../arcadePlan'
import type { Kit } from '../kit'

// The centre courses run across the walk. Beyond the three dark fillets on
// each side the slabs turn through 90° to follow the display windows.
// https://www.geograph.org.uk/photo/6947479
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
const cream = ['#f8ead6', '#efdfc7', '#f9efdf', '#f1e4d2', '#e9d7bd', '#f3e5ce', '#fff4e1']
const marble = ['#76675b', '#695c56', '#746963', '#8d7768', '#806f60', '#73615a']
const edge = hallHalf + 0.18
const field = 2.25
const band = 0.45
type Point = [number, number, number]

// Soft light from the vault falls away at the piers and under the bridge.
// Paint the variation into the corners of the stones in linear light.
function light([x, , z]: Point) {
  const s = -z
  const sky = Math.max(0, Math.min(1, (s - hallStart) / 3, (bridgeStart - s) / 2.5))
  const side = Math.min(1, (edge - Math.abs(x)) / 0.85)
  const along = s + 0.48 * x
  const spill = Math.max(0, 1 - Math.min(Math.abs(along - 17), Math.abs(along - 43)) / 2.2)
  return 0.84 + 0.29 * side + sky * (0.24 + 0.32 * spill)
}

export function floor(k: Kit) {
  const next = rng(375384960)
  const pick = (stones: string[]) => stones[Math.floor(next(stones.length))]
  // Enamel uses the shared stone normal map and light roughness. Kit
  // projects its grain in metres across the flat walk.
  function face(a: Point, b: Point, c: Point, tint: string) {
    k.tri(a, b, c, 'enamel:' + tint, undefined, [light(a), light(b), light(c)])
  }
  // Leave a 3 mm joint down to the continuous bed. All tops are flush.
  function tile(left: number, right: number, start: number, end: number, tint: string) {
    const gap = 0.0015
    const a: Point = [left + gap, 0, -start - gap]
    const c: Point = [right - gap, 0, -end + gap]
    face(a, [c[0], 0, a[2]], c, tint)
    face(a, c, [a[0], 0, c[2]], tint)
  }

  function pave(start: number, end: number) {
    const rows = Math.round((end - start) / 0.45)
    const pitch = (end - start) / rows
    for (let row = 0; row < rows; row++) {
      const s = start + row * pitch
      let x = -field
      for (let i = 1; i <= 6; i++) {
        const stop = i === 6 ? field : -field + (i * field) / 3 + next(0.52) - 0.26
        tile(x, stop, s, s + pitch, pick(cream))
        x = stop
      }
    }
    function strips(inner: number, outer: number, length: number, palette: string[]) {
      const width = (outer - inner) / 3
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const x = side * (inner + (i + 0.5) * width)
          let s = start
          while (s < end) {
            const size = length * (0.68 + next(0.64))
            const stop = s + size + length * 0.5 > end ? end : s + size
            tile(x - width / 2, x + width / 2, s, stop, pick(palette))
            s = stop
          }
        }
      }
    }
    strips(field, field + band, 0.34, marble)
    strips(field + band, edge, 0.92, cream)
  }

  // A single silver expansion joint crosses both bands at the schuh pier.
  const joint = 38.72
  pave(hallStart, joint - 0.05)
  tile(-edge, edge, joint - 0.05, joint - 0.03, '#d7d7d1')
  tile(-edge, edge, joint - 0.03, joint + 0.03, '#8c8a85')
  tile(-edge, edge, joint + 0.03, joint + 0.05, '#d7d7d1')
  pave(joint + 0.05, hallEnd)
}
