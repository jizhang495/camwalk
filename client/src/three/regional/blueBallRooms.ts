import { panel } from '../blocks/botolphMasonry'
import { hearth, pendant, roundTable, settle } from '../blocks/petersfieldBars'
import { backBar } from '../blocks/regentShopRooms'
import { terrain, type Kit } from '../kit'
import { bay, counter, seat, tables } from './blueBallPlan'
import { pubSnug } from './kiteTaprooms'

// CAMRA records the two rooms, counter, panelled bench, balloon pictures and
// ring game. Its 2026 update reports few alterations under the new owners.
// https://camra.org.uk/pubs/blue-ball-inn-grantchester-131357
// Toby Joseph's photograph of the left room shows a fire and wooden boards.
// https://camra-phg.s3.eu-west-1.amazonaws.com/pub_guides/East%20Anglia.pdf#page=10
const oak = 'weatheredOak:#744d33'
const mahogany = '#5c372b'
const brass = 'metal:#bf994d'
const velvet = '#823e36'
const ceiling = 2.72

// Frame the shelf behind the counter, then follow its curved edge with
// short stave panels. Each tap stands on its own section of the worktop.
function servery(k: Kit) {
  k.at(4.13, 0, -5.36, 0, () => backBar(k, 2.01, mahogany))
  k.box(4.13, 0.38, -5.38, 2.04, 1, 0.34, oak)
  k.box(4.13, 2.25, -5.32, 2.13, 0.095, 0.42, oak)
  for (let i = 1; i < counter.length; i++) {
    const [x, z] = counter[i - 1],
      [u, v] = counter[i]
    const w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      k.box(0, 0.437, -0.221, w + 0.012, 1.11, 0.414, oak)
      k.box(0, 0.51, -0.01, w - 0.074, 0.74, 0.03, mahogany)
      k.box(0, 0.5, 0.01, w - 0.128, 0.66, 0.026, 'weatheredOak:#865033')
      k.box(0, 1.012, -0.216, w + 0.043, 0.1, 0.523, mahogany)
      k.box(0, 0.903, 0.015, w + 0.014, 0.035, 0.027, brass)
      if (i < 4 || i > 6) return
      k.box(0, 1.103, -0.133, 0.22, 0.081, 0.29, mahogany)
      k.cyl(0, 1.245, -0.117, 0.038, 0.061, 0.2, brass, 7)
      k.cyl(0, 1.415, -0.117, 0.041, 0.032, 0.16, i === 5 ? '#eddaba' : '#302022', 6)
      k.cyl(0, 1.297, -0.044, 0.091, 0.091, 0.043, brass, 10, Math.PI / 2)
      k.cyl(0, 1.297, -0.017, 0.074, 0.074, 0.015, ['#884235', '#3b5966', '#262323'][i - 4], 10, Math.PI / 2)
    })
  }
}

function balloon(k: Kit) {
  k.box(0, 0, 0, 0.72, 0.91, 0.035, mahogany)
  panel(k, 0, 0, 0.021, 0.647, 0.838, '#eadfce')
  panel(k, 0, 0, 0.025, 0.501, 0.666, '#95afbc')
  panel(k, 0, -0.26, 0.028, 0.501, 0.146, '#738057')
  k.cyl(0, 0.097, 0.033, 0.166, 0.166, 0.009, '#bd5536', 14, Math.PI / 2)
  k.box(0, 0.097, 0.04, 0.075, 0.327, 0.01, '#efd78d')
  for (const s of [-1, 1]) k.rod(0.094 * s, -0.025, 0.043, 0.038 * s, -0.145, 0.043, 0.006, mahogany, 4)
  panel(k, 0, -0.16, 0.044, 0.094, 0.063, mahogany)
}

// The ring hangs from the ceiling in front of the left wall hook.
function ringGame(k: Kit) {
  k.box(0, 1.58, 0.039, 0.19, 0.33, 0.078, oak)
  k.rod(0, 1.48, 0.07, 0, 1.55, 0.2, 0.014, brass, 6)
  k.rod(0, ceiling, 0.39, 0, 1.65, 0.39, 0.003, '#b9ab88', 4)
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5,
      b = ((i + 1) * Math.PI) / 5
    k.rod(
      0.078 * Math.sin(a),
      1.572 + 0.078 * Math.cos(a),
      0.39,
      0.078 * Math.sin(b),
      1.572 + 0.078 * Math.cos(b),
      0.39,
      0.009,
      brass,
      4
    )
  }
}

export function blueBallRooms(k: Kit, grade: (x: number, z: number) => number) {
  // A shallow step into the snug. Both rooms follow the walkable ground.
  terrain(k, () => {
    k.convexGround(
      [
        [0.2, 0],
        [5.53, 0],
        [5.53, -5.56],
        [0.39, -5.56],
      ],
      0.03,
      'weatheredOak:#664631'
    )
    k.convexGround(
      [
        [5.53, 0],
        [8.06, 0],
        [8.1, -3.82],
        [5.53, -3.82],
      ],
      0.091,
      'weatheredOak:#704c38'
    )
    k.convexGround(bay, 0.03, 'weatheredOak:#664631')
  })
  k.box(4.2, ceiling + 0.042, -2.8, 7.99, 0.084, 5.6, '#ded7bf')
  // Painted plaster above dark timber panelling.
  for (const [x, z, turn, w] of [
    [2.82, -5.61, 0, 5.12],
    [6.69, -3.87, 0, 2.83],
    [0.245, -2.82, 1, 5.6],
    [8.13, -1.93, -1, 3.86],
  ]) {
    k.at(x, 0, z, (turn * Math.PI) / 2, () => {
      k.box(0, 1.24, 0, w, 3, 0.14, 'render:#e3d5ba')
      k.box(0, 0.44, 0.077, w, 1.39, 0.047, oak)
      k.box(0, 1.15, 0.114, w, 0.085, 0.124, mahogany)
      for (let u = 0.1; u < w; u += 0.39) k.box(u - w / 2, 0.51, 0.114, 0.042, 1.22, 0.038, mahogany)
    })
  }
  for (const [x, z, depth] of [
    [5.665, -0.44, 0.56],
    [5.45, -3.98, 3.18],
  ]) {
    k.box(x, 1.25, z, 0.16, 3.02, depth, 'render:#deccae')
    k.box(x, 0.46, z, 0.181, 1.41, depth + 0.02, oak)
  }
  k.box(5.47, 2.49, -1.56, 0.22, 0.46, 1.75, mahogany)
  k.at(0, grade(4.15, -4.38), 0, 0, () => servery(k))
  k.at(0.41, grade(0.47, -3.32), -3.32, Math.PI / 2, () => hearth(k, ceiling, 'brick:#af7458'))
  k.at(0.355, 0, -1.78, Math.PI / 2, () => ringGame(k))
  k.at(1.55, grade(1.55, -5.18), -5.45, 0, () => settle(k, 2.24, velvet))
  k.at(seat[0], grade(...seat) + 0.061, seat[1], -Math.PI / 2, () => pubSnug(k, '#596444'))
  k.at(1.57, 1.85, -5.52, 0, () => balloon(k))
  k.at(6.65, 1.87, -3.78, 0, () => balloon(k))
  k.at(2.9, grade(2.9, 0.61), 0.61, Math.PI, () => settle(k, 1.3, velvet))
  const [x, z] = tables[2]
  k.at(x, grade(x, z), z, 0, () => roundTable(k, velvet))
  for (const [u, v] of [
    [2.4, -1.1],
    [3.93, -4.04],
    [7.01, -2.08],
  ])
    pendant(k, u, v, ceiling, '#456155')
}
