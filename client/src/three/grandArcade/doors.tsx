import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import {
  arcadeFloor,
  arcadeYaw,
  doorApproach,
  doorGuard,
  doorHalf,
  doorHead,
  doorLocal,
  doorPoint,
  doorSide,
  lobbyWidth,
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
export function doorMotion(start: typeof reportArcadeDoor, { street, hall, half, local } = arcadeSensor) {
  // At normal walking speed, open fully after 2.4 m. Leave room for
  // the swing on the street or hall side of each respective entrance.
  function approach(u: number, v: number) {
    if (Math.abs(u) > half) return 0
    return (v > 0 ? street - v : hall + v) / 2.4
  }
  let position = 0,
    hold = 0,
    opening = false,
    first = true
  return (dt: number, camera: Position, { listener, walkers }: StreetScene) => {
    const [u, v] = local(camera)
    let minimum = approach(u, v)
    if (listener?.current) {
      const [x, d] = local(listener.current)
      minimum = Math.max(minimum, approach(x, d))
      // A fast orbit can put the camera across the doors in one frame.
      if (v * d < 0 && Math.abs(v - d) < 5 && Math.abs(x) < half) minimum = 1
    }
    if (walkers && minimum < 1) {
      for (const { current } of walkers.values()) {
        if (current) minimum = Math.max(minimum, approach(...local(current)))
      }
    }
    // A single frame can straddle the hold timer, or follow a suspended
    // tab. Only the part after the hold belongs to the closing stroke.
    const held = minimum > 0 ? dt : Math.min(dt, hold)
    hold = minimum > 0 ? 1.1 : Math.max(0, hold - dt)
    const active = hold > 0 || (held > 0 && held === dt)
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
  const width = doorHalf + 0.03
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
  left.position.set(-doorHalf - 0.04, 0, 0.095)
  right.position.set(doorHalf + 0.04, 0, 0.095)
  const outside = doorHalf + doorGuard.width - 0.04
  const outerLeft = left.clone()
  const outerRight = left.clone()
  outerLeft.position.x = -outside
  outerRight.position.x = outside
  outerLeft.scale.x = outerRight.scale.x = (doorSide - outside - 0.012) / width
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
