import { crown, lights } from './christsThirdCourt'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// https://historicengland.org.uk/listing/the-list/list-entry/1265198
// https://www.christs.cam.ac.uk/sites/default/files/inline-images/Z2.jpg
// https://www.christs.cam.ac.uk/sites/default/files/inline-images/Z%20-%20red%20door.jpg

const stone = 'portland:#e4d9bf'
const shade = 'stone:#b6a384'
const light = 'portland:#efe2c6'
const line = '#816f54'
const paint = '#f0ece0'
const iron = 'enamel:#292927'
const red = 'enamel:#a32725'
const slate = 'slate:#737477'

function balcony(k: Kit, x: number, y: number, w: number, court = false) {
  const reach = court ? 0.745 : 0.569
  k.box(x, y, reach / 2, w, 0.111, reach, court ? iron : shade)
  for (const dy of [0.197, 0.819, 0.975]) k.box(x, y + dy, reach, w, 0.043, 0.044, iron)
  const count = Math.round(w / 0.184)
  for (let i = 0; i <= count; i++) {
    const u = x + w * (i / count - 0.5)
    k.box(u, y + 0.534, reach, 0.029, 1.074, 0.028, iron)
    if (!court && i % 2 === 0) k.cyl(u, y + 1.076, reach, 0.003, 0.05, 0.109, iron, 5)
  }
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y + 0.975, reach / 2, 0.045, 0.046, reach, iron)
    for (let i = 1; i < 4; i++) k.box(x + (s * w) / 2, y + 0.5, (i * reach) / 4, 0.036, 0.969, 0.039, iron)
    k.rod(
      x + s * w * 0.363,
      y - 0.43,
      0.131,
      x + s * w * 0.363,
      y - 0.04,
      reach - 0.032,
      0.059,
      court ? iron : shade
    )
  }
}

// Inlay the two rings on each capital. Only the outer edge of the
// volute has visible depth from the footway.
function ring(k: Kit, x: number, z: number, r: number, tint: string) {
  const rim = (i: number): [number, number, number] => {
    const a = (i * Math.PI) / 4
    return [x + r * Math.cos(a), 10.73 + r * Math.sin(a), z]
  }
  for (let i = 1; i < 7; i++) k.tri(rim(0), rim(i), rim(i + 1), tint)
}

function ionic(k: Kit, x: number) {
  k.box(x, 4.702, 0.051, 1.011, 0.171, 0.961, shade)
  k.cyl(x, 4.886, 0.043, 0.431, 0.483, 0.213, light, 12)
  k.cyl(x, 7.804, 0.045, 0.343, 0.418, 5.724, stone, 16)
  k.cyl(x, 10.619, 0.044, 0.41, 0.355, 0.116, shade)
  k.cyl(x, 10.744, 0.044, 0.465, 0.383, 0.166, light)
  k.box(x, 10.892, 0.048, 0.977, 0.13, 0.905, stone)
  for (const s of [-1, 1]) {
    const u = x + s * 0.373
    k.cyl(u, 10.73, 0.418, 0.152, 0.152, 0.144, light, 12, Math.PI / 2)
    ring(k, u, 0.497, 0.094, shade)
    ring(k, u + s * 0.022, 0.506, 0.049, light)
  }
}

function upper(k: Kit, x: number, y: number, h: number, end: boolean) {
  const w = 1.344
  panel(k, x, y + 0.037, 0.053, w + 0.49, h + 0.36, shade)
  panel(k, x, y, 0.072, w + 0.225, h + 0.175, '#564c40')
  lights(k, x, y, 0.091, w, h, 3, y < 8 ? 6 : 4, 'glass:#34465a')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.816, y, 0.072, 0.146, h + 0.282, 0.168, end ? light : stone)
    panel(k, x + s * 0.795, y, 0.16, 0.026, h + 0.222, shade)
  }
  const head = y + h / 2
  k.box(x, y - h / 2 - 0.052, 0.101, w + 0.554, 0.13, 0.222, shade)
  k.box(x, head + 0.093, 0.085, w + 0.568, 0.175, 0.19, stone)
  if (y < 8 || end) k.box(x, head + 0.228, 0.109, w + 0.773, 0.119, 0.293, light)
  if (!end) return
  if (y < 8) balcony(k, x, 4.716, 2.078)
  else {
    const ledge = head + 0.279
    k.tri([x - 1, ledge, 0.091], [x + 1, ledge, 0.091], [x, ledge + 0.494, 0.091], shade)
    for (const s of [-1, 1]) {
      k.box(x + s * 0.503, ledge + 0.257, 0.145, 1.158, 0.119, 0.29, light, 0, 0, -0.461 * s)
      for (let j = 0; j < 4; j++)
        k.box(
          x + s * (0.421 + 0.237 * j),
          ledge + 0.706 - 0.203 * Math.sin(j),
          0.104,
          0.212,
          0.254,
          0.189,
          stone,
          0,
          0,
          s * (0.6 - j * 0.39)
        )
    }
    k.cyl(x, ledge + 0.716, 0.156, 0.263, 0.263, 0.175, stone, 10, Math.PI / 2)
    k.cyl(x, ledge + 0.716, 0.263, 0.182, 0.182, 0.07, shade, 10, Math.PI / 2)
  }
}

