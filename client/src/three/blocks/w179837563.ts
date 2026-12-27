import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { leafCard } from '../plants'
import { footing, lights, onPlan, planOf } from '../regional/boathouseParts'
import {
  coat,
  flat,
  on,
  roof,
  sheet,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Midsummer Common, looking across the terrace. Measure along edge 1 from
// the service wing. Positive v goes towards the Cam. Compare Geograph
// 7092779 on the common with 7396124 across the water and 6566948 by the bridge.
const ink = '#29272a',
  white = '#f5f3e9',
  gold = '#e9c483',
  oak = '#855639'
const clay = coat('plain:#835c45'),
  slate = coat('slate:#606069')
const cream = coat('render:#eee8d7')
const painted: Look = { brick: coat('painted:#e7e2d3'), red: cream, stone: ink }
const render = { ...painted, brick: cream }
const boards = { ...painted, brick: flat('#e2dcbd') }
const base = -0.38,
  eaves = 4.71,
  ridge = 7.4,
  jetty = 2.43
type Opening = Light & { bars?: Vec2; door?: string }
const casement = (x: number, w: number, low: number, top: number, across: number, down: number): Opening => ({
  x,
  w,
  low,
  top,
  panes: 'open',
  bars: [across, down],
})
const door = (x: number, low: number, tint = ink, w = 1.07): Opening => ({
  x,
  w,
  low,
  top: low + 2.16,
  deep: 0.16,
  panes: 'open',
  door: tint,
})

function openings(k: Kit, holes: Opening[]) {
  for (const { x, w, low, top, bars, door } of holes) {
    const y = (top + low) / 2
    if (door) {
      k.box(x, y, -0.145, w, top - low, 0.044, door)
      if (door === ink)
        lights(k, x, low + 0.91, top - 0.13, w - 0.23, [3, 3], ink, {
          z: -0.111,
          edge: 0.033,
          bar: 0.027,
          glass: 'glass:#45464a',
        })
      else
        for (let i = 1; i < 8; i++)
          k.box(x - w / 2 + (w * i) / 8, y, -0.118, 0.014, top - low, 0.012, '#634431')
      for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.045), y, -0.039, 0.09, top - low, 0.16, ink)
      k.box(x, top + 0.045, -0.03, w + 0.14, 0.1, 0.18, ink)
      k.box(x + w * 0.31, low + 1.02, -0.082, 0.062, 0.27, 0.086, 'metal:#c6a16e')
      k.box(x, low - 0.014, 0.005, w + 0.07, 0.08, 0.365, 'stone:#a79a88')
    } else if (bars) {
      const small = bars[0] > 2
      lights(k, x, low, top, w, bars, white, {
        z: -0.1,
        bar: small ? 0.03 : 0.05,
        glass: low > 2 ? 'glass:#454e58' : 'glass:#303744',
      })
      for (const s of [-1, 1]) k.box(x + (s * (w + 0.07)) / 2, y, 0.008, 0.076, top - low + 0.12, 0.074, ink)
      k.box(x, top + 0.03, 0.016, w + 0.18, 0.074, 0.084, ink)
      k.box(x, low - 0.04, 0.03, w + 0.21, 0.08, 0.19, ink)
    }
  }
}

function planter(k: Kit, x: number, y: number) {
  k.box(x, y, 0.14, 0.92, 0.17, 0.235, ink)
  for (let j = 0; j < 16; j++) {
    const p = j * 2.4
    leafCard(
      k,
      (u, v) => [
        x - 0.43 + 0.057 * j + 0.105 * u,
        y + 0.09 + v * 0.18 * Math.sin(p),
        0.255 + 0.088 * v * Math.cos(p),
      ],
      j % 3 ? '#86a337' : '#4c701a'
    )
  }
}

