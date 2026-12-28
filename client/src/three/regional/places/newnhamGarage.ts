import type { Vec2 } from '../../../geo'
import { displayCase } from '../../blocks/shopDisplays'
import { rigid, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import type { Place } from '../placePainters'
import { pave, sheet, type P3 } from '../placeParts'
import { front, pumps, screen, signs, yaw } from './plans/newnhamGarage'

// Shell Newnham, 54 Newnham Road. The shop is w206376725 in streets/w430531672.
// From the road, Hugh Venables, 14 August 2015, https://www.geograph.org.uk/photo/4631168
// From the south, David Smith, 15 September 2018, https://www.geograph.org.uk/photo/5968378
// The clearance board reads 3.9 m. Island positions and the wall heights are estimates.
// Shell still lists V-Power here. The shop offer has changed since the photographs.
// https://find.shell.com/gb/fuel/10019209-shell-co-op-newnham/en_GB
const white = '#edece6',
  enamel = 'enamel:#e9e8e2',
  yellow = 'enamel:#e89c02',
  red = 'enamel:#ad181e'
const steel = 'metal:#89898a',
  black = '#242724',
  wall = 'paintedStock:#edece7'
const lettering = { border: false, font: 'Arial, sans-serif', pixelsPerMetre: 410 }

// OSM w430531668 has unequal shoulders and a narrow link back to the shop.
// The front edge is the datum for both the model and its guards.
const roof: Vec2[] = [
  [-7.99, 0],
  [7.99, 0],
  [7.95, -15.29],
  [2.91, -15.29],
  [2.91, -20.76],
  [-2.78, -20.51],
  [-2.78, -16.06],
  [-8.03, -16.06],
]
const clear = 4.04,
  top = 4.93

function canopy(k: Kit) {
  // Keep the roof level above a forecourt rising slightly towards the shop.
  for (const run of [
    [roof[0], [-2.78, 0], roof[6], roof[7]],
    [[-2.78, 0], [2.91, 0], roof[4], roof[5]],
    [[2.91, 0], roof[1], roof[2], roof[3]],
  ] as Vec2[][]) {
    sheet(
      k,
      run.map(([x, z]): P3 => [x, top, z]),
      '#9f9f98'
    )
    sheet(k, run.map(([x, z]): P3 => [x, clear, z]).reverse(), '#d3d3cb')
  }
  roof.forEach((a, i) => {
    const b = roof[(i + 1) % roof.length],
      w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, (top + clear) / 2, -0.035, w, top - clear, 0.075, white)
      if (i !== 0 && i !== 1 && i !== 7) return
      // Six enamel panels across the front with the red lip pitched up.
      const pitch = (w - 0.52) / 6
      for (let j = 0; j < 6; j++) {
        const x = (j - 2.5) * pitch
        k.box(x, clear + 0.39, 0.045, pitch - 0.009, 0.48, 0.09, yellow, 0.09)
        k.box(x, clear + 0.12, 0.11, pitch - 0.008, 0.16, 0.14, red, -0.28)
      }
    })
  })
  for (const x of [-6.5, 6.5]) {
    k.box(x, clear - 0.086, -0.06, 2, 0.18, 0.12, white)
    k.sign(x, clear - 0.086, 0.008, 1.9, 0.15, 'Maximum Height   3.9M', white, '#832b24', 0, lettering)
  }
  for (const x of [-6, 0, 6])
    for (const z of [-2, -6.9, -12.6]) k.box(x, clear - 0.012, z, 0.66, 0.026, 0.46, 'enamel:#b7b8b5')
}

/** One double-sided dispenser, with its roof post on the right. */
function island(k: Kit, h: number) {
  k.box(0, 0.025, 0, 2.78, 0.21, 1.24, 'castConcrete:#a19f94')
  k.box(0.76, h / 2, 0, 0.24, h, 0.26, enamel)
  k.box(0.76, h - 0.055, 0, 0.48, 0.12, 0.5, white)
  k.box(-0.12, h - 0.75, 0, 1.6, 0.97, 0.18, white)
  k.box(-0.12, h - 0.16, 0, 0.055, 0.32, 0.055, steel)
  k.sign(-0.12, h - 0.67, 0.1, 1.43, 0.68, 'V-Power', '#97171d', white, 0, { ...lettering, height: 0.4 })
  k.box(-0.15, 1, 0, 1.55, 1.75, 0.65, white)
  k.box(-0.15, 0.43, 0, 1.56, 0.54, 0.68, yellow)
  for (const side of [-1, 1]) {
    k.box(side * 1.2, 0.52, 0, 0.11, 0.78, 0.11, enamel)
    k.at(-0.15, 0, 0, side < 0 ? Math.PI : 0, () => {
      k.box(0, 1.48, 0.338, 1.36, 0.44, 0.038, black)
      k.box(-0.21, 1.5, 0.362, 0.62, 0.22, 0.018, '#a9bab7')
      k.box(0.41, 1.49, 0.367, 0.24, 0.29, 0.032, steel)
      for (const x of [-0.51, -0.17, 0.17, 0.51]) {
        k.box(x, 1.03, 0.37, 0.1, 0.26, 0.12, x > 0 ? '#2a674c' : black, 0.23)
        k.rod(x, 0.92, 0.41, x + 0.04, 0.36, 0.49, 0.015, black, 4)
        k.rod(x + 0.04, 0.36, 0.49, x + 0.13, 1.15, 0.35, 0.015, black, 4)
      }
    })
  }
}

