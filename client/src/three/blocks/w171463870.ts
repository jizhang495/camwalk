import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { both, brickWall, gault, hipped, light, pipe, slates } from '../regional/emmanuelRoadSouth'
import { pots, shaft } from '../regional/jesusLaneHouses'
import { along } from '../regional/placeParts'
import { returns } from '../regional/unitarianParts'
import { yard, yardWall } from '../regional/unitarianPlan'
import { mix, opening, elevation } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 4 Emmanuel Road, early to mid 19th century. One sash to each floor on the
// street, under a low hipped roof with a deep black gutter.
// 17 February 2009: https://www.geograph.org.uk/photo/1257716
// North side, 16 July 2023: https://www.geograph.org.uk/photo/7818044
// Front, 3 March 2023: https://www.geograph.org.uk/photo/7646298
// Both plates on the front carry a charity’s name. They stay blank here.
const eaves = 4.62,
  ridge = 5.85
const black = '#232322',
  old = 'stock:#c2b08c'

function eavesBox(k: Kit, w: number, [l, r]: [number, number]) {
  const course = (low: number, high: number, out: number, tint: string) =>
    k.box(
      ((r - l) * out) / 2,
      (low + high) / 2,
      (out - 0.1) / 2,
      w + (l + r) * out,
      high - low,
      out + 0.1,
      tint
    )
  course(eaves - 0.2, eaves - 0.08, 0.16, black)
  course(eaves - 0.08, eaves - 0.02, 0.24, black)
  course(eaves - 0.02, eaves + 0.07, 0.3, black)
}

const model: BuildingDetail = {
  id: 'w171463870',
  name: '4 Emmanuel Road',
  view: [563, -119, 574.1, -113.3, 3],
  wall: gault,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const ring = site.points
    ring.forEach((a, i) =>
      elevation(k, site, a, ring[(i + 1) % 4], (w, base) => {
        if (i === 2) {
          const x = 0.12
          brickWall(k, w, base, eaves, [
            light(x, 1.02, 0.74, 2.42, { ledge: '#e8e6df' }),
            light(x, 0.98, 3.12, eaves - 0.2, { arch: false, ledge: '#e8e6df' }),
          ])
          k.box(0, (base + 0.14) / 2, 0.02, w + 0.06, 0.14 - base, 0.12, 'stone:#a49a86')
          // Two enamelled plates and a lamp, 2023.
          k.box(-1.75, 2.2, 0.03, 0.82, 0.32, 0.03, 'enamel:#1f5a57')
          k.box(-1.85, 1.5, 0.03, 0.62, 0.48, 0.03, 'enamel:#2f8a6c')
          k.box(-1.75, 2.66, 0.09, 0.3, 0.09, 0.16, '#6f716c')
        } else if (i === 1) {
          // Yard side. The street is on the right.
          const at = (t: number) => w / 2 - t
          brickWall(k, w, base, eaves, [
            light(at(2.7), 1.12, 3.32, 4.18, { columns: 6, rows: 1, arch: false }),
            light(at(6.4), 0.75, 3.32, 4.18, { columns: 3, rows: 1, arch: false }),
            light(at(2.6), 0.92, 1.45, 2.2, { columns: 4, rows: 1 }),
            light(at(6.4), 0.75, 1.45, 2.2, { columns: 3, rows: 1 }),
          ])
          pipe(k, at(1.35), base, eaves - 0.22)
          k.box(at(1.72), 4.1, 0.08, 0.26, 0.24, 0.12, '#e6e5df')
        } else if (i === 3) {
          // Three high slots light the south side. The entrance is at the back.
          const at = (t: number) => t - w / 2
          const slots = [1.75, 4.1, 6.1].map((t) =>
            light(at(t), 0.42, 3.42, eaves - 0.22, { columns: 1, rows: 1, arch: false, ledge: '#dcd9cf' })
          )
          brickWall(k, w, base, eaves, slots, { doors: [opening(at(8.6), 0.95, 0.1, 2.15, 0.14)] })
          k.box(at(8.6), 1.12, -0.11, 0.95, 2.05, 0.05, '#3e4b48')
          for (const s of both) k.box(at(8.6) + s * 0.22, 1.15, -0.078, 0.3, 1.7, 0.02, '#34403d')
        } else brickWall(k, w, base, eaves, [light(-1.4, 0.95, 3, 4.35), light(1.5, 0.95, 0.9, 2.3)])
        eavesBox(k, w, returns(ring, i))
      })
    )
    const front = mix(ring[2], ring[3], 0.5),
      back = mix(ring[1], ring[0], 0.5)
    const along01 = (d: number): Vec2 => mix(front, back, d / 10.4)
    // Carry the slates over the gutter.
    const over = 0.27,
      eave = ring.map(([x, z], i): Vec2 => {
        const [u, v] = [ring[(i + 1) % 4], ring[(i + 3) % 4]]
        const unit = ([a, b]: Vec2): Vec2 => {
          const d = Math.hypot(x - a, z - b)
          return [(x - a) / d, (z - b) / d]
        }
        const [p, q] = [unit(u), unit(v)]
        return [x + over * (p[0] + q[0]), z + over * (p[1] + q[1])]
      })
    hipped(k, [eave[2], eave[3], eave[0], eave[1]], eaves + 0.07, {
      a: along01(3.1),
      b: along01(7.3),
      y: ridge,
    })
    const yaw = Math.atan2(ring[2][1] - ring[3][1], ring[3][0] - ring[2][0])
    for (const [d, wide, tall] of [
      [4.2, 1.25, 6.75],
      [5.35, 0.95, 6.6],
    ]) {
      const [x, z] = along01(d)
      k.at(x, 0, z, yaw, () => {
        shaft(k, 0.1, 0, wide, 0.52, 5.2, tall, gault)
        const row: [number, number][] =
          wide > 1
            ? [
                [-0.25, 0],
                [0.42, 0],
              ]
            : [
                [-0.1, 0],
                [0.32, 0],
              ]
        pots(k, row, tall, '#cdaa7c', 0.46)
      })
    }
    // Old wall round the bin yard. Its doorway has lost its door.
    if (k.scope !== 'building') {
      const { high, thick } = yard
      along(k, yardWall, 1.6, (size, i, last) => {
        k.box(0, high / 2 - 0.15, 0, size + 0.01, high + 0.3, thick, i % 2 ? old : 'stock:#b8a684')
        k.box(0, high + 0.03, 0, size + 0.01, 0.06, thick + 0.07, 'stone:#7d796c')
        k.box(0, high + 0.075, 0, size + 0.01, 0.05, thick - 0.04, 'stone:#86816f')
        if (last) k.box(size / 2 + 0.05, high / 2, 0, 0.09, high, 0.12, '#254238')
      })
      const [a, b] = [ring[2], ring[1]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1])
      const post: Vec2 = [a[0] + ((b[0] - a[0]) / d) * 0.12, a[1] + ((b[1] - a[1]) / d) * 0.12]
      along(k, [post, mix(post, yardWall[3], 0.12)], 1, () =>
        k.box(0, high / 2, 0, 0.09, high, 0.12, '#254238')
      )
    }
    return true
  },
}
export default model
