import type { Kit } from '../kit'
import { limestone } from '../limestone'
import type { BuildingDetail } from './types'
import { drain } from './garretWindows'
import { sheet } from './newMuseumsSouth'

// Pembroke Street, looking east. The taller screen meets Old Metallurgy
// at the change of alignment before the grilles. Its pediments are next door.
// https://www.geograph.org.uk/photo/4806998
const ashlar = limestone('#a58f70')
const sand = limestone('#ac9678')
const pale = limestone('#b4a58c')
const worn = limestone('#948572', 0.24)
const recess = limestone('#746658', 0.59)
const reveal = limestone('#665541', 0.52)

function lights(k: Kit, x: number, bottom: number, top: number, w: number, tall: boolean) {
  const mid = (top + bottom) / 2
  const h = top - bottom
  const back = tall ? 0.092 : 0.037
  const front = tall ? 0.259 : 0.216
  sheet(k, x, mid, back, w, h, reveal)
  for (const side of [-1, 1]) {
    const u = x + side * w * 0.25
    const pane = w / 2 - 0.141
    sheet(k, u, mid, back + 0.012, pane, h - 0.087, tall ? 'glass:#50493c' : 'glass:#54565a')
    // Pale inner casements behind broad, shaded stone reveals. Only the
    // lowest pair has a meeting rail visible in the photograph.
    if (!tall) {
      for (const sign of [-1, 1])
        sheet(k, u + sign * (pane / 2 - 0.027), mid, back + 0.023, 0.054, h, '#b7b6ac')
      if (bottom < 2) sheet(k, u, mid + 0.044, back + 0.028, pane, 0.066, '#adaea7')
    }
    for (const edge of [0.069, w / 2 - 0.069])
      k.box(x + side * edge, mid, (front + back) / 2, 0.023, h, front - back - 0.012, reveal)
    k.box(x + (side * w) / 2, mid, front - 0.069, 0.124, h + 0.07, 0.138, pale)
  }
  k.box(x, mid, front - 0.067, 0.122, h + 0.04, 0.134, pale)
  if (tall) k.box(x, mid + 0.367, 0.158, w, 0.138, 0.218, pale)
  k.box(x, top - 0.024, (front + back) / 2, w, 0.058, front - back, recess)
  k.box(x, top + 0.079, front - 0.07, w + 0.258, 0.171, 0.158, pale)
  k.box(x, top + 0.214, front - 0.051, w + 0.305, 0.087, 0.186, worn)
  k.box(x, bottom - 0.085, 0.124, w + 0.28, 0.17, 0.152, worn)
  k.box(x, bottom - 0.028, 0.128, w + 0.368, 0.076, 0.182, pale)
}

// The stone skin stops at each projecting bay so that from Free School
// Lane the depth of the paired openings hides part of the glazing.
function blindWall(k: Kit, left: number, right: number, h: number) {
  const x = (left + right) / 2
  const w = right - left
  k.box(x, h / 2, 0.039, w, h, 0.074, ashlar)
  sheet(k, x, 2.639, 0.087, w, 3.254, recess)
  for (let i = 0; i < 5; i++) k.box(x, 1.328 + i * 0.657, 0.084, w, 0.614, 0.085, i % 2 ? ashlar : sand)
}

