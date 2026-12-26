import type { Kit } from '../kit'
import { broadTree, type Tree } from './castleEndTrees'
import type { AvenueTree } from './avenuePlan'

// Street trees of Greville Road and Brackyn Road. Both roads are read by their
// avenues, whose crowns start just over head height and close to a dense
// outline. Photographs: https://www.geograph.org.uk/photo/6317059 and
// https://www.geograph.org.uk/photo/6938570 (maples of Greville Road, 2019 and
// 2021), https://www.geograph.org.uk/photo/6622748,
// https://www.geograph.org.uk/photo/7335544 and
// https://www.geograph.org.uk/photo/6399007 (whitebeams of Brackyn Road, 2020
// and 2022). Where they stand is in the plan of each road.
type Look = Pick<Tree, 'tints' | 'bark' | 'limbs' | 'sprays' | 'stems' | 'tight'> & { leaf: number }
const looks: Record<AvenueTree['kind'], Look> = {
  // Boughs rise from one fork into a round head.
  forked: {
    tints: ['#7f9a55', '#6c8748', '#90a961', '#5f7a41'],
    bark: '#6a6055',
    limbs: 11,
    sprays: 42,
    stems: 3,
    tight: 1.05,
    leaf: 0.44,
  },
  // One stem up through an upright, egg-shaped head.
  upright: {
    tints: ['#8a9c62', '#768a52', '#9aa56a', '#67794a'],
    bark: '#6f675c',
    limbs: 12,
    sprays: 46,
    tight: 1.1,
    leaf: 0.38,
  },
}

export function paintAvenueTree(k: Kit, { at, h, crown, clear, girth, kind }: AvenueTree) {
  const { leaf, ...look } = looks[kind]
  // Outer sprays reach past the limbs, so the limbs stop a little short of the measured crown.
  broadTree(k, { ...look, at, h: h - 0.2, r: crown * 0.46, clear, girth, size: leaf + h * 0.055 })
}
