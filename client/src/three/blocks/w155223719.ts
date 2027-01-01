import type { Kit } from '../kit'
import {
  diaper,
  oxblood,
  paint,
  pointed,
  rooms,
  russet as red,
  sash,
  terra,
  tiles,
} from '../regional/girtonJoinery'
import { clay, burnt, limestone, hood, lights, ranges } from '../regional/girtonWaterhouse'
import { pitched, sheet } from '../regional/placeParts'
import { glass, hole, pierced, quad } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Girton, 1886–87. The drive, not the middle of the whole wing, determines the
// tower centre. See the dated front and reverse views in the building record.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
// https://www.cambridge2000.com/cambridge2000/html/0006/P6081165.html
const half = 2.3,
  spring = 2.65,
  depth = 11.74,
  crown = 22.35
const vault = (x: number) => {
  const t = Math.abs(x / half)
  return spring + 1.45 * Math.sqrt(Math.max(0, 1 - t * t)) - 0.62 * t + 0.41 * t * t
}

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
      k.box(0, spring - 0.18, 0.033, depth, 0.11, 0.094, clay)
      const door = hole(2.25, 1.35, -0.1, 2.36)
      quad(k, door.l, door.r, door.y, door.Y, 0.02, '#45322b')
      for (const u of [door.l, door.r]) k.box(u, 1.08, 0.066, 0.14, 2.38, 0.17, clay)
      hood(k, 2.25, 2.31, 1.35, 0.33, clay)
      k.box(2.67, 1.12, 0.09, 0.045, 0.31, 0.135, 'metal:#bc965b')
    })
  }
}

// Side stages and the inner return towards Eliza Baker Court.
function towerFace(k: Kit, w: number, foot: number, side = false) {
  const openings = []
  for (const [storey, y] of [5.96, 10.04, 14.14, 18.26].entries()) {
    if (y < foot + 0.2) continue
    const n = storey === 3 ? (side ? 5 : 4) : side ? 3 : 2
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * (storey === 3 ? 1.22 : 2.48)
      const pane = hole(x, storey === 3 ? 0.71 : 1.67, y, storey === 3 ? 1.9 : 2.47, 0.23)
      openings.push(pane)
      lights(k, pane, storey === 3 ? 1 : 2, clay, 'glass:#36404a', true)
      hood(k, x, pane.Y + 0.02, pane.r - pane.l, 0.33, clay)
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

// The staircase runs to the ground on the left. Across the front only
// a small, corbelled round turret projects above the fourth stage.
function stairs(k: Kit, base: number) {
  const r = 1.09,
    face = r * Math.cos(Math.PI / 8)
  k.at(-3.4, 0, -0.08, 0, () => {
    for (const [bottom, top, finish] of [
      [base, 13.08, red],
      [13.08, 20.86, diaper],
      [20.86, 24.83, red],
    ] as const)
      k.cyl(0, (bottom + top) / 2, 0, r, r, top - bottom, finish, 8, 0, Math.PI / 8)
    for (const h of [0.32, 4.48, 7.83, 13.08, 16.28, 20.86, 24.73])
      k.cyl(0, h, 0, r + 0.07, r + 0.07, 0.17, terra, 8, 0, Math.PI / 8)
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.box(0, 24.93, face - 0.061, 0.43, 0.28, 0.21, red)
        k.box(0, 25.08, face - 0.061, 0.49, 0.064, 0.25, terra)
        if (i > 1 && i < 6) return
        const inset = i === 1 ? 0.78 : i === 7 ? -0.86 : 0
        for (const y of [2.55, 6.45, 10.51, 14.92, 19.22, 23.07]) {
          const h = y === 23.07 ? y : y + inset
          quad(k, -0.127, 0.127, h - 0.49, h + 0.49, face + 0.024, 'glass:#333337')
          for (const s of [-1, 1]) {
            k.box(s * 0.169, h, face + 0.04, 0.084, 1.09, 0.11, terra)
            k.box(0, h + s * 0.537, face + 0.04, 0.49, 0.088, 0.135, terra)
          }
        }
      })
  })
  k.at(2.83, 0, -0.13, 0, () => {
    k.cyl(0, 18.06, 0, 0.48, 0.48, 3.6, diaper, 10)
    k.cyl(0, 20.11, 0, 0.75, 0.41, 1.12, terra, 10)
    for (let i = 0; i < 4; i++)
      k.cyl(0, 19.71 + i * 0.28, 0, 0.51 + i * 0.087, 0.51 + i * 0.087, 0.115, oxblood, 10)
    k.cyl(0, 21.52, 0, 0.79, 0.79, 1.62, red, 10)
    for (const h of [20.86, 22.33]) k.cyl(0, h, 0, 0.86, 0.86, 0.14, terra, 10)
  })
}

