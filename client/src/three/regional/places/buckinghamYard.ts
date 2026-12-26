import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { bays, bollard, cars, lamp, railingLine, railings, yard, yardYaw } from './plans/buckinghamYard'

// The car park behind Buckingham Court, Magdalene College: a bed and a kerb below
// the brick front, tarmac, bays of dark blocks between white lines, and a low
// wall of blue brick with a stone cap that carries railings and a lantern.
// Seen in May 2008: https://www.geograph.org.uk/photo/795466 (Sebastian Ballard)
// The line of the railings, the gap in them and the cars follow the Environment
// Agency 1 m survey of December 2019. The number of bays is an estimate.
const tarmac = 'asphalt:#c0b8ac',
  blocks = 'setts:#8f8d8c',
  cap = 'stone:#dcd8cd',
  course = 'stone:#cdb893',
  dark = 'stock:#6f7682',
  black = 'metal:#23272a',
  white = 'marking:#dcdad2'

const strip = (s0: number, s1: number, d0: number, d1: number): Vec2[] => [
  yard(s0, d0),
  yard(s1, d0),
  yard(s1, d1),
  yard(s0, d1),
]

/** One length of the wall with its railings, in pieces that follow the ground. */
function rail(k: Kit, from: number, to: number) {
  const n = Math.round((to - from) / 2.3),
    step = (to - from) / n
  const post = (s: number, ball: boolean) => {
    const [x, z] = yard(s, railingLine)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0.38, z, yardYaw, () => {
        const r = ball ? 0.045 : 0.022
        k.cyl(0, ball ? 0.58 : 0.53, 0, r, r, ball ? 1.16 : 1.06, black, ball ? 8 : 6)
        if (!ball) return
        k.cyl(0, 1.17, 0, 0.06, 0.06, 0.03, black, 8)
        k.ball(0, 1.25, 0, 0.065, 0.07, 0.065, black)
        k.cyl(0, 1.34, 0, 0.001, 0.02, 0.05, black, 6)
      })
    )
  }
  for (let i = 0; i < n; i++) {
    const a = from + step * i,
      b = a + step
    const [p, q] = [yard(a, railingLine), yard(b, railingLine)]
    const [y, v] = [k.ground(...p), k.ground(...q)]
    rigid(k, (y + v) / 2, () =>
      k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yardYaw, () => {
        const pitch = Math.atan2(v - y, step)
        k.box(0, 0.02, 0, step, 0.32, 0.3, dark, 0, 0, pitch)
        k.box(0, 0.25, 0, step, 0.14, 0.31, course, 0, 0, pitch)
        k.box(0, 0.35, 0, step, 0.07, 0.38, cap, 0, 0, pitch)
        for (const h of [0.12, 0.36, 0.6, 0.84, 1.06])
          k.rod(-step / 2, 0.38 + h - (v - y) / 2, 0, step / 2, 0.38 + h + (v - y) / 2, 0, 0.016, black, 5)
      })
    )
    post(a, i % 3 === 1)
  }
  post(to, true)
}

/** A square black column with a six-sided lantern, on the end of the wall. */
function lantern(k: Kit) {
  const [x, z] = yard(...lamp)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0.38, z, yardYaw, () => {
      k.box(0, 0.98, 0, 0.09, 1.96, 0.09, black)
      k.cyl(0, 2, 0, 0.09, 0.05, 0.08, black, 6)
      k.cyl(0, 2.17, 0, 0.115, 0.075, 0.27, '#e8ebe4', 6)
      for (let i = 0; i < 6; i++) {
        const [c, s] = [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)]
        k.rod(0.078 * s, 2.04, 0.078 * c, 0.118 * s, 2.31, 0.118 * c, 0.009, black, 4)
      }
      k.cyl(0, 2.37, 0, 0.02, 0.15, 0.12, black, 6)
      k.ball(0, 2.45, 0, 0.022, 0.03, 0.022, black)
    })
  )
}

export default {
  *paint(k) {
    for (let s = -10; s < 31; s += 4.1) {
      const e = Math.min(31, s + 4.1)
      pave(k, strip(s, e, 0.9, bays.from), -0.03, tarmac)
      pave(k, strip(s, e, bays.from, bays.to), 0.004, blocks)
      pave(k, strip(s, e, bays.to, 11.8), -0.01, 'flags:#d3cbbd')
      pave(k, strip(s, e, 0.02, 0.92), 0.012, 'aggregate:#6b5a48')
      const [x, z] = yard((s + e) / 2, 0.97)
      terrain(k, () => k.at(x, 0.02, z, yardYaw, () => k.box(0, 0, 0, e - s, 0.16, 0.12, cap)))
      yield
    }
    pave(k, strip(13.3, 14.9, 11.8, 12.6), -0.008, 'flags:#d3cbbd')
    terrain(k, () => {
      for (const [from, n] of bays.rows)
        for (let i = 0; i <= n; i++) {
          const [x, z] = yard(from + i * bays.width, (bays.from + bays.to) / 2)
          k.at(x, 0.006, z, yardYaw, () => k.box(0, 0, 0, 0.09, 0.004, bays.to - bays.from - 0.1, white))
        }
    })
    // Low evergreens in the bed below the balconies
    for (let i = 0; i < 15; i++) {
      if (i % 5 === 4) continue
      const [x, z] = yard(-4 + i * 2.2, 0.5)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.02, z], 1.15, 0.5 + 0.15 * (i % 3), foliage(i % 2 ? '#56743f' : '#6d8148'), {
          seed: i,
          cards: 26,
        })
      )
    }
    yield
    for (const [from, to] of railings) rail(k, from, to)
    lantern(k)
    const [x, z] = yard(...bollard)
    terrain(k, () => {
      k.cyl(x, 0.45, z, 0.05, 0.06, 1, black, 8)
      k.ball(x, 0.97, z, 0.05, 0.05, 0.05, black)
    })
    yield
    for (const { s, d, paint, out } of cars) {
      const [a, b] = [yard(0, 0), yard(0, out ? 1 : -1)]
      parkedCar(k, {
        centre: yard(s, d),
        yaw: Math.atan2(b[0] - a[0], b[1] - a[1]),
        scale: 1 - (paint % 3) * 0.05,
        height: paint % 2 ? 1.05 : 0.982,
        paint,
      })
      yield
    }
  },
} satisfies Place
