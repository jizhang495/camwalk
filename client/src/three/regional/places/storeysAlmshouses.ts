import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { sheet } from '../homeFinish'
import { glazed, houseDoor, pitched, sheet as panel, threshold, walls, type P3 } from '../placeParts'
import { strip } from '../wallFrame'
import { pier, ranges, reach, width } from './plans/storeysAlmshouses'

// Both ranges built in 1844. The Historic England description and the
// 2012 Castle and Victoria Road appraisal, appendix 11.1, describe two
// storeys, paired pointed porches and grouped shafts. Use the appendix
// count of six cottages on Mount Pleasant and eight on Shelly Row. The
// headings and the main text disagree about numbers and storey count.
// https://historicengland.org.uk/listing/the-list/list-entry/1126086
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=47
// OSM dated by the 774e0cc2a snapshot. Roof heights from EA 1 m. Porch
// projection, stack spacing, colour, rear layout and openings estimated.
// The doors are private. Keep the grounds and approaches as mapped.
const brick = 'stock:#ffedbe'
const stone = 'stone:#e0d5bb'
const slate = 'slate:#81838a'
const lead = 'metal:#616567'

function porch(k: Kit, base: number) {
  // Two doors behind a single arch. The supporting piers have matching
  // solids in the plan. The threshold follows the sloping frontage.
  const top = base + 2.99
  for (const s of [-1, 1]) {
    houseDoor(k, s * 0.567, base, s > 0 ? '#435348' : '#383d40', stone)
    k.box(s * pier, base + 1.44, reach / 2, width, 2.94, reach, brick)
    k.box(s * pier, base + 2.13, reach / 2, width + 0.084, 0.14, reach + 0.117, stone)
    k.box(s * pier, base + 0.186, reach / 2, width + 0.068, 0.45, reach + 0.083, stone)
    k.box(s * (pier - width / 2), base + 1.067, reach - 0.01, 0.097, 2.13, 0.164, stone)
    const curve = [
      [pier - width / 2, 2.16],
      [1.12, 2.39],
      [0.93, 2.58],
      [0.64, 2.71],
      [0.27, 2.82],
      [0, 2.96],
    ]
    for (let j = 1; j < curve.length; j++) {
      const [a, b] = curve[j - 1],
        [c, d] = curve[j]
      const x = s * a,
        y = base + b,
        u = s * c,
        v = base + d
      if (s > 0)
        panel(
          k,
          [
            [u, v, reach],
            [x, y, reach],
            [x, top, reach],
            [u, top, reach],
          ],
          brick
        )
      else
        panel(
          k,
          [
            [x, y, reach],
            [u, v, reach],
            [u, top, reach],
            [x, top, reach],
          ],
          brick
        )
      strip(k, [x, y, reach], [u, v, reach], 0.123, 0.226, stone)
    }
    strip(k, [s * 1.67, top + 0.042, reach + 0.02], [0, top + 0.46, reach + 0.02], 0.117, 0.23, stone)
    const slope: P3[] = [
      [s * 1.57, top, reach],
      [s * 1.57, top, 0],
      [0, top + 0.42, 0],
      [0, top + 0.42, reach],
    ]
    panel(k, s > 0 ? slope : [slope[1], slope[0], slope[3], slope[2]], slate)
  }
  k.box(0, top + 0.437, reach / 2, 0.085, 0.079, reach, lead)
  panel(
    k,
    [
      [-1.56, top, reach],
      [1.56, top, reach],
      [0, top + 0.42, reach],
    ],
    brick
  )
  k.box(0, top - 0.017, reach / 2, 3.14, 0.127, reach, stone)
}

function chimney(k: Kit, x: number, ridge: number) {
  k.box(x, ridge - 0.09, 0, 1.47, 1.04, 0.71, brick)
  k.box(x, ridge + 0.46, 0, 1.57, 0.166, 0.83, brick)
  for (const off of [-0.48, 0, 0.48]) {
    k.box(x + off, ridge + 1.03, 0, 0.37, 1.07, 0.49, brick, 0, Math.PI / 8)
    k.box(x + off, ridge + 1.56, 0, 0.41, 0.165, 0.52, brick, 0, Math.PI / 8)
  }
}

