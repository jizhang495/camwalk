import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { vet } from './clarendonPlan'
import { coat } from './clarendonParts'
import { chimney, gault, plainLight, red, slates } from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { houseSash, panelledDoor } from './jesusLaneHouses'
import { both, brick, downpipe, onFront, pipe, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// 28 Clarendon Street, the veterinary surgery at the corner of Earl Street.
// https://www.geograph.org.uk/photo/3951684 (19 February 2014), the cream paint and the door
// https://www.geograph.org.uk/photo/6955832 (2 September 2021), both fronts in white
// https://www.geograph.org.uk/photo/8450292 (21 August 2026), window boxes with flowers
// https://www.geograph.org.uk/photo/710724 (22 February 2008), the hanging sign
// Eaves and roof follow the 2022 height survey, windows were scaled from the photographs.
const { cut, proud, low } = vet
const trim = '#f3f1ea',
  scarlet = 'enamel:#b3262c',
  deep = 'enamel:#6d1318',
  top = 5.95,
  band = low
const tones = ['#5b7a3e', '#6f8f4a', '#4c6a35']
const blooms = ['#c23b44', '#d98aa8', '#f0e6d8', '#8c6ab0', '#d9632f']

/** Timber window of tall lights with small panes along the top. */
function lights(k: Kit, o: Opening, n: number) {
  const { x, w, sill, head, depth } = o,
    z = -depth,
    h = head - sill,
    split = sill + h * 0.66
  panel(k, x, (sill + head) / 2, z, w, h, 'glass:#4a565c', 1, 0.75)
  for (const s of both) k.box(x + s * (w / 2 - 0.035), (sill + head) / 2, z + 0.05, 0.07, h, 0.1, trim)
  for (const y of [sill + 0.04, head - 0.035]) k.box(x, y, z + 0.05, w - 0.12, 0.075, 0.1, trim)
  k.box(x, split, z + 0.045, w - 0.12, 0.075, 0.1, trim)
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * (w - 0.06), (sill + head) / 2, z + 0.045, 0.065, h - 0.14, 0.09, trim)
  // Pale blinds in the lower lights.
  for (let i = 0; i < n; i++)
    panel(k, x + ((i + 0.5) / n - 0.5) * (w - 0.06), sill + h * 0.33, z + 0.012, (w - 0.06) / n - 0.1, h * 0.56, i % 3 === 1 ? '#8d9698' : '#a5adac', 0.95, 0.75)
  k.box(x, sill - 0.045, 0.06 - depth / 2, w + 0.16, 0.09, depth + 0.16, trim)
}

function redDoor(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    z = -depth
  for (const s of both) k.box(x + s * (w / 2 - 0.03), (sill + head) / 2, z + 0.045, 0.06, head - sill, 0.1, trim)
  k.box(x, head - 0.03, z + 0.045, w, 0.06, 0.1, trim)
  k.box(x, sill + 2.02, z + 0.04, w, 0.05, 0.09, trim)
  panel(k, x, (sill + 2.04 + head) / 2, z + 0.02, w - 0.1, head - sill - 2.06, 'glass:#30393c')
  panelledDoor(k, x, sill + 0.02, w - 0.12, 1.98, z, scarlet, [[0.06, 0.42]], deep)
  // Glazed upper half in small panes.
  panel(k, x, sill + 1.38, z + 0.036, w - 0.36, 0.95, 'glass:#39434b')
  for (const u of [-1, 0, 1]) k.box(x + u * (w - 0.36) * 0.5, sill + 1.38, z + 0.045, 0.03, 0.98, 0.02, scarlet)
  for (const v of [-0.48, -0.16, 0.16, 0.48]) k.box(x, sill + 1.38 + v, z + 0.045, w - 0.34, 0.03, 0.02, scarlet)
  k.box(x + w / 2 - 0.17, sill + 0.98, z + 0.06, 0.03, 0.14, 0.04, 'metal:#c9a75c')
  k.box(x, sill - 0.06, 0.05, w + 0.16, 0.16, 0.36, 'stone:#a9a191')
}

/** Planted box on a window sill. */
function flowers(k: Kit, x: number, y: number, w: number, seed: number) {
  k.box(x, y + 0.02, 0.15, w, 0.18, 0.18, '#4b4038')
  const n = Math.round(w / 0.17)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) / n - 0.5) * w,
      s = (i * 5 + seed * 3) % 7
    k.ball(u, y + 0.15 + 0.02 * (s % 3), 0.17, 0.11, 0.1, 0.12, 'foliage:' + tones[s % 3])
    k.ball(u + 0.03, y + 0.2 + 0.02 * (s % 4), 0.21, 0.055, 0.05, 0.055, blooms[(s + seed) % 5])
    if (s % 2) k.ball(u, y - 0.03, 0.26, 0.07, 0.12, 0.05, 'foliage:' + tones[(s + 1) % 3])
  }
}

