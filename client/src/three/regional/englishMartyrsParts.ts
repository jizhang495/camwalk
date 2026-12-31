import type { Kit } from '../kit'
import {
  archLine,
  archRing,
  ashlarFace,
  block,
  foil,
  gablet,
  light,
  plate,
  reveal,
  ribbon,
  type Arch,
  type Dressing,
  type Pt,
} from './bodleyMasonry'

// Stone parts for the Church of Our Lady and the English Martyrs. Bath stone from Corsham Down,
// weathered darker on every ledge, under reddish-brown tiles.
export const stone = 'portland:#cdc4b1',
  mould = 'portland:#aba293',
  tile = 'slate:#93695a',
  oak = 'matte:#4d3a2b',
  dark = 'matte:#2a2725',
  lead = 'metal:#83898c'
export const dressed: Dressing = { stone, mould, glass: 'leaded:#4d565f' }
// Exposed stone at the belfry and spire, with darker recessed orders and drip edges.
export const towerStone = 'portland:#b9b0a1'
const recess = 'portland:#827967'
export const both = [-1, 1]

/** Regular prism or taper round an upright axis. Eight sides put a face to each side of the church. */
export function taper(
  k: Kit,
  [x, z]: Pt,
  [y, Y]: Pt,
  [r, R]: Pt,
  tint: string,
  { sides = 8, skip = [] }: { sides?: number; skip?: number[] } = {}
) {
  const at = (i: number, a: number): Pt => {
    const t = ((i + 0.5) * 2 * Math.PI) / sides
    return [x + a * Math.sin(t), z + a * Math.cos(t)]
  }
  const wide = 2 * Math.sin(Math.PI / sides)
  for (let i = 0; i < sides; i++) {
    if (skip.includes(i)) continue
    const [a, b, c, d] = [at(i, r), at(i + 1, r), at(i + 1, R), at(i, R)]
    const s = i * wide * Math.max(r, R),
      uv: Pt[] = [
        [s, y],
        [s + wide * r, y],
        [s + (wide * (r + R)) / 2, Y],
        [s + (wide * (r - R)) / 2, Y],
      ]
    ashlarFace(k, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], Y, c[1]], tint, [uv[0], uv[1], uv[2]])
    if (R > 0.02) ashlarFace(k, [a[0], y, a[1]], [c[0], Y, c[1]], [d[0], Y, d[1]], tint, [uv[0], uv[2], uv[3]])
  }
}
/** Work on each side of a prism of eight, with +Z outdoors and X from the middle of the side. */
export function sidesOf(k: Kit, [x, z]: Pt, r: number, some: number[], paint: () => void) {
  for (const i of some) k.at(x, 0, z, (i * Math.PI) / 4, () => k.at(0, 0, r * Math.cos(Math.PI / 8), 0, paint))
}

/** Square shaft under a steep cap with a knob on top. */
export function pinnacle(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  const shaft = h * 0.42
  k.box(x, y + shaft / 2, z, w, shaft, w, stone)
  k.box(x, y + shaft, z, w * 1.3, 0.12, w * 1.3, mould)
  taper(k, [x, z], [y + shaft, y + h], [w * 0.68, 0.03], stone, { sides: 4 })
  k.box(x, y + shaft + 0.45 * (h - shaft), z, w * 1.05, 0.12, w * 1.05, mould, 0, Math.PI / 4)
  k.box(x, y + h, z, 0.2, 0.2, 0.2, mould, 0, Math.PI / 4)
}

/** Stone cross on a gable or cap, in the plane of its wall. */
export function cross(k: Kit, x: number, y: number, z: number, h: number) {
  k.box(x, y + h / 2, z, 0.12, h, 0.12, mould)
  k.box(x, y + h * 0.66, z, h * 0.62, 0.12, 0.12, mould)
}

/** String course along a wall. */
export function string(k: Kit, a: number, b: number, y: number, out = 0.14, h = 0.18) {
  k.box((a + b) / 2, y, out / 2 - 0.02, Math.abs(b - a), h, out + 0.04, mould)
}

