import { useLayoutEffect, useRef, type MutableRefObject } from 'react'
import { useAfterPhysicsStep, useRapier, type RapierRigidBody } from '@react-three/rapier'
import { bicycleHomes, type Pose } from '@camwalk/shared'
import type { Group } from 'three'
import type { BicycleFleet } from './bicycleFleet'
import { rideableBicycle } from './furniture'
import { Model } from './Model'
import { walkHeight } from './walkHeight'

type Props = { fleet: BicycleFleet; pose: MutableRefObject<Pose> }

function ParkedBicycle({ id, fleet, pose }: Props & { id: number }) {
  const { world, rapier } = useRapier()
  const model = useRef<Group>(null)
  const body = useRef<RapierRigidBody>()
  useLayoutEffect(() => {
    const bike = world.createRigidBody(
      rapier.RigidBodyDesc.dynamic()
        .enabledRotations(false, true, false)
        .setLinearDamping(2.3)
        .setAngularDamping(3)
    )
    body.current = bike
    const collider = world.createCollider(
      rapier.ColliderDesc.cuboid(0.177, 0.51, 0.842).setTranslation(0, 0.51, 0).setMass(16),
      bike
    )
    const group = model.current!
    const home = bicycleHomes[id]
    const detach = fleet.attach(id, ({ x, y, z, yaw, rider }) => {
      // A ridden bike is drawn by its avatar. Remove this collider before
      // testing the rider's clearance in the same simulation step.
      group.visible = !rider
      bike.setEnabled(!rider)
      collider.setEnabled(!rider)
      if (rider) return
      if (x === home.x && z === home.z) y = walkHeight(x, z)
      group.position.set(x, y, z)
      group.rotation.set(0, yaw, 0)
      bike.setTranslation(group.position, false)
      bike.setRotation(group.quaternion, false)
      // A push from the character controller wakes it. Gravity alone
      // must not send the parked bike creeping downhill before then.
      bike.sleep()
    })
    return () => {
      detach()
      body.current = undefined
      world.removeRigidBody(bike)
    }
  }, [id, fleet, world, rapier])

  useAfterPhysicsStep(() => {
    const bike = body.current
    const group = model.current
    if (!bike || !group?.visible || bike.isSleeping()) return
    const { x, y, z } = bike.translation()
    const q = bike.rotation()
    group.position.set(x, y, z)
    group.quaternion.copy(q)
    const state = { id, x, y, z, yaw: 2 * Math.atan2(q.y, q.w) }
    if (!fleet.roll(pose.current, state, performance.now())) bike.sleep()
  })

  // The basket points along the model's +Z. As on foot, forward is -Z.
  return (
    <group ref={model}>
      <group rotation-y={Math.PI}>
        <Model paint={rideableBicycle} />
      </group>
    </group>
  )
}

export function ParkedBicycles(props: Props) {
  return bicycleHomes.map((_, id) => <ParkedBicycle key={id} id={id} {...props} />)
}
