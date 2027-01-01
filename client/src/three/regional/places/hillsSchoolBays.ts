import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat, type Point } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { garageDoor, hedge, pave, pitched } from '../placeParts'
import { boxHedge, centres, fronts, garage, plant, projection, shrub, small } from './plans/hillsSchoolBays'

// Hills Road 254 down to 248, running north. Public sale leads give
// three views from the east and one from the garden at 248. The sale
// dates do not date the exposures. See each site record for caveats.
// https://www.rightmove.co.uk/house-prices/cb2-8qe.html
const bricks = ['brick:#9d5540', 'brick:#974932', 'brick:#ad5b46', 'brick:#965241']
const doors = ['#ede8dc', '#ded9cb', '#d69329', '#325343']
const render = 'render:#e6e3dc'
const cream = '#eae7dc'
const trim = '#423934'
const southern = 'agedClay:#785443'
const northern = 'agedClay:#655248'
const eaves = 6.414
const ridge = 10.744
const loft = 3.417
const low = 2.623

// Society of Biology plaque at 252, unveiled 7 March 2015.
// https://mrclmb.ac.uk/news-events/articles/blue-plaque-honour-for-fred-sanger/
// The street view resolves its position and colour, not the text.
function plaque(k: Kit) {
  const x = 2.587,
    y = 1.978,
    blue = 'enamel:#184379'
  k.cyl(x, y, 0.022, 0.199, 0.199, 0.046, blue, 18, Math.PI / 2)
  k.cyl(x, y, 0.047, 0.179, 0.179, 0.009, cream, 18, Math.PI / 2)
  k.cyl(x, y, 0.053, 0.169, 0.169, 0.009, blue, 18, Math.PI / 2)
  for (const i of [-2, -1, 0, 1, 2]) k.box(x, y + 0.036 * i, 0.061, 0.241 - 0.018 * i * i, 0.011, 0.008, cream)
}

function gable(k: Kit, i: number) {
  const c = centres[i]
  k.box(c, 1.509, 0.244, 5.022, 3.816, projection + 0.069, bricks[i])
  k.box(c, (eaves + loft) / 2, 0.244, 5.022, eaves - loft, projection + 0.069, render)
  k.at(c, 0, projection - 0.071, 0, () => {
    bay(k, 0, 3.176, 0.573, 2.994, bricks[i], 3)
    bay(k, 0, 3.176, 3.838, 5.889, render, 3)
  })
  k.box(c, loft, 0.604, 5.044, 0.122, 0.141, cream)
  k.box(c, eaves - 0.064, 0.606, 5.112, 0.145, 0.154, cream)
  k.at(c, 0, projection - 3.492, Math.PI / 2, () =>
    pitched(k, {
      w: 3.492,
      d: 2.511,
      eaves,
      ridge: 9.824,
      wall: render,
      trim: cream,
      finish: coat(i < 2 ? southern : northern).tint,
      over: 0.116,
      verge: 0.139,
      hips: [0, 0.971],
    })
  )
  casement(k, c, 7.126, 1.119, 1.369, projection + 0.011, 2, 'top', cream)
  k.box(c, 7.079, 0.617, 1.278, 0.089, 0.193, 'stone:#c9bba5')
}

function pointed(k: Kit, x: number) {
  k.box(x, 7.346, -2.152, 1.735, 1.827, 2.379, 'plank:#625347')
  k.at(x, 0, -2.152, Math.PI / 2, () =>
    pitched(k, {
      w: 1.189,
      d: 0.868,
      eaves: 8.239,
      ridge: 8.994,
      trim: cream,
      wall: render,
      finish: coat(southern).tint,
      over: 0.086,
      verge: 0.082,
    })
  )
  casement(k, x, 7.141, 1.473, 0.913, -0.946, 2, 'plain', cream)
}

function flatDormer(k: Kit, x: number, z: number) {
  k.box(x, 7.481, z - 1.128, 2.771, 1.884, 2.287, 'plank:#554d47')
  k.box(x, 8.472, z - 1.06, 2.844, 0.154, 2.544, 'metal:#403d39')
  casement(k, x, 7.199, 2.211, 0.974, z + 0.031, 3, 'plain', cream)
}

function canopy(k: Kit, i: number, entry: number, w: number) {
  const x = i % 2 === 0 ? w - 1.489 : 1.489
  k.box(x, 2.841, 0.544, 2.978, 0.136, 1.342, 'metal:#413a36')
  k.box(x, 2.745, 1.184, 2.978, 0.144, 0.156, trim)
  k.box(x, 2.667, 0.139, 2.941, 0.164, 0.293, cream)
  const side = i % 2 === 0 ? -1 : 1
  k.box(x + side * 1.294, 2.516, 0.482, 0.102, 0.113, 1.381, cream, -0.406)
  casement(k, entry - side * 0.923, 0.646, 0.454, 1.727, 0.027, 1, 'plain', cream)
}

