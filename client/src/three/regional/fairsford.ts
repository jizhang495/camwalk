import { Color } from 'three'
import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { coat } from './homeFinish'
import { sheet, stack, type P3 } from './placeParts'

// Fairsford Place: one mansard design for all homes but the corner house, which is in
// fairsfordCorner.ts. A stone-faced ground floor, gault brick above it, a corbel course
// under the coping and a white dormer over each sash.
//
// Fronts of 18 to 21: https://www.rightmove.co.uk/properties/89442111 (listing of 2026).
// The whole row from the north, with stacks, pipes and gable windows:
// https://www.geograph.org.uk/photo/5512027 (26 August 2017). 22 and the gable of 21:
// https://www.rightmove.co.uk/properties/168394178 (2025). The listings were looked at
// only. Heights follow the survey flown on 11 December 2019. The row across the south end
// can be made out in the photo of 2017: one wide dormer to a home, blue door, white garage.
// Estimated: doors and garages of 2 to 6, 9 to 12, 14 and 15, every back, and the yards.
const gault = coat('gault:#b9a67e')
export const brick = gault.tint,
  pale = 'stock:#ffffe6',
  facing = 'stone:#fffdf4',
  stone = 'matte:#cbb68f',
  dressing = 'stone:#cfdaf0',
  slate = coat('plain:#62676e').tint,
  lead = 'metal:#4a4c50',
  white = '#efeee9',
  black = '#1c1d1f'
// The scans are darker than the pale brick and the smooth stone of the photographs.
const gains: Record<string, number> = { [brick]: gault.gain, [facing]: 1.55 }
const joint = '#a3906c',
  pane = 'glass:#3a434e'

export const cornice = 6.42
const bend = 8.3,
  crest = 9.3,
  flat = 1

/** The front of a row from left to right as seen from the street, and the depth of its main range. */
export type Row = { a: Vec2; b: Vec2; deep: number; inset?: number }
type Rear = {
  /** Depth of a low range along the whole back. */
  low?: number
  /** Two-storey piece: from and to along the row, and its depth. */
  bay?: [number, number, number]
  /** Distance from the front to the wall at the end of the yard. */
  yard?: number
}
export type Home = {
  row: Row
  /** Party walls in metres along the row. */
  at: [number, number]
  /** Middle of the front door, garage and ground windows in metres from the left party wall. */
  door: number
  paint: string
  glazed?: boolean
  garage?: number
  windows?: number[]
  sashes: number[]
  /** Middle and number of lights of each dormer. */
  dormers: [number, 2 | 3][]
  /** Free ends with a gable and a parapet. */
  ends?: ('left' | 'right')[]
  /** Rainwater pipe and stack over the right party wall. */
  pipe?: boolean
  stack?: boolean
  rear?: Rear
}

/** One triangle in its true colour. Exports keep the plain scan. */
export function tri(k: Kit, a: P3, b: P3, c: P3, finish: string, uv?: Vec2[]) {
  const gain = k.scope === 'district' ? (gains[finish] ?? 1) : 1
  k.tri(a, b, c, finish, uv, gain > 1 ? [gain, gain, gain] : undefined)
}
export function rect(k: Kit, l: number, r: number, b: number, t: number, z: number, finish: string) {
  tri(k, [l, b, z], [r, b, z], [r, t, z], finish)
  tri(k, [l, b, z], [r, t, z], [l, t, z], finish)
}
export type Hole = { x: number; w: number; low: number; top: number }

/** A wall face with real openings. Its courses run on through the whole row. */
export function wall(k: Kit, [l, r]: Vec2, [b, t]: Vec2, holes: Hole[], finish: string, reveal = 0.12, z = 0) {
  let from = l
  for (const { x, w, low, top } of [...holes].sort((p, q) => p.x - q.x)) {
    const [p, q] = [x - w / 2, x + w / 2]
    if (p > from) rect(k, from, p, b, t, z, finish)
    if (low > b) rect(k, p, q, b, low, z, finish)
    if (t > top) rect(k, p, q, top, t, z, finish)
    const back = z - reveal,
      foot = Math.max(b, low)
    for (const [x, near, far] of [
      [p, z, back],
      [q, back, z],
    ]) {
      const ring: P3[] = [
          [x, foot, near],
          [x, foot, far],
          [x, top, far],
          [x, top, near],
        ],
        uv = ring.map(([, y, d]): Vec2 => [d, y])
      tri(k, ring[0], ring[1], ring[2], finish, [uv[0], uv[1], uv[2]])
      tri(k, ring[0], ring[2], ring[3], finish, [uv[0], uv[2], uv[3]])
    }
    tri(k, [p, top, back], [q, top, back], [q, top, z], finish)
    tri(k, [p, top, back], [q, top, z], [p, top, z], finish)
    from = q
  }
  if (r > from) rect(k, from, r, b, t, z, finish)
}

