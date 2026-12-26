import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { axes } from './quaysidePlan'

// Plan of the two ranges by Edward Maufe round the Forecourt of St John's College:
// the east range of Chapel Court with an arched way through its south end, and the
// low range with an open cart shed. Navigation and both models read the same numbers.

export const eastId = 'w158913899',
  lowId = 'w158913900'

/** The way through, by its middle along the court front from the north, and half its width. */
export const way = { court: 34, half: 1.05 }
/** The gable to Bridge Street stands behind its chimney breast. */
export const breast = { l: 2.95, r: 6.25, out: 0.45 }
export const eastFrames = (p: Vec2[]) => {
  const court = axes(p[8], p[9]),
    yard = axes(p[0], p[1]),
    deep = 8.75,
    [arch] = yard.local(court.map([way.court, deep]))
  return { court, yard, gable: axes(p[4], p[5]), arch }
}
const toward = (a: Vec2, b: Vec2, m: number): Vec2 => {
  const t = m / Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** Both ends of the gable wall behind the breast. */
export const gableEnds = (p: Vec2[]) =>
  [toward(p[4], p[3], breast.out), toward(p[5], p[6], breast.out)] as const

/** Cart shed of the low range: open bays, then sliding doors, measured along its front. */
export const shed = { l: 0.12, r: 14.5, end: 24.3, deep: 4.8, posts: [5, 9.75], half: 0.16, clear: 2.36 }
export const lowFrame = (p: Vec2[]) => axes(p[1], p[2])

export const forecourtOpen = new Map<Feature, OpenFloor>()
{
  const find = (id: string) => region.buildings.find((b) => b.id === id)
  const east = find(eastId),
    low = find(lowId)
  // A resurvey of the map leaves both ways closed until this plan follows it.
  if (east?.points.length === 10) {
    const p = east.points,
      { court, yard, gable, arch } = eastFrames(p),
      { half } = way,
      [n0, n1] = gableEnds(p),
      c = (s: number, d = 0) => court.map([way.court + s, d]),
      y = (s: number, d = 0) => yard.map([arch + s, d])
    forecourtOpen.set(east, {
      solid: [
        // South of the way through, then everything north of it.
        [p[0], y(-half), c(half), p[9]],
        [
          y(half),
          p[1],
          p[2],
          p[3],
          n0,
          gable.map([breast.l, breast.out]),
          gable.map([breast.l, 0]),
          gable.map([breast.r, 0]),
          gable.map([breast.r, breast.out]),
          n1,
          p[6],
          p[7],
          p[8],
          c(-half),
        ],
      ],
      ceilings: [[c(half), c(-half), y(half), y(-half)]],
      walks: [[c(0, -1.5), y(0, -1.5)]],
    })
  }
  if (low?.points.length === 9) {
    const p = low.points,
      { map } = lowFrame(p),
      { l, r, deep, posts, half } = shed
    forecourtOpen.set(low, {
      solid: [
        [p[0], p[1], map([l, 0]), map([l, deep]), map([r, deep]), map([r, 0]), ...p.slice(2)],
        ...posts.map((s) => [
          map([s - half, 0]),
          map([s + half, 0]),
          map([s + half, 2 * half]),
          map([s - half, 2 * half]),
        ]),
      ],
      ceilings: [[map([l, 0]), map([r, 0]), map([r, deep]), map([l, deep])]],
      walks: [[map([7.4, -1.8]), map([7.4, deep - 1])]],
    })
  }
}
