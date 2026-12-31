import type { Vec2 } from '../../geo'
import { absolute, rigid, terrain, type Kit } from '../kit'
import { parkedCar } from './parking'
import { along } from './placeParts'
import { lightBicycle } from './stEdmundsCycles'
import type { ParkedCar, Thing } from './laidStreet'

// Posts, fences, poles, bins and cars around Emmanuel Road and Parker Street.
// Every upright thing stands level at the height of the ground under it.
const black = 'enamel:#1f2224',
  grey = 'metal:#8d9294',
  dark = '#232628'

export const stand = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) =>
  terrain(k, () => k.at(x, 0, z, yaw, () => rigid(k, k.ground(0, 0), paint)))

// A photographed car may be shorter than the marked bay. Leave the bay
// and wheel track alone, varying only the length and height of the car.
const profiles = {
  hatch: { scale: 0.874, height: 0.982 },
  saloon: { scale: 1, height: 0.958 },
  estate: { scale: 1, height: 1.025 },
}
export function parked(k: Kit, list: ParkedCar[]) {
  const shade = list.some((car) => car.body)
  for (const { at, yaw, paint, body } of list) {
    const size = body ? profiles[body] : { scale: 1 - (paint % 3) * 0.058, height: paint % 2 ? 1.05 : 0.982 }
    const angle = yaw + Math.PI / 2
    parkedCar(k, { centre: at, yaw: angle, ...size, paint, body })
    if (shade) {
      const w = 1.11,
        d = 2.42 * size.scale,
        tint = 'carShade:#101317'
      terrain(k, () =>
        k.at(at[0], -0.004, at[1], angle, () => {
          k.tri([-w, 0, -d], [-w, 0, d], [w, 0, d], tint, [
            [0, 0],
            [0, 1],
            [1, 1],
          ])
          k.tri([-w, 0, -d], [w, 0, d], [w, 0, -d], tint, [
            [0, 0],
            [1, 1],
            [1, 0],
          ])
        })
      )
    }
  }
}
export function bikes(k: Kit, list: Thing[]) {
  for (const { at, yaw, kind } of list) stand(k, at, yaw, () => lightBicycle(k, kind))
}
const shells = ['#2b2d2f', '#274a86', '#2f5a3b']
/** Wheeled bin with its handle to the wall. */
export function bins(k: Kit, list: Thing[]) {
  for (const { at, yaw, kind } of list)
    stand(k, at, yaw, () => {
      const body = shells[kind]
      k.box(0, 0.3, 0, 0.47, 0.44, 0.5, body)
      k.box(0, 0.74, 0.01, 0.54, 0.46, 0.6, body)
      k.box(0, 0.965, 0.02, 0.58, 0.03, 0.66, body)
      k.box(0, 1.01, 0, 0.56, 0.07, 0.68, body, 0.06)
      k.rod(-0.24, 1, -0.36, 0.24, 1, -0.36, 0.016, body, 6)
      for (const s of [-1, 1]) k.cyl(s * 0.24, 0.1, -0.24, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
    })
}

/** Tall grey column with a short arm and a flat lantern towards local +Z. */
export function column(k: Kit, at: Vec2, yaw: number, high = 7.6, paint = grey) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.62, 0, 0.08, 0.09, 1.5, paint, 10)
    k.cyl(0, high / 2 + 0.6, 0, 0.042, 0.062, high - 1.2, paint, 10)
    k.rod(0, high - 0.05, 0, 0, high + 0.1, 0.55, 0.026, paint, 6)
    k.box(0, high + 0.12, 0.78, 0.22, 0.08, 0.56, '#70777a', 0.05)
    k.box(0, high + 0.077, 0.8, 0.17, 0.012, 0.42, '#e8e4d2', 0.05)
  })
}
/** Black column with a curved arm, as at Emmanuel House. */
export function swanLamp(k: Kit, at: Vec2, yaw: number, high = 5.6) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.5, 0, 0.075, 0.095, 1.2, black, 12)
    k.cyl(0, 1.14, 0, 0.09, 0.09, 0.07, black, 12)
    k.cyl(0, high / 2 + 0.5, 0, 0.036, 0.055, high - 1, black, 10)
    const arm = (t: number): [number, number, number] => [
      0,
      high - 0.05 + Math.sin(t * Math.PI * 0.8) * 0.42,
      0.42 - Math.cos(t * Math.PI * 0.8) * 0.42,
    ]
    for (let i = 0; i < 6; i++) k.rod(...arm(i / 6), ...arm((i + 1) / 6), 0.02, black, 6)
    const [, y, z] = arm(1)
    k.cyl(0, y - 0.07, z, 0.05, 0.17, 0.16, black, 14)
    k.cyl(0, y - 0.17, z, 0.12, 0.09, 0.07, '#ebe6d2', 12)
  })
}

