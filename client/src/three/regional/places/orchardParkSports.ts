import type { Vec2 } from '../../../geo'
import { terrain, rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { alongParts, cycleStand, pave, sheet } from '../placeParts'
import { bench } from '../wychfieldParts'
import {
  benches,
  bin,
  buildingYaw,
  columns,
  depth,
  fences,
  gate,
  goals,
  lights,
  pavilion,
  pitchYaw,
  racks,
  shelter,
  store,
  turf,
  width,
} from './plans/orchardParkSports'

// Orchard Park Community Council, Sports Facilities, astro2.jpg.
// In the raised view the centre and both arcs are yellow. The wire
// fence is the entire touchline, including the two recessed nets.
const green = 'enamel:#205542',
  steel = 'metal:#acb2b3',
  white = '#eeeee4',
  yellow = 'marking:#efc34f'

export function wirePanel(k: Kit, w: number, low: number, high: number, tint: string, spacing = 0.19) {
  const n = Math.ceil(w / spacing),
    m = Math.ceil((high - low) / spacing)
  for (let j = 1; j < n; j++) panel(k, w * (j / n - 0.5), (low + high) / 2, 0, 0.011, high - low, tint)
  for (let j = 1; j < m; j++) panel(k, 0, low + ((high - low) * j) / m, 0.004, w, 0.011, tint)
}

export function floodlight(k: Kit, [x, z]: Vec2, aim: Vec2, h: number) {
  const yaw = Math.atan2(aim[0] - x, aim[1] - z)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, h / 2 - 0.16, 0, 0.057, 0.088, h, steel, 8)
      k.box(0, h - 0.279, 0, 1.043, 0.066, 0.07, steel)
      for (const s of [-1, 1]) {
        k.box(0.368 * s, h - 0.179, 0.173, 0.502, 0.307, 0.189, 'metal:#899297', 0.63)
        k.box(0.368 * s, h - 0.24, 0.259, 0.442, 0.244, 0.021, '#e4e5d8', 0.63)
      }
    })
  )
}

export function surface(k: Kit, x: number, z: number, w: number, d: number, y: number, tint: string) {
  k.convexGround(
    [
      [x, z],
      [x + w, z],
      [x + w, z + d],
      [x, z + d],
    ],
    y,
    tint
  )
}

function pitch(k: Kit) {
  surface(k, -0.074, -0.081, width + 0.148, depth + 0.162, -0.013, 'asphalt:#d3ef59')
  surface(k, 0, depth / 2 - 0.041, width, 0.082, -0.004, yellow)
  const arc = (z: number, r: number, start: number, steps: number) => {
    const point = (angle: number, d: number): Vec2 => [width / 2 + d * Math.cos(angle), z + d * Math.sin(angle)]
    for (let i = 0; i < steps; i++) {
      const a = start + (i * Math.PI) / 20,
        b = a + Math.PI / 20
      k.convexGround(
        [point(a, r - 0.041), point(a, r + 0.041), point(b, r + 0.041), point(b, r - 0.041)],
        -0.004,
        yellow
      )
    }
  }
  arc(0, 6.15, 0, 20)
  arc(depth, 6.15, Math.PI, 20)
  arc(depth / 2, 2.85, 0, 40)
  for (const z of [0, depth]) {
    const back = z ? depth : -0.83
    surface(k, 12.9, back, 4.15, 0.83, -0.014, 'asphalt:#b4d953')
    k.at(width / 2, 0, z, 0, () => {
      for (const s of [-1, 1]) {
        k.box(s * 2.075, 1, 0, 0.082, 2.162, 0.082, white)
        k.rod(s * 2.075, 2.048, 0, s * 2.075, 2.048, z ? 0.83 : -0.83, 0.027, white, 6)
      }
      k.box(0, 2.054, 0, 4.201, 0.08, 0.08, white)
      k.box(0, 3.483, 0, 4.15, 0.056, 0.053, green)
      wirePanel(k, 4.15, 2.09, 3.47, green)
    })
  }
}