/** Sash with narrow margin panes at both sides. The upper half stands in front. */
export function marginSash(k: Kit, { x, w, low, top }: Hole, z = -0.1, arch = true) {
  const y = (low + top) / 2,
    h = top - low,
    side = 0.075
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - side)) / 2, y, z + 0.045, side, h, 0.09, white)
    k.box(x, y + (s * (h - 0.08)) / 2, z + 0.044, w - 2 * side, 0.08, 0.088, white)
    const half = y + (s * h) / 4,
      face = z + (s > 0 ? 0.03 : 0.005)
    k.box(x, half, face, w - 2 * side, h / 2, 0.02, pane)
    for (const u of [-1, 1])
      k.box(x + u * (w / 2 - side - 0.13), half, face + 0.016, 0.028, h / 2 - 0.05, 0.026, white)
  }
  k.box(x, y, z + 0.045, w - 2 * side, 0.06, 0.07, white)
  k.box(x, low - 0.055, 0.045, w + 0.28, 0.11, 0.25, dressing)
  if (!arch) return
  // Bricks on end over the opening
  const [l, r] = [x - w / 2 - 0.05, x + w / 2 + 0.05]
  const p: P3[] = [
      [l, top, 0.008],
      [r, top, 0.008],
      [r + 0.06, top + 0.225, 0.008],
      [l - 0.06, top + 0.225, 0.008],
    ],
    uv = p.map(([u, v]): Vec2 => [v - top, u])
  tri(k, p[0], p[1], p[2], pale, [uv[0], uv[1], uv[2]])
  tri(k, p[0], p[2], p[3], pale, [uv[0], uv[2], uv[3]])
}

/** Panelled door with a leaded light over it, between flat stone strips. */
export function frontDoor(k: Kit, x: number, y: number, top: number, paint: string, glazed = false) {
  const w = 1.02,
    z = -0.12,
    leaf = y + 2.06,
    light = top - leaf - 0.07,
    groove = '#' + new Color(paint).multiplyScalar(0.55).getHexString()
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.035), (y + top) / 2, z + 0.045, 0.07, top - y, 0.09, white)
  k.box(x, leaf + 0.035, z + 0.045, w - 0.14, 0.07, 0.088, white)
  leaded(k, x, leaf + 0.07 + light / 2, z, w - 0.14, light)
  k.box(x, y + 1.03, z + 0.02, w - 0.14, 2.06, 0.04, paint)
  for (const s of [-1, 1]) {
    const u = x + s * 0.2
    // Shadow line around each raised panel
    for (const [v, h] of [
      [1.42, 1.03],
      [0.44, 0.55],
    ])
      k.box(u, y + v, z + 0.04, 0.315, h, 0.012, groove)
    if (glazed) k.box(u, y + 1.42, z + 0.047, 0.27, 0.98, 0.012, 'glass:#9aa5a6')
    else k.box(u, y + 1.42, z + 0.048, 0.27, 0.98, 0.024, paint)
    k.box(u, y + 0.44, z + 0.048, 0.27, 0.5, 0.024, paint)
  }
  k.box(x, y + 0.81, z + 0.05, 0.26, 0.065, 0.03, 'metal:#b79a55')
  k.box(x - 0.37, y + 1.02, z + 0.06, 0.03, 0.16, 0.05, 'metal:#b79a55')
  k.box(x, y + 1.56, z + 0.055, 0.035, 0.12, 0.035, 'metal:#b79a55')
  k.box(x, y - 0.09, -0.01, w, 0.18, 0.26, dressing)
  strips(k, x, w, y, top)
}

