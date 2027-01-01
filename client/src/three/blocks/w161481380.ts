import type { Kit } from '../kit'
import { hole, type Hole } from '../regional/wychfieldParts'
import {
  curtains,
  fill,
  grey,
  openWall,
  pale,
  plane,
  quad,
  seams,
  slab,
  white,
  wires,
} from '../regional/clareHallParts'
import { surveyFrame } from '../regional/surveyFrame'
import type { BuildingDetail } from './types'

// Robert Honeycombe Building, West Court, Clare Hall. Nicholas Ray Associates, 1999 to 2000.
//   Garden front, October 2021: https://commons.wikimedia.org/wiki/File:Robert_Honeycombe_Building,_Clare_Hall.jpg
//   From the southwest lawn: https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall,_Cambridge.jpg
//   East end and West Court, October 2021: https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall_2.jpg
//   Six bays, west lantern lights and the projecting lounge window before planting matured:
//   https://www.cambridge2000.com/cambridge2000/html/0009/P9212577.html
//   The college's room photographs and plans: https://www.clarehall.cam.ac.uk/student-rooms/
//   13 rooms off a double height gallery which is lit from above and at each end:
//   https://www.e-architect.com/cambridge/clare-hall-west-court
// Seen: the south front and its colours, the slates, the metal lantern and the glazed east end.
// Measured in the height survey of December 2019: eaves 5.1, slates to 7.3, lantern 8.5, rooms
// behind it 6.5 and 3.2 m. Estimates: the north and west walls.
const mint = 'matte:#91beb5',
  steel = 'metal:#989d9f',
  slate = 'slate:#3a383c'
// The mapped front includes the planted bank at the west. The measured
// roof and the two floor plans both start farther east.
const west = 3.2,
  long = 22.4,
  width = long - west,
  middle = west + width / 2,
  bays = 6,
  bay = width / bays,
  lantern = 6.2,
  galleryEnd = 23.5

// Closed student rooms. The curtains fold behind the aluminium sliders,
// with a different amount of daylight left in each opening.
function slider(k: Kit, opening: Hole, closed: number, furnished = false) {
  const { l, r, y, Y } = opening
  fill(k, [opening], { frame: steel, tint: 'plateGlass:#94a1a4' })
  if (!furnished) quad(k, l, r, y, Y, -0.24, '#242327')
  curtains(k, opening, closed)
}

// Through the open curtains, a typical unoccupied study bedroom. The
// college shows a desk below the window, a single bed and a blue carpet.
function study(k: Kit, depth: number) {
  const oak = 'wood:#a27746'
  const cloth = '#ada898'
  const wall = '#8b877e'
  const z = -0.24 - depth / 2
  k.box(0, -0.025, z, bay, 0.05, depth, '#35465b')
  k.box(0, 2.39, z, bay, 0.05, depth, '#948e83')
  k.box(0, 1.18, -depth - 0.24, bay, 2.36, 0.06, wall)
  for (const side of [-1, 1]) k.box(side * (bay / 2 - 0.027), 1.18, z, 0.05, 2.36, depth, wall)
  k.box(1.09, 1.06, -depth - 0.2, 0.85, 2.12, 0.06, oak)
  k.box(-1.02, 0.23, -1.42, 0.96, 0.3, 2, oak)
  k.box(-1.02, 0.46, -1.42, 0.94, 0.18, 1.98, cloth)
  k.box(-1.02, 0.61, -0.69, 0.71, 0.12, 0.41, '#c6c2b6')
  k.box(0.66, 0.74, -0.72, 1.65, 0.06, 0.73, oak)
  k.box(1.13, 0.35, -0.73, 0.61, 0.71, 0.69, oak)
  k.box(-0.12, 0.35, -0.73, 0.06, 0.71, 0.69, oak)
  k.box(1.06, 0.98, -0.72, 0.026, 0.42, 0.026, steel)
  k.box(1.03, 1.18, -0.72, 0.18, 0.085, 0.14, '#dbd2b5')
  k.box(0.33, 0.47, -1.33, 0.47, 0.08, 0.48, '#34383a')
  k.box(0.33, 0.79, -1.55, 0.46, 0.62, 0.08, '#34383a')
  k.box(0.33, 0.23, -1.33, 0.08, 0.46, 0.08, steel)
}