function oldRange(k: Kit, p: Vec2[], ground: number) {
  const u = -1.55,
    end = p[9][0],
    back = 5.68
  const low = [
    casement(1.86, 0.77, 0.67, 2.08, 3, 5),
    casement(2.79, 0.77, 0.67, 2.08, 3, 5),
    door(5.82, ground, oak, 1.17),
    casement(8.53, 1.16, 0.71, 2.03, 4, 5),
    casement(10.93, 0.94, 0.7, 2.06, 3, 5),
  ]
  wall(k, p[1], p[2], jetty, painted, {
    base,
    lights: low,
    more: (w) => {
      openings(k, low)
      for (const [a, b] of [
        [0, 5.23],
        [6.41, w],
      ])
        k.box((a + b) / 2, 0.02, 0.012, b - a, 0.43, 0.06, '#49413b')
      k.box(6.86, 1.65, 0.054, 0.45, 0.23, 0.068, '#54332e')
      k.box(5.83, 2.33, 0.18, 0.43, 0.15, 0.15, '#d7c6a5')
    },
  })
  const bays = [0.44, 3.08, 5.82, 8.47, 11.09]
  const high = bays.map((x, i) => casement(x - u, i ? 1.11 : 1.03, 3.01, 4.12, 2, 2))
  wall(k, [u, -0.31], [end, -0.31], eaves, render, {
    base: jetty,
    lights: high,
    more: () => {
      openings(k, high)
      for (const h of high) if (h !== high[2]) planter(k, h.x, 2.87)
    },
  })
  // Timber jetty, with a solid underside and bracket knees clear of the paths.
  const len = end - u
  k.box((end + u) / 2, jetty - 0.04, 0.149, len, 0.19, 0.39, ink)
  for (const x of [0.28, 1.18, 3.73, 5.03, 6.62, 7.69, 9.7, 11.54]) {
    k.box(x, jetty - 0.18, 0.16, 0.105, 0.13, 0.37, '#42332c')
    k.rod(x, jetty - 0.41, 0.033, x, jetty - 0.17, 0.278, 0.054, ink, 5)
  }
  const gable: Vec2[] = [
    [0, eaves],
    [(back + 0.31) / 2, ridge],
    [back + 0.31, eaves],
  ]
  wall(k, [u, back], [u, -0.31], gable, painted, { base: jetty - 0.12 })
  wall(k, [end, -0.31], [end, back], gable, painted, { base: jetty - 0.12 })
  wall(k, [end, back], [u, back], eaves, render, { base: 3.12 })
  roof(k, {
    u: [u, end],
    v: [-0.31, back],
    along: 'u',
    ends: ['gable', 'gable'],
    eaves,
    ridge,
    over: 0.19,
    verge: 0.075,
    cover: clay,
    board: ink,
  })
  k.box((end + u) / 2, ridge, -2.685, len + 0.18, 0.108, 0.19, '#ae7556')
  for (const [x, w, top] of [
    [u + 0.24, 0.68, 7.82],
    [6.04, 1.14, 8.83],
    [end - 0.16, 0.67, 7.81],
  ])
    stack(k, {
      u: [x - w / 2, x + w / 2],
      v: [2.29, 3.09],
      foot: 6.05,
      top,
      brick: coat('gault:#977d64'),
      flare: 0.067,
      pots: 0,
    })
  // Two lines on the board just above the central casement.
  k.box(5.82, 4.88, 0.602, 1.67, 0.67, 0.1, '#182123')
  for (const [y, label] of [
    [5.018, 'FORT ST'],
    [4.756, 'GEORGE'],
  ] as const)
    k.sign(5.82, y, 0.662, 1.48, 0.28, label, 'transparent', gold, 0, {
      font: 'Georgia,serif',
      height: 0.86,
      border: false,
    })
  for (const x of [5.17, 6.47]) k.box(x, 4.84, 0.314, 0.061, 0.22, 0.55, ink)
}

