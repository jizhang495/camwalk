import type { PlacePlan } from '../../places'

// Two short beds behind the gate lines of w172167190 and w176957761.
// Leave the paired tiled paths unobstructed. The leaves spread past
// the solid centre of each shrub.
export const shrubs: [x: number, z: number, size: number, tint: string][] = [
  [1464.6, 1916.99, 1.56, '#527042'],
  [1465.99, 1915.98, 1.16, '#71864a'],
  [1473.31, 1913.85, 0.98, '#68804b'],
  [1474.46, 1913.37, 1.31, '#475f36'],
  [1475.75, 1913.46, 0.89, '#79914d'],
]
const walls: NonNullable<PlacePlan['walls']> = []
for (const [i, [x, z, size]] of shrubs.entries()) {
  const r = size * 0.35
  walls.push([
    'shrub-' + i,
    [
      [x - r, z],
      [x + r, z],
    ],
    2 * r,
    size * 0.9,
  ])
}

export default {
  ways: ['w3993178'],
  bounds: [1463, 1912, 1477, 1919],
  walls,
} satisfies PlacePlan
