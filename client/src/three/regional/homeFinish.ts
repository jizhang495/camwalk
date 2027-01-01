import * as T from 'three'
import type { Kit } from '../kit'
import { bonds, readPointing } from '../masonry'
import { ashlarMeans, flintMean } from '../mineralFinish'
import { roofMeans } from './roofFinish'

// Colours in the street files are read from photographs. The scans carry
// their own colour, so divide it out. A pale brick can end up brighter than
// the scan and needs a factor above one, which only free faces accept.
type Scan = {
  name: string
  mean: readonly [number, number, number]
  colour: string
  scale: number
  turn?: number
  drop?: number
}
const gault: Scan = { name: 'stock', mean: bonds.stock.mean, colour: '#cdb98c', scale: 1 }
const scans: Record<string, Scan> = {
  brick: { name: 'brick', mean: bonds.brick.mean, colour: '#8d6351', scale: 1 },
  gault,
  uprightGault: { ...gault, turn: Math.PI / 2 },
  portland: { name: 'portland', mean: ashlarMeans.portland, colour: '#c5bbaa', scale: 1 },
  // Clean render keeps the plaster grain without the stained colour map.
  render: { name: 'render', mean: [1, 1, 1], colour: '#e6e5d5', scale: 1 },
  // Bricks and joints under a coat of paint.
  painted: { name: 'paintedStock', mean: [1, 1, 1], colour: '#e9e6dc', scale: 1 },
  // Selwyn's flint panels use the full 1.22 m repeat. For pebbledash
  // rotate the same material and shrink the stones to gravel.
  flint: { name: 'flint', mean: flintMean, colour: '#898580', scale: 1 },
  dash: { name: 'flint', mean: flintMean, colour: '#a69477', scale: 9, turn: 0.4 },
  // Align tile hanging with the first floor.
  tile: { name: 'slate', mean: roofMeans.slate, colour: '#8d4f3b', scale: 1, drop: 2.55 },
  board: { name: 'matte', mean: [1, 1, 1], colour: '#e8e6de', scale: 1 },
  // The joints are drawn on the wall.
  plank: { name: 'matte', mean: [1, 1, 1], colour: '#7d6a55', scale: 1 },
  zinc: { name: 'matte', mean: [1, 1, 1], colour: '#5f666b', scale: 1 },
  // Roofs. The scan has the size of plain tiles.
  plain: { name: 'slate', mean: roofMeans.slate, colour: '#57483d', scale: 1 },
  agedClay: { name: 'agedClay', mean: roofMeans.agedClay, colour: '#675345', scale: 1 },
  mossyClay: { name: 'mossyClay', mean: roofMeans.mossyClay, colour: '#5e5241', scale: 1 },
  slate: { name: 'slate', mean: roofMeans.slate, colour: '#737579', scale: 0.56 },
  concrete: { name: 'slate', mean: roofMeans.slate, colour: '#5d4a40', scale: 0.4 },
  pantile: { name: 'slate', mean: roofMeans.slate, colour: '#6d4a3b', scale: 0.45 },
  rolledClay: { name: 'pantile', mean: roofMeans.pantile, colour: '#6d4a3b', scale: 1 },
  felt: { name: 'matte', mean: [1, 1, 1], colour: '#4d4e4f', scale: 1 },
}
/** `drop` is the height where the scan starts. */
export type Coat = { tint: string; gain: number; scale: number; turn?: number; drop?: number }
const coats = new Map<string, Coat>()
export function coat(finish: string): Coat {
  let result = coats.get(finish)
  if (!result) {
    const [kind, hex, joint, grain] = finish.split(':')
    const scan = scans[kind]
    if (!scan) throw new Error('Unknown finish ' + finish)
    const { r, g, b } = new T.Color(hex ?? scan.colour)
    const [x, y, z] = [r / scan.mean[0], g / scan.mean[1], b / scan.mean[2]]
    const gain = Math.max(1, x, y, z)
    // The same vertex gain shades the two parts of the wall. Undo it
    // here so a bright face does not also brighten the mortar.
    const pointing = readPointing(scan.name, joint, grain)
    const suffix = pointing
      ? ':#' + pointing.joint.multiplyScalar(1 / gain).getHexString() + ':' + pointing.variation
      : ''
    result = {
      tint: scan.name + ':#' + new T.Color(x / gain, y / gain, z / gain).getHexString() + suffix,
      gain,
      scale: scan.scale,
      turn: scan.turn,
      drop: scan.drop,
    }
    coats.set(finish, result)
  }
  return result
}

/** Colour of a finish as the street file gives it. */
export const colourOf = (finish: string) => finish.split(':')[1] ?? scans[finish].colour

export type Point = [number, number, number]
type UV = [number, number]

