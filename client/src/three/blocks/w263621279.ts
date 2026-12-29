import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, type Point } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// Old Divinity School, Basil Champneys. Control points on the five bays
// are the returns of OSM w263621279. Recess and ornament estimated from
// https://www.geograph.org.uk/photo/7790614
// https://victorianweb.org/art/architecture/champneys/4.html
// https://capturingcambridge.org/centre/trinity-street/old-divinity-school/
// https://historicengland.org.uk/listing/the-list/list-entry/1126274
// The August close-up shows pale pointing in the orange-red brick.
// Keep the contrast with the warmer, much lighter stone dressings.
const fired = 'brick:#fce6be:#c5af94:0.85',
  freestone = 'portland:#fff1d4',
  warm = 'portland:#e9d5b1',
  worn = 'stone:#c6b39c',
  sill = 'stone:#f0e4ce',
  lead = 'metal:#5c574d',
  iron = 'metal:#29262a',
  glass = 'leaded:#514b4a',
  tiles = 'slate:#9e8e85'
const sides = [-1, 1] as const
const hall = 17.21,
  bay = hall / 5,
  recess = 3.18

// The two curved sides spring from an offset centre to form a pointed
// crown. A second radius makes the reveal visible from along the street.
function arch(
  k: Kit,
  x: number,
  spring: number,
  z: number,
  r: number,
  rise: number,
  band: number,
  material: string,
  fill?: string,
  segments = 8
) {
  const offset = 0.39,
    limit = Math.acos(offset / (1 + offset))
  for (const s of sides) {
    const point = (i: number, b: number): [number, number, number] => {
      const a = (limit * i) / segments
      return [
        x + s * (r + b) * ((1 + offset) * Math.cos(a) - offset),
        spring + ((rise + b) * Math.sin(a)) / Math.sin(limit),
        z,
      ]
    }
    for (let i = 0; i < segments; i++) {
      const a = point(i, 0),
        b = point(i + 1, 0),
        c = point(i + 1, band),
        d = point(i, band)
      if (fill) k.tri([x, spring, z - 0.01], a, b, fill)
      k.tri(a, b, c, material)
      k.tri(a, c, d, material)
      const u: [number, number, number] = [a[0], a[1], z - 0.088],
        v: [number, number, number] = [b[0], b[1], z - 0.088]
      k.tri(a, b, v, worn)
      k.tri(a, v, u, worn)
    }
  }
}

function foil(k: Kit, x: number, y: number, z: number, r: number, pane = glass) {
  k.cyl(x, y, z, r, r, 0.036, freestone, 12, Math.PI / 2)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.cyl(
      x + Math.sin(a) * r * 0.361,
      y + Math.cos(a) * r * 0.361,
      z + 0.024,
      r * 0.365,
      r * 0.365,
      0.014,
      pane,
      7,
      Math.PI / 2
    )
  }
}

// Window datum is at the sill, with the local wall surface at Z=0.
function surround(k: Kit, w: number, spring: number, rise: number, pane: string) {
  const r = w / 2
  arch(k, 0, spring, 0.109, r, rise, 0.167, freestone, pane)
  arch(k, 0, spring, 0.137, r + 0.131, rise + 0.131, 0.068, sill)
  k.box(0, -0.086, 0.081, w + 0.513, 0.171, 0.307, freestone)
  k.box(0, -0.207, 0.126, w + 0.582, 0.086, 0.331, sill)
  for (const s of sides) {
    k.box(s * (r + 0.095), spring / 2, 0.102, 0.201, spring, 0.171, freestone)
    k.box(s * (r + 0.208), spring / 2, 0.127, 0.046, spring, 0.211, sill)
    k.box(s * (r + 0.142), spring, 0.167, 0.254, 0.09, 0.169, warm)
  }
}

function tracery(k: Kit, w: number, h: number, n: number) {
  const pitch = w / n,
    rise = Math.min(w * 0.458, h * 0.546),
    spring = h - rise
  k.box(0, spring / 2, 0.058, w, spring, 0.074, glass)
  surround(k, w, spring, rise, glass)
  for (let i = 1; i < n; i++) {
    const u = (i - n / 2) * pitch,
      top = h - Math.abs(u) * 0.55
    k.box(u, top / 2, 0.134, 0.081, top, 0.099, freestone)
  }
  if (h > 2.33) k.box(0, spring * 0.526, 0.114, w, 0.127, 0.171, freestone)
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5 - n / 2) * pitch
    arch(k, u, spring - 0.192, 0.174, pitch * 0.436, 0.22, 0.056, freestone, undefined, 4)
    const radius = Math.min(pitch * 0.385, rise * 0.236)
    if (n === 1) continue
    foil(k, u, h - 0.338 - Math.abs(u) * 0.529, 0.142, radius)
    for (const s of sides)
      k.rod(
        u + s * pitch * 0.264,
        spring - 0.077,
        0.162,
        u + s * pitch * 0.186,
        spring + 0.038,
        0.185,
        0.028,
        warm,
        5
      )
  }
}
function setWindow(k: Kit, x: number, y: number, z: number, w: number, h: number, n = 3) {
  k.at(x, y, z, 0, () => tracery(k, w, h, n))
}

