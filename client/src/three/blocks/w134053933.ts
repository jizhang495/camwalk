import type { Vec2 } from '../../geo'
import { panel } from './botolphMasonry'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { flatArch, georgian, type Hole } from '../regional/downingEast'
import { bistro, counter } from './displayJoinery'
import { backBar } from './regentShopRooms'
import { coachPassage, hotelDoor, hotelSteps, hotelTub, reveal, sillBox } from './hotelEntrance'
import { bistroLetters, hotelFittings, lantern, sillGuard, wallTie } from './hotelSigns'
import {
  boxTub,
  deck,
  downpipe,
  felt,
  foot,
  framed,
  joinery,
  lead,
  light,
  onWall,
  plate,
  railing,
  slate,
  stack,
  wall as shell,
  white,
} from '../regional/howardParts'
import { sheet, type P3 } from '../regional/placeParts'
import { railings, steps, tubs } from '../regional/places/plans/hotelRow'
import type { BuildingDetail } from './types'

// Hotel du Vin & Bistro, 15 to 19 Trumpington Street. Three early 19th century houses
// in grey Gault brick, each Grade II.
// https://britishlistedbuildings.co.uk/101126044-18-and-19-trumpington-street-cambridge
// https://historicengland.org.uk/listing/the-list/list-entry/1126043
// No. 17: Smb1001, 12 March 2022, CC BY-SA 4.0,
//   https://commons.wikimedia.org/wiki/File:17_Trumpington_Street,_Cambridge.jpg
// Flags, boards, lanterns, tubs and railings: N Chadwick, 24 December 2021,
//   https://www.geograph.org.uk/photo/7185745
// Nos. 18 and 19 and Nos. 15 and 16: undated views on Wikimedia Commons.
// Party walls and heights: Environment Agency 1 m lidar.
// Estimated: every back wall, the yard buildings and the depth of the coach arch.
const grey = 'stock:#b3b3a6',
  warm = 'stock:#effaff:#afa18b:0.51',
  coachBrick = 'stock:#cad5df:#958670:0.65',
  rubbed = 'stock:#d8d8ca:#a39582:0.45',
  coping = 'stone:#8f8674',
  green = '#1c3a30',
  letters = '#cfd8d0',
  shopBlue = 'matte:#8fa3ad'
const party: Vec2 = [14.2, 26.9]

// The coach passage adds its own painted returns beyond the short reveal.
const wall = (...[k, p, q, band, finish, holes, paint]: Parameters<typeof shell>) =>
  shell(k, p, q, band, finish, holes, paint, 'matte:#6f6452')

const window = (x: number, w: number, sill: number, h: number): Hole => ({ x, w, sill, head: sill + h })
const row = (at: number[], w: number, sill: number, h: number) => at.map((x) => window(x, w, sill, h))

/** Sashes with black sills, flat brick arches and a small iron guard on each sill. */
function sashes(k: Kit, holes: Hole[], guards = true) {
  for (const o of holes) {
    georgian(k, o)
    flatArch(k, o, rubbed, 0.3)
    k.box(o.x, o.sill - 0.06, 0.04, o.w + 0.22, 0.12, 0.2, joinery)
    if (!guards) continue
    sillGuard(k, o.x, o.sill, o.w)
  }
}

/** Panelled door in a dark frame, with an optional light above it. */
function door(k: Kit, { x, w, sill, head, depth = 0.2 }: Hole, over = 0) {
  const top = head - over,
    z = -depth
  k.box(x, (sill + head) / 2, z - 0.02, w, head - sill, 0.05, joinery)
  for (const s of [-1, 1])
    for (const [from, to] of [
      [0.06, 0.28],
      [0.34, 0.62],
      [0.68, 0.94],
    ])
      k.box(
        x + s * w * 0.21,
        sill + ((from + to) / 2) * (top - sill),
        z + 0.015,
        w * 0.32,
        (to - from) * (top - sill),
        0.02,
        'matte:#292c2f'
      )
  k.box(x + w * 0.06, sill + 1.05, z + 0.05, 0.05, 0.09, 0.05, 'metal:#b9a26a')
  if (!over) return
  panel(k, x, head - over / 2, z + 0.01, w - 0.16, over - 0.12, 'glass:#4a5660')
  const [half, high] = [w / 2 - 0.08, over / 2 - 0.06]
  for (const s of [-1, 1])
    for (const t of [0, 1])
      k.rod(
        x + (t - 1) * half,
        head - over / 2 - s * high,
        z + 0.03,
        x + t * half,
        head - over / 2 + s * high,
        z + 0.03,
        0.013,
        white,
        4
      )
}

