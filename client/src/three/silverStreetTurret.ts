import type { Kit } from './kit'
import { limestone } from './limestone'
import { light, plate, reveal, ribbon, type Pt } from './regional/bodleyMasonry'

// West end of the Silver Street wall of w148215563. Local X starts at
// Essex, positive Z faces the road. Measure against the existing 3.65 m
// tower. Dave Hitchborne, 16 October 2010, https://www.geograph.org.uk/photo/2155149
// The upper windows and gable are estimates from Ethan Doyle White's wider view.
// https://commons.wikimedia.org/wiki/File:Queens%27_College%2C_Cambridge_%28South_Face_-_04%29.jpg
const warm = 'brick:#cbb9c8:#a19c95:1'
const damp = 'brick:#a19196:#746b67:0.92'
const archStone = limestone('#d4c4a7', 0.12)
const splay = limestone('#c3ad88', 0.35)
const weathered = limestone('#b4a68d', 0.52)
const iron = 'metal:#303237'
const glass = 'leaded:#43474d'
const rect = (x: number, w: number, bottom: number, top: number): Pt[] => [
  [x - w / 2, bottom],
  [x + w / 2, bottom],
  [x + w / 2, top],
  [x - w / 2, top],
]

type Opening = {
  x: number
  bottom: number
  spring: number
  radius: number
  rise: number
  lights: number
}

// The turret head rises slightly less than a semicircle. Parallel orders
// share the same ray angles so the reveals can turn through the springing.
function arch(a: Opening, inset = 0, lift = inset) {
  const { x, bottom, spring, radius, rise } = a
  const r = radius - inset
  const loop: Pt[] = [
    [x - r, bottom + lift],
    [x + r, bottom + lift],
  ]
  const n = radius < 0.3 ? 10 : 24
  for (let j = 0; j <= n; j++) {
    const angle = (Math.PI * j) / n
    loop.push([x + r * Math.cos(angle), spring + (rise - inset) * Math.sin(angle)])
  }
  return loop
}

// Radial headers over the broad arch and the narrow light. Pointing is
// continuous behind the brick wedges, with the bed aligned across each face.
function headers(k: Kit, a: Pick<Opening, 'x' | 'radius' | 'rise' | 'spring'>, thick: number, span = Math.PI) {
  const { x, radius, rise, spring } = a
  const n = Math.round((span * (radius + thick / 2)) / 0.089)
  const angle = (i: number) => (Math.PI - span) / 2 + (span * i) / n
  const at = (i: number, d: number, z: number): [number, number, number] => [
    x + (radius + d) * Math.cos(angle(i)),
    spring + (rise + d) * Math.sin(angle(i)),
    z,
  ]
  for (let i = 0; i < n; i++) {
    const p = at(i, 0, 0.006),
      q = at(i, thick, 0.006),
      r = at(i + 1, thick, 0.006),
      s = at(i + 1, 0, 0.006)
    k.tri(p, q, r, weathered)
    k.tri(p, r, s, weathered)
    const u = at(i + 0.061, 0.005, 0.014),
      v = at(i + 0.061, thick, 0.014)
    const w = at(i + 0.939, thick, 0.014),
      t = at(i + 0.939, 0.005, 0.014)
    // Match homeFinish.soldiers: odd UV rows are stretchers after the Y flip.
    // Stay inside the beds too, as these wedges already have modelled joints.
    const start = ((i * 5) % 13) * (3 / 13) + 0.013
    const end = start + Math.min(thick, 0.196)
    const row = (((i * 7) % 20) * 2 + 1) * (3 / 40) + 0.0075
    k.tri(u, v, w, warm, [
      [start, row],
      [end, row],
      [end, row + 0.06],
    ])
    k.tri(u, w, t, warm, [
      [start, row],
      [end, row + 0.06],
      [start, row + 0.06],
    ])
  }
}

