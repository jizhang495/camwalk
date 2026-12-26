import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { points, rows, wings, type RowName } from './clarendonPlan'
import { chimney, gault, plainLight, slates, type Plan } from './earlStreetParts'
import { both, brick, door, gable, wing, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// Shared parts of the houses of Clarendon Street: hipped corners, rear walls with their
// lower rooms, and the area railings. The fronts themselves are those of Earl Street.
export const white = '#efece4',
  /** White painted brick, seen in photographs of 2017 to 2026. */
  coat = 'paintedStock:#efeee9',
  yellow = 'stock:#fff7dc',
  brown = 'stock:#d3d6cc',
  slab = 'stone:#bdb5a5'

/** Slates over a house at the end of its row, hipped on its free side. */
export function hipEnd(
  k: Kit,
  { l, r, L, R, dl, dr }: Plan,
  side: 'l' | 'r',
  [front, ridge, rear]: [number, number, number],
  back: number,
  run = back,
  brickwork = gault,
  from = 4
) {
  const o = 0.16,
    a: Point = [side === 'l' ? l - o : l, front - 0.08, o],
    b: Point = [side === 'r' ? r + o : r, front - 0.08, o],
    c: Point = [side === 'r' ? R + o : R, rear - 0.08, -dr - o],
    d: Point = [side === 'l' ? L - o : L, rear - 0.08, -dl - o],
    p: Point = [side === 'l' ? l + run : l, ridge, -back],
    q: Point = [side === 'r' ? r - run : r, ridge, -back]
  slope(k, slates, a, b, q, p)
  slope(k, slates, c, d, p, q)
  if (side === 'l') slope(k, slates, d, a, p)
  else slope(k, slates, b, c, q)
  const tip = side === 'l' ? p : q
  for (const corner of side === 'l' ? [a, d] : [b, c])
    k.rod(corner[0], corner[1] + 0.02, corner[2], tip[0], tip[1] + 0.02, tip[2], 0.07, 'slate:#6d6b69', 6)
  k.rod(p[0], ridge + 0.02, -back, q[0], ridge + 0.02, -back, 0.08, 'slate:#6d6b69', 6)
  // The party wall under the open end of the slates.
  const line: [number, number][] = [
    [0, front - 0.05],
    [back, ridge - 0.05],
    [side === 'l' ? dr : dl, rear - 0.05],
  ]
  if (side === 'l') gable(k, [r, 0], [R, -dr], from, line, brickwork)
  else gable(k, [L, -dl], [l, 0], from, line.map(([d, y]): [number, number] => [dl - d, y]).reverse(), brickwork)
}

/** Rear wall of one house. Windows that a lower room covers are left out. */
export function rear(
  k: Kit,
  row: RowName,
  { L, R, dl, dr }: Plan,
  base: number,
  top: number,
  lift: number,
  ground: number,
  tint = gault
) {
  const w = Math.hypot(R - L, dr - dl),
    deep = (dl + dr) / 2
  const holes = [
    opening(0.26 * w, 0.88, lift + 3.75, lift + 5.1, 0.1),
    opening(0.76 * w, 0.88, lift + 3.75, lift + 5.1, 0.1),
    opening(0.27 * w, 0.95, lift + 1, lift + 2.5, 0.1),
    opening(0.77 * w, 0.88, ground, ground + 2.08, 0.1),
  ].filter(
    (o) =>
      o.head < top - 0.15 &&
      !wings.some((v) => {
        const u = R - (o.x / w) * (R - L)
        return (
          v.row === row &&
          v.to > deep + 0.3 &&
          u + o.w / 2 > v.l - 0.12 &&
          u - o.w / 2 < v.r + 0.12 &&
          o.sill < (v.ridge ?? v.eaves + 0.3) + 0.1
        )
      })
  )
  brick(k, [R, -dr], [L, -dl], base, top, tint, holes, (o) =>
    o.sill === ground ? door(k, o, 'enamel:#4d564f', { light: 0.32, bars: 1 }) : plainLight(k, o)
  )
}

/** The lower rooms behind a row. */
export function backs(k: Kit, row: RowName, base: number, tint = gault) {
  for (const { row: own, l, r, from, to, eaves, ridge } of wings) {
    if (own !== row) continue
    const w = r - l,
      n = Math.max(1, Math.round(w / 3.4))
    const holes: Opening[] = Array.from({ length: n }, (_, i) => {
      const x = ((i + 0.5) / n) * w
      return [
        opening(x, 0.9, 0.95, 2.1, 0.1),
        ...(eaves > 4.4 ? [opening(x, 0.85, 3.2, Math.min(4.4, eaves - 0.25), 0.1)] : []),
      ]
    }).flat()
    if (ridge) {
      wing(k, [l, r, -from + 0.02, -to], base, [eaves, ridge, eaves], tint, { rear: holes })
      continue
    }
    brick(k, [r, -from], [r, -to], base, eaves, tint)
    brick(k, [r, -to], [l, -to], base, eaves, tint, holes, (o) => plainLight(k, o))
    brick(k, [l, -to], [l, -from], base, eaves, tint)
    const o = 0.08
    slope(
      k,
      'matte:#6b6d70',
      [l - o, eaves + 0.03, -to - o],
      [r + o, eaves + 0.03, -to - o],
      [r + o, eaves + 0.18, -from],
      [l - o, eaves + 0.18, -from]
    )
    k.box((l + r) / 2, eaves + 0.01, -to - o, w + 0.16, 0.12, 0.06, '#4a4a48')
    for (const x of [l - 0.06, r + 0.06])
      k.box(x, eaves + 0.07, -(from + to) / 2, 0.05, 0.2, to - from, '#4a4a48')
  }
}

export type Stack = [x: number, back: number, size: [number, number], top: number, pots: string[], tint?: string]
export function stacks(k: Kit, low: number, list: Stack[], tall = 0.6) {
  for (const [x, back, size, top, pots, tint = gault] of list)
    chimney(k, x, back, size, low, top, pots, tint, tall)
}

/** Spear-headed area railings on a low stone kerb. Fewer uprights than the usual ones. */
export function areaRail(k: Kit, l: number, r: number, z: number, grade: Grade, high: number) {
  const iron = 'metal:#1f2122',
    n = Math.max(2, Math.round((r - l) / 0.15)),
    parts = Math.max(1, Math.round((r - l) / 3))
  for (let j = 0; j < parts; j++) {
    const a = l + ((r - l) * j) / parts,
      b = l + ((r - l) * (j + 1)) / parts,
      y = grade((a + b) / 2, z + 0.2)
    k.box((a + b) / 2, y + 0.06, z, b - a, 0.26, 0.2, 'stone:#aca596')
    for (const v of [0.3, high - 0.16]) k.box((a + b) / 2, y + v, z, b - a, 0.032, 0.036, iron)
    const m = Math.round(n / parts)
    for (let i = 0; i < m + (j === parts - 1 ? 1 : 0); i++) {
      const x = a + ((b - a) * i) / m,
        post = i === 0 || i === m
      k.box(x, y + (0.15 + high) / 2, z, post ? 0.036 : 0.019, high - 0.15, post ? 0.036 : 0.019, iron)
      k.cyl(x, y + high + 0.045, z, 0.002, post ? 0.036 : 0.028, 0.1, iron, 4)
    }
  }
}

/** Stone steps with an iron handrail on both sides, falling towards the street. */
export function stoop(k: Kit, x: number, half: number, floor: number, foot: number, reach: number) {
  const iron = 'metal:#1f2122',
    n = Math.max(2, Math.round((floor - foot) / 0.17)),
    rise = (floor - foot) / n,
    run = (reach - 0.34) / Math.max(1, n - 1)
  for (let i = 0; i < n; i++) {
    const top = floor - i * rise,
      near = 0.34 + i * run
    k.box(x, (top + foot - 0.2) / 2, near / 2, 2 * half, top - foot + 0.2, near, slab)
  }
  for (const s of both) {
    const u = x + s * (half - 0.03)
    k.box(u, foot + 0.55, reach - 0.06, 0.034, 1.1, 0.034, iron)
    k.box(u, floor + 0.46, 0.08, 0.03, 0.92, 0.03, iron)
    k.rod(u, foot + 1.08, reach - 0.06, u, floor + 0.92, 0.08, 0.018, iron, 5)
    for (const t of [0.33, 0.66]) {
      const z = 0.08 + t * (reach - 0.14),
        low = foot + (floor - foot) * (1 - t)
      k.box(u, low + 0.5, z, 0.017, 0.92, 0.017, iron)
    }
  }
}

/** Mapped length of a front, for party lines that end at its corner. */
export function wide(row: RowName) {
  const p = points(rows[row].id),
    a = p[rows[row].edge],
    b = p[(rows[row].edge + 1) % p.length]
  return Math.hypot(b[0] - a[0], b[1] - a[1])
}
