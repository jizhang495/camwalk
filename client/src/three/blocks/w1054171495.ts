import type { Kit } from '../kit'
import { halfRound } from '../regional/bridgeLaneParts'
import { glazed, threshold, walls, type P3 } from '../regional/placeParts'
import { hall, lawnGable } from '../regional/streets/w148114056'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// South and west, Smb1001, 20 April 2022. The street study owns the shell
// and both roof ridges. Bay widths and the unseen leaves are estimates.
// https://commons.wikimedia.org/wiki/File:Ibberson_Building,_Homerton_College,_Cambridge.jpg
const brick = 'brick:#bdaeb6:#baab92',
  rubbed = 'brick:#b9998a:#9d8269',
  stone = 'stone:#fff6e3',
  iron = 'metal:#343536',
  oak = 'matte:#251f20'

/** Divided head behind a brick arch. The plate beneath it spans the doors. */
function fanlight(k: Kit, x: number, y: number, r: number, glass: string) {
  const point = (i: number, z: number): P3 => {
    const a = (i * Math.PI) / 12
    return [x + r * Math.cos(a), y + r * Math.sin(a), z]
  }
  for (let i = 0; i < 12; i++) {
    const a = point(i, 0.022),
      b = point(i + 1, 0.022)
    const c = point(i, 0.128),
      d = point(i + 1, 0.128)
    k.tri([x, y, 0.022], a, b, glass)
    k.tri(a, d, b, oak)
    k.tri(a, c, d, oak)
  }
  halfRound(k, x, y, r, 0.17, rubbed, 0.128)
  for (let j = -4; j <= 4; j++) {
    const s = (r * j) / 5,
      h = Math.sqrt(r * r - s * s)
    panel(k, x + s, y + h / 2, 0.043, Math.abs(j) === 2 ? 0.046 : 0.024, h, iron)
  }
  for (const q of [0.24, 0.7]) panel(k, x, y + q * r, 0.047, 2 * r * Math.sqrt(1 - q * q), 0.024, iron)
  k.box(x, y - 0.035, 0.05, 2 * r, 0.07, 0.09, iron)
  k.box(x, y - 0.16, 0.071, 2 * r + 0.1, 0.18, 0.16, stone)
}

function hallBay(k: Kit, i: number, x: number, foot: number) {
  const spring = 3.91,
    top = spring - 0.25,
    h = top - foot,
    r = i === 3 ? 1.44 : 1.6
  fanlight(k, x, spring, r, ['glass:#495d6a', 'glass:#a7aba6', 'glass:#455158', 'glass:#5b6970'][i])
  for (const s of [-1, 1]) k.box(x + s * r, foot + h / 2, 0.076, 0.095, h, 0.16, oak)
  if (i === 0 || i === 3) {
    // Vertical boards close the outer two bays.
    const pitch = (2 * r - 0.085) / 23
    panel(k, x, foot + h / 2, 0.018, 2 * r - 0.05, h, oak)
    for (let j = -11; j <= 11; j++)
      panel(k, x + pitch * j, foot + h / 2, 0.027, pitch - 0.009, h, j % 3 ? '#393537' : '#353335')
    return
  }
  // A dark lower reflection, then the brighter transom. Fold the end
  // leaves near the side piers, clear of both the path and the pull bars.
  const transom = 2.88
  for (const s of [-1, 1]) {
    const u = x + s * 0.56
    const tint = s > 0 ? 'glass:#101213' : 'glass:#19191b'
    windowGlass(k, u, (foot + transom) / 2, 0.019, 1.108, transom - foot, i, true, tint)
    windowGlass(k, u, (transom + top) / 2, 0.019, 1.108, top - transom, i + 4, false, 'glass:#283234')
    for (let j = 0; j < 4; j++) {
      const yaw = (j % 2 ? -1 : 1) * s
      k.box(x + s * (1.17 + 0.11 * j), foot + h / 2, 0.122, 0.21, h, 0.027, oak, 0, yaw)
    }
    const handle = x + s * 0.093
    for (const y of [0.96, 1.3]) k.box(handle, foot + y, 0.073, 0.025, 0.027, 0.114, iron)
    k.cyl(handle, foot + 1.13, 0.13, 0.013, 0.013, 0.38, 'metal:#aeafa9', 6)
  }
  for (const s of [-1, 0, 1]) k.box(x + s * 1.108, foot + h / 2, 0.047, 0.058, h, 0.074, iron)
  k.box(x, transom, 0.057, 2.23, 0.066, 0.072, iron)
  k.box(x, foot, 0.064, 3.2, 0.054, 0.2, stone)
}