/** Black bay on two floors with a lead roof, before the first window of No. 19. */
function tallBay(k: Kit) {
  const [x, w, out] = [1.75, 2.3, 0.7]
  k.box(x, 4.62, out / 2, w, 5.1, out, joinery)
  k.box(x, 1.84, out / 2 + 0.05, w + 0.14, 0.12, out + 0.1, joinery)
  // Upper floor stands on brackets in front of the lower one.
  k.box(x, 4.96, out / 2 + 0.1, w + 0.24, 0.14, out + 0.2, joinery)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.02), 4.55, out + 0.06, 0.14, 0.7, 0.18, joinery, 0.18)
  for (const [low, high] of [
    [1.92, 4.12],
    [5.08, 6.98],
  ]) {
    const split = low + 0.67 * (high - low),
      z = out + 0.012
    for (let i = 0; i < 4; i++) {
      const u = x + (i - 1.5) * 0.53
      light(k, { x: u, w: 0.48, sill: low, head: split - 0.03, depth: -z }, { across: 1, up: 1, kind: 'fixed' })
      light(
        k,
        { x: u, w: 0.48, sill: split + 0.03, head: high, depth: -z },
        { across: 3, up: 2, kind: 'fixed' }
      )
    }
    for (const s of [-1, 1])
      k.at(x + s * (w / 2 + 0.012), 0, out / 2, (s * Math.PI) / 2, () => {
        light(
          k,
          { x: 0, w: 0.44, sill: low, head: split - 0.03, depth: 0 },
          { across: 1, up: 1, kind: 'fixed' }
        )
        light(
          k,
          { x: 0, w: 0.44, sill: split + 0.03, head: high, depth: 0 },
          { across: 2, up: 2, kind: 'fixed' }
        )
      })
  }
  k.box(x, 7.2, out / 2 + 0.14, w + 0.5, 0.12, out + 0.28, joinery)
  leadHood(k, x, w + 0.5, out + 0.28, 7.26, 0.42)
}

/** Low lead roof over a bay, hipped at both ends. */
function leadHood(k: Kit, x: number, w: number, out: number, y: number, rise: number) {
  const [l, r, d] = [x - w / 2, x + w / 2, Math.min(out, w / 3)]
  sheet(
    k,
    [
      [l, y, out],
      [r, y, out],
      [r - d, y + rise, 0],
      [l + d, y + rise, 0],
    ],
    lead
  )
  sheet(
    k,
    [
      [r, y, out],
      [r, y, 0],
      [r - d, y + rise, 0],
    ],
    lead
  )
  sheet(
    k,
    [
      [l, y, 0],
      [l, y, out],
      [l + d, y + rise, 0],
    ],
    lead
  )
}

