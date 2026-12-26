import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import {
  brick,
  brickFace,
  cope,
  dress,
  frame,
  gableSky,
  iron,
  lead,
  mullioned,
  pitch,
  plank,
  side,
  weathered,
  type Hole,
  type Light,
  type Point,
  type Skyline,
} from '../regional/westcottStone'
import { panel } from '../wallPanel'

// Continue the stone, leadwork and brick bond of the hall round Old Court.
export const tiles = 'slate:#c3977d'
export const joinery = '#f0eee5'
export const glass = 'glass:#38424d'
export const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
export const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

type Window = Hole & { style: Light }
export const light = (
  x: number,
  lights: number,
  sill: number,
  head: number,
  options: Partial<Light> = {}
): Window => ({
  ...frame(x, 0.535 * lights, sill, head),
  style: { lights, quoins: false, ...options },
})

type WallOptions = {
  cut?: Hole[]
  gable?: number
  low?: number
  paint?: (w: number, foot: number) => void
}

export function range(k: Kit, site: Feature) {
  const datum = foundationLevel(site)
  return (a: Vec2, b: Vec2, height: number, windows: Window[] = [], options: WallOptions = {}) =>
    side(k, a, b, (w) => {
      const base = options.low ?? (k.scope === 'building' ? -0.15 : wallFooting(a, b, datum, -0.15))
      const gable = {
        x: 0,
        half: w / 2,
        foot: height + 0.21,
        apex: (options.gable ?? height) + 0.23,
        shoulder: 0.18,
      }
      const sky: Skyline = options.gable
        ? gableSky(gable)
        : [
            [w / 2, height],
            [-w / 2, height],
          ]
      brickFace(k, -w / 2, w / 2, base, sky, [...windows, ...(options.cut ?? [])])
      for (const win of windows) mullioned(k, win, win.style)
      if (options.gable) cope(k, gable)
      options.paint?.(w, base)
    })
}

// Flat-headed iron casements and the painted frames of the dormers.
export function casement(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  lights: number,
  transom = 0,
  paint = joinery
) {
  k.box(x, sill + h / 2, -0.058, w, h, 0.14, paint)
  panel(k, x, sill + h / 2, 0.018, w - 0.115, h - 0.115, glass)
  for (let j = 1; j < lights; j++) panel(k, x + w * (j / lights - 0.5), sill + h / 2, 0.029, 0.058, h, paint)
  if (transom) panel(k, x, sill + transom, 0.031, w, 0.065, paint)
  k.box(x, sill - 0.023, 0.017, w + 0.071, 0.068, 0.155, weathered)
}

// A small timber pair boxed out from a steep roof. The terracotta tiles
// turn over a hip on the library, with open little gables on the east range.
export function dormer(k: Kit, x: number, eave: number, run: number, hipped = false) {
  const height = hipped ? 1.29 : 1.4
  const bottom = eave + 0.82
  k.at(x, bottom, -0.6 * run, 0, () => {
    casement(k, 0, 0, 1.33, height, 2, hipped ? 0.89 : 0)
    k.box(0, -0.169, -0.051, 1.433, 0.295, 0.157, lead)
    const depth = (height + 1.14) * run
    for (const s of [-1, 1]) {
      k.box(s * 0.682, height / 2 - 0.072, -depth / 2, 0.08, height + 0.16, depth, lead)
      for (let j = 1; j < 5; j++) panel(k, s * 0.33, (j * height) / 5, 0.025, 0.548, 0.017, '#737778')
      panel(k, s * 0.33, height / 2, 0.025, 0.017, height - 0.11, '#737778')
    }
    const edge = height + 0.04,
      apex = edge + 0.79
    k.box(0, edge - 0.02, -0.07, 1.71, 0.09, 0.33, '#524739')
    const crown: Point = [0, apex, hipped ? -0.69 : 0.108]
    if (hipped) pitch(k, [[-0.86, edge, 0.108], [0.86, edge, 0.108], crown], tiles)
    else k.tri([-0.86, edge, 0.108], [0.86, edge, 0.108], crown, '#b9a58a')
    for (const s of [-1, 1]) {
      pitch(k, [[s * 0.86, edge, 0.108], [s * 0.86, edge, -depth], [0, apex, -depth], crown], tiles)
      if (!hipped) k.rod(s * 0.89, edge - 0.03, 0.115, 0, apex, 0.115, 0.048, '#615044', 6)
    }
  })
}

