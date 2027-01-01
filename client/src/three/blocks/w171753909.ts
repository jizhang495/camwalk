import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { clump } from '../plants'
import type { Plan } from '../regional/conduitShell'
import { on, shell, windows } from '../regional/huntingdonShell'
import { pave, sheet, type P3 } from '../regional/placeParts'
import { canopy, columns, forecourt, posters, totem } from '../regional/places/plans/thorntonSouth'
import { panel } from '../wallPanel'
import { chiller, grocery } from './brookfieldsGroceries'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// Canopy, pumps, shop front and brick, 29 June 2013: https://www.geograph.org.uk/photo/3536623
// Car wash, price sign, hedge and board, 9 May 2010: https://www.geograph.org.uk/photo/1849525
// Name and canopy outline: https://www.openstreetmap.org/way/171753909 and /171753913
// Heights: Environment Agency 1 m lidar, flight date not established.
// Sign detail, 9 May 2010: https://www.geograph.org.uk/photo/1849562
// The 11 January 2026 inspection lists BP Garage (Londis). Haywards also
// identifies the Costa Express. The new fascias and shop layout are estimates.
// https://ratings.food.gov.uk/business/1433814/bp-garage-londis-girton
// https://www.haywards.co.uk/coffee.html
const brick = 'brick:#c2a492',
  white = '#eeeeea',
  cream = 'enamel:#e2dfd2',
  green = 'enamel:#0f8a5f',
  leaf = 'enamel:#7fae2c',
  blue = 'enamel:#24458a',
  dark = 'metal:#2c3032',
  felt = 'matte:#77756f',
  glass = 'plateGlass:#acbfc4',
  shopGreen = 'enamel:#00854b',
  roller = 'metal:#b9bcba'
const lettering = { font: 'Arial,sans-serif', weight: 700, border: false }

const shop: Plan = [-8.04, 8.2, -6.3, 0],
  wash: Plan = [-16.95, -8, -6.5, 3.4]
const clear = 4.28,
  top = 5.2
// The canopy in the frame of the shop front, from its west corner. The last
// two corners touch the shop.
const deck: Vec2[] = [
  [-5.68, 16.27],
  [11.02, 21.55],
  [15.3, 6.58],
  [7.35, 3.99],
  [8.04, 0.05],
  [-0.33, 0.05],
]

/** Upright face between two corners of the canopy, a little outside its edge. */
function fascia(k: Kit, a: Vec2, b: Vec2, y: number, Y: number, out: number, finish: string) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
    k.box(0, (y + Y) / 2, out / 2 - 0.06, d + out * 2, Y - y, out + 0.12, finish)
  )
}

/** Shallow sunburst relief shared by the pylon and the three canopy badges. */
function badge(k: Kit, radius: number) {
  const point = (i: number, r: number, z: number): P3 => {
    const a = (i * Math.PI) / 8
    return [r * Math.cos(a), r * Math.sin(a), z]
  }
  for (const [j, colour] of [green, leaf, '#eed531', white].entries()) {
    const r = radius * (1 - j * 0.22),
      z = j * 0.009
    for (let i = 0; i < 16; i++) {
      const tip = point(i, r, z)
      k.tri([0, 0, z], point(i - 0.5, r * 0.79, z), tip, colour)
      k.tri([0, 0, z], tip, point(i + 0.5, r * 0.79, z), colour)
    }
  }
}

function roof(k: Kit) {
  const level = (y: number, ring = deck) => ring.map(([x, z]): P3 => [x, y, z])
  // Split at the inner corner, so that each part is convex.
  for (const part of [
    [0, 1, 2, 3, 5],
    [3, 4, 5],
  ]) {
    const ring = part.map((i) => deck[i])
    sheet(k, level(top - 0.06, ring), felt)
    sheet(k, level(clear, ring).reverse(), '!#b9b7b0')
  }
  deck.forEach((a, i) => {
    if (i === 4) return
    const b = deck[(i + 1) % deck.length]
    fascia(k, a, b, clear - 0.02, top, 0, white)
    fascia(k, a, b, top - 0.5, top - 0.1, 0.09, green)
    fascia(k, a, b, clear + 0.02, clear + 0.09, 0.03, '#c9cbc6')
    if (i === 0 || i === 1 || i === 5) {
      const t = i === 0 ? 0.5 : i === 1 ? 0.21 : 0.8
      const dx = b[0] - a[0],
        dz = b[1] - a[1]
      k.at(a[0] + dx * t, top - 0.4, a[1] + dz * t, Math.atan2(-dz, dx), () => {
        k.cyl(0, 0, 0.11, 0.42, 0.42, 0.14, white, 20, Math.PI / 2)
        k.at(0, 0, 0.186, 0, () => badge(k, 0.35))
      })
    }
  })
  k.at(2.67, 0, 18.91, -0.3065, () => {
    for (const x of [-6.4, 0, 6.4])
      for (const z of [-2.2, -7.5, -12.4]) {
        k.box(x, clear - 0.03, z, 1.3, 0.06, 0.34, '#d9d9d2')
        k.box(x, clear - 0.065, z, 1.16, 0.02, 0.24, '!#efeee6')
      }
  })
}

