import type { Kit } from '../kit'
import { broadTree } from './castleEndTrees'
import { limes } from './vergePlan'

export { limes }

const byWay = new Map<string, typeof limes>()
for (const tree of limes) byWay.set(tree.way, [...(byWay.get(tree.way) ?? []), tree])

const lime = ['#b2cb7c', '#9dba6b', '#c1d68d', '#8cab5f']
export function paintLimes(k: Kit, way: string, segment: number) {
  for (const { at, height: h, ...tree } of byWay.get(way) ?? [])
    if (tree.segment === segment)
      broadTree(k, {
        at,
        h,
        clear: 1.2 + h * 0.1,
        r: h * 0.36,
        girth: tree.girth,
        tints: lime,
        bark: '#5d5347',
        limbs: 17,
        sprays: 34,
        size: 0.4 + h * 0.038,
        tight: 0.75,
      })
}
