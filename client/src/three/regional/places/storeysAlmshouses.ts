import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { coat, sheet } from '../homeFinish'
import { glazed, houseDoor, pitched, sheet as panel, threshold, walls, type P3 } from '../placeParts'
import { cover, strip } from '../wallFrame'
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
    // Keep the plinth behind the paired doors where the ground falls.
    k.box(0, (base + 0.46) / 2, i === edge ? -0.12 : -0.05, w + 0.13, 0.46 - base, 0.219, brick)
    for (const y of [0.478, floor, eaves - 0.38, eaves + 0.09]) {
      if (i === edge && y < 1) {
        const bay = w / pairs
        const run = bay / 2 - pier
        for (let j = 0; j < pairs; j++)
          for (const side of [-1, 1]) {
            const centre = (j + 0.5) * bay - w / 2
            k.box(centre + side * (pier + run / 2), y, 0.034, run + 0.06, 0.127, 0.224, stone)
          }
        continue
      }
      k.box(0, y, 0.034, w + 0.22, 0.127, 0.224, stone)
    }
    k.box(0, eaves - 0.123, -0.12, w + 0.04, 0.328, 0.269, brick)
    if (end) {
      for (const x of [-w * 0.24, w * 0.24]) mullions(k, x, floor + 0.72, 2, 1.34)
      mullions(k, 0, Math.max(0.91, threshold(k, site, f, 0) + 0.69), 3, 1.54)
      return
    }
    const span = w / pairs
    if (i !== edge) {
      // Looking in from Mount Pleasant Walk. Fewer mouldings to the rear.
      for (let n = 0; n < pairs * 2; n++) {
        const x = span * ((n + 0.5) / 2 - pairs / 2)
        const low = Math.max(0.91, threshold(k, site, f, x) + 0.66)
        for (const y of [low, floor + 0.72]) {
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
        mullions(k, u, Math.max(0.876, foot + 0.68), 3, 1.67)
        mullions(k, u, floor + 0.67, 3, 1.46)
      }
    }
  })
}

// Storey's House follows Mount Pleasant Walk up to Shelly Row. The
// surveyed ground varies from -0.99 to +2.73 m about the building's
// median, more than one floor. Step the ranges at the changes of width
// on OSM w192259387, keeping two full floors above each local plinth.
// 2012 appraisal p.18 for the red brick and scale relative to the park.
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=19
// Estimated floor breaks, roof hips, glazing and entrances. Local eaves
// and ridges use the EA 1 m range of 5.5 / 8.1 m above ground.
const red = coat('brick:#a56450').tint
const darkRed = 'brick:#995b4b'
const frame = '#ece6db'
const tile = coat('plain:#685551')
const storeysBays: Record<number, string> = {
  1: 'w',
  3: 'n',
  4: 'n',
  5: 'n',
  6: 'n',
  7: 'n',
  10: 'w',
  11: 'WwWDWwW',
  12: 'wWw',
  13: 'wwnww',
  14: 'WwwWw',
  15: 'w',
  16: 'wWWwW',
  17: 'w',
  18: 'wnnw',
  19: 'w',
  20: 'WwwWw',
  21: 'wnw',
  22: 'wWwnw',
  24: 'WDsW',
  26: 'WwWwW',
  27: 'n',
  28: 'wwDWWDww',
  29: 'wWs',
  30: 'wn',
  31: 'w',
}

