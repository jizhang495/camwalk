import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, elevation, masonry, mix, opening, panel, sheet } from './botolphMasonry'
import { both, pitch } from './sidneyCourts'
import type { BuildingDetail } from './types'

const limestone = 'portland:#eee9dd',
  trim = 'portland:#f9f3eb'
const zinc = 'metal:#777b80',
  bronze = 'metal:#59473b',
  oak = '#70482d'
const wall = 3.35,
  verge = 3.674,
  peak = 5.694

function light(k: Kit, w: number, base: number, boss: boolean) {
  const o = opening(0, w - 0.259, 0.398, 3.005, 0.119)
  masonry(k, w, base, 3.574, limestone, [o])
  panel(k, 0, 1.701, -0.117, o.w, 2.609, 'glass:#343c42', 1, 0.591)
  for (const s of both) {
    panel(k, s * (o.w / 2 - 0.028), 1.698, -0.082, 0.058, 2.609, oak)
    k.box(0, 1.701 + s * 1.271, -0.061, o.w, 0.068, 0.116, bronze)
  }
  k.box(0, 1.307, -0.068, o.w, 0.028, 0.052, 'metal:#9a9b91')
  k.box(0, 0.357, 0.015, w - 0.163, 0.106, 0.17, zinc)
  if (boss) {
    k.cyl(0, 3.277, 0.03, 0.117, 0.117, 0.082, trim, 10, Math.PI / 2)
    k.box(-w / 2, 1.872, 0.027, 0.13, 3.213, 0.12, trim)
    k.box(-w / 2, 3.412, 0.035, 0.211, 0.104, 0.18, limestone)
  }
  k.box(0, 3.577, 0.012, w + 0.067, 0.135, 0.171, trim)
  k.box(0, verge, 0.011, w + 0.073, 0.046, 0.174, zinc)
}

function end(k: Kit, w: number, front: boolean) {
  k.tri([-w / 2, wall, 0], [w / 2, wall, 0], [0, peak, 0], limestone)
  for (const s of both) {
    const rise = peak - wall
    k.box(
      (s * w) / 4,
      (wall + peak) / 2,
      0.039,
      Math.hypot(w / 2, rise) + 0.149,
      0.173,
      0.223,
      trim,
      0,
      0,
      -s * Math.atan2(rise, w / 2)
    )
  }
  if (front) {
    k.cyl(0, 4.491, 0.018, 0.363, 0.363, 0.124, bronze, 20, Math.PI / 2)
    k.cyl(0, 4.491, 0.089, 0.326, 0.326, 0.018, 'glass:#68787c', 20, Math.PI / 2)
  } else {
    // The opposite gable is a fan of tall glazed panels with a pale
    // centre pane, seen over the low screen and the pergola.
    const step = w * 0.12
    for (let i = -2; i <= 2; i++) {
      const left = (i - 0.5) * step,
        right = (i + 0.5) * step
      const y = (x: number) => peak - 0.263 - Math.abs(x) * 0.511
      sheet(
        k,
        [left, 3.431, 0.021],
        [right, 3.431, 0.021],
        [right, y(right), 0.021],
        [left, y(left), 0.021],
        i ? 'glass:#3a4546' : 'glass:#b5c6bf'
      )
      k.box(left, (y(left) + 3.424) / 2, 0.076, 0.087, y(left) - 3.424, 0.149, trim)
    }
  }
}

function wing(k: Kit, w: number, base: number, s: number) {
  masonry(k, w, base, wall, limestone)
  const x = s * (w / 2 - 0.582)
  k.box(x, 3.498, -0.129, 1.096, 0.369, 0.305, limestone)
  k.box(x, 3.708, -0.119, 1.175, 0.074, 0.354, zinc)
  for (let i = 0; i < 6; i++) {
    const y = 0.636 + i * 0.431,
      u = s * (-w / 2 + 0.717)
    panel(k, u, y, 0.015, 0.686, 0.037, '#aa9e89')
    panel(k, u - s * 0.092, y + 0.099, 0.026, 0.501, 0.149, trim)
  }
}