/** Paired groups of lights in the long, tile-hung dormer. */
function dormer(k: Kit) {
  const x = 10.17,
    w = 8.45,
    z = -0.62,
    sill = hall.eaves - (z * (hall.ridge - hall.eaves)) / hall.ridgeAt,
    head = sill + 1.63,
    rear = (-hall.ridgeAt * (head - hall.eaves)) / (hall.ridge - hall.eaves)
  const tile = 'slate:#b09986'
  panel(k, x, (sill + head) / 2, z, w, head - sill, tile)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 2
    const a: P3 = [u, sill, z],
      b: P3 = [u, head, z],
      c: P3 = [u, head, rear]
    k.tri(a, s > 0 ? c : b, s > 0 ? b : c, tile)
    k.at(x + s * 1.94, sill, z, 0, () => {
      for (const j of [-1, 0, 1]) {
        const centre = j * 0.677
        if (s > 0 && j !== 0) {
          // Dark louvred sides flank the middle light of the eastern group.
          panel(k, centre, 0.83, 0.016, 0.67, 1.45, oak)
          for (let row = 0; row < 11; row++) panel(k, centre, 0.21 + row * 0.122, 0.038, 0.612, 0.08, '#413f3b')
        } else {
          windowGlass(k, centre, 0.83, 0.018, 0.67, 1.45, 4 + j, false, 'glass:#617684')
          k.box(centre, 1.256, 0.034, 0.674, 0.048, 0.06, iron)
        }
      }
      for (const j of [-1.5, -0.5, 0.5, 1.5]) k.box(0.677 * j, 0.83, 0.032, 0.06, 1.45, 0.06, iron)
      for (const y of [0.135, 1.525]) k.box(0, y, 0.04, 2.08, 0.06, 0.075, iron)
    })
  }
  k.box(x, head + 0.026, (z + rear) / 2, w + 0.24, 0.082, z - rear + 0.28, iron)
  k.box(x, head + 0.043, z + 0.134, w + 0.26, 0.041, 0.061, 'metal:#827e76')
  k.box(x, sill - 0.056, z + 0.089, w + 0.1, 0.23, 0.042, 'metal:#d2d4d1', -0.54)
  k.box(x, sill + 0.088, z + 0.074, w + 0.08, 0.068, 0.162, 'metal:#b8bfbd')
}

function stoneLights(k: Kit, x: number, sill: number, w: number, h: number, lights: number, cross = 0) {
  panel(k, x, sill + h / 2, 0.021, w, h, 'glass:#3c4545')
  for (let j = 0; j <= lights; j++)
    k.box(
      x + w * (j / lights - 0.5),
      sill + h / 2,
      0.076,
      j === 0 || j === lights ? 0.16 : 0.105,
      h,
      0.155,
      stone
    )
  for (const y of [sill, sill + h, ...(cross ? [sill + cross] : [])])
    k.box(x, y, 0.084, w + 0.23, 0.145, 0.17, stone)
}

function lawn(k: Kit, w: number, base: number, foot: (x: number) => number) {
  // Higher parapet on the west pier, in front of the end of the gutter.
  k.box(1.16, (8.07 + base) / 2, 0.076, 2.32, 8.07 - base, 0.236, brick)
  k.box(1.16, 8.056, -0.44, 2.33, 0.13, 1.31, stone)
  for (const x of [0, 2.32]) {
    const a: P3 = [x, hall.eaves, -0.042],
      b: P3 = [x, 8.03, -0.042],
      c: P3 = [x, 8.03, -1]
    k.tri(a, x ? c : b, x ? b : c, brick)
  }
  // The eastern boarded bay stops short of the blind arch beside it.
  for (const [i, x] of [4.24, 8.37, 12.5, 16.4].entries()) {
    hallBay(k, i, x, foot(x))
    if (i === 3) continue
    const p = x + 2.065
    k.box(p, (6.08 + base) / 2, 0.087, i === 2 ? 0.68 : 0.74, 6.08 - base, 0.202, brick)
    if (i !== 1) {
      k.cyl(p - 0.22, (6.09 + base) / 2, 0.192, 0.038, 0.038, 6.09 - base, iron, 7)
      k.box(p, 5.22, 0.244, 0.27, 0.5, 0.176, iron)
      k.box(p, 5.237, 0.339, 0.167, 0.308, 0.045, '#eeeee4')
      for (const y of [5.05, 5.45]) k.box(p, y, 0.279, 0.307, 0.04, 0.214, iron)
      k.box(p, 5.24, 0.364, 0.019, 0.305, 0.02, iron)
    }
  }
  dormer(k)
  // The dark fascia stops at the pale coping on the projecting gable.
  const apex = w * lawnGable.centre,
    run = lawnGable.span / 2,
    rise = lawnGable.rise,
    end = apex - run
  k.box((2.32 + end) / 2, hall.eaves - 0.17, 0.141, end - 2.32, 0.108, 0.094, iron)
  for (const s of [-1, 1])
    k.box(
      apex + (s * run) / 2,
      hall.eaves + rise / 2,
      0.085,
      Math.hypot(run, rise) + 0.05,
      0.126,
      0.133,
      'stone:#d1c6ae',
      0,
      0,
      -s * Math.atan2(rise, run)
    )
  // The narrow projecting gable has a blind opening under a smaller fanlight.
  const x = 19.22
  fanlight(k, x, 4.12, 0.87, 'glass:#374341')
  for (const s of [-1, 1]) k.box(x + s * 0.97, 1.96, 0.063, 0.125, 4, 0.136, rubbed)
  glazed(k, apex, 6.63, 1.28, 1.27, { frame: '#917461', glass: 'glass:#333a39', lights: 3, sill: stone })
  k.box(19.23, 3.58, 0.1, 0.26, 0.26, 0.21, iron)
  panel(k, 19.23, 3.59, 0.209, 0.17, 0.129, '#e5e2d6')
}