/** Belisha beacon with black and white bands. */
export function beacon(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.3, 0, 0.06, 0.065, 0.66, black, 10)
    for (let i = 0; i < 6; i++) k.cyl(0, 0.79 + i * 0.36, 0, 0.046, 0.046, 0.36, i % 2 ? dark : '#e9e8e2', 10)
    k.cyl(0, 2.79, 0, 0.09, 0.05, 0.06, dark, 10)
    k.ball(0, 2.97, 0, 0.17, 0.17, 0.17, '#eeae22')
  })
}

/** Square timber post with a worn top, or a round black one with a white band. */
export function bollard(k: Kit, at: Vec2, yaw: number, timber = false) {
  stand(k, at, yaw, () => {
    if (timber) {
      k.box(0, 0.38, 0, 0.13, 0.9, 0.13, 'matte:#6b5946')
      k.box(0, 0.84, 0, 0.09, 0.04, 0.09, 'matte:#7b6955')
      return
    }
    k.cyl(0, 0.44, 0, 0.07, 0.08, 0.98, black, 12)
    k.cyl(0, 0.94, 0, 0.045, 0.07, 0.07, black, 12)
    k.cyl(0, 0.76, 0, 0.0745, 0.0755, 0.09, '#e6e4dc', 12)
  })
}
/** Post of a parking bay with a small plate. Its words cannot be read in the photographs. */
export function plate(k: Kit, at: Vec2, yaw: number, amber = false) {
  stand(k, at, yaw, () => {
    k.cyl(0, 1.25, 0, 0.03, 0.03, 2.6, grey, 8)
    k.box(0, 2.18, 0.038, 0.3, 0.42, 0.012, '#e6e6e0')
    k.box(0, 2.29, 0.046, 0.22, 0.14, 0.006, '#2c59a8')
    if (amber) k.box(0, 2.54, 0.038, 0.27, 0.2, 0.012, '#e2ae2a')
  })
}

/** Low iron fence of the park: two rails, close bars with pointed heads. */
export function ironFence(k: Kit, line: Vec2[], high = 1.2) {
  along(k, line, 2.4, (size, _, last) => {
    for (const y of [0.16, high - 0.16]) k.box(0, y, 0, size, 0.035, 0.02, black)
    const n = Math.round(size / 0.13)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * size, high / 2 + 0.05, 0, 0.018, high - 0.1, 0.018, black)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, high / 2, 0, 0.05, high + 0.16, 0.05, black)
  })
}
/** One sawn rail between posts with rounded heads. */
export function railFence(k: Kit, line: Vec2[], high = 0.8) {
  const wood = 'matte:#9a8055'
  along(k, line, 2.2, (size, i, last) => {
    k.box(0, high - 0.2, 0, size, 0.11, 0.05, wood)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, high / 2 - 0.08, 0, 0.12, high + 0.1, 0.12, 'matte:#8d744c')
      k.box(x, high - 0.01 + (i % 3) * 0.01, 0, 0.085, 0.05, 0.12, wood)
    }
  })
}

/** Timber pole with steps, joint boxes and a fan of wires. The ends are X, height above the ground, Z. */
export function wirePole(k: Kit, at: Vec2, ends: [x: number, y: number, z: number][], high = 8.4) {
  stand(k, at, 0, () => {
    k.cyl(0, high / 2 - 0.1, 0, 0.1, 0.14, high + 0.2, '#6d5c4b', 10)
    k.box(-0.15, high - 0.55, 0, 0.13, 0.46, 0.2, '#2b2e30')
    k.box(0.15, high - 0.4, 0, 0.12, 0.34, 0.2, '#2b2e30')
    for (let i = 0; i < 9; i++) {
      const s = i % 2 ? 1 : -1
      k.rod(0, 3.2 + i * 0.44, 0, 0, 3.2 + i * 0.44, s * 0.27, 0.011, '#33363a', 5)
    }
    k.box(0, 1.72, -0.14, 0.12, 0.09, 0.02, '#d9d7cf')
  })
  const [x, z] = at,
    top = k.ground(x, z) + high - 0.12
  absolute(k, () => {
    for (const [u, y, v] of ends) {
      const end = k.ground(u, v) + y,
        long = Math.hypot(u - x, v - z)
      const point = (t: number) =>
        [x + (u - x) * t, top + (end - top) * t - long * 0.05 * t * (1 - t), z + (v - z) * t] as const
      for (let i = 0; i < 4; i++) k.rod(...point(i / 4), ...point((i + 1) / 4), 0.007, '#34373a', 3)
    }
  })
}
