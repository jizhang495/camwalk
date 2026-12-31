import { rng } from '../../../art/pixel'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { alongParts, pave, sheet } from '../placeParts'
import { thicket } from '../ruralParts'
import plan, { lane } from './plans/leysLatham'

// Mr Addlepated, 1 August 2023. https://www.geograph.org.uk/photo/7559920
// The line beside the bays is continuous, the opposite marking dashed.
// Estimate their pitch from the two nearest bays. Leave the access clear.
function lines(k: Kit) {
  const mark = (a: number, b: number, u: number, v: number, tint = 'marking:#e9e6d8') =>
    pave(k, [lane(u, a), lane(u, b), lane(v, b), lane(v, a)], 0.002, tint)
  mark(9.66, 74.66, -0.923, -0.829)
  for (let t = 9.66; t < 75; t += 5) mark(t, t + 0.082, -2.39, -0.923)
  for (let t = 8.76; t < 76; t += 3.04) mark(t, t + 1.446, 1.671, 1.751)
  for (const s of [-1, 1]) {
    // The leaf litter builds up against the boards.
    for (let i = 0; i < 28; i++) {
      const a = 7 + 2.46 * i
      mark(a, a + 2.46, s * 2.744, s * (2.72 - ((i * 7) % 11) * 0.009), 'aggregate:#7e705a')
    }
  }
  // Paired pale bars on the low speed cushion.
  mark(41.14, 41.91, -0.76, 1.69, 'asphalt:#574f42')
  for (const u of [-0.674, 0.348, 1.22]) mark(41.91, 42.054, u, u + 0.359)
}

export default {
  *paint(k) {
    lines(k)
    const rand = rng(7559920)
    const tints = [
      'weatheredOak:#9a9682',
      'weatheredOak:#9c988b',
      'weatheredOak:#aba48d',
      'weatheredOak:#8b887b',
    ]
    for (const [, edge, , high] of plan.walls) {
      // Face the better side into the lane. The backing closes
      // the board laps at grazing angles. Darken the damp lower edge.
      yield* alongParts(k, [...edge].reverse(), 2.49, (size) => {
        const n = Math.round(size / 0.151)
        sheet(
          k,
          [
            [-size / 2, -0.082, 0.002],
            [size / 2, -0.082, 0.002],
            [size / 2, high, 0.002],
            [-size / 2, high, 0.002],
          ],
          'weatheredOak:#777468'
        )
        k.box(0, high - 0.007, 0, size + 0.006, 0.054, 0.113, 'weatheredOak:#9b9179')
        k.box(-size / 2, 0.816, -0.031, 0.082, 1.842, 0.063, '#726854')
        for (const y of [0.376, 1.391]) k.box(0, y, -0.024, size, 0.074, 0.045, '#7d7465')
        let lo = 0.089
        for (let j = 0; j < n; j++) {
          const a = size * (j / n - 0.5),
            b = a + size / n
          const hi = 0.068 + 0.097 * rand()
          sheet(
            k,
            [
              [a, lo, 0.024],
              [b, hi, 0.017],
              [b, high, 0.017],
              [a, high, 0.024],
            ],
            tints[Math.floor(rand() * tints.length)]
          )
          sheet(
            k,
            [
              [a, -0.11, 0.024],
              [b, -0.11, 0.017],
              [b, hi + 0.002, 0.017],
              [a, lo + 0.002, 0.024],
            ],
            'weatheredOak:#706f47'
          )
          lo = hi
        }
      })
    }
    // A continuous edge above the boards. The gap between the house
    // and east fence tightens to less than a metre 17 m from the road.
    for (const [u, a, b, width, high] of [
      [-5.49, 32.7, 7.3, 2.87, 3.19],
      [-5.73, 57.3, 32.1, 3.12, 4.28],
      [-5.72, 76.7, 56.2, 3.17, 3.95],
      [5.61, 7.3, 15.7, 3.01, 3.72],
      [3.32, 15.8, 33.31, 0.324, 3.83],
      [5.66, 33.3, 52.7, 3.13, 4.03],
      [5.49, 51.8, 76.3, 2.86, 3.38],
    ]) {
      thicket(k, [lane(u, a), lane(u, b)], width, high, {
        core: ['#4b7034', '#395d37', '#557143'],
        tints: ['#9fbb7d', '#8da969', '#c6cc91'],
        size: width < 1 ? 0.24 : 1.053,
        sprays: 2.36,
        rough: 0.189,
      })
      yield
    }
  },
} satisfies Place