// The affine UVs of one splayed quad kink along the diagonal. Divide
// the head at mortar beds and take one full stretcher from each even
// course of the shared map. Both maps have an even number of courses.
// A reversed edge is the soffit of the same run, read back to front.
export function soldiers(
  k: Kit,
  [a, b, c, d]: Point[],
  brick: Coat,
  height: number,
  left: number,
  right: number
) {
  const stock = brick.tint.startsWith('stock:') || (brick.tint.startsWith('paintedStock:') && brick.scale === 1)
  if (!stock && !brick.tint.startsWith('brick:'))
    return face(k, [a, b, c, d], brick, [
      [0, left],
      [0, right],
      [height, right],
      [height, left],
    ])
  const step = stock ? 2 / 26 : 3 / 40
  const count = Math.max(1, Math.round(Math.abs(right - left) / step))
  const first = Math.round(Math.min(left, right) / step)
  if (left > right) {
    // The underside is rectangular. A single strip through the overlap
    // of headers and stretchers keeps every joint in line with the face.
    const u = stock ? 0.069 : 0.015
    const end = u + Math.min(height, 0.084)
    const v = (first + count) * step
    const w = first * step
    return face(k, [a, b, c, d], brick, [
      [u, v],
      [u, w],
      [end, w],
      [end, v],
    ])
  }
  const at = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
    p[2] + (q[2] - p[2]) * t,
  ]
  let foot = a,
    top = d
  for (let j = 0; j < count; j++) {
    const t = (j + 1) / count
    const nextFoot = j + 1 === count ? b : at(a, b, t)
    const nextTop = j + 1 === count ? c : at(d, c, t)
    const index = first + j
    // The texture loader flips Y. The odd UV interval selects an even source row.
    const row = ((7 * index) % (stock ? 13 : 20)) * 2 + 1
    const v = row * step
    const w = (row + 1) * step
    const u = ((index * 5) % (stock ? 6 : 13)) * (stock ? 2 / 6 : 3 / 13) + 0.013
    const end = u + Math.min(height, 0.196)
    face(k, [foot, nextFoot, nextTop, top], brick, [
      [u, v],
      [u, w],
      [end, w],
      [end, v],
    ])
    foot = nextFoot
    top = nextTop
  }
}

/** Flat face from its lower left corner round to the upper left, seen from outside. */
export function face(
  k: Kit,
  corners: Point[],
  { tint, gain, scale, turn = 0, drop = 0 }: Coat,
  coords: UV[],
  shade: number[] = []
) {
  const [c, s] = [scale * Math.cos(turn), scale * Math.sin(turn)]
  const uv = coords.map(([u, v]): UV => [u * c - (v - drop) * s, u * s + (v - drop) * c])
  // A building drawn on its own keeps one shade per face. The export with
  // material colours has nowhere to store a gradient.
  const even = k.scope === 'building' && shade.length > 1
  const mean = even ? shade.reduce((s, n) => s + n, 0) / shade.length : 1
  const light = (i: number) => gain * (even ? mean : (shade[i] ?? 1))
  for (let i = 2; i < corners.length; i++)
    k.tri(
      corners[0],
      corners[i - 1],
      corners[i],
      tint,
      [uv[0], uv[i - 1], uv[i]],
      [light(0), light(i - 1), light(i)]
    )
}
/** Upright panel facing +Z. */
export function panel(
  k: Kit,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z: number,
  paint: Coat,
  phase = 0,
  low = 1,
  high = low
) {
  face(
    k,
    [
      [x0, y0, z],
      [x1, y0, z],
      [x1, y1, z],
      [x0, y1, z],
    ],
    paint,
    [
      [x0 + phase, y0],
      [x1 + phase, y0],
      [x1 + phase, y1],
      [x0 + phase, y1],
    ],
    [low, low, high, high]
  )
}
/** Plain painted panel facing +Z. */
export function sheet(k: Kit, x0: number, x1: number, y0: number, y1: number, z: number, tint: string) {
  k.tri([x0, y0, z], [x1, y0, z], [x1, y1, z], tint)
  k.tri([x0, y0, z], [x1, y1, z], [x0, y1, z], tint)
}
export const flat = (tint: string, gain = 1): Coat => ({ tint, gain, scale: 1 })
/** The same paint in a recess. */
export const shaded = (c: Coat, by: number): Coat => ({ ...c, gain: c.gain * by })
const dims = new Map<string, string>()
/** A darker or lighter shade of a paint. A finish named before it, as in brick:#a16b54, stays. */
export function dim(hex: string, by: number) {
  const key = hex + by
  let result = dims.get(key)
  if (!result) {
    const at = hex.indexOf('#')
    const part = (i: number) =>
      Math.min(255, Math.round(Number.parseInt(hex.slice(at + i, at + i + 2), 16) * by))
        .toString(16)
        .padStart(2, '0')
    dims.set(key, (result = hex.slice(0, at) + '#' + part(1) + part(3) + part(5) + hex.slice(at + 7)))
  }
  return result
}
