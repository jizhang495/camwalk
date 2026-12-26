import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  door,
  front,
  gabled,
  paned,
  plain,
  tiled,
  type Front,
  type P2,
  type Section,
  type V3,
} from '../regional/castleEndTimber'
import {
  arched,
  barnack,
  box,
  buff,
  buttress,
  clunch,
  courses,
  facet,
  fieldstone,
  gardenDoor,
  gothic,
  greyed,
  jambs,
  leadHip,
  lumps,
  masonry,
  paleLead,
  patina,
  pierced,
  quarries,
  quoins,
  restored,
  slabs,
  squared,
  stones,
  trefoil,
  weathered,
  type Stage,
} from '../regional/oldHallMasonry'
import type { BuildingDetail } from './types'

// The School of Pythagoras, a stone hall of about 1200 raised over an
// undercroft. The west end and its buttresses are of about 1374 and the roof is
// 19th-century. St John's College converted it for its archive in 2012 to 2014.
// https://britishlistedbuildings.co.uk/101126114-school-of-pythagoras-cambridge-castle-ward
// https://www.british-history.ac.uk/rchme/cambs/pp358-391 (monument 292, every wall)
// https://www.geograph.org.uk/photo/2557450 (28 April 2007, the lawn front from above)
// https://www.geograph.org.uk/photo/742893 (29 March 2008, lawn front and south corner)
// https://www.geograph.org.uk/photo/742924 (29 March 2008, west end and Merton Hall)
// https://www.geograph.org.uk/photo/7796803 (27 April 2024, canted bay from the drive)
//
// The plan keeps the mapped outline, which is about 1 m wider than the RCHM
// plan. Heights are fitted to the photographs and to the 2022 survey ridge.
// The north-east end and most of the yard side have no dated modern photograph.
// They follow the RCHM text of 1959. The mapped steps give the yard door.
// The canted bay is not on the RCHM plan and its date is not established.
const W = 22.14, // along the lawn
  D = 10.22,
  head = 7.2,
  crest = 11.7,
  lip = 0.35,
  eave = 6.89,
  mid = -D / 2,
  hip0 = 4.7,
  hip1 = 17.25,
  string = 4.05

const joints = 'plaster:#93836a', // mortar between small squared blocks
  tile = 'slate:#c6ad96',
  ridgeTile = 'slate:#b39680',
  boards = 'matte:#3a2a22',
  black = 'enamel:#1a1c1d',
  white = '#f2f0ea',
  ashlar = 'portland:#e9dcbd'

// Heights of the four roof slopes. The old battens sag towards the middle.
const pitch = (crest - eave) / (lip - mid),
  hipPitch = (crest - eave) / (hip0 + lip)
const roofY = (x: number, z: number) =>
  eave +
  Math.min(
    pitch * (lip - z),
    pitch * (z + D + lip),
    hipPitch * (x + lip),
    ((crest - eave) / (W + lip - hip1)) * (W + lip - x)
  )
const sag = (x: number, z: number) =>
  0.07 *
  Math.max(0, (roofY(x, z) - eave) / (crest - eave)) *
  (Math.sin((Math.PI * (x + lip)) / (W + 2 * lip)) + 0.2 * Math.sin(1.9 * x))

function roof(k: Kit) {
  const s: V3 = [-lip, eave, lip],
    e: V3 = [W + lip, eave, lip],
    n: V3 = [W + lip, eave, -D - lip],
    w: V3 = [-lip, eave, -D - lip],
    a: V3 = [hip0, crest, mid],
    b: V3 = [hip1, crest, mid]
  tiled(k, [s, e, b, a], tile, { open: [0], dip: sag })
  tiled(k, [n, w, a, b], tile, { open: [0], dip: sag })
  tiled(k, [w, s, a], tile, { open: [0], dip: sag })
  tiled(k, [e, n, b], tile, { open: [0], dip: sag })
  for (let i = 0; i < 8; i++) {
    const x = (t: number) => hip0 + ((hip1 - hip0) * t) / 8
    const y = (t: number) => crest - sag(x(t), mid) + 0.01
    k.rod(x(i), y(i), mid, x(i + 1), y(i + 1), mid, 0.1, ridgeTile, 8)
  }
  // Lichen, moss and replacement tiles speckle the two long slopes most.
  const fall = Math.hypot(crest - eave, lip - mid),
    drop = (crest - eave) / fall,
    out = (lip - mid) / fall
  const face = (side: number) => (x: number, z: number) => {
    const y = eave + pitch * (side > 0 ? lip - z : z + D + lip)
    return roofY(x, z) > y - 0.004
  }
  patina(k, [-lip, crest, mid], [1, 0, 0], [0, -drop, out], W + 2 * lip, fall, 540, {
    on: face(1),
    dip: sag,
    seed: 2,
  })
  patina(k, [-lip, crest, mid], [1, 0, 0], [0, -drop, -out], W + 2 * lip, fall, 290, {
    on: face(-1),
    dip: sag,
    seed: 5,
  })
  const west = Math.hypot(crest - eave, hip0 + lip)
  patina(
    k,
    [hip0, crest, lip],
    [0, 0, -1],
    [-(hip0 + lip) / west, -(crest - eave) / west, 0],
    D + 2 * lip,
    west,
    230,
    {
      on: (x, z) => roofY(x, z) > eave + hipPitch * (x + lip) - 0.004,
      dip: sag,
      seed: 8,
    }
  )
  // Bonnet tiles on the hip over the lawn path, pale lead on the other three.
  const steps = 26
  for (let i = 0; i < steps; i++) {
    const p = (t: number): V3 => [
      s[0] + ((a[0] - s[0]) * t) / steps,
      s[1] + ((a[1] - s[1]) * t) / steps,
      s[2] + ((a[2] - s[2]) * t) / steps,
    ]
    const q = p(i),
      r = p(i + 1.12)
    k.rod(q[0], q[1] + 0.045, q[2], r[0], r[1] + 0.005, r[2], 0.085, i % 3 ? tile : 'slate:#b8a48c', 6)
  }
  leadHip(k, e, b, [s, n])
  leadHip(k, n, b, [w, e])
  leadHip(k, w, a, [n, s])
  // Dark boarding closes the eaves underneath.
  const under = (p: V3, q: V3, r: P2, t: P2) =>
    facet(
      k,
      [
        [p[0], p[1] - 0.05, p[2]],
        [q[0], q[1] - 0.05, q[2]],
        [r[0], head - 0.06, r[1]],
        [t[0], head - 0.06, t[1]],
      ],
      [0, -1, 0],
      'matte:#2c2420'
    )
  under(s, e, [W, 0], [0, 0])
  under(n, w, [0, -D], [W, -D])
  under(w, s, [0, 0], [0, -D])
  under(e, n, [W, -D], [W, 0])
  const g = eave - 0.05
  for (const [p, q] of [
    [s, e],
    [w, s],
    [e, n],
  ] as const)
    k.rod(p[0], g, p[2], q[0], g, q[2], 0.05, black, 6)
  // A pale conductor tape runs down the yard slope beside the canted bay.
  k.rod(7.9, crest, mid, 7.55, eave + 0.05, -D - lip, 0.018, 'matte:#b9a57e', 4)
}

