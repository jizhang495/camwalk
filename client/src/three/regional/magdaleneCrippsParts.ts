import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { side, type Item } from './catharineParts'
import { eavesBoard, lights, onEdge, verge, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, sheet, type Coat, type Point } from './homeFinish'
import type { P3 } from './placeParts'
import { cap, farTiles, tiled } from './universityLibraryParts'

// Brick, weathered oak and pantiles of Cripps Court, Magdalene College, by Freeland Rees
// Roberts, 2003 to 2005. Colours were read from the photographs that each model names.
export const brick = coat('gault:#c3a98d'),
  yellow = coat('gault:#cbb78a'),
  oldYellow = coat('gault:#ab9a78'),
  redBrick = coat('brick:#9c4c36'),
  boards = coat('plank:#a59d88'),
  blueSlate = coat('slate:#575c66'),
  oak = '#8f8571',
  stone = '#d9ccb2',
  lead = '#7d8287',
  pipeGrey = '#74797d',
  white = '#eeebe2'
const clays = ['pantile:#b88468', 'pantile:#b07c61', 'pantile:#bf8c6f'],
  ridgeClay = '#c9a58f'

/** Turns heights above sea level, as the survey gives them, into those of a model. */
export const levels = (site: Feature) => {
  const floor = foundationLevel(site)
  return (odn: number) => odn - 5.38 - floor
}

type Oak = {
  parts?: number
  transom?: number
  bars?: number
  deep?: number
  sill?: boolean
  glass?: string
}
/** Lights in a frame of weathered oak over a thin stone sill. */
export const oakLight = (at: number, w: number, low: number, top: number, look: Oak = {}): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: look.deep ?? 0.11,
  paint: (k, o) => {
    lights(k, o, { frame: oak, parts: look.parts ?? 2, transom: look.transom, bars: look.bars, glass: look.glass }) // prettier-ignore
    if (look.sill ?? true) k.box(o.x, low - 0.045, 0.015, w + 0.1, 0.085, 0.13, stone)
  },
})
/** Glazed doors down to a terrace, with a rail at the foot of each leaf. */
export const frenchDoors = (at: number, w: number, floor: number, top: number, look: Oak = {}): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low: floor,
  top,
  deep: look.deep ?? 0.12,
  paint: (k, o) => {
    const parts = look.parts ?? 3,
      each = w / parts
    lights(k, o, { frame: oak, parts, transom: look.transom, glass: look.glass })
    for (let i = 0; i < parts; i++) {
      const x = o.x - w / 2 + (i + 0.5) * each
      k.box(x, floor + 0.14, -o.deep + 0.035, each - 0.07, 0.17, 0.05, oak)
      if (i % 2 === 0 || parts === 2) k.box(x + (i ? -1 : 1) * (each / 2 - 0.07), floor + 1.02, -o.deep + 0.075, 0.025, 0.15, 0.03, '#c9ccc9') // prettier-ignore
    }
  },
})

/** Lines between level boards on the wall in front, left out where windows stand. */
export function joints(
  k: Kit,
  w: number,
  low: number,
  high: number,
  items: Item[] = [],
  step = 0.165,
  z = 0.005
) {
  const dark = dim('#a59d88', 0.7)
  for (let y = low + step; y < high - 0.05; y += step) {
    const cuts = items
      .filter((o) => (o.low ?? -9) < y && o.top > y)
      .map((o): Vec2 => [o.from - 0.02, o.to + 0.02])
      .sort((a, b) => a[0] - b[0])
    let from = 0
    for (const [a, b] of [...cuts, [w, w] as Vec2]) {
      if (a - from > 0.05) sheet(k, from, a, y - 0.007, y + 0.007, z, dark)
      from = Math.max(from, b)
    }
  }
}
/** Upright battens over boards. */
export const battens = (k: Kit, places: number[], low: number, high: number, z = 0.025) => {
  for (const x of places) k.box(x, (low + high) / 2, z, 0.075, high - low, 0.06, oak)
}
/** Level band of stone that throws a small shadow. */
export const band = (k: Kit, from: number, to: number, low: number, high: number, out = 0.06, tint = stone) =>
  k.box((from + to) / 2, (low + high) / 2, out / 2 - 0.02, to - from, high - low, out + 0.04, tint)

/** Pantiles on one flat piece of roof. The first two corners lie along its eaves. */
export function pantiles(k: Kit, ring: Point[], near = true) {
  const [a, b, c] = ring
  // Turn it so that the rolls stand up.
  const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const points = (up < 0 ? [b, a, ...ring.slice(2).reverse()] : ring) as P3[]
  if (near) tiled(k, points, clays, 0.33, 0.05)
  else farTiles(k, points, clays[0])
}
export const ridgeRow = (k: Kit, a: Point, b: Point) => cap(k, a, b, ridgeClay)