export function oakDoor(k: Kit, x: number, w: number, floor = 0.15, top = 2.41) {
  const h = top - floor,
    y = (top + floor) / 2
  k.box(x, y, -0.175, w, h, 0.091, plank)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.072), y, -0.061, 0.187, h, 0.252, dress)
  k.box(x, top + 0.113, -0.052, w + 0.392, 0.226, 0.27, dress)
  for (let i = 1; i < 7; i++) panel(k, x + (i / 7 - 0.5) * w, y, -0.118, 0.019, h, '#19181a')
  for (const v of [floor + 0.31, top - 0.36]) k.box(x - w * 0.28, v, -0.098, w * 0.43, 0.058, 0.045, iron)
  k.box(x + w * 0.34, floor + 0.92, -0.091, 0.124, 0.066, 0.1, 'metal:#ae8a54')
  k.box(x, floor - 0.1, -0.035, w + 0.46, 0.2, 0.51, weathered)
}

// A shallow two-centred arch. The underside turns into the thickness of
// the wall, under two narrow stone orders and the brick spandrels above.
export function archHead(k: Kit, w: number, spring: number, rise: number, depth: number) {
  const crown = spring + rise + 0.24
  const v = (x: number) => spring + rise * (1 - Math.abs(x) * 0.49 - x * x * 0.51)
  for (let i = 0; i < 8; i++) {
    const a = i / 4 - 1,
      b = a + 0.25
    const x = (w * a) / 2,
      u = (w * b) / 2,
      y = v(a),
      t = v(b)
    const strip = (lo: number, hi: number, z: number, tint: string) => {
      const p: Point = [x, y + lo, z],
        r: Point = [u, t + hi, z]
      k.tri(p, [u, t + lo, z], r, tint)
      k.tri(p, r, [x, y + hi, z], tint)
    }
    const p: Point = [x, y, 0],
      r: Point = [u, t, -depth]
    k.tri(p, r, [u, t, 0], weathered, [
      [x, 0],
      [u, depth],
      [u, 0],
    ])
    k.tri(p, [x, y, -depth], r, weathered, [
      [x, 0],
      [x, depth],
      [u, depth],
    ])
    strip(0, 0.099, 0.02, dress)
    strip(0.099, 0.135, 0.018, weathered)
    strip(0.135, 0.225, 0.021, dress)
    k.tri([x, y + 0.225, 0], [u, t + 0.225, 0], [u, crown, 0], brick)
    k.tri([x, y + 0.225, 0], [u, crown, 0], [x, crown, 0], brick)
  }
}

