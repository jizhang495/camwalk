import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { oratorStair } from './oratorRooms'
import { triangles } from './stEdmundsChapelStone'
import type { Foot } from './unionGarden'
import {
  great,
  hall,
  pavilion,
  pavilionLength,
  place,
  street,
  streetLength,
  wing,
  wingLength,
} from './unionPlan'
import {
  archLine,
  bands,
  beam,
  both,
  coping,
  face,
  finial,
  flat,
  gault,
  hole,
  iron,
  lift,
  lightHole,
  lights,
  lined,
  newTile,
  on,
  plain,
  quad,
  rect,
  red,
  reveal,
  roof,
  soot,
  stone,
  tile,
  white,
  worn,
  type Arch,
  type Lights,
  type Point,
} from './unionWork'

// Roofs, the debating chamber, the link of 2021 and the back towards Park
// Street. Ridges and eaves come from the laser survey of December 2019. The
// link is younger, so its heights come from photographs.
// https://www.geograph.org.uk/photo/6950195 (back, 1 September 2021)
// https://www.geograph.org.uk/photo/6864775 (link, 11 June 2021)
const plum = 'brick:#b39788',
  lime = 'portland:#ddd0b6',
  frame = 'metal:#4a4d50',
  lead = '#8d9298',
  render = 'plaster:#e7e4da'

const up = (p: Vec2, y: number) => lift(p, y)
const H = (u: number, d: number, y: number): Point => up(place(hall, u, d), y),
  S = (x: number, d: number, y: number): Point => up(place(street, x, d), y)

