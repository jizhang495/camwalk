import { bicycle } from '../../furniture'
import { rigid, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { homePlans, longest, toWorld } from '../homePlan'
import { blockPlans } from '../homeBlockPlan'
import { coat } from '../homeFinish'
import { basket } from '../mitreParts'
import { dish } from '../matthewsVillaParts'
import { roadStencil } from '../../roadStencil'
import { paintPosts } from '../kerbPosts'
import type { Place } from '../placePainters'
import { strip } from '../ruralParts'
import { paintYard, stand } from '../yardParts'
import { lampColumn } from '../placeParts'
import { bike, lane, lantern, piers, roadside } from './plans/histonRoadside'

// Roseford Road to Carisbrooke Road, following the October 2021 scheme.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/histon-road
// Hugh Venables, 9 April 2022, https://www.geograph.org.uk/photo/7188249
// Keep the red cycle surface past the side streets. The older views show
// the same garden fronts but ordinary white lines on the carriageway.
// Stations in metres along the two southbound ways. The exact extents
// of the paint, the dropped aprons and the approach tapers are estimates.
const west = [
  [51.55, 57.9],
  [243.4, 252.94],
  [266.4, 275.22],
]
const east = [[67.55, 76.3]]
const white = 'marking:#d9d7ce'
const joined = 249.7655

const lanes: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { d, half } = section
  const a = f.points[i],
    b = f.points[i + 1]
  const north = f.id === 'w993329351'
  const start = f.points
    .slice(1, i + 1)
    .reduce((s, [x, z], j) => s + Math.hypot(x - f.points[j][0], z - f.points[j][1]), north ? 0 : joined)
  const end = start + d
  // Share one normal where the two ways meet in the Aingers Lane turn.
  const road = (north ? i === 4 : i === 0)
    ? {
        ...section,
        point(t: number, r: number, h: number) {
          const p = section.point(t, r, h)
          const q = section.point(north ? 1 : 0, r, h)
          const [x, z] = north ? b : a
          const pull = north ? t : 1 - t
          p[0] += pull * (x - 0.99695 * r - q[0])
          p[2] += pull * (z + 0.07837 * r - q[2])
          return p
        },
      }
    : section
  function band(l: number, r: number, finish: string, y: number, from: number, to: number) {
    const s = Math.max(start, from),
      t = Math.min(end, to)
    if (t > s) strip(k, road, l, r, finish, y, (s - start) / d, (t - start) / d)
  }
  strip(k, road, -half, half, 'asphalt:#969699', -0.006)
  for (let s = Math.floor(start / 6) * 6; s < end; s += 6) band(-0.048, 0.048, white, 0.003, s, s + 2.22)
  for (const side of [-1, 1]) {
    const inner = side * half,
      outer = side * (half + lane)
    // The separately mapped asphalt footways overlie the outer edge of
    // the verge. Bring the drive crossings out to the cycle strips.
    const s = Math.max(start, 9.5),
      t = Math.min(end, 302)
    const red = side > 0 ? 'asphalt:#cca397' : 'asphalt:#b9786f'
    band(inner, outer, red, -0.004, s, t)
    if (s > start) strip(k, road, inner, [inner, outer], red, -0.004, 0, (s - start) / d)
    if (t < end) strip(k, road, inner, [outer, inner], red, -0.004, (t - start) / d)
    function kerb(from: number, to: number) {
      band(outer, outer + side * 0.16, 'stone:#b8b4aa', 0.004, from, to)
      band(outer, outer - side * 0.056, 'asphalt:#655f5d', 0, from, to)
      band(outer + side * 0.16, outer + side * 1.18, 'asphalt:#b4aca5', -0.03, from, to)
      band(inner - 0.052, inner + 0.052, white, 0.004, from, to)
      for (const offset of [0.15, 0.27])
        band(inner - side * offset, inner - side * (offset + 0.048), 'marking:#c1a15f', 0.002, from, to)
    }
    let cursor = s
    for (const [l, r] of side > 0 ? west : east) {
      if (r <= s || l >= t) continue
      kerb(cursor, Math.min(t, l))
      // Aingers Lane has a flush asphalt crossing, unlike the gravel
      // beyond the footway. Keep the through line of the walk clear.
      const aingers = l === 243.4
      if (aingers) {
        band(outer, side * 9.2, 'asphalt:#b1aca5', -0.002, l, r)
        band(side * 9.2, side * 10.58, 'herringbone:#b98976', 0.002, l + 0.4, r - 0.4)
        band(inner - 0.052, inner + 0.052, 'marking:#c8c5b6', 0.004, l, r)
        for (const delta of [0.15, 0.27])
          band(inner - delta, inner - delta - 0.048, 'marking:#bca669', 0.002, l, r)
      }
      for (let p = l; p < r; p += 1.04)
        band(outer - side * 0.045, outer + side * 0.055, 'marking:#cecac1', 0.006, p, Math.min(r, p + 0.65))
      cursor = Math.max(cursor, r)
    }
    kerb(cursor, t)
    for (const pos of side > 0 ? [41, 166, 224, 283] : [90, 147, 212, 286]) {
      if (pos < start || pos >= end) continue
      const [x, , z] = road.point((pos - start) / d, side * (half + lane / 2), 0)
      const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
      k.at(x, 0, z, yaw + (side > 0 ? Math.PI : 0), () => roadStencil(k, true, 0.003))
    }
  }
  if (north && i === 4) {
    for (const [pos, back] of [
      [176.4, 6.56],
      [190, 7.15],
      [200.2, 8.08],
      [211.9, 9.53],
      [221, 9.73],
      [233.8, 9.68],
      [242.1, 9.85],
    ]) {
      band(-5.29, -back, 'asphalt:#b3a9a1', -0.027, pos - 1.45, pos + 1.45)
    }
  }
  paintPosts(k, f.id, i)
}

