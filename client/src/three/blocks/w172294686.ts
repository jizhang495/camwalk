import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { buttress, face, gable, light, masonry, opening, slope, stone, strip } from '../regional/barnabasChurch'
import { plate, reveal } from '../regional/bodleyMasonry'
import { glazed, sheet, walls } from '../regional/placeParts'
import { aisleEnd, brick, porch, slate, westGable } from './evangelistWest'
import type { BuildingDetail } from './types'

// St John the Evangelist. Hills Road, Tim Heaton, 22 October 2023.
// https://www.geograph.org.uk/photo/7650524
// Start at p13. +X runs south along the frontage and −Z into the building.
// The path centre and the west ridge coincide at 9.24 m, the opposite
// gable follows p7→p8. Keep that slight change of axis through the nave.
const low = 4.34
const axis = 9.24
const left = axis - 4.31,
  right = axis + 4.31
const eaves = 8.85,
  ridge = 13.75
const dress = 'portland:#e8ddc8'
const lead = 'metal:#484346'
const frame = 'enamel:#353535'
const hallBrick = 'brick:#c8886a:#c9b09d:0.86'

function nave(k: Kit, base: number, plan: Vec2[]) {
  k.at(axis, 0, 0, 0, () => westGable(k, base))
  k.at(axis, 0, 1.8, 0, () => porch(k, base))
  const [a, b] = [plan[7], plan[8]]
  const back: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  face(k, a, b, (w) => {
    const end: Vec2[] = [
      [0, eaves],
      [w / 2, ridge],
      [w, eaves],
    ]
    const east = { x: w / 2, sill: base + 1.1, spring: eaves - 0.6, w: w * 0.35, splay: 0.18, lights: 3 }
    masonry(k, [[0, base], [w, base], ...end.slice().reverse()], [opening(east)], brick)
    light(k, east)
    gable(k, end)
  })
  for (const north of [true, false]) {
    const front: Vec2 = [north ? left : right, 0]
    const end = north ? b : a
    slope(
      k,
      [
        [front[0], eaves, 0],
        [end[0], eaves, end[1]],
        [back[0], ridge, back[1]],
        [axis, ridge, 0],
      ],
      slate
    )
    // The transverse hall intersects the two westernmost south bays.
    face(k, north ? end : front, north ? front : end, (w) => {
      const clerestory = Array.from({ length: 7 }, (_, i) => ({
        x: ((i + 0.5) * w) / 7,
        sill: 6.83,
        spring: 7.47,
        w: 1.12,
        splay: 0.11,
        lights: 2,
        n: 3,
      })).slice(north ? 0 : 2)
      masonry(
        k,
        [
          [0, low],
          [w, low],
          [w, eaves],
          [0, eaves],
        ],
        clerestory.map(opening),
        brick
      )
      for (const o of clerestory) light(k, o)
      k.box(w / 2, eaves - 0.12, 0.02, w, 0.21, 0.24, stone)
      k.box(w / 2, eaves, 0.16, w, 0.12, 0.13, lead)
    })
  }
  k.rod(axis, ridge, 0, back[0], ridge, back[1], 0.107, lead, 8)
}

