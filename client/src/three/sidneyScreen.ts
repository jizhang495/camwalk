import { rng } from '../art/pixel'
import type { Kit } from './kit'
import { foliage, leafCard } from './plants'
import { panel } from './wallPanel'

// w147458665, Chapel Court's screen opposite Green Street, looking ENE.
// The 2010 photograph shows the extent of the vine. The oblique 2023 and
// 2024 views distinguish the pale lower courses from the deeper stone foot.
// https://commons.wikimedia.org/wiki/File:Cambridge_-_Sidney_Street_-_View_ENE_on_the_Wisteria_of_Sidney_Sussex_College_-_Buildings_altered_in_early_19th_Century_to_the_designs_of_Sir_Jeffrey_Wyattville.jpg
// https://www.geograph.org.uk/photo/7807500
// https://www.geograph.org.uk/photo/7931342
// w147458667, Hall Court opposite Sainsbury's. The leafless view shows
// the same pale foot and stained upper courses beneath the railings.
// https://www.geograph.org.uk/photo/7135365
// https://www.geograph.org.uk/photo/3524777
type Point = [number, number, number]
type Course = [height: number, shade: number, variation?: number, finishBelow?: string]
const brick = 'mixedStock:#a9bdcc:#9d9486:0.46',
  washed = 'mixedStock:#b2c7d6:#908c7f:0.28',
  foot = 'portland:#bfc1b8',
  cap = 'stone:#aca486'

// Run the bond straight through the patchy bleaching above the plinth.
// Only the weathering changes height, never the UVs of the mortar beds.
function weathered(k: Kit, width: number, z: number, finish: string, courses: Course[]) {
  const count = Math.round(width / 0.2)
  const section = (i: number) => {
    const x = width * (i / count - 0.5)
    const wet = 0.55 * Math.sin(2.7 * x) + 0.45 * Math.sin(9.5 * x + Math.sin(x * 0.63))
    return courses.map(([y, shade, variation = 0]) => {
      const point: Point = [x, y + variation * wet, z]
      const tone = 1 + 0.2 * wet + 0.13 * Math.sin(14 * x + y * 6)
      return { point, light: shade * tone }
    })
  }
  let left = section(0)
  for (let i = 1; i <= count; i++) {
    const right = section(i)
    for (let j = 1; j < courses.length; j++) {
      const a = left[j - 1],
        b = right[j - 1],
        c = right[j],
        d = left[j]
      const band = courses[j][3] ?? finish
      k.tri(a.point, b.point, c.point, band, undefined, [a.light, b.light, c.light])
      k.tri(a.point, c.point, d.point, band, undefined, [a.light, c.light, d.light])
    }
    left = right
  }
}

// A dark, rounded core over the railings. Give the upper leaves an
// irregular skyline and leave glimpses of the stone coping below.
function crown(x: number, t: number, hall: boolean): Point {
  // Keep the bottom tucked in over the narrow Hall Court pavement. At
  // Chapel Court the dip in the middle lets the Old Library clock show.
  const low = (hall ? 2.21 : 2.07) + 0.08 * Math.sin(x * 2.61) + 0.05 * Math.cos(x * 4.7)
  const shoulder = hall ? 3.73 + 0.12 * Math.sin(x * 0.72) : 3.42 - x * 0.013 + Math.min(0.4, x * x * 0.006)
  const high = shoulder + 0.13 * Math.cos(x * 1.16) + 0.08 * Math.sin(x * 3.72)
  const depth = (hall ? 0.42 : 0.49) + 0.08 * Math.sin(1.8 * x + t) + 0.053 * Math.sin(5.3 * x - t)
  return [x, low + (high - low) * (0.5 + 0.5 * Math.sin(t)), depth * Math.cos(t)]
}

