import type { Section } from './sightlines'

// Positions and yaw in the arcade plan. Yaw 0 looks towards decreasing s,
// π/2 towards increasing x. The floor is relative to arcadeFloor.
export type Visitor = {
  x: number
  s: number
  base: number
  yaw: number
  section: Section
  action: 'staff' | 'browse' | 'walk' | 'sit' | 'phone' | 'read' | 'coffee'
  seat?: number
  uniform?: number
  bag?: boolean
  stride?: number
  pace?: number
  // Signed sideways travel in metres and the fraction already covered.
  sidestep?: { distance: number; progress: number }
}