/** The board over the street: a dog and a cat leaping over a green hill. */
function signboard(k: Kit, x: number, y: number) {
  const iron = 'metal:#232425'
  k.box(x, y + 1.42, 0.03, 0.04, 0.75, 0.04, iron)
  k.box(x, y + 1.32, 0.52, 0.035, 0.035, 1.02, iron)
  k.rod(x, y + 1.72, 0.05, x, y + 1.34, 0.7, 0.012, iron, 5)
  k.box(x, y + 0.66, 0.58, 0.05, 1.2, 0.78, '#a86a35')
  for (const s of both) {
    const yaw = (s * Math.PI) / 2
    k.at(x + s * 0.027, y + 0.66, 0.58, yaw, () => {
      panel(k, 0, 0.12, 0.003, 0.68, 0.86, '#6fa9b5', 0.95, 1.05)
      const hill = (l: number, r: number, low: number, a: number, b: number, tint: string) => {
        k.tri([l, low, 0.006], [r, low, 0.006], [r, b, 0.006], tint)
        k.tri([l, low, 0.006], [r, b, 0.006], [l, a, 0.006], tint)
      }
      hill(-0.34, 0, -0.54, -0.33, -0.17, '#7c9a3c')
      hill(0, 0.34, -0.54, -0.17, -0.31, '#7c9a3c')
      // Grey dog in mid leap with a tawny cat on its back.
      const limb = (a: number, b: number, c: number, d: number, t: number, tint: string, z: number) =>
        k.rod(a, b, z, c, d, z, t, tint, 4)
      const dog = '#7e8286',
        cat = '#a8622f'
      limb(-0.13, 0.02, 0.12, 0.13, 0.055, dog, 0.02)
      limb(0.12, 0.13, 0.22, 0.24, 0.036, dog, 0.02)
      limb(0.2, 0.24, 0.29, 0.21, 0.028, dog, 0.02)
      limb(0.13, 0.1, 0.27, 0.02, 0.017, dog, 0.02)
      limb(0.1, 0.09, 0.2, -0.05, 0.017, dog, 0.02)
      limb(-0.12, 0.01, -0.25, -0.1, 0.018, dog, 0.02)
      limb(-0.1, 0, -0.19, -0.15, 0.018, dog, 0.02)
      limb(-0.15, 0.04, -0.27, 0.13, 0.012, dog, 0.02)
      limb(-0.06, 0.13, 0.04, 0.24, 0.036, cat, 0.024)
      limb(0.03, 0.25, 0.07, 0.31, 0.032, cat, 0.024)
      limb(-0.07, 0.13, -0.16, 0.25, 0.012, cat, 0.024)
      limb(0.15, 0.4, 0.23, 0.44, 0.03, '#c9483f', 0.012)
    })
  }
}