export function roofs(k: Kit) {
  // The long range, a second one behind it and the two gables.
  roof(k, [H(-4, -0.55, 9.26), H(14.2, -0.55, 9.26), H(14.2, 2.7, 14.3), H(-4, 2.7, 14.3)])
  roof(k, [H(14.2, 5.6, 11.2), H(-3.2, 5.6, 11.2), H(-3.2, 2.7, 14.3), H(14.2, 2.7, 14.3)])
  roof(k, [H(4.6, 5.6, 11.2), H(14, 5.6, 11.2), H(14, 9, 14.9), H(4.6, 9, 14.9)])
  roof(k, [H(14, 12.4, 11.2), H(4.6, 12.4, 11.2), H(4.6, 9, 14.9), H(14, 9, 14.9)])
  const ridge = (u: number, half: number, eave: number, top: number, from: number, to: number) => {
    for (const s of both) {
      const drop = (0.3 * (top - eave)) / half
      roof(k, [
        H(u + s * (half + 0.3), from, eave - drop),
        H(u + s * (half + 0.3), to, eave - drop),
        H(u, to, top),
        H(u, from, top),
      ])
    }
  }
  const { from, to } = great
  ridge(11.45, 2.25, 10.8, 13.9, -2.4, 2.5)
  ridge((from + to) / 2, (to - from) / 2, 11.5, 16.2, great.front + 0.1, 18)
  // Pavilion: its front is not quite square to the ridge.
  const front = [place(pavilion, -0.1, 0.1), place(pavilion, pavilionLength + 0.35, 0.1)],
    back = [place(hall, -6.8, 9), place(hall, 0.35, 5)],
    peak = place(pavilion, pavilionLength / 2, 0.1),
    rear = place(hall, -3.3, 3.4)
  roof(k, [up(front[1], 9.1), up(back[1], 9.1), up(rear, 14), up(peak, 14)])
  roof(k, [up(back[0], 9.1), up(front[0], 9.1), up(peak, 14), up(rear, 14)])
  roof(k, [up(back[1], 9.1), up(back[0], 9.1), up(rear, 14)])
  plain(k, back[1], back[0], 3, 9.15, [], render)

  // Wing along the street, with a hipped end beside the link.
  const w = streetLength
  roof(k, [S(-0.2, -0.3, 9.26), S(w - 0.15, -0.3, 9.26), S(w - 0.15, 5.6, 14.95), S(4.6, 5.6, 14.95)], tile)
  roof(k, [S(w - 0.15, 10, 10.6), S(-0.2, 10, 10.6), S(4.6, 5.6, 14.95), S(w - 0.15, 5.6, 14.95)], tile)
  roof(k, [S(-0.2, 10, 10.6), S(-0.2, -0.3, 9.26), S(4.6, 5.6, 14.95)], tile)
  const [hx, , hz] = S(4.6, 5.6, 0)
  finial(k, hx, 14.9, hz, 0.9)
  // Its garden side, steeper and in newer tiles.
  const W = (x: number, d: number, y: number): Point => up(place(wing, x, d), y)
  roof(
    k,
    [
      W(0.1, -0.3, 9.24),
      W(wingLength + 2.2, -0.3, 9.24),
      W(wingLength + 2.2, 2.72, 14.65),
      W(0.1, 2.72, 14.65),
    ],
    newTile
  )
  roof(
    k,
    [W(wingLength + 2.2, 5.6, 9.6), W(0.1, 5.6, 9.6), W(0.1, 2.72, 14.65), W(wingLength + 2.2, 2.72, 14.65)],
    newTile
  )
  // The far half of the second roof ends in a gable of yellow brick.
  roof(k, [S(11, 15.85, 9.2), S(-0.2, 15.85, 9.2), S(-0.2, 12.8, 14.7), S(11, 12.7, 14.7)], tile)
  roof(k, [S(-0.2, 8, 9.9), S(11, 8, 9.9), S(11, 12.7, 14.7), S(-0.2, 12.8, 14.7)], tile)
  on(k, place(street, -0.2, 15.8), place(street, -0.2, 8.2), (g) => {
    const ring: Vec2[] = [
        [0, 2.5],
        [g, 2.5],
        [g, 10.1],
        [3, 14.7],
        [0, 9.25],
      ],
      arch: Arch = { x: 3.3, half: 0.72, foot: 7.1, spring: 9.2, rise: 0.72 }
    face(k, ring, [hole(archLine(arch))], gault)
    reveal(k, hole(archLine(arch)), 0, -0.16, gault)
    k.at(3.3, 0, 0, 0, () => {
      flat(k, -0.72, 0.72, 7.1, 9.6, -0.16, 'glass:#354153')
      for (const x of [-0.72, -0.36, 0, 0.36, 0.72]) k.box(x, 8.3, -0.13, 0.035, 2.4, 0.05, white)
      for (const y of [7.12, 7.6, 8.1, 8.6, 9.1, 9.5]) k.box(0, y, -0.13, 1.44, 0.035, 0.05, white)
      k.box(0, 7.03, 0.03, 1.7, 0.1, 0.14, stone)
    })
  })
  plain(k, place(street, 4, 15.75), place(street, -0.2, 15.75), 2.5, 9.3, [], render)
  // Lead flats close the ground between the roofs.
  sheet(
    k,
    [
      place(hall, -3.3, 4.5),
      place(hall, 14, 4.5),
      place(hall, 14, 12.6),
      place(hall, 4.4, 12.6),
      place(hall, 4.4, 5.9),
      place(hall, -3.3, 6.5),
    ],
    11.25
  )

  // Stacks: one on the wing, one on the range and the large one at the back.
  const [ax, , az] = W(4.3, 2.9, 0)
  stack(k, ax, az, 13.6, 15.9, 1.1, 0.75, 3)
  const [bx, , bz] = H(1.6, 5.2, 0)
  stack(k, bx, bz, 10.5, 15.4, 0.7, 0.7, 1)
  const [cx, , cz] = H(16.2, 24.2, 0)
  stack(k, cx, cz, 6, 14.8, 1.7, 1.0, 4)
}
function sheet(k: Kit, ring: Vec2[], y: number, tint = lead) {
  const level = ring.map(([x, z]): Vec2 => [x, -z])
  k.at(0, y, 0, 0, () => {
    for (const [a, b, c] of triangles(level)) k.tri([a[0], 0, -a[1]], [b[0], 0, -b[1]], [c[0], 0, -c[1]], tint)
  })
}
function stack(k: Kit, x: number, z: number, low: number, high: number, w: number, d: number, pots: number) {
  k.at(x, 0, z, Math.atan2(-hall.along[1], hall.along[0]), () => {
    k.box(0, (low + high) / 2, 0, w, high - low, d, plum)
    k.box(0, high - 0.55, 0, w + 0.12, 0.12, d + 0.12, plum)
    k.box(0, high - 0.08, 0, w + 0.2, 0.18, d + 0.2, plum)
    for (let i = 0; i < pots; i++)
      k.cyl(((i + 0.5) / pots - 0.5) * w * 0.9, high + 0.2, 0, 0.11, 0.14, 0.4, '#a5654a', 8)
  })
}

