import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, face, flat, sheet, type Point } from '../regional/homeFinish'
import {
  archRing,
  door,
  lights,
  onFront,
  opening,
  passage,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { blossom, boards, boundary, irons } from '../regional/sturtonCorners'
import { railings } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// 152 to 156 Sturton Street, flats of buff brick from the end of the last
// century. A gateway with a grey stone ring leads through the north end, and
// two doors have the same ring. Railings stand on low planters along the front.
// Seen on: https://www.geograph.org.uk/photo/6688244 (10 October 2019, gateway)
// and https://www.geograph.org.uk/photo/6637943 (13 April 2019, along the
// front). Opening sizes are scaled from these. The height follows the 2019
// survey. The back and the yard are estimates.
const buff = coat('brick:#c8a773'),
  tiles = coat('plain:#4d4c4e')
const white = '#eff0ee',
  stone = '#a3a09a',
  iron = '#1b1c1e',
  coping = '#8c4d3c'
const eaves = 5.6,
  top = 8.95,
  deep = 9.4,
  mid = deep / 2
const plain: Bands = [[99, buff]]
const gate = { x: 1.14, w: 1.46, top: 2.63 }

/** White sash almost flush with the brick, on a thick white sill. */
function window(k: Kit, o: Opening) {
  sash(k, o, { frame: white, lights: 1 })
  // Curtains drawn to one side.
  const d = Math.round(o.x) % 2 ? 1 : -1
  sheet(k, o.x + d * 0.36 - 0.07, o.x + d * 0.36 + 0.07, o.low + 0.07, o.top - 0.07, 0.029 - o.deep, '#bdbab2')
  sill(k, o, white, 0.06, 0.07, 0.04)
}

function front(k: Kit, s: Site) {
  const W = s.width
  const step = (x: number) => s.grade(x, 0.4) + 0.06
  const way = { ...opening(gate.x, gate.w, s.grade(gate.x, 0.2) + 0.01, gate.top, 0.22), round: true }
  const doors = [6.2, 11].map((x) => ({ ...opening(x, 0.98, step(x), 2.56, 0.16), round: true }))
  const ground = [3.25, 8.1, 13.2].map((x) => opening(x, 1, 0.95, 2.48, 0.045)),
    uppers = [1.3, 3.2, 6.1, 8, 10.9, 12.8].map((x) => opening(x, 0.95, 3.65, 5.22, 0.045))
  wall(k, s, [0, 0], [W, 0], { tops: eaves, bands: plain, ops: [way, ...doors, ...ground, ...uppers] }, () => {
    for (const o of [...ground, ...uppers]) window(k, o)
    ring(k, way, 0.3)
    joints(k, way, 0.3)
    for (const o of doors) {
      ring(k, o, 0.26)
      joints(k, o, 0.3)
      // Grey panel in the head of the arch over the door.
      door(
        k,
        { ...o, top: o.top - 0.42, round: false },
        { paint: '#2d3439', frame: white, kind: 'glazed', step: '#8f8c86' }
      )
      k.box(o.x, o.top - 0.2, -0.13, o.w, 0.46, 0.04, dim(stone, 0.82))
      k.box(o.x + 0.78, 1.34, 0.05, 0.2, 0.26, 0.1, '#8f9294')
      k.ball(o.x + 0.72, 2.26, 0.13, 0.08, 0.08, 0.08, 'glass:#e3d9b8')
      k.box(o.x + 0.72, 2.34, 0.07, 0.05, 0.05, 0.14, '#a88f55')
    }
    // Plates beside the gateway.
    k.box(2.36, 2.13, 0.02, 0.26, 0.28, 0.03, '#b9bbbc')
    k.box(2.36, 2.13, 0.037, 0.1, 0.1, 0.006, '#a32a32')
    k.box(2.33, 1.68, 0.018, 0.36, 0.34, 0.03, '#7f8387')
    k.box(2.33, 1.33, 0.018, 0.36, 0.32, 0.03, '#84888b')
    for (let i = 0; i < 4; i++) k.box(2.33, 1.78 - i * 0.055, 0.035, 0.26, 0.014, 0.004, '#c9ccce')
    pipe(k, 0.07, 0.05, eaves - 0.5, 0.07, iron, 0.05)
    pipe(k, W - 0.08, 0.05, eaves - 0.5, 0.07, iron, 0.05)
    // Bricks corbelled out at both ends to meet the gutter.
    for (const x of [0.11, W - 0.11]) {
      for (let i = 0; i < 7; i++)
        k.box(x, 5.02 + i * 0.077, 0.02 + i * 0.019, 0.22, 0.066, 0.04 + i * 0.038, buff.tint)
      k.rod(x < 1 ? 0.07 : W - 0.08, 5.1, 0.07, x < 1 ? 0.07 : W - 0.08, eaves - 0.12, 0.34, 0.05, iron, 7)
    }
  })
  // It ends at the lining of the opening in the back wall.
  passage(k, s, { ...gate, low: way.low, deep: deep - 0.1, from: 0.2 }, buff, flat('asphalt:#a5a19a'))
  // Iron gate a little way inside.
  const z = -0.34,
    h = 2.16
  for (let i = 0; i < 13; i++)
    k.box(gate.x - 0.66 + i * 0.11, way.low + h / 2 + 0.05, z, 0.017, h - 0.06, 0.017, iron)
  for (const y of [0.12, 1.15, 1.98]) k.box(gate.x, way.low + y, z, gate.w - 0.04, 0.045, 0.035, iron)
  for (const d of [-1, 1]) k.box(gate.x + d * 0.69, way.low + h / 2, z, 0.06, h, 0.06, iron)
  k.box(gate.x + 0.28, way.low + 1.62, z + 0.03, 0.2, 0.26, 0.01, '#dcdedb')
}
/** Stone ring that laps a little over the edge of the bricks behind it. */
function ring(k: Kit, o: Opening, foot: number) {
  const lap = 0.02
  archRing(k, { ...o, w: o.w - 2 * lap, top: o.top - lap }, stone, 0.3 + lap, foot, 0.05)
}
/** Joints and the two roundels of a stone ring. */
function joints(k: Kit, o: Opening, wide: number) {
  const r = o.w / 2 + wide / 2,
    y = o.top - o.w / 2
  for (const a of [Math.PI * 0.33, Math.PI * 0.67])
    k.box(o.x + r * Math.cos(a), y + r * Math.sin(a), 0.0505, wide, 0.012, 0.004, '#77746f', 0, 0, a)
  for (const d of [-1, 1]) {
    k.box(o.x + d * (r + 0.01), y + 0.004, 0.064, wide + 0.05, 0.012, 0.004, '#77746f')
    k.cyl(o.x + d * (r + 0.01), y - 0.14, 0.064, 0.06, 0.06, 0.012, '#8a8781', 12, Math.PI / 2)
    k.cyl(o.x + d * (r + 0.01), y - 0.14, 0.067, 0.045, 0.045, 0.012, '#b1aea7', 12, Math.PI / 2)
  }
}

function sides(k: Kit, s: Site) {
  const W = s.width
  const [, se, nw] = s.ring
  const S: Vec2 = [W + ((se[0] - W) * deep) / -se[1], -deep],
    N: Vec2 = [nw[0] * (deep / -nw[1]), -deep]
  const tops: Vec2[] = [
    [0, eaves],
    [mid, top],
    [deep, eaves],
  ]
  wall(k, s, [W, 0], S, { tops, bands: plain })
  wall(k, s, N, [0, 0], { tops, bands: plain })
  const L = S[0] - N[0]
  const at = (x: number) => S[0] - x
  const way = { ...opening(at(gate.x), gate.w, s.grade(gate.x, -deep - 0.2) + 0.01, gate.top, 0.1) }
  const uppers = [2.6, 5, 7.6, 10.2, 12.6, 14.8].map((x) => opening(at(x), 0.95, 3.65, 5.2, 0.05)),
    ground = [4.4, 9, 14].map((x) => opening(at(x), 1.2, 0.95, 2.2, 0.05)),
    doors = [6.4, 11.4].map((x) => opening(at(x), 0.92, s.grade(x, -deep - 0.3) + 0.06, 2.14, 0.1))
  wall(k, s, S, N, { tops: eaves, bands: plain, ops: [way, ...uppers, ...ground, ...doors] }, () => {
    for (const o of uppers) window(k, o)
    for (const o of ground) {
      lights(k, o, { frame: white, parts: 2 })
      sill(k, o, white, 0.05, 0.07, 0.04)
    }
    for (const o of doors) door(k, o, { paint: '#e2e3e0', frame: white, kind: 'glazed', step: '#8f8c86' })
    pipe(k, L / 2, 0.05, eaves - 0.2, 0.08, iron, 0.05)
  })
}

function roof(k: Kit, s: Site) {
  const W = s.width
  const o = {
    eaves,
    run: mid,
    rise: top - eaves,
    out: 0.3,
    ends: [0.06, 0.06] as Vec2,
    paint: tiles,
    trim: white,
    gutter: iron,
  }
  pitch(k, s, [0, 0], [W, 0], o)
  pitch(k, s, [W + 0.2, -deep], [0.05, -deep], o)
  ridge(k, [-0.06, top, -mid], [W + 0.2, top, -mid], '#3f3e40', 0.1)
  // Roof windows.
  const rise = (top - eaves) / mid
  const pane = (x: number, from: number, back: number, w: number, side: 1 | -1) => {
    const at = (u: number, d: number, up: number): Point => [
      u,
      eaves + rise * d + up,
      side > 0 ? -d : -deep + d,
    ]
    const quad = (a: number, d: number, e: number, up: number, tint: string) => {
      const p = [at(x - a, d, up), at(x + a, d, up), at(x + a, e, up), at(x - a, e, up)]
      if (side < 0) p.reverse()
      k.tri(p[0], p[1], p[2], tint)
      k.tri(p[0], p[2], p[3], tint)
    }
    quad(w / 2, from, back, 0.05, '#2f3133')
    quad(w / 2 - 0.07, from + 0.08, back - 0.08, 0.065, 'glass:#8d9aa3')
  }
  for (const x of [2.4, 7.1, 11.9]) pane(x, 2.2, 3.3, 0.8, 1)
  for (const x of [4.2, 9.4, 13.6]) pane(x, 2.1, 3.3, 0.8, -1)
}

/** Railings over low planters in front, and the yard behind. */
function outside(k: Kit, s: Site) {
  const rails = irons(0.4, iron, 0.112)
  for (const piece of railings) {
    boundary(k, s, piece, (kit, w, h, d) => {
      kit.box(0, 0.08, 0, w, 0.44, d - 0.03, buff.tint)
      kit.box(0, 0.335, 0, w, 0.09, d, coping)
      for (let x = -w / 2 + 0.11; x < w / 2; x += 0.225)
        kit.box(x, 0.337, 0, 0.012, 0.094, d + 0.004, '#a8887a')
      rails(kit, w, h)
    })
    const [a, b] = [piece.from[0], piece.to[0]]
    for (const x of [a + 0.02, b - 0.02]) {
      const y = s.grade(x, 0.3)
      k.box(x, y + 0.08, 0.27, 0.2, 0.44, 0.5, buff.tint)
      k.box(x, y + 0.335, 0.27, 0.22, 0.09, 0.5, coping)
      for (const h of [0.5, 1.09]) k.box(x, y + h, 0.3, 0.03, 0.03, 0.6, iron)
      for (let i = 1; i < 5; i++) k.box(x, y + 0.77, i * 0.12, 0.016, 0.74, 0.016, iron)
    }
    const m = (a + b) / 2
    k.box(m, s.grade(m, 0.3) + 0.2, 0.26, b - a - 0.2, 0.16, 0.46, '#4d4234')
    k.at(m, s.grade(m, 0.3), 0, 0, () =>
      blossom(
        k,
        [0, 0.55, 0.02],
        [b - a - 0.5, 0.55, 0.32],
        ['#6f8a5c', '#7d9868', '#5f7a4f', '#87a070'],
        [],
        Math.round(a * 3),
        1.2
      )
    )
  }
  const [, se, ne] = s.ring
  const y = s.grade(8, -10.8) + 0.015
  const plan: Point[] = [
    [0.1, y, -deep],
    [s.width + 0.2, y, -deep],
    [se[0], y, se[1]],
    [ne[0], y, ne[1]],
  ]
  face(
    k,
    plan,
    flat('asphalt:#aaa59c'),
    plan.map(([x, , z]): Vec2 => [x, -z])
  )
  for (const [from, to] of [
    [[s.width + 0.22, -deep], se],
    [se, ne],
    [ne, [0.08, -deep]],
  ] as [Vec2, Vec2][])
    boundary(k, s, { from, to, high: 1.75, deep: 0.06 }, boards('#7a6750'))
}

const model: BuildingDetail = {
  id: 'w50926473',
  name: '152–156 Sturton Street',
  aliases: ['152 Sturton Street', '154 Sturton Street', '156 Sturton Street'],
  view: [1541.6, -85.6, 1548.6, -84.2, 3.4],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      front(k, s)
      sides(k, s)
      roof(k, s)
      if (k.scope === 'district') outside(k, s)
    })
    return true
  },
}
export default model
