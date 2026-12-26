import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Wilberforce Road. The track faces the open clock gable on the north.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6271536.html
// https://live-cambridge-sports-cwp.pantheonsite.io/sites/default/files/Events%20Booking%20Brochure.pdf
const frame = 'enamel:#183934'
const rail = '#25483e'
const boards = 'plaster:#f2eee4'
const base = 'brick:#85604e'
const roof = 'slate:#786f64'
const pane = 'glass:#425966'
const east = Math.PI / 2
const north = Math.PI
const high = 7.18
const low = 3.76

type Point = [number, number, number]

// Each eaves corner has a corresponding point on a ridge or in a valley.
// Project the courses along the eaves and up the pitch in metres.
function slopes(k: Kit, eaves: Point[], ridge: Point[]) {
  eaves.forEach((a, i) => {
    const j = (i + 1) % eaves.length
    const b = eaves[j],
      c = ridge[j],
      d = ridge[i]
    const dx = b[0] - a[0],
      dz = b[2] - a[2],
      w = Math.hypot(dx, dz)
    function uv([x, y, z]: Point): [number, number] {
      const along = ((x - a[0]) * dx + (z - a[2]) * dz) / w
      const run = ((x - a[0]) * dz - (z - a[2]) * dx) / w
      return [along, Math.hypot(run, y - a[1])]
    }
    k.tri(a, b, c, roof, [[0, 0], [w, 0], uv(c)])
    if (c !== d) k.tri(a, c, d, roof, [[0, 0], uv(c), uv(d)])
  })
}

function hip(k: Kit, x: number, z: number, w: number, d: number, y: number, top: number) {
  const a = x - w / 2,
    b = x + w / 2,
    c = z - d / 2,
    f = z + d / 2
  const offset = Math.max(0, (d - w) / 2)
  const s: Point = [x, top, z + offset],
    n: Point = offset ? [x, top, z - offset] : s
  k.box(x, y - 0.101, z, w, 0.2, d, frame)
  slopes(
    k,
    [
      [a, y, f],
      [b, y, f],
      [b, y, c],
      [a, y, c],
    ],
    [s, s, n, n]
  )
}

function lantern(k: Kit) {
  // Long glazed strip with a triangular end light above the clock.
  const r = 2.44,
    h = 1.85,
    pitch = Math.atan2(h, r)
  k.at(7.03, 10.39, -11.95, 0, () => {
    k.box(0, -0.353, 0, 4.88, 0.706, 10.58, frame)
    for (const s of [-1, 1]) {
      const tilt = -s * pitch
      k.box((s * r) / 2, h / 2, 0, Math.hypot(h, r), 0.1, 10.6, 'glass:#6593a5', 0, 0, tilt)
      for (let i = -8; i <= 8; i++)
        k.box((s * r) / 2, h / 2 + 0.048, i * 0.66, Math.hypot(h, r) + 0.08, 0.09, 0.057, frame, 0, 0, tilt)
      k.box(s * r, 0, 0, 0.11, 0.18, 10.69, frame)
      k.at(0, 0, s * 5.29, s > 0 ? 0 : north, () => {
        k.tri([-r, 0, 0], [r, 0, 0], [0, h, 0], pane)
        for (let i = -3; i <= 3; i++) {
          const y = h * (1 - Math.abs(i) / 4)
          k.box((i * r) / 4, y / 2, 0.04, 0.056, y, 0.09, frame)
        }
        k.box(0, 0, 0.03, 2 * r, 0.12, 0.14, frame)
      })
    }
    k.box(0, h + 0.04, 0, 0.15, 0.13, 10.7, rail)
  })
}

function clockGable(k: Kit) {
  const brass = 'metal:#eed394'
  const r = 3.54,
    rise = 2.86
  k.at(7.03, high, -21.95, north, () => {
    // The rafters continue back into the end hip. The clock hangs in the
    // truss, with another glazed gable above the recessed balcony doors.
    k.tri([-r, 0, -2.77], [r, 0, -2.77], [0, rise, -2.77], pane)
    for (const s of [-1, 1]) {
      const angle = -s * Math.atan2(rise, r)
      k.box((s * r) / 2, rise / 2, -2.31, Math.hypot(r, rise) + 0.2, 0.19, 5.1, roof, 0, 0, angle)
      k.box((s * r) / 2, rise / 2, 0.23, Math.hypot(r, rise) + 0.25, 0.24, 0.18, frame, 0, 0, angle)
      k.box(s * 1.47, 0.82, 0.05, 0.103, 1.69, 0.13, frame)
      k.box(s * 0.73, 0.73, 0.05, 0.09, 2.08, 0.12, rail, 0, 0, s * 0.785)
    }
    k.box(0, 0.055, 0.05, 7.16, 0.21, 0.18, frame)
    k.box(0, 1.4, 0.05, 0.15, 2.8, 0.13, frame)
    k.cyl(0, 1.1, 0.18, 0.727, 0.727, 0.145, brass, 24, east)
    k.cyl(0, 1.1, 0.262, 0.679, 0.679, 0.041, '#182b3b', 24, east)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.box(Math.sin(a) * 0.552, 1.1 + Math.cos(a) * 0.552, 0.29, 0.041, 0.145, 0.027, brass, 0, 0, -a)
    }
    k.box(-0.18, 1.19, 0.314, 0.45, 0.047, 0.032, brass, 0, 0, -0.46)
    k.box(0.167, 0.874, 0.332, 0.038, 0.586, 0.031, brass, 0, 0, 0.637)
    k.cyl(0, 1.1, 0.34, 0.061, 0.061, 0.06, brass, 10, east)
    k.rod(0, 2.9, 0, 0, 3.79, 0, 0.027, frame)
    k.box(0, 3.5, 0, 0.61, 0.045, 0.04, frame)
  })
}