function checkers(k: Kit, w: number, y: number, z: number, depth = 0.488) {
  k.box(0, y, z, w, depth, 0.124, freestone)
  for (const s of sides)
    k.box(0, y + s * depth * 0.515, z + 0.046, w + 0.043, 0.064, 0.211, s < 0 ? sill : warm)
  const count = Math.floor(w / 0.636)
  for (let i = 0; i < count; i++) {
    const x = w * ((i + 0.5) / count - 0.5)
    for (const s of sides)
      k.box(x + s * 0.153, y + s * depth * 0.243, z + 0.058, 0.279, depth * 0.395, 0.035, fired)
  }
}

function plinth(k: Kit, w: number, z: number) {
  for (const [y, height, depth] of [
    [0.157, 0.107, 0.143],
    [0.784, 0.135, 0.197],
    [0.975, 0.191, 0.277],
    [1.122, 0.099, 0.198],
  ])
    k.box(0, y, z + 0.048, w, height, depth, y < 1 ? sill : freestone)
}
function entrance(k: Kit) {
  const oak = '#412f28'
  k.box(0, 1.336, 0.052, 1.947, 2.161, 0.076, oak)
  for (let i = -6; i <= 6; i++) k.box(i * 0.146, 1.364, 0.099, 0.141, 2.093, 0.064, i % 2 ? '#382924' : oak)
  for (const s of sides) {
    k.box(s * 0.998, 1.336, 0.101, 0.229, 2.171, 0.19, freestone)
    k.box(s * 1.139, 1.339, 0.117, 0.075, 2.161, 0.214, sill)
    for (const y of [0.565, 1.321, 2.079]) {
      k.box(s * 0.555, y, 0.154, 0.766, 0.079, 0.065, iron)
      for (let j = 1; j < 5; j++) k.ball(s * (0.164 + 0.154 * j), y, 0.201, 0.042, 0.042, 0.034, lead)
    }
    k.cyl(s * 0.152, 1.32, 0.214, 0.074, 0.074, 0.049, lead, 10, Math.PI / 2)
  }
  arch(k, 0, 2.408, 0.128, 0.89, 0.671, 0.159, freestone, oak, 11)
  arch(k, 0, 2.408, 0.159, 1.044, 0.816, 0.079, worn, undefined, 11)
  arch(k, 0, 2.408, 0.215, 1.116, 0.893, 0.088, warm, undefined, 11)
  k.box(0, 1.716, 0.149, 0.056, 2.728, 0.082, iron)
  for (let i = 0; i < 3; i++) k.box(0, 0.052 + i * 0.093, 0.487 - i * 0.195, 2.389, 0.117, 0.433, worn)
  for (const s of sides) {
    k.tri([s * 1.327, 2.601, 0.152], [s * 1.327, 3.982, 0.152], [0, 3.982, 0.152], freestone)
    for (const dx of [0, 1, 2, 3]) {
      const cx = s * (0.289 + dx * 0.266)
      for (let j = 0; j <= dx; j++) {
        const cy = 3.811 - j * 0.196
        k.cyl(cx, cy, 0.195, 0.064, 0.064, 0.071, worn, 7, Math.PI / 2)
        k.rod(cx, cy - 0.067, 0.224, cx + s * 0.075, cy + 0.024, 0.244, 0.021, warm, 5)
      }
    }
    k.box(0.839 * s, 3.473, 0.172, 0.686, 0.429, 0.179, sill)
    foil(k, 0.795 * s, 3.51, 0.279, 0.165)
    for (let j = 0; j < 6; j++)
      k.ball(s * (0.31 + 0.15 * j), 3.412 - j * 0.064, 0.236, 0.08, 0.088, 0.079, warm)
    k.rod(0, 3.682, 0.252, s * 1.073, 2.848, 0.252, 0.041, freestone)
  }
  k.box(0, 3.845, 0.336, 0.093, 0.18, 0.461, iron)
  k.cyl(0, 4.119, 0.545, 0.164, 0.112, 0.329, 'glass:#bcb8a2', 6)
  k.cyl(0, 4.329, 0.545, 0.036, 0.207, 0.131, lead, 6)
  k.ball(0, 4.451, 0.545, 0.044, 0.07, 0.044, lead)
}

