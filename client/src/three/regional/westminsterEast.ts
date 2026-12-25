import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { chimney, flat, inCollege, light, pipe, pitched, wall, type Window } from './westminsterParts'

// The east wing of Westminster College. Three storeys of stone windows in red
// brick, coped gables and four banded stacks. The outline draws its side to
// Pound Hill straight, but the laser survey shows two recesses 3.3 m deep.
// The south end and the middle gable follow photographs of April 2008, the
// other windows repeat their rhythm and are an estimate.
// https://www.geograph.org.uk/photo/784838
// https://www.geograph.org.uk/photo/783938
const eave = 8.6,
  ridge = 12.1
/** One column of two-light windows on the three floors. */
const column = (x: number, lights = 2): Window[] => [
  light(x, 1.15, 2.6, lights, { bars: [] }),
  light(x, 4.15, 5.55, lights, { bars: [] }),
  light(x, 7, 8.25, lights, { bars: [] }),
]
const columns = (...x: number[]) => x.flatMap((u) => column(u))
const stair = (x: number): Window[] => [
  light(x, 2.4, 3.3, 1, { wide: 0.46, bars: [] }),
  light(x, 5.6, 6.6, 1, { wide: 0.46, bars: [] }),
]
const attic = (x: number, sill = 9.75) => light(x, sill, sill + 0.85, 2, { wide: 0.42, bars: [] })

export function westminsterEast(k: Kit, site: Feature) {
  const face = (a: Vec2, b: Vec2, top: number, o?: Parameters<typeof wall>[5]) => wall(k, site, a, b, top, o)
  // Side towards the forecourt.
  face([35.4, 0], [35.4, 11.9], eave, {
    finish: 'eaves',
    windows: [...columns(4.2, 7.4), ...stair(1.7), ...column(10.4)],
    paint: (_, base) => pipe(k, 5.8, base, 8.1),
  })
  face([35.4, 11.9], [33.8, 11.9], 8.9)
  face([33.8, 11.9], [33.8, 17.4], 8.9, {
    windows: column(2.75),
    gables: [{ x: 2.75, half: 2.74, shoulder: 8.95, shelf: 0.3, apex: 12.15 }],
  })
  // South end above the street wall.
  face([33.8, 17.4], [47.7, 17.1], 8.9, {
    finish: 'eaves',
    windows: columns(1.6, 4.6, 7, 12),
    gables: [{ x: 5.8, half: 3.05, shoulder: 8.95, shelf: 0.32, apex: 12.35, attic: attic(5.8) }],
    paint: (_, base) => pipe(k, 9.5, base, 8.3),
  })
  face([47.7, 17.1], [47.6, 12], 8.9, {
    windows: column(2.55),
    gables: [{ x: 2.55, half: 2.54, shoulder: 8.95, shelf: 0.3, apex: 12.15 }],
  })
  face([47.6, 12], [43.3, 12], 8.9, { finish: 'eaves', windows: stair(2.1) })
  face([43.3, 12], [43.3, 8.6], eave, { finish: 'none', windows: column(1.7) })
  // Side towards Pound Hill: two flat-topped parts, a gable between them.
  face([43.3, 8.6], [47.3, 8.5], 9.5, { windows: stair(2) })
  face([47.3, 8.5], [47.2, 1.8], 9.5, { windows: columns(1.8, 4.9), strings: [6.6] })
  face([47.2, 1.8], [44, 1.8], 9.5)
  face([44, 1.8], [44, -2.4], eave, { finish: 'eaves', windows: column(2.1) })
  face([44, -2.4], [47.15, -2.4], 8.9)
  face([47.15, -2.4], [47.1, -9], 8.9, {
    windows: [
      light(1.9, 7, 8.25, 2, { bars: [] }),
      light(4.7, 7, 8.25, 2, { bars: [] }),
      light(1.9, 4.15, 5.55, 2, { bars: [] }),
      light(4.7, 4.15, 5.55, 2, { bars: [] }),
      light(3.3, 1.15, 2.6, 3, { bars: [] }),
    ],
    gables: [{ x: 3.3, half: 3.29, shoulder: 8.95, shelf: 0.32, apex: 12, attic: attic(3.3, 9.6) }],
  })
  face([47.1, -9], [44, -9], 8.9)
  face([44, -9], [44, -12.4], eave, { finish: 'eaves', windows: column(1.7) })
  face([44, -12.4], [47.05, -12.4], 9.5)
  face([47.05, -12.4], [47, -18.5], 9.5, { windows: columns(1.6, 4.5), strings: [6.6] })
  face([47, -18.5], [44.7, -18.5], 9.5)
  face([44.7, -18.5], [44.7, -21.5], eave, { finish: 'eaves', windows: stair(1.5) })
  face([44.7, -21.5], [47.6, -21.6], 7.9, { finish: 'eaves' })
  face([47.6, -21.6], [47.7, -27.9], 7.9, {
    windows: [light(3.1, 1.6, 3, 3, { bars: [] }), light(3.1, 4.6, 6, 3, { bars: [] })],
    gables: [{ x: 3.15, half: 3.14, shoulder: 7.95, shelf: 0.3, apex: 10.9, attic: attic(3.15, 8.3) }],
  })
  // North end, near the gate on Pound Hill.
  face([47.7, -27.9], [33.9, -27.8], 7.9, {
    finish: 'eaves',
    windows: columns(5, 7.8, 10.6).map((w) => ({
      ...w,
      sill: w.sill - 0.1,
      head: Math.min(w.head - 0.1, 7.7),
    })),
    gables: [{ x: 7.8, half: 4.3, shoulder: 8.6, shelf: 0.32, apex: 12.4, attic: attic(7.8, 9.5) }],
  })
  face([33.9, -27.8], [33.7, -21.5], 7.5, { finish: 'eaves', windows: columns(3.1).slice(0, 2) })
  face([33.7, -21.5], [35.5, -21.4], 7.5, { finish: 'eaves' })
  face([35.5, -21.4], [35.4, -10.7], eave, { finish: 'eaves', windows: columns(2.2, 5.4, 8.6) })

  inCollege(k, site, () => {
    const at = 39.8
    pitched(k, 'v', at, [4.75, 4.5], [8.35, 8.5], ridge, -27.7, 14.6, 14.6)
    // The slope runs lower over the shallow break at the north end.
    pitched(k, 'v', at, [6.2, 0], [7.3, 0], ridge + 0.02, -27.75, -21.4)
    pitched(k, 'u', 14.6, [2.95, 3.05], [8.85, 8.8], 12.05, 34.1, 47.4)
    pitched(k, 'v', 39.6, 2.9, 9.05, 12.1, 17.1, 14.5, 17.1)
    pitched(k, 'u', -5.7, 3.1, 8.95, 11.8, 46.85, 39.9, 43.6)
    pitched(k, 'u', -24.7, 3.15, 7.85, 10.7, 47.4, 41.4, 44.6)
    flat(k, 43.2, 47.2, 1.8, 8.55, 9.1)
    flat(k, 43.2, 47.1, -18.5, -12.4, 9.1)
    for (const [u, v] of [
      [37.1, 14.6],
      [43.4, 14.6],
    ])
      chimney(k, u, v, 1.65, 1.05, 10.6, 15.2, 'banded')
    for (const v of [-1.4, -9.2, -18.6]) chimney(k, at, v, 1.05, 1.75, 11, 14.6, 'banded')
  })
}
