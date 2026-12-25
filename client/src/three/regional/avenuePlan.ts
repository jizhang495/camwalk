import type { Vec2 } from '../../geo'

// Where street trees stand and how thick their stems are, for walkers and for
// avenueTrees.ts, which draws them. No drawing code here.
export type AvenueTree = {
  at: Vec2
  /** Height, width of the crown and clear stem in metres. */
  h: number
  crown: number
  clear: number
  /** Radius of the stem. */
  girth: number
  kind: 'forked' | 'upright'
}
export const avenueTree = (at: Vec2, h: number, crown: number, kind: AvenueTree['kind']): AvenueTree => ({
  at,
  h,
  crown,
  // Leaves hang a little below the fork and still clear a walker.
  clear: Math.max(2, Math.min(2.5, h * 0.36)),
  girth: h / 48,
  kind,
})
/** The square a walker goes round. */
export function stem({ at: [x, z], girth }: AvenueTree): [Vec2, Vec2, Vec2, Vec2] {
  const r = girth * 1.1
  return [
    [x - r, z - r],
    [x + r, z - r],
    [x + r, z + r],
    [x - r, z + r],
  ]
}
