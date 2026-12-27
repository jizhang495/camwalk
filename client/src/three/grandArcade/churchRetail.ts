import { church, rise } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'

// w375384960. Face inwards from Church Walk. Use the middle of each
// doorway as the datum where the concourse falls towards the pavement.
const [[west, court], [east], [, street]] = church

function bay(
  id: string,
  name: string,
  kind: ShopKind,
  a: number,
  b: number,
  depth: number,
  opening: number,
  width = Math.abs(b - a) - 0.32,
  s = (a + b) / 2
) {
  const side = a < b ? 1 : -1
  const x = side > 0 ? west : east
  const threshold = (a + b) / 2
  const plan = shop({
    id: 'church-' + id,
    name,
    kind,
    wing: 'church',
    level: 0,
    x,
    s,
    yaw: (side * Math.PI) / 2,
    base: rise(x, threshold),
    door: side * (threshold - s),
    width,
    depth,
    opening,
    head: threshold < 63 ? 2.47 : 2.89,
    height: 3.65,
  })
  return { a, b, plan }
}

// Keep the court end of Ernest Jones as its entrance. The little phone
// shop fits between the stair return at x93.8 and the lift lobby.
export const churchFronts = {
  gifts: bay('gifts', '', 'home', street, 58.34, 6.1, 1.62, 6.2),
  cookies: bay('cookies', 'Millie’s Cookies', 'food', 58.34, 61.2, 5.5, 1.54),
  mobilise: bay('mobilise', 'Mobilise', 'tech', 63.4, 65.48, 2.02, 1.52, 1.8),
  bureau: bay('eurochange', 'eurochange', 'service', 67.56, 71.69, 6.4, 1.64),
  specs: bay('specsavers', 'Specsavers', 'service', court, 85.6, 8.25, 2.04),
  boots: bay('boots', 'Boots Opticians', 'service', 85.6, 80.83, 7.3, 1.76),
  hotter: bay('hotter', 'Hotter', 'shoes', 80.83, 76.49, 7.2, 1.68),
  // One floor behind the three Sports Direct windows. Leave space
  // behind the separate street display and enter through the middle bay.
  sports: bay('sports', 'Sports Direct', 'fashion', 68.97, 63, 10, 2.52, 23.7, 64.25),
}

export const churchRetail: Shop[] = Object.values(churchFronts).map(({ plan }) => plan)