function roofscape(k: Kit) {
  hip(k, 7.03, -7.3, 16.22, 29.58, high, 11.65)
  k.box(7.03, high - 0.208, -14.55, 15.87, 0.032, 14.75, boards)
  hip(k, -0.35, -3.98, 5.65, 8.9, 7.11, 9.04)
  hip(k, 18.99, 1.96, 7.56, 11.92, 7.12, 10.69)
  k.box(14.55, 7.038, 1.46, 2.2, 0.16, 8.24, rail)
  lantern(k)
  clockGable(k)
  // The changing rooms turn south in a single L. Run both ridges into
  // the same point over the elbow so the two halves share a valley.
  const left: Point = [14, 8.3, -2.56],
    bend: Point = [35, 8.3, -2.56],
    end: Point = [35, 8.3, 10.72]
  k.box(27.67, 3.664, -2.56, 27.58, 0.19, 13.38, frame)
  k.box(35, 3.663, 10.65, 12.92, 0.19, 13.04, frame)
  slopes(
    k,
    [
      [13.88, low, 4.13],
      [28.54, low, 4.13],
      [28.54, low, 17.17],
      [41.46, low, 17.17],
      [41.46, low, -9.25],
      [13.88, low, -9.25],
    ],
    [left, bend, end, end, bend, left]
  )
  hip(k, 21.48, -9.1, 6.6, 4.65, 3.72, 5.3)
}

function opening(k: Kit, x: number, y: number, w: number, h: number, lights: number) {
  k.box(x, y, 0.025, w + 0.18, h + 0.174, 0.097, frame)
  k.box(x, y, 0.081, w, h, 0.045, y > 3 ? pane : 'glass:#303e45')
  for (let i = 1; i < lights; i++) k.box(x + w * (i / lights - 0.5), y, 0.114, 0.069, h, 0.075, rail)
  k.box(x, y - h / 2 - 0.065, 0.096, w + 0.255, 0.079, 0.182, rail)
}

function doors(k: Kit, x: number, step: number) {
  opening(k, x, step + 1.27, 1.62, 2.38, 2)
  k.box(x, step + 2.123, 0.105, 1.68, 0.083, 0.082, frame)
  k.box(x, step + 0.28, 0.102, 1.67, 0.422, 0.079, frame)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.873, step + 1.28, 0.107, 0.098, 2.55, 0.166, rail)
    k.box(x + s * 0.12, step + 1.09, 0.154, 0.036, 0.42, 0.074, 'metal:#c0bca7')
  }
  k.box(x, step - 0.031, 0.114, 1.99, 0.115, 0.262, 'stone:#c9c3b5')
}

