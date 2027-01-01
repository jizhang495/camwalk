import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { front300 } from '../regional/places/plans/sciencePark300'
import { lobby, openPlan, stair } from './sciencePark300Office'
import { eaves, frame, hip } from './sciencePark300Parts'
import { doors } from './scienceParkNorthParts'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const wall = 'stock:#d4ac79',
  roof = 'slate:#878685',
  belt = 'brick:#805a43'
const corners: Vec2[] = [
  [-12.082, -5.568],
  [-0.307, -4.82],
  [0, 0],
  [9.047, 0],
  [9.318, -4.897],
  [22.448, -4.761],
  [36.308, -18.369],
  [26.662, -28.548],
  [16.969, -19.018],
  [12.4, -19.038],
  [12.098, -22.112],
  [-1.702, -22.212],
  [-1.911, -19.468],
  [-6.205, -19.369],
  [-16.023, -29.404],
  [-25.596, -20.149],
]
const top = 9.117

function pier(k: Kit, l: number, r: number) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, 3.091, -0.109, w, 6.875, 0.218, wall)
  k.box(x, 0.121, 0.008, w, 0.873, 0.059, belt)
  k.box(x, 4.77, -0.268, w + 0.025, 2.771, 0.111, 'render:#e9e5db')
  for (const y of [0.76, 2.494, 3.514]) k.box(x, y, 0.012, w, 0.075, 0.069, belt)
}

// Dark full-height glazing with a narrow opening light at the head.
// A pale inner skirt covers the raised floor between the two rooms.
function opening(k: Kit, l: number, r: number, lights: number, entry = false) {
  const w = r - l,
    x = (l + r) / 2
  k.box(x, 3.178, -0.141, w, 0.874, 0.096, 'metal:#3f4b4c')
  k.box(x, 3.761, -0.217, w, 0.691, 0.096, 'render:#e0ded7')
  k.box(x, 6.323, -0.108, w, 0.426, 0.206, frame)
  if (entry) {
    k.at(l, 0.081, -0.122, 0, () => glazing(k, w, 2.769, lights, clear, frame))
    k.at(0, 0.081, -0.019, 0, () => doors(k, x, frame, 2.267))
  } else {
    k.box(x, 0.186, -0.086, w, 1.012, 0.168, belt)
    k.box(x, 0.673, -0.078, w, 0.184, 0.168, wall)
    ribbon(k, l, r, 0.757, 2.86, lights, frame)
  }
  k.at(l, 3.597, -0.047, 0, () => glazing(k, w, 2.598, lights, clear, frame))
  for (const y of [1.942, 2.379, 3.552, 4.466, 5.706])
    if (!entry || y > 2.3) k.box(x, y, 0.008, w, 0.053, 0.084, frame)
  for (let i = 0; i <= lights; i++) k.box(l + (i * w) / lights, 3.21, 0.004, 0.054, 0.874, 0.098, frame)
}

function pipe(k: Kit, x: number) {
  k.cyl(x, 3.274, 0.055, 0.056, 0.056, 6.524, frame, 6)
  k.rod(x, 6.183, 0.055, x, 6.442, 0.376, 0.066, frame, 6)
}

function first(k: Kit, w: number) {
  pier(k, 0, 1.493)
  opening(k, 1.493, 4.249, 2)
  pier(k, 4.249, 5.582)
  opening(k, 5.582, 10.025, 4, true)
  pipe(k, 4.896)
  pier(k, 10.025, w)
  k.box(7.814, -0.059, -1.654, 4.829, 0.302, 3.339, 'flags:#a29a89')
  k.box(7.814, 1.479, -3.271, 4.816, 3.323, 0.184, 'render:#d7cbb7')
  for (const x of [5.438, 10.174]) k.box(x, 1.513, -1.674, 0.153, 3.307, 3.269, wall)
  k.box(7.814, 3.078, -1.668, 4.818, 0.167, 3.265, 'render:#e3dccf')
}

function office(k: Kit, w: number, count: number) {
  const step = w / count
  pier(k, 0, 0.712)
  for (let i = 0; i < count; i++) {
    const x = i * step
    opening(k, x + 0.712, x + step - 0.712, Math.max(2, Math.round((step - 1.424) / 1.222)))
    pier(k, x + step - 0.712, i + 1 === count ? w : x + step + 0.712)
  }
}

const stairHalf = 3.237,
  recess = 1.218
