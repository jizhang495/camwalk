import type { Vec2 } from '../../geo'
import { petty, rise } from './plan'
import { shop, type Shop, type ShopKind } from './retailTypes'

// The two banks of Petty Cury, w1539794538–43, w1539808844–46 and
// w1539977581. Sightlines from the square continue past the corner
// jeweller. Vision Express and Holland & Barrett face the square and
// have only display windows along the Fisher Square passage.
// https://www.thelionyard.co.uk/stores/
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=2
function unit(
  side: 'west' | 'east',
  id: string,
  name: string,
  kind: ShopKind,
  l: number,
  r: number,
  depth: number,
  opening: number,
  bayLeft = l,
  bayRight = r
) {
  const east = side === 'east'
  const s = petty[east ? 0 : 1][1]
  const x = (l + r) / 2
  const entry = (bayLeft + bayRight) / 2
  const plan = shop({
    id: 'branch-' + id,
    name,
    kind,
    wing: 'petty',
    level: 0,
    base: rise(entry, s),
    x,
    s,
    yaw: east ? Math.PI : 0,
    width: r - l - 0.42,
    depth,
    height: 3.65,
    head: 2.89,
    opening,
    door: east ? x - entry : entry - x,
  })
  const a: Vec2 = [east ? bayRight : bayLeft, s]
  const b: Vec2 = [east ? bayLeft : bayRight, s]
  return { plan, a, b }
}

// Depths and the clear widths between the piers are estimates. Along
// the fall to the street the widest units open on their uphill side,
// with level sales floors behind stepped displays. The last 6 m under
// the low ceiling are display returns beside the street windows.
export const branchShopEnd = 152
export const branchBays = {
  smiggle: unit('west', 'smiggle', 'Smiggle', 'home', 110.45, 115.99, 8.5, 1.84),
  lush: unit('west', 'lush', 'Lush', 'beauty', 115.99, 121.83, 8.6, 2.04),
  summers: unit('west', 'summers', 'Ann Summers', 'fashion', 121.83, 127.06, 8.8, 1.8),
  typo: unit('west', 'typo', 'Typo', 'home', 127.06, 133.17, 8.5, 1.92),
  phones: unit('west', 'o2', 'O2', 'tech', 133.17, 138.59, 7.7, 1.8),
  hinds: unit('west', 'hinds', 'F.Hinds', 'jewels', 138.59, branchShopEnd, 5.95, 1.62, 138.59, 142.21),
  samuel: unit('east', 'samuel', 'H.Samuel', 'jewels', petty[0][0], 122.13, 9.35, 2.16),
  perfume: unit('east', 'perfume', 'The Perfume Shop', 'beauty', 122.13, 127.33, 7.65, 1.76),
  miniso: unit('east', 'miniso', 'MINISO', 'home', 127.33, branchShopEnd, 9.1, 2.4, 132, 140),
}
export const branchRetail: Shop[] = Object.values(branchBays).map(({ plan }) => plan)
