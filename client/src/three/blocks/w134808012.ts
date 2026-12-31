import { region } from '../../geo/region'
import type { Kit } from '../kit'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import {
  dressing,
  eaves,
  gault,
  iron,
  light,
  panel,
  pierced,
  pipe,
  quad,
  rearWall,
  ridge,
  ridgeStack,
  sash,
  sill,
  slate,
  upperFront,
  type Hole,
} from '../regional/stationTerrace'
import { bistro, counter } from './displayJoinery'
import { stationBakes, stationCoffee } from './stationSquareShops'
import type { BuildingDetail, Elevation } from './types'

// 7 Station Road, the east end of the terrace w134808009.
// Shopfront, awning, flank and signs: Capturing Cambridge, view of 1 October
// 2026. Heights: Environment Agency 1 m lidar, 11 December 2019. The rear and
// the goods in the window are estimates.
// https://capturingcambridge.org/petersfield/station-road/7-station-road-leicester-house/
const timber = '#e6e3d9',
  navy = '#2b3140',
  gold = '#d9b75a',
  slab = '#3c4148'
const id = 'w134808012'
const site = region.buildings.find((b) => b.id === id)!
const letters = { font: 'Arial,sans-serif', border: false } as const
/** Depth of the shopfront round the corner, and its height. */
const back = 1.6,
  shop = 3.7

function cornice(k: Kit, x: number, w: number) {
  k.box(x, 3.6, 0.13, w + 0.1, 0.12, 0.3, timber)
  k.box(x, 3.7, 0.1, w + 0.06, 0.08, 0.24, 'metal:#5b5f62')
}

function awning(k: Kit, x: number, w: number) {
  const [y, z, Y, Z] = [3.02, 0.16, 2.42, 1.3],
    valance = 0.26
  const l = x - w / 2,
    r = x + w / 2
  const a: P3 = [l, Y, Z],
    b: P3 = [r, Y, Z],
    c: P3 = [r, y, z],
    d: P3 = [l, y, z]
  quad(k, a, b, c, d, slab)
  quad(k, [r, Y - 0.01, Z], [l, Y - 0.01, Z], [l, y - 0.01, z], [r, y - 0.01, z], '#2c3035')
  panel(k, l, Y - valance, r, Y, Z, slab)
  quad(k, [r, Y - valance, Z - 0.01], [l, Y - valance, Z - 0.01], [l, Y, Z - 0.01], [r, Y, Z - 0.01], '#2c3035')
  k.sign(
    x,
    Y - valance / 2,
    Z + 0.006,
    w - 0.3,
    0.17,
    'Artisan Breads, Cakes, Coffee & Sandwiches',
    slab,
    gold,
    0,
    {
      ...letters,
      height: 0.74,
    }
  )
  for (const u of [l + 0.03, r - 0.03]) k.rod(u, 2.3, 0.1, u, Y, Z - 0.03, 0.016, 'metal:#8e9294', 5)
}

/** Rounded loaves in the window, with scored crusts and paper tickets. */
function goods(k: Kit, x: number, w: number) {
  const crust = ['#b9803f', '#cd9452', '#965b2c', '#d8ac74']
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), 1.137, -0.36, 0.049, 0.816, 0.248, '#846244')
  for (const [j, y] of [0.92, 1.42].entries()) {
    k.box(x, y - 0.03, -0.31, w, 0.048, 0.41, '#8a6b48')
    for (let i = 0; i < 9 - j * 2; i++) {
      const u = x + ((i + 0.5) / (9 - j * 2) - 0.5) * (w - 0.145)
      const r = 0.106 + j * 0.031
      k.ball(u, y + 0.081, -0.316, r, 0.101, 0.165, crust[(i * 3 + j) % 4])
      for (const s of [-1, 0, 1]) {
        const z = -0.316 + s * 0.071
        k.box(u, y + 0.18 - Math.abs(s) * 0.011, z, r * 0.78, 0.009, 0.016, '#ebce94', 0, 0.4)
      }
      if (i % 3 === 1) k.box(u, y - 0.029, -0.096, 0.154, 0.062, 0.012, timber)
    }
  }
}

