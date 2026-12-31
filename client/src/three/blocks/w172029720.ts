import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { on } from '../regional/groveParts'
import { chimney, deck, gutter, onSite, pipe, sash, wall, type Opening } from '../regional/hillsVillas'
import { black, foot, side } from '../regional/pantonSouthParts'
import { pantileUV, pitched, sheet, type P3 } from '../regional/placeParts'
import { pubTable } from '../regional/russellPub'
import { pumps } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// The Panton Arms. The yard front, spring 2022: https://www.thepantonarms.co.uk/
// West gable, twin stacks and fittings, Mr Ignavy, 1 September 2020:
// https://commons.wikimedia.org/wiki/File:Panton_Arms_-_geograph.org.uk_-_6689923.jpg
// Trading under new management since October 2024:
// https://camra.org.uk/pubs/panton-arms-cambridge-131230
// It was the venue of a meeting on 6 July 2026:
// https://www.cardiovascular.cam.ac.uk/events/cafe-synthetique-4
// Eaves, ridges and the width of each range: Environment Agency 1 m lidar,
// December 2019. The sizes of the yard windows are scaled from the photographs.
// The wall to Coronation Street and the rear of the east range are estimated.
const glass = 'plateGlass:#abc3c8',
  paint = 'paintedStock:#eaedef',
  slate = 'slate:#87848a',
  tile = 'pantile:#b77e68',
  board = '#163d34',
  brick = 'stock:#928479:#91867b:0.9'
const eaves = 5.35,
  ridge = 7.85,
  low = 3.35
// Plan along Coronation Street from the corner of Panton Street, then towards the yard.
const [house, east, deep, lean] = [18, 25.42, 8.93, 9.93]

const small = (x: number, y: number, w: number, h: number, across: number): Opening => ({
  ...sash(x, y, w, h, { panes: [across, 3], glass }),
  sill: black,
})
const upper = (x: number) => sash(x, 3.6, 1, 1.3, { panes: [2, 2], sill: black })

/** Trailing sprays, with the small blooms scattered around the rim. */
function flowers(k: Kit, x: number, y: number, z: number, r: number, colour: string) {
  const leaves = foliage('#4d653c')
  leafyShrub(k, [x, y - 0.5 * r, z], 2 * r, 1.32 * r, leaves, { seed: x, size: r * 0.59, cards: 44 })
  const count = Math.round(r * 72)
  for (let i = 0; i < count; i++) {
    const a = x + 2.4 * i,
      c = Math.cos(a),
      s = Math.sin(a),
      drop = (i * 0.57) % 1,
      reach = r * (0.55 + 0.38 * drop),
      dy = r * (0.38 - drop * 1.22)
    leafCard(
      k,
      (u, v) => [
        x + c * (0.4 + v * 0.72) * reach - s * u * r * 0.18,
        y + v * dy + u * r * 0.08,
        z + s * (0.4 + v * 0.72) * reach + c * u * r * 0.18,
      ],
      leaves.tints[i % leaves.tints.length]
    )
    k.box(
      x + c * reach,
      y + dy * 0.85,
      z + s * reach,
      0.043,
      0.032,
      0.043,
      i % 4 ? colour : '#e89ba5',
      a,
      x,
      0.43
    )
  }
}

function windowBox(k: Kit, x: number, width: number) {
  k.box(x, 0.71, 0.15, width, 0.23, 0.27, black)
  const n = Math.round(width / 0.37)
  for (let i = 0; i < n; i++)
    flowers(k, x + ((i + 0.5) / n - 0.5) * width, 0.86, 0.23, 0.23, i % 2 ? '#b93e53' : '#8351a5')
}

