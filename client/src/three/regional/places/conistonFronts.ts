import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import { homePlans, longest, toWorld } from '../homePlan'
import { atHome } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { verge, verges, type Verge } from '../vergePlan'

// John Sutton's southward view, 3 February 2021, https://www.geograph.org.uk/photo/6745102.
// Estimate the low planting and the trim below the eaves from the gates and doors.
// The homes and all the solids remain in the study of w4235904.

// Uneven growth on the three short islands nearest the turning head. Follow the
// slope of the grass in birchVerges, keeping the clipped ends clear of the drives.
function grass(k: Kit, { at, from, to, footway, side }: Verge) {
  const { near, far } = verge(footway)
  const r = rng(Math.round(from * 10))
  absolute(k, () => {
    // Spread the same number of blade fans individually over the verge.
    // There is less growth on the worn side next to the kerb in Sutton's view.
    const tints = side > 0 ? ['#bdd481', '#c5dc88', '#b7c872'] : ['#a4c26c', '#b3cc7d', '#9fb968']
    const count = 3 * Math.ceil((to - from - 0.68) / 0.09)
    for (let i = 0; i < count; i++) {
      const s = from + 0.36 + r(to - from - 0.68)
      const across = r() ** 0.78
      const d = near + 0.11 + across * (far - near - 0.22)
      const [x, z] = at(s, d)
      const y = k.ground(x, z) + 0.023 + (d * 0.036) / footway
      const height = 0.047 + r(0.039) + across * 0.015
      clump(k, [x, y, z], height, 0.078 + r(0.071), tints[Math.floor(r(tints.length))], {
        seed: r(2 * Math.PI),
        cards: 1,
        light: 1.18,
      })
    }
  })
}

// The fronts of 5, 6 and 7. Add tips to the existing hedge from gate to gate,
// without building a second hedge or carrying it across a path.
function tips(k: Kit, id: string, tint: string) {
  const { frame, garden, seed, door } = homePlans.get(id)![0]
  const r = rng(seed)
  const { tints, light = 1 } = foliage(tint)
  for (const { kind, a, b, height, thick } of garden?.items ?? []) {
    if (kind !== 'hedge' || a[1] >= 0 || b[0] - a[0] < 0.5) continue
    const long = b[0] - a[0]
    if (id === 'w171783426')
      along(k, [toWorld(frame, a), toWorld(frame, b)], 3, (w) =>
        k.box(0, 0.055, thick / 2 - 0.035, w, 0.17, 0.11, 'castConcrete:#928c7c')
      )
    absolute(k, () => {
      for (let u = 0.1; u < long - 0.06; u += 0.055) {
        const v = a[1] + ((b[1] - a[1]) * u) / long
        const [x, z] = toWorld(frame, [a[0] + u, v - thick / 2])
        const top = r() > 0.45
        const y = k.ground(x, z) + (top ? height - 0.16 : 0.08 + r(height - 0.33))
        const angle = r(2) - 1
        const h = 0.15 + r(0.14)
        leafCard(
          k,
          (across, up) => {
            const run = 0.074 * across + angle * h * up
            const out = 0.082 * up - (top ? 0.07 : 0.015)
            return [x + frame.dx * run - frame.dz * out, y + h * up, z + frame.dz * run + frame.dx * out]
          },
          tints[Math.floor(r(tints.length))],
          [0.64 * light, light]
        )
      }
      // The rust-coloured shrub showing above the right half of 7's hedge.
      if (id === 'w171783426' && a[0] > door && long > 1.5) {
        const [x, z] = toWorld(frame, [a[0] + long / 2, (a[1] + b[1]) / 2 + 0.34])
        leafyShrub(k, [x, k.ground(x, z), z], 1.42, 1.82, foliage('#98833e'), { cards: 88 })
      }
    })
  }
}

export default {
  *paint(k) {
    for (const island of verges) {
      if (island.way !== 'w4235904' || island.from < 100) continue
      grass(k, island)
      yield
    }
    tips(k, 'w171783426', '#989f54')
    tips(k, 'w171783430', '#a6aa41')
    tips(k, 'w171783427', '#859752')
    yield
    // White cheeks and short curved braces beneath the tiled canopy of No. 7.
    atHome(k, 'w171783426', ({ door, datum }) => {
      const white = '#e6e4da'
      const top = k.ground(door, 0.3) - datum + 2.36
      k.box(door, top - 0.045, 0.37, 1.56, 0.13, 0.74, white)
      for (const s of [-1, 1]) {
        const x = door + 0.73 * s
        k.box(x, top / 2 - 0.08, 0.065, 0.085, top - 0.03, 0.15, white)
        k.rod(x, top - 0.42, 0.11, x, top - 0.2, 0.38, 0.045, white, 6)
        k.rod(x, top - 0.2, 0.38, x, top - 0.09, 0.72, 0.045, white, 6)
      }
    })
    // The slim drop between the two lights on the exposed gable of No. 6.
    atHome(k, 'w171783430', ({ main, ridge }) => {
      const { p, q } = longest(main, 'left')!
      const x = p[0] + (q[0] - p[0]) * 0.595 - 0.043
      const z = -p[1] - (q[1] - p[1]) * 0.595
      k.rod(x, -0.09, z, x, ridge - 0.56, z, 0.032, '#bfbcb2', 6)
      k.box(x, ridge - 0.64, z, 0.11, 0.21, 0.14, '#433f3b')
    })
  },
} satisfies Place
