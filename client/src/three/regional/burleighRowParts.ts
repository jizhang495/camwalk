import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet, type Point } from './homeFinish'

// Shopfronts for the two buildings between Burleigh Place and the Red Cross shop on Burleigh
// Street. All positions are metres in the frame of the wall, with +Z towards the street.
const goods = ['#6f4b40', '#3f4e5a', '#8d7a55', '#565f49', '#a8a49a', '#54434f', '#c0b7a4', '#35393f']

/** Shop window: a lit room, stock on shelves, the frame and one or more panes. */
export function shopWindow(
  k: Kit,
  [l, r]: Vec2,
  [low, top]: Vec2,
  { frame, panes = 2, clear = false, deep = 0.5, seed = 0, back = '#8d8577', stock = true, sill = frame }: { frame: string; panes?: number; clear?: boolean; deep?: number; seed?: number; back?: string; stock?: boolean; sill?: string }
) {
  const w = r - l, x = (l + r) / 2
  if (!clear) shallowCase(k, l, r, low, top, deep, seed, back, stock)
  k.box(x, (low + top) / 2, -0.035, w, top - low, 0.01, 'plateGlass:#9db0b6')
  for (let i = 0; i <= panes; i++) k.box(l + 0.03 + (i * (w - 0.06)) / panes, (low + top) / 2, -0.02, 0.06, top - low, 0.08, frame)
  k.box(x, top - 0.03, -0.02, w, 0.06, 0.08, frame)
  k.box(x, low + 0.03, -0.005, w + 0.02, 0.07, 0.12, sill)
}

function shallowCase(k: Kit, l: number, r: number, low: number, top: number, deep: number, seed: number, back: string, stock: boolean) {
  const w = r - l,
    x = (l + r) / 2,
    z = -deep
  sheet(k, l, r, low, top, z, back)
  const floor = dim(back, 0.7),
    side = dim(back, 0.8)
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  // The room stops 1.5 cm behind the faces of the frame.
  const [a, b] = [l + 0.015, r - 0.015],
    [y0, y1] = [low + 0.015, top - 0.015]
  quad([a, y0, 0], [b, y0, 0], [b, y0, z], [a, y0, z], floor)
  quad([a, y1, z], [b, y1, z], [b, y1, 0], [a, y1, 0], '#d8d2c2')
  quad([a, low, 0], [a, low, z], [a, top, z], [a, top, 0], side)
  quad([b, low, z], [b, low, 0], [b, top, 0], [b, top, z], side)
  k.box(x, top - 0.1, z + 0.2, w * 0.9, 0.03, 0.08, 'light:#ffedc6')
  if (stock)
    for (let i = 0, u = l + 0.18; u < r - 0.3; i++) {
      const n = Math.round(seed) * 5 + i * 3,
        wide = 0.26 + ((n * 7) % 5) * 0.07,
        high = 0.24 + ((n * 11) % 7) * 0.11
      k.box(u + wide / 2, low + high / 2, z + 0.24, wide, high, 0.2, goods[n % goods.length])
      if (i % 2) k.box(u + wide / 2, low + 1.05 + high / 4, z + 0.13, wide * 0.9, high / 2 + 0.1, 0.12, goods[(n + 3) % goods.length])
      u += wide + 0.13
    }
  k.box(x, low + 1, z + 0.12, w - 0.1, 0.03, 0.22, '#c8c0ae')
}

/** Glazed shop door in its frame, `low` to `top`. */
export function shopDoor(k: Kit, x: number, w: number, [low, top]: Vec2, frame: string, z = -0.12, clear = false) {
  sheet(k, x - w / 2, x + w / 2, low, top, z - 0.02, clear ? 'plateGlass:#9db0b6' : 'glass:#39424a')
  const head = Math.min(top - 0.06, low + 2.12)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.035), (low + top) / 2, z + 0.02, 0.07, top - low, 0.09, frame)
    k.box(x + s * (w / 2 - 0.12), (low + head) / 2, z + 0.01, 0.09, head - low, 0.05, frame)
  }
  k.box(x, top - 0.03, z + 0.02, w, 0.06, 0.09, frame)
  k.box(x, head, z + 0.015, w, 0.09, 0.07, frame)
  k.box(x, low + 0.13, z + 0.01, w - 0.14, 0.24, 0.05, frame)
  k.box(x + w / 2 - 0.2, low + 1.05, z + 0.06, 0.03, 0.42, 0.03, 'metal:#c3c4c1')
}

/** Board on two scrolled iron arms, blank or with its own paint on both sides. */
export function scrollSign(k: Kit, x: number, y: number, [w, h]: Vec2, paint: string, from = 0.22) {
  const iron = '#202124',
    z = from + w / 2
  k.box(x, y, z, 0.05, h, w, paint)
  k.box(x, y, z, 0.056, h - 0.12, w - 0.12, dim(paint.replace(/^[a-z]+:/, ''), 1.14))
  k.box(x, y + h / 2 + 0.14, (z + w / 2) / 2, 0.025, 0.025, z + w / 2, iron)
  for (let i = 0; i < 3; i++) {
    const c = from + 0.1 + i * 0.22
    for (let j = 0; j < 7; j++) {
      const [a, b] = [(j / 7) * 5.2 - 1, ((j + 1) / 7) * 5.2 - 1]
      k.rod(x, y + h / 2 + 0.26 + 0.09 * Math.sin(a), c + 0.09 * Math.cos(a), x, y + h / 2 + 0.26 + 0.09 * Math.sin(b), c + 0.09 * Math.cos(b), 0.009, iron, 4)
    }
  }
  for (const d of [-0.36, 0.36]) k.box(x, y + h / 2 + 0.07, z + d * w, 0.014, 0.14, 0.014, iron)
}

/** Awning of plain cloth on two arms. */
export function blind(k: Kit, [l, r]: Vec2, y: number, out: number, drop: number, cloth: string) {
  const a: Point = [l, y - drop, out],
    b: Point = [r, y - drop, out],
    c: Point = [r, y, 0.1],
    d: Point = [l, y, 0.1]
  k.tri(a, b, c, cloth)
  k.tri(a, c, d, cloth)
  k.box((l + r) / 2, y - drop - 0.09, out, r - l, 0.2, 0.015, cloth)
  k.box((l + r) / 2, y + 0.02, 0.12, r - l + 0.05, 0.12, 0.13, '#d9dadb')
  for (const u of [l + 0.1, r - 0.1]) k.rod(u, y - 0.42, 0.06, u, y - drop - 0.02, out - 0.03, 0.014, '#c9cacb', 5)
}

/** Alternating quoins of buff stone beside a line. `side` is -1 on the left of it. */
export function quoins(k: Kit, x: number, [low, top]: Vec2, side: number, tint: string, long = 0.36, short = 0.22, out = 0.03) {
  const high = 0.225,
    n = Math.max(1, Math.round((top - low) / high)),
    each = (top - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? long : short
    k.box(x + (side * w) / 2, low + (i + 0.5) * each, out / 2 - 0.02, w, each - 0.012, out + 0.04, tint)
  }
}
export const stoneOf = (hex: string) => coat('render:' + hex).tint
