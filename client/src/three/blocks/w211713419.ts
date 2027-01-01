import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { gauged } from '../regional/bridgeLaneParts'
import { pitch, plate, rect, wall, type Point } from '../regional/magdaleneRiver'
import { origin, yaw } from '../regional/places/plans/fenDittonHall'
import { pierced, type Hole } from '../regional/quaysideParts'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Fen Ditton Village Hall, D08 B175. The south porch and gault brickwork
// are substantially unchanged between the 2006 appraisal and John Sutton's
// 2 September 2020 view, https://www.geograph.org.uk/photo/6590356.
const gault = 'stock:#fff7ce',
  trim = 'stone:#d0bfa1',
  arch = 'brick:#cd8559'
const roof = 'concreteTile:#564a3d',
  iron = 'enamel:#302d26',
  white = 'enamel:#f4f2e8'
const hallWidth = 15.69,
  depth = 8.58,
  eaves = 3.524,
  ridge = 6.586
const windows: Hole[] = [2.652, 6.208, 9.614, 13.416].map((x) => ({
  x,
  sill: 1.164,
  w: 1.522,
  h: 1.681,
  arch: 0.087,
}))

function transom(k: Kit, { x, sill, w, h, arch = 0 }: Hole) {
  const head = sill + h - arch,
    split = head - 0.36
  panel(k, x, head + arch / 2, -0.102, w, arch + 0.038, white)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.028), (head + sill) / 2, -0.076, 0.058, head - sill, 0.093, white)
    panel(k, x + (s * w) / 4, (head + split) / 2, -0.109, w / 2 - 0.032, head - split, 'plateGlass:#a3b5b2')
  }
  // Retain the obscured lower pane and the two clear opening lights.
  panel(k, x, (split + sill) / 2, -0.104, w - 0.074, split - sill, 'glass:#97a79e')
  for (const y of [head, split, sill]) k.box(x, y, -0.068, w, 0.069, 0.09, white)
  k.box(x, head - 0.182, -0.06, 0.053, 0.367, 0.085, white)
  k.box(x, sill - 0.032, -0.024, w + 0.108, 0.078, 0.237, white)
}

function frontage(k: Kit) {
  pierced(k, rect(0, -0.313, hallWidth, eaves), windows, gault, 0.123)
  for (const opening of windows) {
    gauged(k, opening, arch, 0.206)
    transom(k, opening)
  }
  // Inscription from the mapped hall. The exact line breaks are estimated.
  k.box(7.858, 2.151, 0.016, 1.19, 0.758, 0.046, 'castConcrete:#d7a782')
  for (const [i, text] of ['CHURCH OF ENGLAND HALL', 'FEN DITTON', 'ERECTED BY SUBSCRIPTION', '1913'].entries())
    k.sign(
      7.858,
      2.343 - i * 0.133,
      0.043,
      [1.092, 0.575, 1.06, 0.243][i],
      0.091,
      text,
      'transparent',
      '#875838',
      0,
      { border: false, height: 0.86 }
    )
  k.box(11.452, 2.586, 0.018, 0.656, 0.39, 0.045, 'enamel:#efe8d9')
  k.sign(11.452, 2.655, 0.043, 0.561, 0.153, 'PRIVATE', 'transparent', '#4a4034', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    border: false,
  })
  k.sign(11.452, 2.483, 0.043, 0.483, 0.121, 'PARKING', 'transparent', '#655b49', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    border: false,
  })
  for (const x of [4.473, 15.623]) {
    k.cyl(x, 1.621, 0.115, 0.048, 0.053, 3.597, iron, 8)
    for (const y of [0.24, 1.06, 2.409, 3.274]) k.cyl(x, y, 0.115, 0.064, 0.064, 0.068, iron, 8)
  }
}

function porch(k: Kit, a: Vec2, b: Vec2) {
  const peak = 4.023,
    shoulder = 2.752
  wall(k, a, b, (w) => {
    const half = w / 2
    const door = { x: 0, w: 1.242, sill: -0.041, h: 2.296, arch: 0.066 }
    pierced(
      k,
      [
        [-half, -0.39],
        [half, -0.39],
        [half, shoulder],
        [0, peak],
        [-half, shoulder],
      ],
      [door],
      gault,
      0.148
    )
    gauged(k, door, 'stock:#ebdac0', 0.186)
    k.box(0, 1.084, -0.159, 1.242, 2.342, 0.075, 'enamel:#d8d4c6')
    for (const s of [-1, 1]) {
      k.box(s * 0.589, 1.098, -0.077, 0.096, 2.306, 0.108, white)
      k.box(s * 0.441, 1.08, -0.098, 0.041, 2.112, 0.067, white)
      k.box(s * (half - 0.097), 1.211, 0.036, 0.195, 2.962, 0.103, gault)
      k.rod(s * (half + 0.11), shoulder - 0.077, 0.06, 0, peak + 0.046, 0.06, 0.076, trim, 7)
    }
    for (const y of [0.021, 0.945, 2.168]) k.box(0, y, -0.092, 1.158, 0.102, 0.073, white)
    k.box(-0.425, 1.094, -0.028, 0.027, 0.173, 0.063, 'metal:#988970')
    k.box(0, -0.085, 0.062, 1.438, 0.125, 0.506, 'stone:#9c9281')
    k.box(0, 2.839, 0.034, 0.381, 0.178, 0.117, iron)
    k.box(0, 2.839, 0.101, 0.34, 0.136, 0.071, 'glass:#d8c49b')
    k.box(0, peak + 0.046, 0, 0.249, 0.141, 0.241, trim)
    k.cyl(0, peak + 0.181, 0, 0.098, 0.063, 0.212, trim, 8)
    k.ball(0, peak + 0.306, 0, 0.126, 0.123, 0.126, trim)
  })
  const top: Point = [a[0] / 2, peak, a[1] / 2],
    back: Point = [a[0] / 2, peak, -0.81]
  pitch(k, [[a[0], shoulder, a[1]], [a[0], shoulder, -0.24], back, top], roof)
  pitch(k, [[b[0], shoulder, b[1]], [b[0], shoulder, -0.24], back, top], roof)
  k.rod(...top, ...back, 0.071, trim, 7)
  wall(k, [a[0], 0], a, (w) => k.box(0, 1.238, -0.101, w, 3.031, 0.202, gault))
}

