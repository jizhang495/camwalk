import type { Vec2 } from '../../geo'
import { escalatorPair } from './escalators'
import { first } from './levels'
import { rise } from './plan'

// The run follows w375390197 up to the New Look landing.
const foot = 102.1,
  wall = 111.5,
  s = 98.8,
  width = 3.2
const base = rise(foot, s)
export const lionEscalator = escalatorPair({
  id: 'w40937938-escalators',
  x: (foot + wall) / 2,
  s,
  yaw: Math.PI / 2,
  width,
  depth: wall - foot,
  base,
  rise: first - base,
  enclosed: true,
})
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

const { x, s: centre, radius, height } = umbrella
export const lionFixtures = [
  fixture('kiosk', wall - 4, wall, s + width / 2, 101.5, 3),
  fixture('post', x - radius, x + radius, centre - radius, centre + radius, height),
]
export const lionShadows = [
  fixture('escalators', foot, wall, s - width / 2, s + width / 2, lionEscalator.rise),
  ...lionFixtures,
]
