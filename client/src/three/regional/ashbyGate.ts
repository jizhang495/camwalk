import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { driveRails, gate, gateEnds, leafLine, railHeight } from './ashbyPlan'
import { both, bow, scott as brick, dressing, iron, scottShade as shade, side, slab, worn } from './forbesParts'

// The gate from Memorial Court to the University Library and the two low
// pavilions beside it, about 1930 and probably by Sir Giles Gilbert Scott.
// List entry 1320358, quoted at
// https://gilbertscott.org/buildings/memorial-court-clare-college-cambridge
// West side: https://commons.wikimedia.org/wiki/File:Gates_to_Memorial_Court_from_UL.jpg
// (16 October 2021), Geograph 5161852 and 5162687 (October 2016, the lettered band).
// The heights of the piers and the ironwork are measured in the 2021 view, with the
// 1 m survey for the flat roofs. Two sides of each pavilion have no photograph.
const red = '#ad3529',
  joint = '#554c44',
  mossy = 'portland:#a5a295'
const wallTop = 2.68

type Side = { a: Vec2; b: Vec2; door?: [x: number, w: number, h: number]; front?: boolean }

/** A flat-roofed pavilion of grey brick under a stone coping. */
export function pavilion(k: Kit, site: Feature, sides: Side[], decorate?: (w: number) => void) {
  const level = foundationLevel(site)
  sides.forEach(({ a, b, door, front }) => {
    const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
    side(k, a, b, (w) => {
      const part = (x: number, l: number, low: number, high: number) => {
        slab(k, x, l, low, high, 0, 0.3, brick)
      }
      const course = (x: number, l: number) => {
        slab(k, x, l, 0.45, 0.68, 0.012, 0.3, dressing)
      }
      if (door) {
        const [x, d, h] = door,
          [l, r] = [x - d / 2, x + d / 2]
        for (const [from, to] of [
          [-w / 2, l],
          [r, w / 2],
        ]) {
          part((from + to) / 2, to - from, base, wallTop - 0.14)
          course((from + to) / 2, to - from)
        }
        part(x, d, h + 0.02, wallTop - 0.14)
        slab(k, x, d + 0.24, h, h + 0.16, 0.014, 0.3, dressing)
        // The door stands well back in the opening.
        slab(k, x, d, 0.02, h, -0.26, 0.04, '#2b2d2c')
        for (const s of both) k.box(x + s * (d / 2 - 0.05), h / 2, -0.22, 0.1, h, 0.08, '#3a3d3b')
        k.box(x, h / 2, -0.232, 0.03, h - 0.1, 0.02, '#1f2120')
        slab(k, x, d, base, 0.03, 0.02, 0.32, 'portland:#b6b1a5')
        // Bulkhead lamp over the lintel.
        k.box(x, h + 0.42, 0.06, 0.16, 0.24, 0.1, 'enamel:#2b2e2e')
        k.box(x, h + 0.4, 0.115, 0.11, 0.15, 0.03, '#d8d3bd')
      } else {
        part(0, w, base, wallTop - 0.14)
        course(0, w)
      }
      // Bricks on edge below the stone.
      slab(k, 0, w, wallTop - 0.14, wallTop, 0.004, 0.3, shade)
      const n = Math.round(w / 0.075)
      if (front)
        for (let i = 0; i < n; i += 2)
          k.box(((i + 0.5) / n - 0.5) * w, wallTop - 0.07, 0.006, 0.066, 0.128, 0.012, brick)
      slab(k, 0, w + 0.1, wallTop, wallTop + 0.07, 0.05, 0.4, worn)
      if (!door)
        for (let i = 0, m = Math.max(1, Math.round(w / 3.4)); i < m; i++) {
          const x = ((i + 0.5) / m - 0.5) * w
          k.box(x, 0.2, 0.004, 0.3, 0.2, 0.02, '#4d463f')
          for (let j = 0; j < 4; j++) k.box(x, 0.12 + j * 0.052, 0.014, 0.28, 0.018, 0.012, '#7b7166')
        }
      if (front) decorate?.(w)
    })
  })
  // Felt roof behind the coping, a little higher in the middle.
  const ring = sides.map(({ a }) => a)
  const middle = [0, 1].map((i) => ring.reduce((sum, p) => sum + p[i], 0) / ring.length)
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const points: [number, number, number][] = [
      [p[0], wallTop - 0.02, p[1]],
      [q[0], wallTop - 0.02, q[1]],
      [middle[0], wallTop + 0.16, middle[1]],
    ]
    const up =
      (points[1][2] - points[0][2]) * (points[2][0] - points[0][0]) -
      (points[1][0] - points[0][0]) * (points[2][2] - points[0][2])
    if (up < 0) points.reverse()
    k.tri(points[0], points[1], points[2], '#6f716c')
  })
}