/** Dark glass with pale lead lines. */
function leaded(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box(x, y, z + 0.015, w, h, 0.03, 'glass:#2c333b')
  const n = Math.max(3, Math.round(w / 0.26))
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, y, z + 0.034, 0.012, h, 0.012, '#b9bbb8')
  k.box(x, y, z + 0.035, w, 0.012, 0.012, '#b9bbb8')
}

/** Flat strips beside an opening, with the frieze broken forward above it. */
function strips(k: Kit, x: number, w: number, foot: number, top: number, finish = stone) {
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 + 0.12)
    k.box(u, (foot + top) / 2 - 0.05, 0.02, 0.235, top - foot + 0.1, 0.09, finish)
    k.box(u, top - 0.06, 0.045, 0.27, 0.06, 0.09, finish)
  }
  k.box(x, (top + 2.93) / 2, 0.03, w + 0.5, 2.93 - top, 0.08, finish)
  k.box(x, 2.96, 0.085, w + 0.6, 0.075, 0.21, dressing)
}

/** Up-and-over door with upright ribs and a leaded light over it. */
function garage(k: Kit, x: number, y: number, top: number, w: number, painted: boolean) {
  const z = -0.12,
    leaf = y + 2.08
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.045), (y + top) / 2, z + 0.045, 0.09, top - y, 0.09, white)
  k.box(x, leaf + 0.045, z + 0.045, w - 0.18, 0.09, 0.088, white)
  const inner = w - 0.18
  if (painted) k.box(x, (leaf + 0.09 + top) / 2, z + 0.04, inner, top - leaf - 0.09, 0.08, white)
  else leaded(k, x, (leaf + 0.09 + top) / 2, z, inner, top - leaf - 0.09)
  k.box(x, y + 1.04, z + 0.015, inner, 2.08, 0.03, '#e6e5df')
  const n = Math.round(inner / 0.095)
  for (let i = 1; i < n; i++)
    rect(
      k,
      x + (i / n - 0.5) * inner - 0.011,
      x + (i / n - 0.5) * inner + 0.011,
      y + 0.05,
      leaf - 0.04,
      z + 0.036,
      '#bfbfb9'
    )
  k.box(x, y + 0.88, z + 0.045, 0.05, 0.09, 0.03, black)
  strips(k, x, w, y, top, painted ? 'matte:#e4e2da' : stone)
}

/** Black carriage lantern on a bracket. */
export function lantern(k: Kit, x: number, y = 2.02, out = 0) {
  const z = 0.16 + out
  k.box(x, y - 0.12, 0.02 + out, 0.07, 0.2, 0.04, black)
  k.rod(x, y - 0.14, 0.03 + out, x, y - 0.1, z, 0.014, black, 5)
  k.cyl(x, y + 0.07, z, 0.085, 0.05, 0.26, 'glass:#c9c3ac', 6)
  for (let i = 0; i < 6; i++) {
    const [c, s] = [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)]
    k.rod(x + 0.052 * s, y - 0.06, z + 0.052 * c, x + 0.088 * s, y + 0.2, z + 0.088 * c, 0.008, black, 4)
  }
  k.cyl(x, y + 0.25, z, 0.02, 0.12, 0.11, black, 6)
  k.cyl(x, y + 0.335, z, 0.012, 0.02, 0.06, black, 5)
  k.cyl(x, y - 0.075, z, 0.055, 0.03, 0.04, black, 6)
}

/** Ashlar joints in the stone between the openings. */
function joints(k: Kit, l: number, r: number, foot: number) {
  if (r - l < 0.12) return
  for (let i = 0; i < 9; i++) {
    const y = 0.21 + i * 0.29
    if (y < foot + 0.03 || y > 2.6) continue
    rect(k, l, r, y - 0.004, y + 0.004, 0.004, joint)
    const step = 0.62
    for (let u = Math.ceil((l - (i % 2) * 0.31) / step) * step + (i % 2) * 0.31; u < r - 0.05; u += step)
      if (u > l + 0.05) rect(k, u - 0.004, u + 0.004, y + 0.004, y + 0.286, 0.004, joint)
  }
}

