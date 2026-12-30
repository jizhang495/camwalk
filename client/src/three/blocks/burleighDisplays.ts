import type { Kit } from '../kit'
import type { Plot } from '../regional/fitzroyParts'
import { counter, lining } from './displayJoinery'
import { mannequin } from './shopDisplays'

const ivory = '#f3eadb',
  graphite = '#27272a',
  brass = 'metal:#ca9c54',
  nickel = 'metal:#bbc0bc',
  sides = [-1, 1]

// Estimated shop depths, measured from the inside edge of the existing sills.
// Both the recessed leaf and its adjoining cases look into this same room.
function room(
  k: Kit,
  p: Plot,
  [l, r, door, head]: [number, number, number, number],
  depth: number,
  wall: string,
  floor: string,
  furnish: (height: number) => void
) {
  const level = p.grade(door) + 0.05
  k.at((l + r) / 2, level, -0.36, 0, () => {
    lining(k, r - l, head - level, depth, wall, floor)
    furnish(head - level)
  })
}

// 10. Coats and bags in the left window, toys and gifts on the right.
// Mr Ignavy, October 2021, https://www.geograph.org.uk/photo/7036345
export function heartFoundation(k: Kit, p: Plot) {
  room(k, p, [8.45, 14, 11.2, 2.8], 5.8, '#e9d7ba', '#ba9976', () => {
    const red = '#bc232e',
      coats = ['#526271', '#833744', '#d7c6a3', '#43564a', graphite, '#8a5441']
    k.at(0, 0, -4.46, 0, () => counter(k, 2.16, red, ivory))
    k.sign(0, 1.86, -5.745, 1.82, 0.29, 'Donations', red, ivory)
    for (const s of sides) {
      k.at(1.89 * s, 0, -2.57, -s * 0.28, () => {
        for (const end of sides) k.box(end * 0.725, 0.887, 0, 0.033, 1.774, 0.04, nickel)
        k.box(0, 1.761, 0, 1.48, 0.028, 0.037, nickel)
        for (let i = 0; i < 10; i++) {
          const x = (i - 4.5) * 0.139,
            height = 0.81 + 0.077 * (i % 4)
          k.box(x, 1.68, 0, 0.018, 0.16, 0.016, nickel)
          k.box(x, 1.61 - height / 2, 0, 0.122, height, 0.45, coats[(i + s + 1) % 6])
        }
      })
    }
    k.box(-1.69, 0.196, -0.48, 1.73, 0.392, 0.78, ivory)
    k.at(-1.48, 0, -0.71, 0, () => mannequin(k, 0, '#384b44', true, 0.392))
    k.box(-2.13, 1.273, -0.7, 0.034, 1.768, 0.028, nickel)
    for (const [i, colour] of [graphite, '#783b2b', '#323d4a'].entries()) {
      const y = 1.87 - i * 0.502
      k.box(-2.13, y + 0.278, -0.61, 0.02, 0.025, 0.229, nickel)
      k.box(-2.13, y, -0.52, 0.422, 0.293, 0.219, colour)
      for (const s of sides) k.box(-2.13 + s * 0.093, y + 0.206, -0.52, 0.023, 0.132, 0.028, colour)
      k.box(-2.13, y + 0.274, -0.52, 0.209, 0.022, 0.028, colour)
      k.box(-2.13, y + 0.02, -0.405, 0.067, 0.038, 0.012, brass)
    }
    k.sign(-1.68, 0.856, 0.293, 1.27, 0.22, 'Donate your items today', red, ivory)
    const toys = ['#e9ac73', '#ae724d', '#d68b99', '#b3ab97']
    for (const x of [0.86, 2.51]) k.box(x, 0.844, -0.41, 0.034, 1.69, 0.408, nickel)
    for (const y of [0.51, 0.9, 1.29, 1.68]) k.box(1.685, y, -0.41, 1.65, 0.034, 0.41, ivory)
    for (let i = 0; i < 5; i++) {
      const x = 1.04 + i * 0.32,
        colour = toys[i % 4]
      for (const y of [0.527, 0.917, 1.697]) {
        const body = [red, '#00868e', '#cf925c', '#614c89', '#5a9a52'][i]
        k.box(x, y + 0.122, -0.37, 0.283, 0.244, 0.197, body)
        k.box(x, y + 0.11, -0.267, 0.218, 0.132, 0.011, colour)
      }
      // Seated soft toys with a lighter muzzle between rounded ears.
      k.ball(x, 1.404, -0.376, 0.108, 0.102, 0.104, colour)
      k.ball(x, 1.547, -0.366, 0.108, 0.093, 0.091, colour)
      for (const s of sides) k.ball(x + s * 0.086, 1.614, -0.374, 0.041, 0.043, 0.034, colour)
      k.ball(x, 1.515, -0.284, 0.059, 0.043, 0.031, ivory)
    }
  })
}
