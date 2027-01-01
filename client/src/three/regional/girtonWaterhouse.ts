import type { Feature } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { pitched, threshold, walls } from './placeParts'
import { hole, level, pierced, quad, type Hole } from './wychfieldParts'

// Girton College. The 1984 list description distinguishes Waterhouse's dark
// courses and terracotta from the lighter brick and stone of the 1930s.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
// 1873–2013 sequence, incl. original hall bay and the 1902 pool and hall:
// https://www.girton.cam.ac.uk/pioneering-history/the-great-scheme
// The wall schedules below and in places/girtonCourts.ts use original edge
// numbers. Dimensions are local metres above foundation. Ranges follow the
// EA 2022 1 m composite. Stacks, cross ridges, doors, colours and fenestration
// are interpretations. Blank edges include party walls and narrow returns.

export const red = 'brick:#ad5943',
  clay = 'brick:#c07151',
  pale = 'brick:#c47c61',
  limestone = 'stone:#e5cdb0',
  tile = 'concrete:#8c5143',
  burnt = 'brick:#783a30'

type Pitch = [
  edge: number,
  depth: number,
  extendLeft: number,
  extendRight: number,
  stacks?: number,
  rise?: number,
]
type Range = {
  eaves: number
  // Split elevations close at the lower eave, below both roof pitches.
  cap?: number
  ridge: number
  cover?: string
  wall?: string
  // A number is a run of equal windows, d is a door, . is a blind bay.
  bays: Record<number, number | string>
  roofs: Pitch[]
  floors?: number
  later?: boolean
  // Large leaded windows to a single tall space, set above a solid plinth.
  hall?: boolean
  // A specialist elevation can replace a whole edge.
  side?: (k: Kit, f: Elevation, base: number, edge: number) => boolean
}

// A short pointed head in relief over the reveal, with a pale keystone.
export function hood(k: Kit, x: number, y: number, w: number, rise: number, finish: string) {
  const half = w / 2
  for (const s of [-1, 1]) {
    const a = x + s * (half + 0.1),
      b = x + s * half * 0.58
    const mid = y + rise * 0.7
    for (const [u, v, p, q] of [
      [a, y, b, mid],
      [b, mid, x, y + rise],
    ]) {
      const l = Math.hypot(p - u, q - v)
      k.box((u + p) / 2, (v + q) / 2, 0.041, l + 0.025, 0.115, 0.13, finish, 0, 0, Math.atan2(q - v, p - u))
    }
  }
}

export function lights(k: Kit, opening: Hole, divisions: number, trim: string, tint: string, ornate = false) {
  const { l, r, y, Y } = opening,
    x = (l + r) / 2,
    h = Y - y
  const back = -(opening.deep ?? 0.16)
  quad(k, l, r, y, Y, back, tint)
  const frame = ornate ? trim : '#eee4d4'
  for (let i = 0; i <= divisions; i++) {
    const u = l + 0.042 + ((r - l - 0.084) * i) / divisions
    if (ornate) k.box(u, (y + Y) / 2, back + 0.09, 0.086, h, 0.145, frame)
    else quad(k, u - 0.04, u + 0.04, y, Y, back + 0.046, frame)
  }
  for (const v of [y + 0.041, y + h * (ornate ? 0.69 : 0.53), Y - 0.04])
    quad(k, l, r, v - 0.04, v + 0.04, back + 0.051, frame)
  if (ornate) {
    for (let i = 0; i < divisions; i++) {
      const span = (r - l) / divisions,
        u = l + span * (i + 0.5)
      quad(k, u - 0.018, u + 0.018, y, Y, back + 0.025, '#383635')
      hood(k, u, Y - 0.25, span - 0.24, 0.22, trim)
    }
    for (let i = 1; i < 6; i++)
      quad(k, l, r, y + (h * i) / 6 - 0.02, y + (h * i) / 6 + 0.02, back + 0.032, '#363d3c')
  }
  k.box(x, y - 0.062, 0.008, r - l + 0.22, 0.13, 0.39, trim)
}

function oak(k: Kit, { l, r, y, Y }: Hole, trim: string) {
  const w = r - l,
    x = (l + r) / 2,
    h = Y - y
  quad(k, l, r, y, Y, -0.27, '#3b2824')
  for (let i = 0; i < 7; i++) {
    const u = l + ((i + 0.5) * w) / 7
    quad(k, u - w / 15, u + w / 15, y + 0.05, Y - 0.06, -0.24, '#654537')
  }
  for (const v of [0.18, 0.74]) k.box(x, y + h * v, -0.214, w * 0.84, 0.09, 0.055, 'metal:#352e28')
  k.box(r - 0.21, y + 1.08, -0.17, 0.046, 0.32, 0.15, 'metal:#b79751')
  for (const u of [l - 0.095, r + 0.095]) k.box(u, (y + Y) / 2, 0.027, 0.19, h, 0.19, trim)
  hood(k, x, Y + 0.05, w, 0.36, trim)
}