const lawn: Section = [
  [lip, eave],
  [mid, crest],
  [-D - lip, eave],
]
// Boarded gablets in the tiles. Those over the lawn hold black louvres.
function louvres(k: Kit, x: number, z: number, w: number, sill: number, top: number) {
  k.box(x, (sill + top) / 2, z + 0.012, w - 0.1, top - sill, 0.02, '#120e0c')
  const n = Math.round((top - sill) / 0.1)
  for (let i = 0; i < n; i++)
    k.box(x, sill + ((top - sill) * (i + 0.5)) / n, z + 0.05, w - 0.12, 0.018, 0.12, boards, 0.62)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.04), (sill + top) / 2, z + 0.06, 0.08, top - sill, 0.14, boards)
  k.box(x, sill - 0.01, z + 0.08, w + 0.24, 0.03, 0.26, paleLead, 0.35)
}
function ventilator(k: Kit, x: number, section = lawn, sill = 8.98) {
  const top = sill + 0.62
  gabled(k, section, {
    x,
    w: 0.96,
    sill,
    head: top,
    rise: 0.56,
    span: [x - 0.54, x + 0.54],
    cheek: 'matte:#2b1f19',
    tint: tile,
    paint: (z) => {
      louvres(k, x, z, 0.94, sill, top)
      for (let i = 0; i < 4; i++)
        k.box(x, top + 0.07 + i * 0.11, z + 0.03, 0.92 - i * 0.23, 0.1, 0.02, i % 2 ? '#2f231c' : '#38291f')
      for (const s of [-1, 1])
        k.box(x + s * 0.3, top + 0.27, z + 0.12, 0.83, 0.1, 0.03, boards, 0, 0, -s * Math.atan2(0.56, 0.54))
      k.box(x, top + 0.64, z + 0.02, 0.2, 0.05, 0.4, paleLead)
    },
  })
}

// Upper stage, middle stage with its offset at the string course, then the
// deep foot over a moulded plinth.
const tall = (w: number, d: number): Stage[] => [
  { w: w + 0.24, d: d + 0.13, top: 0.28, cap: 0.14 },
  { w: w + 0.06, d, top: 2, cap: 0.45 },
  { w: w + 0.04, d: d * 0.76, top: 3.82, cap: 0.36 },
  { w, d: d * 0.52, top: 5.75, cap: 0.68 },
]
const pilaster = (d = 0.35): Stage[] => [{ w: 0.55, d, top: 3.12, cap: 0.48 }]

function loop(k: Kit, x: number, sill: number, h: number, ring: string) {
  const cut = box(x, sill, 0.17, h)
  jambs(k, cut, 0, 0.42, 'portland:#c2beae')
  k.box(x, sill + h / 2, -0.4, 0.17, h, 0.02, '#17181a')
  for (let i = 0; i < 4; i++)
    for (const s of [-1, 1]) {
      const w = 0.13 + 0.05 * ((i + (s > 0 ? 1 : 0)) % 2)
      k.box(x + s * (0.088 + w / 2), sill + (h * (i + 0.5)) / 4, 0.004, w, h / 4 - 0.02, 0.03, ring)
    }
  k.box(x, sill - 0.06, 0.006, 0.42, 0.11, 0.04, ring)
}
/** A relieving fan of thin stones over an opening. */
function fan(
  k: Kit,
  x: number,
  y: number,
  half: number,
  rise: number,
  tall: number,
  count: number,
  tints: string[]
) {
  for (let i = 0; i < count; i++) {
    const a = Math.PI * (0.14 + (0.72 * (i + 0.5)) / count)
    const u = half * Math.cos(a) * 1.08,
      v = rise * Math.sin(a)
    const lean = Math.atan2(u, half * 2.1)
    k.box(
      x + u + Math.sin(lean) * tall * 0.5,
      y + v + Math.cos(lean) * tall * 0.5,
      0.006,
      ((2 * half) / count) * 0.74,
      tall * (i % 2 ? 1 : 0.86),
      0.05,
      tints[i % tints.length],
      0,
      0,
      -lean
    )
  }
}

