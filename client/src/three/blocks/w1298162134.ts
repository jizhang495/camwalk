import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { downpipe, side, stepAt } from '../regional/annsCourt'
import { coat, type Point } from '../regional/homeFinish'
import { bar, fill, light, pierced, quad, type Light } from '../regional/selwynStone'
import { cover, strip } from '../regional/wallFrame'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// Original CUFC turnstile, photographed from Grange Road on 25 August 2025.
// The less overgrown view of 21 February 2009 shows the shoulders of the
// parapet clearly. The old noticeboard between the doors has since gone.
const brick = 'brick:#c7b1a1',
  dark = 'brick:#9d8776',
  gutter = 'metal:#403b37'
const eaves = 2.15,
  ridge = 3.87
const tile = coat('plain:#684c40')

function gates(k: Kit, o: Light, front: boolean) {
  const { x, w, sill, depth } = o
  fill(k, o, -depth, '#211e1c')
  const width = w / 8,
    h = 2.06 - sill
  for (let i = 0; i < 8; i++) {
    const plank = ['#685547', '#6e5b4e', '#645143'][(i + (x > 0 ? 1 : 0)) % 3]
    k.box(x + (i - 3.5) * width, sill + h / 2, -depth + 0.019, width - 0.009, h, 0.038, plank)
  }
  if (!front) {
    for (const y of [0.29, 1.74]) k.box(x, y, -depth + 0.067, w - 0.045, 0.135, 0.074, '#503e33')
    return
  }
  // Two concentric rings of small red headers over each shallow arch.
  for (let j = 0; j < 2; j++) {
    const n = 11 + 2 * j
    for (let i = 0; i < n; i++) {
      const t = (2 * i + 1) / n - 1
      const reach = w / 2 + 0.027 + 0.04 * j
      const y = o.spring + 0.061 + j * 0.113 + o.rise * (1 - t * t)
      k.box(
        x + t * reach,
        y,
        0.01,
        (2 * reach) / n - 0.007,
        0.105,
        0.035,
        i % 3 === 0 ? '#895741' : '#905f48',
        0,
        0,
        -t * 0.24
      )
    }
  }
}

function front(k: Kit, w: number, base: number, doors: Light[]) {
  // The curved top dies into a step on each side and then a sloping shoulder.
  const left: Vec2[] = [
    [-w / 2, 3.02],
    [-1.68, 3.02],
    [-0.99, 3.48],
    [-0.989, 3.69],
  ]
  const outline: Vec2[] = [...left]
  for (let i = 0; i <= 16; i++) {
    const t = (Math.PI * i) / 16
    outline.push([-0.805 * Math.cos(t), 3.69 + 0.805 * Math.sin(t)])
  }
  for (const [x, y] of left.reverse()) outline.push([-x, y])
  const recess = light(0, 0.69, 2.95, 3.385, 0, 0.104, dark)
  pierced(k, -w / 2, w / 2, base, outline, brick, [...doors, recess])
  pierced(k, -w / 2, w / 2, eaves, outline, 'brick:#ad9887', [], -0.21)
  for (const s of [-1, 1]) {
    const x = (s * w) / 2,
      from = s === 1 ? 0 : -0.21,
      to = -0.21 - from
    quad(k, [x, eaves, from], [x, eaves, to], [x, 3.02, to], [x, 3.02, from], dark, [
      [0, eaves],
      [0.21, eaves],
      [0.21, 3.02],
      [0, 3.02],
    ])
  }
  bar(k, outline, 0.06, 0.116, 0.27, '#564539')
  // Ball finial and corbel at the crown, and the inset stone tablet.
  k.box(0, 4.454, -0.102, 0.263, 0.378, 0.389, dark)
  k.box(0, 4.324, 0.086, 0.29, 0.075, 0.085, '#665042')
  k.box(0, 4.668, -0.106, 0.245, 0.095, 0.275, 'stone:#b69778')
  k.ball(0, 4.815, -0.1, 0.118, 0.119, 0.118, 'stone:#ca9d6c')
  fill(k, recess, -recess.depth, '#38291e')
  k.box(0, 3.161, -0.081, 0.592, 0.354, 0.065, 'stone:#d7b88a')
  k.sign(0, 3.161, -0.044, 0.567, 0.31, 'C.U.F.C.', '#d6b686', '#71513a', 0, {
    height: 0.59,
    weight: 500,
    border: false,
  })
  wallIvy(
    k,
    134,
    [
      [1.82, 0.35],
      [1.66, 1.75],
      [1.52, 2.62],
      [0.91, 3.07],
      [0.69, 3.87],
      [0.25, 4.37],
      [0.7, 4.15],
      [1.2, 3.42],
      [1.84, 3.04],
      [1.9, 0.33],
    ],
    '#547439',
    { size: 0.34, each: 5 }
  )
}

export default {
  id: 'w1298162134',
  name: 'Grange Road former CUFC turnstile',
  view: [-815.091, 109.941, -822.01, 109.395, 2.1],
  wall: brick,
  eaves,
  roofRise: ridge - eaves,
  mass(k, building) {
    const level = foundationLevel(building),
      p = building.points
    p.forEach((a, i) => {
      const b = p[(i + 1) % 4]
      side(k, a, b, level, (w, base) => {
        if (i === 1 || i === 3) {
          pierced(k, -w / 2, w / 2, base, eaves, i === 1 ? 'brick:#ba9c85' : 'brick:#baa190')
          k.box(0, eaves - 0.038, 0.054, w + 0.04, 0.126, 0.145, '#49372e')
          k.box(0, eaves - 0.052, 0.14, w, 0.096, 0.109, gutter)
          downpipe(k, (w / 2 - 0.25) * (i === 1 ? 1 : -1), eaves - 0.053, base)
          return
        }
        const doors = [-0.79, 0.79].map((x) =>
          light(x, 0.997, stepAt(k, a, b, x, level), 2.225, 0.07, 0.212, dark)
        )
        for (const o of doors) gates(k, o, i === 0)
        if (i === 0) front(k, w, base, doors)
        else {
          pierced(
            k,
            -w / 2,
            w / 2,
            base,
            [
              [-w / 2, eaves],
              [0, ridge],
              [w / 2, eaves],
            ],
            brick,
            doors
          )
          for (const s of [-1, 1]) strip(k, [(s * w) / 2, eaves, 0], [0, ridge, 0], 0.127, 0.144, '#654337')
        }
      })
    })
    const [a, b, c, d] = p.map(([x, z]): Point => [x, eaves, z])
    const east: Point = [(a[0] + b[0]) / 2, ridge, (a[2] + b[2]) / 2]
    const west: Point = [(c[0] + d[0]) / 2, ridge, (c[2] + d[2]) / 2]
    cover(k, [b, c, west, east], tile)
    cover(k, [d, a, east, west], tile)
    strip(k, east, west, 0.116, 0.159, 'slate:#ab8272')
    return true
  },
} satisfies BuildingDetail
