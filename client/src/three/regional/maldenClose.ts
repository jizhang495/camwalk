import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { clip } from './homePlan'
import { deck, framed, onPlot, opening, pitch, rect, slope, wall, type Plot } from './millRoadWork'

// D07 B415. The north gable, stair window and garage are measured
// from the corner and house photographs. Ridges use the 1 m EA
// last-return survey above the terrain, 11 December 2019. Openings
// on the less visible sides are estimates. Keep all entries closed.
const orange = coat('brick:#d68e5a:#bd7951:0.38')
const tan = coat('gault:#c99259:#9b7147:0.47')
const paint = coat('render:#e2dfd5')
const cheek = coat('zinc:#666768')
const metal = 'enamel:#343538'
const dark = 'enamel:#442e25'
const slate = 'slate:#767270'
const stone = 'stone:#d7c7a7'

function face(
  plot: Plot,
  p: Vec2,
  q: Vec2,
  tops: number | Vec2[],
  holes: Hole[],
  tint = orange,
  from?: number
) {
  const { k } = plot
  wall(plot, {
    p,
    q,
    tops,
    holes,
    paint: tint,
    from,
    dress() {
      for (const h of holes) {
        const door = h.kind === 'door'
        const short = h.w < 0.89
        const jamb = tint === tan ? dark : metal
        framed(k, h, {
          paint: jamb,
          bar: door ? 0.074 : 0.056,
          lights: short ? [1] : h.w > 1.59 ? [1, 1, 1] : [1, 1],
          solid: door ? [{ from: 0, to: 0.83, tint: jamb }] : [],
          glass: door ? 'glass:#34434a' : undefined,
          seed: Math.round(h.x * 13),
          sill: door ? undefined : jamb,
        })
        if (door) {
          k.box(h.x + h.w * 0.36, h.low + 1.07, -h.deep + 0.103, 0.037, 0.35, 0.052, 'metal:#c7c4b9')
        } else if (tint === tan || (tint === orange && h.low < 3)) {
          k.box(h.x, h.top + 0.103, 0.011, h.w + 0.22, 0.206, 0.058, tint === tan ? dark : stone)
        }
      }
    },
  })
}
const pair = (x: number, w = 1.18) => [opening(x, w, 1.26, 2.61), opening(x, w, 4.11, 5.46)]

