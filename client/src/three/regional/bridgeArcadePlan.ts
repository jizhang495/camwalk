import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import { axes } from './quaysidePlan'
import { solidLine, type Solid } from './solidSpans'

// Plan of the covered walk under 6 to 9 Bridge Street. The upper floors stand on
// square posts at the kerb and the pavement runs on below them. Navigation and
// both models read the same numbers. S runs along a front from the viewer's left,
// D behind it.

export const nineId = 'w965378229',
  pearceId = 'w229898939'
/** Depth of the walk up to the shop windows, an estimate from a view of 10 January 2015. */
export const deep = 2.2
export const thick = 0.42
export type Post = [l: number, r: number]
/** 9 Bridge Street has three posts and 8 the next three. */
export const ninePosts: Post[] = [
  [0.02, 0.44],
  [1.98, 2.4],
  [4.83, 5.27],
]
export const eightPosts: Post[] = [
  [5.31, 5.75],
  [8.1, 8.54],
  [11.12, 11.56],
]
/** 6 and 7 Bridge Street, below the hostel. */
export const pearcePosts: Post[] = [
  [0.04, 0.54],
  [4.8, 5.3],
  [9.8, 10.3],
  [14.5, 15.0],
]

/** Rail for cycles along the wing of No. 9, by its distance from the street and from the wall. */
export const sideRail = { from: 6.1, to: 13.4, out: 0.3, high: 1 }

const site = (id: string) => region.buildings.find((b) => b.id === id)
/** Frame of each front with the points where its shop windows meet both side walls. */
export function nineFrame(p: Vec2[]) {
  const F = axes(p[5], p[0]),
    side = (d: number, q: Vec2) => {
      const [s, e] = F.local(q)
      return (s * d) / e
    }
  return { F, left: (d: number) => side(d, p[4]) }
}
export function pearceFrame(p: Vec2[]) {
  const F = axes(p[7], p[0]),
    [s6, d6] = F.local(p[6]),
    [s1, d1] = F.local(p[1])
  return {
    F,
    left: (d: number) => (s6 * d) / d6,
    right: (d: number) => F.w + ((s1 - F.w) * d) / d1,
  }
}

/** Ground floors as navigation sees them. */
export const bridgeArcadeOpen = new Map<Feature, OpenFloor>()
{
  const nine = site(nineId),
    pearce = site(pearceId)
  const row = (F: ReturnType<typeof axes>, posts: Post[]) =>
    posts.map(([l, r]) => [
      F.map([l, 0]),
      F.map([r, 0]),
      F.map([r, thick]),
      F.map([l, thick]),
    ])
  // A resurvey of the map leaves the walk closed until this plan follows it.
  if (nine?.points.length === 6 && pearce?.points.length === 8) {
    const p = nine.points,
      { F, left } = nineFrame(p)
    bridgeArcadeOpen.set(nine, {
      solid: [
        [F.map([F.w, deep]), p[1], p[2], p[3], p[4], F.map([left(deep), deep])],
        ...row(F, [...ninePosts, ...eightPosts]),
      ],
      ceilings: [[F.map([0, 0]), F.map([F.w, 0]), F.map([F.w, deep]), F.map([left(deep), deep])]],
      walks: [[F.map([-1.2, 1.3]), F.map([F.w - 0.1, 1.3])]],
    })
    const q = pearce.points,
      P = pearceFrame(q)
    bridgeArcadeOpen.set(pearce, {
      solid: [
        [P.F.map([P.right(deep), deep]), ...q.slice(1, 7), P.F.map([P.left(deep), deep])],
        ...row(P.F, pearcePosts),
      ],
      ceilings: [
        [P.F.map([0, 0]), P.F.map([P.F.w, 0]), P.F.map([P.right(deep), deep]), P.F.map([P.left(deep), deep])],
      ],
      walks: [[P.F.map([0.1, 1.3]), P.F.map([12.4, 1.3]), P.F.map([12.4, -0.9])]],
    })
  }
}

/** The rail along the wing as a thin wall for navigation. */
export const bridgeArcadeEdges: Solid[] = []
{
  const p = site(nineId)?.points
  if (p?.length === 6) {
    const side = axes(p[4], p[5]),
      far = nineFrame(p).F.local(p[4])[1],
      x = (d: number) => (side.w * (far - d)) / far,
      { from, to, out, high } = sideRail
    bridgeArcadeEdges.push(
      ...solidLine('bridge-street-9-rail', [side.map([x(to), -out]), side.map([x(from), -out])], 0.06, high)
    )
  }
}
