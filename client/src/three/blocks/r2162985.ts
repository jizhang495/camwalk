import type { Kit } from '../kit'
import { cowl, fill, openWall, slab } from '../regional/clareHallParts'
import type { Plan } from '../regional/surveyFrame'
import { hole, type Hole, quad } from '../regional/wychfieldParts'
import { hallEdge, hallPull, hallSurvey, iron } from './clareHallMain'
import type { BuildingDetail } from './types'

// Erskine's eastern range. The raised kitchen end falls to the glazed courtyard,
// then the studies turn up again. Section BB and Avanti's 2025 survey, figs 3, 4, 20.
const brick = 'brick:#d4a594',
  rim = 'metal:#c1c3c0',
  red = 'enamel:#9b302d',
  boards = '#473331'
const heights = [
  4.62, 4.86, 4.05, 5.18, 5.24, 6.72, 6.72, 5.22, 5.15, 3.98, 3.91, 3.82, 4.59, 4.86, 3.23, 3.23, 3.13, 3.13,
  4.86, 3.77, 3.77,
]

function foldedRoof(k: Kit, p: Plan[]) {
  // The four slopes terminate at the four sides of the courtyard, points 14–17.
  const panels = [
    [5, 6, 7],
    [5, 7, 8],
    [5, 8, 3],
    [5, 3, 4],
    [3, 8, 9],
    [3, 9, 2],
    [2, 9, 14],
    [2, 14, 15],
    [0, 1, 16],
    [16, 1, 15],
    [15, 1, 2],
    [16, 20, 0],
    [16, 17, 19],
    [16, 19, 20],
    [17, 18, 19],
    [17, 13, 18],
    [17, 12, 13],
    [17, 11, 12],
    [17, 14, 11],
    [14, 10, 11],
    [14, 9, 10],
  ]
  const point = (i: number): [number, number, number] => [p[i][0], heights[i], -p[i][1]]
  for (const [i, j, l] of panels) {
    const [x, y, z] = point(i),
      b = point(j),
      c = point(l)
    const flip = (b[0] - x) * (c[2] - z) > (b[2] - z) * (c[0] - x)
    k.tri([x, y, z], flip ? c : b, flip ? b : c, 'metal:#aaafaf')
  }
  // Short clerestory at the head of the common room, raised above the slope.
  const light = hole(0, 9.2, 5.11, 1.25)
  k.at(13.5, 0, -16.75, Math.PI, () => {
    k.box(0, 4.89, 0.006, 9.31, 0.49, 0.099, boards)
    fill(k, [light], { frame: red, deep: 0, lights: 6, tint: 'glass:#657477' })
    for (const s of [-1, 1]) k.box(s * 4.65, 5.25, -1.33, 0.15, 2.28, 2.77, brick)
    k.box(0, 5.45, -2.66, 9.32, 1.92, 0.16, brick)
    k.box(0, 6.4, -1.33, 9.68, 0.18, 3.06, rim)
  })
  for (let u = 0.8; u < 24; u += 1.12) k.rod(u, 6.73, -0.05, u, 5.3, -13.83, 0.028, rim, 4)
  cowl(k, 18.2, 5.6, 5.94, 1.5, 1.12, rim)
  cowl(k, 16.6, 5.6, 5.94, 1.12, 0.75, 'metal:#959899')
}

