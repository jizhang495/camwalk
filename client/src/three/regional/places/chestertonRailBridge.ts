import { rng } from '../../../art/pixel'
import { absolute, terrain, type Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { sheetSign } from '../kingStreetEast'
import { sheet, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { flange, web, wire } from '../railOverhead'
import {
  bed,
  centre,
  half,
  north,
  origin,
  seats,
  skew,
  south,
  yaw,
  type Bank,
} from './plans/chestertonRailBridge'

// Chesterton Railway Bridge, stop 3 on the Museum of Technology railway
// trail. The 36 m double-intersection truss sits on concrete abutments.
// https://www.museumoftechnology.com/railway-trail
// https://www.geograph.org.uk/photo/7854023 (west side, August 2024)
// https://www.geograph.org.uk/photo/4718444 (east side, October 2015)
// https://www.geograph.org.uk/photo/7881114 (portal, August 2024)
// https://www.geograph.org.uk/photo/8074346 (southern bank, June 2025)
//
// Estimate the skew and detailing from both banks. EA TL4560 returns give
// about 7.2 m from track bed to top chord. Raise both together to clear the
// jetty on the coarser ground. Leave the rail reserve closed.
const green = 'metal:#416453'
const dark = 'metal:#2d493f'
const edge = 'metal:#57806b'
const white = 'metal:#d7dad1'
const plate = 'metal:#b64d34'
const start = 3.35

// Skew cross-girders, with the projecting rust-red caps visible from the jetty.
function cross(k: Kit, i: number) {
  const s = start + i * 3 + centre * skew
  const length = 2 * half * Math.hypot(1, skew)
  k.at(s, 0, centre, -Math.atan2(1, skew), () => {
    k.box(0, 4.73, 0, length + 0.26, 0.57, 0.09, dark)
    for (const y of [4.46, 5.01]) k.box(0, y, 0, length + 0.3, 0.06, 0.32, green)
    for (const side of [-1, 1]) k.box(side * (length / 2 + 0.15), 4.74, 0, 0.04, 0.5, 0.29, plate)
    if (i % 2) return
    const portal = i === 0 || i === 12
    k.box(0, 12.08, 0, length, portal ? 0.74 : 0.4, 0.09, green)
    for (const y of portal ? [11.71, 12.45] : [11.87, 12.29]) k.box(0, y, 0, length, 0.055, 0.32, edge)
    for (const side of [-1, 1]) {
      const x = (side * length) / 2
      if (portal) {
        // The corner gusset is recessed behind a vertical cover plate.
        const outside = i === 0 ? 1 : -1,
          u = x - side * 0.41
        k.tri([x, 11.74, 0], [x - side * 1.52, 11.74, 0], [x, 10.46, 0], green)
        k.box(u, 12.08, outside * 0.081, 0.32, 0.68, 0.073, edge)
        for (let j = 0; j < 4; j++) rivet(k, u, 11.84 + j * 0.16, outside * 0.118, outside, dark)
      }
      k.rod(side * 2.27, 11.91, 0, side * 2.27, 11.18, 0, 0.056, wire, 6)
      k.rod(side * 2.27, 11.18, 0, side * 2.27, 10.58, 0, 0.015, wire, 4)
    }
  })
  if (!(i % 2) && i < 12) {
    for (const sign of [-1, 1]) {
      const run = 6 - sign * 2 * half * skew
      k.box(
        s + 3,
        12.14,
        centre,
        Math.hypot(run, half * 2),
        0.055,
        0.094,
        green,
        0,
        Math.atan2(sign * 2 * half, run)
      )
    }
  }
}

// The splice rivets have domed heads. Only the exposed part outside
// each plate is visible.
function rivet(k: Kit, x: number, y: number, z: number, side: number, tint = 'metal:#753d30') {
  const rim = (i: number): P3 => {
    const a = (i * Math.PI * side) / 3
    return [x + 0.03 * Math.cos(a), y + 0.03 * Math.sin(a), z]
  }
  for (let i = 0; i < 6; i++) k.tri(rim(i), rim(i + 1), [x, y, z + side * 0.023], tint)
}

function truss(k: Kit, side: number) {
  const n = centre + side * half,
    s = start + skew * n
  k.box(s + 18, 5.37, n, 36.52, 0.6, 0.33, side === 1 ? 'metal:#859fa7' : green)
  // Two courses of rivets on the blue-grey side plate by the jetty.
  if (side === 1)
    for (let j = 0; j < 180; j++) {
      const x = s + 0.1 + j * 0.2,
        z = n + 0.176
      for (const h of [5.18, 5.51]) {
        k.tri([x - 0.026, h, z], [x, h + 0.031, z], [x + 0.026, h, z], dark)
        k.tri([x - 0.026, h, z], [x, h - 0.024, z], [x + 0.026, h, z], flange)
      }
    }
  k.box(s + 18, 12.1, n, 36.43, 0.77, 0.21, green)
  for (const h of [5.08, 5.68, 11.72, 12.49]) k.box(s + 18, h, n, 36.5, 0.056, 0.49, h > 5.1 ? edge : dark)
  k.rod(s, 12.64, n, s + 36, 12.64, n, 0.021, wire, 5)
  for (let i = 0; i <= 12; i++) {
    const x = s + i * 3
    k.box(x, 8.68, n, 0.33, 6.08, 0.19, dark)
    for (const face of [-1, 1]) k.box(x + 0.15 * face, 8.68, n, 0.038, 6.09, 0.39, green)
    if (!(i % 2)) {
      k.box(x, 12.14, n + 0.19 * side, 0.066, 0.99, 0.16, plate)
      k.tri(
        [x - 0.17, 11.75, n + side * 0.247],
        [x + 0.17, 11.75, n + side * 0.247],
        [x, 12.42, n + side * 0.247],
        plate
      )
    }
    for (const sign of [-1, 1]) {
      if (sign > 0 ? i > 7 : i < 5) continue
      // Crossing straps pass outside one another at midspan.
      const run = sign * 6,
        depth = n + side * (sign > 0 ? 0.24 : 0.335)
      k.box(x + run / 2, 8.69, depth, Math.hypot(6.13, run), 0.32, 0.074, white, 0, 0, Math.atan2(-6.13, run))
      const u = x + run,
        v = n + side * (sign > 0 ? 0.381 : 0.387)
      k.tri([u - 0.51 * sign, 6.18, v], [u - 0.66 * sign, 5.67, v], [u + 0.18 * sign, 5.67, v], plate)
      if (i < 5 || i > 7)
        k.tri([x - 0.28 * sign, 11.75, v], [x + 0.8 * sign, 11.75, v], [x + 0.49 * sign, 11.1, v], plate)
      for (const h of [0.14, 0.29])
        rivet(k, u - sign * (h + 0.1), 5.65 + h, v, side)
    }
  }
  for (const sign of [-1, 1])
    k.box(
      s + 18 - sign * 16.5,
      8.69,
      n + side * 0.24,
      Math.hypot(6.13, 3),
      0.37,
      0.074,
      white,
      0,
      0,
      Math.atan2(-6.13, 3 * sign)
    )
}

// From the upper walkway in March 2025 the north abutment shows a
// weathered light band and a red cluster on the east side. The marks
// here are original. Keep the old stains visible between the strokes.
// https://www.geograph.org.uk/photo/7989823
function paintWall(k: Kit, width: number) {
  sheetSign(
    k,
    [0, 2.85, 0.013],
    width - 0.36,
    2.57,
    72,
    (ctx, w, h) => {
      const rand = rng(7989823)
      ctx.scale(w / 1080, h / 250)
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      for (let i = 0; i < 7; i++) {
        const x = 46 + i * 98,
          y = 42 + rand(48)
        ctx.beginPath()
        ctx.moveTo(x + 94, y)
        ctx.lineTo(x - 6, y + 16)
        ctx.lineTo(x + 57, 187)
        ctx.lineTo(x + 109, 124 + rand(36))
        ctx.closePath()
        ctx.fillStyle = i % 3 ? '#bfb9a8' : '#858f88'
        ctx.fill()
        ctx.lineWidth = 13
        ctx.strokeStyle = '#302c2b'
        ctx.stroke()
      }
      for (let j = 0; j < 4; j++) {
        ctx.beginPath()
        ctx.arc(787 + j * 63, 141 - rand(41), 53, 0, Math.PI * 2)
        ctx.fillStyle = '#9b5c59'
        ctx.fill()
        ctx.stroke()
      }
      for (let j = 0; j < 840; j++) ctx.clearRect(rand(1080), rand(250), 1 + rand(6), 2 + rand(12))
    },
    { clear: true, roughness: 0.96 }
  )
}

// Bearings and stepped, weather-stained concrete wing walls. The toes are
// below the lower towpath, even at the exposed northwest end.
function abutment(k: Kit, s: number, t: number) {
  const a = centre - 5.25,
    b = centre + 5.25
  const p = (n: number, y: number): P3 => [s + skew * n, y, n]
  const rear = (n: number, y: number): P3 => [t, y, n]
  const stone = 'castConcrete:#978f81'
  const cap = 'castConcrete:#b2aa99'
  const face = (n: number, y: number): P3 => [s + skew * n + Math.sign(t - s) * 0.29, y, n]
  for (const n of [a, b]) {
    sheet(k, [p(n, 0.35), p(n, 4.42), rear(n, 4.42), rear(n, 0.35)], stone)
    sheet(k, [p(n, 4.42), p(n, 5.24), rear(n, 5.24), rear(n, 4.42)], cap)
  }
  sheet(k, [p(a, 0.35), p(a, 1.63), p(b, 1.63), p(b, 0.35)], 'castConcrete:#6d7065')
  sheet(k, [p(a, 1.63), p(a, 4.42), p(b, 4.42), p(b, 1.63)], stone)
  sheet(k, [p(a, 4.42), p(b, 4.42), rear(b, 4.42), rear(a, 4.42)], cap)
  sheet(k, [face(a, 4.42), face(b, 4.42), face(b, 5.24), face(a, 5.24)], dark)
  sheet(k, [p(a, 5.24), p(b, 5.24), rear(b, 5.24), rear(a, 5.24)], 'aggregate:#655f50')
  sheet(k, [rear(a, 0.35), rear(b, 0.35), rear(b, 5.24), rear(a, 5.24)], stone)
  k.at(s + skew * centre, 0, centre, -Math.atan2(1, skew), () => {
    const back = Math.sign(t - s)
    const width = (b - a) * Math.hypot(1, skew)
    if (back > 0) paintWall(k, width)
    k.box(0, 4.31, 0, width, 0.2, 0.18, cap)
    k.box(0, 4.7, -back * 0.35, width - 0.43, 0.64, 0.6, dark)
  })
}

// Match the 1,435 mm gauge and sleeper pitch on the ordinary railway.
function track(k: Kit, [s, n, r, , y]: Bank, [t, m, q, , h]: Bank, side: number) {
  const a = n + side * r,
    b = m + side * q,
    len = Math.hypot(t - s, b - a)
  k.at(s, y, a, Math.atan2(a - b, t - s), () => {
    const angle = Math.atan2(h - y, len),
      run = Math.hypot(len, h - y)
    const at = (x: number, z: number): P3 => [x, ((h - y) * x) / len + 0.008, z]
    const count = Math.round(len / 0.71)
    for (let i = 0; i < count; i++) {
      const x = (len * (i + 0.5)) / count
      sheet(
        k,
        [at(x - 0.11, -1.2), at(x - 0.11, 1.2), at(x + 0.11, 1.2), at(x + 0.11, -1.2)],
        'aggregate:#55483e'
      )
    }
    for (const z of [-0.7175, 0.7175]) {
      k.box(len / 2, (h - y) / 2 + 0.055, z, run, 0.091, 0.13, 'metal:#675140', 0, 0, angle)
      k.box(len / 2, (h - y) / 2 + 0.11, z, run, 0.026, 0.073, 'metal:#a39e91', 0, 0, angle)
    }
    if (s === south[0][0] || t === north.at(-1)![0]) return
    for (const up of [5.19, 5.79]) k.rod(0, up, 0, len, h - y + up, 0, 0.015, wire, 4)
  })
}

function ramp(k: Kit, a: Bank, b: Bank) {
  const section = ([s, n, r, toe, h]: Bank): P3[] => [
    [s, k.ground(s, n - toe) - 0.2, n - toe],
    [s, h, n - r - 1.52],
    [s, h, n + r + 1.52],
    [s, k.ground(s, n + toe) - 0.2, n + toe],
  ]
  const p = section(a),
    q = section(b)
  for (let i = 1; i <= 3; i++)
    sheet(k, [p[i - 1], q[i - 1], q[i], p[i]], i === 2 ? 'aggregate:#635d54' : 'grass:#778041')
}

// At either end, overlap the rising track with ground-following ballast.
// The two north rails reach w58739416 at different points. Keep the same
// paint heights as Region.ribbon so that the crossing stays flush.
function join(k: Kit, s: number, n: number, t: number, m: number) {
  const length = Math.hypot(t - s, m - n)
  k.at(s, 0, n, Math.atan2(n - m, t - s), () => {
    const strip = (r: number, half: number, y: number, tint: string, a = 0, b = length) =>
      sheet(
        k,
        [
          [a, y, r - half],
          [a, y, r + half],
          [b, y, r + half],
          [b, y, r - half],
        ],
        tint
      )
    strip(0, 1.83, -0.023, 'asphalt:#a79584')
    for (let x = 0.22; x + 0.222 < length; x += 0.71) strip(0, 1.204, -0.017, 'marking:#64564c', x, x + 0.222)
    for (const z of [-0.7175, 0.7175]) {
      strip(z, 0.078, -0.014, 'marking:#674738')
      strip(z, 0.037, -0.008, 'marking:#b3ac9e')
    }
  })
}

function mast(k: Kit, s: number, n: number, y: number, side: number) {
  // Unlike the level station approaches the bases stand on raised ballast.
  k.at(s, y, n, side === 1 ? 0 : Math.PI, () => {
    k.box(0, 2.38, 0, 0.18, 9.7, 0.19, web)
    for (const sign of [-1, 1]) k.box(sign * 0.09, 2.38, 0, 0.023, 9.7, 0.24, flange)
    k.rod(0, 6.94, 0, 0, 6.82, -3.15, 0.035, flange, 5)
    k.rod(0, 6.08, 0, 0, 5.75, -2.62, 0.031, flange, 5)
    k.rod(0, 5.74, -2.74, 0, 6.82, -3.13, 0.021, flange, 4)
    k.rod(0, 6.92, -0.13, 0, 6.9, -0.53, 0.082, wire, 6)
    k.rod(0, 5.2, -2.72, 0, 5.81, -2.6, 0.031, flange, 5)
  })
}

// Scrub on the side slopes masks part of the portal in Sutton's views.
// Keep the toe of each clump back from the towpath and jetty.
function skirt(k: Kit, a: Bank, b: Bank) {
  const rand = rng(7881114 + a[0])
  const count = Math.round((b[0] - a[0]) * 1.24)
  const leaves = ['#51693c', '#687939', '#446031'].map(foliage)
  for (const side of [-1, 1]) {
    for (let j = 0; j < count; j++) {
      const t = (j + rand()) / count
      const between = (i: number) => a[i] + t * (b[i] - a[i])
      const x = between(0),
        z = between(1),
        r = between(2) + 1.52,
        y = between(4)
      const toe = between(3)
      // Bramble forms a bank-high thicket below the masts, thinning to
      // meadow grass where the track returns to the level.
      const bush = !(j % 2) && toe - r > 1.4
      const fraction = bush ? 0.61 + rand(0.32) : rand()
      const bottom = k.ground(x, z + side * toe)
      const y0 = y + (bottom - 0.2 - y) * fraction - 0.12
      const n = z + side * (r + (toe - r) * fraction)
      if (!bush) {
        const height = 0.24 + rand(0.3)
        const tint = rand() < 0.5 ? '#788944' : '#96894f'
        clump(k, [x, y0, n], height, 0.7, tint, { seed: x, cards: 3 })
        continue
      }
      // On the steeper slopes the outer edges need to run down to
      // grade, even when the middle of the bush stands halfway up.
      const root = Math.min(bottom - 0.11, y0)
      const width = Math.min(4, 1.48 * (toe - r)),
        high = y + 0.93 + rand(2.4)
      leafyShrub(k, [x, root, n], width, high - root, leaves[j % 3], {
        seed: x,
        cards: 38,
        sides: 5,
      })
      if (side > 0 && x < 0) {
        const shoots = rng(7854023 + x)
        leafSprays(k, [x, root + (high - root) * 0.78, n], 0.93, leaves[(j + 1) % 3], shoots, 16)
        const v = z + toe + 0.69
        clump(k, [x, k.ground(x, v) - 0.06, v], 0.85, 1.8, '#92874a', { seed: x, cards: 5 })
      }
    }
  }
}

function growth(k: Kit) {
  for (const [s, n, w, h] of [
    [0, 6.12, 3.95, 4.3],
    [5.7, 6.03, 3.6, 6.94],
    [-2, -3.91, 4.25, 5.1],
    [44, 6.17, 3.95, 4.7],
    [46, -3.97, 4.03, 6.8],
  ]) {
    const look = foliage(s < 0 ? '#5c7233' : '#486734')
    leafyShrub(k, [s, 5.1, n], w, h, look, { seed: s, cards: 84, size: 0.58 })
    const spray = rng(7881114 + s)
    leafSprays(k, [s, 5.1 + h * 0.74, n], 1.09, look, spray, 23)
  }
}

export default {
  *paint(k) {
    const draw = (work: () => void) => absolute(k, () => k.at(origin[0], 0, origin[1], yaw, work))
    terrain(k, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        join(k, -61.539, -4.312, -54, -4.039)
        join(k, -61.268, -0.295, -54, 0.095)
        join(k, 88, -2.37, 105.424, -2.459)
        join(k, 88, 1.434, 110.471, 1.037)
      })
    )
    yield
    draw(() => {
      for (const [s, t] of seats) abutment(k, s, t)
      k.box(22, bed - 0.185, centre, 54, 0.37, 2 * half, 'aggregate:#564f42')
    })
    yield
    for (let i = 0; i <= 12; i++) {
      draw(() => cross(k, i))
      yield
    }
    for (const side of [-1, 1]) {
      draw(() => truss(k, side))
      yield
    }
    const line = [...south, ...north]
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i]
      draw(() => {
        const earth = i !== south.length
        if (earth) ramp(k, a, b)
        for (const side of [-1, 1]) track(k, a, b, side)
        if (earth) skirt(k, a, b)
      })
      yield
    }
    draw(() => {
      for (const [s, n, r, , h] of [south[1], south[2], north[1], north[2]])
        for (const side of [-1, 1]) mast(k, s, n + side * (r + 2.7), h, side)
      growth(k)
    })
  },
} satisfies Place
