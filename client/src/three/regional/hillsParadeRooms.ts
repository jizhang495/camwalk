import { counter, lining } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bottleRack, cornerRoom, pendant } from './hillsDisplay'
import { onSite } from './hillsVillas'
import { bistro, cup, shelves } from './shopProps'

const black = '#282627',
  milk = '#f7f1e4',
  chrome = 'metal:#b9c0bd',
  brass = 'metal:#c79b59'
const oak = '#966039',
  walnut = '#563325',
  leather = '#a22c32'
const sides = [-1, 1]

// The small café sits to the right of a separate door to the upper floors.
function bould(k: Kit) {
  lining(k, 3.98, 3.1, 6.38, '#e7d8c4', '#987251')
  for (const z of [-1.03, -2.44]) {
    k.at(-0.91, 0, z, 0, () => bistro(k, oak, '#806140'))
    pendant(k, -0.91, z, 3.1, brass)
  }
  k.at(0, 0, -6.1, 0, () => shelves(k, 3.42, walnut, ['#a47651', '#a37645', '#497469', '#a25a41']))
  k.at(-0.1, 0, -4.47, 0, () => counter(k, 3.47, oak, milk))
  k.at(-0.1, 0.94, -4.47, 0, () => {
    // Two-group espresso machine with steam wands, cups and bean hopper.
    k.box(0, 0.056, 0, 0.85, 0.112, 0.44, chrome)
    k.box(0, 0.218, -0.12, 0.83, 0.3, 0.19, black)
    k.box(0, 0.39, 0, 0.86, 0.158, 0.42, milk)
    k.box(0, 0.474, 0, 0.87, 0.022, 0.42, chrome)
    for (const s of sides) {
      const x = s * 0.18
      k.cyl(x, 0.279, 0.09, 0.068, 0.06, 0.062, chrome, 8)
      k.rod(x, 0.27, 0.13, x + s * 0.095, 0.27, 0.254, 0.017, black, 6)
      k.rod(s * 0.36, 0.315, 0.074, s * 0.388, 0.126, 0.173, 0.013, chrome, 6)
      for (const t of sides) cup(k, x + t * 0.063, 0.53, 0, 0.048, 0.056, 0.09, milk, 6)
    }
    k.box(1, 0.151, 0, 0.207, 0.302, 0.25, black)
    k.cyl(1, 0.411, 0, 0.109, 0.06, 0.218, walnut, 8)
    k.cyl(1, 0.533, 0, 0.119, 0.119, 0.026, black, 8)
  })
  k.at(-1.18, 0.94, -4.47, 0, () => {
    for (const s of sides) {
      for (const t of sides) k.box(s * 0.581, 0.25, t * 0.264, 0.023, 0.5, 0.023, brass)
    }
    panel(k, 0, 0.25, 0.26, 1.15, 0.49, 'plateGlass:#aabbc8')
    k.box(0, 0.51, 0, 1.19, 0.02, 0.55, brass)
    for (const y of [0.02, 0.257]) {
      k.box(0, y, 0, 1.12, 0.032, 0.491, walnut)
      for (let i = -2; i <= 2; i++) {
        cup(k, i * 0.21, y + 0.067, 0.04, 0.094, 0.076, 0.102, y < 0.1 ? '#bc7a39' : '#794730', 7)
        cup(k, i * 0.21, y + 0.12, 0.04, 0.088, 0.037, 0.018, y < 0.1 ? '#eac185' : '#e5c5a1', 7)
      }
    }
  })
}