function tracery(k: Kit, a: Opening, tower: boolean) {
  const { x, bottom, spring, radius, rise, lights } = a
  const depth = tower ? 0.222 : 0.098
  const bevel = tower ? 0.18 : 0.125
  const outer = arch(a)
  const step = arch(a, 0.062)
  const inner = arch(a, bevel)
  reveal(k, outer, step, 0, 0.038, archStone)
  reveal(k, step, inner, -0.038, depth - 0.038, splay)
  const pitch = (2 * (radius - bevel)) / lights
  const holes: Pt[][] = []
  const sill = bottom + bevel + 0.051
  for (let j = 0; j < lights; j++) {
    const at = x + (j - (lights - 1) / 2) * pitch
    const top = spring + (rise - bevel) * (lights === 1 ? 0.8 : 0.59)
    const opening = light(at, pitch - 0.095, sill, spring - 0.027, top, tower ? 0.095 : 0.18)
    holes.push(opening)
    if (tower) {
      // Both paired lights have a fine rolled stone edge and a single
      // narrow vertical bar, unlike the diamond lead in the stair slit.
      ribbon(k, [...opening.slice(1), opening[0]], 0.043, -depth - 0.012, -depth + 0.018, splay)
      k.box(at, (top + sill) / 2, -depth - 0.06, 0.014, top - sill, 0.017, iron)
    }
  }
  for (let j = 1; j < lights; j++) {
    const mid = x + (j - lights / 2) * pitch
    const y = spring + (rise - bevel) * 0.48
    holes.push([
      [mid - 0.125, y + 0.117],
      [mid, y - 0.049],
      [mid + 0.125, y + 0.117],
    ])
  }
  plate(k, inner, holes, -depth, tower ? weathered : archStone)
  const back = tower ? 0.075 : 0.052
  for (const h of holes) reveal(k, h, h, -depth, back, splay)
  plate(k, inner, [], -depth - back, tower ? 'glass:#181e20' : glass)
  k.box(
    x,
    sill + (spring - sill) * (tower ? 0.96 : 0.81),
    0.007 - depth - back,
    2 * (radius - bevel) - 0.02,
    0.021,
    0.013,
    iron
  )
}

function casement(k: Kit, x: number, w: number, bottom: number, top: number, one = false) {
  const inner = rect(x, w - 0.27, bottom + 0.14, top - 0.14)
  reveal(k, rect(x, w, bottom, top), rect(x, w - 0.13, bottom + 0.066, top - 0.063), 0, 0.015, archStone)
  reveal(k, rect(x, w - 0.13, bottom + 0.066, top - 0.063), inner, -0.015, 0.123, weathered)
  if (one) {
    const lancet = light(x, w - 0.365, bottom + 0.176, top - 0.533, top - 0.234)
    plate(k, inner, [lancet], -0.138, archStone)
    reveal(k, lancet, lancet, -0.138, 0.044, splay)
    plate(k, lancet, [], -0.182, glass)
    return
  }
  // South Face 04 shows a blind segmental relieving arch in the brickwork
  // above each square head, with a separate sloping stone sill below.
  const halfAngle = 0.72
  const radius = (w * 0.38) / Math.sin(halfAngle)
  const spring = top + 0.14 - radius * Math.cos(halfAngle)
  headers(k, { x, radius, spring, rise: radius }, 0.174, 2 * halfAngle)
  k.box(x, bottom - 0.022, 0.018, w + 0.076, 0.072, 0.121, weathered, 0.16)
  plate(k, inner, [], -0.138, 'glass:#434d56')
  const h = top - bottom - 0.28
  k.box(x, (top + bottom) / 2, -0.079, 0.107, h, 0.139, splay)
  for (let i = 1; i < 6; i++) k.box(x, bottom + 0.14 + (i * h) / 6, -0.118, w - 0.27, 0.026, 0.029, iron)
  for (const s of [-1, 1]) k.box(x + s * (w - 0.27) * 0.26, (top + bottom) / 2, -0.122, 0.021, h, 0.022, iron)
}

// Carry the same brick UVs to the paving. Deposits are strongest by the
// drain and tail off gradually below the sill, without a straight tide line.
const base = 0.45
function footing(k: Kit, left: number, right: number, foot: number) {
  const n = Math.ceil((right - left) / 0.65)
  const shade = (i: number) => (i === 0 ? 0.36 : 0.62 + 0.12 * Math.sin(2.28 * i))
  for (let i = 0; i < n; i++) {
    const a = left + ((right - left) * i) / n
    const b = left + ((right - left) * (i + 1)) / n
    k.tri([a, foot, 0], [b, foot, 0], [b, base, 0], warm, undefined, [shade(i), shade(i + 1), 1])
    k.tri([a, foot, 0], [b, base, 0], [a, base, 0], warm, undefined, [shade(i), 1, 1])
  }
}