// Stepped front with a shallow central gable. A small date stone
// sits between the windows. The dormers and raised ridge follow the later conversion.
// https://www.onthemarket.com/details/18909498/
// https://www.radcliffeandrust.co.uk/property/flat-purpose-built-17-malden-close-cambridge/
function corner(plot: Plot) {
  const { k } = plot
  const e = 6.72,
    r = 10.06,
    span = 12.02,
    d = 10.72,
    top = d / 2
  const gable: Vec2[] = [
    [0, e],
    [top, r],
    [d, e],
  ]
  face(plot, [0, 0], [3.16, 0], e, pair(1.23, 1.29))
  face(plot, [3.16, 0], [3.16, -0.64], 6.11, [])
  face(
    plot,
    [3.16, -0.64],
    [9.32, -0.64],
    [
      [0, 6.11],
      [3.08, 9.51],
      [6.16, 6.11],
    ],
    [
      ...pair(1.71, 1.22),
      ...pair(4.52, 1.14),
      opening(2.57, 0.552, 7.23, 8.36),
      opening(3.59, 0.552, 7.23, 8.36),
    ]
  )
  face(plot, [9.32, -0.64], [9.32, 0], 6.11, [])
  face(plot, [9.32, 0], [span, 0], e, pair(1.68, 1.06))
  k.box(6.24, 6.41, 0.656, 0.51, 0.31, 0.047, stone)

  face(plot, [0, d], [0, 0], gable, [
    opening(5.27, 0.53, 1.51, 2.56),
    opening(5.27, 0.53, 4.36, 5.39),
    opening(5.07, 0.59, 7.25, 8.42),
  ])
  face(plot, [span, 0], [span, d], gable, [...pair(3.47), ...pair(7.08)])
  face(plot, [span, d], [0, d], e, [...pair(1.71), ...pair(10.16)])
  // Nameplate on the east return.
  k.at(-0.014, 0, -2.03, -Math.PI / 2, () => {
    k.sign(0, 1.15, 0.017, 0.97, 0.167, 'MALDEN CLOSE', '#e7e4d6', '#282828', 0)
  })
  for (const x of [0.218, 3.028, 11.93]) {
    k.cyl(x, e / 2, 0.076, 0.049, 0.049, e + 0.22, metal, 7)
  }
  for (const y of [5.67, 6.71]) {
    for (const [a, b, z] of [
      [0, 3.16, 0],
      [9.32, span, 0],
      [3.16, 9.32, 0.64],
    ]) {
      if (y > 6 && z) continue
      k.box(
        (a + b) / 2,
        y,
        z + 0.015,
        b - a,
        y > 6 ? 0.098 : 0.027,
        y > 6 ? 0.071 : 0.03,
        y > 6 ? metal : '#875033'
      )
    }
  }
  const rise = (r - e) / top
  const front = pitch(0, e, rise)
  slope(plot, rect(-0.16, span + 0.16, -0.17, top), front, slate)
  slope(plot, rect(-0.16, span + 0.16, top, d + 0.17), pitch(d, e, -rise), slate)
  k.box(span / 2, r, -top, span + 0.37, 0.123, 0.143, metal)
  const rise2 = (9.51 - 6.11) / 3.08
  for (const s of [-1, 1]) {
    const a = -s * rise2,
      b = 9.51 - 6.24 * a
    const half = s < 0 ? rect(3.04, 6.24, -0.84, top) : rect(6.24, 9.44, -0.84, top)
    slope(plot, clip(half, [a, -rise, b - e]), [a, 0, b], slate)
    k.rod(6.24, 9.51, 0.79, 6.24 + s * 3.19, 6, 0.79, 0.079, metal, 6)
    k.rod(-0.061, r, -top, -0.061, e - 0.082, -top + s * (top + 0.12), 0.079, metal, 6)
  }
  // Slim dark standing seams on both cheeks and the front apron.
  for (const x of [1.83, 10.69]) {
    const b = x < 6 ? 0.892 : 0.71
    face(plot, [x - b, 0.119], [x + b, 0.119], 9.016, [opening(b, b * 1.47, 7.19, 8.69)], cheek, 6.777)
    for (const s of [-1, 1]) {
      k.box(x + b * s, 7.92, -1.891, 0.046, 2.185, 3.54, cheek.tint)
      for (let i = 1; i < 5; i++) k.box(x + (b + 0.029) * s, 7.99, -i * 0.61, 0.032, 2, 0.016, metal)
    }
    k.box(x, 9.036, -1.903, 2 * b + 0.12, 0.097, 3.77, 'metal:#656667')
  }
}
// The 2019 surface falls from about 10 m over the northern block
// to 5.9 m on the south wing. The linked section sits well back.
function rearWing(plot: Plot) {
  const { k } = plot
  face(plot, [2.59, 12.65], [2.59, 10.72], 5.81, [{ ...opening(0.95, 1.18, 0.084, 2.3), kind: 'door' }], paint)
  face(plot, [9.48, 10.72], [9.48, 12.65], 5.81, [opening(0.98, 0.96, 3.72, 5.11)], paint)
  deck(k, 2.59, 9.48, 10.72, 12.65, 5.81, '#757478')
  const l = 0.268,
    r = 11.667,
    a = 12.65,
    b = 23.28
  const top = 5.89
  face(
    plot,
    [l, b],
    [l, a],
    top,
    [opening(7.27, 1.21, 3.64, 5.22), opening(9.19, 1.19, 3.64, 5.22)],
    paint,
    2.83
  )
  face(plot, [l + 0.73, b], [l + 0.73, a], 2.83, [
    opening(2.74, 1.18, 1.08, 2.24),
    { ...opening(5.79, 1.24, 0.09, 2.36), kind: 'door' },
  ])
  face(plot, [l, a], [r, a], top, [opening(1.34, 1.26, 3.61, 5.12), opening(10, 1.19, 3.61, 5.12)], paint)
  face(plot, [r, a], [r, b], top, [...pair(2.49), ...pair(5.34), ...pair(8.14)])
  face(plot, [r, b], [l, b], top, [...pair(2.02), ...pair(5.67), ...pair(9.38)])
  deck(k, l, r, a, b, top, '#615d54')
  deck(k, l, l + 0.76, a, b, 2.84, '#928675')
  for (const v of [a + 0.35, b - 0.39]) k.box(l + 0.157, 1.34, -v, 0.31, 3.02, 0.41, orange.tint)
  for (const v of [13.99, 15.93]) {
    k.box(l - 0.083, 3.72, -v, 0.039, 1.05, 1.42, 'glass:#829298')
    k.box(l - 0.083, 4.257, -v, 0.068, 0.058, 1.46, metal)
  }
}
export function maldenFlats(k: Kit, site: Feature) {
  onPlot(k, site, site.points[5], site.points[6], (plot) => {
    corner(plot)
    rearWing(plot)
  })
}

