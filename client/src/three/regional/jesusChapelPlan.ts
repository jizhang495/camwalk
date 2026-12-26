import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidBox, type Solid } from './solidSpans'

// Feet of the buttresses of Jesus College Chapel, which stand outside the
// mapped outline. The model and the people who walk there share these figures.
const p = region.buildings.find((b) => b.id === 'w161063775')?.points ?? []

/** South wall of the chancel, from the transept to the east front. */
export const southWall = { west: [457, -551.25] as Vec2, middle: [466.85, -551.1] as Vec2 }
/** East side of the south transept, which is narrower than the outline. */
export const transeptEast = 456.95

/** A buttress on a wall: its middle from the left end, or from the right end where it is negative, its width and its reach. */
export type Foot = { at: number; wide: number; out: number }
const corner = { wide: 0.92, out: 1.24 },
  chancelEnd = { wide: 0.72, out: 0.72 },
  organ = { wide: 0.7, out: 0.85 },
  vestry = { wide: 0.75, out: 0.8 },
  south = { wide: 0.85, out: 0.75 }
export const feet = {
  east: [
    { at: 0.5, ...corner },
    { at: -0.5, ...corner },
  ],
  /** The buttress at the corner of the east front, then the one at the other end. */
  chancelNorth: [
    { at: 0.5, ...corner },
    { at: -0.36, ...chancelEnd },
  ],
  chancelSouth: [
    { at: -0.5, ...corner },
    { at: 0.36, ...chancelEnd },
  ],
  organEast: [{ at: -0.42, ...organ }],
  organNorth: [{ at: 0.42, ...organ }],
  vestryEast: [{ at: -0.4, ...vestry }],
  vestryNorth: [{ at: 0.42, ...vestry }],
  nave: [{ at: -0.5, wide: 0.9, out: 1.5 }],
  transept: [
    { at: 0.45, ...south },
    { at: -0.45, ...south },
  ],
} satisfies Record<string, Foot[]>
export const alongWall = (w: number, { at }: Foot) => (at < 0 ? w + at : at)

const walls: Record<keyof typeof feet, [Vec2, Vec2]> = {
  east: [p[4], p[5]],
  chancelNorth: [p[5], p[6]],
  chancelSouth: [southWall.middle, p[4]],
  organEast: [p[6], p[7]],
  organNorth: [p[7], p[8]],
  vestryEast: [p[8], p[9]],
  vestryNorth: [p[9], p[10]],
  nave: [p[13], p[0]],
  transept: [p[1], [transeptEast, p[1]?.[1] + 0.13]],
}
export const chapelSolids: Solid[] = p.length
  ? Object.entries(feet).flatMap(([name, set]) => {
      const [a, b] = walls[name as keyof typeof feet],
        at = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0])),
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      return set.map((f, i) =>
        solidBox(`jesus-chapel-${name}-${i}`, at, alongWall(w, f), f.out / 2, f.wide, f.out, 3)
      )
    })
  : []