type Range = {
  /** The ridge runs along Z, away from the front. */
  turn?: boolean
  from: number
  to: number
  near: number
  far: number
  eaves: number | Vec2
  ridge: number
  at?: number
  out?: number
  over?: Vec2
  /** Sides which people see from close by get the rolls of the tiles. */
  rolls?: [boolean, boolean]
  gutters?: [boolean, boolean]
  /** How much further the far eaves start than the near ones, where the end wall stands askew. */
  lean?: number
}
/** Pantiled roof with one ridge between two gables. */
export function pantiled(k: Kit, r: Range) {
  const { turn, from, to, near, far, eaves, ridge, at = (near + far) / 2, out = 0.36, over = [0.2, 0.2] } = r
  const { rolls = [true, true], gutters = [true, true], lean = 0 } = r
  const p = (u: number, y: number, v: number): Point => (turn ? [v, y, u] : [u, y, v])
  const box = (u: number, y: number, v: number, w: number, h: number, deep: number, tint: string) =>
    turn ? k.box(v, y, u, deep, h, w, tint) : k.box(u, y, v, w, h, deep, tint)
  const [a, b] = [from - over[0], to + over[1]],
    sides = typeof eaves === 'number' ? [eaves, eaves] : eaves
  for (const [i, line] of [near, far].entries()) {
    const sign = i ? -1 : 1,
      foot = sides[i],
      y = foot - (out * (ridge - foot)) / Math.abs(line - at),
      v = line + sign * out,
      start = a + (i ? lean : 0),
      crest = a + lean / 2
    pantiles(k, [p(start, y, v), p(b, y, v), p(b, ridge, at), p(crest, ridge, at)], rolls[i])
    if (!gutters[i]) continue
    box((start + b) / 2, y - 0.08, line + (sign * out) / 2, b - start, 0.1, out, oak)
    box((start + b) / 2, y - 0.03, v + sign * 0.045, b - start, 0.1, 0.11, pipeGrey)
  }
  ridgeRow(k, p(a + lean / 2, ridge, at), p(b, ridge, at))
}
/** Oak boards on the slopes of a gable whose foot runs from 0 to W on the wall in front. */
export function barge(k: Kit, w: number, eaves: Vec2, peak: Vec2, z = 0.2, out = 0.3, high = 0.24) {
  const [x, y] = peak,
    fall = (d: number, side: 0 | 1) => (d * (y - eaves[side])) / (side ? w - x : x)
  verge(k, [[-out, eaves[0] - fall(out, 0) - 0.03], [x, y - 0.03], [w + out, eaves[1] - fall(out, 1) - 0.03]], z, oak, high, 0.09) // prettier-ignore
}

export type Storey = { low: number; top: number; coat: Coat }
/** Downpipe with a shoe and the swan neck under its gutter. */
export function rainPipe(k: Kit, x: number, low: number, top: number, out = 0.36, tint = pipeGrey) {
  k.cyl(x, (low + top - 0.35) / 2, 0.09, 0.05, 0.05, top - 0.35 - low, tint, 8)
  k.rod(x, top - 0.36, 0.09, x, top - 0.06, out, 0.05, tint, 8)
  for (const y of [low + 0.5, (low + top) / 2]) k.box(x, y, 0.05, 0.15, 0.06, 0.1, tint)
  k.box(x, low + 0.05, 0.14, 0.1, 0.09, 0.14, tint)
}
/** Round lamp of grey metal beside a door. */
export function lamp(k: Kit, x: number, y: number) {
  k.box(x, y, 0.05, 0.05, 0.05, 0.12, '#23282b')
  k.cyl(x, y, 0.16, 0.16, 0.16, 0.12, '#a9adab', 14, Math.PI / 2)
  k.cyl(x, y, 0.225, 0.13, 0.13, 0.02, '#dcdcd2', 14, Math.PI / 2)
}
/** Flat roof of lead in a frame. X runs from L to R, and Z from NEAR back to FAR. */
export function leads(
  k: Kit,
  l: number,
  r: number,
  near: number,
  far: number,
  y: number,
  over = 0.1,
  tint = lead
) {
  k.box((l + r) / 2, y - 0.09, (near + far) / 2, r - l + 2 * over, 0.18, near - far + 2 * over, tint)
}

export { coat, dim, eavesBoard, onEdge, sheet, side }
export type { Bands, Item, Opening, Point, Site }