// Four projecting niches on the entrance screen. Distinct canopies,
// draped figures, consoles and finials cast shadows into the recesses.
function niche(k: Kit, i: number) {
  k.box(0, 1.979, -0.236, 0.593, 3.927, 1.182, fired)
  k.box(0, 1.973, 0.257, 0.243, 1.854, 0.301, freestone)
  for (const s of sides) {
    for (const y of [1.434, 1.904, 2.383]) k.box(0.168 * s, y, 0.33, 0.147, 0.188, 0.155, warm)
    k.box(s * 0.234, 2.902, 0.321, 0.107, 0.951, 0.237, freestone)
  }
  for (const [y, h, w] of [
    [0.114, 0.17, 0.736],
    [0.723, 0.174, 0.677],
    [0.99, 0.201, 0.741],
    [1.135, 0.093, 0.705],
    [2.672, 0.158, 0.61],
  ])
    k.box(0, y, -0.186, w, h, 1.224, y === 0.723 ? worn : freestone)
  k.box(0, 4.002, 0.261, 0.669, 2.956, 0.343, freestone)
  k.box(0, 4.104, 0.452, 0.469, 2.39, 0.063, 'stone:#9c866f')
  for (const s of sides) k.box(s * 0.274, 4.072, 0.491, 0.105, 2.589, 0.179, warm)
  k.cyl(0, 3.173, 0.541, 0.202, 0.102, 0.391, sill, 8)
  k.cyl(0, 3.427, 0.544, 0.244, 0.222, 0.116, freestone, 8)
  k.cyl(0, 3.879, 0.535, 0.115, 0.212, 0.851, freestone, 9)
  k.ball(0, 4.312, 0.537, 0.189, 0.27, 0.148, warm)
  const sign = i % 2 === 0 ? 1 : -1
  k.ball(0.014 * sign, 4.642, 0.552, 0.12, 0.171, 0.116, warm)
  k.ball(0.014 * sign, 4.705, 0.531, 0.139, 0.121, 0.119, sill)
  k.box(0.035 * sign, 4.251, 0.721, 0.143, 0.213, 0.042, sill, 0.213, 0, sign * 0.18)
  for (const s of sides) {
    k.rod(s * 0.142, 4.463, 0.54, s * 0.174, 4.173, 0.654, 0.068, freestone)
    k.rod(s * 0.174, 4.173, 0.654, s * 0.039, 4.229, 0.703, 0.06, warm)
    k.rod(s * 0.041, 4.108, 0.643, s * 0.115, 3.507, 0.713, 0.026, freestone)
  }
  for (const y of [5.13, 5.248]) k.cyl(0, y, 0.454, 0.404, 0.372, 0.091, worn, 8)
  for (let j = -2; j < 3; j++) {
    const a = (j * Math.PI) / 5
    k.cyl(Math.sin(a) * 0.313, 5.015, 0.436 + Math.cos(a) * 0.313, 0.049, 0.019, 0.186, freestone, 5)
  }
  k.cyl(0, 5.463, 0.451, 0.065, 0.389, 0.441, worn, 8)
  for (let j = 0; j < 4; j++) {
    const y = 5.287 + j * 0.101,
      r = 0.371 - j * 0.066
    k.cyl(0, y, 0.451, r, r + 0.023, 0.046, sill, 8)
  }
  k.ball(0, 5.738, 0.451, 0.079, 0.133, 0.079, lead)
}

function court(k: Kit) {
  // Entrance screen and the recessed range of the hall above.
  k.at(hall / 2, 0, -0.783, 0, () => {
    k.box(0, 2.025, -1.216, hall, 4.116, 2.475, fired)
    for (const s of sides) {
      k.cyl(s * (hall / 2 - 0.063), 2.211, 0.189, 0.079, 0.086, 4.38, lead, 8)
      k.box(s * (hall / 2 - 0.063), 3.795, 0.162, 0.328, 0.383, 0.336, lead)
    }
    checkers(k, hall, 4.016, 0.079)
    for (let i = -2; i <= 2; i++)
      k.at(i * bay, 0, 0.036, 0, () => {
        if (!i) entrance(k)
        else {
          plinth(k, bay, 0)
          for (const s of sides) {
            k.box(s * 0.489, 0.431, 0.052, 0.706, 0.463, 0.071, freestone)
            k.box(s * 0.489, 0.438, 0.107, 0.613, 0.371, 0.047, iron)
            for (let j = -3; j <= 3; j++) k.box(s * 0.489 + j * 0.077, 0.438, 0.138, 0.019, 0.357, 0.026, lead)
          }
          k.box(0, 1.372, 0.035, 2.484, 0.334, 0.215, freestone)
          k.box(0, 1.565, 0.147, 2.573, 0.151, 0.267, warm)
          setWindow(k, 0, 1.782, 0, 1.891, 1.719)
          arch(k, 0, 2.645, 0.169, 1.103, 0.996, 0.063, sill)
        }
        k.box(0, 4.857, -2.328, 2.024, 0.956, 0.174, warm)
        for (const u of [-0.611, 0, 0.611]) k.box(u, 4.876, -2.224, 0.517, 0.715, 0.066, glass)
        k.box(0, 5.34, -2.266, 2.276, 0.13, 0.283, sill)
      })
    for (let j = 1; j < 5; j++) {
      const u = (j - 2.5) * bay
      k.at(u, 0, 0.434, 0, () => niche(k, j))
      k.box(u, 4.478, -1.131, 0.378, 0.383, 2.37, sill, 0.297)
    }
  })
  k.at(hall / 2, 0, -recess, 0, () => {
    checkers(k, hall, 9.449, 0.072)
    k.box(0, 6.051, 0.092, hall, 0.124, 0.246, sill)
    for (let i = -2; i <= 2; i++) {
      setWindow(k, i * bay, 6.353, 0, 1.966, 2.479)
      for (let j = -3; j <= 3; j++) {
        const t = j * 0.285
        k.box(
          i * bay + 0.385 * j,
          5.252 + 0.563 * Math.cos(t * 1.438),
          0.044,
          0.21,
          0.282,
          0.138,
          j % 2 ? warm : fired,
          0,
          0,
          -t * 0.657
        )
      }
    }
    for (let i = 0; i <= 5; i++) {
      const u = (i - 2.5) * bay
      k.box(u, 6.907, 0.146, 0.492, 4.346, 0.292, fired)
      for (const y of [6.304, 8.381]) {
        k.box(u, y, 0.153, 0.591, 0.104, 0.376, worn)
        k.box(u, y + 0.131, 0.127, 0.53, 0.178, 0.381, warm)
      }
    }
    for (const s of sides) {
      k.at(s * (hall / 2 - 0.85), 0, -0.924, 0, () => {
        k.box(0, 10.841, 0, 0.988, 4.376, 1.351, freestone)
        for (let j = 0; j < 6; j++)
          for (const x of [-0.183, 0.183]) k.box(x, 9.762 + j * 0.477, 0.687, 0.216, 0.249, 0.052, fired)
        k.box(0, 13.047, 0, 1.122, 0.158, 1.49, sill)
      })
    }
  })
}

