import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { beam } from '../regional/conduitShell'
import { panel, wall } from '../regional/eddingtonElevations'
import { upright } from '../regional/ironworksParts'
import { disc } from '../regional/shopProps'
import { glazedEntrance } from './shopDisplays'
import { along, chalk, coping, frame, glazing, letters, plinth } from './trinityCentreParts'

// Five openings and a deep return under the metal rake in the directions photo.
// The nearer photograph after Cambridge Science Centre opened shows the new dots.
// https://www.cambridgesciencecentre.org/directions/
// https://www.visitcambridge.org/place/cambridge-science-centre/
export const eave = 4.12,
  corner = 25.457
// The return opens out by 20 cm between the corner and the service road.
export const returnX = (depth: number) => corner + (depth * 0.2) / 21.57
const head = 2.75
const blue = '#00b8e7',
  ochre = '#d49116',
  red = '#892139'

function dotFilm(k: Kit, w: number) {
  for (let i = 0; i < 6; i++) {
    const x = ((i + 0.5) * w) / 6,
      dir = i % 2 ? 1 : -1
    disc(k, x, 2.26 + dir * 0.101, 0.009, 0.191, i % 3 ? red : '#193560', 14)
    disc(k, x - dir * 0.37, 2.17, 0.01, 0.126, blue, 12)
    disc(k, x + dir * 0.38, 2.29, 0.01, 0.11, '#027589', 12)
    disc(k, x, 1.91, 0.01, 0.053, ochre)
    disc(k, x + dir * 0.27, 2.04, 0.01, 0.065, ochre)
    disc(k, x - dir * 0.25, 2.49, 0.01, 0.061, ochre)
    disc(k, x + dir * 0.47, 2.39, 0.01, 0.046, ochre)
    disc(k, x - dir * 0.13, 1.93, 0.01, 0.051, ochre)
    disc(k, x + dir * 0.43, 0.33, 0.01, 0.103, blue, 12)
    disc(k, x + dir * 0.19, 0.41, 0.01, 0.048, ochre)
    disc(k, x - dir * 0.25, 0.24, 0.01, 0.134, i % 2 ? red : '#232f67', 12)
  }
}

// COEL photographed the round Flight Lab stand under a rooflight, white
// wall with colour panels, low blue worktops and orange uprights. Its
// distance from the window, desk and classroom door are estimates.
// https://coel.co.uk/cambridge-science-centres-new-home-on-the-cambridge-science-park/
function flightLab(k: Kit, w: number) {
  const base = '#144470',
    orange = '#c16523'
  panel(k, w / 2, 1.38, -4.62, w + 0.3, 2.83, '#42615a')
  for (const side of [0, w]) wall(k, side, -4.62, side, -0.05, 0, head, '#475451')
  for (const [i, colour] of [blue, red, '#37896c', '#14487f'].entries()) {
    const x = 0.78 + i * 1.025
    panel(k, x, 1.56, -4.605, 0.9, 0.66, colour)
    disc(k, x - 0.236, 1.58, -4.59, 0.136, '#b3bebd')
    for (let j = 0; j < 4; j++) panel(k, x + 0.13, 1.67 - j * 0.062, -4.58, 0.347, 0.025, '#b3bebd')
  }
  k.at(w - 1.28, 0, -4.57, 0, () => glazedEntrance(k, 1.91, 2.26, frame, true))
  k.box(1.69, 0.84, -4.27, 2.75, 0.265, 0.54, base)
  for (const x of [0.49, 2.81]) k.box(x, 0.36, -4.13, 0.041, 0.72, 0.041, frame)
  k.at(3.81, 0, -2.08, 0, () => {
    k.cyl(0, 2.667, 0, 1.09, 1.09, 0.046, '#e1ded1', 16)
    k.cyl(0, 0.395, 0, 0.846, 0.846, 0.79, base, 16)
    k.cyl(0, 0.807, 0, 0.87, 0.87, 0.055, '#43484a', 16)
    for (const h of [0.19, 0.758, 1.103, 1.988]) {
      const radius = h < 1 ? 0.857 : 0.746
      k.cyl(0, h, 0, radius, radius, 0.041, orange, 16)
    }
    for (const a of [0.2, 2.29, 4.39]) {
      k.box(0.742 * Math.cos(a), 1.408, 0.742 * Math.sin(a), 0.055, 1.191, 0.055, orange)
    }
  })
}

