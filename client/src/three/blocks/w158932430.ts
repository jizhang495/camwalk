import type { Kit } from '../kit'
import {
  along,
  both,
  chimney,
  door,
  downpipe,
  flat,
  front,
  gutter,
  leanTo,
  paned,
  plain,
  plinth,
  sheet,
  tiled,
  type Front,
  type Hole,
  type P2,
  type Section,
  type V3,
} from '../regional/castleEndTimber'
import { pantiles } from '../regional/memorialCourt'
import {
  flatArch,
  flushDoor,
  hoodedDoor,
  iron,
  leaded,
  opening,
  rake,
  sash,
  slates,
  stepped,
  type SashPlan,
} from '../regional/northamptonRange'
import { screen } from '../regional/pythagorasYardEdges'
import type { BuildingDetail } from './types'

// 32 to 38 Northampton Street, two old houses in one outline. Numbers 32 to 36 are
// a plastered timber range under a mansard, 37 and 38 a pair of painted brick.
// https://britishlistedbuildings.co.uk/101331894-32-38-northampton-street-cambridge-castle-ward
// https://commons.wikimedia.org/wiki/File:32-38_Northampton_Street,_Cambridge.jpg (16 October 2021)
// https://www.geograph.org.uk/photo/6822872 (9 July 2016, doors 32 to 36)
// https://www.geograph.org.uk/photo/5711614 (19 March 2018, from the junction)
//
// Places along the front were fitted to the 2016 and 2021 views, to about 0.15 m.
// The pink range really stands about 0.6 m lower than the white pair. The ground
// of the map is level here, so the model takes up that step between the two
// houses: the pink eaves are 0.25 m too low and the white floor is 0.15 m too high.
// The garden sides, the west gable and the last 3 m of the front are estimates.
//
// The frame runs along the front from the east corner. The houses meet at `joint`.
const joint = 21,
  end = 30.52,
  notch = 19.2
const pink = '#f6e2d8',
  shelf = '#eeddd1',
  limed = 'paintedStock:#e8e4e1',
  brown = 'slate:#cdb09a',
  clay = 'pantile:#95786d',
  slate = 'slate:#d8cdbd',
  gault = 'stock:#b9b6aa',
  redBrick = 'stock:#c49a8a'

// Front to back: [z, y].
const mansard: Section = [
  [0.16, 4.5],
  [-1, 6.5],
  [-2.9, 7.6],
  [-10.3, 4.12],
]
const pair = { eaves: 5.05, ridge: 7.1, z: -3.3, back: -8.38, foot: 4.22 }
const slope = (z: number) =>
  z > pair.z
    ? pair.ridge + ((pair.eaves - pair.ridge) * (z - pair.z)) / -pair.z
    : pair.ridge + ((pair.foot - pair.ridge) * (z - pair.z)) / (pair.back - pair.z)

const pinkSashes: SashPlan[] = [
  { x: 2, y: 2.8, w: 1, h: 1.58, cols: 3, rows: 4, drape: 'sides' },
  { x: 4.95, y: 2.8, w: 1, h: 1.58, cols: 3, rows: 4 },
  { x: 9.15, y: 2.8, w: 1.02, h: 1.58, cols: 3, rows: 4, drape: 'net' },
  { x: 13.4, y: 2.76, w: 1.1, h: 1.64, cols: 3, rows: 4, drape: 'net' },
  { x: 16.65, y: 2.82, w: 1.08, h: 1.56, cols: 3, rows: 4, drape: 'sides' },
  { x: 18.75, y: 2.8, w: 1.22, h: 1.6, cols: 4, rows: 4, drape: 0.55 },
  ...[
    [1.75, 1.05],
    [5.65, 1.05],
    [9, 1.25],
    [13.8, 1.15],
    [18.65, 1.22],
  ].map(
    ([x, w], i): SashPlan => ({
      x,
      y: 0.52,
      w,
      h: 1.64,
      cols: 4,
      rows: 4,
      shelf,
      drape: i % 2 ? 'net' : 'sides',
    })
  ),
]
// The numbers of 32 and 33 cannot be read in the photographs.
const pinkDoors = [
  { x: 2.95, hinge: 1 },
  { x: 4.25, hinge: -1 },
  { x: 10.8, hinge: 1, number: '34' },
  { x: 12.2, hinge: -1, number: '35' },
  { x: 16.55, hinge: 1, number: '36' },
]
const dormers = [3.15, 5.95, 9.6, 14, 18.55]

