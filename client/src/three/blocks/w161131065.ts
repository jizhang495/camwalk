import type { Feature } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import {
  archHole,
  bands,
  bullseye,
  carved,
  cornice,
  dormer,
  eaves,
  first,
  high,
  parapet,
  ridge,
  roundGable,
  shade,
  streetDoor,
  string1,
  string2,
  tallFront,
  whiteDormer,
  wing,
  wingRidge,
  glazedArch,
  type Bay,
} from '../regional/parkerHostel'
import { archRing, roundHead } from '../regional/jesusLaneHouses'
import {
  brick,
  brickFace,
  casement,
  chimney,
  course,
  darkLead,
  downpipe,
  hole,
  lead,
  ledge,
  lining,
  moulded,
  rubbed,
  run,
  surround,
  tiles,
  type UV,
} from '../regional/parkerBrick'
import {
  doorBay,
  endBay,
  gateLeaf,
  gatePiers,
  hostel,
  hostelBack as back,
  hostelWidth as R,
  hostelWings,
  pier,
  railLine,
} from '../regional/parkerCollegePlan'
import { ballPier, streetRailings } from '../regional/parkerRailings'
import { cover } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Hostel of Emmanuel College, 1885 by W. N. Fawcett and extended at both
// ends by J. L. Pearson in 1893 to 1894. Listed Grade II.
// https://britishlistedbuildings.co.uk/101125523-emmanuel-college-hostel-next-south-of-emmanuel-house-cambridge-market-ward
// Street front: https://www.geograph.org.uk/photo/6027807 (29 August 2018),
// https://www.geograph.org.uk/photo/7176440 (26 June 2021) and
// https://www.geograph.org.uk/photo/920953 (14 August 2008, gate and east end).
// Garden front: https://www.geograph.org.uk/photo/2731263 (12 December 2011)
// and https://commons.wikimedia.org/wiki/File:College_garden,_ducks_and_woman,_Emmanuel_College,_Cambridge,_UK,_2015.jpg
// Sizes are solved from those views against the mapped length and the 2022
// surface. The street wall stands about 2 m behind the mapped line, which is
// the line of the railings.
const { east: L, west: M } = hostelWings
const front = 2.05,
  middle = 1.95,
  bay = 1.45,
  pavilion = 1.3
const both = [-1, 1]

// Slopes of the tall roof, as depth behind the wall below for a given height.
const slope = (y: number) => 0.24 - ((y - high + 0.06) * 4.49) / (ridge - high + 0.06)

const eastBays: Bay[] = [
  { x: 1.8, w: 0.95, lights: 2, head: 'peak' },
  { x: 4.83, w: 1.36, lights: 3, head: 'arch' },
  { x: 7.7, w: 0.97, lights: 2, head: 'peak' },
  { x: 10.5, w: 1.37, lights: 3, head: 'arch', ground: false },
  { x: 13.22, w: 1.03, lights: 2, head: 'peak' },
]
// Distances from the east end of the wing, past the projecting bay.
const westBays: Bay[] = [
  { x: 6.2, w: 1.45, lights: 3, head: 'arch' },
  { x: 9.5, w: 1.45, lights: 3, head: 'arch', ground: [9.25, 0.95] },
]