function gable(k: Kit) {
  k.tri([-3.541, 9.65, 0.045], [3.541, 9.65, 0.045], [0, 13.058, 0.045], fired)
  for (const s of sides) {
    k.rod(s * 3.535, 9.643, 0.11, 0, 13.076, 0.11, 0.156, warm)
    for (let i = 0; i < 3; i++) {
      const x = s * (1.428 + 0.709 * i),
        top = 12.928 - Math.abs(x) * 0.964
      k.box(x, 9.251 + (top - 9.251) * 0.5, 0.077, 0.177, top - 9.251, 0.171, freestone)
    }
  }
  k.box(0, 5.032, 0.134, 3.435, 1.334, 0.257, freestone)
  for (let j = -2; j <= 2; j++) foil(k, j * 0.612, 4.972, 0.27, 0.194)
  setWindow(k, 0, 6.051, 0.071, 2.792, 4.411, 4)
  for (const s of sides) k.box(s * 1.671, 8.168, 0.097, 0.159, 5.056, 0.202, warm)
  foil(k, 0, 11.32, 0.196, 0.389)
  for (const s of sides) foil(k, s * 0.794, 10.843, 0.143, 0.246)
  k.rod(0, 13.083, 0.122, 0, 13.424, 0.122, 0.042, lead)
}

function crossWing(k: Kit, w: number, south: boolean) {
  plinth(k, w, 0)
  k.box(0, 4.108, 0.086, w, 0.111, 0.18, sill)
  checkers(k, w, 9.465, 0.079)
  if (south) gable(k)
  else {
    for (let i = -1; i <= 1; i++) setWindow(k, i * 3.161, 5.336, 0, 1.941, 3.213)
    for (const x of [-1.65, 1.65]) k.box(x, 6.436, 0.082, 0.301, 5.177, 0.322, fired)
  }
  for (const x of south ? [-2.161, 0.829] : [-3.11, 0, 3.11]) setWindow(k, x, 2.193, 0, 1.051, 1.571, 2)
}

// Cut a trefoil into a square head. Only the spandrels and the inner
// reveal are solid, so the sky shows through the lantern from both streets.
function cusp(k: Kit, x: number, y: number, z: number, r: number, h: number, depth: number) {
  for (const s of sides) {
    const top: Point = [x + s * r, y + h, z]
    let a: Point = [x + s * r, y, z]
    for (const [u, v] of [
      [0.85, 0.32],
      [0.45, 0.35],
      [0.52, 0.57],
      [0.37, 0.78],
      [0, 0.91],
    ]) {
      const b: Point = [x + s * u * r, y + v * h, z],
        c: Point = [b[0], b[1], z - depth]
      k.tri(top, a, b, freestone)
      k.tri(a, b, c, worn)
      k.tri(a, c, [a[0], a[1], z - depth], worn)
      a = b
    }
    k.tri(top, a, [x, y + h, z], freestone)
  }
}

