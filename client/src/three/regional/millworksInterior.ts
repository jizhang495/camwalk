import type { Vec2 } from '../../geo'
import { bistro } from '../blocks/displayJoinery'
import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { deck, opening } from './accordiaParts'
import { booth, bottleRack, pendant } from './hillsDisplay'
import { pierced, type Opening } from './ironworksParts'
import { cup, disc } from './shopProps'

// Millworks, w143469256. The operator's photograph looks past the
// enclosed wheel towards a single sash, with a double sash on the right.
// https://themillworks.co.uk/the-millworks-experience
// Estimate the positions from those windows and the east elevation in
// the September 2025 Bidwells brochure, p. 2. Upstairs is office space.
const white = '#ecece5'
const pane = 'plateGlass:#c7d5d7'
const iron = 'metal:#353737'
const walnut = 'board:#664331'
const oak = 'board:#895732'
const ceiling = 2.56
const lining = 'stock:#fad3a6:#bda88f:0.55'
const depth = 0.19

function sash(k: Kit, x: number, w: number, paired = false) {
  const y = 0.388
  k.box(x, y - 0.033, -0.041, w + 0.13, 0.088, 0.292, 'stone:#8c8680')
  return opening(
    x,
    y,
    w,
    1.461,
    (k, width, h) => {
      if (paired) {
        for (const side of [-1, 1]) sashWindow(k, (side * width) / 4, h / 2, 0, width / 2, h, 3, white, pane)
      } else sashWindow(k, 0, h / 2, 0, width, h, 4, white, pane)
    },
    depth,
    lining
  )
}

// The grey door is closed, with four lights over the timber panels.
function entrance(k: Kit, w: number, h: number) {
  const wood = 'board:#595d5e'
  k.box(0, 0.46, 0, w, 0.92, 0.084, wood)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.053), (0.92 + h) / 2, 0, 0.106, h - 0.92, 0.084, wood)
    k.box(s * 0.244, 0.4, 0.047, 0.356, 0.614, 0.025, 'board:#43484b')
  }
  const middle = (h + 0.92) / 2
  panel(k, 0, middle, 0.012, w - 0.204, h - 0.92, pane)
  k.box(0, middle, 0, 0.064, h - 0.92, 0.08, wood)
  for (const y of [0.965, middle, h - 0.055]) k.box(0, y, 0, w - 0.21, 0.101, 0.08, wood)
  k.rod(0.398, 0.93, 0.082, 0.398, 1.16, 0.082, 0.014, iron, 6)
  k.box(0, 0.816, 0.049, 0.408, 0.053, 0.02, 'metal:#27272a')
}

// Return the actual outer openings to pierced(). Their inner reveals
// run back to the same frames and allow a view through the corner room.
export function millWindows(k: Kit, width: number, north: boolean, foot: number) {
  const start = -width / 2
  const cuts: Opening[] = north
    ? [
        sash(k, start + 2.66, 1.12),
        sash(k, start + 5.76, 1.15),
        opening(start + 8.68, foot, 1.09, 1.904 - foot, entrance, depth, lining),
        sash(k, start + 11.48, 1.16),
      ]
    : [sash(k, start + 3.78, 1.24), sash(k, start + 6.33, 2.14, true), sash(k, start + 9.23, 1.28)]
  const back = cuts.map(({ x, y, w, h }) => ({ x: -x, y, w, h, deep: 0.11, plain: true }))
  k.at(0, 0, -0.3, Math.PI, () =>
    pierced(k, [north ? -start - 12.24 : start, -start], [0, ceiling], lining, back)
  )
  return cuts
}

// Only the upper half is above the floor. The timber buckets span
// the two rims with the open spokes visible from either side.
function wheel(k: Kit) {
  k.rod(-0.73, 0.098, 0, 0.73, 0.098, 0, 0.083, iron, 10)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const angle = (i * Math.PI) / 6
      k.box(s * 0.574, 0.098 + 0.5 * Math.sin(angle), 0.5 * Math.cos(angle), 0.076, 0.069, 1, walnut, -angle)
    }
    k.rod(s * 0.526, 0.098, 0, s * 0.664, 0.098, 0, 0.122, iron, 10)
  }
  for (let i = 0; i < 14; i++) {
    const angle = ((i + 0.5) * Math.PI) / 14
    const y = Math.sin(angle),
      z = Math.cos(angle)
    for (const s of [-1, 1]) {
      k.box(s * 0.58, 0.098 + 1.033 * y, 1.033 * z, 0.082, 0.121, 0.245, walnut, Math.PI / 2 - angle)
      k.rod(s * 0.611, 0.098 + 1.036 * y, 1.036 * z, s * 0.629, 0.098 + 1.036 * y, 1.036 * z, 0.022, iron, 5)
    }
    k.box(0, 0.098 + 0.991 * y, 0.991 * z, 1.1, 0.207, 0.036, i % 3 ? oak : walnut, Math.PI / 2 - angle + 0.31)
  }
  // Floor-level glass over the channel and two rows of safety dots
  // on each side of the enclosure. Omit the hidden sluice mechanism.
  k.box(0, 0.015, 0, 1.6, 0.028, 2.56, '#182826')
  for (let j = 0; j < 4; j++) {
    const w = j % 2 ? 2.56 : 1.6,
      z = j % 2 ? 0.8 : 1.28
    k.at(0, 0, 0, (j * Math.PI) / 2, () => {
      k.box(0, 0.053, z, w, 0.068, 0.056, 'metal:#79746a')
      k.box(w / 2, ceiling / 2, z, 0.017, ceiling, 0.017, 'metal:#889b93')
      panel(k, 0, ceiling / 2, z, w, ceiling, pane)
      const dots = Math.round(w / 0.224)
      for (let i = 0; i < dots; i++)
        for (const y of [0.88, 1.267]) disc(k, w * ((i + 0.5) / dots - 0.5), y, z + 0.007, 0.024, '#d1d1bd', 6)
    })
  }
}

