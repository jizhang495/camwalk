import { escalatorPair } from './escalators'
import { first, second } from './levels'
import type { Lift } from './liftPlan'

// Clear of the street wings and the garage ramp. The lift overrun and
// skylight locate the two cores within the larger surveyed envelope.
export const jlBounds = { left: -64, right: -16, near: 15, far: 57 }
export const jlHeights = [-4.65, 0, first, second, 15.04]
export const jlLift: Lift = {
  id: 'john-lewis',
  name: 'John Lewis',
  x: -41.5,
  s: 17,
  yaw: Math.PI,
  stops: jlHeights,
  labels: ['LG', 'G', '1', '2', '3'],
}
export const jlVoid = { left: -57.1, right: -43.9, near: 29, far: 37 }
export const jlEscalators = jlHeights.slice(0, -1).flatMap((base, i) =>
  [-1, 1].map((side) =>
    escalatorPair({
      id: 'john-lewis-' + i + '-' + (side < 0 ? 'west' : 'east'),
      x: -50.5,
      s: 33 + 2 * side,
      yaw: (side * Math.PI) / 2,
      base,
      rise: jlHeights[i + 1] - base,
      width: 3.8,
      depth: 13.2,
    })
  )
)

export function jlCookware(x: number, s: number) {
  return x < -40 || (x < -32 && s > 43)
}
export const jlColumns = [-53.5, -38.8, -27.7].flatMap((x) => [21.5, 43, 52].map((s) => [x, s] as const))
export const jlIslands = [
  [-24.5, 52],
  [-24.5, 44.4],
  [-24.5, 35.1],
  [-24.5, 25],
  [-35.5, 25.5],
  [-35.5, 35.1],
  [-35.5, 20.8],
  [-35.5, 41],
  [-35.5, 51.8],
  [-46.8, 52.1],
  [-47.6, 43],
  [-56.6, 42.3],
  [-56.6, 51.5],
  [-48.5, 21.5],
  [-56.6, 21.5],
  [-49.7, 25.8],
  [-24.5, 30.6],
  [-24.5, 39.8],
  [-35.5, 30.6],
  [-33.5, 45.4],
  [-56.6, 25.8],
  [-24.5, 20.6],
] as const