// Lights in the stair turret. The deeper lower stage has a
// quatrefoil above the two small lights. Neither has a full-width transom.
function stairLight(k: Kit, high: boolean) {
  const foot = high ? 7.95 : 4.46,
    spring = foot + (high ? 0.94 : 1.12),
    pair = spring + 0.32,
    head = high ? 9.91 : 6.97
  k.box(0, foot - 0.118, 1.483, 0.827, 0.214, 0.203, warm, 0.48)
  for (const s of sides) {
    k.box(s * 0.33, (head + foot) / 2, 1.486, 0.142, head - foot, 0.145, freestone)
    k.box(s * 0.271, (head + foot) / 2, 1.56, 0.042, head - foot, 0.065, sill)
  }
  collegeGlazing(k, 0, (foot + spring) / 2, 1.46, 0.53, spring - foot, {
    style: 'leaded',
    seed: high ? 17 : 41,
    cols: 3,
    rows: 5,
    skyRows: high ? 4 : 3,
  })
  panel(k, 0, spring + 0.416, 1.457, 0.535, 0.832, high ? 'glass:#9aabb4' : 'glass:#788897')
  cusp(k, 0, spring, 1.537, 0.267, 0.32, 0.073)
  k.box(0, pair + 0.25, 1.502, 0.062, 0.512, 0.103, freestone)
  for (const s of sides) cusp(k, s * 0.148, pair + 0.288, 1.55, 0.12, 0.225, 0.082)
  const top = pair + 0.512
  k.box(0, (head + top) / 2, 1.476, 0.533, head - top, 0.106, warm)
  if (!high) foil(k, 0, 6.671, 1.53, 0.265, 'glass:#73818b')
}

// Low relief in the moulded band. The small paired leaves are a
// simplification of the scrolls seen over the garden rail.
function carvedBand(k: Kit) {
  for (const x of [-0.41, 0, 0.41]) {
    for (const s of sides) {
      const foot: Point = [x, 2.72, 1.579],
        tip: Point = [x + s * 0.184, 2.72 + s * 0.09, 1.568],
        centre: Point = [x + s * 0.09, 2.72 + 0.042 * s, 1.641]
      for (const t of sides) {
        const edge: Point = [x + s * 0.096 - t * 0.043, 2.72 + 0.04 * s + t * 0.093, 1.569]
        k.tri(foot, centre, edge, warm)
        k.tri(edge, centre, tip, freestone)
      }
      k.rod(x, 2.72, 1.583, x + s * 0.204, 2.72 - s * 0.055, 1.59, 0.028, sill, 5)
    }
  }
}

// Each open face has two small lower lights and a larger upper trefoil.
// The three slopes above it follow one octagonal hip, ending at the
// finial. Use flat stone facets and carry the moulding over both bends.
function lanternFace(k: Kit) {
  k.box(0.47, 12.125, 1.135, 0.224, 0.972, 0.202, freestone, 0, Math.PI / 8)
  k.box(0, 11.844, 1.139, 0.061, 0.41, 0.128, sill)
  for (const s of sides) {
    cusp(k, s * 0.203, 11.823, 1.203, 0.174, 0.229, 0.126)
    k.box(s * 0.332, 12.339, 1.13, 0.109, 0.525, 0.144, freestone)
  }
  k.box(0, 12.07, 1.134, 0.789, 0.057, 0.154, sill)
  cusp(k, 0, 12.098, 1.204, 0.282, 0.51, 0.139)

  const profile = [
    [12.89, 1.36],
    [13.355, 1.23],
    [13.86, 0.91],
    [14.43, 0.13],
  ]
  const edge = (y: number, r: number): Point => [r * Math.sin(Math.PI / 8), y, r * Math.cos(Math.PI / 8)]
  for (let i = 1; i < profile.length; i++) {
    const [y, r] = profile[i - 1],
      [top, radius] = profile[i],
      a = edge(y, r),
      b = edge(top, radius),
      c: Point = [-b[0], top, b[2]],
      d: Point = [-a[0], y, a[2]]
    k.tri(d, a, b, warm)
    k.tri(d, b, c, warm)
    k.rod(...a, ...b, 0.04, sill, 5)
    if (i < 3) k.cyl(b[0], top + 0.046, b[2], 0.023, 0.075, 0.18, freestone, 5)
  }
}

