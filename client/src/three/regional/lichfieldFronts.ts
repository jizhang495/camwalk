import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { coat, face } from './homeFinish'
import { homePlans, type HomePlan } from './homePlan'
import type { P3 } from './placeParts'
import { stand } from './yardParts'

// What the photographs show on single homes of Lichfield Road and Cowper Road and the
// street files have no word for: a hung gable, rows of panels, plates and road markings.

const white = '#e9e8e1'

/** Work in the frame of a home: X runs along its front, Y up from its floor and -Z into the house. */
export function atHome(k: Kit, id: string, paint: (plan: HomePlan) => void, i = 0) {
  const plan = homePlans.get(id)![i],
    { x, z, dx, dz } = plan.frame
  rigid(k, plan.datum, () => k.at(x, 0, z, Math.atan2(-dz, dx), () => paint(plan)))
}

/**
 * Tiles or boards over the gable at the left end, from the eaves up, with the side of the
 * room in the back slope flush behind them.
 */
export function hungGable(k: Kit, id: string, finish: string, light?: [v: number, y: number]) {
  atHome(k, id, ({ eaves, ridge, depth, main }) => {
    const [front] = main.planes.filter((p) => p[1] > 0.05),
      [rear] = main.planes.filter((p) => p[1] < -0.05)
    const top = (rear[2] - front[2]) / (front[1] - rear[1]),
      far = main.ring.reduce((best, p) => (p[1] > 1 && p[0] < best[0] ? p : best), [9, 0]),
      hung = coat(finish)
    const side = (v: number, y: number, out: number): P3 => [(far[0] * v) / far[1] - out, y, -v]
    const hang = (points: Vec2[], out: number) =>
      face(
        k,
        points.map(([v, y]) => side(v, y, out)),
        hung,
        points
      )
    const end = depth - 0.45,
      high = ridge - 0.08,
      slope = (v: number) => rear[1] * v + rear[2]
    // Under the barge boards, and the side of the room above the back slope.
    hang(
      [
        [0.02, eaves],
        [top, ridge - 0.02],
        [depth - 0.02, eaves],
      ],
      0.018
    )
    hang(
      [
        [top + 0.12, slope(top + 0.12)],
        [top + 0.12, high],
        [end, high],
        [end, slope(end)],
      ],
      0.018
    )
    // The room ends half a metre inside the wall in the kit. Carry its roof and back out to it.
    k.box(0.22, high + 0.04, -(top + end + 0.12) / 2, 0.68, 0.158, end - top + 0.12, '#5d5f61')
    k.box(-0.13, high + 0.02, -(top + end) / 2, 0.035, 0.2, end - top + 0.1, white)
    k.at(0.25, 0, -end, Math.PI, () =>
      k.box(0, (slope(end) + high) / 2, 0.01, 0.54, high - slope(end), 0.02, hung.tint)
    )
    if (!light) return
    const [v, y] = light
    k.at(...side(v, 0, 0.018), -Math.PI / 2, () => {
      k.box(0, y, 0.02, 0.52, 0.86, 0.05, '#f0efea')
      k.box(0, y, 0.036, 0.4, 0.74, 0.04, 'glass:#354153')
    })
  })
}

/** Panels on the front or the back slope: the middle of the first and the last, share of the slope, and size. */
export function panels(
  k: Kit,
  id: string,
  slope: 1 | -1,
  rows: [from: number, to: number, f: number][],
  [w, long]: Vec2
) {
  atHome(k, id, ({ main, depth }) => {
    const [front] = main.planes.filter((p) => p[1] > 0.05),
      [rear] = main.planes.filter((p) => p[1] < -0.05)
    const top = (rear[2] - front[2]) / (front[1] - rear[1]),
      plane = slope > 0 ? front : rear,
      lean = Math.atan(plane[1]) - (Math.PI / 2) * slope
    for (const [from, to, f] of rows) {
      const v = slope > 0 ? f * top : depth - f * (depth - top),
        n = Math.round(Math.abs(to - from) / (w + 0.02))
      for (let i = 0; i <= n; i++) {
        const u = from + ((to - from) * i) / Math.max(1, n)
        k.at(u, plane[0] * u + plane[1] * v + plane[2], -v, 0, () =>
          k.box(0, 0.08, 0, w, long, 0.04, 'enamel:#1a1e26', lean)
        )
      }
    }
  })
}

type Stroke = (at: (t: number) => Vec2, n: number) => void
/** A 20 in an oval, stretched along the road for a driver who looks along local -Z. */
export function roadTwenty(k: Kit, [x, z]: Vec2, yaw: number) {
  const paint = 'marking:#dcdacf',
    [a, b] = [0.94, 2.15]
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      const band =
        (half: number): Stroke =>
        (at, n) => {
          const sides = Array.from({ length: n + 1 }, (_, i) => {
            const [p, q] = at(i / n),
              [r, s] = at(Math.min(1, i / n + 0.01)),
              [l, m] = at(Math.max(0, i / n - 0.01))
            const d = Math.hypot(r - l, s - m),
              [u, v] = [(-(s - m) / d) * half, ((r - l) / d) * half]
            return [-1, 1].map((e): P3 => [(p + e * u) * a, -0.003, -(q + e * v) * b])
          })
          for (let i = 1; i <= n; i++) {
            const [[p, q], [r, s]] = [sides[i - 1], sides[i]]
            k.tri(p, r, s, paint)
            k.tri(p, s, q, paint)
          }
        }
      const oval =
        (u: number, rx: number, ry: number) =>
        (t: number): Vec2 => [u + rx * Math.cos(2 * Math.PI * t), ry * Math.sin(2 * Math.PI * t)]
      band(0.07)(oval(0, 0.93, 0.93), 40)
      band(0.06)(oval(0.31, 0.2, 0.42), 20)
      // The 2: a bow, then the stroke down to its foot.
      const bow = (t: number): Vec2 => [-0.31 - 0.21 * Math.cos(3.7 * t), 0.23 + 0.21 * Math.sin(3.7 * t)]
      const [p, q] = bow(1)
      band(0.06)(bow, 12)
      band(0.06)((t) => [p + (-0.51 - p) * t, q + (-0.42 - q) * t], 3)
      band(0.055)((t) => [-0.55 + 0.47 * t, -0.42], 2)
    })
  )
}

/** Street name in black on white, on the face of a fence. */
export function fenceName(k: Kit, at: Vec2, yaw: number, y: number, text: string, wide: number) {
  stand(k, at, yaw, () => {
    k.box(0, y, 0, wide + 0.04, 0.2, 0.02, '#1f2224')
    k.sign(0, y, 0.012, wide, 0.17, text, '#eceae2', '#1c1d1f', 0, {
      border: false,
      height: 0.68,
      weight: 700,
      font: 'Georgia,serif',
      pixelsPerMetre: 260,
    })
  })
}
