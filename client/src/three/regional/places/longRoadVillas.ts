import type { Feature } from '../../../geo'
import { bay, chimney, luardRoad } from '../../blocks/luardRoad'
import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement, onFacet } from '../homeFronts'
import type { Place } from '../placePainters'
import { hedge, pave, pitched } from '../placeParts'
import {
  eastern,
  western,
  frontHedges,
  garageStart,
  garageEnd,
  garageDoor,
  garageRear,
} from './plans/longRoadVillas'

// D06 B784-07. Bidwells CAM230514, photo 23. The aerial shows the
// two dormers, timbered central gable and three ridges at the rear
// of the 1929 house. Its neighbours are shown in monochrome. Use
// those for roof form and openings only. Transaction 27 February
// 2026, exposure date unknown. Rear openings are estimates.
// https://www.bidwells.co.uk/properties/long-road-cambridge-cambridgeshire2/rps_bid-CAM230514/
const timber = '#543a2a'
const chalk = '#f2ebdc'
const gold = 'gault:#c09a74'
const clay = 'agedClay:#944f37'
const red = 'brick:#a35c44'

function dormer(k: Kit, x: number) {
  const tiles = coat(clay).tint
  k.box(x, 7.607, -2.179, 1.613, 1.588, 1.986, 'render:#e6ddd0')
  casement(k, x, 7.21, 1.354, 1.018, -1.151, 2, 'bars', chalk)
  k.box(x, 7.17, -1.104, 1.76, 0.102, 0.191, 'metal:#737373')
  k.at(x, 0, -2.179, Math.PI / 2, () =>
    pitched(k, {
      w: 1.021,
      d: 0.805,
      eaves: 8.379,
      ridge: 8.991,
      wall: chalk,
      finish: tiles,
      trim: timber,
      over: 0.102,
      verge: 0.101,
    })
  )
}

function gable(k: Kit) {
  k.at(6.822, 0, -1.635, Math.PI / 2, () =>
    pitched(k, {
      w: 1.791,
      d: 2.343,
      eaves: 5.973,
      ridge: 8.554,
      over: 0.158,
      verge: 0.107,
      wall: 'render:#f4e9d5',
      finish: coat(clay).tint,
      trim: timber,
    })
  )
  k.box(6.822, 4.536, 0.079, 4.635, 2.911, 0.171, 'render:#f2eadb')
  casement(k, 6.822, 4.014, 1.963, 1.445, 0.174, 3, 'bars', chalk)
  for (const h of [3.137, 3.862, 5.751]) k.box(6.822, h, 0.206, 4.688, 0.127, 0.099, timber)
  for (const d of [-1, 1]) {
    for (const x of [1.161, 2.223]) k.box(6.822 + x * d, 4.538, 0.206, 0.111, 2.89, 0.096, timber)
    const pitch = Math.atan2(2.581, 2.343)
    k.box(6.822 + d * 1.166, 7.221, 0.253, 3.604, 0.166, 0.164, timber, 0, 0, -d * pitch)
    k.box(6.822 + d * 1.163, 6.544, 0.203, 0.118, 1.503, 0.089, timber)
    k.box(6.822 + d * 0.471, 3.514, 0.206, 0.089, 0.74, 0.096, timber)
  }
  k.box(6.822, 7.036, 0.206, 0.141, 2.62, 0.104, timber)
  k.box(6.822, 3.011, 0.097, 4.794, 0.137, 0.294, timber)
}

