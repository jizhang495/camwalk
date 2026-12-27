import { arcadeFloor, hallLocal } from '../arcadePlan'
import { branchRetail } from './branchRetail'
import { churchRetail } from './churchRetail'
import { courtRetail } from './courtRetail'
import { hallShops } from './hallRetail'
import { mallRetail } from './mallRetail'
import { shopLocal, shopPoint, type Shop } from './retailTypes'
import { upperRetail } from './upperRetail'
import { yardRetail } from './yardRetail'
import { yardUpperRetail } from './yardUpperRetail'

export const shops: Shop[] = [
  ...hallShops,
  ...courtRetail,
  ...mallRetail,
  ...upperRetail,
  ...yardRetail,
  ...yardUpperRetail,
  ...churchRetail,
  ...branchRetail,
]

// Shared by the listener and the chase camera. Test the small number of
// nearby rectangles in their own coordinates, including the splayed mall.
const rooms = shops.map((shop) => {
  const [x, s] = shopPoint(shop, 0, shop.depth / 2)
  return { shop, x, s, radius2: (shop.width ** 2 + shop.depth ** 2) / 4 + 0.01 }
})

export function localShop(x: number, s: number, height: number) {
  for (const room of rooms) {
    if ((x - room.x) ** 2 + (s - room.s) ** 2 > room.radius2) continue
    const { shop } = room
    if (height < shop.base - 0.24 || height >= shop.base + shop.height) continue
    const [along, d] = shopLocal(shop, x, s)
    if (Math.abs(along) <= shop.width / 2 && d >= 0 && d <= shop.depth) return shop
  }
}

export function shopAt(x: number, z: number, feet: number) {
  return localShop(...hallLocal(x, z), feet - arcadeFloor)
}
