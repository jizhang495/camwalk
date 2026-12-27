import type { Vec2 } from '../../geo'
import { lion, rise } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'

// w1539794531–36 and w1539794542. Keep the public part of each unit
// inside its party walls. Allow a metre behind each display which turns
// the corner into Fisher Square. Sales floor depths are estimates. The
// two shorter rooms stop where the ground rises towards Fisher Square.
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=2
function front(
  id: string,
  name: string,
  kind: ShopKind,
  a: Vec2,
  b: Vec2,
  depth: number,
  opening: number,
  left = 0.12,
  right = 0.12
) {
  const [start, s] = a
  const dx = b[0] - start
  const width = Math.abs(dx) - left - right
  const x = start + Math.sign(dx) * (left + width / 2)
  const plan = shop({
    id: 'yard-' + id,
    name,
    kind,
    wing: 'yard',
    level: 0,
    base: rise(x, s),
    x,
    s,
    yaw: dx > 0 ? 0 : Math.PI,
    width,
    depth,
    opening,
    height: 3.65,
    head: 2.89,
  })
  return { a, b, plan }
}

const near = lion[0][1],
  far = lion[1][1]
export const yardFronts = {
  ee: front('ee', 'EE', 'tech', lion[1], [80.32, far], 5.1, 2.18),
  sabo: front('sabo', 'Thomas Sabo', 'jewels', [80.32, far], [87.05, far], 5, 1.86),
  // Keep both jambs on the same grade below the change at x=91.
  vision: front('vision', 'Vision Express', 'service', [87.05, far], lion[2], 8.4, 1.8, 0.12, 1.02),
  holland: front('holland', 'Holland & Barrett', 'food', lion[4], [110.45, lion[4][1]], 9.2, 2.48, 1.02),
  ernest: front('ernest', 'Ernest Jones', 'jewels', lion[12], [89.56, near], 7.8, 1.82),
  hotel: front('hotel', 'Hotel Chocolat', 'food', [89.56, near], [81.48, near], 8, 2.12),
  tiger: front('tiger', 'Flying Tiger Copenhagen', 'home', [81.48, near], lion[0], 9.6, 2.44),
}

export const yardRetail: Shop[] = Object.values(yardFronts).map(({ plan }) => plan)
