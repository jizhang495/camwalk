import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bay, front306 } from '../regional/places/plans/sciencePark300'
import { eaves, frame, hip, stone } from './sciencePark300Parts'
import { desks, entrance } from './sciencePark306Office'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#d7b67f',
  roof = 'slate:#6f675c'
const left: Vec2 = [38.676, -18.65],
  turn: Vec2 = [34.691, -20.374]
const ring: Vec2[] = [
  [0, 0],
  [45.365, 0],
  [55.962, -24.496],
  [43.42, -29.921],
  [36.6, -13.57],
  [13.941, -13.583],
  [13.558, -37.194],
  [0.134, -37.271],
]

function bands(k: Kit, w: number, office = false) {
  k.box(w / 2, 1.749, -0.184, w + 0.025, 4.147, 0.291, wall)
  k.box(w / 2, 0.054, -0.024, w + 0.096, 0.451, 0.128, stone)
  k.box(w / 2, 6.305, -0.175, w + 0.025, 0.462, 0.285, wall)
  const n = Math.max(2, Math.round((w - 0.887) / 1.262))
  ribbon(k, 0.432, w - 0.432, 0.832, 2.689, n, frame)
  k.box(w / 2, 0.773, 0.053, w - 0.735, 0.096, 0.182, stone)
  if (office) {
    k.at(0.423, 3.799, -0.038, 0, () => glazing(k, w - 0.846, 2.295, n, clear, frame))
    k.box(w / 2, 3.645, -0.387, w, 0.528, 0.147, 'render:#e2e1dc')
    for (let i = 0; i <= n; i += 3) {
      const x = 0.417 + (i * (w - 0.834)) / n
      k.box(x, 4.936, -0.287, 0.249, 2.538, 0.234, 'render:#e5e4dc')
      if (i % 9 === 3) k.box(x - 1.812, 5.721, -0.143, 3.417, 0.697, 0.064, 'matte:#bfbbb3')
    }
  } else ribbon(k, 0.423, w - 0.423, 3.799, 6.098, n, frame)
  for (const x of [0.196, w - 0.196]) k.box(x, 4.954, -0.168, 0.444, 2.573, 0.305, wall)
  k.box(w / 2, 3.793, 0.016, w - 0.652, 0.091, 0.166, frame)
}

// The roof follows the U of the earlier offices. It descends into
// the dark flat-topped entrance wing, still clear of the opposite eaves.
function hips(k: Kit) {
  const a: Vec2 = [7.024, -6.788],
    b: Vec2 = [41.012, -6.791],
    c: Vec2 = [47.037, -20.967],
    d: Vec2 = [6.884, -30.452]
  hip(k, ring, [a, b, c, c, b, a, d, d], 9.435, roof)
  for (const [l, r] of [
    [a, b],
    [b, c],
    [a, d],
  ])
    k.rod(l[0], 9.472, l[1], r[0], 9.472, r[1], 0.085, roof, 6)
}

export default {
  id: 'w33831197',
  name: '306 Cambridge Science Park',
  aliases: ['Cambridge Mechatronics'],
  view: [1578.112, -3196.897, 1600.733, -3203.722, 4.121],
  wall,
  roof: '#6f675c',
  eaves,
  roofRise: 9.435 - eaves,
  mass(k) {
    k.at(...front306, () => {
      for (const i of [0, 1, 2, 5, 6, 7])
        along(k, ring[i], ring[(i + 1) % ring.length], (w) => bands(k, w, i === 5 || i === 7))
      along(k, ring[3], left, (w) => bands(k, w))
      along(k, left, turn, (w) => bands(k, w))
      along(k, bay[4], ring[5], (w) => bands(k, w))
      entrance(k, turn, left)
      k.at(0, 3.411, 0, 0, () => desks(k))
      hips(k)
    })
    return true
  },
} satisfies BuildingDetail
