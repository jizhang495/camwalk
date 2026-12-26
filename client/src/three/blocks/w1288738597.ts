import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { region } from '../../geo/region'
import { bow, cornerId, joint } from '../regional/johnsBow'
import { fall, pink, pinkFront, ridge, tile } from '../regional/johnsBowFront'
import { gault } from '../regional/johnsRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { along } from '../regional/wallFrame'
import { foundationLevel, wallProfile } from '../foundations'
import type { BuildingDetail } from './types'

// 66 Bridge Street, the first 3.1 m of the pink front round the corner. The
// café front in dark grey-blue is that of 14 August 2022.
// https://historicengland.org.uk/listing/the-list/list-entry/1126226
// https://commons.wikimedia.org/wiki/File:63-65_Bridge_Street,_Cambridge.jpg
const model: BuildingDetail = {
  id: 'w1288738597',
  name: '66 Bridge Street',
  partOf: 'w1288738594',
  view: [87.6, -475.4, 81.3, -470.8, 4.2],
  wall: pink,
  roof: tile,
  eaves: 9,
  roofRise: 1.95,
  mass(k: Kit, site) {
    const p = site.points,
      corner = region.buildings.find((b) => b.id === cornerId)
    if (p.length !== 4 || !corner) return false
    const flat = k.scope === 'building',
      level = flat ? 0 : foundationLevel(site),
      // The front keeps the heights of the corner house.
      dy = flat ? 0 : foundationLevel(corner) - level,
      foot = (a: Vec2, b: Vec2) => (flat ? -0.12 : wallProfile(a, b, level, -0.12).base) - dy,
      inner = 6.7,
      rear = 7.3
    k.at(0, dy, 0, 0, () => {
      pinkFront(k, corner, 0, joint, inner)
      const q = ([x, z]: Vec2, h: number): Point => [x, h, z],
        end = ridge[1] - fall * (inner + ridge[0]),
        run = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]),
        side = (d: number): Vec2 => [
          p[1][0] + ((p[0][0] - p[1][0]) * d) / run,
          p[1][1] + ((p[0][1] - p[1][1]) * d) / run,
        ]
      // One slope behind falls from the roof of the corner house to No. 67.
      pitch(
        k,
        [
          q(p[3], 9.6),
          q(p[0], rear),
          q(side(inner - 0.3), rear),
          q(bow(0, -inner + 0.3).p, rear),
          q(bow(joint, -3.9).p, 9.6),
        ],
        tile
      )
      // The end wall is not quite square to the front. Fill the slopes out to it.
      const slope: Vec2[] = [
        [0.3, 8.97],
        [-ridge[0], ridge[1]],
        [inner, end],
      ]
      for (let i = 1; i < 3; i++) {
        const [[d, h], [e, g]] = [slope[i - 1], slope[i]]
        pitch(k, [q(bow(0.05, -d).p, h), q(side(d), h), q(side(e), g), q(bow(0.05, -e).p, g)], tile)
      }
      // The end wall shows over the roof of No. 67.
      along(k, p[0], p[1], (w) => {
        const low = foot(p[0], p[1])
        plate(
          k,
          [
            [w - inner, low],
            [w, low],
            [w, 8.97],
            [w - 0.3, 8.97],
            [w + ridge[0], ridge[1] - 0.03],
            [w - inner, end - 0.03],
          ],
          [],
          pink
        )
        plate(k, rect(0, low, w - inner, rear), [], gault)
      })
      along(k, p[3], p[0], (w) =>
        plate(
          k,
          [
            [0, foot(p[3], p[0])],
            [w, foot(p[3], p[0])],
            [w, rear],
            [0, 9.58],
          ],
          [],
          gault
        )
      )
      // Party wall over the lower roof between the two houses.
      along(k, p[2], p[3], (w) =>
        plate(
          k,
          [
            [0, 8],
            [w, 8],
            [w, 9.55],
            [3.9, 9.55],
            [2.9, 10.9],
            [0.3, 8.9],
          ],
          [],
          gault
        )
      )
    })
    return true
  },
}
export default model