/** The debating chamber: a hall with a half-octagonal end under one tall hipped roof. */
export function chamber(k: Kit, foot: Foot) {
  const eave = 10.95,
    ring: Vec2[] = [
      [159.1, -514.1],
      place(hall, 21.4, 24.3),
      [149.9, -522.3],
      [147.6, -526],
      [144, -526.3],
      [136.6, -521.5],
      place(hall, 3.4, 12.2),
    ]
  // South-east side of the great gable and of the chamber, in one line.
  const start = place(hall, great.to, great.front),
    list = lined(5.72, 5.98).concat(lined(1.06, 1.3), lined(8.5, 8.78))
  on(k, start, ring[0], (w) => {
    const base = foot(start, ring[0]),
      wins = [3.2, 7.4, 11.2].flatMap((x): Lights[] => [
        { x, low: 1.42, high: 3.7, w: 0.85, gap: 0.26, tint: worn },
        { x, low: 6.1, high: 8.2, w: 0.85, gap: 0.26, tint: worn },
      ])
    const wall: Vec2[] = [
      [0, base],
      [w, base],
      [w, eave],
      [13.4, eave],
      [13.4, 11.5],
      [0, 11.5],
    ]
    face(k, wall, wins.map(lightHole), red)
    bands(k, rect(0, 13.4, base, 11.5), wins.map(lightHole), list)
    for (const o of wins) lights(k, o)
    for (const x of [15.6, 18.8, 22]) tallPair(k, x)
  })
  ring.slice(1, 6).forEach((a, i) => {
    const b = ring[i + 2],
      base = i ? foot(a, b) : 2
    on(k, a, b, (w) => {
      const n = w > 7 ? [w * 0.18, w * 0.5, w * 0.82] : w > 3 && i < 5 ? [w / 2] : []
      face(k, rect(0, w, base, eave), [], plum)
      // The first side is hidden behind the lower house.
      if (i && i < 4) n.forEach((x) => tallPair(k, x))
      k.box(w / 2, eave - 0.1, 0.06, w, 0.22, 0.16, soot)
      k.box(w / 2, eave + 0.05, 0.2, w + 0.1, 0.12, 0.13, iron)
      if (i && i < 4) for (const x of [0.12, w - 0.12]) k.cyl(x, eave / 2, 0.08, 0.05, 0.05, eave, iron, 6)
    })
  })
  // Hips meet above the two ends.
  const west = H(8.2, 18.2, 16.4),
    east = H(16.2, 18.2, 16.4),
    out = (u: number, d: number) => H(u, d, eave - 0.02),
    [nw, n1, n2, n3] = [out(3.1, 12.1), out(1.6, 13.1), out(2.35, 22.15), out(4.95, 24.85)],
    [se, ne] = [out(21.6, 12.1), out(21.75, 24.6)]
  roof(k, [ne, n3, west, east])
  roof(k, [n3, n2, west])
  roof(k, [n2, n1, west])
  roof(k, [n1, nw, west])
  roof(k, [nw, se, east, west])
  roof(k, [se, ne, east])
  for (const [x, y, z] of [west, east]) {
    k.cyl(x, y + 0.7, z, 0.02, 0.05, 1.5, iron, 6)
    k.ball(x, y + 0.75, z, 0.09, 0.09, 0.09, iron)
    k.box(x, y + 1.25, z, 0.42, 0.03, 0.03, iron)
    k.box(x, y + 1.42, z, 0.03, 0.03, 0.34, iron)
  }
  for (const [a, b] of [
    [n3, west],
    [n2, west],
    [n1, west],
    [se, east],
    [ne, east],
    [west, east],
  ])
    beam(k, a, b, 0.1, 0.26, '#8d6250')
  // Three rooflights over the end.
  for (const u of [8.8, 11, 13.2]) {
    const [a, b, c] = [H(u, 22.4, 12.42), H(u, 21.3, 13.42), H(u + 0.75, 22.4, 12.42)],
      d: Point = [b[0] + c[0] - a[0], b[1], b[2] + c[2] - a[2]]
    roof(
      k,
      [c, a, b, d].map(([x, y, z]): Point => [x, y + 0.14, z]),
      'glass:#8fa3ad'
    )
  }
}
/** Tall pair of round-headed white windows under a stone lintel. */
function tallPair(k: Kit, x: number) {
  k.box(x, 8.75, 0.03, 1.75, 0.3, 0.1, stone)
  k.box(x, 5.0, 0.05, 1.6, 0.16, 0.16, stone)
  flat(k, x - 0.62, x + 0.62, 5.08, 8.6, 0.012, white)
  for (const s of both) {
    const arch: Arch = { x: x + s * 0.3, half: 0.23, foot: 5.2, spring: 8.18, rise: 0.23 }
    face(k, hole(archLine(arch, 0, 3)), [], 'glass:#354153', 0.02)
    for (const y of [6.2, 7.2]) k.box(x + s * 0.3, y, 0.03, 0.46, 0.05, 0.03, white)
  }
}

