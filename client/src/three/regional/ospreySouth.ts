import type { Feature, Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { avenueEnd } from './places/plans/shepherdGreen'
import { elevation, stack } from './ploughmanFlats'
import { light, lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'
import { frameOf } from './solidSpans'

const pale = coat('gault:#d5b887:#e3cca2:0.513')
const stairBrick = coat('brick:#ae875f:#ceb395:0.421')
const stone = 'castConcrete:#e5cfa2'
const low = 9.116
const high = 11.884

export const tiers = (x: number, w: number, open = false) => stack(x, w, open).slice(0, 3)

export function lower(k: Kit, w: number, holes: Hole[], seed: number, corner = false) {
  // At the left of 290–304 the balcony turns through the side wall.
  // Stop the brick reveal at the pier and continue the slab behind it.
  const through = (o: Hole) => corner && o.kind === 'recess' && o.x < 3 && o.low > 0.22
  wall(k, w, low, pale, corner ? holes.map((o) => (through(o) ? { ...o, deep: 0.448 } : o)) : holes, seed)
  for (const [i, o] of holes.entries()) {
    if (o.kind === 'door') store(k, o)
    if (o.kind !== 'recess') continue
    if (through(o)) {
      const deep = 2.267
      loggia(k, { ...o, deep }, seed + i)
      k.box(o.x + o.w / 2 + 0.035, (o.top + o.low) / 2, -deep / 2, 0.071, o.top - o.low, deep, 'stock:#bca175')
      k.box(o.x - o.w / 2 - 0.035, (o.top + o.low) / 2, -0.886, 0.071, o.top - o.low, 0.882, 'stock:#bca175')
      k.box(o.x, o.top + 0.044, -deep / 2, o.w, 0.096, deep, stone)
    } else if (o.low > 0.22) loggia(k, o, seed + i)
    else {
      panel(k, o.x, o.low + 1.058, -o.deep, o.w, 2.116, 'stock:#a38a69', 0.84, 0.621)
      light(k, { ...o, w: o.w - 0.246, deep: o.deep - 0.035 }, seed + i, true)
      k.box(o.x, o.low - 0.048, -o.deep / 2, o.w, 0.099, o.deep + 0.02, stone)
    }
  }
  for (let i = 0; i < 3; i++) k.box(w / 2, 2.906 * i + 2.547, -0.035, w + 0.026, 0.104, 0.181, stone)
}

// The lower brown stair wall is set behind the two pale wings.
// Each light on the common landing has one cross rail.
export function commonHall(k: Kit, w: number, tall = false) {
  const top = tall ? 11.26 : 8.498
  const door = { ...opening(w / 2, Math.min(2.511, w - 0.971), 0.092, 2.398, 'recess'), deep: 1.817 }
  const lights = tall
    ? stack(w / 2, 0.831).slice(1)
    : [0.299, 0.701].flatMap((f) => tiers(w * f, 0.772).slice(1))
  wall(k, w, top, stairBrick, [door, ...lights], 7)
  lobby(k, door)
  const span = door.w + 0.318
  k.box(w / 2, 2.555, 0.336, span, 0.167, 0.772, metal)
  for (const s of [-1, 1]) {
    const x = w / 2 + (s * span) / 2
    k.cyl(x, 2.042, 0.066, 0.159, 0.159, 0.145, metal, 10, Math.PI / 2)
    k.cyl(x, 2.042, 0.143, 0.123, 0.123, 0.023, 'light:#e6dfcd', 10, Math.PI / 2)
  }
  if (!tall) {
    pipe(k, w - 0.137, top)
    panel(k, w - 0.482, 1.311, 0.014, 0.255, 0.336, 'metal:#c7c1b3')
    for (let i = 0; i < 3; i++) panel(k, w - 0.482, 1.337 - 0.045 * i, 0.022, 0.171, 0.017, metal)
  }
}

function back(k: Kit, w: number, floors: number, seed: number, door = false) {
  const holes: Hole[] = []
  const n = Math.floor(w / 3.347)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < floors; j++) {
      const x = (w * (i + 0.5)) / n,
        y = j * 2.906
      const closed = door && i === Math.floor(n / 2) && !j
      holes.push(
        closed
          ? opening(x, 1.154, 0.088, 2.201, 'door')
          : opening(x, i % 3 === 1 ? 0.739 : 1.271, y + 0.924, y + 2.188)
      )
    }
  const height = floors === 4 ? high : low
  wall(k, w, height, pale, holes, seed)
  for (const o of holes) if (o.kind === 'door') store(k, o)
  if (w > 6) pipe(k, 0.168, height)
}

// The gap in the low garden wall aligns with the double entrance
// screen. The end panels on the side of the loggia sit in the shade.
function wing(
  k: Kit,
  w: number,
  left: boolean,
  wide: boolean,
  storeEnd: boolean,
  seed: number,
  corner = false
) {
  const x = (s: number) => (left ? s : w - s)
  const holes = tiers(x(2.169), 3.442, true).slice(storeEnd ? 1 : 0)
  holes.push(...tiers(x(6.443), 1.566), ...tiers(x(w - 1.535), 0.821))
  if (wide) holes.push(...tiers(x(9.863), 1.377))
  lower(k, w, holes, seed, corner)
}

// Photographed through the gap beside the low brick link. At ground
// level the same narrow opening is glazed.
// https://www.onthemarket.com/details/18630241/
function loggiaEnd(k: Kit, w: number) {
  const [light, ...upper] = tiers(w - 1.747, 0.837)
  const slots = upper.map((o) => ({ ...o, kind: 'recess' as const, deep: 0.448 }))
  wall(k, w, low, pale, [light, ...slots], 8)
  for (const o of slots) {
    k.at(o.x, o.low, -0.064, 0, () => rail(k, o.w, 0, metal))
    k.box(o.x, o.low - 0.152, -0.024, o.w + 0.063, 0.302, 0.118, stone)
  }
  for (let i = 0; i < 3; i++) k.box(w / 2, 2.906 * i + 2.547, -0.035, w + 0.026, 0.104, 0.181, stone)
}

function returnBay(k: Kit, w: number, doors: boolean, first: boolean) {
  const holes = doors
    ? [...tiers(1.123, 0.731), ...tiers(4.647, 0.755).slice(1)]
    : [...tiers(w * 0.712, 0.752), ...tiers(w * 0.308, 0.752)]
  lower(k, w, holes, first ? 23 : 12)
  if (first) pipe(k, w - 0.18, low)
}

function southernFront(k: Kit, w: number) {
  const pitch = (w - 0.478) / 3
  elevation(
    k,
    w,
    [0, 1, 2].flatMap((j) => stack(0.239 + (j + 0.5) * pitch, pitch - 0.35, true)),
    27
  )
}

// Photograph 7689436 sees the small side opening at the end of
// the third balcony stack. The larger opening is visible from the avenue.
function balconyReturn(k: Kit, w: number, side: boolean) {
  const first = stack(side ? w / 2 : 1.464, side ? w - 0.393 : 2.332, true)
  const holes: Hole[] = first.map((o) => ({ ...o, deep: 0.184 }))
  if (!side) holes.push(...stack(4.461, 2.429, true), ...stack(7.016, 1.364))
  wall(k, w, high, pale, holes, 11)
  for (const [i, o] of holes.entries()) {
    if (o.kind !== 'recess') continue
    if (side) {
      k.at(o.x, o.low, -0.063, 0, () => rail(k, o.w, 0, metal))
    } else {
      const deep = i < 4 ? 1.6 : o.deep
      loggia(k, { ...o, deep }, i + 6)
      if (i < 4) {
        k.box(o.x + o.w / 2, (o.low + o.top) / 2, -deep / 2, 0.093, o.top - o.low, deep, 'stock:#94724c')
        k.box(o.x, o.top + 0.044, -deep / 2, o.w, 0.098, deep, stone)
      }
    }
  }
  for (let i = 0; i < 4; i++) k.box(w / 2, i * 2.906 + 2.547, -0.044, w + 0.022, 0.1, 0.157, stone)
}

export function ospreySouth(k: Kit, { points, id }: Feature) {
  const tall = id === 'w1087794832',
    wide = id === 'w995663245',
    corner = id === 'w1087794828'
  const p = corner ? avenueEnd : points
  const j = corner ? 3 : tall ? 2 : 1
  const a = p[j],
    b = p[j + 1]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = tall ? 8.857 : wide ? 16.636 : w / 2
  const radius = tall ? 1.464 : 2.232
  const left = mid - radius,
    right = mid + radius
  const set = tall ? 0.756 : 1.577
  const height = tall ? high : low
  const at = frameOf(a, b)
  const cut: Vec2[] = [
    at(left - w / 2, 0),
    at(left - w / 2, -set),
    at(right - w / 2, -set),
    at(right - w / 2, 0),
  ]
  flatRoof(k, [...p.slice(0, j + 1), ...cut, ...p.slice(j + 1)], height - 0.045, 'metal:#817970')
  edge(k, a, b, () => {
    if (tall) southernFront(k, left)
    else wing(k, left, true, wide, !corner && !wide, 4, corner)
    k.at(left, 0, 0, Math.PI / 2, () => wall(k, set, height, pale, [], 4))
    k.at(left, 0, -set, 0, () => {
      commonHall(k, right - left, tall)
      k.box(radius, (tall ? 11.26 : 8.498) + 0.034, -0.872, right - left, 0.083, 1.768, 'metal:#82796d')
      k.box(radius, height - 0.317, -1.685, right - left, 0.632, 0.178, stairBrick.tint)
    })
    k.at(right, 0, -set, -Math.PI / 2, () => wall(k, set, height, pale, [], 5))
    k.at(right, 0, 0, 0, () => {
      if (tall) southernFront(k, w - right)
      else wing(k, w - right, false, wide, false, 17)
    })
  })
  for (const [i, u] of p.entries())
    if (i !== j)
      edge(k, u, p[(i + 1) % p.length], (span) => {
        if (tall && (i === 4 || i === 5)) balconyReturn(k, span, i === 4)
        else if (tall) back(k, span, 4, i + 1, i === 6)
        else if (corner && i === 4)
          lower(
            k,
            span,
            [
              ...tiers(2.164, 2.997, true),
              ...tiers(6.273, 1.48),
              ...tiers(10.534, 0.811),
              ...tiers(15.198, 1.399),
              ...tiers(span - 1.679, 0.718),
            ],
            26
          )
        else if (corner && i === 2) loggiaEnd(k, span)
        else if (!corner && i === 2) returnBay(k, span, !wide, false)
        else if (!corner && i === 0) returnBay(k, span, false, true)
        else back(k, span, 3, i + 11, i === (corner ? 1 : 3))
      })
}
