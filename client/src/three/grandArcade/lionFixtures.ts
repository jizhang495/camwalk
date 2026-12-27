import type { Vec2 } from '../../geo'

// The ground-floor run follows w375390197. The last three metres are
// above the shop wall on the New Look landing. Heights start at the deck.
export const lionStairs = { foot: 102.1, wall: 111.5, s: 98.8, width: 3.2, lift: 4.25 }
export const umbrella = { x: 102.3, s: 103.3, radius: 0.26, height: 8.25 }

function fixture(name: string, l: number, r: number, near: number, far: number, height: number) {
  const points: Vec2[] = [
    [l, near],
    [l, far],
    [r, far],
    [r, near],
  ]
  return { id: 'w40937938-' + name, points, height }
}

const { foot, wall, s, width, lift } = lionStairs
const { x, s: centre, radius, height } = umbrella
export const lionFixtures = [
  fixture('escalators', foot, wall, s - width / 2, s + width / 2, lift),
  fixture('kiosk', wall - 4, wall, s + width / 2, 101.5, 3),
  fixture('post', x - radius, x + radius, centre - radius, centre + radius, height),
]