// Keep the residential door and its passage separate. The front table
// is visible from the small window around the corner of the awning.
// https://www.norfolkstbakery.co.uk/find-us/
function bakery(k: Kit) {
  const oak = '#b18352'
  k.box(0.6, -0.037, -3.86, 4.27, 0.074, 7.72, '#c2a589')
  k.box(0.6, 3.202, -3.86, 4.27, 0.074, 7.72, timber)
  k.box(-1.521, 1.586, -3.86, 0.054, 3.18, 7.72, '#e1d7bd')
  k.box(2.612, 1.586, -4.63, 0.089, 3.18, 6.18, '#ebdec7')
  k.box(0.6, 1.586, -7.68, 4.27, 3.18, 0.08, '#e1d7bd')
  k.at(0.51, 0, -3.146, -1.11, () => stationBakes(k, 2.06, navy))
  k.at(0.58, 0, -4.996, -Math.PI / 2, () => {
    counter(k, 1.3, timber, oak)
    k.at(-0.188, 0.94, 0, 0, () => stationCoffee(k, navy))
  })
  k.at(2.56, 0, -3.76, -Math.PI / 2, () => {
    k.box(0, 1.17, -0.022, 2.838, 2.339, 0.054, navy)
    for (const y of [0.728, 1.138, 1.548, 1.958]) {
      k.box(0, y, 0.172, 2.82, 0.044, 0.344, oak)
      for (let i = -4; i <= 4; i++)
        k.ball(i * 0.3, y + 0.142, 0.185, 0.131, 0.124, 0.143, i % 2 ? '#d3995b' : '#a06a3d')
    }
  })
  k.at(1.62, 0, -1.066, -0.23, () => bistro(k, oak, navy))
  for (const x of [-0.473, 1.496]) k.at(x, 0, -6.545, 0, () => bistro(k, oak, navy))
  for (const [x, z] of [
    [1.68, -1.05],
    [0.11, -3.55],
    [0.73, -6.48],
  ]) {
    k.cyl(x, 2.792, z, 0.012, 0.012, 0.746, navy, 6)
    k.cyl(x, 2.336, z, 0.064, 0.196, 0.172, navy, 10)
    k.cyl(x, 2.242, z, 0.188, 0.188, 0.019, 'light:#ffe4b4', 10)
  }
  k.sign(0.42, 1.876, -7.632, 2.452, 0.53, 'Norfolk St BAKERY', navy, gold, 0, letters)
}

function front(k: Kit, elevation: Elevation, base: number) {
  const { w } = elevation,
    step = threshold(k, site, elevation, -2.05)
  const window: Hole = [1.05, 0.72, 2.75, 2.2],
    door: Hole = [-2.05, step, 0.92, 2.7],
    // The shop is entered through a lobby between the door and the window.
    lobby: Hole = [-0.98, step, 0.98, 2.5]
  pierced(k, [-w / 2, w / 2], [base, shop], [window, door, lobby], timber, {
    depth: 0.5,
    z: 0.04,
    backing: false,
  })
  // House door between dark pilasters
  k.at(door[0], step, 0, 0, () => {
    k.box(0, 1.35, -0.312, 0.922, 2.7, 0.022, navy)
    k.box(0, 1.02, -0.26, 0.84, 2.04, 0.06, '#1e2124')
    for (const s of [-1, 1])
      for (const [y, h] of [
        [0.45, 0.6],
        [1.35, 0.95],
      ])
        k.box(s * 0.2, y, -0.222, 0.3, h, 0.02, '#2b2f33')
    k.box(0, 2.36, -0.26, 0.84, 0.56, 0.04, 'glass:#566065')
    k.box(0, 2.07, -0.24, 0.92, 0.07, 0.1, '#1e2124')
    k.box(0.02, 1.05, -0.2, 0.2, 0.05, 0.03, 'metal:#b99f5c')
    k.box(0, -0.05, 0.02, 0.92, 0.14, 0.5, 'stone:#a59d90')
  })
  for (const x of [-2.62, -1.5]) {
    k.box(x, (3.4 + base) / 2, 0.1, 0.22, 3.4 - base, 0.14, '#33383f')
    k.box(x, 3.25, 0.2, 0.2, 0.46, 0.28, '#33383f')
  }
  k.at(lobby[0], step, 0, 0, () => {
    k.box(0, 1.25, -0.44, 0.98, 2.5, 0.018, 'plateGlass:#a1b7be')
    k.box(0, 0.25, -0.42, 0.98, 0.5, 0.04, timber)
    for (const y of [2.055, 2.447]) k.box(0, y, -0.42, 0.98, 0.107, 0.044, timber)
    for (const s of [-1, 1]) k.box(s * 0.405, 1.25, -0.42, 0.17, 2.5, 0.04, timber)
    k.box(-0.36, 1.2, -0.36, 0.14, 2.3, 0.1, '#c49a35')
  })
  k.at(0, step, 0, 0, () => bakery(k))
  goods(k, window[0], window[2] - 0.1)
  light(k, window, 0, timber, [-0.45, 0.48], 0.74, 'plateGlass:#a1b7be')
  k.box(window[0], 0.68, 0.09, window[2] + 0.16, 0.09, 0.2, timber)
  panel(k, -0.3, 0.2, 2.4, 0.58, 0.046, '#d9d6cb')
  k.box(2.62, (3.4 + base) / 2, 0.1, 0.26, 3.4 - base, 0.14, timber)
  k.box(0.6, 3.27, 0.1, 4, 0.5, 0.14, navy)
  cornice(k, 0, w)
  const text = (x: number, size: number, name: string, h = 0.24) =>
    k.sign(x, 3.28, 0.174, size, h, name, navy, gold, 0, { ...letters, height: 0.8 })
  text(0.55, 2.1, 'Norfolk St BAKERY', 0.3)
  text(-1.05, 0.34, 'no. 7', 0.13)
  text(2.15, 0.5, 'est. 1868', 0.13)
  awning(k, 0.62, 3.3)
  upperFront(k, w, [-1.75, -0.05, 1.65], shop)
}