function lowRange(k: Kit, w: number, h: number, east: boolean) {
  k.box(0, h / 2, -0.01, w, h, 0.061, worn)
  k.box(0, 0.418, 0.067, w, 1.046, 0.168, worn)
  k.box(0, 0.939, 0.094, w, 0.14, 0.142, pale)
  let start = -w / 2
  for (const u of east ? [5.86, 9.46] : [2.64, 6.54]) {
    const x = u - w / 2
    blindWall(k, start, x - 1.115, h)
    start = x + 1.115
    for (const side of [-1, 1]) {
      k.box(x + side * 0.915, h / 2, 0.08, 0.4, h, 0.149, ashlar)
      k.box(x + side * 1.08, h / 2, 0.119, 0.089, h, 0.117, worn)
    }
    k.box(x, 0.639, 0.078, 1.447, 1.473, 0.165, sand)
    k.box(x, 5.312, 0.078, 1.447, 2.775, 0.162, ashlar)
    k.box(x, (h + 9) / 2, 0.078, 1.447, h - 9, 0.162, sand)
    k.box(x, 0.423, 0.115, 2.237, 1.04, 0.14, worn)
    k.box(x, 0.975, 0.13, 2.229, 0.108, 0.126, pale)
    lights(k, x, 1.46, 3.925, 1.408, false)
    lights(k, x, 6.772, 9.016, 1.408, false)
  }
  blindWall(k, start, w / 2, h)
  for (const y of [4.537, 6.621, h - 0.314]) {
    k.box(0, y - 0.128, 0.126, w, 0.097, 0.197, recess)
    k.box(0, y, 0.129, w, 0.204, 0.178, pale)
    k.box(0, y + 0.113, 0.143, w, 0.055, 0.224, worn)
  }
  k.box(0, h - 0.119, 0.146, w, 0.12, 0.275, 'metal:#544e47')
}

// Build the curved soffit back to the inset stone. The arches are shallow
// relief on the existing solid wall and do not imply a route through it.
function arch(k: Kit, x: number, r: number) {
  const spring = 2.432
  const z = 0.239
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI * i) / 10,
      b = (Math.PI * (i + 1)) / 10
    const l = x + r * Math.cos(b),
      u = x + r * Math.cos(a)
    const y = spring + 1.267 * Math.sin(a),
      t = spring + 1.267 * Math.sin(b)
    k.tri([u, y, z], [u, 4.224, z], [l, 4.224, z], pale)
    k.tri([u, y, z], [l, 4.224, z], [l, t, z], pale)
    k.tri([u, y, z], [l, t, z], [l, t, 0.025], recess)
    k.tri([u, y, z], [l, t, 0.025], [u, y, 0.025], recess)
    k.tri([x, spring, 0.032], [u, y, 0.032], [l, t, 0.032], recess)
  }
  k.box(x, 3.959, 0.223, 0.278, 0.632, 0.169, ashlar)
  for (let i = 2; i < 5; i++) sheet(k, x, 0.187 + i * 0.449, 0.038, 2 * r, 0.026, reveal)
  k.box(x, spring, 0.059, 2 * r, 0.129, 0.104, worn)
  k.box(x, 0.353, 0.045, 2 * r, 0.89, 0.086, recess)
}

