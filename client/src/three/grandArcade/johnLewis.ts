import type { Kit } from '../kit'
import { escalatorBank } from './courtFurniture'
import { beauty, beautyWall } from './jlBeauty'
import { cafe, cafeBackdrop, cafeTable, cafeWall } from './jlCafe'
import { cookshop, cookshopWall } from './jlCookshop'
import { jlUnits } from './jlDeck'
import { electrical, electricalWall } from './jlElectrical'
import { jlEntrance } from './jlEntrance'
import { fashion, fashionWall } from './jlFashion'
import { home, homeWall } from './jlHome'
import { menswear, menswearWall } from './jlMenswear'
import { jlCookware, jlEscalators, jlHeights } from './jlPlan'
import { jlFinish, jlStructure } from './jlShell'
import { jlSigns } from './jlSigns'

// The bridges and the ground-floor turn are open, including when viewed
// from the opposite balcony. Nothing here depends on door motion.
export function arcadeApproaches(k: Kit) {
  for (const level of [0, 1, 2]) k.later(() => jlEntrance(k, level))
}

// The stairwell gives a long view through all five storeys. Keep the
// structure, plain slabs and moving steps together. Lettering, paving,
// ceiling detail and stock belong to the floor that can see them.
export function storeStructure(k: Kit) {
  for (const [i] of jlHeights.entries()) k.later(() => jlStructure(k, i - 1))
  for (const bank of jlEscalators) k.later(() => escalatorBank(k, bank))
}

const departments = [
  [menswear, menswearWall],
  [beauty, beautyWall],
  [fashion, fashionWall],
  [electrical, electricalWall],
  [home, homeWall],
]
export function salesFloor(level: number) {
  const index = level + 1
  return (k: Kit, night: boolean, rain: boolean) => {
    k.later(() => jlFinish(k, level))
    k.later(() => jlSigns(k, level))
    if (level === 1 || level === 3)
      k.later(() => k.at(-27.5, jlHeights[index], -57, 0, () => cafeBackdrop(k, level, night, rain)))
    for (const { x, s, yaw, kind, display } of jlUnits[index]) {
      k.later(() =>
        k.at(x, jlHeights[index], -s, yaw, () => {
          if (display === 'coffee') return cafe(k, level)
          if (display === 'menu') return cafeWall(k, level)
          if (display === 'table') return cafeTable(k, level)
          const wall = display === 'wall'
          // Beauty meets the arcade, with Cookshop and Gifts on the
          // Downing Street side of the ground floor.
          if (!level && (wall ? kind >= 6 : jlCookware(x, s)))
            return wall ? cookshopWall(k, kind - 6) : cookshop(k, kind - 8)
          departments[index][wall ? 1 : 0](k, kind)
        })
      )
    }
  }
}