function streetFront(k: Kit, base: number) {
  run(k, [0, front], [L, front], (w) => {
    wing(k, w, base, eastBays, {
      street: true,
      pilasters: [0.26, 3.12, 6.22, 8.68, 11.82, 14.1],
      extra: [archHole()],
      skip: [8.3, 11.2],
    })
    streetDoor(k)
    // A carved panel fills the head of the middle window: a wreath between two sprays.
    k.box(7.7, 6.5, -0.02, 0.97, 0.52, 0.1, shade)
    const carve = (x: number, y: number, r: number, h: number) =>
      k.cyl(7.7 + x, 6.5 + y, 0.035, r * 0.8, r, h, carved, 10, Math.PI / 2)
    for (const turn of [0, 0.785]) k.box(7.7, 6.5, 0.035, 0.2, 0.2, 0.05, carved, 0, 0, turn)
    carve(0, 0, 0.05, 0.1)
    for (const s of both) {
      for (const [x, y, r] of [
        [0.24, 0.07, 0.065],
        [0.26, -0.09, 0.075],
        [0.38, 0.02, 0.055],
        [0.41, 0.15, 0.04],
        [0.41, -0.15, 0.04],
      ])
        carve(s * x, y, r, 0.05)
      k.box(7.7 + s * 0.3, 6.49, 0.035, 0.26, 0.03, 0.03, carved, 0, 0, s * 0.3)
    }
    for (const s of both) k.box(7.7, 6.5 + s * 0.24, 0.04, 0.97, 0.035, 0.06, moulded)
  })
  run(k, [M, front], [R, front], (w) =>
    wing(k, w, base, westBays, { street: true, from: 4.4, pilasters: [4.7, 7.85, 11.12] })
  )
  run(k, [M, front], [R, front], () => downpipe(k, 7.42, base, string1 + 3.1))
  // One bay of the west wing stands forward, with the frieze carried round it.
  run(k, [M, pavilion], [M + 4.4, pavilion], (w) => {
    const low = hole(w / 2 + 0.1, 1.36, 1.85, 3.65),
      up = hole(w / 2 + 0.1, 1.36, ...first)
    brickFace(k, 0, w, base, eaves, brick, [low, up])
    for (const [o, n] of [
      [low, 4],
      [up, 3],
    ] as const) {
      casement(k, o, 3, 2, n)
      surround(k, o)
      ledge(k, o.x, o.w, o.sill)
    }
    course(k, -0.16, w + 0.16, string1, 0.22)
    course(k, -0.16, w + 0.16, string2, 0.2)
    course(k, -0.1, w + 0.1, eaves, 0.16)
    for (const s of both) {
      k.box(w / 2 + s * (w / 2 - 0.22), (base + string1) / 2, 0.02, 0.44, string1 - base, 0.08, brick)
      k.box(
        w / 2 + s * (w / 2 - 0.22),
        (string1 + string2) / 2,
        0.02,
        0.44,
        string2 - string1 - 0.3,
        0.08,
        brick
      )
    }
    dormer(k, w / 2 + 0.1, 1.36, 3, 'arch')
    cover(
      k,
      [
        [0, eaves - 0.02, -0.06],
        [w, eaves - 0.02, -0.06],
        [w, 9.98, -0.9],
        [0, 9.98, -0.9],
      ],
      tiles
    )
    k.box(w / 2, 9.95, -1.42, w, 0.1, 1.1, lead)
  })
  for (const [a, b] of [
    [
      [M, front],
      [M, pavilion],
    ],
    [
      [M + 4.4, pavilion],
      [M + 4.4, front],
    ],
  ] as [UV, UV][])
    run(k, a, b, (w) => {
      brickFace(k, 0, w, base, eaves, brick)
      for (const y of [string1, string2, eaves]) course(k, 0, w, y, 0.16)
      // Tiled cheek of the steep slope.
      const [n, f] = a[1] > b[1] ? [w, 0] : [0, w],
        inner = n ? w - 0.9 : 0.9
      k.tri([Math.min(n, f), eaves, 0], [Math.max(n, f), eaves, 0], [inner, 9.98, 0], tiles.tint)
      k.tri(
        ...((n
          ? ([
              [0, eaves, 0],
              [inner, 9.98, 0],
              [0, 9.98, 0],
            ] as const)
          : ([
              [w, eaves, 0],
              [w, 9.98, 0],
              [inner, 9.98, 0],
            ] as const)
        ).map((p) => [...p] as [number, number, number]) as [
          [number, number, number],
          [number, number, number],
          [number, number, number],
        ]),
        tiles.tint
      )
    })

  // Middle block. Its corners and centre bay break forward from the wall.
  const half = (M - L) / 2
  run(k, [L, middle], [M, middle], (w) => {
    tallFront(k, 0, half - 1.95, base, [
      { x: 2.27, w: 1.08, lights: 2 },
      { x: 5, w: 1.64, lights: 3 },
    ])
    tallFront(k, half + 1.95, w, base, [
      { x: w - 5, w: 1.64, lights: 3 },
      { x: w - 2.27, w: 1.08, lights: 2 },
    ])
    for (const x of [3.4, w - 3.4]) downpipe(k, x, base, high - 0.6)
    for (const x of [half - 2.12, half + 2.12]) downpipe(k, x, base, 9.2)
    for (const x of [2.5, 5.3, w - 5.3, w - 2.5]) whiteDormer(k, x, 1.24, slope)
    for (const [a, b] of [
      [0, 0.62],
      [w - 0.62, w],
    ]) {
      const c = (a + b) / 2
      k.box(c, (base + high) / 2, -0.06, b - a, high - base, 0.68, brick)
      k.box(c, 0.7, 0.0, b - a + 0.08, 0.14, 0.64, moulded)
      for (const [y, d] of [
        [string1, 0.1],
        [string2, 0.12],
        [high - 0.02, 0.2],
      ]) {
        k.box(c, y - 0.01, 0.02, b - a + 2 * d + 0.06, 0.04, 0.64 + 2 * d, lead)
        k.box(c, y - 0.09, 0.02, b - a + 2 * d, 0.12, 0.6 + 2 * d, moulded)
        k.box(c, y - 0.2, 0.02, b - a + d, 0.12, 0.6 + d, moulded)
      }
    }
  })
  run(k, [L + half - 1.95, bay], [L + half + 1.95, bay], (w) => {
    tallFront(k, 0, w, base, [{ x: w / 2, w: 1.26, lights: 2 }])
    for (const s of both)
      k.box(w / 2 + s * (w / 2 - 0.2), (base + high) / 2, 0.015, 0.4, high - base - 0.6, 0.06, brick)
    roundGable(k, w / 2, (y) => slope(y) - (middle - bay))
    cover(
      k,
      [
        [0, high - 0.05, 0.24],
        [w, high - 0.05, 0.24],
        [w, high + 0.42, -0.85],
        [0, high + 0.42, -0.85],
      ],
      tiles
    )
  })
  for (const s of both) {
    const u = L + half + s * 1.95,
      ends: [UV, UV] = [
        [u, middle],
        [u, bay],
      ]
    if (s > 0) ends.reverse()
    run(k, ...ends, (w) => {
      brickFace(k, 0, w, base, high, brick)
      bands(k, 0, w)
      cornice(k, 0, w, false)
    })
  }
}

