import { land, stand } from '../regional/parsonageParts'
import { eighteen, long, nineteen } from '../regional/parsonagePlan'
import { northHouse } from '../regional/northTerrace'
import type { BuildingDetail } from './types'

export default {
  id: eighteen.id,
  name: '18 North Terrace',
  partOf: nineteen.id,
  view: [946.5, -604.8, 946.4, -589.6, 4.2],
  mass: (k, b) => {
    stand(k, eighteen, land(k, b, eighteen)(2.6, -0.4), () => northHouse(k, long(eighteen), 7.5))
    return true
  },
} satisfies BuildingDetail