function easternHouse(k: Kit, b: Feature) {
  const eaves = 5.97,
    house = { wall: gold, roof: clay, eaves, roofRise: 3.32 }
  const { wall, crest } = luardRoad(k, b, house)
  wall(5, 5.842, {
    door: [6.822, 0.054, chalk],
    pipe: 0.28,
    windows: [
      [2.134, 0.823, 2.795, 1.715, 4],
      [11.433, 0.823, 2.795, 1.715, 4],
      [2.134, 3.935, 2.75, 1.658, 4],
      [11.433, 3.935, 2.75, 1.658, 4],
      [5.489, 0.412, 0.549, 2.06, 1],
      [8.155, 0.412, 0.549, 2.06, 1],
    ],
  })
  wall(5.842, 6, { h: 2.65 })
  wall(0, 1, { h: 2.65, pipe: 0.26 })
  wall(1, 1.377, { h: 2.65 })
  wall(1.377, 2, {
    windows: [
      [2.185, 0.76, 2.04, 1.536, 3],
      [2.185, 3.901, 2.03, 1.58, 3],
    ],
  })
  wall(2, 3)
  wall(3, 4, {
    pipe: 0.314,
    windows: [
      [2.36, 0.512, 2.859, 1.827, 4],
      [6.926, 0.828, 2.383, 1.622, 3],
      [2.36, 3.871, 2.62, 1.562, 4],
      [6.926, 3.91, 2.38, 1.563, 3],
    ],
  })
  wall(4, 5, {
    windows: [
      [2.73, 0.768, 1.755, 1.59, 3],
      [2.73, 3.866, 1.754, 1.64, 3],
      [5.76, 1.431, 0.437, 1.026, 1],
      [7.83, 1.431, 0.437, 1.026, 1],
    ],
  })
  wall(5.842, 1.377, { from: 2.52 })
  onFacet(k, b.points[5], b.points[0], () => {
    const roof = { eaves, ridge: crest, finish: coat(clay).tint, wall: coat(gold).tint, trim: timber }
    k.at(6.91, 0, -4.17, 0, () => pitched(k, { ...roof, w: 6.91, d: 4.17, hips: [2.84, 2.84] }))
    // The third cross-wing reaches the deeper part of the footprint.
    for (const [x, wing, depth, top] of [
      [2.352, 2.352, 10.43, 8.323],
      [7.052, 2.348, 10.39, 8.26],
      [11.649, 2.239, 13.895, 8.314],
    ]) {
      k.at(x, 0, -(depth + 3.79) / 2, Math.PI / 2, () =>
        pitched(k, { ...roof, w: (depth - 3.79) / 2, d: wing, ridge: top, over: 0.098 })
      )
    }
    gable(k)
    for (const x of [3.476, 10.131]) dormer(k, x)
    chimney(k, 0.436, -3.789, 5.91, 8.934, red)
    chimney(k, 13.312, -3.789, 5.915, 8.835, red)
    chimney(k, 12.401, -10.994, 6.15, 8.961, red)
    k.at(15.162, 0, -6.941, Math.PI / 2, () =>
      pitched(k, { ...roof, w: 6.947, d: 1.331, eaves: 2.65, ridge: 3.84, hips: [0.95, 0.95], over: 0.17 })
    )
    k.box(15.097, 1.176, 0.035, 2.252, 2.33, 0.11, 'matte:#275476')
    for (const y of [0.681, 1.238, 1.795]) k.box(15.097, y, 0.096, 2.223, 0.041, 0.041, 'matte:#21425f')
  })
}

function westGarage(k: Kit) {
  const w = garageEnd - garageStart,
    d = garageDoor - garageRear,
    mid = (garageDoor + garageRear) / 2,
    x = (garageEnd + garageStart) / 2
  k.box(x, 1.114, mid, w, 2.841, d, 'brick:#835342')
  k.box(x, 2.611, mid, w + 0.214, 0.199, d + 0.188, 'matte:#645e58')
  k.box(x, 1.163, garageDoor + 0.046, w - 0.439, 2.264, 0.126, 'matte:#47403a')
  for (let j = 0; j < 12; j++)
    k.box(x + ((j - 5.5) * (w - 0.58)) / 12, 1.146, garageDoor + 0.122, 0.031, 2.187, 0.039, 'matte:#655c51')
  k.box(x, 1.134, garageDoor + 0.146, 0.197, 0.046, 0.055, 'metal:#bfb5a2')
}