function basket(k: Kit, x: number, y: number, colour = '#c63c50') {
  k.box(x, y + 0.42, 0.02, 0.04, 0.29, 0.04, black)
  k.rod(x, y + 0.55, 0, x, y + 0.55, 0.46, 0.014, black, 4)
  k.rod(x, y + 0.3, 0, x, y + 0.55, 0.43, 0.012, black, 4)
  for (const s of [-1, 1]) k.rod(x, y + 0.55, 0.43, x + s * 0.18, y, 0.43, 0.008, black, 4)
  k.cyl(x, y - 0.08, 0.43, 0.21, 0.09, 0.18, '#513d2c', 8)
  flowers(k, x, y, 0.43, 0.4, colour)
}
/** Paired iron stays from the wall plates to the cap, visible on either side of the lamp. */
function lantern(k: Kit, x: number, y: number) {
  for (const s of [-1, 1]) {
    k.box(x + s * 0.64, y, 0.03, 0.075, 0.28, 0.06, black)
    const at = (t: number, side: number): P3 => [
      x + s * (0.64 - 0.46 * t),
      y + 0.18 * t + side * 0.065,
      0.03 + 0.44 * t,
    ]
    for (const u of [-1, 1]) k.rod(...at(0, u), ...at(1, u), 0.016, black, 4)
    for (let i = 0; i < 4; i++) {
      const u = i % 2 ? 1 : -1
      k.rod(...at(i / 4, u), ...at((i + 1) / 4, -u), 0.011, black, 4)
    }
  }
  k.cyl(x, y, 0.56, 0.28, 0.14, 0.48, 'glass:#a9b7ae', 4, 0, Math.PI / 4)
  for (const u of [-1, 1])
    for (const v of [-1, 1])
      k.rod(x + u * 0.1, y - 0.24, 0.56 + v * 0.1, x + u * 0.2, y + 0.24, 0.56 + v * 0.2, 0.017, black, 4)
  k.box(x, y - 0.24, 0.56, 0.23, 0.04, 0.23, black)
  k.cyl(x, y + 0.31, 0.56, 0.06, 0.34, 0.15, black, 4, 0, Math.PI / 4)
  k.cyl(x, y + 0.45, 0.56, 0.036, 0.065, 0.14, black, 6)
  k.ball(x, y + 0.54, 0.56, 0.054, 0.055, 0.054, black)
}

function westGable(k: Kit, base: number) {
  side(k, [0, 0], [0, deep], [base, eaves], paint, {
    openings: () => [sash(3.65, 0.77, 1.06, 1.36, { panes: [2, 2], blind: 0.43, glass, sill: black })],
  })
  on(k, [0, 0], [0, deep], (w) => {
    k.box(w / 2, base / 2 + 0.15, 0.015, w, 0.3 - base, 0.05, black)
    k.box(w / 2, 4.86, 0.035, w - 0.12, 0.075, 0.09, paint)
    k.sign(w / 2, 5.11, 0.045, 6.15, 0.46, 'PANTON ARMS', 'transparent', '#203a36', 0, {
      height: 0.92,
      tracking: 0.52,
      raised: true,
      border: false,
    })
    // The higher brewery lettering and dish are still visible in
    // https://www.geograph.org.uk/photo/7798671.
    k.sign(w / 2, 6.662, 0.076, 2.461, 0.277, 'GREENE KING', 'transparent', board, 0, { border: false })
    k.rod(7.8, 3.801, 0.032, 7.8, 4.609, 0.514, 0.029, black, 6)
    k.cyl(7.8, 4.513, 0.489, 0.32, 0.293, 0.067, 'metal:#55545a', 12, 1.06, 0.54)
    k.box(4.15, 3.18, 0.03, 7.05, 0.03, 0.05, black)
    for (const x of [1.05, 3.5, 5.35, 7.25]) basket(k, x, 2.63, x < 4 ? '#8951a1' : '#c63c50')
  })
}