/** The hospital inscription along the stone band, legible in both views of 2016. */
export function inscription(k: Kit, x: number, w: number) {
  slab(k, x, w, 0.43, 0.7, 0.022, 0.05, 'portland:#efeadd')
  k.sign(
    x,
    0.565,
    0.036,
    w - 0.12,
    0.25,
    'HERE IN THE FIRST EASTERN GENERAL HOSPITAL 70,000 CASUALTIES WERE TREATED BETWEEN 1914 & 1919',
    'transparent',
    red,
    0,
    {
      font: 'Optima,Candara,"Gill Sans","Gill Sans MT",sans-serif',
      height: 0.78,
      weight: 600,
      border: false,
      pixelsPerMetre: 220,
    }
  )
}

/** Bronze plate beside the gate. The view of 2021 shows it, but not what it says. */
export function plate(k: Kit, x: number) {
  k.box(x, 1.22, 0.008, 1.05, 0.22, 0.03, '#3f4c46')
  k.box(x, 1.22, 0.014, 1.01, 0.18, 0.03, '#55665e')
}

/** Rusticated brick pier with a stone cap and a lidded urn. */
function pier(k: Kit, x: number, z: number, w: number) {
  k.box(x, 0.06, z, w, 0.72, w, brick)
  k.box(x, 0.55, z, w + 0.02, 0.24, w + 0.02, dressing)
  k.box(x, 1.56, z, w - 0.07, 1.8, w - 0.07, joint)
  for (let i = 0; i < 6; i++) k.box(x, 0.822 + i * 0.3, z, w, 0.262, w, brick)
  k.box(x, 2.58, z, w - 0.02, 0.24, w - 0.02, dressing)
  for (const [y, h, out] of [
    [2.725, 0.05, 0.06],
    [2.78, 0.06, 0.13],
    [2.84, 0.06, 0.2],
    [2.9, 0.06, 0.02],
  ])
    k.box(x, y, z, w + out, h, w + out, worn)
  // The top sweeps in to the foot of the urn.
  for (const [y, h, r, s] of [
    [2.97, 0.1, 0.27, 0.44],
    [3.06, 0.08, 0.17, 0.27],
    [3.13, 0.07, 0.1, 0.16],
    [3.21, 0.1, 0.12, 0.085],
    [3.32, 0.12, 0.275, 0.13],
    [3.41, 0.07, 0.285, 0.275],
    [3.48, 0.08, 0.24, 0.25],
    [3.535, 0.03, 0.265, 0.265],
    [3.59, 0.08, 0.1, 0.24],
    [3.66, 0.07, 0.065, 0.09],
    [3.72, 0.06, 0.095, 0.06],
    [3.8, 0.1, 0.05, 0.1],
    [3.87, 0.05, 0.012, 0.05],
  ])
    k.cyl(x, y, z, r, s, h, mossy, r > 0.2 ? 18 : 12, 0, r > 0.4 ? Math.PI / 4 : 0)
}

