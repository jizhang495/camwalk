import type Rapier from '@dimforge/rapier3d-compat'
import type { Pose } from '@camwalk/shared'
import type { LiftOffer } from '../../ArcadeLift'
import { arcadeFloor, hallLocal, hallPoint, hallYaw } from '../arcadePlan'
import type { StreetScene } from '../life/conditions'
import { shafts } from './decks'
import { liftMotion } from './liftMotion'
import { liftDepth, liftDoor, liftHead, liftHeight, liftLocal, liftPoint, liftWidth } from './liftPlan'
import { reportLiftDoor } from './sound'

// The car, doors, indicator and call panel always read the same motion.
// The pilot owns the clock, even when the camera looks the other way.
export function makeLifts() {
  return shafts.map((lift) => {
    // The library starts upstairs. John Lewis also serves a basement.
    const entrance = Math.max(0, lift.labels.indexOf('G'))
    return { ...lift, motion: liftMotion(lift.stops, entrance) }
  })
}
export const lifts = makeLifts()
type Car = (typeof lifts)[number]

// Visitors interpolate after the fixed physics step. Render the rider
// on the car that consumed their last pose, even on a slow frame.
const passengerFloors = new WeakMap<Pose, number>()
export function passengerFloor(p: Pose) {
  return passengerFloors.get(p)
}

export function liftAction(offer: LiftOffer, floor: number) {
  const motion = offer.lift.motion
  return offer.inside ? motion.choose(floor) : motion.call(offer.landing)
}

// A moving platform and a swept door at each stop prevent stepping
// into a shaft. The same colliders constrain the camera and character.
export function passengerLifts(
  world: Rapier.World,
  R: typeof Rapier,
  show: (offer?: LiftOffer) => void,
  cars = lifts
) {
  const banks = cars.map((lift) => {
    const { stops, motion, yaw } = lift
    const angle = (hallYaw + yaw) / 2
    const rotation = { x: 0, y: Math.sin(angle), z: 0, w: Math.cos(angle) }
    const [x, z] = hallPoint(...liftPoint(lift, 0, -liftDepth / 2))
    const [doorX, doorZ] = hallPoint(lift.x, lift.s)
    const box = (width: number, height: number, depth: number, x: number, y: number, z: number) =>
      world.createCollider(
        R.ColliderDesc.cuboid(width / 2, height / 2, depth / 2)
          .setTranslation(x, arcadeFloor + y, z)
          .setRotation(rotation)
      )
    const floor = box(liftWidth, 0.14, liftDepth, x, motion.y - 0.07, z)
    const roof = box(liftWidth, 0.14, liftDepth, x, motion.y + liftHeight + 0.07, z)
    const doors = stops.map((y) => box(liftDoor, liftHead, 0.045, doorX, y + liftHead / 2, doorZ))
    function update() {
      const y = arcadeFloor + motion.y
      floor.setTranslation({ x, y: y - 0.07, z })
      roof.setTranslation({ x, y: y + liftHeight + 0.07, z })
      doors.forEach((door, i) => door.setEnabled(!motion.passable || i !== motion.floor))
    }
    update()
    return {
      lift,
      update,
      phase: motion.phase,
      visitor: undefined as Pose | undefined,
      waiting: false,
      dispose() {
        for (const box of [floor, roof, ...doors]) world.removeCollider(box, false)
      },
    }
  })
  let offer: LiftOffer | undefined
  function change(lift?: Car, landing = 0, inside = false) {
    if (offer?.lift === lift && (!lift || (offer?.landing === landing && offer.inside === inside))) return
    offer = lift ? { lift, inside, landing } : undefined
    show(offer)
  }
  function step(p: Pose, dt: number, walkers?: StreetScene['walkers']) {
    const [x, s] = hallLocal(p.x, p.z)
    let riding = false
    let near = false
    for (const bank of banks) {
      const { lift, update } = bank
      const { motion, stops } = lift
      if (bank.visitor) {
        passengerFloors.delete(bank.visitor)
        bank.visitor = undefined
      }
      const nearby = Math.abs(x - lift.x) < 55 && Math.abs(s - lift.s) < 55
      if (!nearby && motion.idle) {
        bank.waiting = false
        continue
      }
      const [u, v] = liftLocal(lift, x, s)
      const y = p.y - arcadeFloor
      const within = Math.abs(u) < liftWidth / 2 && v > -liftDepth
      const aboard = within && v < -0.38 && Math.abs(y - motion.y) < 1.38
      const sill = within && Math.abs(v) <= 0.38 && Math.abs(y - motion.y) < 1.5
      const landing = stops.findIndex((base) => Math.abs(y - base) < 0.4)
      let blocked = sill
      let visitor: Pose | undefined
      let waiting = false
      if (walkers && nearby) {
        for (const { current: other } of walkers.values()) {
          if (!other || other === p) continue
          const [side, depth] = liftLocal(lift, ...hallLocal(other.x, other.z))
          if (Math.abs(side) >= liftWidth / 2 || depth < -liftDepth || depth > 1.75) continue
          const at = other.y - arcadeFloor
          if (depth > 0.38) {
            // Button events stay local. An observer can anticipate a
            // visitor facing an idle car directly at this landing. Never
            // dispatch a car, block a departure or take another floor.
            if (
              Math.abs(side) < liftDoor / 2 &&
              Math.abs(at - motion.y) < 0.12 &&
              Math.cos(other.yaw - hallYaw - lift.yaw) > 0.94
            )
              waiting = true
          } else if (depth < -0.38) {
            // A walker in the shops below an upper shaft can share its
            // footprint. Keep the last valid passenger in this car.
            if (at >= stops[0] - 0.05 && at <= stops[stops.length - 1] + 0.05) visitor = other
          } else if (Math.abs(at - motion.y) < 1.45) blocked = true
        }
      }
      if (waiting && !bank.waiting && motion.idle && !aboard && !visitor) motion.call(motion.floor)
      bank.waiting = waiting
      const remoteY = visitor && visitor.y - arcadeFloor
      const before = motion.y,
        passable = motion.passable
      motion.step(dt, { occupied: aboard, blocked, remoteY })
      if (visitor && !aboard && !blocked && Math.abs(visitor.y - arcadeFloor - motion.y) < 0.08) {
        bank.visitor = visitor
        passengerFloors.set(visitor, arcadeFloor + motion.y)
      }
      // Calls can arrive between steps. Compare with the previous tick
      // so a car already waiting at the landing also sounds on opening.
      if (motion.phase !== bank.phase) {
        bank.phase = motion.phase
        if (motion.phase === 'opening' || motion.phase === 'closing')
          reportLiftDoor(lift, motion.floor, motion.phase === 'opening')
      }
      if (before !== motion.y || passable !== motion.passable) update()
      if (aboard && (before !== motion.y || !motion.passable)) {
        // Move only the signed distance travelled by the floor. Do
        // not let the character controller step down between landings.
        p.y += motion.y - before
        riding = true
      }
      if (aboard || (landing >= 0 && Math.abs(u) < 1.33 && v >= -0.38 && v < 2.05)) {
        near = true
        change(lift, aboard ? motion.floor : landing, aboard)
      }
    }
    if (!near) change()
    return riding
  }
  return {
    step,
    get offer() {
      return offer
    },
    dispose() {
      for (const bank of banks) {
        if (bank.visitor) passengerFloors.delete(bank.visitor)
        bank.dispose()
      }
      change()
    },
  }
}