/** The white front to the yard, over the tiled lean-to. */
function yardFront(k: Kit, base: number) {
  on(k, [0, deep], [house, deep], (w) => {
    const porch = 8.7
    wall(
      k,
      [
        [0, base],
        [porch, base],
        [porch, low - 0.1],
        [w, low - 0.1],
        [w, eaves],
        [0, eaves],
      ],
      paint,
      [
        small(1.75, 0.95, 1.9, 1.25, 6),
        small(4.65, 0.95, 1.7, 1.25, 6),
        // The dark, half-glazed door sits back under the pantile canopy.
        sash(7.75, 0.06, 1.12, 2.1, {
          panes: [1, 2],
          deep: 0.24,
          rim: 0.08,
          frame: black,
          lining: '#514f49',
          sill: black,
          glass,
        }),
        { ...upper(2.1), blind: 0.47, glass: 'glass:#24303a' },
        upper(6),
        { ...upper(8.4), blind: 0.4 },
        upper(11.6),
        upper(14.8),
      ]
    )
    k.box(3.3, base / 2 + 0.15, 0.015, 6.6, 0.3 - base, 0.05, black)
    k.box(2.9, 2.46, 0.038, 4.96, 0.065, 0.085, paint)
    k.box(2.1, 2.86, 0.04, 3.18, 0.47, 0.07, 'enamel:' + board)
    k.sign(2.1, 2.86, 0.08, 3.1, 0.44, 'PANTON ARMS', 'transparent', '#efece2', 0, {
      font: 'Gill Sans,Trebuchet MS,sans-serif',
      weight: 700,
      height: 0.76,
      border: false,
      tracking: 0.095,
    })
    k.box(7.75, 0.615, -0.215, 0.97, 0.98, 0.035, black)
    k.box(8.12, 1.02, -0.177, 0.04, 0.14, 0.05, 'metal:#b9b4a6')
    pipe(k, 7.2, low, eaves)
    lantern(k, 0.82, 4.08)
    basket(k, 0.29, 2.44, '#8951a1')
    basket(k, 4.18, 2.44)
    // The fixed railing meets the wall at 1.8 m, between the first two boxes.
    windowBox(k, 1.27, 0.78)
    windowBox(k, 2.32, 0.78)
    windowBox(k, 4.65, 1.65)
  })
  on(k, [8.7, lean], [20.42, lean], (w) => {
    wall(k, [0, w, base, 2.4], paint, [
      ...[1.5, 3.7, 5.9].map((x) => small(x, 0.95, 1.7, 1.15, 5)),
      { ...sash(8.6, 0.08, 1.9, 2.02, { panes: [4, 4], glass }), sill: undefined },
      small(10.7, 0.95, 1.2, 1.15, 4),
    ])
    k.box(w / 2, base / 2 + 0.12, 0.015, w, 0.25 - base, 0.05, black)
    windowBox(k, 1.5, 1.4)
  })
  side(k, [8.7, deep], [8.7, lean], [base, 2.35], paint)
  k.box(6.85, 1.2, lean - 0.1, 0.13, 2.4, 0.13, black)
  k.box(7.75, 2.36, lean - 0.08, 2, 0.14, 0.12, black)
  tiles(k, [6.6, 20.42], [lean + 0.25, 2.32], [deep, low - 0.05])
}
/** A single slope of pantiles between two depths, each with its height. */
function tiles(k: Kit, [l, r]: Vec2, [front, y]: Vec2, [back, top]: Vec2) {
  const run = Math.hypot(front - back, top - y),
    wide = (r - l) / 0.29
  const p: P3[] = [
    [l, y, front],
    [r, y, front],
    [r, top, back],
    [l, top, back],
  ]
  const uv = [pantileUV(0, 0), pantileUV(wide, 0), pantileUV(wide, run), pantileUV(0, run)]
  k.tri(p[0], p[1], p[2], tile, [uv[0], uv[1], uv[2]])
  k.tri(p[0], p[2], p[3], tile, [uv[0], uv[2], uv[3]])
  // Dark boarded underside above the entrance, closed against the west verge.
  const underside = p.map(([x, h, z]): P3 => [x, h - 0.07, z])
  sheet(k, [...underside].reverse(), black)
  sheet(k, [p[0], p[3], underside[3], underside[0]], black)
  k.box((l + r) / 2, y - 0.05, front, r - l, 0.1, 0.08, gutter)
}

/** The lead apron follows the slates below each stack. */
function stack(k: Kit, at: Vec2, size: Vec2, levels: Vec2, clay: string) {
  chimney(k, at, size, levels, brick, { pots: 2, clay })
  const [x, z] = at,
    [width, depth] = size,
    slope = (ridge - eaves) / (deep / 2),
    run = (depth + 0.16) * Math.hypot(1, slope)
  k.box(x, ridge - (z - deep / 2) * slope, z, width + 0.16, 0.13, run, 'metal:#77797a', Math.atan(slope))
  for (const s of [-1, 1]) {
    const centre = x + (s * (width - 0.1)) / 4
    k.cyl(centre, levels[1] + 0.38, z, 0.125, 0.125, 0.07, clay, 8)
    k.cyl(centre, levels[1] + 0.417, z, 0.082, 0.082, 0.01, black, 8)
  }
}