function serviceWing(k: Kit, p: Vec2[]) {
  const h = 2.43
  const holes = [casement(2.13, 1.05, 1.18, 2.06, 2, 2), door(6.86, 0.128, oak)]
  wall(k, p[0], p[1], h, painted, { base, lights: holes, more: () => openings(k, holes) })
  wall(k, p[12], p[13], h, painted, { base, lights: [{ x: 3.24, w: 1.1, low: 1.47, top: 2.09, head: 'none' }] })
  wall(k, p[13], p[0], h, painted, { base })
  roof(k, {
    u: [-2.47, 0.012],
    v: [-9.36, 1.13],
    along: 'v',
    eaves: h,
    ridge: 3.34,
    ends: ['hip', 'plain'],
    cover: clay,
    board: ink,
    over: 0.13,
  })
}

function river(k: Kit, p: Vec2[], grade: (u: number, v: number) => number) {
  const [a, b] = [p[9], p[10]]
  const west = 6.15
  const joint: Vec2 = [west, a[1] + ((west - a[0]) * (b[1] - a[1])) / (b[0] - a[0])]
  const span = Math.hypot(a[0] - joint[0], a[1] - joint[1])
  const line: Vec2[] = [
    [0, eaves],
    [span / 2, ridge],
    [span, eaves],
  ]
  const lower = casement(3.17, 1.35, 1.32, 2.33, 4, 2)
  wall(k, a, joint, 2.66, painted, {
    base,
    lights: [lower],
    more: () => {
      openings(k, [lower])
      k.box(3.15, 2.6, 0.025, 6.29, 0.12, 0.13, '#d0c7af')
      k.box(1.38, 1.65, 0.09, 0.56, 0.36, 0.08, '#a38d68')
      sheet(k, 1.15, 1.61, 1.51, 1.79, 0.14, '#e5dabc')
    },
  })
  const upper = casement(3.08, 2.53, 3.52, 4.55, 8, 2)
  wall(k, a, joint, line, render, {
    base: 2.66,
    lights: [upper],
    more: (w) => {
      openings(k, [upper])
      k.box(w / 2, eaves, 0.025, w, 0.092, 0.125, ink)
      planter(k, 0.98, 3.47)
      planter(k, w - 0.98, 3.47)
      // Projecting sign seen from the footbridge.
      k.box(0.19, 4.31, 0.58, 0.066, 0.081, 1.26, ink)
      k.rod(0.19, 4.63, 0.02, 0.19, 4.35, 0.82, 0.026, ink, 6)
      k.at(0.19, 3.55, 0.67, Math.PI / 2, () => {
        k.box(0, 0, 0, 0.89, 1.43, 0.099, ink)
        for (const s of [-1, 1]) {
          k.box(0, -0.089, 0.051 * s, 0.77, 0.95, 0.029, '#c89862')
          k.sign(0, 0.545, 0.067 * s, 0.81, 0.225, 'FORT ST GEORGE', 'transparent', gold, s < 0 ? Math.PI : 0, {
            font: 'Georgia,serif',
            border: false,
          })
        }
      })
    },
  })
  wall(k, [a[0], 5.68], p[8], eaves, render, { base: 2.72 })
  wall(k, p[8], a, eaves, render, { base: 3.39 })
  wall(k, joint, [west, 5.68], eaves, render, { base: 3.27 })
  roof(k, {
    u: [west, a[0]],
    v: [2.66, a[1]],
    along: 'v',
    ends: ['plain', 'gable'],
    eaves,
    ridge,
    over: 0.12,
    verge: 0.09,
    cover: clay,
    board: ink,
  })
  // The flat-roofed pair of restaurant windows and a door by Ferry House.
  const h = 4.14,
    x = 9.07
  const glazing = [
    casement(2.06, 3.12, 0.71, 3.39, 4, 2),
    casement(5.93, 3.13, 0.71, 3.39, 4, 2),
    door(x, grade(-2.88, 8.84) + 0.03),
  ]
  wall(k, joint, b, h, render, {
    base,
    lights: glazing,
    more: (w) => {
      openings(k, glazing)
      for (const mid of [2.06, 5.93]) k.box(mid, 2.05, -0.041, 0.106, 2.68, 0.088, white)
      for (const x of [0.19, 4, 7.87, w - 0.13]) {
        k.box(x, 2.26, 0.038, 0.24, 3.64, 0.116, ink)
        k.box(x, 2.18, 0.092, 0.138, 3.25, 0.044, white)
        k.box(x, 3.93, 0.089, 0.31, 0.29, 0.176, ink)
      }
      k.box(w / 2, h + 0.012, 0.086, w + 0.23, 0.21, 0.32, ink)
      k.box(4, 0.036, 0.015, 8.09, 0.61, 0.054, '#404044')
    },
  })
  wall(k, b, p[11], h, render, {
    base,
    lights: [{ x: 1.58, w: 1.83, low: 0.78, top: 3.23, panes: [2, 1], head: 'none' }],
  })
  wall(k, p[11], p[12], h, painted, { base })
  const join: Vec2 = [-1.55, 0.75]
  wall(k, p[12], join, h, painted, { base: 2.39 })
  const top = (point: Vec2): Point => [point[0], h, -point[1]]
  slope(k, [top(join), top(p[12]), top(p[11]), top(b), top(joint), [west, h, -0.75]], flat('#55575a'))
}