// Paired trefoiled lights and a pierced quatrefoil under one round arch. The
// older window keeps its worn dressings and a rough arch of thin stones.
function lancets(k: Kit, x: number, worn = false) {
  const trim = worn ? 'portland:#c9bd9e' : restored,
    shade = worn ? 'portland:#b9ad90' : 'portland:#ebe4ca'
  const outer = arched(x, 4.3, 0.57, 5.68, 0.57, 14)
  const inner = arched(x, 4.4, 0.42, 5.68, 0.43, 14)
  pierced(k, outer, 0.015, trim, [inner])
  jambs(k, outer, 0.015, 0.03, trim)
  jambs(k, inner, 0.015, worn ? 0.24 : 0.15, shade)
  if (worn) fan(k, x, 5.66, 0.55, 0.57, 0.17, 19, greyed)
  const z = worn ? -0.225 : -0.135
  const lights = [-1, 1].map((s) => trefoil(x + s * 0.21, 4.44, 0.15, 5.52))
  const eye: P2[] = []
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI * i) / 8,
      r = 0.075 * (1 + 0.32 * Math.cos(4 * a))
    eye.push([x + r * Math.cos(a), 5.92 + r * Math.sin(a)])
  }
  pierced(k, inner, z, worn ? 'portland:#ddcfae' : restored, [...lights, eye])
  for (const cut of [...lights, eye]) jambs(k, cut, z, 0.13, shade)
  for (const s of [-1, 1]) quarries(k, x + s * 0.21, 4.42, 0.31, 1.4, z - 0.14, 3, 9)
  k.box(x, 5.93, z - 0.14, 0.3, 0.26, 0.02, 'glass:#39434a')
  k.cyl(x, 5.04, z + 0.02, 0.045, 0.045, 1.0, restored, 8)
  k.box(x, 5.56, z + 0.025, 0.14, 0.07, 0.11, restored)
  k.box(x, 4.52, z + 0.025, 0.14, 0.07, 0.11, restored)
  k.box(x, 4.33, 0.03, 1.2, 0.11, 0.2, trim)
}

function screen(k: Kit, x: number, foot: number) {
  const z = -0.42,
    half = 1.27,
    spring = 2.46,
    rise = 0.62
  const line = arched(x, foot, half, spring, rise, 16)
  pierced(k, line, z - 0.03, 'glass:#2c3234')
  // Dark steel posts and rails, with a pair of doors between two side lights.
  const post = (u: number, w: number, top: number, low = foot) =>
    k.box(x + u, (low + top) / 2, z + 0.02, w, top - low, 0.09, black)
  const rail = (y: number, h: number, l = -half, r = half) =>
    k.box(x + (l + r) / 2, y, z + 0.02, r - l, h, 0.08, black)
  const arch = (u: number) => spring + rise * Math.sqrt(Math.max(0, 1 - (u / half) ** 2)) - 0.02
  for (const s of [-1, 1]) {
    post(s * (half - 0.04), 0.09, spring)
    post(s * 0.78, 0.08, arch(0.78))
    post(s * 0.035, 0.07, 1.86)
    post(s * 0.7, 0.09, 1.86)
    // Light blinds stand behind the narrow side panes.
    for (const [y, h] of [
      [0.32, 0.68],
      [1.36, 0.92],
      [2.1, 0.36],
    ])
      k.box(x + s * 1.0, y, z - 0.01, 0.34, h, 0.012, '#a5a292')
    k.box(x + s * 0.12, 0.85, z + 0.1, 0.025, 0.34, 0.035, 'metal:#a9aba8')
  }
  post(0, 0.05, arch(0), 1.95)
  rail(foot + 0.12, 0.24)
  rail(0.86, 0.1)
  rail(1.9, 0.1)
  rail(2.33, 0.055)
  for (let i = 0; i < 16; i++) {
    const p = line[i + 2],
      q = line[i + 3]
    k.rod(p[0], p[1] - 0.03, z + 0.02, q[0], q[1] - 0.03, z + 0.02, 0.045, black, 5)
  }
  fan(k, x, spring + 0.05, half, rise, 0.27, 40, greyed)
  k.box(x + 0.05, foot + 0.025, 0.32, 1.05, 0.07, 0.95, 'portland:#d1d5db', 0.05)
}

// Rubble laid in zones. The brown field stone ends in a ragged line below the
// string, where a few pale courses already begin.
function ragged(x0: number, x1: number, y: number): P2[] {
  const line: P2[] = []
  const n = Math.round((x1 - x0) / 0.42)
  for (let i = 0; i <= n; i++)
    line.push([x0 + ((x1 - x0) * i) / n, y + 0.13 * Math.sin(i * 2.3) + 0.08 * Math.sin(i * 5.1 + 1)])
  return line
}
function moulding(k: Kit, x0: number, x1: number, y = string) {
  k.box((x0 + x1) / 2, y + 0.02, 0.05, x1 - x0, 0.075, 0.14, barnack)
  k.box((x0 + x1) / 2, y - 0.045, 0.03, x1 - x0, 0.06, 0.09, 'portland:#c9c7b9')
}