/** The tall bell-stage parapet has sunk quatrefoils. Use lozenges on the narrow aisle bands. */
export function pierced(k: Kit, a: number, b: number, y: number, h = 0.95, deep = 0.3) {
  const w = b - a,
    tall = h > 1,
    n = Math.max(1, Math.round(w / (tall ? 0.62 : 0.8)))
  k.box((a + b) / 2, y + h / 2, -deep / 2 + 0.06, w, h, deep, stone)
  for (const v of [0.04, h]) k.box((a + b) / 2, y + v, -deep / 2 + 0.08, w, 0.13, deep + 0.12, mould)
  const r = h * 0.29
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * w) / n
    if (tall) {
      plate(k, foil(x, y + h / 2, 0.3, 4, Math.PI / 4, 3), [], 0.08, 'portland:#514a42')
      continue
    }
    plate(
      k,
      [
        [x - r, y + h / 2],
        [x, y + h / 2 - r],
        [x + r, y + h / 2],
        [x, y + h / 2 + r],
      ],
      [],
      0.07,
      dark
    )
  }
}

/** Battlements along a wall. */
export function crenels(k: Kit, a: number, b: number, y: number, n: number, tint = stone, cap = mould) {
  const w = b - a,
    step = w / (2 * n - 1)
  k.box((a + b) / 2, y + 0.3, -0.12, w, 0.6, 0.3, tint)
  for (let i = 0; i < n; i++) {
    const x = a + (2 * i + 0.5) * step
    k.box(x, y + 0.9, -0.12, step, 0.6, 0.3, tint)
    k.box(x, y + 1.23, -0.12, step + 0.08, 0.1, 0.4, cap)
  }
}

/** Raised stones along both slopes of a gable, with a cross at the top. */
export function coping(k: Kit, x: number, half: number, foot: number, apex: number, top = 1.1) {
  const line: Pt[] = [
    [x - half - 0.1, foot],
    [x, apex + 0.12],
    [x + half + 0.1, foot],
  ]
  ribbon(k, line, 0.42, -0.42, 0.1, mould)
  for (const s of both) k.box(x + s * half, foot - 0.12, -0.14, 0.6, 0.42, 0.6, mould)
  if (top) cross(k, x, apex + 0.2, -0.16, top)
}

const small = 4
/** Opening of a window with its splayed order. */
export const opened = (a: Arch, drop = 0.42) => archRing(a, 0.15, drop, small)
/**
 * Pointed window of one to three lights under circles. Those beside the pavement have the depth of the
 * tracery and a hood. High ones are only seen from across the road and go without.
 */
export function traceried(k: Kit, a: Arch, lights: number, near: boolean) {
  const pitch = a.w / lights,
    spring = a.spring - (lights > 1 ? pitch * 0.3 : 0),
    apex = lights > 1 ? spring + pitch * 0.8 : a.apex - 0.08
  const holes = Array.from({ length: lights }, (_, i) =>
    archRing({ x: a.x + (i + 0.5 - lights / 2) * pitch, w: pitch - 0.12, sill: a.sill, spring, apex }, 0, 0, 2)
  )
  const rise = a.apex - apex
  if (lights === 2) holes.push(foil(a.x, apex + rise * 0.32, Math.min(pitch * 0.42, rise * 0.4), 4, 0, 2))
  if (lights === 3) {
    for (const s of both) holes.push(foil(a.x + (s * pitch) / 2, apex + pitch * 0.12, pitch * 0.36, 4, 0, 2))
    holes.push(foil(a.x, apex + pitch * 0.8, pitch * 0.32, 4, 0, 2))
  }
  const ring = archRing(a, 0, 0, small)
  reveal(k, opened(a), ring, 0, 0.32, stone, 0.62)
  plate(k, ring, holes, -0.32, stone)
  if (near) for (const h of holes) reveal(k, h, h, -0.32, 0.12, stone, 0.62)
  plate(k, ring, [], near ? -0.44 : -0.38, dressed.glass)
  if (near) ribbon(k, archLine(a, 0.23, small), 0.14, -0.02, 0.1, mould)
}