type Bay = 'bench' | 'library' | 'door' | 'wall' | 'screen' | 'chapel'
export const arch = (x: number, w: number) => frame(x, w, 0.165, 3.26)
export function cloister(k: Kit, { x, w }: Hole, kind: Bay) {
  const depth = kind === 'door' || kind === 'chapel' ? 0.431 : 1.56,
    spring = 2.58
  k.at(x, 0, 0, 0, () => {
    archHead(k, w, spring, 0.44, 0.37)
    // A return to the dark rear wall also closes the opening at either end
    // of a run. The court remains outside the mapped footprint.
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 + 0.071), 1.643, -depth / 2 + 0.012, 0.142, 2.975, depth + 0.024, 'brick:#b5a99b')
      k.box(s * (w / 2 + 0.082), 2.744, -0.14, 0.201, 0.395, 0.365, weathered)
      k.box(s * (w / 2 + 0.085), 2.954, -0.132, 0.229, 0.095, 0.38, dress)
      k.box(s * (w / 2 + 0.066), 0.22, -0.056, 0.212, 0.43, 0.245, weathered)
    }
    k.box(0, 0.129, -depth / 2 + 0.042, w + 0.05, 0.12, depth + 0.18, 'flags:#b0a79a')
    k.box(0, 3.102, -depth / 2 - 0.127, w + 0.048, 0.139, depth - 0.253, '#766d5b')
    k.box(0, 1.635, -depth - 0.089, w + 0.043, 3.16, 0.17, 'brick:#8b8278')
    if (kind === 'wall' || kind === 'screen') {
      k.box(0, 0.385, -0.13, w + 0.04, 0.52, 0.27, 'brick:#bfad9f')
      k.box(0, 0.68, -0.13, w + 0.07, 0.092, 0.37, weathered)
    }
    k.at(0, 0, -depth + 0.241, 0, () => {
      if (kind === 'door' || kind === 'screen') oakDoor(k, 0, 1.05, 0.215)
      if (kind === 'chapel') {
        // The pointed black door and small cross in the college porch.
        oakDoor(k, 0, 1.31, 0.209, 2.478)
        archHead(k, 1.31, 2.079, 0.295, 0.127)
        k.box(-0.921, 1.798, 0.057, 0.038, 0.338, 0.042, '#694631')
        k.box(-0.921, 1.861, 0.056, 0.179, 0.041, 0.042, '#694631')
      }
      if (kind === 'library' || kind === 'bench') {
        const opening = frame(0, 1.42, 0.98, 2.33)
        mullioned(k, opening, { lights: 3, cusped: true, quoins: false, tint: weathered })
        if (kind === 'bench') {
          k.box(0, 0.585, 0.304, 1.97, 0.078, 0.34, '#ad784a')
          k.box(0, 0.325, 0.304, 1.71, 0.048, 0.068, '#805533')
          for (const s of [-1, 1]) k.box(0.81 * s, 0.38, 0.304, 0.079, 0.402, 0.277, '#91633e')
        }
      }
    })
  })
}

// High church and library lights have broad stone arches and small leaded
// panes. The head is cut through the masonry just like the cloister below.
export function archedLight(k: Kit, { x, w, sill, head }: Hole, lights: number, chapel = false) {
  const rise = chapel ? 0.24 : 0.33,
    spring = head - rise - 0.24
  const height = head - sill
  k.at(x, 0, 0, 0, () => {
    panel(k, 0, sill + height / 2, -0.15, w, height, chapel ? 'glass:#44505c' : glass)
    for (const s of [-1, 1])
      k.box(s * (w / 2 + 0.061), sill + height / 2 - 0.176, -0.049, 0.153, height - 0.35, 0.197, dress)
    k.box(0, sill - 0.066, -0.034, w + 0.38, 0.132, 0.267, weathered)
    archHead(k, w, spring, rise, 0.158)
    const gap = w / lights
    for (let j = 1; j < lights; j++)
      k.box(j * gap - w / 2, sill + (height - 0.285) / 2, -0.092, 0.096, height - 0.285, 0.128, dress)
    for (let j = 1; j < lights * 3; j++)
      if (j % 3) panel(k, (j * gap) / 3 - w / 2, sill + height / 2, -0.14, 0.018, height, '#7d807c')
    for (let y = sill + 0.225; y < head - 0.12; y += 0.225) panel(k, 0, y, -0.135, w, 0.016, '#7d807c')
    if (chapel)
      for (let j = 0; j < lights; j++) {
        const u = gap * (j + 0.5) - w / 2
        panel(k, u, sill + 0.56, -0.126, 0.117, 0.148, j % 2 ? '#81524e' : '#616b83')
        k.box(u, sill + 0.79, -0.105, gap - 0.084, 0.034, 0.034, iron)
      }
  })
}
