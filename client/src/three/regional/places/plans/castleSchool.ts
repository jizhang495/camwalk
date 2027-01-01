import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// Local to w166075644 edge 35. Positive z points to Courtney Way.
// Keep the full length of the service drive w4072456 and the entrance
// walk outside the green fence. Gate position follows Smb1001, 2021.
export const yard = frameAt([488.2, -1821.2], -Math.PI / 4)
export const front = [
  yard(5.48, 25.97),
  yard(14.78, 25.81),
  yard(15.41, 31.11),
  yard(6.65, 31.4),
  yard(6.93, 39.46),
  yard(24.4, 38.82),
  yard(24.75, 47.52),
  yard(21.71, 47.45),
  yard(21.99, 55.65),
  yard(19.02, 61.68),
  yard(12.7, 60),
  yard(7.18, 61.74),
  yard(5.4, 65.1),
  yard(4.34, 67),
  yard(3.32, 44),
  yard(2.38, 31.2),
  yard(1.56, 7.61),
  yard(2.72, 2.47),
  yard(4.85, 2.03),
]
export const gates = [
  [yard(6.95, 39.46), yard(7.22, 54), yard(10.1, 55.54), yard(10.4, 57.49)],
  [yard(10.4, 57.49), yard(11.16, 58.76)],
  [yard(13.74, 59.05), yard(19.98, 56.94), yard(21.93, 55.71)],
]
export const beds = [
  [yard(7.68, 40.5), yard(7.94, 52.98), yard(9.68, 53.84)],
  [yard(9.52, 43.19), yard(9.72, 51.81)],
  [yard(14.01, 58.49), yard(19.34, 56.65)],
]
export const bin = yard(9.67, 56.04)

// Follow the three segments of the classroom wing and keep the low
// mesh fence beyond the covered walk. Leave two paths through it.
export const cover: Vec2[] = [
  [80.12, 31.16],
  [76.29, 10.03],
  [76.54, -9.9],
  [78.04, -20.56],
]
export const struts: Vec2[] = []
for (const [i, n] of [8, 7, 4].entries()) {
  const [x, z] = cover[i],
    [u, v] = cover[i + 1]
  for (let j = 0; j < n; j++) struts.push([x + ((u - x) * j) / n, z + ((v - z) * j) / n])
}
struts.push(cover[3])
export const play = [
  [yard(81.2, 30.91), yard(79.87, 23.6)],
  [yard(79.54, 21.85), yard(77.36, 9.91), yard(77.55, -9.86), yard(78.79, -19.43)],
  [yard(79.19, -21.42), yard(67.65, -23.74)],
]
export const ramp = [yard(78.79, -19.43), yard(80.53, -22.17), yard(82.81, -23.07), yard(85.63, -24.37)]
type Edge = NonNullable<PlacePlan['walls']>[number]

export default {
  bounds: [443, -1819, 572, -1732],
  homes: ['w166075644'],
  walls: [
    ...gates.map((line, i): Edge => ['gate' + i, line, 0.106, 1.85]),
    ...beds.map((line, i): Edge => ['plant' + i, line, 0.78, 1.44]),
    ['ramp', ramp, 0.1, 0.81],
    ...play.map((line, i): Edge => ['play' + i, line, 0.083, 0.97]),
  ],
  solids: [
    ['bin', post(bin, 0.52), 1.06],
    ...struts.map((p, i): [string, ReturnType<typeof post>, number] => [
      'strut' + i,
      post(yard(...p), 0.145),
      3.76,
    ]),
  ],
  trees: [
    [...yard(9.29, 52.78), 4.94, 3.57],
    [...yard(13.35, 41.78), 3.41, 1.55],
    [...yard(17.12, 44.39), 3.08, 1.68],
    [...yard(4.49, 18.6), 4.67, 2.82, 'Betula'],
  ],
} satisfies PlacePlan
