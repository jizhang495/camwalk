import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Shakeshaft occupies the low square in the angle of the much taller
// King's Lane ranges. Neither of its exposed sides is a public entrance.
// https://www.caths.cam.ac.uk/sites/default/files/StCatharines-VisitorMap.pdf
const roach = 'portland:#d6d0bd',
  split = 'portland:#afa796',
  frame = 'metal:#3e413d',
  cap = 'metal:#777c7a'

// EA 1 m surface, TL4055. The level margin is about 2 m wide on the
// east and north sides. The middle rises to a point 6.9 m above ground.
function lantern(k: Kit) {
  const run = 4.248,
    rise = 3.926
  k.box(0, 0.064, 0, 8.761, 0.169, 8.761, frame)
  for (let side = 0; side < 4; side++)
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      k.tri([-run, 0.138, run], [run, 0.138, run], [0, rise, 0], cap)
      for (let i = -3; i <= 3; i++) {
        const x = (i * run) / 4
        const z = Math.abs(x)
        k.rod(x, 0.152, run, x, rise - ((rise - 0.138) * z) / run + 0.017, z, 0.028, frame, 5)
      }
      k.rod(-run, 0.156, run, 0, rise + 0.034, 0, 0.051, split, 5)
      k.box(0, 0.147, run, run * 2, 0.138, 0.104, cap)
    })
  k.box(0, rise, 0, 0.381, 0.147, 0.381, frame)
}

function ribbon(k: Kit, x: number, w: number, bottom: number, n: number) {
  const h = 2.391 - bottom
  const y = bottom + h / 2
  k.box(x, y, 0.036, w + 0.168, h + 0.149, 0.148, frame)
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5)
    const glass = ['glass:#697586', 'glass:#576570', 'glass:#87a0a7', 'glass:#566572']
    k.box(u, y, 0.107, w / n - 0.047, h, 0.043, glass[i % 4])
    if (i % 3 === 1) k.box(u, y + 0.169 * h, 0.133, w / n - 0.041, h * 0.634, 0.023, 'metal:#96938a')
    if (i) k.box(u - w / (2 * n), y, 0.106, 0.048, h + 0.041, 0.109, frame)
  }
  k.box(x, bottom - 0.098, 0.106, w + 0.239, 0.117, 0.231, split)
  k.box(x, 2.428, 0.072, w + 0.177, 0.097, 0.182, frame)
  if (bottom < 1) k.box(x, 1.937, 0.134, w, 0.057, 0.058, frame)
}

export default {
  id: 'w157588902',
  name: 'St Catharine’s Shakeshaft roof facing King’s Lane',
  view: [-18.01, 53.194, -25.9, 56.148, 2.56],
  wall: roach,
  eaves: 2.906,
  roof: cap,
  roofRise: 0,
  extra(k) {
    k.at(-27.34, 2.895, 63.405, 0.093, () => lantern(k))
  },
  facade(k, { w, h, yaw }) {
    const lane = Math.cos(yaw) < -0.9
    if (!lane && Math.sin(yaw) < 0.9) return true
    k.box(0, 0.173, 0.027, w, 0.408, 0.092, split)
    k.box(0, 0.405, 0.044, w, 0.097, 0.132, roach)
    k.box(0, h - 0.164, 0.047, w, 0.218, 0.13, roach)
    k.box(0, h + 0.017, 0.041, w, 0.132, 0.238, cap)
    const n = lane ? 9 : 8
    for (let i = 1; i < n; i++) k.box(w * (i / n - 0.5), 1.563, 0.003, 0.021, 2.212, 0.031, split)
    if (lane) {
      // High-level lights along the narrow public way, below the apron
      // of the roof. Stop short of the existing covered walk to the west.
      for (const x of [-4.428, 0, 4.428]) ribbon(k, x, 3.502, 1.721, 3)
      for (const x of [-2.214, 2.214]) {
        k.box(x, 1.452, 0.078, 0.086, 2.831, 0.122, frame)
        k.box(x, 2.64, 0.079, 0.237, 0.23, 0.209, cap)
        for (const y of [0.293, 1.384, 2.36]) k.box(x, y, 0.093, 0.147, 0.047, 0.159, cap)
      }
    } else {
      ribbon(k, -1.669, 8.689, 0.863, 7)
      ribbon(k, 4.521, 2.869, 1.721, 3)
    }
    return true
  },
} satisfies BuildingDetail