function lawnFront(f: Front) {
  const { k, base, grade } = f
  const arch = arched(12.38, grade(12.4) - 0.02, 1.27, 2.46, 0.62, 16)
  const loops: [number, number, number][] = [
    [5.9, 0.62, 0.98],
    [9.1, 0.6, 1.0],
    [15.55, 0.6, 1.0],
    [18.85, 0.62, 0.98],
  ]
  const zone = ragged(4.4, 21, 3.5)
  const piers = [4.3, 7.55, 10.8, 14, 17.2].map((x) => box(x, base, 0.5, 8)),
    doorway = gothic(18.85, grade(18.85) - 0.02, 0.5, 1.95, 0.82),
    frames = loops.map(([x, y, h]) => box(x, y - 0.12, x < 7 || x > 18 ? 0.5 : 0.4, h + 0.2))
  masonry(
    k,
    0,
    [[0, base], [W, base], [W, 3.5], ...zone.slice().reverse(), [4.35, string], [0, string]],
    fieldstone,
    slabs,
    [arch, ...loops.map(([x, y, h]) => box(x, y, 0.17, h))],
    [...piers, ...frames, doorway, arched(12.38, base, 1.55, 2.46, 0.92, 12), box(W - 0.34, base, 0.6, 5)]
  )
  // Pale stones begin in the last courses under the string.
  masonry(
    k,
    0,
    [...zone, [W, 3.5], [W, string], [4.35, string]],
    clunch,
    { ...lumps, fill: 0.72, seed: 4 },
    [],
    [...piers, box(12.47, 3.4, 1.1, 1), box(W - 0.34, base, 0.6, 5)]
  )
  jambs(k, arch, 0, 0.5, 'portland:#a39679')
  screen(k, 12.38, grade(12.4) - 0.02)
  for (const [x, y, h] of loops)
    loop(k, x, y, h, x > 18 ? 'portland:#ece4cc' : x < 7 ? 'portland:#5f584b' : 'portland:#a08f70')
  for (const x of [5.9, 15.55])
    fan(k, x, 1.62, 0.3, 0.06, 0.32, 9, ['portland:#6f6655', 'portland:#93876f', 'portland:#837763'])
  // The first bay was rebuilt in about 1374 in browner stone.
  const small = box(3.32, 4.42, 0.78, 1.22)
  masonry(
    k,
    0,
    [
      [0, string],
      [4.3, string],
      [4.3, head],
      [0, head],
    ],
    buff,
    { ...lumps, h: 0.12, seed: 7 },
    [box(3.32, 4.3, 0.98, 1.46)]
  )
  const pair = [-1, 1].map((s) => trefoil(3.32 + s * 0.19, 4.42, 0.15, 5.3))
  pierced(k, box(3.32, 4.3, 0.98, 1.46), 0.012, 'portland:#d6cbaf', [small])
  jambs(k, small, 0.012, 0.13, 'portland:#d1ccb9')
  pierced(k, small, -0.11, 'portland:#e4dfca', pair)
  for (const cut of pair) jambs(k, cut, -0.11, 0.12, 'portland:#c1bcae')
  for (const s of [-1, 1]) quarries(k, 3.32 + s * 0.19, 4.41, 0.31, 1.22, -0.235, 3, 8)
  k.box(3.32, 4.33, 0.03, 1.1, 0.1, 0.18, 'portland:#d6cbaf')
  const round = (x: number) => arched(x, 4.3, 0.57, 5.68, 0.57, 14)
  masonry(
    k,
    0,
    [
      [4.3, string],
      [W, string],
      [W, head],
      [4.3, head],
    ],
    clunch,
    lumps,
    [round(9.2), round(15.6)],
    [
      box(4.3, string, 0.6, 2.7),
      box(12.47, string, 1.02, 4),
      arched(15.6, 5.68, 0.76, 5.68, 0.76, 14),
      box(W - 0.3, string, 0.56, 2.3),
    ]
  )
  lancets(k, 9.2)
  lancets(k, 15.6, true)
  moulding(k, 0, 11.95)
  moulding(k, 12.98, W)
  // Shallow breast of the hall fireplace, corbelled out over the arch. Clean
  // ashlar at its foot, then weathered brown stone between grey edges.
  k.box(12.47, 5.52, 0.055, 1.02, 3.04, 0.13, joints)
  courses(k, 11.96, 12.98, 4.02, 4.86, 0.126, clunch.tints.slice(2, 7), { h: 0.28, w: 0.42, seed: 3 })
  stones(k, box(12.47, 4.86, 0.66, 2.16), 0.124, [], {
    h: 0.12,
    w: 0.18,
    proud: 0.008,
    tints: [...fieldstone.tints, ...buff.tints],
    seed: 6,
  })
  for (const s of [-1, 1])
    courses(k, 12.47 + s * 0.42 - 0.09, 12.47 + s * 0.42 + 0.09, 4.86, 7.0, 0.126, greyed, {
      h: 0.2,
      w: 0.2,
      seed: 2 + s,
    })
  for (const s of [-1, 1])
    along(k, s > 0 ? [12.98, 0.12] : [11.96, 0], s > 0 ? [12.98, 0] : [11.96, 0.12], (w) =>
      courses(k, 0, w, 4.02, 7.0, 0.003, greyed, { h: 0.24, w: 0.2 })
    )
  for (const [y, w, d] of [
    [3.94, 1.02, 0.13],
    [3.8, 0.94, 0.11],
    [3.67, 0.8, 0.085],
  ])
    k.box(12.47, y, d / 2, w, 0.125, d, greyed[Math.round(w * 10) % 6])
  k.box(13.02, 3.9, 0.05, 0.09, 0.28, 0.13, barnack)
  k.box(2.05, base / 2 - 0.02, 0.05, 3.9, -base + 0.12, 0.13, joints)
  courses(k, 0.1, 4, base, 0.03, 0.118, greyed, { h: 0.2, w: 0.42, seed: 4 })
  k.box(2.05, 0.06, 0.03, 3.9, 0.05, 0.13, weathered)
  // Blocked two-centred doorway. Only its arch of small pale stones and the
  // two worn imposts are left, with a loop cut through the filling.
  pierced(k, doorway, 0.006, buff.bed, [box(18.85, 0.62, 0.17, 0.98)], 2.1)
  stones(k, doorway, 0.01, [frames[3]], { ...lumps, h: 0.11, w: 0.17, tints: buff.tints, seed: 9 })
  const ring = doorway.slice(2)
  for (let i = 1; i < ring.length; i++) {
    const [x, y] = ring[i - 1],
      [u, v] = ring[i],
      run = Math.hypot(u - x, v - y)
    for (const t of [0.25, 0.75])
      k.box(
        x + (u - x) * t,
        y + (v - y) * t,
        0.012,
        run / 2 - 0.012,
        0.15,
        0.05,
        clunch.tints[(i * 2 + (t > 0.5 ? 1 : 0)) % 4],
        0,
        0,
        Math.atan2(v - y, u - x)
      )
  }
  for (const s of [-1, 1]) k.box(18.85 + s * 0.6, 1.9, 0.014, 0.3, 0.1, 0.05, 'portland:#d8d0ba')
  buttress(k, 4.3, base, tall(0.62, 0.82), joints, 'portland:#b7b3a6', weathered, greyed)
  for (const x of [7.55, 10.8, 14, 17.2]) buttress(k, x, base, pilaster(), joints, barnack, weathered, squared)
  // Flat angle buttress at the east corner.
  buttress(
    k,
    W - 0.34,
    base,
    [
      { w: 0.68, d: 0.3, top: 3.8, cap: 0.3 },
      { w: 0.6, d: 0.17, top: 6.15, cap: 0.24 },
    ],
    joints,
    'portland:#d9d3bf',
    weathered,
    buff.tints
  )
  k.rod(10.27, 6.86, 0.34, 10.27, 6.6, 0.12, 0.05, 'enamel:#a3938f', 8)
  k.rod(10.27, 6.62, 0.12, 10.27, grade(10.3) + 0.02, 0.12, 0.05, 'enamel:#a3938f', 8)
  for (const y of [0.9, 2.7, 4.5, 6.3]) k.box(10.27, y, 0.1, 0.17, 0.07, 0.13, 'enamel:#978784')
  ventilator(k, 7.68)
  ventilator(k, 13.58)
}