function gardenFront(k: Kit, base: number) {
  run(k, [R, back.west], [M, back.west], (w) => {
    const cellar = [5.35, 9.05].map((x) => hole(x, 1.2, 0.12, 0.52, 0.1))
    wing(
      k,
      w,
      base,
      [
        { x: 2.3, w: 1.7, lights: 3, head: 'arch', ground: false },
        { x: 5.5, w: 1.7, lights: 3, head: 'arch' },
        { x: 9.1, w: 1.7, lights: 3, head: 'arch' },
      ],
      { from: 3.96, extra: cellar }
    )
    for (const o of cellar) casement(k, o, 3, 1, 1)
    brickFace(k, 0, 1.82, base, eaves, brick)
    for (const y of [string1, string2]) course(k, 0, 1.82, y, 0.14)
    downpipe(k, w - 0.25, base, string2 - 0.3)
  })
  // The end bay of the garden front projects up to the frieze, under a lead flat.
  const { east, west, out, area } = endBay
  run(k, [west, out], [east, out], (w) => {
    const low = hole(w / 2, 1.6, 1.85, 3.65),
      up = hole(w / 2, 1.6, ...first)
    brickFace(k, 0, w, base, eaves, brick, [low, up])
    casement(k, low, 3, 2, 4)
    casement(k, up, 3)
    for (const o of [low, up]) {
      surround(k, o)
      ledge(k, o.x, o.w, o.sill, false)
    }
    for (const y of [string1, string2, eaves]) course(k, -0.1, w + 0.1, y, 0.14)
  })
  for (const u of [east, west]) {
    const ends: [UV, UV] = [
      [u, back.west],
      [u, out],
    ]
    if (u === east) ends.reverse()
    run(k, ...ends, (w) => {
      brickFace(k, 0, w, base, eaves, brick)
      for (const y of [string1, string2, eaves]) course(k, 0, w, y, 0.14)
    })
  }
  k.box((east + west) / 2, eaves, -(back.west + out) / 2, west - east + 0.1, 0.06, out - back.west + 0.1, lead)
  // Low walls of the area below it, as mapped. Their look is an estimate.
  for (const u of [east + 0.12, west - 0.12]) k.box(u, 0.62, -(out + area) / 2, 0.24, 1.6, area - out, brick)
  k.box((east + west) / 2, 0.62, 0.12 - area, west - east, 1.6, 0.24, brick)
  k.box((east + west) / 2, 1.45, 0.12 - area, west - east + 0.1, 0.08, 0.34, moulded)
  for (const u of [east + 0.12, west - 0.12]) k.box(u, 1.45, -(out + area) / 2, 0.34, 0.08, area - out, moulded)
  k.box((east + west) / 2, 0.02, -(out + 13) / 2, west - east - 0.3, 0.1, 13 - out, 'portland:#9a9184')

  // Each of the three walls stands a little behind the one before it.
  for (const [u, from, to] of [
    [M, back.west, back.middle],
    [L, back.middle, back.east],
  ])
    run(k, [u, from], [u, to], (w) => brickFace(k, 0, w, base, eaves, brick))
  const half = (M - L) / 2
  run(k, [M, back.middle], [L, back.middle], (w) => {
    tallFront(k, 0, half - doorBay.half, base, [
      { x: 1.9, w: 1.2, lights: 2 },
      { x: 5, w: 1.7, lights: 3 },
    ])
    tallFront(k, half + doorBay.half, w, base, [
      { x: w - 5.4, w: 1.7, lights: 3 },
      { x: w - 2.4, w: 1.15, lights: 2 },
    ])
    for (const x of [3.45, half - 1.95, half + 1.95, w - 3.9]) downpipe(k, x, base, high - 0.6)
    for (const x of [2, 5, w - 5.3, w - 2.4]) whiteDormer(k, x, 1.3, slope)
  })
  run(k, [doorBay.u + doorBay.half, back.bay], [doorBay.u - doorBay.half, back.bay], (w) => {
    tallFront(k, 0, w, base, [{ x: w / 2, w: 1.26, lights: 2, door: true }])
    // Door to the garden, behind the mapped steps. Its leaves are not on record.
    roundHead(k, w / 2, 2.67, 0.63, 0.63, 0.2, brick, lining)
    archRing(k, w / 2, 2.67, 0.63, 0.63, 0.16, 0.02, moulded)
    glazedArch(k, w / 2, 1.26, 0.36, 2.67, -0.2)
    roundGable(k, w / 2, (y) => slope(y) - (back.bay - back.middle))
    cover(
      k,
      [
        [0, high - 0.05, 0.24],
        [w, high - 0.05, 0.24],
        [w, high + 0.42, -0.85],
        [0, high + 0.42, -0.85],
      ],
      tiles
    )
  })
  for (const s of both) {
    const u = doorBay.u + s * doorBay.half,
      ends: [UV, UV] = [
        [u, back.middle],
        [u, back.bay],
      ]
    if (s < 0) ends.reverse()
    run(k, ...ends, (w) => {
      brickFace(k, 0, w, base, high, brick)
      bands(k, 0, w)
      cornice(k, 0, w, false)
    })
  }

  run(k, [L, back.east], [0, back.east], (w) => {
    const door = hole(3.21, 0.96, 0.36, 2.98, 0.2)
    wing(
      k,
      w,
      base,
      [
        { x: 1.3, w: 1.05, lights: 2, head: 'peak' },
        { x: 4, w: 1.4, lights: 3, head: 'arch', ground: false },
        { x: 6.75, w: 1.05, lights: 2, head: 'peak' },
        { x: 9.7, w: 1.4, lights: 3, head: 'arch' },
        { x: 12.6, w: 1.05, lights: 2, head: 'peak' },
      ],
      { extra: [door] }
    )
    roundHead(k, 3.21, 2.5, 0.48, 0.48, 0.2, brick, lining)
    glazedArch(k, 3.21, 0.96, 0.36, 2.5, -0.19)
    for (const [r, t, z] of [
      [0.48, 0.14, 0.02],
      [0.62, 0.08, 0.05],
    ])
      archRing(k, 3.21, 2.5, r, r, t, z, moulded)
    // The wider round head over this door shows in the 2015 photograph.
    k.box(3.21, 3.62, 0.03, 1.8, 0.1, 0.18, moulded)
    downpipe(k, 8.2, base, string2 - 0.3)
  })
}

