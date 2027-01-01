import type { Vec2 } from '../../../../geo'
import { house } from '../../orchardFoxgloveBay'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// Keep the three changes of direction in the east frontage. The returns
// of Nos. 12 and 14 share a ridge over the angled wall between their bays.
const rows: Vec2[][] = [
  [
    [-4.057, -3284.09],
    [-8.511, -3274.829],
    [-2.491, -3271.95],
    [1.963, -3281.211],
  ],
  [
    [0.334, -3293.162],
    [-4.057, -3284.09],
    [1.963, -3281.211],
    [6.354, -3290.283],
  ],
  [
    [4.807, -3302.379],
    [0.334, -3293.162],
    [6.354, -3290.283],
    [10.827, -3299.5],
  ],
  [
    [3.717, -3314.967],
    [4.907, -3304.751],
    [11.413, -3305.477],
    [10.179, -3315.69],
  ],
  [
    [2.42, -3325.243],
    [3.717, -3314.967],
    [10.179, -3315.69],
    [8.814, -3325.96],
  ],
  [
    [-7.403, -3335.261],
    [-0.223, -3326.095],
    [5.054, -3330.18],
    [-1.192, -3337.754],
  ],
  [
    [-9.104, -3345.664],
    [-7.403, -3335.261],
    [-1.192, -3337.754],
    [-2.506, -3346.662],
  ],
]
function at([x, z]: Vec2, [a, b]: Vec2) {
  return frameAt([x, z], Math.atan2(z - b, a - x))
}
function back(i: number) {
  const [, , right, left] = rows[i]
  return at(right, left)
}
const rear12 = back(5),
  rear14 = back(6)
const axes = rows.map(([a, b]) => at(a, b))
const [two, , six, eight, ten, twelve, fourteen] = axes
export const plots: Record<string, ReturnType<typeof house>> = {
  w262289384: house(rows[0], 1, 'right'),
  w262289383: house(rows[1], -1),
  w262206622: house(rows[2], 1, 'left'),
  w262289382: house(rows[3], -1, 'right'),
  w262206614: house(rows[4], 1, 'left'),
  w262289381: house(rows[5], -1, 'right', [
    rear12(7.657, 0),
    rear12(3.643, 0),
    rear12(3.643, 2.189),
    rear12(7.657, 2.189),
  ]),
  w262206615: house(rows[6], 1, 'left', [
    rear14(5.714, 0),
    rear14(2.022, 0),
    rear14(2.022, 2.171),
    rear14(5.714, 2.171),
  ]),
}
export const orchardFoxgloveEastWalls = Object.fromEntries(
  Object.entries(plots).map(([id, p]) => [id, { corners: 4, ring: p.ring.flat() }])
)

const edges: NonNullable<Yard['edges']> = []
const paving: NonNullable<Yard['paving']> = []
function cover(ring: Vec2[], finish = 'herringbone:#b7a286', y = -0.014) {
  paving.push({ ring, finish, y })
}
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', height: 1.812, line, tint: '#806348' })
}
function hedge(a: Vec2, b: Vec2, h = 0.62, d = 0.51) {
  edges.push({ kind: 'privet', line: [a, b], height: h, depth: d, tint: '#526739' })
}
for (const [i, [a, b]] of rows.entries()) {
  const q = axes[i]
  const w = Math.hypot(a[0] - b[0], a[1] - b[1])
  cover([a, b, q(w, 3.278), q(0, 3.278)])
}
cover([fourteen(-1.134, 4.681), fourteen(10.377, 3.241), fourteen(10.377, 2.981), fourteen(-1.134, 2.33)])
cover([twelve(11.62, -6.48), twelve(11.57, 3.299), ten(-0.016, 3.262), ten(-0.016, -6.518)], 'flags:#b09b7e')
cover([six(0.15, -6.561), six(0.15, 1.674), eight(10.599, 1.711), eight(10.53, -6.488)], 'flags:#908574')
const rearCorner: Vec2 = [5.826, -3341.441]
edges.push({
  kind: 'wall',
  line: [rows[6][3], [5.863, -3347.821], rearCorner],
  height: 1.81,
  tint: 'gault:#d0b88f',
  coping: 'brick:#995d42',
})
fence(rows[6][2], rearCorner, [15.467, -3344.04], [17.178, -3328.409], [8.3, -3328.117], rows[5][2])
fence(rows[5][2], rows[4][3], [18.14, -3326.1], [20.291, -3304.34], rows[3][2], rows[2][3])
fence(rows[3][3], [19.174, -3315.12])
fence(rows[2][3], [20.581, -3300.89], [20.996, -3285.553], [8.468, -3280.411], [3.766, -3270.253], rows[0][2])
fence(rows[2][2], [20.839, -3291.557])
fence(rows[1][2], [8.468, -3280.411])
fence(six(0.076, -0.47), eight(10.556, -0.478))
fence(twelve(11.601, -0.99), ten(-0.093, -0.988))
edges.push({
  kind: 'rails',
  line: [rows[0][1], two(15.987, -0.036), two(16.038, -6.021), rows[0][2]],
  height: 1.415,
  tint: 'gault:#d1af7f',
  coping: 'gault:#c9ad85',
})
hedge(eight(0.266, 0.931), eight(3.65, 0.899))
hedge(ten(2.611, 0.967), ten(4.698, 0.969), 0.742, 0.738)
hedge(ten(8.412, 0.934), ten(10.187, 0.89), 0.697)
hedge(rear12(0.406, 5.025), rear12(7.562, 4.843), 0.625)
cover([rear12(-0.21, 3.429), rear12(8.631, 3.43), rear12(8.629, -0.022), rear12(-0.19, -0.11)], 'flags:#c6af90')
cover(
  [rear12(8.125, 3.401), rear12(8.163, 10.211), rear12(9.114, 10.139), rear12(9.116, 3.437)],
  'flags:#c4b197'
)
export const beds: [Vec2, Vec2][] = [0.651, 2.436, 4.221].map((u) => [
  rear12(u, 3.968),
  rear12(u + 1.485, 3.971),
])
export const lamps = [eight(-0.176, 0.998)]
const shrubs: NonNullable<Yard['shrubs']> = [
  [...two(8.134, 0.821), 0.416, '#9b8044'],
  [...twelve(0.533, 0.576), 0.514, '#8a914b'],
  [...fourteen(9.787, 0.856), 0.744, '#58723c'],
  [...rear12(7.862, 4.516), 0.833, '#66742c'],
  [...rear12(8.173, 5.787), 0.71, '#8e943c'],
  [...rear12(9.78, 7.217), 0.797, '#8f8c56'],
]
export const garden: Yard = {
  paving,
  edges,
  shrubs,
  bins: [
    [...eight(7.399, 0.479), -1.45, '#46433c'],
    [...eight(8.112, 0.487), -1.47, '#314671'],
    [...eight(8.889, 0.469), -1.466, '#39623d'],
    [...fourteen(0.284, 1.314), -1.432, '#364781'],
    [...fourteen(0.992, 1.326), -1.444, '#47473c'],
    [...fourteen(1.679, 1.329), -1.45, '#455937'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.138), 5.634])
export default { homes: Object.keys(plots), solids, walls, bounds: [-14, -3351, 23, -3263] } satisfies PlacePlan