function gallery(k: Kit, width: number, bays: number, inset: number, side = 0) {
  const step = width / bays
  for (let i = 1; i <= 11; i++) k.box(0, 0.93 + i * 0.199, 0.003, width - 0.2, 0.015, 0.02, '#cabfab')
  // Glazed walls stand well behind the balustrade, on all three sides.
  const glazed = width - 2 * inset
  k.box(0, 5.25, -inset, glazed, 3.48, 0.09, pane)
  for (let i = 0; i <= bays * 3; i++)
    k.box(glazed * (i / (bays * 3) - 0.5), 5.25, 0.055 - inset, 0.09, 3.52, 0.11, frame)
  for (const y of [4.66, 5.57, 6.36]) k.box(0, y, 0.065 - inset, glazed, 0.084, 0.113, frame)
  for (const y of [3.6, 4.64]) k.box(0, y, 0.123, width, 0.12, 0.126, rail)
  for (let i = 0; i <= bays; i++) {
    const x = step * (i - bays / 2)
    // Both returns meet the posts of the north gallery.
    if (!(side === 1 && i === bays) && !(side === -1 && i === 0)) {
      k.box(x, 1.46, 0.084, 0.204, 3.72, 0.212, frame)
      k.box(x, 4.11, 0.099, 0.141, 1.18, 0.195, frame)
      if (i === 0 || i === bays || i % 2 === 1) k.box(x, 5.83, 0.088, 0.2, 2.48, 0.19, frame)
    }
    for (const s of [-1, 1]) {
      if ((i === 0 && s < 0) || (i === bays && s > 0)) continue
      k.box(x + s * 0.38, 2.89, 0.092, 0.124, 1.075, 0.138, rail, 0, 0, -s * 0.793)
    }
  }
  for (let i = 0; i < 2 * bays; i++) {
    const x = step * ((i + 0.5) / 2 - bays / 2)
    if (i % 2 === 1) k.box(x - step / 4, 4.12, 0.121, 0.086, 0.99, 0.097, rail)
    const w = step / 2 - 0.08
    for (const s of [-1, 1])
      k.box(x, 4.12, 0.095 + s * 0.028, Math.hypot(w, 0.94), 0.086, 0.062, rail, 0, 0, s * Math.atan2(0.94, w))
  }
}

function track(k: Kit) {
  k.box(7.035, 3.378, -14.704, 15.09, 0.264, 13.42, frame)
  k.at(7.03, 0, -21.2, north, () => {
    gallery(k, 14.89, 5, 1.83)
    for (const s of [-1, 1]) {
      for (const x of [2.92, 5.47]) opening(k, s * x, 2.032, 0.61, 0.53, 2)
    }
    // Keep the glazed box and notice boards against the mapped solid.
    // The stairs in the photo run into playable space beyond that solid.
    k.box(0, 1.012, 0.092, 2.65, 2.44, 0.252, base)
    k.box(0, 1.313, 0.218, 2.21, 1.185, 0.054, frame)
    k.box(0, 1.313, 0.251, 2.08, 1.05, 0.035, '#cecfc6')
    k.box(0, 3.88, 0.782, 2.68, 3.31, 1.934, rail)
    k.at(0, 0, 1.748, 0, () => opening(k, 0, 4.525, 2.278, 1.67, 2))
    for (const s of [-1, 1]) k.at(s * 1.34, 0, 0.884, s * east, () => opening(k, 0, 4.525, 1.424, 1.67, 2))
    hip(k, 0, 0.799, 3.24, 2.613, 5.69, 6.35)
  })
  k.at(14.4, 0, -14.69, east, () => {
    gallery(k, 13.18, 4, 1.76, 1)
    for (const x of [-4.94, -1.65]) opening(k, x, 1.55, 2.71, 1.78, 3)
    doors(k, 1.65, 0.06)
    opening(k, 4.94, 2, 1.52, 0.64, 3)
  })
  k.at(-0.33, 0, -14.69, -east, () => {
    gallery(k, 13.18, 4, 1.76, -1)
    for (const x of [-4.75, -1.46, 1.54, 4.7]) opening(k, x, 1.99, 1.43, 0.66, 3)
  })
  k.at(-2.53, 0, -3.96, -east, () => {
    opening(k, 0, 5.38, 6.56, 2.36, 6)
    for (const x of [-2.34, 0, 2.34]) opening(k, x, 1.54, 1.73, 1.6, 2)
    k.box(0, 3.367, 0.57, 8.13, 0.26, 1.24, frame)
    for (const y of [3.61, 4.56]) k.box(0, y, 1.117, 8.07, 0.096, 0.1, rail)
    for (const s of [-1, 1]) {
      for (const y of [3.61, 4.56]) k.box(s * 3.99, y, 0.54, 0.092, 0.09, 1.101, rail)
      k.box(s * 3.99, 4.08, 0.54, 0.088, 0.088, 1.378, frame, 0.71)
    }
    for (let i = -3; i <= 3; i++) k.box(i * 1.33, 4.08, 1.117, 0.112, 1.17, 0.149, frame)
    for (let i = -3; i < 3; i++)
      for (const s of [-1, 1])
        k.box((i + 0.5) * 1.33, 4.08, 1.105 + 0.04 * s, 1.56, 0.081, 0.072, frame, 0, 0, s * 0.63)
  })
}

