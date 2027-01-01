import type { Vec2 } from '../../../../geo'
import { ruler, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The western wall at ground level. Offsets point towards the field.
// Set out the steps, raised terrace, fences and trees from this same line.
export const west = ruler([
  [-1579.4, 171.7],
  [-1580.7, 178.4],
])
const { at } = west
export const fenceHeight = 1.569
export const field: Vec2[] = [at(-2.065, 15.272), at(24.271, 15.272)]
export const boundary: Vec2[] = [at(17.419, -6.264), at(17.234, -24.519)]
const steps: Corners = [at(0.021, 0.006), at(6.87, 0.006), at(6.87, 5.814), at(0.021, 5.814)]
const trough: Corners = [at(6.87, -1.102), at(8.475, -1.102), at(8.475, 4.139), at(6.87, 4.139)]

// The site plan places a row of pines inside the fence. Match the gaps
// seen from w27102436 in March 2019. The four middle trees also fit the 12–14 m
// canopy in the December 2019 EA first returns. Trunks, widths and end
// trees are estimates.
// https://www.cambridge2000.com/cambridge2000/html/2019/P31116076m.html
// https://cdcstudio.co.uk/projects/y-house/
export const pines = [
  [-0.386, 13.467, 11.27, 5.395],
  [2.529, 13.274, 13.07, 5.635],
  [5.439, 13.986, 13.45, 5.569],
  [6.823, 13.511, 12.93, 5.353],
  [10.351, 14.071, 13.32, 5.693],
  [15.932, 14.212, 12.8, 5.462],
]

export default {
  bounds: [-1600, 166, -1558, 194],
  homes: ['w1050828643'],
  walls: [
    ['pale', field, 0.083, fenceHeight],
    ['garden', boundary, 0.198, 1.736],
  ],
  solids: [
    ['steps', steps, 0.608],
    ['water', trough, 0.685],
  ],
  trees: [
    ...pines.map(([u, d, h, w]): [number, number, number, number, string] => [...at(u, d), h, w, 'Pinus']),
    // Young tree on the lawn in front of the deck in the terrace photo.
    [...at(3.741, 6.602), 2.92, 1.241],
  ],
} satisfies PlacePlan
