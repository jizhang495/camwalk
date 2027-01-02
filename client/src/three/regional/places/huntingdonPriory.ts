import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { sheet } from '../homeFinish'
import { bayFacets, casement, onFacet } from '../homeFronts'
import { homePlans, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { wallIvy } from '../wallIvy'

// Small details on the three Huntingdon Road terraces. The street studies
// own the paths, party walls, gate openings and all the garden boundaries.
// See the site records for the undated photographs and listing periods.
function front(k: Kit, home: HomePlan, paint: () => void) {
  const { frame, datum } = home
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), paint))
}

// The views of 48 and 44 show a narrow kerb, a buff strip and a
// darker channel. Fill only the space between the raised road edge
// and the separate footway. Leave both side streets and the existing
// parking strip in newHallForecourt clear.
function paving(k: Kit) {
  const way = region.roads.find((f) => f.id === 'w128541167')!
  const row = roadSection(way, 4)
  const end = roadSection(way, 5)
  terrain(k, () => {
    const t = 4.42 / row.d,
      u = 1 - 4.37 / row.d
    strip(k, row, -6.3, -5.82, 'setts:#a59f94', -0.026, t, u)
    strip(k, row, [-9.91, -10.54], -6.3, 'aggregate:#c4b79e', -0.027, t, u)
    strip(k, row, [-9.73, -10.36], [-9.47, -10.1], 'setts:#756f68', -0.022, t, u)
    strip(k, row, [-9.84, -10.47], [-9.73, -10.36], 'stone:#aba399', -0.021, t, u)
    strip(k, end, -5.8, -10.72, 'asphalt:#9b968e', -0.036, 4.41 / end.d, 1 - 50 / end.d)
  })
}

function gravel(k: Kit, { frame, wide, door }: HomePlan, depth: number, finish: string) {
  terrain(k, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const [a, b] of [
        [0.02, door - 0.48],
        [door + 0.48, wide - 0.02],
      ])
        if (b > a)
          k.convexGround(
            [
              [a, 0],
              [a, depth],
              [b, depth],
              [b, 0],
            ],
            -0.02,
            finish
          )
    })
  )
}

// Slats behind the sashes of the two painted bays.
function blind(k: Kit, { bay }: HomePlan, low: number) {
  if (!bay) return
  const half = (bay.wide - (bay.pier ?? 0.13)) / 2 - 0.86 * bay.out - 0.06
  for (let i = 0; i < 11; i++) {
    const y = low + 0.067 * i
    sheet(k, bay.centre - half, bay.centre + half, y, y + 0.034, bay.out - 0.06, '#bebbae')
  }
}

function raised(k: Kit, house: HomePlan) {
  const line = bayFacets(house.bay!)
  front(k, house, () => {
    for (let i = 1; i < line.length; i++)
      onFacet(k, line[i - 1], line[i], (span) => {
        const width = span - 0.38
        casement(k, span / 2, 0.11, width, 0.76, 0.012, 1, 'plain')
        k.box(span / 2, 0.49, 0.048, width, 0.043, 0.064, '#eae6da')
        k.box(span / 2, 0.95, 0.03, width + 0.15, 0.15, 0.092, '#eae6da')
        k.box(span / 2, 3.52, 0.023, span + 0.05, 0.21, 0.092, '#eae6da')
      })
  })
}

function rose(k: Kit, x: number, z: number, seed: number, base = 0) {
  leafyShrub(k, [x, base - 0.04, z], 0.61, 0.99, foliage('#567338'), { seed, cards: 42, size: 0.23 })
  for (let i = 0; i < 8; i++) {
    const u = x + Math.sin(seed + 2.4 * i) * 0.21,
      y = base + 0.56 + 0.05 * i
    leafyShrub(k, [u, y, z + 0.14], 0.115, 0.125, foliage(i % 2 ? '#bd2a38' : '#ca3650'), {
      seed: i,
      sides: 4,
      cards: 4,
      size: 0.066,
    })
  }
}

function lattice(k: Kit, x: number, w: number, tint: string) {
  for (const sign of [-1, 1]) {
    k.box(x + (sign * w) / 2, 0.91, 0.061, 0.035, 1.82, 0.04, tint)
    for (let i = 0; i < 7; i++)
      k.box(x, 0.26 + i * 0.216, 0.05, 0.024, Math.hypot(w, 0.5), 0.019, tint, 0, 0, sign * Math.atan2(w, 0.5))
  }
  k.box(x, 1.8, 0.06, w, 0.04, 0.04, tint)
}

// A circular stair window between the two flat fronts and little
// projecting shades over the sashes to its left at 42.
function yellow(k: Kit, { wide, door }: HomePlan) {
  const paint = '#eee7d6'
  k.cyl(door, 4.24, 0.038, 0.418, 0.418, 0.084, paint, 18, Math.PI / 2)
  k.cyl(door, 4.24, 0.082, 0.323, 0.323, 0.014, 'glass:#697c89', 18, Math.PI / 2)
  k.box(door, 4.24, 0.098, 0.64, 0.036, 0.018, paint)
  k.box(door, 4.24, 0.098, 0.036, 0.64, 0.018, paint)
  const x = wide * 0.34
  for (const y of [2.73, 5.3]) {
    k.box(x, y, 0.26, 1.66, 0.055, 0.53, paint)
    k.box(x, y - 0.06, 0.5, 1.66, 0.09, 0.04, paint)
    for (const s of [-0.78, 0.78]) k.rod(x + s, y - 0.47, 0.01, x + s, y - 0.05, 0.45, 0.016, paint, 5)
  }
}

