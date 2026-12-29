import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pantiles } from '../regional/memorialCourt'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { at, mix, panel, sheet, stroke, type Point } from './botolphMasonry'

export const iron = 'enamel:#28272a'
const rim = 'metal:#979891'
type Corners = [Vec2, Vec2, Vec2, Vec2]
type Caps = readonly [string, string, string]

// The eastern stands show the joints and weathered edges of the half
// rounds at eye level. Keep the single roll on the other roofs.
function crest(k: Kit, a: Point, b: Point, radius: number, caps?: Caps) {
  if (!caps) {
    k.rod(...a, ...b, radius, '#bc8063', 8)
    return
  }
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 0.392)
  const point = (t: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
  for (let i = 0; i < n; i++) {
    const tint = caps[(i + Math.floor(i / 3)) % 3]
    k.rod(...point(i / n), ...point((i + 0.983) / n), radius * (i % 2 ? 0.85 : 0.91), tint, 6)
  }
}

// The low shelters and D029 all have hipped pantiles. Take each roll
// from the true eaves to the hip instead of extruding a straight ridge.
export function tiled(k: Kit, corners: Corners, eaves: number, rise: number, tint: string, caps?: Caps) {
  const [a, b, c, d] = corners
  const l = mix(a, d, 0.5),
    r = mix(b, c, 0.5)
  const run = length(l, r)
  const mid = mix(l, r, 0.5)
  const left = at(mix(l, r, length(a, d) / (run * 2)), eaves + rise)
  const right = at(mix(r, l, length(b, c) / (run * 2)), eaves + rise)
  const [A, B, C, D] = corners.map((p) => at(mix(mid, p, 1.027), eaves))
  pantiles(k, [A, B, right, left], tint)
  pantiles(k, [C, D, left, right], tint)
  pantiles(k, [B, C, right], tint)
  pantiles(k, [D, A, left], tint)
  crest(k, left, right, 0.107, caps)
  for (const p of [A, D]) crest(k, p, left, 0.102, caps)
  for (const p of [B, C]) crest(k, p, right, 0.102, caps)
  for (const [a, b] of [
    [A, B],
    [B, C],
    [C, D],
    [D, A],
  ]) {
    const yaw = Math.atan2(a[2] - b[2], b[0] - a[0])
    const w = Math.hypot(b[0] - a[0], b[2] - a[2])
    k.at((a[0] + b[0]) / 2, eaves, (a[2] + b[2]) / 2, yaw, () => {
      k.box(0, -0.086, -0.092, w, 0.182, 0.202, iron)
      k.box(0, -0.058, 0.028, w, 0.076, 0.109, 'metal:#413c3a')
    })
  }
}

// In the dense banks of cycles the thin frame tubes and spokes can be
// drawn as strips. Keep real width on the handlebars and saddles.
function cycle(k: Kit, tint: string, low: boolean) {
  for (const centre of [-0.522, 0.522]) {
    const point = (i: number, r: number): Point => [
      centre + r * Math.cos((i * Math.PI) / 6),
      0.341 + r * Math.sin((i * Math.PI) / 6),
      0,
    ]
    for (let i = 0; i < 12; i++)
      sheet(k, point(i, 0.302), point(i, 0.342), point(i + 1, 0.342), point(i + 1, 0.302), '#282728')
    for (let i = 0; i < 6; i += 2) {
      const [x, y] = point(i, 0.307),
        [u, v] = point(i + 6, 0.307)
      stroke(k, x, y, u, v, 0.003, 0.012, rim)
    }
    panel(k, centre, 0.341, 0.014, 0.057, 0.057, rim)
  }
  stroke(k, -0.522, 0.341, -0.191, 0.792, 0.004, 0.03, tint)
  stroke(k, -0.522, 0.341, 0, 0.306, 0.004, 0.031, tint)
  stroke(k, 0, 0.306, -0.211, 0.962, 0.004, 0.043, tint)
  stroke(k, 0, 0.306, 0.341, 0.782, 0.004, 0.046, tint)
  stroke(k, 0.339, 0.782, -0.167, low ? 0.562 : 0.793, 0.004, 0.042, tint)
  stroke(k, 0.522, 0.341, 0.279, 1.037, 0.004, 0.045, tint)
  k.box(-0.21, 0.969, 0, 0.222, 0.062, 0.134, '#342c2c')
  k.box(0.276, 1.024, 0, 0.049, 0.04, 0.468, iron)
  if (low) {
    panel(k, -0.528, 0.751, 0.021, 0.386, 0.042, rim)
    stroke(k, -0.519, 0.344, -0.615, 0.748, 0.026, 0.018, rim)
  }
}

