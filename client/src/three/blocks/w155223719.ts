import type { Kit } from '../kit'
import { red, clay, burnt, limestone, hood, lights, rangeFace, ranges } from '../regional/girtonWaterhouse'
import { sheet } from '../regional/placeParts'
import { hole, pierced, quad } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Girton, 1886–87. The drive, not the middle of the whole wing, determines the
// tower centre. See the dated front and reverse views in the building record.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
// https://www.cambridge2000.com/cambridge2000/html/0006/P6081165.html
const half = 2.3,
  spring = 3.08,
  depth = 11.74,
  crown = 22.35
const vault = (x: number) =>
  spring + 1.48 * Math.sqrt(Math.max(0, 1 - (x / half) ** 2)) - 0.35 * Math.abs(x / half)

// The opening is clear right down to the drive. A shallow point to the arch,
// three projecting orders of brick, and ribs on the underside of the vault.
function portal(k: Kit, base: number, w: number, rear: boolean) {
  for (const s of [-1, 1]) {
    const l = s < 0 ? -w / 2 : half,
      r = s < 0 ? -half : w / 2
    quad(k, l, r, base, 5.3, 0, red)
    for (let i = 0; i < 3; i++) {
      const x = s * (half + 0.072 + i * 0.144)
      k.box(
        x,
        (spring + base) / 2,
        0.04 + i * 0.043,
        0.144,
        spring - base,
        0.17 + i * 0.09,
        i === 1 ? burnt : clay
      )
    }
    k.box(s * (half + 0.24), spring, 0.128, 0.56, 0.19, 0.36, limestone)
    k.box(s * (half + 0.25), 0.32, 0.105, 0.54, 0.65, 0.36, burnt)
  }
  const path = (i: number) => -half * Math.cos((i * Math.PI) / 16)
  for (let i = 0; i < 16; i++) {
    const x = path(i),
      X = path(i + 1),
      y = vault(x),
      Y = vault(X)
    sheet(
      k,
      [
        [x, y, 0],
        [X, Y, 0],
        [X, 5.3, 0],
        [x, 5.3, 0],
      ],
      red
    )
    const span = Math.hypot(X - x, Y - y),
      a = Math.atan2(Y - y, X - x)
    for (let j = 0; j < 3; j++) {
      const r = 0.072 + j * 0.144
      k.box(
        (x + X) / 2 - r * Math.sin(a),
        (y + Y) / 2 + r * Math.cos(a),
        0.045 + j * 0.043,
        span * (1 + r / half) + 0.032,
        0.147,
        0.17 + j * 0.09,
        j === 1 ? burnt : clay,
        0,
        0,
        a
      )
    }
    if (!rear) {
      sheet(
        k,
        [
          [x, y, 0.015],
          [x, y, -depth - 0.04],
          [X, Y, -depth - 0.04],
          [X, Y, 0.015],
        ],
        'brick:#874834'
      )
      for (const z of [-1.2, -5.87, -10.5])
        k.box((x + X) / 2, (y + Y) / 2 - 0.022, z, span + 0.02, 0.16, 0.21, burnt, 0, 0, a)
    }
  }
  if (rear) return
  for (const s of [-1, 1]) {
    k.at(s * half, 0, -depth / 2, (-s * Math.PI) / 2, () => {
      // It ends behind the brick jambs of the front.
      const [back, front] = [depth / 2 + 0.035, depth / 2 - 0.044]
      quad(
        k,
        s > 0 ? -back : -front,
        s > 0 ? front : back,
        Math.min(-0.6, base),
        spring + 0.04,
        0,
        'brick:#874834'
      )
      for (const z of [-4.67, 0, 4.67]) k.box(z, 1.44, 0.032, 0.21, 3.29, 0.12, burnt)
      k.box(0, 0.24, 0.032, depth, 0.47, 0.08, burnt)
      k.box(0, 2.93, 0.033, depth, 0.11, 0.094, clay)
      const door = hole(2.25, 1.35, -0.1, 2.36)
      quad(k, door.l, door.r, door.y, door.Y, 0.02, '#45322b')
      for (const u of [door.l, door.r]) k.box(u, 1.08, 0.066, 0.14, 2.38, 0.17, clay)
      hood(k, 2.25, 2.31, 1.35, 0.33, clay)
      k.box(2.67, 1.12, 0.09, 0.045, 0.31, 0.135, 'metal:#bc965b')
    })
  }
}

