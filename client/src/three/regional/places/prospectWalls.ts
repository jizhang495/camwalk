import { bush } from '../orchardPlants'
import { bins as drawBins, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, garageDoor, gardenWall, pave } from '../placeParts'
import { layYards } from '../terraceYardParts'
import {
  beds,
  bedShrubs,
  bins,
  doors,
  face,
  garage,
  garages,
  pales,
  paleShrubs,
  redDoor,
  row,
  wallLines,
  yards,
} from './plans/prospectWalls'

// The photographs stand in plans/prospectWalls.ts.
const old = 'stock:#b3ab9a',
  cap = 'stock:#968e7c',
  wood = 'matte:#6d6152',
  tints = [
    ['#7d8f3e', '#93a44c', '#697a33'],
    ['#5a7440', '#6d874e', '#486034'],
    ['#8a9a5c', '#9cab6c', '#75864b'],
  ]
const paints = ['#3b4a44', '#51402f', '#26303c', '#6b6f68', '#2f3431']

const place: Place = {
  *paint(k) {
    yield* layYards(k, yards)
    for (const line of wallLines) {
      gardenWall(k, line, 1.95, old, cap, 0.24)
      yield
    }
    // Garages with their doors in the line of the wall
    for (const [i, s] of garages.entries())
      stand(k, row.at(s, face + garage.deep / 2 - 0.1), row.yaw(s) + Math.PI, () => {
        const { wide, deep, high } = garage,
          brick = i % 2 ? 'stock:#c2b8a2' : old
        k.box(0, high / 2 - 0.15, 0, wide, high + 0.3, deep, brick)
        k.box(0, high + 0.04, 0, wide + 0.1, 0.1, deep + 0.1, 'felt:#77726a')
        k.at(0, 0, deep / 2 + 0.005, 0, () =>
          garageDoor(k, 0, 0.02, 2.3, ['#8d9290', '#2f4a3c', '#5b6a73', '#7a2f2b', '#d5d2c7', '#3a4038'][i], '#5c564c')
        )
      })
    yield
    const door = (paint: string) => {
      k.box(0, 0.98, 0, 1, 2.02, 0.05, '#3a352d')
      k.box(0, 0.97, 0.02, 0.86, 1.94, 0.05, paint)
      for (let j = -2; j <= 2; j++) k.box(j * 0.16, 0.97, 0.047, 0.012, 1.88, 0.008, '#1b1d1c')
      k.box(0, 2.03, 0, 1.16, 0.12, 0.09, cap)
    }
    for (const [i, s] of doors.entries())
      stand(k, row.at(s, face - 0.13), row.yaw(s) + Math.PI, () => door('matte:' + paints[(i * 3) % 5]))
    stand(k, redDoor.at, redDoor.yaw, () => door('matte:#8f3327'))
    drawBins(k, bins)
    yield
    // Brandon Court: weathered pales, then shrubs in beds along its front.
    along(k, pales, 1.8, (size) => {
      const n = Math.round(size / 0.15)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * size
        k.box(x, 0.56, 0, 0.085, 1.08, 0.022, wood)
        k.cyl(x, 1.13, 0, 0.004, 0.06, 0.08, wood, 4, 0, Math.PI / 4)
      }
      for (const y of [0.3, 0.85]) k.box(0, y, -0.035, size, 0.08, 0.045, wood)
      k.box(-size / 2, 0.58, -0.05, 0.09, 1.2, 0.09, wood)
    })
    for (const [from, to, near, far] of beds)
      pave(k, [row.at(from, -near), row.at(to, -near), row.at(to, -far), row.at(from, -far)], 0.02, 'grass:#6d5d49')
    for (const [i, { at, high, wide, kind }] of [...bedShrubs, ...paleShrubs].entries()) {
      bush(k, ...at, high, wide, tints[kind])
      if (i % 8 === 7) yield
    }
  },
}
export default place
