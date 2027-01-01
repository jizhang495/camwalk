import { meadowsStore } from '../meadowsStore'
import { bend, pitchedFlats } from '../ospreySchoolFlats'
import { gableHouse } from '../ospreySchoolGables'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { metal } from '../railwayLights'
import { paintYard } from '../yardParts'
import { frontRails, gate, lamps, storeAt, storeDepth, storeWidth, storeYaw, yards } from './plans/ospreySchool'

export default {
  homes: {
    w502718607: (k) => gableHouse(k, 1),
    w502718608: (k) => gableHouse(k, 0),
    w502718609: (k) => {
      for (const i of [2, 3, 4]) gableHouse(k, i)
    },
    w502718611: bend,
    w531236360: (k) => pitchedFlats(k, true),
    w531236361: (k) => pitchedFlats(k, false),
  },
  *paint(k) {
    yield* paintYard(k, yards)
    stand(k, storeAt, storeYaw, () => meadowsStore(k, storeWidth, storeDepth))
    // The darker boards on the garden gate are braced from the
    // bottom hinge to the latch. The fence behind it stays closed.
    stand(k, gate, storeYaw, () => {
      const timber = 'matte:#79624f'
      for (let i = -3; i <= 3; i++) k.box(i * 0.151, 0.946, 0.084, 0.148, 1.791, 0.043, 'matte:#947b64')
      for (const h of [0.188, 0.98, 1.752]) k.box(0, h, 0.122, 1.078, 0.103, 0.054, timber)
      k.rod(-0.486, 0.253, 0.116, 0.5, 1.71, 0.116, 0.058, timber, 4)
      k.box(-0.407, 0.942, 0.159, 0.227, 0.077, 0.043, metal)
    })
    for (const [p, yaw, h] of lamps) column(k, p, yaw, h, metal)
    // Four horizontal rails and square posts stand directly over
    // gravel beds. Leave the paving in front of each porch open.
    for (const line of frontRails) {
      along(k, line, 1.895, (w, _, last) => {
        for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.493, 0, 0.068, 1.091, 0.068, metal)
        for (let i = 0; i < 4; i++) k.box(0, 0.224 + i * 0.236, 0, w, 0.038, 0.038, metal)
      })
      yield
    }
  },
} satisfies Place