/** Upright bars with spear heads, dog bars and the pierced band between two rails. */
function bars(k: Kit, l: number, r: number, z: number, top: (x: number) => number, pitch = 0.112) {
  const n = Math.max(1, Math.round((r - l) / pitch))
  for (let i = 0; i <= n; i++) {
    const x = l + ((r - l) * i) / n,
      h = top(x)
    k.box(x, (h + 0.12) / 2, z, 0.018, h - 0.06, 0.018, iron)
    k.cyl(x, h + 0.13, z, 0.002, 0.014, 0.1, iron, 4)
    k.box(x, h + 0.04, z, 0.016, 0.1, 0.016, iron)
    if (i % 2)
      for (const s of both) k.box(x + s * 0.024, h + 0.045, z, 0.012, 0.05, 0.012, iron, 0, 0, -s * 0.7)
    if (i === n) continue
    const m = x + (r - l) / n / 2
    k.box(m, 0.47, z, 0.014, 0.74, 0.014, iron)
    k.cyl(m, 0.885, z, 0.002, 0.013, 0.1, iron, 4)
    k.box(m, 0.59, z, 0.05, 0.05, 0.02, iron, 0, 0, Math.PI / 4)
  }
  const w = r - l
  for (const [y, h] of [
    [0.1, 0.035],
    [0.49, 0.026],
    [0.7, 0.026],
  ])
    k.box((l + r) / 2, y, z, w, h, 0.034, iron)
}

/** Small scrolls inside the openwork posts. */
function scroll(k: Kit, x: number, y: number, z: number, r: number, turn: number) {
  bow(k, x, y, z, r, [turn - 2.2, turn + 1.9], 8, 0.014, 0.018, iron)
}

function ironPost(k: Kit, x: number, z: number) {
  const w = gate.post.w - 0.04
  for (const s of both)
    for (const d of both) k.box(x + s * (w / 2), 1.52, z + d * 0.05, 0.034, 3.1, 0.034, iron)
  for (const y of [0.05, 0.5, 0.72, 2.16, 2.76, 2.9, 3.05]) k.box(x, y, z, w + 0.04, 0.03, 0.13, iron)
  k.box(x, 3.09, z, w + 0.12, 0.05, 0.2, iron)
  for (const [y, r, turn] of [
    [0.15, 0.056, 0],
    [0.29, 0.056, Math.PI],
    [0.41, 0.05, 0],
    [0.61, 0.045, 0],
    [0.82, 0.058, 0],
    [0.95, 0.056, Math.PI],
    [1.09, 0.056, 0],
    [1.21, 0.045, Math.PI],
    [1.6, 0.045, 0],
    [1.72, 0.056, Math.PI],
    [1.86, 0.058, 0],
    [2.02, 0.056, Math.PI],
    [2.27, 0.056, 0],
    [2.41, 0.058, Math.PI],
    [2.55, 0.056, 0],
    [2.67, 0.045, Math.PI],
  ])
    for (const s of both) scroll(k, x + s * 0.062, y, z, r, s * (Math.PI / 2) + turn * 0.5)
  // The oval in the middle of the panel.
  for (let i = 0; i < 12; i++) {
    const [a, b] = [i, i + 1].map((j) => (j * Math.PI) / 6)
    k.rod(
      x + 0.075 * Math.sin(a),
      1.4 + 0.15 * Math.cos(a),
      z,
      x + 0.075 * Math.sin(b),
      1.4 + 0.15 * Math.cos(b),
      z,
      0.007,
      iron,
      4
    )
  }
  // Finial of scrolls and leaves round a spear.
  k.box(x, 3.38, z, 0.02, 0.6, 0.02, iron)
  k.cyl(x, 3.74, z, 0.002, 0.032, 0.18, iron, 5)
  for (const s of both) {
    scroll(k, x + s * 0.1, 3.2, z, 0.06, s * 0.6)
    scroll(k, x + s * 0.075, 3.36, z, 0.05, s * 0.4)
    scroll(k, x + s * 0.045, 3.49, z, 0.034, s * 0.3)
    k.rod(x + s * 0.155, 3.13, z, x + s * 0.17, 3.36, z, 0.009, iron, 4)
    k.rod(x, 3.52, z, x + s * 0.075, 3.62, z, 0.009, iron, 4)
    k.rod(x, 3.6, z, x + s * 0.05, 3.7, z, 0.008, iron, 4)
  }
}

const railTop = 2.86
/** Top of a side screen, sweeping up from the pier to the post. */
function sweep(from: number, to: number) {
  return (x: number) => {
    const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
    return 2.36 + (railTop - 2.36) * Math.max(0, (t - 0.42) / 0.58) ** 2.4
  }
}