function westernHouse(k: Kit, b: Feature) {
  const stock = 'brick:#986140'
  const form = { wall: 'render:#ede3d0', roof: 'plain:#705541', eaves: 6.1, roofRise: 1.81 }
  const { wall, crest } = luardRoad(k, b, form)
  const plinth: [number, string] = [3.159, stock]
  wall(0, 1, {
    lower: plinth,
    door: [6.031, 0.064, '#374453'],
    windows: [
      [2.514, 3.918, 2.544, 1.571, 3],
      [6.115, 4.184, 1.254, 1.269, 2],
      [9.629, 3.918, 2.574, 1.571, 3],
    ],
    more: () => {
      for (const x of [2.514, 9.629]) bay(k, x, 3.014, 0.701, 2.59, stock, 3)
      k.box(6.114, 3.151, 0.048, 12.254, 0.208, 0.161, 'brick:#8c5545')
    },
  })
  wall(1, 1.551, { lower: plinth, pipe: 0.26, windows: [[4.88, 4.154, 1.244, 1.322, 2]] })
  wall(1.551, 2, { h: 2.697, finish: stock, windows: [[3.2, 0.892, 2.069, 1.472, 3]] })
  wall(2, 3, { h: 2.697, finish: stock, windows: [[2.755, 0.721, 2.61, 1.607, 4]] })
  wall(3, 4, { h: 2.697, finish: stock, pipe: 0.253 })
  wall(1.551, 4, { from: 2.611, windows: [[2.63, 4.005, 2.154, 1.471, 3]] })
  wall(4, 5, {
    lower: plinth,
    windows: [
      [3.283, 0.704, 2.617, 1.598, 3],
      [3.283, 4.005, 2.517, 1.471, 3],
    ],
  })
  wall(5, 6, {
    lower: plinth,
    windows: [
      [2.29, 1.44, 1.172, 0.926, 2],
      [2.29, 4.175, 1.193, 1.208, 2],
    ],
  })
  onFacet(k, b.points[0], b.points[1], () => {
    const roof = { finish: coat(form.roof).tint, wall: coat(stock).tint, trim: '#534438' }
    k.at(6.122, 0, -3.932, 0, () =>
      pitched(k, { ...roof, w: 6.122, d: 3.932, eaves: form.eaves, ridge: crest, hips: [3.46, 3.45] })
    )
    k.at(9.498, 0, -10.83, Math.PI / 2, () =>
      pitched(k, { ...roof, w: 3.444, d: 2.757, eaves: 2.697, ridge: 3.982 })
    )
    chimney(k, 0.296, -4.31, 5.832, 8.137, stock)
    westGarage(k)
  })
}

function* grounds(k: Kit) {
  // Leave a grass island under the screen and a clear turn from
  // the drive to the western garage. Existing service routes stay.
  pave(
    k,
    [
      eastern(0.114, 0.115),
      eastern(16.39, 0.125),
      eastern(17.567, 4.419),
      eastern(14.849, 11.63),
      eastern(14.949, 17.516),
      eastern(10.22, 16.927),
      eastern(10.182, 10.793),
      eastern(7.241, 7.872),
      eastern(2.52, 5.738),
      eastern(0.982, 4.761),
    ],
    -0.022,
    'looseGravel:#c3aa7a'
  )
  for (const line of frontHedges) hedge(k, line, 1.48, 0.94, '#506236')
  yield
  pave(
    k,
    [
      western(-1.185, 0.073),
      western(12.162, 0.066),
      western(12.197, garageDoor),
      western(15.63, garageDoor),
      western(16.88, 8.953),
      western(18.094, 17.561),
      western(13.216, 16.77),
      western(11.432, 11.313),
      western(8.912, 8.443),
      western(6.272, 7.462),
      western(0.177, 7.261),
    ],
    -0.022,
    'aggregate:#877e74'
  )
}

export default {
  homes: { w172266368: easternHouse, w172266376: westernHouse },
  paint: grounds,
} satisfies Place