function* enclosure(k: Kit) {
  for (const line of fences)
    yield* alongParts(k, line, 2.54, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 1.732, 0, 0.078, 3.641, 0.078, green)
      for (const y of [0.078, 3.476]) k.box(0, y, 0, size, 0.048, 0.041, green)
      wirePanel(k, size, 0.073, 3.472, green)
    })
  yield* alongParts(k, gate, 2, (size) => {
    for (const y of [0.093, 2.289, 3.476]) k.box(0, y, 0, size, 0.073, 0.077, green)
    wirePanel(k, size, 0.075, 3.481, green, 0.132)
    k.box(-0.71, 1.164, -0.052, 0.143, 0.237, 0.061, '#454a49')
    k.box(0, 1.61, -0.041, 0.481, 0.326, 0.041, white)
    for (let j = 0; j < 5; j++) panel(k, 0, 1.704 - 0.045 * j, -0.064, j === 0 ? 0.254 : 0.362, 0.017, green)
  })
  for (const line of goals)
    yield* alongParts(k, line, 5, (size) => {
      k.box(size / 2, 1.008, 0, 0.047, 2.109, 0.047, white)
      for (const y of [0.077, 2.042]) k.box(0, y, 0, size, 0.046, 0.039, white)
      wirePanel(k, size, 0.075, 2.048, '#d9dcc9', 0.159)
    })
}

// Low timber stores next to the cycle shelter. Three slightly curved
// sheet sections with a joint at each jamb, seen above the doors.
function stores(k: Kit) {
  const timber = 'weatheredOak:#8f4941',
    trim = '#6d3933',
    sheeting = 'metal:#a9685e'
  k.box(0, 1.247, 0, 9.48, 2.827, 4.17, timber)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 3.16
    k.box(x, 1.293, 2.113, 3.048, 2.572, 0.083, i === 1 ? 'weatheredOak:#904844' : 'weatheredOak:#97524c')
    for (let j = 1; j < 14; j++) panel(k, x, 0.191 * j, 2.156, 3.001, 0.014, trim)
    k.box(x, 1.293, 2.164, 0.032, 2.571, 0.051, trim)
    for (const s of [-1, 1])
      for (const y of [0.236, 2.273]) k.box(x + s * 1.383, y, 2.174, 0.281, 0.051, 0.039, '#4a4544')
    k.box(x + 0.051, 1.145, 2.19, 0.19, 0.054, 0.052, steel)
  }
  for (const s of [-1, 1]) k.box(4.692 * s, 1.26, 2.097, 0.129, 2.842, 0.171, trim)
  panel(k, 4.174, 2.221, 2.177, 0.405, 0.379, white)
  for (let i = -2; i <= 2; i++) {
    const z = i * 0.89,
      y = 3.047 - 0.087 * i * i
    k.box(0, y, z, 9.819, 0.077, 0.928, sheeting, 0.195 * i)
    for (const x of [-4.756, -1.582, 1.582, 4.756]) k.box(x, y + 0.047, z, 0.038, 0.054, 0.929, trim, 0.195 * i)
  }
  for (const s of [-1, 1])
    k.at(4.731 * s, 0, 0, (s * Math.PI) / 2, () => {
      sheet(
        k,
        [
          [-2.082, 2.521, 0],
          [-1.331, 2.884, 0],
          [-0.442, 3.056, 0],
          [0.442, 3.056, 0],
          [1.331, 2.884, 0],
          [2.082, 2.521, 0],
        ],
        timber
      )
    })
}

function cycles(k: Kit) {
  for (const x of [-1.279, -0.438, 0.438, 1.279]) cycleStand(k, x, 0)
  for (const x of [-1.648, 0, 1.648]) {
    for (const s of [-1, 1]) k.cyl(x, 0.814, 0.866 * s, 0.028, 0.028, 1.841, steel, 6)
    for (let i = -2; i <= 2; i++)
      k.rod(
        x,
        1.694 + 0.539 * Math.cos((i - 0.5) * 0.516),
        0.923 * Math.sin((i - 0.5) * 0.516),
        x,
        1.694 + 0.539 * Math.cos((i + 0.5) * 0.516),
        0.923 * Math.sin((i + 0.5) * 0.516),
        0.033,
        steel,
        6
      )
  }
  for (let i = -2; i <= 2; i++) {
    const point = (x: number, t: number): [number, number, number] => [
      x,
      1.695 + 0.539 * Math.cos(t * 0.516),
      0.923 * Math.sin(t * 0.516),
    ]
    sheet(
      k,
      [point(-1.713, i - 0.5), point(1.713, i - 0.5), point(1.713, i + 0.5), point(-1.713, i + 0.5)],
      'plateGlass:#a5c0ce'
    )
  }
}

