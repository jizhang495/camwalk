import type { Feature } from '../../geo'
import { rigid, type Kit } from '../kit'
import { paintBlockPlan } from './homeBlockPaint'
import { blockPlans } from './homeBlockPlan'
import { coat } from './homeFinish'
import { homePlans, roofHeight } from './homePlan'
import { type P3, sheet } from './placeParts'
import { collegeWindow, wallLight } from './wolfsonBartonParts'

// Wolfson's photograph shows a flat canopy, a white door with a single
// diamond pane and a separate arched timber gate in the low wing.
function entrance(k: Kit, x: number) {
  const white = '#e9e8df'
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.14, -0.041, 0.86, 2.05, 0.029, white)
    k.box(0, 1.75, -0.019, 0.292, 0.292, 0.022, '#aba9a3', 0, 0, Math.PI / 4)
    k.box(0, 1.75, -0.003, 0.24, 0.24, 0.019, 'glass:#39424b', 0, 0, Math.PI / 4)
    k.box(0.337, 1.16, -0.009, 0.052, 0.188, 0.048, '#79674f')
    k.box(0.308, 1.195, 0.034, 0.109, 0.023, 0.047, '#564938')
    k.box(0, 1.37, -0.32, 1.16, 2.91, 0.048, '#463732')
    for (const side of [-1, 1]) {
      const at = side * 0.621
      k.box(at, 1.32, 0.057, 0.195, 2.72, 0.149, white)
      k.box(at, 1.34, 0.135, 0.135, 2.59, 0.036, '#dfddd3')
      k.box(at, 2.659, 0.086, 0.245, 0.087, 0.191, white)
      k.box(side * 0.204, 2.382, -0.027, 0.027, 0.442, 0.05, white)
    }
    k.box(0, 2.167, -0.02, 0.903, 0.052, 0.058, white)
    k.box(0, 2.722, 0.342, 1.624, 0.093, 0.706, white)
    k.box(0, 2.798, 0.357, 1.741, 0.071, 0.737, 'zinc:#596365')
    k.box(0, 2.841, 0.368, 1.782, 0.032, 0.761, '#818884')
    wallLight(k, 1.247, 2.265)
  })
}

function gardenGate(k: Kit) {
  const x = 10.08,
    spring = 1.87
  k.box(x, 0.91, 0.009, 0.944, 1.92, 0.029, '#392b1f')
  for (let i = 0; i < 7; i++)
    k.box(x + (i - 3) * 0.128, 0.93, 0.029, 0.122, 1.862, 0.029, i % 2 ? '#755036' : '#6a472f')
  k.box(x, 1.804, 0.049, 0.912, 0.067, 0.047, '#765037')
  k.box(x - 0.337, 1.18, 0.072, 0.108, 0.054, 0.052, '#382d25')
  const rim = (angle: number, r: number, z: number): P3 => [
    x + r * Math.cos(angle),
    spring + r * Math.sin(angle),
    z,
  ]
  for (let i = 0; i < 13; i++) {
    const a = (i * Math.PI) / 13,
      b = ((i + 1) * Math.PI) / 13
    k.tri([x, spring, 0.019], rim(a, 0.473, 0.019), rim(b, 0.473, 0.019), '#2d2821')
    sheet(k, [rim(a, 0.47, 0.016), rim(a, 0.47, 0.07), rim(b, 0.47, 0.07), rim(b, 0.47, 0.016)], '#816749')
    sheet(
      k,
      [rim(a, 0.47, 0.07), rim(a, 0.667, 0.07), rim(b - 0.015, 0.667, 0.07), rim(b - 0.015, 0.47, 0.07)],
      i % 3 === 0 ? '#b9a17c' : '#c9b087'
    )
  }
}

export function collegeHouse(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const front = plan.volumes[0].walls.find((w) => w.source.includes(0))!
  const opening = plan.options.displayWindows![0]
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    gardenGate(k)
    for (const o of front.openings) {
      if (o.floor) continue
      if (o.letter === 'd') entrance(k, o.x)
      if (o.letter !== 'W' || !Array.isArray(opening)) continue
      collegeWindow(k, o, opening, plan.options.wall!, o.x < 4 ? 'study' : 'table', o.x > 4)
      // Thin bars within the three principal casements.
      const [low, top] = opening
      for (const step of [-1, 0, 1])
        k.box(o.x + (step * o.w) / 3, (low + top) / 2, -0.119, 0.021, top - low, 0.026, '#ebe9e3')
      k.box(o.x, top - 0.409, -0.105, o.w, 0.038, 0.031, '#e6e2da')
      k.box(o.x, low + 0.547, -0.116, o.w, 0.021, 0.029, '#eeece6')
    }
  })
}

// The small gable at 38 rises through the southern hip. The horizontal
// description of the house, garden and its path stays in the street plan.
export function gable(k: Kit) {
  const [p] = homePlans.get('w175664023')!
  if (p.far) return
  const { x, z, dx, dz } = p.frame
  const yaw = Math.atan2(-dz, dx)
  rigid(k, p.datum, () =>
    k.at(x, 0, z, yaw, () => {
      // Two of the upper windows in the 2021 view have pale slatted blinds.
      const upper = p.options.upperWindows!
      for (const [at, width] of [upper[0], upper[2]]) {
        const l = at * p.wide - width / 2 + 0.065,
          r = l + width - 0.13
        for (let i = 0; i < 15; i++) {
          const y = 4.09 + 0.089 * i
          sheet(
            k,
            [
              [l, y, -0.058],
              [r, y, -0.058],
              [r, y + 0.07, -0.078],
              [l, y + 0.07, -0.078],
            ],
            '#d1d2cb'
          )
        }
      }
      k.at(0, 0, -3.415, -Math.PI / 2, () => {
        const half = 2.135,
          rise = 1.63,
          foot = p.eaves - 0.21
        const span = Math.hypot(half, rise),
          pitch = Math.atan2(rise, half)
        const colour = coat(p.options.wall!).tint
        sheet(
          k,
          [
            [-half, foot, 0.405],
            [half, foot, 0.405],
            [0, foot + rise, 0.405],
          ],
          colour
        )
        k.box(0, foot - 0.016, 0.18, half * 2, 0.084, 0.432, '#533e32')
        for (const side of [-1, 1]) {
          const at = (side * half) / 2,
            angle = -side * pitch
          k.box(at, foot + rise / 2, -1.55, span + 0.14, 0.105, 4.14, coat(p.options.cover!).tint, 0, 0, angle)
          k.box(at, foot + rise / 2 - 0.07, 0.509, span + 0.151, 0.157, 0.082, '#e3e1d8', 0, 0, angle)
        }
        // The two smaller roof lights straddle the stack behind it.
        const lean = Math.atan2(p.ridge - p.eaves, p.depth / 2) - Math.PI / 2
        for (const d of [4.25, 5.69]) {
          const u = 3.29,
            y = roofHeight(p.main.planes, [u, d])
          k.box(3.415 - d, y + 0.046, -u, 0.672, 0.959, 0.067, '#4d4845', lean)
          k.box(3.415 - d, y + 0.086, -u + 0.017, 0.553, 0.833, 0.039, 'glass:#778594', lean)
        }
      })
    })
  )
}
