import type { Vec2 } from '../../geo'
import { coat } from '../regional/homeFinish'
import type { Plane } from '../regional/homePlan'
import { barge, crest, eaves, roof } from '../regional/perneHouses'
import { range, type Look } from '../regional/plainRanges'
import { frameOn, heightAt, onPlan, toWorld } from '../regional/planBlocks'
import { holmOak, tree } from '../regional/sidgwickPlanting'
import type { BuildingDetail } from './types'

// Garage at the mouth of the alley to Pebble Yard, with its end to Montague
// Road. A tree of 11 m stands over it, so the survey of 2019 says nothing about
// its roof, and no photograph was found. Gable, slate and boarded doors are by
// type. The tree is where the survey has its crown. U runs west along the end
// wall, V away from the road.
const look: Look = { brick: coat('gault:#a09170'), frame: '#dcd8cc', paint: '#4f5a52', sill: '#a49b84' }
const wide = 4.4,
  deep = 8.27,
  low = 2.4
const planes: Plane[] = [
  [0.63, 0, low + 0.63 * 0.18],
  [-0.63, 0, low + 0.63 * (wide + 0.18)],
]

const garage: BuildingDetail = {
  id: 'w169446006',
  name: 'Garage beside 2a Montague Road',
  view: [1034.7, -1169.8, 1033.3, -1159.5, 1.8],
  mass(k, b) {
    const base = frameOn([1035.5, -1159.2], [1031.1, -1159.8])
    onPlan(k, b, base, low, (bed) => {
      range(bed, [0, 0], [wide, 0], planes, look, [['boards', wide / 2, 2.5, 0.02, 2.1]])
      range(bed, [wide, 0], [wide, deep], low - 0.02, look, [['sash', 5.4, 0.9, 1.1, 0.9]])
      range(bed, [wide, deep], [0, deep], planes, look)
      range(bed, [0, deep], [0, 0], low - 0.02, look, [['boards', 1.6, 0.85, 0.02, 1.98]])
      const ring: Vec2[] = [
        [-0.18, -0.15],
        [wide + 0.18, -0.15],
        [wide + 0.18, deep + 0.15],
        [-0.18, deep + 0.15],
      ]
      roof(k, planes, ring, 'slate:#64666a', low)
      const top = heightAt(planes[0], [wide / 2, 0])
      crest(k, [wide / 2, top, -0.15], [wide / 2, top, deep + 0.15], '#8a5040', 0.07)
      barge(k, ring[0], ring[1], planes, 0.17, '#dedacf')
      barge(k, ring[2], ring[3], planes, 0.17, '#dedacf')
      eaves(k, ring[1], ring[2], low, 0.17, '#dedacf', '#33373a')
      eaves(k, ring[3], ring[0], low, 0.17, '#dedacf', '#33373a')
    })
    if (k.scope !== 'building')
      tree(k, ...toWorld(base, [5.1, -0.8] as Vec2), {
        ...holmOak,
        height: 10.6,
        clear: 3.2,
        radius: 3,
        leaves: 900,
        size: 0.75,
        tints: ['#a9bf83', '#98b274', '#b8cb93', '#88a467'],
        bark: 'matte:#6b6357',
        girth: 0.17,
        core: undefined,
      })
    return true
  },
}
export default garage
