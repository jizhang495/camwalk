import { fill, openWall, plane, type Spot } from '../regional/clareHallParts'
import { hole, type Hole } from '../regional/wychfieldParts'
import { hallEdge, hallPull, hallSurvey, iron } from './clareHallMain'
import type { BuildingDetail } from './types'

// The lantern and oculus of the old reading room belong to Elmside,
// directly against the north wall of this L-shaped range.
// https://historicengland.org.uk/listing/the-list/list-entry/1268365
// https://www.clarehall.cam.ac.uk/library/
const brick = 'brick:#dfb99d',
  tiles = 'plain:#6b4135',
  joinery = '#e6e2d5'
const eaves = 3.15,
  ridge = 5.52
export default {
  id: 'w161481368',
  name: 'Ashby Library and McLean Studies',
  partOf: 'r2162985',
  view: [-812, 52, -826.7, 38.3, 2.76],
  wall: brick,
  roof: 'slate:#de8c73',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 6) return false
    hallSurvey(k, site, 0, (wall, p) => {
      const nodes: Spot[] = p.map(([u, d]) => [u, d, eaves])
      nodes.push([13.65, 2.96, ridge], [2.84, 3.03, ridge], [2.77, 9.03, ridge])
      const slopes = [
        [0, 1, 6, 7],
        [1, 2, 6],
        [2, 3, 7, 6],
        [3, 4, 8, 7],
        [4, 5, 8],
        [5, 0, 7, 8],
      ]
      slopes.forEach((ids, i) => {
        plane(
          k,
          ids.map((id) => nodes[id]),
          tiles
        )
        const a = p[i],
          b = p[(i + 1) % 6]
        // Keep the valley and the two lengths of ridge visible above the hips.
        if (i !== 1) hallEdge(k, a, b, eaves, eaves, iron, 0.124)
        wall(a, b, (w, base, grade) => {
          const lights: Hole[] = []
          let door: Hole | undefined
          if (i === 0) for (const x of [-6.12, -2.18, 2.03, 5.94]) lights.push(hole(x, 1.52, 1.03, 1.35))
          if (i === 2) {
            door = hole(-4.02, 1.21, grade(-4.02) + 0.05, 2.36)
            for (const x of [-1.52, 2.57]) lights.push(hole(x, 1.26, 0.92, 1.47))
          }
          if (i === 3) {
            door = hole(-1.46, 1.1, grade(-1.46) + 0.04, 2.32)
            lights.push(hole(0.99, 1.77, 0.87, 1.56))
          }
          if (i === 4) lights.push(hole(-0.36, 2.18, 0.87, 1.56))
          if (i === 5) for (const x of [-3.91, -0.42, 3.36]) lights.push(hole(x, 1.49, 1.07, 1.32))
          openWall(k, w, base, eaves, door ? [door, ...lights] : lights, brick)
          if (i === 1) return
          fill(k, lights, {
            frame: joinery,
            lights: i === 4 ? 3 : 2,
            bars: [0.67],
            sill: 'stone:#bca48b',
            tint: i % 2 ? 'glass:#455156' : 'glass:#586166',
          })
          for (const { l, r, Y } of lights)
            k.box((l + r) / 2, Y + 0.089, 0.015, r - l + 0.18, 0.166, 0.107, 'brick:#c99d86')
          if (door) {
            const x = (door.l + door.r) / 2
            fill(k, [door], { lights: 1, frame: '#79554a', bars: [0.3, 0.84] })
            k.box(x, door.y + 0.36, -0.037, door.r - door.l - 0.14, 0.64, 0.039, '#674237')
            hallPull(k, x, door.y, -0.007, door.r - door.l)
            k.box(x, door.y - 0.053, 0.043, 1.32, 0.11, 0.346, 'stone:#cabbab')
            k.box(x, door.Y + 0.15, 0.3, 1.8, 0.18, 0.73, iron)
          }
          if (i === 0 || i === 4 || i === 5)
            k.box(w / 2 - 0.28, (base + eaves) / 2, 0.095, 0.094, eaves - base, 0.101, iron)
          k.box(0, eaves - 0.092, 0.046, w, 0.132, 0.153, '#57372f')
        })
      })
      for (const [a, b] of [
        [6, 7],
        [7, 8],
        [7, 3],
        [6, 1],
        [8, 5],
      ]) {
        const [u, d, y] = nodes[a],
          [v, e, Y] = nodes[b]
        k.rod(u, y, -d, v, Y, -e, a === 7 && b === 3 ? 0.056 : 0.094, a === 7 && b === 3 ? iron : '#885444', 6)
      }
    })
    return true
  },
} satisfies BuildingDetail
