import { useContext, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import type { Vec2 } from '../../geo'
import { arcadeFloor, hallPoint, hallYaw } from '../arcadePlan'
import { build, disposeGroup } from '../kit'
import { StreetConditions } from '../life/conditions'
import { doorMotion } from './doors'
import { jlStreetEntrances, jlStreetPoint, type JlStreetEntrance } from './jlStreetPlan'
import { reportJohnLewisDoor } from './sound'

const alloy = 'metal:#b2aea0'
const seal = 'metal:#34393a'
const outside: Vec2 = [Infinity, Infinity]

// Both powered centre pairs open out between short pavement guards.
// The flanking pull doors belong to the retained street elevations.
// https://commons.wikimedia.org/wiki/File:25_St_Andrew%27s_Street,_Cambridge.jpg
// https://www.geograph.org.uk/photo/4935572
export function jlGlassDoors(door: JlStreetEntrance, report = reportJohnLewisDoor) {
  const root = new Group()
  const [x, z] = hallPoint(...jlStreetPoint(door, 0, door.doorZ))
  const floor = arcadeFloor + door.base
  const yaw = hallYaw + door.yaw
  root.name = 'John Lewis doors ' + door.id
  root.position.set(x, floor, z)
  root.rotation.y = yaw

  const pivot = door.half - 0.023
  const width = pivot - 0.005
  const h = door.head - 0.03
  const mid = door.head / 2
  const left = build((k) => {
    k.box(width / 2, mid, 0, width - 0.082, h - 0.15, 0.012, 'plateGlass:#c5dbe1')
    for (const u of [0.024, width - 0.024]) k.box(u, mid, 0, 0.048, h, 0.04, alloy)
    k.box(width + 0.001, mid, 0, 0.006, h, 0.019, seal)
    k.box(width / 2, 0.079, 0, width, 0.128, 0.037, alloy)
    k.box(width / 2, door.head - 0.063, 0, width, 0.096, 0.037, alloy)
    // Two grips share the through-bolts. Keep the folded depth behind
    // the inner edge of the guards so there is no snag at either turn.
    const grip = width - 0.124
    for (const y of [0.805, 1.349]) k.box(grip, y, 0, 0.023, 0.024, 0.109, alloy)
    for (const side of [-1, 1]) k.box(grip, 1.077, side * 0.047, 0.028, 0.711, 0.028, alloy)
    // One opaque marking inside the plate reads from both faces.
    const n = Math.floor((width / 2 - 0.077) / 0.148)
    for (let i = -n; i <= n; i++) {
      const u = width / 2 + i * 0.148
      for (const y of [1.07, 1.49]) {
        const r = 0.01725
        k.tri([u - r, y - r, 0], [u + r, y - r, 0], [u + r, y + r, 0], '#fffbee')
        k.tri([u - r, y - r, 0], [u + r, y + r, 0], [u - r, y + r, 0], '#fffbee')
      }
    }
  })
  left.traverse((o) => (o.castShadow = false))
  const right = left.clone()
  left.position.x = -pivot
  right.position.x = pivot
  root.add(left, right)
  function swing(angle: number) {
    left.rotation.y = -angle
    right.rotation.y = Math.PI + angle
  }
  swing(0)

  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  // Allow the stroke plus the leaf width and 50 cm of walking clearance.
  // A walker on another floor must not trigger the street motor.
  const advance = doorMotion((opening, seconds) => report(opening, seconds, door.id), {
    street: width + 2.9,
    hall: 3.2,
    half: door.half + 0.35,
    local(p) {
      if (p.y !== undefined && (p.y < floor - 1.1 || p.y > floor + door.head + 0.5)) return outside
      const dx = p.x - x,
        dz = p.z - z
      return [dx * c - dz * s, dx * s + dz * c]
    },
  })
  return { root, swing, advance }
}

export function JlDoors() {
  const traffic = useContext(StreetConditions)
  const doors = useMemo(() => jlStreetEntrances.map((door) => jlGlassDoors(door)), [])
  useFrame(({ camera }, dt) => {
    for (const { swing, advance } of doors) swing(advance(dt, camera.position, traffic))
  })
  useEffect(
    () => () => {
      for (const { root } of doors) disposeGroup(root)
    },
    [doors]
  )
  return (
    <>
      {doors.map(({ root }) => (
        <primitive key={root.uuid} object={root} />
      ))}
    </>
  )
}