// John Sutton, 5 December 2025 and Mr Ignavy, 10 August 2020.
// https://www.geograph.org.uk/photo/8206976
// https://www.geograph.org.uk/photo/6702615
// Three glazed faces and the open lantern from St John’s Street, 1 January 2013.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_front,_Cambridge.jpg
// Keep the surveyed footprint and existing 15.32 m tip. Above the triple
// blind arcade the open lantern steps in behind a projecting stone lip.
function corner(k: Kit) {
  const halfAngle = Math.PI / 8,
    face = 1.543 * Math.cos(halfAngle),
    width = 2 * 1.543 * Math.sin(halfAngle)
  for (const [y, h, r] of [
    [0.227, 0.113, 1.616],
    [0.935, 0.217, 1.683],
    [2.39, 0.073, 1.703],
    [2.51, 0.121, 1.744],
    [2.72, 0.312, 1.706],
    [2.913, 0.102, 1.768],
    [7.048, 0.125, 1.731],
    [10.014, 0.173, 1.72],
    [11.4, 0.108, 1.703],
    [11.56, 0.236, 1.673],
    [12.681, 0.166, 1.362],
    [12.832, 0.143, 1.437],
  ])
    k.cyl(0, y, 0, r, r, h, freestone, 8, 0, halfAngle)
  for (let i = 0; i < 8; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      // Flat brick faces keep the courses in metres. The back of the
      // octagon is inside the cross-wing below the roof.
      panel(k, 0, 5.7, face, width, 11.4, fired)
      if (i <= 4) {
        // The mapped vertices 22 and 23 stand proud of a regular octagon.
        // Keep the dressed edges and the west glass clear of that wall.
        const proud = i === 1 || i === 2
        for (const s of sides) {
          k.box(s * 0.516, 1.279, proud ? 1.503 : 1.443, 0.164, 2.311, 0.165, freestone)
          for (const y of [1.284, 1.924]) k.box(s * 0.38, y, proud ? 1.516 : 1.455, 0.147, 0.25, 0.131, warm)
          k.box(s * 0.497, 6.444, 1.476, 0.204, 7.025, 0.217, freestone)
          k.box(s * 0.458, 6.448, 1.591, 0.055, 7.026, 0.068, sill)
        }
        carvedBand(k)
        if (i >= 1 && i <= 3)
          k.at(0, 0, proud ? 0.102 : 0, 0, () => {
            stairLight(k, false)
            stairLight(k, true)
          })
        if (i === 4) k.box(0, 9.108, 1.475, 0.797, 0.402, 0.184, sill, 0.41)
      }
      for (const s of sides) {
        k.box(s * 0.516, 10.728, 1.476, 0.188, 1.267, 0.182, warm)
        k.box(s * 0.161, 10.674, 1.467, 0.115, 1.158, 0.153, freestone)
      }
      for (let j = -1; j <= 1; j++) cusp(k, j * 0.322, 10.926, 1.55, 0.104, 0.247, 0.122)
      k.box(0, 10.168, 1.461, 0.882, 0.143, 0.132, sill)
      k.box(0, 11.268, 1.468, 0.933, 0.197, 0.159, freestone)
      lanternFace(k)
    })
  }
  k.cyl(0, 14.694, 0, 0.068, 0.152, 0.694, sill, 8, 0, halfAngle)
  k.cyl(0, 14.536, 0, 0.158, 0.158, 0.084, freestone, 8)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.rod(0, 14.69, 0, 0.147, 14.876, 0, 0.053, freestone, 5)
      k.rod(0.147, 14.853, 0, 0.113, 15.011, 0, 0.049, warm, 5)
    })
  k.cyl(0, 15.071, 0, 0.114, 0.114, 0.148, warm, 8)
  k.cyl(0, 15.232, 0, 0.023, 0.075, 0.184, freestone, 5)
}

// Looking across All Saints’ Garden, 12 April 2021 and 30 December 2024.
// https://www.geograph.org.uk/photo/6815564
// https://www.geograph.org.uk/photo/7949571
// The paired chequered stacks stand on the taller hall behind the
// transverse roof. Keep the survey's 15.3 m ridge between them.
function hallEnd(k: Kit) {
  const apex: Point = [0, 15.3, 0.046]
  k.box(0, 11.722, -0.989, 5.52, 4.14, 2.062, fired)
  k.tri([-2.76, 13.77, 0.046], [2.76, 13.77, 0.046], apex, fired)
  k.tri([2.76, 13.77, -2], [-2.76, 13.77, -2], [0, 15.3, -2], fired)
  k.cyl(0, 12.984, 0.045, 1.021, 1.021, 0.115, warm, 18, Math.PI / 2)
  k.cyl(0, 12.984, 0.094, 0.878, 0.878, 0.066, 'brick:#976a54', 18, Math.PI / 2)
  k.box(0, 13.983, 0.121, 0.229, 0.342, 0.137, sill)
  for (const s of sides) {
    const foot: Point = [s * 2.76, 13.77, 0.046]
    strip(k, foot, apex, 0.202, 0.293, freestone)
    pitch(k, [foot, [foot[0], foot[1], -2], [0, 15.3, -2], apex], tiles)
    k.at(s * 2.2, 0, 0.113, 0, () => {
      // Unsmoothed TL4055 DSM minus DTM. The two caps are about
      // 16.32 m at 49.83, -419.01 and 16.65 m at 53.80, -417.90.
      const top = s < 0 ? 16.23 : 16.56
      k.box(0, (top + 10) / 2, 0, 1.233, top - 10, 1.473, freestone)
      for (const u of [-0.329, 0, 0.329]) {
        for (let i = 0; i < 7; i++) k.box(u, top - 0.514 - i * 0.643, 0.738, 0.172, 0.304, 0.031, fired)
        k.box(u, top - 2.431, 0.761, 0.045, 4.426, 0.054, worn)
      }
      k.box(0, top - 0.132, 0, 1.329, 0.265, 1.542, warm)
      k.box(0, top + 0.042, 0, 1.416, 0.091, 1.632, sill)
    })
  }
}

