import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { sheet } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'

const wall = 'render:#fffcf6',
  floor = 'flags:#d6cebe',
  rail = 'wood:#ba8254'
const rise = 1.24,
  upper = 3 * rise,
  height = 6.625

export function guard(k: Kit, w: number, h: number, finish = rail) {
  const n = Math.ceil(w / 0.952)
  for (let i = 0; i <= n; i++) {
    const x = (w * i) / n,
      y = (h * i) / n
    k.box(x, y + 0.512, 0.001, 0.035, 1.081, 0.037, silver)
    for (const d of [0.254, 0.835]) k.box(x, y + d, 0.028, 0.099, 0.041, 0.047, silver)
  }
  sheet(
    k,
    [
      [0, 0.103, 0],
      [w, h + 0.103, 0],
      [w, h + 1.007, 0],
      [0, 1.007, 0],
    ],
    clear
  )
  k.rod(0, 1.083, 0, w, h + 1.083, 0, 0.032, finish, 7)
}

// Each flight has eight stone risers. The upper steps are visible
// from below, with a dark folded channel on either side.
function flight(k: Kit, d: number) {
  const tread = d / 8,
    riseAngle = Math.atan2(rise, d)
  k.box(0, rise / 2 - 0.049, -d / 2, 1.214, 0.199, Math.hypot(d, rise), wall, riseAngle)
  for (let i = 0; i < 8; i++) {
    const y = ((i + 1) * rise) / 8
    k.box(0, y - 0.082, -(i + 0.49) * tread, 1.159, 0.164, tread + 0.013, 'stone:#585555')
    k.box(0, y, -i * tread, 1.172, 0.018, 0.071, silver)
  }
  for (const s of [-1, 1]) {
    k.box(s * 0.591, rise / 2 - 0.049, -d / 2, 0.063, 0.284, Math.hypot(d, rise), charcoal, riseAngle)
    k.at(0.593 * s, 0.034, 0, Math.PI / 2, () => guard(k, d, rise))
  }
}

function stair(k: Kit) {
  k.at(-2.146, 0, 3.489, 0.6384, () => flight(k, 2.082))
  k.at(-2.905, rise, 0.856, -Math.PI / 2, () => flight(k, 2.19))
  k.at(-0.113, 2 * rise, 1.46, Math.PI, () => flight(k, 2.184))
  const landing: Vec2[] = [
    [-3.868, 2.176],
    [-2.905, 1.46],
    [-2.905, 0.251],
    [-4.347, 0.251],
    [-4.347, 1.551],
  ]
  deck(k, landing, rise, 'stone:#585555')
  landing.slice(2).forEach((a, i) => {
    const b = landing[(i + 3) % landing.length]
    along(k, a, b, (w) => {
      k.box(w / 2, rise - 0.121, -0.057, w, 0.242, 0.127, charcoal)
      k.at(0, rise, 0, 0, () => guard(k, w, 0))
    })
  })
  k.box(-0.116, 2 * rise - 0.133, 0.856, 1.207, 0.266, 1.209, 'stone:#555454')
  k.box(0.625, 1.293, 0.773, 0.212, 2.586, 1.433, wall)
}

function door(k: Kit, x: number, y: number) {
  k.box(x, y + 1.067, 0.024, 1.447, 2.134, 0.097, wall)
  k.box(x, y + 1.032, 0.082, 1.379, 2.064, 0.044, 'matte:#3e3d42')
  panel(k, x, y + 1.138, 0.109, 0.19, 1.323, 'glass:#556573')
  k.box(x, y + 0.114, 0.114, 1.352, 0.212, 0.037, 'metal:#c5b999')
  k.box(x + 0.209, y + 1.147, 0.17, 0.038, 0.393, 0.064, silver)
  k.box(x - 0.433, y + 2.012, 0.131, 0.259, 0.082, 0.091, silver)
}

function landing(k: Kit, curve: Vec2[]) {
  const edge: Vec2[] = [
    [-4.409, 0.137],
    [0.677, 0.137],
    [0.677, 3.681],
    [-0.724, 3.681],
    [-0.724, 4.288],
    [-1.678, 4.288],
    [-4.414, 2.372],
  ]
  const rim: Vec2[] = [
    ...edge,
    [-4.421, 2.868],
    ...curve.slice(3),
    [4.546, 10.417],
    [4.546, 0.051],
    [-4.409, 0.051],
  ]
  deck(k, rim, upper, floor)
  deck(k, rim, upper - 0.252, wall, true)
  edge.slice(1).forEach((q, i) =>
    along(k, edge[i], q, (w) => {
      k.box(w / 2, upper - 0.113, 0, w, 0.247, 0.058, wall)
      if (i !== 2) k.at(0, upper, 0.014, 0, () => guard(k, w, 0))
    })
  )
  // Separate lengths of flex give the spiral of clear pendant lights.
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      x = -1.597 + 0.548 * Math.sin(a),
      z = 2.234 - 0.527 * Math.cos(a)
    const y = 2.127 + i * 0.519
    k.cyl(x, height - 0.021, z, 0.091, 0.083, 0.042, charcoal, 8)
    k.cyl(x, (height + y) / 2, z, 0.009, 0.009, height - y, charcoal, 4)
    k.ball(x, y, z, 0.158, 0.158, 0.158, clear)
    k.cyl(x, y + 0.122, z, 0.061, 0.056, 0.038, rail, 6)
    k.ball(x, y + 0.041, z, 0.033, 0.045, 0.033, 'light:#fff0d6')
  }
}

export function hall(k: Kit, curve: Vec2[]) {
  const footprint: Vec2[] = [[-5.663, -0.072], ...curve, [4.541, 10.423], [4.541, -0.072]]
  deck(k, footprint, 0, floor)
  deck(k, footprint, height, wall, true)
  k.box(-0.034, height / 2, -0.071, 9.089, height, 0.162, wall)
  k.box(-4.511, height / 2, 1.62, 0.166, height, 3.31, wall)
  k.box(-5.102, height / 2, 0.824, 1.223, height, 0.127, wall)
  k.box(4.465, height / 2, 5.155, 0.166, height, 10.566, wall)
  k.box(2.642, 1.676, 1.596, 0.183, 3.436, 1.333, wall)
  k.box(2.677, 2.918, 1.337, 0.647, 1.039, 2.627, wall)
  for (const y of [0, upper]) {
    door(k, 1.586, y)
    k.at(-4.415, 0, 1.526, Math.PI / 2, () => door(k, 0, y))
    k.at(4.377, 0, 1.504, -Math.PI / 2, () => door(k, 0, y))
  }
  for (const x of [-0.959, 1.783, 3.337])
    for (const z of [1.254, 3.428, 5.334]) k.cyl(x, height - 0.013, z, 0.066, 0.074, 0.028, charcoal, 7)
  stair(k)
  landing(k, curve)
}
