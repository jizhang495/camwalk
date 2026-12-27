import type { Camera } from 'three'
import { arcadeHeight } from './collision'

type Point = { x: number; y: number; z: number }
type Arrival = Point & { until: number; present?: () => void }
const arrivals = new WeakMap<Camera, Arrival>()

// Keep the altitude of an incoming map pin locally. The district preview
// only needs x and z, which can name five different rooms here.
export function prepareArcade(camera: Camera, { x, y, z }: Point) {
  if (arcadeHeight(x, z, y) === undefined) {
    arrivals.delete(camera)
    return
  }
  arrivals.set(camera, { x, y, z, until: performance.now() + 2200 })
}

export function arcadeArrival(camera: Camera) {
  const pending = arrivals.get(camera)
  if (pending && performance.now() < pending.until) return pending
  if (pending) {
    arrivals.delete(camera)
    pending.present?.()
  }
}

// An existing map transition can finish drawing the city before the
// indoor shell is attached. Wait for both, regardless of which finishes
// first. The normal travel watchdog still bounds a failed dynamic import.
export function afterArcade(camera: Camera, at: Point, done: () => void) {
  prepareArcade(camera, at)
  const pending = arrivals.get(camera)
  if (!pending) return done
  return () => {
    if (arrivals.get(camera) === pending) pending.present = done
    else done()
  }
}

export function arcadeDrawn(camera: Camera) {
  const pending = arrivals.get(camera)
  if (!pending) return
  arrivals.delete(camera)
  pending.present?.()
}