function museum(k: Kit) {
  const trim = 'metal:#777c74'
  k.at(0, 0.069, -2.68, 0, () => {
    glazing(k, 17.35, 2.68, 15, 'plateGlass:#6c8782', trim)
    k.at(18.59, 0, 0, 0, () => glazedEntrance(k, 2.48, 2.68, trim, true, true))
    panel(k, 7.97, 1.38, -5.66, 15.94, 2.84, '#292f2c')
    wall(k, 0, -5.66, 0, 0, 0, 2.79, '#6e6764')
    // Meet the diagonal wall of Flight Lab without cutting across its display.
    wall(k, 15.94, -2.48, 15.94, -5.66, 0, 2.79, '#59564f')
    for (let i = 0; i < 3; i++) {
      const x = 2.59 + i * 4.27
      k.box(x, 0.42, -2.51, 2.21, 0.84, 1.18, '#173f63')
      k.box(x, 0.879, -2.51, 2.27, 0.08, 1.23, '#996540')
      k.box(x, 1.33, -2.83, 1.76, 0.83, 0.15, ['#4d99a1', '#9a542e', '#366469'][i])
      for (const s of [-1, 1]) disc(k, x + s * 0.395, 1.347, -2.745, 0.239, s < 0 ? ochre : '#20354b')
      k.box(x, 2.58, -2.53, 1.84, 0.06, 0.36, '#d9cdb2')
    }
    // Check-in counter just beyond the glazed pair. The mapped building
    // remains the walking limit, including the colonnade in front.
    k.box(14.56, 0.524, -2.05, 2.68, 1.05, 0.759, '#895d3b')
    k.box(14.56, 1.08, -2.05, 2.82, 0.065, 0.849, '#cab796')
    k.box(14.39, 1.294, -2.06, 0.481, 0.334, 0.085, '#21242a')
    // The May 2026 estate listing shows this plaque beside an inner door.
    // https://cambridgesciencepark.co.uk/amenities/cambridge-science-centre/
    panel(k, 13.98, 1.345, -5.645, 3.92, 2.69, 'plaster:#626263')
    panel(k, 13.98, 0.057, -5.634, 3.92, 0.114, '#c0baa9')
    k.at(15.26, 0, -5.611, 0, () => glazedEntrance(k, 1.26, 2.369, trim, false))
    disc(k, 13.67, 1.67, -5.614, 0.589, '#83b1d1', 22)
    for (const [i, line] of ['CAMBRIDGE', 'SCIENCE', 'CENTRE'].entries()) {
      const w = [0.942, 0.707, 0.629][i]
      k.sign(13.182 + w / 2, 1.779 - i * 0.142, -5.597, w, 0.152, line, 'transparent', '#f7f4ea', 0, {
        font: 'Arial,sans-serif',
        weight: 500,
        height: 0.928,
      })
    }
  })
  along(k, [19.83, -2.68], [24.12, -9.37], (w) => {
    k.at(0, 0.069, 0, 0, () => {
      glazing(k, w, 2.68, 6)
      dotFilm(k, w)
      flightLab(k, w)
      k.sign(w - 0.65, 1.238, 0.018, 0.636, 0.102, '← main entrance', 'transparent', '#e8ebe1', 0, {
        font: 'Arial,sans-serif',
        weight: 500,
      })
    })
  })
  k.at(24.12, 0.069, -9.37, 0, () => {
    glazing(k, returnX(9.37) - 24.12, 2.68, 2, 'glass:#55827d')
    k.box(0.832, 1.19, 0.084, 0.031, 0.425, 0.047, frame)
    k.box(0, 1.321, 0.007, 0.146, 2.65, 0.189, frame)
  })
}