function pinkRange(f: Front, foot: number) {
  const { k, grade } = f
  const doors = pinkDoors.map((d) => ({ ...d, w: 0.84, head: 1.9, foot: Math.max(0, grade(d.x)) + 0.05 }))
  plain(k, 0, joint, foot, 4.55, 0, pink, [
    ...pinkSashes.map(opening),
    ...doors.map((d): Hole => ({ x: d.x, y: d.foot - 0.02, w: d.w + 0.1, h: d.head - d.foot + 0.07 })),
  ])
  for (const s of pinkSashes) sash(k, s)
  for (const d of doors) hoodedDoor(k, d)

  // Plain tiles below the break, pantiles above and on the long slope behind
  const [[z0, y0], [z1, y1], [z2, y2], [z3, y3]] = mansard
  const skew = (z: number) => -0.05 + 0.0388 * z
  tiled(
    k,
    [
      [skew(z0), y0, z0],
      [joint, y0, z0],
      [joint, y1, z1],
      [skew(z1), y1, z1],
    ],
    brown,
    { open: [0, 3] }
  )
  const lip = z1 + 0.09
  pantiles(
    k,
    [
      [skew(z1), y1 + 0.03, lip],
      [joint, y1 + 0.03, lip],
      [joint, y2 + 0.03, z2],
      [skew(z2), y2 + 0.03, z2],
    ],
    clay
  )
  const cut = -6.5,
    yCut = y2 + ((y3 - y2) * (cut - z2)) / (z3 - z2)
  pantiles(
    k,
    [
      [notch + 0.05, y3, z3],
      [skew(z3), y3, z3],
      [skew(z2), y2 + 0.03, z2],
      [notch + 0.05, y2 + 0.03, z2],
    ],
    clay
  )
  pantiles(
    k,
    [
      [joint, yCut, cut],
      [notch + 0.05, yCut, cut],
      [notch + 0.05, y2 + 0.03, z2],
      [joint, y2 + 0.03, z2],
    ],
    clay
  )
  k.rod(skew(z2), y2 + 0.07, z2, joint, y2 + 0.07, z2, 0.11, 'matte:#5f463d', 7)
  // Lead over the break, and the dark board and gutter under the tiles
  k.box(joint / 2 - 0.05, y1 - 0.03, z1 + 0.045, joint, 0.19, 0.03, leaded, -0.53)
  k.box(joint / 2, y0 - 0.02, 0.09, joint, 0.03, 0.2, 'matte:#2b2622')
  gutter(k, -0.05, joint - 0.04, y0 - 0.05, 0.22)
  for (let x = 0.5; x < joint; x += 1.02) k.rod(x, y0 - 0.1, 0.22, x, y0 - 0.2, 0.01, 0.011, iron, 5)
  for (const x of [7.35, 17.3]) {
    downpipe(k, x, y0 - 0.08, foot, 0.01, 0.22)
    for (const y of [1.3, 2.75, 4]) k.cyl(x, y, 0.08, 0.055, 0.055, 0.07, iron, 8)
  }

  dormers.forEach((x, i) =>
    flat(k, mansard, {
      x,
      w: 1,
      sill: 5.16,
      head: 6.36,
      cheek: leaded,
      tint: brown,
      cover: 'metal:#8e959a',
      fall: 0.09,
      paint: (z) =>
        sash(
          k,
          { x, y: 5.15, w: 0.98, h: 1.2, cols: 4, rows: 4, drape: i === 3 ? 0.4 : undefined },
          z + 0.1,
          0.075
        ),
    })
  )

  // East gable, the garden side and the walls of the notch behind the joint
  along(k, [-0.39, -10.06], [0, 0], (v) =>
    sheet(
      k,
      [
        [0, foot],
        [v, foot],
        [v, y0 + 0.2],
        [v + z1, y1 - 0.03],
        [v + z2, y2 - 0.01],
        [0, y3 + 0.09],
      ],
      0,
      pink
    )
  )
  along(k, [notch, -10.08], [-0.39, -10.06], (v) => {
    const lights = [1.6, 5.4, 9.3, 13.2, 17.4],
      ways = [3.4, 11.2, 15.2]
    plain(k, 0, v, foot, y3 + 0.1, 0, pink)
    for (const x of lights) paned(k, x, 1.05, 1.1, 1.15, { lights: 2, cols: 1, rows: 3 })
    for (const x of ways) door(k, x, 0, 0.84, 1.95, 'enamel:#12241f', { kind: 'half' })
    gutter(k, 0, v, y3 - 0.06, 0.24)
    downpipe(k, 7.4, y3 - 0.1, foot, 0.01, 0.24)
  })
  along(k, [notch, cut + 0.1], [notch, -10.08], (v) =>
    sheet(
      k,
      [
        [0, foot],
        [v, foot],
        [v, y3 + 0.08],
        [0, yCut + 0.02],
      ],
      0,
      pink
    )
  )
  along(k, [joint, cut + 0.1], [notch, cut + 0.1], (v) => plain(k, 0, v, 1.8, yCut + 0.02, 0, pink))
  leanTo(
    k,
    [
      [notch, cut + 0.1],
      [21.51, cut + 0.1],
      [21.51, -10.18],
      [notch, -10.1],
    ],
    2.75,
    2.1,
    foot,
    pink,
    slate
  )
  stacks(k)
}