/** One dispenser against the long side of a column. +Z faces the car. */
function pump(k: Kit) {
  k.box(0, 0.88, 0.17, 0.98, 1.52, 0.34, '#d7d8d2')
  k.box(0, 1.42, 0.35, 0.86, 0.34, 0.02, '#2b3032')
  k.box(-0.2, 1.45, 0.364, 0.32, 0.18, 0.01, '#a9b89a')
  k.box(0.24, 1.45, 0.364, 0.26, 0.18, 0.01, '#c9ccc4')
  k.box(0, 0.4, 0.35, 0.9, 0.42, 0.02, leaf)
  for (const [i, tint] of ['#1f2223', '#1f2223', '#2f7a4f'].entries()) {
    const x = (i - 1) * 0.27
    k.box(x, 1.02, 0.38, 0.09, 0.22, 0.09, tint)
    k.rod(x + 0.06, 0.95, 0.4, x + 0.1, 0.42, 0.46, 0.014, '#1f2223', 5)
    k.rod(x + 0.1, 0.42, 0.46, x + 0.12, 1.26, 0.36, 0.014, '#1f2223', 5)
  }
}

function pumps(k: Kit, foot: (u: number, v: number) => number) {
  k.at(2.67, 0, 18.91, -0.3065, () => {
    columns.forEach(([x, z], i) => {
      const y = foot(...canopy(x, z))
      k.at(x, y, z, 0, () => {
        k.box(0, 0, 0, 3.3, 0.26, 1.42, 'stone:#b9b4a8')
        k.box(0, (clear - y) / 2, 0, 0.98, clear - y, 0.64, cream)
        // Printed panel over the pumps, on both long sides
        for (const side of [0, Math.PI])
          k.at(0, 0, 0, side, () => {
            k.box(0, 3.02, 0.325, 0.84, 1.5, 0.012, leaf)
            k.box(0, 2.24, 0.332, 0.9, 0.24, 0.014, blue, 0, 0, 0.3)
            k.box(0, 2, 0.329, 0.84, 0.3, 0.014, cream)
            k.at(0, 0, 0.32, 0, () => pump(k))
          })
        for (const s of [-1, 1]) {
          k.sign(
            s * 0.496,
            1.95,
            0,
            0.24,
            0.3,
            String(i * 2 + (s > 0 ? 2 : 1)),
            '#2f62ad',
            '#f5f5f0',
            (s * Math.PI) / 2,
            {
              ...lettering,
              height: 0.74,
            }
          )
          k.cyl(s * 1.45, 0.55, 0, 0.055, 0.055, 0.9, '#d9b23a', 10)
        }
        k.box(-1.1, 0.42, 0, 0.4, 0.62, 0.4, '#3f4446')
      })
    })
  })
}

