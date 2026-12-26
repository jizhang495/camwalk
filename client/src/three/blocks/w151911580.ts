import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import { lid } from '../regional/forumFrame'
import { inHouse, pitch, type House } from '../regional/ladyMargaretParts'
import { sheet, stack, threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from './botolphMasonry'
import { cream, frontage, upper, type Light } from './lucyCavendish'
import type { BuildingDetail } from './types'

// College House (Torrisdale). The south-west front faces the garden. Compare
// https://commons.wikimedia.org/wiki/File:College_House_and_Oldham_Hall.jpg
// and the 2024 college map. The rear roof breaks follow the 1 m EA surface.
const brick = 'brick:#f6d0af',
  red = 'brick:#e6a687',
  tile = 'slate:#b49a84',
  iron = '#393531',
  eaves = 7.65,
  ridge = 11.76,
  side = 5.98,
  bay = 3.16,
  rear = 3.58

// The segmental brick heads have a second narrow course following the crown.
function arch(k: Kit, x: number, y: number) {
  for (const [height, tint] of [
    [0.14, red],
    [0.32, '#914931'],
  ] as const) {
    const p = (t: number): P3 => [x + 1.2 * t, y + height + 0.22 * (1 - t * t), 0.069]
    for (let i = -4; i < 4; i++) beam(k, p(i / 4), p((i + 1) / 4), height === 0.14 ? 0.25 : 0.059, 0.12, tint)
  }
}

function veranda(k: Kit, base: number) {
  // Keep the uprights tight to the wall at the edge of the walkable lawn.
  const left = -5.6,
    right = 0.14
  for (let i = 0; i <= 3; i++) {
    const x = left + ((right - left) * i) / 3
    k.box(x, (2.86 + base) / 2, 0.135, 0.115, 2.86 - base, 0.143, cream)
    k.box(x, 2.49, 0.135, 0.186, 0.15, 0.177, cream)
    for (const sign of [-1, 1])
      if (i + sign >= 0 && i + sign <= 3)
        beam(k, [x, 2.33, 0.132], [x + sign * 0.58, 2.84, 0.132], 0.085, 0.1, cream)
  }
  k.box(-2.73, 2.88, 0.31, 5.87, 0.14, 0.83, cream)
  slope(
    k,
    [
      [left, 2.98, 0.86],
      [right, 2.98, 0.86],
      [right, 3.78, -0.04],
      [left, 3.78, -0.04],
    ],
    tile,
    iron
  )
  k.box(-2.73, 2.98, 0.88, 5.85, 0.093, 0.13, iron)
  // Fine valance on the outer edge
  for (const x of [left, right])
    sheet(
      k,
      [
        [x, 2.91, 0],
        [x, 2.91, 0.86],
        [x, 3.74, 0],
      ],
      iron
    )
}

function garden(k: Kit, w: number, base: number, door: Light) {
  const at = 2.94
  frontage(
    k,
    w,
    base,
    eaves,
    brick,
    [
      [-4.63, 1.32, 0.42, 2.65, 2, 'leaded'],
      door,
      [-0.82, 1.32, 0.42, 2.65, 2, 'leaded'],
      [-4.48, 1.38, 4.3, 6.46, 2, 'leaded'],
      [-0.94, 1.38, 4.3, 6.46, 2, 'leaded'],
      [at, 1.87, 0.42, 3, 3, 'arch'],
      [at, 1.87, 4.3, 6.39, 3, 'arch'],
    ],
    true
  )
  veranda(k, base)
  arch(k, at, 3)
  arch(k, at, 6.39)
  for (const x of [0.35, 5.45]) k.box(x, (base + eaves) / 2, 0.055, 0.33, eaves - base, 0.12, red)
  for (const x of [-5.57, 0.04]) k.box(x, 1.86, 0.073, 0.088, 4.35, 0.11, iron)
  // The crest has three separate slim openings under one stone lintel.
  for (const dx of [-0.73, 0, 0.73]) {
    const x = at + dx
    k.box(x, 8.62, 0.051, 0.6, 1.36, 0.105, cream)
    panel(k, x, 8.62, 0.11, 0.43, 1.22, 'glass:#293541')
  }
  k.box(at, 9.39, 0.074, 2.42, 0.22, 0.17, 'stone:#e9c88d')
  k.box(at, 7.94, 0.081, 2.3, 0.095, 0.19, 'portland:#cebea5')
  for (const s of [-1, 1]) {
    beam(k, [at + 2.65 * s, 7.67, 0.08], [at, 11.7, 0.08], 0.15, 0.19, red)
    beam(k, [at + 2.21 * s, 7.66, 0.065], [at, 11.18, 0.065], 0.075, 0.09, '#884731')
  }
  for (let j = -4; j <= 4; j++) {
    const h = 1.48 - Math.abs(j) * 0.31
    k.box(at + j * 0.21, 9.53 + h / 2, 0.046, 0.055, h, 0.07, red)
  }
}

function elevations(k: Kit, site: Feature) {
  walls(k, site, eaves, (face, base, i) => {
    const { w } = face
    const door = (x: number, width: number, n = 1): Light => {
      const sill = threshold(k, site, face, x) + 0.09
      return [x, width, sill, sill + 2.55, n, 'panelled']
    }
    const front = (top: number, ...lights: Light[]) => frontage(k, w, base, top, brick, lights, true)
    const pair = (x: number, width = 1.36): Light[] => [
      [x, width, 0.66, 2.93, 2],
      [x, width, 4.31, 6.42, 2],
    ]
    if ([3, 4, 5, 6, 11, 16, 17, 18, 22, 23].includes(i))
      k.box(0, 3.93, 0.027, w + 0.035, 0.085, 0.109, 'portland:#d3c5b3')
    switch (i) {
      case 0:
      case 2:
        return front(bay, [0, 0.39, 0.5, 2.82, 1, 'leaded'])
      case 1:
        return front(bay, [0, 2.94, 0.5, 2.82, 4, 'leaded'])
      case 5:
        return garden(k, w, base, door(-2.73, 1.43, 2))
      case 6:
        return front(eaves, ...pair(-1.66), ...pair(1.68))
      case 7:
        return front(side, door(-1.28, 1.06), [0.84, 1.56, 0.6, 2.55, 2], [0, 1.46, 3.42, 5.03, 2])
      case 8:
        front(side, [-1.53, 1.32, 0.91, 2.41, 2], [1.5, 1.32, 0.91, 2.41, 2], [0, 2.1, 3.47, 5.2, 3])
        k.box(0, 6.61, 0.152, 1.1, 0.86, 0.103, cream)
        panel(k, 0, 6.61, 0.209, 0.95, 0.71, 'glass:#364452')
        return
      case 9:
        return front(
          side,
          [-1.68, 1.27, 0.8, 2.55, 2],
          [1.7, 1.27, 0.8, 2.55, 2],
          [-1.68, 1.27, 3.48, 5.14, 2],
          [1.7, 1.27, 3.48, 5.14, 2]
        )
      case 10:
        return front(side)
      case 11:
        return front(eaves, ...pair(-1.17, 1.31), ...pair(1.21, 1.31))
      case 12:
      case 13:
        return front(rear)
      case 14:
        return front(rear, [0, 1.11, 1.04, 2.51, 2])
      case 15:
        front(rear, door(0, 1.25))
        k.box(0, 3.1, 0.34, 2.16, 0.17, 0.81, iron)
        return
      case 17:
        return front(eaves, ...pair(-1.48), ...pair(1.42))
      case 18:
        return front(eaves, [0, 1.03, 4.4, 6.23])
      case 19:
        return front(rear, [0, 1.36, 0.95, 2.63, 2])
      case 20:
        return front(rear, [-1.87, 1.79, 0.84, 2.82, 3], [1.7, 1.84, 0.84, 2.82, 3])
      case 21:
        return front(rear)
      case 22:
        return front(eaves, ...pair(-1.72), ...pair(1.55))
      default:
        return front(eaves)
    }
  })
}

const spec: House = {
  wall: '=' + brick,
  cover: '=' + tile,
  trim: iron,
  frame: cream,
  eaves,
  usual: { step: 3, w: 1.3, lights: 2, rows: [] },
  roofs: [
    { at: [4.89, 16.23, -13.14, -0.68], eaves, ridge, off: 0.58 },
    { at: [10.77, 16.23, -5.91, -0.68], eaves, ridge: 11.67, turn: true, hips: [-1, 0], over: 0.16 },
    { at: [-1.04, 4.92, -7.1, 0.02], eaves, ridge: 10.55, turn: true, hips: [0, 2.96], over: 0.18 },
    { at: [0.21, 6.14, -16.6, -4.93], eaves, ridge: 10.43, turn: true, hips: [2.82, 0], over: 0.19 },
    { at: [14.43, 20.74, -14.24, -6.98], eaves: side, ridge: 8.95, over: 0.23 },
  ],
  dormers: [
    { roof: 0, at: 2.88, side: 1, w: 2.99, h: 1.1, up: 0.52, hat: [0.91, 1.13], wall: '#3d3731' },
    { roof: 2, at: 2.65, side: -1, w: 2.04, h: 1.15, up: 0.39, wall: '#363332' },
  ],
}
function roofs(k: Kit, p: Vec2[]) {
  spec.roofs.forEach((r, i) =>
    pitch(
      k,
      r,
      spec,
      spec.dormers?.filter((d) => d.roof === i)
    )
  )
  // Step the upper walls back from the canted bay and both rear additions.
  upper(k, p[0], p[3], bay, eaves, brick, [[0, 2.13, 4.31, 6.54, 3, 'leaded']], true)
  k.box(1.97, 3.93, -0.03, 4, 0.086, 0.19, 'portland:#d3c5b3')
  slope(
    k,
    [
      [-0.24, 3.15, 0.57],
      [4.17, 3.15, 0.57],
      [3.93, 3.76, -0.19],
      [0, 3.76, -0.19],
    ],
    tile,
    iron
  )
  k.box(1.97, 3.09, 0.55, 4.46, 0.13, 0.18, cream)
  lid(k, [p[0], p[1], p[2], p[3]], bay, iron)
  lid(
    k,
    [
      p[0],
      ...p.slice(3, 8),
      [16.23, -13.15],
      p[11],
      p[12],
      [6.13, -13.12],
      ...p.slice(16, 20),
      [0.22, -6.59],
      p[22],
      p[23],
    ],
    eaves - 0.01,
    iron
  )
  lid(k, [...p.slice(7, 12), [16.23, -13.15]], side - 0.01, iron)
  lid(k, [...p.slice(19, 23), [0.22, -6.59]], rear - 0.01, iron)
  upper(k, p[19], [0.22, -6.59], rear, eaves, brick, [[0, 2.28, 5.24, 6.79, 3]], true)
  upper(k, [0.22, -6.59], p[22], rear, eaves, brick)
  upper(k, p[12], [6.13, -13.12], rear, eaves, brick, [[0, 1.31, 4.61, 6.44, 2]], true)
  upper(k, [6.13, -13.12], p[16], rear, eaves, brick)
  upper(k, [16.23, -13.15], p[11], side, eaves, brick)
  upper(k, p[7], [16.23, -13.15], side, eaves, brick)
  lid(k, [p[12], p[13], p[14], p[15], p[16], [6.13, -13.12]], rear, 'metal:#717172')
  slope(
    k,
    [
      [-2.96, 3.44, -14.05],
      [-2.96, 3.44, -6.5],
      [0.25, 5.17, -6.5],
      [0.25, 5.17, -14.05],
    ],
    tile,
    iron
  )
  k.box(-2.91, 3.42, -10.27, 0.15, 0.17, 7.56, iron)
  for (const z of [-13.88, -6.62])
    sheet(
      k,
      [
        [-2.75, rear, z],
        [0.22, rear, z],
        [0.22, 5.18, z],
      ],
      brick
    )
  for (const [x, z, y, n] of [
    [2.03, -4.64, 12.62, 3],
    [9.86, -5.98, 13.53, 4],
    [13.21, -10.18, 11.04, 2],
  ]) {
    stack(k, x, z, 8.03, y, brick, n)
    k.box(x, y - 0.46, z, 0.41 + n * 0.28, 0.108, 0.698, red)
  }
}

export default {
  id: 'w151911580',
  name: 'College House, Lucy Cavendish College',
  partOf: 'w130068004',
  view: [-506.78, -776.284, -501.774, -786.704, 4.67],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    elevations(k, site)
    inHouse(k, site, (p) => roofs(k, p))
    return true
  },
} satisfies BuildingDetail
