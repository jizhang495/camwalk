import { bicycle } from '../../furniture'
import { rigid } from '../../kit'
import { boxAt } from '../laidStreet'
import { stands } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { picnicTable } from '../wolfsonFlatsParts'
import { picnic, rack, side, yaw } from './plans/wolfsonHouses'

const place: Place = {
  *paint(k) {
    rigid(k, k.ground(...picnic), () => k.at(picnic[0], 0, picnic[1], yaw, () => picnicTable(k)))
    shrub(k, -1166.98, 670.82, 0.79, '#557240')
    shrub(k, -1167.64, 670.55, 0.49, '#758354')
    yield
    const [x, z] = side.at(5.49, 0.31)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, side.yaw(0), () => k.box(0, 0.047, 0, 1.85, 0.266, 0.75, 'stone:#b1ada3'))
    )
    pave(k, boxAt(rack.at(rack.long / 2, 0), rack.yaw(0), rack.long + 0.19, 2.08), -0.013, 'flags:#b8ac97')
    stands(k, rack.at(0, 0), rack.at(rack.long, 0), 3, [
      [0, (kit) => bicycle(kit, '#414b53', true)],
      [2, (kit) => bicycle(kit, '#6e4037', false)],
    ])
  },
}
export default place