function screen(k: Kit, w: number, h: number) {
  const pitch = (w - 1.038) / 3
  k.box(0, h / 2, -0.009, w, h, 0.068, limestone('#887e72', 0.43))
  k.box(0, 8.588, 0.015, w, 8.74, 0.125, ashlar)
  // Projecting side of the raised screen, visible behind the low cornice.
  k.box(0, 11.51, -1.213, w, 3.002, 2.476, pale)
  k.box(-w / 2, 11.44, -1.762, 0.181, 2.772, 1.078, sand)
  k.box(-w / 2, 12.547, -1.762, 0.292, 0.173, 1.278, worn)
  k.box(-w / 2, 12.683, -1.762, 0.364, 0.132, 1.314, pale)
  k.box(-w / 2, 10.533, -0.368, 0.046, 0.547, 0.425, 'metal:#3b3633')
  for (const y of [4.335, 6.388, 11.953, 12.761]) {
    k.box(0, y - 0.102, 0.166, w, 0.139, 0.319, recess)
    k.box(0, y + 0.08, 0.173, w, 0.222, 0.358, pale)
    k.box(0, y + 0.193, 0.206, w, 0.056, 0.376, worn)
  }
  k.box(0, 12.996, -1.082, w + 0.212, 0.134, 2.882, 'metal:#665f51')
  for (let j = 0; j <= 3; j++) {
    const x = (j - 1.5) * pitch
    if (j < 3) {
      arch(k, x + pitch / 2, (pitch - 0.656) / 2)
      lights(k, x + pitch / 2, 6.583, 11.523, 1.204, true)
    }
    // Wider end piers terminate the lower band where the ranges meet.
    const outer = j === 0 || j === 3
    const u = outer ? x + Math.sign(x) * 0.096 : x
    const span = outer ? 0.848 : 0.656
    k.box(u, 2.083, 0.09, span - 0.016, 4.353, 0.179, recess)
    k.box(u, 0.361, 0.106, span + 0.064, 0.941, 0.221, worn)
    k.box(u, 0.819, 0.128, span + 0.061, 0.131, 0.181, recess)
    for (let i = 0; i < 6; i++)
      k.box(u, 0.77 + (i + 0.5) * 0.578, 0.119, span, 0.531, i < 3 ? 0.196 : 0.248, i % 2 ? pale : sand)
    k.box(u, 2.451, 0.169, span + 0.133, 0.123, 0.222, pale)
    k.box(u, 4.191, 0.21, span + 0.21, 0.119, 0.361, recess)
    k.box(u, 4.371, 0.23, span + 0.196, 0.253, 0.396, ashlar)
    k.box(u, 5.344, 0.152, span - 0.043, 1.864, 0.21, pale)
    k.box(u, 9.088, 0.19, span - 0.175, 5.492, 0.301, pale)
    for (const side of [-1, 1]) k.box(u + side * (span / 2 - 0.125), 9.088, 0.329, 0.083, 5.43, 0.097, ashlar)
    for (const y of [6.414, 11.718]) {
      k.box(u, y - 0.098, 0.219, span - 0.055, 0.078, 0.354, recess)
      k.box(u, y, 0.231, span, 0.168, 0.374, ashlar)
      k.box(u, y + 0.118, 0.239, span + 0.07, 0.075, 0.421, pale)
    }
  }
}

// Red-brick laboratory frontage from the southern end of Free School Lane.
// https://www.geograph.org.uk/photo/3895492
export default {
  id: 'w131662301',
  name: 'Heycock Wing · Free School Lane',
  view: [126.78, 162.86, 128.41, 161.34, 3.421],
  wall: 'brick:#be9882',
  facade(k, { a, b, w, h, x, yaw }) {
    if ((a[0] === 133.07 && b[0] === 139.38) || (a[0] === 139.38 && b[0] === 147.85)) {
      lowRange(k, w, h, a[0] === 139.38)
      return true
    }
    if (a[0] === 147.85 && b[0] === 154.08) {
      screen(k, w, h)
      return true
    }
    if (Math.sin(yaw) > -0.516 || x > 131) return false
    const n = Math.ceil(w / 4.04)
    const count = h > 8 ? 3 : 2
    k.box(0, 0.354, 0.096, w, 0.725, 0.206, 'brick:#93725d')
    k.box(0, h - 0.127, 0.123, w, 0.139, 0.287, 'metal:#453e33')
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      const span = Math.min(2.258, (w / n) * 0.731)
      for (let j = 0; j < count; j++) {
        const y = (h * (j + 0.63)) / count
        k.box(u, y, 0.062, span + 0.201, 1.984, 0.148, 'stone:#d1baa0')
        k.box(u, y, 0.153, span, 1.791, 0.117, 'glass:#6a6c63')
        for (let m = -1; m <= 1; m++) k.box(u + m * span * 0.243, y, 0.208, 0.052, 1.805, 0.082, '#d4c8af')
        k.box(u, y + 0.344, 0.215, span, 0.082, 0.083, '#dbd0b6')
        k.box(u, y - 0.968, 0.176, span + 0.354, 0.121, 0.215, 'stone:#ccbda6')
      }
    }
    drain(k, -w / 2 + 0.143, h)
    return true
  },
} satisfies BuildingDetail
