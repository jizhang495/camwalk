import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Plan } from '../conduitShell'
import { framed, on, saddle, shell, step, windows } from '../huntingdonShell'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pave, shrub, stack } from '../placeParts'

// The broad house immediately citywards of mapped 215A. 215 is inferred
// from the position and width of the footprint in OSM (16 Dec 2026).
// City Council, Cambridge Suburbs & Approaches: Huntingdon Road, 2009,
// p.19. Clare & Son's 1938 design, including the later extension above
// the western double garage. Brick porch, timber framing and attic light.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-180/HUNTINGDON%20SAS.pdf
// EA regional 2022 composite: 6.4/8.7 m, flight date unknown. Width of
// the extension, openings, colours, roof details and garden are estimates.
function villa(k: Kit, site: Feature) {
  const main: Plan = [0.18, 20.42, -10, 0],
    brick = 'stock:#c89983',
    beam = 'matte:#43332b',
    roof = 'slate:#d09b7d'
  const upper = 'matte:#e8dfcb'
  const style = { frame: '#eae6d7', transom: 0.71 }
  framed(k, [site.points[1], [-0.7977, -0.6031]], () => {
    shell(k, main, 3.26, brick)
    shell(k, main, 6.4, upper, undefined, 3.26)
    saddle(k, main, {
      eaves: 6.4,
      ridge: [-5, 8.7],
      wall: upper,
      finish: roof,
      ends: [
        [6.4, 3.4],
        [6.4, 3.4],
      ],
      course: 0.34,
      trim: beam,
    })
    stack(k, 4.1, -5, 7.25, 9.85, brick, 3)
    stack(k, 13.88, -5, 7.25, 9.62, brick, 2)
    windows(
      k,
      main,
      'front',
      style,
      [2.09, 0.87, 2.57, 1.63, 4],
      [4.84, 0.87, 1.73, 1.63, 3],
      [9.83, 0.87, 1.94, 1.63, 3],
      [12.56, 0.87, 2.13, 1.63, 3]
    )
    for (const x of [2.09, 4.84, 7.19, 9.83, 12.56, 15.89, 18.89]) {
      windows(k, main, 'front', style, [x, 4.03, x === 7.19 ? 1.24 : 1.93, 1.57, 3])
    }
    // Lighter panels below the two windows of the over-garage addition.
    for (const x of [15.89, 18.89]) {
      windows(k, main, 'front', style, [x, 0.87, 2.09, 1.63, 3])
      k.box(x, 0.46, 0.04, 2.33, 0.64, 0.09, 'stock:#d3b298')
    }
    for (const y of [3.29, 3.79, 5.76, 6.08]) k.box(10.3, y, 0.04, 20.29, 0.13, 0.088, beam)
    for (const x of [0.32, 0.76, 3.47, 6.06, 8.36, 11.17, 13.91, 14.5, 17.38, 20.24])
      k.box(x, 4.75, 0.069, 0.145, 3.05, 0.107, beam)
    for (const x of [0.67, 3.58, 11.26, 14.3, 17.53, 20.06])
      k.box(x, 3.53, 0.079, 0.12, 0.55, 0.085, beam, 0, 0, x < 7 ? -0.68 : 0.68)
    for (const side of ['left', 'right'] as const) {
      windows(
        k,
        main,
        side,
        style,
        [-2.71, 1.25, 1.67, 1.23, 2],
        [-7.63, 0.93, 1.98, 1.53, 3],
        [-2.71, 4.26, 1.67, 1.24, 2],
        [-7.63, 4.01, 1.98, 1.55, 3]
      )
    }
    for (const x of [2.18, 5.22, 8.42, 11.71, 15.19, 18.57]) {
      windows(
        k,
        main,
        'back',
        style,
        [x, x === 8.42 ? 0.12 : 0.86, 2.27, x === 8.42 ? 2.45 : 1.71, 3],
        [x, 4, 2.1, 1.57, 3]
      )
    }
    // Brick against the face of the original range, with a little tiled
    // gable. The dormer above sits independently on the long slope.
    const porch: Plan = [6.11, 8.27, -0.2, 0.71]
    shell(k, porch, 2.57, brick, ['front', 'left', 'right'])
    saddle(k, porch, {
      axis: 'z',
      eaves: 2.57,
      ridge: [7.19, 3.47],
      wall: brick,
      finish: roof,
      trim: beam,
      over: 0.11,
    })
    on(k, porch, 'front', 7.19, () => houseDoor(k, 0, step(k, site), '#364535'))
    const attic: Plan = [6.35, 8.03, -3.89, -1.21]
    shell(k, attic, 7.98, upper, ['front', 'left', 'right'], 6.88)
    saddle(k, attic, {
      axis: 'z',
      eaves: 7.98,
      ridge: [7.19, 8.56],
      wall: upper,
      finish: roof,
      trim: beam,
      over: 0.11,
    })
    on(k, attic, 'front', 7.19, () => glazed(k, 0, 7.05, 1.19, 0.79, { lights: 3 }))
  })
}
export default {
  homes: { w161653639: villa },
  *paint(k) {
    pave(
      k,
      [
        [-1567.7, -1984.78],
        [-1579.45, -1993.71],
        [-1566.04, -2008.7],
        [-1563.56, -2006.74],
        [-1573.28, -1993.77],
        [-1564.95, -1987.53],
      ],
      -0.03,
      'aggregate:#bfb19c'
    )
    yield
    shrub(k, -1566.24, -1989.43, 1.33)
    shrub(k, -1567.52, -1990.56, 1.06, '#718344')
    shrub(k, -1575.85, -1998.84, 1.57, '#476a38')
  },
} satisfies Place
