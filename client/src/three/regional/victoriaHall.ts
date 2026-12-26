import type { Feature, Vec2 } from '../../geo'
import { opening, panel, sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { hall } from './clarendonPlan'
import { gault, plainLight, slates } from './earlStreetParts'
import { both, brick, door, downpipe, gable, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// Victoria Hall of 1884 by Henry George Bishop: red brick and cream stone under a steep
// gable, with three pointed openings below a window of three lights.
// https://www.geograph.org.uk/photo/8438695 and 8438701 (2026), front and memorial stone
// https://www.geograph.org.uk/photo/5365210 (21 April 2017), front with the hood moulds
// Eaves and ridge follow the 2022 height survey. The inner joints are scaled from the photographs.
const red = 'brick:#ecccba',
  dark = 'brick:#b69b90',
  stone = '#d9c79f',
  pale = '#e4d9bd',
  iron = 'metal:#1e2022',
  plain = 'stock:#fbf6e4'

type Arch = { x: number; a: number; sill: number; spring: number; apex: number }
const lower: Arch[] = [
  { x: 0.74, a: 0.31, sill: 1.35, spring: 2.95, apex: 3.62 },
  { x: 2.12, a: 0.56, sill: 0.2, spring: 2.95, apex: 3.72 },
  { x: 3.5, a: 0.31, sill: 1.35, spring: 2.95, apex: 3.62 },
]
const upper: Arch = { x: 2.12, a: 1.0, sill: 4.98, spring: 6.55, apex: 7.75 }

/** Height of a pointed arch above its spring at `u` from the middle. */
function rise(a: number, h: number, u: number) {
  const c = (h * h - a * a) / (2 * a),
    r = c + a
  return Math.sqrt(Math.max(0, r * r - (Math.min(a, Math.abs(u)) + c) ** 2))
}
/** Points along a pointed arch from its left foot to the right one. */
function curve({ x, a, spring, apex }: Arch, grow = 0, n = 7): Vec2[] {
  const h = apex - spring + grow * 1.25,
    w = a + grow,
    c = (h * h - w * w) / (2 * w),
    r = c + w,
    end = Math.asin(Math.min(1, h / r)),
    half = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = (end * i) / n
      return [x + c - r * Math.cos(t), spring + r * Math.sin(t)]
    })
  half[n] = [x, spring + h]
  return [...half, ...half.slice(0, n).reverse().map(([u, v]): Vec2 => [2 * x - u, v])]
}
/** Ribbon of flat faces between two arches, with a soffit. */
function ribbon(k: Kit, inner: Vec2[], outer: Vec2[], z: number, tint: string, deep = 0) {
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    sheet(k, [...a, z], [...b, z], [...c, z], [...d, z], tint)
    if (deep) sheet(k, [...a, z - deep], [...b, z - deep], [...b, z], [...a, z], tint, 0.72, 0.95)
    else sheet(k, [...d, z], [...c, z], [...c, 0], [...d, 0], tint)
  }
}
/** Wall between `low` and the line `top`, with pointed heads cut out of it. */
function above(k: Kit, w: number, low: number, top: (x: number) => number, heads: Arch[], tint: string, breaks: number[] = []) {
  const xs = [
    ...new Set(
      [0, w, ...breaks, ...heads.flatMap((v) => curve(v, 0.1).map(([x]) => x))].map((x) => (x > w - 0.002 ? w : Math.round(x * 1000) / 1000))
    ),
  ]
    .filter((x) => x >= 0 && x <= w)
    .sort((a, b) => a - b)
  const foot = (x: number, m: number) => {
    const v = heads.find((h) => Math.abs(m - h.x) < h.a + 0.1)
    if (!v) return low
    return Math.max(low, v.spring + rise(v.a + 0.1, v.apex - v.spring + 0.125, x - v.x))
  }
  for (let i = 1; i < xs.length; i++) {
    const [a, b] = [xs[i - 1], xs[i]],
      m = (a + b) / 2
    if (b - a < 0.002) continue
    sheet(k, [a, foot(a, m), 0], [b, foot(b, m), 0], [b, top(b), 0], [a, top(a), 0], tint)
  }
}