export function clarendonVet(k: Kit, site: Feature) {
  const p = site.points
  let lift = 0
  onFront(k, site, 1, (w, base, grade) => {
    lift = grade(w - 1, 0.4)
    const y = lift,
      z = proud,
      end = w - cut
    // Ground floor, up to the cut corner.
    brick(
      k,
      [0, 0],
      [end, 0],
      base,
      y + band,
      coat,
      [
        opening(1.85, 1.95, y + 1, y + 2.5, 0.12),
        opening(5.1, 0.92, grade(5.1, 0.3) + 0.16, y + 2.52, 0.16),
        opening(6.25, 0.55, y + 1, y + 2.5, 0.12),
      ],
      (o) => (o.w === 0.92 ? redDoor(k, o) : lights(k, o, o.w > 1 ? 4 : 1)),
      trim
    )
    brick(
      k,
      [0, z],
      [w, z],
      y + band,
      y + top,
      coat,
      [opening(1.2, 1, y + 3.68, y + 5.55, 0.12), opening(5.2, 1.02, y + 3.68, y + 5.55, 0.12)],
      (o) => houseSash(k, o, { columns: 3, rows: 2, trim, sill: trim }),
      trim
    )
    k.box(w / 2, y + 3, z + 0.02, w + 0.05, 0.56, 0.06, coat)
    k.box(w / 2, y + 3.31, z + 0.035, w + 0.09, 0.07, 0.11, trim)
    k.box(w / 2, y + band + 0.02, z / 2, w, 0.04, z + 0.04, trim)
    // Brass plate, air brick and yellow parking plate.
    k.box(4.18, y + 1.55, 0.015, 0.34, 0.5, 0.03, 'metal:#5a4632')
    for (const v of [0.1, 0, -0.1]) k.box(4.18, y + 1.55 + v, 0.032, 0.22, 0.025, 0.006, 'metal:#c9b27a')
    k.box(3.1, y + 0.55, 0.004, 0.34, 0.16, 0.02, '#3b3a37')
    k.box(0.42, y + 1.75, 0.014, 0.2, 0.32, 0.02, '#dcdfe0')
    k.box(0.64, y + 1.78, 0.014, 0.2, 0.26, 0.02, '#e3b52e')
    k.box(0.4, y + 2.35, 0.05, 0.14, 0.3, 0.1, '#5b5d5f')
    k.at(0, 0, z, 0, () => {
      flowers(k, 1.2, y + 3.62, 1, 1)
      flowers(k, 5.2, y + 3.62, 1.05, 2)
      signboard(k, 3.1, y + 3.35)
    })
    flowers(k, 1.85, y + 0.94, 1.9, 3)
    k.box(w / 2 + 0.05, y + top - 0.03, z + 0.08, w + 0.2, 0.09, 0.14, '#3a3835')
    k.box(w / 2 + 0.1, y + top + 0.04, z + 0.17, w + 0.34, 0.1, 0.11, pipe)
    downpipe(k, 0.12, z, y + 0.05, y + top, pipe)
  })
  onFront(k, site, 2, (w, base, grade) => {
    const y = lift,
      z = proud,
      door = grade(5.3, 0.3) + 0.14
    brick(
      k,
      [cut, 0],
      [w, 0],
      base,
      y + band,
      coat,
      [
        opening(2.05 - cut, 0.98, y + 1, y + 2.5, 0.12),
        opening(5.3 - cut, 0.9, door, y + 2.36, 0.16),
        opening(7.75 - cut, 1.85, y + 1.05, y + 2.45, 0.12),
      ],
      (o) => (o.sill === door ? redDoor(k, o) : lights(k, o, o.w > 1 ? 4 : 2)),
      trim
    )
    brick(
      k,
      [0, z],
      [w, z],
      y + band,
      y + top,
      coat,
      [2.05, 5.15, 7.85].map((x) => opening(x, 0.98, y + 3.72, y + 5.5, 0.12)),
      (o) => houseSash(k, o, { columns: 3, rows: 2, trim, sill: trim }),
      trim
    )
    k.box(w / 2, y + 3, z + 0.02, w + 0.05, 0.56, 0.06, coat)
    k.box(w / 2, y + 3.31, z + 0.035, w + 0.09, 0.07, 0.11, trim)
    k.box(w / 2, y + band + 0.02, z / 2, w, 0.04, z + 0.04, trim)
    k.at(0, 0, z, 0, () => {
      streetPlate(k, 3.6, y + 5.15, 1.05, 'EARL STREET', 0.02)
      ;[2.05, 5.15, 7.85].forEach((x, i) => flowers(k, x, y + 3.66, 0.95, i + 4))
    })
    flowers(k, 7.75, y + 0.99, 1.8, 7)
    k.box(6.55, y + 0.55, 0.004, 0.2, 0.2, 0.02, '#3b3a37')
    k.box(w / 2 - 0.05, y + top - 0.03, z + 0.08, w + 0.2, 0.09, 0.14, '#3a3835')
    k.box(w / 2 - 0.1, y + top + 0.04, z + 0.17, w + 0.34, 0.1, 0.11, pipe)
    downpipe(k, w - 0.1, z, y + 0.05, y + top, pipe)
  })
  // Window across the cut corner, and the ceiling under the first floor.
  onFront(k, site, 1, (w, base) => {
    const [a, b] = corner(p, cut),
      own = local(p, w)
    const l = own(a),
      r = own(b)
    brick(
      k,
      l,
      r,
      base,
      lift + band,
      coat,
      [opening(Math.hypot(r[0] - l[0], r[1] - l[1]) / 2, 0.86, lift + 1, lift + 2.5, 0.12)],
      (o) => lights(k, o, 1),
      trim
    )
    wall(k, l, r, () => flowers(k, 0, lift + 0.94, 0.9, 5))
    const tip = own(p[2]),
      y = lift + band + 0.005
    k.tri([l[0], y, l[1]], [tip[0], y, tip[1]], [r[0], y, r[1]], '#d9d7cf')
    // Low slates round the two street sides, falling to a flat lead roof behind.
    const o = proud + 0.16,
      e = lift + top + 0.03,
      h = lift + 6.98
    const [c, d, f]: Vec2[] = [own(p[3]), own(p[4]), own(p[0])]
    const out: Point[] = [
      [0, e, o],
      [w + o, e, o],
      [c[0] + o, e, c[1] - 0.05],
    ]
    const inn: Point[] = [
      [0, h, -2.5],
      [w - 2.5, h, -2.5],
      [c[0] - 2.5, h, c[1]],
    ]
    slope(k, slates, out[0], out[1], inn[1], inn[0])
    slope(k, slates, out[1], out[2], inn[2], inn[1])
    k.rod(...out[1], ...inn[1], 0.07, 'slate:#6d6b69', 6)
    k.rod(...inn[0], ...inn[1], 0.07, 'slate:#6d6b69', 6)
    k.rod(...inn[1], ...inn[2], 0.07, 'slate:#6d6b69', 6)
    const well = lift + 6.15,
      flat = 'matte:#76787a',
      m: Point = [w - 3.6, well, -3.6]
    slope(k, slates, [0, h, -2.5], [w - 2.5, h, -2.5], m, [0, well, -3.6])
    slope(k, slates, [w - 2.5, h, -2.5], [c[0] - 2.5, h, c[1]], [c[0] - 3.6, well, c[1]], m)
    slope(k, flat, [0, well, -3.6], m, [c[0] - 3.6, well, c[1]], [f[0], well, c[1]])
    // Walls to the neighbour and the yard, up to the roof.
    const line = (a: Vec2, b: Vec2, h: number, tint: string) => brick(k, a, b, base, h, tint)
    brick(k, c, d, base, well + 0.02, coat, [
      opening(2.2, 0.9, lift + 3.7, lift + 5.1, 0.1),
      opening(5.6, 0.9, lift + 3.7, lift + 5.1, 0.1),
      opening(5.6, 0.9, lift + 1, lift + 2.3, 0.1),
    ], (v) => plainLight(k, v))
    line(d, f, well + 0.02, gault)
    // Party wall above the lower roof of No. 29, stepped with the slates.
    wall(k, f, [0, 0], (long) => {
      const half = long / 2,
        at = (z: number) => half - z
      const shape: [number, number][] = [
        [-half, well],
        [at(3.6), well],
        [at(2.5), h - 0.03],
        [half, e - 0.05],
      ]
      for (let i = 1; i < shape.length; i++) {
        const [[u, a], [v, b]] = [shape[i - 1], shape[i]]
        k.tri([u, base, 0], [v, base, 0], [v, b, 0], gault)
        k.tri([u, base, 0], [v, b, 0], [u, a, 0], gault)
      }
    })
    chimney(k, 0.55, 2.7, [0.72, 1.5], lift + 6, lift + 8.5, [red, red, red, red], gault, 0.62)
  })
  // End of the roof over the yard wall in Earl Street.
  onFront(k, site, 3, (w) => {
    const e = lift + top + 0.03,
      h = lift + 6.98,
      well = lift + 6.15
    const at: [number, number][] = [
      [0, e - 0.02],
      [2.5, h - 0.02],
      [3.6, well],
      [w, well],
    ]
    for (let i = 1; i < at.length; i++) {
      const [[u, a], [v, b]] = [at[i - 1], at[i]]
      k.tri([u, e - 0.4, 0.002], [v, e - 0.4, 0.002], [v, b, 0.002], coat)
      k.tri([u, e - 0.4, 0.002], [v, b, 0.002], [u, a, 0.002], coat)
    }
  })
  return true
}

/** Both ends of the wall across the corner, on the map. */
export function corner(p: Vec2[], size: number): [Vec2, Vec2] {
  const step = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [a[0] + ((b[0] - a[0]) * size) / d, a[1] + ((b[1] - a[1]) * size) / d]
  }
  return [step(p[2], p[1]), step(p[2], p[3])]
}
/** Map positions in the frame of the Clarendon Street front. */
function local(p: Vec2[], w: number) {
  const [a, b] = [p[1], p[2]],
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return ([x, z]: Vec2): Vec2 => [(x - a[0]) * u + (z - a[1]) * v, -(x - a[0]) * v + (z - a[1]) * u]
}