function stacks(k: Kit) {
  const [, , [z, ridge]] = mansard
  // Three plain stacks on the ridge. The one over number 34 keeps a low pot.
  for (const x of [8.1, 13, 18.4]) {
    chimney(k, { x, z, w: 0.82, d: 1.05, foot: ridge - 0.75, top: 8.42, pots: [0, 0], tint: gault })
    k.box(x, ridge - 0.33, z + 0.55, 0.98, 0.34, 0.03, leaded, -0.52)
    for (const s of both) k.box(x + s * 0.425, ridge - 0.02, z, 0.02, 0.24, 1.12, leaded)
  }
  k.cyl(13.05, 8.5, z + 0.2, 0.11, 0.13, 0.2, 'matte:#8b6a52', 10)
  aerial(k, 18.2, 8.2, z + 0.3, 1.9)
  aerial(k, 12.75, 8.2, z + 0.4, 1.7)
}
/** Aerial on a mast, as photographed in 2021. */
function aerial(k: Kit, x: number, y: number, z: number, tall: number) {
  const steel = 'metal:#8d9296',
    top = y + tall
  k.rod(x, y, z, x, top, z, 0.016, steel, 5)
  k.rod(x - 0.15, top - 0.12, z, x + 0.75, top + 0.02, z, 0.011, steel, 4)
  for (let i = 0; i < 7; i++) {
    const u = x - 0.1 + i * 0.13,
      v = top - 0.11 + i * 0.02,
      s = 0.24 - i * 0.012
    k.rod(u, v, z - s, u, v, z + s, 0.007, steel, 4)
  }
}

const limedSashes: SashPlan[] = [
  { x: 22.2, y: 0.66, w: 0.96, h: 1.68, cols: 4, rows: 4, drape: 'sides' },
  { x: 22.22, y: 3.12, w: 0.98, h: 1.72, cols: 4, rows: 4, drape: 'sides' },
  { x: 27.1, y: 0.64, w: 1.06, h: 1.7, cols: 4, rows: 4, drape: 'sides' },
  { x: 27.1, y: 3.1, w: 1.1, h: 1.74, cols: 3, rows: 4, drape: 'net' },
]
const limedDoors = [
  { x: 23.6, hinge: -1, number: '37' },
  { x: 25.6, hinge: -1, number: '38' },
]

