import type { Vec2 } from '../../geo'

// The centre of the open doorway faces +Z, in the same local frame as Kit.at.
export type Lift = {
  id: string
  name: string
  x: number
  s: number
  yaw: number
  stops: readonly number[]
  labels: readonly string[]
}
export const liftWidth = 1.9
export const liftDepth = 1.75
export const liftDoor = 1.3
export const liftHead = 2.16
export const liftHeight = 2.52
export function liftPoint(l: Lift, u: number, v: number): Vec2 {
  const c = Math.cos(l.yaw),
    t = Math.sin(l.yaw)
  return [l.x + u * c + v * t, l.s + u * t - v * c]
}
export function liftLocal(l: Lift, x: number, s: number): Vec2 {
  const c = Math.cos(l.yaw),
    t = Math.sin(l.yaw)
  return [(x - l.x) * c + (s - l.s) * t, (x - l.x) * t - (s - l.s) * c]
}