// Only the high opening lights allow a glimpse inside. The venue hire
// listing describes the curtained mirror wall after the 2022 refurbishment.
function hall(k: Kit) {
  const span = hallWidth - 0.176
  k.box(span / 2, 3.426, -3.349, span, 0.094, 6.594, '#afa491')
  k.box(span / 2, 1.697, -6.628, span, 3.425, 0.096, '#776853')
  k.box(0.021, 1.697, -3.357, 0.104, 3.425, 6.573, '#776853')
  for (const x of [2.641, 6.233, 9.675, 13.203]) {
    k.box(x, 3.342, -3.289, 2.146, 0.089, 0.246, 'light:#ffedcd')
    k.box(x + 1.38, 3.271, -3.342, 0.114, 0.232, 6.52, 'weatheredOak:#876c52')
    for (let i = 0; i < 6; i++)
      k.box(
        x - 0.65 + i * 0.263,
        1.577,
        -6.516,
        0.278,
        3.144,
        0.128,
        i % 2 ? '#756453' : '#685745',
        0,
        i % 2 ? 0.21 : -0.21
      )
  }
}

function end(k: Kit, north: boolean) {
  const d = depth / 2
  const opening = { x: 0, sill: 2.427, w: 1.053, h: 2.347 }
  pierced(
    k,
    [
      [-d, -0.378],
      [d, -0.378],
      [d, eaves],
      [0, ridge],
      [-d, eaves],
    ],
    north ? [opening] : [],
    gault,
    0.135
  )
  if (north) {
    panel(k, 0, 3.611, -0.117, 1.04, 2.394, 'glass:#49555b')
    panel(k, 0, 2.916, -0.098, 0.982, 0.989, '#c0bdae')
    for (const x of [-0.494, 0.494]) k.box(x, 3.602, -0.068, 0.067, 2.38, 0.072, white)
    for (const y of [2.454, 3.401, 4.222, 4.75]) k.box(0, y, -0.065, 1.047, 0.074, 0.068, white)
    for (let i = 0; i < 5; i++) panel(k, 0, 5.433 + 0.074 * i, 0.017, 0.211, 0.048, '#29271f')
  }
  for (const s of [-1, 1]) {
    k.rod(s * (d + 0.066), eaves - 0.039, 0.024, 0, ridge + 0.051, 0.024, 0.081, trim, 6)
    for (let j = 0; j < 4; j++)
      k.box(s * (d + 0.021 * j), eaves - 0.477 + j * 0.07, 0.031, 0.31 + 0.042 * j, 0.075, 0.112, trim)
    k.box(s * (d + 0.063), eaves + 0.074, 0.014, 0.279, 0.577, 0.185, gault)
  }
}

function covering(k: Kit) {
  const middle = -depth / 2,
    run = depth / 2,
    left = -2.695,
    right = hallWidth + 0.071
  for (const z of [0.175, -depth - 0.175]) {
    pitch(
      k,
      [
        [left, eaves - 0.126, z],
        [right, eaves - 0.126, z],
        [right, ridge, middle],
        [left, ridge, middle],
      ],
      roof
    )
    k.rod(left, eaves - 0.129, z, right, eaves - 0.129, z, 0.067, iron, 9)
  }
  k.rod(left, ridge + 0.042, middle, right, ridge + 0.042, middle, 0.067, 'concreteTile:#9d8d78', 9)
  // Terracotta repairs along the lower courses over the middle windows.
  const patch = (x: number, t: number): Point => [x, eaves + 0.022 + (ridge - eaves) * t, -run * t]
  pitch(
    k,
    [patch(1.67, 0.014), patch(11.89, 0.014), patch(11.89, 0.126), patch(1.67, 0.126)],
    'plainClay:#934626'
  )
}

export default {
  id: 'w211713419',
  name: 'Fen Ditton Village Hall',
  aliases: ['Fen Ditton Church Hall'],
  view: [3532.954, -2038.921, 3523.786, -2041.156, 2.381],
  wall: gault,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    if (b.points.length !== 6) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      frontage(k)
      porch(k, [-2.612, 2.064], [0, 0])
      k.at(hallWidth, 0, -depth / 2, Math.PI / 2, () => end(k, true))
      k.at(-2.612, 0, -depth / 2, -Math.PI / 2, () => end(k, false))
      k.box(6.54, 1.643, -depth + 0.092, 18.301, 3.793, 0.184, gault)
      k.box(-1.306, 1.706, -0.081, 2.612, 3.669, 0.162, gault)
      hall(k)
      covering(k)
    })
    return true
  },
} satisfies BuildingDetail