// End wall above the Quincentenary Gate, between survey vertices 26
// and 27. The two panels below the foils appear bricked in.
function eastGable(k: Kit) {
  const peak: Point = [0, 12.529, 0.119]
  k.tri([-4.4, 9.665, 0.04], [4.4, 9.665, 0.04], [0, 12.529, 0.04], fired)
  k.box(0, 8.084, 0.062, 8.821, 0.164, 0.21, freestone)
  for (const s of sides) {
    strip(k, [s * 4.4, 9.672, 0.119], peak, 0.209, 0.309, warm)
    const x = s * 0.924
    k.box(x, 9.195, 0.096, 1.732, 2.174, 0.152, warm)
    k.box(x, 9.128, 0.157, 1.332, 1.946, 0.086, fired)
    k.box(x, 9.613, 0.208, 1.204, 0.63, 0.023, 'brick:#b0988f')
    k.box(x, 9.221, 0.222, 1.421, 0.105, 0.169, sill)
    k.box(x, 9.604, 0.219, 0.084, 0.712, 0.099, freestone)
    foil(k, s * 0.646, 10.825, 0.132, 0.372)
  }
  foil(k, 0, 11.612, 0.124, 0.393)
  for (const y of [1.043, 4.562, 7.693]) k.box(1.234, y, 0.032, 11.244, 0.12, 0.17, warm)
  // The short return beyond the gable has a single arched recess.
  k.box(5.602, 8.042, 0.072, 1.543, 0.668, 0.116, warm)
  k.box(5.602, 8.091, 0.139, 1.296, 0.555, 0.033, 'brick:#b0988f')
  arch(k, 5.602, 8.368, 0.174, 0.648, 0.546, 0.127, warm, 'brick:#b0988f', 6)
}

// The August 2020 close view shows uninterrupted upper lights and two
// stone-headed pairs under dark, steeply sloped hoods by the turret.
// https://www.geograph.org.uk/photo/6702615
function lowerPair(k: Kit) {
  k.box(0, 2.553, 0.059, 1.936, 1.985, 0.21, freestone)
  for (const s of sides) {
    const x = s * 0.438
    k.box(x, 2.491, 0.165, 0.68, 1.493, 0.029, glass)
    arch(k, x, 3.203, 0.193, 0.34, 0.235, 0.059, warm, glass, 4)
    k.box(x, 2.55, 0.187, 0.043, 1.607, 0.046, worn)
  }
  k.box(0, 1.521, 0.121, 2.153, 0.138, 0.352, sill)
}

// The garden range has three uninterrupted lights. The small central
// pair and quatrefoil sit higher than the two cusped side openings.
function gardenWindow(k: Kit, bayIndex: number) {
  const spring = 2.098
  k.box(0, 2.774, -0.05, 2.79, 1.352, 0.136, freestone)
  surround(k, 1.89, spring, 0.866, 'glass:#5c6878')
  arch(k, 0, spring, 0.197, 1.134, 1.061, 0.055, warm)
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.63
    collegeGlazing(k, x, spring / 2, 0.089, 0.56, spring, {
      style: 'leaded',
      seed: 7 * bayIndex + j + 1,
      cols: 3,
      rows: 7,
      skyRows: 3 + ((bayIndex + j + 1) % 2),
    })
    cusp(k, x, 1.766, 0.166, 0.277, 0.339, 0.068)
  }
  k.box(0, 2.283, 0.136, 0.057, 0.374, 0.097, freestone)
  foil(k, 0, 2.679, 0.155, 0.224, 'glass:#758696')
  for (const s of sides) {
    k.box(s * 0.315, 1.412, 0.134, 0.086, 2.824, 0.108, freestone)
    cusp(k, s * 0.152, 2.249, 0.172, 0.125, 0.216, 0.053)
    cusp(k, s * 0.63, 2.123, 0.171, 0.274, 0.31, 0.054)
    k.rod(s * 0.328, 2.22, 0.177, s * 0.673, 2.608, 0.177, 0.036, sill, 5)
    k.rod(s * 0.254, 3.133, 0.181, 0, 3.359, 0.178, 0.048, sill, 6)
    // Brick slits and small reliefs between the moulding and the buttress.
    panel(k, s * 1.257, 2.926, 0.027, 0.128, 0.623, fired)
    cusp(k, s * 1.257, 3.082, 0.079, 0.067, 0.164, 0.048)
    k.rod(s * 1.045, 3.084, 0.046, s * 0.948, 3.237, 0.073, 0.046, warm, 5)
    k.rod(s * 1.045, 3.084, 0.046, s * 1.127, 3.219, 0.067, 0.046, warm, 5)
  }
}

