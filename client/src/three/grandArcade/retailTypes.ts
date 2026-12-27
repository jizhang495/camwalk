import type { Vec2 } from '../../geo'
import { first, second } from './levels'
import { rise } from './plan'

export type ShopKind =
  | 'fashion'
  | 'shoes'
  | 'jewels'
  | 'beauty'
  | 'tech'
  | 'home'
  | 'food'
  | 'service'
  | 'cinema'
export type ShopWing = 'hall' | 'court' | 'mall' | 'yard' | 'church' | 'petty'

// The origin is the centre of the shopfront in the common arcade plan.
// Local u runs to the right when looking in. Depth d increases into the
// shop, so its position in a Kit facing the concourse is (u, y, -d).
export type Shop = {
  id: string
  name: string
  kind: ShopKind
  wing: ShopWing
  level: 0 | 1 | 2
  base: number
  x: number
  s: number
  yaw: number
  width: number
  depth: number
  door: number
  opening: number
  height: number
  head: number
}
type Plan = Omit<Shop, 'base' | 'door' | 'height' | 'head'> &
  Partial<Pick<Shop, 'base' | 'door' | 'height' | 'head'>>

export function shop(p: Plan): Shop {
  const base = p.level === 2 ? second : p.level === 1 ? first : 0
  return { door: 0, height: p.level ? 3.34 : 4.1, head: 2.64, base, ...p }
}

export function shopPoint(shop: Shop, u: number, d: number): Vec2 {
  const cos = Math.cos(shop.yaw),
    sin = Math.sin(shop.yaw)
  return [shop.x + u * cos - d * sin, shop.s + u * sin + d * cos]
}

export function shopLocal(shop: Shop, x: number, s: number): Vec2 {
  const cos = Math.cos(shop.yaw),
    sin = Math.sin(shop.yaw)
  const dx = x - shop.x,
    ds = s - shop.s
  return [dx * cos + ds * sin, ds * cos - dx * sin]
}

// The sloping streets of Lion Yard meet level shop floors. At the two
// jambs, return offsets above the shop floor in local left-to-right order.
// Both taper to zero over the first half metre of the sales floor.
export const thresholdDepth = 0.5
export function shopThreshold(shop: Shop): [number, number] | undefined {
  if (shop.level || (shop.wing !== 'yard' && shop.wing !== 'church' && shop.wing !== 'petty')) return
  const offset = (u: number) => rise(...shopPoint(shop, u, 0)) - shop.base
  const left = offset(shop.door - shop.opening / 2)
  const right = offset(shop.door + shop.opening / 2)
  if (Math.max(Math.abs(left), Math.abs(right)) > 0.001) return [left, right]
}