// Five-stage gatehouse. Deep groups of lights and the strongly shadowed
// cornice read from Huntingdon Road. Lower side stages are inside the wing.
function towerFace(k: Kit, w: number, foot: number, side = false) {
  const openings = []
  for (const [storey, y] of [5.96, 10.04, 14.14, 18.26].entries()) {
    if (y < foot + 0.2) continue
    const n = storey === 3 ? 5 : side ? 3 : 2
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * (storey === 3 ? 1.22 : 2.48)
      const glass = hole(x, n === 5 ? 0.71 : 1.67, y, storey === 3 ? 1.9 : 2.47, 0.23)
      openings.push(glass)
      lights(k, glass, n === 5 ? 1 : 2, clay, 'glass:#36404a', true)
      hood(k, x, glass.Y + 0.02, glass.r - glass.l, 0.33, clay)
    }
    k.box(0, y - 0.28, 0.027, w, 0.11, 0.17, burnt)
    k.box(0, y - 0.42, 0.045, w, 0.087, 0.18, clay)
  }
  pierced(k, [-w / 2, w / 2], [foot, crown], openings, red)
  for (const h of [20.94, 21.29, crown - 0.045]) k.box(0, h, 0.055, w + 0.21, 0.14, 0.33, clay)
  for (let a = -w / 2 + 0.24; a < w / 2; a += 0.42) k.box(a, 21.09, 0.064, 0.2, 0.21, 0.21, burnt)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.29), (crown + foot) / 2, 0.053, 0.44, crown - foot, 0.28, clay)
    k.box(s * (w / 2 - 0.29), crown + 0.05, 0.056, 0.57, 0.19, 0.37, burnt)
  }
}

function turret(k: Kit, x: number, z: number, high: number, r: number) {
  k.cyl(x, (high + 9) / 2, z, r, r, high - 9, red, 10)
  for (const y of [14, 17.91, 21.27, high - 0.62, high - 0.12])
    k.cyl(x, y, z, r + 0.087, r + 0.087, 0.18, clay, 10)
  for (let i = 0; i < 10; i++) {
    const a = ((i + 0.5) * Math.PI) / 5
    k.at(x, 0, z, a, () => {
      k.box(0, high - 0.35, r * 0.955, 0.25, 0.38, 0.061, burnt)
      if (i % 2 === 0)
        for (const y of [15.44, 19.12, high - 1.81]) k.box(0, y, r * 0.954, 0.22, 1.01, 0.038, 'glass:#38424b')
    })
  }
}

// Distances along the two original walls, from the T and O cuts in the
// matching street study. Both mouths meet the same straight 4.6 m vault.
const wing = {
  eaves: 10.3,
  ridge: 13.9,
  bays: { 1: 2, 3: 4, 5: 2, 9: 3, 11: 4, 13: 13, 14: 2, 15: 2, 19: 2, 21: 2, 22: 2, 23: 7, 25: 3 },
}
export default {
  id: 'w155223719',
  name: 'Girton College',
  view: [-2356, -2660, -2310.7, -2710.9, 10.4],
  eaves: wing.eaves,
  roofRise: 3.6,
  mass(k, site) {
    return ranges(k, site, {
      ...wing,
      roofs: [
        [7, 7.87, 31.84, 20.92, 8],
        [9, 6.5, 0, 0, 0, 3.05],
        [15, 9, 0, 0, 0, 2.3],
        [21, 9, 0, 0, 0, 2.22],
      ],
      side(k, f, base, edge) {
        if (edge === 17) {
          const centre = 3.338 - f.w / 2
          k.at(centre, 0, 0, 0, () => {
            portal(k, base, f.w, true)
            towerFace(k, 8.5, 5.3)
          })
          return true
        }
        if (edge !== 7) return false
        const centre = 9.962 - f.w / 2
        const sideWidth = 8.5
        for (const s of [-1, 1]) {
          const w = f.w / 2 - centre * s - sideWidth / 2
          k.at(centre + (s * (w + sideWidth)) / 2, 0, 0, 0, () =>
            rangeFace(k, site, { ...f, w }, base, s < 0 ? 2 : 8, { ...wing, roofs: [] })
          )
        }
        k.at(centre, 0, 0, 0, () => {
          portal(k, base, sideWidth, false)
          towerFace(k, sideWidth, 5.3)
          for (const s of [-1, 1]) {
            k.at((s * sideWidth) / 2, 0, -depth / 2, (s * Math.PI) / 2, () => towerFace(k, depth, 9.87, true))
            k.box(s * 3.93, 5.01, 0.072, 0.59, 10.42, 0.34, red)
            turret(k, 3.85 * s, -0.21, s < 0 ? 26.15 : 22.94, s < 0 ? 1.14 : 0.68)
          }
          k.box(0, crown - 0.51, -depth / 2, sideWidth - 0.02, 0.22, depth - 0.02, 'metal:#6e706c')
          k.cyl(-3.85, 28.62, -0.21, 0.037, 0.071, 5.27, 'metal:#aba89c', 8)
        })
        return true
      },
    })
  },
} satisfies BuildingDetail