function hearth(k: Kit) {
  const w = 1.42,
    d = 0.78,
    h = 2.73,
    ivory = '#f4e8c9',
    brass = 'metal:#b49050'

  const z = 0.182
  k.box(0, h / 2, z / 2 - d * 0.25, w, h, d * 0.5 + z, 'brick:#916145')
  k.box(0, 0.044, 0.052, w, 0.088, d - 0.112, black)
  k.box(0, 0.49, z + 0.022, 1.103, 0.836, 0.055, black)
  for (const s of [-1, 1]) k.box(s * 0.595, 0.54, z + 0.019, 0.109, 0.943, 0.098, '#4f3223')
  k.box(0, 0.981, z + 0.029, 1.289, 0.148, 0.093, '#4f3223')
  k.box(0, 1.09, z, 1.435, 0.079, 0.216, '#784e34')
  k.box(0, 0.176, z + 0.067, 0.76, 0.142, 0.106, '#383235')
  for (let j = -2; j <= 2; j++)
    k.box(j * 0.119, 0.286, z + 0.062, 0.07, 0.109, 0.088, '!#d06430', 0, 0, j * 0.207)
  k.cyl(0, 1.678, z + 0.022, 0.268, 0.268, 0.065, brass, 16, Math.PI / 2)
  k.cyl(0, 1.678, z + 0.059, 0.235, 0.235, 0.014, ivory, 16, Math.PI / 2)
  k.box(0, 1.767, z + 0.068, 0.014, 0.185, 0.011, black)
  k.box(-0.054, 1.703, z + 0.069, 0.137, 0.019, 0.012, black, 0, 0, -0.399)
}

// The snug to Panton Street, hatch and rear bar follow the description in
// https://pintsandpubs.wordpress.com/2017/02/08/cambridge-pubs-panton-arms/.
// Keep the small-paned lights of the yard, west and north walls in one shell.
function bars(k: Kit) {
  const timber = '#61432f'
  // Floors meet at the lean-to and continue into the east range below the
  // glass canopy. The lower soffit follows the underside of the pantiles.
  k.box(east / 2, -0.031, deep / 2, east - 0.16, 0.062, deep - 0.16, '#947158')
  k.box(east / 2, 2.768, deep / 2, east - 0.2, 0.076, deep - 0.2, '#e5d6ba')
  k.box(14.566, -0.031, 9.331, 11.708, 0.062, 0.98, '#947158')
  k.box(14.566, 2.247, 9.31, 11.71, 0.088, 1.04, '#e5d6ba')
  k.box(14.566, 2.5, 8.797, 11.71, 0.495, 0.075, '#eee3ca')
  k.box(22.89, -0.031, 11.995, 4.93, 0.062, 6.29, '#947158')
  k.box(22.89, 2.768, 11.975, 4.93, 0.076, 6.29, '#e5d6ba')
  // The brick chimney breast is directly below the western stack.
  k.at(0.451, 0, 5.9, Math.PI / 2, () => hearth(k))
  k.at(1.47, 0, 4.035, Math.PI / 2, () => pubTable(k, true, '#41604c'))
  k.at(3.224, 0, 7.255, 0, () => pubTable(k))
  k.at(4.603, 0, 2.164, 0, () => pubTable(k))
  // Serving hatch in the partition between the snug and bar.
  const x = 6.239
  k.box(x, 0.514, 5.048, 0.163, 1.028, 5.504, timber)
  k.box(x, 2.499, 5.048, 0.163, 0.464, 5.504, '#dfc59b')
  for (const z of [3.051, 7.045]) k.box(x, 1.643, z, 0.163, 1.287, 1.51, '#dfc59b')
  k.box(x, 1.045, 5.048, 0.522, 0.077, 2.505, '#996542')
  for (const z of [4.089, 4.393, 4.697]) k.cyl(x, 1.268, z, 0.03, 0.043, 0.388, 'metal:#bf9d54', 7)
  k.at(12.38, 0, 3.671, 0, () => pumps(k, 6.83, timber, 4))
  for (const u of [9.934, 12.587, 15.327, 18.924]) {
    k.at(u, 0, 7.947, 0, () => pubTable(k))
    k.box(u, 2.592, 4.418, 0.14, 0.273, 8.579, timber)
  }
  // Garden room through the east pair of French doors.
  for (const z of [4.672, 8.187, 12.964]) k.at(24.958, 0, z, -Math.PI / 2, () => pubTable(k, true, '#41604c'))
  for (const z of [1.669, 6.557]) k.at(19.935, 0, z, 0, () => pubTable(k))
}

