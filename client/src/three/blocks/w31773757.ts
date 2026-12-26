import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { hip, panel } from './pembrokeCourts'

// Marshall Sisson, 1957–58. Each of the three groups of five sashes has
// its own stone portal and the upper two sill lines continue between bays.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4240783.html
const brick = 'stock:#d7d1ba'
const dress = 'portland:#e6d4b3'
const copper = 'metal:#85b7a9'
const paint = '#eae8da'

function sash(k: Kit, x: number, y: number, h: number, raised: boolean) {
  const w = 1.032
  k.box(x, y, 0.034, w + 0.211, h + 0.214, 0.092, '#807969')
  panel(k, x, y, 0.088, w + 0.101, h + 0.105, paint)
  panel(k, x, y, 0.097, w, h, 'glass:#536370')
  for (const s of [-1, 1]) panel(k, x + (s * w) / 6, y, 0.109, 0.042, h, paint)
  const lift = raised ? 0.233 : 0
  for (const j of [-1, 0, 1]) {
    panel(k, x, y + (j * h) / 4 + (j < 1 ? lift : 0), 0.115, w, j ? 0.039 : 0.074, paint)
  }
  if (raised) panel(k, x, y - h / 2 + lift / 2, 0.119, w, lift, '#35322c')
  k.box(x, y - h / 2 - 0.097, 0.091, w + 0.312, 0.121, 0.166, dress)
}

function portal(k: Kit, x: number) {
  k.box(x, 1.328, 0.039, 1.68, 2.7, 0.12, '#3f3830')
  for (const s of [-1, 1]) {
    const u = x + 0.347 * s
    panel(k, u, 1.049, 0.107, 0.654, 1.404, '#554335')
    panel(k, u, 0.603, 0.115, 0.491, 0.296, '#402f27')
    panel(k, u, 1.277, 0.113, 0.511, 0.831, 'glass:#433d38')
    panel(k, u, 2.154, 0.112, 0.657, 0.732, 'glass:#343537')
    k.box(x + s * 0.092, 1.263, 0.139, 0.04, 0.293, 0.052, 'metal:#b4a17b')
    for (let j = 0; j < 5; j++)
      k.box(x + s * 0.999, 0.322 + 0.513 * j, 0.094, j % 2 ? 0.562 : 0.644, 0.483, 0.179, dress)
  }
  k.box(x, 2.946, 0.087, 2.671, 0.594, 0.199, dress)
  k.box(x, 2.904, 0.151, 0.561, 0.791, 0.117, 'portland:#d9c7a4')
  // Three receding stone risers kept inside the mapped doorway clearance.
  k.box(x, 0.058, 0.06, 2.868, 0.118, 0.364, 'portland:#b1a38e')
  k.box(x, 0.172, 0.06, 2.286, 0.118, 0.284, 'portland:#c3b59f')
  k.box(x, 0.288, 0.06, 1.799, 0.118, 0.186, dress)
}

export default {
  id: 'w31773757',
  name: 'Orchard Building lawn front, Pembroke College',
  view: [191.989, 206.949, 217.299, 194.834, 5.225],
  wall: brick,
  roof: copper,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    const lawn = w > 35 && x < 220
    const bays = w > 35 ? 15 : 2
    k.box(0, 0.251, 0.047, w, 0.503, 0.113, dress)
    for (const y of [3.269, 4.094, 7.142, h - 0.442]) k.box(0, y, 0.044, w, 0.122, 0.126, dress)
    k.box(0, h - 0.104, 0.062, w, 0.196, 0.25, 'metal:#4e645e')
    k.box(0, h - 0.261, 0.074, w, 0.132, 0.202, dress)
    for (let i = 0; i < bays; i++) {
      const u = i - (bays - 1) / 2
      const a = u * (bays === 2 ? 4.857 : 2.527)
      if (lawn && u % 5 === 0) portal(k, a)
      else sash(k, a, 1.944, 1.724, false)
      sash(k, a, 5.064, 1.718, i === 4 || i === 11)
      sash(k, a, 8.027, 1.554, i === 7 || i === 9)
    }
    if (w > 35 && !lawn) {
      // Additional circular vents flank the three stair positions on
      // the service side. The lower brick is protected by a stone band.
      k.box(0, 0.593, 0.052, w, 0.276, 0.182, dress)
      for (const u of [-5, 0, 5])
        for (const s of [-1, 1]) {
          const a = (u + 0.5 * s) * 2.527
          for (const y of [2.391, 5.373]) {
            k.cyl(a, y, 0.046, 0.224, 0.224, 0.121, 'stock:#a08e79', 12, Math.PI / 2)
            k.cyl(a, y, 0.115, 0.162, 0.162, 0.049, paint, 12, Math.PI / 2)
            panel(k, a, y, 0.142, 0.316, 0.035, '#887869')
          }
          panel(k, a, 0.229, 0.114, 0.253, 0.168, '#645d53')
        }
    }
    if (!lawn) {
      const u = z > 200 ? w / 2 - 0.208 : -w / 2 + 0.208
      k.cyl(u, h / 2, 0.143, 0.059, 0.059, h, 'metal:#505c57', 8)
    }
    return true
  },
  extra(k, _, h) {
    k.at(221.965, 0, 192.671, Math.atan2(-0.902, 0.432), () => {
      hip(k, 40.174, 10.984, h, 1.472, copper)
      // Fine raised joints in the shallow copper covering.
      const slope = Math.atan2(1.472, 5.492)
      for (let j = -13; j <= 13; j++)
        for (const s of [-1, 1]) {
          k.box(j * 1.054, h + 0.752, s * 2.734, 0.038, 0.047, 5.667, 'metal:#709d92', s * slope)
        }
      k.box(-12.466, h + 1.237, 0.142, 1.084, 2.413, 0.89, dress)
      k.box(-12.466, h + 2.427, 0.142, 1.24, 0.168, 1.073, 'portland:#998974')
      for (const s of [-1, 1])
        k.cyl(-12.466 + s * 0.247, h + 2.725, 0.142, 0.13, 0.159, 0.493, 'metal:#69736b', 8)
    })
  },
} satisfies BuildingDetail
