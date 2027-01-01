import type { Feature, Vec2 } from '../../geo'
import { at, mix, opening as light } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { opening } from './accordiaParts'
import { downpipe, pierced, type Opening } from './ironworksParts'
import { flat, joinery, segment } from './maltingHouse'
import { voussoirs } from './millCornerHouses'
import { curtained, iron, white } from './newnhamHouseParts'
import { pave, sheet, stack, threshold, walls } from './placeParts'
import { apron } from './romseyShopParts'
import { sash } from './shaftesburyVillas'

// Clare Court, Newnham Road. From the blue shop to the bare brick.
// N Chadwick, 17 February 2017. John Sutton, 7 March 2021.
// https://www.geograph.org.uk/photo/5396670
// https://www.geograph.org.uk/photo/6771861
// Historic England 1331868. The 2005 plans specify fixed
// street doors with the original windows retained for college rooms.
const whitewash = 'paintedStock:#ece9e2',
  buff = 'mixedStock:#ceba95:#b6a487:0.3'
const tiles = 'plainClay:#6a594b',
  cap = 'metal:#757574'
const eaves = 5.85
const sides = [-1, 1]

// A net curtain hangs just behind the glass. These are the dining and
// common rooms of a private college, without a public retail display.
function closedPane(k: Kit, w: number, h: number) {
  panel(k, 0, h / 2, 0.002, w, h, '#565250')
  const n = Math.ceil(w / 0.117)
  for (let i = 0; i < n; i++) {
    const u = w * ((i + 0.5) / n - 0.5)
    panel(k, u, h / 2 - 0.022, 0.065, w / n, h - 0.059, i % 2 ? '#888f97' : '#9da3a7')
  }
  panel(k, 0, h / 2, 0.098, w, h, 'plateGlass:#afbbc6')
  const bays = Math.max(1, Math.round(w / 1.37))
  for (let i = 0; i <= bays; i++) k.box(w * (i / bays - 0.5), h / 2, 0.124, 0.063, h, 0.063, white)
  for (const side of sides) k.box(0, h / 2 + side * (h / 2 - 0.038), 0.119, w, 0.076, 0.086, white)
}

// Each fascia has a different projection and the original paint
// survives. No signs on the former shops.
function oldShop(k: Kit, cuts: Opening[], x: number, span: number, head: number, trim: string, body: string) {
  k.box(x, head + 0.149, 0.071, span, 0.302, 0.157, trim)
  k.box(x, head + 0.325, 0.091, span + 0.106, 0.054, 0.224, cap)
  k.box(x, head - 0.023, 0.057, span + 0.03, 0.051, 0.194, body)
  for (const s of sides) {
    const u = x + s * (span / 2 - 0.081)
    k.box(u, head / 2, 0.022, 0.166, head, 0.159, body)
    k.box(u, head - 0.159, 0.061, 0.218, 0.218, 0.213, body)
    k.box(u, head + 0.119, 0.09, 0.139, 0.343, 0.21, trim)
  }
  cuts.push(opening(x, 0.546, span - 0.369, head - 0.586, closedPane, 0.211, body))
  k.box(x, 0.489, 0.048, span - 0.275, 0.106, 0.181, body)
}

function facade(k: Kit, span: number, base: number, foot: (u: number) => number) {
  const painted: Opening[] = [],
    bare: Opening[] = []
  const upper = [1.91, 6.24, 9.788, 14.309, 16.951, 20.985]
  for (const [i, x] of upper.entries()) {
    const finish = i < 3 ? whitewash : buff
    const w = i === 0 ? 1.119 : 1.028
    const o = light(x, w, 3.687, 5.31, 0.149)
    if (i < 3) voussoirs(k, o, 0.082, 'paintedStock:#d4d0c7')
    else segment(k, o, finish)
    k.box(x, 3.626, 0.04, w + 0.213, 0.112, 0.213, i < 2 ? '#73736b' : 'stone:#d7d1c2')
    const cuts = i < 3 ? painted : bare
    cuts.push(
      opening(
        x,
        o.sill,
        w,
        o.head - o.sill,
        (k, w, h) => {
          const c = i === 0 ? 0.22 : i === 1 ? 0.03 : i === 2 ? 0.94 : 0.69
          curtained(k, light(0, w, 0, h, 0), i === 1 ? 3 : 2, i === 1 ? 4 : 2, c, 0.069)
        },
        o.depth,
        finish
      )
    )
  }
  // Separate window to each side of a recessed glazed door.
  oldShop(k, painted, 1.014, 1.394, 2.797, '#294060', white)
  oldShop(k, painted, 4.037, 2.559, 2.797, '#294060', white)
  painted.push(
    opening(2.223, foot(2.223), 1.008, 2.754 - foot(2.223), closedPane, 0.457, 'paintedStock:#d3d3cb')
  )
  k.box(2.223, 2.943, 0.069, 1.117, 0.309, 0.161, '#294060')
  k.box(2.223, 3.124, 0.091, 1.201, 0.051, 0.224, cap)
  oldShop(k, painted, 9.073, 3.161, 2.757, '#9eaaa6', '#d3d8cb')
  oldShop(k, bare, 16.895, 2.739, 2.826, '#566557', '#dddcd3')
  oldShop(k, bare, 20.994, 2.397, 2.744, '#4c5961', '#e5dfd1')
  bare.push(sash(k, 14.25, 0.661, 1.102, 1.869, false, 1, '#d1cdc2'))
  for (const [x, paint] of [
    [6.24, '#bbb9ad'],
    [12.57, '#d4bba5'],
    [19.031, '#d1d0be'],
    [23.396, '#b1afa7'],
  ] as const) {
    const cuts = x < 11 ? painted : bare
    const y = foot(x) + 0.029
    cuts.push(
      opening(
        x,
        y,
        1.094,
        2.462 - y,
        (k, w, h) => {
          k.box(0, h / 2, 0.024, w, h, 0.052, paint)
          for (const s of sides) k.box(s * 0.496, h / 2, 0.066, 0.095, h, 0.078, white)
          panel(k, 0, h - 0.218, 0.058, 0.881, 0.268, 'glass:#77776c')
          k.box(0, h - 0.391, 0.067, 0.871, 0.074, 0.077, white)
          k.box(0.316, 1.153, 0.092, 0.066, 0.154, 0.041, iron)
        },
        0.278,
        '#d6d3ca'
      )
    )
    k.box(x, 2.543, 0.027, 1.242, 0.161, 0.14, '#d5d3c7')
  }
  for (const x of [0.064, 5.503, 24.38]) downpipe(k, x, foot(x), 5.768, iron)
  for (const [u, v, tint, cuts] of [
    [0, 11.584, whitewash, painted],
    [11.584, span, buff, bare],
  ] as const) {
    pierced(k, [u, v], [base, eaves], tint, cuts, [[base, 0.167, iron]])
  }
}

