import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// D10 B262, the turn between the blue and red entrances. The two upper
// floors of No. 41 span the service road. Leave a straight run between
// w876585836 and w223175765, including the skew in w876585837.
// https://www.openstreetmap.org/way/876585837
// https://www.rightmove.co.uk/house-prices/details/ccd9d47a-6e72-4f38-a5a0-353439e5bc8a
export const blueYaw = Math.atan2(9.7, -8.2)
export const redYaw = Math.atan2(4, -6.1)
export const blue = frameAt([2189.4, -1934.7], blueYaw)
export const red = frameAt([2181, -1944.2], redYaw)
export const head = 2.551
export const span: Vec2[] = [red(1.132, 0), red(4.393, 0), red(5.413, -5.239), red(2.153, -5.232)]
export const shortWall: Vec2[] = [[2176.8, -1940.7], [2181, -1944.2], span[0], span[3]]
export const longWall: Vec2[] = [
  [2167.9, -1947.7],
  [2167.3, -1946.9],
  span[2],
  span[1],
  [2174.9, -1948.2],
  [2176.3, -1950.5],
  [2171.2, -1953.4],
  [2172.7, -1955.8],
  [2166.2, -1960],
  [2161.1, -1952.1],
]
export const fallowfieldCourtWalls = {
  w135975531: {
    corners: 10,
    ring: shortWall.flat(),
    parts: [longWall.flat()],
    above: [[head, 8.117, span.flat()]] as [number, number, number[]][],
  },
}

// Paved courts and two low timber rails outside No. 39. Keep a gap
// for the entrance between the rails and the drive past the end wall.
// https://www.rightmove.co.uk/house-prices/details/9190ea37-071f-4e4b-8cf3-fa80b5cae1fe
export const rails = [
  [blue(-0.082, 2.419), blue(4.982, 2.397)],
  [blue(7.633, 3.234), blue(11.948, 3.659)],
]
export const posts = [blue(0.719, 1.249), blue(2.962, 1.249)]
const planting = [blue(12.494, 2.222), red(8.77, 5.433)]
export const paving: Yard = {
  paving: [
    {
      ring: [blue(-3.266, -5.399), blue(-3.266, 3.268), blue(-0.008, 3.786), blue(-0.008, -5.399)],
      finish: 'herringbone:#927d67',
    },
    {
      ring: [blue(-0.018, -0.012), blue(-0.018, 3.781), blue(12.696, 6.027), blue(12.696, -0.317)],
      finish: 'flags:#a69f91',
    },
    {
      ring: [blue(-0.012, 0.019), blue(-0.012, 2.467), blue(5.039, 2.467), blue(5.039, 0.019)],
      finish: 'looseGravel:#998873',
      y: -0.006,
    },
    {
      ring: [blue(7.321, 0.045), blue(7.34, 3.299), blue(12.323, 3.775), blue(12.312, 0.046)],
      finish: 'herringbone:#91806b',
      y: -0.006,
    },
    {
      ring: [red(0, -0.039), blue(12.696, 6.027), red(7.295, 10.97), red(7.295, -0.039)],
      finish: 'asphalt:#96928c',
    },
    {
      ring: [red(7.275, 2.06), red(7.275, 10.961), red(13.26, 13.981), red(13.26, 2.066)],
      finish: 'herringbone:#a18f7a',
    },
    {
      ring: [red(13.208, 4.989), red(13.21, 13.997), red(21.001, 14.927), red(21.004, 4.99)],
      finish: 'flags:#aaa18d',
    },
    {
      ring: [red(10.729, 2.189), red(10.729, 11.614), red(12.655, 11.635), red(12.655, 2.182)],
      finish: 'flags:#aea698',
      y: -0.007,
    },
    ...planting.map((p) => ({ ring: plot(p, redYaw, 0.953, 1.012), finish: 'looseGravel:#806b57', y: -0.001 })),
  ],
  cars: [{ at: blue(-1.655, -0.141), yaw: blueYaw + 0.018, paint: 0, scale: 0.947 }],
  shrubs: [
    [...blue(3.523, 1.233), 0.382, '#81903f'],
    [...blue(4.307, 1.379), 0.587, '#798044'],
  ],
}
const apron = guards(paving)
export default {
  bounds: [2165, -1969, 2195, -1928],
  homes: ['w135975530', 'w135975531'],
  trees: [
    [...planting[0], 6.179, 4.327, 'Acer'],
    [...planting[1], 6.538, 4.917, 'Acer'],
  ],
  walls: rails.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.082, 0.553]),
  solids: [
    ...apron.solids,
    ...bushes(paving),
    ...posts.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'balcony-' + i,
      plot(p, blueYaw, 0.117, 0.117),
      2.641,
    ]),
  ],
} satisfies PlacePlan
