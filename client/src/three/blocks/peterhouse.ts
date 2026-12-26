import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { block, face, glazing, onSide, rect } from '../regional/judgeParts'
import type { P3 } from '../regional/placeParts'

// Peterhouse. The pale stone of the Chapel galleries continues the south
// walk (w100408076). Old Court and Burrough's have a darker ashlar facing.
export const pale = 'portland:#e6dcc4',
  ashlar = 'portland:#dccfae',
  ketton = 'portland:#d1b78e',
  reveal = 'portland:#ae9877',
  joinery = '#efece3',
  greyLead = 'metal:#8f979c'

export function wall(k: Kit, site: Feature, i: number, j: number, draw: (width: number, base: number) => void) {
  const a = site.points[i],
    b = site.points[j]
  const base = k.scope === 'building' ? -0.2 : wallFooting(a, b, foundationLevel(site), -0.2)
  onSide(k, a, b, (w) => draw(w, base))
}

export const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

// From an observed eaves line to a ridge, hip or valley. A single ridge
// point gives a triangle. The points must follow each other round the roof.
export function slope(k: Kit, [a, b]: Vec2[], [c, d]: Vec2[], y: number, top: number, finish: string) {
  const p = ([x, z]: Vec2, h: number): P3 => [x, h, z]
  const points = [p(a, y), p(b, y), p(c, top)]
  if (d) points.push(p(d, top))
  face(k, points, finish)
}

// A strip between two rakes, arch curves or outlines of a moulding.
export function ribbon(k: Kit, inner: Vec2[], outer: Vec2[], z: number, finish: string) {
  for (let i = 1; i < inner.length; i++)
    face(
      k,
      [inner[i - 1], inner[i], outer[i], outer[i - 1]].map(([x, y]): P3 => [x, y, z]),
      finish
    )
}

export function pediment(k: Kit, c: number, y: number, w: number, rise: number, finish: string, depth = 0.24) {
  const l = c - w / 2,
    r = c + w / 2,
    t = y + rise
  const lip = Math.min(0.15, rise * 0.25)
  for (const z of [-0.012, depth - 0.06])
    face(
      k,
      [
        [l, y, z],
        [r, y, z],
        [c, t, z],
      ],
      finish
    )
  block(k, [l - 0.06, r + 0.06], [y - lip * 1.15, y], [-0.02, depth], finish, 'flrtu')
  const a = Math.atan2(rise, w / 2)
  for (const s of [-1, 1])
    k.box(
      c + (s * w) / 4,
      y + (rise + lip) / 2,
      depth / 2,
      Math.hypot(rise, w / 2) + 0.15,
      lip,
      depth + 0.08,
      finish,
      0,
      0,
      -s * a
    )
}

const panes = ['glass:#354153', 'glass:#434f5d', 'glass:#384653', 'glass:#515f6a']
export function sash(
  k: Kit,
  c: number,
  { y, w, h }: { y: number; w: number; h: number },
  z: number,
  rows = 4,
  paint = joinery,
  cols = 3
) {
  const l = c - w / 2,
    r = c + w / 2
  const divisions = (n: number) => Array.from({ length: n - 1 }, (_, i) => (i + 1) / n)
  glazing(k, [l, r], [y, y + h], z, paint, panes[Math.floor(Math.abs(c * 13 + y)) % 4], {
    posts: divisions(cols),
    rails: divisions(rows),
    edge: 0.06,
    bar: 0.034,
  })
  if (rows % 2 === 0) rect(k, l, r, y + h / 2 - 0.04, y + h / 2 + 0.04, z + 0.043, paint)
}

// Eared architraves and the narrow projecting sills common to the C18 fronts.
export function surround(
  k: Kit,
  c: number,
  { y, w, h }: { y: number; w: number; h: number },
  trim: string,
  ears = false
) {
  const l = c - w / 2,
    r = c + w / 2,
    top = y + h,
    lip = ears ? 0.17 : 0.1
  for (const [a, b] of [
    [l - lip, l],
    [r, r + lip],
  ])
    block(k, [a, b], [y, top], [0, 0.054], trim, 'flr')
  const e = ears ? 0.09 : 0
  block(k, [l - lip - e, r + lip + e], [top, top + lip], [0, 0.073], trim, 'flrtu')
  // punched() supplies the sill inside the recess below four metres.
  block(k, [l - lip, r + lip], [y - 0.105, y], [y < 4 ? 0 : -0.16, 0.125], trim, 'flrtu')
}

export function panels(
  k: Kit,
  c: number,
  y: number,
  w: number,
  h: number,
  z: number,
  n: number,
  frame: string,
  inset: string
) {
  rect(k, c - w / 2, c + w / 2, y, y + h, z, frame)
  for (let i = 0; i < n; i++) {
    const a = y + (h * i) / n + 0.08,
      b = y + (h * (i + 1)) / n - 0.08
    for (const x of [c - w / 4, c + w / 4]) {
      rect(k, x - w / 4 + 0.08, x + w / 4 - 0.08, a, b, z + 0.016, inset)
      rect(k, x - w / 4 + 0.115, x + w / 4 - 0.115, a + 0.042, b - 0.042, z + 0.032, frame)
    }
  }
  k.box(c + w * 0.37, y + h * 0.45, z + 0.052, 0.075, 0.075, 0.065, 'metal:#c6a165')
}

// Two map ways meet along Burrough's west end, just beyond the colonnade.
export const burroughBrick = 'brick:#b38878',
  burroughTile = 'slate:#98766b'
export const corniceLevel = 12.55,
  ridgeLevel = 14.5
export function balustrade(k: Kit, w: number, open: boolean) {
  const h = corniceLevel
  block(k, [0, w], [h - 0.38, h - 0.2], [0, 0.15], reveal, 'ftu')
  block(k, [-0.13, w + 0.13], [h - 0.2, h], [-0.18, 0.31], ashlar, 'flrtu')
  block(k, [0, w], [h, open ? h + 0.14 : 13.38], [-0.28, 0.03], open ? ashlar : burroughBrick, 'flrtb')
  block(k, [-0.04, w + 0.04], [13.36, 13.5], [-0.35, 0.1], pale, 'flrtub')
  if (!open) return
  const n = Math.round(w / 0.35)
  for (let i = 0; i <= n; i++) {
    const x = (w * i) / n
    const pier = i === 0 || i === n || i % 8 === 0
    const r = pier ? 0.136 : 0.059
    block(k, [x - r, x + r], [h + 0.14, 13.36], [-0.21, pier ? 0.062 : -0.016], ashlar, 'flrb')
    if (!pier) rect(k, x - 0.089, x + 0.089, 12.87, 13.07, 0.004, pale)
  }
}