function atticLight(k: Kit, x: number, width: number) {
  const low = 6.556,
    high = 7.884
  k.at(x, 0, -0.259, 0, () => {
    k.box(0, (low + high) / 2, -0.458, width + 0.163, high - low + 0.123, 0.941, white)
    k.box(0, high + 0.098, -0.49, width + 0.26, 0.076, 1.213, cap)
    joinery(k, light(0, width, low, high, -0.024), { cols: 2, rows: 2, frame: 0.059, posts: 1 })
    k.box(0, low - 0.04, 0.063, width + 0.21, 0.076, 0.157, white)
  })
}

export function clareMansard(k: Kit, b: Feature) {
  const [a, z, c, d] = b.points
  // Main roof, short link and lower parallel range. EA 2022 measured
  // ridges near 8.8 and 6.6 m. The link and rear lights are estimates
  // informed by the two-storey extension in 05/1073/FUL §2.1.
  const profile: Vec2[] = [
    [0, eaves],
    [0.093, 8.079],
    [0.224, 8.778],
    [0.397, 8.041],
    [0.552, 7.957],
    [0.552, 5.282],
    [0.782, 6.685],
    [0.938, 5.453],
    [1, 3.107],
  ]
  const points = profile.map(([t, h]) => [at(mix(a, d, t), h), at(mix(z, c, t), h)])
  for (let i = 0; i + 1 < points.length; i++) {
    const [l, r] = points[i],
      [ll, rr] = points[i + 1]
    sheet(k, [l, r, rr, ll], i === 3 ? 'metal:#7f8284' : i === 4 ? 'glass:#72787b' : tiles)
    if (i !== 4)
      for (const j of [0, 1]) {
        const p = points[i][j],
          q = points[i + 1][j]
        flat(k, [[p[0], 2.953, p[2]], [q[0], 2.953, q[2]], q, p], j || i >= 5 ? buff : whitewash, [
          (2 * j - 1) * (z[0] - a[0]),
          0,
          (2 * j - 1) * (z[1] - a[1]),
        ])
      }
  }
  for (const i of [2, 6]) k.rod(...points[i][0], ...points[i][1], 0.059, tiles, 7)
  walls(k, b, eaves, (face, base, i) => {
    const { w } = face
    if (!i) {
      apron(k, [-w / 2, w / 2], 0.987)
      k.at(-w / 2, 0, 0, 0, () => {
        // Flags between the side of the old shop and the inset white link.
        if (k.scope !== 'building')
          pave(
            k,
            [
              [0, -1.346],
              [-0.801, -1.346],
              [-0.777, -0.217],
              [-1.164, 0.076],
              [0, 0.076],
            ],
            -0.034,
            'flags:#c9c5bb'
          )
        facade(k, w, base, (u) => threshold(k, b, face, u - w / 2))
        k.box(w / 2, 5.832, 0.063, w, 0.097, 0.143, iron)
        for (const x of [1.133, 3.249, 9.476, 14.185, 16.924, 21.227]) atticLight(k, x, x < 4 ? 1.016 : 0.943)
        for (const [u, top, n] of [
          [0.377, 10.147, 1],
          [12.119, 10.082, 2],
          [16.041, 10.361, 3],
        ])
          stack(k, u, -3.175, 8.339, top, buff, n)
        // Paired pots in line with the gable, visible immediately above No. 32.
        k.at(w - 0.324, 0, -3.169, Math.PI / 2, () => stack(k, 0, 0, 8.251, 10.48, buff, 2))
      })
    } else if (i === 2) {
      const cuts: Opening[] = []
      for (let j = 0; j < 6; j++) cuts.push(sash(k, w * ((j + 0.5) / 6 - 0.5), 0.808, 1.423, 1.571, false, 2))
      pierced(k, [-w / 2, w / 2], [base, 3.107], buff, cuts)
    } else {
      panel(k, 0, (base + 2.953) / 2, 0, w, 2.953 - base, i === 3 ? whitewash : buff)
      if (i === 3) k.box(w / 2 - 0.499, 1.697, 0.031, 0.37, 0.272, 0.065, iron)
    }
  })
}
