import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { arch, hip } from './pembrokeCourts'
import {
  ashlar,
  archway,
  attic,
  balusters,
  foot,
  light,
  lower,
  middle,
  opening,
  pipe,
  staircase,
  streetBay,
  stacks,
} from './pembrokeNewCourt'

// The Pembroke Street gate lies exactly at a kink in the north wall.
// Its opposite end faces the north-east corner of the lawn.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8122052.html
// https://gilbertscott.org/buildings/pembroke-college-new-court
const tile = 'slate:#9a8f80'

function oriel(k: Kit, x: number, h: number) {
  lower(k, x, false, false, true)
  k.box(x, 5.996, 0.274, 2.525, 3.987, 0.659, ashlar)
  k.box(x, 4.358, 0.372, 2.824, 0.303, 0.862, light)
  k.box(x, 8.233, 0.379, 2.792, 0.324, 0.831, light)
  k.at(x, 0, 0.611, 0, () => middle(k, 0, 3))
  for (const s of [-1, 1]) {
    k.at(x + s * 1.241, 0, 0.331, s * 0.578, () => {
      k.box(0, 6.246, 0.076, 0.348, 2.358, 0.07, 'leaded:#61665d')
      k.box(0, 6.636, 0.091, 0.429, 0.114, 0.109, light)
    })
  }
  attic(k, x, h)
}

function court(k: Kit, w: number, h: number, gate: boolean) {
  const l = -w / 2
  const door = gate ? 9.149 : 5.297
  staircase(k, l + door, h)
  if (gate) archway(k, 6.936, h)
  const rooms = gate ? [1.927, 5.477, 13.086, 19.926] : [1.898, 9.126, 12.73, 15.996]
  let edge = l
  for (const u of [...rooms, door, ...(gate ? [w / 2 + 6.936] : [])].sort((a, b) => a - b)) {
    const x = l + u
    const narrow = u > 19
    const radius = u === door ? 1.552 : narrow ? 0.524 : 0.983
    if (rooms.includes(u)) {
      if (narrow) {
        lower(k, x, true, true, true)
        middle(k, x, 1)
      } else opening(k, x, h, true)
    }
    balusters(k, edge, x - radius, h)
    edge = x + radius
  }
  balusters(k, edge, w / 2, h)
  if (!gate) lower(k, l + 7.535, true, true, true)
  for (const u of gate ? [3.745, 11.191, 15.123] : [3.333, 10.926, 14.309]) pipe(k, l + u)
}

function street(k: Kit, w: number, h: number) {
  // N Chadwick's 2016 view shows a repeating canted bay after each
  // two plain axes. At the west end the basement lights have arch heads.
  const l = -w / 2
  let edge = l + 0.983
  for (let i = 1; i <= 17; i++) {
    const a = l + 2.91 * i
    lower(k, a)
    if (i % 3 === 0) streetBay(k, a, h)
    else {
      middle(k, a)
      attic(k, a, h)
    }
    balusters(k, edge, a - 0.989, h)
    edge = a + 0.989
    if (i % 3 === 1 || i % 3 === 2) pipe(k, a + 1.343)
    if (i > 12) {
      for (const s of [-1, 1]) {
        const u = a + s * 0.542
        arch(k, u, 0.926, 0.092, 0.729, 0.304, light)
        arch(k, u, 0.925, 0.106, 0.433, 0.178, '#4a443b')
      }
    }
  }
  balusters(k, edge, w / 2, h)
}

export default {
  id: 'w136601299',
  name: 'New Court north gate, Pembroke College',
  view: [206.336, 169.616, 197.905, 151.326, 6.367],
  wall: ashlar,
  roof: tile,
  roofRise: 0,
  facade(k, { w, x, z, h }) {
    if ((x > 204 && w < 10) || (z > 177 && w > 8)) return true
    foot(k, w, h)
    if (w > 50) street(k, w, h)
    else if (w > 16) court(k, w, h, w > 20)
    else if (w > 12) {
      oriel(k, -3.071, h)
      for (const a of [0.692, 4.098]) opening(k, a, h, true)
      lower(k, -5.39, true, true, true)
      pipe(k, -0.968)
      balusters(k, -w / 2, -4.126, h)
      balusters(k, -2.032, -0.334, h)
      balusters(k, 1.697, 3.067, h)
      balusters(k, 5.131, w / 2, h)
    } else if (w > 10) {
      const us = w > 11 ? [-3.812, 0.373, 4.112] : [-3.38, 0, 3.399]
      let edge = -w / 2
      for (const a of us) {
        opening(k, a, h)
        balusters(k, edge, a - 0.99, h)
        edge = a + 0.99
      }
      balusters(k, edge, w / 2, h)
      pipe(k, -1.645)
    } else if (w > 5) {
      lower(k, 0, false, false, true)
      middle(k, -1.233, 1)
      middle(k, 1.233, 1)
      balusters(k, -w / 2, w / 2, h)
    } else if (x > 200) {
      lower(k, -1.099)
      middle(k, -1.099)
      balusters(k, -w / 2, 0.633, h)
    } else {
      lower(k, 0, true, true)
      middle(k, 0, 1)
      balusters(k, -w / 2, w / 2, h)
    }
    return true
  },
  extra(k, _, h) {
    k.at(200.66, 0, 139.97, Math.atan2(-0.398, -0.918), () => archway(k, 0, h, true))
    k.at(176.99, 0, 150.225, Math.atan2(-0.398, -0.918), () => {
      k.at(-1.672, 0, -4.869, 0, () => hip(k, 55.174, 9.791, h, 3.584, tile))
      k.at(16.292, 0, -11.252, Math.PI / 2, () => hip(k, 22.58, 14.303, h, 4.29, tile, 4.231))
      for (const a of [-24.315, -15.036, -3.94, 7.652, 17.107]) stacks(k, a, -3.005, h, 4.347)
      for (const a of [-20.491, -10.362, 0.535, 12.541]) stacks(k, a, -7.834, h, 4.294)
      stacks(k, 11.002, -18.675, h, 4.819)
      stacks(k, 21.712, -15.896, h, 4.681)
    })
  },
} satisfies BuildingDetail
