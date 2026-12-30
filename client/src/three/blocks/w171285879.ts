import type { Vec2 } from '../../geo'
import {
  blade,
  board,
  felt,
  flat,
  paintedBrick,
  pipe,
  raise,
  sash,
  shopHole,
  slate,
  wallOn,
} from '../regional/eastRoadParts'
import { axes } from '../regional/quaysidePlan'
import { box, crest, doors, eachWall, iron, slopes, walling, type Light } from '../regional/tramYardParts'
import { kfc } from './eastRoadDining'
import type { BuildingDetail } from './types'

// 174 East Road. A tall rendered front between end pilasters below a dark
// moulded cornice, with narrow windows, a black shopfront and a box sign, and a
// flank of white painted brick beside a gap. John Sutton, 28 May 2024, and
// N Chadwick, 19 April 2015:
// https://www.geograph.org.uk/photo/7783932
// https://www.geograph.org.uk/photo/4813193
// Both look along the street, so the spacing of the windows and the parts of the
// shopfront are estimates, as are the ranges behind. Their heights follow the
// Environment Agency survey of 2019. The portrait on the sign is left out.
const cream = '#d8cfbe',
  coat = 'render:#d3cab9',
  pale = '#e2dfd8',
  black = 'enamel:#1f2123',
  cornice = 'enamel:#2a2826',
  slats = 'matte:#47484a',
  // Width of the building at the street, depth of the front block, end of the gap.
  wide = 7.3,
  block = 4.9,
  gap = 10.5,
  cap = 7.35