function gables(k: Kit, base: number) {
  // East end: plain bright brick, from the garden corner on the left to the street.
  run(k, [0, back.east], [0, front], (w) => {
    brickFace(k, 0, w, base, eaves, brick)
    course(k, 0, w, string1, 0.12)
    course(k, 0, w, string2, 0.14)
    parapet(k, endLine(w), eaves - 0.01, 0.34, moulded)
    bullseye(k, w / 2 - 0.35, 10.9)
    downpipe(k, w - 0.62, base, 6.5)
    for (const x of [0.36, w - 0.36]) kneeler(k, x)
  })
  run(k, [R, front], [R, back.west], (w) => {
    // The roof of the link to Emmanuel House covers the foot of the lower window.
    const up = hole(3.35, 1.1, 5.35, 6.35),
      top = hole(3.5, 1.24, 7.62, 8.86),
      door = hole(6.24, 0.95, 0.5, 2.7, 0.18)
    brickFace(k, 0, w, base, 9.4, brick, [up, top, door])
    casement(k, up, 2, 1, 2)
    casement(k, top, 3, 2, 2)
    surround(k, top)
    ledge(k, top.x, top.w, top.sill, false)
    k.box(door.x, 1.6, -0.16, 0.95, 2.2, 0.07, '#3c3a35')
    for (const y of [1.05, 2.05])
      for (const s of both) k.box(door.x + s * 0.22, y, -0.12, 0.3, 0.72, 0.02, '#4a4841')
    k.box(door.x, 2.8, 0.03, 1.2, 0.2, 0.12, moulded)
    course(k, 0, 1.3, string1, 0.14)
    course(k, 0, w, string2, 0.14)
    parapet(k, endLine(w), 9.39, 0.34, moulded)
    bullseye(k, w / 2 + 0.5, 11, 0.21)
    for (const x of [0.36, w - 0.36]) kneeler(k, x)
  })
  // Curved party walls lift the middle roof above both wings.
  for (const [u, flip] of [
    [L, 1],
    [M, -1],
  ]) {
    const ends: [UV, UV] = [
      [u, back.middle],
      [u, middle],
    ]
    if (flip < 0) ends.reverse()
    run(k, ...ends, (w) => parapet(k, shaped(w), eaves - 0.2, 0.36, lead))
  }
}
/** Straight rakes between a short pier over each corner. */
const endLine = (w: number): UV[] => [
  [0, 10.12],
  [0.72, 10.12],
  [w / 2, wingRidge + 0.36],
  [w - 0.72, 10.12],
  [w, 10.12],
]
function kneeler(k: Kit, x: number) {
  k.box(x, (eaves + 10.1) / 2, -0.12, 0.74, 10.1 - eaves, 0.42, brick)
  k.box(x, 10.02, -0.12, 0.86, 0.1, 0.54, moulded)
  k.box(x, 10.13, -0.12, 0.96, 0.12, 0.64, moulded)
  k.box(x, 10.24, -0.12, 0.76, 0.1, 0.46, moulded)
}
/** Two quarter curves on either side of the ridge. */
function shaped(w: number): UV[] {
  const side: UV[] = [
    [0, high + 0.5],
    [0.36, high + 0.5],
    [0.5, 11.22],
    [0.8, 11.56],
    [1.25, 11.84],
    [1.75, 12.12],
    [2.2, 12.52],
    [2.62, 13.06],
    [3.02, 13.66],
    [3.42, 14.2],
    [3.82, 14.56],
  ]
  return [...side, ...side.map(([x, y]): UV => [w - x, y]).reverse()]
}

