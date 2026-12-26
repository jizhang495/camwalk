import type { World } from '@dimforge/rapier3d-compat'

// Some of the fixed city becomes solid when somebody comes near it. The motor and the
// probes for a landing name their place first, and the city adds what stands around it.
// The motor is walking: with each step the city also gets on with the streets farther out.
type Ground = (x: number, z: number, walking?: boolean) => void
const grounds = new WeakMap<World, Ground>()

export const addNearGround = (world: World, add: Ground) => grounds.set(world, add)
export const nearGround = (world: World, x: number, z: number, walking = false) =>
  grounds.get(world)?.(x, z, walking)
