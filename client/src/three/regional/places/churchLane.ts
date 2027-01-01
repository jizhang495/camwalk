import { rigid } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave } from '../placeParts'
import { schoolHouse } from '../schoolHouse'
import { churchSchool } from '../churchSchool'
import {
  school,
  yard,
  boundary,
  wicket,
  schoolWall,
  walkSouth,
  walkNorth,
  side,
  rails,
  hedgeSouth,
  hedgeEast,
} from './plans/churchLane'

const flint = 'flint:#b8b3ad'
const coping = 'honedStone:#bbae8e'
const cream = '#e7e7da'

export default {
  homes: {
    w150904768(k) {
      k.at(school.origin[0], 0, school.origin[1], school.yaw, () => churchSchool(k))
    },
    w150907261(k) {
      k.at(yard.origin[0], 0, yard.origin[1], yard.yaw, () => schoolHouse(k))
    },
  },
  *paint(k) {
    const p = yard.at,
      q = school.at
    // Leave the existing pavement around the corner unobstructed.
    pave(
      k,
      [
        q(-2.827, -14.221),
        q(2.222, -14.221),
        q(2.222, 1.384),
        q(13.187, 1.384),
        q(12.397, 1.634),
        q(4.46, 2.681),
        q(-2.827, 2.548),
      ],
      0.021,
      'asphalt:#ad9d93'
    )
    gardenWall(k, schoolWall, 0.931, flint, coping, 0.272)
    along(k, rails, 2.036, (w) => {
      const oak = 'weatheredOak:#8d735c'
      for (const h of [0.267, 1.118]) k.box(0, h, 0, w, 0.118, 0.084, oak)
      for (let j = 0; j < 12; j++) k.box(w * ((j + 0.5) / 12 - 0.5), 0.669, 0.059, 0.131, 1.593, 0.056, oak)
    })
    yield

    gardenWall(k, boundary.slice(0, 4), 1.084, flint, coping, 0.287)
    gardenWall(k, boundary.slice(4), 1.084, flint, coping, 0.287)
    for (const [x, z] of [boundary[0], boundary[2], ...wicket, boundary[5]]) {
      rigid(k, k.ground(x, z), () => {
        k.box(x, 0.448, z, 0.348, 1.324, 0.327, 'stock:#c3b89f', 0, yard.yaw - 0.787, 0)
        k.box(x, 1.13, z, 0.407, 0.101, 0.409, coping, 0, yard.yaw - 0.787, 0)
      })
    }
    along(k, wicket, 2, (w) => {
      k.box(0, 0.343, 0, w - 0.233, 0.762, 0.074, cream)
      for (let i = 1; i < 9; i++) k.box(w * (i / 10 - 0.45), 0.903, 0, 0.081, 0.446, 0.071, cream)
      for (const y of [0.722, 1.141]) k.box(0, y, 0, w - 0.228, 0.096, 0.104, cream)
      k.box(0.473, 0.727, 0.061, 0.118, 0.042, 0.031, 'metal:#3b3839')
    })
    pave(
      k,
      [wicket[0], ...walkSouth.slice().reverse(), p(5.65, -3.498), p(5.65, -5.109), ...walkNorth, wicket[1]],
      0.022,
      'asphalt:#928879'
    )
    for (const path of [walkSouth, walkNorth]) hedge(k, path, 0.713, 0.392, '#53653a')
    hedge(k, side, 1.904, 0.463, '#445329')
    hedge(k, hedgeSouth, 1.819, 0.765, '#566732')
    hedge(k, hedgeEast, 1.983, 0.648, '#67703a')
    yield

    // The lower end of the bed leaves the upper bay visible from
    // Maris Lane. The taller trees stand behind the curve of the wall.
    for (const [i, [a, b, w, h]] of [
      [-1.055, 2.775, 2.513, 3.101],
      [-1.278, 4.742, 1.762, 2.229],
      [-1.042, 6.427, 1.271, 1.247],
      [-0.732, 7.668, 1.078, 1.043],
      [-0.632, 9.173, 1.109, 0.605],
      [1.762, 9.586, 1.511, 1.294],
      [3.928, 7.631, 2.607, 2.744],
      [7.191, 6.61, 2.476, 1.885],
      [10.172, 4.673, 1.858, 2.391],
    ].entries()) {
      const [x, z] = p(a, b)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], w, h, foliage(['#465a2a', '#676f36', '#939947'][i % 3]), {
          seed: 918 + i,
          size: Math.min(0.433, w * 0.261),
          cards: 82,
        })
      )
    }
  },
} satisfies Place
