import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import type { Feature } from '../../geo'
import { deck, onWall } from './matthewSchoolParts'
import { block, box, scanOf, tinted, walling, type Light } from './tramYardParts'
import { along } from './wallFrame'

// Bays of the Helmore Building of 1983, Anglia Ruskin University: buff brick
// with close rows of narrow dark windows. The rest of the building stands to
// the south-west, outside this district, and can use the same columns.
// Heights are above the foundation of the corner part, 7.2 m in the game.
export const buff = 'gault:#b59877',
  grimy = 'gault:#8d7860',
  pale = 'plaster:#ebe6da',
  plinthBrick = 'gault:#7f6a56',
  weathered = 'stone:#8b8577',
  bronze = 'enamel:#2a2320',
  dark = 'glass:#303a43',
  steel = 'metal:#8b9296',
  render = 'plaster:#c9c4b4'

export type Row = [sill: number, high: number, rails: number[]]
/** Windows of the three upper floors, then the half-sunk floor below them. */
export const rows: Row[] = [
  [3.38, 2.3, [0.34, 0.67]],
  [6.33, 2.27, [0.34, 0.67]],
  [10.05, 1.45, [0.5]],
]
/** The south part has tall windows on the top floor as well. */
export const tallRows: Row[] = [rows[0], rows[1], [9.3, 2.15, [0.34, 0.67]]]
/** Beside the corners every window is tall and stands between two pale bands. */
export const banded: Row[] = [
  [3.35, 2.25, [0.34, 0.67]],
  [6.3, 2.2, [0.34, 0.67]],
  [9.2, 2.1, [0.34, 0.67]],
]
export const sunk: Row = [0.3, 2.15, [0.5]]

const window = (x: number, [sill, h, rails]: Row, w: number): Light => ({
  x,
  sill,
  w,
  h,
  rails,
  paint: bronze,
  glass: dark,
  ledge: false,
  rim: 0.055,
  deep: 0.15,
})
export type Bays = {
  /** Middles of the plain columns and of the banded ones at the ends. */
  plain: number[]
  ends?: number[]
  wide?: number
  rows?: Row[]
  /** Columns that go on in the floor below. */
  sunk?: number[]
}
export const columns = ({ plain, ends = [], wide = 0.92, rows: r = rows, sunk: low = [] }: Bays): Light[] => [
  ...plain.flatMap((x) => r.map((row) => window(x, row, wide))),
  ...ends.flatMap((x) => banded.map((row) => window(x, row, wide))),
  ...low.map((x) => window(x, sunk, wide * 0.95)),
]

/** A brick wall with its columns of windows, dark below the lowest course. */
export function bays(k: Kit, w: number, base: number, top: number, o: Bays, from = 0) {
  const cut = o.sunk ? 2.75 : base,
    lights = columns(o)
  if (cut > base)
    walling(
      k,
      box(from, base, w, cut),
      grimy,
      lights.filter((l) => l.sill < cut)
    )
  walling(
    k,
    box(from, cut, w, top),
    buff,
    lights.filter((l) => l.sill >= cut)
  )
}
/** Pale bands over and under the windows at an end, from X to X. */
export function bands(k: Kit, l: number, r: number) {
  for (const [sill, h] of banded)
    for (const y of [sill - 0.09, sill + h + 0.09]) k.box((l + r) / 2, y, 0.005, r - l, 0.17, 0.1, pale)
}
/** Courses of pale headers that run on between the bands. */
export function headers(k: Kit, l: number, r: number) {
  for (const y of [9.11, 8.69, 5.77]) {
    const n = Math.round((r - l) / 0.235)
    for (let i = 0; i < n; i += 2) k.box(l + ((i + 0.5) * (r - l)) / n, y, 0, 0.1, 0.06, 0.016, 'stock:#d6c2a4')
  }
}
export function pipe(k: Kit, x: number, low: number, high: number) {
  k.cyl(x, (low + high) / 2, 0.1, 0.055, 0.055, high - low, 'metal:#6e7377', 8)
  k.box(x, high + 0.05, 0.12, 0.26, 0.26, 0.2, 'metal:#5d6266')
  for (let y = low + 1.6; y < high - 0.4; y += 2.9) k.box(x, y, 0.06, 0.17, 0.06, 0.12, 'metal:#5d6266')
}
/** Louvred plant room on a flat roof. */
export function plant(k: Kit, x: number, z: number, w: number, d: number, low: number, high: number) {
  const h = high - low
  k.box(x, low + h / 2, z, w, h, d, 'metal:#6d7377')
  k.box(x, high + 0.04, z, w + 0.2, 0.1, d + 0.2, 'metal:#50565a')
  for (const s of [-1, 1]) {
    for (let y = low + 0.35; y < high - 0.2; y += 0.28) {
      k.box(x, y, z + s * (d / 2 + 0.02), w - 0.3, 0.05, 0.08, 'metal:#868c90')
      k.box(x + s * (w / 2 + 0.02), y, z, 0.08, 0.05, d - 0.3, 'metal:#868c90')
    }
  }
}
/** Tubular rail round the edge of a roof. */
export function roofRail(k: Kit, w: number, y: number, z = -0.5) {
  for (const h of [0.55, 1.05]) k.box(w / 2, y + h, z, w, 0.04, 0.04, steel)
  const n = Math.ceil(w / 2.2)
  for (let i = 0; i <= n; i++) k.box((w * i) / n, y + 0.52, z, 0.045, 1.05, 0.045, steel)
}
/** Cloth banner of the university as it hung in March 2016. */
export function banner(k: Kit, x: number, y: number) {
  const [w, h] = [1.35, 1.6],
    ink = '#27418c'
  k.box(x, y, 0.05, w, h, 0.03, '#eceef0')
  k.box(x, y - 0.27, 0.07, w, h - 0.54, 0.014, 'enamel:' + ink)
  k.sign(x, y + 0.53, 0.08, w - 0.2, 0.36, 'Anglia Ruskin\nUniversity', 'transparent', ink, 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.4,
    pixelsPerMetre: 300,
  })
  k.sign(x, y - 0.6, 0.085, w - 0.2, 0.24, 'Cambridge Campus', 'transparent', '#f2f4f8', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.62,
    pixelsPerMetre: 300,
  })
}

/** A solid with one profile, given as [out, up], from X to X. The last edge is left open. */
export function wedge(k: Kit, l: number, r: number, profile: Vec2[], side: string, top: (i: number) => string) {
  tinted(k, side, (scan) => {
    for (const x of [l, r])
      for (let i = 2; i < profile.length; i++) {
        const [a, b, c] = [profile[0], profile[i - 1], profile[i]]
        k.tri([x, a[1], a[0]], [x, b[1], b[0]], [x, c[1], c[0]], scan, [a, b, c])
      }
  })
  let up = 0
  profile.slice(1).forEach(([z, y], i) => {
    const [a, b] = profile[i],
      run = Math.hypot(z - a, y - b)
    const uv: Vec2[] = [
      [l, up],
      [r, up],
      [r, up + run],
      [l, up + run],
    ]
    tinted(k, top(i), (scan) => {
      k.tri([l, b, a], [r, b, a], [r, y, z], scan, [uv[0], uv[1], uv[2]])
      k.tri([l, b, a], [r, y, z], [l, y, z], scan, [uv[0], uv[2], uv[3]])
    })
    up += run
  })
}

export { along, block, box, deck, foundationLevel, onWall, scanOf, walling }
export type { Feature }