/** Six west lights with two larger enclosing arches and a central wheel. */
export function greatTracery(k: Kit, a: Arch) {
  const pitch = a.w / 6,
    spring = a.spring - 0.42
  const bar = (line: Pt[], width: number, z: number) => ribbon(k, line, width, -0.63, z, mould)
  plate(k, archRing(a), [], -0.63, dressed.glass)
  reveal(k, archRing(a), archRing(a), -0.5, 0.13, mould)
  for (let i = -2; i <= 2; i++) {
    const x = a.x + i * pitch
    bar(
      [
        [x, a.sill],
        [x, i === 0 ? a.spring : spring],
      ],
      i === 0 ? 0.16 : 0.1,
      -0.47
    )
  }
  for (let i = -3; i < 3; i++)
    bar(
      archLine({ ...a, x: a.x + (i + 0.5) * pitch, w: pitch, spring, apex: spring + 0.83 }, 0, 4),
      0.09,
      -0.48
    )
  for (const s of both) {
    bar(archLine({ ...a, x: a.x + s * pitch * 1.5, w: pitch * 3, apex: a.spring + 1.9 }, 0, 5), 0.13, -0.42)
    const x = a.x + s * pitch * 1.5
    const trefoil = foil(x, a.spring + 0.9, 0.53, 3, Math.PI / 2, 4)
    bar([...trefoil, trefoil[0]], 0.085, -0.44)
    bar(
      [
        [x, a.spring + 0.37],
        [x, a.spring + 0.65],
      ],
      0.095,
      -0.46
    )
    bar(
      [
        [x, a.spring + 1.37],
        [x, a.spring + 1.9],
      ],
      0.095,
      -0.46
    )
  }
  const wheel = foil(a.x, a.spring + 2.03, 0.81, 6, 0, 3)
  bar([...wheel, wheel[0]], 0.12, -0.4)
  for (const s of both)
    bar(
      [
        [a.x + s * 0.41, a.spring + 2.59],
        [a.x + s * 0.93, a.spring + 3.23],
        [a.x + s * 1.47, a.spring + 3.36],
      ],
      0.1,
      -0.45
    )
}

const circle = (x: number, y: number, r: number, n: number): Pt[] =>
  Array.from({ length: n }, (_, i): Pt => {
    const t = (i * 2 * Math.PI) / n
    return [x + r * Math.cos(t), y + r * Math.sin(t)]
  })
export const roseHole = (x: number, y: number, r: number) => circle(x, y, r + 0.2, 20)
/** Round window of a transept: eight petals round a middle, set in a splayed ring. */
export function rose(k: Kit, x: number, y: number, r: number) {
  const inner = circle(x, y, r, 20)
  reveal(k, roseHole(x, y, r), inner, 0, 0.4, stone, 0.66)
  const petals = Array.from({ length: 8 }, (_, i) => {
    const t = ((i + 0.5) * Math.PI) / 4
    return foil(x + r * 0.67 * Math.cos(t), y + r * 0.67 * Math.sin(t), r * 0.235, 3, t, 3)
  })
  plate(k, inner, [foil(x, y, r * 0.36, 6, 0, 2), ...petals], -0.4, stone)
  plate(k, inner, [], -0.55, dressed.glass)
  ribbon(k, [...circle(x, y, r + 0.28, 20), [x + r + 0.28, y]], 0.16, -0.02, 0.1, mould)
}

/** Recessed three-register frieze below the bell stage. */
export const grilleHole: Pt[] = [
  [-2.62, 20.15],
  [2.62, 20.15],
  [2.62, 22.4],
  [-2.62, 22.4],
]
export function grille(k: Kit) {
  reveal(k, grilleHole, grilleHole, 0, 0.23, mould)
  plate(k, grilleHole, [], -0.23, 'portland:#514a42')
  for (let i = -3; i <= 3; i++) block(k, i * 0.655, 20.15, 22.4, 0.079, -0.23, 0.025, recess)
  for (const y of [20.9, 21.65]) k.box(0, y, -0.1, 5.24, 0.09, 0.22, mould)
  for (const y of [20.08, 22.47]) k.box(0, y, 0.036, 5.34, 0.14, 0.16, recess)
}

