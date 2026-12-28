// Row origin, stand count and yaw. The first bicycle is movable.
// Keep its mounting point aligned with the fixed stands in Streets.
export const bikeRacks = [
  [2.75, -4, 4, -0.08],
  [3.6, -45, 4, -0.07],
  [7.26, -67, 7, -0.11],
  [13.31, -112, 5, -0.08],
  [86, -156, 4, 0.09],
  [132, -152, 6, 0.11],
  // Silver Street, parallel to the Essex frontage on w762083761.
  [-129.353, 215.337, 4, -0.873],
] as const

// The basket points along model +Z. Use the rider's -Z heading everywhere
// else, both while riding and when placing a bicycle back at its stand.
export const bicycleHomes = bikeRacks.map(([x, z, , yaw]) => {
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  return { x: x - 0.19 * c + 0.075 * s, z: z + 0.19 * s + 0.075 * c, yaw: yaw + Math.PI }
})

export const bicycleReach = 2.2
export const maxWalkingSpeed = 8
export const sprintMultiplier = 1.6
export function bicycleSpeed(walkingSpeed: number, sprinting = false) {
  // Follow the same line below 2 m/s and round only the final riding speed.
  const speed = 4 + ((walkingSpeed - 2) * (14 - 4)) / (8 - 2)
  return Math.round(speed * (sprinting ? sprintMultiplier : 1) * 10) / 10
}
export const bicycleMaxSpeed = bicycleSpeed(maxWalkingSpeed, true)
export const bicycleMoveLimit = 5.25
export const bicycleReturnMs = 60_000

// The rider's pose carries the position and body heading.
export type BicyclePose = { id: number; speed: number; lean: number }
export type BicycleState = { id: number; x: number; y: number; z: number; yaw: number; rider?: string }
