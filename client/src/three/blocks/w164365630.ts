import type { Kit } from '../kit'
import { gabledRange, rainpipe } from './madingleyWest'
import type { BuildingDetail } from './types'

// North and east elevations, 25 February 2008. The office name runs along
// the narrow fascia. The current occupier and the hidden bays are uncertain.
// https://commons.wikimedia.org/wiki/File:Transport_House,_Madingley_Road_-_geograph.org.uk_-_703838.jpg
const brick = 'brick:#bc775e',
  slate = 'slate:#747b8a',
  frame = 'matte:#e1e0d8',
  fascia = 'metal:#90999f'
const eaves = 6.5,
  rise = 2.4

function light(k: Kit, x: number, y: number, w: number, h: number, panes: number, glass: string) {
  k.box(x, y, 0.018, w + 0.15, h + 0.13, 0.06, '#594842')
  k.box(x, y, 0.059, w, h, 0.06, frame)
  k.box(x, y, 0.088, w - 0.138, h - 0.14, 0.03, glass)
  for (let i = 1; i < panes; i++) k.box(x, y + h * (i / panes - 0.5), 0.115, w - 0.105, 0.054, 0.052, frame)
  k.box(x, y - h / 2 - 0.03, 0.102, w + 0.165, 0.092, 0.223, 'stone:#d9d1c5', 0.085)
}

function lobby(k: Kit) {
  k.box(0, 0.013, 0.095, 2.69, 0.174, 0.29, 'stone:#a6a195')
  k.box(0, 1.39, 0.028, 2.52, 2.62, 0.084, '#4b4142')
  for (const s of [-1, 1]) {
    k.box(0.555 * s, 1.38, 0.081, 1.094, 2.49, 0.083, frame)
    k.box(0.555 * s, 1.55, 0.131, 0.944, 1.98, 0.034, 'glass:#364453')
    k.box(0.555 * s, 0.954, 0.151, 1.014, 0.104, 0.044, frame)
    k.box(0.139 * s, 1.232, 0.197, 0.048, 0.427, 0.077, 'metal:#bbc4c7')
    k.box(1.2 * s, 1.363, 0.131, 0.137, 2.588, 0.19, frame)
  }
  k.box(0, 2.821, 0.251, 2.815, 0.383, 0.67, fascia)
  k.box(0, 3.053, 0.266, 2.958, 0.081, 0.724, 'metal:#84898a')
  k.box(0, 2.82, 0.592, 2.36, 0.21, 0.03, '#d8dad6')
}

export default {
  id: 'w164365630',
  name: 'Transport House',
  view: [-2032.15, -1037.3, -2034.25, -1021.15, 3.25],
  eaves,
  roofRise: rise,
  wall: brick,
  roof: slate,
  mass(k, site) {
    const [a, b, c, d] = site.points
    gabledRange(k, [b, c, d, a], eaves, rise, brick, slate, (edge, w) => {
      k.box(0, 0.049, 0.012, w, 0.325, 0.074, 'brick:#845746')
      k.box(0, 2.998, 0.027, w, 0.128, 0.089, 'brick:#d79b76')
      if (edge === 0) {
        // Three lights high between deep white uprights. Retain the long
        // shadow line of the lintel behind the name and the rafter ends.
        k.box(0, 3.147, 0.112, w - 1.11, 0.293, 0.268, fascia)
        k.sign(-4.75, 3.153, 0.254, 4.54, 0.261, 'TRANSPORT HOUSE', 'transparent', '#fff9e8', 0, {
          tracking: 0.07,
          height: 0.73,
        })
        const bay = (w - 1.51) / 6
        for (let i = 0; i < 6; i++) {
          const x = (i - 2.5) * bay
          light(k, x, 4.845, bay - 0.192, 2.924, 3, ['glass:#798c9d', 'glass:#526979', 'glass:#688095'][i % 3])
          if (i) k.box(x - bay / 2, 4.84, 0.111, 0.219, 3.064, 0.205, frame)
        }
        for (let i = -8; i <= 8; i++) k.box(i * 0.952, 6.315, 0.236, 0.108, 0.174, 0.645, 'matte:#60473b', 0.42)
        for (const side of [-1, 1]) {
          for (const x of [2.87, 4.604, 6.338])
            light(k, side * x, 1.824, 1.204, 1.809, 1, x === 4.604 ? 'glass:#495765' : 'glass:#344859')
          rainpipe(k, side * (w / 2 - 0.224), -0.098, 6.404)
        }
        lobby(k)
      } else if (edge === 3) {
        // The east gable has a single tall, offset strip.
        light(k, -0.97, 3.378, 2.32, 4.79, 4, 'glass:#81919c')
        k.box(-0.97, 3.378, 0.121, 0.068, 4.734, 0.047, frame)
      } else if (edge === 1) {
        light(k, 1.589, 3.905, 1.55, 3.702, 3, 'glass:#536572')
        light(k, -1.72, 1.906, 1.45, 1.414, 1, 'glass:#445158')
      } else {
        for (const x of [-5.78, -2.06, 1.41, 5.56]) {
          light(k, x, 4.85, 2.04, 2.07, 2, x < 0 ? 'glass:#617585' : 'glass:#546472')
          if (x !== 1.41) light(k, x, 1.79, 1.689, 1.58, 1, 'glass:#415662')
        }
        k.box(1.41, 1.08, 0.061, 1.29, 2.24, 0.14, frame)
        k.box(1.41, 1.11, 0.151, 1.124, 2.099, 0.063, 'enamel:#5d6969')
        k.box(1.41, 1.514, 0.192, 0.89, 0.97, 0.033, 'glass:#425461')
        k.box(1.828, 0.97, 0.204, 0.148, 0.048, 0.067, 'metal:#abb3b6')
        rainpipe(k, -7.556, -0.054, 6.376)
      }
    })
    return true
  },
} satisfies BuildingDetail
