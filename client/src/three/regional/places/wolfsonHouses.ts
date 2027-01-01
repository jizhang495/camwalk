import { bicycle } from '../../furniture'
import { rigid, type Kit } from '../../kit'
import { boxAt } from '../laidStreet'
import { stands } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { picnic, rack, side, yaw } from './plans/wolfsonHouses'

function picnicTable(k: Kit) {
  const oak = 'wood:#765340',
    legs = 'wood:#5c4235'
  for (let i = -2; i <= 2; i++) k.box(0, 0.755, i * 0.141, 1.67, 0.049, 0.129, oak)
  for (const s of [-1, 1]) {
    k.box(0, 0.456, s * 0.621, 1.67, 0.049, 0.227, oak)
    k.box(s * 0.596, 0.389, 0, 0.084, 0.086, 1.435, legs)
    k.box(s * 0.304, 0.57, 0, 0.69, 0.071, 0.075, legs, 0, 0, -s * 0.483)
    for (const t of [-1, 1]) k.box(s * 0.596, 0.337, t * 0.419, 0.079, 0.917, 0.084, legs, -t * 0.518)
  }
}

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