const model: BuildingDetail = {
  id: 'w171285879',
  name: '174 East Road',
  view: [1118.6, -105.4, 1105.6, -110.2, 3.9],
  wall: 'plaster:#ddd4c3',
  roof: 'matte:#5b5d5f',
  eaves: 6,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const f = axes(p[0], p[1]),
      q = p.map(f.local),
      // Side lines of the outline at a depth.
      left = (d: number) => (q[4][0] * d) / q[4][1],
      right = (d: number) => q[1][0] + ((q[2][0] - q[1][0]) * d) / q[2][1]
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 0) {
        const top = g + 2.75
        const slit = (x: number): Light => ({
          x,
          sill: g + 4.35,
          w: 0.62,
          h: 1.95,
          deep: 0.2,
          rails: [0.5],
          paint: '#4a4d4f',
          ledge: 'stone:#cfc8b8',
        })
        walling(k, box(0, base, wide, cap), coat, [
          slit(1.75),
          slit(3.65),
          slit(5.55),
          shopHole({
            glass: 'plateGlass:#b6cccb',
            l: 0.6,
            foot: g + 0.03,
            top,
            paint: black,
            deep: 0.2,
            bays: [
              { w: 2.35, stall: 0.3, transom: 2.25, lights: 2 },
              { w: 1.1, kind: 'door', transom: 2.25 },
              { w: 0.16, kind: 'panel', paint: 'enamel:#b3202c' },
              { w: 2.35, stall: 0.3, transom: 2.25, lights: 2 },
            ],
          }),
        ])
        k.at(3.58, g + 0.075, -0.23, 0, () => kfc(k))
        // Render is white below the first floor.
        for (const [l, r] of [
          [0, 0.58],
          [wide - 0.72, wide],
        ]) {
          board(k, l, r, g + 0.48, g + 3.7, 0.12, pale)
          board(k, l, r, g + 3.7, 6.9, 0.12, cream)
          board(k, l - 0.01, r + 0.01, g - 0.12, g + 0.48, 0.15, black)
          for (const [y, h, out] of [
            [6.86, 0.14, 0.2],
            [6.98, 0.1, 0.28],
          ])
            k.box((l + r) / 2, y, out / 2, r - l + 0.08, h, out, cornice)
        }
        // Slatted fascia with a light box.
        board(k, 0.6, wide - 0.74, g + 2.76, g + 3.66, 0.1, 'matte:#333436')
        for (let j = 0; j < 5; j++)
          k.box(wide / 2 - 0.07, g + 2.86 + j * 0.175, 0.115, wide - 1.36, 0.15, 0.03, slats)
        board(k, 0.95, 2.45, g + 2.88, g + 3.56, 0.17, '#e9e7e1')
        for (const x of [1.05, 2.35]) board(k, x - 0.08, x + 0.08, g + 2.9, g + 3.54, 0.18, 'enamel:#c4202f')
        k.sign(1.7, g + 3.21, 0.184, 0.95, 0.46, 'KFC', 'transparent', '#1d1e20', 0, {
          border: false,
          font: 'Arial,sans-serif',
          weight: 900,
          height: 0.95,
          pixelsPerMetre: 420,
        })
        // Moulded cornice, swept out in three steps.
        for (const [y, h, out] of [
          [7.06, 0.08, 0.1],
          [7.14, 0.09, 0.2],
          [7.23, 0.1, 0.3],
          [7.33, 0.1, 0.38],
        ])
          k.box(wide / 2, y, out / 2 - 0.02, wide + 0.1, h, out + 0.04, cornice)
        k.box(wide / 2, cap + 0.06, -0.05, wide + 0.12, 0.05, 0.8, 'metal:#4b4d4f')
        // Box sign over the pavement: white between red sides, wider at the top.
        const [x, y, z] = [6.35, g + 5.05, 0.85]
        blade(k, x, y, [1.12, 1.05], z - 0.56, '#efede8', [
          { text: 'KFC', y: -0.33, h: 0.36, ink: '#1c1d1f', w: 0.82, weight: 900 },
        ])
        for (const s of [-1, 1])
          for (const t of [-1, 1])
            k.box(x + s * 0.056, y + 0.17, z + t * 0.4, 0.014, 0.66, 0.24, 'enamel:#c4202f')
        // A black door closes the gap towards the next shop.
        k.at(0, 0, -0.35, 0, () => {
          walling(k, box(wide - 0.02, base, w, 2.45), paintedBrick, [
            {
              x: (wide + w) / 2,
              sill: g + 0.03,
              w: 0.92,
              h: 2.05,
              fill: (kit, o) => doors(kit, o, { paint: black, glass: 0.85 }),
            },
          ])
          k.box((wide + w) / 2, 2.48, -0.05, w - wide, 0.07, 0.3, 'metal:#6d747a')
        })
      } else if (i === 4) {
        // South-west side. The street is on the right.
        const at = (d: number) => w - d
        walling(
          k,
          [
            [0, base],
            [w, base],
            [w, cap],
            [at(block), cap],
            [at(block), 5.65],
            [at(8.8), 6.55],
            [at(11), 5.7],
            [at(14.6), 6.95],
            [at(17.2), 5.6],
            [at(17.2), 3.1],
            [0, 3.1],
          ],
          'gault:#a69474'
        )
      } else if (i !== 1)
        walling(
          k,
          box(0, base, w, 3.1),
          'gault:#a69474',
          w > 5 ? [sash(3, g + 1.1, 1.1, 1.2, { paint: '#5c6062' })] : []
        )
    })
    // Flank beside the gap.
    const flank = [wide, wide - 0.05]
    wallOn(k, f, [flank[0], 0], [flank[1], gap], (w) => {
      const line: Vec2[] = [
        [0, -0.12],
        [w, -0.12],
        [w, 5.9],
        [8.8, 6.55],
        [block, 5.65],
        [block, cap],
        [0, cap],
      ]
      walling(k, line, paintedBrick)
      pipe(k, 0.35, 0, cap - 0.3)
    })
    wallOn(k, f, [wide, gap], [right(gap), gap], (w) => walling(k, box(0, 0, w, 5.9), paintedBrick))
    flat(
      k,
      f,
      [
        [wide, 0.3],
        [right(0.3), 0.3],
        [right(gap), gap],
        [wide, gap],
      ],
      2.42
    )
    // Front block and its parapet.
    flat(
      k,
      f,
      [
        [left(0.1), 0.1],
        [wide, 0.1],
        [wide, block],
        [left(block), block],
      ],
      cap - 0.02,
      felt
    )
    raise(
      k,
      f,
      [
        [wide, block],
        [left(block), block],
      ],
      [5.4, cap],
      paintedBrick
    )
    // Two slate ranges behind, one after the other.
    slopes(
      k,
      f,
      [
        [
          [left(4.9), 4.9, 5.65],
          [wide, 4.9, 5.65],
          [wide, 8.8, 6.6],
          [left(8.8), 8.8, 6.6],
        ],
        [
          [wide, 11, 5.7],
          [left(11), 11, 5.7],
          [left(8.8), 8.8, 6.6],
          [wide, 8.8, 6.6],
        ],
        [
          [left(10.9), 10.9, 5.7],
          [right(10.9), 10.9, 5.7],
          [right(14.6), 14.6, 7],
          [left(14.6), 14.6, 7],
        ],
        [
          [right(17.3), 17.3, 5.5],
          [left(17.3), 17.3, 5.5],
          [left(14.6), 14.6, 7],
          [right(14.6), 14.6, 7],
        ],
      ],
      slate
    )
    crest(k, f, [left(8.8), 8.8, 6.62], [wide, 8.8, 6.62])
    crest(k, f, [left(14.6), 14.6, 7.02], [right(14.6), 14.6, 7.02])
    // Walls below the ends of those roofs, and the low range at the back.
    raise(
      k,
      f,
      [
        [right(17.2), 17.2],
        [left(17.2), 17.2],
      ],
      [3, 5.55],
      'gault:#a69474',
      [[sash(2.2, 3.5, 1, 1.3), sash(5.2, 3.5, 1, 1.3)]]
    )
    wallOn(k, f, [right(gap), gap], [right(17.2), 17.2], (w) =>
      walling(
        k,
        [
          [0, 3],
          [w, 3],
          [w, 5.55],
          [4.1, 6.95],
          [0, 5.8],
        ],
        'gault:#a69474'
      )
    )
    flat(k, f, [[left(17.1), 17.1], [right(17.1), 17.1], q[2], q[3], q[4]], 3.12)
    k.at(
      ...([f.map([wide - 0.2, 0.2])[0], 0, f.map([wide - 0.2, 0.2])[1]] as [number, number, number]),
      0,
      () => k.cyl(0, cap + 0.35, 0, 0.02, 0.02, 0.7, iron, 5)
    )
    return true
  },
}
export default model