// The old enamel plate and separate dead-end symbol face the corner,
// with the wrought-iron gate just to their east.
function chancellors(k: Kit) {
  const iron = 'metal:#373a36'
  stand(k, [-398.55, -2552.79], Math.PI - 0.096, () => {
    for (const s of [-0.456, 0.456]) k.box(s, 0.48, 0, 0.044, 1.06, 0.055, iron)
    for (const y of [0.12, 0.83]) k.box(0, y, 0, 0.91, 0.044, 0.034, iron)
    for (let i = -3; i <= 3; i++) k.box(i * 0.115, 0.51, 0, 0.019, 0.84, 0.024, iron)
  })
  stand(k, [-399.98, -2553.16], Math.PI - 0.096, () => {
    for (const u of [-0.47, 0.47]) k.box(u, 0.42, 0, 0.053, 1.03, 0.055, iron)
    k.box(0, 0.91, 0, 1.29, 0.175, 0.053, iron)
    k.sign(0, 0.91, 0.03, 1.27, 0.155, 'CHANCELLORS WALK', '#edece8', '#383736', 0, {
      weight: 700,
      border: false,
    })
    k.box(-0.47, 0.69, 0.04, 0.216, 0.216, 0.021, '#315997')
    k.box(-0.47, 0.676, 0.056, 0.037, 0.138, 0.01, '#f4f1e8')
    k.box(-0.47, 0.741, 0.057, 0.141, 0.054, 0.012, '#cc443e')
  })
}

// Horizontal boards above the cottage bay. Use the wing corners of
// the house plan, including the survey's slight skew.
function cottage(k: Kit) {
  const [home] = homePlans.get('w170089187')!
  const wing = home.wings.find((w) => w.place === 'front')!
  const e = longest(wing, 'front')!
  const a = toWorld(home.frame, e.p),
    b = toWorld(home.frame, e.q)
  const w = length(a, b),
    low = wing.wing!.eaves,
    high = wing.wing!.ridge!
  rigid(k, home.datum, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.tri([0, low, 0.013], [w, low, 0.013], [w / 2, high, 0.013], '#352e27')
      const slope = ((high - low) * 2) / w
      for (let i = 0; i < 10; i++) {
        const y = low + (i * (high - low)) / 10,
          top = y + (high - low) / 10
        const l = (y - low) / slope,
          r = (top - low) / slope
        const board = i % 3 === 0 ? '#493c32' : '#534436'
        k.tri([l, y, 0.027], [w - l, y, 0.027], [w - r, top, 0.017], board)
        if (i < 9) k.tri([l, y, 0.027], [w - r, top, 0.017], [r, top, 0.017], board)
      }
      k.box(w / 2, low, 0.034, w, 0.09, 0.067, '#3d3228')
      basket(k, w - 0.34, 1.61, 0.43)
      basket(k, 0.34, 1.61, 0.43)
    })
  )
  for (const p of piers)
    stand(k, p, 0.05, () => {
      k.box(0, 0.93, 0, 0.408, 1.98, 0.408, coat('brick:#af5d46').tint)
      k.box(0, 1.921, 0, 0.46, 0.04, 0.46, 'stone:#c5b69b')
      k.box(0, 2.006, 0, 0.432, 0.134, 0.432, coat('brick:#994d39').tint)
    })
}

// Deep pale lintels and vertical stair glazing above the entrances.
// Top-hung fanlights on the green elevation tilt out at the sill.
function galleries(k: Kit, id: string) {
  const { frame, datum, volumes, options } = blockPlans.get(id)!
  const wall = volumes[0].walls.find((w) => w.source.includes(options.front!))!
  const a = toWorld(frame, wall.p),
    b = toWorld(frame, wall.q)
  const white = '#e6e4dc'
  rigid(k, datum, () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (const { x, low, top, w, letter, floor } of wall.openings) {
        if (letter === 'F') {
          k.box(x, low - 0.12, 0.04, w + 0.12, 0.215, 0.24, white)
          for (let i = 0; i <= 6; i++)
            k.box(x + w * (i / 6 - 0.5), (low + top) / 2, 0.021, 0.043, top - low, 0.097, white)
          dish(k, x - w / 2 - 0.22, top + 0.09)
        }
        if (letter === 'n' && (floor || x > 10)) {
          const y = top - 0.27
          k.box(x, y, 0.099, w, 0.57, 0.05, white, -0.41)
          k.box(x, y, 0.113, w - 0.065, 0.504, 0.055, 'glass:#6c8598', -0.41)
        }
      }
    })
  )
}

export default {
  ribbon: lanes,
  *paint(k) {
    yield* paintYard(k, roadside)
    stand(k, bike, 0.045, () => bicycle(k, '#303d4a', false))
    chancellors(k)
    lampColumn(k, ...lantern, -1.57, 4.81)
    yield
    cottage(k)
    yield
    for (const id of ['w175730290', 'w175730277']) galleries(k, id)
  },
} satisfies Place