function screen(k: Kit, s: number) {
  const z = gate.pier.v,
    near = gate.pier.u - gate.pier.w / 2,
    far = gate.post.u + gate.post.w / 2
  const [l, r] = s < 0 ? [-near, -far] : [far, near]
  const high = sweep(s * near, s * far)
  bars(k, l, r, z, high)
  const n = 12
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => l + ((r - l) * j) / n)
    const [h, v] = [high(a), high(b)]
    k.box(
      (a + b) / 2,
      (h + v) / 2,
      z,
      Math.hypot(b - a, v - h) + 0.012,
      0.055,
      0.05,
      iron,
      0,
      0,
      Math.atan2(v - h, b - a)
    )
  }
  k.box((l + r) / 2, 2.17, z, r - l, 0.034, 0.036, iron)
  if (s > 0) return
  // Wicket for walkers and the college board beside it.
  const [w0, w1] = [-3.1, -2.22]
  for (const x of [w0, w1]) k.box(x, 1, z, 0.055, 2.02, 0.055, iron)
  k.box((w0 + w1) / 2, 2, z, w1 - w0, 0.05, 0.055, iron)
  k.box(w1 - 0.09, 1.02, z, 0.12, 0.18, 0.06, iron)
  k.box((w1 + r) / 2 + 0.01, 1.5, z + 0.03, -0.02 + r - w1, 0.2, 0.02, 'enamel:#15181a')
  k.sign((w1 + r) / 2 + 0.01, 1.525, z + 0.042, r - w1 - 0.06, 0.13, 'CLARE COLLEGE', '#15181a', '#c9b777', 0, {
    font: 'Georgia,serif',
    height: 0.62,
    weight: 600,
    border: false,
    pixelsPerMetre: 420,
  })
}

/** One tall leaf, standing open into the court. Its hinge is at the local origin. */
function leaf(k: Kit, w: number) {
  bars(k, 0.05, w - 0.04, 0, () => railTop)
  for (const y of [railTop, 2.72, 2.17]) k.box(w / 2, y, 0, w, 0.04, 0.045, iron)
  for (const x of [0.02, w - 0.02]) k.box(x, 1.5, 0, 0.05, 2.9, 0.05, iron)
  k.box(w - 0.12, 0.98, 0, 0.18, 0.12, 0.08, iron)
}

/** Piers, posts, side screens and the open leaves, on the ground of the drive. */
export function courtGate(k: Kit) {
  const [[a, b], [c, d]] = gateEnds
  const [x, z] = [(a + c) / 2, (b + d) / 2]
  rigid(k, walkHeight(x, z), () =>
    side(k, ...gateEnds, () => {
      for (const s of both) {
        pier(k, s * gate.pier.u, gate.pier.v, gate.pier.w)
        ironPost(k, s * gate.post.u, gate.pier.v)
        screen(k, s)
        const [u, v, U, V] = leafLine(s)
        k.at(u, 0, v, Math.atan2(v - V, U - u), () => leaf(k, gate.leaf.w))
      }
    })
  )
}

/** Plain railings with spear heads, on a stone kerb. */
export function gateRails(k: Kit, end: keyof typeof driveRails) {
  const [a, b] = driveRails[end],
    n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4)
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  for (let i = 0; i < n; i++) {
    const [p, q] = [at(i / n), at((i + 1) / n)]
    rigid(k, walkHeight((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), () =>
      side(k, p, q, (w) => {
        k.box(0, 0.02, 0, w, 0.24, 0.24, 'portland:#aaa69c')
        for (const y of [0.24, railHeight - 0.22]) k.box(0, y, 0, w, 0.045, 0.045, iron)
        const m = Math.round(w / 0.13)
        for (let j = 0; j < m; j++) {
          const x = ((j + 0.5) / m - 0.5) * w
          k.box(x, 1.02, 0, 0.02, railHeight - 0.24, 0.02, iron)
          k.cyl(x, railHeight - 0.05, 0, 0.002, 0.017, 0.12, iron, 4)
        }
        k.box(-w / 2, 1.05, 0, 0.055, 2.1, 0.055, iron)
        k.ball(-w / 2, 2.14, 0, 0.05, 0.05, 0.05, iron)
        if (i === n - 1) k.box(w / 2, 1.05, 0, 0.055, 2.1, 0.055, iron)
      })
    )
  }
}