function seating(k: Kit) {
  const seat = '#484b48'
  const bronze = 'metal:#d19238'
  // Upholstered bench with narrow timber tables and loose seats on
  // the wheel side. Use the ceiling beams to place the pendant drops.
  for (const z of [-2.83, -4.23, -5.63, -7.03, -8.43, -9.83]) {
    k.at(3.813, 0, z, -Math.PI / 2, () => {
      booth(k, 1.395, seat)
      for (const s of [-1, 1])
        for (const side of [-1, 1]) k.box(s * 0.186, 0.233, 1.412 + side * 0.186, 0.034, 0.466, 0.034, walnut)
      k.box(0, 0.48, 1.412, 0.441, 0.034, 0.457, seat)
      k.box(0, 0.688, 1.615, 0.42, 0.392, 0.043, walnut, 0.12)
      k.box(0, 0.731, 1.573, 0.38, 0.243, 0.04, seat, 0.12)
      for (const s of [-1, 1]) {
        k.box(s * 0.407, 0.807, 0.722, 0.247, 0.011, 0.173, '#e4ded0')
        cup(k, s * 0.214, 0.863, 0.72, 0.042, 0.034, 0.123, '#c1c9bd')
      }
    })
    k.at(3.093, -0.432, z, 0, () => pendant(k, 0, 0, ceiling + 0.432, bronze))
  }
  for (const [x, z] of [
    [2.49, -1.5],
    [5.72, -1.37],
    [1.21, -3.94],
    [8.22, -5.74],
    [10.65, -1.94],
  ]) {
    k.at(x, 0, z, 0, () => bistro(k, walnut, seat))
    pendant(k, x, z, ceiling, bronze)
  }
  // The public dining photographs do not fix the bar's exact position.
  // Keep it at the far wall and leave the service wing closed.
  k.at(8.91, 0, -11.61, 0, () => bottleRack(k, 4.52, 3, walnut))
  k.box(8.88, 0.52, -10.01, 4.63, 1.04, 0.655, 'board:#41443d')
  k.box(8.88, 1.051, -10.01, 4.78, 0.08, 0.783, oak)
}

export function millRoom(k: Kit, points: Vec2[]) {
  const [x, z] = points[10]
  const [u, v] = points[11]
  // X runs west along the wall over Mill Pit. The east gable runs
  // slightly obliquely across the head race.
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    const outline: Vec2[] = [
      [0.152, -0.12],
      [12.25, -0.12],
      [12.25, -12.1],
      [-2.063, -12.1],
    ]
    deck(k, outline, 0, 'board:#765948')
    deck(k, outline, ceiling, '#afa998', true)
    k.box(12.25, ceiling / 2, -6.016, 0.097, ceiling, 11.91, lining)
    k.box(5.13, ceiling / 2, -11.94, 14.38, ceiling, 0.14, lining)
    for (const z of [-1.33, -3.66, -5.99, -8.32, -10.65]) {
      const edge = 0.28 + z * 0.187
      k.box((12.23 + edge) / 2, ceiling - 0.077, z, 12.23 - edge, 0.15, 0.17, '#9c9788')
    }
    const duct = 'metal:#babbb4'
    k.rod(2.53, 2.263, -2.15, 2.53, 2.263, -11.92, 0.127, duct, 10)
    k.rod(2.53, 2.263, -2.24, 11.99, 2.263, -2.24, 0.129, duct, 10)
    k.rod(2.53, 2.263, -2.24, 2.53, 2.022, -2.24, 0.128, duct, 10)
    for (let i = 0; i < 8; i++)
      k.rod(2.53, 2.263, -2.67 - 1.21 * i, 2.53, 2.263, -2.697 - 1.21 * i, 0.134, iron, 10)
    // Small iron wheel on the wall between the windows.
    const spoke = (i: number): [number, number, number] => [
      1.472 + 0.227 * Math.cos((i * Math.PI) / 6),
      1.478 + 0.227 * Math.sin((i * Math.PI) / 6),
      -0.362,
    ]
    for (let i = 0; i < 12; i++) {
      k.rod(...spoke(i), ...spoke(i + 1), 0.029, iron, 5)
      if (i % 2 === 0) k.rod(1.472, 1.478, -0.362, ...spoke(i), 0.019, iron, 5)
    }
    k.rod(1.472, 1.478, -0.303, 1.472, 1.478, -0.418, 0.068, iron, 7)
    seating(k)
    k.at(0.84, 0, -6.82, 0, () => wheel(k))
  })
}
