import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import {
  arcadeFloor,
  arcadeYaw,
  centreLeaf,
  doorApproach,
  doorHead,
  doorLocal,
  doorPivot,
  doorPoint,
  lobbyWidth,
  outerLeaf,
} from '../arcadePlan'
import { build, disposeGroup } from '../kit'
import { StreetConditions, type StreetScene } from '../life/conditions'
import { reportArcadeDoor } from './sound'

const travel = 0.6
type Position = { x: number; z: number; y?: number }
const arcadeSensor = {
  ...doorApproach,
  half: lobbyWidth,
  local: ({ x, z }: Position) => doorLocal(x, z),
}

// Each client sees the same interpolated positions as its avatars. Never
// gate the physics path on the animation, the network or asset readiness.
export function doorMotion(start: typeof reportArcadeDoor, sensor = arcadeSensor) {
  const { street, hall, half, local } = sensor
  const main = sensor === arcadeSensor
  const history = main ? new WeakMap<object, { u: number; v: number; frame: number }>() : undefined
  let frame = 0,
    early = false

  // The normal 2.4 m stroke leaves room for the swing. For a faster
  // walker, project the last stride to that clearance line and start
  // the motor a full stroke ahead. Ignore traffic passing across the recess.
  function approach(ref: object, dt: number, [u, v]: number[]) {
    if (Math.abs(u) > half) return 0
    const distance = v > 0 ? street - v : hall + v
    if (history && Math.abs(v) < 11) {
      const prev = history.get(ref)
      if (prev && prev.frame === frame - 1 && distance < 0 && dt > 0 && dt < 0.25) {
        const stride = Math.abs(prev.v) - Math.abs(v)
        if (stride > 0) {
          const steps = (2.4 - distance) / stride
          if (steps * dt <= travel && Math.abs(u + (u - prev.u) * steps) < half) early = true
        }
      }
      if (prev) {
        prev.u = u
        prev.v = v
        prev.frame = frame
      } else history.set(ref, { u, v, frame })
    }
    return distance / 2.4
  }
  let position = 0,
    hold = 0,
    opening = false,
    first = true
  return (dt: number, camera: Position, { listener, walkers, night, rain }: StreetScene) => {
    frame++
    early = false
    const lens = local(camera)
    let minimum = approach(sensor, dt, lens)
    if (listener?.current) {
      const feet = local(listener.current)
      minimum = Math.max(minimum, approach(listener, dt, feet))
      // A fast orbit can put the camera across the doors in one frame.
      if (lens[1] * feet[1] < 0 && Math.abs(lens[1] - feet[1]) < 5 && Math.abs(feet[0]) < half) minimum = 1
    }
    if (walkers && minimum < 1) {
      for (const walker of walkers.values()) {
        if (walker.current) minimum = Math.max(minimum, approach(walker, dt, local(walker.current)))
      }
    }
    // Only St Andrew’s Street rests open in clear daylight. Rain and
    // night use the same automatic entry from either side at all hours.
    const parked = main && !night && !rain
    const nearby = early || minimum > 0
    // A single frame can straddle the hold timer, or follow a suspended
    // tab. Only the part after the hold belongs to the closing stroke.
    const held = parked || nearby ? dt : Math.min(dt, hold)
    hold = nearby ? 1.1 : Math.max(0, hold - dt)
    const active = parked || hold > 0 || (held > 0 && held === dt)
    // Sprint, Blink, a late mount or a remote arrival may outrun the
    // motor. Enforce minimum clearance on this very frame, from either side.
    const before = position
    const advance = Math.min(1, position + held / travel) - (dt - held) / travel
    position = first && active ? 1 : Math.min(1, Math.max(0, advance, minimum))
    if (!first && opening !== active) {
      if (position > 0 && position < 1) {
        const remaining = active ? 1 - position : position
        const stroke = active ? 1 - before : before
        start(active, travel * (dt > 0.1 ? remaining : stroke))
      } else if (before > 0 && before < 1) start(active, 0) // Cancel a stroke interrupted by a snap.
    }
    first = false
    opening = active
    return (Math.PI / 2) * position * position * (3 - 2 * position)
  }
}

// Share both Kit batches between the four pivots. The floor rises by
// about 9 cm under the outer edge of the swing on the street side.
export function glassDoors() {
  const { width } = centreLeaf
  const foot = 0.103
  const height = doorHead - foot - 0.016
  const centre = foot + height / 2
  const bronze = 'metal:#473d34'
  const left = build((k) => {
    k.box(width / 2, centre, 0, width - 0.085, height - 0.13, 0.012, 'plateGlass:#c1d7db')
    for (const x of [0.027, width - 0.027]) {
      k.box(x, centre, 0, 0.054, height, 0.048, bronze)
      k.box(x + 0.015, centre, 0, 0.006, height, 0.05, 'metal:#bdad9b')
    }
    k.box(width / 2, foot + 0.058, 0, width, 0.116, 0.046, bronze)
    // A dark brush under the kick rail meets the rising flags on opening.
    k.box(width / 2, 0.055, 0, width - 0.018, 0.102, 0.019, 'metal:#29262a')
    k.box(width / 2, doorHead - 0.061, 0, width, 0.09, 0.046, bronze)
    for (let i = -4; i <= 4; i++)
      k.box(width / 2 + i * 0.147, 1.472, 0, 0.045, 0.045, 0.017, 'metal:#fff8e3', 0, 0, Math.PI / 4)
  })
  left.traverse((o) => (o.castShadow = false))
  const right = left.clone()
  left.position.set(-centreLeaf.pivot, 0, doorPivot)
  right.position.set(centreLeaf.pivot, 0, doorPivot)
  const outerLeft = left.clone()
  const outerRight = left.clone()
  outerLeft.position.x = -outerLeaf.pivot
  outerRight.position.x = outerLeaf.pivot
  outerLeft.scale.x = outerRight.scale.x = outerLeaf.width / width
  const root = new Group()
  root.name = 'Grand Arcade doors'
  root.position.set(doorPoint[0], arcadeFloor, doorPoint[1])
  root.rotation.y = arcadeYaw
  root.add(left, right, outerLeft, outerRight)
  function swing(angle: number) {
    left.rotation.y = outerRight.rotation.y = -angle
    right.rotation.y = outerLeft.rotation.y = Math.PI + angle
  }
  swing(0)
  return { root, swing }
}

export function AutomaticDoors() {
  const traffic = useContext(StreetConditions)
  const { root, swing } = useMemo(glassDoors, [])
  const advance = useMemo(() => doorMotion(reportArcadeDoor), [])
  useFrame(({ camera }, dt) => swing(advance(dt, camera.position, traffic)))
  useEffect(() => () => disposeGroup(root), [root])
  return <primitive object={root} />
}
