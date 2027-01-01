import { climber } from '../../climber'
import { rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { apron, bend, board, corner, island, panels, porch, redDoor, vine, yard } from './plans/thorleyeGardens'

// Shallow arched heads with vertical palings. Leave the direct line
// from the footway to the door clear between the two sections.
function curvedPalings(k: Kit) {
  for (const [panel, [[x, z], [u, v]]] of panels.entries()) {
    const span = Math.hypot(u - x, v - z)
    const yaw = Math.atan2(z - v, u - x)
    const count = Math.round(span / 0.13)
    const step = span / count
    rigid(k, k.ground((x + u) / 2, (z + v) / 2), () =>
      k.at(x, 0, z, yaw, () => {
        const high = (t: number) => 0.9 + 0.17 * Math.sin(Math.PI * t)
        k.box(span / 2, 0.142, 0, span, 0.08, 0.066, 'board:#895735')
        for (let i = 0; i < count; i++) {
          const h = high((i + 0.5) / count)
          k.box(
            (i + 0.5) * step,
            h / 2 + 0.048,
            -0.013,
            0.063,
            h - 0.093,
            0.048,
            i % 3 ? 'board:#aa7447' : 'board:#925a37'
          )
          const a = high(i / count),
            b = high((i + 1) / count)
          k.box(
            (i + 0.5) * step,
            (a + b) / 2,
            0,
            Math.hypot(step, b - a) + 0.004,
            0.084,
            0.087,
            'board:#a16c41',
            0,
            0,
            Math.atan2(b - a, step)
          )
        }
        for (const t of panel === 1 ? [span] : [0, span])
          k.box(t, 0.42, 0, 0.128, 1.087, 0.128, 'board:#965e37')
      })
    )
  }
}

function fixtures(k: Kit) {
  for (const [frame, u, v] of [
    [apron, 6.15, 0.12],
    [porch, 1.12, 0.14],
    [board, 6.86, 1.95],
    [corner, 7.32, 0.13],
  ] as const) {
    const [x, z] = frame(u, v)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, frame.yaw, () => {
        k.box(0, 0.68, 0, 0.443, 0.55, 0.18, 'enamel:#e6e1d5')
        k.box(0, 0.63, 0.097, 0.383, 0.014, 0.016, '#b8b3a3')
        k.cyl(-0.13, 0.244, 0.043, 0.024, 0.024, 0.49, '#bfae9a', 6)
      })
    )
  }
  const [x, z] = island(7.79, 0.09)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, island.yaw, () => {
      // Deep shadow, timber boards and boxed header in the closed passage.
      for (const t of [-0.702, 0.702]) k.box(t, 1.142, 0, 0.091, 2.312, 0.235, 'brick:#975335')
      k.box(0, 2.313, 0, 1.487, 0.097, 0.207, '#643a29')
      for (const y of [0.31, 1.78]) k.box(0, y, -0.009, 1.33, 0.091, 0.05, 'plank:#433329')
    })
  )
  const [a, b] = bend(4.81, 0.115)
  rigid(k, k.ground(a, b), () =>
    k.at(a, 0, b, bend.yaw, () => {
      // A small trellis across the brick pier between unequal windows.
      const timber = '#795539'
      for (let i = -4; i <= 4; i++) k.box(i * 0.166, 0.48, 0, 0.027, 0.92, 0.036, timber)
      for (let i = 0; i < 6; i++) k.box(0, 0.128 + i * 0.15, 0.02, 1.38, 0.028, 0.023, timber)
      for (let i = -2; i <= 2; i++)
        for (const sign of [-1, 1])
          k.rod(i * 0.21 - sign * 0.213, 0.91, 0.039, i * 0.21 + sign * 0.213, 1.53, 0.039, 0.015, timber, 5)
    })
  )
}

// A green climber partly covers the first floor at 14 Gerard Road.
// The forked red climber at 3 Gerard Close follows the older view.
function creeper(k: Kit) {
  const [a, b] = redDoor(3.16, 0.022)
  rigid(k, k.ground(a, b), () =>
    k.at(a, 0, b, redDoor.yaw, () => {
      climber(k, [
        [-0.22, 0.09],
        [-0.17, 1.61],
        [0.09, 2.76],
        [-0.21, 3.78],
      ])
      climber(k, [
        [-0.17, 1.63],
        [0.38, 2.77],
        [0.81, 3.29],
      ])
    })
  )
  const [x, z] = vine(2.64, 0.15)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, vine.yaw, () => {
      const tones = ['#df6e3c', '#cd4e26', '#f18751', '#f99443', '#d96526']
      k.rod(0.18, 0.09, 0, 0.06, 2.19, 0, 0.041, '#604428', 6)
      for (const [a, b, c, d] of [
        [0.08, 1.46, -0.22, 4.57],
        [0.12, 1.56, 1.3, 3.35],
        [0.6, 3.17, 2.21, 3.81],
        [0.31, 2.33, 1.17, 2.26],
      ]) {
        k.rod(a, b, 0, c, d, 0, 0.024, '#684327', 5)
        const count = Math.ceil(Math.hypot(c - a, d - b) * 8)
        for (let i = 0; i < count; i++) {
          const h = i / count
          const u = a + (c - a) * h,
            y = b + (d - b) * h
          const reach = i % 2 ? 0.33 : -0.36
          leafCard(
            k,
            (f, t) => [
              u + reach * t + f * 0.106,
              y + 0.29 * t - f * reach * 0.34,
              0.023 + 0.082 * t + 0.032 * Math.sin(i),
            ],
            tones[i % tones.length],
            [0.79, 1.18]
          )
        }
      }
    })
  )
}

export default {
  *paint(k) {
    curvedPalings(k)
    fixtures(k)
    creeper(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
