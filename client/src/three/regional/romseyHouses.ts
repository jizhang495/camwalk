import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { strip } from './barnabasChurch'
import { coat, type Coat } from './homeFinish'
import {
  block,
  chimney,
  course,
  doors,
  hipped,
  inFront,
  panes,
  pave,
  ridge,
  saddle,
  sashes,
  slope,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import type { P3 } from './placeParts'
import { railing } from './newParkHouses'
import { court, fincham, finchamRails, house } from './romseyLandmarksPlan'
import { gutter, lid, pipe, run } from './romseyShopParts'

// Fincham House on Romsey Terrace, Romsey House behind the Salisbury Club and the flats of
// Millcroft Court. Sources are in the files of their blocks.
const white = '#ecebe4',
  iron = '#26282a',
  felt = 'matte:#74726d'
const foot = -0.45
type Paint = (w: number) => void

// Fincham House: yellow brick with red bands under orange tiles.
const gault = coat('gault:#a4946c'),
  red = coat('brick:#955f4e'),
  soot = coat('gault:#6f6654'),
  clay = coat('plain:#875647'),
  hipTile = '#80503f',
  potRed = '#b8402f'
const casement = (x: number, y: number, w: number, h: number, cols = 2): Gap => ({
  x,
  y,
  w,
  h,
  deep: 0.1,
  head: red,
  high: 0.22,
  sill: 'stone:#b9b2a2',
  fit: panes({ cols, bars: [0.33, 0.66], frame: white, wide: 0.055 }),
})

export function paintFinchamHouse(k: Kit, site: Feature) {
  inFront(k, fincham, () => {
    pave(k, [7.9, 15.4], [-14.2, 0.4], 'asphalt:#a5a29d')
    // Black railings round the parking.
    if (k.scope !== 'building')
      for (const [a, b] of finchamRails)
        run(k, a, b, (w) => {
          const low = Math.min(...[a, b].map(([u, d]) => k.ground(u, -d) - foundationLevel(site)))
          railing(k, 0, w, 0, false, low, 1.05)
        })
    const eaves = 5.15,
      top = 6.72,
      [s, n] = [3.86, 7.88],
      mid = (s + n) / 2,
      long = 10.7
    // Band between the floors and red bricks under the slates.
    const bands = (w: number, gaps: Gap[], high = eaves) => {
      course(k, [0, w], 2.72, 0.08, red, gaps)
      course(k, [0, w], high - 0.26, 0.24, red, gaps, 0.02)
    }
    const face = (a: Vec2, b: Vec2, high: number, gaps: Gap[] = [], more?: Paint) =>
      wall(k, a, b, { foot, top: high, coat: gault, gaps }, (w) => {
        bands(w, gaps, high)
        more?.(w)
      })
    // Gable to Romsey Terrace.
    const street = [
      { ...casement((n - s) / 2 + 0.35, 3.3, 0.92, 1.35, 2), fit: sashes(2, white) },
      { ...casement((n - s) / 2 + 0.35, 0.55, 1, 1.7, 2), fit: sashes(2, white) },
    ]
    wall(
      k,
      [s, 0],
      [n, 0],
      {
        foot,
        top: (w) => [
          [w, eaves],
          [w / 2, top],
          [0, eaves],
        ],
        coat: gault,
        gaps: street,
      },
      (w) => {
        course(k, [0, w], 2.72, 0.08, red, street)
        strip(
          k,
          [
            [w + 0.16, eaves - 0.18],
            [w / 2, top - 0.03],
            [-0.16, eaves - 0.18],
          ],
          0.07,
          0.01,
          0.14,
          '#4a4038'
        )
      }
    )
    // Long side to the yard, with the blue door under its curved hood.
    const yard: Gap[] = [
      casement(1.2, 3.55, 0.6, 0.85),
      casement(6.1, 3.2, 0.92, 1.45, 2),
      casement(7.3, 0.95, 0.55, 0.85, 1),
      casement(8.45, 0.95, 0.68, 0.8, 2),
      casement(9.55, 0.95, 0.68, 0.8, 2),
      {
        x: 6.1,
        y: -0.1,
        w: 0.94,
        h: 2.12,
        deep: 0.12,
        fit: doors({ paint: '#32538a', frame: white, high: 2.08, glazed: 'glass:#8d9aa0' }),
      },
    ]
    face([n, 0], [n, long], eaves, yard, () => {
      const x = 6.1
      const curve = Array.from({ length: 9 }, (_, i): Vec2 => {
        const t = 1 - i / 4
        return [x + 0.78 * t, 2.42 + 0.3 * Math.sqrt(Math.max(0, 1 - t * t))]
      })
      strip(k, curve, 0.035, 0, 0.72, '#35568f')
      for (const s of [-1, 1]) k.rod(x + s * 0.7, 1.95, 0.03, x + s * 0.7, 2.4, 0.55, 0.03, '#35568f', 6)
      pipe(k, 8, foot, eaves - 0.2, iron)
      pipe(k, 10.45, foot, eaves - 0.2, iron)
      pipe(k, 0.14, foot, eaves - 0.2, iron)
      k.box(2.55, 1.62, 0.02, 0.46, 0.85, 0.03, '#f0efec')
      k.box(2.55, 1.86, 0.037, 0.3, 0.1, 0.01, '#b23a34')
      for (let i = 0; i < 4; i++) k.box(2.55, 1.64 - i * 0.1, 0.037, 0.32, 0.02, 0.01, '#8b8b88')
      gutter(k, [0, 0.12], [long, 0.12], eaves - 0.08, iron)
      // Stack on the outer wall near the street.
      block(k, [2.2, 3.05], [foot, eaves + 0.4], [0, 0.08], gault)
    })
    chimney(k, [n - 0.36, 2.62], [eaves - 0.5, 8.05], [0.72, 0.86], {
      shaft: soot,
      pots: 2,
      pot: potRed,
      head: 0.5,
    })
    chimney(k, [mid, 6.6], [6.2, 7.3], [0.5, 1.2], { shaft: soot, pots: 4, pot: potRed, head: 0.35 })
    wall(k, [n, long], [s, long], {
      foot,
      top: (w) => [
        [w, eaves],
        [w / 2, top],
        [0, eaves],
      ],
      coat: gault,
      gaps: [casement(2, 3.3, 0.8, 1)],
    })
    wall(k, [s, 7.27], [s, 0], { foot: 2.2, top: eaves, coat: gault })
    face([s, long], [s, 7.27], eaves, [casement(1.6, 3.4, 0.7, 0.9)])
    // Cross wing to the south with a low room before it.
    const [front, back] = [0.95, 7.27],
      ridgeAt = 4.35,
      side = 4.15
    wall(k, [0, front], [s, front], { foot: 2, top: side + 0.05, coat: gault }, (w) =>
      course(k, [0, w], side - 0.2, 0.22, red, [], 0.02)
    )
    const bay = [
      { ...casement(1.85, 0.6, 1.5, 1.45, 3), fit: panes({ cols: -3, rails: [0.68], frame: white }) },
    ]
    wall(k, [0, 0], [s, 0], { foot, top: 2.35, coat: gault, gaps: bay }, (w) =>
      course(k, [0, w], 2.12, 0.2, red, bay, 0.02)
    )
    slope(k, clay, [-0.05, -0.18, 2.26], [s, -0.18, 2.26], [s, front, 3.02], [-0.05, front, 3.02])
    wall(k, [0, back], [0, 0], {
      foot,
      top: (w) => [
        [w, 2.35],
        [w - front, 3],
        [w - front, side],
        [back - ridgeAt, 6.82],
        [0, side],
      ],
      coat: gault,
    })
    wall(k, [3.54, back], [0, back], {
      foot,
      top: side,
      coat: gault,
      gaps: [casement(1.1, 0.9, 0.9, 1.1), casement(2.5, 2.9, 0.8, 0.95)],
    })
    saddle(k, clay, [-0.05, ridgeAt], [mid, ridgeAt], {
      half: [back - ridgeAt, ridgeAt - front],
      eaves: side,
      top: 6.82,
      over: 0.18,
      ends: [0.06, 0],
    })
    ridge(k, [-0.1, ridgeAt, 6.82], [mid, ridgeAt, 6.82], hipTile)
    chimney(k, [0.4, ridgeAt], [6.3, 7.75], [0.6, 1.5], { shaft: soot, pots: 5, pot: potRed, head: 0.4 })
    saddle(k, clay, [mid, 0], [mid, long], { half: (n - s) / 2, eaves, top, over: 0.2, ends: [0.16, 0.14] })
    ridge(k, [mid, -0.16, top], [mid, long + 0.14, top], hipTile)
    // Passage to the low range behind, then that range and its side room.
    face([7.39, long], [7.36, 14.47], 2.35, [casement(1.9, 0.9, 0.9, 1)])
    face([3.84, 14.4], [3.86, long], 2.35)
    lid(
      k,
      [
        [3.84, long],
        [7.39, long],
        [7.36, 14.5],
        [3.84, 14.5],
      ],
      2.33,
      felt
    )
    const low = 3,
      [near, far] = [14.44, 27.95],
      r = 7.17,
      c = r / 2
    const gable = (w: number): Vec2[] => [
      [w, low],
      [w / 2, 5.2],
      [0, low],
    ]
    wall(k, [0, near], [r, near], { foot, top: gable, coat: gault })
    wall(k, [r, far], [-0.03, far], {
      foot,
      top: gable,
      coat: gault,
      gaps: [casement(2, 0.9, 1.2, 1.2, 2), casement(5, 0.9, 1.2, 1.2, 2)],
    })
    face(
      [-0.03, far],
      [0, near],
      low,
      [2, 5, 8.5, 11.5].map((x) => casement(x, 0.95, 1.2, 1.2, 2))
    )
    face(
      [r, 20.1],
      [r, far],
      low,
      [1.6, 4, 6.4].map((x) => casement(x, 0.95, 1.2, 1.2, 2))
    )
    saddle(k, clay, [c, near], [c, far], { half: c, eaves: low, top: 5.2, over: 0.22, ends: [0.12, 0.15] })
    ridge(k, [c, near - 0.1, 5.2], [c, far + 0.12, 5.2], hipTile)
    gutter(k, [r + 0.25, 20.2], [r + 0.25, far], 2.84, iron)
    // Side room with white doors to the parking.
    const [u, d, e] = [9.98, near, 20.09]
    face([7.36, d], [u, d], 2.55, [
      {
        x: 1.4,
        y: 0,
        w: 0.95,
        h: 2.05,
        deep: 0.1,
        fit: doors({ paint: white, high: 2.03, glazed: 'glass:#59646b' }),
      },
    ])
    face([u, d], [u, e], 2.55, [
      {
        x: 1.3,
        y: 0,
        w: 1,
        h: 2.05,
        deep: 0.1,
        fit: doors({ paint: white, high: 2.03, glazed: 'glass:#59646b' }),
      },
      casement(3.4, 0.9, 1.2, 1.15, 2),
      casement(4.9, 0.9, 0.7, 1.15, 1),
    ])
    face([u, e], [r, e], 2.55)
    slope(
      k,
      clay,
      [u + 0.22, d - 0.2, 2.42],
      [u + 0.22, e + 0.2, 2.42],
      [r - 0.6, e - 0.6, 3.75],
      [r - 0.6, d + 0.6, 3.75]
    )
    slope(k, clay, [r - 0.4, d - 0.2, 2.42], [u + 0.22, d - 0.2, 2.42], [r - 0.6, d + 0.6, 3.75])
    slope(k, clay, [u + 0.22, e + 0.2, 2.42], [r - 0.4, e + 0.2, 2.42], [r - 0.6, e - 0.6, 3.75])
  })
  return true
}

// Romsey House: red brick with timber frames in its gables under steep tiled roofs.
const dark = coat('brick:#865c4e'),
  plaster = coat('render:#ded6c2'),
  roofTile = coat('plain:#745348'),
  timber = '#3a2c22',
  leaded = 'glass:#4a5450'
const mullioned = (x: number, y: number, w: number, h: number, cols: number): Gap => ({
  x,
  y,
  w,
  h,
  deep: 0.12,
  sill: 'stone:#9a8f7d',
  fit: panes({
    cols: -cols,
    rails: h > 1.3 ? [0.66] : [],
    bars: [0.17, 0.34, 0.5, 0.83],
    frame: '#d8d2c2',
    glass: leaded,
    wide: 0.07,
    thin: 0.014,
  }),
})
/** Posts, rails and braces of a gable, with plaster between them. */
function framed(k: Kit, w: number, from: number, side: number, top: number) {
  const mid = w / 2,
    roof = (x: number) => side + ((top - side) * (mid - Math.abs(x - mid))) / mid
  const post = (x: number, a: number, b: number) => k.box(x, (a + b) / 2, 0.03, 0.15, b - a, 0.06, timber)
  k.box(mid, from, 0.045, w + 0.04, 0.2, 0.1, timber)
  k.box(mid, side - 0.02, 0.032, w, 0.16, 0.064, timber)
  const n = Math.max(3, Math.round(w / 0.62))
  for (let i = 0; i <= n; i++) {
    const x = 0.08 + ((w - 0.16) * i) / n
    if (Math.abs(x - mid) > 0.85) post(x, from, side)
    else post(x, from, from + 0.42)
    if (roof(x) > side + 0.3) post(x, side, roof(x) - 0.06)
  }
  strip(
    k,
    [
      [w + 0.24, side - 0.3],
      [mid, top - 0.02],
      [-0.24, side - 0.3],
    ],
    0.1,
    0.06,
    0.2,
    timber
  )
}

export function paintRomseyHouse(k: Kit) {
  inFront(k, house, () => {
    const east = 10.6,
      south = 13.64,
      eaves = 5.5
    const plain = (a: Vec2, b: Vec2, top: number, gaps: Gap[] = [], more?: Paint, from = foot) =>
      wall(k, a, b, { foot: from, top, coat: dark, gaps }, more)
    /** Gable of framed plaster over brick. */
    const gabled = (a: Vec2, b: Vec2, side: number, top: number, gaps: Gap[]) => {
      const from = 2.95,
        lower = gaps.filter((o) => o.y < from),
        upper = gaps.filter((o) => o.y >= from)
      plain(a, b, from, lower)
      wall(
        k,
        a,
        b,
        {
          foot: from,
          top: (w) => [
            [w, side],
            [w / 2, top],
            [0, side],
          ],
          coat: plaster,
          gaps: upper,
        },
        (w) => framed(k, w, from + 0.06, side, top)
      )
    }
    // North front: a wide gable on the right of a plain wall.
    const left = 5.5
    plain(
      [0, 0],
      [left, 0],
      eaves,
      [
        mullioned(1.5, 0.75, 1.7, 1.55, 3),
        mullioned(4, 0.75, 1.5, 1.55, 3),
        mullioned(1.5, 3.5, 1.5, 1.2, 3),
        mullioned(4, 3.5, 1.2, 1.2, 2),
      ],
      (w) => {
        course(k, [0, w], 2.9, 0.14, coat('brick:#71493d'))
        pipe(k, 5.2, foot, eaves - 0.2, iron)
      }
    )
    gabled([left, 0], [east, 0], eaves, 8.55, [
      mullioned(1.7, 0.75, 2, 1.6, 4),
      mullioned(2.55, 3.55, 1.5, 1.35, 3),
      {
        x: 4.1,
        y: 0,
        w: 1.05,
        h: 2.15,
        deep: 0.25,
        fit: doors({ paint: '#3b2d23', frame: '#3b2d23', high: 2.1 }),
      },
    ])
    // Gables to the east, one for each ridge.
    const ends: [Vec2, Vec2, number, number][] = [
      [[0, south], [0, 8.2], 5.7, 8.5],
      [[0, 8.2], [0, 4.45], 6.2, 7.75],
      [[0, 4.45], [0, 0], eaves, 8.6],
    ]
    for (const [a, b, side, top] of ends) {
      const w = a[1] - b[1]
      gabled(a, b, side, top, [mullioned(w / 2, 0.8, 1.6, 1.5, 3), mullioned(w / 2, 3.5, 1.3, 1.25, 3)])
    }
    const roofs: [number, number, number, number, number][] = [
      [0, 4.45, eaves, 8.6, 8],
      [4.45, 8.2, 6.2, 7.75, 8],
      [8.2, south, 5.7, 8.5, 8],
    ]
    for (const [a, b, side, top, to] of roofs) {
      const d = (a + b) / 2
      saddle(k, roofTile, [0, d], [to, d], {
        half: a ? (b - a) / 2 : [(b - a) / 2, 0],
        eaves: side,
        top,
        over: a && b < south ? 0.02 : 0.18,
        ends: [0.2, 0],
      })
      ridge(k, [-0.2, d, top], [to, d, top], '#6a4a3f')
    }
    // The front slope ends in a valley beside the framed gable.
    slope(k, roofTile, [-0.2, -0.18, 5.25], [left - 0.1, -0.18, 5.25], [8, 2.225, 8.6], [-0.2, 2.225, 8.6])
    saddle(k, roofTile, [(left + east) / 2, 0], [(left + east) / 2, 14.8], {
      half: (east - left) / 2,
      eaves,
      top: 8.55,
      over: 0.18,
      ends: [0.2, 0.2],
    })
    ridge(k, [(left + east) / 2, -0.2, 8.55], [(left + east) / 2, 15, 8.55], '#6a4a3f')
    plain([5.25, south], [0, south], 5.7, [
      mullioned(1.4, 0.8, 1.5, 1.4, 3),
      mullioned(3.8, 0.8, 1.5, 1.4, 3),
      mullioned(1.4, 3.5, 1.2, 1.2, 2),
      mullioned(3.8, 3.5, 1.2, 1.2, 2),
    ])
    plain([5.25, 14.8], [5.25, south], eaves)
    gabled([east, 14.8], [5.25, 14.8], eaves, 8.55, [
      mullioned(2.6, 0.8, 1.8, 1.4, 3),
      mullioned(2.6, 3.55, 1.3, 1.25, 3),
    ])
    plain([east, 0], [east, 14.8], eaves, [mullioned(10, 3.6, 1.1, 1.1, 2), mullioned(4, 3.9, 1, 0.9, 2)])
    // Tall stacks.
    for (const [u, d, top, long] of [
      [2.6, 4.45, 10.6, 1.5],
      [2.6, 8.2, 10.4, 1.5],
      [east - 0.5, 7.2, 10.2, 1.3],
    ])
      chimney(k, [u, d], [5.5, top], [0.75, long], { shaft: dark, pots: 3, pot: '#a9553c', head: 0.6 })
    // Low rooms to the west and the wing behind them.
    const west = 20.2
    plain([east, 0], [west, 0], 2.45, [
      mullioned(1.8, 0.8, 1.8, 1.2, 4),
      mullioned(5, 0.8, 1.8, 1.2, 4),
      mullioned(8, 0.8, 1.8, 1.2, 4),
    ])
    slope(k, roofTile, [east, -0.2, 2.35], [west + 0.15, -0.2, 2.35], [west + 0.15, 5.2, 4.9], [east, 5.2, 4.9])
    slope(k, roofTile, [west + 0.15, 7.4, 3.9], [east, 7.4, 3.9], [east, 5.2, 4.9], [west + 0.15, 5.2, 4.9])
    slope(k, roofTile, [14.2, 7.4, 3.9], [west + 0.15, 7.4, 3.9], [west + 0.15, 9.7, 4.95], [14.2, 9.7, 4.95])
    slope(k, roofTile, [west + 0.15, 12.2, 3.8], [14.2, 12.2, 3.8], [14.2, 9.7, 4.95], [west + 0.15, 9.7, 4.95])
    for (const [a, b] of [
      [
        [east, 5.2, 4.9],
        [west + 0.15, 5.2, 4.9],
      ],
      [
        [14.2, 9.7, 4.95],
        [west + 0.15, 9.7, 4.95],
      ],
    ] as [P3, P3][])
      ridge(k, a, b, '#6a4a3f')
    const line: Vec2[] = [
      [11.9, 3.85],
      [9.7, 4.95],
      [7.4, 3.9],
      [5.2, 4.9],
      [0, 2.4],
    ]
    wall(k, [west, 0], [west, 11.9], {
      foot,
      top: () => line,
      coat: dark,
      gaps: [mullioned(3, 0.8, 1.6, 1.2, 3), mullioned(7.4, 0.8, 1.6, 1.3, 3)],
    })
    wall(k, [14.25, 11.9], [14.25, 7.4], {
      foot: 2.8,
      top: () => [
        [4.5, 3.9],
        [2.2, 4.95],
        [0, 3.85],
      ],
      coat: dark,
    })
    wall(k, [14.25, 7.4], [east, 7.4], { foot: 2.8, top: 3.9, coat: dark })
    lid(
      k,
      [
        [east, 7.4],
        [14.3, 7.4],
        [14.3, 14.8],
        [east, 14.8],
      ],
      2.92,
      felt
    )
    plain([14.28, 14.8], [east, 14.8], 2.95, [mullioned(1.8, 0.9, 1.4, 1.3, 3)])
    const [n, f, side, crown] = [11.9, 22.55, 4.95, 6.65]
    const wing = (list: number[]) =>
      list.flatMap((x) => [mullioned(x, 0.85, 1.4, 1.3, 3), mullioned(x, 3.15, 1.3, 1.1, 3)])
    plain([west, n], [west, f], side, wing([2, 5.3, 8.6]))
    plain([14.3, f], [14.27, 14.8], side, wing([2, 5.6]))
    plain([14.27, 14.8], [14.27, n], side, [], undefined, 2.8)
    gabled([west, f], [14.3, f], side, crown, [
      mullioned(2.9, 0.85, 1.8, 1.3, 4),
      mullioned(2.9, 3.15, 1.4, 1.1, 3),
    ])
    wall(k, [14.27, n], [west, n], {
      foot: 3.6,
      top: (w) => [
        [w, side],
        [w / 2, crown],
        [0, side],
      ],
      coat: dark,
    })
    saddle(k, roofTile, [17.24, n], [17.24, f], {
      half: 2.96,
      eaves: side,
      top: crown,
      over: 0.2,
      ends: [0.1, 0.2],
    })
    ridge(k, [17.24, n - 0.1, crown], [17.24, f + 0.2, crown], '#6a4a3f')
    gutter(k, [0, -0.2], [left - 0.12, -0.2], eaves - 0.18, iron)
    gutter(k, [east, -0.24], [west, -0.24], 2.32, iron)
  })
  return true
}

// Millcroft Court: plain flats of two floors round a lawn.
const buff = coat('gault:#a98f68'),
  brown = coat('concrete:#5f4a3e'),
  dull = coat('brick:#85604f')
const flat = (x: number, y: number, w = 1.45): Gap => ({
  x,
  y,
  w,
  h: 1.2,
  deep: 0.09,
  head: dull,
  high: 0.22,
  sill: 'stone:#a59d8f',
  fit: panes({ cols: -2, rails: w > 1 ? [] : [0.65], frame: white, wide: 0.07 }),
})

export function paintMillcroftCourt(k: Kit) {
  inFront(k, court, () => {
    const eaves = 5.45
    /** One wall with a row of windows on each floor, and doors in some of its places. */
    const side = (a: Vec2, b: Vec2, n: number, entries: number[] = [], finish: Coat = buff) => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const gaps = Array.from({ length: n }, (_, i) => ((i + 0.5) * w) / n).flatMap((x, i): Gap[] =>
        entries.includes(i)
          ? [
              flat(x, 3.45, 0.85),
              {
                x,
                y: 0.02,
                w: 1.05,
                h: 2.12,
                deep: 0.16,
                fit: doors({ paint: '#4b6b5a', high: 2.08, frame: white, glazed: 'glass:#65737a' }),
              },
            ]
          : [flat(x, 0.85, i % 3 === 1 ? 0.95 : 1.55), flat(x, 3.45, i % 3 === 1 ? 0.95 : 1.55)]
      )
      wall(k, a, b, { foot, top: eaves, coat: finish, gaps }, (long) => {
        course(k, [0, long], 2.62, 0.15, dull, gaps)
        k.box(long / 2, eaves - 0.02, 0.17, long + 0.3, 0.2, 0.34, white)
        gutter(k, [0, -0.36], [long, -0.36], eaves + 0.06, '#3b3b3b')
        for (const i of entries) {
          const x = ((i + 0.5) * w) / n
          k.box(x, 2.36, 0.45, 1.9, 0.12, 0.9, '#dcd9d0')
          for (const s of [-0.85, 0.85]) k.box(x + s, 1.0, 0.82, 0.09, 2.7, 0.09, white)
          k.box(x, -0.06, 0.45, 1.7, 0.16, 0.9, 'stone:#a7a096')
        }
        for (const x of [0.25, long - 0.25]) pipe(k, x, foot, eaves - 0.1, '#3b3b3b')
      })
    }
    side([-17.99, 0.18], [-17.59, -22.37], 7, [3])
    side([-17.59, -22.37], [0.19, -22.31], 5)
    side([0.19, -22.31], [0, 0], 7, [2, 5])
    side([0, 0], [28.84, 0], 9, [2, 6])
    side([28.84, 0], [28.52, 16.14], 5)
    side([28.52, 16.14], [-2.43, 15.97], 9, [4])
    side([-2.43, 15.97], [-2.93, 32.03], 5)
    side([-2.93, 32.03], [-19.8, 31.39], 5)
    side([-19.8, 31.39], [-19.82, 0.36], 9, [2, 6])
    side([-19.82, 0.36], [-17.99, 0.18], 0)
    const roof = { eaves, top: 8.8, over: 0.4, tint: '#574338' }
    hipped(k, brown, [-17.85, 0.12], [-22.36, 9], { ...roof, hips: [6, 8.5], deep: true })
    hipped(k, brown, [-19.82, -2.62], [0.25, 31.75], { ...roof, hips: [7.5, 6.5], deep: true })
    hipped(k, brown, [-11.2, 28.7], [0.05, 16.08], { ...roof, top: 8.76, hips: [0, 6.6] })
    // Vents and small stacks along the ridges.
    for (const [u, d] of [
      [-8.86, -10],
      [-11.2, 21],
      [12, 8.06],
      [21, 8.06],
    ])
      chimney(k, [u, d], [8.2, 9.5], [0.6, 1.2], { shaft: buff, pots: 2, pot: '#a65a40', head: 0.35 })
  })
  return true
}