// Herschel Road. The entrance and dark timber rails are above the service level.
// Keep the two vehicle openings closed against the mapped solid.
function road(k: Kit, w: number, base: number) {
  const x = w / 2 - 1.76
  const lights = [hole(4.5, 3.25, 3.52, 1.13), hole(0.25, 2.38, 3.52, 1.13)]
  const portals = [-9.08, 6.42].map((x) => hole(x, 3.44, base + 0.03, 2.36))
  openWall(k, w, base, heights[5], [...lights, ...portals], brick)
  fill(k, lights, { frame: red, lights: 3, sill: boards })
  for (const { l, r, y, Y } of portals) {
    quad(k, l, r, y, Y, -0.13, '#2a2828')
    for (let i = 0; i < 7; i++)
      k.box((l + r) / 2, y + 0.22 + i * 0.29, -0.084, r - l, 0.12, 0.045, 'metal:#424548')
    k.box((l + r) / 2, Y + 0.042, 0.017, r - l + 0.22, 0.12, 0.12, '#928a81')
  }
  for (const x of [-6.8, 1.98, 6.28])
    for (let j = 0; j < 5; j++) k.box(x, 4.83 + j * 0.137, 0.05, x === -6.8 ? 0.97 : 2.03, 0.082, 0.142, boards)
  // The glazed lodge and the steps are beyond the wall in reality. Keep the
  // projected steel and timber work clear of the walking envelope.
  k.box(x, 3.64, 0.19, 3.17, 2.13, 0.42, boards)
  k.at(x, 0, 0.42, 0, () => {
    fill(k, [hole(-0.52, 1.96, 2.68, 1.94)], { frame: red, lights: 2, deep: 0 })
    fill(k, [hole(1, 0.95, 2.61, 2.01)], { frame: iron, lights: 1, deep: 0, bars: [0.18, 0.79] })
    hallPull(k, 1, 2.61, 0.052, 0.95)
  })
  k.box(x, 4.8, 0.22, 3.42, 0.2, 0.74, rim)
  k.box(x - 0.23, 2.51, 0.44, 3.98, 0.19, 1.1, '#afaaa4')
  for (let i = 0; i < 7; i++) k.box(x - 0.23, 2.65 + i * 0.115, 0.966, 3.98, 0.081, 0.073, boards)
  for (const dx of [-2.18, -0.25, 1.68]) k.box(x + dx, 3.1, 0.94, 0.05, 1.2, 0.08, iron)
  k.box(x - 0.23, 3.7, 0.94, 3.98, 0.057, 0.069, iron)
}