function allSaints(k: Kit) {
  const w = 16.05
  // The low roof runs from the existing St John's Street gable to the
  // exposed court end. Keep the roughly 2.8 m rise over the surveyed
  // south eaves, starting at the model's continuous 9.7 m wall head.
  const west: Point = [-10.952, 13.058, -4.021],
    east: Point = [8.025, 12.529, -4.406]
  pitch(k, [[-10.952, 9.665, -0.48], [-8.077, 9.665, 0], [8.025, 9.665, 0], east, west], tiles)
  pitch(k, [[-10.952, 9.665, -7.562], west, east, [8.025, 9.665, -8.806]], tiles)
  strip(k, west, east, 0.132, 0.221, lead)
  k.at(8.025, 0, -4.406, Math.PI / 2, () => eastGable(k))
  k.at(0.37, 0, -11.545, 0, () => hallEnd(k))
  plinth(k, w, 0)
  checkers(k, w, 9.446, 0.072)
  k.rod(-w / 2, 9.762, 0.144, w / 2, 9.762, 0.144, 0.069, lead)
  for (const s of sides) {
    const u = s * (w / 2 - 0.163)
    k.cyl(u, 4.889, 0.216, 0.062, 0.062, 9.572, lead)
    k.box(u, 9.484, 0.178, 0.319, 0.421, 0.298, lead)
    for (const y of [1.36, 4.233, 7.806]) k.box(u, y, 0.114, 0.187, 0.045, 0.283, iron)
  }
  k.box(0, 5.163, 0.095, w, 0.096, 0.206, sill)
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 3.16
    k.at(x, 5.659, 0, 0, () => gardenWindow(k, i))
    if (i < 2) k.at(x, 0, 0, 0, () => lowerPair(k))
    else if (i === 2) entrance(k)
    else setWindow(k, x, 1.972, 0, 0.742, 1.435, 1)
    if (i < 3) {
      const y = i === 2 ? 3.804 : 3.591
      k.box(x, y, 0.148, 2.44, 0.134, 0.414, warm)
      for (let j = -1; j <= 1; j++)
        k.box(x + j * 0.806, y + 0.29, 0.161, 0.799, 0.139, 0.683, 'stone:#867e70', 0.973)
      k.box(x, y + 0.56, 0.029, 2.452, 0.059, 0.149, lead)
    }
  }
  for (let i = 1; i < 5; i++) {
    const x = (i - 2.5) * 3.16
    k.box(x, 6.467, 0.122, 0.373, 4.097, 0.347, fired)
    for (const y of [5.267, 8.345]) k.box(x, y, 0.156, 0.477, 0.207, 0.38, freestone)
    k.box(x, 5.126, 0.197, 0.493, 0.094, 0.44, sill)
    k.box(x, 8.469, 0.166, 0.494, 0.079, 0.419, worn)
    for (const s of sides) {
      const edge = x + 0.192 * s
      k.tri([edge, 8.49, -0.112], [edge, 8.49, 0.278], [edge, 8.86, -0.112], warm)
    }
    k.box(x, 8.665, 0.154, 0.408, 0.148, 0.484, 'stone:#998971', 0.816)
  }
}

export default {
  id: 'w263621279',
  name: 'Old Divinity School',
  view: [34.61, -421.86, 42.81, -427.35, 4.064],
  wall: fired,
  roof: tiles,
  // Move just the upper hall back behind the street screen. The entrance
  // returns in the mapped ground plan remain intact for physics and routing.
  shell(b) {
    const a = b.points[1],
      c = b.points[20],
      yaw = yawOf(a, c)
    const back = ([x, z]: Vec2): Vec2 => [x - Math.sin(yaw) * recess, z - Math.cos(yaw) * recess]
    return { ...b, points: [...b.points.slice(0, 2), back(a), back(c), ...b.points.slice(20)] }
  },
  facade(k, { a, b, x, z, w }) {
    if (w > 3 && w < 3.4 && x > 39 && x < 48 && z > -437 && z < -416) {
      checkers(k, w, 9.466, 0.073)
      k.box(0, 6.658, 0.054, 0.492, 3.141, 0.119, freestone)
      k.box(0, 6.766, 0.126, 0.377, 2.576, 0.058, worn)
      k.cyl(0, 6.849, 0.197, 0.102, 0.165, 1.398, warm, 8)
      k.ball(0, 7.687, 0.211, 0.117, 0.169, 0.121, freestone)
      return true
    }
    if (x < 53 && z < -433 && a[0] < 50 && b[0] < 50 && w > 11) {
      crossWing(k, w, false)
      return true
    }
    if (x < 46.8 && z > -437 && z < -408) return true
    if (z > -411 && w > 9) return true
    return false
  },
  extra(k, b) {
    const a = b.points[1],
      c = b.points[20]
    k.at(a[0], 0, a[1], yawOf(a, c), () => {
      court(k)
      k.at(21.219, 0, 0, 0, () => crossWing(k, 8.009, true))
      k.at(24.672, 0, -1.472, 0, () => corner(k))
      k.at(25.24, 0, -10.952, Math.PI / 2, () => allSaints(k))
    })
  },
} satisfies BuildingDetail