/** The lower bell panels have lozenges. Sloping timber louvres fill only the upper tier. */
function bellScreen(k: Kit, a: Arch, middle: number) {
  const pitch = (a.w - 0.04) / 4,
    step = (middle - 0.25 - a.sill) / 7
  // Clip the crossing strips to the field behind the cusped stone openings.
  for (const s of both)
    for (let j = -3; j < 7; j++) {
      const u = Math.max(0, -j),
        v = Math.min(4, 7 - j)
      const x = a.x + s * (u - 2) * pitch,
        y = a.sill + (j + u) * step
      const X = a.x + s * (v - 2) * pitch,
        Y = a.sill + (j + v) * step
      plate(
        k,
        [
          [x, y - 0.04],
          [X, Y - 0.04],
          [X, Y + 0.04],
          [x, y + 0.04],
        ],
        [],
        -0.5 + s * 0.016,
        recess
      )
    }
  const l = a.x - a.w / 2 + 0.026,
    r = a.x + a.w / 2 - 0.026
  for (let i = 0; i < 12; i++) {
    const y = middle + 0.08 + (i * (a.spring - middle - 0.24)) / 12
    const wood = 'matte:#51483e'
    k.tri([l, y, -0.47], [r, y, -0.47], [r, y + 0.14, -0.6], wood)
    k.tri([l, y, -0.47], [r, y + 0.14, -0.6], [l, y + 0.14, -0.6], wood)
  }
}

/** Paired trefoils in two tiers under a pierced head and hood mould. */
export function belfry(k: Kit, a: Arch, middle: number) {
  const half = a.w / 4
  const holes = both.map((s) =>
    light(a.x + s * half, a.w / 2 - 0.11, a.sill + 0.1, middle - 0.72, middle - 0.08)
  )
  // The upper arch is open around the slender cusps. Carry the central mullion up to their springing.
  holes.push(archRing({ ...a, w: a.w - 0.14, sill: middle + 0.07, apex: a.apex - 0.16 }))
  reveal(k, archRing(a, 0.15, 0.3), archRing(a), 0, 0.42, mould, 0.58)
  plate(k, archRing(a, 0.012, 0.012), holes, -0.42, recess)
  plate(k, archRing(a), [], -0.62, dark)
  bellScreen(k, a, middle)
  block(k, a.x, middle + 0.04, a.spring - 0.49, 0.095, -0.46, -0.395, mould)
  for (const s of both) {
    const head = light(a.x + s * half, a.w / 2, middle, a.spring - 0.52, a.spring + 0.15)
    ribbon(k, head.slice(2), 0.075, -0.46, -0.39, mould)
  }
  const eye = foil(a.x, a.spring + 0.57, 0.58, 4, Math.PI / 4, 3)
  ribbon(k, [...eye, eye[0]], 0.07, -0.46, -0.38, recess)
  const hood = archLine(a, 0.21)
  ribbon(
    k,
    [[hood[0][0], a.sill - 0.28], ...hood, [hood[hood.length - 1][0], a.sill - 0.28]],
    0.12,
    -0.02,
    0.14,
    mould
  )
  for (const s of both) k.box(a.x + s * (a.w / 2 + 0.21), a.spring - 0.04, 0.075, 0.21, 0.2, 0.23, recess)
}

/** The paired blind lights stand above a projecting sill on each setback of the tower. */
export function towerPier(k: Kit, x: number, base: number, top: number, out: number, rise: number) {
  block(k, x, base, top, 1.05, -0.05, out, base > 14 ? towerStone : stone)
  const sill = top - 1.64
  k.box(x, sill, out / 2 + 0.035, 1.21, 0.14, out + 0.19, mould)
  gablet(k, x, 1.05, top, rise, out, mould)
  for (const s of both) {
    const centre = x + s * 0.195
    plate(k, light(centre, 0.325, sill + 0.07, top - 0.22, top + 0.14), [], out + 0.014, recess)
    plate(k, light(centre, 0.3, top - 0.26, top - 0.21, top + 0.11), [], out + 0.03, dark)
  }
  ribbon(
    k,
    [
      [x - 0.55, top - 0.23],
      [x, top + rise * 0.84],
      [x + 0.55, top - 0.23],
    ],
    0.11,
    out - 0.05,
    out + 0.13,
    mould
  )
}