export function rangeFace(
  k: Kit,
  site: Feature,
  f: Elevation,
  base: number,
  schedule: number | string,
  o: Range
) {
  const { w, h } = f
  const trim = o.later ? limestone : clay
  const finish = o.wall ?? (o.later ? pale : red)
  const rows = o.floors ?? (o.hall ? 1 : 3)
  const n = typeof schedule === 'number' ? schedule : schedule.length
  const step = w / n
  const openings: Hole[] = []
  for (let i = 0; i < n; i++) {
    const bay = typeof schedule === 'string' ? schedule[i] : 'w'
    if (bay === '.') continue
    const x = (i + 0.5 - n / 2) * step
    for (let floor = 0; floor < rows; floor++) {
      const tall = o.hall && floor === rows - 1
      const height = h / rows
      if (floor === 0 && bay === 'd') {
        const y = threshold(k, site, f, x)
        const door = hole(x, Math.min(1.65, step - 0.45), y, Math.min(2.55, height - 0.48) - y, 0.27)
        openings.push(door)
        oak(k, door, trim)
        continue
      }
      const span = Math.min(step * (tall ? 0.65 : 0.55), tall ? 3.5 : 1.8)
      const glass = hole(
        x,
        span,
        height * (floor + (tall ? 0.23 : 0.245)),
        height * (tall ? 0.61 : 0.525),
        0.16
      )
      openings.push(glass)
      const tint = (i + floor) % 5 === 2 ? 'glass:#58646b' : tall ? 'glass:#434853' : 'glass:#374751'
      lights(k, glass, tall ? Math.max(2, Math.floor(span / 0.63)) : span > 1.32 ? 2 : 1, trim, tint, tall)
      if (tall || (floor === 0 && !o.later)) hood(k, x, glass.Y + 0.04, span, tall ? 0.48 : 0.2, trim)
      else quad(k, glass.l - 0.1, glass.r + 0.1, glass.Y, glass.Y + 0.12, 0.022, trim)
    }
    if (o.hall && i > 0) {
      const u = x - step / 2
      k.box(u, (base + h * 0.78) / 2, 0.15, 0.53, h * 0.78 - base, 0.41, finish)
      k.box(u, h * 0.78, 0.16, 0.6, 0.18, 0.5, trim, 0.23)
    }
  }
  pierced(k, [-w / 2, w / 2], [Math.min(base, ...openings.map((g) => g.y - 0.05)), h], openings, finish)
  if (w < 1.2) return
  k.box(0, h - 0.12, 0.034, w, 0.2, 0.18, trim)
  quad(k, -w / 2, w / 2, 0.36, 0.55, 0.016, burnt)
  for (let i = 1; i < rows; i++) {
    const y = (h * i) / rows
    quad(k, -w / 2, w / 2, y - 0.1, y + 0.04, 0.015, burnt)
    quad(k, -w / 2, w / 2, y + 0.09, y + 0.16, 0.017, trim)
  }
}

// Each ridge follows its own mapped eave edge. The cross roofs pass into
// the principal pitch. The level cap also closes the irregular bay corners.
export function ranges(k: Kit, site: Feature, o: Range) {
  const wall = o.wall ?? (o.later ? pale : red)
  const cover = o.cover ?? tile
  const { eaves, ridge } = o
  walls(k, site, eaves, (f, base, i) => {
    if (o.side?.(k, f, base, i)) return
    const bays = o.bays[i]
    if (bays) rangeFace(k, site, f, base, bays, o)
    else quad(k, -f.w / 2, f.w / 2, base, eaves, 0, wall)
  })
  level(k, site.points, o.cap ?? eaves, ridge === eaves ? 'metal:#777274' : cover)
  for (const [edge, depth, left, right, stacks = 0, rise = ridge - eaves] of o.roofs) {
    const [x, z] = site.points[edge],
      [u, v] = site.points[(edge + 1) % site.points.length]
    const w = (Math.hypot(u - x, v - z) + left + right) / 2,
      d = depth / 2
    k.at(x, 0, z, Math.atan2(z - v, u - x), () =>
      k.at(w - left, 0, -d, 0, () => {
        pitched(k, {
          w,
          d,
          eaves,
          ridge: eaves + rise,
          finish: cover,
          wall,
          over: 0.21,
          verge: 0.105,
          trim: burnt,
        })
        for (let i = 0; i < stacks; i++) {
          const a = ((2 * (i + 0.5)) / stacks - 1) * w,
            y = eaves + rise
          k.box(a, y + 0.61, 0, 1.21, 2.75, 0.76, wall)
          k.box(a, y + 1.88, 0, 1.35, 0.21, 0.91, burnt)
          k.box(a, y + 2.06, 0, 1.39, 0.14, 0.96, clay)
          for (const s of [-1, 0, 1]) k.cyl(a + s * 0.39, y + 2.36, 0, 0.136, 0.158, 0.5, clay, 6)
        }
      })
    )
  }
  return true
}
