import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import {
  door,
  lights,
  opening,
  onFront,
  pipe,
  pitch,
  ridge,
  room,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat, type Point } from '../homeFinish'
import { corner, cornerWidth } from '../mertonCorner'
import { bins } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, boardFence, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, bin, boards, ivy, pot, shrubbery } from './plans/mertonNorth'

// The low cottages and newer buff end of the north row, between
// Hardwick and Derby Streets. Heights from the EA 1 m composite (2022).
// https://www.geograph.org.uk/photo/773671
// https://www.geograph.org.uk/photo/6504484
// https://www.geograph.org.uk/photo/6013654
const white = '#f7f5ee',
  blue = '#58849a',
  dark = '#252325'
const stock = coat('gault:#c5ae86:#aa9276:.73'),
  slate = coat('slate:#505256')
const depth = 6.84

// Frontages from the west corner. Nos. 14 and 12 retain the close pair
// of doors. The 2013 appraisal shows the blue sill and pipe, while the
// 2025 street survey describes the Ceanothus grown out as a hedge.
type Cottage = { start: number; doorX: number; pane: number; other: number; paint: string; wall: string }
const cottages: Cottage[] = [
  { start: cornerWidth, doorX: 15.76, pane: 13.322, other: 15.325, paint: '#8f3c32', wall: '#f4f2df' },
  { start: 16.41, doorX: 17.06, pane: 19.681, other: 17.622, paint: '#83b4c5', wall: '#fffef8' },
  { start: 21.69, doorX: 25.82, pane: 23.376, other: 25.58, paint: '#5b6562', wall: '#fbfbef' },
  { start: 26.68, doorX: 30.86, pane: 28.04, other: 30.48, paint: '#1e302d', wall: '#f5f4ef' },
  { start: 31.63, doorX: 36.34, pane: 33.55, other: 35.83, paint: '#3c3933', wall: '' },
]

function cottage(k: Kit, s: Site, house: Cottage, i: number, eaves: number) {
  const { start: l, doorX, pane, other, paint } = house
  const r = cottages[i + 1]?.start ?? s.width
  const y = s.grade(doorX, 0.096)
  const gate = opening(doorX - l, 0.94, y + 0.117, y + 2.358, 0.228)
  const bottom = opening(pane - l, i === 3 ? 1.241 : 1.092, y + (i === 0 ? 0.534 : 0.642), y + 2.362, 0.135)
  const upper = eaves - 0.291
  const top = opening(pane - l, 1.01, upper - 1.416, upper, 0.126)
  const small = opening(other - l, 0.903, upper - 1.416, upper, 0.126)
  const trim = i === 1 || i === 2 ? blue : white
  const finish = house.wall ? coat('painted:' + house.wall) : stock
  const bands: Bands = [
    [y + 0.144, i === 4 ? stock : coat('painted:' + (i === 1 || i === 2 ? blue : dark))],
    [9, finish],
  ]
  wall(k, s, [l, 0], [r, 0], { bands, tops: eaves, phase: l, ops: [gate, bottom, top, small] }, () => {
    door(k, gate, { paint, over: 0.366, step: '#aba494' })
    for (const [j, o] of [bottom, top, small].entries()) {
      // No. 8 has replacement casements. The middle pair still have
      // slender bars dividing the upper and lower sashes.
      if (i === 3) lights(k, o, { parts: 1, transom: o.top - 0.323, frame: '#444444' })
      else
        sash(k, o, {
          lights: i < 2 ? 2 : 1,
          glass: !i && j === 0 ? 'glass:#939089' : room(i * 3 + j),
          blind: i === 2 && j === 1 ? 0.244 : undefined,
        })
      sill(k, o, i === 3 ? '#3e3837' : trim, 0.076, 0.083, 0.067)
    }
    if (i === 0 || i === 3) pipe(k, 0.117, y, eaves - 0.14)
    if (i === 1 || i === 4) pipe(k, r - l - 0.074, y, eaves - 0.14, 0.067, i === 1 ? blue : '#3f3532')
    if (!i) {
      const x = bottom.x,
        base = bottom.low + 0.016
      k.box(x, base + 0.077, 0.063, 0.791, 0.154, 0.193, '#9c6446')
      for (let j = 0; j < 5; j++) {
        const u = x - 0.28 + j * 0.14
        leafyShrub(k, [u, base + 0.126, 0.075], 0.188, 0.223, foliage('#5c713c'), {
          seed: j,
          cards: 8,
          size: 0.09,
        })
        k.box(u, base + 0.312, 0.123, 0.061, 0.05, 0.049, j % 2 ? '#b03842' : '#f2d9bc', 0.29, j, 0.61)
      }
    }
  })
}