/** Closed sliding doors. Everything inside is visible through one layer of glass. */
function shopWindows(k: Kit) {
  const frame = 'enamel:#e5e6df'
  k.box(0.08, 3.28, -0.1, 16.24, 1.4, 0.2, brick)
  k.box(0.08, -0.41, -0.1, 16.24, 0.98, 0.2, brick)
  for (const [l, r] of [
    [-8.04, -7.7],
    [-0.7, 0.25],
    [2.75, 3.04],
    [5.4, 8.2],
  ])
    k.box((l + r) / 2, 1.33, -0.1, r - l, 2.5, 0.2, brick)

  for (const [l, r, count] of [
    [-7.7, -0.7, 4],
    [0.25, 2.75, 2],
    [3.04, 5.4, 1],
  ]) {
    const w = r - l,
      x = (r + l) / 2,
      sill = count === 2 ? 0.16 : 0.52
    k.box(x, (sill + 0.08) / 2, -0.02, w, sill - 0.08, 0.2, frame)
    k.box(x, 2.57, 0.02, w, 0.14, 0.15, frame)
    panel(k, x, (sill + 2.5) / 2, 0.026, w, 2.5 - sill, glass)
    for (let i = 0; i <= count; i++)
      k.box(l + (w * i) / count, (sill + 2.5) / 2, 0.03, 0.078, 2.5 - sill, 0.12, frame)
  }
  k.box(1.5, 2.56, 0.115, 2.64, 0.17, 0.09, '#b1b6b5')
  k.box(1.5, 0.05, 0.04, 2.48, 0.09, 0.33, 'metal:#aeb3ad')
  for (const x of [0.88, 2.12]) {
    k.box(x, 1.11, 0.05, 1.16, 0.052, 0.018, shopGreen)
    k.cyl(x, 1.11, 0.066, 0.086, 0.086, 0.02, white, 10, Math.PI / 2)
  }
  // Aisles, refrigerated drinks and checkout. Keep a clear approach to the till.
  k.at(-1.15, 0.08, -0.08, 0, () => {
    lining(k, 13.1, 2.5, 4.9, '#c7bfae', '#938a7b')
    k.at(-5.18, 0, -2.5, 0, () => grocery(k, 1.69, shopGreen))
    k.at(-3.12, 0, -3.4, 0, () => grocery(k, 1.95, '#934029'))
    k.at(1.1, 0, -4.48, 0, () => grocery(k, 1.82, shopGreen))
    k.at(2.96, 0, -4.48, 0, () => shelves(k, 1.85, cream, ['#45557c', '#afa259', '#6a7844', '#dfad7d']))
    k.at(4.84, 0, -4.48, 0, () => grocery(k, 1.84, shopGreen))
    k.at(-1.23, 0, -2.05, 0, () => chiller(k, '#527783'))
    k.at(5, 0, -1.76, 0, () => counter(k, 2.47, '#246347', '#c7c0ac'))
    k.box(2.65, 0.012, -0.65, 2.34, 0.024, 1.2, 'matte:#514e44')

    // Coffee machine beside the entrance.
    k.at(0.16, 0, -1.28, 0, () => {
      const red = 'enamel:#932d3a'
      k.box(0, 1, 0, 0.89, 2, 0.63, red)
      k.sign(0, 1.81, 0.325, 0.75, 0.22, 'COSTA', 'transparent', white, 0, lettering)
      k.box(0, 1.24, 0.324, 0.7, 0.8, 0.034, dark)
      panel(k, 0, 1.45, 0.348, 0.35, 0.22, '#97a7af')
      k.box(0, 1.23, 0.389, 0.26, 0.07, 0.17, '#686460')
      k.box(0, 0.86, 0.41, 0.67, 0.05, 0.23, 'metal:#adafa9')
    })
  })
}

