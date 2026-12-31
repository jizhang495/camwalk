import type { Vec2 } from '../../geo'
import { bakes, espresso } from '../blocks/botolphCoffee'
import { bistro, counter, shelves } from '../blocks/displayJoinery'
import { marketRoom, pendant } from '../blocks/marketHillRooms'
import { spray } from '../blocks/planting'
import { backBar } from '../blocks/regentShopRooms'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { produceStand } from './millOddDisplays'
import { table } from './millTenisonShops'
import { stool } from './millTownRooms'
import type { P3 } from './placeParts'
import { cup } from './shopProps'

const burgundy = '#83132e',
  oak = '#ab7952',
  walnut = '#5f402f',
  milk = '#f6ebd2',
  ink = '#28272a',
  gold = 'metal:#ceaf74',
  quarter = Math.PI / 2,
  ceiling = 2.98

// In both corner shops the glazing turns twice around the open pavement.
// Start the floor fan at the re-entrant corner. The first and last edges
// meet there, leaving only two closed walls, on the right and at the back.
function corner(k: Kit, ring: Vec2[], wall: string, floor: string) {
  const [x, z] = ring[0]
  for (let i = 1; i < ring.length - 1; i++) {
    const [a, b] = ring[i],
      [c, d] = ring[i + 1]
    k.tri([x, 0, z], [a, 0, b], [c, 0, d], floor)
    k.tri([x, ceiling, z], [c, ceiling, d], [a, ceiling, b], '#ece3d6')
    if (i === 2 || i === 3) {
      const w = Math.hypot(c - a, d - b)
      k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(b - d, c - a), () => {
        k.box(0, ceiling / 2, -0.033, w, ceiling, 0.066, wall)
        k.box(0, 0.065, -0.071, w, 0.13, 0.016, ink)
      })
    }
  }
}

// The side seats wrap behind the column, leaving the route from the
// corner doors to the espresso counter clear. Counter depth is estimated.
// https://www.geograph.org.uk/photo/3896267 and /photo/6462952
export function costa(k: Kit) {
  corner(
    k,
    [
      [2.5, -2.5],
      [2.5, -0.02],
      [12.58, -0.02],
      [12.58, -11.93],
      [0.32, -11.93],
      [0.08, -2.5],
    ],
    '#bea385',
    'weatheredOak:#b18964'
  )
  // Timber window ledge with three counter stools and lidded paper cups.
  k.box(7.25, 0.961, -0.64, 4.26, 0.078, 0.56, oak)
  for (const x of [5.27, 9.23]) k.box(x, 0.46, -0.64, 0.082, 0.92, 0.48, walnut)
  for (const x of [5.98, 7.22, 8.46]) {
    stool(k, x, -1.29, walnut, burgundy)
    pendant(k, x, -0.68, ceiling, burgundy)
    k.cyl(x + 0.12, 1.075, -0.65, 0.052, 0.039, 0.15, burgundy, 9)
    k.cyl(x + 0.12, 1.157, -0.65, 0.057, 0.057, 0.016, milk, 9)
  }
  // Wide armchairs at the Hills Road window.
  for (const s of [-1, 1]) {
    const z = -5.81 + s * 1.06
    k.box(1.3, 0.257, z, 0.88, 0.435, 0.74, burgundy)
    k.box(1.3, 0.557, z + s * 0.365, 0.88, 0.788, 0.147, burgundy, s * 0.1)
    for (const dx of [-0.39, 0.39]) k.box(1.3 + dx, 0.51, z, 0.108, 0.279, 0.74, '#68233a')
  }
  k.cyl(1.3, 0.216, -5.81, 0.072, 0.08, 0.432, ink, 8)
  k.cyl(1.3, 0.46, -5.81, 0.421, 0.421, 0.056, oak, 12)
  for (const [x, z] of [
    [1.61, -8.37],
    [4.96, -4.46],
    [4.96, -7.12],
    [8.16, -4.46],
    [8.16, -7.12],
    [11.19, -1.48],
    [11.19, -4.46],
    [11.19, -7.12],
  ]) {
    k.at(x, 0, z, 0.18, () => bistro(k, oak, '#824e38'))
    pendant(k, x, z, ceiling, walnut)
  }
  k.at(4.07, 0, -9.93, 0, () => {
    counter(k, 4.33, walnut, oak)
    k.at(-0.75, 0.94, 0, 0, () => espresso(k, burgundy))
    k.sign(0, 0.52, 0.33, 1.52, 0.34, 'COSTA', 'transparent', milk, 0, { weight: 900, border: false })
  })
  k.at(7.05, 0, -9.93, 0, () => {
    k.box(0, 0.41, 0, 1.58, 0.82, 0.65, walnut)
    k.at(0, 0.82, 0, 0, () => bakes(k))
  })
  for (const x of [2.93, 5.69, 8.45]) {
    k.at(x, 0, -11.62, 0, () => shelves(k, 2.68, walnut, [milk, burgundy, '#bf854b', ink]))
    k.box(x, 2.38, -11.52, 2.66, 0.52, 0.09, ink)
    for (let i = 0; i < 7; i++) {
      panel(k, x + (i - 3) * 0.355, 2.39, -11.46, 0.191, 0.105, milk)
      panel(k, x + (i - 3) * 0.355, 2.27, -11.46, 0.23, 0.029, '#ddad89')
    }
  }
}

