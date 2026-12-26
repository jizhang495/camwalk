import type { BuildingDetail } from './types'
import { deck } from '../regional/accordiaParts'
import { buttress, light, masonry, opening, stone, timberDoors } from '../regional/barnabasChurch'
import { highRange } from '../regional/homertonMasonry'
import { glazed, pitched, walls } from '../regional/placeParts'

// St John's. Along the sightline of w1095709045 the tall west window is
// above the original door. The later entrance faces the branch w1095709046.
// Keep the community rooms well below the nave and its clerestory.
const brick = 'brick:#b66954'
const low = 4.34
const model: BuildingDetail = {
  id: 'w172294686',
  name: 'St John the Evangelist, Hills Road',
  view: [1442.5, 2092.5, 1466.9, 2084.3, 5.7],
  wall: brick,
  eaves: 8.85,
  roofRise: 4.9,
  mass(k, site) {
    deck(k, site.points, low, 'metal:#686563')
    walls(k, site, low, ({ w }, base, i) => {
      const left = -w / 2,
        right = w / 2
      const aisle = (a: number, b: number, n: number) => {
        const span = (b - a) / n
        const lights = Array.from({ length: n }, (_, j) => ({
          x: a + span * (j + 0.5),
          sill: 1.02,
          spring: 2.43,
          w: 1.45,
          splay: 0.14,
          lights: 2,
          n: 4,
        }))
        masonry(
          k,
          [
            [a, base],
            [b, base],
            [b, low],
            [a, low],
          ],
          lights.map(opening),
          brick
        )
        lights.forEach((o) => light(k, o))
        for (let j = 1; j < n; j++) buttress(k, a + j * span, 0.46, 0.3, 1.49, 3.48, brick)
      }
      if (i === 13) {
        // Local zero is the north-west corner along the Hills Road face.
        const centre = left + 8.44
        aisle(left, centre - 4.55, 1)
        aisle(centre + 4.55, left + 17.67, 1)
        k.at(centre, 0, 0, 0, () => {
          highRange(
            k,
            brick,
            9.1,
            31.66,
            base,
            8.85,
            13.75,
            [
              { x: 0, sill: 0.04, spring: 1.85, w: 1.92, splay: 0.21, door: 'matte:#593629' },
              { x: 0, sill: 4.53, spring: 6.76, w: 5.21, splay: 0.26, lights: 5, n: 9 },
            ],
            7
          )
          k.box(0, 14.26, 0, 0.14, 1.2, 0.18, stone)
          k.box(0, 14.49, 0, 0.79, 0.14, 0.18, stone)
          k.box(0, 1.29, -0.23, 0.042, 2.49, 0.068, 'metal:#211e19')
          for (const s of [-1, 1]) {
            k.box(s * 0.13, 1.05, -0.19, 0.06, 0.23, 0.095, 'metal:#b8955e')
            for (const y of [0.62, 1.64]) k.box(s * 0.54, y, -0.22, 0.78, 0.07, 0.076, 'metal:#2a2521')
          }
        })
        const a = left + 17.67
        k.box((a + right) / 2, (low + base) / 2, -0.1, right - a, low - base, 0.2, brick)
        for (const u of [a + 1.8, a + 5.1, right - 1.65]) glazed(k, u, 0.94, 2.18, 2.26, { transom: 0.73 })
        timberDoors(k, left + 25.77, 2.2, 2.5, 2)
        k.box(left + 25.77, 2.65, 0.61, 3.6, 0.17, 1.49, 'metal:#52605b')
        // Set the secondary pitched roof into the plan of the south rooms.
        k.at(left + 26.09, 0, -10.78, Math.PI / 2, () =>
          pitched(k, {
            w: 10.8,
            d: 4.64,
            eaves: low,
            ridge: 6.92,
            finish: 'slate:#83655b',
            wall: brick,
            hips: [4.4, 4.4],
            trim: '#60473e',
          })
        )
      } else if (i === 7) {
        // The east end is the far gable of the high range.
        return
      } else if ([4, 9, 10, 11, 12].includes(i)) aisle(left, right, Math.max(1, Math.round(w / 4)))
      else {
        k.box(0, (low + base) / 2, -0.11, w, low - base, 0.22, brick)
        const n = Math.floor(w / 3.2)
        for (let j = 0; j < n; j++) glazed(k, ((j + 0.5) * w) / n + left, 1.15, 1.69, 1.91, { transom: 0.72 })
      }
    })
    return true
  },
}
export default model