/** The entrance of 2021: a stone frame that stands out over the pavement. */
export function link(k: Kit, foot: Foot) {
  const a: Vec2 = [118.1, -538.3],
    b = street.at,
    base = foot(a, b),
    stop: Vec2 = [116.49, -536.78],
    sill = foot(stop, stop) + 0.216,
    low = sill + 3.158,
    w = 5.5,
    top = 10.3
  on(k, a, b, () => {
    // The stone pier beside the brick front, with the arms cut into it.
    const l = 3.95
    face(k, rect(l, w, base, low), [], lime, 0.02)
    quad(k, [l, base, 0.02], [l, base, -0.419], [l, low, -0.419], [l, low, 0.02], lime)
    const arms: Vec2[] = [
      [4.46, 1.2],
      [4.47, 0.85],
      [4.57, 0.64],
      [4.72, 0.52],
      [4.87, 0.64],
      [4.97, 0.85],
      [4.98, 1.2],
    ]
    face(k, arms, [], '#b9aa90', 0.03)
    k.box(4.72, 0.88, 0.035, 0.09, 0.6, 0.03, lime)
    k.box(4.72, 0.96, 0.035, 0.46, 0.09, 0.03, lime)
    // The closed doors and return glazing on Round Church Street. The former
    // treatment put the step well above the street and obscured the stair.
    // https://camra.org.uk/pubs/orator-cambridge-194381
    oratorStair(k, sill)
    const height = low - sill,
      pane = 'plateGlass:#8aa4a6'
    flat(k, 0.34, l, sill, low, -0.398, pane)
    for (const x of [0.382, 1.374, 2.397, 3.354, 3.894])
      k.box(x, sill + height / 2, -0.368, 0.073, height, 0.118, frame)
    for (const y of [sill + 0.047, sill + 2.213, low - 0.052])
      k.box(2.152, y, -0.359, 3.563, 0.102, 0.143, frame)
    k.box(2.155, sill + 2.188, -0.312, 3.554, 0.168, 0.136, frame)
    for (const x of [1.282, 1.462]) k.box(x, sill + 1.123, -0.276, 0.039, 0.703, 0.062, 'metal:#a89e89')
    k.box(0.227, sill + height / 2, -0.229, 0.392, height, 0.389, lime)
    k.box(2.035, sill - 0.098, -0.236, 3.952, 0.194, 0.509, 'flags:#b7ae99')
    // The end glass runs back to Ramanujan's measured frontage.
    k.at(0.148, 0, 0, -Math.PI / 2, () => {
      flat(k, -2.389, -0.309, sill, low, 0.019, pane)
      for (const x of [-2.371, -1.314, -0.382]) k.box(x, sill + height / 2, 0, 0.081, height, 0.14, frame)
      for (const y of [sill + 0.05, sill + 2.215, low - 0.053]) k.box(-1.362, y, 0, 2.094, 0.121, 0.134, frame)
      k.box(-1.382, sill - 0.143, 0, 2.119, 0.286, 0.136, lime)
    })
    k.box(2.596, low + 0.14, -0.319, 5.063, 0.28, 0.248, lime)
    k.box(0.245, low + 0.155, -1.384, 0.406, 0.31, 2.187, lime)
    // Projecting frame of limestone with upright fins.
    const [x0, x1, z0, z1, high] = [0.25, 4.65, -0.4, 1.05, 11.2],
      m = (x0 + x1) / 2,
      landing = sill + 5.571
    k.box(m, low + 0.2, (z0 + z1) / 2, x1 - x0, 0.4, z1 - z0, lime)
    k.box(m, high - 0.22, (z0 + z1) / 2, x1 - x0, 0.44, z1 - z0, lime)
    k.box(m, high + 0.04, (z0 + z1) / 2, x1 - x0 + 0.06, 0.1, z1 - z0 + 0.06, '#3b3e41')
    for (const x of [x0 + 0.2, x1 - 0.2]) k.box(x, (low + high) / 2, z1 - 0.2, 0.4, high - low, 0.4, lime)
    for (let i = 1; i < 6; i++)
      k.box(
        x0 + 0.2 + ((x1 - x0 - 0.4) * i) / 6,
        (low + high) / 2,
        z1 - 0.24,
        0.17,
        high - low - 0.6,
        0.46,
        lime
      )
    flat(k, x0, x1, low, high, z1 - 0.5, pane)
    k.box(m, landing, z1 - 0.464, x1 - x0, 0.511, 0.063, frame)
    k.box(m, landing + 2.794, z1 - 0.46, x1 - x0, 0.065, 0.069, frame)
    // Glass sides of the frame.
    for (const x of [x0, x1]) {
      const end = x === x0 ? -2.389 : z0
      const p: Point[] = [
        [x, low + 0.4, z1 - 0.4],
        [x, low + 0.4, end],
        [x, high - 0.4, end],
        [x, high - 0.4, z1 - 0.4],
      ]
      if (x === x0) p.reverse()
      quad(k, p[0], p[1], p[2], p[3], pane)
      k.box(x, landing, (z1 - 0.4 + end) / 2, 0.052, 0.512, z1 - 0.4 - end, frame)
      if (x === x0) {
        for (const z of [-1.348, -2.266]) k.box(x, (low + high) / 2, z, 0.388, high - low, 0.176, lime)
        k.box(x, high - 0.207, -1.386, 0.395, 0.416, 2.13, lime)
      }
      k.box(x, (low + high) / 2, z0 + 0.1, 0.08, high - low - 0.8, 0.2, lime)
    }
    // Lower stone wall that steps back to the brick front, and the block behind.
    k.box(w - 0.4, (top + low) / 2, -0.2, 0.8, top - low, 0.4, lime)
  })
  // The upper storeys reach back to the yellow gable, the lower ones to the yard.
  const back = (x: number, d: number) => place(street, x, d)
  const side: Vec2 = [119.789, -536.628]
  plain(k, back(-5.5, 8.6), side, 2.5, top, [], lime)
  plain(k, back(0, 8.6), back(-5.5, 8.6), 3.5, top, [], frame)
  sheet(k, [back(-5.5, 0.35), back(0, 0.35), back(0, 8.6), back(-5.5, 8.6)], top, '#7c8083')
  // Low hall of the link behind, with the glass doors towards the yard.
  const yard: Vec2[] = [
      [128.1, -525.4],
      back(-5.5, 8.6),
      back(0, 8.6),
      place(hall, 4.6, 5.7),
      place(hall, 4.6, 12.6),
      [136.6, -521.5],
      [133.4, -526.2],
      [131.5, -528.1],
    ],
    flatTop = 3.75
  sheet(k, yard, flatTop, '#80858a')
  const party = foot(yard[0], a)
  plain(k, yard[0], side, party, flatTop, [], red)
  plain(k, yard[7], yard[0], foot(yard[7], yard[0]), flatTop, [], red)
  for (const i of [5, 6]) {
    const [p, q] = [yard[i], yard[i + 1]],
      low = foot(p, q)
    on(k, p, q, (v) => {
      const n = Math.max(3, Math.round(v / 1.1))
      flat(k, 0, v, low, 2.35, -0.02, 'glass:#43525a')
      for (let j = 0; j <= n; j++) k.box((v * j) / n, (low + 2.35) / 2, 0.03, 0.07, 2.35 - low, 0.1, frame)
      k.box(v / 2, low + 2.25, 0.03, v, 0.08, 0.1, frame)
      // White plate over the doors, as on 1 September 2021. Its small upper line is not legible.
      if (i === 5) {
        k.box(v / 2, 2.08, 0.1, 1.7, 0.36, 0.04, '#eceae4')
        k.sign(v / 2 + 0.16, 2.06, 0.125, 1.1, 0.26, 'UNION', '#eceae4', '#2b2f33', 0, {
          font: 'Georgia, serif',
        })
        k.cyl(v / 2 - 0.6, 2.08, 0.12, 0.12, 0.12, 0.02, '#7a5a50', 12, Math.PI / 2)
        for (const s of both) k.box(v / 2 + s * 0.08, 0.9, 0.1, 0.035, 1.1, 0.05, '#b9bcbd')
      }
      k.box(v / 2, 2.44, 0.05, v, 0.24, 0.16, lime)
      k.box(v / 2, 2.66, 0.04, v, 0.24, 0.16, plum)
      k.box(v / 2, 3.26, -0.02, v, 0.98, 0.1, 'metal:#5d5348')
      for (let x = 0.3; x < v; x += 0.6) k.box(x, 3.26, 0.04, 0.03, 0.96, 0.03, 'metal:#756a55')
    })
  }
  // White range that shows above the bronze parapet.
  on(k, place(hall, 4.55, 12.4), place(hall, 4.55, 5.5), (v) => {
    face(
      k,
      [
        [0, 3],
        [v, 3],
        [v, 11.2],
        [v / 2, 14.9],
        [0, 11.2],
      ],
      [],
      render
    )
    for (const x of [1.6, 4.6]) {
      flat(k, x - 0.5, x + 0.5, 4.9, 5.7, 0.012, 'glass:#354153')
      for (const u of [-0.5, -0.17, 0.17, 0.5]) k.box(x + u, 5.3, 0.02, 0.035, 0.8, 0.03, white)
      for (const y of [4.9, 5.3, 5.7]) k.box(x, y, 0.02, 1.04, 0.035, 0.03, white)
    }
  })
  plain(k, place(hall, 4.6, 5.65), place(hall, -3.4, 5.65), 3, 11.3, [], render)
}