// Three faces of the projecting bay share a tapered corbel and pierced
// balustrade. The tall casement above it is recessed in the tower itself.
function oriel(k: Kit) {
  const u = [-1.66, -0.6, 0.6, 1.66],
    v = [0, 0.81, 0.81, 0]
  for (let i = 0; i < 3; i++) {
    const dx = u[i + 1] - u[i],
      dz = v[i + 1] - v[i],
      w = Math.hypot(dx, dz),
      a = w / 2
    for (let j = 0; j < 5; j++) {
      const scale = 0.38 + j * 0.14
      k.at(
        ((u[i + 1] + u[i]) * scale) / 2,
        4.58 + 0.142 * j,
        ((v[i + 1] + v[i]) * scale) / 2,
        Math.atan2(-dz, dx),
        () => {
          k.box(0, 0, 0, w * scale + 0.1, 0.151, 0.21, j % 2 ? terra : oxblood)
        }
      )
    }
    k.at((u[i + 1] + u[i]) / 2, 0, (v[i + 1] + v[i]) / 2, Math.atan2(-dz, dx), () => {
      const g = hole(0, w - 0.33, 5.54, 2.77, 0.145)
      pierced(k, [-a, a], [5.19, 8.59], [g], terra)
      sash(k, g, 1, i === 2 ? 7 : 11, 0.48)
      for (const y of [5.19, 5.49, 8.46, 8.66, 9.24]) k.box(0, y, 0, w + 0.074, 0.145, 0.27, terra)
      for (let j = 0; j < 4; j++) {
        const x = ((j - 1.5) * w) / 4
        for (const s of [-1, 1]) k.box(x, 5.34, 0.036, 0.31, 0.057, 0.081, oxblood, 0, 0, s * 0.68)
        k.box(x - w / 8, 8.93, 0, 0.116, 0.59, 0.17, terra)
      }
      k.box(a, 8.94, 0, 0.125, 0.64, 0.18, terra)
    })
  }
}

function towerFront(k: Kit, w: number) {
  quad(k, -w / 2, w / 2, 5.3, 8.5, 0, red)
  const bay = hole(0, 2.79, 8.58, 3.85, 0.26)
  pierced(k, [-w / 2, w / 2], [8.5, 13.08], [bay], red)
  quad(k, bay.l, bay.r, bay.y, bay.Y, -0.26, '#342a29')
  const casement = hole(0, 2.61, 8.61, 2.67)
  glass(k, casement, -0.19, { lights: 4, bars: [0.65], bar: 0.089, frame: paint, tint: 'glass:#69808c' })
  pointed(k, 0, 10.89, 2.8, 1.54, terra, 0.165, 0.055, red)
  pointed(k, 0, 10.89, 3.15, 1.78, oxblood, 0.118, 0.105, false)
  oriel(k)
  const triple = [0, 1, 2].map((i) => hole((i - 1) * 0.93, 0.81, 13.35, 1.86, 0.145))
  pierced(k, [-w / 2, w / 2], [13.08, 16.47], triple, diaper)
  triple.forEach((g, i) => sash(k, g, 1, 24 + i, 0.34))
  hood(k, 0, 15.37, 2.68, 0.49, terra)
  const pair = [-1, 1].map((s) => hole(s * 0.47, 0.78, 17.25, 1.93, 0.174))
  pierced(k, [-w / 2, w / 2], [16.47, 20.89], pair, diaper)
  pair.forEach((g) => glass(k, g, -0.17, { bars: [0.48], frame: terra, tint: 'glass:#526575' }))
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.94
    k.cyl(x, 18.02, 0.125, 0.089, 0.1, 3.34, terra, 8)
    for (const h of [16.48, 17.17, 19.21, 19.55]) k.cyl(x, h, 0.125, 0.142, 0.142, 0.151, terra, 8)
    if (i === 2) continue
    quad(k, x + 0.02, x + 0.92, 19.26, 20.34, 0.014, oxblood)
    pointed(k, x + 0.47, 19.43, 0.94, 0.91, terra, 0.169, 0.139)
    k.cyl(x + 0.47, 19.79, 0.061, 0.145, 0.145, 0.081, terra, 8, Math.PI / 2)
  }
  quad(k, -w / 2, w / 2, 20.89, crown, 0, red)
  // Stop the first band at the shoulders of the canted bay.
  for (const s of [-1, 1]) k.box(s * (w / 4 + 0.83), 7.83, 0.024, w / 2 - 1.66, 0.133, 0.14, terra)
  for (const y of [13.08, 16.38, 20.78, 20.95, crown - 0.04])
    k.box(0, y, 0.024, w + 0.08, 0.133, y > 20 ? 0.46 : 0.14, y === 20.78 ? oxblood : terra)
  k.cyl(-2.29, 9.68, 0.119, 0.048, 0.048, 19.4, 'metal:#736459', 6)

  // The founders’ blue plaque appeared between the two matched views.
  // https://cambridgeppf.org/girton-college-founders/
  k.cyl(2.86, 3.05, 0.024, 0.223, 0.223, 0.058, 'enamel:#184379', 16, Math.PI / 2)
  k.cyl(2.86, 3.05, 0.056, 0.205, 0.205, 0.012, '#e7e6ce', 16, Math.PI / 2)
  k.cyl(2.86, 3.05, 0.064, 0.194, 0.194, 0.011, 'enamel:#184379', 16, Math.PI / 2)
  for (const j of [-2, -1, 0, 1, 2])
    quad(
      k,
      2.754 + j * j * 0.009,
      2.966 - j * j * 0.009,
      3.043 + j * 0.037,
      3.057 + j * 0.037,
      0.072,
      '#e7e6ce'
    )
}

