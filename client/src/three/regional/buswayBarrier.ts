import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { sheet, type P3 } from './placeParts'

// Hills Road, N Chadwick, Geograph 6538019, and Hugh Venables, 7358819.
// The corrugations face the traffic on the left side of the line.
// Align each fold with the post tops on the varying bank.
export function buswayBarrier(k: Kit, line: Vec2[]) {
  const iron = 'metal:#959a9b'
  const row = (a: Vec2, b: Vec2, t: number, span: number) => {
    const yaw = yawOf(a, b)
    const x = a[0] + (b[0] - a[0]) * t,
      z = a[1] + (b[1] - a[1]) * t
    const y = k.ground(x, z)
    // The rear flange sits behind the beam. Only the bolt head shows
    // between the two folds, even looking obliquely along the guard.
    k.at(x, y, z, yaw, () => {
      k.box(0, 0.27, 0.064, 0.095, 0.81, 0.106, 'metal:#74756e')
      k.box(0, 0.52, 0, 0.135, 0.082, 0.058, 'metal:#7f847e')
      k.cyl(0, 0.52, -0.043, 0.016, 0.016, 0.036, 'metal:#585b55', 6, Math.PI / 2)
    })
    return [
      [0.37, 0],
      [0.415, -0.071],
      [0.43, -0.082],
      [0.444, -0.079],
      [0.52, -0.027],
      [0.606, -0.079],
      [0.62, -0.082],
      [0.635, -0.071],
      [0.69, 0],
    ].map(([h, r]): P3 => [x + (r * (a[1] - b[1])) / span, y + h, z + (r * (b[0] - a[0])) / span])
  }
  absolute(k, () => {
    let p = row(line[0], line[1], 0, length(line[0], line[1]))
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i],
        span = length(a, b)
      const intervals = Math.max(1, Math.round(span / 2.5))
      for (let step = 1; step <= intervals; step++) {
        const q = row(a, b, step / intervals, span)
        for (let j = 1; j < q.length; j++) sheet(k, [p[j - 1], p[j], q[j], q[j - 1]], iron)
        p = q
      }
    }
  })
}
