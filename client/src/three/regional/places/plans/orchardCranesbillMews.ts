import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard, type Edge } from '../../yardPlan'

// The low ends at 49 and 59 bookend two pairs of roof decks. On the
// oblique view, the two western parking bays are open and the two
// eastern bays have white roller shutters.
export const yaw = Math.atan2(7.4, 2.4)
export const f = frameAt([-256.2, -3223.8], yaw)
export const head = 2.308
const rear = -8.439
const edges: Edge[] = []
const paving: NonNullable<Yard['paving']> = []
const fence = (a: number, b: number, c: number, d: number) =>
  edges.push({ kind: 'board', line: [f(a, b), f(c, d)], height: 1.791, tint: '#84644c' })
function span(a: number, b: number, z: number, back: number) {
  const l = Math.min(a, b),
    r = Math.max(a, b)
  return [f(l, z), f(r, z), f(r, back), f(l, back)]
}
function loft(start: number, end: number, open: boolean, colour: string) {
  const hand = Math.sign(end - start)
  const front = -0.146
  const shell = span(start, end, front, rear)
  const mouth = start + hand * 2.927
  const body = span(open ? mouth : start, end, front, rear)
  const bay = span(end - hand * 2.846, end, front + 1.322, front)
  const ring =
    hand === 1
      ? [body[0], bay[3], bay[0], bay[1], body[2], body[3]]
      : [bay[0], bay[1], bay[2], body[1], body[2], body[3]]
  const column = span(start, start + 0.281 * hand, front, rear)
  const drive = span(start, mouth, front, rear)
  const cut = {
    corners: 4,
    ring: ring.flat(),
    ...(open
      ? {
          parts: [column.flat()],
          above: [[head, 9.678, drive.flat()]] as [number, number, number[]][],
        }
      : {}),
  }
  paving.push({ ring: span(start, end, front - 0.08, 3.074), finish: 'aggregate:#927e72', y: -0.014 })
  if (open) {
    fence(mouth, rear, mouth, rear - 0.861)
    fence(mouth, rear - 0.861, start, rear - 0.861)
    paving.push({
      ring: span(mouth, start, front - 0.08, rear - 0.933),
      finish: 'aggregate:#857364',
      y: -0.008,
    })
  }
  return { hand, shell, body, bay, drive, column, cut, open, colour }
}
export const main: Record<string, ReturnType<typeof loft>> = {
  w868696706: loft(0, 7.781, true, 'enamel:#325945'),
  w868696707: loft(15.595, 7.781, true, 'enamel:#465b64'),
  w868696708: loft(15.595, 23.402, false, 'enamel:#edebe4'),
  w868696709: loft(31.205, 23.402, false, 'enamel:#f4eee0'),
}
export const ends = {
  w868696705: span(-5.114, 0, -0.414, -9.625),
  w552133307: span(31.205, 36.368, -0.414, -9.625),
}
export const orchardCranesbillMewsDrives = {
  ...Object.fromEntries(Object.entries(main).map(([id, h]) => [id, h.cut])),
  ...Object.fromEntries(Object.entries(ends).map(([id, r]) => [id, { corners: 4, ring: r.flat() }])),
}
for (const x of [0, 7.781, 15.595, 23.402, 31.205]) fence(x, rear, x, -15.671)
fence(-5.114, -15.671, 36.368, -15.671)
fence(36.368, -15.671, 36.368, -9.625)
fence(-5.114, -15.671, -5.114, -9.625)
for (const [x, s] of [
  [0, -1],
  [31.205, 1],
]) {
  const wall = (a: number, b: number, z = 1.127) =>
    edges.push({
      kind: 'wall',
      line: [f(x + a * s, z), f(x + b * s, z)],
      height: 0.952,
      tint: 'gault:#d6bc8f',
      coping: 'brick:#9a513a',
    })
  wall(0.041, 0.673)
  wall(2.576, 3.116, 0.556)
  paving.push({ ring: span(x + 0.973 * s, x + 2.473 * s, -0.472, 1.816), finish: 'flags:#c6b794', y: -0.009 })
}
// The low hipped outbuilding stands behind the parking strip, with
// a blank brick return towards the blue front door.
export const store = f(-7.064, -11.487)
paving.push({ ring: span(-9.003, -5.116, -2.891, -8.698), finish: 'herringbone:#96928a', y: -0.014 })
export const sign = f(23.338, 2.097)
export const garden: Yard = {
  paving,
  edges,
  shrubs: [
    [...f(-4.837, 0.294), 0.435, '#7a813e'],
    [...f(0.371, 1.317), 0.436, '#586d36'],
    [...f(3.282, 2.012), 0.709, '#b99532'],
    [...f(5.467, 1.853), 0.48, '#607242'],
    [...f(22.33, 1.543), 0.427, '#7d7545'],
    [...f(27.984, 1.177), 0.777, '#c59f33'],
  ],
  bins: [
    [...f(-3.579, -0.047), yaw, '#284667'],
    [...f(-2.917, -0.046), yaw, '#496342'],
  ],
  cars: [parked(f(-7.274, -5.647), f(-7.337, -8.432), 2, 0.959)],
}
const { walls, solids } = guards(garden)
solids.push(['store', plot(store, yaw, 3.657, 5.792), 4.071])
for (const s of [-1, 1]) solids.push(['blade-' + s, post(f(23.338 + s * 0.583, 2.1), 0.058), 1.036])
export default {
  homes: [...Object.keys(main), ...Object.keys(ends)],
  walls,
  solids,
  bounds: [-274, -3264, -243, -3215],
} satisfies PlacePlan
