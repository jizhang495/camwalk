import type { Vec2 } from '../../geo'
import { steppedHouse } from '../regional/midsummerPlace'
import { on } from '../regional/napierPlan'
import { above, bush, garden, retaining, stand } from '../regional/parsonageParts'
import { bank, bankAt, eastReturn, two } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

const floor = 3.8

export default {
  id: two.id,
  name: '2 Midsummer Place',
  view: [1043.8, -616.6, 1042.8, -595.2, 5],
  mass: (k, b) => {
    stand(k, two, above(b, floor), () => steppedHouse(k))
    if (k.scope === 'building') return true
    const [s0, s1] = [bank.ends[2], bank.ends[3]]
    const edge: Vec2 = [1036.6, -592.6]
    retaining(k, [bankAt(s0), ...eastReturn])
    garden(k, [s0, s1], [edge, on(two, 0, -0.02)], floor - 0.02)
    for (const [u, v, size, tint] of [[0.6, -1.8, 0.9, '#5f7c46'], [4.4, -1.1, 0.8, '#7b8d55'], [7.4, -2.6, 1, '#4f6c3a']] as const) bush(k, on(two, u, v), floor, size, tint) // prettier-ignore
    return true
  },
} satisfies BuildingDetail
