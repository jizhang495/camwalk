import { coat, onWall } from '../regional/causewayParts' // prettier-ignore
import { land, stand, yardWall } from '../regional/parsonageParts' // prettier-ignore
import { long, nineteen, terraceFront, terraceGarden } from '../regional/parsonagePlan'
import { northHouse, seventies } from '../regional/northTerrace'
import type { BuildingDetail } from './types'

export default {
  id: nineteen.id,
  name: '18 and 19 North Terrace',
  view: [957.5, -604.5, 953, -590.6, 4.2],
  mass: (k, b) => {
    const g = land(k, b, nineteen)
    stand(k, nineteen, g(4, -0.4), () => northHouse(k, long(nineteen), 9.55, { end: true }))
    if (k.scope === 'building') return true
    stand(k, nineteen, 0, () => {
      // Tall wall beside the lane under red tiles, then the low wall of the gardens on its concrete foot.
      yardWall(k, terraceGarden, g, (u, v) => g(u, v) + 2.36, seventies.brick, 'brick:#9a5038')
      yardWall(k, terraceFront, g, (u, v) => g(u, v) + 1.55, coat('gault:#a58a62'), 'stone:#b3ad9f')
      for (const [a, b] of [[terraceFront[0], terraceFront[1]]]) onWall(k, a, b, (w) => {
        const n = Math.round(w / 2)
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n
          k.box(t * w, g(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) + 0.12, 0.012, w / n + 0.004, 0.8, 0.27, 'concrete:#a09c92') // prettier-ignore
        }
      })
    })
    return true
  },
} satisfies BuildingDetail
