import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat, type Point } from '../homeFinish'
import { atticBay, atticRoof } from '../hillsRoadAttics'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { garageDoor, hedge, pave, pitched } from '../placeParts'
import {
  bays,
  cream,
  divider,
  double,
  end,
  garage,
  laurels,
  link,
  low,
  north,
  privet,
  screen,
  south,
} from './plans/hillsSchoolEdwards'

// Hills Road, 234 and 230. The public sales leads show the fronts
// from the south. The northern halves are partly screened. The EA
// profile gives the roof outlines and stepped garden returns.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
// https://www.onthemarket.com/details/14929906/
const red = ['brick:#a34c37', 'brick:#9f4737', 'brick:#98503d', 'brick:#874334']
const pale = 'render:#e5ddca'
const sill = 'stone:#d7c5a6'
const sash = '#f1ede2'
const slate = 'slate:#5a5559'
const timber = '#553928'
const eaves = 7.112
const attic = 7.036

// Broad bay with two pairs of sashes under separate stone heads.
function brickBay(k: Kit, x: number, finish: string) {
  const d = 0.612
  k.box(x, (eaves - 0.416) / 2, (d - 0.069) / 2, 4.193, eaves + 0.416, d + 0.069, finish)
  for (const y of [0.842, 4.194]) {
    for (const s of [-1, 1]) {
      const c = x + s * 0.849
      casement(k, c, y, 1.569, 2.182, d + 0.011, 2, 'plain', sash)
      k.box(c, y + 1.205, d + 0.054, 1.541, 0.06, 0.059, sash)
      k.box(c, y + 2.282, d + 0.075, 1.714, 0.213, 0.168, sill)
      k.box(x + s * 1.663, y + 2.207, d + 0.083, 0.146, 0.297, 0.162, sill)
    }
    k.box(x, y - 0.019, d + 0.071, 3.523, 0.153, 0.214, sill)
    k.box(x, y + 1.093, d + 0.062, 0.141, 2.191, 0.139, sill)
    k.box(x, y + 2.259, d + 0.108, 0.198, 0.274, 0.165, sill)
  }
  k.box(x, eaves - 0.171, d + 0.074, 4.261, 0.155, 0.212, sill)
  k.at(x, 0, d - 2.173, Math.PI / 2, () =>
    pitched(k, {
      w: 2.173,
      d: 2.0965,
      eaves,
      ridge: 9.156,
      finish: coat(slate).tint,
      wall: finish,
      trim: timber,
      hips: [0, 0.854],
      verge: 0.127,
      over: 0.086,
    })
  )
}

