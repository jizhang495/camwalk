import { cowl, fill, openWall, plane, ridged, slab, white } from '../regional/clareHallParts'
import type { Kit } from '../kit'
import { surveyFrame, type Plan } from '../regional/surveyFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Gillian Beer House, the oldest part of West Court, Clare Hall. A private house by Beecher and
// Stamford of about 1963, which the college bought in 1996.
//   Garden front, September 2000: https://www.cambridge2000.com/cambridge2000/html/0009/P9222592.html
//   The same in October 2021, with three ventilators on the ridge:
//   https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall_2.jpg
//   Lounge doors and west return: https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall,_Cambridge.jpg
//   History: https://www.clarehall.cam.ac.uk/history/
// Seen: the south front from the lounge to the east wing. Measured in the height survey of December
// 2019: the seven roofs. Estimates: the north wing, the yard and the walls behind.
const black = '#23282a',
  slate = 'slate:#373436',
  frame = '#e8e8e2'

// The outer two lights have small opening panes above the transom.
function outerPanes(k: Kit, { l, r, Y }: Hole, deep: number) {
  for (const x of [l + (r - l) / 8, r - (r - l) / 8])
    k.box(x, Y - 0.36, 0.03 - deep, (r - l) / 4, 0.055, 0.048, frame)
}

function frenchDoors(k: Kit, opening: Hole, deep: number, tint = 'glass:#30323d') {
  const { l, r, y } = opening
  fill(k, [opening], { frame, lights: 4, tint, deep })
  outerPanes(k, opening, deep)
  k.box((l + r) / 2, y + 1, 0.07 - deep, 0.028, 0.21, 0.05, black)
}

// One documented boardroom arrangement of the Richard Eden Suite. The
// projector screen at the curtained end and the fireplace opposite the
// garden doors suggest this orientation. The exact room limits are estimates.
// https://www.clarehall.cam.ac.uk/suites-rooms/
function edenSuite(k: Kit, doors: Hole[]) {
  const navy = '#222c48',
    timber = 'wood:#795236',
    grey = '#837972'
  k.box(0, 0.07, -3.9, 11.96, 0.06, 7.4, 'wood:#6c4933')
  k.box(0, 2.95, -3.9, 11.96, 0.1, 7.4, '#b6afa4')
  k.box(0, 1.5, -7.57, 12, 2.84, 0.1, '#a39b8d')
  for (const s of [-1, 1]) {
    k.box(s * 5.99, 1.5, -3.9, 0.09, 2.84, 7.4, '#948c83')
    k.box(s * 5.04, 1.22, -7.42, 1.15, 2.22, 0.2, frame)
    k.box(s * 4.67, 1.15, -7.31, 0.07, 0.07, 0.08, black)
    for (const door of doors) {
      const edge = s < 0 ? door.l : door.r
      for (let i = 0; i < 5; i++)
        k.box(edge + s * (i * 0.08 - 0.15), 1.3, -0.35, 0.09, 2.4, i % 2 ? 0.12 : 0.18, navy)
    }
    // Hearth surround and the sconces beyond it.
    k.box(s * 0.95, 0.67, -7.35, 0.16, 1.13, 0.36, '#beb39f')
    for (const x of [s * 2.01, s * 3.64]) {
      k.box(x, 2.14, -7.43, 0.17, 0.2, 0.15, 'light:#ffe4ab')
      k.box(x, 1.58, -7.5, 0.82, 0.62, 0.04, timber)
      k.box(x, 1.58, -7.47, 0.77, 0.57, 0.025, '#cebe9d')
      k.box(x, 1.58, -7.45, 0.64, 0.44, 0.02, '#55544b')
    }
  }
  k.box(0, 0.65, -7.39, 1.84, 1, 0.25, '#292520')
  k.box(0, 1.24, -7.32, 2.15, 0.14, 0.46, '#beb39f')
  k.box(0, 0.14, -7.19, 2.34, 0.08, 0.65, '#877562')
  k.box(-5.85, 1.36, -4.1, 0.11, 2.52, 3.78, navy)
  k.box(-5.73, 2.74, -4.1, 0.23, 0.17, 3.3, frame)
  k.box(-5.7, 1.87, -4.1, 0.04, 1.58, 2.86, '#b6b1a6')

  // Four pairs of folding tables with padded timber chairs and place sheets.
  function chair() {
    for (const x of [-0.19, 0.19]) {
      k.box(x, 0.32, 0.18, 0.04, 0.45, 0.04, timber)
      k.box(x, 0.53, -0.19, 0.04, 0.86, 0.04, timber)
    }
    k.box(0, 0.55, 0, 0.46, 0.06, 0.43, grey)
    k.box(0, 0.91, -0.2, 0.46, 0.19, 0.045, timber, -0.12)
  }
  for (const s of [-1, 1]) {
    for (const x of [-2.25, -0.75, 0.75, 2.25]) {
      const z = -4 + s * 0.43
      k.box(x, 0.84, z, 1.49, 0.05, 0.85, 'wood:#946b47')
      k.box(x, 0.45, z, 0.08, 0.72, 0.08, 'metal:#736e69')
      k.box(x, 0.125, z, 0.71, 0.05, 0.52, 'metal:#5d5b56')
    }
    for (let i = 0; i < 6; i++) {
      const x = i - 2.5
      k.at(x, 0, -4 + s * 1.19, s > 0 ? Math.PI : 0, chair)
      k.box(x, 0.87, -4 + s * 0.62, 0.22, 0.008, 0.3, '#d4cfc4')
    }
    for (const z of [-4.45, -3.55]) k.at(s * 3.35, 0, z, (-s * Math.PI) / 2, chair)
  }
}