export default {
  id: 'r2162985',
  name: 'Clare Hall',
  aliases: [
    'Clare Hall Main Site',
    'Clare Hall Dining Hall',
    'Clare Hall Elmside',
    'Ashby Library',
    'McLean Studies',
    'Anthony Low Building',
  ],
  view: [-878.283, -37.304, -882.062, -19.541, 3.15],
  wall: brick,
  eaves: 3.13,
  roofRise: 3.59,
  roof: 'metal:#aaafaf',
  mass(k, site) {
    if (site.points.length !== 14 || site.holes?.length !== 1 || site.holes[0].length !== 4) return false
    hallSurvey(k, site, 5, (wall, p) => {
      const split = (d: number): Plan => [
        p[13][0] + (d * (p[0][0] - p[13][0])) / 26.564,
        p[13][1] + (d * (p[0][1] - p[13][1])) / 26.564,
      ]
      p.push(split(2.45), split(7.45), split(22.1))
      foldedRoof(k, p)
      for (const ring of [
        [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 18, 19, 20],
        [14, 15, 16, 17],
      ]) {
        ring.forEach((i, index) => {
          const j = ring[(index + 1) % ring.length]
          const h = heights[i],
            H = heights[j]
          hallEdge(k, p[i], p[j], h, H, rim, 0.156)
          wall(p[i], p[j], (w, base, grade) => {
            if (i === 5) return road(k, w, base)
            const l = -w / 2,
              r = w / 2
            const lights: Hole[] = []
            let door: Hole | undefined
            let count = 2
            if (i >= 14 && i <= 17) {
              lights.push(hole(0, w - 0.21, 0.14, 2.52))
              count = Math.round(w / 1.19)
            }
            // Six bays facing Rifle Range Road, including the long meeting-room light.
            if (i === 13 || i === 18) {
              // Draw these together below. The slot crosses the change in roof pitch.
              return
            }
            if (i === 19)
              for (const x of [1.37, 3.85, 7.9, 11.23, 13.61]) lights.push(hole(l + x, 1.66, 1.25, 1.27))
            if (i === 0) {
              for (const x of [-7.5, -3.43, 0.45, 4.03, 7.42]) lights.push(hole(x, 1.74, 1.03, 1.41))
            }
            if (i === 1) door = hole(l + 1.46, 1.25, grade(l + 1.46) + 0.035, 2.36)
            if (i === 2) {
              lights.push(hole(0, w - 0.5, 0.56, 2.64))
              count = 8
            }
            if (i === 3) lights.push(hole(l + 1.7, 2.97, 1, 2.28))
            if (i === 4) {
              lights.push(hole(-3.6, 6.33, 0.94, 3.03), hole(2.96, 5.75, 1.09, 2.88))
              count = 4
            }
            if (i === 6) {
              // The first 4.6 m meet the higher President's House.
              const start = l + 4.6
              quad(k, l, start + 0.04, base, h, -0.045, brick)
              quad(k, start, r, base, H, 0, brick)
              const drop = h + ((H - h) * 4.6) / w
              k.tri([start, H, 0], [r, H, 0], [start, drop, 0], brick)
              fill(k, [hole(r - 3, 3.6, 2.44, 1.92)], { frame: red, deep: -0.035, lights: 3 })
              return
            }
            if (i === 7) lights.push(hole(0, 3.07, 2.33, 1.43))
            if (i === 8) {
              lights.push(hole(-3.03, 4.56, 1.04, 2.51), hole(1.26, 3.79, 0.84, 2.71))
              count = 3
            }
            if (i === 10) door = hole(0, 1.47, grade(0) + 0.046, 2.35)
            if (i === 11) lights.push(hole(0, 3.75, 0.54, 2.35))
            if (i === 12) {
              lights.push(
                hole(-6.5, 2.89, 1.03, 1.57),
                hole(-2.9, 0.8, 1.73, 0.6),
                hole(1.42, 1.36, 1.69, 0.72)
              )
            }
            openWall(
              k,
              w,
              base,
              Math.min(h, H),
              door ? [door, ...lights] : lights,
              brick,
              h === H
                ? []
                : [
                    [r, H],
                    [l, h],
                  ]
            )
            fill(k, lights, {
              lights: count,
              frame: red,
              sill: boards,
              tint: i % 2 ? 'glass:#4b5b61' : 'glass:#596562',
            })
            if (door) {
              fill(k, [door], { frame: red, lights: 1, bars: [0.82] })
              const x = (door.l + door.r) / 2
              hallPull(k, x, door.y, -0.045, door.r - door.l)
              k.box(x, door.y - 0.044, 0.021, door.r - door.l + 0.1, 0.093, 0.31, '#a69d8f')
              k.box(x, door.Y + 0.16, 0.4, door.r - door.l + 0.43, 0.19, 1.03, boards)
            }
            if (i === 0 || i === 12 || i === 4)
              k.box(l + 0.18, (h + base) / 2, 0.068, 0.13, h - base, 0.142, rim)
            if (i >= 14 && i <= 17) {
              // Oversized laminated chutes at the low edges.
              k.box(l + 0.15, 1.61, 0.11, 0.24, 3.08, 0.23, boards)
              k.rod(l + 0.15, 2.98, 0.13, l + 0.15, 2.67, 1.05, 0.155, rim, 4)
            }
          })
        })
      }
      wall(p[13], p[19], (w, base) => {
        const slot = hole(-0.73, 4.88, 1.28, 0.8)
        openWall(k, w, base, heights[19], [slot], brick, [
          [-w / 2 + 2.45, heights[18]],
          [-w / 2, heights[13]],
        ])
        fill(k, [slot], { frame: red, lights: 1, sill: boards })
        for (const dx of [0.7, 1.35]) k.box(slot.r - dx, 1.68, -0.055, 0.055, 0.8, 0.071, boards)
        // The deep timber and metal chute just east of the meeting room.
        k.box(3.11, 2.33, 0.077, 0.53, 3.24, 0.159, boards)
        k.box(3.11, 2.33, 0.164, 0.426, 3.15, 0.058, rim)
        k.box(3.11, 0.78, 0.18, 0.431, 0.39, 0.091, rim, -0.27)
      })
      slab(k, 22.45, 14.57, 4.55, 4.77, 4.02, 0.67, boards)
    })
    return true
  },
} satisfies BuildingDetail