/** Corbel course and coping between two points of a front. */
function cap(k: Kit, l: number, r: number) {
  const c = (l + r) / 2,
    w = r - l
  k.box(c, 5.6, 0.012, w, 0.075, 0.05, pale)
  const n = Math.round(w / 0.235)
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) / n) * w, 6, 0.02, 0.115, 0.075, 0.075, pale)
  k.box(c, 6.19, 0.01, w, 0.3, 0.1, brick)
  k.box(c, cornice - 0.045, -0.06, w, 0.09, 0.42, dressing)
}

/** White dormer standing on the wall, under a thin lead lid. The roof rises behind it. */
function dormer(k: Kit, x: number, lights: 2 | 3) {
  const w = lights === 2 ? 1.34 : 2.14,
    z = -0.2,
    low = 6.86,
    top = 7.96,
    y = (low + top) / 2
  k.box(x, 7.28, z - 0.46, w, 1.76, 0.92, white)
  k.box(x, 8.17, z - 0.43, w + 0.2, 0.06, 1.12, '#dcdbd5')
  k.box(x, 8.225, z - 0.4, w + 0.32, 0.07, 1.22, lead)
  k.box(x, 6.5, z + 0.03, w + 0.06, 0.12, 0.1, lead)
  const inner = w - 0.2
  for (let i = 0; i < lights; i++) {
    const u = x + ((i + 0.5) / lights - 0.5) * inner,
      s = inner / lights
    k.box(u, y, z + 0.008, s - 0.1, top - low - 0.1, 0.012, pane)
    for (const e of [-1, 1]) {
      k.box(u + e * (s / 2 - 0.045), y, z + 0.02, 0.05, top - low, 0.04, white)
      k.box(u, y + e * ((top - low) / 2 - 0.025), z + 0.019, s - 0.14, 0.05, 0.038, white)
    }
  }
}

/** Slate from the front coping to the back gutter, with lead at the bends. */
function mansard(k: Kit, l: number, r: number, deep: number) {
  const mid = deep / 2,
    lines: Vec2[] = [
      [0.22, cornice - 0.08],
      [flat, bend],
      [mid, crest],
      [deep - flat, bend],
      [deep - 0.12, cornice - 0.12],
    ]
  for (let i = 1; i < lines.length; i++) {
    const [d, y] = lines[i - 1],
      [e, v] = lines[i]
    const [p, q]: [P3, P3] = [
        [l, y, -d],
        [r, y, -d],
      ],
      [s, t]: [P3, P3] = [
        [r, v, -e],
        [l, v, -e],
      ]
    // Slates are laid from the lower edge of each slope.
    sheet(k, i < 3 ? [p, q, s, t] : [s, t, p, q], slate)
  }
  const c = (l + r) / 2,
    w = r - l
  k.box(c, crest + 0.01, -mid, w, 0.1, 0.24, 'matte:#585c60')
  for (const d of [flat, deep - flat]) k.box(c, bend + 0.005, -d, w, 0.05, 0.13, 'metal:#8b9094')
}