function roofs(k: Kit) {
  const mid = (middle + back.middle) / 2
  for (const [a, b, depth] of [
    [[L, middle], [M, middle], mid - middle],
    [[M, back.middle], [L, back.middle], back.middle - mid],
  ] as [UV, UV, number][])
    run(k, a, b, (w) =>
      cover(
        k,
        [
          [0.2, high - 0.06, 0.24],
          [w - 0.2, high - 0.06, 0.24],
          [w - 0.2, ridge, -depth],
          [0.2, ridge, -depth],
        ],
        tiles
      )
    )
  // Orange crested ridge, bright against the brown tiles.
  k.box((L + M) / 2, ridge + 0.02, -mid, M - L - 0.6, 0.14, 0.24, '#b4623f')
  const n = 48
  for (let i = 0; i < n; i++)
    k.box(L + 0.5 + ((M - L - 1) * (i + 0.5)) / n, ridge + 0.13, -mid, 0.2, 0.1, 0.06, '#b4623f')
  for (const [a, b, v] of [
    [0, L, 6.17],
    [M, R, 6.17],
  ])
    k.box((a + b) / 2, wingRidge + 0.01, -v, b - a, 0.12, 0.26, '#5d483e')
  // The west wing is a little deeper than the slopes of its two fronts.
  k.box((M + R) / 2, wingRidge - 0.03, -6.35, R - M, 0.06, 0.5, darkLead)
  chimney(k, L + 0.5, -5.7, 1, 1.4, 9.8, 15.6, [3, 3])
  chimney(k, M + 0.62, -4.5, 1.15, 1.3, 9.6, 16.05, [3, 4])
  chimney(k, M + 0.72, -8, 1.35, 1.6, 9.6, 16.05, [4, 4])
  chimney(k, R - 0.5, -6.35, 0.9, 1.35, 11, 13.9, [0, 3])
}