// Based on the designer's photographs of the red chairs and hat wallpaper.
// https://atadesigns.com/pages/hills-barbers-cambridge-uk
function barberStation(k: Kit) {
  k.box(0, 0.42, 0, 1.42, 0.84, 0.34, '#474341')
  k.box(0, 0.863, 0, 1.46, 0.046, 0.42, walnut)
  k.box(0, 1.551, -0.133, 1.42, 1.33, 0.062, walnut)
  panel(k, 0, 1.581, -0.098, 1.104, 1.086, '#a3b8bc')
  for (const s of sides) {
    k.box(s * 0.626, 1.587, -0.081, 0.042, 1.16, 0.031, 'light:#ffe6c5')
    k.box(s * 0.421, 0.45, 0.191, 0.448, 0.672, 0.04, '#63594f')
    k.box(s * 0.421, 0.66, 0.22, 0.113, 0.021, 0.033, brass)
  }
  k.cyl(0, 0.941, 0.05, 0.15, 0.118, 0.11, milk, 10)
  k.cyl(0, 0.999, 0.05, 0.125, 0.12, 0.008, '#c5d6d1', 10)
  k.rod(0, 0.887, -0.091, 0, 1.08, -0.091, 0.013, chrome, 6)
  k.rod(0, 1.08, -0.091, 0, 1.08, 0.012, 0.013, chrome, 6)
  k.at(0, 0, 1.07, Math.PI, () => {
    k.cyl(0, 0.04, 0, 0.218, 0.269, 0.08, chrome)
    k.cyl(0, 0.244, 0, 0.078, 0.078, 0.328, black, 8)
    k.cyl(0, 0.375, 0, 0.217, 0.161, 0.108, chrome)
    k.box(0, 0.484, 0, 0.53, 0.11, 0.534, leather)
    k.box(0, 0.729, -0.25, 0.53, 0.466, 0.11, leather, -0.14)
    k.box(0, 0.99, -0.288, 0.069, 0.16, 0.031, chrome)
    k.box(0, 1.062, -0.288, 0.32, 0.13, 0.108, leather)
    for (const s of sides) {
      k.box(s * 0.281, 0.674, 0, 0.079, 0.072, 0.465, leather)
      for (const z of [-0.16, 0.16]) k.box(s * 0.281, 0.55, z, 0.039, 0.194, 0.04, chrome)
      k.rod(s * 0.17, 0.41, 0.178, s * 0.17, 0.138, 0.416, 0.019, chrome, 6)
    }
    k.box(0, 0.13, 0.42, 0.436, 0.035, 0.146, black)
  })
}

function hillsBarbers(k: Kit) {
  lining(k, 4.96, 3.12, 7.7, '#e7dec5', '#847861')
  for (const z of [-1.18, -2.94, -4.7]) k.at(-2.24, 0, z, Math.PI / 2, () => barberStation(k))
  k.at(2.1, 0, -2.27, -Math.PI / 2, () => {
    k.box(0, 0.206, 0, 3.12, 0.412, 0.527, walnut)
    k.box(0, 0.475, 0, 3.17, 0.126, 0.575, '#686263')
    k.box(0, 0.785, -0.226, 3.17, 0.52, 0.138, '#686263')
    for (const y of [1.33, 1.82, 2.31]) {
      for (let i = -3; i <= 3; i++) {
        k.ball(i * 0.427, y, -0.325, 0.085, 0.07, 0.011, black)
        k.box(i * 0.427, y - 0.048, -0.309, 0.226, 0.018, 0.012, black)
      }
    }
  })
  k.at(1.21, 0, -6, 0, () => counter(k, 2.04, walnut, '#e0d3be'))
  k.at(-1.17, 0, -7.43, 0, () => shelves(k, 2.15, walnut, ['#b59874', '#5c827d', '#f1e7cc', '#a55043']))
}

// Long side case with a brass rail and sliding ladder, then a tasting bar.
// https://www.formatdesigns.co.uk/projects/the-wine-rooms-cambridge
function wineRooms(k: Kit) {
  lining(k, 5.66, 3.1, 7.68, '#917660', '#714c36')
  for (const z of [-1.62, -3.69, -5.76]) k.at(-2.61, 0, z, Math.PI / 2, () => bottleRack(k, 2.04, 5, walnut))
  k.rod(-2.38, 2.43, -0.62, -2.38, 2.43, -6.75, 0.022, brass, 8)
  for (const z of [-2.7, -3.19]) k.rod(-2.06, 0.018, z, -2.38, 2.43, z, 0.026, oak, 8)
  for (let i = 1; i < 10; i++) k.box(-2.06 - 0.032 * i, 0.241 * i, -2.945, 0.085, 0.041, 0.49, oak)
  k.at(0.82, 0, -7.44, 0, () => bottleRack(k, 3.62, 4, walnut))
  k.at(0.86, 0, -5.95, 0, () => counter(k, 3.07, '#394036', '#d3b98f'))
  for (const [x, z] of [
    [-1.14, -1.28],
    [-1.14, -4.06],
    [1.68, -1.99],
    [1.68, -4.14],
  ]) {
    k.at(x, 0, z, 0, () => {
      bistro(k, walnut, '#415448')
      cup(k, -0.092, 0.87, 0, 0.048, 0.05, 0.24, '#38432e')
      cup(k, -0.092, 1.037, 0, 0.019, 0.022, 0.094, '#38432e')
      panel(k, -0.092, 0.852, 0.052, 0.072, 0.102, '#f5deba')
    })
    pendant(k, x, z, 3.1, brass)
  }
}