export default {
  id: 'w147456517',
  name: 'Sidney Sussex, William Mong Hall garden bow',
  view: [227, -341.6, 222.51, -351.73, 3.4],
  wall: limestone,
  roof: zinc,
  eaves: wall,
  roofRise: peak - wall,
  mass(k, site) {
    const p = site.points
    const porch = mix(p[14], p[13], 0.668)
    elevation(k, site, p[14], porch, (w, base) => {
      const o = opening(0, w - 0.341, 0.081, 2.892, 0.33)
      masonry(k, w, base, wall, limestone, [o])
      panel(k, 0, 1.484, -0.329, o.w, 2.823, 'glass:#3f4240', 1, 0.502)
      for (const u of [-1.23, 0.124, 1.295]) k.box(u, 1.483, -0.288, 0.085, 2.814, 0.087, oak)
      k.box(0, 0.119, -0.246, o.w, 0.176, 0.138, oak)
      k.box(0, 0.022, -0.053, w, 0.145, 0.526, 'flags:#d4ccbd')
      k.box(-w / 2 + 1.316, (base + 2.964) / 2, 0.049, 0.238, 2.964 - base, 0.343, trim)
      k.box(0, 3.122, -0.016, w, 0.446, 0.387, trim)
      k.box(0, 3.354, 0.045, w, 0.063, 0.319, zinc)
    })
    elevation(k, site, porch, p[13], (w, base) => wing(k, w, base, -1))
    elevation(k, site, p[7], p[6], (w, base) => wing(k, w, base, 1))

    const focus = mix(p[13], p[7], 0.5)
    for (let i = 13; i > 7; i--) {
      elevation(k, site, p[i], p[i - 1], (w, base) => light(k, w, base, true))
      pitch(k, p[i], p[i - 1], focus, focus, 3.676, 4.117, zinc)
      k.rod(...at(p[i], 3.699), ...at(focus, 4.135), 0.027, 'metal:#a4a7a6', 6)
    }
    const a = mix(p[14], p[13], 0.769),
      b = mix(p[7], p[6], 0.715)
    const c = mix(p[0], p[1], 0.295),
      d = mix(p[4], p[5], 0.629)
    const front = mix(a, b, 0.5),
      rear = mix(c, d, 0.5)
    elevation(k, site, a, b, (w) => end(k, w, true))
    elevation(k, site, d, c, (w) => end(k, w, false))
    pitch(k, c, a, rear, front, wall, peak, zinc)
    pitch(k, b, d, front, rear, wall, peak, zinc)
    // A low roof around the gabled hall covers the gallery, side wings
    // and rear service bays. The bow carries its own shallow zinc roof.
    const centre = mix(front, rear, 0.5)
    for (let i = 0; i < p.length; i++) {
      if (i > 7 && i <= 13) continue
      const next = i === 0 ? p.length - 1 : i - 1
      const start = p[i]
      k.tri(at(start, wall), at(p[next], wall), at(centre, wall), zinc)
    }
    k.tri(at(p[13], wall), at(p[7], wall), at(centre, wall), zinc)
    for (const [i, j] of [
      [15, 14],
      [0, 15],
      [1, 0],
      [2, 1],
      [4, 3],
    ]) {
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, wall, limestone))
    }
    elevation(k, site, p[5], p[4], (w, base, grade) => {
      const bottom = grade(0) + 0.103
      const door = opening(0, 1.047, bottom, bottom + 2.227, 0.21)
      masonry(k, w, base, wall, limestone, [door])
      panel(k, 0, bottom + 1.114, -0.204, door.w, 2.229, oak, 0.779, 0.544)
      k.box(-0.364, bottom + 1.104, -0.139, 0.057, 0.274, 0.079, bronze)
      k.box(0, bottom - 0.086, -0.043, 1.345, 0.169, 0.447, 'flags:#c6baa9')
      k.box(0, 2.932, 0.477, w, 0.107, 1.155, zinc)
      for (const x of [-0.861, 0, 0.861]) k.box(x, 2.882, 0.614, 0.053, 0.074, 1.267, zinc)
    })
    elevation(k, site, p[3], p[2], (w, base) => {
      const holes = [opening(-w * 0.247, 1.67, 0.588, 2.771), opening(w * 0.247, 1.67, 0.588, 2.771)]
      masonry(k, w, base, wall, limestone, holes)
      for (const o of holes) {
        panel(k, o.x, 1.679, -0.152, o.w, 2.184, 'glass:#404c55')
        k.box(o.x, 1.674, -0.118, 0.085, 2.184, 0.103, bronze)
        k.box(o.x, 0.543, 0.012, o.w + 0.12, 0.127, 0.164, trim)
      }
      for (let j = -11; j <= 11; j++) k.box(j * 0.181, 1.403, 0.049, 0.044, 2.764, 0.064, zinc)
      k.box(0, 2.791, 0.048, 4.239, 0.101, 0.094, zinc)
      k.box(0, wall, 0.009, w, 0.104, 0.129, zinc)
    })
    const cone = mix(p[2], p[3], 0.5)
    for (const [i, j] of [
      [4, 3],
      [3, 2],
      [2, 1],
    ])
      pitch(k, p[i], p[j], rear, rear, wall, 4.261, zinc)
    k.rod(...at(cone, 3.368), ...at(rear, 4.282), 0.033, 'metal:#999d9d', 6)
    elevation(k, site, p[6], p[5], (w, base) => {
      masonry(k, w, base, wall, limestone)
      k.box(0, wall, 0.019, w, 0.126, 0.166, zinc)
      for (const s of both) {
        const x = s * (w / 2 - 0.792)
        k.box(x, (base + wall) / 2, 0.034, 0.532, wall - base, 0.119, trim)
        k.box(x - s * 0.397, (base + wall) / 2, 0.034, 0.072, wall - base, 0.099, zinc)
      }
      for (const x of [-3.574, 0, 3.574]) {
        panel(k, x, 2.113, 0.017, 0.356, 1.004, bronze)
        for (let j = 0; j < 7; j++) panel(k, x, 1.755 + 0.119 * j, 0.028, 0.317, 0.067, zinc)
      }
    })
    const [x, z] = mix(front, rear, 0.442)
    k.at(x, 0, z, 0, () => {
      k.box(0, 5.578, 0, 1.123, 0.737, 1.031, zinc)
      k.box(0, 5.968, 0, 1.232, 0.134, 1.196, 'metal:#5d6161')
      for (const a of both)
        for (const b of both) {
          k.box(a * 0.424, 6.458, b * 0.424, 0.038, 0.928, 0.038, zinc)
          k.rod(a * 0.424, 6.876, b * 0.424, 0, 7.262, 0, 0.021, zinc, 6)
        }
      k.box(0, 6.826, 0, 0.036, 1.796, 0.036, zinc)
    })
    return true
  },
} satisfies BuildingDetail