/** Free end: brick up to a parapet that follows the roof, with a broad stone coping. */
function gable(k: Kit, x: number, side: -1 | 1, deep: number, foot: number, lit: boolean) {
  const at = (d: number) => (side < 0 ? -d : d)
  const up: Vec2[] = [
    [0.03, cornice],
    [0.84, 8.6],
    [deep / 2, 9.62],
    [deep - 0.84, 8.6],
    [deep - 0.03, cornice],
  ]
  k.at(x, 0, 0, (side * Math.PI) / 2, () => {
    // From the bottom left as seen from outside
    const top = side < 0 ? up : [...up].reverse()
    const ring: P3[] = [
      [at(side < 0 ? deep : 0), foot, 0],
      [at(side < 0 ? 0 : deep), foot, 0],
      [at(side < 0 ? 0 : deep), cornice, 0],
      ...top.map(([d, y]): P3 => [at(d), y, 0]),
      [at(side < 0 ? deep : 0), cornice, 0],
    ]
    for (let i = 2; i < ring.length; i++) tri(k, ring[0], ring[i - 1], ring[i], brick)
    const back = [...top].reverse().map(([d, y]): P3 => [at(d), y, -0.3])
    for (let i = 2; i < back.length; i++) tri(k, back[0], back[i - 1], back[i], brick)
    for (let i = 1; i < up.length; i++) {
      const [p, q] = [up[i - 1], up[i]].map(([d, y]) => [at(d), y]),
        run = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2,
        -0.15,
        run + 0.05,
        0.1,
        0.42,
        dressing,
        0,
        0,
        Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
    if (!lit) return
    // One round-headed light in the roof and a narrow one on each floor below
    const u = at(3.1)
    for (const [y, h] of [
      [4.35, 1.05],
      [1.75, 1.05],
    ]) {
      k.box(u, y, 0.005, 0.5, h, 0.05, white)
      k.box(u, y, 0.022, 0.37, h - 0.13, 0.03, pane)
      k.box(u, y - h / 2 - 0.04, 0.04, 0.66, 0.08, 0.14, dressing)
    }
    k.box(u, 7.02, 0.005, 0.52, 0.72, 0.05, white)
    k.cyl(u, 7.38, 0.005, 0.26, 0.26, 0.05, white, 16, Math.PI / 2)
    k.box(u, 7.02, 0.024, 0.38, 0.6, 0.03, pane)
    k.cyl(u, 7.36, 0.022, 0.19, 0.19, 0.03, pane, 16, Math.PI / 2)
    k.box(u, 7.05, 0.04, 0.38, 0.035, 0.02, white)
    k.box(u, 6.62, 0.04, 0.68, 0.08, 0.14, dressing)
  })
}

function rearWall(k: Kit, l: number, r: number, foot: number, home: Home) {
  const { deep } = home.row,
    { low = 0, bay, yard } = home.rear ?? {}
  const w = r - l,
    c = (l + r) / 2
  k.at(c, 0, -deep, Math.PI, () => {
    rect(k, -w / 2, w / 2, foot, cornice - 0.1, 0, brick)
    k.box(0, cornice - 0.13, 0.06, w, 0.11, 0.13, black)
    for (const s of [-1, 1]) {
      const x = s * w * 0.24
      if (bay && c - x > bay[0] - 0.4 && c - x < bay[1] + 0.4) continue
      casement(k, x, 4.35, 1.15, 1.3)
    }
    if (!low) {
      casement(k, w * 0.24, 1.75, 1.1, 1.15)
      casement(k, -w * 0.2, 1.08, 1.6, 2.1)
    }
    // Dormer towards the back
    k.at(0, 0, 0.1, 0, () => dormer(k, 0, 2))
  })
  if (low) {
    const z = -deep - low
    k.at(c, 0, z, Math.PI, () => {
      rect(k, -w / 2, w / 2, foot, 2.42, 0, brick)
      k.box(0, 2.38, 0.05, w, 0.1, 0.11, black)
      casement(k, w * 0.24, 1.62, 1.1, 1.15)
      casement(k, -w * 0.2, 1.07, 1.7, 2.1)
    })
    sheet(
      k,
      [
        [r, 2.4, z - 0.06],
        [l, 2.4, z - 0.06],
        [l, 2.9, -deep],
        [r, 2.9, -deep],
      ],
      slate
    )
    for (const [side, x] of [
      [-1, l],
      [1, r],
    ] as const)
      k.at(x, 0, 0, (side * Math.PI) / 2, () => {
        const [p, q] = side < 0 ? [-deep - low, -deep] : [deep, deep + low],
          [s, t] = side < 0 ? [2.4, 2.9] : [2.9, 2.4]
        tri(k, [p, foot, 0], [q, foot, 0], [q, t, 0], brick)
        tri(k, [p, foot, 0], [q, t, 0], [p, s, 0], brick)
      })
  }
  if (bay) {
    const [p, q, out] = bay,
      x = (p + q) / 2
    k.box(x, (foot + 5.3) / 2, -deep - out / 2 + 0.05, q - p, 5.3 - foot, out + 0.1, brick)
    k.box(x, 5.34, -deep - out / 2, q - p + 0.16, 0.1, out + 0.16, lead)
    k.at(x, 0, -deep - out, Math.PI, () => {
      casement(k, 0, 4.25, 1.1, 1.2)
      casement(k, 0, 1.08, 1.6, 2.1)
    })
  }
  if (yard) {
    rect3(k, l, r, -deep, -yard, 0.012, 'flags:#c3b9a6')
    k.box(c, (foot + 1.8) / 2, 0.11 - yard, w, 1.8 - foot, 0.22, brick)
    k.box(c, 1.83, 0.11 - yard, w, 0.07, 0.28, pale)
    const z = -(deep + yard) / 2,
      run = yard - deep - 0.2
    for (const [side, x] of [
      ['left', l + 0.11],
      ['right', r - 0.11],
    ] as const) {
      if (home.ends?.includes(side)) {
        k.box(x, (foot + 1.8) / 2, z, 0.22, 1.8 - foot, run, brick)
        k.box(x, 1.83, z, 0.28, 0.07, run, pale)
      } else if (side === 'right') k.box(r, 0.88, z, 0.05, 1.76, run, 'matte:#8b7860')
    }
  }
}
function rect3(k: Kit, l: number, r: number, near: number, far: number, y: number, finish: string) {
  tri(k, [l, y, near], [r, y, near], [r, y, far], finish)
  tri(k, [l, y, near], [r, y, far], [l, y, far], finish)
}

/** White casement on a back wall, with two leaves. */
export function casement(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.012, w, h, 0.05, white)
  for (const s of [-1, 1]) k.box(x + s * (w / 4 - 0.01), y, 0.03, w / 2 - 0.12, h - 0.14, 0.03, pane)
  if (h < 1.6) k.box(x, y - h / 2 - 0.04, 0.04, w + 0.16, 0.08, 0.15, dressing)
}

