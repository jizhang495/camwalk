import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { rectory, tall, wing } from './places/plans/ansteyEast'

// The old farmstead has deep red tile, shallow slate and a much later
// zinc roof. Keep the measured spans in the same frame as the solid walls.
export const gault = 'stock:#ede2ca:#a29376:0.67'
export const red = 'brick:#e4b090'
export const tiles = 'pantile:#ffb378'
export const slate = 'slate:#d1d2d2'
export const zinc = 'metal:#bdbfbe'
export const rail = 'metal:#555652'
export const glass = 'glass:#5c6463'
export const oak = 'weatheredOak:#aa8e6f'

export function range(k: Kit, [l, r, b, f]: Range, eaves: number, ridge: number, wall: string, finish: string) {
  const alongZ = f - b > r - l
  const w = (alongZ ? f - b : r - l) / 2,
    d = (alongZ ? r - l : f - b) / 2
  k.at((l + r) / 2, 0, (b + f) / 2, alongZ ? Math.PI / 2 : 0, () => {
    k.box(0, (eaves - 0.36) / 2, 0, w * 2, eaves + 0.36, d * 2, wall)
    pitched(k, { w, d, eaves, ridge, wall, finish, trim: rail, over: 0.113, verge: 0.075 })
  })
}

export function glazedLink(k: Kit, [l, r, b, f]: Range) {
  const x = (l + r) / 2,
    z = (b + f) / 2
  k.box(x, 1.137, z, r - l, 2.945, f - b, glass)
  k.box(x, 2.61, z, r - l + 0.07, 0.171, f - b + 0.116, rail)
  for (const u of [l, r]) for (const v of [b, f]) k.box(u, 1.196, v, 0.091, 2.689, 0.091, rail)
}

// Local X runs along the gutter, +Z points out from the wall.
// h and z locate the lower edge of the glass on the pitched roof.
export function roofLight(k: Kit, x: number, h: number, z: number, w: number, length: number, slope: number) {
  const point = (dx: number, t: number, lift: number): P3 => [x + dx, h + t * slope + lift, z - t]
  for (const [edge, lift, finish] of [
    [0, 0.057, '#2d302e'],
    [0.072, 0.069, 'glass:#596569'],
  ] as const) {
    const half = w / 2 - edge
    sheet(
      k,
      [
        point(-half, edge, lift),
        point(half, edge, lift),
        point(half, length - edge, lift),
        point(-half, length - edge, lift),
      ],
      finish
    )
  }
}

export function gardenWindows(k: Kit, centres: number[], w: number, low = 0.129) {
  for (const x of centres)
    glazed(k, x, low, w, 2.321 - low, { frame: rail, glass, lights: w > 1.75 ? 3 : 2, sill: rail })
}

export function rectoryWing(k: Kit) {
  range(k, rectory.wing, 2.656, 4.29, red, slate)
  range(k, rectory.turn, 2.652, 4.217, gault, slate)
  range(k, rectory.oak, 2.571, 3.93, oak, zinc)
  for (const part of [rectory.link, rectory.second]) glazedLink(k, part)
  k.at(rectory.wing[1], 0, 0, Math.PI / 2, () => {
    gardenWindows(k, [-32.051, -28.217, -25.474, -20.43, -17.329, -13.659, -9.472, -6.862], 2.122)
  })
  k.at(0, 0, rectory.turn[2], Math.PI, () =>
    gardenWindows(k, [-24.09, -20, -16, -12.07, -8.026, -5.168], 2.126)
  )
  k.at(rectory.oak[0], 0, 0, -Math.PI / 2, () => {
    gardenWindows(k, [2.559, 8.085, 17.473, 23.787], 1.112, 1.217)
    for (const x of [0.072, 6.118, 14.322, 24.95]) k.cyl(x, 1.243, 0.091, 0.045, 0.045, 2.602, rail, 6)
  })
  k.at(rectory.oak[1], 0, 0, Math.PI / 2, () =>
    gardenWindows(k, [-22.006, -18.162, -14.473, -6.628, -2.331], 2.777)
  )
}

// Long orange roof behind the later timber houses. Its ridge reaches
// over nine metres above the track, well above the neighbouring ranges.
export function highBarn(k: Kit) {
  const [l, r, b, f] = tall
  const eaves = 3.125,
    ridge = 9.28
  range(k, tall, eaves, ridge, 'stock:#d3ae93:#88645b:0.7', tiles)
  const pitch = ((ridge - eaves) * 2) / (f - b)
  k.at(0, 0, b, Math.PI, () => {
    for (const x of [-18.799, -15.433, -12.407, -8.747, -5.01]) {
      roofLight(k, x, eaves + 0.868 * pitch, -0.868, 1.489, 1.044, pitch)
      gardenWindows(k, [x], 1.213, 1.121)
    }
    for (const x of [-15.433, -8.747]) roofLight(k, x, eaves + 3.321 * pitch, -3.321, 1.469, 0.732, pitch)
  })
  k.at(0, 0, f, 0, () => {
    gardenWindows(k, [2.658, 7.236, 12.892], 3.187)
    for (const x of [3.119, 9.748, 15.924, 20.619])
      roofLight(k, x, eaves + 2.647 * pitch, -2.647, 0.979, 0.751, pitch)
  })
  k.at(l, 0, (b + f) / 2, -Math.PI / 2, () => {
    panel(k, 0, 3.864, 0.014, 1.072, 0.177, red)
    for (const x of [-0.698, 0.698]) glazed(k, x, 2.785, 0.524, 1.071, { glass, frame: rail, sill: rail })
  })
  k.at(r, 0, (b + f) / 2, Math.PI / 2, () => gardenWindows(k, [-1.605, 1.605], 2.989))
}

export function rearWing(k: Kit) {
  range(k, wing, 2.676, 4.786, red, tiles)
  k.at(wing[1], 0, 0, Math.PI / 2, () => gardenWindows(k, [-11.238, -7.328], 2.263))
}
