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
  hallLocal,
  hallOpening,
  hallStart,
} from '../arcadePlan'
import { StreetConditions } from '../life/conditions'
import { arcadeHeight } from './collision'
import { gates, streetHead } from './portals'

const [x, z] = hallPoint((hallOpening[0] + hallOpening[1]) / 2, hallStart)
const opening = new Sphere(new Vector3(x, arcadeFloor + 1.9, z), 3.9)
const threshold = new Sphere(
  new Vector3(doorPoint[0], arcadeFloor + doorHead / 2, doorPoint[1]),
  Math.hypot(doorSide, doorHead / 2, doorGuard.depth)
)

const passages = Object.values(gates).map(
  ({ x, z, y, w }) =>
    new Sphere(new Vector3(x, y + streetHead / 2, z), Math.hypot(w / 2, streetHead / 2) + 0.35)
)
function nearMouth(x: number, z: number, gate: Sphere, margin: number) {
  return (gate.center.x - x) ** 2 + (gate.center.z - z) ** 2 < (30 + margin) ** 2
}
function nearby(x: number, z: number, margin = 0) {
  return (
    arcadeHeight(x, z) !== undefined ||
    nearMouth(x, z, threshold, margin) ||
    passages.some((gate) => nearMouth(x, z, gate, margin))
  )
}

// Prepare during the approach to any of the five entrances or a map
// arrival. The camera can still see inside while its walker is outside.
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
    const approaching = y < arcadeFloor + 17 && nearby(x, z, margin)
    // Build during the existing travel fade too. Only draw on arrival.
    const target = effect?.destination
    const player = listener?.current
    const needed =
      approaching ||
      !!(player && nearby(player.x, player.z, margin)) ||
      !!(target && nearby(target.x, target.z))
    if (needed !== near) setNear(needed)
    if (!group.current) return
    group.current.visible = false
    if (!approaching) return
    if (s >= hallStart && arcadeHeight(x, z) !== undefined) {
      group.current.visible = true
      return
    }
    frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    const seen = (gate: Sphere) => gl.xr.isPresenting || frustum.intersectsSphere(gate)
    // An outward-looking camera can see the glass even with the whole
    // concourse behind it. Keep the leaves visible independently here.
    const throughDoors = s < hallStart && Math.abs(u + 0.7) < 5.1 + Math.max(0, -s) * 0.88
    group.current.visible =
      (throughDoors && (seen(opening) || seen(threshold))) ||
      passages.some((gate) => nearMouth(x, z, gate, margin) && seen(gate))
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