// The end of about 1374, towards the Merton Hall lawn. x runs from the join
// with Merton Hall to the south corner.
function westEnd(f: Front) {
  const { k, base, grade } = f
  along(k, [0, -D], [0, 0], (w) => {
    const slit = box(2.52, 4.3, 0.34, 1.2)
    const low = box(6.9, 0.02, 0.6, 1.24)
    const zone = ragged(0, w, 3.4)
    const piers = [box(0.45, base, 0.6, 7), box(3.72, base, 0.62, 7)]
    // The porch and its lead roof hide the foot of the first bay.
    masonry(
      k,
      0,
      [[0, base], [w, base], ...zone.slice().reverse()],
      { bed: 'rubble:#f2ead6', tints: buff.tints },
      { ...slabs, h: 0.1, seed: 11 },
      [low],
      [...piers, box(6.9, -0.1, 0.94, 1.55), box(1.7, base, 3.4, 2.75 - base)]
    )
    masonry(
      k,
      0,
      [...zone, [w, 5.2], [4.6, head], [0, head]],
      buff,
      { ...lumps, seed: 12 },
      [slit],
      [...piers, box(2.52, 4.2, 0.7, 1.6)]
    )
    masonry(
      k,
      0,
      [
        [w, 5.2],
        [w, head],
        [4.6, head],
      ],
      { bed: 'plaster:#a38d68', tints: fieldstone.tints },
      { h: 0.1, w: 0.22, proud: 0.02, seed: 13 }
    )
    moulding(k, 0, w)
    jambs(k, slit, 0, 0.3, 'portland:#d6cbaf')
    quarries(k, 2.52, 4.3, 0.34, 1.2, -0.29, 3, 8)
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++)
        k.box(
          2.52 + s * (0.25 + (i % 2) * 0.04),
          4.46 + i * 0.29,
          0.006,
          0.17 + (i % 2) * 0.08,
          0.275,
          0.05,
          'portland:#d6cbaf'
        )
    k.box(2.52, 5.58, 0.006, 0.74, 0.15, 0.05, 'portland:#d6cbaf')
    // Later casement in a stone frame beside the corner.
    jambs(k, low, 0, 0.2, 'portland:#ede9d6')
    quarries(k, 6.9, 0.02, 0.6, 1.24, -0.17, 6, 8)
    k.box(6.9, 0.64, -0.14, 0.05, 1.24, 0.05, '#4a3d33')
    k.box(6.9, 0.98, -0.14, 0.6, 0.04, 0.05, '#4a3d33')
    for (const s of [-1, 1]) k.box(6.9 + s * 0.36, 0.64, 0.006, 0.13, 1.3, 0.05, 'portland:#d6cbaf')
    k.box(6.9, 1.34, 0.006, 0.9, 0.17, 0.05, 'portland:#d6cbaf')
    k.box(6.9, -0.03, 0.03, 0.86, 0.09, 0.14, 'portland:#ddd9c7')
    buttress(k, 0.45, base, tall(0.72, 1.02), joints, 'portland:#b7b3a6', weathered, greyed)
    buttress(k, 3.72, base, tall(0.74, 1.06), joints, 'portland:#b7b3a6', weathered, greyed)
    porch(k, base, grade(-1.5, -8.2))
    k.at(0, 0, 0, 0, () => dormer(k))
    k.rod(-0.02, 6.7, 0.12, -0.02, 2.95, 0.12, 0.045, black, 7)
  })
}
function buffPatch(k: Kit, x0: number, x1: number, low: number, high: number, z: number) {
  plain(k, x0, x1, low, high, z, buff.bed)
  stones(k, box((x0 + x1) / 2, low, x1 - x0, high - low), z + 0.004, [], {
    h: 0.13,
    w: 0.23,
    tints: buff.tints,
    seed: 14,
  })
}
// White glazed screen between the feet of the two buttresses, under lead.
function porch(k: Kit, base: number, ground: number) {
  const out = 1.29,
    l = -0.2,
    r = 3.34,
    top = 2.06
  buffPatch(k, l, l + 0.62, base, top, out)
  quoins(k, l, out, base, top, -1, barnack, 0.3, 0.18)
  buffPatch(k, l + 0.62, r, base, ground + 0.3, out)
  along(k, [l, 0], [l, out], (w) => buffPatch(k, 0, w, base, 2.6, 0))
  const doorX = 2.06
  for (const x of [0.98, 2.88]) {
    paned(k, x, ground + 0.32, 0.86, 1.68 - ground, {
      cols: 3,
      rows: 4,
      sash: true,
      frame: white,
      bar: white,
      z: out,
    })
  }
  k.box(1.93, (ground + top) / 2, out - 0.02, 2.82, top - ground, 0.03, white)
  gardenDoor(k, doorX, ground, 0.66, 1.78, out + 0.01)
  k.box((l + r) / 2, 1.93, out + 0.03, r - l + 0.06, 0.26, 0.14, white)
  k.box((l + r) / 2, 2.07, out + 0.07, r - l + 0.16, 0.06, 0.26, white)
  const high = 2.74
  facet(
    k,
    [
      [l - 0.06, 2.11, out + 0.2],
      [r + 0.02, 2.11, out + 0.2],
      [r + 0.02, high, 0],
      [l - 0.06, high, 0],
    ],
    [0, 1, 1],
    'metal:#a9b0b6'
  )
  for (let i = 0; i < 6; i++) {
    const x = l + ((r - l) * (i + 0.5)) / 6
    k.rod(x, 2.13, out + 0.2, x, high + 0.02, 0, 0.022, 'metal:#b6bdc2', 5)
  }
  k.box((l + r) / 2, high + 0.05, 0.02, r - l, 0.14, 0.03, 'metal:#a9b0b6')
}
const endSection: Section = [
  [lip, eave],
  [-hip0, crest],
  [-hip0 - 4, eave],
]
// Dark boarded dormer in the hip over the west end.
function dormer(k: Kit) {
  const x = 5.05,
    sill = 8.5,
    top = 9.4
  gabled(k, endSection, {
    x,
    w: 1.02,
    sill,
    head: top,
    rise: 0.7,
    span: [x - 0.58, x + 0.58],
    cheek: 'matte:#33261f',
    tint: tile,
    paint: (z) => {
      k.box(x, (sill + top) / 2, z + 0.02, 0.98, top - sill, 0.05, boards)
      paned(k, x, sill + 0.04, 0.72, 0.8, {
        cols: 2,
        rows: 4,
        frame: '#4a372b',
        bar: '#a9a89e',
        z: z + 0.05,
        f: 0.06,
        sill: false,
      })
      k.box(x, sill + 0.44, z + 0.051, 0.6, 0.68, 0.006, 'glass:#39434a')
      for (let i = 0; i < 5; i++)
        k.box(x, top + 0.07 + i * 0.12, z + 0.035, 1.0 - i * 0.2, 0.11, 0.03, i % 2 ? '#33261f' : '#3d2e25')
      for (const s of [-1, 1])
        k.box(x + s * 0.32, top + 0.34, z + 0.12, 0.96, 0.11, 0.03, boards, 0, 0, -s * Math.atan2(0.7, 0.58))
      k.box(x, sill - 0.02, z + 0.1, 1.3, 0.03, 0.3, paleLead, 0.35)
    },
  })
}