function ground(k: Kit, x: number) {
  // The street elevation is all windows, including those behind the two
  // balconies. The red Z entrance is round the back in the college court.
  panel(k, x, 0.361, 0.061, 1.667, 0.681, '#302f31')
  for (let j = -3; j <= 3; j++) panel(k, x + j * 0.206, 0.356, 0.089, 0.039, 0.676, '#5a5751')
  k.box(x, 0.732, 0.063, 1.819, 0.109, 0.174, shade)
  const y = 3.219
  crown(k, x, y, 0.052, 1.145, 1.093, shade)
  crown(k, x, y, 0.064, 0.947, 0.884, '#524738')
  crown(k, x, y, 0.077, 0.845, 0.785, paint)
  crown(k, x, y, 0.088, 0.785, 0.73, 'glass:#435063')
  panel(k, x, 2.338, 0.052, 1.898, 1.769, '#524738')
  lights(k, x, 2.339, 0.075, 1.683, 1.78, 4, 3)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.438, 2.675, 0.116, 0.079, 2.448, 0.063, paint)
    k.box(x + s * 0.943, 2.357, 0.059, 0.142, 1.898, 0.125, shade)
    for (let j = 1; j < 4; j++) {
      const a = j * 0.39
      k.box(
        x + s * 1.025 * Math.sin(a),
        y + 0.976 * Math.cos(a),
        0.064,
        0.025,
        0.278,
        0.061,
        line,
        0,
        0,
        -s * a
      )
    }
  }
  panel(k, x, y + 0.352, 0.105, 1.398, 0.048, paint)
  panel(k, x, y + 0.364, 0.103, 0.035, 0.745, paint)
  k.box(x, 1.389, 0.076, 1.971, 0.14, 0.229, stone)
  k.box(x, 4.129, 0.117, 0.265, 0.584, 0.197, light)
}

function front(k: Kit, w: number) {
  const endWidth = 3.707,
    pitch = (w - 2 * endWidth) / 5
  k.box(0, 5.89, 0.006, w, 11.786, 0.055, stone)
  k.box(0, 2.188, 0.02, w, 4.372, 0.054, 'stone:#cebd9e')
  for (let i = 1; i <= 11; i++) panel(k, 0, i * 0.376, 0.051, w, 0.023, line)
  for (let i = -3; i <= 3; i++) {
    const end = Math.abs(i) === 3
    const x = end ? (Math.sign(i) * (w - endWidth)) / 2 : i * pitch
    k.at(x, 0, end ? 0.046 : 0, 0, () => {
      if (end) {
        k.box(0, 5.877, 0, endWidth, 11.754, 0.091, 'portland:#dfd1b7')
        for (let j = 1; j <= 30; j++) panel(k, 0, j * 0.376, 0.05, endWidth, 0.022, line)
        k.box(0, 11.835, 0.038, endWidth + 0.08, 0.194, 0.444, shade)
        k.box(0, 11.992, 0.092, endWidth + 0.239, 0.148, 0.537, light)
      }
      ground(k, 0)
      upper(k, 0, 6.071, 2.568, end)
      upper(k, 0, 9.414, 2.123, end)
    })
  }
  k.box(0, 4.499, 0.124, w + 0.066, 0.249, 0.396, shade)
  k.box(0, 4.624, 0.183, w + 0.078, 0.087, 0.497, light)
  // Six engaged columns and a pierced balustrade above the internal five bays.
  k.box(0, 11.079, 0.142, 5 * pitch + 0.724, 0.268, 0.676, stone)
  k.box(0, 11.462, 0.091, 5 * pitch + 0.897, 0.507, 0.482, shade)
  k.box(0, 11.785, 0.143, 5 * pitch + 0.911, 0.188, 0.866, light)
  k.box(0, 12.602, 0.062, 5 * pitch + 0.758, 0.138, 0.579, stone)
  for (let j = 0; j <= 5; j++) {
    const x = (j - 2.5) * pitch
    ionic(k, x)
    k.box(x, 12.197, 0.052, 0.858, 0.79, 0.445, stone)
    if (j === 5) break
    for (let i = 1; i <= 6; i++) {
      const u = x + 0.437 + (i * (pitch - 0.874)) / 7
      k.box(u, 12.185, 0.051, 0.122, 0.758, 0.115, stone)
      k.tri([u - 0.133, 12.039, 0.123], [u + 0.133, 12.039, 0.123], [u + 0.082, 12.346, 0.123], light)
      k.tri([u - 0.133, 12.039, 0.123], [u + 0.082, 12.346, 0.123], [u - 0.082, 12.346, 0.123], light)
    }
    for (let i = 0; i < 8; i++) k.box(x + ((i + 0.5) * pitch) / 8, 11.63, 0.361, 0.154, 0.151, 0.264, stone)
  }
}

