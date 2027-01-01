import type { Kit } from '../kit'
import { graphite, silver } from './babbageParts'
import { arc } from './mathsCentreParts'
import { pave, sheet as surface, type P3 } from './placeParts'
import { panel, sheet } from './westCambridgeLabs'

// Second phase, 1992. The square pavilions frame the view through the
// reception hall to the garden and 1985 laboratory. Dimensions estimated
// from the 7 m gap and the south elevation. No access into the building.
// https://www.hopkins.co.uk/assets/uploads/scr-dg-n5.jpg
// https://www.hopkins.co.uk/assets/uploads/scr-ts-n6.jpg
const white = 'metal:#e5e5dc',
  rail = 'metal:#26343b',
  clear = 'plateGlass:#88b6be'

// Recess the ground floor on all four sides. A branching bracket carries
// each end of a bank of external blinds beyond the glass.
function pavilion(k: Kit) {
  const half = 11.33
  k.box(0, -0.54, 0, 2 * half, 1.13, 2 * half, 'stone:#75736d')
  k.box(0, 3.13, 0, 25.5, 0.23, 25.5, white)
  k.box(0, 6.79, 0, 25.5, 0.2, 25.5, 'metal:#828e91')
  for (let side = 0; side < 4; side++) {
    k.at(0, 0, 0, (side * Math.PI) / 2, () => {
      panel(k, 0, 1.52, half, 2 * half, 3, 'glass:#24444c')
      for (let i = -8; i <= 8; i++) k.box((i * half) / 8, 1.52, half + 0.047, 0.071, 3, 0.107, rail)
      k.box(0, 0.11, half + 0.022, 2 * half, 0.115, 0.15, graphite)
      panel(k, 0, 4.98, 12.52, 25.06, 3.5, 'glass:#1c313a')
      for (const y of [3.32, 6.66]) k.box(0, y, 12.654, 25.5, 0.17, 0.33, rail)
      for (let i = 0; i < 36; i++)
        panel(k, 0, 3.45 + i * 0.088, 12.72, 25.5, 0.051, i % 2 ? '#1c262d' : '#141f25')
      for (let i = -4; i < 4; i++) {
        const x = (i * 12.75) / 4
        k.box(x, 4.96, 12.76, 0.079, 3.54, 0.087, rail)
        k.box(x + 1.59, 4.96, 12.734, 0.019, 3.27, 0.039, graphite)
        const foot = (i * half) / 4
        k.box(foot, 1.5, half + 0.107, 0.14, 3.01, 0.145, white)
        k.rod(foot, 2.79, half, x, 3.13, 12.79, 0.108, white, 5)
        k.rod(foot, 2.84, half, x + 1.59, 3.049, 12.6, 0.052, white, 4)
      }
    })
  }
}

function revolvingDoor(k: Kit) {
  for (const s of [-1, 1]) {
    arc(k, 0.851, s * 1.57 - 0.84, s * 1.57 + 0.84, 0, 2.33, clear, 0.21)
    for (const t of [-1, 1]) k.box(s * 0.569, 1.16, t * 0.634, 0.038, 2.32, 0.038, graphite)
  }
  for (const yaw of [0.22, 0.22 + Math.PI / 2])
    k.at(0, 0, 0, yaw, () => {
      panel(k, 0, 1.17, 0, 1.67, 2.32, clear)
      k.box(0, 0.97, 0, 1.66, 0.034, 0.065, silver)
      for (const x of [-0.83, 0.83]) k.box(x, 1.16, 0, 0.034, 2.32, 0.034, graphite)
    })
  k.box(0, 1.16, 0, 0.072, 2.32, 0.072, silver)
  for (const y of [0.031, 2.36]) k.cyl(0, y, 0, 0.89, 0.89, 0.066, graphite, 24)
}

