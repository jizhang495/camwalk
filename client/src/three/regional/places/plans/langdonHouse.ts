import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, type Yard } from '../../yardPlan'

// Inner court of Langdon House, 20 Union Lane. +X runs towards the
// right wing and +Z out to the short paved approach w4008119.
export const origin: Vec2 = [1402.1, -1630.7]
export const yaw = Math.atan2(23.8, 17.4)
const at = frameAt(origin, yaw)
export const bench = at(18.437, 2.756)
export const yews = [at(20.685, 1.074), at(25.484, 0.918), at(16.077, 1.193)]
export const pot = at(18.838, 1.137)
export const kerb = at(28.071, 4.302)
export const sign = at(25.669, 1.721)

// The October 2023 entrance photograph fixes the bench and shingle
// beds. Athena's later view shows the parked cars and blossoming tree.
// Keep the shared road surface and its full walking width clear.
// https://www.carehomeprofessional.com/double-care-home-acquisition-for-athena-care-home-group/
// https://lottie.org/care-home/england/1-16124582904/langdon-house/
const apron = (x: number, z: number, w: number, d: number, finish: string) => ({
  ring: plot(at(x, z), yaw, w, d),
  y: -0.018,
  finish,
})

export const beds = [plot(at(18.045, 0.805), yaw, 6.652, 1.694), plot(at(27.251, 2.13), yaw, 4.55, 4.344)]

export const grounds: Yard = {
  paving: [
    apron(23.1735, 0.805, 3.605, 1.694, 'flags:#d8c9ad'),
    apron(23.1735, 2.977, 3.605, 2.65, 'flags:#c4bca7'),
    apron(18.045, 2.977, 6.652, 2.65, 'asphalt:#8b8780'),
    apron(21.395, 7.498, 13.352, 6.392, 'herringbone:#af9688'),
    apron(24.578, 12.592, 6.986, 3.796, 'herringbone:#af9688'),
  ],
  shrubs: [
    [...at(28.128, 1.935), 1.828, '#85935e'],
    [...at(28.632, 8.779), 1.271, '#708249'],
    [...at(28.663, 12.589), 1.184, '#486f38'],
    [...at(26.182, 2.241), 0.474, '#6a8034'],
    [...at(26.841, 2.438), 0.537, '#5f7c31'],
    [...at(27.316, 2.676), 0.435, '#687c31'],
  ],
  cars: [
    parked(at(18.584, 9.553), at(19.584, 9.553), 2, 0.94),
    parked(at(18.488, 6.668), at(19.488, 6.668), 6, 0.91),
  ],
}

export default {
  bounds: [1410, -1655, 1431, -1636],
  solids: [
    ...guards(grounds).solids,
    ...bushes(grounds),
    ['bench', plot(bench, yaw, 1.876, 0.578), 0.917],
    ['sign', plot(sign, yaw, 0.805, 0.128), 1.944],
    ...yews.map((centre, i): NonNullable<PlacePlan['solids']>[number] => [
      'yew-' + i,
      plot(centre, yaw, 1.067, 1.015),
      2.944,
    ]),
  ],
  trees: [[...at(20.581, 14.337), 5.216, 4.391, 'Prunus']],
} satisfies PlacePlan