function entrance(k: Kit, x: number) {
  // The shallow raised apron represents the stair landing without extending
  // an unwalkable stair flight into the public collision mesh.
  for (let j = 0; j < 4; j++)
    k.box(x, 0.083 + j * 0.162, 0.069 - j * 0.016, 2.473 - 0.091 * j, 0.167, 0.349 - j * 0.062, 'stone:#b7af9c')
  panel(k, x, 1.659, 0.025, 1.913, 2.089, paint)
  crown(k, x, 2.703, 0.021, 1.167, 1.167, 'stock:#e6ca9c')
  crown(k, x, 2.703, 0.032, 0.961, 0.961, paint)
  crown(k, x, 2.703, 0.045, 0.901, 0.902, red)
  crown(k, x, 2.703, 0.055, 0.812, 0.826, 'glass:#433c34')
  for (const s of [-1, 1]) {
    const u = x + s * 0.451
    panel(k, u, 1.671, 0.046, 0.897, 2.097, red)
    panel(k, u, 1.011, 0.058, 0.711, 0.489, '#7d2522')
    panel(k, u, 1.022, 0.069, 0.66, 0.429, red)
    lights(k, u, 1.995, 0.074, 0.793, 1.469, 2, 3, 'glass:#403c35', red)
    panel(k, u, 3.043, 0.093, 0.038, 0.694, red)
    k.box(x + s * 0.074, 1.739, 0.127, 0.028, 0.278, 0.096, 'metal:#d1b491')
  }
  panel(k, x, 3.121, 0.105, 0.094, 0.827, red)
  panel(k, x, 3.114, 0.111, 1.434, 0.042, red)
  panel(k, x - 1.286, 2.418, 0.043, 0.19, 0.253, '#182030')
  k.sign(x - 1.286, 2.443, 0.057, 0.154, 0.149, 'Z', '#182030', '#eeeae1', 0, { border: false })
}

function rear(k: Kit, w: number, x: number, z: number) {
  const stairs = x < 290,
    court = x > 290 && x < 293
  const n = court ? 3 : 2
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      if (stairs && j === 0 && i === 1) continue
      panel(k, u, j * 3.446 + 2.655, 0.015, 1.264, 2.049, '#67523b')
      lights(k, u, j * 3.446 + 2.624, 0.029, 1.105, 1.93, 3, 4)
      k.box(u, j * 3.446 + 1.617, 0.047, 1.293, 0.104, 0.168, 'stone:#ae9d85')
      if (j === 0 && !stairs && (!court || i !== 1)) lights(k, u, 0.462, 0.031, 1.128, 0.835, 3, 2)
    }
  k.box(0, 11.642, 0.075, w + 0.171, 0.233, 0.223, 'stock:#e4cfaa')
  if (stairs) entrance(k, w * 0.211)
  if (court) {
    for (const y of [4.001, 7.447]) balcony(k, 0, y, w - 0.264, true)
    panel(k, 0, 0.259, 0.057, 1.339, 0.535, red)
    crown(k, 0, 0.523, 0.046, 0.765, 0.745, paint)
    crown(k, 0, 0.523, 0.065, 0.681, 0.69, 'glass:#252928')
    for (let j = -2; j <= 2; j++)
      k.box(
        0.315 * Math.sin(j * 0.52),
        0.523 + 0.315 * Math.cos(j * 0.52),
        0.072,
        0.035,
        0.686,
        0.035,
        paint,
        0,
        0,
        -j * 0.52
      )
  }
  if (stairs || z > -315) k.box(-w / 2 + 0.174, 5.749, 0.077, 0.092, 11.521, 0.095, iron)
}

export default {
  id: 'w147487988',
  name: 'Hobson Street front of the Todd Building',
  view: [261.906, -318.426, 272.185, -321.09, 5.433],
  wall: 'stock:#f2e3c5',
  roof: slate,
  eaves: 11.8,
  roofRise: 0,
  extra(k) {
    // The EA profile puts the tall, flat-topped roof well back from Hobson
    // Street, over the eastern block rather than over the west windows.
    k.at(293.087, 11.8, -325.766, 0.016, () => {
      const a = 6.991,
        b = 8.073,
        u = 3.639,
        v = 5.532
      k.box(0, 5.072, 0, u * 2, 0.076, v * 2, slate)
      for (let i = 0; i < 4; i++)
        k.at(0, 0, 0, (i * Math.PI) / 2, () => {
          const l = i % 2 ? b : a,
            r = i % 2 ? v : u,
            base = i % 2 ? a : b,
            top = i % 2 ? u : v
          k.tri([-l, 0, base], [l, 0, base], [r, 5.103, top], slate)
          k.tri([-l, 0, base], [r, 5.103, top], [-r, 5.103, top], slate)
        })
    })
  },
  facade(k, { w, x, z }) {
    if (w > 20) front(k, w)
    else if (w < 7) rear(k, w, x, z)
    return true
  },
} satisfies BuildingDetail