// The two units at Nos 59 and 59A share an opening aligned with the
// diagonal party wall. Keep each part of the fit within its own footprint.
function mexuk(k: Kit, corner: boolean) {
  const wall = '#efbb84',
    floor = '#ae794f'
  if (corner) {
    cornerRoom(
      k,
      [
        [-1.954, -7.408],
        [-2.9, 0],
        [2.82, -0.16],
        [1.934, -7.408],
      ],
      2,
      3.1,
      wall,
      floor
    )
    k.at(0, 0, -7.18, 0, () => bottleRack(k, 3.28, 3, '#544134'))
    k.at(-0.14, 0, -5.93, 0, () => counter(k, 3.1, '#34645b', oak))
  } else {
    cornerRoom(
      k,
      [
        [-2.8, -0.16],
        [2.958, 0],
        [2.196, -7.429],
        [-2.68, -7.429],
      ],
      2,
      3.1,
      wall,
      floor
    )
    onSite(k, [2.958, 0], [2.196, -7.429], () => {
      k.box(0.72, 1.55, 0, 1.44, 3.1, 0.13, '#a25335')
      k.box(6.244, 1.55, 0, 2.45, 3.1, 0.13, '#a25335')
      k.box(3.23, 2.71, 0, 3.58, 0.78, 0.13, '#a25335')
    })
    k.at(-0.14, 0, -7.17, 0, () => shelves(k, 4.25, '#33564d', ['#d98d34', '#b34839', '#728d4b', '#f2ddc2']))
    k.at(-0.14, 0, -5.83, 0, () => counter(k, 3.93, '#b75135', oak))
    k.box(-0.72, 1.01, -5.83, 2.42, 0.14, 0.56, chrome)
    for (let i = 0; i < 6; i++)
      k.box(-1.72 + 0.4 * i, 1.09, -5.83, 0.345, 0.027, 0.48, ['#723929', '#8ea341', '#de7130'][i % 3])
    k.sign(-0.1, 2.42, -7.39, 2.95, 0.48, 'MEXUK', '#34645b', milk, 0, { border: false })
  }
  for (const [x, z] of corner
    ? [
        [-1.33, -1.33],
        [-1.04, -3.46],
        [1.08, -3.61],
      ]
    : [
        [-0.23, -1.32],
        [1.66, -1.32],
        [-0.23, -3.38],
        [1.49, -3.38],
      ]) {
    k.at(x, 0, z, 0, () => {
      bistro(k, oak, '#ad4e32')
      k.cyl(-0.1, 0.8, 0, 0.083, 0.052, 0.1, '#ae5931', 8)
      for (const s of [-1, 0, 1])
        k.rod(-0.1, 0.838, 0, -0.1 + s * 0.093, 1.063 - Math.abs(s) * 0.063, 0, 0.024, '#48653c', 5)
    })
    pendant(k, x, z, 3.1, x > 0 ? '#2c766c' : '#d58231')
  }
}

export function paradeRoom(k: Kit, order: number, low: number) {
  if (order === 0) k.at(0.49, low, -0.2, 0, () => bould(k))
  else if (order === 1) k.at(0, low, -0.2, 0, () => hillsBarbers(k))
  else if (order === 2) k.at(-0.41, low, -0.2, 0, () => wineRooms(k))
  else k.at(0, 0.08, 0, 0, () => mexuk(k, order === 4))
}
