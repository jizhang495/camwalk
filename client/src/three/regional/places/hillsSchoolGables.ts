import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { arch } from '../adamsRoadParts'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import type { Place } from '../placePainters'
import { boardFence, hedge, pave, pitched } from '../placeParts'
import {
  bays,
  boundary,
  depth,
  divide,
  fence,
  line,
  north,
  posts,
  screen,
  south,
  southYaw,
} from './plans/hillsSchoolGables'

// Four gables photographed from the entrance to 240 Hills Road.
// The index dates its sale, not the exposure. The northern entrance
// and both gardens are only partly visible or out of frame.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
const brick = ['brick:#96503e', 'brick:#874636']
const slate = 'slate:#635755'
const trim = '#eeeae1'
const stone = 'stone:#dfd6c8'
const eaves = 6.657
const crest = 9.215

function entrance(k: Kit, x: number, red: string) {
  const spring = 2.357
  arch(k, x - 0.724, x + 0.724, spring, 3.349, 0.101, 0.244, red)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.796, 1.082, 0.116, 0.146, 2.554, 0.248, stone)
    k.box(x + s * 0.798, spring, 0.15, 0.245, 0.129, 0.304, trim)
    k.box(x + s * 0.798, 0.214, 0.141, 0.206, 0.412, 0.284, stone)
  }
  // Fanlight behind a stone ring and keystone.
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12,
      t = (a + b) / 2
    k.tri(
      [x, spring, 0.027],
      [x + 0.708 * Math.cos(a), spring + 0.708 * Math.sin(a), 0.027],
      [x + 0.708 * Math.cos(b), spring + 0.708 * Math.sin(b), 0.027],
      'glass:#3c494c'
    )
    k.box(x + 0.783 * Math.cos(t), spring + 0.783 * Math.sin(t), 0.253, 0.139, 0.223, 0.089, stone, 0, 0, t)
  }
  for (const a of [Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4])
    k.box(x + 0.346 * Math.cos(a), spring + 0.346 * Math.sin(a), 0.051, 0.696, 0.033, 0.045, trim, 0, 0, a)
  k.box(x, 3.143, 0.314, 0.147, 0.286, 0.127, stone)
  k.box(x, spring, 0.127, 1.46, 0.069, 0.25, trim)
}

function gable(k: Kit, x: number, d: number, red: string) {
  k.box(x, 3.129, (depth - 0.067) / 2, d * 2, eaves + 0.399, depth + 0.067, red)
  k.at(x, 0, depth - 0.068, 0, () => bay(k, 0, 2.981, 0.637, 3.119, red, 3))
  k.box(x, 3.263, depth + 0.056, 3.252, 0.167, 0.302, stone)
  casement(k, x, 4.027, 2.347, 1.917, depth + 0.008, 2, 'plain', trim)
  k.box(x, 5.181, depth + 0.084, 2.29, 0.059, 0.071, trim)
  k.box(x, 3.976, depth + 0.061, 2.567, 0.112, 0.231, stone)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.592, 6.034, depth + 0.052, 1.237, 0.146, 0.173, stone)
    k.box(x + s * 1.246, 5.998, depth + 0.069, 0.124, 0.202, 0.189, stone)
    k.box(x + s * (d - 0.086), eaves - 0.111, depth + 0.041, 0.232, 0.198, 0.214, stone)
  }
  k.box(x, 6.009, depth + 0.078, 0.173, 0.223, 0.183, stone)
  k.at(x, 0, depth - 2.115, Math.PI / 2, () =>
    pitched(k, {
      w: 2.115,
      d,
      eaves,
      ridge: 8.359,
      wall: red,
      trim,
      over: 0.171,
      verge: 0.116,
      hips: [0, 1.042],
      finish: coat(slate).tint,
    })
  )
  k.box(x, 8.384, depth + 0.084, 0.098, 0.411, 0.127, trim)
}

