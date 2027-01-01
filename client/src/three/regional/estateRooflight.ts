import type { Kit } from '../kit'
import { heightAt, type Plane } from './homePlan'

// Work in the house's local Kit frame. Its positive Z points out
// into the garden, while roof planes use depth into the house.
export function estateRooflight(k: Kit, plane: Plane, x: number, z: number, size: number) {
  function panel(half: number, lift: number, finish: string) {
    const corner = (i: number, j: number): [number, number, number] => {
      const u = x + i * half,
        v = z + j * half
      return [u, heightAt(plane, [u, -v]) + lift, v]
    }
    k.tri(corner(-1, -1), corner(-1, 1), corner(1, 1), finish)
    k.tri(corner(1, 1), corner(1, -1), corner(-1, -1), finish)
  }
  panel(size / 2, 0.069, 'metal:#393b3c')
  panel(size / 2 - 0.065, 0.083, '#728aa1')
}