// Both paired roofs finish at the exact midpoint of the surveyed
// party edge. The eaves trace the two different rear building lines.
function paired(k: Kit, b: Feature, i: number) {
  const side = i % 2 === 0
  const south = i < 2
  const brick = bricks[i]
  const roofTile = south ? southern : northern
  const {
    point,
    wall,
    roof,
    ridge: cap,
  } = luardRoad(k, b, { eaves, wall: brick, roof: roofTile, roofRise: ridge - eaves })
  const first = i === 1 ? 1 : 3
  const start = i === 2 ? 3.326 : first
  const end = first + 1
  const rear = i === 3 ? 4.726 : end + 1
  const party = side ? 4.5 : first - 0.5
  const shared = point(party, ridge)
  const [rx, rz] = fronts[i](centres[i], south ? -6.461 : -5.69)
  const hip: Point = [rx, ridge, rz]
  cap(shared, hip)
  const step = side ? (i === 2 ? 11.794 : 7.372) : 1.622
  const offset = i === 2 ? 4.541 : 0
  wall(start, end, { h: loft, door: [step - offset, 0.073, doors[i]] })
  wall(start, end, {
    from: loft,
    finish: render,
    pipe: 0.123,
    windows: [[step - offset, 4.087, 1.612, 1.596, 3]],
  })
  onFacet(k, b.points[first], b.points[end], (w) => {
    gable(k, i)
    canopy(k, i, step, w)
    if (i === 1) plaque(k)
    if (south) pointed(k, step)
    else flatDormer(k, side ? w - 1.386 : 1.386, -1.148)
    if (side) chimney(k, w - 0.104, south ? -6.565 : -5.792, 10.124, 11.834, brick)
  })
  if (side) {
    wall(4, 5)
    wall(5, 6, {
      windows: [
        [3.237, 0.832, 2.619, 1.694, 3],
        [3.237, 4.054, 2.316, 1.659, 3],
      ],
    })
    const corner = i === 0 ? 2 : 1
    wall(6, corner, { from: low, windows: [[1.728, 4.253, 1.356, 1.311, 2]] })
    wall(corner, start, { from: i === 0 ? -0.5 : low, windows: [[4.371, 4.429, 1.113, 1.083, 2]] })
    roof(start, 4, shared, hip)
    roof(hip, shared, 5, 6, corner)
    roof(corner, start, hip)
  } else {
    wall(end, rear, {
      pipe: 0.276,
      windows: [
        [4.432, 1.35, 1.213, 1.161, 2],
        [5.282, 4.087, 1.444, 1.542, 2],
        [8.924, 4.214, 1.377, 1.331, 2],
      ],
    })
    const outer = i === 1 ? 3 : 1
    if (i === 3) wall(rear, outer, { from: low, windows: [[1.58, 4.059, 1.567, 1.406, 2]] })
    wall(outer, first - 1, {
      windows: [
        [2.765, 0.811, 2.504, 1.644, 3],
        [2.765, 4.011, 2.184, 1.583, 3],
      ],
    })
    roof(start, end, hip, shared)
    roof(end, rear, hip)
    if (i === 3) roof(hip, rear, outer, first - 1, shared)
    else roof(hip, rear, first - 1, shared)
  }
}

// The small garages remain closed on their own footprints.
function sideGarage(k: Kit, range: number[], first: boolean) {
  const [a, b, z, d] = range
  const w = (b - a) / 2,
    h = first ? 2.562 : 2.363
  k.box(a + w, h / 2 - 0.2, z - d / 2, w * 2, h + 0.4, d, first ? bricks[0] : bricks[1])
  k.at(a + w, 0, z, 0, () => {
    garageDoor(k, 0, 0.055, w * 2 - 0.271, first ? '#693c2a' : '#3f3c3a', first ? '#49372f' : cream)
    if (first) {
      for (const x of [-1.654, -0.814, 0, 0.814, 1.654]) k.box(x, 1.133, 0.09, 0.068, 2.092, 0.084, '#493528')
      k.at(0, 0, -d / 2, 0, () =>
        pitched(k, {
          w,
          d: d / 2,
          eaves: h,
          ridge: 4.555,
          hips: [1.968, 1.941],
          finish: coat(southern).tint,
          wall: bricks[0],
          trim,
          over: 0.156,
        })
      )
    } else {
      k.at(0, 0, -d / 2, Math.PI / 2, () =>
        pitched(k, {
          w: d / 2,
          d: w,
          eaves: h,
          ridge: 3.332,
          finish: coat('slate:#535250').tint,
          wall: bricks[1],
          trim,
          over: 0.107,
        })
      )
    }
  })
}