// The survey gives a common ridge and two rear wings. Both halves
// use the midpoint of the party edge so the ridge remains continuous.
function pair(k: Kit, b: Feature, i: number) {
  const red = brick[i],
    left = i === 0
  const { wall, roof, point, ridge } = luardRoad(k, b, {
    eaves,
    roofRise: crest - eaves,
    wall: red,
    roof: slate,
  })
  const [a, c, d] = bays[i],
    door = (a + c) / 2
  wall(3, 4, {
    door: [door, 0.088, left ? '#293844' : '#30443c'],
    windows: [[door, 3.985, 1.071, 1.812, 1, 'sash']],
    more: (w) => {
      entrance(k, door, red)
      gable(k, a, d, red)
      gable(k, c, d, red)
      k.box(door, 5.91, 0.061, 1.247, 0.149, 0.152, stone)
      k.cyl(left ? 0.119 : w - 0.103, 3.272, 0.137, 0.051, 0.051, 6.793, 'metal:#685548', 7)
      chimney(k, left ? 0.428 : w - 0.439, -4.772, 7.748, 10.639, red)
      if (left) chimney(k, w - 0.386, -5.127, 8.826, 11.021, red)
    },
  })
  const end = { gable: crest, finish: 'render:#d8d3c5', trim }
  if (left) {
    wall(2, 3, end)
    wall(4, 5, { gable: crest })
  } else wall(4, 5, end)
  wall(5, 6, {
    windows: [
      [0.863, 1.214, 1.037, 1.19, 2],
      [0.863, 4.042, 1.063, 1.465, 2],
    ],
  })
  wall(6, 7, {
    pipe: 0.221,
    windows: [
      [2.137, 1.382, 1.344, 1.203, 2],
      [2.137, 4.32, 1.345, 1.224, 2],
    ],
  })
  const rear = wall(7, 0, {
    gable: crest,
    windows: [
      [1.651, 0.853, 2.216, 1.817, 3],
      [4.889, 0.862, 2.006, 1.793, 3],
      [1.651, 4.143, 1.826, 1.663, 2],
      [4.889, 4.143, 1.852, 1.663, 2],
      [3.266, 6.961, 0.861, 1.054, 1],
    ],
  })
  wall(0, 1, {
    pipe: 0.185,
    windows: [
      [2.023, 0.912, 1.973, 1.735, 2],
      [2.023, 4.103, 1.953, 1.651, 2],
    ],
  })
  wall(1, 2, { windows: [[0.831, 4.277, 0.92, 1.293, 2]] })
  const leftEnd = point(2.5, crest),
    rightEnd = point(4.5, crest)
  const apex: [number, number, number] = [(leftEnd[0] + rightEnd[0]) / 2, crest, (leftEnd[2] + rightEnd[2]) / 2]
  roof(3, 4, rightEnd, leftEnd)
  roof(leftEnd, rightEnd, 5, 6, 1, 2)
  roof(6, 7, rear, apex)
  roof(0, 1, apex, rear)
  ridge(leftEnd, rightEnd)
  ridge(rear, apex)
}

function* grounds(k: Kit) {
  pave(
    k,
    [
      south(-3.515, -4.826),
      south(0.025, -4.831),
      south(0.037, 0.011),
      south(12.724, 0.018),
      south(12.739, 10.541),
      south(0.571, 10.36),
      south(0.046, 13.557),
      south(-3.489, 13.409),
    ],
    -0.023,
    'looseGravel:#b49a83'
  )
  for (const x of posts) {
    const [u, v] = south(x, line)
    k.at(u, k.ground(u, v), v, southYaw, () => {
      k.box(0, 0.582, 0, 0.226, 1.547, 0.226, trim)
      k.box(0, 1.334, 0, 0.268, 0.091, 0.268, trim)
      k.cyl(0, 1.443, 0, 0.016, 0.17, 0.139, '#433e37', 4)
    })
  }
  boardFence(k, fence, 1.181, '#505131')
  hedge(k, screen, 2.244, 1.174, '#455422')
  yield
  hedge(k, boundary, 1.892, 0.716, '#486135')
  hedge(k, divide, 0.873, 0.789, '#68794b')
  pave(
    k,
    [
      north(0.161, 0.021),
      north(10.76, 0.035),
      north(10.813, 5.682),
      north(8.465, 5.437),
      north(7.63, 5.992),
      north(7.456, 7.712),
      north(8.121, 9.212),
      north(8.635, 14.279),
      north(5.68, 14.239),
      north(4.872, 7.181),
      north(0.168, 6.635),
    ],
    -0.023,
    'looseGravel:#b5987c'
  )
}

export default {
  homes: {
    w178351602: (k, b) => pair(k, b, 0),
    w178351600: (k, b) => pair(k, b, 1),
  },
  paint: grounds,
} satisfies Place
