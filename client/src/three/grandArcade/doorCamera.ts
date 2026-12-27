import { Box3, Ray, Vector3 } from 'three'
import {
  arcadeFloor,
  arcadeYaw,
  centreLeaf,
  doorHead,
  doorLocal,
  doorPivot,
  doorPoint,
  outerLeaf,
} from '../arcadePlan'
import { cameraRadius } from '../cameraArm'

const c = Math.cos(arcadeYaw),
  s = Math.sin(arcadeYaw)
const ray = new Ray(),
  contact = new Vector3()
const leaves = [centreLeaf, outerLeaf].flatMap(({ pivot, width }) =>
  [-pivot, pivot].map((u) =>
    new Box3(
      new Vector3(u - 0.025, arcadeFloor, doorPivot),
      new Vector3(u + 0.025, arcadeFloor + doorHead, doorPivot + width)
    ).expandByScalar(cameraRadius)
  )
)

// The sensor always opens fully before the lens reaches the swing.
// Keep the camera clear of those four open leaves when looking across
// the entrance. They never add a fixed obstruction to the walking map.
export function doorCamera(eye: Vector3, arm: Vector3, reach: number) {
  if (Math.abs(eye.x - doorPoint[0]) > 8 || Math.abs(eye.z - doorPoint[1]) > 8) return reach
  const [u, v] = doorLocal(eye.x, eye.z)
  ray.origin.set(u, eye.y, v)
  ray.direction.set(arm.x * c - arm.z * s, arm.y, arm.x * s + arm.z * c)
  for (const leaf of leaves) {
    if (leaf.containsPoint(ray.origin) || !ray.intersectBox(leaf, contact)) continue
    reach = Math.min(reach, ray.origin.distanceTo(contact) / arm.length())
  }
  return reach
}