function raised(k: Kit, b: Feature) {
  paired(k, b, 0)
  const { wall } = luardRoad(k, b, { eaves: low, wall: bricks[0], roof: southern, roofRise: 1.619 })
  wall(6, 7, { windows: [[3.27, 0.765, 2.738, 1.467, 3]] })
  wall(7, 0, { windows: [[3.103, 0.591, 3.222, 1.677, 4]] })
  wall(0, 1, { pipe: 0.245, windows: [[5.318, 1.252, 1.487, 0.851, 2]] })
  wall(1, 2)
  onFacet(k, b.points[3], b.points[4], () => {
    sideGarage(k, garage, true)
    k.at(-0.156, 0, -15.072, Math.PI / 2, () =>
      pitched(k, {
        w: 5.006,
        d: 2.985,
        eaves: low,
        ridge: 4.242,
        wall: bricks[0],
        trim,
        finish: coat(southern).tint,
        hips: [2.317, 2.217],
      })
    )
  })
}

function blue(k: Kit, b: Feature) {
  paired(k, b, 1)
  onFacet(k, b.points[1], b.points[2], () => sideGarage(k, small, false))
}

function yellow(k: Kit, b: Feature) {
  paired(k, b, 2)
  const { wall } = luardRoad(k, b, { eaves: low, wall: bricks[2], roof: northern, roofRise: 2.378 })
  wall(6, 7)
  wall(7, 0, { windows: [[2.684, 0.541, 3.035, 1.743, 4]] })
  wall(0, 1, { windows: [[4.047, 1.257, 1.45, 0.85, 2]] })
  wall(1, 2)
  wall(2, 3)
  wall(3, 3.326, {
    more: (w) => {
      for (const x of [w * 0.257, w * 0.742]) garageDoor(k, x, 0.044, 1.964, cream, '#ae9783')
    },
  })
  onFacet(k, b.points[3], b.points[4], () => {
    k.at(2.276, 0, -4.575, 0, () =>
      pitched(k, {
        w: 2.313,
        d: 4.593,
        eaves: low,
        ridge: 5.001,
        wall: bricks[2],
        trim,
        finish: coat(northern).tint,
        hips: [2.035, 1.547],
        over: 0.171,
      })
    )
    k.at(4.397, 0, -12.684, Math.PI / 2, () =>
      pitched(k, {
        w: 3.679,
        d: 2.663,
        eaves: low,
        ridge: 4.255,
        wall: bricks[2],
        trim,
        finish: coat(northern).tint,
        hips: [1.691, 1.977],
      })
    )
    chimney(k, 5.459, -7.279, 7.386, 10.467, bricks[2])
  })
  onFacet(k, b.points[5], b.points[6], () => flatDormer(k, 3.116, -1.171))
}

// The northern return is partly visible in the garden photograph
// of 248. The street-facing side follows its paired neighbour.
function garden(k: Kit, b: Feature) {
  paired(k, b, 3)
  const { wall } = luardRoad(k, b, { eaves: low, wall: bricks[3], roof: northern, roofRise: 1.288 })
  wall(4.726, 5, { windows: [[2.119, 0.521, 3.599, 1.844, 4]] })
  wall(5, 0, { windows: [[1.56, 0.514, 2.795, 1.857, 4]] })
  wall(0, 1, { windows: [[2.132, 0.525, 3.708, 1.839, 4]] })
  onFacet(k, b.points[5], b.points[0], () => {
    k.at(1.554, 0, -2.153, Math.PI / 2, () =>
      pitched(k, {
        w: 2.239,
        d: 1.62,
        eaves: low,
        ridge: 3.911,
        wall: 'glass:#606669',
        trim: cream,
        finish: 'glass:#6b7477',
        over: 0.112,
      })
    )
  })
  onFacet(k, b.points[1], b.points[2], () => flatDormer(k, 2.787, -1.112))
}

function* grounds(k: Kit) {
  const [a, b, c, d] = fronts
  pave(
    k,
    [
      a(-4.693, 0.071),
      a(-0.026, 0.137),
      b(0.044, 0.119),
      b(0.115, 10.875),
      a(-1.662, 10.296),
      a(-4.585, 6.434),
    ],
    -0.022,
    'looseGravel:#c0ae95'
  )
  pave(
    k,
    [b(0.045, 0.122), b(11.873, 0.008), b(11.976, 8.983), b(8.747, 10.146), b(0.115, 10.875)],
    -0.023,
    'looseGravel:#cbb899'
  )
  hedge(k, plant, 0.643, 0.755, '#56612e')
  yield
  pave(
    k,
    [c(-0.153, 0.038), c(13.931, 0.008), d(0.056, 11.134), c(5.671, 11.72), c(0.095, 10.211)],
    -0.022,
    'looseGravel:#b4997c'
  )
  pave(
    k,
    [d(0.011, 0.008), d(10.524, 0.071), d(10.149, 8.235), d(3.065, 11.026), d(0.056, 11.134)],
    -0.022,
    'looseGravel:#bfaa93'
  )
  hedge(k, boxHedge, 0.988, 0.574, '#566437')
  hedge(k, shrub, 0.612, 0.716, '#636b37')
}
export default {
  homes: { w178351577: raised, w178351598: blue, w178351588: yellow, w178351586: garden },
  paint: grounds,
} satisfies Place
