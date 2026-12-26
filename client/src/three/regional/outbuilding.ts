import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'

// A plain box with doors under a flat, gabled or hipped roof, for garages, stores and
// workshops that nobody sees from close by.
export type Outbuilding = {
  eaves: number
  /** Runs along the front. A roof without a ridge is flat. */
  ridge?: number
  /** Plan length of a hip at each end of the ridge, in place of gables. */
  hip?: number
  /** Kit finish of the walls. */
  wall: string
  /** Upright boards on all four walls. */
  boarded?: boolean
  roof: string
  doors: number
  door?: string
  /** Width of each door. */
  wide?: number
  /** Leaves or boards side by side. Without it a door has the level joints of a garage door. */
  leaves?: number
  /** Windows in a row under the eaves of the front. */
  lights?: number
  /** Side with the doors. */
  front?: number
  /** Four corners that replace the mapped outline. */
  plan?: Vec2[]
}

/** Low outbuilding on a mapped plan of four sides. */
export function outbuilding(k: Kit, site: Feature, form: Outbuilding) {
  const { eaves, ridge = eaves, hip = 0, wall, roof, doors, door = '#5d6a5c', front = 0 } = form
  const { wide = doors > 1 ? 2.2 : 0.9, leaves = 0, lights = 0 } = form
  const ring = form.plan ?? site.points,
    n = ring.length
  const [a, b, c] = [0, 1, 2].map((i): Vec2 => ring[(front + i) % n])
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d = Math.hypot(c[0] - b[0], c[1] - b[1])
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  k.at((a[0] + c[0]) / 2, 0, (a[1] + c[1]) / 2, yaw, () => {
    k.box(0, eaves / 2 - 0.2, 0, w, eaves + 0.4, d, wall)
    if (form.boarded)
      for (const [long, deep, turn] of [
        [w, d, 0],
        [d, w, Math.PI / 2],
      ])
        k.at(0, 0, 0, turn, () => {
          const bays = Math.round(long / 0.3)
          for (let i = 1; i < bays; i++)
            k.box((i / bays - 0.5) * long, eaves / 2, 0, 0.02, eaves - 0.1, deep + 0.02, 'matte:#4f463b')
        })
    if (hip) {
      const [x, z, y, p] = [w / 2 + 0.12, d / 2 + 0.12, eaves + 0.02, w / 2 - hip]
      k.box(0, eaves - 0.05, 0, 2 * x, 0.13, 2 * z, 'matte:#ddd9cd')
      for (const s of [-1, 1]) {
        k.tri([-s * x, y, s * z], [s * x, y, s * z], [s * p, ridge, 0], roof)
        k.tri([-s * x, y, s * z], [s * p, ridge, 0], [-s * p, ridge, 0], roof)
        k.tri([s * x, y, s * z], [s * x, y, -s * z], [s * p, ridge, 0], roof)
      }
    } else if (ridge > eaves) {
      const pitch = Math.atan2(ridge - eaves, d / 2),
        run = Math.hypot(ridge - eaves, d / 2) + 0.2
      for (const s of [-1, 1])
        k.box(0, (eaves + ridge) / 2 + 0.02, (s * d) / 4, w + 0.24, 0.07, run, roof, s * pitch)
      for (const s of [-1, 1]) {
        const x = (s * w) / 2,
          [p, q] = s > 0 ? [d / 2, -d / 2] : [-d / 2, d / 2]
        // The gable stands across X, so its courses need their own measure along Z.
        const uv: [number, number][] = [
          [-s * p, eaves],
          [-s * q, eaves],
          [0, ridge],
        ]
        k.tri([x, eaves, p], [x, eaves, q], [x, ridge, 0], wall, uv)
      }
    } else {
      k.box(0, eaves + 0.06, 0, w + 0.2, 0.14, d + 0.2, roof)
      k.box(0, eaves - 0.06, 0, w + 0.1, 0.12, d + 0.1, 'matte:#ddd9cd')
    }
    // The outline runs either way round, so the doors take the side which `front` names.
    const mid: Vec2 = [(a[0] + b[0]) / 2 - (a[0] + c[0]) / 2, (a[1] + b[1]) / 2 - (a[1] + c[1]) / 2]
    const side = Math.sign(mid[0] * Math.sin(yaw) + mid[1] * Math.cos(yaw)) || 1
    const high = Math.min(2.05, eaves - 0.35)
    for (let i = 0; i < doors; i++) {
      const x = ((i + 0.5) / doors - 0.5) * (w - 0.3)
      k.box(x, high / 2, side * (d / 2 + 0.005), wide + 0.16, high + 0.1, 0.05, 'matte:#d9d6cb')
      k.box(x, high / 2, side * (d / 2 + 0.025), wide, high, 0.05, 'matte:' + door)
      for (let j = 1; j < leaves; j++)
        k.box(
          x + (j / leaves - 0.5) * wide,
          high / 2,
          side * (d / 2 + 0.052),
          0.018,
          high - 0.04,
          0.012,
          'matte:#3f4340'
        )
      for (let j = 1; j < 6 && !leaves; j++)
        k.box(x, (j * high) / 6, side * (d / 2 + 0.052), wide - 0.04, 0.018, 0.012, 'matte:#6d716c')
    }
    for (let i = 0; i < lights; i++) {
      const x = ((i + 0.5) / lights - 0.5) * (w - 0.3),
        y = eaves - 0.95
      k.box(x, y, side * (d / 2 + 0.005), 0.96, 1.16, 0.05, 'matte:#d9d6cb')
      for (const s of [-1, 1]) k.box(x + s * 0.22, y, side * (d / 2 + 0.025), 0.38, 1, 0.03, 'glass:#53636a')
      k.box(x, y - 0.62, side * (d / 2 + 0.04), 1.1, 0.07, 0.12, 'stone:#aaa395')
    }
  })
}
