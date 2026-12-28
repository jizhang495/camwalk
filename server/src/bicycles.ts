import {
  bicycleHomes,
  bicycleMaxSpeed,
  bicycleMoveLimit,
  bicycleReach,
  bicycleReturnMs,
  clamp,
  inStreetView,
  poseDistance,
  terrainHeight,
  withinCity,
  type BicycleState,
  type Player,
  type Pose,
  type Room,
} from '@camwalk/shared'

type Bicycle = { parked: BicycleState; rider?: Player; timer?: NodeJS.Timeout }

const homes = bicycleHomes.map(({ x, z, yaw }, id) => ({ id, x, y: terrainHeight(x, z), z, yaw }))
function near(player: Player, at: BicycleState) {
  // Allow one movement packet between reaching the frame and pressing E.
  return Math.abs(player.y - at.y) < 1 && poseDistance(player, at) <= bicycleReach + 0.25
}

function position(id: number, { x, y, z, yaw, bodyYaw }: Pose): BicycleState {
  return { id, x, y, z, yaw: bodyYaw ?? yaw }
}

export function bicycleFleet(changed: (except?: string) => void) {
  const bikes: Bicycle[] = homes.map((parked) => ({ parked }))

  function park(bike: Bicycle, at: BicycleState) {
    bike.parked = at
    bike.rider = undefined
    clearTimeout(bike.timer)
    bike.timer = setTimeout(() => {
      bike.parked = homes[at.id]
      bike.timer = undefined
      changed()
    }, bicycleReturnMs).unref()
  }

  function push(player: Player, at: BicycleState) {
    const bike = at && Number.isInteger(at.id) && bikes[at.id]
    if (
      !bike ||
      bike.rider ||
      player.bike ||
      player.seated ||
      player.punt ||
      ![at.x, at.y, at.z, at.yaw].every(Number.isFinite) ||
      !withinCity(at.x, at.z) ||
      !near(player, bike.parked) ||
      poseDistance(bike.parked, at) > 1.4
    )
      return false
    const { id, x, y, z, yaw } = at
    park(bike, { id, x, y, z, yaw: Math.atan2(Math.sin(yaw), Math.cos(yaw)) })
    changed(player.id)
    return true
  }

  // Validate both vehicles before giving up either one. A Blink carries
  // the current bicycle through, but can't claim a bike at the far end.
  function check(player: Player, point: Pose, teleport?: boolean | 'blink') {
    const ride = point.bike
    if (teleport === 'blink' && player.bike?.id !== ride?.id) return 'Blink keeps your current ride.'
    if (ride === undefined) return
    const bike = ride && Number.isInteger(ride.id) && bikes[ride.id]
    if (!bike || !Number.isFinite(ride.speed) || !Number.isFinite(ride.lean)) return 'Invalid bicycle.'
    if (teleport === true || player.seated || player.punt || point.seated || point.punt)
      return 'Walk up to the bicycle to ride it.'
    if (player.bike) {
      if (bike.rider !== player) return 'Dismount before changing bicycles.'
      if (teleport !== 'blink' && poseDistance(player, point) > bicycleMoveLimit)
        return 'The bicycle moved too far.'
    } else {
      if (bike.rider) return 'Someone else is riding this bicycle.'
      const { x, y, z } = bike.parked
      if (
        !near(player, bike.parked) ||
        Math.abs(point.y - y) > 1 ||
        Math.hypot(point.x - x, point.z - z) > 1.25
      )
        return 'Move closer to the bicycle.'
    }
    point.bike = {
      id: ride.id,
      speed: clamp(ride.speed, -bicycleMaxSpeed, bicycleMaxSpeed),
      lean: clamp(ride.lean, -0.5, 0.5),
    }
  }

  // The rider's last accepted pose stays with the bicycle on dismount,
  // even when the next pose is a teleport or the rider disconnects.
  function leave(player: Player) {
    if (!player.bike) return false
    const { id } = player.bike
    park(bikes[id], position(id, player))
    return true
  }

  function move(player: Player, point: Pose) {
    if (!point.bike) return leave(player)
    if (player.bike) return false
    const bike = bikes[point.bike.id]
    clearTimeout(bike.timer)
    bike.timer = undefined
    bike.rider = player
    return true
  }

  function snapshot(room: Room, viewer: Player): BicycleState[] {
    return bikes.map(({ parked, rider }) => {
      if (!rider) return parked
      if (!room.members.includes(rider) && !inStreetView(rider, viewer)) return { ...parked, rider: 'occupied' }
      return { ...position(parked.id, rider), rider: rider.id }
    })
  }

  function close() {
    for (const bike of bikes) clearTimeout(bike.timer)
  }
  return { check, move, leave, push, snapshot, close }
}