/** Three-storey house of red brick with a large stack, and the low hipped one beside it. */
export function yardHouses(k: Kit, foot: Foot) {
  const eave = 8.7,
    p = (u: number, d: number) => place(hall, u, d),
    low = 6.3
  const tall: Vec2[] = [p(15.4, 24.2), p(15.4, 31), p(9.93, 31), p(9.46, 24.0)]
  plain(k, tall[0], tall[1], 3, eave, [], plum)
  on(k, tall[1], tall[2], (w) => {
    face(
      k,
      [
        [0, 3],
        [w, 3],
        [w, eave],
        [w / 2, 11.75],
        [0, eave],
      ],
      [],
      plum
    )
    coping(k, 0, w, eave, 11.75, 0)
  })
  on(k, tall[2], [149.9, -522.3], (w) => {
    const base = foot(tall[2], tall[3]),
      wins = [1.6, 4.6].flatMap((x): Lights[] =>
        [-0.05, 2.9, 5.9].map((y) => ({
          x,
          low: y + 0.4,
          high: y + 2,
          w: 0.95,
          n: 1,
          jamb: 0.04,
          head: 0.14,
          tint: worn,
        }))
      )
    face(k, rect(0, w, base, eave), wins.map(lightHole), plum)
    for (const o of wins) lights(k, o)
    k.box(w / 2, eave - 0.02, 0.15, w, 0.13, 0.14, iron)
  })
  for (const s of both)
    roof(k, [
      H(12.6 + s * 3.2, 31, eave - 0.25),
      H(12.6 + s * 3.2, 23.8, eave - 0.25),
      H(12.6, 23.8, 11.7),
      H(12.6, 31, 11.7),
    ])

  // Low house: the mapped corners, hipped all round.
  const ring: Vec2[] = [p(21.6, 26.1), [161.9, -513.3], [168.9, -518.7], [162, -530.7], tall[2]]
  ring.slice(0, 4).forEach((a, i) => {
    const b = ring[i + 1],
      base = foot(a, b)
    on(k, a, b, (w) => {
      const n = w > 5 ? Math.max(1, Math.round(w / 3.6)) : 0,
        wins = Array.from({ length: n }, (_, j) => (w * (j + 0.5)) / n).flatMap((x): Lights[] =>
          [0.35, 3.5].map((y) => ({
            x,
            low: y,
            high: y + 1.65,
            w: 0.95,
            n: 1,
            jamb: 0.04,
            head: 0.14,
            tint: worn,
          }))
        )
      face(k, rect(0, w, base, low), wins.map(lightHole), plum)
      for (const o of wins) lights(k, o)
      k.box(w / 2, low - 0.02, 0.16, w, 0.13, 0.14, iron)
    })
  })
  const q = [p(9.7, 30.5), p(10.15, 39), p(24.4, 36.9), p(24.3, 27.6), p(21.6, 24.2), p(9.6, 24.2)].map((v) =>
      up(v, low)
    ),
    [r, t] = [up(p(14.4, 33.2), 9.4), up(p(19.6, 32.2), 9.4)]
  roof(k, [q[1], q[0], r])
  roof(k, [q[2], q[1], r, t])
  roof(k, [q[3], q[2], t])
  roof(k, [q[5], q[4], t, r])
  roof(k, [q[4], q[3], t])
  roof(k, [q[0], q[5], r])
  beam(k, r, t, 0.1, 0.24, '#8d6250')
  beam(k, q[1], r, 0.1, 0.24, '#8d6250')
  beam(k, q[2], t, 0.1, 0.24, '#8d6250')
}