/** Glass with square leading behind a stone frame. */
function leaded(k: Kit, v: Arch, z: number, step = 0.17) {
  const line = curve(v, 0, 5),
    glass = 'glass:#3a4650'
  panel(k, v.x, (v.sill + v.spring) / 2, z, 2 * v.a, v.spring - v.sill, glass)
  for (let i = 1; i < line.length; i++)
    k.tri([v.x, v.spring, z], [...line[i], z] as Point, [...line[i - 1], z] as Point, glass)
  const lead = '#22282b',
    n = Math.max(2, Math.round((2 * v.a) / step))
  for (let i = 1; i < n; i++) {
    const u = (i / n - 0.5) * 2 * v.a,
      top = v.spring + rise(v.a, v.apex - v.spring, u)
    panel(k, v.x + u, (v.sill + top) / 2, z + 0.006, 0.014, top - v.sill, lead)
  }
  for (let y = v.sill + step; y < v.apex - 0.1; y += step * 1.15) {
    let half = v.a
    if (y > v.spring) {
      half = 0
      for (let u = v.a; u > 0; u -= 0.01)
        if (v.spring + rise(v.a, v.apex - v.spring, u) >= y) {
          half = u
          break
        }
    }
    if (half > 0.03) panel(k, v.x, y, z + 0.006, 2 * half, 0.014, lead)
  }
}

/** Alternate long and short stones beside an opening. */
function jambs(k: Kit, v: Arch, low: number) {
  const n = Math.round((v.spring - low) / 0.29),
    h = (v.spring - low) / n
  for (const s of both) {
    k.box(v.x + s * (v.a + 0.05), (low + v.spring) / 2, -0.05, 0.1, v.spring - low, 0.14, stone)
    for (let i = 0; i < n; i += 2)
      k.box(v.x + s * (v.a + 0.13), low + (i + 0.5) * h, 0.002, 0.1, h, 0.03, stone)
  }
}

function lancet(k: Kit, v: Arch, middle: boolean) {
  const inner = curve(v),
    outer = curve(v, 0.1)
  ribbon(k, inner, outer, 0.02, stone, 0.2)
  // Red arch bricks, then the stone hood that runs from one opening to the next.
  ribbon(k, outer, curve(v, 0.2), 0.006, 'brick:#dcb3a2')
  ribbon(k, curve(v, 0.2), curve(v, 0.265), 0.06, pale)
  jambs(k, v, middle ? 0.24 : v.sill)
  if (!middle) {
    leaded(k, v, -0.13)
    k.box(v.x, v.sill - 0.07, 0.03, 2 * v.a + 0.34, 0.15, 0.24, stone)
    return
  }
  // Boarded double door, stone transom and glazed head with two small cusps.
  const top = 2.5,
    low = 0.2
  k.box(v.x, (top + low) / 2, -0.15, 2 * v.a, top - low, 0.06, '#2b2320')
  for (let i = 0; i <= 8; i++)
    k.box(v.x + (i / 4 - 1) * (v.a - 0.03), (top + low) / 2, -0.117, i === 4 ? 0.03 : 0.016, top - low, 0.014, '#171210')
  for (const y of [0.5, 1.45, 2.3]) for (const s of both) k.box(v.x + s * 0.28, y, -0.11, 0.44, 0.045, 0.012, iron)
  k.ball(v.x + 0.08, 1.3, -0.1, 0.035, 0.035, 0.03, iron)
  k.box(v.x, top + 0.06, -0.06, 2 * v.a, 0.13, 0.2, stone)
  leaded(k, { ...v, a: v.a - 0.02, sill: top + 0.12 }, -0.13)
  k.box(v.x, 0.12, 0.08, 2 * v.a + 0.3, 0.18, 0.4, 'stone:#aaa08e')
}