// x runs from the east corner. Refaced from the first floor upwards, with
// brick below at the north half and two blocked doorways.
function eastEnd(f: Front) {
  const { k, base } = f
  along(k, [W, 0], [W, -D], (w) => {
    const zone = ragged(0, 5.2, 3.5)
    const blocked = gothic(2.95, base, 0.55, 1.5, 0.42),
      upper = box(8.8, 4.15, 0.9, 1.9),
      edges = [box(0.34, base, 0.6, 6.3 - base), box(w - 0.34, base, 0.6, 6.3 - base)]
    masonry(
      k,
      0,
      [[0, base], [5.2, base], [5.2, zone[zone.length - 1][1]], ...zone.slice(0, -1).reverse()],
      fieldstone,
      { ...slabs, fill: 0.45, seed: 15 },
      [],
      [...edges, box(2.95, base, 1.5, 2.4)]
    )
    plain(k, 5.2, w, base, 3.7, 0, 'stock:#dfcdc8')
    masonry(
      k,
      0,
      [...zone, [5.2, 3.7], [w, 3.7], [w, head], [0, head]],
      clunch,
      { ...lumps, proud: 0, h: 0.185, w: 0.29, seed: 16 },
      [],
      [...edges, box(8.8, 4.1, 1.3, 2.0)]
    )
    moulding(k, 0, 1.6)
    pierced(k, blocked, 0.012, buff.bed)
    stones(k, blocked, 0.016, [], { h: 0.13, w: 0.22, tints: buff.tints, seed: 17 })
    for (let i = 2; i < blocked.length - 1; i++)
      k.rod(blocked[i][0], blocked[i][1], 0.01, blocked[i + 1][0], blocked[i + 1][1], 0.01, 0.085, barnack, 5)
    for (const s of [-1, 1])
      for (let i = 0; i < 7; i++)
        k.box(
          2.95 + s * (0.57 + (i % 2) * 0.04),
          -0.4 + i * 0.29,
          0.006,
          0.18 + (i % 2) * 0.1,
          0.275,
          0.05,
          barnack
        )
    pierced(k, upper, 0.012, buff.bed)
    stones(k, upper, 0.016, [], { h: 0.13, w: 0.22, tints: buff.tints, seed: 18 })
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++)
        k.box(8.8 + s * 0.5, 4.3 + i * 0.3, 0.01, 0.16 + (i % 2) * 0.1, 0.285, 0.05, barnack)
    buttress(k, 0.34, base, corner, joints, 'portland:#d9d3bf', weathered, buff.tints)
    buttress(k, w - 0.34, base, corner, joints, 'portland:#d9d3bf', weathered, buff.tints)
    for (const x of [0.8, 6.9]) k.rod(x, 6.75, 0.09, x, base + 0.1, 0.09, 0.042, black, 7)
    ventilator(k, 5.1, eastSection, 8.5)
  })
}
const corner: Stage[] = [
  { w: 0.68, d: 0.3, top: 3.8, cap: 0.3 },
  { w: 0.6, d: 0.17, top: 6.15, cap: 0.24 },
]
const eastSection: Section = [
  [lip, eave],
  [hip1 - W, crest],
  [hip1 - W - 4, eave],
]