/** Canted black bay on the ground floor of No. 18. */
function lowBay(k: Kit) {
  const [x, half, face, out] = [12.1, 1.05, 0.66, 0.62]
  const plan: Vec2[] = [
    [x - half, 0],
    [x - face, out],
    [x + face, out],
    [x + half, 0],
  ]
  plan.slice(1).forEach((q, i) => {
    const p = plan[i]
    onWall(k, p, q, (w) => {
      panel(k, w / 2, 2.72, 0, w, 2.6, joinery)
      const pane: Hole = { x: w / 2, w: w - 0.2, sill: 1.6, head: 3.78, depth: -0.012 }
      light(k, pane, {
        across: 1,
        up: i === 1 ? 2 : 1,
        kind: i === 1 ? 'sash' : 'fixed',
        frame: i === 1 ? white : joinery,
      })
    })
    // Tapered foot below the sill
    const shrink = ([u, z]: Vec2): Vec2 => [x + (u - x) * 0.72, z * 0.45]
    const [a, b] = [shrink(p), shrink(q)]
    sheet(
      k,
      [
        [a[0], 0.55, a[1]],
        [b[0], 0.55, b[1]],
        [q[0], 1.44, q[1]],
        [p[0], 1.44, p[1]],
      ],
      joinery
    )
  })
  k.box(x, 4.06, out / 2 + 0.03, 2 * half + 0.16, 0.1, out + 0.14, joinery)
  deck(k, { x: [x - half - 0.08, x + half + 0.08], z: [0, out + 0.1] }, 4.112, lead)
}

const serif = { font: 'Georgia,serif', weight: 700, border: false }

/** Nos. 18 and 19. */
function north(k: Kit) {
  const high = 9.9,
    upper = [...row([2.1, 4.4], 1, 8, 1.25), window(4.4, 1, 5, 1.85)],
    centre = [window(6.7, 1, 8, 1.25), window(6.7, 1, 5, 1.85)],
    right = [...row([9.2, 11.9], 1, 8, 1.25), ...row([9.2, 11.9], 1, 5, 1.85)]
  const main: Hole = { x: 9.2, w: 1.2, sill: 0.5, head: 3.2, depth: 0.2 },
    left: Hole = { x: 4.2, w: 1.05, sill: 0.18, head: 3.2, depth: 0.2 },
    small: Hole = { x: 0.42, w: 0.8, sill: 0.1, head: 2.25, depth: 0.12 }
  const set = 0.12
  wall(k, [0, 0], [5.5, 0], [foot, high], grey, [...upper, left], () => {
    sashes(k, upper)
    flatArch(k, left, rubbed)
    door(k, left, 0.42)
    k.box(left.x, 0.02, 0.12, 1.3, 0.3, 0.36, coping)
  })
  tallBay(k)
  const shift = (holes: Hole[], by: number) => holes.map((o) => ({ ...o, x: o.x - by }))
  wall(k, [5.5, 0], [5.5, -set], [foot, high], grey)
  wall(k, [5.5, -set], [8, -set], [foot, high], grey, [...shift(centre, 5.5), small], () => {
    sashes(k, shift(centre, 5.5))
    flatArch(k, small, rubbed, 0.24)
    door(k, small)
    k.box(0.5, 2.62, 0.05, 0.34, 0.06, 0.1, white)
  })
  wall(k, [8, -set], [8, 0], [foot, high], grey)
  wall(k, [8, 0], [party[0], 0], [foot, high], grey, [...shift(right, 8), ...shift([main], 8)], () => {
    sashes(k, shift(right, 8))
    flatArch(k, shift([main], 8)[0], rubbed)
    door(k, shift([main], 8)[0])
    k.sign(3, 1.55, 0.02, 0.5, 0.13, '18', green, letters, 0, serif)
  })
  lowBay(k)
  // Two worn steps up to the door of No. 18
  const [, [x, half, out]] = steps
  k.box(x, 0.06, out / 2, 2 * half, 0.42, out, 'stone:#a49b84')
  k.box(x, 0.3, 0.16, 2 * half - 0.1, 0.4, 0.32, 'stone:#b1a88f')
  k.box(party[0] / 2, high + 0.03, -0.09, party[0], 0.16, 0.42, coping)
}