function great(k: Kit) {
  const v = upper,
    z = -0.14
  ribbon(k, curve(v), curve(v, 0.1), 0.02, stone, 0.22)
  ribbon(k, curve(v, 0.1), curve(v, 0.24), 0.012, pale)
  ribbon(k, curve(v, 0.24), curve(v, 0.36), 0.006, dark)
  ribbon(k, curve(v, 0.36), curve(v, 0.42), 0.05, stone)
  jambs(k, v, v.sill)
  k.box(v.x, v.sill - 0.08, 0.05, 2 * v.a + 0.4, 0.16, 0.28, stone)
  // Stone field, with the lights cut in it as darker glass.
  const field = curve(v)
  for (let i = 1; i < field.length; i++)
    k.tri([v.x, v.spring, z] as Point, [...field[i], z] as Point, [...field[i - 1], z] as Point, pale)
  panel(k, v.x, (v.sill + v.spring) / 2, z, 2 * v.a, v.spring - v.sill, pale)
  const lights: Arch[] = [
    { x: v.x - 0.66, a: 0.25, sill: v.sill + 0.04, spring: 6.42, apex: 6.68 },
    { x: v.x, a: 0.25, sill: v.sill + 0.04, spring: 6.9, apex: 7.16 },
    { x: v.x + 0.66, a: 0.25, sill: v.sill + 0.04, spring: 6.42, apex: 6.68 },
  ]
  for (const o of lights) {
    leaded(k, o, z + 0.012, 0.15)
    // Round lobe above every light.
    const r = 0.17,
      y = o.apex + 0.09
    for (let i = 0; i < 12; i++) {
      const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 6)
      k.tri(
        [o.x, y, z + 0.013],
        [o.x + r * Math.cos(t), y + r * Math.sin(t), z + 0.013],
        [o.x + r * Math.cos(u), y + r * Math.sin(u), z + 0.013],
        'glass:#3a4650'
      )
      k.rod(
        o.x + (r + 0.02) * Math.cos(t),
        y + (r + 0.02) * Math.sin(t),
        z + 0.03,
        o.x + (r + 0.02) * Math.cos(u),
        y + (r + 0.02) * Math.sin(u),
        z + 0.03,
        0.022,
        stone,
        4
      )
    }
  }
  for (const s of both) {
    k.box(v.x + s * 0.33, (v.sill + 6.75) / 2, z + 0.05, 0.12, 6.75 - v.sill, 0.12, stone)
    k.box(v.x + s * 0.94, (v.sill + v.spring) / 2, z + 0.04, 0.09, v.spring - v.sill, 0.1, stone)
  }
  k.box(v.x, 5.85, z + 0.04, 2 * v.a, 0.08, 0.1, stone)
}