/** The side over the drive, a gable with a stack at its peak. */
function flank(k: Kit, { w }: Elevation, base: number) {
  const l = -w / 2,
    shopEnd = l + back
  const display: Hole = [l + 0.85, 0.75, 0.96, 2.15],
    upper: Hole = [l + 1.4, 4.75, 0.95, 1.95],
    pair: Hole[] = [0.35, 1.45].map((x) => [x, 1.05, 0.8, 1.75])
  pierced(k, [l, shopEnd], [base, shop], [display], timber, { z: 0.04, backing: false })
  light(k, display, -0.04, timber, [], 0.72, 'plateGlass:#a1b7be')
  k.box(display[0], 0.7, 0.09, 1.1, 0.08, 0.18, timber)
  k.box(l + back / 2, 3.24, 0.1, back - 0.12, 0.46, 0.14, navy)
  cornice(k, l + back / 2, back)
  for (const [y, h, name] of [
    [3.33, 0.15, 'Norfolk Street'],
    [3.16, 0.19, 'BAKERY'],
  ] as const)
    k.sign(display[0], y, 0.174, 0.95, h, name, navy, gold, 0, { ...letters, height: 0.8 })
  pierced(k, [shopEnd, w / 2], [base, shop], pair, gault)
  pierced(k, [l, w / 2], [shop, eaves], [upper], gault)
  k.tri([l, eaves, 0], [w / 2, eaves, 0], [0, ridge, 0], gault)
  sash(k, upper, 2)
  sill(k, upper)
  k.box(upper[0], 6.84, 0.02, 1.4, 0.28, 0.08, dressing)
  for (const hole of pair) {
    const [x, y, , h] = hole
    sash(k, hole, 1)
    k.box(x, y + h + 0.13, 0.02, 1, 0.26, 0.05, '#dcd8cc')
    k.box(x, y - 0.06, 0.09, 0.96, 0.12, 0.26, '#dcd8cc')
    k.box(x, y + 0.09, 0.12, 0.8, 0.16, 0.18, '#40342b')
    for (let i = 0; i < 5; i++)
      k.box(
        x + (i - 2) * 0.16,
        y + 0.22,
        0.12,
        0.15,
        0.14,
        0.15,
        ['#5d7f45', '#b8406a', '#4f7040'][i % 3],
        0.3,
        i
      )
  }
  // A door to the yard at the far end
  k.box(w / 2 - 0.9, 1.05, 0.02, 0.95, 2.1, 0.06, '#7b4b31')
  pipe(k, l + 0.16, 0.16, 3.8, eaves)
  pipe(k, l + 0.1, 0.22, base, 3.5, timber)
  // Slates end on a dark verge.
  const run = Math.hypot(w / 2, ridge - eaves),
    pitch = Math.atan2(ridge - eaves, w / 2)
  for (const s of [-1, 1])
    k.box((s * w) / 4, (eaves + ridge) / 2 + 0.03, 0.05, run, 0.12, 0.1, iron, 0, 0, -s * pitch)
}

const model: BuildingDetail = {
  id,
  name: 'Norfolk Street Bakery, 7 Station Road',
  partOf: 'w134808009',
  view: [969.5, 1000, 965.6, 989.1, 3.5],
  eaves,
  roofRise: 0,
  mass(k, building) {
    const p = building.points
    if (p.length !== 4) return false
    walls(k, building, eaves, (elevation, base, i) => {
      if (i === 0) flank(k, elevation, base)
      if (i === 1)
        rearWall(
          k,
          elevation.w,
          base,
          [-1.4, 1.4].flatMap((x): Hole[] => [
            [x, 1.1, 0.9, 1.7],
            [x, 4.75, 0.9, 1.8],
            [x, 8, 0.85, 1.4],
          ])
        )
      if (i === 3) front(k, elevation, base)
    })
    const at = (i: number, j: number, t: number, y: number): P3 => [
      p[i][0] + (p[j][0] - p[i][0]) * t,
      y,
      p[i][1] + (p[j][1] - p[i][1]) * t,
    ]
    // The front slope runs 34 cm past the wall over the cornice.
    const out = -0.34 / 9.35
    const [west, east] = [at(2, 3, 0.5, ridge), at(0, 1, 0.5, ridge)]
    sheet(k, [at(3, 2, out, eaves + 0.02), at(0, 1, out, eaves + 0.02), east, west], slate)
    sheet(k, [at(1, 0, 0, eaves + 0.06), at(2, 3, 0, eaves + 0.06), west, east], slate)
    k.rod(...west, ...east, 0.1, 'slate:#5d6063', 6)
    const [x, , z] = at(0, 1, 0.5, 0)
    k.at(x, 0, z, 1.34, () => k.at(0, 0, -0.42, Math.PI / 2, () => ridgeStack(k, 0.8, 1.7, 11.6, 14.4, 5)))
    return true
  },
}
export default model
