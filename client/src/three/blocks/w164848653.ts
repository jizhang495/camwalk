import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel, workshopDoor, workshopWindow } from './queensEast'
import type { BuildingDetail } from './types'

// This L faces the enclosed yard between Webb’s Court and Dokett.
// The site plan places it across the 2024 blue boundary from the sheds.
// https://docs.planning.org.uk/20240411/179/SB0LC2DXG8300/y9kil5qluw23q83a.pdf#page=5
const id = 'w164848653'
const wall = 'stock:#c3b197',
  cap = 'metal:#727675',
  iron = 'metal:#494e4f'
const eaves = 2.726

function louvre(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.051, w + 0.114, 0.616, 0.138, iron)
  for (let j = -2; j <= 2; j++) k.box(x, y + j * 0.103, 0.129, w, 0.055, 0.084, cap, 0.33)
}

function drain(k: Kit, x: number) {
  k.box(x, 1.189, 0.102, 0.096, 3.097, 0.125, iron)
  k.box(x, 2.531, 0.113, 0.231, 0.267, 0.201, iron)
  for (const y of [0.421, 1.943]) k.box(x, y, 0.117, 0.164, 0.063, 0.156, cap)
}

export default {
  id,
  name: 'King’s Lane service yard behind Dokett',
  view: [-101.004, 68.911, -108.6, 69.172, 1.721],
  wall,
  roof: cap,
  eaves,
  roofRise: 0,
  facade(k, f) {
    const w = f.w
    k.box(0, eaves - 0.071, -0.042, w + 0.025, 0.242, 0.233, 'stock:#a3957c')
    k.box(0, eaves + 0.081, -0.025, w + 0.076, 0.071, 0.291, cap)
    if (Math.cos(f.yaw) > 0.86) return true
    k.box(0, 0.082, 0.009, w, 0.53, 0.081, 'brick:#a48471')
    if (f.x < -118) {
      // Short garden return. A blind panel separates the high lights.
      for (const x of [-1.766, 1.596]) {
        workshopWindow(k, x, 1.764, 1.762, 0.742, 3)
        k.box(x, 2.244, 0.046, 2.013, 0.106, 0.147, 'brick:#b79778')
      }
      for (const x of [-3.293, 0, 3.293]) k.box(x, 1.267, 0.033, 0.337, 2.585, 0.151, 'stock:#b19a77')
      drain(k, 3.519)
    } else if (Math.cos(f.yaw) < -0.9) {
      if (w > 5) {
        louvre(k, -1.614, 1.937, 1.316)
        workshopWindow(k, 0.893, 1.831, 2.188, 0.673, 4)
        drain(k, -w / 2 + 0.321)
      } else {
        const x = -0.356
        workshopDoor(k, x, streetThreshold(k, id, f, x), 2.155, 2.235, '#534c42')
        drain(k, w / 2 - 0.245)
      }
    } else if (w < 3) {
      louvre(k, -0.231, 1.723, 1.418)
    } else {
      const x = -0.587
      workshopDoor(k, x, streetThreshold(k, id, f, x), 1.146, 2.143, '#475451')
      louvre(k, 0.886, 1.799, 0.939)
      k.box(x, 2.286, 0.071, 0.367, 0.158, 0.214, iron)
      panel(k, x, 2.286, 0.184, 0.286, 0.101, '#dfd8bd')
    }
    return true
  },
} satisfies BuildingDetail