const frames = new Map<Row, { yaw: number; x: number; z: number }>()
/** Local X runs along the front from its left end, and +Z faces the street. */
export function frame(row: Row) {
  let f = frames.get(row)
  if (!f) {
    const yaw = yawOf(row.a, row.b),
      inset = row.inset ?? 0
    f = { yaw, x: row.a[0] - inset * Math.sin(yaw), z: row.a[1] - inset * Math.cos(yaw) }
    frames.set(row, f)
  }
  return f
}
export function onRow(row: Row, u: number, v: number): Vec2 {
  const { yaw, x, z } = frame(row)
  return [x + u * Math.cos(yaw) + v * Math.sin(yaw), z - u * Math.sin(yaw) + v * Math.cos(yaw)]
}
/** One level for a whole row, so that copings and ridges run through. */
export function rowLevel(row: Row) {
  const n = Math.hypot(row.b[0] - row.a[0], row.b[1] - row.a[1])
  return Math.max(...[0.2, 0.5, 0.8].map((t) => terrainHeight(...onRow(row, t * n, 0.4))))
}

export function paintHome(k: Kit, site: Feature, home: Home) {
  const { row, ends = [] } = home
  const [l, r] = home.at,
    { yaw, x, z } = frame(row)
  const alone = k.scope === 'building',
    level = rowLevel(row),
    foot = alone ? -0.12 : -0.45
  k.at(x, alone ? 0 : level - foundationLevel(site), z, yaw, () => {
    const narrowed = r - l < 5,
      pier = narrowed ? 0.26 : 0.42
    const free = { left: ends.includes('left'), right: ends.includes('right') }
    const p = l + (free.left ? pier : 0),
      q = r - (free.right ? pier : 0)
    const step = (u: number) => (alone ? 0.02 : terrainHeight(...onRow(row, u, 0.35)) - level + 0.03)
    const head = 2.5
    const door = { x: l + home.door, w: 1.02, low: step(l + home.door), top: head },
      gate = home.garage === undefined ? undefined : l + home.garage,
      wide = narrowed ? 2 : 2.2
    const lower = (home.windows ?? []).map((u) => ({ x: l + u, w: 0.98, low: 0.94, top: head }))
    const ground: Hole[] = [door, ...lower]
    if (gate !== undefined) ground.push({ x: gate, w: wide, low: step(gate) - 0.02, top: head })
    wall(k, [p, q], [foot, 2.94], ground, facing)
    // Joints stop at the strips beside each door.
    let from = p
    for (const { x, w, low } of [...ground].sort((a, b) => a.x - b.x)) {
      const strip = low < 0.5 ? 0.25 : 0
      joints(k, from, x - w / 2 - strip, foot)
      if (!strip) for (const y of [0.21, 0.5]) rect(k, x - w / 2, x + w / 2, y - 0.004, y + 0.004, 0.004, joint)
      from = x + w / 2 + strip
    }
    joints(k, from, q, foot)
    frontDoor(k, door.x, door.low, head, home.paint, home.glazed)
    for (const hole of lower) marginSash(k, hole, -0.1, false)
    if (gate !== undefined) garage(k, gate, step(gate) - 0.02, head, wide, narrowed)
    // The lantern hangs beside the door, on the side away from the party wall.
    lantern(k, door.x + (home.door > (r - l) / 2 ? -1 : 1) * (narrowed ? 0.77 : 1), 2.02, narrowed ? 0.06 : 0)
    k.box((p + q) / 2, 2.965, 0.05, q - p, 0.07, 0.16, dressing)
    k.box((p + q) / 2, 2.62, 0.018, q - p, 0.05, 0.05, stone)

    const upper = home.sashes.map((u) => ({ x: l + u, w: 0.98, low: 3.42, top: 5.16 }))
    wall(k, [p, q], [2.94, 6.36], upper, brick)
    for (const hole of upper) marginSash(k, hole)
    cap(k, p, q)
    for (const [open, x] of [
      [free.left, l + pier / 2],
      [free.right, r - pier / 2],
    ] as const) {
      if (!open) continue
      const [a, b] = [x - pier / 2, x + pier / 2]
      rect(k, a, b, foot, 6.36, 0.055, brick)
      for (const [u, near, far] of [
        [a, 0, 0.055],
        [b, 0.055, 0],
      ]) {
        const ring: P3[] = [
            [u, foot, near],
            [u, foot, far],
            [u, 6.36, far],
            [u, 6.36, near],
          ],
          uv = ring.map(([, y, d]): Vec2 => [d, y])
        tri(k, ring[0], ring[1], ring[2], brick, [uv[0], uv[1], uv[2]])
        tri(k, ring[0], ring[2], ring[3], brick, [uv[0], uv[2], uv[3]])
      }
      k.box(x, 2.965, 0.075, pier + 0.04, 0.07, 0.1, dressing)
      k.box(x, 5.6, 0.065, pier + 0.02, 0.075, 0.05, pale)
      k.box(x, cornice - 0.01, -0.06, pier + 0.08, 0.12, 0.5, dressing)
    }

    mansard(k, l, r, row.deep)
    for (const [u, lights] of home.dormers) dormer(k, l + u, lights)
    if (free.left) gable(k, l, -1, row.deep, foot, row.deep > 9.3)
    if (free.right) gable(k, r, 1, row.deep, foot, row.deep > 9.3)
    rearWall(k, l, r, foot, home)

    if (home.pipe) {
      k.box(r, 5.82, 0.12, 0.3, 0.2, 0.2, black)
      k.box(r, 5.93, 0.13, 0.36, 0.04, 0.24, black)
      k.cyl(r, (5.74 + foot) / 2, 0.125, 0.05, 0.05, 5.74 - foot, black, 8)
      for (const y of [0.9, 2.7, 4.4]) k.box(r, y, 0.09, 0.15, 0.07, 0.15, black)
    }
    if (home.stack) stack(k, r, -row.deep / 2 - 0.1, crest - 0.4, 10.15, brick, 2)
  })
}

