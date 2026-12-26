import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// Metres along w4076076 from Sherlock Road and to the right of its axis.
const length = Math.hypot(181.3, 213.5)
const at = (s: number, r: number): Vec2 => [
  -1099 + (181.3 * s + 213.5 * r) / length,
  -1817.4 + (-213.5 * s + 181.3 * r) / length,
]

// Facing Hoadly Road, April 2026. The double yellow lines follow the
// north-west kerb. Estimate the ends and the planting in the setbacks.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HVYQv6p01DwZSDDC1YgQNg&heading=40.35
export default {
  *paint(k) {
    const stripe = (a: number, b: number, l: number, r: number) =>
      pave(k, [at(a, l), at(a, r), at(b, r), at(b, l)], 0.001, 'marking:#cbb05e')
    stripe(76.33, 76.4, -2.6, -2.32)
    for (const r of [-2.54, -2.38]) stripe(76.4, 272.2, r - 0.035, r + 0.035)
    stripe(272.2, 272.27, -2.6, -2.32)
    yield

    // Keep the low, rounded planting inside the brick fronts. The
    // side drive and the narrower gate opposite remain open.
    shrub(k, ...at(99.4, -6.5), 1.32, '#547644')
    shrub(k, ...at(110.1, 6.6), 1.33, '#647746')
    shrub(k, ...at(126.9, -6.7), 1.2, '#596e3a')
    shrub(k, ...at(128.4, -6.5), 0.76, '#809653')
  },
} satisfies Place
