import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { coat, face, panel } from '../homeFinish'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import { pavement } from '../streets/w3128570'
import { masonry, stand, stripe } from '../yardParts'
import { lawnHedges } from './plans/fenners'
import { approach, at, axis, bin, grille, machine, wall, yaw } from './plans/fennersLawn'

// Gresham Road looking northwest. John Sutton, 13 April 2022,
// https://www.geograph.org.uk/photo/7145992. See the plan for tree
// measurements. Heights of the wall and grille are estimates.
function garden(k: Kit) {
  const brick = coat('gault:#d8c9a5:#dfd7bf:0.72')
  const cap = masonry('gault:#b6a581')
  const radius = 1.01
  const [left, right] = wall.map(([x, z]) => Math.hypot(x - grille[0], z - grille[1]))
  rigid(k, k.ground(...grille), () =>
    k.at(grille[0], 0, grille[1], yaw, () => {
      // Keep the courses level across the arch. The sloping lower
      // edge belongs to the cut, not to the projection of the bricks.
      const top = 1.915
      const profile: Vec2[] = [[-left, -0.275]]
      for (let i = 0; i <= 14; i++) {
        const t = (i * Math.PI) / 14
        profile.push([-radius * Math.cos(t), 0.96 * Math.sin(t) - 0.065])
      }
      profile.push([right, -0.275])
      for (let i = 1; i < profile.length; i++) {
        const [a, y] = profile[i - 1],
          [b, h] = profile[i]
        const run: Vec2[] = [
          [a, y],
          [b, h],
          [b, top],
          [a, top],
        ]
        for (const s of [1, -1]) {
          const uv = s > 0 ? run : run.slice().reverse()
          face(
            k,
            uv.map(([x, v]) => [x, v, s * 0.105]),
            brick,
            uv,
            uv.map(([, v]) => 0.83 + 0.1 * v)
          )
        }
        if (i > 1 && i < profile.length - 1)
          sheet(
            k,
            [
              [a, y, -0.105],
              [b, h, -0.105],
              [b, h, 0.105],
              [a, y, 0.105],
            ],
            brick.tint
          )
      }
      for (const x of [-left, right])
        k.at(x, 0, 0, (Math.sign(x) * Math.PI) / 2, () => panel(k, -0.105, 0.105, -0.275, top, 0, brick))
      k.box((right - left) / 2, 1.9675, 0, 0.105, left + right, 0.235, cap, 0, 0, Math.PI / 2)
      for (let j = 0; j < 7; j++) {
        const y = 0.125 * j + 0.06
        const w = 2 * radius * Math.sqrt(1 - ((y + 0.065) / 0.96) ** 2)
        k.box(0, y, 0.015, w, 0.098, 0.061, 'matte:#bab39f', -0.28)
      }
      // Small parking plate on the wall. No assumption about the tariff.
      k.cyl(-5.25, 1.05, 0.145, 0.029, 0.031, 2.28, 'metal:#888b88', 8)
      k.box(-5.25, 2.125, 0.18, 0.49, 0.32, 0.027, 'enamel:#e2e1db')
      k.box(-5.37, 2.17, 0.197, 0.096, 0.096, 0.012, '#34558a')
      for (const y of [2.145, 2.065]) k.box(-5.176, y, 0.197, 0.21, 0.024, 0.012, '#393e47')
    })
  )
}

// A dark pay machine and ribbed green bin set against the clipped
// hedge. Keep the control panel and slots distinct at walking distance.
function furniture(k: Kit) {
  const iron = 'enamel:#262d32'
  stand(k, machine, yaw - Math.PI / 2, () => {
    k.box(0, 0.77, 0, 0.335, 1.7, 0.34, iron)
    k.box(0, 1.645, 0.018, 0.374, 0.05, 0.405, 'enamel:#202329')
    k.box(0, 1.22, 0.174, 0.171, 0.48, 0.015, 'enamel:#e7e7dd')
    k.box(0, 1.361, 0.185, 0.144, 0.055, 0.012, '#346b93')
    k.box(0, 1.285, 0.185, 0.124, 0.075, 0.012, 'glass:#49656b')
    k.box(0, 1.076, 0.185, 0.136, 0.034, 0.012, '#608c72')
    for (const y of [1.43, 1.205, 1.163, 1.013]) k.box(0, y, 0.185, 0.111, 0.013, 0.012, iron)
  })
  stand(k, bin, yaw - Math.PI / 2, () => {
    const green = 'enamel:#71999a'
    k.box(0, 0.04, 0, 0.36, 0.18, 0.44, '#323836')
    k.box(0, 0.455, 0, 0.341, 0.65, 0.424, green)
    k.box(0, 0.793, 0, 0.36, 0.053, 0.44, green)
    k.box(0, 0.851, 0, 0.3, 0.071, 0.38, 'enamel:#8daeb0')
    k.box(0, 0.705, 0.214, 0.182, 0.033, 0.009, '#202828')
    for (const s of [-1, 1]) {
      k.box(s * 0.171, 0.675, 0, 0.01, 0.121, 0.258, '#222b28')
      for (let i = 0; i < 6; i++) k.box(0, 0.227 + i * 0.075, s * 0.219, 0.232, 0.022, 0.017, 'enamel:#608587')
    }
  })
}

export default {
  *paint(k) {
    // Fill only the gap behind the 1.48 m raised walk. The short
    // angled path meets the existing flags of the flats on edge 2.
    pave(k, [at(-43.56, 6.13), at(-3.04, 6.13), at(-3.04, 6.84), at(-43.56, 6.84)], -0.029, pavement)
    pave(k, approach, -0.018, 'flags:#cfc8ba')
    const edge = masonry('brick:#a76246:#b49e83:0.8')
    for (const line of lawnHedges)
      yield* alongParts(k, line, 2.8, (w, i, last) => {
        k.box(0, 0.014, 0.332, 0.175, w, 0.108, edge, 0, 0, Math.PI / 2)
        if (!i || last) k.box((i ? 1 : -1) * (w / 2 - 0.055), 0.014, -0.034, 0.11, 0.175, 0.624, edge)
      })
    furniture(k)
    // Inspection cover just above the crossfall beside the bin.
    stripe(k, axis, [-31.8, -31.32], 5.46, { wide: 0.46, finish: 'metal:#807469', y: 0.062 })
    for (let i = 0; i < 10; i++)
      stripe(k, axis, [-31.762, -31.358], 5.28 + i * 0.04, { wide: 0.009, finish: 'marking:#665a51', y: 0.064 })
    yield
    garden(k)
    yield
    // Two broken bay edges and a worn repair beside the nearer one.
    stripe(k, axis, [-42, -24.4], 3.05, { wide: 0.43, finish: 'asphalt:#cebcad', y: -0.005 })
    stripe(k, axis, [-29.9, -2.4], 2.63, { wide: 0.055, dash: 0.58, gap: 0.53 })
    stripe(k, axis, [-22.5, -2.4], -2.73, { wide: 0.053, dash: 0.63, gap: 0.56, finish: 'marking:#c9c3b5' })
  },
} satisfies Place
