import { escalatorPair, escalatorPoint } from './escalators'
import { first } from './levels'

// The seating, escalators and upper landing share the same slight turn
// off the St Andrew’s hall. Work in the local frame looking uphill (+Z).
export const escalator = escalatorPair({
  id: 'w273015950-escalators',
  x: 9.46,
  s: 71.84,
  yaw: 0.21,
  width: 3.6,
  depth: 12.8,
  base: 0,
  rise: first,
  enclosed: true,
})
export const terrace = { x: -5.45, z: -1.775, width: 4.2, depth: 6.45 }
const point = (x: number, z: number) => escalatorPoint(escalator, x, z)
function fixture(name: string, l: number, r: number, front: number, back: number, height: number) {
  return {
    id: 'w273015950-' + name,
    points: [point(l, back), point(l, front), point(r, front), point(r, back)],
    height,
  }
}

const { x, z, width, depth } = terrace
export const courtFixtures = [
  fixture('costa-seating', x - width / 2, x + width / 2, z - depth / 2, z + depth / 2, 1.06),
  fixture('costa', -4.65, -1.8, 3.3, 7.5, 4.55),
  fixture('costa-return', 1.8, 3.72, 2.67, 7.5, 4.55),
  fixture('costa-back', -1.8, 1.8, escalator.depth / 2, 7.5, 4.55),
  fixture('court-pier', -5.47, -4.69, 3.34, 4.12, 13.5),
]

export const courtShadows = [
  ...courtFixtures,
  fixture(
    'escalators',
    -escalator.width / 2,
    escalator.width / 2,
    -escalator.depth / 2,
    escalator.depth / 2,
    first
  ),
]