function east(k: Kit, base: number, door: number) {
  const x = 5.14
  panel(k, x, 1.68 + base / 2, 0.028, 2.93, 3.36 - base, '#30231d')
  for (const s of [-1, 1]) k.box(x + s * 1.39, 1.68 + base / 2, 0.088, 0.33, 3.36 - base, 0.202, brick)
  k.box(x, 3.42, 0.074, 3.08, 0.24, 0.192, stone)
  windowGlass(k, x, door + 1.2, 0.043, 1.19, 2.4, 3, true, 'glass:#3b3634')
  for (const s of [-1, 1]) k.box(x + s * 0.598, door + 1.2, 0.066, 0.067, 2.4, 0.068, oak)
  k.box(x, door + 2.37, 0.074, 1.2, 0.068, 0.085, oak)
  k.box(x + 0.48, door + 1.12, 0.095, 0.027, 0.27, 0.101, 'metal:#9b917a')
  k.box(x, door, 0.053, 1.26, 0.055, 0.21, stone)
  stoneLights(k, 4.75, 4.52, 2.48, 1.55, 3)
  stoneLights(k, 3.42, 6.37, 0.74, 2.14, 1, 1.13)
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 5 - row; i++)
      panel(k, 3.18 + 0.35 * (i - 2 + 0.5 * row), 9 + row * 0.31, 0.014, 0.16, 0.145, 'stone:#59483d')
}

const model: BuildingDetail = {
  id: 'w1054171495',
  name: 'Ibberson Building',
  partOf: 'w148113995',
  view: [1175.3, 1988.5, 1189.3, 1996.2, 5.4],
  extra(k, site, h) {
    walls(k, site, h, (face, base, i) => {
      const { w } = face
      if (i === 1) {
        for (const x of [-0.06, 2.61]) stoneLights(k, x, 0.86, 2.14, 4.54, 3, 2.09)
        // The lower masonry beneath the west lights is rougher and darker.
        k.box(1.275, 0.383, 0.013, 5.22, 0.728, 0.073, 'brick:#847671:#766955')
        k.box(2.1, 7.8, 0.028, 0.19, 1.82, 0.074, '#4a362e')
        k.box(2.1, 8.69, 0.036, 1.34, 0.27, 0.09, stone)
        return
      }
      if (i === 2 || i === 4) {
        const foot = (u: number) => threshold(k, site, face, u - w / 2)
        k.at(-w / 2, 0, 0, 0, () => {
          if (i === 2) lawn(k, w, base, foot)
          else east(k, base, foot(5.14))
        })
        return
      }
      if (w < 5 || i === 6) return
      // Edge 0 has the west entrance on the college path.
      if (i !== 0) k.box(0, 0.44, 0.014, w, 0.16, 0.046, 'brick:#704441')
      k.box(0, 3.57, 0.044, w, 0.36, 0.135, 'brick:#9b5647')
      for (const y of [3.36, 3.77]) k.box(0, y, 0.067, w + 0.04, 0.066, 0.19, 'brick:#743d36')
      const pairs = Math.floor(w / 0.82)
      for (let n = 0; n < pairs; n++) {
        const x = w * ((n + 0.5) / pairs - 0.5)
        panel(k, x, 3.63, 0.12, 0.14, 0.091, 'stone:#4e443e')
        panel(k, x + 0.18, 3.51, 0.12, 0.13, 0.096, 'stone:#574c46')
      }
      if (i === 11) {
        const bays = 4
        for (let j = 0; j <= bays; j++) {
          const x = (w - 0.46) * (j / bays - 0.5)
          k.box(x, h / 2, 0.055, 0.31, h, 0.17, 'brick:#88453b')
          k.box(x, h - 0.58, 0.11, 0.42, 0.14, 0.24, 'brick:#ad6651')
        }
      }
    })
  },
}
export default model
