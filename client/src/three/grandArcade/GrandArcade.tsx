import { useContext, useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Frustum, Matrix4, Sphere, Vector3, type Group } from 'three'
import { useTravelTransition } from '../../travelTransition'
import {
  arcadeFloor,
  doorGuard,
  doorHead,
  doorPoint,
  doorSide,
  hallPoint,
  hallEnd,
  hallHalf,
  hallLocal,
  hallOpening,
  hallStart,
} from '../arcadePlan'
import { StreetConditions } from '../life/conditions'

const [x, z] = hallPoint((hallOpening[0] + hallOpening[1]) / 2, hallStart)
const opening = new Sphere(new Vector3(x, arcadeFloor + 1.9, z), 3.9)
const threshold = new Sphere(
  new Vector3(doorPoint[0], arcadeFloor + doorHead / 2, doorPoint[1]),
  Math.hypot(doorSide, doorHead / 2, doorGuard.depth)
)

function nearby(u: number, s: number, margin = 0) {
  return s > -30 - margin && s < hallEnd + margin && Math.abs(u) < (s < hallStart ? 24 : hallHalf + 1) + margin
}

// A short approach along St Andrew's Street gives the Kit a few seconds
// to finish. Do not reveal the interior from the service road or over
// the roofs. Keep the mesh in memory a little longer on the way out.
export function GrandArcade() {
  const { effect } = useTravelTransition()
  const { listener } = useContext(StreetConditions)
  const group = useRef<Group>(null)
  const [near, setNear] = useState(false)
  const [pack, setPack] = useState<typeof import('./interior')>()
  const [clip] = useState(() => new Matrix4())
  const [frustum] = useState(() => new Frustum())
  useFrame(({ camera, gl }) => {
    const { x, y, z } = camera.position
    const [u, s] = hallLocal(x, z)
    const margin = near ? 9 : 0
    const approaching = y < arcadeFloor + 16 && nearby(u, s, margin)
    // Build during the existing travel fade too. Only draw on arrival.
    const target = effect?.destination
    const player = listener?.current
    const needed =
      approaching ||
      !!(player && nearby(...hallLocal(player.x, player.z), margin)) ||
      !!(target && nearby(...hallLocal(target.x, target.z)))
    if (needed !== near) setNear(needed)
    if (!group.current) return
    const inside = s >= hallStart && s <= hallEnd && Math.abs(u) < hallHalf + 0.6
    const throughDoors = s < hallStart && Math.abs(u + 0.7) < 5.1 + Math.max(0, -s) * 0.88
    group.current.visible = approaching && inside
    if (approaching && throughDoors) {
      // Looking back out from under the lintel can put the entire hall
      // behind the camera while the glazed doors are still on screen.
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
      group.current.visible =
        gl.xr.isPresenting || frustum.intersectsSphere(opening) || frustum.intersectsSphere(threshold)
    }
  })
  useEffect(() => {
    if (!near || pack) return
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    async function load(retry: boolean) {
      try {
        const module = await import('./interior')
        if (!cancelled) setPack(module)
      } catch (err) {
        if (cancelled) return
        if (retry) timer = setTimeout(() => load(false), 1500)
        else console.warn('Grand Arcade detail unavailable', err)
      }
    }
    load(true)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [near, pack])
  return near && pack ? (
    <group ref={group} name="Grand Arcade interior">
      <pack.Interior />
      <pack.AutomaticDoors />
    </group>
  ) : null
}