function shopFront(k: Kit) {
  shell(k, shop, 3.98, brick, ['right', 'back'])
  shopWindows(k)
  k.box(0.08, 4, -3.15, 16.5, 0.2, 6.56, white)
  k.box(0.08, 4.09, -3.15, 16.3, 0.06, 6.36, felt)
  k.box(-3, 4.5, -4, 1.6, 0.8, 0.9, 'metal:#b6b8b4')
  k.box(3.4, 4.42, -4.4, 1.1, 0.64, 0.8, 'metal:#a9acab')
  // Deep white fascia, stepping down below the canopy.
  k.box(-4.2, 3.44, 0.12, 7.6, 1.14, 0.24, white)
  k.box(-4.2, 2.98, 0.245, 7.6, 0.17, 0.02, shopGreen)
  k.box(2.65, 3.3, 0.06, 6.1, 1.3, 0.12, '#d9dad5')
  k.box(2.65, 2.75, 0.125, 6.1, 0.17, 0.02, shopGreen)
  k.box(3.3, 3.32, 0.15, 2.5, 0.62, 0.08, shopGreen)
  k.sign(3.3, 3.32, 0.195, 2.4, 0.54, 'LONDIS', 'transparent', '#f7f5ee', 0, {
    ...lettering,
    height: 0.72,
    tracking: 0.08,
  })
  // Awning and cash point
  k.box(-4.2, 2.66, 0.62, 7.4, 0.03, 1.12, '#f2f1ec', 0.3)
  k.box(-4.2, 2.42, 1.16, 7.4, 0.2, 0.02, '#e9e8e2')
  k.box(6.1, 1.36, 0.08, 0.7, 1.7, 0.14, '#3c4b8c')
  k.box(6.1, 1.5, 0.155, 0.46, 0.34, 0.02, '#1f2629')
  panel(k, 6.1, 1.51, 0.17, 0.35, 0.23, '#69838b')
  k.box(6.1, 1.21, 0.19, 0.47, 0.04, 0.14, 'metal:#a5a6a5')
  k.box(6.1, 1.04, 0.154, 0.29, 0.045, 0.02, dark)
  // Pot trays on stands below the awning, with bundled logs at the end.
  for (let i = 0; i < 7; i++) {
    const x = -7 + i * 0.93
    k.box(x, 0.36, 0.56, 0.86, 0.1, 0.7, '#8d9292')
    k.box(x, 0.14, 0.56, 0.7, 0.4, 0.5, ['#4b5557', '#7a5a41', '#4b5557'][i % 3])
    if (i === 0) {
      for (let j = 0; j < 7; j++)
        k.cyl(
          x + (j < 4 ? j - 1.5 : j - 5) * 0.186,
          j < 4 ? 0.5 : 0.655,
          0.56,
          0.09,
          0.093,
          0.54,
          '#a37b56',
          7,
          Math.PI / 2
        )
      continue
    }
    for (const s of [-1, 1]) {
      const u = x + s * 0.2,
        height = 0.26 + ((i + s) % 3) * 0.051
      k.cyl(u, 0.51, 0.57, 0.144, 0.107, 0.2, 'matte:#52463b', 8)
      clump(k, [u, 0.59, 0.57], height, 0.42, '#8fa254', { seed: i + s, cards: 12 })
      k.ball(
        u + 0.035 * s,
        0.56 + height,
        0.58,
        0.085,
        0.064,
        0.074,
        ['#bb4c5d', '#eac552', '#cdbea4', '#a19dc8'][(i + s) % 4]
      )
    }
  }
  // Ice and gas stores against the end wall
  k.box(8.74, 0.86, -2.1, 0.84, 1.72, 1.2, '#dcdedb')
  k.box(9.17, 0.9, -2.1, 0.02, 1.4, 1, '#8fb0c4')
  k.box(8.74, 0.8, -3.7, 0.84, 1.6, 1.3, 'metal:#8c9192')
  for (let i = 0; i < 6; i++) k.box(9.17, 0.8, -4.2 + i * 0.2, 0.02, 1.5, 0.03, dark)
  windows(k, shop, 'back', { frame: '#dcdcd6' }, [-3, 2.4, 1.2, 0.6, 2], [4.4, 2.4, 1.2, 0.6, 2])
  on(k, shop, 'back', 0.6, () => k.box(0, 1.05, 0.03, 1, 2.1, 0.06, 'matte:#59625f'))
}