// Shallow folded rims catch light above the cloth. The underside is hidden.
function plate(k: Kit, x: number, y: number, z: number) {
  const rim = (i: number): P3 => [
    x + 0.12 * Math.cos((i * Math.PI) / 4),
    y + 0.02,
    z - 0.12 * Math.sin((i * Math.PI) / 4),
  ]
  for (let i = 0; i < 8; i++) k.tri([x, y, z], rim(i), rim(i + 1), milk)
}

function dinnerTable(k: Kit) {
  table(k, 0, 0, '#d7ae82', '#763742')
  k.box(0, 0.632, 0.298, 0.68, 0.276, 0.018, '#d7ae82')
  for (const x of [-0.183, 0.183]) {
    plate(k, x, 0.771, 0.02)
    k.tri([x - 0.067, 0.794, 0.04], [x + 0.064, 0.794, 0.04], [x, 0.938, -0.003], burgundy)
    panel(k, x, 0.825, -0.18, 0.016, 0.11, '#b0a697')
    cup(k, x, 0.924, -0.18, 0.045, 0.03, 0.088, 'plateGlass:#e5d9b8')
  }
}

// The booking gallery shows flowers and upholstered furniture. The reception,
// bar, settings and back wall are inferred from the available floor area.
// https://www.opentable.co.uk/r/mina-steakhouse-cambridge
export function mina(k: Kit) {
  marketRoom(
    k,
    [
      [12.59, -0.02],
      [33.15, -0.02],
      [32.12, -10.94],
      [12.59, -11.93],
    ],
    1,
    ceiling,
    '#493638',
    '#9a8673'
  )
  for (const x of [14.41, 19.82, 23.81, 27.31, 30.79]) {
    k.box(x, 0.53, -1.69, 2.51, 1.06, 0.26, '#703b47')
    k.box(x, 0.229, -1.32, 2.51, 0.458, 0.57, '#aa6870')
    k.box(x, 0.706, -0.77, 2.12, 0.069, 0.671, '#ecd7bb')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.746, 0.343, -0.77, 0.079, 0.686, 0.44, gold)
      plate(k, x + s * 0.542, 0.742, -0.772)
    }
    pendant(k, x, -0.821, ceiling, gold)
    for (const z of [-3.41, -6.1]) k.at(x, 0, z, 0.04, () => dinnerTable(k))
  }
  k.at(19.27, 0, -2.13, 0, () => counter(k, 1.87, ink, gold))
  k.at(23.41, 0, -8.76, 0, () => counter(k, 6.9, walnut, gold))
  k.at(23.4, 0, -10.81, 0, () => backBar(k, 3.75, walnut))
  k.box(16.78, 1.46, -8.35, 6.58, 2.89, 0.102, '#253e31')
  for (let i = 0; i < 13; i++) {
    const x = 13.85 + i * 0.49
    for (const y of [1.11, 2.37]) spray(k, x, y + 0.15 * Math.sin(i * 4), -8.2, 0.49)
    for (let j = 0; j < 3; j++) {
      const u = x + 0.13 * (j - 1),
        y = 2.35 + 0.16 * Math.cos(i + j * 7)
      const petal = (n: number): P3 => {
        const a = (n * Math.PI) / 5 + j,
          r = n % 2 ? 0.12 : 0.075
        return [u + r * Math.cos(a), y + r * Math.sin(a), -7.89 + (n % 2) * 0.05]
      }
      for (let n = 0; n < 10; n++) k.tri([u, y, -7.8], petal(n), petal(n + 1), j ? '#cc7882' : '#fbceb6')
    }
  }
  k.sign(16.78, 1.784, -7.86, 3.61, 0.505, 'Mina SteakHouse', 'transparent', milk, 0, {
    font: 'Georgia,serif',
    border: false,
  })
}

