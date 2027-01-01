import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Quad, type Yard } from '../../yardPlan'

// D10 B291. Looking in from Green End Road, the four supports line up
// across the café only. Keep the corner of the cycle track clear.
// https://www.geograph.org.uk/photo/7815959
export const yaw = Math.atan2(2.6, -5.8)
export const face = frameAt([1950.4, -1813.1], yaw)
export const posts = [-3.687, -0.392, 3.373, 7.082]
export const bins: [number, number, string][] = [
  [-1.129, 1.013, '#216197'],
  [17.978, -3.914, '#38393b'],
  [19.295, -3.937, '#262830'],
]
export const boards: [number, number, number][] = [
  [8.846, 0.799, 0.083],
  [10.271, 0.537, -0.491],
  [13.992, -1.073, 0.324],
]

export const terrace: Yard = {
  paving: [
    {
      // Take the asphalt under the cycle path to the pavement backs.
      // The higher cycleway and kerb strips retain their own surfaces.
      ring: [
        face(-4.423, -1.098),
        face(-4.431, 7.383),
        face(5.823, 11.649),
        face(11.908, 15.579),
        face(19.281, 5.896),
        face(25.965, -1.834),
        face(25.594, -3.981),
        face(21.793, -4.658),
        face(11.472, -4.673),
        face(7.797, -1.088),
      ],
      finish: 'asphalt:#836d62',
      y: -0.024,
    },
  ],
  edges: [
    { kind: 'palings', line: [face(-3.867, -3.228), face(-3.867, 3.527)], height: 3.159, tint: '#9a7861' },
    { kind: 'palings', line: [face(13.608, -4.344), face(21.951, -4.817)], height: 1.518, tint: '#825f4b' },
  ],
  bins: [
    [...face(20.391, -4.172), yaw, '#253a5b'],
    [...face(21.07, -4.184), yaw + 0.057, '#292a2b'],
    [...face(21.754, -4.253), yaw - 0.023, '#2d455e'],
  ],
}
const guard = guards(terrace)
type Solid = [string, Quad, number]

export default {
  bounds: [1925, -1833, 1958, -1808],
  walls: [...guard.walls, ['alcove', [face(-3.827, -0.113), face(0, -0.113)], 0.143, 3.606]],
  solids: [
    ...guard.solids,
    ...posts.map((x, i): Solid => ['post-' + i, plot(face(x, 3.3), yaw, 0.148, 0.148), 2.345]),
    ...boards.map(
      ([x, z, turn], i): Solid => ['board-' + i, plot(face(x, z), yaw + turn, 0.439, 0.483), 0.931]
    ),
    ...bins.map(([x, z], i): Solid => ['trade-' + i, plot(face(x, z), yaw, 1.238, 0.915), 1.174]),
    ['table', plot(face(4.553, 1.239), yaw, 1.867, 0.756), 0.747],
  ],
} satisfies PlacePlan