// Paired iron-framed lights in a pale stone surround. The hood mould
// returns down both sides of the larger windows.
function mullions(k: Kit, x: number, y: number, n: number, h: number) {
  const w = n * 0.57
  glazed(k, x, y, w, h, { frame: stone, lights: n, transom: 0.72, sill: stone })
  k.box(x, y + h + 0.034, 0.068, w + 0.36, 0.114, 0.243, stone)
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 + 0.023), y + h / 2, 0.044, 0.104, h, 0.15, stone)
    k.box(x + side * (w / 2 + 0.125), y + h - 0.096, 0.072, 0.105, 0.179, 0.194, stone)
  }
}

function range(k: Kit, site: Feature) {
  const { pairs, edge, eaves, ridge } = ranges.find((r) => r.id === site.id)!
  const depth = site.id === 'w147985064' ? 10.19 : 10.45
  walls(k, site, eaves, (f, base, i) => {
    const w = f.w,
      floor = eaves * 0.51
    const end = i % 2 !== edge % 2
    k.box(0, (base + eaves) / 2, -0.144, w + 0.04, eaves - base, 0.29, brick)
    k.box(0, (base + 0.46) / 2, -0.05, w + 0.13, 0.46 - base, 0.219, brick)
    for (const y of [0.478, floor, eaves - 0.38, eaves + 0.09]) {
      k.box(0, y, 0.034, w + 0.22, 0.127, 0.224, stone)
    }
    k.box(0, eaves - 0.123, -0.12, w + 0.04, 0.328, 0.269, brick)
    if (end) {
      for (const x of [-w * 0.24, w * 0.24]) mullions(k, x, floor + 0.72, 2, 1.34)
      mullions(k, 0, 0.91, 3, 1.54)
      return
    }
    const span = w / pairs
    if (i !== edge) {
      // Looking in from Mount Pleasant Walk. Fewer mouldings to the rear.
      for (let n = 0; n < pairs * 2; n++) {
        const x = span * ((n + 0.5) / 2 - pairs / 2)
        for (const y of [0.91, floor + 0.72]) {
          sheet(k, x - 0.806, x + 0.806, y, y + 1.37, 0.034, stone)
          for (const side of [-1, 1]) {
            const c = x + side * 0.365
            sheet(k, c - 0.32, c + 0.32, y + 0.079, y + 1.29, 0.046, 'glass:#475059')
          }
          k.box(x, y - 0.044, 0.051, 1.76, 0.089, 0.153, stone)
        }
      }
      return
    }
    k.at(0, 0, -depth / 2, 0, () => {
      pitched(k, {
        w: w / 2,
        d: depth / 2,
        eaves: eaves - 0.18,
        ridge,
        over: 0.02,
        verge: 0.02,
        finish: slate,
        wall: brick,
        trim: stone,
      })
      for (let n = 0; n <= pairs; n++) {
        const x = span * (n - pairs / 2)
        chimney(k, n === 0 ? x + 1 : n === pairs ? x - 1 : x, ridge)
      }
    })
    for (let n = 0; n < pairs; n++) {
      const x = span * (n + 0.5 - pairs / 2)
      const foot = threshold(k, site, f, x) + 0.047
      k.at(x, 0, 0, 0, () => porch(k, foot))
      mullions(k, x, Math.max(floor + 0.66, foot + 3.68), 2, 1.34)
      for (const s of [-1, 1]) {
        const u = x + s * span * 0.29
        mullions(k, u, 0.876, 3, 1.67)
        mullions(k, u, floor + 0.67, 3, 1.46)
      }
    }
  })
}
export default {
  homes: { w147985064: range, w147985066: range },
} satisfies Place