export default {
  *paint(k) {
    const west = homePlans.get('w158288690')!
    const row = homePlans.get('w158289742')!
    const end = homePlans.get('w158290758')!
    paving(k)
    yield
    front(k, west[2], () => {
      lattice(k, 4.28, 0.35, '#a88362')
      leafyShrub(k, [1.69, -0.01, 0.51], 0.46, 0.83, foliage('#679339'), { seed: 88, cards: 28, size: 0.17 })
    })
    front(k, west[3], () => rose(k, 0.35, 0.42, 86))
    front(k, west[4], () => {
      for (let i = 0; i < 6; i++)
        leafyShrub(
          k,
          [1.68 + 0.49 * i, 0.21, 0.61],
          0.72,
          0.58 + 0.09 * Math.cos(i),
          foliage(i % 2 ? '#71352c' : '#506633'),
          { seed: 84 + i, cards: 26, size: 0.19 }
        )
      wallIvy(
        k,
        24,
        [
          [1.42, 0.26],
          [4.46, 0.26],
          [4.48, 0.74],
          [3.24, 0.87],
          [2.25, 0.71],
          [1.45, 0.84],
        ],
        '#835336',
        { size: 0.27, each: 12, out: () => 0.55 }
      )
      wallIvy(
        k,
        84,
        [
          [1.53, 0.03],
          [1.79, 0.18],
          [1.88, 5.49],
          [1.13, 5.51],
          [0.94, 4.36],
          [1.18, 3.47],
          [1.51, 2.42],
        ],
        '#7f953f',
        { size: 0.23, each: 11 }
      )
    })
    yield
    const last = west[5]
    gravel(k, last, 0.75, 'aggregate:#c4af94')
    front(k, last, () => {
      blind(k, last, 0.92)
      lattice(k, 3.62, 0.65, '#bc8751')
      k.rod(5.44, 0.05, 0.065, 5.44, 5.96, 0.065, 0.046, '#393736', 7)
      k.cyl(3.54, 0.194, 0.43, 0.18, 0.163, 0.43, '#cac0aa', 10)
      leafyShrub(k, [3.54, 0.39, 0.43], 0.3, 0.61, foliage('#818348'), { seed: 82, cards: 14, size: 0.14 })
    })
    yield

    for (const h of row.slice(0, 2)) raised(k, h)
    const painted = row[2]
    gravel(k, painted, 1.39, 'aggregate:#645f5e')
    front(k, painted, () => {
      blind(k, painted, 1.02)
      blind(k, painted, 3.93)
      const pipe = '#d8cfcf'
      k.rod(3.65, 0.05, 0.074, 3.65, 6.36, 0.074, 0.055, pipe, 7)
      for (const y of [2.75, 5.74]) k.rod(3.65, y, 0.074, 3.94, y + 0.16, 0.03, 0.049, pipe, 7)
      const line = bayFacets(painted.bay!)
      for (let i = 1; i < line.length; i++)
        onFacet(k, line[i - 1], line[i], (span) =>
          k.box(span / 2, 2.98, 0.016, span + 0.04, 0.047, 0.081, '#efe9e1')
        )
      for (const x of [0.59, 3.62]) {
        k.cyl(x, 0.41, 0.9, 0.19, 0.115, 0.9, '#928782', 8)
        leafyShrub(k, [x, 0.8, 0.9], 0.49, 0.49, foliage('#547031'), { seed: x, cards: 36, size: 0.135 })
      }
    })
    front(k, row[3], () => {
      // The copper hedge leans over a line of pickets.
      wallIvy(
        k,
        60,
        [
          [0.09, 0.69],
          [4.05, 0.69],
          [4.1, 1.56],
          [2.92, 1.49],
          [2.07, 1.65],
          [0.18, 1.54],
        ],
        '#a96338',
        { close: false, size: 0.25, each: 15, out: () => 1.21 }
      )
    })
    yield
    front(k, row[8], () =>
      leafyShrub(k, [0.62, 0, 0.38], 0.94, 1.41, foliage('#485735'), { seed: 50, cards: 54, size: 0.24 })
    )
    front(k, row[10], () => {
      rose(k, 1.03, 0.36, 46)
      rose(k, 1.53, 0.36, 146)
    })
    front(k, row[11], () => {
      leafyShrub(k, [2.44, 0.07, 0.35], 0.81, 1.86, foliage('#939344'), { seed: 44, cards: 52, size: 0.21 })
      leafyShrub(k, [3.56, 0.03, 0.35], 0.6, 0.69, foliage('#6e6140'), { seed: 144, cards: 28, size: 0.16 })
    })
    front(k, row[12], () => yellow(k, row[12]))
    yield
    front(k, end[0], () => {
      for (let i = 0; i < 5; i++)
        leafyShrub(k, [0.33 + i * 0.66, 0.76, 1.13], 0.8, 0.68 + 0.14 * Math.sin(i), foliage('#57703a'), {
          seed: 36 + i,
          cards: 28,
          size: 0.23,
        })
    })
    front(k, end[1], () => {
      leafyShrub(k, [0.63, -0.08, 0.67], 1.71, 3.42, foliage('#668043'), { seed: 34, cards: 122, size: 0.39 })
      leafyShrub(k, [1.22, -0.02, 1.07], 1.14, 1.69, foliage('#839235'), { seed: 134, cards: 64, size: 0.26 })
      leafyShrub(k, [2.19, -0.02, 1.12], 0.92, 0.68, foliage('#765881'), { seed: 16, cards: 25, size: 0.17 })
    })
    front(k, end[2], () => {
      lattice(k, 0.41, 0.48, '#624b3c')
      for (const u of [0.56, 1.32, 2.94, 3.53]) rose(k, u, 1.11, 32 + u, 0.45)
      leafyShrub(k, [3.54, 0, 0.58], 0.79, 1.99, foliage('#597339'), { seed: 32, cards: 68, size: 0.21 })
    })
  },
} satisfies Place