function limedPair(f: Front, foot: number) {
  const { k, grade } = f
  const doors = limedDoors.map((d) => ({ ...d, w: 0.82, head: 1.97, foot: Math.max(0, grade(d.x)) + 0.1 }))
  const holes = doors.map((d): Hole => ({ x: d.x, y: d.foot - 0.02, w: d.w, h: d.head - d.foot + 0.02 }))
  plain(k, joint, end, foot, pair.eaves - 0.02, 0, limed, [...limedSashes.map(opening), ...holes])
  for (const s of limedSashes) {
    sash(k, s)
    if (s.y < 2) flatArch(k, s.x, s.y + s.h + 0.02, s.w, '#cbc6c2')
  }
  doors.forEach((d, i) => {
    const { x, w, y, h } = { ...holes[i] }
    for (const s of both) k.box(x + s * (w / 2 + 0.01), y + h / 2, -0.08, 0.02, h, 0.16, limed)
    k.box(x, y + h + 0.01, -0.08, w, 0.02, 0.16, limed)
    flushDoor(k, d)
    flatArch(k, x, d.head + 0.02, w, '#cbc6c2')
  })
  plinth(
    k,
    f,
    joint,
    end,
    0,
    0.34,
    holes.map(({ x, w }): P2 => [x - w / 2, x + w / 2]),
    'matte:#2b2c2e'
  )
  // Two meter boxes between the doors, the lamp above them and its cable
  for (const x of [24.32, 24.86]) {
    const y = grade(x) + 0.55
    k.box(x, y, 0.13, 0.51, 0.58, 0.26, '#dcd6cf')
    k.box(x, y + 0.03, 0.263, 0.49, 0.012, 0.006, '#a9a49e')
    k.box(x, y + 0.24, 0.263, 0.035, 0.035, 0.008, '#8b8781')
    k.box(x + 0.1, y - 0.4, 0.05, 0.035, 0.3, 0.035, iron)
  }
  k.box((21.6 + end) / 2, 2.52, 0.012, end - 21.6, 0.014, 0.014, '#8f8b86')
  k.box(21.62, 1.7, 0.012, 0.014, 1.65, 0.014, '#8f8b86')
  k.box(24.55, 2.72, 0.09, 0.11, 0.1, 0.1, iron)
  k.box(24.55, 2.56, 0.13, 0.17, 0.1, 0.09, iron, 0.5)

  // Slates that lap a little over the lower eaves of the pink range
  const { eaves, ridge, z, back, foot: low } = pair
  const out = 0.27,
    lip = slope(out)
  slates(
    k,
    [
      [joint - 0.07, lip, out],
      [end + 0.06, lip, out],
      [end + 0.06 + 0.0758 * z, ridge, z],
      [joint - 0.07, ridge, z],
    ],
    slate
  )
  slates(
    k,
    [
      [end + 0.06 + 0.0758 * back, low, back],
      [joint - 0.02, low, back],
      [joint - 0.02, ridge, z],
      [end + 0.06 + 0.0758 * z, ridge, z],
    ],
    slate
  )
  const cap = end + 0.06 + 0.0758 * z
  for (let i = 0, n = 20; i < n; i++) {
    const a = joint + ((cap - joint) * i) / n,
      b = joint + ((cap - joint) * (i + 1)) / n
    k.rod(a, ridge + 0.03, z, b - 0.02, ridge + 0.03, z, 0.085, 'slate:#8d8a84', 6)
  }
  k.box((joint + end) / 2, lip - 0.045, 0.15, end - joint + 0.1, 0.05, 0.26, 'matte:#26231f')
  gutter(k, joint - 0.1, end + 0.05, lip - 0.04, out + 0.05)
  moss(k)

  // The west gable, the garden side and the short return beside the notch
  along(k, [end, 0], [29.9, -8.18], (v) => {
    sheet(
      k,
      [
        [0, foot],
        [v, foot],
        [v, slope(-8.18) - 0.03],
        [-z, ridge - 0.03],
        [0, eaves - 0.03],
      ],
      0,
      limed
    )
    for (const [a, b] of [
      [
        [-0.25, lip],
        [-z, ridge],
      ],
      [
        [-z, ridge],
        [v + 0.18, low],
      ],
    ] as [P2, P2][])
      rake(k, [a[0], a[1] - 0.045], [b[0], b[1] - 0.045], 0.03, 0.06, 0.07, '#8a857c')
    k.box(v / 2, foot + (0.34 - foot) / 2, 0.011, v, 0.34 - foot, 0.022, 'matte:#2b2c2e')
  })
  along(k, [29.9, -8.18], [joint, -7.98], (v) => {
    plain(k, 0, v, foot, slope(-8.18), 0, limed)
    for (const x of [1.6, 6.4]) {
      paned(k, x, 0.95, 1.05, 1.25, { lights: 2, cols: 1, rows: 3 })
      paned(k, x, 2.9, 0.95, 0.95, { lights: 2, cols: 1, rows: 2 })
    }
    door(k, 4, 0, 0.84, 1.95, 'enamel:#12241f', { kind: 'half' })
    gutter(k, -0.05, v, low - 0.06, 0.26)
  })
  along(k, [joint, -7.98], [joint, -6.35], (v) =>
    sheet(
      k,
      [
        [0, foot],
        [v, foot],
        [v, slope(-6.35) - 0.02],
        [0, slope(-7.98) - 0.02],
      ],
      0,
      limed
    )
  )
  party(k)
}