const south: Row = { a: [1591.1, -135.1], b: [1577.6, -130.8], deep: 9.2 },
  far: Row = { a: [1610.4, -140.7], b: [1592.4, -135], deep: 9.2 },
  last: Row = { a: [1617.6, -143.2], b: [1613.1, -141.8], deep: 9.2 },
  east: Row = { a: [1585.1, -174.5], b: [1595.1, -143.5], deep: 9.5 },
  west: Row = { a: [1587.5, -142.3], b: [1580.3, -165.8], deep: 9.45, inset: 0.2 },
  alone: Row = { a: [1582.3, -185.1], b: [1584.8, -177.7], deep: 7.8 },
  back: Row = { a: [1607.7, -154.7], b: [1614, -156.5], deep: 8.55 }
export const rows = { south, far, last, east, west, alone, back }

const navy = '#1f3556',
  red = '#b0232b',
  green = '#26402f',
  sage = '#c6d2cb'

/** The row with its fronts to the west. Each home is 5.43 m wide. */
const unit = 32.57 / 6
const inEast = (i: number, home: Omit<Home, 'row' | 'at' | 'sashes' | 'dormers' | 'rear'>): Home => ({
  row: east,
  at: [i * unit, (i + 1) * unit],
  sashes: [1.45, 3.98],
  dormers: [
    [1.45, 2],
    [3.98, 2],
  ],
  rear: { low: 1 },
  ...home,
})
/** The two short rows across the south end, with one wide dormer each. */
const narrow = (
  row: Row,
  i: number,
  wide: number,
  handed: boolean,
  home: Partial<Home> & { paint: string }
): Home => {
  const at: Vec2 = [i * wide, (i + 1) * wide],
    m = (u: number) => (handed ? wide - u : u)
  return {
    row,
    at,
    door: m(1.2),
    garage: m(3.2),
    sashes: [m(1.16), m(3.4)],
    dormers: [[m(2.5), 3]],
    // Every other home has a second-storey piece at the back in the survey.
    rear: { yard: 12.2, ...(handed && { bay: [at[0] + 0.5, at[0] + 3.3, 1.5] as [number, number, number] }) },
    ...home,
  }
}
const cuts = [0, 5.78, 12.39, 18.18, 24.58]
const inWest = (i: number, home: Omit<Home, 'row' | 'at' | 'sashes' | 'dormers'>): Home => {
  const w = cuts[i + 1] - cuts[i],
    pair = [w * 0.27, w * 0.73]
  return {
    row: west,
    at: [cuts[i], cuts[i + 1]],
    sashes: pair,
    dormers: pair.map((u) => [u, 2]),
    ...home,
  }
}