export const portalHole = (a: Arch) => archRing(a, 0.75, 0)
// The main Hills Road portal has two segmental openings under a single
// pointed head. Keep the stone trumeau between the two paths through it.
function towerDoors(k: Kit, a: Arch) {
  const { w, x, spring, sill } = a
  const inner = 0.218,
    outer = w * 0.5
  const width = outer - inner
  const edge = (u: number): Pt[] =>
    Array.from({ length: 9 }, (_, i) => {
      const t = (i - 4) / 4
      return [u - t * (width / 2), 2.365 + 0.218 * (1 - t * t)]
    })
  for (const s of both) {
    const centre = x + (s * (inner + outer)) / 2
    const head = edge(centre)
    const fill: Pt[] = [[centre - width / 2, spring], [centre + width / 2, spring], ...head]
    plate(k, fill, [], -0.898, stone)
    plate(k, fill, [], -1.044, stone)
    ribbon(k, head, 0.089, -1.048, -0.853, mould)
    ribbon(
      k,
      head.map(([u, y]) => [u, y + 0.087]),
      0.051,
      -0.881,
      -0.814,
      stone
    )
    // Oak leaves swung inwards with iron scroll straps.
    k.at(x + s * outer, 0, -0.948, Math.PI / 2, () => {
      const door: Pt[] = [[0, sill], [width, sill], ...edge(width / 2)]
      for (const t of both) plate(k, door, [], t * 0.039, 'weatheredOak:#68462d')
      k.box(width - 0.039, (sill + 2.36) / 2, 0, 0.076, 2.36 - sill, 0.087, oak)
      for (const y of [0.721, 1.813]) {
        k.box(width * 0.429, y, -s * 0.04, width * 0.82, 0.037, 0.024, dark)
        for (const t of both) {
          const curl: Pt[] = Array.from({ length: 11 }, (_, i) => {
            const angle = i * 0.46
            return [width * 0.421 + 0.195 * Math.sin(angle), y + t * 0.138 * (1 - Math.cos(angle))]
          })
          ribbon(k, curl, 0.025, -s * 0.041 - 0.016, -s * 0.041 + 0.016, dark)
        }
      }
    })
  }
  k.box(x, (spring + sill) / 2, -0.938, inner * 2, spring - sill, 0.312, stone)
  k.cyl(x, 1.068, -0.743, 0.087, 0.119, 1.831, mould, 8)
  k.cyl(x, 2.017, -0.708, 0.209, 0.095, 0.243, mould, 8)
  k.cyl(x, 2.579, -0.699, 0.119, 0.207, 0.928, stone, 8)
  k.cyl(x, 3.09, -0.696, 0.093, 0.096, 0.209, stone, 8)
  k.cyl(x, 3.367, -0.693, 0.116, 0.261, 0.323, mould, 8)
  plate(k, foil(x, 4.139, 0.319, 6, 0, 3), [], -0.866, mould)
  for (const s of both)
    for (let i = 0; i < 3; i++) {
      const u = x + s * (0.391 + i * 0.227)
      plate(k, foil(u, 3.791 - i * 0.164, 0.121, 4, 0, 2), [], -0.864, recess)
    }
}