// Shallow segmental hood above a dark fanlight.
function hood(k: Kit, x: number) {
  for (const s of [-1, 1]) {
    k.box(x + s * 0.791, 1.317, 0.074, 0.147, 2.539, 0.182, sill)
    k.box(x + s * 0.789, 2.513, 0.132, 0.225, 0.147, 0.263, sill)
  }
  for (let i = 0; i < 10; i++) {
    const phi = (j: number) => Math.PI * (1 - j / 10)
    const p = (a: number): Point => [x + 0.773 * Math.cos(a), 2.577 + 0.356 * Math.sin(a), 0.07]
    const a = p(phi(i)),
      b = p(phi(i + 1))
    k.tri([x, 2.4, 0.07], b, a, 'glass:#4e5245')
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      0.129,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.039,
      0.144,
      0.218,
      sill,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
  k.box(x, 2.531, 0.109, 1.473, 0.084, 0.128, sash)
  k.box(x, 2.924, 0.166, 0.201, 0.248, 0.213, sill)
}

function redFront(k: Kit, b: Feature, i: number) {
  const road = luardRoad(k, b, { eaves, roofRise: 2.449, wall: red[i], roof: slate })
  const left = i === 0,
    door = left ? 6.986 : 6.79
  road.wall(left ? 1 : 3, left ? 2 : 4, {
    door: [door, 0.113, left ? '#5d6752' : '#32483c'],
    windows: [[door, 4.127, 1.372, 1.995, 1, 'sash']],
    more: (w) => {
      hood(k, door)
      k.box(door, 6.19, 0.069, 1.552, 0.153, 0.164, sill)
      for (const x of bays[i]) brickBay(k, x, red[i])
      chimney(k, left ? 0.308 : w - 0.469, -4.531, 8.662, 10.537, red[i])
      if (left) chimney(k, w - 0.337, -4.579, 8.913, 10.623, red[i])
    },
  })
  return road
}

function brickSouth(k: Kit, b: Feature) {
  const { point, wall, roof, ridge, crest } = redFront(k, b, 0)
  const l = wall(0.463, 1, {
    gable: crest,
    trim: timber,
    pipe: 0.363,
    windows: [
      [2.667, 1.244, 1.174, 1.616, 1, 'sash'],
      [2.667, 4.433, 1.147, 1.553, 1, 'sash'],
    ],
  })
  const r = wall(2, 3, { gable: crest, trim: timber })
  wall(3, 4, {
    pipe: 0.37,
    windows: [
      [2.038, 0.935, 2.115, 1.922, 2],
      [2.038, 4.21, 1.994, 1.832, 2],
    ],
  })
  roof(1, 2, r, l)
  roof(l, r, 3, 4, 0.463)
  ridge(l, r)
  // The far end of the rear footprint is only one storey high.
  const h = 3.106
  wall(4, 5, { h, windows: [[5.922, 0.864, 2.229, 1.642, 2]] })
  wall(5, 0, {
    h,
    windows: [
      [2.137, 0.275, 2.991, 2.319, 3],
      [5.806, 0.835, 2.373, 1.706, 3],
    ],
  })
  wall(0, 0.463, { h, pipe: 0.124, windows: [[2.631, 0.993, 1.831, 1.446, 2]] })
  roof(point(4, h), point(5, h), point(0, h), point(0.463, h))
  onFacet(k, b.points[1], b.points[2], () => {
    outbuilding(k, garage, 0)
    k.box(4.112, (h + eaves) / 2, -9.338, 8.19, eaves - h, 0.144, red[0])
    k.at(1.515, 0, -9.411, Math.PI, () => casement(k, 0, 4.19, 1.702, 1.786, 0.017, 2, 'plain', sash))
    k.box(5.358, 4.537, -11.607, 4.911, 2.954, 4.916, red[0])
    k.at(5.358, 0, -11.607, Math.PI / 2, () =>
      pitched(k, {
        w: 2.458,
        d: 2.4555,
        eaves: 6.014,
        ridge: 7.366,
        wall: red[0],
        finish: coat(slate).tint,
        hips: [1.311, 0.736],
      })
    )
    k.at(5.358, 0, -14.074, Math.PI, () => casement(k, 0, 4.061, 2.064, 1.414, 0.009, 2, 'plain', sash))
  })
}

function brickNorth(k: Kit, b: Feature) {
  const { point, wall, roof, ridge, crest } = redFront(k, b, 1)
  const l = point(2.5, crest)
  const r = wall(4, 5, {
    gable: crest,
    trim: timber,
    pipe: 0.464,
    windows: [[4.127, 4.356, 1.127, 1.658, 1, 'sash']],
  })
  wall(5, 6, {
    windows: [
      [2.62, 0.962, 2.132, 1.955, 2],
      [2.62, 4.22, 2.136, 1.866, 2],
    ],
  })
  wall(1, 2, { windows: [[1.144, 4.318, 0.956, 1.428, 1]] })
  roof(3, 4, r, l)
  roof(l, r, 5, 6, 1, 2)
  ridge(l, r)
  const h = 5.984
  wall(6, 7, { h, pipe: 0.325, windows: [[2.653, 0.895, 1.647, 1.616, 2]] })
  wall(0, 1, { h, windows: [[2.49, 3.862, 1.735, 1.411, 2]] })
  const rear = wall(7, 0, {
    h,
    gable: 7.61,
    trim: timber,
    windows: [
      [1.771, 0.611, 2.17, 1.936, 2],
      [4.473, 0.592, 2.167, 1.973, 2],
      [3.128, 3.772, 2.147, 1.667, 2],
    ],
  })
  const a = point(6, h),
    c = point(1, h)
  const peak: Point = [(a[0] + c[0]) / 2, 7.61, (a[2] + c[2]) / 2]
  roof(a, point(7, h), rear, peak)
  roof(point(0, h), c, peak, rear)
  onFacet(k, b.points[6], b.points[1], (w) => k.box(w / 2, (h + eaves) / 2, 0, w, eaves - h, 0.124, red[1]))
  roof(a, c, peak)
  ridge(rear, peak)
}

const profile = { eaves: attic, crest: 10.101, rearEaves: 6.167, rearCrest: 8.384, split: 0.527 }
const { rearEaves, crest } = profile
function creamFront(k: Kit, b: Feature, i: number) {
  const left = i === 2,
    door = left ? 6.38 : 6.652
  const wall = atticRoof(k, b, left, red[i], profile)
  wall(left ? 3 : 1, left ? 4 : 2, {
    door: [door, 0.141, left ? '#3b5761' : '#344a42'],
    windows: [[door, 4.286, 1.315, 2.105, 1, 'sash']],
    more: (w) => {
      atticBay(k, bays[i][0], red[i], 0.731, 2.241, attic)
      k.box(door, 6.484, 0.044, 1.506, 0.172, 0.153, sill)
      k.box(door, 2.726, 0.174, 1.946, 0.215, 0.446, sill)
      k.box(door, 2.882, 0.18, 2.089, 0.09, 0.577, 'metal:#504c44')
      for (const s of [-1, 1]) {
        k.box(door + s * 0.828, 1.281, 0.107, 0.19, 2.726, 0.244, sill)
        k.box(door + s * 0.824, 2.562, 0.147, 0.311, 0.184, 0.351, sill)
        k.box(door + s * 0.666, 1.375, 0.044, 0.112, 2.221, 0.106, sash)
      }
      if (left) chimney(k, 0.789, -4.727, 8.862, 11.533, red[i])
      else chimney(k, 3.316, -4.679, 9.322, 11.346, red[i])
      k.cyl(w - 0.143, 3.411, 0.104, 0.047, 0.047, 7.238, 'metal:#49433e', 7)
    },
  })
  return wall
}

function creamSouth(k: Kit, b: Feature) {
  const wall = creamFront(k, b, 2)
  wall(2, 3, {
    gable: crest,
    gableFinish: pale,
    trim: timber,
    pipe: 0.296,
    more: (w) => {
      bay(k, w * 0.571, 2.986, 0.847, 3.012, red[2], 3)
      k.box(w / 2, attic + 0.021, 0.051, w, 0.125, 0.149, timber)
      k.box(w / 2, (attic + crest) / 2, 0.055, 0.124, crest - attic, 0.153, timber)
    },
    windows: [[5.339, 4.221, 2.685, 1.938, 3, 'top']],
  })
  wall(1, 2, { windows: [[1.654, 4.45, 1.583, 1.592, 2]] })
  wall(5, 0, {
    h: rearEaves,
    windows: [
      [2.246, 0.326, 2.82, 2.365, 3],
      [2.248, 3.778, 2.112, 1.654, 2],
    ],
  })
  wall(0, 1, {
    h: rearEaves,
    windows: [
      [6.138, 1.22, 1.375, 1.337, 2],
      [5.98, 3.911, 1.512, 1.444, 2],
    ],
  })
  onFacet(k, b.points[3], b.points[4], () => {
    outbuilding(k, double, 1)
    gardenRoom(k)
  })
}

function creamNorth(k: Kit, b: Feature) {
  const wall = creamFront(k, b, 3)
  wall(2, 3, {
    gable: crest,
    gableFinish: pale,
    trim: timber,
    pipe: 0.269,
    windows: [
      [4.258, 0.888, 2.16, 1.984, 2],
      [4.258, 4.183, 2.152, 1.964, 2],
    ],
  })
  wall(3, 4, {
    windows: [
      [2.312, 0.976, 2.486, 1.975, 2],
      [2.312, 4.253, 1.978, 1.816, 2],
    ],
  })
  wall(4, 5, {
    h: rearEaves,
    pipe: 0.323,
    windows: [
      [4.511, 1.047, 1.817, 1.605, 2],
      [5.03, 3.759, 1.918, 1.624, 2],
    ],
  })
  wall(5, 0, {
    h: rearEaves,
    windows: [
      [2.166, 0.396, 2.523, 2.262, 3],
      [2.166, 3.818, 1.744, 1.683, 2],
    ],
  })
}

function outbuilding(k: Kit, p: number[], i: number) {
  const [a, b, v, d] = p,
    w = (b - a) / 2
  const tall = i === 1,
    h = tall ? 2.436 : 2.368
  k.box(a + w, h / 2 - 0.212, v - d / 2, w * 2, h + 0.424, d, tall ? red[2] : '#8d8982')
  k.at(a + w, 0, v - d / 2, Math.PI / 2, () =>
    pitched(k, {
      w: d / 2,
      d: w,
      eaves: h,
      ridge: tall ? 4.42 : 2.977,
      wall: tall ? red[2] : '#88857c',
      finish: coat(slate).tint,
      trim: tall ? timber : '#3f5147',
      over: 0.119,
      verge: 0.098,
    })
  )
  k.at(a + w, 0, v, 0, () => {
    if (tall) for (const x of [-1.413, 1.413]) garageDoor(k, x, 0.065, 2.582, sash, '#8c7f72')
    else {
      garageDoor(k, 0, 0.037, 2 * w - 0.197, '#9f9a91', '#4f5450')
      for (let j = -4; j <= 4; j++) k.box(j * 0.327, 1.142, 0.084, 0.035, 2.119, 0.053, '#827f75')
      for (const s of [-1, 1]) k.box(s * 0.091, 1.187, 0.129, 0.064, 0.193, 0.075, 'metal:#555653')
    }
  })
}

function gardenRoom(k: Kit) {
  const [a, b, v, d] = link,
    w = b - a
  k.box(a + w / 2, 2.554, v - d / 2, w, 5.836, d, red[2])
  k.at(a + w / 2, 0, v, 0, () => {
    casement(k, 0, 0.397, 2.871, 2.169, 0.008, 3, 'top', sash)
    casement(k, 0, 3.457, 1.976, 1.525, 0.012, 2, 'top', sash)
  })
  k.at(a + w / 2, 0, v - d, Math.PI, () => casement(k, 0, 0.387, 2.581, 2.171, 0.011, 3, 'top', sash))
  k.at(a + w / 2, 0, v - d / 2, 0, () =>
    pitched(k, {
      w: w / 2,
      d: d / 2,
      eaves: 5.472,
      ridge: 6.32,
      wall: red[2],
      finish: coat(slate).tint,
      hips: [0.99, 0.62],
    })
  )
}

function* grounds(k: Kit) {
  const gravel = 'looseGravel:#b99e83'
  hedge(k, low, 0.862, 0.742, '#475936')
  hedge(k, divider, 2.043, 0.939, '#5d7234')
  hedge(k, privet, 2.424, 1.27, '#567332')
  pave(
    k,
    [
      south(-3.874, -3.224),
      south(0.01, -3.217),
      south(0.035, -0.037),
      south(11.671, 0.033),
      south(11.631, 8.987),
      south(7.881, 8.353),
      south(2.918, 6.667),
      south(0.097, 7.711),
      south(0.046, 13.289),
      south(-3.741, 13.248),
    ],
    -0.024,
    gravel
  )
  pave(
    k,
    [
      north(0.177, 0.156),
      north(13.884, 0.091),
      north(14.102, 12.986),
      north(10.382, 13.034),
      north(9.649, 7.237),
      north(6.884, 6.741),
      north(0.311, 7.592),
    ],
    -0.024,
    'looseGravel:#b19581'
  )
  yield
  hedge(k, screen, 1.772, 0.734, '#455732')
  hedge(k, laurels, 2.029, 1.514, '#4e642f')
  pave(
    k,
    [
      cream(-6.531, -9.843),
      cream(-0.418, -9.837),
      cream(-0.447, -2.223),
      cream(-2.538, -0.472),
      cream(-2.531, 2.146),
      cream(-0.87, 4.669),
      cream(1.329, 5.571),
      cream(4.56, 5.338),
      cream(5.903, 3.129),
      cream(5.744, 0.033),
      cream(7.442, 0.006),
      cream(7.419, 5.303),
      cream(4.231, 8.428),
      cream(3.47, 12.328),
      cream(-6.913, 12.443),
    ],
    -0.021,
    gravel
  )
  pave(
    k,
    [
      end(5.878, 0.012),
      end(9.126, 0.034),
      end(10.07, 12.044),
      end(7.037, 12.183),
      end(7.261, 5.537),
      end(5.187, 4.475),
    ],
    -0.021,
    'looseGravel:#ae9684'
  )
}

export default {
  homes: {
    w178351590: brickSouth,
    w178351589: brickNorth,
    w178351605: creamSouth,
    w178351603: creamNorth,
  },
  paint: grounds,
} satisfies Place