function onGround(k: Kit) {
  // Paved strip between the railings and the wall, then the way in at the gate.
  const strip = (u0: number, u1: number, v0: number, v1: number, y: number, tint: string) =>
    k.convexGround(
      [
        [u0, -v1],
        [u0, -v0],
        [u1, -v0],
        [u1, -v1],
      ],
      y,
      tint
    )
  strip(-0.1, 42.9, railLine - 0.1, front + 0.1, 0.012, 'flags:#cfc6b6')
  strip(-3.72, -0.05, 0.62, 3.7, 0.01, 'setts:#b9b0a2')
  streetRailings(k, -0.1, R, [
    [8.2, 9.9],
    [35.5, 36.6],
  ])
  for (const { u, v } of gatePiers) ballPier(k, u, -v, pier.w, pier.h)
  // Dark boarded leaf, standing open along the end wall.
  const { u, from, to, h } = gateLeaf,
    c = -(from + to) / 2,
    d = to - from
  k.box(u, h / 2 + 0.06, c, 0.07, h, d, '#34352f')
  for (let i = 1; i < 11; i++)
    k.box(u - 0.037, h / 2 + 0.06, -from - (d * i) / 11, 0.006, h - 0.1, 0.014, '#1f201c')
  for (const y of [0.4, h - 0.3]) k.box(u - 0.05, y, c, 0.04, 0.12, d - 0.06, '#2c2d28')
  for (const v of [front - 0.35, front - 0.68])
    k.box(9.83, v > front - 0.5 ? 0.16 : 0.08, -v, 1.5, 0.16, 0.36, 'portland:#a89d8b')
}

function hostelMass(k: Kit, site: Feature) {
  const [x, z] = hostel.origin,
    level = foundationLevel(site)
  let base = 0
  if (k.scope === 'district')
    base = Math.min(
      ...[
        [hostel.at(0, front), hostel.at(R, front)],
        [hostel.at(R, back.west), hostel.at(0, back.east)],
      ].map(([a, b]) => wallProfile(a, b, level, -0.12).base)
    )
  k.at(x, 0, z, hostel.yaw, () => {
    streetFront(k, base)
    gardenFront(k, base)
    gables(k, base)
    roofs(k)
    // Stone steps at the two garden doors.
    for (const [u, v] of [
      [doorBay.u, back.bay],
      [11.19, back.east],
    ])
      for (let i = 0; i < 3; i++)
        k.box(u, 0.3 - i * 0.12 - 0.15, -v - 0.12 - i * 0.26, 1.5 + i * 0.2, 0.3, 0.28, 'portland:#a89d8b')
    if (k.scope === 'district') terrain(k, () => onGround(k))
  })
  return true
}

export default {
  id: 'w161131065',
  name: 'The Hostel, Emmanuel College',
  view: [619.6, -48.3, 607.2, -49.4, 5.5],
  mass: hostelMass,
} satisfies BuildingDetail
