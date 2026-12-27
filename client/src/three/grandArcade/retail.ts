import type { Kit } from '../kit'
import { shopFixtures } from './retailLayout'
import { shops } from './retailPlan'
import type { Shop, ShopKind } from './retailTypes'
import { insideSign, shelfBacking } from './shopBacks'
import { shopBeauty } from './shopBeauty'
import { shopFashion } from './shopFashion'
import { coffeeFrieze, shopFood } from './shopFood'
import { shopGoods } from './shopGoods'
import { shopIllumination } from './shopIllumination'
import { shopServices } from './shopServices'
import { shopShell } from './shopShell'
import type { Section } from './sightlines'

const paint = {
  fashion: shopFashion,
  shoes: shopFashion,
  jewels: shopBeauty,
  beauty: shopBeauty,
  food: shopFood,
  tech: shopGoods,
  home: shopGoods,
  service: shopServices,
  cinema: shopServices,
} satisfies Record<ShopKind, typeof shopFood>

// A shelf always faces its customer. Collision uses the footprint along
// the shop axes, including for runs along the side walls.
export function stock(k: Kit, shop: Shop) {
  const furnish = paint[shop.kind]
  k.at(shop.x, shop.base, -shop.s, shop.yaw, () => {
    insideSign(k, shop)
    if (shop.id === 'court-starbucks') k.at(0, 3.02, -shop.depth + 0.09, 0, () => coffeeFrieze(k))
    for (const [i, f] of shopFixtures(shop).entries()) {
      if (f.kind === 'display') continue
      k.at(f.u, 0, -f.d, ((f.face ?? 0) * Math.PI) / 2, () => {
        k.later(() => furnish(k, shop, f.face ? { ...f, width: f.depth, depth: f.width } : f, i))
      })
    }
  })
}

// Keep all visible walls and lit windows in their wing's shared batches.
// Only the stock needs a close view and a separate lifetime.
export function shopRooms(k: Kit, wing: Section, night: boolean, all: boolean) {
  for (const shop of shops) {
    if (shop.wing !== wing) continue
    k.at(shop.x, shop.base, -shop.s, shop.yaw, () => {
      k.later(() => {
        shopShell(k, shop, night)
        shelfBacking(k, shop)
        shopIllumination(k, shop, night)
      })
    })
    if (all) stock(k, shop)
  }
}
