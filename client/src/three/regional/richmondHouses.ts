import type { Feature, Vec2 } from '../../geo'
import type { Opening } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import {
  airBrick,
  archway,
  bare,
  black,
  ceiling,
  colonnette,
  cream,
  darkGreen,
  dentils,
  door,
  dormer,
  eaves,
  frontSlope,
  gutter,
  onFace,
  over,
  painted,
  plinth,
  skin,
  wall,
  white,
  window,
  type Row,
} from './richmondParts'

// Fronts of the houses and the passage that runs under both terraces.
// The pavement in front of a terrace is nearly level, so each has one datum in metres.
export const johnsLevel = 2.21,
  richmondLevel = 1.64

/** Ends of the walls on either side of the passage: street corner and garden corner. */
const passages = {
  // Between 3 and 4 St John's Road, seen from that road.
  johns: {
    left: [
      [65.5, -729.8],
      [59, -735.6],
    ],
    right: [
      [66.6, -731.4],
      [59.99, -736.81],
    ],
    depths: [
      [4.2, 8.71],
      [3.8, 8.75],
    ],
  },
  // Between 5 and 4 Richmond Terrace, seen from that street.
  richmond: {
    left: [
      [42.7, -747.5],
      [49.94, -743.64],
    ],
    right: [
      [42.6, -746.1],
      [49.7, -742.3],
    ],
    depths: [
      [4, 8.45],
      [4, 8.05],
    ],
  },
} satisfies Record<string, { left: [Vec2, Vec2]; right: [Vec2, Vec2]; depths: [Vec2, Vec2] }>

/** Rooms and roof over the passage, its arches, side to side, and the setts on its floor. */
export function passage(
  k: Kit,
  site: Feature,
  row: Row,
  name: keyof typeof passages,
  brick: string,
  roof: string,
  upper?: (k: Kit, w: number) => Opening[]
) {
  const { left, right, depths } = passages[name]
  const g = row.ground
  const mix = (a: Vec2, b: Vec2, f: number): Vec2 => [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])]
  // The arched foot of each front carries the wall of the first floor.
  onFace(k, site, g, left[0], right[0], (w) => {
    wall(k, 0, w, 3.02, eaves + 0.09, brick, upper?.(k, w) ?? [])
    gutter(k, 0, w)
  })
  archway(k, site, g, left[0], right[0], 3.02, 0.34, brick, bare)
  onFace(k, site, g, right[1], left[1], (w) => {
    wall(k, 0, w, 3.02, eaves + 0.09, bare, [])
    gutter(k, 0, w)
  })
  archway(k, site, g, right[1], left[1], 3.02, 0.34, bare, bare)
  // Three more brick arches stand one behind the other inside.
  for (const f of [0.27, 0.52, 0.77]) {
    const [p, q] = [mix(left[0], left[1], f), mix(right[0], right[1], f)],
      [r, s] = [mix(left[0], left[1], f + 0.028), mix(right[0], right[1], f + 0.028)]
    archway(k, site, g, p, q, ceiling, 0.22, bare, bare, 2.7)
    archway(k, site, g, s, r, ceiling, 0.22, bare, bare, 2.7)
  }
  onFace(k, site, g, row.a, row.b, () => {
    const at = (p: Vec2, y: number): [number, number, number] => {
      const [x, d] = row.local(p)
      return [x, y, -d]
    }
    skin(
      k,
      [at(left[0], ceiling), at(right[0], ceiling), at(right[1], ceiling), at(left[1], ceiling)],
      [0, -1, 0],
      'plaster:#b5ac9b'
    )
    // The slates run on from one house to the next.
    const [a, b] = [left, right].map((side, i) => {
      const [x, d] = row.local(side[0]),
        [u, v] = row.local(side[1])
      const [crest, back] = depths[i]
      const point = (depth: number, y: number): [number, number, number] => [
        x + ((u - x) * (depth - d)) / (v - d),
        y,
        -depth,
      ]
      return [point(d - over, eaves), point(d + crest, 8.55), point(d + back + over, eaves)]
    })
    for (const i of [0, 1]) {
      skin(k, [a[i], b[i], b[i + 1]], [0, 1, 0], roof)
      skin(k, [a[i], b[i + 1], a[i + 1]], [0, 1, 0], roof)
    }
    const [p, q] = [a[1], b[1]]
    k.box(
      (p[0] + q[0]) / 2,
      8.58,
      (p[2] + q[2]) / 2,
      Math.hypot(q[0] - p[0], q[2] - p[2]),
      0.09,
      0.2,
      'slate:#8f9198',
      0,
      -Math.atan2(q[2] - p[2], q[0] - p[0])
    )
  })
  if (k.scope !== 'district') return
  terrain(k, () => {
    const steps = 4
    for (let i = 0; i < steps; i++) {
      const [f, h] = [i / steps, (i + 1) / steps]
      const quad = [
        mix(left[0], left[1], f),
        mix(right[0], right[1], f),
        mix(right[0], right[1], h),
        mix(left[0], left[1], h),
      ].map(([x, z]): [number, number, number] => [x, -0.028, z])
      k.tri(quad[0], quad[1], quad[2], 'setts:#b5a48c')
      k.tri(quad[0], quad[2], quad[3], 'setts:#b5a48c')
    }
  })
}

