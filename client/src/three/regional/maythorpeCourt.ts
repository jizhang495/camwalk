import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'
import { parked, type Edge, type Quad, type Yard } from './yardPlan'

// Origin at the eastern end of the long elevation. Positive depth
// faces into the parking court. The public garden path lies in front.
export const yaw = Math.atan2(-14.8, -26.3)
const face = frameAt([-903.4, 4192.9], yaw)
export const court = (x: number, z: number) => face(x, -z)
const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
export const rails: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const cars: NonNullable<Yard['cars']> = []
const flag = 'herringbone:#dcc9a3'
const soil = 'aggregate:#8a765e'
function bed(x: number, b: number, z: number, d: number, finish: string, y = -0.032) {
  const ring = [court(x, z), court(b, z), court(b, d), court(x, d)]
  paving.push({ ring, finish, y })
}
function fence(a: Vec2, b: Vec2) {
  rails.push({ kind: 'rails', line: [a, b], height: 1.039, depth: 0.19, tint: 'castConcrete:#c2b697' })
}

bed(0.038, 33.413, -3.488, 0.066, flag)
bed(30.149, 33.031, 0.098, 25.053, flag)
for (const [a, b] of [
  [1.647, 8.39],
  [12.825, 21.27],
  [21.52, 32.271],
]) {
  fence(court(a, -2.351), court(b, -2.351))
  bed(a, b, -2.218, -1.28, soil, -0.016)
  for (let x = a + 0.31; x < b; x += 0.718)
    shrubs.push([...court(x, -1.73), 0.647 + (x % 1) * 0.284, x % 3 > 2 ? '#809358' : '#537238'])
}
fence(court(1.647, -2.351), court(0.684, -0.917))
fence(court(0.684, -0.917), court(0.684, -0.193))
for (const [a, b] of [
  [-2.309, 11.036],
  [15.114, 25.047],
]) {
  fence(court(32.271, a), court(32.271, b))
  edges.push({
    kind: 'privet',
    height: 0.846,
    depth: 0.713,
    line: [court(31.718, a + 0.102), court(31.718, b - 0.161)],
    tint: '#637244',
  })
}
bed(33.063, 34.976, 1.12, 15.807, 'asphalt:#837f78')
bed(33.063, 34.976, -3.676, 1.082, 'grass:#7c914c')
cars.push(parked(court(34.018, 6.998), court(34.018, 3), 0, 0.921))
cars.push(parked(court(34.041, 12.367), court(34.041, 8), 2, 0.951))

// Leave a clear turning head. The small parking dividers, wall
// returns and two darker cars follow the oblique rear photograph.
bed(-0.171, 19.46, 8.923, 25.319, 'asphalt:#a49f94')
bed(6.236, 19.293, 25.353, 27.233, 'asphalt:#a49f94')
for (const x of [1.93, 4.47, 7.01, 9.55, 12.09, 14.63, 17.17]) {
  bed(x - 0.041, x + 0.041, 9.117, 13.967, 'matte:#e1ded1', -0.014)
}
for (const x of [7.393, 12.522, 17.66]) {
  bed(x - 0.047, x + 0.047, 20.304, 25.184, 'matte:#e2d9c3', -0.015)
}
bed(10.032, 11.153, 14.491, 15.065, 'metal:#877967', -0.019)

// Planted strip below the court windows in the aerial view at 245.
// Both doors, the turning head and the two covered bays stay clear.
bed(18.297, 19.418, 9.026, 15.663, soil, -0.018)
for (let i = 0; i < 9; i++)
  shrubs.push([
    ...court(18.781 + 0.165 * (i % 2), 9.437 + i * 0.721),
    0.768 + 0.074 * (i % 3),
    i % 2 ? '#739340' : '#617e39',
  ])
bed(7.583, 11.825, 8.996, 9.633, soil, -0.018)
for (let i = 0; i < 6; i++)
  shrubs.push([...court(7.957 + 0.683 * i, 9.305), 0.617 + 0.071 * (i % 2), '#698040'])
cars.push(parked(court(13.308, 11.646), court(13.308, 15), 1, 0.932))
cars.push(parked(court(16.042, 11.627), court(16.042, 15), 6, 0.916))
cars.push(parked(court(8.616, 22.581), court(8.616, 18), 4, 0.938))
cars.push(parked(court(16.084, 22.581), court(16.084, 18), 6, 0.904))
const inside = frameAt([-908, 4224.4], Math.atan2(14.2, -8))
export const undercroft = parked(inside(2.899, -2.267), inside(2.899, 1.836), 2, 0.915)
export const storeRing: Quad = [
  court(19.115, 32.327),
  court(19.115, 25.781),
  court(24.297, 25.781),
  court(24.297, 32.327),
]

// The triangular park at w1165487904 has a short metal rail along
// the court side, a return and small pale fittings on the lawn.
fence(court(-1.088, 13.834), court(-1.439, 8.248))
fence(court(-1.486, 5.801), court(-1.576, 4.112))
fence(court(-1.6, 4.108), court(-5.795, 8.117))
export const picnic = court(-3.468, 10.379)
export const parkedYard: Yard = { paving, shrubs, cars, edges }