function storeysHouse(k: Kit, site: Feature) {
  const p = site.points
  const [x, z] = p[28],
    [X, Z] = p[29],
    d = Math.hypot(X - x, Z - z)
  // U from the left end of the central frontage. V into the building.
  const apex = (u: number, v: number, h: number): P3 => [
    x + ((X - x) * u + (Z - z) * v) / d,
    h,
    z + ((Z - z) * u - (X - x) * v) / d,
  ]
  const levels: number[] = []
  const flashing = new Map<number, number>()
  // Each run starts at one end of the ridge. The second group of
  // corners falls to the other end. A single point caps the drum.
  function hip(floor: number, first: number[], a: P3, last: number[] = [], b: P3 = a) {
    const loop = [...first, ...last],
      eave = floor + 5.5
    const cap = (j: number) => (j < first.length ? a : b)
    const bottom = (i: number): P3 => [p[i][0], eave, p[i][1]]
    loop.forEach((i, j) => {
      const next = (j + 1) % loop.length,
        r = loop[next]
      const u = cap(j),
        v = cap(next)
      const left = bottom(i),
        right = bottom(r)
      cover(k, u === v ? [left, right, u] : [left, right, v, u], tile)
      if (r === (i + 1) % p.length) levels[i] = floor
      else {
        // Cover the vertical step between neighbouring hipped roofs.
        const joint = Math.min(i, r) * p.length + Math.max(i, r)
        const other = flashing.get(joint)
        if (other === undefined) flashing.set(joint, eave)
        else {
          const h = (other + eave) / 2
          strip(k, [left[0], h, left[2]], [right[0], h, right[2]], Math.abs(other - eave) + 0.06, 0.16, red)
        }
      }
    })
    if (a !== b) strip(k, a, b, 0.116, 0.165, darkRed)
  }
  hip(2.62, [23, 19, 20], apex(-38.69, -0.03, 10.72), [21, 22], apex(-46.06, -0.47, 10.72))
  hip(2.14, [24, 25, 26, 18], apex(-23.71, -3.26, 9.88), [19, 23], apex(-28.51, -3.26, 9.88))
  hip(1.54, [27, 28, 16], apex(-5.77, 0.79, 9.57), [17, 18, 26], apex(-13.24, 0.39, 9.57))
  hip(0.68, [15, 16, 28], apex(5.72, 5.82, 8.78), [29, 14], apex(16.74, 6.04, 8.78))
  hip(-0.36, [14, 11], apex(24.29, 15.49, 7.74), [12, 13], apex(23.74, 25.3, 7.74))
  hip(-0.18, [14, 29, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], apex(27.37, 3.4, 8.13))
  hip(0, [29, 30, 31, 0], apex(27.3, -6.7, 7.24))

  walls(k, site, 5.5, (f, base, i) => {
    const floor = levels[i],
      eave = floor + 5.5,
      w = f.w
    k.box(0, (base + eave) / 2, -0.125, w + 0.025, eave - base, 0.25, red)
    k.box(0, eave - 0.059, 0.015, w + 0.11, 0.147, 0.24, lead)
    k.box(0, floor + 2.72, 0.011, w + 0.032, 0.13, 0.077, darkRed)
    const bays = storeysBays[i] ?? ''
    for (let j = 0; j < bays.length; j++) {
      const kind = bays[j],
        u = w * ((j + 0.5) / bays.length - 0.5)
      const lights = kind === 'W' ? 3 : kind === 'n' || kind === 's' ? 1 : 2
      const wide = lights === 3 ? 1.83 : lights === 1 ? 0.745 : 1.26
      const opening = (y: number, h: number) => {
        glazed(k, u, y, wide, h, { frame, lights, transom: 0.73, sill: stone })
        if (w > 4) k.box(u, y + h + 0.082, 0.016, wide + 0.16, 0.143, 0.047, darkRed)
      }
      if (kind === 'D') {
        const sill = threshold(k, site, f, u) + 0.06
        houseDoor(k, u, sill, '#374e42', frame)
        k.box(u, sill + 2.26, 0.31, 1.55, 0.13, 0.79, lead)
        for (const side of [-1, 1]) k.box(u + side * 0.587, sill + 2.12, 0.26, 0.063, 0.097, 0.56, frame)
      } else {
        k.box(u, floor + 0.39, 0.006, w / bays.length, 0.128, 0.076, darkRed)
        opening(floor + (kind === 's' ? 1.49 : 0.962), kind === 's' ? 0.73 : 1.27)
      }
      opening(floor + 3.66, 1.28)
    }
  })
}

export default {
  homes: { w147985064: range, w147985066: range, w192259387: storeysHouse },
} satisfies Place