export function shelter(
  k: Kit,
  site: Feature,
  corners: Corners,
  height: number,
  rise: number,
  tint: string,
  bays: number,
  caps?: Caps
) {
  const [a, b, c, d] = corners
  tiled(k, corners, height, rise, tint, caps)
  const l = mix(a, d, 0.5),
    r = mix(b, c, 0.5),
    yaw = yawOf(l, r)
  // The flat timber lining sits on the tie beams and meets all four
  // fascia boards. The reverse of the tiles is hidden from below.
  const mid = mix(l, r, 0.5)
  const soffit = (p: Vec2) => at(mix(mid, p, 1.021), height - 0.085)
  sheet(k, soffit(a), soffit(d), soffit(c), soffit(b), '#524438')
  k.rod(...at(l, height - 0.127), ...at(r, height - 0.127), 0.048, iron)
  const level = foundationLevel(site)
  const ground = ([x, z]: Vec2) => (k.scope === 'district' ? walkHeight(x, z) - level : 0)
  for (let i = 0; i <= bays; i++) {
    const f = 0.038 + (0.924 * i) / bays
    const x = mix(a, b, f),
      y = mix(d, c, f)
    const p = mix(x, y, 0.042),
      q = mix(y, x, 0.042)
    const beam = height - 0.145
    k.rod(...at(p, beam), ...at(q, beam), 0.064, iron)
    for (const u of [p, q]) {
      const base = ground(u)
      k.box(u[0], (base + beam) / 2 - 0.082, u[1], 0.093, beam - base + 0.206, 0.093, iron, 0, yaw)
      k.box(u[0], base + 0.067, u[1], 0.159, 0.166, 0.159, iron, 0, yaw)
    }
    if (i > 0 && i < bays) {
      k.rod(...at(p, 0.656), ...at(mix(p, q, 0.379), beam), 0.036, iron)
      k.rod(...at(q, 0.656), ...at(mix(q, p, 0.379), beam), 0.036, iron)
    } else {
      for (const h of [0.403, 0.857]) k.rod(...at(p, h), ...at(q, h), 0.029, iron)
    }
  }
  // Two opposed rows, with the wheel hoops just inside the mapped
  // building. Keep the full bank visible where the footprint is solid.
  const colours = ['#485768', '#a34c34', '#3f4745', '#426854', '#878886', '#3e4f62', '#29282d']
  const n = bays * 2
  for (const s of [-1, 1]) {
    const u = s === 1 ? a : d,
      v = s === 1 ? b : c
    // A pair per hoop, right up to the edge as in the service-lane
    // photographs. Keep the wheels close to the kerb even on the wider
    // western stand, without closing off the open sides with a wall.
    const outerL = mix(u, l, 0.957 / length(u, l)),
      outerR = mix(v, r, 0.957 / length(v, r))
    for (let j = 0; j < n; j++) {
      const f = 0.038 + (0.924 * (j + 0.5)) / n
      const p = mix(outerL, outerR, f)
      const base = ground(p)
      k.at(p[0], base, p[1], yaw, () => {
        k.box(0, 0.323, s * 0.609, 0.044, 0.749, 0.046, rim)
        k.box(0, 0.686, s * 0.169, 0.044, 0.047, 0.939, rim)
        k.box(0, 0.323, -s * 0.286, 0.044, 0.749, 0.046, rim)
        for (const side of [-1, 1]) {
          const tilt = 0.1 * Math.sin(j * 2.11 + s + side)
          k.at(side * 0.325, 0, 0, (-s * Math.PI) / 2 + tilt, () => {
            cycle(k, colours[(j * 3 + 3 + s + side) % colours.length], (j + side) % 3 === 1)
          })
        }
      })
    }
  }
}
