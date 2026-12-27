import type { Vec2 } from '../../geo'
import type { LibraryLevel } from './libraryPlan'

export type LibraryKind =
  | 'shelf'
  | 'display'
  | 'low'
  | 'desk'
  | 'computer'
  | 'armchair'
  | 'round'
  | 'help'
  | 'kiosk'
  | 'printer'
  | 'column'
  | 'feature'
export type LibraryFit = {
  kind: LibraryKind
  level: LibraryLevel
  x: number
  s: number
  width: number
  depth: number
  height: number
  yaw: number
  label: string
  finish?: 'charcoal'
}
export function fit(
  level: LibraryLevel,
  kind: LibraryKind,
  x: number,
  s: number,
  width: number,
  depth: number,
  height: number,
  yaw = 0,
  label = ''
): LibraryFit {
  return { level, kind, x, s, width, depth, height, yaw, label }
}
// Positive v is in front of the fixture, towards the viewer in Kit.
export function fitPoint(f: LibraryFit, u: number, v: number): Vec2 {
  const c = Math.cos(f.yaw)
  const d = Math.sin(f.yaw)
  return [f.x + u * c + v * d, f.s + u * d - v * c]
}