function end(k: Kit, w: number) {
  const l = w / 2 - stairHalf,
    r = w / 2 + stairHalf
  k.at(0, 0, -recess, 0, () => pier(k, 0, l))
  k.at(r, 0, -recess, 0, () => pier(k, 0, w - r))
  for (const x of [0.106, w - 0.106]) k.box(x, 3.09, -0.641, 0.203, 6.877, 1.313, wall)
  k.box(w / 2, 6.443, -0.614, w, 0.136, 1.315, 'render:#d6cfc1')
  k.at(l, 0, 0, 0, () => stair(k, r - l))
}

// Keep the open office slab behind the recessed brickwork and out of
// the two glazed stairwells. The outer roof still covers both returns.
const upper = corners.flatMap((a, i) => {
  if (i === 2 || i === 3 || i === 7 || i === 15) return []
  if (i !== 6 && i !== 14) return [a]
  const [x, z] = corners[i + 1]
  const dx = x - a[0],
    dz = z - a[1],
    w = Math.hypot(dx, dz)
  const point = (u: number, d: number): Vec2 => [a[0] + (dx * u + dz * d) / w, a[1] + (dz * u - dx * d) / w]
  const l = w / 2 - stairHalf,
    r = w / 2 + stairHalf
  return [
    point(0.082, recess + 0.061),
    point(l, recess + 0.061),
    point(l, 3.527),
    point(r, 3.527),
    point(r, recess + 0.061),
    point(w - 0.082, recess + 0.061),
  ]
})

function entrance(k: Kit, w: number) {
  const x = w / 2
  pier(k, 0, 1.481)
  pier(k, w - 1.481, w)
  lobby(k, w)
  k.tri([0, eaves, 0], [w, eaves, 0], [x, top, 0], 'metal:#e1e1d8')
  for (const a of [0.913, w - 0.913]) {
    k.cyl(a, 2.642, 0.058, 0.168, 0.168, 0.114, frame, 12, Math.PI / 2)
    k.box(a, 2.622, 0.117, 0.235, 0.103, 0.022, 'light:#d3d9d6')
  }
  for (const u of [0, w]) k.rod(u, eaves, 0.068, x, top, 0.068, 0.163, 'metal:#e0ded6', 6)
}

// Hips over the two wings rise to short sections of level roof.
// The narrow gable on the forecourt continues back into the central link.
function crown(k: Kit) {
  const inner: Vec2 = [4.524, -9.314],
    tip: Vec2 = [4.524, 0]
  const high: Vec2[] = [
    [-10.133, -9.673],
    inner,
    tip,
    tip,
    inner,
    [20.741, -8.999],
    [30.393, -18.476],
    [26.556, -22.525],
    [18.688, -14.79],
    [8.573, -14.835],
    [8.27, -17.92],
    [2.207, -17.964],
    [2.007, -15.337],
    [-7.94, -15.108],
    [-16.106, -23.454],
    [-19.692, -19.987],
  ]
  hip(k, corners, high, top, roof, 2)
  deck(
    k,
    high.filter((_, i) => i !== 2 && i !== 3 && i !== 4),
    top,
    'metal:#827f78'
  )
  k.rod(inner[0], top, inner[1], tip[0], top, tip[1], 0.084, roof, 6)
}

export default {
  id: 'w33831192',
  name: '300 Cambridge Science Park',
  view: [1667.803, -3127.096, 1680.232, -3153.567, 4.644],
  wall,
  roof: '#878685',
  eaves,
  roofRise: top - eaves,
  mass(k) {
    k.at(...front300, () => {
      corners.forEach((a, i) =>
        along(k, a, corners[(i + 1) % corners.length], (w) => {
          if (i === 0) first(k, w)
          else if (i === 2) entrance(k, w)
          else if (i === 6 || i === 14) end(k, w)
          else if (i === 1 || i === 3) office(k, w, 1)
          else if (i === 9 || i === 11) pier(k, 0, w)
          else if (i === 5 || i === 15) {
            office(k, w, 3)
            pipe(k, 0.424)
          } else if (i === 7 || i === 13) {
            office(k, w, 2)
            pipe(k, 0.498)
          } else if (i === 10) {
            office(k, w, 3)
            pipe(k, 3.889)
            pipe(k, w - 3.902)
          } else office(k, w, Math.max(1, Math.round(w / 5.109)))
        })
      )
      openPlan(k, corners, upper)
      crown(k)
    })
    return true
  },
} satisfies BuildingDetail
