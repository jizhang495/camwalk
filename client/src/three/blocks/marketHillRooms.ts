import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'

// The shops either side of Rose Crescent wrap around corners and the north
// arcade curves. Follow those outlines with level floors and angled partitions.
// The first edges run along the glazing, left to right from the street.
export function marketRoom(
  k: Kit,
  outline: Vec2[],
  glazedEdges: number,
  h: number,
  wall: string,
  floor: string
) {
  const [x, z] = outline[0]
  for (let i = 1; i < outline.length; i++) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length]
    if (i < outline.length - 1) {
      k.tri([x, 0, z], [a[0], 0, a[1]], [b[0], 0, b[1]], floor)
      k.tri([x, h, z], [b[0], h, b[1]], [a[0], h, a[1]], '#efe9d9')
    }
    if (i < glazedEdges) continue
    const w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(w / 2, h / 2, -0.026, w, h, 0.052, wall)
      k.box(w / 2, 0.064, -0.057, w, 0.128, 0.014, '#584330')
    })
  }
}

export function pendant(k: Kit, x: number, z: number, h: number, shade: string) {
  k.rod(x, h, z, x, 2.023, z, 0.009, '#312e29', 5)
  k.cyl(x, 1.982, z, 0.075, 0.189, 0.172, shade, 10)
  k.cyl(x, 1.887, z, 0.161, 0.161, 0.022, '!#ffdc99', 10)
}