export function victoriaHall(k: Kit, site: Feature) {
  onFront(k, site, hall.front, (w, base, grade) => {
    const { eaves, ridge } = hall,
      back = 9.3,
      mid = w / 2,
      top = (x: number) => eaves + 0.12 + ((ridge + 0.12 - eaves) * (mid - Math.abs(x - mid))) / mid,
      ground = grade(mid, 0.3)
    k.at(0, ground, 0, 0, () => {
      const low = base - ground
      // Below the springing the wall is ordinary masonry with square cuts.
      const piers = (from: number, to: number, list: Arch[]) => {
        let left = 0
        for (const { x, a, sill } of list) {
          brick(k, [left, 0], [x - a - 0.1, 0], from, to, red)
          const wide = 2 * a + 0.2
          // A piece lower than the splash course of ordinary masonry is one sheet.
          if (sill - from > 0.68) brick(k, [x - a - 0.1, 0], [x + a + 0.1, 0], from, sill, red)
          else panel(k, x, (from + sill) / 2, 0, wide, sill - from, red, 0.7)
          left = x + a + 0.1
        }
        brick(k, [left, 0], [w, 0], from, to, red)
      }
      piers(low, 2.95, lower)
      above(k, w, 2.95, () => 4.28, lower.map((v) => ({ ...v, spring: Math.max(2.95, v.spring) })), red)
      lower.forEach((v, i) => lancet(k, v, i === 1))
      // Bands: a moulded string below the great window and a thin one at the springing.
      k.box(mid, 4.36, 0.03, w, 0.16, 0.16, stone)
      k.box(mid, 4.5, 0.05, w + 0.04, 0.09, 0.22, pale)
      k.box(mid, 4.72, 0.012, w, 0.34, 0.03, pale)
      // The plinth courses stop at the stones of the door.
      const [, { x: way, a: half }] = lower
      for (const [a, b] of [
        [0, way - half - 0.16],
        [way + half + 0.16, w],
      ]) {
        k.box((a + b) / 2, 1.12, 0.012, b - a, 0.09, 0.05, stone)
        k.box((a + b) / 2, 0.42, 0.02, b - a, 0.1, 0.07, 'brick:#c4a598')
      }
      piers(4.28, upper.spring, [upper])
      above(k, w, upper.spring, top, [upper], red, [mid])
      great(k)
      // Stone blocks at both corners.
      for (const s of both)
        for (let i = 0; i < 14; i++) {
          const y = 0.62 + i * 0.52
          if (y > 7) break
          k.box(s < 0 ? 0.09 : w - 0.09, y, 0.004, i % 2 ? 0.18 : 0.26, 0.26, 0.03, stone)
        }
      // Date stone set as a diamond, memorial tablet and the dark vent.
      k.box(mid, 8.52, 0.02, 0.42, 0.42, 0.06, stone, 0, 0, Math.PI / 4)
      k.at(mid, 8.52, 0.052, 0, () => {
        k.box(0, 0, 0, 0.33, 0.33, 0.012, pale, 0, 0, Math.PI / 4)
        k.sign(0, 0, 0.008, 0.36, 0.13, '1884', '#e4d9bd', '#7b7058', 0, { border: false, font: 'Georgia,serif', height: 0.8, pixelsPerMetre: 360 })
      })
      k.box(w - 0.55, 5.52, 0.012, 0.86, 0.62, 0.04, pale)
      for (let i = 0; i < 6; i++) panel(k, w - 0.55, 5.74 - i * 0.085, 0.034, 0.68 - (i % 3) * 0.1, 0.02, '#9d9378')
      k.box(0.55, 6.32, 0.01, 0.26, 0.26, 0.03, '#241d1a')
      // Raised gable: stone kneelers, coping and a cross.
      const tilt = Math.atan2(ridge + 0.12 - eaves, mid),
        long = Math.hypot(mid + 0.1, ridge + 0.12 - eaves)
      for (const s of both) {
        k.box(mid + (s * (mid + 0.06)) / 2, (eaves + ridge + 0.24) / 2 + 0.05, -0.1, long, 0.1, 0.36, stone, 0, 0, -s * tilt)
        k.box(mid + s * (mid - 0.03), eaves + 0.02, -0.08, 0.36, 0.36, 0.42, stone)
        k.box(mid + s * (mid - 0.06), eaves - 0.22, -0.02, 0.26, 0.14, 0.2, stone)
      }
      for (let i = 0; i < 9; i++)
        for (const s of both) {
          const t = (i + 0.5) / 9
          k.box(mid + s * mid * t, top(mid + s * mid * t) - 0.16, 0.02, 0.24, 0.1, 0.07, dark, 0, 0, -s * tilt)
        }
      k.box(mid, ridge + 0.32, -0.1, 0.22, 0.24, 0.24, stone)
      k.box(mid, ridge + 0.62, -0.1, 0.1, 0.52, 0.1, stone)
      k.box(mid, ridge + 0.68, -0.1, 0.4, 0.1, 0.1, stone)
      for (const [x, y] of [
        [-0.2, 0.68],
        [0.2, 0.68],
        [0, 0.9],
      ])
        k.ball(mid + x, ridge + y, -0.1, 0.075, 0.075, 0.06, stone)
      // The other walls are plain yellow brick.
      const side = (a: Vec2, b: Vec2, lights: number[]) => {
        brick(
          k,
          a,
          b,
          low,
          eaves,
          plain,
          lights.flatMap((x) => [opening(x, 0.95, 4.9, 6.4, 0.12), opening(x, 0.95, 1.3, 2.8, 0.12)]),
          (o) => plainLight(k, o),
          plain
        )
      }
      side([0, -back], [0, 0], [])
      side([w, 0], [w, -back], [])
      for (const [a, b] of [
        [0.0, -0.012],
        [w, w + 0.012],
      ])
        k.box((a + b) / 2, 4.36, -back / 2, 0.06, 0.12, back, stone)
      // Stones of the corner return round it for one brick.
      for (let i = 0; i < 13; i++) k.box(-0.004, 0.62 + i * 0.52, -0.16, 0.03, 0.26, i % 2 ? 0.24 : 0.34, stone)
      gable(
        k,
        [w, -back],
        [0, -back],
        low,
        [
          [0, eaves],
          [mid, ridge - 0.05],
          [w, eaves],
        ],
        gault
      )
      k.at(mid, 0, -back - 0.001, Math.PI, () => {
        const o = opening(0, 1.1, 4.9, 6.6, 0.02),
          d = opening(0.9, 0.9, 0.2, 2.25, 0.02)
        k.at(0, 0, 0.03, 0, () => {
          plainLight(k, o)
          door(k, d, 'enamel:#3d4744', { light: 0.02, bars: 1 })
        })
      })
      // Steep slates with red crested tiles and three pairs of roof lights towards the yard.
      const o = 0.1
      for (const s of both) {
        const edge = mid + s * (mid + 0.16),
          fall = ((ridge - eaves) * 0.16) / mid,
          a: Point = [edge, eaves - fall, -0.2],
          b: Point = [edge, eaves - fall, -back - o],
          p: Point = [mid, ridge, -back - o],
          q: Point = [mid, ridge, -0.2]
        if (s > 0) slope(k, slates, a, b, p, q)
        else slope(k, slates, b, a, q, p)
        k.box(edge + s * 0.03, eaves - fall - 0.03, -back / 2 - 0.1, 0.12, 0.11, back - 0.2, iron)
      }
      const n = 26
      for (let i = 0; i < n; i++) {
        const z = -0.4 - (i * (back - 0.6)) / (n - 1)
        k.box(mid, ridge + 0.04, z, 0.2, 0.09, 0.33, 'brick:#dba48e')
        k.box(mid, ridge + 0.13, z, 0.045, 0.12, 0.2, 'brick:#dba48e')
      }
      const pitch = Math.atan2(ridge - eaves, mid),
        t = 0.52
      for (const z of [-2.1, -4.7, -7.3])
        for (const u of both) {
          const x = mid * t,
            y = eaves + (ridge - eaves) * t
          k.box(x - 0.05, y + 0.05, z + u * 0.42, 2.3, 0.08, 0.76, '#4b4d4f', 0, 0, pitch)
          k.box(x - 0.075, y + 0.085, z + u * 0.42, 2.16, 0.05, 0.62, 'glass:#a9bdca', 0, 0, pitch)
        }
    })
    for (const x of [-0.07, w + 0.07]) {
      downpipe(k, x, 0.02, grade(x, 0.3) + 0.04, ground + hall.eaves - 0.15, iron)
      k.box(x, ground + hall.eaves - 0.1, 0.09, 0.2, 0.22, 0.18, iron)
    }
  })
  return true
}
