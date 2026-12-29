import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// King's College, the western entrance at the east end of the ditch
// crossing w37779241. Martin Tester, 28 June 2023.
// https://www.geograph.org.uk/photo/7527492
// The 1 m EA returns rise to 4.90 m along X ≈ −365.5. The middle is
// slightly south of the mapped path. Local X runs south, +Z faces the road.
export const gate: Vec2 = [-365.42, 62.78]
export const yaw = Math.atan2(-10.59, -0.34)
const at = frameAt(gate, yaw)
export const main = { half: 2.12, radius: 1.27, depth: 0.43 }
export const wing = { half: 1.17, radius: 0.568, depth: 0.25 }
export const wingCentre = main.half + wing.half
export const leaf = { offset: 1.314, start: -0.39, end: -1.631 }

// The photograph has the gates shut. Fold the central pair against
// their jambs so the existing walk from Queen's Road stays continuous.
const walls: NonNullable<PlacePlan['walls']> = []
for (const s of [-1, 1]) {
  const line = (x: number, u: number) => [at(s * x, 0), at(s * u, 0)]
  walls.push(
    ['pier' + s, line(main.radius, main.half), 2 * main.depth, 4.41],
    ['inner' + s, line(main.half, wingCentre - wing.radius), 2 * wing.depth, 3.48],
    ['wicket' + s, line(wingCentre - wing.radius, wingCentre + wing.radius), 0.062, 2.194],
    ['outer' + s, line(wingCentre + wing.radius, wingCentre + wing.half), 2 * wing.depth, 3.48],
    ['leaf' + s, [at(s * leaf.offset, leaf.start), at(s * leaf.offset, leaf.end)], 0.066, 2.253]
  )
}

export default {
  bounds: [-367, 58, -363, 68],
  walls,
} satisfies PlacePlan
