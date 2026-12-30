import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { at } from './botolphMasonry'

// Convex interiors with a party wall or a shop window at an angle. The
// outline starts at the left hand jamb and follows the glazing clockwise.
export function splayedRoom(k: Kit, outline: Vec2[], fronts: number, h: number, wall: string, floor: string) {
  for (let i = 1; i < outline.length - 1; i++) {
    k.tri(at(outline[0], 0), at(outline[i], 0), at(outline[i + 1], 0), floor)
    k.tri(at(outline[0], h), at(outline[i + 1], h), at(outline[i], h), '#ebe3d3')
  }
  for (let i = fronts; i < outline.length; i++) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length]
    const w = length(a, b)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, h / 2, 0, w + 0.021, h, 0.07, wall)
      k.box(0, 0.056, -0.038, w, 0.112, 0.018, '#675245')
    })
  }
}