// The brick gable of the mansard stands above the slates, with its verge board,
// stepped lead and the broadest stack of the range.
function party(k: Kit) {
  along(k, [joint + 0.015, 0], [joint + 0.015, -6.4], (v) => {
    const line: P2[] = [
      [0, 4.7],
      [1, 6.47],
      [2.9, 7.6],
      [v, 5.94],
    ]
    sheet(k, [[0, 4], [v, 4], ...line.slice().reverse()], 0, redBrick)
    rake(k, [0.1, 4.86], [1.02, 6.5], 0.02, 0.14, 0.06, 'matte:#8f7c63')
    rake(k, [0.9, 6.52], [2.45, 7.42], 0.03, 0.09, 0.08, 'matte:#6a4a40')
    rake(k, [3.9, 7.16], [v, 5.99], 0.03, 0.09, 0.08, 'matte:#6a4a40')
    stepped(k, [0.5, slope(-0.5)], [2.45, slope(-2.45)], 0.014)
    stepped(k, [2.45, slope(-2.45)], [3.3, slope(-3.3)], 0.014)
    stepped(k, [3.3, slope(-3.3)], [v, slope(-v)], 0.014)
  })
  // White return of the taller wall beside the pink eaves
  along(k, [joint - 0.004, -0.55], [joint - 0.004, 0.0], (v) =>
    sheet(
      k,
      [
        [0, 4.2],
        [v, 4.2],
        [v, slope(0) - 0.02],
        [0, slope(-v) - 0.02],
      ],
      0,
      limed
    )
  )
  const x = joint - 0.45,
    z = -3.18
  chimney(k, { x, z, w: 0.94, d: 1.46, foot: 5.9, top: 9.05, pots: [0, 0], tint: gault })
  k.box(x, 8.02, z, 1.02, 0.15, 1.54, gault)
  k.box(x - 0.02, 7.12, z + 0.745, 0.9, 0.3, 0.03, leaded, -0.5)
}

// Cushions of moss on the north slope, thickest towards the west end.
function moss(k: Kit) {
  const tones = ['matte:#5b6138', 'matte:#4d4632', 'matte:#6e7440']
  for (let i = 0; i < 150; i++) {
    const u = ((i * 0.618034) % 1) ** 0.75,
      t = ((i * 0.754877 + 0.13) % 1) * 0.92 + 0.03,
      z = 0.2 - t * 3.4,
      size = 0.035 + 0.018 * ((i * 7) % 4)
    k.box(joint + 0.6 + u * 8.6, slope(z) + 0.006, z, size * 1.3, 0.04, size, tones[(i * 5) % 3], 0.55, i * 1.7)
  }
}

/** Plastered screen wall from the east corner towards the street, swept down at its end. */
function wing(k: Kit, foot: number) {
  const { thick, out, high, low } = screen
  const profile: P2[] = [[0, high]]
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * (Math.PI / 2)
    profile.push([out - 0.42 * (1 - Math.sin(a)), high - (high - low) * (1 - Math.cos(a))])
  }
  const ring: P2[] = [[0, foot], [out, foot], ...profile.slice().reverse()]
  along(k, [thick, out], [thick, 0], (v) =>
    sheet(
      k,
      ring.map(([u, y]): P2 => [v - u, y]),
      0,
      pink
    )
  )
  along(k, [0, out], [thick, out], (v) => plain(k, 0, v, foot, low, 0, pink))
  along(k, [0, 0], [0, out], () => {
    sheet(k, ring, 0, pink)
    for (let i = 1; i < profile.length; i++)
      rake(k, profile[i - 1], profile[i], -thick / 2, 0.06, thick + 0.08, '#6f675f')
  })
}

const model: BuildingDetail = {
  id: 'w158932430',
  name: '32 to 38 Northampton Street',
  aliases: ['32 Northampton Street', '36 Northampton Street', '37 Northampton Street', '38 Northampton Street'],
  view: [-388, -668, -371, -663.2, 3.2],
  mass(k, site) {
    front(k, site, 4, 0, (f) => {
      const foot = Math.min(f.base, -0.5)
      pinkRange(f, foot)
      limedPair(f, foot)
      wing(k, foot)
    })
    return true
  },
}

export default model
