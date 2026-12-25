import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim } from '../regional/homeFinish'
import {
  door,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { paved } from '../regional/sturtonCorners'
import { stair } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// 182 Sturton Street, the end of the terrace beside the Dobblers Inn. The
// ground floor was a takeaway with a full shop front until 2018 or later and is
// a home now, with white painted bricks and sashes where the shop front was.
// The flat over it is still reached by a steel stair in the passage.
// Seen on: https://www.geograph.org.uk/photo/1989325 (31 July 2010, gable, stair
// and stack), https://www.geograph.org.uk/photo/5309764 (13 March 2017) and at the
// edge of the picture of 2024 on
// https://capturingcambridge.org/sturton-town/sturton-street/city-arms-184-sturton-street/
// The conversion is planning application 17/2090/FUL of the city council. Only
// the first window of the new ground floor is on a photograph. The second, the
// door in the passage and the back are estimates.
const brick = coat('gault:#a3957a'),
  buff = coat('gault:#c3b184'),
  white = coat('painted:#e8e8e5'),
  slates = coat('slate:#6b665f')
const plastic = '#f1f2f0',
  stone = '#d9d2c2',
  steel = '#1f2123',
  gutter = '#26282b'
const eaves = 5.5,
  top = 7.3,
  mid = 3.9,
  deep = 7.8,
  wing = 5.4
const plain: Bands = [[99, brick]]

function front(k: Kit, s: Site) {
  const W = s.width
  const ground = [1.24, 4.14].map((x) => opening(x, 1, 0.98, 2.36, 0.1))
  const uppers = [1.65, 4.27].map((x) => opening(x, 1.13, 3.58, 5.22, 0.05))
  wall(
    k,
    s,
    [0, 0],
    [W, 0],
    {
      tops: eaves,
      bands: [
        [0.24, brick],
        [3.04, white],
        [99, brick],
      ],
      ops: [...ground, ...uppers],
    },
    () => {
      for (const o of ground) {
        sash(k, o, { frame: plastic, lights: 2 })
        sill(k, o, stone, 0.06, 0.09, 0.08)
        k.box(o.x, o.top + 0.12, 0.012, o.w + 0.3, 0.24, 0.035, '#e6e2d8')
      }
      for (const o of uppers) {
        lights(k, o, { frame: plastic, parts: 1, transom: 4.52, glass: 'glass:#4d5f78' })
        sill(k, o, plastic, 0.05, 0.05, 0.03)
        // Sash of the top light, hung in front of the frame.
        for (const d of [-1, 1]) k.box(o.x + d * 0.47, 4.86, 0.045 - o.deep, 0.06, 0.62, 0.05, plastic)
      }
      k.box(W / 2, 3.06, 0.03, W - 0.02, 0.05, 0.08, '#e4e4e0')
      k.box(0.36, 1.92, 0.015, 0.17, 0.17, 0.03, '#2b2d30')
      k.box(3.62, 3.52, 0.05, 0.14, 0.24, 0.09, plastic)
    }
  )
}

function gable(k: Kit, s: Site) {
  const ne = s.ring[2]
  const L = -ne[1]
  const at = (u: number) => L - u
  const landing = opening(at(5.4), 0.62, 3.7, 4.95, 0.09),
    flat = opening(at(8.3), 0.92, stair.floor + 0.02, stair.floor + 2.06, 0.1),
    home = opening(at(6.85), 0.94, s.grade(-0.6, -6.85) + 0.05, 2.12, 0.13)
  const line: Vec2 = [ne[0] * (deep / L), -deep]
  const off = L - deep
  wall(k, s, line, [0, 0], {
    tops: [
      [0, eaves],
      [mid, top],
      [deep, eaves],
    ],
    bands: plain,
    phase: off,
    ops: [landing, home].map((o) => ({ ...o, x: o.x - off })),
  })
  wall(k, s, ne, line, { tops: wing, bands: [[99, buff]], ops: [flat] })
  onEdge(k, ne, [0, 0], () => {
    lights(k, landing, { frame: plastic, parts: 1, transom: 4.55, glass: 'glass:#a9b79a' })
    sill(k, landing, plastic, 0.04, 0.05, 0.03)
    door(k, flat, { paint: '#7a4630', frame: '#6b3d2a', kind: 'plain', step: false })
    door(k, home, { paint: '#3d4a52', frame: plastic, kind: 'glazed' })
    pipe(k, at(4.55), 1.2, 5.05, 0.1, '#e9e9e6', 0.055)
    for (const y of [1.6, 3.1, 4.7]) k.box(at(4.55), y, 0.07, 0.17, 0.05, 0.14, '#dcdcd8')
    // Cable from the front to the back.
    k.box(L - 3.2, 3.22, 0.02, 6.4, 0.035, 0.035, '#3b3a38')
    k.rod(at(0.1), 5.15, 0.02, at(5), 4.75, 0.02, 0.014, '#3b3a38', 4)
  })
}

function back(k: Kit, s: Site) {
  const [e, se, ne] = s.ring
  const line: Vec2 = [e[0] - 0.08, -deep]
  const windows = [
    opening(1.6, 1.1, 3.6, 4.9),
    opening(4.4, 1.1, 3.6, 4.9),
    opening(1.7, 1.5, 0.9, 2.15),
    opening(4.4, 1, 0.08, 2.12),
  ]
  wall(k, s, se, ne, { tops: wing, bands: [[99, buff]], ops: windows }, () => {
    for (const o of windows.slice(0, 3)) {
      lights(k, o, { frame: plastic, parts: 2 })
      sill(k, o, plastic)
    }
    door(k, windows[3], { paint: '#e4e5e2', frame: plastic, kind: 'glazed' })
  })
  wall(k, s, line, se, { tops: wing, bands: [[99, buff]] })
  slope(
    k,
    s,
    [
      [-0.1, wing + 0.02, -deep + 0.1],
      [line[0], wing + 0.02, -deep + 0.1],
      [se[0], wing + 0.02, se[1]],
      [ne[0], wing + 0.02, ne[1]],
    ],
    coat('felt:#5b5c5d'),
    wing
  )
  k.box((se[0] + ne[0]) / 2, wing + 0.02, ne[1] + 0.05, se[0] - ne[0] + 0.1, 0.13, 0.12, '#dfe0dc')
  k.box(ne[0] / 2 - 0.03, wing + 0.02, (ne[1] - deep) / 2, 0.12, 0.13, -ne[1] - deep, '#dfe0dc')
}

function roof(k: Kit, s: Site) {
  const W = s.width
  const o = { eaves, run: mid, rise: top - eaves, paint: slates, trim: '#2b2d2f', gutter }
  pitch(k, s, [0, 0], [W, 0], { ...o, ends: [0.03, 0] })
  pitch(k, s, [W, -deep], [0, -deep], { ...o, out: 0.06, ends: [0, 0.03], trim: undefined })
  ridge(k, [0.3, top, -mid], [W, top, -mid], '#6b6761', 0.09)
  stack(k, {
    x: 0.31,
    z: -mid,
    wide: 0.6,
    long: 1.75,
    low: 6.6,
    top: 8.5,
    pots: 4,
    brick,
    clay: '#a9503c',
    tall: 0.5,
  })
  k.rod(0.2, 7.9, -2.95, 0.2, 9.7, -2.95, 0.016, '#6f7274', 5)
}

/** Lobby of the flat on posts, and the steel stair up to it. */
function access(k: Kit, s: Site) {
  const steps = [0.1, -1, -2, -4, -6, -8, -10, -11.2]
  paved(
    k,
    s,
    steps.map((z): Vec2 => [-0.03 + z * 0.011, z]),
    steps.map((z): Vec2 => [-2.92 + z * 0.01, z])
  )
  const { x, wide, foot, head, landing, floor } = stair
  const base = s.grade(x, -foot)
  const [l, r] = [x - wide / 2, x + wide / 2]
  // Treads between two strings.
  const n = 13,
    rise = (floor - base) / n,
    going = (head - foot) / (n - 1)
  for (let i = 0; i < n - 1; i++)
    k.box(x, base + (i + 1) * rise - 0.02, -foot - (i + 0.5) * going, wide - 0.08, 0.035, 0.24, steel)
  const lean = Math.atan2(floor - base, head - foot),
    long = Math.hypot(floor - base, head - foot)
  const post = (px: number, y: number, z: number, h: number) => k.box(px, y + h / 2, z, 0.045, h, 0.045, steel)
  for (const side of [l, r]) {
    k.box(side, (base + floor) / 2 - 0.06, -(foot + head) / 2, 0.05, 0.22, long, steel, lean)
    for (const up of [0.5, 0.95])
      k.box(side, (base + floor) / 2 + up, -(foot + head) / 2, 0.04, 0.04, long, steel, lean)
    for (const t of [0.02, 0.35, 0.68, 0.99])
      post(side, base + (floor - base) * t, -foot - (head - foot) * t, 0.97)
  }
  k.box(x, floor - 0.05, -(head + landing) / 2, wide + 0.08, 0.08, landing - head, steel)
  for (const up of [0.5, 0.97]) k.box(l, floor + up, -(head + landing) / 2, 0.04, 0.04, landing - head, steel)
  for (const z of [head + 0.05, landing - 0.1]) {
    post(l, s.grade(l, -z), -z, floor - s.grade(l, -z))
    post(l, floor, -z, 0.97)
  }
  // Lobby with a flat roof and a white fascia.
  const [a, b, west, east] = [-1.12, 0, -7.7, -10]
  const cream = coat('gault:#d2bf8c')
  const ceiling = 5.05
  const way = opening((b - a) / 2, 0.86, floor + 0.02, floor + 2.05, 0.06)
  const walls = { base: floor - 0.12, tops: ceiling, bands: [[99, cream]] as Bands }
  wall(k, s, [a, west], [b, west], { ...walls, ops: [way] }, () =>
    door(k, way, { paint: '#7a4630', frame: '#6b3d2a', kind: 'plain', step: false })
  )
  wall(k, s, [a, east], [a, west], walls)
  wall(k, s, [b, east], [a, east], walls)
  k.box((a + b) / 2, floor - 0.17, (west + east) / 2, b - a, 0.12, west - east, '#8f8d88')
  k.box(
    (a + b) / 2 - 0.03,
    ceiling + 0.12,
    (west + east) / 2 + 0.2,
    b - a + 0.1,
    0.24,
    west - east + 0.7,
    '#ecece8'
  )
  k.box(
    (a + b) / 2 - 0.03,
    ceiling + 0.26,
    (west + east) / 2 + 0.2,
    b - a + 0.04,
    0.05,
    west - east + 0.6,
    '#5b5c5d'
  )
  for (const z of [west - 0.08, east + 0.08]) {
    const y = s.grade(a, z)
    k.box(a + 0.05, (y + floor) / 2 - 0.1, z, 0.1, floor - y - 0.2, 0.1, dim(steel, 1.2))
  }
}

const model: BuildingDetail = {
  id: 'w52115599',
  name: '182 Sturton Street',
  aliases: ['Moghul Tandoori'],
  view: [1525.9, -153.6, 1532.6, -150, 3.6],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      front(k, s)
      gable(k, s)
      back(k, s)
      roof(k, s)
      if (k.scope === 'district') access(k, s)
    })
    return true
  },
}
export default model
