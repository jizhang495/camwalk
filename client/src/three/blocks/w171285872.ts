import type { Kit } from '../kit'
import { awning, chimney, fascia, flat, pipe, raise, sash, shopHole, slate } from '../regional/eastRoadParts'
import type { Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import {
  block,
  box,
  crest,
  doors,
  eachWall,
  gault,
  gutter,
  iron,
  red,
  scanOf,
  slopes,
  tile,
  walling,
  type Light,
} from '../regional/tramYardParts'
import { akdeniz, pepes } from './eastRoadDining'
import type { BuildingDetail } from './types'

// 181 to 183 East Road. 183 is the twin of the Tram Shed across the gates: a
// gault front with a red band, red-arched sashes and a parapet on red corbels.
// N Chadwick, 12 March 2016: https://www.geograph.org.uk/photo/4982748
// 182 and 181 are lower, with slate, a black gutter and shops. The red board
// and yellow name of Pepe's are visible at the right in February 2017.
// https://www.geograph.org.uk/photo/5312201
// https://www.geograph.org.uk/photo/4372803
// https://www.geograph.org.uk/photo/7783932
// Roof heights follow the Environment Agency survey of 2019. The third window
// of 183, the yard side, the back and the shops below their signs are estimates.
const twin = 7.1,
  mid = 3.1,
  crown = 7.75,
  cap = 7.6,
  eaves = 5.95,
  low = 5.7,
  ridge = 7.4,
  back = 5.5,
  shed = 3.6,
  brown = 'gault:#a89876',
  grey = 'metal:#8d9499'

/** Red corbel courses and the parapet above them. */
function corbels(k: Kit, l: number, r: number) {
  const x = (l + r) / 2,
    w = r - l
  for (const [y, h, out] of [
    [6.62, 0.09, 0.03],
    [6.86, 0.1, 0.05],
    [6.96, 0.1, 0.1],
    [7.06, 0.1, 0.15],
  ])
    block(k, x, y, out / 2, w + 2 * out, h, out, red)
  k.box(x, 7.14, 0.09, w + 0.36, 0.08, 0.2, grey)
  block(k, x, 7.38, 0.035, w + 0.06, 0.44, 0.09, 'gault:#94896f')
  block(k, x, cap + 0.05, -0.12, w + 0.12, 0.12, 0.42, 'gault:#7d7564')
}

const arched = (x: number, sill: number, w: number, h: number, more: Partial<Light> = {}) =>
  sash(x, sill, w, h, { arch: 0.13, head: red, high: 0.28, ledge: 'stone:#b9b1a0', ...more })

const model: BuildingDetail = {
  id: 'w171285872',
  name: '181 to 183 East Road',
  view: [1090.4, -66.4, 1080.2, -70.8, 4.2],
  wall: scanOf(gault),
  roof: scanOf(tile),
  eaves: low,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const f = axes(p[2], p[3]),
      end = f.w
    eachWall(k, site, p, (w, i, base, ground) => {
      if (i === 2) {
        const g = ground(3)
        walling(k, box(0, base, twin, cap), gault, [
          ...[1.43, 3.5, 5.6].map((x) => arched(x, g + 0.86, 1.14, 2.07)),
          ...[1.43, 3.5, 5.6].map((x) => arched(x, g + 4.2, 1.12, 1.72)),
        ])
        block(k, twin / 2, g + 3.66, 0.012, twin, 0.17, 0.024, red)
        block(k, twin / 2, g + 0.12, 0.02, twin, 0.5, 0.04, 'gault:#a3967a')
        corbels(k, 0, twin)
        k.sign(0.48, g + 2.5, 0.03, 0.44, 0.2, '183', 'transparent', '#26282a', 0, {
          border: false,
          font: 'Arial,sans-serif',
          height: 0.9,
          pixelsPerMetre: 500,
        })
        // 182 and 181, with a shop each.
        const m = ground(10.5),
          n = ground(17.5)
        walling(k, box(twin, base, w, low), brown, [
          ...[9, 12].map((x) => sash(x, m + 3.65, 0.98, 1.5, { head: 'gault:#b3a380', high: 0.24 })),
          ...[15.7, 18.9].map((x) => sash(x, n + 3.65, 0.98, 1.5, { head: 'gault:#b3a380', high: 0.24 })),
          shopHole({
            glass: 'plateGlass:#b6cccb',
            l: twin + 0.5,
            foot: m + 0.03,
            top: m + 2.6,
            paint: 'enamel:#4f1c22',
            bays: [
              { w: 0.98, kind: 'door', transom: 2.1 },
              { w: 0.22, kind: 'panel' },
              { w: 3.9, stall: 0.5, transom: 2.1, lights: 3 },
              { w: 0.95, kind: 'door', transom: 2.1, paint: 'enamel:#d9d7d0' },
            ],
          }),
          shopHole({
            glass: 'plateGlass:#b6cccb',
            l: 14.5,
            foot: n + 0.03,
            top: n + 2.6,
            paint: 'enamel:#24303c',
            bays: [
              { w: 2.3, stall: 0.55, lights: 2 },
              { w: 1.05, kind: 'door', transom: 2.12 },
              { w: 2.4, stall: 0.55, lights: 2 },
            ],
          }),
        ])
        k.at(10.64, m + 0.075, -0.17, 0, () => pepes(k))
        k.at(17.375, n + 0.075, -0.17, 0, () => akdeniz(k))
        fascia(k, [twin + 0.4, 13.75], [m + 2.62, m + 3.2], 'enamel:#5a2027')
        const lettering = { border: false, font: 'Georgia,serif', weight: 700, height: 0.89 }
        k.sign(10.625, m + 2.96, 0.171, 1.24, 0.373, "Pepe's", 'transparent', '#ffcb52', 0, lettering)
        k.sign(10.625, m + 2.734, 0.171, 0.803, 0.095, 'PIRI PIRI', 'transparent', '#ffcb52', 0, lettering)
        fascia(k, [14.35, 20.4], [n + 2.62, n + 3.2], 'enamel:#2a3f5e')
        awning(k, [14.5, 20.25], n + 2.6, 0.75, 0.3, 'matte:#2c3036', 0.16)
        for (const x of [twin + 0.18, 14.05]) pipe(k, x, ground(x), low - 0.1, x < 8 ? '#dedbd2' : iron)
        // Round signs over the pavement. The text on the blue disc is unclear.
        for (const [x, y, paint] of [
          [13.5, m + 3.95, 'enamel:#6e2128'],
          [14.7, n + 4.1, 'enamel:#2f4d8a'],
        ] as const) {
          k.rod(x, y, 0, x, y, 0.35, 0.02, iron, 6)
          k.at(x, y, 0.72, Math.PI / 2, () => {
            k.rod(0, 0, -0.045, 0, 0, 0.045, 0.4, '#d9d6cd', 20)
            k.rod(0, 0, -0.055, 0, 0, 0.055, 0.35, paint, 20)
            if (x < 14)
              for (const side of [-1, 1])
                k.sign(
                  0,
                  0,
                  side * 0.058,
                  0.517,
                  0.173,
                  "Pepe's",
                  'transparent',
                  '#ffcb52',
                  side < 0 ? Math.PI : 0,
                  lettering
                )
          })
        }
        k.at(twin, 0, 0, 0, () => gutter(k, w - twin, low - 0.02, 0.24, iron, 0))
      } else if (i === 1) {
        // Yard side of 183. The street is on the right.
        const g = ground(w - 5)
        const small = (x: number) =>
          sash(x, g + 4.05, 0.85, 1.4, { arch: 0.1, head: red, high: 0.24, ledge: 'stone:#b9b1a0' })
        walling(k, box(0, base, w, eaves), gault, [
          ...[2, 5.4, 8.8, 12.4].map(small),
          ...[2, 5.4, 12.4].map((x) => arched(x, ground(x) + 0.9, 1.1, 1.85)),
          {
            x: 8.8,
            sill: ground(8.8) + 0.05,
            w: 1.05,
            h: 2.5,
            arch: 0.13,
            head: red,
            high: 0.26,
            fill: (kit: Kit, o: Light) => doors(kit, o, { paint: 'matte:#3c4a45' }),
          },
        ])
        block(k, w / 2, g + 3.62, 0.012, w, 0.17, 0.024, red)
        k.at(w - 0.6, 0, 0, 0, () => corbels(k, 0.05, 0.6))
        block(k, w - 0.275, (eaves + cap) / 2, -0.12, 0.55, cap - eaves, 0.24, gault)
        k.at(0, 0, -0.012, 0, () => gutter(k, w - 0.65, eaves - 0.04, 0.22, iron, 0))
        pipe(k, w - 0.75, ground(w - 0.75), eaves - 0.1)
        pipe(k, 7, ground(7), eaves - 0.1)
      } else if (i === 0) {
        // Back of 183, with the single-storey range of 182 on the left.
        const g = ground(w / 2),
          turn = w - twin - 0.86
        walling(
          k,
          [
            [0, base],
            [w, base],
            [w, eaves],
            [w - 0.86 - mid + 0.4, crown - 0.04],
            [turn, eaves],
            [turn, shed],
            [0, shed],
          ],
          gault,
          [
            sash(turn + 1.7, g + 0.9, 1, 1.6, { head: red }),
            sash(turn + 5, g + 4, 0.95, 1.4, { head: red }),
            sash(turn + 2.2, g + 4, 0.95, 1.4, { head: red }),
            {
              x: turn + 5,
              sill: g + 0.05,
              w: 1,
              h: 2.2,
              head: red,
              fill: (kit: Kit, o: Light) => doors(kit, o, { paint: 'matte:#3c4a45' }),
            },
          ]
        )
      } else if (i !== 3) {
        const g = ground(w / 2)
        walling(
          k,
          box(0, base, w, shed),
          brown,
          i === 5
            ? [
                {
                  x: w / 2,
                  sill: g + 0.05,
                  w: 1,
                  h: 2.1,
                  fill: (kit: Kit, o: Light) => doors(kit, o, { paint: 'matte:#4b4f50', glass: 0.85 }),
                },
              ]
            : [w * 0.25, w * 0.5, w * 0.75].map((x) => sash(x, g + 1.3, 1.1, 1.1, { rails: [], cols: 2 }))
        )
        k.box(w / 2, shed + 0.03, -0.08, w + 0.04, 0.1, 0.24, grey)
      }
    })
    // 183: hip behind the parapet, then a ridge to the back.
    const rim = eaves - 0.12,
      hip: Point = [mid, 3, crown],
      last: Point = [mid - 0.4, 16.7, crown]
    slopes(
      k,
      f,
      [
        [[-0.24, 0.3, rim], hip, last, [-1.1, 16.45, rim]],
        [[twin, 0.3, eaves], [twin, 16.8, eaves], last, hip],
        [[-0.24, 0.3, rim], [twin, 0.3, eaves], hip],
      ],
      tile
    )
    crest(k, f, hip, last, 'matte:#7d5342', 0.1)
    // Back and end of the parapet.
    raise(
      k,
      f,
      [
        [twin, 0.33],
        [0, 0.33],
      ],
      [eaves - 0.4, cap],
      gault
    )
    raise(
      k,
      f,
      [
        [twin, -0.03],
        [twin, 0.33],
      ],
      [low - 0.2, cap],
      gault
    )
    // Side of 183 over the lower roofs of 182.
    raise(
      k,
      f,
      [
        [twin - 0.01, 8.2],
        [twin - 0.01, 16.8],
      ],
      [shed - 0.1, eaves],
      gault
    )
    // 182 and 181 share one slate roof, which runs into the roof of 183.
    const into = twin - 3.2,
      far = 8.65
    slopes(
      k,
      f,
      [
        [
          [twin, -0.26, low - 0.09],
          [end, -0.26, low - 0.09],
          [end, 5.2, ridge],
          [into, 5.2, ridge],
        ],
        [
          [end, far, back + 0.35],
          [twin, far, back + 0.35],
          [into, 5.2, ridge],
          [end, 5.2, ridge],
        ],
      ],
      slate
    )
    crest(k, f, [into, 5.2, ridge], [end, 5.2, ridge])
    chimney(k, f, [14, 5.2], [ridge - 0.5, ridge + 1.15], [0.55, 1.15], brown, 3)
    raise(
      k,
      f,
      [
        [end - 0.7, far],
        [twin, far],
      ],
      [shed, back + 0.36],
      brown
    )
    // Flat roofs behind.
    flat(
      k,
      f,
      [
        [twin, far - 0.3],
        [16, far - 0.3],
        [16, 14.5],
        [twin, 14.5],
      ],
      back
    )
    raise(
      k,
      f,
      [
        [16, far],
        [16, 14.5],
        [twin, 14.5],
      ],
      [shed, back + 0.12],
      brown,
      [[sash(2.6, shed + 0.5, 1, 1.1)], [sash(2.4, shed + 0.5, 1, 1.1), sash(6, shed + 0.5, 1, 1.1)]]
    )
    flat(
      k,
      f,
      [
        [twin, far - 0.3],
        [20.2, far - 0.3],
        f.local(p[4]),
        f.local(p[5]),
        f.local(p[6]),
        f.local(p[0]),
        [twin, 16.8],
      ],
      shed
    )
    return true
  },
}
export default model