// Slate hipped additions wrap round the older ranges. The doors line up
// with the end of the mapped path across the common and the towpath.
function bar(k: Kit, p: Vec2[], grade: (u: number, v: number) => number) {
  const h = 2.83
  const front = [
    casement(2.26, 1.54, 0.74, 2.21, 3, 3),
    casement(5.1, 1.61, 0.74, 2.21, 3, 3),
    door(8.16, grade(19.81, -2.1) + 0.025),
    casement(11.29, 2.31, 0.64, 2.21, 4, 3),
  ]
  wall(k, p[2], p[3], h, painted, { base })
  wall(k, p[3], p[4], h, render, {
    base,
    lights: front,
    more: (w) => {
      openings(k, front)
      downpipe(k, 0.23, h - 0.1, 0.15)
      downpipe(k, w - 0.22, h - 0.1, 0.1)
      for (const x of [7.27, 9.06]) {
        k.box(x, 2.02, 0.091, 0.15, 0.32, 0.16, 'metal:#393636')
        k.cyl(x, 2.05, 0.195, 0.098, 0.079, 0.214, 'glass:#ffe2a6', 6)
      }
    },
  })
  wall(k, p[4], p[5], h, render, {
    base,
    lights: [{ x: 1.82, w: 2.26, low: 0.72, top: 2.24, panes: [2, 1], head: 'none' }],
  })
  roof(k, {
    u: [11.64, 25.42],
    v: [-1.94, 2.95],
    along: 'u',
    eaves: h,
    ridge: 3.94,
    ends: ['hip', 'hip'],
    hip: 2.1,
    over: 0.25,
    cover: slate,
    board: ink,
  })
  const cam = 3.39
  const joint: Vec2 = [23.25, p[8][1]]
  const back = [
    casement(3.34, 1.17, 1.05, 2.97, 2, 2),
    casement(5.62, 1.17, 1.05, 2.97, 2, 2),
    casement(8.38, 0.73, 1.29, 2.14, 2, 2),
    door(9.92, grade(13.28, 8.44) + 0.024, oak),
  ]
  wall(k, joint, p[8], cam, render, {
    base,
    lights: back,
    more: (w) => {
      openings(k, back)
      downpipe(k, 7.17, cam - 0.1, 0.08)
      k.box(4.05, -0.064, 0.028, 8.1, 0.47, 0.075, '#424044')
      k.box(w - 0.12, 1.5, 0.023, 0.15, 3.4, 0.112, ink)
    },
  })
  wall(k, p[8], p[9], cam, painted, { base })
  roof(k, {
    u: [12.32, 23.54],
    v: [2.41, p[8][1]],
    along: 'u',
    eaves: cam,
    ridge: 5.1,
    ends: ['hip', 'hip'],
    hip: 2.56,
    over: 0.19,
    cover: slate,
    board: ink,
  })
  wall(k, [12.19, 2.41], [23.58, 2.41], cam, render, { base: h - 0.43 })
  return joint
}