function apron(k: Kit) {
  const yard = [
    [-15.5, -13.961],
    [23, -13.961],
    [31.273, -11.92],
    [34.4, -7.8],
    [36.33, -2.25],
    [31.1, 7.05],
    [19.33, 10.7],
    [-9.61, 15.35],
    [-15.5, 13.25],
  ]
  pave(
    k,
    yard.map(([x, z]) => pavilion(x, z)),
    -0.029,
    'asphalt:#b1aaa0'
  )
  pave(
    k,
    [
      turf(-4.21, -2.65),
      turf(width + 0.227, -2.65),
      turf(width + 0.227, 0.064),
      turf(-0.018, 0.064),
      turf(-0.018, depth - 0.067),
      turf(width + 0.227, depth - 0.067),
      turf(width + 0.227, depth + 2.28),
      turf(-4.21, depth + 2.28),
    ],
    -0.022,
    'asphalt:#98918a'
  )
  const [x, z] = pavilion(0, 0)
  terrain(k, () =>
    k.at(x, 0, z, buildingYaw, () => {
      for (let i = -6; i <= 6; i++) surface(k, 2.529 * i, -13.84, 0.079, 4.825, -0.013, 'marking:#d8d5c9')
      surface(k, -15.168, -9.06, 30.411, 0.073, -0.013, 'marking:#d8d5c9')
      // Paired accessible bays with hatched transfers.
      for (const u of [21.59, 25.09, 28.59]) {
        for (const side of [0, 0.961]) surface(k, u + side, 1.226, 0.079, 4.896, -0.013, yellow)
        for (let i = 0; i <= 5; i++)
          k.at(u + 0.499, 0, 1.728 + i * 0.771, Math.PI / 4, () =>
            surface(k, -0.666, -0.031, 1.333, 0.062, -0.011, yellow)
          )
      }
      surface(k, 21.59, 6.066, 8.041, 0.06, -0.013, yellow)
      for (const x of [23.876, 27.321])
        k.at(x, 0, 2.395, 0, () => {
          const stripe = (a: number, b: number, c: number, d: number) =>
            k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () =>
              surface(k, -Math.hypot(c - a, d - b) / 2, -0.041, Math.hypot(c - a, d - b), 0.082, -0.012, yellow)
            )
          surface(k, -0.119, -0.612, 0.207, 0.194, -0.012, yellow)
          stripe(-0.038, -0.416, 0.024, 0.09)
          stripe(-0.025, -0.187, 0.229, -0.187)
          stripe(0.012, 0.083, 0.332, 0.083)
          stripe(0.312, 0.073, 0.464, 0.419)
          for (let i = 0; i < 9; i++) {
            const a = 3.95 - 0.456 * i,
              b = a - 0.456
            stripe(
              -0.089 + 0.322 * Math.cos(a),
              0.224 + 0.322 * Math.sin(a),
              -0.089 + 0.322 * Math.cos(b),
              0.224 + 0.322 * Math.sin(b)
            )
          }
        })
    })
  )
}

export default {
  *paint(k) {
    apron(k)
    yield
    const [x, z] = turf(0, 0)
    terrain(k, () => k.at(x, 0, z, pitchYaw, () => pitch(k)))
    yield
    yield* enclosure(k)
    for (const p of lights) floodlight(k, p, turf(width / 2, depth / 2), 9.7)
    for (const [x, z] of benches)
      terrain(k, () => k.at(x, 0, z, pitchYaw + Math.PI / 2, () => bench(k, 2.68, 'metal:#778181')))
    yield
    const place = ([x, z]: Vec2, paint: (k: Kit) => void) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, buildingYaw, () => paint(k)))
    place(store, stores)
    place(shelter, cycles)
    for (const rack of racks)
      place(rack, (k) => {
        for (const x of [-0.872, 0, 0.872]) cycleStand(k, x, 0)
      })
    yield
    place(bin, (k) => {
      k.box(0, 0.574, 0, 1.149, 1.192, 0.82, 'enamel:#0380b7')
      k.box(0, 1.216, 0, 1.165, 0.109, 0.892, '#159bca', 0.29)
      panel(k, 0, 1.022, 0.414, 0.816, 0.072, '#133652')
      panel(k, 0, 0.849, 0.414, 0.248, 0.162, '#d7bb64')
    })
    for (const point of columns)
      place(point, (k) => {
        k.cyl(0, 2.107, 0, 0.043, 0.079, 4.52, 'metal:#4a6474', 8)
        k.cyl(0, 4.307, 0, 0.089, 0.25, 0.121, 'enamel:#337393', 10)
        k.cyl(0, 4.204, 0, 0.218, 0.113, 0.092, '#e7e5d8', 10)
      })
    yield
  },
} satisfies Place