// The Hills Road door and the side windows both look into the same shop.
// Stock at the corner is low, with chillers extending back along Brookgate.
// https://www.coop.co.uk/store-finder/CB1-2FF/2-brookgate
export function brookgateCoop(k: Kit) {
  corner(
    k,
    [
      [3.113, -2.46],
      [3, -0.02],
      [9.17, -0.02],
      [9.17, -18.5],
      [0.87, -18.5],
      [0.119, -2.597],
    ],
    '#ded9ce',
    '#a99f93'
  )
  for (const x of [2, 4.91, 7.68]) k.box(x, 2.927, -10.06, 0.118, 0.07, 15.14, 'light:#fff3d9')
  const sky = '#1b9cad',
    cans = [sky, '#b54040', '#ddb25a', '#97b066', milk]
  for (const z of [-4.86, -7.24, -9.62, -12, -14.38, -16.76]) {
    k.at(0.32 - 0.046 * z, 0, z, quarter, () => shelves(k, 2.34, ink, cans, 4))
  }
  for (const x of [2.31, 5.08, 7.85]) {
    k.at(x, 0, -17.99, 0, () => shelves(k, 2.67, ink, cans))
    k.box(x, 2.32, -17.9, 2.68, 0.38, 0.07, sky)
  }
  for (const x of [3.4, 6.22]) {
    k.at(x, 0, -5.01, 0, () => produceStand(k, 2, 2, '#395353'))
    k.box(x, 0.636, -11.44, 1.15, 1.272, 8.19, '#425048')
    for (let j = 0; j < 4; j++) {
      const y = 0.149 + j * 0.307
      k.box(x, y, -7.291, 1.2, 0.031, 0.25, ink)
      for (let i = 0; i < 4; i++)
        k.box(x + (i - 1.5) * 0.274, y + 0.129, -7.247, 0.257, 0.223, 0.148, cans[(i + j) % 5])
      for (const s of [-1, 1]) k.box(x + s * 0.571, y + 0.077, -11.44, 0.063, 0.183, 8.06, cans[j])
    }
  }
  k.at(8.11, 0, -2.81, -quarter, () => counter(k, 2.53, ink, sky))
  for (let i = 0; i < 7; i++) k.box(8.14, 0.09 + i * 0.053, -0.918, 0.56, 0.126, 0.381, i % 2 ? sky : '#207383')
  k.box(8.14, 0.484, -0.918, 0.617, 0.073, 0.433, ink)
}