function turret(k: Kit, foot: number) {
  const main: Opening = { x: 1.832, bottom: 0.523, spring: 1.583, radius: 0.744, rise: 0.66, lights: 2 }
  const slit: Opening = { x: 1.73, bottom: 3.059, spring: 3.458, radius: 0.2, rise: 0.193, lights: 1 }
  const top = rect(1.69, 0.87, 11.47, 12.75)
  footing(k, -0.023, 3.629, foot)
  plate(k, rect(1.803, 3.652, base, 13.058), [arch(main), arch(slit), top], 0, warm)
  headers(k, main, 0.226)
  tracery(k, main, true)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const w = i === 1 ? 0.052 : 0.152
      const h = (main.spring - main.bottom) / 3
      k.box(
        main.x + s * (main.radius + w / 2),
        main.bottom + (i + 0.5) * h,
        0.002,
        w,
        h - 0.003,
        0.034,
        i === 0 ? splay : archStone
      )
    }
  }
  headers(k, slit, 0.13)
  const rim = arch(slit, 0.047)
  reveal(k, arch(slit), rim, 0, 0.17, damp)
  plate(k, rim, [], -0.17, 'leaded:#20242a')
  k.box(slit.x, slit.bottom - 0.025, 0.003, 0.435, 0.047, 0.043, weathered)
  casement(k, 1.69, 0.87, 11.47, 12.75, true)
  // Horizontal offset between the stair face and the Essex return.
  k.cyl(-0.031, (11.14 + foot) / 2, 0.065, 0.061, 0.061, 11.14 - foot, iron, 8)
  for (const y of [0.59, 2.02, 2.94, 5.79, 8.06, 10.92]) k.cyl(-0.031, y, 0.065, 0.082, 0.08, 0.06, iron, 8)
}

function gable(k: Kit, foot: number) {
  const arches: Opening[] = [
    { x: 5.15, bottom: 5.33, spring: 6.71, radius: 0.7, rise: 0.66, lights: 2 },
    { x: 9.48, bottom: 5.52, spring: 6.86, radius: 1.21, rise: 0.926, lights: 3 },
    { x: 12.96, bottom: 5.49, spring: 6.93, radius: 0.525, rise: 0.52, lights: 1 },
    { x: 5.39, bottom: 8.24, spring: 9.03, radius: 0.57, rise: 0.56, lights: 1 },
    { x: 9.27, bottom: 8.56, spring: 9.68, radius: 0.931, rise: 0.81, lights: 2 },
  ]
  const lower = [
    [5.16, 1.54, 2.41, 4.44],
    [9.98, 2.04, 2.48, 4.74],
    [12.72, 1.85, 2.07, 4.36],
  ] as const
  footing(k, 3.62, 14.332, foot)
  plate(
    k,
    [
      [3.62, base],
      [14.332, base],
      [14.332, 9.104],
      [8.976, 12.442],
      [3.62, 9.104],
    ],
    [...arches.map((a) => arch(a)), ...lower.map(([x, w, y, h]) => rect(x, w, y, h))],
    0,
    warm
  )
  for (const a of arches) {
    tracery(k, a, false)
    headers(k, a, 0.19)
  }
  for (const [x, w, y, h] of lower) casement(k, x, w, y, h)
  k.box(14.291, 4.51, -0.065, 0.105, 9.1, 0.172, warm)
}

/** In the Silver Street frame shared with the existing crenels and quoins. */
export function silverStreetTurret(k: Kit, foot: number) {
  // The solid rear wall ends behind the panes, including the deep paired
  // light. Return both cheeks to the existing street face at Z 0.357.
  k.box(1.803, 6.545 + foot / 2, -1.535, 3.652, 13.115 - foot, 3.084, warm)
  for (const x of [0, 3.605]) k.box(x, 6.529 + foot / 2, 0.171, 0.046, 13.058 - foot, 0.35, warm)
  k.at(0, 0, 0.357, 0, () => turret(k, foot))
  k.at(0, 0, 0.186, 0, () => gable(k, foot))
}