/** No. 17, with the main door of the hotel. */
function centre(k: Kit) {
  const [from, to] = party,
    high = 10.9,
    at = (o: Hole): Hole => ({ ...o, x: o.x - from })
  const glazed = [
      ...row([16.1, 18.8, 21.9, 25.3], 1.1, 8.56, 1.45),
      ...row([16.1, 18.8, 21.9, 25.3], 1.1, 4.93, 2.36),
      ...row([15.8, 18.5, 25.5], 1.15, 1.7, 2.2),
    ].map(at),
    entry = at({ x: 22, w: 2.7, sill: 0.9, head: 4.1, depth: 0.16 }),
    cellar = [15.8, 18.5, 25.5].map((x) => at({ x, w: 1, sill: 0.02, head: 0.42, depth: 0.1 }))
  wall(k, [from, 0], [to, 0], [foot, high], warm, [...glazed, entry, ...cellar], (w) => {
    sashes(k, glazed)
    for (const o of cellar)
      light(k, o, { across: 4, up: 1, kind: 'fixed', frame: joinery, tint: 'glass:#1f2428' })
    for (const o of glazed.slice(8)) sillBox(k, o)
    hotelDoor(k, entry, warm, rubbed)
    hotelFittings(k, from)
    k.box(w / 2, high - 0.12, 0.08, w + 0.1, 0.12, 0.24, coping)
    k.box(w / 2, high, 0.03, w + 0.16, 0.14, 0.42, coping)
  })
  hotelSteps(k)
}

// The Bistro occupies the ground floor to the south of the hotel steps.
// The blue piers and framed pictures follow the venue brochure, p.9.
// https://www.hotelduvin.com/media/1hwcvi4s/cambridge-wedding-brochure-2025_v6.pdf
function diningRoom(k: Kit, x: number) {
  const blue = '#8d9e9f',
    walnut = '#603b28',
    brass = 'metal:#b19162'
  // The return to the coach passage leaves an L-shaped front room.
  k.at(x, 0.12, 0, 0, () => {
    for (const [l, r, z] of [
      [-1.24, 1.59, -2.58],
      [1.59, 11.83, -0.3],
    ]) {
      const mid = (l + r) / 2
      k.box(mid, -0.025, (z - 7.19) / 2, r - l, 0.05, 7.19 + z, '#886246')
      k.box(mid, 3.435, (z - 7.19) / 2, r - l, 0.07, 7.19 + z, '#d2caba')
    }
    k.box(5.295, 1.7, -7.15, 13.07, 3.4, 0.08, blue)
    k.box(-1.2, 1.7, -4.845, 0.08, 3.4, 4.53, blue)
    k.box(1.63, 1.7, -1.44, 0.08, 3.4, 2.28, blue)
    k.box(11.79, 1.7, -3.705, 0.08, 3.4, 6.81, blue)
    k.box(1.42, 1.7, -2.62, 0.34, 3.4, 0.08, blue)
    // Wine shelves between the piers, on axis with the two street windows.
    for (const u of [4.89, 8.48]) k.at(u, 0, -6.969, 0, () => backBar(k, 1.67, walnut))
    k.at(0.21, 0, -6.852, 0, () => backBar(k, 2.45, walnut))
    k.at(0.51, 0, -5.36, -0.087, () => counter(k, 1.63, walnut, '#392a23'))
    k.box(0.187, 0.982, -5.29, 0.37, 0.084, 0.253, '#782727')
    // Printed menus between the piers, over white linen and wine glasses.
    for (const u of [3.09, 6.652, 10.329]) {
      k.box(u, 1.7, -4.87, 0.58, 3.4, 0.58, blue)
      k.box(u, 3.23, -4.87, 0.794, 0.225, 0.794, '#cfcbc1')
      for (const y of [1.44, 2.18]) {
        k.box(u, y, -4.548, 0.445, 0.541, 0.064, joinery)
        k.box(u, y, -4.512, 0.366, 0.462, 0.01, white)
        k.box(u, y, -4.503, 0.277, 0.331, 0.012, y < 2 ? '#7a8062' : '#774536')
      }
      for (const z of [-1.52, -3.63]) {
        k.at(u, 0, z, u * 0.043, () => {
          bistro(k, white, '#803f3e')
          k.cyl(0, 0.663, 0, 0.355, 0.392, 0.168, white, 12)
          for (const s of [-1, 1]) {
            k.cyl(0.175 * s, 0.79, -0.12, 0.006, 0.008, 0.08, brass, 5)
            k.cyl(0.175 * s, 0.881, -0.12, 0.045, 0.028, 0.104, '#84332f', 8)
          }
        })
      }
      k.box(u, 2.813, -1.52, 0.016, 1.174, 0.016, brass)
      k.cyl(u, 2.113, -1.52, 0.139, 0.252, 0.226, '#7a352b', 12)
      k.cyl(u, 1.985, -1.52, 0.224, 0.224, 0.03, 'light:#fbd894', 10)
    }
  })
}