function roofs(k: Kit, s: Site, y: number) {
  const w = s.width,
    crest = y + 7.026,
    eaves = y + 5.205,
    half = depth / 2
  const pitchSide = { run: half, rise: crest - eaves, eaves, paint: slate }
  pitch(k, s, [cornerWidth, 0], [w, 0], { ...pitchSide, out: 0.094, trim: '#372f2b', gutter: dark })
  pitch(k, s, [w, -depth], [cornerWidth, -depth], { ...pitchSide, out: 0 })
  ridge(k, [cornerWidth, crest, -half], [w, crest, -half], '#5d5b57', 0.056)
  wall(
    k,
    s,
    [w, 0],
    [w, -depth],
    {
      tops: [
        [0, eaves],
        [half, crest],
        [depth, eaves],
      ],
      bands: [[11, stock]],
    },
    () => {
      // White enamel plate on the return parallel to Derby Street.
      const h = s.grade(w + 0.15, -0.799) + 1.044
      k.box(0.824, h, 0.018, 0.856, 0.168, 0.033, '#59534c')
      k.sign(0.824, h, 0.037, 0.823, 0.144, 'DERBY STREET', '#f2f0e6', '#262324', 0, {
        height: 0.75,
        pixelsPerMetre: 410,
      })
    }
  )
  for (const [x, h, n] of [
    [16.54, 8.02, 2],
    [21.64, 8.208, 3],
    [26.69, 8.251, 3],
  ]) {
    stack(k, {
      x,
      z: -half,
      wide: 0.564,
      long: 0.945,
      low: crest - 0.618,
      top: y + h,
      pots: n,
      brick: stock,
      clay: n === 2 ? '#a46744' : '#c7a272',
    })
  }
}

// Rear returns share a gentle fall. Follow all three steps in the mapped
// wall and carry the roof down to the end of each projection.
function gardens(k: Kit, s: Site, eaves: number) {
  const ring: Vec2[] = [
    [s.width, -depth],
    ...s.ring.slice(2, 11),
    [cornerWidth, s.ring[11][1]],
    [cornerWidth, -depth],
  ]
  const height = ([, z]: Vec2) => eaves + (z + depth) * 0.128
  for (let i = 1; i < ring.length; i++) {
    const a = ring[i - 1],
      b = ring[i]
    const wide = Math.hypot(b[0] - a[0], b[1] - a[1])
    const ops: Opening[] = []
    if (a[0] - b[0] > 2.65) {
      const n = Math.round(wide / 4)
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * wide) / n
        ops.push(opening(x, 1.019, 1.03, 2.325, 0.133))
      }
    }
    wall(
      k,
      s,
      a,
      b,
      {
        tops: [
          [0, height(a)],
          [wide, height(b)],
        ],
        bands: [[9, stock]],
        ops,
      },
      () => {
        for (const o of ops) sash(k, o, { lights: 1 })
      }
    )
  }
  const points = ring.map(([x, z]) => new Vector2(x, z))
  const vertex = (i: number): Point => [ring[i][0], height(ring[i]), ring[i][1]]
  for (const tri of ShapeUtils.triangulateShape(points, [])) slope(k, s, tri.map(vertex), slate, eaves)
}

function rosemary(k: Kit, s: Site) {
  const [x, z] = s.local(pot),
    y = s.grade(x, z)
  k.cyl(x, y + 0.241, z, 0.234, 0.143, 0.489, '#aa6847', 10)
  k.cyl(x, y + 0.459, z, 0.251, 0.244, 0.094, '#b7794e', 10)
  k.cyl(x, y + 0.506, z, 0.213, 0.213, 0.01, '#4f3929', 10)
  leafyShrub(k, [x, y + 0.505, z], 0.516, 0.825, foliage('#879063'), { seed: 2.4, size: 0.146, cards: 103 })
}

// The rails face the garden. On the public side the narrow boards and
// gravel stop are visible between patches of ivy and low trailing shoots.
function boundary(k: Kit) {
  boardFence(k, boards.slice().reverse(), 1.61, '#493d34')
  const stains = ['#6c5948', '#615142', '#635546', '#635044', '#584938']
  along(k, boards, 0.139, (w, i) => {
    k.box(0, 0.853, 0.033, w - 0.011, 1.52 - 0.009 * (i % 3), 0.034, 'matte:' + stains[i % stains.length])
  })
  thicket(k, ivy, 0.405, 1.76, { rough: 0.053, sprays: 24, size: 0.235 })
  for (const [from, to, h] of [
    [72.2, 75.7, 2.23],
    [76.7, 80.9, 2.42],
    [85.6, 87.1, 2.01],
    [89.8, 95.6, 2.46],
    [96.7, 99.58, 2.25],
  ]) {
    thicket(k, [at(from, -7.384), at(to, -7.384)], 1.091, h, { rough: 0.16, sprays: 14, size: 0.36 })
  }
}

export default {
  homes: {
    w174759668(k, site) {
      onFront(k, site, 0, (s) => {
        const y = s.grade(24, 0.07)
        corner(k, s)
        for (const [i, house] of cottages.entries()) cottage(k, s, house, i, y + 5.205)
        roofs(k, s, y)
        gardens(k, s, y + 5.205)
        rosemary(k, s)
      })
    },
  },
  *paint(k) {
    boundary(k)
    bins(k, bin)
    yield
    thicket(k, shrubbery, 0.374, 1.325, {
      core: ['#334d32', '#3e5832', '#405932'],
      tints: ['#9eb38b', '#769765', '#879d75'],
      rough: 0.067,
      sprays: 47,
      size: 0.181,
    })
    for (const [s, r, h] of [
      [71.4, -7.98, 1.98],
      [74.63, -8.33, 2.13],
      [77.88, -9.296, 3.051],
      [80.62, -7.96, 1.86],
      [90.165, -8.35, 2.341],
      [94.36, -8.19, 3.17],
      [97.26, -8.21, 2.51],
    ]) {
      shrub(k, ...at(s, r), h, '#435e32')
    }
  },
} satisfies Place
