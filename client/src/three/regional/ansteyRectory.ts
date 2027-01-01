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

// A row of standing seams follows the folded roof down to the eaves.
// Section coordinates are [distance from the exposed wall, height].
export function foldedRoof(k: Kit, l: number, r: number, profile: number[][], gable: string) {
  const panels = Math.round((r - l) / 0.528)
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [f, t] = profile[i]
    const strip = (a: number, b: number, lift: number, finish: string) =>
      sheet(
        k,
        [
          [a, y + lift, z],
          [b, y + lift, z],
          [b, t + lift, f],
          [a, t + lift, f],
        ],
        finish
      )
    strip(l, r, 0, zinc)
    for (let j = 1; j <= panels; j++) {
      const x = l + (j * (r - l)) / panels
      strip(x - 0.028, x, 0.021, '#636667')
    }
    for (const x of [l, r]) {
      const end: P3[] = [
        [x, 2.567, z],
        [x, 2.567, f],
        [x, t, f],
        [x, y, z],
      ]
      sheet(k, x === r ? end : end.reverse(), gable)
    }
  }
}

function oakExtension(k: Kit) {
  const [l, r, b, f] = rectory.oak
  const w = f - b
  k.at(l, 0, b, -Math.PI / 2, () => {
    k.box(w / 2, 1.128, (l - r) / 2, w, 2.887, r - l, oak)
    const profile = [
      [0.093, 2.623],
      [-0.877, 2.733],
      [-1.718, 3.032],
      [-3.059, 3.922],
      [-3.32, 3.871],
      [-6.201, 2.698],
    ]
    foldedRoof(k, -0.073, w + 0.075, profile, oak)
    k.box(0.847, 3.924, -2.723, 1.778, 0.967, 0.523, zinc)
    k.box(0.847, 4.419, -2.723, 1.822, 0.056, 0.552, rail)
    for (let i = 1; i < profile.length; i++) {
      const [z, y] = profile[i - 1],
        [t, h] = profile[i]
      k.rod(-0.081, y, z, -0.081, h, t, 0.105, rail, 4)
    }
  })
}

export function rectoryWing(k: Kit) {
  range(k, rectory.wing, 2.656, 4.29, red, slate)
  range(k, rectory.turn, 2.652, 4.217, gault, slate)
  oakExtension(k)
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
    // The drive photograph shows pairs of low rooflights with a
    // narrow strip of tile between them. One higher row lights the attic.
    for (const x of [-15.578, -10.023, -4.611]) {
      for (const z of [0.657, 1.369]) roofLight(k, x, eaves + z * pitch, -z, 1.616, 0.586, pitch)
    }
    for (const x of [-15.578, -4.611]) roofLight(k, x, eaves + 3.648 * pitch, -3.648, 1.534, 0.625, pitch)
  })
  k.at(0, 0, f, 0, () => {
    gardenWindows(k, [2.658, 7.236, 12.892], 3.187)
    for (const x of [3.119, 9.748, 15.924, 20.619])
      roofLight(k, x, eaves + 2.647 * pitch, -2.647, 0.979, 0.751, pitch)
  })
  k.at(r, 0, (b + f) / 2, Math.PI / 2, () => {
    panel(k, 0, 4.414, 0.014, 1.733, 0.134, red)
    for (const x of [-0.488, 0.488])
      glazed(k, x, 3.164, 0.683, 1.219, { glass, frame: rail, sill: rail, lights: 1, transom: 0.535 })
  })
  k.at(l, 0, (b + f) / 2, -Math.PI / 2, () => gardenWindows(k, [-1.605, 1.605], 2.989))
}

export function rearWing(k: Kit) {
  range(k, wing, 2.676, 4.786, red, tiles)
  k.at(wing[1], 0, 0, Math.PI / 2, () => gardenWindows(k, [-11.238, -7.328], 2.263))
}
