import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, merge, parked, plot, post, type Yard } from '../../yardPlan'

// Chambers Drive changes character where the parking court steps off
// Topper Street. Leave the footways between the two corners open.
const stairYaw = Math.atan2(-7.4, 18.6)
const flats = frameAt([376.8, -3412], stairYaw)
const side = frameAt([381.1, -3423], Math.atan2(-11, -4.3))
export const lampYaw = Math.atan2(3.9, -10.1)
const garages = frameAt([407.9, -3406.5], lampYaw)
// The two slots in the 6 May 2021 image of no. 7 have solid block
// walls at the rear. Both share one edge on the map.
export const height = 2.297
export const depth = 5.316
const seven = frameAt([418, -3402.6], lampYaw)
function bay(l: number, r: number) {
  return { l, r, ring: [seven(l, 0), seven(l, -depth), seven(r, -depth), seven(r, 0)] }
}
export const leftBay = bay(0.738, 2.794),
  rightBay = bay(8.027, 10.317)
export const chambersRecesses = {
  w869928263: {
    corners: 4,
    cuts: [[1, 2, ...leftBay.ring.flat(), ...rightBay.ring.flat()]],
    above: [leftBay, rightBay].map(({ ring }): [number, number, number[]] => [height, 7.64, ring.flat()]),
  },
}

const courtSide = frameAt([427.5, -3398.5], Math.atan2(3.2, -8))
const forecourt = frameAt([455.1, -3392.8], Math.atan2(3.8, -9.9))
const longRun = frameAt([421.1, -3410.8], Math.atan2(2.5, 26.8))
const red = frameAt([460, -3408.2], Math.atan2(-10.8, 4.3))
const south = frameAt([468.6, -3375.8], Math.atan2(-3.3, 8.3))
const lane = frameAt([481.1, -3371.9], Math.atan2(2.1, 5.4))
const birch = frameAt([495.9, -3414.8], Math.atan2(8.4, -0.7))

function patch(at: Frame, l: number, r: number, out: number, finish = 'herringbone:#ad9583', start = 0) {
  return { ring: [at(l, start), at(r, start), at(r, out), at(l, out)], finish, y: -0.019 }
}

export const lamp = garages(10.873, 1.189)
const west: Yard = {
  paving: [
    patch(flats, -0.412, 20.057, 3.325, 'flags:#b9a78d', 2.074),
    patch(flats, 6.688, 8.491, 2.147, 'flags:#c2af95'),
    patch(side, 0.029, 12.973, 3.832, 'asphalt:#aa7b6e', 1.441),
    patch(garages, -11.226, 11.546, 4.866),
    ...[leftBay, rightBay].map(({ ring }) => ({ ring, finish: 'herringbone:#877369', y: -0.018 })),
  ],
  bins: [
    [...seven(9.943, -2.615), lampYaw, '#3e513b'],
    [...seven(9.944, -1.784), lampYaw, '#3f4244'],
  ],
  edges: [
    {
      kind: 'leaves',
      line: [side(1.024, 1.076), side(6.697, 1.315), side(10.968, 1.128)],
      height: 1.009,
      depth: 0.941,
      tint: '#899448',
    },
    {
      kind: 'leaves',
      line: [flats(2.326, 5.993), flats(8.949, 6.238), flats(14.796, 6.226)],
      height: 1.761,
      depth: 1.166,
      tint: '#778336',
    },
    {
      kind: 'hedge',
      line: [flats(9.618, 1.072), flats(18.932, 1.102)],
      height: 0.965,
      depth: 0.747,
      tint: '#678144',
    },
    {
      kind: 'leaves',
      line: [garages(11.534, 0.686), garages(13.479, 0.576)],
      height: 1.141,
      depth: 0.796,
      tint: '#66753b',
    },
  ],
  shrubs: [
    [...flats(12.661, 1.52), 0.776, '#687d43'],
    [...flats(13.364, 1.629), 0.811, '#87774a'],
    [...flats(14.003, 1.634), 0.69, '#536d3d'],
    [...flats(19.469, 1.217), 0.756, '#55783d'],
  ],
}