function boardedEnd(k: Kit, p: Vec2[], joint: Vec2, grade: (u: number, v: number) => number) {
  const h = 4.26,
    top = 6.71
  const laps = (w: number, holes: Opening[], gable = false) => {
    for (let y = 0.29; y < (gable ? top : h) - 0.1; y += 0.198) {
      const cut = y < h ? 0 : (((y - h) / (top - h)) * w) / 2
      let left = cut
      for (const hole of holes) {
        if (y < hole.low || y > hole.top) continue
        const end = hole.x - hole.w / 2
        if (end > left) sheet(k, left, end, y, y + 0.023, 0.012, '#baa987')
        left = hole.x + hole.w / 2
      }
      if (w - cut > left) sheet(k, left, w - cut, y, y + 0.023, 0.012, '#baa987')
    }
    openings(k, holes)
  }
  const along = (a: Vec2, b: Vec2, holes: Opening[]) => {
    const w = Math.hypot(a[0] - b[0], a[1] - b[1])
    const half = (p[7][0] - joint[0]) / 2
    wall(
      k,
      a,
      b,
      [
        [0, h],
        [half, top],
        [w, h + ((2 * half - w) * (top - h)) / half],
      ],
      boards,
      { base, lights: holes, more: () => laps(w, holes, true) }
    )
  }
  const cross: Vec2 = [joint[0], p[5][1]]
  const entry = door(3.69, grade(26.94, 1.52) + 0.034)
  along(cross, p[6], [entry, casement(5.06, 0.68, 1.24, 2.03, 1, 1)])
  on(k, cross, p[6], () => {
    k.box(entry.x, 2.57, 0.31, 1.96, 0.114, 0.91, 'slate:#80614e', 0.55)
    k.box(entry.x, 2.31, 0.705, 1.99, 0.1, 0.098, ink)
    for (const s of [-1, 1])
      k.rod(entry.x + 0.87 * s, 2.12, 0.025, entry.x + 0.87 * s, 2.35, 0.62, 0.041, ink, 6)
  })
  const cam: [Opening, Opening] = [
    casement(1.58, 1.01, 2.57, 3.67, 2, 2),
    { x: 3.05, w: 0.81, low: 2.49, top: 4.01, panes: 'blank', head: 'none' },
  ]
  along(p[7], joint, cam)
  const side = [casement(1.37, 0.68, 1.25, 2.06, 1, 1), casement(3.08, 1.1, 2.57, 3.72, 2, 2)]
  const lift = ((p[7][0] - p[6][0]) * 2 * (top - h)) / (p[7][0] - joint[0])
  wall(
    k,
    p[6],
    p[7],
    [
      [0, h + lift],
      [Math.hypot(p[7][0] - p[6][0], p[7][1] - p[6][1]), h],
    ],
    boards,
    {
      base,
      lights: side,
      more: (w) => {
        laps(w, side)
        downpipe(k, w - 0.32, h - 0.09, 0.12)
      },
    }
  )
  wall(k, joint, cross, h, boards, { base: 2.59 })
  roof(k, {
    u: [joint[0], p[7][0]],
    v: [p[5][1], joint[1]],
    along: 'v',
    eaves: h,
    ridge: top,
    ends: ['gable', 'gable'],
    verge: 0.085,
    cover: clay,
    board: ink,
  })
}

export default {
  id: 'w179837563',
  name: 'Fort St George',
  view: [691.468, -932.713, 697.485, -940.999, 3.45],
  wall: painted.brick.tint,
  roof: clay.tint,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = planOf(site, 1)
    onPlan(k, site, 1, 0, (grade) => {
      oldRange(k, p, footing(grade, 5.82, 1.17))
      serviceWing(k, p)
      river(k, p, grade)
      const joint = bar(k, p, grade)
      boardedEnd(k, p, joint, grade)
    })
    return true
  },
} satisfies BuildingDetail
