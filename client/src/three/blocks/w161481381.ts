import type { Kit } from '../kit'
import {
  curtains,
  dark,
  fill,
  glass,
  openWall,
  plane,
  quad,
  seams,
  slab,
  slate,
  upright,
  white,
} from '../regional/clareHallParts'
import { surveyFrame } from '../regional/surveyFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Salje Building, West Court, Clare Hall. Cowper Griffith Architects, 2009 to 2010.
//   Front Court side, September 2010: https://www.cambridge2000.com/cambridge2000/html/2010/P91218309.html
//   North-east corner, September 2010: https://www.cambridge2000.com/cambridge2000/html/2010/P91718334.html
//   Two single slopes of three storeys, set off from each other, with raised entrances:
//   https://www.cowpergriffith.co.uk/salje-institute/
//   College galleries and floor plans: https://www.clarehall.cam.ac.uk/student-rooms/
//   and https://www.clarehall.cam.ac.uk/residential/
// Seen: the west, north and north-east sides. Measured in the height survey of December 2019: walls
// of 8.4 m and a middle line at 10.1 m. Estimates: the south end and half of the east side.
const metal = 'metal:#a9adae',
  trim = 'metal:#adb4b7',
  timber = 'wood:#b7926e',
  frame = 'metal:#606972',
  zinc = 'metal:#7e8b9a',
  pane = 'plateGlass:#9aadba',
  cloth: [string, string] = ['#c2c8bf', '#9da6a2']

// The projecting window has a zinc shutter on one side. Glass wraps the
// opposite corner. Both hands occur on the court, including at ground level.
function oriel(k: Kit, h: Hole, right: boolean, drawn: number, furnished = false) {
  const { l, r, y, Y } = h
  const side = right ? 1 : -1
  const cheek = right ? r : l
  const middle = (l + r) / 2
  for (const v of [y, Y]) {
    k.box(middle, v, 0.16, r - l + 0.06, 0.16, 0.53, metal)
    k.box(middle, v, 0.18, r - l + 0.09, 0.026, 0.54, frame)
  }
  k.box(cheek - side * 0.24, (y + Y) / 2, 0.18, 0.48, Y - y - 0.15, 0.43, metal)
  glass(k, { ...h, l: right ? l : l + 0.48, r: right ? r - 0.48 : r }, 0.37, {
    tint: pane,
    frame,
    bar: 0.043,
  })
  k.at(right ? l : r, 0, 0.15, (-side * Math.PI) / 2, () =>
    glass(k, hole(0, 0.45, y, Y - y), -0.02, { tint: pane, frame, bar: 0.035 })
  )
  curtains(k, h, drawn, cloth)
  if (!furnished) quad(k, l, r, y, Y, -0.24, '#292929')
}