// Towards the yard, x from the north corner. The far end runs behind the solar
// wing of Merton Hall and still shows above its roof.
function yardFront(f: Front) {
  const { k, base, grade } = f
  along(k, [W, -D], [0, -D], (w) => {
    const low = (x: number) => grade(W - x, -D - 0.25)
    const north: P2[] = box(2.85, low(2.85), 0.95, 2.06)
    const south: P2[] = box(11.68, low(11.68), 0.92, 2.02)
    const buried = arched(6.3, low(6.3) - 0.02, 0.62, 0.82, 0.3, 8)
    const window = arched(9.35, 0.92, 0.6, 1.95, 0.4, 8)
    const lancet = gothic(2.85, 4.5, 0.17, 5.4, 0.28)
    const pair = arched(6.3, 4.3, 0.57, 5.68, 0.57, 14)
    const zone = ragged(0, 12.4, 3.5)
    // The canted bay and the solar wing hide the wall behind them.
    const covered = [
      box(13.77, base, 2.6, 9),
      box((16.5 + w) / 2, base, w - 16.5, 9),
      box(0.34, base, 0.6, 6.3 - base),
      ...[4.75, 7.85, 10.92].map((x) => box(x, base, 0.5, 3.6 - base)),
    ]
    masonry(
      k,
      0,
      [[0, base], [w, base], [w, 3.6], [12.4, 3.6], ...zone.slice(0, -1).reverse()],
      fieldstone,
      { ...slabs, fill: 0.45, seed: 19 },
      [north, south, buried, window],
      [
        ...covered,
        box(2.85, base, 1.5, 3),
        box(11.68, base, 1.5, 3),
        box(6.3, base, 1.7, 1.8),
        box(9.35, 0.7, 1.6, 2),
      ]
    )
    masonry(
      k,
      0,
      [...zone.slice(0, -1), [12.4, 3.6], [w, 3.6], [w, head], [0, head]],
      clunch,
      { ...lumps, proud: 0, h: 0.185, w: 0.29, seed: 20 },
      [lancet, pair],
      [...covered, box(2.85, 4.4, 0.8, 1.5), box(6.3, 6.15, 2.4, 1.2)]
    )
    moulding(k, 0, 10.6)
    // End doorway and the door at the head of the mapped steps.
    for (const [cut, x, tint] of [
      [north, 2.85, 'matte:#3b3029'],
      [south, 11.68, 'matte:#43352b'],
    ] as const) {
      jambs(k, cut, 0, 0.3, barnack)
      door(k, x, low(x), x < 5 ? 0.95 : 0.92, low(x) + 2.0, tint, {
        kind: 'plank',
        set: 0.26,
        frame: tint,
        step: 'portland:#cbcdd3',
      })
      for (const s of [-1, 1])
        for (let i = 0; i < 7; i++)
          k.box(
            x + s * (0.58 + (i % 2) * 0.05),
            low(x) + 0.15 + i * 0.29,
            0.006,
            0.2 + (i % 2) * 0.1,
            0.275,
            0.05,
            barnack
          )
      k.box(x, low(x) + 2.16, 0.012, 1.5, 0.24, 0.07, barnack)
    }
    // Segmental doorway of the undercroft, now half below the yard.
    jambs(k, buried, 0, 0.3, barnack)
    pierced(k, buried, -0.28, 'matte:#33291f')
    fan(k, 6.3, 0.86, 0.66, 0.3, 0.24, 11, ['portland:#e2dfd3', 'portland:#c8c4b5'])
    // Two cinquefoiled lights and a quatrefoil, 15th-century.
    pierced(k, arched(9.35, 0.8, 0.74, 1.95, 0.52, 8), 0.014, barnack, [window])
    jambs(k, window, 0.014, 0.12, 'portland:#c9c7b9')
    const lights = [-1, 1].map((s) => trefoil(9.35 + s * 0.3, 0.98, 0.22, 1.62))
    pierced(k, window, -0.1, barnack, lights)
    for (const cut of lights) jambs(k, cut, -0.1, 0.12, 'portland:#c9c7b9')
    for (const s of [-1, 1]) quarries(k, 9.35 + s * 0.3, 0.96, 0.46, 1.06, -0.225, 3, 6)
    k.box(9.35, 2.15, -0.225, 0.9, 0.4, 0.02, 'glass:#39434a')
    k.box(9.35, 2.55, 0.05, 1.1, 0.08, 0.14, weathered)
    k.box(9.35, 0.83, 0.04, 1.5, 0.1, 0.16, barnack)
    // The upper openings over the end bay and the second bay.
    jambs(k, lancet, 0, 0.3, barnack)
    quarries(k, 2.85, 4.48, 0.36, 1.24, -0.28, 3, 8)
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++)
        k.box(2.85 + s * 0.27, 4.6 + i * 0.29, 0.006, 0.18 + (i % 2) * 0.08, 0.275, 0.05, barnack)
    plain(k, 5.1, 7.5, 6.15, head, 0.012, 'stock:#dfcdc8')
    lancets(k, 6.3, true)
    for (const x of [4.75, 7.85, 10.92])
      buttress(k, x, base, pilaster(0.32), joints, barnack, weathered, squared)
    buttress(k, 0.34, base, corner, joints, 'portland:#d9d3bf', weathered, buff.tints)
    k.rod(9.0 - 0.75, 6.75, 0.1, 9.0 - 0.75, low(8.3) + 0.05, 0.1, 0.042, black, 7)
  })
}