function carWash(k: Kit) {
  const [l, r, b, f] = wash,
    pier = -13.55,
    head = 3.35
  shell(k, wash, 4, brick, ['left', 'right', 'back'])
  k.box((l + r) / 2, 4.66, (b + f) / 2, r - l - 0.1, 0.06, f - b - 0.1, felt)
  // Brick beside the open bay, with a small room behind it
  k.box((pier + r) / 2, 1.55, f - 0.1, r - pier, 4.9, 0.2, brick)
  k.box(l + 0.2, 1.55, f - 0.1, 0.4, 4.9, 0.2, brick)
  k.box(pier + 0.1, 1.55, (b + f) / 2 - 0.1, 0.2, 4.9, f - b - 0.3, '#c9ccc8')
  k.box(l + 0.24, 1.55, (b + f) / 2 - 0.1, 0.06, 4.9, f - b - 0.3, '#c9ccc8')
  k.box((l + pier) / 2 + 0.01, 1.55, b + 0.24, pier - l - 0.02, 4.9, 0.06, roller)
  k.box((l + pier) / 2, 3.9, (b + f) / 2, pier - l, 0.08, f - b - 0.3, '#7f8482')
  k.box((l + pier) / 2, head + 0.32, f - 0.12, pier - l - 0.4, 0.64, 0.2, roller)
  for (const s of [-1, 1]) {
    k.cyl((l + pier) / 2 + s * 1.05, 1.2, 0.4, 0.34, 0.34, 2.8, '#2f5f9e', 12)
    k.box((l + pier) / 2 + s * 1.38, 1.35, 0.4, 0.14, 3.5, 0.5, '#d8dad6')
  }
  k.box((l + pier) / 2, 3.05, 0.4, 2.9, 0.3, 0.5, '#d8dad6')
  // Green band with a yellow line, on every side that shows
  const ring: Vec2[] = [
    [l, f],
    [r, f],
    [r, b],
    [l, b],
  ]
  ring.forEach((a, i) => {
    const c = ring[(i + 1) % 4]
    // The plain back stays a centimetre inside the coloured ends.
    if (i === 2) fascia(k, a, c, 3.87, 4.71, 0.13, white)
    else {
      fascia(k, a, c, 3.92, 4.72, 0.14, green)
      fascia(k, a, c, 3.86, 3.95, 0.16, 'enamel:#d8c63a')
    }
    fascia(k, a, c, 4.7, 4.78, 0.17, '#e9e9e4')
  })
  k.sign(-12.7, 4.32, f + 0.15, 6.6, 0.62, 'car wash', 'transparent', '#f4f5ef', 0, {
    ...lettering,
    height: 0.86,
    tracking: 0.3,
  })
  on(k, wash, 'front', 0, () => {
    for (const x of [-10.6, -9.4]) {
      k.box(x, 3.3, 0.02, 0.5, 0.62, 0.05, white)
      k.box(x, 3.3, 0.05, 0.38, 0.5, 0.02, '#2f3436')
    }
    k.box(-11.95, 0.98, 0.03, 0.98, 2.15, 0.06, '#d5d9d8')
    k.box(-11.62, 1, 0.07, 0.05, 0.14, 0.04, 'metal:#8d9292')
    for (const [x, tint] of [
      [-13, '#8c9fc0'],
      [-10.75, '#cf8493'],
      [-9.4, '#3f9a72'],
    ] as const) {
      k.box(x, 1.35, 0.03, 0.92, 1.4, 0.05, white)
      k.box(x, 1.35, 0.06, 0.78, 1.24, 0.012, tint)
    }
  })
}

/** Slab-sided price board with a gently arched head. Omit the old fuel prices. */
function priceSign(k: Kit) {
  const [u, v] = totem,
    forest = '#16614c'
  k.at(u, 0, v, Math.PI / 2, () => {
    k.box(0, 0.12, 0, 1.72, 0.47, 0.46, dark)
    k.box(0, 2.6, 0, 1.84, 4.56, 0.5, white)
    k.box(0, 4.94, 0, 0.66, 0.14, 0.495, white)
    for (const s of [-1, 1]) k.box(s * 0.61, 4.88, 0, 0.615, 0.14, 0.495, white, 0, 0, -s * 0.2)
    for (const side of [0, Math.PI])
      k.at(0, 0, 0, side, () => {
        for (let i = 0; i < 10; i++) panel(k, 0, 0.46 + i * 0.445, 0.254, 1.84, 0.017, '#a4a89e')
        k.at(0, 4.02, 0.272, 0, () => badge(k, 0.63))
        k.sign(0.56, 4.68, 0.265, 0.39, 0.32, 'bp', 'transparent', '#22895b', 0, lettering)
        k.box(-0.1, 1.76, 0.262, 1.64, 2.82, 0.024, forest)
        k.sign(-0.1, 2.73, 0.283, 1.49, 0.68, 'LONDIS', white, '#007946', 0, lettering)
        for (const [i, name] of ['unleaded', 'diesel'].entries()) {
          const y = 2.11 - i * 0.45
          k.sign(-0.48, y, 0.283, 0.75, 0.27, name, 'transparent', white, 0, lettering)
          panel(k, 0.29, y, 0.281, 0.69, 0.33, '#113a35')
          for (const x of [0.1, 0.29, 0.48]) panel(k, x, y, 0.289, 0.14, 0.035, '#c4d5bf')
        }
        k.sign(-0.1, 1.18, 0.283, 1.49, 0.35, 'CAR WASH', '#aec837', '#154675', 0, lettering)
        k.sign(-0.1, 0.72, 0.283, 1.49, 0.35, 'COSTA EXPRESS', '#8e2d38', white, 0, lettering)
      })
  })
  // The 2010 photo shows two poster cases on narrow feet against the hedge.
  // Their adverts change, so use simple silhouettes of drinks.
  posters.forEach(([x, z], i) =>
    k.at(x, 0, z, -Math.PI / 2, () => {
      k.box(0, 0.22, 0, 0.55, 0.9, 0.24, dark)
      k.box(0, 1.47, 0, 1.1, 1.66, 0.2, dark)
      panel(k, 0, 1.47, 0.104, 1, 1.56, i ? '#253f59' : white)
      const tint = i ? '#7daa9b' : '#a33843'
      const roll = i ? -0.28 : 0.18
      k.box(0, 1.41, 0.116, 0.37, 0.68, 0.016, tint, 0, 0, roll)
      k.box(0, 1.41, 0.13, 0.35, 0.17, 0.012, white, 0, 0, roll)
      k.box(-0.33 * Math.sin(roll), 1.41 + 0.33 * Math.cos(roll), 0.13, 0.39, 0.045, 0.012, dark, 0, 0, roll)
      k.sign(0, 1.99, 0.117, 0.88, 0.19, i ? 'DRINKS' : 'COFFEE', 'transparent', tint, 0, lettering)
      panel(k, 0, 0.94, 0.12, 0.76, 0.045, tint)
      panel(k, 0, 0.85, 0.12, 0.49, 0.025, tint)
    })
  )
}