// Entry screen, light bridge and balustrade. The roof continues over the
// canopy and is picked up at two high points along its scalloped edge.
function entrance(k: Kit) {
  revolvingDoor(k)
  for (const s of [-1, 1]) {
    panel(k, s * 2.86, 1.49, 0, 4.02, 2.98, clear)
    for (const x of [0.92, 2.75, 4.72]) k.box(s * x, 1.49, 0, 0.062, 2.98, 0.082, silver)
    for (const x of [0.95, 2.73]) {
      k.box(s * x, 1.49, 1.22, 0.12, 2.98, 0.12, white)
      k.rod(s * x, 2.43, 1.22, s * x, 2.99, 2.12, 0.049, white, 5)
      k.box(s * x, 3.57, 2.14, 0.024, 1.04, 0.024, silver)
    }
    k.rod(0, 2.904, 2.07, s * 2.88, 2.904, 0, 0.026, graphite, 4)
    k.box(s * 3.31, 3.063, -0.51, 0.39, 0.175, 2.45, white)
    k.rod(s * 1.47, 7.11, 3.64, s * 1.47, 6.7, 1.49, 0.045, white, 6)
    k.rod(s * 3.49, 6.76, 3.33, s * 1.47, 6.7, 1.49, 0.015, graphite, 5)
    k.rod(s * 3.49, 6.76, 3.33, s * 2.94, 6.42, 3.39, 0.018, graphite, 5)
  }
  panel(k, 0, 2.69, 0, 1.7, 0.59, clear)
  k.box(0, 3.01, 0.21, 6.24, 0.14, 3.91, white)
  for (let i = 0; i <= 3; i++) k.box(0, 3.094 + i * 0.322, 2.14, 5.79, 0.023, 0.035, silver)
  const edge = (x: number): P3 => {
    const u = Math.abs(x)
    const drop = u <= 1.47 ? 0.25 * (1 - (u / 1.47) ** 2) : 0.57 * Math.sqrt(u - 1.47)
    return [x, 7.11 - drop, 3.64 - drop * 0.34]
  }
  for (let i = -6; i < 6; i++) {
    const x = i * 0.49,
      u = x + 0.49
    sheet(k, edge(x), edge(u), [u * 1.19, 6.71, 1.52], [x * 1.19, 6.71, 1.52], '#ffffff')
    k.rod(...edge(x), ...edge(u), 0.024, white, 4)
  }
}

function atrium(k: Kit) {
  // The drive dips 13 cm at the entrance. The door drum and all four
  // canopy posts stand on the level threshold above it.
  k.box(0, -0.14, -12.43, 9.84, 0.28, 20.86, '#c8beb1')
  surface(
    k,
    [
      [-4.92, 0.006, -2],
      [4.92, 0.006, -2],
      [4.92, 0.006, -22.86],
      [-4.92, 0.006, -22.86],
    ],
    'flags:#ebe6de'
  )
  k.at(0, 0, -3.35, 0, () => entrance(k))
  panel(k, 0, 1.49, -22.85, 9.84, 3, clear)
  k.box(0, 3.04, -22.85, 7, 0.14, 3.2, white)
  for (const z of [-22.85, -3.35]) {
    panel(k, 0, 4.79, z, 7, 3.45, 'plateGlass:#c5dde0')
    for (let i = -3; i <= 3; i++) {
      k.box(i * 1.1, 4.75, z, 0.025, 3.56, 0.035, silver)
      if (z === -22.85) k.box(i * 1.41, 1.5, z, 0.07, 3, 0.09, white)
    }
  }
  // Curved rafters span the corridor, with the glass above the ribs.
  const peak = (x: number) => 6.73 - 0.16 * (x / 3.5) ** 2
  for (let i = -2; i < 2; i++) {
    const x = i * 1.75,
      u = x + 1.75
    sheet(
      k,
      [x, peak(x), -1.81],
      [u, peak(u), -1.81],
      [u, peak(u), -25.5],
      [x, peak(x), -25.5],
      'plateGlass:#7295a8'
    )
    for (let j = 0; j <= 8; j++) {
      const z = -1.81 - (23.69 * j) / 8
      k.rod(x, peak(x) - 0.09, z, u, peak(u) - 0.09, z, 0.112, white, 6)
    }
  }
}

export function schlumbergerPavilions(k: Kit) {
  // Along the south elevation of w164348234. Keep the approach and lawn
  // edges free. The axial path stops at the garden doors of w164348238.
  k.at(-2458.65, 0, -793.9, -0.145, () => {
    for (const s of [-1, 1]) k.at(s * 16.25, 0, -12.75, 0, () => pavilion(k))
    atrium(k)
    pave(
      k,
      [
        [-4.12, 3.23],
        [4.08, 3.45],
        [3.47, 0],
        [3.47, -2.05],
        [-3.47, -2.05],
        [-3.47, 0],
      ],
      0.034,
      'flags:#e7ded2'
    )
    pave(
      k,
      [
        [-3.47, -22.85],
        [3.47, -22.85],
        [3.77, -63.56],
        [-3.17, -63.56],
      ],
      0.026,
      'flags:#e7ded2'
    )
  })
}
