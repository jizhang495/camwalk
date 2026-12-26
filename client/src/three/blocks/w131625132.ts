import { opening, panel } from './botolphMasonry'
import { iron, tiled } from './downingCycleSheds'
import { drain, grille } from './downingHuts'
import { downingRange, type Wall } from './downingLabs'
import type { BuildingDetail } from './types'

// D039. Use the low brick and tile outbuilding at D029 as the local
// comparison. The west boundary wall and the attached stand stay clear.
const eaves = 2.726
const brick = 'brick:#d6af9d'
const roof = 'pantile:#bd8d73'

function yard(wall: Wall) {
  const { k, grade, holes, base } = wall
  const x = 0.238,
    y = grade(x)
  holes.push(opening(x, 1.819, base, y + 2.184, 0.158))
  panel(k, x, (base + y + 2.184) / 2, -0.158, 1.819, y + 2.184 - base, '#2f2726')
  k.box(x, y - 0.041, 0.019, 1.818, 0.173, 0.356, 'stone:#aa9883')
  k.box(x, y + 2.286, 0.035, 2.152, 0.211, 0.196, 'brick:#b28a75')
  for (const s of [-1, 1]) {
    const u = x + s * 0.434
    panel(k, u, y + 1.074, -0.129, 0.846, 2.103, 'metal:#5e554d', 0.741, 1)
    for (let j = -2; j <= 2; j++) panel(k, u + j * 0.159, y + 1.076, -0.107, 0.014, 2.087, '#403835')
    for (const v of [0.422, 1.681]) k.box(x + s * 0.713, y + v, -0.082, 0.332, 0.057, 0.051, iron)
    k.box(x + s * 0.086, y + 0.978, -0.045, 0.043, 0.224, 0.076, 'metal:#b4a695')
  }
  drain(wall, -1.719, eaves - 0.109)
}

export default {
  id: 'w131625132',
  name: 'Downing west yard D039',
  view: [253.275, 225.311, 254.329, 220.676, 1.809],
  wall: brick,
  roof,
  eaves,
  mass(k, site) {
    const face = downingRange(k, site, 'stone:#baa289', eaves)
    face(2, 3, yard, brick)
    face(1, 2, (wall) => grille(wall, 0.677, 1.957, 0.824), brick)
    face(
      0,
      1,
      (wall) => {
        grille(wall, 0.816, 1.937, 0.683)
        k.box(0, 0.139, 0.028, wall.w, 0.321, 0.082, 'brick:#af8b75')
      },
      brick
    )
    face(3, 0, () => {}, brick)
    const [d, a, b, c] = site.points
    tiled(k, [a, b, c, d], eaves, 1.211, roof)
    return true
  },
} satisfies BuildingDetail