/** Nos. 15 and 16: coach arch and two shopfronts. */
function southFront(k: Kit, end: number) {
  const from = party[1],
    high = 10.2,
    at = (o: Hole): Hole => ({ ...o, x: o.x - from })
  const glazed = [...row([29.6, 34.4, 38.3], 1.1, 7.64, 1.55), ...row([29.6, 34.4, 38.3], 1.1, 4.8, 2.04)].map(
      at
    ),
    arch = at({ x: 29.6, w: 2.5, sill: 0, head: 3.52, depth: 2.6 }),
    shops = [
      { x: 33.6, w: 3.9, sill: 0.12, head: 2.75, depth: 0.32 },
      { x: 38.9, w: 4.3, sill: 0.12, head: 2.75, depth: 0.32 },
    ].map(at)
  const openings = [...glazed, { ...arch, depth: reveal }, ...shops]
  wall(k, [from, 0], [end, 0], [foot, high], coachBrick, openings, (w) => {
    sashes(k, glazed)
    coachPassage(k, arch, coachBrick, rubbed)
    diningRoom(k, arch.x)
    bistroLetters(k, arch.x - 0.11, 4.08)
    lantern(k, arch.x - 1.75, 2.45)

    shops.forEach((o, i) => {
      const [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
        z = -0.3
      // Fascia between two pilasters, each with a small gabled hood
      k.box(o.x, 3.02, 0.1, o.w + 0.1, 0.56, 0.2, joinery)
      k.box(o.x, 3.34, 0.15, o.w + 0.2, 0.1, 0.34, joinery)
      k.box(o.x, 3.02, 0.205, o.w - 0.5, 0.36, 0.02, 'matte:#2b2e30')
      for (const x of [l - 0.16, r + 0.16]) {
        k.box(x, 1.6, 0.1, 0.32, 3.4, 0.2, joinery)
        k.box(x, 0.25, 0.12, 0.4, 0.5, 0.26, joinery)
        k.box(x, 3.36, 0.18, 0.44, 0.12, 0.38, joinery)
        plate(
          k,
          [
            [x - 0.34, 3.42],
            [x + 0.34, 3.42],
            [x, 3.68],
          ],
          0.36,
          'metal:#6e7478'
        )
        for (const s of [-1, 1]) k.box(x + s * 0.18, 3.57, 0.18, 0.46, 0.04, 0.44, lead, 0, 0, -s * 0.65)
      }
      // Blue-grey folding doors on one side, windows above a planter on the other
      const doors = i ? [r - 1.95, r - 0.1] : [l + 0.1, l + 1.85],
        lights = i ? [l + 0.05, r - 2.0] : [l + 1.9, r - 0.05]
      panel(k, o.x, 2.705, z, o.w, 0.09, shopBlue)
      const [first, second] = i ? [lights, doors] : [doors, lights]
      for (const [a, b] of [
        [l, first[0]],
        [first[1], second[0]],
        [second[1], r],
      ])
        panel(k, (a + b) / 2, 1.39, z, b - a, 2.54, shopBlue)
      const leaves = (a: number, b: number, n: number, sill: number) => {
        panel(k, (a + b) / 2, (0.12 + sill) / 2, z, b - a, sill - 0.12, shopBlue)
        for (let j = 0; j <= n; j++) {
          const x = a + (j * (b - a)) / n
          k.box(x, (sill + 2.66) / 2, z, 0.05, 2.66 - sill, 0.052, shopBlue)
        }
        for (let j = 0; j < n; j++) {
          const x = a + ((j + 0.5) * (b - a)) / n
          light(
            k,
            { x, w: (b - a) / n - 0.05, sill, head: 2.66, depth: -z - 0.02 },
            { across: 3, up: 5, kind: 'fixed', frame: shopBlue, tint: 'plateGlass:#adb8b7' }
          )
          if (sill < 1) panel(k, x, 0.42, z + 0.03, (b - a) / n - 0.24, 0.4, 'matte:#7d919b')
        }
      }
      leaves(doors[0], doors[1], 3, 0.72)
      leaves(lights[0], lights[1], 2, 1.1)
      const mid = (lights[0] + lights[1]) / 2,
        wide = lights[1] - lights[0] - 0.1
      k.box(mid, 0.5, 0.02, wide, 0.72, 0.44, joinery)
      k.box(mid, 0.849, 0.02, wide + 0.044, 0.061, 0.483, '#48433c')
      for (const s of [-1, 1]) {
        k.box(mid + s * (wide / 2 - 0.061), 0.49, 0.246, 0.061, 0.657, 0.034, '#48433c')
        k.box(mid, 0.49 + s * 0.292, 0.245, wide - 0.167, 0.053, 0.033, '#48433c')
      }
      for (let j = 0; j < 5; j++)
        leafyShrub(
          k,
          [mid + ((j - 2) * wide) / 5, 0.866, 0.021],
          wide * 0.245,
          0.338 + (j % 2) * 0.091,
          foliage(j % 2 ? '#778836' : '#64782b'),
          { seed: 5 * i + j, cards: 10 }
        )
      k.box(o.x, 0.05, 0.08, o.w, 0.12, 0.4, 'stone:#a49b84')
    })
    k.box(w / 2, high - 0.3, 0.02, w, 0.08, 0.1, rubbed)
    k.box(w / 2, high + 0.03, -0.09, w, 0.14, 0.42, coping)
    k.sign(0.16, 1.66, 0.02, 0.47, 0.14, '17', green, letters, 0, serif)
    wallTie(k, 0.18, 3.83)
    wallTie(k, 0.18, 7.63)
    wallTie(k, arch.x - 1.06, 3.91)
  })
}

function behind(k: Kit, ring: Vec2[]) {
  const [a, b, c, d, e] = ring,
    deep = -11
  // Flat roofs behind the parapets
  for (const [from, to, y, high] of [
    [0, party[0], 9.35, 9.9],
    [party[0], party[1], 10.35, 10.9],
  ]) {
    deck(k, { x: [from, to], z: [deep, -0.05] }, y, felt)
    const lights = row([2.4, 6.2, 10], 1, 6.2, 1.7)
    wall(k, [to, deep], [from, deep], [4.1, high], grey, lights, () => sashes(k, lights, false))
  }
  wall(k, [0, deep], [0, 0], [foot, 9.9], grey)
  wall(k, [party[0], deep], [party[0], 0], [9.3, 10.9], warm)
  wall(k, [party[1], 0], [party[1], deep], [10, 10.9], warm)
  for (const [x, y] of [
    [0.1, 9.9],
    [party[0] - 0.12, 10.9],
    [party[1] + 0.12, 10.9],
  ])
    k.box(x, y + 0.03, deep / 2, 0.3, 0.12, -deep, coping)

  // Slates behind the parapet of Nos. 15 and 16, with two black dormers
  const [l, r, end, top] = [party[1], a[0], -22, 12.3]
  sheet(
    k,
    [
      [l, 9.9, -0.2],
      [r, 9.9, -0.2],
      [r, top, -3.2],
      [l, top, -3.2],
    ],
    slate
  )
  sheet(
    k,
    [
      [r, 9.9, end],
      [l, 9.9, end],
      [l, top, end + 2.9],
      [r, top, end + 2.9],
    ],
    slate
  )
  deck(k, { x: [l, r], z: [end + 2.9, -3.2] }, top, felt)
  for (const x of [33.2, 38.6]) {
    k.box(x, 11.3, -2.2, 1.7, 1.3, 1.9, joinery)
    light(k, { x, w: 1.35, sill: 10.8, head: 11.78, depth: 1.24 }, { across: 4, up: 2, kind: 'casement' })
  }
  for (const [p, q] of [
    [
      [r, 0],
      [r, end],
    ],
    [
      [l, end],
      [l, deep],
    ],
  ] as [Vec2, Vec2][])
    wall(k, p, q, [foot, 9.95], grey)
  for (const [x, turn] of [
    [r, 1],
    [l, -1],
  ])
    k.at(x, 0, 0, (turn * Math.PI) / 2, () => {
      const at = (z: number, y: number): Vec2 => [-turn * z, y]
      const face = [at(-0.2, 9.9), at(end, 9.9), at(end + 2.9, top), at(-3.2, top)]
      plate(k, turn > 0 ? face : face.reverse(), 0, slate)
    })
  const rows = [...row([3, 7.5, 12], 1.05, 4.6, 1.8), ...row([3, 7.5, 12], 1.05, 7.4, 1.5)]
  wall(k, [r, end], [l, end], [3.8, 9.95], grey, rows, () => sashes(k, rows, false))

  // Yard buildings to the back of the plot
  const yard = (p: Vec2, q: Vec2, high: number, at: number[] = []) =>
    wall(k, p, q, [foot, high], grey, row(at, 1, 1.2, 1.5), (w) => {
      sashes(k, row(at, 1, 1.2, 1.5), false)
      k.box(w / 2, high, -0.1, w, 0.1, 0.3, coping)
    })
  yard(d, e, 4.2, [4, 9, 14, 19, 23.5])
  yard(e, [0, deep], 4.2)
  yard(c, d, 4.2)
  yard(b, c, 4, [3.5, 8, 12])
  yard([r, end], b, 4)
  deck(k, { x: [0, party[1]], z: [e[1], deep] }, 4.1, felt)
  deck(k, { x: [party[1], r], z: [b[1], end] }, 3.9, felt)

  for (const [x, z, base, head, w, depth] of [
    [party[0], -3.4, 9.6, 12.1, 0.75, 1.7],
    [party[1], -3, 10.2, 11.9, 0.75, 1.5],
    [party[1], -8.4, 10.2, 11.9, 0.75, 1.5],
    [35.6, -3.9, 12, 13.1, 1.3, 0.7],
  ])
    stack(k, [x, z], [base, head], [w, depth], grey, { pots: 3, cap: rubbed })
}

const model: BuildingDetail = {
  id: 'w134053933',
  name: 'Hotel du Vin & Bistro',
  aliases: ['Hotel du Vin Cambridge', 'Bistro du Vin'],
  view: [268.2, 545.3, 281, 540, 3.6],
  wall: grey,
  eaves: 9.9,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    framed(k, site, 5, (ring, grade) => {
      // From the south end of the front round the back to its north end
      const order = [ring[0], ring[1], ring[2], ring[3], ring[4]]
      north(k)
      centre(k)
      southFront(k, ring[0][0])
      behind(k, order)
      for (const [x, high] of [
        [0.14, 9.8],
        [party[0] - 0.2, 9.8],
      ])
        downpipe(k, x, [0, high])
      if (k.scope !== 'district') return
      for (const line of railings) {
        const [l, r] = [line[0][0], line[line.length - 1][0]],
          mid = (l + r) / 2
        k.at(0, grade(mid, 1), 0, 0, () => {
          railing(k, line)
          // The light wells turn back to the wall beside the steps.
          sheet(
            k,
            line.map(([x, z]): P3 => [x, 0.03, z]),
            'matte:#35332f'
          )
        })
      }
      for (const u of tubs) {
        if (u === 27.85) hotelTub(k, u, 0.35, grade(u, 0.35))
        else boxTub(k, u, 0.36, grade(u, 0.36))
      }
    })
    return true
  },
}
export default model