/** Black iron rail round the roof terrace. */
function rail(k: Kit, l: number, r: number, y: number, z: number) {
  k.box((l + r) / 2, y + 0.98, z, r - l, 0.04, 0.04, black)
  k.box((l + r) / 2, y + 0.1, z, r - l, 0.03, 0.03, black)
  const n = Math.round((r - l) / 0.28)
  for (let i = 0; i <= n; i++)
    k.box(l + ((r - l) * i) / n, y + 0.5, z, i % 6 ? 0.018 : 0.04, 1, i % 6 ? 0.018 : 0.04, black)
}

const model: BuildingDetail = {
  id: 'w161481375',
  name: 'Gillian Beer House',
  aliases: ['Clare Hall West Court'],
  view: [-1247, -47.5, -1241, -65, 3],
  wall: white,
  eaves: 5.2,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 12) return false
    surveyFrame(k, site, 11, (wall) => {
      const plain = (
        a: [number, number],
        b: [number, number],
        top: number,
        holes: Hole[] = [],
        foot?: number
      ) =>
        wall(
          a,
          b,
          (w, base) => {
            openWall(k, w, base, top, holes, white)
            fill(k, holes, { frame, sill: '#d9d8d0' })
          },
          foot
        )
      const pairs = (at: number[], y: number, w = 1.5) => at.map((x) => hole(x, w, y, 1.15))

      // Lounge with the terrace on its roof.
      wall([0, 0], [12.3, 0], (w, base) => {
        // The rear corner of the room is 0.155 m above the foundation datum.
        const doors = [hole(-2.88, 3.37, 0.19, 2.16), hole(2.35, 3.42, 0.19, 2.16)]
        openWall(k, w, base, 3.35, doors, white, [], 0.2)
        for (const door of doors) frenchDoors(k, door, 0.16, 'plateGlass:#7b868c')
        k.at(0, 0.09, 0, 0, () => edenSuite(k, doors))
        k.box(0, 3.2, 0.06, w + 0.12, 0.3, 0.12, '#ded9d0')
        k.box(0, 3.37, 0.05, w + 0.2, 0.05, 0.2, black)
        k.box(-w / 2 + 0.12, 1.61, 0.07, 0.07, 3.18, 0.07, '#d5d0c8')
        k.box(-0.56, 2.25, 0.08, 0.18, 0.23, 0.16, black)
        k.box(-0.56, 2.24, 0.12, 0.14, 0.16, 0.12, '#e9e5db')
        rail(k, -w / 2 + 0.1, w / 2, 3.38, -0.1)
      })
      wall([0, 8], [0, 0], (w, base) => {
        const side = [hole(-0.35, 3.65, 0.62, 1.72)]
        openWall(k, w, base, 3.35, side, white)
        fill(k, side, { frame, lights: 4, sill: '#d9d8d0', tint: 'glass:#31323d' })
        outerPanes(k, side[0], 0.1)
        k.box(0, 3.2, 0.06, w, 0.3, 0.12, '#ded9d0')
        k.box(0, 3.37, 0.05, w, 0.05, 0.2, black)
        rail(k, -w / 2, w / 2 - 0.1, 3.38, -0.1)
      })
      plane(
        k,
        [
          [0, 0, 3.36],
          [12.3, 0, 3.36],
          [12.3, 8, 3.36],
          [0, 8, 3.36],
        ],
        'felt:#8d8f8c'
      )

      // West range behind the terrace. Its south slope has a strip of glass.
      wall(
        [0, 8],
        [12.3, 8],
        (w) => {
          const lights = [hole(-4.4, 2.1, 3.7, 1.15), hole(4.7, 1.7, 3.7, 1.15)],
            long = [hole(0.4, 5.4, 3.5, 1.45)]
          openWall(k, w, 3.35, 5.2, [...lights, ...long], white)
          fill(k, lights, { frame, lights: 3 })
          fill(k, long, { frame, lights: 7 })
        },
        3.35
      )
      wall([0, 13.2], [0, 8], (w, base) => {
        const lights = [hole(0.6, 1.3, 1, 1.2), hole(0.6, 1.3, 3.7, 1.15)]
        openWall(k, w, base, 5.2, lights, white, [[0, 7]])
        fill(k, lights, { frame })
      })
      ridged(k, [0, 16.2], [8, 13.2], 5.2, 7, 'u', slate, { verge: [0.15, 0] })
      plane(
        k,
        [
          [7.1, 8.35, 5.53],
          [12.6, 8.35, 5.53],
          [12.6, 10.15, 6.78],
          [7.1, 10.15, 6.78],
        ],
        'zinc:#7f9196'
      )
      for (let i = 0; i <= 7; i++) {
        const u = 7.1 + (i * 5.5) / 7
        k.rod(u, 5.55, -8.35, u, 6.8, -10.15, 0.029, '#4c5154', 4)
      }
      plain([5.2, 13.1], [0, 13.2], 5.2, [...pairs([-0.9], 1), ...pairs([-0.9], 3.7)])

      // Cross wing with a gable and a balcony over the garden.
      wall([12.3, 0], [20.2, 0], (w, base) => {
        const door = hole(-1.47, 4.08, 0.1, 2.25)
        const up = [hole(-1.72, 2.35, 3.06, 2.06)]
        const light = [hole(2.2, 1.36, 1, 1.28)]
        openWall(k, w, base, 5.2, [door, ...up, ...light], white, [[0, 7.3]], 0.16)
        frenchDoors(k, door, 0.14)
        k.box(-1.47, door.Y - 0.36, -0.11, 2.04, 0.055, 0.048, frame)
        fill(k, up, { frame, lights: 3, tint: 'glass:#32313c' })
        fill(k, light, { frame, sill: frame })
        k.box(-1.95, 2.9, 0.47, 7.15, 0.19, 0.95, '#ddd9d2')
        k.box(-1.95, 3.01, 0.47, 7.23, 0.045, 1.01, black)
        rail(k, -5.5, 1.6, 3.03, 0.91)
        for (const x of [-5.5, 1.6]) k.at(x, 0, 0.45, Math.PI / 2, () => rail(k, -0.46, 0.46, 3.03, 0))
        for (const [x, y] of [
          [0, 6.02],
          [1.3, 5.63],
        ]) {
          k.box(x, y, 0.02, 0.32, 0.23, 0.04, '#a19b98')
          for (const dy of [-0.06, 0, 0.06]) k.box(x, y + dy, 0.05, 0.26, 0.024, 0.02, '#686360')
        }
        k.box(-3.83, 4.25, 0.07, 0.075, 1.7, 0.075, black)
        k.box(3.84, 2.53, 0.075, 0.075, 5.02, 0.075, black)
      })
      plain([12.3, 8], [12.3, 0], 5.2, pairs([1.2], 3.7), 3.35)
      plain([20.2, 0], [20.2, 1.9], 5.2)
      wall([20.2, 13.4], [12, 13.4], (w, base) => {
        const lights = [...pairs([-1.8, 1.8], 1), ...pairs([-1.8, 1.8], 3.7)]
        openWall(k, w, base, 5.2, lights, white, [[0, 7.3]])
        fill(k, lights, { frame })
      })
      plain([20.2, 9], [20.2, 13.4], 5.2, [], 2.4)
      ridged(k, [12.3, 20.2], [0, 13.4], 5.2, 7.3, 'd', slate)

      // Link and yard, then the east wing.
      plain([20.2, 1.9], [30.8, 1.9], 5.2, [...pairs([-3.4, 0, 3.4], 1), ...pairs([-3.4, 0, 3.4], 3.7)])
      plain([30.8, 9], [20.2, 9], 5.2, pairs([-3, 0, 3], 3.7, 1.1), 2.4)
      ridged(k, [16.2, 34], [1.9, 9], 5.2, 6.9, 'u', slate, { verge: [0, 0] })
      plane(
        k,
        [
          [20.2, 13.4, 2.45],
          [30.8, 13.4, 2.45],
          [30.8, 9, 2.6],
          [20.2, 9, 2.6],
        ],
        'felt:#8d8f8c'
      )
      wall([30.8, 13.35], [20.2, 13.4], (w, base) => {
        const doors = [hole(-3, 0.95, 0.1, 2.05), hole(2.6, 0.95, 0.1, 2.05)]
        openWall(k, w, base, 2.5, [...doors, ...pairs([0], 1.1, 1.8).map((h) => ({ ...h, Y: 2.05 }))], white)
        fill(k, [hole(0, 1.8, 1.1, 0.95)], { frame, lights: 3 })
        for (const { l, r, y, Y } of doors)
          k.box((l + r) / 2, (y + Y) / 2, -0.08, r - l, Y - y, 0.05, '#4d6a78')
        k.box(0, 2.5, 0.02, w, 0.1, 0.1, '#dfe0dc')
      })
      wall([30.8, -1.2], [37.1, -1.2], (w, base) => {
        // The gable above the garden wall has a single central casement.
        const lights = [hole(0, 3.18, 0.87, 1.42), hole(0, 1.82, 3.65, 1.26)]
        openWall(k, w, base, 5.2, lights, white, [[0, 7]])
        fill(k, lights, { frame, lights: 3, sill: '#d9d8d0' })
        k.box(-w / 2 + 0.09, 2.51, 0.07, 0.075, 5.06, 0.075, black)
      })
      plain([37.1, -1.2], [37.3, 13.3], 5.2, [
        ...pairs([-5, -1.6, 2, 5.4], 1, 1.3),
        ...pairs([-5, -1.6, 2, 5.4], 3.7, 1.3),
      ])
      wall([37.3, 13.3], [30.8, 13.4], (w, base) => {
        const lights = [hole(-1.2, 1, 0.1, 2.1), ...pairs([1.4], 1, 1.1), ...pairs([-1.2, 1.4], 3.7, 1.1)]
        openWall(k, w, base, 5.2, lights, white, [[0, 7]])
        fill(k, lights, { frame })
      })
      plain([30.8, 1.9], [30.8, -1.2], 5.2, pairs([0], 3.7, 1.1))
      plain([30.8, 13.4], [30.8, 9], 5.2, [], 2.4)
      ridged(k, [30.8, 37.2], [-1.2, 13.35], 5.2, 7, 'd', slate)

      // North wing.
      const beds = [-5.6, -1.9, 1.9, 5.6]
      const side = (a: Plan, b: Plan, door: number) =>
        wall(a, b, (w, base) => {
          const lights = [...pairs(beds, 1), ...pairs(beds, 3.65)],
            way = hole(door, 1.1, 0.1, 2.15)
          openWall(k, w, base, 5.1, [...lights, way], white)
          fill(k, lights, { frame, sill: '#d9d8d0' })
          k.box(door, 1.15, -0.08, 1.1, 2.15, 0.06, '#4d6a78')
          k.box(door, 1.55, -0.04, 0.6, 1, 0.03, 'glass:#4a565d')
          k.box(door, 2.45, 0.4, 1.7, 0.08, 0.8, '#dfe0dc')
        })
      side([5.2, 29.9], [5.2, 13.1], 3.75)
      side([12, 13.5], [12.1, 29.8], -3.75)
      wall([12.1, 29.8], [5.2, 29.9], (w, base) => {
        const lights = [hole(0, 1.2, 1, 1.2), hole(0, 1.2, 3.65, 1.15)]
        openWall(k, w, base, 5.1, lights, white, [[0, 6.9]])
        fill(k, lights, { frame })
      })
      ridged(k, [5.2, 12.05], [10.6, 29.85], 5.1, 6.9, 'd', slate, { verge: [0, 0.15] })

      // White stacks, and metal ventilators over the cross wing.
      for (const [u, d, top, w] of [
        [6.25, 9.55, 8.76, 1.05],
        [16.25, 13, 8.21, 0.8],
        [34, 9.4, 7.9, 0.8],
      ]) {
        slab(k, u, d, 5.4, top, w, 0.7, white)
        slab(k, u, d, top, top + 0.1, w + 0.12, 0.82, '#dcd9cf')
        k.cyl(u, top + 0.4, -d, 0.12, 0.2, 0.65, '#b98a62', 8)
      }
      for (const d of [3.9, 7.15, 10.65]) cowl(k, 16.25, d, 7.03, 1.01, 1.46, 'metal:#838588')
    })
    return true
  },
}
export default model
