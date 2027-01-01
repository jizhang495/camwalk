import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Three short gabled fronts lead into the stepped apartments at the
// west entrance to the pedestrian part of Chariot Way.
const ids = ['w262264230', 'w262264229', 'w262206602']
const line: Vec2[] = [
  [-22.8, -3242.6],
  [-17.7, -3240.1],
  [-13.6, -3238.2],
  [-9.4, -3236.2],
]
const back: Vec2[] = [
  [-18.7, -3251.2],
  [-13.6, -3248.7],
  [-9.4, -3246.7],
  [-5.3, -3244.7],
]
export const yaw = -0.3366748194
const axis = frameAt([-0.3, -3232.1], yaw)
const p = (u: number, v: number) => axis(u, -v)
const paving: NonNullable<Yard['paving']> = []
const edges: NonNullable<Yard['edges']> = []
export const rails: Vec2[][] = []
function cover(ring: Vec2[], finish = 'herringbone:#957f70', y = -0.016) {
  paving.push({ ring, finish, y })
}
function hedge(...side: Vec2[]) {
  rails.push(side)
  edges.push({ kind: 'privet', line: side, height: 1.121, depth: 0.516, tint: '#456128' })
}
const court: Vec2[] = [
  [-16.144, -3257.334],
  [-11.075, -3254.789],
  [-6.842, -3252.814],
  [-2.998, -3250.652],
]
function fence(...side: Vec2[]) {
  edges.push({ kind: 'board', height: 1.789, line: side, tint: '#775540' })
}
fence(back[0], ...court, back[3])
fence(back[1], court[1])
fence(back[2], court[2])
export const gap = 0.749,
  jamb = 1.126,
  hood = 0.714,
  head = 2.327
function house(i: number) {
  const a = line[i],
    b = line[i + 1],
    c = back[i + 1],
    d = back[i]
  const w = Math.hypot(a[0] - b[0], a[1] - b[1])
  const f = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
  const x = w - 1.407
  const ring = [
    a,
    f(x - jamb, 0),
    f(x - jamb, hood),
    f(x - gap, hood),
    f(x - gap, 0),
    f(x + gap, 0),
    f(x + gap, hood),
    f(x + jamb, hood),
    f(x + jamb, 0),
    b,
    c,
    d,
  ]
  const above: [number, number, number[]][] = [[head, 5.691, [ring[3], ring[6], ring[5], ring[4]].flat()]]
  const cut = { corners: 4, ring: ring.flat(), above }
  const l = f(x - 0.92, 2.352),
    r = f(x + 0.82, 2.352)
  hedge(f(0, 2.352), l)
  rails.push([r, f(w, 2.352)])
  cover([f(x - 0.764, -0.015), f(x + 0.764, -0.015), r, l], 'flags:#ad9984', -0.01)
  cover([f(0, 2.311), f(w, 2.311), f(w, 5.641), f(0, 5.641)])
  return { cut, shell: [a, b, c, d], bay: x - w / 2, i }
}
export const houses = Object.fromEntries(ids.map((id, i) => [id, house(i)]))

// The roof changes direction above the coral stair. A lower return
// links the apartment block to the first house on the bend.
export const wing = [line[3], p(-0.313, -0.166), p(2.639, 8.644), back[3]]
export const stair = [p(-0.313, -0.687), p(1.987, -0.918), p(4.119, -0.595), p(4.119, 0.034), wing[1]]
export const tower = [stair[3], p(11.834, 0.806), p(10.325, 10.133), p(7.844, 9.868), p(2.639, 9.223), wing[2]]
export const link = [tower[3], p(7.45, 13.84), p(2.494, 13.569), tower[4]]
const apartment = {
  corners: 11,
  ring: [
    wing[0],
    wing[1],
    ...stair.slice(0, 4),
    ...tower.slice(1, 4),
    ...link.slice(1),
    wing[2],
    wing[3],
  ].flat(),
}
export const orchardChariotCornerWalls = {
  ...Object.fromEntries(ids.map((id) => [id, houses[id].cut])),
  w262206634: apartment,
}

hedge(p(-10.165, -1.475), p(-0.665, -2.473))
hedge(p(2.088, -2.49), p(5.811, -1.784), p(12.754, -0.326), p(11.626, 10.184), p(9.017, 10.019))
hedge(p(9.25, 10.178), p(8.976, 13.76))
cover([
  p(-10.148, -1.381),
  p(-0.657, -2.426),
  p(2.066, -2.498),
  p(12.823, -0.326),
  p(13.376, -2.119),
  p(0.061, -6.128),
  p(-10.52, -4.667),
])
cover([p(-0.139, -0.607), p(2.264, -0.865), p(2.092, -2.551), p(-0.393, -2.511)], 'flags:#9b8877', -0.011)
cover(
  [
    p(12.754, -0.312),
    p(11.637, 10.18),
    p(9.25, 10.178),
    p(8.96, 13.76),
    p(10.23, 13.688),
    p(16.86, 13.923),
    p(18.317, 2.719),
    p(18.933, -0.576),
    p(13.321, -2.112),
  ],
  'herringbone:#aaa697',
  -0.02
)

export const seat = p(14.862, 10.214),
  seatYaw = yaw + 1.419
export const bollard = p(15.161, 1.496)
export const garden: Yard = { edges, paving }
const { walls, solids } = guards(garden)
solids.push(['bench', plot(seat, seatYaw, 1.717, 0.486), 0.521], ['bollard', post(bollard, 0.173), 0.912])
export default {
  homes: [...ids, 'w262206634'],
  walls,
  solids,
  bounds: [-26, -3259, 21, -3224],
} satisfies PlacePlan