const model: BuildingDetail = {
  id: 'w172029720',
  name: 'The Panton Arms',
  view: [503.6, 857, 507.8, 847.4, 2.8],
  wall: paint,
  roof: slate,
  eaves,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const base = foot(k)
    onSite(k, p[7], p[6], () => {
      yardFront(k, base)
      k.at(0, 0.059, 0, 0, () => bars(k))
      // Coronation Street, from the east end
      side(k, [east, 0], [0, 0], [base, low], paint, {
        openings: () =>
          [3, 9.6, 12.8, 16.2, 21.4].map((x) => sash(x, 1, 1.05, 1.5, { panes: [2, 2], glass, sill: black })),
      })
      side(k, [house, 0], [0, 0], [low, eaves], paint, { openings: () => [2.6, 6, 9.4, 14].map(upper) })
      on(k, [east, 0], [0, 0], (w) => k.box(w / 2, base / 2 + 0.15, 0.015, w, 0.3 - base, 0.05, black))
      // The pitched roof supplies both triangular gables above the eaves.
      westGable(k, base)
      side(k, [house, deep], [house, 0], [low, eaves], paint)
      k.at(house / 2, 0, deep / 2, 0, () =>
        pitched(k, {
          w: house / 2,
          d: deep / 2,
          eaves,
          ridge,
          finish: slate,
          wall: paint,
          over: 0.18,
          verge: 0.06,
          trim: paint,
        })
      )
      // Both stacks stand down the yard slope. The 9.5 m survey return is
      // near the central stack. Estimate the west one against the gable.
      stack(k, [0.5, 5.9], [0.82, 0.73], [6.62, 9.12], '#d7b789')
      stack(k, [7.94, 6.12], [0.95, 0.66], [6.58, 9.63], '#a05b43')

      // Low ranges at the east end, the southern one tiled
      const [l, back, front] = [20.42, 6, 15.28]
      deck(
        k,
        [
          [house, 0],
          [house, lean],
          [l, lean],
          [l, back],
          [east, back],
          [east, 0],
        ],
        low,
        'matte:#5d5f60'
      )
      side(k, [east, front], [east, 0], [base, 2.95], paint)
      side(k, [east, back], [east, 0], [2.95, low], paint)
      side(k, [l, front], [east, front], [base, 2.95], paint)
      side(k, [l, lean], [l, front], [base, 2.95], paint, {
        openings: () => [
          { ...sash(1.4, 0.08, 1.7, 2.02, { panes: [4, 4], glass }), sill: undefined },
          small(3.8, 0.95, 1.7, 1.15, 5),
        ],
      })
      k.at((l + east) / 2, 0, (back + front) / 2, Math.PI / 2, () =>
        pitched(k, {
          w: (front - back) / 2,
          d: (east - l) / 2,
          eaves: 2.95,
          ridge: 4.4,
          finish: tile,
          wall: paint,
          over: 0.12,
          verge: 0.06,
          trim: black,
        })
      )
      canopy(k, l, [lean + 0.3, front - 0.2])
    })
    return true
  },
}
export default model

/** Glass roof on iron posts in front of the east range. */
function canopy(k: Kit, wallAt: number, [back, front]: Vec2) {
  const edge = wallAt - 1.9
  sheet(
    k,
    [
      [edge, 2.25, back],
      [edge, 2.25, front],
      [wallAt, 2.75, front],
      [wallAt, 2.75, back],
    ],
    'glass:#7d97ab'
  )
  for (let i = 0; i <= 5; i++) {
    const z = back + (i / 5) * (front - back)
    k.rod(edge, 2.27, z, wallAt, 2.77, z, 0.022, black, 4)
  }
  k.box(edge, 2.2, (back + front) / 2, 0.08, 0.1, front - back + 0.1, black)
  for (const z of [back + 0.1, (back + front) / 2, front - 0.1])
    k.cyl(edge, 1.1, z, 0.045, 0.045, 2.2, black, 6)
}