function fascia(k: Kit) {
  const left = 0.72,
    right = 9.37
  const rake = (x: number) => eave + 0.192 * x
  k.at(corner, 0, 0, Math.atan2(21.57, 0.2), () => {
    const w = right - left,
      x = (right + left) / 2
    k.box(x, 2.948, -0.115, w, 0.396, 0.244, 'metal:#c1c2b9')
    k.box(x, 3.16, -0.023, w, 0.035, 0.079, '#38393b')
    for (let i = 0; i < 5; i++) {
      const a = left + (i * w) / 5,
        b = left + ((i + 1) * w) / 5
      upright(
        k,
        [
          [a, 3.177],
          [b, 3.177],
          [b, rake(b)],
          [a, rake(a)],
        ],
        i === 4 ? 'metal:#ded9c8' : 'metal:#bfc7c9'
      )
      for (let y = 3.935; y < rake(a); y += 0.758) panel(k, (a + b) / 2, y, 0.007, b - a, 0.011, '#686f74')
      for (const t of [0.25, 0.5, 0.75]) {
        const x = a + t * (b - a),
          rise = rake(x) - 3.177
        panel(k, x, 3.177 + rise / 2, 0.006, 0.008, rise, '#797f81')
      }
      const h = rake(a) - 3.177
      k.box(a, 3.177 + h / 2, 0.006, 0.036, h, 0.029, frame)
    }
    letters(k, 6.64, 3.74, 5.42, 0.525)
    for (const [a, b] of [
      [0, left],
      [right, 10.785],
    ]) {
      upright(
        k,
        [
          [a, 0.104],
          [b, 0.104],
          [b, rake(b)],
          [a, rake(a)],
        ],
        chalk
      )
      wall(k, a, 0, b, 0, -0.53, 0.104, plinth)
    }
    upright(
      k,
      [
        [10.785, 0.104],
        [21.57, 0.104],
        [21.57, eave],
        [10.785, rake(10.785)],
      ],
      chalk
    )
    wall(k, 10.785, 0, 21.57, 0, -0.53, 0.104, plinth)
    for (const [a, b] of [
      [0, 10.785],
      [10.785, 21.57],
    ]) {
      beam(
        k,
        [a, rake(Math.min(a, 21.57 - a)), -0.086],
        [b, rake(Math.min(b, 21.57 - b)), -0.086],
        0.077,
        0.257,
        coping
      )
    }
  })
}

export function entrance(k: Kit) {
  // Slip the paved apron under the piers and let it meet the drive.
  k.box(corner / 2, -0.163, -5.32, corner - 0.012, 0.463, 10.64, 'flags:#b3aa96')
  k.box(corner / 2, 2.875, -6.025, corner - 0.01, 0.25, 12.02, '#aba796')
  deck(
    k,
    [
      [corner - 0.01, 0],
      [returnX(9.37), -9.37],
      [corner - 0.01, -9.37],
    ],
    head,
    '#aba796',
    true
  )
  deck(
    k,
    [
      [0, -2.68],
      [19.83, -2.68],
      [24.12, -9.37],
      [20.23, -11.87],
      [0, -11.87],
    ],
    0.073,
    '#817059'
  )
  for (let i = 0; i <= 5; i++) {
    const x = 0.472 + (i * (corner - 0.944)) / 5,
      l = x - 0.472,
      r = x + 0.472
    wall(k, l, 0, r, 0, 0.102, head, chalk, l)
    wall(k, l, -0.718, l, 0, 0.102, 2.75, 'concreteBlock:#c6c0b5', l - 0.718)
    if (i < 5) wall(k, r, 0, r, -0.718, 0.102, 2.75, chalk, r)
    wall(k, r, -0.718, l, -0.718, 0.102, 2.75, chalk)
    k.box(x, -0.143, -0.359, 0.944, 0.49, 0.718, plinth)
    if (i < 5) k.cyl(x + 2.452, 2.741, -1.157, 0.093, 0.093, 0.018, '#d5cdb1', 8)
  }
  wall(k, 0, 0, corner, 0, 2.958, eave, chalk)
  // Individual downpours have darkened the pier heads under the coping.
  for (const x of [5.41, 15.06, 19.94, 24.86]) {
    const h = 0.69 + 0.32 * Math.sin(x)
    wall(k, x, 0.01, x + 0.123, 0.01, eave - h, eave, 'concreteBlock:#d5cdb9', x)
    wall(k, x - 0.055, 0.01, x, 0.01, eave - 0.68 * h, eave, 'concreteBlock:#ded8c8', x - 0.055)
  }
  wall(k, 0, 0, corner, 0, head, 2.958, 'concreteBlock:#d2cbbd')
  k.box(corner / 2, eave, -0.086, corner, 0.064, 0.25, coping)
  for (const x of [22.29, 24.32])
    for (const z of [-1.45, -3.48, -5.54]) k.cyl(x, 2.742, z, 0.077, 0.077, 0.017, '#dbdbc9', 8)
  fascia(k)
  museum(k)
}