const middle: Yard = {
  paving: [
    patch(courtSide, -5.376, 10.507, 4.862),
    patch(forecourt, -0.241, 22.378, 8.923),
    patch(longRun, -0.057, 27.27, 5.361),
    patch(red, -10.387, -0.308, 5.124),
    patch(red, -0.301, 11.894, 2.655),
    patch(red, 11.779, 17.226, 3.246, 'herringbone:#9d8576', -6.333),
    patch(south, 3.806, 5.072, 3.07, 'flags:#c4aa8a'),
    patch(south, 0.016, 8.774, 3.459, 'flags:#c6b28f', 2.282),
  ],
  cars: [parked(red(13.686, -2.825), red(13.686, 1.906), 2, 0.974)],
  shrubs: [
    [...red(2.795, 3.106), 0.839, '#4b5d31'],
    [...red(3.602, 3.043), 0.758, '#798447'],
    [...red(4.328, 2.975), 0.896, '#4d692e'],
    [...red(5.197, 2.866), 0.867, '#758147'],
    [...red(8.364, 2.543), 0.732, '#46654b'],
    [...red(9.099, 2.497), 0.684, '#88814c'],
    [...south(0.428, 0.781), 0.869, '#b0a638'],
    [...south(1.365, 0.771), 0.782, '#778b47'],
    [...south(2.334, 0.705), 0.875, '#849132'],
    [...south(3.237, 0.757), 0.822, '#596e32'],
    [...south(5.715, 0.724), 0.788, '#889342'],
    [...south(6.307, 0.704), 0.697, '#af9628'],
    [...south(7.351, 0.747), 0.885, '#728347'],
    [...south(8.003, 0.739), 0.791, '#628244'],
  ],
  edges: [
    {
      kind: 'wall',
      line: [courtSide(8.757, -0.118), courtSide(10.251, -0.116)],
      height: 1.547,
      tint: 'gault:#cfaf79',
    },
    {
      kind: 'leaves',
      line: [south(-0.198, 0.503), south(0.37, 0.539)],
      depth: 0.702,
      height: 2.816,
      tint: '#b8a135',
      sprays: 7.4,
    },
    {
      kind: 'leaves',
      line: [
        south(2.202, 5.341),
        south(8.254, 5.656),
        [476.17, -3366.5],
        lane(1.663, 3.135),
        lane(6.872, 3.353),
        lane(11.728, 3.181),
        lane(16.133, 3.014),
      ],
      depth: 1.186,
      height: 1.851,
      tint: '#65823d',
      sprays: 5.4,
    },
    {
      kind: 'board',
      line: [south(0.032, 0.108), south(-0.62, -1.209), south(-0.673, -4.726)],
      depth: 0.108,
      height: 1.687,
      tint: '#4c443c',
    },
  ],
}

const court: Yard = {
  paving: [
    patch(birch, -5.206, 4.428, 7.061, 'herringbone:#a99885', 1.953),
    patch(birch, 0.011, 8.448, 1.964, 'herringbone:#b3a68f'),
    patch(birch, 6.303, 14.116, 6.806, 'herringbone:#a89783'),
  ],
  edges: [
    {
      kind: 'board',
      line: [birch(8.422, 0.012), birch(9.524, 0.019)],
      height: 1.806,
      depth: 0.106,
      tint: '#68584c',
    },
    {
      kind: 'wall',
      line: [birch(9.49, 0.02), birch(13.931, 0.033), birch(13.922, -10.236)],
      height: 1.984,
      depth: 0.264,
      tint: 'gault:#d1af78',
      coping: 'brick:#aa7356',
    },
  ],
  shrubs: [
    [...birch(5.598, 2.364), 0.536, '#a29248'],
    [...birch(5.471, 3.128), 0.714, '#7f8436'],
    [...birch(5.374, 3.653), 0.519, '#778232'],
    [...birch(-4.723, 2.724), 0.578, '#77753e'],
  ],
}
export const garden = merge(west, middle, court)
const { walls, solids } = guards(garden)
solids.push(['lamp', post(lamp, 0.139), 4.573])
solids.push(['stair', plot(flats(7.536, 0.377), stairYaw, 3.211, 0.754), 10.017])
for (const s of [-1, 1])
  solids.push(['pier' + s, plot(flats(7.536 + s * 1.123, 1.682), stairYaw, 0.423, 0.429), 2.583])

export default {
  homes: [
    'w869928261',
    'w869928262',
    'w869928263',
    'w206182696',
    'w869928253',
    'w206182707',
    'w206882121',
    'w206182698',
    'w206182702',
    'w206882120',
    'w206882122',
    'w869928251',
    'w869928252',
    'w869928236',
    'w869928233',
    'w869928234',
    'w869928235',
    'w869928237',
    'w869928238',
    'w869928232',
    'w869928231',
    'w869928224',
    'w869928225',
    'w869928226',
    'w869928227',
    'w869928228',
    'w869928229',
    'w869928230',
  ],
  bounds: [372, -3430, 504, -3364],
  trees: [
    [374.204, -3415.324, 6.524, 4.239],
    [374.103, -3405.988, 5.963, 3.647],
    [382.607, -3403.103, 4.772, 3.844],
    [388.965, -3399.954, 5.959, 4.324],
    [396.922, -3397.179, 3.911, 2.434],
    [448.237, -3405.256, 4.677, 3.617],
    [...birch(5.482, 5.986), 6.986, 4.272, 'Betula'],
  ],
  walls,
  solids,
} satisfies PlacePlan