const model: BuildingDetail = {
  id: 'w161481380',
  name: 'Robert Honeycombe Building',
  partOf: 'w161481375',
  view: [-1262, -46, -1268, -64, 3.5],
  wall: white,
  eaves: 5.2,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    surveyFrame(k, site, 7, (wall) => {
      // Garden front: white brick below, boarded rooms with balconies above, between white piers.
      wall([west, 0], [long, 0], (w, base) => {
        const mid = (i: number) => (i + 0.5) * bay - w / 2
        const low = Array.from({ length: bays - 1 }, (_, i) => hole(mid(i), 1.2, 0.9, 1.2))
        const door = hole(mid(bays - 1) - 0.4, 1.88, 0.05, 2.08)
        openWall(k, w, base, 2.55, [...low, door], white, [], 0.24)
        low.forEach((light, i) => {
          slider(k, light, [0.35, 0.5, 0.42, 0.96, 0.9][i], i < 3)
          // The land rises at the back of the west bay.
          if (i < 3) k.at(mid(i), 0.16, 0, 0, () => study(k, 4.97))
          k.box(mid(i), 0.87, 0.01, 1.29, 0.06, 0.16, steel)
        })
        slider(k, door, 1)
        quad(k, door.l + 0.49, door.l + 0.7, 1.28, 1.57, -0.14, '#e6e4d8')
        k.box((door.l + door.r) / 2, 0.04, 0.04, 2.03, 0.065, 0.24, steel)
        quad(k, door.r, w / 2, 0.08, 2.55, 0.015, mint)
        k.box(w / 2 - 0.72, 2.47, 0.12, 0.08, 4.78, 0.08, steel)
        k.box(0, 2.58, -0.05, w, 0.1, 0.8, steel)
        k.box(0, 2.52, 0.3, w, 0.045, 0.09, '#465052')
        k.at(0, 0, -0.42, 0, () => {
          const upper = Array.from({ length: bays }, (_, i) => hole(mid(i) - 0.22, 1.88, 2.63, 2.07))
          openWall(k, w, 2.62, 5.1, upper, mint, [], 0.24)
          upper.forEach((open, i) => {
            slider(k, open, [0.7, 0.3, 0.35, 0.92, 0.9, 0.98][i], i < 3)
            if (i < 3) k.at(mid(i), 2.63, 0, 0, () => study(k, 4.41))
            // Thin shadow lines of the horizontal boarding either side of the door.
            for (let y = 2.88; y < 4.7; y += 0.26) {
              quad(k, mid(i) - bay / 2, open.l, y, y + 0.009, 0.006, '#78a69d')
              quad(k, open.r, mid(i) + bay / 2, y, y + 0.009, 0.006, '#78a69d')
            }
          })
        })
        for (let i = 0; i < bays; i++) {
          const x = mid(i)
          wires(k, x - bay / 2 + 0.1, x + bay / 2 - 0.1, 2.64, 0.37, 1.03, 'metal:#656d70')
          for (const dx of [-0.92, 0.92]) k.box(x + dx, 3.06, 0.37, 0.027, 1.22, 0.038, steel)
        }
        for (let i = 0; i <= bays; i++) {
          const end = i === 0 || i === bays
          const x = Math.min(w / 2 - 0.16, Math.max(0.16 - w / 2, i * bay - w / 2))
          const foot = end ? base : 2.63
          k.box(x, (4.78 + foot) / 2, -0.015, end ? 0.32 : 0.22, 4.78 - foot, 0.82, white)
          k.box(x, 4.81, -0.015, end ? 0.37 : 0.27, 0.065, 0.87, steel)
        }
      })
      // Slates over the rooms, with a thin eaves board.
      plane(
        k,
        [
          [west - 0.25, -0.95, 4.98],
          [long + 0.25, -0.95, 4.98],
          [long + 0.25, lantern, 7.35],
          [west - 0.25, lantern, 7.35],
        ],
        slate
      )
      slab(k, middle, -0.98, 4.84, 5.02, width + 0.5, 0.06, '#e6e8e4')
      plane(
        k,
        [
          [west - 0.25, -0.95, 4.86],
          [west - 0.25, 0.4, 4.86],
          [long + 0.25, 0.4, 4.86],
          [long + 0.25, -0.95, 4.86],
        ],
        'zinc:#d6d8d4'
      )
      k.box(middle, 4.95, 1.05, width + 0.5, 0.1, 0.12, 'metal:#6d7276')
      for (let i = 0; i <= bays * 4; i++)
        k.box(west + (i * bay) / 4, 4.845, 0.27, 0.035, 0.045, 1.34, '#657372')

      // The clerestory lights sit in the folds of the zinc. Stop the seams
      // either side of the openings, including the glazed eastern return.
      wall(
        [west, lantern],
        [galleryEnd, lantern],
        (w) => {
          const centre = west + w / 2
          const lights = [6.2, 7.4, 8.6, 15.6, 16.8, 18].map((u) => hole(u - centre, 1.1, 7.61, 0.61))
          const end = hole(w / 2 - 0.49, 0.98, 7.2, 1.12)
          openWall(k, w, 7.2, 8.42, [...lights, end], 'metal:#b8b4b0', [], 0.09)
          fill(k, lights, { lights: 1, deep: 0.085, tint: 'glass:#8c9296', frame: '#bfbbb5' })
          fill(k, [end], { lights: 1, deep: 0.055, tint: 'glass:#8ea3a6' })
          for (const [a, b] of [
            [west, 5.6],
            [9.2, 15],
            [18.6, 22.5],
          ])
            seams(k, a - centre, b - centre, 7.3, 8.42, 0, 'metal:#979896', 0.4)
          for (const u of [5.2, 12.85, 20.05]) {
            k.box(u - centre, 7.87, 0.05, 0.27, 0.18, 0.1, '#393838')
            k.box(u - centre, 7.79, 0.08, 0.34, 0.034, 0.16, steel)
          }
        },
        7.2
      )
      plane(
        k,
        [
          [west - 0.2, 9.1, 8.35],
          [galleryEnd + 0.2, 9.1, 8.35],
          [galleryEnd + 0.2, lantern - 0.25, 8.6],
          [west - 0.2, lantern - 0.25, 8.6],
        ],
        pale
      )
      slab(k, (galleryEnd + west) / 2, lantern - 0.25, 8.4, 8.6, galleryEnd - west + 0.4, 0.05, '#dcdedb')
      wall(
        [galleryEnd, 8.95],
        [west, 8.95],
        (w) => {
          quad(k, -w / 2, w / 2, 7.2, 8.38, 0, 'metal:#c6c8c6')
          quad(k, w / 2 - width, w / 2, 6.2, 7.2, 0, 'metal:#c6c8c6')
        },
        6.2
      )
      wall(
        [galleryEnd, lantern],
        [galleryEnd, 8.95],
        (w) => {
          fill(k, [hole(0, w, 7.2, 1.2)], { lights: 2, deep: 0, tint: 'glass:#8ea3a6' })
        },
        7.2
      )
      slab(k, (long + galleryEnd) / 2, 7.575, 7.09, 7.2, galleryEnd - long, 2.75, steel)
      // White brick carries the lantern beside the rooms and above the low entrance.
      wall([4.3, 8.95], [west, 8.95], (w, base) => quad(k, -w / 2, w / 2, base, 6.2, 0, white))
      wall([long, 8.95], [14.6, 8.95], (w) => quad(k, -w / 2, w / 2, 3, 6.2, 0, white), 3)

      // East end: slope of the slates over white brick, then the glazed end of the gallery.
      wall([long, 0], [long, lantern], (w, base) => openWall(k, w, base, 5, [], white, [[w / 2, 7.3]]))
      // The lounge projects under a short zinc slope. Its corner window
      // looks straight over the end bench. Keep the footpath past it clear.
      wall([long, 0.3], [23.8, 0.3], (w, base) => {
        const window = hole(0, 1.2, 0.43, 1.84)
        openWall(k, w, base, 2.58, [window], white, [], 0.24)
        slider(k, window, 0.74)
        k.box(0, 0.4, 0.01, w, 0.07, 0.16, steel)
      })
      wall([23.8, 0.3], [23.8, 5.2], (w, base) => {
        const window = hole(-1.52, 1.61, 0.43, 1.84)
        openWall(k, w, base, 2.58, [window], white, [[w / 2, 4.69]])
        fill(k, [window], { sill: steel, lights: 2 })
      })
      wall([23.8, 5.2], [long, 5.2], (w, base) => quad(k, -w / 2, w / 2, base, 4.69, 0, white))
      plane(
        k,
        [
          [long, 0, 2.46],
          [23.85, 0, 2.46],
          [23.85, 5.2, 4.71],
          [long, 5.2, 4.71],
        ],
        pale
      )
      slab(k, 23.12, 0.12, 2.3, 2.46, 1.47, 0.39, steel)
      for (const u of [22.85, 23.36]) k.box(u, 3.6, -2.6, 0.025, 0.04, 5.65, steel, Math.atan2(2.25, 5.2))
      wall([long, lantern], [long, 8.95], (w, base) => {
        quad(k, -w / 2, w / 2, base, 0.1, 0, white)
        const tall: Hole = { l: 0.1 - w / 2, r: w / 2 - 0.1, y: 0.1, Y: 7.1 }
        fill(k, [tall], { lights: 2, bars: [0.32, 0.43, 0.74], deep: 0, tint: 'glass:#8ea3a6' })
        for (const x of [-w / 2 + 0.05, w / 2 - 0.05]) k.box(x, 3.55, 0, 0.12, 7.1, 0.12, grey)
      })
      wall([west, 8.95], [west, 0], (w, base) => {
        const gallery = hole(-2.8, 1, 0.9, 4)
        openWall(k, w, base, 5, [gallery], white, [
          [w / 2 - lantern, 7.3],
          [w / 2 - lantern, 8.4],
          [-w / 2, 8.4],
        ])
        fill(k, [gallery], { lights: 1, bars: [0.33, 0.66] })
      })

      // Rooms and bathrooms behind the gallery, and the low entrance beside them.
      const back = 14.85
      for (const [l, r, y] of [
        [4.3, 14.6, 6.45],
        [14.6, 23.8, 3.2],
      ]) {
        const from = r > 20 ? 7.9 : 8.9
        plane(
          k,
          [
            [l, back, y - 0.12],
            [r, back, y - 0.12],
            [r, from, y],
            [l, from, y],
          ],
          pale
        )
        slab(k, (l + r) / 2, back + 0.02, y - 0.3, y - 0.06, r - l + 0.1, 0.1, '#dcdedb')
      }
      wall([23.8, back], [14.6, back], (w, base) => {
        const lights = [hole(-1.6, 1.4, 1, 1.15), hole(2.4, 1.4, 1, 1.15)]
        openWall(k, w, base, 3.1, lights, white)
        fill(k, lights, { sill: steel })
      })
      wall([14.6, back], [4.3, back], (w, base) => {
        const lights = [-3.4, 0, 3.4].flatMap((x) => [hole(x, 0.95, 1, 1.15), hole(x, 0.95, 3.7, 1.15)])
        openWall(k, w, base, 6.35, lights, white)
        fill(k, lights, { sill: steel })
      })
      wall([23.8, 7.9], [23.8, back], (w, base) => {
        const door = hole(-1.4, 1.7, 0.1, 2.15)
        openWall(k, w, base, 3.1, [door], white)
        fill(k, [door], { lights: 2, tint: 'glass:#5d7174' })
        k.box(-1.4, 2.5, 0.5, 2.4, 0.08, 1, steel)
      })
      wall([14.6, 8.95], [14.6, back], (w) => quad(k, -w / 2, w / 2, 3, 6.4, 0, white), 3)
      wall([long, 7.9], [23.8, 7.9], (w, base) => quad(k, -w / 2, w / 2, base, 3.1, 0, white))
      wall([4.3, back], [4.3, 8.9], (w, base) => {
        const lights = [hole(0.4, 1.1, 1, 1.15), hole(0.4, 1.1, 3.7, 1.15)]
        openWall(k, w, base, 6.35, lights, white)
        fill(k, lights, { sill: steel })
      })
      // The lantern turns the corner to the flats behind.
      plane(
        k,
        [
          [5, back, 8.1],
          [8.2, back, 8.1],
          [8.2, 8.9, 8.25],
          [5, 8.9, 8.25],
        ],
        pale
      )
      for (const [a, b] of [
        [
          [5, back],
          [5, 8.9],
        ],
        [
          [8.2, 8.9],
          [8.2, back],
        ],
        [
          [8.2, back],
          [5, back],
        ],
      ] as [[number, number], [number, number]][])
        wall(
          a,
          b,
          (w) => {
            quad(k, -w / 2, w / 2, 6.3, 8.15, 0, 'metal:#c6c8c6')
            seams(k, -w / 2, w / 2, 6.4, 8.12, 0, 'metal:#b5b8b6')
          },
          6.3
        )
    })
    return true
  },
}
export default model
