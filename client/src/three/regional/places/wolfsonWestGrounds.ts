import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { grove, west } from './plans/wolfsonWestGrounds'

export default {
  *paint(k) {
    const { at } = west
    for (const [x, z, , diameter] of grove) {
      const r = diameter * 0.113
      pave(
        k,
        Array.from(
          { length: 10 },
          (_, i): Vec2 => [x + r * Math.cos((Math.PI * i) / 5), z + r * Math.sin((Math.PI * i) / 5)]
        ),
        -0.012,
        'soil:#64513a'
      )
    }
    yield
    // Join H and J to the field path w117300026. Keep both landings low
    // so the step at H and the shallower approach to J remain distinct.
    const flags = 'flags:#bdb39f'
    for (const z of [-16.686, -11.019]) {
      pave(
        k,
        [at(39.509, z - 0.818), at(42.257, z - 0.818), at(42.257, z + 0.818), at(39.509, z + 0.818)],
        -0.014,
        flags
      )
    }
    // The short paved thresholds meet the service drive w24620603.
    for (const z of [14.158, 4.568, -16.196]) {
      pave(
        k,
        [at(54.494, z - 0.761), at(55.438, z - 0.761), at(55.438, z + 0.761), at(54.494, z + 0.761)],
        -0.013,
        flags
      )
    }
  },
} satisfies Place