// Distances along the two original walls, from the T and O cuts in the
// matching street study. Both mouths meet the same straight 4.6 m vault.
const wing = {
  eaves: 7.81,
  ridge: 13.9,
  wall: red,
  cover: tiles,
  floors: 2,
  bays: { 1: 2, 3: 4, 5: 2, 9: 3, 11: 4, 13: 13, 14: 2, 15: 2, 19: 2, 21: 2, 22: 2, 23: 7, 25: 3 },
}
export default {
  id: 'w155223719',
  name: 'Girton College',
  view: [-2356, -2660, -2310.7, -2710.9, 10.4],
  eaves: wing.eaves,
  roofRise: wing.ridge - wing.eaves,
  mass(k, site) {
    return ranges(k, site, {
      ...wing,
      roofs: [
        // Stop each gutter at the higher masonry. A continuous pitch
        // would cross the projecting oriel and the eastern stair window.
        [7, 7.87, 31.84, -34.53, 3],
        [7, 7.87, -16.605, 20.92, 4],
        [9, 6.5, 0, 0, 0, 3.05],
        [15, 9, 0, 0, 0, 2.3],
        [21, 9, 0, 0, 0, 2.22],
      ],
      side(k, f, base, edge) {
        if ([1, 3, 5, 9, 11, 13, 23, 25].includes(edge)) {
          const count = wing.bays[edge as keyof typeof wing.bays]
          rooms(k, f.w, base, wing.eaves, count, ![1, 5, 9].includes(edge))
          return true
        }
        if (edge === 17) {
          const centre = 3.338 - f.w / 2
          k.at(centre, 0, 0, 0, () => {
            portal(k, base, f.w, true)
            towerFace(k, f.w, 5.3)
          })
          return true
        }
        if (edge !== 7) return false
        const centre = 9.962 - f.w / 2
        const sideWidth = 6.76
        k.at(centre, 0, 0, 0, () => {
          const l = -f.w / 2 - centre,
            r = f.w / 2 - centre,
            end = 6.64
          k.at((l - sideWidth / 2) / 2, 0, 0, 0, () => rooms(k, -sideWidth / 2 - l, base, wing.eaves, 2))
          k.at((end + r) / 2, 0, 0, 0, () => rooms(k, r - end, base, wing.eaves, 8))
          k.at((end + sideWidth / 2) / 2, 0, 0, 0, () => {
            const width = end - sideWidth / 2
            const windows = [hole(0, 1.56, 0.67, 2.84), hole(0, 0.91, 4.99, 2.82), hole(0, 0.91, 8.76, 2.85)]
            pierced(k, [-width / 2, width / 2], [base, 12.94], windows, red)
            windows.forEach((g, i) => sash(k, g, i === 0 ? 2 : 1, 8 + i, 0.42))
            for (const h of [0.42, 4.43, 7.83, 12.65]) k.box(0, h, 0.024, width, 0.14, 0.19, terra)
            k.box(0, 12.76, 0.09, width, 0.28, 0.16, paint)
            k.box(width / 2 - 0.095, 10.34, -3.93, 0.18, 5.17, 7.84, red)
            k.box(0, 10.34, -7.8, width, 5.17, 0.17, red)
            k.at(0, 0, -3.94, 0, () =>
              pitched(k, {
                w: width / 2,
                d: 3.94,
                eaves: 12.94,
                ridge: 17.15,
                finish: tiles,
                wall: red,
                trim: terra,
              })
            )
          })
          portal(k, base, sideWidth, false)
          towerFront(k, sideWidth)
          for (const s of [-1, 1]) {
            k.at((s * sideWidth) / 2, 0, -depth / 2, (s * Math.PI) / 2, () =>
              towerFace(k, depth, wing.eaves, true)
            )
          }
          stairs(k, base)
          k.box(0, crown - 0.51, -depth / 2, sideWidth - 0.02, 0.22, depth - 0.02, 'metal:#6e706c')
          k.cyl(0, 25.11, -0.76, 0.037, 0.071, 6.77, 'metal:#c1c1b9', 8)
        })
        return true
      },
    })
  },
} satisfies BuildingDetail
