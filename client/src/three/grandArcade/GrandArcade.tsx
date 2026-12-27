import { useContext, useEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Frustum, Matrix4, Sphere, Vector3, type Group } from 'three'
import { useTravelTransition } from '../../travelTransition'
import {
  arcadeFloor,
  doorHead,
  doorPoint,
  doorSide,
  doorSwingDepth,
  hallPoint,
  hallLocal,
  hallOpening,
  hallStart,
} from '../arcadePlan'
import { StreetConditions } from '../life/conditions'
import { arcadeArrival } from './arrival'
import { arcadeHeight } from './collision'
import { shafts } from './decks'
import { jlStreetEntrances } from './jlStreetPlan'
import { gates, streetHead } from './portals'

const [x, z] = hallPoint((hallOpening[0] + hallOpening[1]) / 2, hallStart)
const opening = new Sphere(new Vector3(x, arcadeFloor + 1.9, z), 3.9)
const threshold = new Sphere(
  new Vector3(doorPoint[0], arcadeFloor + doorHead / 2, doorPoint[1]),
  Math.hypot(doorSide, doorHead / 2, doorSwingDepth)
)

const passages = Object.values(gates).map(
  ({ x, z, y, w }) =>
    new Sphere(new Vector3(x, y + streetHead / 2, z), Math.hypot(w / 2, streetHead / 2) + 0.35)
)
for (const gate of jlStreetEntrances) {
  const [x, z] = hallPoint(gate.x, gate.s)
  passages.push(
    new Sphere(
      new Vector3(x, arcadeFloor + gate.base + gate.head / 2, z),
      Math.hypot(gate.width, gate.head) / 2 + 0.35
    )
  )
}
function nearMouth(x: number, z: number, gate: Sphere, margin: number) {
  return (gate.center.x - x) ** 2 + (gate.center.z - z) ** 2 < (30 + margin) ** 2
}
function nearEntrance(x: number, z: number, margin = 0) {
  return nearMouth(x, z, threshold, margin) || passages.some((gate) => nearMouth(x, z, gate, margin))
}

// Prepare during the approach to any of the seven entrances or a map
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
    const shaft = shafts.some((lift) => (lift.x - u) ** 2 + (lift.s - s) ** 2 < 6.5)
    const indoor = shaft || arcadeHeight(x, z, y - 1.62) !== undefined
    const approaching =
      y < arcadeFloor + (u < -15 && s < 58 ? 20.3 : 17) && (indoor || nearEntrance(x, z, margin))
    // Build during the existing travel fade too. Only draw on arrival.
    const arrival = arcadeArrival(camera)
    const target = effect?.destination
    const player = listener?.current
    const deck = player ? arcadeHeight(player.x, player.z, player.y) : undefined
    const needed =
      approaching ||
      deck !== undefined ||
      !!(player && nearEntrance(player.x, player.z, margin)) ||
      !!(
        target &&
        (arcadeHeight(target.x, target.z, arrival?.y) !== undefined || nearEntrance(target.x, target.z))
      )
    if (needed !== near) setNear(needed)
    if (!group.current) return
    group.current.visible = false
    // The lens can swing off the edge of a balcony over empty space.
    // Keep the occupied deck in view, including while jumping at a rail.
    if (
      player &&
      deck !== undefined &&
      deck > arcadeFloor + 2 &&
      player.y < deck + 3 &&
      (x - player.x) ** 2 + (z - player.z) ** 2 < 16
    ) {
      group.current.visible = true
      return
    }
    if (!approaching) return
    if (indoor && (s >= hallStart || u < -23)) {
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
      <pack.JlDoors />
      <pack.LiftCar />
    </group>
  ) : null
}
