import type { Vec2 } from '../../geo'
import { sheet } from '../regional/placeParts'
import { coping, deck, fronted, lattice, ledge, wall } from '../regional/regentShopParts'
import { opening, panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Downing College dates the start of Quinlan Terry’s Butterfield Building to
// October 1987. Caruso St John describes its 2021 replacement scheme as unbuilt.
// Outline: OpenStreetMap. Eaves, parapet and ridge: Environment Agency 1 m lidar.
// The pale stone, pilasters and window sizes are estimates. The access survey
// gives the clear door width and two unsheltered steps opposite the library.
// https://www.accessable.co.uk/downing-college/access-guides/the-butterfield-cafe-bar-inc-jcr
// https://carusostjohn.com/projects/downing-college-student-centre/
const stone = 'portland:#efe5d1',
  dressed = 'portland:#e2d6b8',
  joinery = '#eeebe0'
const model: BuildingDetail = {
  id: 'r7952616',
  name: 'Butterfield Café and Bar',
  view: [459.4, 266.6, 455, 260.5, 2.4],
  wall: stone,
  eaves: 4.5,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    fronted(k, site, 0, (r, foot) => {
      const w = r[1][0],
        pitch = (w - 0.5) / 5
      r.forEach((p, i) => {
        const q = r[(i + 1) % 4],
          long = i % 2 === 0,
          run = Math.hypot(q[0] - p[0], q[1] - p[1])
        const centres = long ? [0, 1, 2, 3, 4].map((j) => 0.25 + (j + 0.5) * pitch) : [run / 2]
        const holes = centres.map((x, j) =>
          i === 0 && j === 2 ? opening(x, 1.9, foot, 2.95, 0.41) : opening(x, 1.4, 0.7, 2.95, 0.16)
        )
        wall(k, p, q, [foot, 4.5], stone, {
          holes,
          lining: '#c9bd9c',
          trim: () => {
            for (const o of holes) {
              const door = o.sill < 0
              for (const s of [-1, 1])
                k.box(
                  o.x + s * (o.w / 2 + 0.1),
                  (o.head + o.sill) / 2,
                  0.03,
                  0.2,
                  o.head - o.sill,
                  0.1,
                  dressed
                )
              k.box(o.x, o.head + 0.13, 0.04, o.w + 0.5, 0.26, 0.13, dressed)
              if (!door) {
                lattice(k, o, 3, 4, joinery)
                ledge(k, o.x, o.sill, o.w + 0.2, dressed)
                continue
              }
              // Two 30 cm treads from the face of the doors. The lower
              // nosing ends 25 cm beyond the wall, inside the walker radius.
              const rise = 0.15,
                tread = 0.3,
                leaf = 1.28 / 2,
                jamb = o.w / 2 - leaf,
                face = 0.06 - o.depth,
                head = 2.4,
                h = head - 2 * rise
              for (const i of [0, 1]) {
                const top = (2 - i) * rise
                k.box(o.x, (foot + top) / 2, face + (i + 0.5) * tread, o.w, top - foot, tread, dressed)
              }
              lattice(k, { ...o, sill: head }, 4, 1, joinery)
              for (const s of [-1, 1]) {
                const x = o.x + (s * leaf) / 2,
                  y = head - h / 2
                k.box(o.x + s * (leaf + jamb / 2), y, face - 0.03, jamb, h, 0.06, dressed)
                k.box(x, y, face - 0.03, leaf, h, 0.06, '#3d4a45')
                panel(k, x, 1.55, face + 0.01, leaf - 0.2, 1.2, 'glass:#4b565c')
                k.box(o.x + s * 0.065, 1.34, face + 0.025, 0.025, 0.28, 0.05, 'metal:#b69c6b')
              }
            }
            // The plinth stops at the door case
            const door = holes.find((o) => o.sill < 0),
              ends = door ? [door.x - door.w / 2 - 0.2, door.x + door.w / 2 + 0.2] : []
            for (const [a, b] of door
              ? [
                  [-0.05, ends[0]],
                  [ends[1], run + 0.05],
                ]
              : [[-0.05, run + 0.05]])
              k.box((a + b) / 2, (foot + 0.33) / 2, 0.04, b - a, 0.33 - foot, 0.12, dressed)
            k.box(run / 2, 3.72, 0.08, run + 0.16, 0.16, 0.2, dressed)
            if (!long) return
            for (let j = 0; j <= 5; j++) {
              const x = 0.25 + j * pitch
              k.box(x, 1.95, 0.04, 0.42, 3.4, 0.12, dressed)
              k.box(x, 3.52, 0.07, 0.54, 0.2, 0.18, dressed)
            }
          },
        })
        coping(k, p, q, 4.5, dressed, 0.4)
      })
      deck(k, r, 4.15)
      // Low slate roof, hipped behind the parapet
      const [l, e, n, f] = [0.5, w - 0.5, -0.5, -6.45],
        mid = (n + f) / 2,
        ridge: Vec2 = [l + 3, e - 3]
      const slopes: [Vec2, Vec2, Vec2[]][] = [
        [
          [l, n],
          [e, n],
          [
            [ridge[1], mid],
            [ridge[0], mid],
          ],
        ],
        [[e, n], [e, f], [[ridge[1], mid]]],
        [
          [e, f],
          [l, f],
          [
            [ridge[0], mid],
            [ridge[1], mid],
          ],
        ],
        [[l, f], [l, n], [[ridge[0], mid]]],
      ]
      for (const [p, q, crest] of slopes)
        sheet(
          k,
          [
            [p[0], 4.2, p[1]],
            [q[0], 4.2, q[1]],
            ...crest.map(([x, z]): [number, number, number] => [x, 5.7, z]),
          ],
          'slate:#8a9098'
        )
    })
    return true
  },
}
export default model