/** Deep doorway under a gablet: three orders, oak leaves and a carved head. */
export function portal(k: Kit, a: Arch, top: number, { open = false } = {}) {
  for (const [i, out] of [0.75, 0.5, 0.25].entries()) {
    const z = -0.32 * i
    reveal(k, archRing(a, out, 0), archRing(a, out - 0.25, 0), z, 0.32, stone, 0.72)
    ribbon(k, archLine(a, out - 0.06), 0.1, z - 0.06, z + 0.07, mould)
  }
  const line = archLine(a, 0)
  plate(k, [[a.x + a.w / 2, a.spring], ...line.slice(1, -1), [a.x - a.w / 2, a.spring]], [], -0.9, mould)
  if (open) towerDoors(k, a)
  else {
    for (const s of both) {
      k.box(a.x + (s * a.w) / 4, (a.sill + a.spring) / 2, -0.93, a.w / 2 - 0.03, a.spring - a.sill, 0.08, oak)

      const centre = a.x + (s * a.w) / 4
      for (const height of [0.25, 0.75]) {
        const y = a.sill + height * (a.spring - a.sill)
        k.box(centre, y, -0.87, a.w / 2 - 0.2, 0.061, 0.039, dark)
        for (const t of both) {
          const scroll: Pt[] = Array.from({ length: 10 }, (_, i) => {
            const angle = i * 0.47
            return [centre + s * (0.141 - 0.261 * Math.sin(angle)), y + t * 0.196 * (1 - Math.cos(angle))]
          })
          ribbon(k, scroll, 0.041, -0.879, -0.836, dark)
        }
      }
    }
    k.box(a.x, (a.sill + a.spring) / 2, -0.86, 0.14, a.spring - a.sill, 0.12, mould)
    // Statue between the leaves
    k.box(a.x, a.spring + 0.35, -0.74, 0.36, 1, 0.26, stone)
  }
  const half = a.w / 2 + 0.95
  const hood = archLine(a, 0.78)
  plate(
    k,
    [
      [a.x + half, a.spring + 0.9],
      [a.x, top],
      [a.x - half, a.spring + 0.9],
      ...hood
        .slice()
        .reverse()
        .filter(([, y]) => y > a.spring + 0.9),
    ],
    [foil(a.x, a.apex + (top - a.apex) * 0.5, 0.2)],
    0.24,
    stone
  )
  ribbon(
    k,
    [
      [a.x - half - 0.1, a.spring + 0.85],
      [a.x, top + 0.1],
      [a.x + half + 0.1, a.spring + 0.85],
    ],
    0.24,
    0,
    0.36,
    mould
  )
  k.box(a.x, top + 0.55, 0.18, 0.3, 0.95, 0.24, stone)
}

/** Niche with a figure in it. */
export function figure(k: Kit, x: number, y: number, h: number) {
  plate(k, light(x, h * 0.42, y, y + h * 0.72, y + h), [], 0.015, dark)
  k.box(x, y + h * 0.38, 0.06, h * 0.2, h * 0.7, 0.12, stone)
  k.box(x, y - 0.04, 0.07, h * 0.44, 0.1, 0.16, mould)
}

/** The bracket projects diagonally from the corner. The dark gable is visible between the two dials. */
export function clock(k: Kit, x: number, y: number, z: number) {
  const navy = 'enamel:#293542'
  // Nearly diagonal, with the west dial seen obliquely from Regent Street.
  k.at(x, y, z, 0.71, () => {
    const out = 1.88
    k.box(0, 0, out, 1.04, 2.22, 2.2, navy)
    k.rod(-0.554, 0, out, 0.554, 0, out, 1.065, 'matte:#434443', 24)
    for (const h of [-1.13, 1.13]) k.box(0, h, out, 1.18, 0.11, 2.36, navy)
    for (let i = 0; i < 5; i++) {
      const reach = 2.94 - i * 0.5
      k.box(0, -1.39 - i * 0.425, reach / 2, 0.92 - i * 0.085, 0.43, reach, recess)
    }
    for (const s of both) {
      k.box(s * 0.31, 1.47, out, 0.93, 0.085, 2.41, navy, 0, 0, -s * 0.78)
      k.at(0, 0, out + s * 1.1, s > 0 ? 0 : Math.PI, () => {
        plate(
          k,
          [
            [-0.59, 1.17],
            [0.59, 1.17],
            [0, 1.77],
          ],
          [],
          0,
          navy
        )
        plate(k, light(0, 0.69, -0.94, 0.39, 0.95), [], 0.015, 'enamel:#111821')
      })
      k.at(s * 0.56, 0, out, (s * Math.PI) / 2, () => {
        plate(k, circle(0, 0, 1.01, 24), [], 0, 'enamel:#e0e5df')
        for (let i = 0; i < 12; i++) {
          const t = (i * Math.PI) / 6
          const tick = (d: number, w: number): Pt => [
            d * Math.sin(t) + w * Math.cos(t),
            d * Math.cos(t) - w * Math.sin(t),
          ]
          plate(
            k,
            [tick(0.7, -0.073), tick(0.7, 0.073), tick(0.97, 0.056), tick(0.97, -0.056)],
            [],
            0.015,
            navy
          )
        }
        k.box(0.16, 0.18, 0.026, 0.105, 0.57, 0.02, dark, 0, 0, -0.72)
        k.box(-0.1, 0.3, 0.033, 0.09, 0.78, 0.02, dark, 0, 0, 0.32)
      })
    }
  })
}