type House = {
  /** Left edge and width, seen from the street. */
  x: number
  w: number
  /** 1 has the door on the left, -1 on the right. */
  hand: 1 | -1
  wall: string
  door?: string
}

/** 4 to 12 St John's Road: splayed white heads, a line of small bricks and two sashes above. */
export function johnsHouses(
  k: Kit,
  houses: (House & { three?: true; number?: string })[],
  base: number,
  grade: (x: number) => number,
  slope = frontSlope(3.8)
) {
  houses.forEach((h, i) => {
    const r = h.x + h.w,
      entry = h.hand > 0 ? h.x + 0.64 : r - 0.64,
      room = h.x + h.w * (h.hand > 0 ? 0.65 : 0.35)
    const floor = grade(entry)
    const tint = h.wall === bare ? white : h.wall
    const holes = [
      door(k, entry, floor, h.door ?? darkGreen, 'splay', { tint: white, w: 0.88, high: 2.5 }),
      window(k, room, h.three ? 1.34 : 1.08, 0.92, 2.36, { top: 'splay', three: h.three, lights: 2 }),
      window(k, h.hand > 0 ? h.x + 0.98 : r - 0.98, 0.84, 3.62, 5.28, { tint }),
      window(k, h.hand > 0 ? r - 1.42 : h.x + 1.42, 0.84, 3.62, 5.28, { tint }),
    ]
    wall(k, h.x, r, base, eaves + 0.09, h.wall, holes)
    if (h.number)
      k.sign(entry, floor + 1.86, -0.012, 0.13, 0.15, h.number, 'transparent', '#e9e6da', 0, { weight: 500 })
    const line = h.wall === bare ? 'stock:#a39a8a' : h.wall
    k.box(h.x + h.w / 2, 3.32, 0.018, h.w, 0.07, 0.07, line)
    dentils(k, h.x, r, 3.24, line)
    if (h.wall !== bare) plinth(k, h.x, r, base, floor + 0.28, [[entry - 0.45, entry + 0.45]])
    dormer(k, h.x + h.w * (h.hand > 0 ? 0.56 : 0.44), slope, 0.8 + (i % 3) * 0.06)
  })
}

type Upper = 'pair' | 'two' | 'one-pair'
/** Richmond Terrace: houses in mirrored pairs, mostly painted, with a string at the first floor. */
export function richmondHouses(
  k: Kit,
  houses: (House & { head: 'round' | 'splay'; upper: Upper; curve?: true; shaft?: string })[],
  base: number,
  grade: (x: number) => number,
  slope = frontSlope(4)
) {
  houses.forEach((h, i) => {
    const r = h.x + h.w,
      side = (d: number) => (h.hand > 0 ? h.x + d : r - d)
    const plain = h.wall === bare,
      tint = plain ? white : h.wall
    const room = side(h.w * 0.65)
    const holes: Opening[] = []
    if (h.door) {
      const at = side(0.64)
      holes.push(
        door(k, at, grade(at), h.door, h.head, {
          tint,
          w: 0.9,
          high: h.head === 'round' ? 2.42 : 2.5,
          ...(h.door === '#e4e0d4' ? { flush: true, panels: '#cbc6b9' } : {}),
        })
      )
    }
    holes.push(
      window(k, room, 1.42, 0.86, 2.42, {
        top: plain ? 'splay' : h.curve ? 'curve' : 'key',
        three: true,
        tint,
      })
    )
    if (h.upper === 'pair') holes.push(colonnette(k, room, 1.5, 3.62, 5.22, tint, h.shaft))
    else if (h.upper === 'one-pair')
      holes.push(
        window(k, side(0.95), 0.8, 3.62, 5.22, { tint }),
        colonnette(k, room, 1.42, 3.62, 5.22, tint, h.shaft)
      )
    else
      holes.push(
        window(k, side(1.05), 0.82, 3.62, 5.22, { tint }),
        window(k, side(h.w - 1.35), 0.82, 3.62, 5.22, { tint })
      )
    wall(k, h.x, r, base, eaves + 0.09, h.wall, holes)
    k.box(h.x + h.w / 2, 3.24, 0.016, h.w, 0.09, 0.07, plain ? 'stock:#a39a8a' : h.wall)
    dentils(k, h.x, r, eaves - 0.16, plain ? 'stock:#a39a8a' : h.wall, 0.24)
    if (!plain) {
      const gap: [number, number][] = h.door ? [[side(0.64) - 0.46, side(0.64) + 0.46]] : []
      plinth(k, h.x, r, base, grade(room) + 0.3, gap)
    }
    for (const x of [room - 1.02, room + 1.02]) if (x > h.x + 0.2 && x < r - 0.2) airBrick(k, x, 0.66)
    // Iron boot scraper in its small hole beside the step.
    if (h.door) k.box(side(1.3), grade(side(1.3)) + 0.2, 0.012, 0.2, 0.28, 0.03, black)
    dormer(k, side(h.w * 0.5), slope, 0.78 + (i % 3) * 0.05)
  })
}

export { cream, painted }