// At 2 the front of the staircase projects a full storey beyond
// the entrance. The adjacent garage and the main roof have distinct
// ridges. The public footway passes north of both.
export function maldenHouse(k: Kit, site: Feature) {
  onPlot(k, site, site.points[2], site.points[3], (plot) => {
    const left = 0.76,
      right = 11.32,
      front = 0.61,
      back = 8.71,
      e = 5.31,
      r = 8.06
    const span = right - left,
      depth = back - front,
      top = (front + back) / 2
    const rise = (r - e) / (top - front)
    const gable: Vec2[] = [
      [0, e],
      [depth / 2, r],
      [depth, e],
    ]
    face(plot, [left, back], [left, front], gable, [opening(7.12, 0.58, 0.98, 2.17)], tan)
    face(plot, [right, front], [right, back], gable, [opening(5.38, 0.75, 3.62, 4.82)], tan)
    face(
      plot,
      [left, front],
      [5.85, front],
      e,
      [
        opening(0.81, 0.79, 0.9, 2.23),
        opening(1.49, 0.87, 3.54, 4.94),
        opening(2.53, 0.32, 1.03, 2.17),
        { ...opening(3.95, 1.53, 0.04, 2.32), kind: 'door' },
        opening(3.95, 1.28, 3.08, 4.95),
      ],
      tan
    )
    const stair = -0.34,
      step = front - stair,
      low = e - rise * step
    face(
      plot,
      [5.85, front],
      [5.85, stair],
      [
        [0, e],
        [step, low],
      ],
      [],
      tan
    )
    face(
      plot,
      [8.45, stair],
      [8.45, front],
      [
        [0, low],
        [step, e],
      ],
      [],
      tan
    )
    face(plot, [8.45, front], [right, front], e, [], tan)
    face(
      plot,
      [right, back],
      [left, back],
      e,
      [
        opening(1.99, 1.53, 0.83, 2.11),
        opening(5.38, 1.73, 0.81, 2.14),
        opening(9.06, 1.27, 0.92, 2.13),
        opening(2.12, 1.64, 3.55, 4.9),
        opening(5.51, 1.12, 3.55, 4.91),
        opening(9.12, 1.46, 3.57, 4.9),
      ],
      tan
    )
    const glass = opening(1.3, 2.31, 0.25, low - 0.08)
    wall(plot, {
      p: [5.85, stair],
      q: [8.45, stair],
      tops: low,
      holes: [glass],
      paint: tan,
      dress: () => {
        framed(k, glass, { paint: dark, bar: 0.096, lights: [1, 1, 1, 1], glass: 'glass:#585552', sill: dark })
      },
    })
    // Carry the slope down over the deep stair light, with the same
    // tiled eave just in front of the two flanking walls.
    const a = left - 0.14,
      b = right + 0.15
    const main = pitch(front, e, rise)
    slope(plot, rect(a, b, front - 0.18, top), main, slate)
    slope(plot, rect(5.73, 8.57, stair - 0.17, front - 0.18), main, slate)
    slope(plot, rect(a, b, top, back + 0.18), pitch(back, e, -rise), slate)
    k.box(left + span / 2, r, -top, span + 0.29, 0.068, 0.128, slate)
    for (const [x1, x2, v, h] of [
      [a, 5.73, front, e],
      [5.73, 8.57, stair, low],
      [8.57, b, front, e],
    ])
      k.box((x1 + x2) / 2, h - 0.147, -v + 0.185, x2 - x1, 0.132, 0.114, metal)
    for (const x of [left + 0.03, right - 0.07])
      k.cyl(x, e / 2 - 0.13, -front + 0.094, 0.053, 0.053, e, metal, 8)

    // The lower hip turns into the house gable. The dark panels
    // sit between the two brick piers.
    k.box(-0.85, 1.17, -6.14, 3.22, 2.53, 5.27, tan.tint)
    k.box(-0.95, 1.059, -3.45, 2.42, 2.163, 0.062, dark)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        k.box(-0.95 + (i - 1) * 0.756, 0.405 + 0.66 * j, -3.409, 0.694, 0.593, 0.033, '#4a362c')
    const w = -2.67,
      v = 3.38,
      y = 8.91,
      h = 2.4,
      high = 4.12
    slope(
      plot,
      [
        [w, v],
        [left, v],
        [left, 5.59],
      ],
      pitch(v, h, (high - h) / (5.59 - v)),
      slate
    )
    slope(
      plot,
      [
        [w, y],
        [left, 6.72],
        [left, y],
      ],
      pitch(y, h, (h - high) / (y - 6.72)),
      slate
    )
    const incline = (high - h) / (left - w)
    slope(
      plot,
      [
        [w, v],
        [left, 5.59],
        [left, 6.72],
        [w, y],
      ],
      [incline, 0, h - incline * w],
      slate
    )
  })
}
