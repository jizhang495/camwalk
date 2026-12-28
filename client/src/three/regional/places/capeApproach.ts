import { rng } from '../../../art/pixel'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'

// Hugh Venables, 4 March 2024, https://www.geograph.org.uk/photo/7723576.
// The low ivy edge cuts diagonally across the corner of w164348441.
// The taller drifts behind it follow the long side of that lawn.
function bulb(k: Kit, x: number, z: number, height: number, turn: number, open: boolean) {
  rigid(k, k.ground(x, z), () => {
    clump(k, [x, -0.05, z], height, 0.4, '#79974d', { seed: turn, cards: 7 })
    if (!open) return
    // One nodding yellow cup among the leaves, turned outwards and slightly up.
    const c = Math.cos(turn)
    const s = Math.sin(turn)
    const tip: P3 = [x + 0.045 * c, height, z + 0.045 * s]
    k.tri([x + 0.009 * s, 0.1, z - 0.009 * c], [x - 0.009 * s, 0.1, z + 0.009 * c], tip, '#829442')
    const rim = (i: number): P3 => {
      const a = (i * Math.PI) / 3
      const across = 0.051 * Math.cos(a)
      const out = 0.035 - 0.018 * Math.sin(a)
      return [tip[0] + c * out - s * across, height + 0.05 * Math.sin(a), tip[2] + s * out + c * across]
    }
    for (let i = 0; i < 6; i++)
      k.tri(tip, rim(i), rim(i + 1), i % 2 ? '#efbf21' : '#ffdc35', undefined, [0.65, 1, 1])
  })
}

export default {
  *paint(k) {
    // The service lane has no automatic pavement. Carry a flush strip round
    // its east side to the existing aggregate approach in engineeringShelter.
    const lane = region.roads.find((f) => f.id === 'w4195855')!
    terrain(k, () => {
      for (const i of [3, 4, 5, 6]) {
        const section = roadSection(lane, i)
        const edge = -section.half
        const a = i === 3 ? 1 - 13 / section.d : 0
        const b = i === 6 ? 9 / section.d : 1
        strip(k, section, edge - 1.52, edge, 'flags:#c7bcab', -0.032, a, b)
        strip(k, section, edge - 0.16, edge, 'stone:#aaa59c', -0.026, a, b)
      }
    })
    yield

    const rand = rng(4195927)
    const ivy = foliage('#506438')
    for (let i = 0; i < 16; i++) {
      const x = -1707.18 - i * 0.15 + (i % 2) * 0.25
      const z = -707.85 - i * 0.21 - (i % 2) * 0.29
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.055, z], 0.92, 0.32 + rand(0.1), ivy, {
          seed: rand(6.28),
          sides: 5,
          cards: 22,
          size: 0.28,
        })
      )
    }
    yield
    for (const [start, end, inset] of [
      [0.92, 10.8, 0],
      [1.38, 8.5, 0.38],
      [1.87, 5.4, 0.76],
      [2.33, 4.1, 1.14],
    ]) {
      for (let t = start; t < end; t += 0.26 + rand(0.18)) {
        const x = -1707.23 + 0.255 * t - inset + rand(0.18)
        const z = -707.95 - 0.965 * t + rand(0.15)
        bulb(k, x, z, 0.51 + rand(0.17), rand(6.28), rand() < 0.62)
      }
      yield
    }
  },
} satisfies Place