function changingRooms(k: Kit) {
  k.at(40.9, 0, 3.96, east, () => {
    for (const x of [-10.26, -6.86, -3.36, 0.16, 6.49, 9.94]) opening(k, x, 2.186, 1.82, 0.684, 3)
    doors(k, 3.53, -0.044)
  })
  k.at(35, 0, 16.7, 0, () => {
    for (const x of [-3.84, 0, 3.84]) opening(k, x, 2.12, 1.874, 0.71, 3)
  })
  k.at(29.1, 0, 10.16, -east, () => {
    for (const x of [-4.22, -0.15, 4.04]) opening(k, x, 2.174, 1.712, 0.68, 2)
  })
  k.at(32.66, 0, -8.78, north, () => {
    for (const x of [-5.38, -1.79, 1.79, 5.38]) opening(k, x, 1.91, 1.9, 1.01, 3)
    for (const x of [-3.7, 3.7]) {
      k.box(x, 4.81, -1.19, 1.23, 1.08, 1.42, boards)
      k.box(x, 4.87, -0.448, 0.925, 0.81, 0.069, frame)
      for (const s of [-1, 1]) k.box(x + 0.395 * s, 5.58, -1.462, 1.03, 0.134, 2.37, roof, 0, 0, -0.615 * s)
      k.tri([x - 0.68, 5.35, -0.48], [x + 0.68, 5.35, -0.48], [x, 5.82, -0.48], boards)
    }
  })
  k.at(21.48, 0, -11, north, () => {
    doors(k, 0, 0.043)
    for (const s of [-1, 1]) opening(k, 1.657 * s, 1.426, 1.145, 1.887, 1)
    k.box(0, 2.813, 0.473, 5.38, 0.199, 1.115, frame)
  })
  k.at(16.45, 0, -8.16, north, () => opening(k, 0, 1.66, 2.58, 1.46, 3))
  k.at(25.67, 0, 3.65, 0, () => opening(k, 0, 2.229, 3.991, 0.692, 4))
}

function carPark(k: Kit) {
  k.at(19.05, 0, 7.36, 0, () => {
    doors(k, 0, -0.045)
    for (const s of [-1, 1]) {
      opening(k, 1.832 * s, 1.415, 1.482, 1.89, 2)
      k.box(2.746 * s, 3.263, 0.086, 0.18, 6.966, 0.205, frame)
    }
    k.box(0, 2.85, 0.46, 5.89, 0.21, 1.234, frame)
    k.box(0, 3.528, 0.032, 6.36, 0.208, 0.14, rail)
    opening(k, 0, 5.263, 4.84, 2.229, 5)
    k.box(0, 5.85, 0.128, 4.89, 0.083, 0.071, frame)
  })
  k.at(6.87, 0, 6.66, 0, () => {
    for (const x of [-4.545, 0, 4.545]) {
      opening(k, x, 5.147, 2.889, 1.665, 3)
      opening(k, x, 1.998, 1.99, 0.742, 3)
    }
    k.box(0, 3.54, 0.027, 13.78, 0.168, 0.142, frame)
  })
  k.at(0, 0, 3.33, -east, () => {
    opening(k, 0, 5.25, 4.44, 1.876, 4)
    opening(k, 0, 1.921, 3.81, 0.865, 4)
  })
  k.at(22.22, 0, 5.53, east, () => opening(k, 0, 5.311, 2.095, 1.824, 2))
}

export default {
  id: 'w23469799',
  name: 'Wilberforce Road Athletics Pavilion',
  aliases: ['Athletics Pavilion', 'Wilberforce Road Sports Ground'],
  view: [-1390, -254, -1407, -239, 4.21],
  wall: boards,
  roof,
  eaves: high,
  roofRise: 5.06,
  mass(k, site) {
    // Coordinates from the first corner, squared to the eight-degree
    // alignment of the footprint. Each setback keeps its own wall line.
    const [x, z] = site.points[0]
    k.at(x, 0, z, (-8 * Math.PI) / 180, () => {
      function range(w: number, e: number, n: number, s: number, h: number) {
        const mx = (e + w) / 2,
          mz = (n + s) / 2
        k.box(mx, 0.274, mz, e - w, 1.32, s - n, base)
        k.box(mx, (h + 0.934) / 2, mz, e - w, h - 0.934, s - n, boards)
      }
      range(-0.33, 14.4, -21.2, -8.15, 3.42)
      range(-2.53, 0, -7.93, 0, 7.11)
      range(0, 13.75, -8.15, 6.66, high)
      range(13.75, 22.22, -8.15, 5.14, low)
      range(15.87, 22.22, 5.14, 7.36, 7.12)
      range(18.55, 22.22, -11, -8.15, 3.72)
      range(22.22, 24.42, -11, 3.65, 3.72)
      range(24.42, 40.9, -8.78, 3.65, low)
      range(29.1, 40.9, 3.65, 16.7, low)
      k.box(7.03, 5.246, -13.69, 11.195, 3.571, 11.085, pane)
      k.box(17.985, 5.44, 1.47, 8.47, 3.36, 7.34, boards)
      track(k)
      changingRooms(k)
      carPark(k)
      roofscape(k)
    })
    return true
  },
} satisfies BuildingDetail