/** Tarmac, workshop board and yard fittings, in map coordinates. */
function yard(k: Kit) {
  const line = (...flat: number[]) =>
    Array.from({ length: flat.length / 2 }, (_, i) => forecourt(flat[i * 2], flat[i * 2 + 1]))
  // Worn tarmac out to the footway, round the shop and up to the workshop
  pave(
    k,
    line(
      ...[
        -17.9, 10.9, -12.2, 12.9, -12, 13.7, 19.2, 23.2, 20.6, 14, 22, 0, 26.6, -31.9, 21.2, -31.9, 16.6, -23,
      ],
      ...[16.2, -12, 8.6, -8, -7, -12.6, -17.6, -7.2]
    ),
    -0.015,
    'asphalt:#a19d96'
  )
  // Paler concrete below the canopy
  pave(
    k,
    [canopy(-8.6, -0.3), canopy(8.6, -0.3), canopy(8.6, -15.2), canopy(-6.6, -15.2), canopy(-8.6, -13.4)],
    -0.009,
    'asphalt:#d2ccbf'
  )
  terrain(k, () => {
    // Board of the workshop behind, at the end of the hedge
    const [x, z] = forecourt(-13.1, 12.08)
    k.at(x, 0, z, -0.7, () => {
      for (const s of [-1, 1]) k.box(s * 0.62, 1.12, 0, 0.09, 2.44, 0.09, white)
      k.box(0, 2.04, 0.06, 1.5, 0.76, 0.04, '#24453a')
      k.sign(0, 2.13, 0.085, 1.44, 0.32, 'HAYWARDS', 'transparent', white, 0, lettering)
      k.sign(0, 1.85, 0.085, 1.14, 0.17, 'MOTORCYCLES', 'transparent', white, 0, lettering)
    })
    // Air and water point by the hedge
    const [u, v] = forecourt(-16.6, 8.6)
    k.box(u, 0.68, v, 0.5, 1.4, 0.4, '#d9dbd6', 0, -0.4)
    k.box(u, 1.2, v, 0.52, 0.24, 0.42, blue, 0, -0.4)
  })
}

const model: BuildingDetail = {
  id: 'w171753909',
  name: 'Girton Service Station',
  aliases: ['Girton filling station', 'Girton petrol station'],
  view: [-1868, -2268.8, -1882.3, -2305, 2.4],
  eaves: 4,
  roofRise: 0,
  mass(k, site) {
    const a = site.points[1],
      b = site.points[2]
    const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
      shopFront(k)
      carWash(k)
      roof(k)
      pumps(k, () => 0.05)
      priceSign(k)
    })
    if (k.scope === 'district') yard(k)
    return true
  },
}
export default model
