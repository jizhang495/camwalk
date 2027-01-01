import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { alongParts, pitched, type P3 } from './placeParts'
import { table } from './prospectParts'

// Same trestle tables as on the green at the pub frontage, in lighter
// wood. The reverse photograph shows the A-braces and weighted bases.
export function picnic(k: Kit, radius: number) {
  const oak = 'weatheredOak:#aa8955'
  table(k, oak)
  for (const s of [-1, 1]) {
    k.box(0.298 * s, 0.546, 0, 0.672, 0.068, 0.064, oak, 0, 0, -s * 0.48)
    for (const t of [-1, 1])
      k.cyl(s * 0.632, 0.393, t * 0.336, 0.017, 0.017, 0.018, 'metal:#8a785a', 6, 0, 0, Math.PI / 2)
  }
  if (!radius) return
  k.cyl(0, 0.04, 0, 0.274, 0.331, 0.087, 'metal:#353b38', 14)
  k.cyl(0, 0.193, 0, 0.044, 0.064, 0.317, 'metal:#393936', 8)
  k.cyl(0, 1.269, 0, 0.021, 0.023, 2.088, 'enamel:#dddbcc', 7)
  const point = (n: number): P3 => [
    radius * Math.cos((Math.PI * n) / 4),
    1.975,
    radius * Math.sin((Math.PI * n) / 4),
  ]
  const apex: P3 = [0, 2.315, 0]
  for (let i = 0; i < 8; i++) {
    const a = point(i),
      b = point(i + 1)
    k.tri(apex, b, a, i % 2 ? 'matte:#ede9d9' : 'matte:#ece9de')
    k.tri([0, 2.303, 0], a, b, 'matte:#ded8c8')
    k.rod(0, 2.301, 0, ...a, 0.01, '#cbc6b3', 4)
  }
  k.cyl(0, 2.317, 0, 0.072, 0.161, 0.057, '#eae6db', 8)
}

const timber = 'weatheredOak:#ae8455'
const cap = 'weatheredOak:#997649'
export function* latticePanel(k: Kit, line: Vec2[], gate = false) {
  yield* alongParts(k, line, 2, (w) => {
    for (const s of [-1, 1]) {
      if (!gate || s > 0) k.box((s * w) / 2, 0.865, 0, 0.081, 1.93, 0.087, cap)
      k.box(0, 0.953 + s * 0.822, 0, w, 0.075, 0.079, timber)
    }
    const n = Math.round(w / 0.168)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * w, 0.951, 0.013, 0.032, 1.609, 0.027, timber)
    for (let i = 1; i < 10; i++) k.box(0, 0.129 + i * 0.164, -0.013, w - 0.066, 0.032, 0.027, timber)
    if (!gate) return
    k.box(0, 0.961, -0.042, Math.hypot(w - 0.11, 1.56), 0.057, 0.04, cap, 0, 0, Math.atan2(1.56, w - 0.11))
    k.box(0, 1.51, 0.042, 0.346, 0.169, 0.029, 'enamel:#ebe8dc')
    k.box(0, 1.51, 0.06, 0.31, 0.13, 0.012, 'enamel:#9f392d')
    k.box(w / 2 - 0.079, 1.02, 0.068, 0.149, 0.035, 0.047, 'metal:#383834')
  })
}

export function* allotmentFence(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 1.57, (w, bay, last) => {
    const oak = 'weatheredOak:#80674c'
    for (const s of last ? [-1, 1] : [-1]) k.box((s * w) / 2, 0.39, 0, 0.074, 1.032, 0.088, oak)
    for (const h of [0.218, 0.678]) k.box(0, h, -0.021, w, 0.051, 0.044, oak)
    const n = Math.round(w / 0.136)
    for (let i = 1; i < n; i++) {
      const x = (i / n - 0.5) * w
      const h = 0.825 + 0.055 * Math.sin(2.31 * i + 1.942 * bay)
      k.box(
        x,
        h / 2,
        0.024,
        0.077,
        h - 0.039,
        0.027,
        i % 3 ? 'weatheredOak:#96774e' : 'weatheredOak:#aa956c',
        0,
        0,
        Math.sin(bay * 23 + i * 2.13) * 0.036
      )
    }
  })
}