// The two dark glazed openings belong to different parts of the hall.
// The smaller canopy lines up with the photo. Keep the mapped path to
// the lower doors of the tall glazed bay at its existing centre.
function hallFront(k: Kit, base: number, width: number) {
  const join = 23.13,
    peak = 26.98
  const door = 19.85,
    bay = 25.81
  const lobby: Vec2[] = [
    [door - 1.041, 0.139],
    [door + 1.041, 0.139],
    [door + 1.041, 2.95],
    [door - 1.041, 2.95],
  ]
  const highLights = Array.from({ length: 4 }, (_, i): Vec2[] => {
    const x = 18.01 + i * 1.251
    return [
      [x, 4.434],
      [x + 0.94, 4.434],
      [x + 0.94, 4.877],
      [x, 4.877],
    ]
  })
  masonry(
    k,
    [
      [17.67, base],
      [join, base],
      [join, 4.938],
      [17.67, 4.938],
    ],
    [lobby, ...highLights],
    hallBrick
  )
  for (const light of highLights) {
    reveal(k, light, light, 0, 0.147, hallBrick)
    plate(k, light, [], -0.147, 'glass:#474548')
  }
  reveal(k, lobby, lobby, 0, 0.204, dress)
  plate(k, lobby, [], -0.204, 'glass:#4d5c64')
  const glass: Vec2[] = [
    [bay - 0.881, 0.156],
    [bay + 0.881, 0.156],
    [bay + 0.881, 5.727],
    [bay, 6.744],
    [bay - 0.881, 5.727],
  ]
  const hole = glass.map(([x, y]): Vec2 => [bay + (x - bay) * 1.231, y + (y > 5 ? 0.207 : 0)])
  const end: Vec2[] = [
    [join, 5.78],
    [peak, 8.79],
    [width, 5.78],
  ]
  masonry(k, [[join, base], [width, base], ...end.slice().reverse()], [hole], hallBrick)
  reveal(k, hole, glass, 0, 0.231, dress)
  strip(k, [...hole.slice(1), hole[0]], 0.046, -0.014, 0.089, dress)
  // Through the angled transom the upper panes show a much lighter
  // sky than the tall lower ones. Keep the shared reflective glass.
  const tiers = [0.156, 2.34, 4.02, 5.727]
  for (const [i, pane] of ['glass:#465454', 'glass:#546366', 'glass:#6b7c80'].entries()) {
    const lo = tiers[i],
      hi = tiers[i + 1]
    plate(
      k,
      [
        [bay - 0.881, lo],
        [bay + 0.881, lo],
        [bay + 0.881, hi],
        [bay - 0.881, hi],
      ],
      [],
      -0.231,
      pane
    )
  }
  plate(k, glass.slice(2), [], -0.231, 'glass:#b2c0c3')
  k.box(bay, 6.19, -0.149, 0.067, 1.006, 0.15, frame)
  for (const x of [door, bay]) {
    const tall = x === bay,
      w = tall ? 1.762 : 2.08
    const head = tall ? 5.73 : 2.95
    for (const side of [-1, 1]) {
      k.box(x + side * (w / 2 - 0.04), head / 2 + 0.064, -0.166, 0.08, head - 0.127, 0.125, frame)
      k.box(x + side * 0.111, 1.252, -0.096, 0.035, 0.486, 0.074, 'metal:#ae9f80')
    }
    k.box(x, head / 2 + 0.061, -0.157, 0.067, head - 0.12, 0.128, frame)
    for (const y of tall ? [2.34, 4.02, 5.692] : [2.34, 2.91]) {
      k.box(x, y, -0.172, w, 0.076, 0.127, frame)
      k.box(x, y + 0.034, -0.093, w, 0.031, 0.046, 'metal:#b7ada0')
    }
  }
  for (const s of [-1, 1]) {
    k.rod(bay + s * 0.871, 5.71, -0.173, bay, 6.698, -0.173, 0.048, frame, 5)
    k.rod(door + s * 1.16, 2.44, 0.025, door + s * 1.16, 3.035, 0.986, 0.031, lead, 6)
    k.box(door + s * 1.152, 1.551, 0.044, 0.126, 3.103, 0.193, dress)
  }
  k.box(door, 3.078, 0.492, 2.825, 0.121, 1.128, dress)
  k.box(door, 3.159, 0.49, 2.893, 0.051, 1.173, lead)
  k.box((17.67 + join) / 2, 4.39, 0.048, join - 17.67, 0.094, 0.173, dress)
  gable(k, end, { finish: 'portland:#ccc4b9', thick: 0.131, kneelers: false })
  for (const x of [join, width])
    k.box(x + (x === join ? 0.117 : -0.117), 5.502, 0.03, 0.283, 0.716, 0.251, dress)
}