// Private rooms glimpsed through the oriel windows. The west-front study
// and the corner flat have quite different fittings in the two galleries.
function room(k: Kit, flat: boolean) {
  const width = flat ? 3.64 : 2.85
  const plaster = '#a09b90'
  const oak = 'wood:#a37c4e'
  k.box(0, -0.03, -1.73, width, 0.06, 3, '#524f4e')
  k.box(0, 2.73, -1.73, width, 0.06, 3, plaster)
  k.box(0, 1.35, -3.23, width, 2.7, 0.06, plaster)
  for (const side of [-1, 1]) k.box(side * (width / 2 - 0.03), 1.35, -1.73, 0.06, 2.7, 3, plaster)
  if (flat) {
    k.box(-1.17, 0.07, -1.28, 0.73, 0.14, 1.52, '#2c2728')
    k.box(-1.17, 0.31, -1.28, 0.95, 0.37, 1.68, '#474344')
    k.box(-1.58, 0.68, -1.28, 0.16, 0.54, 1.68, '#383637')
    for (const z of [-2.05, -0.51]) k.box(-1.11, 0.51, z, 0.85, 0.46, 0.14, '#393638')
    k.cyl(0.43, 0.75, -1.2, 0.53, 0.53, 0.055, oak, 12)
    k.cyl(0.43, 0.36, -1.2, 0.07, 0.07, 0.72, frame, 6)
    k.box(0.51, 0.67, -1.93, 0.47, 0.47, 0.05, oak)
    k.box(0.51, 0.44, -1.72, 0.47, 0.05, 0.46, oak)
    for (const x of [0.31, 0.71]) for (const z of [-1.92, -1.52]) k.box(x, 0.21, z, 0.04, 0.42, 0.04, oak)
    // The small white fitted kitchen has a teal hood in the residential gallery.
    k.box(0, 0.43, -2.87, 2.54, 0.86, 0.65, '#b4afa3')
    k.box(0, 0.89, -2.87, 2.6, 0.06, 0.68, '#827f79')
    for (const x of [-1, -0.5, 0.5, 1]) {
      k.box(x, 1.98, -3.01, 0.49, 0.75, 0.36, '#b9b5a9')
      k.box(x, 1.68, -2.82, 0.17, 0.027, 0.025, frame)
    }
    k.box(0, 0.43, -2.52, 0.52, 0.67, 0.07, '#292a2b')
    k.box(0, 1.99, -3.03, 0.29, 0.81, 0.33, '#32645f')
    k.box(0, 1.62, -2.9, 0.58, 0.12, 0.52, '#285552')
    return
  }
  k.box(0.86, 0.24, -1.48, 0.94, 0.36, 2, oak)
  k.box(0.86, 0.52, -1.48, 0.94, 0.2, 2, '#d9d0bf')
  k.box(0.86, 0.75, -0.45, 0.96, 0.65, 0.06, oak)
  k.box(-0.95, 0.76, -1.16, 0.76, 0.045, 1.72, '#718483')
  for (const z of [-0.36, -1.94]) k.box(-0.95, 0.36, z, 0.71, 0.74, 0.045, trim)
  k.box(-0.39, 0.45, -1.17, 0.43, 0.06, 0.45, '#864e45')
  k.box(-0.19, 0.69, -1.17, 0.06, 0.49, 0.45, '#864e45')
  k.box(-0.39, 0.22, -1.17, 0.07, 0.44, 0.07, frame)
  k.box(-0.95, 1.09, -2.93, 0.87, 2.18, 0.52, oak)
  for (const x of [-0.99, -0.91]) k.box(x, 1.1, -2.65, 0.024, 0.16, 0.027, frame)
  k.box(0.22, 0.69, -0.61, 0.025, 1.38, 0.025, '#a65534')
  k.box(0.31, 1.35, -0.61, 0.22, 0.13, 0.15, '#cb713f', 0, 0, -0.24)
}

/** Rooflights in tapered zinc shafts with louvred ventilators above. */
function lantern(k: Kit, d: number) {
  k.at(7.34, 0, -d, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () => {
        k.tri([-0.89, 9.77, 0.89], [0.89, 9.77, 0.89], [0.69, 11.09, 0.69], frame)
        k.tri([-0.89, 9.77, 0.89], [0.69, 11.09, 0.69], [-0.69, 11.09, 0.69], frame)
        if (i === 1) {
          k.box(0, 10.76, 0.78, 1.02, 0.59, 0.08, '#d8dcde', -0.15)
          k.box(0, 10.77, 0.826, 0.84, 0.41, 0.024, 'glass:#526272', -0.15)
        }
      })
    k.box(0, 11.52, 0, 1.19, 0.89, 1.19, '#383f47')
    for (let i = 0; i < 10; i++) {
      const size = 1.44 - i * 0.023
      k.box(0, 11.1 + i * 0.093, 0, size, 0.048, size, frame)
    }
    k.box(0, 12.01, 0, 1.59, 0.09, 1.59, trim)
  })
}

// The horizontal slats continue below the edge of each concrete slab.
function screen(k: Kit, l: number, r: number, y: number, z: number, low = false) {
  const x = (l + r) / 2
  for (let i = 0; i < (low ? 5 : 13); i++) k.box(x, y - 0.21 + i * 0.083, z, r - l, 0.069, 0.04, timber)
  for (const post of [l + 0.06, x, r - 0.06]) k.box(post, y + 0.5, z - 0.06, 0.04, 1.05, 0.04, frame)
  k.box(x, y + 1.04, z - 0.06, r - l, 0.043, 0.052, frame)
}

