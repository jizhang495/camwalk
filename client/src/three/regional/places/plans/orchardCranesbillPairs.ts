import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, post, type Edge, type Yard } from '../../yardPlan'

// The three houses facing the green and the two pairs along the spur
// all have upper rooms over a drive. Its private back gate stays shut.
const west = frameAt([-190.6, -3205.7], Math.atan2(-9.6, -3.1))
const spur = frameAt([-173.1, -3175.4], Math.atan2(3.4, 7.3))
export const head = 2.364
export const width = 2.975
const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
function fence(...line: Vec2[]) {
  edges.push({ kind: 'board', line, height: 1.784, tint: '#866447' })
}
function wall(...line: Vec2[]) {
  edges.push({ kind: 'wall', line, height: 1.777, tint: 'gault:#d1b281', coping: 'brick:#914837' })
}
function span(f: Frame, a: number, b: number, z: number, end: number) {
  const l = Math.min(a, b),
    r = Math.max(a, b)
  return [f(l, z), f(r, z), f(r, end), f(l, end)]
}
function block(f: Frame, a: number, b: number, z: number, back: number) {
  const q = span(f, a, b, z, back)
  paving.push({ ring: q, finish: 'aggregate:#887768', y: -0.011 })
}

// The shorter unit at No. 2 has a freestanding, timber-framed carport
// in the same outline. The low ridge can also be seen from Ring Fort Road.
export const awning = span(west, 13.41, 19.979, -2.121, -7.856)
const posts = awning.map((p) => post(p, 0.144))
export const archHead = 2.237
function home(
  f: Frame,
  start: number,
  end: number,
  front: number,
  depth: number,
  colour: string,
  project: number,
  projection: number,
  carport = false
) {
  const hand = Math.sign(end - start),
    back = front - depth
  const edge = end - hand * project,
    mid = start + hand * width
  const shell = span(f, start, end, front, back)
  const main = span(f, carport ? start : mid, end, front, back)
  const bay = span(f, edge, end, front + projection, front)
  const ring =
    hand === 1
      ? [main[0], bay[3], bay[0], bay[1], main[2], main[3]]
      : [bay[0], bay[1], bay[2], main[1], main[2], main[3]]
  const column = span(f, start, start + 0.301 * hand, front, back)
  const drive = span(f, start, mid, front, back)
  const above: [number, number, number[]][] = carport
    ? [[archHead, 4.181, awning.flat()]]
    : [[head, 8.342, drive.flat()]]
  const cut = {
    corners: 4,
    ring: ring.flat(),
    parts: carport ? posts.map((p) => p.flat()) : [column.flat()],
    above,
  }
  if (!carport) {
    const gate = back - 0.616
    fence(f(mid, back), f(mid, gate), f(start, gate))
    if (hand === 1) fence(f(start, gate), f(start, back))
    block(f, start, mid + hand * 1.979, front + 0.008, f === west ? 2.797 : front + 1.544)
    block(f, start, mid, front + 0.008, gate - 0.042)
  }
  const door = carport ? 1.564 : 4.092
  paving.push({
    ring: span(
      f,
      start + hand * (door - 0.689),
      start + hand * (door + 0.689),
      front - 0.027,
      f === west ? 2.816 : front + 1.688
    ),
    finish: 'flags:#c6b597',
    y: -0.006,
  })
  return {
    cut,
    door,
    shell,
    main,
    drive,
    bay,
    column,
    hand,
    colour,
    projection,
    project,
    carport,
    white: f === west,
  }
}
export const homes: Record<string, ReturnType<typeof home>> = {
  w552133314: home(west, 0, -10.467, 0.114, 8.31, 'enamel:#486e5b', 3.075, 1.386),
  w868696697: home(west, 0, 7.537, 0.114, 8.31, 'enamel:#315d43', 2.572, 1.386),
  w868696696: home(west, 13.247, 7.537, 0.114, 8.31, 'enamel:#33475a', 2.619, 1.386, true),
  w552133315: home(spur, 0, -8.117, -1.466, 7.953, 'enamel:#eee7db', 2.926, 1.011),
  w868696695: home(spur, 0, 8.054, -1.466, 7.953, 'enamel:#597886', 3.051, 1.112),
  w552133316: home(spur, 18.464, 10.355, -1.087, 7.821, 'enamel:#345668', 2.964, 0.948),
  w868696694: home(spur, 18.464, 26.548, -1.087, 7.821, 'enamel:#506e81', 2.988, 0.948),
}
export const orchardCranesbillPairDrives = Object.fromEntries(
  Object.entries(homes).map(([id, h]) => [id, h.cut])
)
// Dark path across the drive mouths in front of the cream bays.
block(west, 13.234, 20.041, 2.807, -7.91)
paving.push({ ring: span(west, -10.411, 20.041, 4.644, 2.772), finish: 'asphalt:#6c6660', y: -0.017 })
wall(awning[1], awning[2], awning[3], west(13.247, -8.196))
fence(west(-10.467, -8.196), west(-10.467, -14.155), west(13.247, -14.155), west(19.979, -7.856))
for (const x of [0, 7.537]) fence(west(x, x === 0 ? -8.812 : -8.196), west(x, -14.155))
wall(spur(8.054, -1.761), spur(10.355, -1.781))
for (const [l, m, r, z] of [
  [-8.117, 0, 8.054, -9.419],
  [10.355, 18.464, 26.548, -8.908],
]) {
  fence(spur(l, z), spur(l, -14.127), spur(r, -14.127), spur(r, z))
  fence(spur(m, z - 0.616), spur(m, -14.127))
}
edges.push({
  kind: 'leaves',
  line: [west(3.061, 0.693), west(3.067, 1.963)],
  depth: 0.424,
  height: 0.73,
  tint: '#607735',
})
export const garden: Yard = {
  edges,
  paving,
  shrubs: [
    [...west(3.071, 1.679), 0.436, '#ad4b55'],
    [...west(3.061, 0.906), 0.395, '#b65e71'],
    [...west(6.183, 2.031), 0.463, '#536e41'],
    [...west(8.119, 2.008), 0.491, '#687837'],
    [...west(9.754, 2.071), 0.407, '#836745'],
    [...spur(7.751, 0.135), 0.504, '#62683d'],
    [...spur(8.643, -0.934), 0.591, '#7b9442'],
    [...spur(9.745, -0.371), 0.422, '#5d753a'],
  ],
}
export default {
  homes: Object.keys(homes),
  bounds: [-202, -3218, -151, -3172],
  ...guards(garden),
} satisfies PlacePlan