// EA 2022 shows a ridge parallel to Hills Road at depth 5–6 m, and
// another above the hall. Meet them in a short valley on each pitch.
function hallRoof(k: Kit, width: number, back: number, atNave: number, farWidth: number) {
  const join = 23.13,
    peak = 26.98,
    valley = 25.994,
    up = 8.019,
    run = 5.35
  const mid = right + ((atNave - right) * run) / back
  slope(
    k,
    [
      [right, 6.617, 0],
      [17.67, 4.34, 0],
      [17.67, up, -run],
      [mid, up, -run],
    ],
    slate
  )
  sheet(
    k,
    [
      [17.67, 4.34, 0],
      [17.67, 4.938, 0],
      [17.67, up, -run],
    ],
    lead
  )
  const near = (run * (5.78 - 4.938)) / (up - 4.938)
  const far = back - ((back - run) * (5.78 - low)) / (up - low)
  slope(
    k,
    [
      [17.67, 4.938, 0],
      [join, 4.938, 0],
      [join, 5.78, -near],
      [17.67, up, -run],
    ],
    slate
  )
  slope(
    k,
    [
      [valley, up, -run],
      [17.67, up, -run],
      [join, 5.78, -near],
    ],
    slate
  )
  slope(
    k,
    [
      [join, low, -back],
      [atNave, low, -back],
      [mid, up, -run],
      [join, 5.78, -far],
    ],
    slate
  )
  slope(
    k,
    [
      [mid, up, -run],
      [valley, up, -run],
      [join, 5.78, -far],
    ],
    slate
  )
  sheet(
    k,
    [
      [join, 4.938, 0],
      [join, 5.78, 0],
      [join, 5.78, -near],
    ],
    hallBrick
  )
  sheet(
    k,
    [
      [join, low, -back],
      [join, 5.78, -far],
      [join, 5.78, -back],
    ],
    hallBrick
  )
  // The western pitch has a notch where the transverse ridge meets it.
  slope(
    k,
    [
      [peak, 8.79, 0],
      [peak, 8.79, -back],
      [valley, up, -run],
    ],
    slate
  )
  slope(
    k,
    [
      [join, 5.78, 0],
      [peak, 8.79, 0],
      [valley, up, -run],
      [join, 5.78, -near],
    ],
    slate
  )
  slope(
    k,
    [
      [join, 5.78, -back],
      [peak, 8.79, -back],
      [valley, up, -run],
      [join, 5.78, -far],
    ],
    slate
  )
  slope(
    k,
    [
      [width, 5.78, 0],
      [farWidth, 5.78, -back],
      [peak, 8.79, -back],
      [peak, 8.79, 0],
    ],
    slate
  )
  sheet(
    k,
    [
      [width, low, 0],
      [farWidth, low, -back],
      [farWidth, 5.78, -back],
      [width, 5.78, 0],
    ],
    hallBrick
  )
  sheet(
    k,
    [
      [farWidth, low, -back],
      [join, low, -back],
      [join, 5.78, -back],
      [peak, 8.79, -back],
      [farWidth, 5.78, -back],
    ],
    hallBrick
  )
  k.box((valley + mid) / 2, up, -run, valley - mid, 0.139, 0.154, lead)
  k.box((join + 17.67) / 2, 4.907, 0.094, join - 17.67, 0.131, 0.17, lead)
}

function church(k: Kit, plan: Vec2[], width: number, base: number) {
  nave(k, base, plan)
  aisleEnd(k, 0, left, 2.872, base, true)
  aisleEnd(k, right, 17.67, 15.392, base, false)
  hallFront(k, base, width)

  // Use the surveyed re-entrant corners to close the roofs, keeping
  // the flat deck on the three unphotographed rear additions only.
  const north = plan[12],
    south = plan[3]
  const u = left + ((plan[8][0] - left) * north[1]) / plan[8][1]
  const v = right + ((plan[7][0] - right) * south[1]) / plan[7][1]
  slope(
    k,
    [
      [0, low, 0],
      [north[0], low, north[1]],
      [u, 6.617, north[1]],
      [left, 6.617, 0],
    ],
    slate
  )
  sheet(
    k,
    [
      [north[0], low, north[1]],
      [u, 6.617, north[1]],
      [u, low, north[1]],
    ],
    brick
  )
  const farWidth = width + ((plan[1][0] - width) * south[1]) / plan[1][1]
  hallRoof(k, width, -south[1], v, farWidth)
  const cover = (points: Vec2[]) => deck(k, points, low, lead)
  cover([plan[8], plan[9], plan[10], plan[11], north, [u, north[1]]])
  cover([plan[4], plan[5], plan[6], plan[7], [v, south[1]]])
  cover([south, plan[2], plan[1], [farWidth, south[1]]])
}

const model: BuildingDetail = {
  id: 'w172294686',
  name: 'St John the Evangelist, Hills Road',
  view: [1442.5, 2092.5, 1466.9, 2084.3, 5.7],
  wall: brick,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    walls(k, site, low, ({ w, yaw }, base, i) => {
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
        const [x, z] = site.points[13],
          c = Math.cos(yaw),
          s = Math.sin(yaw)
        const plan = site.points.map(([u, v]): Vec2 => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c])
        k.at(left, 0, 0, 0, () => church(k, plan, w, base))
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