function wisteria(k: Kit, width: number, hall: boolean) {
  const r = rng(hall ? 458667 : 458665),
    shadow = foliage('#43621f'),
    green = foliage('#6a9028'),
    tips = foliage('#c4b765')
  const n = Math.ceil(width / 0.32)
  const ring = (i: number) =>
    Array.from({ length: 12 }, (_, j) => crown(width * (i / n - 0.5), (j * Math.PI) / 6, hall))
  let left = ring(0)
  for (let i = 1; i <= n; i++) {
    const right = ring(i)
    for (let j = 0; j < 12; j++) {
      const next = (j + 1) % 12,
        a = left[j],
        b = right[j],
        c = right[next],
        d = left[next],
        v = j * 0.32,
        colour = j > 0 && j < 5 ? green.core : shadow.core
      k.tri(a, b, c, colour, [
        [a[0], v],
        [b[0], v],
        [c[0], v + 0.32],
      ])
      k.tri(a, c, d, colour, [
        [a[0], v],
        [c[0], v + 0.32],
        [d[0], v + 0.32],
      ])
    }
    left = right
  }
  // Overlapping sprays hang forward at the foot and splay out along the
  // crown. Shared branch cards keep this dense without a photo backdrop.
  for (let i = 0; i < width * 183; i++) {
    // Denser at the lip where upward tips overlap hanging leaves.
    const t = i % 5 === 0 ? 0.54 + r(1.08) : r(3.8) - 1.25
    const [x, y, z] = crown((r() - 0.5) * width, t, hall)
    const hanging = t < 0.54 + r(1.16)
    const size = hall ? 0.19 + r(0.21) : 0.23 + r(0.29),
      lean = r(2.3) - 1.15,
      run = size * Math.sin(lean),
      rise = size * Math.cos(lean) * (hanging ? -Math.cos(Math.max(0, t) * 0.72) : 0.52),
      out = (0.08 + r(0.13)) * (t > 1.7 ? -1 : 1) + (hanging && t > 0 ? Math.sin(t) * 0.18 : 0)
    const sun = t > 0.24 * Math.sin(3 * x) + r(0.53)
    const { tints, light = 1 } = sun ? (r() < 0.12 ? tips : green) : shadow
    leafCard(
      k,
      (u, v) => [x + run * v + rise * u * 0.27, y + rise * v - run * u * 0.27, z + out * v],
      tints[i % tints.length],
      [0.57 * light, light]
    )
  }
  // The summer side view shows stray stems trailing over the coping.
  for (let i = 0; i < 7; i++) {
    const [x, y, z] = crown((width - 1) * (r() - 0.5), -0.84, hall)
    const dx = r(0.48) - 0.24,
      drop = y - ((hall ? 2.03 : 1.62) + r(0.18))
    k.rod(x, y, z, x + dx, y - drop, z + 0.12, 0.005, '#776c40', 4)
    for (const side of [-1, 1]) {
      const t = 0.54 + side * 0.14
      leafCard(
        k,
        (u, v) => [x + dx * t + side * v * 0.095 + u * 0.056, y - drop * t - v * 0.18, z + 0.12 * t + v * 0.06],
        tips.tints[i % tips.tints.length],
        [0.54, tips.light ?? 1]
      )
    }
  }
  // The June view along Hall Court has bunches of slender hanging
  // racemes. The September view at Chapel Court has only a few singles.
  let bunch = 0
  for (let i = 0; i < (hall ? 36 : 9); i++) {
    if (hall && i % 3 === 0) bunch = (width - 0.6) * (r() - 0.5)
    const [x, y, z] = hall
      ? crown(bunch + r(0.46) - 0.23, r(0.85) - 0.53, true)
      : crown(width * (r() - 0.5), r(1.54) - 0.97, false)
    const dx = r(0.1) - 0.05,
      drop = 0.19 + r(0.13)
    k.rod(x, y, z, x, y - 0.05, z + 0.15, 0.004, '#635831', 4)
    k.rod(x, y - 0.05, z + 0.15, x + dx, y - 0.05 - drop, z + 0.18, 0.003, '#706138', 4)
    for (let j = 0; j < 18; j++) {
      const t = j / 18,
        radius = (hall ? 0.68 : 1) * (0.052 - t * 0.035),
        angle = j * 2.4
      const p: Point = [x + dx * t, y - 0.05 - drop * t, z + 0.15 + t * 0.03]
      const petal = (a: number, fall: number): Point => [
        p[0] + radius * Math.sin(a),
        p[1] - radius * fall,
        p[2] + radius * Math.cos(a),
      ]
      const tip = petal(angle, 1.12)
      k.tri(p, petal(angle - 0.68, 0.36), tip, t < 0.7 ? '#ad90bf' : '#d3bdde')
      k.tri(p, tip, petal(angle + 0.68, 0.36), t < 0.7 ? '#9272a7' : '#b89dc9')
    }
  }
}

export function sidneyScreen(k: Kit, w: number, low: number, court: 'hall' | 'chapel') {
  const width = w + 0.04
  k.box(0, (1.827 + low) / 2, -0.04, width, 1.827 - low, 0.4, 'stock:#a6adaf')
  weathered(k, width, 0.204, brick, [
    [0.44, 1.08],
    [0.56, 2, 0.03, washed],
    [0.73, 1.88, 0.06, washed],
    [0.9, 0.92, 0.085],
    [1.23, 0.85, 0.075],
    [1.53, 0.56, 0.12],
    [1.81, 0.35],
  ])
  // Stone slabs with a projecting bevel to shed water, inside the previous footing.
  k.box(0, (0.44 + low) / 2, -0.015, width, 0.44 - low, 0.548, cap)
  weathered(k, width, 0.292, foot, [
    [low, 0.29],
    [0.065, 0.43, 0.024],
    [0.17, 0.68, 0.055],
    [0.34, 0.94, 0.02],
    [0.443, 0.62],
  ])
  const slabs = Math.round(w / 1.48)
  for (let i = 0; i < slabs; i++) {
    const x = width * ((i + 0.5) / slabs - 0.5)
    k.box(x, 0.455, 0.236, width / slabs - 0.006, 0.06, 0.123, foot, 0.55)
    if (i) panel(k, x - width / slabs / 2, (0.44 + low) / 2, 0.296, 0.009, 0.44 - low, 'portland:#766e61')
  }
  k.box(0, 1.841, 0.014, width, 0.172, 0.585, cap)
  wisteria(k, w, court === 'hall')
}