export const homes: Record<string, Home> = {
  // 21 to 16
  w52115624: inEast(0, { door: 3.98, windows: [1.45], paint: black, ends: ['left'], pipe: true, stack: true }),
  w52115641: inEast(1, { door: 1.45, windows: [3.98], paint: black }),
  w52115642: inEast(2, { door: 4.1, garage: 1.5, paint: sage, pipe: true, stack: true }),
  w52115643: inEast(3, { door: 1.33, garage: 3.93, paint: red, glazed: true }),
  w52115625: inEast(4, { door: 4.1, garage: 1.5, paint: black, pipe: true, stack: true }),
  w52115640: inEast(5, { door: 1.45, windows: [3.98], paint: red, ends: ['right'] }),
  // 5 to 2
  w52115628: inWest(0, { door: 4.2, windows: [1.56], paint: green, ends: ['left'], pipe: true, stack: true }),
  w52115627: inWest(1, { door: 1.5, garage: 4.5, paint: black }),
  w52115626: inWest(2, { door: 4.2, windows: [1.56], paint: navy, pipe: true, stack: true }),
  w52115632: inWest(3, { door: 1.5, garage: 4.3, paint: black, ends: ['right'] }),
  // 8 to 6
  w52115622: narrow(south, 0, 14.17 / 3, true, { paint: navy, ends: ['left'], pipe: true, stack: true }),
  w52115621: narrow(south, 1, 14.17 / 3, false, { paint: navy, pipe: true }),
  w52115631: narrow(south, 2, 14.17 / 3, true, { paint: black, ends: ['right'] }),
  // 12 to 9
  w52115637: narrow(far, 0, 18.88 / 4, true, { paint: black, ends: ['left'], pipe: true, stack: true }),
  w52115636: narrow(far, 1, 18.88 / 4, false, { paint: green }),
  w52115635: narrow(far, 2, 18.88 / 4, true, { paint: navy, pipe: true, stack: true }),
  w52115634: narrow(far, 3, 18.88 / 4, false, { paint: black, ends: ['right'] }),
  // 14
  w52115639: narrow(last, 0, 4.71, false, { paint: navy, ends: ['left', 'right'], pipe: false }),
  // 22
  w52115630: {
    row: alone,
    at: [0, 7.81],
    door: 5.33,
    windows: [1.6, 3.4],
    paint: black,
    sashes: [1.6, 3.9, 6.2],
    dormers: [[4.05, 3]],
    ends: ['left', 'right'],
  },
  // 15
  w52115623: {
    row: back,
    at: [0, 6.55],
    door: 4.62,
    garage: 2.2,
    paint: black,
    sashes: [1.35, 3.28, 5.2],
    dormers: [[3.28, 3]],
    ends: ['left', 'right'],
  },
}