function wayIn(k: Kit, enter: boolean) {
  k.box(0, 0.74, 0, 0.05, 1.52, 0.06, steel)
  k.box(0, 0.96, 0, 0.64, 1.04, 0.13, white)
  k.box(0, 0.96, 0.065, 0.58, 0.98, 0.018, yellow)
  if (enter) {
    k.sign(0, 1.24, 0.078, 0.52, 0.18, 'Way In', '#f5b308', '#971c17', 0, lettering)
    k.box(0, 0.72, 0.084, 0.4, 0.054, 0.022, red)
    for (const s of [-1, 1]) k.box(-0.12, 0.72 + s * 0.068, 0.084, 0.2, 0.054, 0.022, red, 0, 0, s * 0.78)
  } else {
    k.cyl(0, 1.16, 0.084, 0.17, 0.17, 0.024, red, 12, Math.PI / 2)
    k.box(0, 1.16, 0.102, 0.24, 0.068, 0.015, white)
    k.sign(0, 0.7, 0.078, 0.53, 0.17, 'No Entry', '#f5b308', '#971c17', 0, lettering)
  }
}

function sideScreen(k: Kit) {
  for (let i = 1; i < screen.length; i++) {
    const a = screen[i - 1],
      b = screen[i],
      w = length(a, b)
    const high = i < 3 ? 3.05 : 2.47
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, (high - 0.16) / 2, 0, w + 0.04, high + 0.16, 0.12, wall)
      k.box(0, 0.12, 0, w + 0.04, 0.34, 0.16, '#595956')
    })
  }
  // Four staggered courses of open brickwork in the road end of the wall.
  k.box(12.6, 2.71, -10.355, 0.12, 0.51, 4.81, wall)
  const pitch = 9.15 / 44
  for (let row = 0; row < 4; row++)
    for (let col = row % 2; col < 44; col += 2)
      k.box(12.6, 2.52 + 0.1 * row, -7.95 + (col + 0.5) * pitch, 0.12, 0.1, pitch + 0.025, white)
  k.box(12.6, 2.94, -3.375, 0.14, 0.14, 9.15, wall)
}

function apron(k: Kit) {
  // Surface above the two service ribbons. Stop at the public footway.
  pave(
    k,
    [
      [-14.3, -20.6],
      [-2.8, -20.6],
      [3, -20.9],
      [3, -21.8],
      ...screen,
      [12.6, 3.78],
      [-13.35, 3.78],
      [-13.35, -7.6],
      [-14.3, -7.6],
    ],
    -0.014,
    'asphalt:#c3b6a3'
  )
  pave(
    k,
    [
      [-4.45, 1.5],
      [4.45, 1.5],
      [4.05, 3.78],
      [-4.05, 3.78],
    ],
    -0.006,
    'asphalt:#98786a'
  )
  terrain(k, () => {
    k.box(0, -0.004, 1.12, 24.8, 0.01, 0.14, 'grate:#5b554b')
    // Grooved divider steps down beside the entrance board.
    k.box(0, 0.17, 1.45, 7.85, 0.37, 0.34, '#484435')
    k.box(0.57, 0.48, 1.45, 6.71, 0.32, 0.34, '#484435')
    for (let i = 0; i < 7; i++)
      k.box(
        i < 4 ? 0 : 0.57,
        0.035 + i * 0.094,
        1.45,
        i < 4 ? 7.85 : 6.71,
        0.077,
        0.45,
        i === 6 ? 'stone:#a39e86' : 'stone:#807b65'
      )
    for (const [i, [x, z]] of signs.entries())
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => wayIn(k, i === 0)))
    k.box(-14.25, 1.2, -15.8, 0.2, 2.7, 9.4, wall)
    sideScreen(k)
    // Cash machine on the recessed right return, OSM n3435256250.
    k.box(6.22, 1.03, -21.4, 1.2, 2.15, 0.6, '#848584')
    k.box(6.22, 1.48, -21.08, 0.83, 0.77, 0.075, black)
    k.box(6.22, 1.51, -21.035, 0.57, 0.34, 0.028, 'glass:#768b93')
    k.box(6.22, 1, -21, 0.8, 0.1, 0.28, steel)
  })
}

export default {
  *paint(k) {
    k.at(front[0], 0, front[1], yaw, () => apron(k))
    yield
    k.at(front[0], 0, front[1], yaw, () => {
      const level = k.ground(0, -10)
      rigid(k, level, () => {
        canopy(k)
        for (const [x, z] of pumps) {
          const foot = k.ground(x, z) - level
          k.at(x, foot, z, 0, () => island(k, clear - foot))
        }
      })
      rigid(k, k.ground(0, -20.5), () => {
        // Both screens sit 54 cm behind the wall. Leave the middle door clear.
        k.at(-7.42, 0, -20.79, 0, () => displayCase(k, 2.68, 2.22, '#393b36', 'shelves', 1))
        k.at(0.98, 0, -20.96, 0.044, () => displayCase(k, 3.03, 2.22, '#393b36', 'shelves', 4))
        // Grille and higher parapet over the service bay at the southern end.
        for (let j = -3; j <= 3; j++) k.box(-11.31 + j * 0.15, 1.69, -20.49, 0.023, 1.05, 0.028, steel)
        k.box(-11.31, 1.65, -20.48, 1.08, 0.035, 0.031, steel)
        k.box(-11.66, 3.91, -20.63, 5.41, 0.41, 0.25, wall)
        k.box(-11.66, 4.14, -20.63, 5.45, 0.055, 0.29, steel)
        k.box(-3.08, 2.72, -20.38, 11.72, 0.76, 0.35, yellow)
        k.box(-3.08, 2.31, -20.41, 11.73, 0.085, 0.32, '#47443b')
        k.box(0, 3.76, -20.56, 5.7, 0.57, 0.36, white)
      })
    })
  },
} satisfies Place
