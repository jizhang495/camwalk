import type { Kit } from '../kit'
import { lights, onPlan, slab } from '../regional/boathouseParts'
import { buff, east, folding, gallery, iron, returns, sill, slip, west } from '../regional/corpusBoatSheds'
import { on } from '../regional/defrevilleParts'
import { face, flat, panel, sheet, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// The Corpus group across the Cam, N Chadwick, 28 October 2018
// https://www.geograph.org.uk/photo/6450196 and 17 February 2019
// https://www.geograph.org.uk/photo/6566922. Three central openings,
// with a folded door in each of the low sheds behind the spiral stairs.
const white = 'enamel:#faf4e8'
const timber = 'weatheredOak:#342522'
const bays = [west, 9.94, 13.47, 15.23, 18.9, 20.7, 24.44, east]

// Small fields of colour on the four piers. The first plate is square.
// Keep the diagonal, quarters and chevron without guessing the fine charges.
function shield(k: Kit, i: number) {
  const red = '#bd3434',
    bone = '#eeeae0',
    green = '#155446',
    blue = '#1e315b'
  if (i === 0) {
    k.box(0, 0, -0.014, 0.558, 0.562, 0.032, bone)
    for (const s of [-1, 1]) {
      k.box(0.13 * s, -0.13 * s, 0.005, 0.26, 0.26, 0.014, green)
      for (const d of [-1, 1])
        k.cyl(0.128 * s, 0.128 * s * d, 0.013, 0.075, 0.075, 0.024, d < 0 ? bone : red, 6, Math.PI / 2)
    }
    return
  }
  const a = i === 2 ? red : bone
  const b = i === 1 ? '#deb126' : i === 2 ? blue : bone
  for (const s of [-1, 1]) {
    const x = s * 0.274
    const tint = s < 0 ? a : b
    sheet(k, Math.min(x, 0), Math.max(x, 0), 0, 0.29, 0, tint)
    const lower = i === 2 ? (s < 0 ? b : a) : tint
    k.tri([0, -0.36, 0], [Math.max(x, 0), 0, 0], [Math.min(x, 0), 0, 0], lower)
    // Each shield curves out below the quarters before tapering to a point.
    const side: Point = [s * 0.215, -0.173, 0]
    const corner: Point = [x, 0, 0]
    k.tri([0, -0.36, 0], s > 0 ? side : corner, s > 0 ? corner : side, lower)
    if (i === 2) {
      for (const y of [0.151, -0.109]) {
        const u = s * (y > 0 ? 0.14 : 0.108)
        k.tri([u, y - 0.084, 0.008], [u + 0.068, y + 0.052, 0.008], [u - 0.068, y + 0.052, 0.008], bone)
        sheet(k, u - 0.068, u + 0.068, y + 0.058, y + 0.087, 0.008, '#d6b658')
      }
    }
    if (i === 3) {
      sheet(k, s * 0.143 - 0.093, s * 0.143 + 0.093, 0.103, 0.256, 0.008, '#b59e86')
      const chevron: Point[] = [
        [0, 0.013, 0.012],
        [s * 0.22, -0.15, 0.012],
        [s * 0.25, -0.046, 0.012],
        [0, 0.137, 0.012],
      ]
      const [p, q, r, t] = s > 0 ? chevron : chevron.reverse()
      k.tri(p, q, r, red)
      k.tri(p, r, t, red)
    }
  }
  if (i === 1) {
    k.box(-0.116, 0.009, 0.01, 0.095, 0.591, 0.017, '#231e21', 0, 0, 0.42)
    k.box(0.114, 0.105, 0.01, 0.055, 0.227, 0.017, '#231e21')
    sheet(k, 0.033, 0.195, -0.023, 0.036, 0.021, '#231e21')
  }
}

function stores(k: Kit) {
  for (let i = 1; i < bays.length; i++) {
    const a = bays[i - 1],
      b = bays[i]
    const x = (a + b) / 2
    if (i % 2) {
      // Damp at the slip and softer shade under the timber beam. Keep
      // the brick courses and joints continuous through both transitions.
      const light = [0.96, 1, 1.04, 0.88][(i - 1) / 2]
      panel(k, a, b, -0.22, 0.47, -0.12, buff, 0, 0.48, light)
      panel(k, a, b, 0.47, 2.31, -0.12, buff, 0, light)
      panel(k, a, b, 2.31, 3.08, -0.12, buff, 0, light, 0.64)
      k.at(x, 2.62, i === 1 ? -0.09 : -0.11, 0, () => shield(k, (i - 1) / 2))
      sill(k, a, b, 0.12)
    } else {
      folding(k, a, b, 0.12, 2.34)
      sill(k, a, b, 0.4)
      k.box(x, 2.71, -0.218, b - a, 0.74, 0.274, '#382623')
      k.box(x, 2.357, -0.072, b - a, 0.054, 0.047, iron)
    }
    k.box(x, 3.4, -0.214, b - a, 0.64, 0.214, '#392620')
    k.box(a, 3.396, -0.083, 0.053, 0.662, 0.051, iron)
  }
  // Small twin lamps below the beam and short drains at the pier feet.
  for (const x of [13.66, 20.27]) {
    k.box(x, 2.943, -0.101, 0.11, 0.15, 0.115, iron)
    for (const s of [-1, 1]) {
      k.box(x + 0.074 * s, 2.923, -0.047, 0.123, 0.105, 0.091, iron, -0.3, 0.4 * s)
      k.box(x + 0.084 * s, 2.906, -0.006, 0.093, 0.073, 0.011, '#d5cdb8', -0.3, 0.4 * s)
    }
    k.cyl(x, 0.134, -0.068, 0.05, 0.05, 0.11, iron, 7, Math.PI / 2)
  }
}

function clubhouse(k: Kit) {
  // The window wall is behind the gallery. Paired doors with overlights
  // occupy the two ends. The dark centre pair has a broader white stile.
  slab(k, [west, east], [0.04, 2.65], gallery, 0.16, iron)
  on(k, [west, 2.65], [west, 1.83], (w) => sheet(k, 0, w, gallery, 6.76, 0, white))
  on(k, [east, 1.83], [east, 2.65], (w) => sheet(k, 0, w, gallery, 6.76, 0, white))
  k.at(0, 0, -1.83, 0, () => {
    const head = 6.47,
      cill = 4.91
    sheet(k, west, east, head, 6.76, 0, white)
    for (const [l, r] of [
      [8.61, 10.23],
      [24.65, 26.26],
    ]) {
      lights(k, (l + r) / 2, gallery, 6, r - l, [2, 1], white, {
        z: 0,
        bar: 0.129,
        edge: 0.11,
        glass: l < 10 ? 'glass:#555855' : 'glass:#41454a',
      })
      lights(k, (l + r) / 2, 6, head, r - l, [1, 1], white, { z: 0, edge: 0.085, glass: 'glass:#858682' })
      for (const x of [l + 0.16, r - 0.16]) k.box(x, 4.94, 0.073, 0.037, 0.256, 0.043, iron)
    }
    for (const [a, b] of [
      [west, 8.61],
      [26.26, east],
    ])
      sheet(k, a, b, gallery, head, 0, white)
    sheet(k, 10.23, 24.65, gallery, cill, 0, white)
    const divisions = [
      10.23, 11.14, 11.98, 13.68, 15.31, 15.53, 16.27, 17.1, 17.37, 18.27, 19.2, 19.38, 20.74, 22.68, 23.6,
      24.65,
    ]
    // Both river views have a dark centre and much lighter reflections
    // on the broad eastern panes. Let the sky brighten the top of each light.
    const glass = [
      '#70716b',
      '#878e92',
      '#656864',
      '#555a5a',
      '',
      '#727e83',
      '#292d32',
      '',
      '#0c0c10',
      '#0f0e11',
      '',
      '#737574',
      '#92999b',
      '#585d5e',
      '#555a5b',
    ]
    for (let i = 0; i < glass.length; i++) {
      const x = divisions[i]
      if (glass[i]) panel(k, x, divisions[i + 1], cill, head, 0, flat('glass:' + glass[i]), 0, 0.73, 1.48)
      else sheet(k, x, divisions[i + 1], cill, head, 0, white)
      if (i > 0) k.box(x, (cill + head) / 2, 0.025, 0.054, head - cill, 0.067, white)
    }
    for (const y of [cill, head]) k.box(17.44, y, 0.021, 14.42, 0.088, 0.108, white)
    for (const x of [11.1, 14.5]) k.box(x, 5.78, 0.037, 1.65, 0.035, 0.041, '#37393b')
  })
  // A thin dark drip at the edge of the pale soffit.
  slab(k, [west - 0.07, east + 0.07], [0.167, 7.95], 6.9, 0.14, '#c9c7c2')
  slab(k, [west - 0.12, east + 0.12], [0.004, 0.167], 6.922, 0.124, iron)
  for (const x of [9.39, 25.36]) {
    k.cyl(x, 6.716, -0.73, 0.142, 0.122, 0.091, iron, 8)
    k.cyl(x, 6.657, -0.73, 0.088, 0.081, 0.039, '#ebe2ca', 8)
  }
}

function balcony(k: Kit) {
  const posts = [8.13, 13.45, 20.67, 26.33]
  const spans = [6.31, ...posts, 28.34]
  for (let i = 1; i < spans.length; i++) {
    const l = spans[i - 1] + 0.091,
      r = spans[i] - 0.091
    const n = Math.ceil((r - l) / 1.88)
    for (let j = 0; j <= n; j++) k.box(l + ((r - l) * j) / n, gallery + 0.478, -0.16, 0.041, 0.962, 0.049, iron)
    for (const h of [4.15, 4.39, 4.63]) {
      const y = h - 0.065,
        top = h + 0.065
      // The grain runs along each plank. Model the top edge against
      // the bright gap between the three horizontal rails.
      const finish = flat(timber)
      face(
        k,
        [
          [l, y, -0.088],
          [r, y, -0.088],
          [r, top, -0.088],
          [l, top, -0.088],
        ],
        finish,
        [
          [y, l],
          [y, r],
          [top, r],
          [top, l],
        ]
      )
      face(
        k,
        [
          [l, top, -0.088],
          [r, top, -0.088],
          [r, top, -0.137],
          [l, top, -0.137],
        ],
        finish,
        [
          [top, l],
          [top, r],
          [top + 0.049, r],
          [top + 0.049, l],
        ]
      )
    }
  }
  for (const x of [10.01, 15.25, 18.86, 24.41]) k.box(x, 5.32, -0.19, 0.086, 2.88, 0.096, iron)
  for (const x of posts) {
    k.cyl(x, 8.36, -0.09, 0.036, 0.067, 9.12, white, 8)
    for (const y of [3.84, 6.86]) k.box(x, y, -0.102, 0.156, 0.12, 0.194, iron)
    k.cyl(x, 12.954, -0.09, 0.079, 0.036, 0.068, iron, 6)
    k.cyl(x, 13.023, -0.09, 0, 0.079, 0.07, iron, 6)
  }
}

export default {
  id: 'w13989501',
  name: 'Corpus Christi, Girton, Sidney Sussex and Wolfson Boathouse',
  aliases: [
    'Corpus Christi Boathouse',
    'Girton College Boathouse',
    'Sidney Sussex College Boathouse',
    'Wolfson College Boathouse',
  ],
  view: [1011.3, -711.47, 1018.94, -747.82, 4.35],
  wall: buff.tint,
  roof: 'ribbedMetal:#7d7872',
  eaves: 3.4,
  roofRise: 3.5,
  mass(k, site) {
    onPlan(k, site, 3, slip, (grade) => {
      returns(k, grade)
      stores(k)
      clubhouse(k)
      balcony(k)
    })
    return true
  },
} satisfies BuildingDetail