// Crossarm with four insulators. No span of wire appears in either
// photograph and there is no matching pole on the garden path.
export function poleHead(k: Kit) {
  k.cyl(0, 4.007, 0, 0.081, 0.119, 8.32, 'weatheredOak:#807a62', 9)
  k.box(0, 7.924, 0, 0.082, 0.077, 1.168, 'weatheredOak:#746f59')
  k.box(0, 6.85, 0, 0.036, 0.025, 0.588, 'metal:#5b5b56')
  for (const s of [-1, 1]) {
    k.rod(0, 7.594, 0, 0, 7.924, 0.287 * s, 0.012, 'metal:#56534b', 5)
    for (const v of [0.245, 0.546]) {
      k.cyl(0, 7.879, s * v, 0.028, 0.024, 0.201, 'metal:#484847', 6)
      k.cyl(0, 7.819, s * v, 0.051, 0.028, 0.071, '#2d2f2a', 7)
    }
  }
}

export function lamp(k: Kit) {
  const iron = 'metal:#373634'
  k.cyl(0, 1.08, 0, 0.036, 0.068, 2.31, iron, 8)
  k.cyl(0, 2.19, 0, 0.128, 0.064, 0.085, iron, 6)
  k.cyl(0, 2.376, 0, 0.183, 0.097, 0.301, 'glass:#d3d4bf', 6)
  k.cyl(0, 2.581, 0, 0.044, 0.201, 0.118, iron, 6)
  k.cyl(0, 2.65, 0, 0.012, 0.038, 0.147, iron, 6)
  for (let i = 0; i < 6; i++) {
    const x = Math.sin((i * Math.PI) / 3),
      z = Math.cos((i * Math.PI) / 3)
    k.rod(x * 0.098, 2.218, z * 0.098, x * 0.189, 2.524, z * 0.189, 0.009, iron, 4)
  }
}

// The dark outbuilding appears beyond the tables in both 2023 views.
// Set its shallow counter to one side of the path and keep the door shut.
export function kiosk(k: Kit) {
  const wood = 'weatheredOak:#493e34'
  k.box(0, 1.12, 0, 2.8, 2.66, 3.46, wood)
  pitched(k, {
    w: 1.4,
    d: 1.73,
    eaves: 2.45,
    ridge: 3.24,
    finish: 'slate:#494b53',
    wall: wood,
    over: 0.312,
    verge: 0.196,
    trim: '#3f3934',
  })
  for (const x of [-1.347, 1.347]) k.box(x, 1.137, 1.842, 0.093, 2.49, 0.091, wood)
  k.box(0, 1.481, 1.757, 2.288, 1.156, 0.092, 'glass:#30343a')
  k.box(0, 0.965, 1.863, 2.51, 0.089, 0.418, 'weatheredOak:#847765')
  for (const x of [-0.93, -0.641, -0.283, 0.116, 0.34]) {
    k.cyl(x, 1.118, 1.875, 0.033, 0.038, 0.211, 'glass:#576858', 6)
    k.cyl(x, 1.25, 1.875, 0.016, 0.029, 0.076, 'glass:#4d5a41', 6)
  }
  k.box(0.832, 1.688, 1.822, 0.389, 0.568, 0.04, '#dcd8c3')
  for (let i = 0; i < 6; i++)
    k.box(0.828, 1.86 - i * 0.056, 1.846, i % 3 ? 0.286 : 0.21, 0.018, 0.012, '#615749')
  k.box(-1.418, 1.046, -0.56, 0.064, 2.16, 0.962, 'enamel:#433a35')
}
