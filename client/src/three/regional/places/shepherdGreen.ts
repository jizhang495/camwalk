import type { Vec2 } from '../../../geo'
import { edge } from '../../blocks/kestrelRiseFlats'
import { flatRoof } from '../../blocks/sidneyCourts'
import { rigid, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { meadowCourt, meadowGarage } from '../meadowGarages'
import { ospreySouth } from '../ospreySouth'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { metal, store, wall } from '../railwayLights'
import { opening } from '../renardLights'
import { cornerFlats, greenWing, shepherdHouse } from '../shepherdHouses'
import { paintYard, rails as fence } from '../yardParts'
import type { Quad } from '../yardPlan'
import {
  avenueFlats,
  gate,
  garages,
  lamp,
  link,
  lowerFlats,
  pairs,
  posts,
  rails,
  yards,
} from './plans/shepherdGreen'

const homes: NonNullable<Place['homes']> = { w1201814949: cornerFlats }
for (const [id, n, face, left] of pairs) homes[id] = (k, f) => shepherdHouse(k, f, n, face, left)
for (const id of lowerFlats) homes[id] = greenWing
for (const id of avenueFlats) homes[id] = ospreySouth
homes[garages[0]] = (k, f) => meadowGarage(k, f, 2)
homes[garages[1]] = (k, f) => meadowGarage(k, f, 3)
homes[garages[2]] = meadowCourt

const stock = coat('gault:#c39e77:#d6bb9a:0.424')
function utility(k: Kit, p: Quad, wide: boolean) {
  const top = wide ? 3.143 : 3.101
  flatRoof(k, p, top - 0.037, 'metal:#897d70')
  for (const [j, a] of p.entries()) {
    if (wide && (j === 1 || j === 3)) continue
    if (!wide && j === 2) continue
    edge(k, a, p[(j + 1) % 4], (w) => {
      const doors = j === 0 ? [opening(w / 2, wide ? 1.029 : 1.822, 0.094, 2.274, 'door')] : []
      wall(k, w, top, stock, doors, 2)
      for (const door of doors) {
        store(k, door)
        const a = door.x + door.w / 2 + 0.31
        k.cyl(a, 1.776, 0.072, 0.123, 0.123, 0.154, metal, 10, Math.PI / 2)
        k.cyl(a, 1.776, 0.15, 0.089, 0.089, 0.025, 'light:#efe9cb', 10, Math.PI / 2)
      }
    })
  }
}

function standard(k: Kit, p: Vec2) {
  stand(k, p, 0.945, () => {
    k.cyl(0, 3.444, 0, 0.046, 0.079, 7.357, metal, 10)
    k.cyl(0, 0.523, 0, 0.088, 0.103, 1.232, metal, 10)
    k.rod(0, 7.041, 0, 0, 7.327, 0.332, 0.046, metal, 6)
    k.rod(0, 7.327, 0.332, 0, 7.412, 0.818, 0.042, metal, 6)
    k.cyl(0, 7.387, 0.852, 0.147, 0.297, 0.142, metal, 12)
    k.cyl(0, 7.286, 0.852, 0.271, 0.199, 0.068, 'light:#e6dbc6', 12)
  })
}

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    for (const { line, height } of rails) {
      fence(k, line, height, 'castConcrete:#c8b891', 'castConcrete:#decea9', 0.127)
      yield
    }
    rigid(k, k.ground(...gate[0]), () => utility(k, gate, false))
    rigid(k, k.ground(...link[0]), () => utility(k, link, true))
    yield
    standard(k, lamp)
    for (const p of posts)
      stand(k, p, 0.498, () => {
        k.box(0, 0.393, 0, 0.153, 1.098, 0.153, 'matte:#988064')
        k.box(0, 0.941, 0, 0.157, 0.031, 0.157, 'matte:#c1ae8c')
      })
  },
} satisfies Place