// Small ashlar bay in the corner of the yard with a tall mullioned window. The
// front light count comes from the April 2024 view, the hidden side is a guess.
function cantedBay(f: Front) {
  const { k, base } = f
  const plan: P2[] = [
    [9.72, -D],
    [9.72, -11.06],
    [9.2, -11.9],
    [7.56, -11.9],
    [7.02, -11.08],
    [7.02, -D],
  ]
  const wide = [0, 1, 3, 1, 0]
  for (let i = 0; i < 5; i++)
    along(k, plan[i], plan[i + 1], (w) => {
      const lights = wide[i],
        x = w / 2
      const span = lights === 3 ? 1.38 : 0.44
      const cut = lights ? [box(x, 3.36, span, 3.02)] : []
      plain(k, 0, w, base, 3.05, 0, ashlar)
      pierced(k, box(x, 3.05, w, head - 3.05), 0, ashlar, cut)
      for (const c of cut) jambs(k, c, 0, 0.2, 'portland:#ece3c7')
      if (lights) {
        k.box(x, 4.87, -0.19, span, 3.02, 0.02, 'glass:#3c4a52')
        const step = span / lights
        for (let j = 1; j < lights; j++) k.box(x - span / 2 + j * step, 4.87, -0.08, 0.1, 3.02, 0.17, ashlar)
        for (const y of [4.36, 5.38]) k.box(x, y, -0.08, span, 0.1, 0.17, 'portland:#e4d6b4')
        for (let j = 0; j < lights; j++) {
          const u = x - span / 2 + (j + 0.5) * step,
            r = step / 2 - 0.045
          for (let t = 0; t < 3; t++) {
            const y = 3.36 + t * 1.02,
              top = y + 0.96
            // Low arched head to each light, then rectangular quarries.
            for (const s of [-1, 1])
              facet(
                k,
                [
                  [u + s * r, top - 0.13, -0.05],
                  [u + s * r, top, -0.05],
                  [u, top, -0.05],
                ],
                [0, 0, 1],
                ashlar
              )
            for (const v of [-0.33, 0, 0.33])
              k.box(u + v * r * 2 * 0.98, y + 0.5, -0.172, 0.012, 0.92, 0.012, '#6d6e6a')
            for (let n = 1; n < 5; n++) k.box(u, y + n * 0.19, -0.172, r * 2, 0.012, 0.012, '#6d6e6a')
          }
        }
        // Knapped flint between the dressed piers of the ground floor.
        plain(k, x - span / 2 - 0.04, x + span / 2 + 0.04, 0.22, 2.42, 0.004, 'flint:#b8a88c')
        for (const s of [-1, 1]) k.box(x + s * (span / 2 + 0.09), 1.32, 0.01, 0.11, 2.3, 0.05, ashlar)
        k.box(x, 2.5, 0.01, span + 0.28, 0.14, 0.05, ashlar)
      }
      k.box(x, 3.05, 0.05, w + 0.09, 0.1, 0.14, ashlar)
      k.box(x, 2.96, 0.02, w + 0.04, 0.08, 0.08, 'portland:#ece3c7')
      k.box(x, 0.0, 0.03, w + 0.06, 0.34, 0.1, 'portland:#dfd9c2')
      k.box(x, head - 0.14, 0.02, w + 0.04, 0.12, 0.08, ashlar)
    })
  // Tiled cap with a lead tip. It runs back into the main slope.
  const c: P2 = [8.37, -10.5],
    tip = 8.72
  const rim = plan.map(([x, z]): V3 => {
    const l = Math.hypot(x - c[0], z - c[1])
    return [x + ((x - c[0]) * 0.28) / l, eave, z + (z > -D - 0.01 ? 0 : ((z - c[1]) * 0.28) / l)]
  })
  const apex: V3 = [c[0], tip, c[1]],
    back: V3 = [c[0], tip, -D - lip + (tip - eave) / pitch]
  for (let i = 0; i < 5; i++) {
    tiled(k, [rim[i], rim[i + 1], apex], tile, { open: [0] })
    facet(
      k,
      [
        [rim[i][0], eave - 0.05, rim[i][2]],
        [rim[i + 1][0], eave - 0.05, rim[i + 1][2]],
        [plan[i + 1][0], head - 0.08, plan[i + 1][1]],
        [plan[i][0], head - 0.08, plan[i][1]],
      ],
      [0, -1, 0],
      'matte:#2c2420'
    )
    k.rod(rim[i][0], eave - 0.05, rim[i][2], rim[i + 1][0], eave - 0.05, rim[i + 1][2], 0.05, black, 6)
  }
  tiled(k, [rim[5], back, apex], tile)
  tiled(k, [back, rim[0], apex], tile)
  k.cyl(c[0], tip - 0.03, c[1], 0.03, 0.34, 0.3, paleLead, 9)
}

function southCorner(f: Front) {
  const { k, base } = f
  // The corner buttress stands diagonally, half on each wall.
  k.at(0, 0, 0, -Math.PI / 4, () =>
    k.at(0, 0, -0.12, 0, () =>
      buttress(k, 0, base, tall(0.7, 0.92), joints, 'portland:#b7b3a6', weathered, greyed)
    )
  )
}

const pythagoras: BuildingDetail = {
  id: 'w136442241',
  name: 'School of Pythagoras',
  aliases: ['Merton Hall', 'St John’s College Archive Centre'],
  view: [-264, -627, -278.5, -641, 4],
  wall: 'plaster:#d8cbab',
  roof: tile,
  eaves: head,
  roofRise: crest - head,
  mass(k: Kit, b: Feature) {
    front(k, b, 2, 0, (f) => {
      lawnFront(f)
      westEnd(f)
      eastEnd(f)
      yardFront(f)
      cantedBay(f)
      southCorner(f)
      roof(k)
    })
    return true
  },
}
export default pythagoras