const model: BuildingDetail = {
  id: 'w161481381',
  name: 'Salje Building',
  partOf: 'w161481375',
  view: [-1196.5, -97, -1204, -92, 4],
  wall: white,
  eaves: 8.4,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 11) return false
    surveyFrame(k, site, 10, (wall) => {
      const crest = 10.1,
        eaves = 8.35,
        west = 15.2,
        east = 18.1
      // Front Court: boxed windows in white brick, and rooms behind metal under the eaves.
      wall([0, west], [0, 0], (w, base) => {
        const at = [-4.6, -1.98, 2.4, 5.35]
        const boxes = at.flatMap((x) => [hole(x, 1.84, 0.72, 1.63), hole(x, 1.84, 3.64, 1.63)])
        openWall(k, w, base, 6, boxes, white, [], 0.24)
        boxes.forEach((h, i) => {
          const furnished = i === 2 || i === 6
          oriel(k, h, i === 2 || i === 3, [0.99, 0.42, 0.23, 0.12, 1, 0.56, 0.21, 0.32][i], furnished)
          if (furnished) k.at((h.l + h.r) / 2, 0.38, 0, 0, () => room(k, false))
        })
        // The small green wayfinding plate beside the corner in the college gallery.
        k.box(7.17, 1.74, 0.015, 0.43, 0.2, 0.025, '#265448')
        k.box(7.25, 1.74, 0.031, 0.024, 0.116, 0.012, '#e0e7d9')
        for (const s of [-1, 1]) {
          k.box(7.25 + s * 0.024, 1.773, 0.033, 0.022, 0.073, 0.012, '#e0e7d9', 0, 0, s * 0.8)
          for (const t of [-1, 1])
            k.box(
              7.06 + s * 0.047,
              1.74 + t * 0.047,
              0.031,
              0.022,
              0.069,
              0.012,
              '#e0e7d9',
              0,
              0,
              -s * t * 0.79
            )
        }
        k.box(7.6, 4.08, 0.046, 0.077, 8.24, 0.082, '#cbcfcb')
        const lights = [-4.65, -1.13, 2.78, 6.74].map((x) => hole(x, 1.43, 6.04, 1.94))
        k.at(0, 0, -0.1, 0, () => {
          openWall(k, w, 6, 8.2, lights, metal, [], 0.24)
          lights.forEach((h, i) => {
            fill(k, [h], { frame, lights: 1, tint: pane })
            curtains(k, h, [0.2, 0.37, 0.64, 0.96][i], cloth)
            quad(k, h.l, h.r, h.y, h.Y, -0.24, '#2f353d')
          })
          seams(k, -w / 2, w / 2, 6, 8.2, 0, metal, 0.45, lights)
        })
        k.box(0, 6, 0, w, 0.05, 0.2, trim)
        // Louvres in front of the gutter.
        for (const z of [0.22, 0.4, 0.58, 0.76, 0.94]) k.box(0, 8.24, z, w - 0.31, 0.052, 0.103, trim)
        for (let i = -5; i <= 5; i++) k.box(i * 1.45, 8.2, 0.45, 0.06, 0.057, 1.09, trim)
      })
      const gable = (a: [number, number], b: [number, number], rise: 1 | -1, holes: Hole[]) =>
        wall(a, b, (w, base) => {
          openWall(k, w, base, 8.2, holes, white)
          fill(k, holes, { frame, lights: 1 })
          upright(
            k,
            [
              [-w / 2, 8.2],
              [w / 2, 8.2],
              [(rise * w) / 2, crest],
            ],
            metal
          )
          seams(
            k,
            -w / 2 + (rise > 0 ? w * 0.4 : 0),
            w / 2 - (rise > 0 ? 0 : w * 0.4),
            8.2,
            8.75,
            0,
            metal,
            0.7
          )
        })
      gable([0, 0], [7, 0], 1, [hole(-1, 1.3, 1, 1.5), hole(-1, 1.3, 3.9, 1.5), hole(1.6, 0.6, 6.4, 1.1)])
      gable([7, west], [0, west], -1, [hole(0.4, 1.2, 6.4, 1.3)])
      wall([7, 0], [11.8, 0], (w, base) => {
        const glazed = { l: -w / 2 + 0.1, r: w / 2 - 0.1, y: 0.2, Y: 7.9 }
        quad(k, -w / 2, w / 2, base, 0.2, 0, white)
        fill(k, [glazed], { frame, lights: 3, bars: [0.33, 0.37, 0.68, 0.72], deep: -0.02 })
        slab(k, 0, -0.1, 7.9, 8.1, w, 0.5, metal)
      })
      // Short gable end of the east half, over the glazed stair.
      wall(
        [7, 2],
        [13.9, 2],
        (w) =>
          upright(
            k,
            [
              [-w / 2, 8],
              [w / 2, 8],
              [w / 2, eaves],
              [-w / 2, crest],
            ],
            metal
          ),
        8
      )
      wall([11.8, 0], [11.8, 1.95], (w, base) => quad(k, -w / 2, w / 2, base, 8, 0, white))
      plane(
        k,
        [
          [7, 0, 8.05],
          [11.9, 0, 8.05],
          [11.9, 2, 8.15],
          [7, 2, 8.15],
        ],
        dark
      )
      wall([11.8, 2], [13.9, 2], (w, base) => {
        const small = [hole(0, 0.6, 1, 1.2), hole(0, 0.6, 3.9, 1.2)]
        openWall(k, w, base, 8, small, white)
        fill(k, small, { frame, lights: 1 })
      })

      // Brook side: glazed rooms behind balconies of timber slats.
      wall([12.6, 2], [12.6, 11.4], (w, base) => {
        const doors = [0.45, 3.05].flatMap((y) => [hole(-2.3, 3.24, y, 2.12), hole(2.2, 2.6, y, 2.12)])
        openWall(k, w, base, 6, doors, white)
        fill(k, doors, { frame, lights: 3 })
        for (const x of [-w / 2 + 0.1, w / 2 - 0.1]) k.box(x, 4.06, 0.65, 0.2, 8.26, 1.3, white)
        k.at(0, 0, 1.2, 0, () => {
          const up = [hole(-2.6, 1.6, 6.3, 1.6), hole(2.2, 2.4, 6.05, 2)]
          openWall(k, w, 6, 8.25, up, metal, [], 0.08)
          fill(k, up, { frame, lights: 2, deep: 0.06 })
          seams(k, -w / 2, w / 2, 6, 8.25, 0, metal, 0.56, up)
        })
        k.box(0, 0.12, 0.65, w, 0.62, 1.3, '#bcb9ac')
        for (const y of [0.45, 3.05]) {
          k.box(0, y - 0.1, 0.65, w, 0.18, 1.3, '#726e63')
          screen(k, -w / 2 + 0.2, w / 2 - 0.2, y, 1.32, y < 1)
        }
        k.box(0, 5.9, 0.65, w, 0.2, 1.3, white)
        k.box(-0.28, 2.85, 0.61, 0.12, 4.84, 1.27, timber)
      })
      // The zinc bay at the corner, with two boxed windows.
      const bay = 6.7,
        deck = 5.84,
        ring: [number, number][] = [
          [13.9, 11.4],
          [19.2, 11.4],
          [19.1, 14.7],
          [14.7, 17.6],
        ]
      ring.slice(1).forEach((b, i) => {
        const a = ring[i]
        wall(a, b, (w, base) => {
          quad(k, -w / 2, w / 2, base, 0.42, 0, '#bfbcb2')
          if (i < 2) {
            // The staggered decks return around the end, where the
            // horizontal timber rails meet the tall zinc fin.
            const l = -w / 2,
              r = w / 2
            const span = i ? 1.22 : 1.44
            const from = i ? l + 1.44 : l
            const to = i ? r : r - 1.22
            for (const [floor, y] of [0.45, 3.05, deck].entries()) {
              if (floor < 2) {
                const Y = floor === 0 ? 3.05 : deck
                const opening = { l: from, r: to, y, Y: Y - 0.18 }
                k.at(0, 0, -span, 0, () => {
                  glass(k, opening, -0.05, { frame, lights: i ? 1 : 3, tint: pane })
                  curtains(k, opening, floor ? 0.36 : 0.62, cloth)
                  quad(k, from, to, y, Y, -0.24, '#484138')
                })
              }
              k.box(0, y - 0.1, -span / 2, w, 0.19, span, '#88837c')
              screen(k, l, r, y, 0.02, floor === 0 && !i)
            }
            return
          }
          const windows = [hole(0.77, 1.53, 0.97, 1.55), hole(0.77, 1.53, 3.65, 1.55)]
          openWall(k, w, 0.42, bay, windows, zinc, [], 0.24)
          k.box(0, (deck + bay) / 2, -0.055, w, bay - deck, 0.1, frame)
          seams(k, -w / 2, w / 2, 0.42, bay, 0, zinc, 0.48, windows)
          oriel(k, windows[0], true, 0.26, true)
          k.at(0.77, 0.44, 0, 0, () => room(k, true))
          oriel(k, windows[1], true, 0.32)
          k.box(-1.93, 3.12, 0.03, 0.115, 4.45, 0.05, '#292d32')
          k.box(0, bay, 0, w + 0.07, 0.09, 0.12, frame)
          k.box(-w / 2, 3.54, 0, 0.092, 6.33, 0.14, trim)
        })
      })
      plane(
        k,
        [
          [13.9, 11.4, deck],
          [19.2, 11.4, deck],
          [19.1, 14.7, deck],
          [14.7, 17.6, deck],
          [13.9, 17.7, deck],
        ],
        dark
      )
      wall(
        [13.9, 11.4],
        [13.9, east - 0.3],
        (w) => {
          const door = hole(-1.5, 1.54, deck + 0.04, 2.06)
          openWall(k, w, deck, 8.25, [door], white)
          fill(k, [door], { frame })
        },
        deck
      )

      // North side: the gable of the east half, then the glazed stair in the corner.
      wall([14.7, 17.6], [4, 18.4], (w, base) => {
        const small = [-2.15, 0.08].flatMap((x) => [hole(x, 0.55, 1.2, 1.1), hole(x, 0.55, 3.9, 1.1)])
        small.push(hole(0.08, 0.6, 6.51, 1.23))
        const cut = w / 2 - 3
        const stair = { l: cut, r: w / 2 - 0.06, y: 0.92, Y: 8.16 }
        openWall(k, w, base, 8.2, [...small, stair], white)
        upright(
          k,
          [
            [-w / 2, 8.2],
            [w / 2, 8.2],
            [w / 2, 9.3],
            [cut, crest],
          ],
          frame
        )
        for (let x = cut; x > -w / 2; x -= 0.59) {
          const height = ((x + w / 2) * (crest - 8.2)) / (cut + w / 2)
          k.box(x, 8.2 + height / 2, 0.02, 0.042, height, 0.04, frame)
        }
        fill(k, small, { frame, lights: 1 })
        glass(k, stair, -0.06, { frame, lights: 1, bars: [0.31, 0.34, 0.67, 0.7] })
        k.box(-w / 2 + 0.4, 4, 0.06, 0.1, 8.25, 0.1, '#c9cccb')
      })
      wall([4, 18.4], [4.2, west], (w, base) => {
        quad(k, -w / 2, w / 2, base, 0.2, 0, white)
        fill(k, [{ l: -w / 2 + 0.05, r: w / 2 - 0.05, y: 0.2, Y: 7.9 }], {
          frame,
          lights: 2,
          bars: [0.33, 0.37, 0.68, 0.72],
          deep: -0.02,
        })
        quad(k, -w / 2, w / 2, 7.9, 9.4, 0, metal)
      })
      // Both slopes, their eaves and the ventilators on the line between them.
      plane(
        k,
        [
          [-0.35, west + 0.1, 8.26],
          [-0.35, -0.1, 8.26],
          [7, -0.1, crest],
          [7, west + 0.1, crest],
        ],
        slate
      )
      plane(
        k,
        [
          [14.3, 1.9, 8.24],
          [14.3, 17.8, 8.24],
          [7, 18.3, crest],
          [7, 1.9, crest],
        ],
        slate
      )
      plane(
        k,
        [
          [4, 18.45, 9.35],
          [4, west, 9.35],
          [7, west, crest],
          [7, 18.3, crest],
        ],
        slate
      )
      slab(k, 14.3, 9.8, 8.1, 8.26, 0.08, 16, trim)
      for (const u of [14.44, 14.61, 14.78, 14.95]) slab(k, u, 9.8, 8.19, 8.25, 0.09, 15.4, trim)
      for (const d of [3.6, 8.6, 13.6]) lantern(k, d)
    })
    return true
  },
}
export default model
