import type { Feature, Vec2 } from '../../geo'
import { plainSash, sashWindow } from '../blocks/sashWindow'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { clump } from '../plants'
import {
  archedSash,
  block,
  coat,
  course,
  lid,
  panel,
  rim,
  roof,
  rooflight,
  sheet,
  sides,
  splay,
  stack,
  wall,
  type Light,
  type Point,
} from './defrevilleParts'
import { glazed, garageDoor, houseDoor } from './placeParts'
import { facing, homes, passage, row, yaw } from './places/plans/southGreenRoad'
import { arch } from './tenisonMasonry'

// Nos. 1–8, Newnham Croft Conservation Area Appraisal, page 37.
// The facing widths are tied to the 4.85 m front room in Pocock + Shaw's
// September 2026 particulars for No. 4, and the stacks in Sutton's 2012 view.
const gault = coat('gault:#ddcaa3:#eee3c9:0.55')
const red = coat('brick:#aa583b:#d9b08b:0.8')
const slate = coat('slate:#575866')
const stone = 'portland:#dbcbb1'
const frame = '#f3efe5'
const iron = 'enamel:#343437'
const eaves = 5.96
const ridge = 8.52
const front = 9.39
const end = 53.28
const back = 8.32
const casing = (n: number) => (n === 4 || n === 5 || n === 6 ? 'enamel:#f3ede1' : stone)

// The pale parapets are pierced. Recess each circle behind the lip,
// keeping the same course height on the two canted returns.
function roundels(k: Kit, w: number, count: number, trim: string) {
  const half = 0.106
  const offset = (w - 2 * half * count) / 2
  for (const x of [offset / 2, w - offset / 2]) k.box(x, 3.214, -0.01, offset, 2 * half, 0.1, trim)
  k.box(w / 2, 3.214, -0.065, w, 2 * half, 0.045, '#7b7062')
  for (let j = 0; j < count; j++) {
    const x = offset + (2 * j + 1) * half
    const vertex = (i: number, inside: boolean): Point => {
      const a = (i * Math.PI) / 4,
        c = Math.cos(a),
        s = Math.sin(a)
      const r = inside ? 0.077 : half / Math.max(Math.abs(c), Math.abs(s))
      return [x + c * r, 3.214 + s * r, inside ? 0.011 : 0.04]
    }
    for (let i = 0; i < 8; i++) {
      const a = vertex(i, false),
        b = vertex(i + 1, false),
        c = vertex(i + 1, true),
        d = vertex(i, true)
      k.tri(a, b, c, trim)
      k.tri(a, c, d, trim)
    }
  }
}

function bay(k: Kit, x: number, n: number) {
  const line = splay(x, facing.half, facing.front, facing.out)
  const trim = casing(n)
  sides(k, line, (w, i) => {
    const opening = w - (i === 1 ? 0.336 : 0.394)
    panel(k, 0, w, -0.46, 0.66, 0, gault, x)
    rim(k, w, 0.61, 0.71, 0.073, trim)
    for (const u of [(w - opening) / 4, w - (w - opening) / 4])
      k.box(u, 1.675, -0.061, (w - opening) / 2, 1.93, 0.144, trim)
    sashWindow(
      k,
      w / 2,
      1.675,
      -0.117,
      opening,
      1.93,
      1,
      frame,
      n === 3 || n === 5 ? 'glass:#afb3a7' : 'glass:#5f6771'
    )
    if (n === 3 || n === 5)
      for (let j = 0; j < 9; j++) {
        const h = 0.805 + j * 0.087,
          edge = (w - opening + 0.112) / 2
        sheet(k, edge, w - edge, h, h + 0.051, -0.082, 'enamel:#e6e4d8')
      }
    rim(k, w, 2.64, 3.038, 0.021, trim)
    rim(k, w, 3.038, 3.108, 0.068, trim)
    roundels(k, w, i === 1 ? 5 : 3, trim)
    rim(k, w, 3.32, 3.402, 0.067, trim)
  })
  lid(k, line, 3.397, 'metal:#696967')
  if (n === 4) {
    k.box(x, 3.465, 0.39, 0.92, 0.132, 0.26, 'plainClay:#975c42')
    for (let i = 0; i < 13; i++)
      clump(
        k,
        [x - 0.45 + i * 0.075, 3.52, 0.35 + 0.11 * Math.cos(3 * i)],
        0.137 + 0.04 * Math.sin(5 * i),
        0.164,
        i % 3 ? '#ac586d' : '#df9793',
        { seed: i, cards: 5 }
      )
  }
}

const doors = ['#462e32', '#3e494b', '#ad333b', '#5db991', '#435983', '#747675', '#5b6558', '#6a4940']
function entry(k: Kit, x: number, n: number) {
  const paint = 'enamel:' + doors[n - 1],
    trim = casing(n)
  const fan = { x, w: 0.916, sill: 2.321, head: 2.787, rise: 0.458 }
  arch(k, fan, 0.196, trim, 0.048)
  archedSash(k, fan, -0.15, frame, 1, false)
  k.box(x, 2.928, 0.048, 0.17, 0.31, 0.11, trim)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.429, 1.285, -0.115, 0.058, 2.11, 0.094, frame)
    k.box(x + s * 0.548, 2.335, 0.026, 0.209, 0.093, 0.102, trim)
  }
  k.box(x, 2.32, -0.103, 0.86, 0.08, 0.094, frame)
  k.box(x, 1.246, -0.16, 0.806, 2.065, 0.065, paint)
  for (const sign of [-1, 1])
    for (const [y, h] of [
      [0.66, 0.55],
      [1.477, 0.691],
      [2.087, 0.23],
    ]) {
      const u = x + sign * 0.177
      const low = y - h / 2,
        high = y + h / 2
      sheet(k, u - 0.144, u + 0.144, low, high, -0.115, '#433c39')
      sheet(k, u - 0.13, u + 0.13, low + 0.017, high - 0.017, -0.102, paint)
    }
  if (n === 3 || n === 4)
    k.sign(x, 2.09, -0.087, 0.069, 0.111, String(n), doors[n - 1], n === 3 ? '#c3a365' : '#3a6a55')
  k.box(x, 1.015, -0.108, 0.287, 0.065, 0.047, 'metal:#a57e43')
  k.cyl(x, 1.827, -0.086, 0.043, 0.048, 0.061, 'metal:#8e7455', 8, Math.PI / 2)
  k.box(x, -0.038, 0.08, 1.016, 0.515, 0.365, 'stone:#928577')
}

// Five thin red lines run through the wall and around the gable.
// The fanlights and house doors are set back inside real openings.
function frontage(k: Kit) {
  const lights: Light[] = []
  for (const { entry: x, bay } of homes) {
    for (const u of [x, bay]) lights.push({ x: u - front, w: 1.033, low: 3.495, top: 5.275, panes: [2, 1] })
    lights.push({ x: x - front, w: 0.916, low: 0.197, top: 2.787, panes: 'open', deep: 0.184, rise: 0.458 })
  }
  // Shared residential side passage behind the lamp. Its private
  // return stays inside the mapped building, without a public route.
  lights.push({ x: passage - front, w: 0.917, low: 0, top: 2.32, deep: 1.368, panes: 'open' })
  wall(
    k,
    [front, 0],
    [end, 0],
    eaves,
    { brick: gault, red, stone, frame },
    {
      base: -0.5,
      lights,
      more(w) {
        for (const y of [1.35, 2.267, 3.414, 4.338, 5.182]) {
          const gaps: Vec2[] = lights
            .filter((l) => l.low < y + 0.074 && l.top > y)
            .map((l) => [l.x - l.w / 2, l.x + l.w / 2])
          course(k, w, y, 0.074, red, gaps)
        }
        // Bricks set on their corners cast triangular shadows below the gutter.
        course(k, w, 5.502, 0.08, red)
        course(k, w, 5.715, 0.08, red)
        const count = Math.round(w / 0.168)
        for (let i = 0; i < count; i++) {
          const x = ((i + 0.5) * w) / count
          const tip: Point = [x, 5.648, 0.084]
          const rim: Point[] = [
            [x - 0.083, 5.648, 0.006],
            [x, 5.571, 0.013],
            [x + 0.083, 5.648, 0.006],
            [x, 5.726, 0.013],
          ]
          for (const [j, p] of rim.entries()) k.tri(p, rim[(j + 1) % 4], tip, red.tint)
        }
      },
    }
  )
  k.box(passage, 1.19, -1.38, 0.943, 2.38, 0.073, 'weatheredOak:#483b30')
  k.box(passage, 2.473, 0.01, 1.222, 0.306, 0.07, stone)
  k.box(passage, 0.009, -0.631, 0.916, 0.059, 1.47, 'aggregate:#948574')
  for (const { entry: x, number, bay: u } of homes) {
    entry(k, x, number)
    bay(k, u, number)
  }
  for (const x of [9.424, 20.46, 30.15, 32.26, 42.27]) {
    k.cyl(x, 2.738, 0.093, 0.048, 0.048, 5.914, iron, 7)
    k.rod(x, 5.607, 0.093, x, 5.834, 0.224, 0.049, iron)
    for (const y of [0.723, 2.765, 5.335]) k.box(x, y, 0.08, 0.144, 0.053, 0.117, iron)
  }
}

// Infill at the north end. The 2013 appraisal distinguishes this
// broader house from the four pairs. Openings on the return are estimates.
function infill(k: Kit) {
  const brick = coat('gault:#c2a788')
  const look = { brick, red, stone }
  wall(k, [0, 0], [front, 0], 5.79, look, {
    base: -0.43,
    lights: [
      { x: 1.87, low: 0.81, top: 2.293, w: 1.568, panes: [2, 1] },
      { x: 4.54, low: 0.041, top: 2.18, w: 1.17, panes: 'open' },
      { x: 7.29, low: 0.81, top: 2.293, w: 1.568, panes: [2, 1] },
      ...[1.87, 4.54, 7.29].map((x) => ({ x, w: 1.27, low: 3.55, top: 4.98 })),
    ],
  })
  k.at(4.54, 0, -0.08, 0, () => houseDoor(k, 0, 0.052, 'enamel:#454743'))
  wall(
    k,
    [0, back],
    [0, 0],
    [
      [0, 5.79],
      [back / 2, 8.278],
      [back, 5.79],
    ],
    look,
    { base: -0.43 }
  )
  wall(k, [front, back], [0, back], 5.79, look, {
    base: -0.47,
    lights: [{ x: 1.284, w: 1.072, low: 3.56, top: 4.99 }],
  })
  roof(k, {
    along: 'u',
    u: [0, front],
    v: [0, back],
    eaves: 5.79,
    ridge: 8.278,
    ends: ['gable', 'plain'],
    cover: slate,
    board: '#695846',
  })
  block(k, [0.03, 6.91], [back - 0.05, 11.44], [-0.47, 5.35], brick)
  roof(k, {
    along: 'u',
    u: [0.03, 6.91],
    v: [6.6, 11.44],
    eaves: 5.35,
    ridge: 6.91,
    ends: ['hip', 'hip'],
    cover: slate,
  })
}

// Rear roof levels picked out by the last returns of TL4055.
// The No. 4 side wing continues under a low roof to the garden.
function returns(k: Kit) {
  const look = { brick: gault, red, stone }
  const lights: Light[] = []
  for (const u of [18.17, 30.49, 41.91]) {
    lights.push(
      { x: end - u, low: 0.78, top: 2.351, w: 1.052 },
      { x: end - u, low: 3.55, top: 5.051, w: 1.056 }
    )
  }
  wall(k, [end, back], [front, back], eaves, look, { base: -0.56, lights })
  for (const [a, b, d] of [
    [9.46, 17.1, 12.57],
    [19.27, 28.61, 12.26],
    [32.58, 39.85, 11.07],
    [43.75, 51.05, 12.04],
  ]) {
    block(k, [a, b], [back - 0.02, d], [-0.5, 5.47], gault)
    roof(k, {
      along: 'v',
      u: [a, b],
      v: [5.46, d],
      ends: ['plain', 'hip'],
      hip: 2.48,
      eaves: 5.47,
      ridge: 7.82,
      over: 0.139,
      cover: slate,
    })
    k.at(b, 0, -d, Math.PI, () => {
      for (const x of [1.61, b - a - 1.49]) plainSash(k, x, 4.185, 0, 1.05, 1.55)
    })
  }
  for (const [a, b, d, far] of [
    [19.27, 28.61, 12.26, 15.93],
    [32.58, 35.78, 11.07, 15.6],
    [43.75, 51.05, 12.04, 16.06],
    [51.07, 53.32, back, 9.11],
  ]) {
    block(k, [a, b], [d - 0.02, far], [-0.56, 2.88], gault, coat('plain:#675956'))
    k.at(b, 0, -far, Math.PI, () =>
      glazed(k, (b - a) / 2, 0.8, Math.min(2.63, b - a - 0.67), 1.48, { lights: 2 })
    )
  }
}

export function terrace(k: Kit, site: Feature) {
  const [x, z] = row(0, 0)
  const grade = k.scope === 'district' ? k.ground(...row(31.25, 0)) - foundationLevel(site) : 0
  k.at(x, grade, z, yaw, () => {
    frontage(k)
    infill(k)
    returns(k)
    const bands = (w: number) => {
      for (const y of [1.35, 2.267, 3.414, 4.338, 5.182]) course(k, w, y, 0.074, red)
    }
    wall(
      k,
      [end, 0],
      [end, back],
      [
        [0, eaves],
        [back / 2, ridge],
        [back, eaves],
      ],
      { brick: gault, red, stone },
      { base: -0.5, more: bands }
    )
    wall(
      k,
      [front, back],
      [front, 0],
      [
        [0, eaves],
        [back / 2, ridge],
        [back, eaves],
      ],
      { brick: gault, red, stone },
      { base: 5.61 }
    )
    roof(k, {
      along: 'u',
      u: [front, end],
      v: [0, back],
      eaves,
      ridge,
      ends: ['plain', 'gable'],
      over: 0.143,
      verge: 0.057,
      cover: slate,
      board: '#514f4a',
    })
    k.rod(front, ridge, -back / 2, end, ridge, -back / 2, 0.091, 'slate:#6d6a6c', 6)
    for (const [i, u] of [9.68, 20.38, 31.48, 42.29, 52.965].entries()) {
      const pair = i !== 0 && i !== 4
      const top = i === 4 ? 9.697 : 9.536
      stack(k, {
        u: [u - 0.342, u + 0.342],
        v: [3.008, 5.234],
        foot: 7.697,
        top,
        flare: 0.106,
        pots: 0,
        brick: gault,
      })
      // Four pots in profile along the lane, doubled on shared party walls.
      for (const side of pair ? [-0.168, 0.168] : [0])
        for (let j = 0; j < 4; j++) {
          const a = u + side,
            b = -3.285 - 0.556 * j
          const lip = top + (j === 1 ? 0.559 : 0.515)
          k.rod(a, top - 0.012, b, a, lip, b, 0.107, 'plainClay:#b7583b', 8)
          k.rod(a, lip - 0.052, b, a, lip + 0.007, b, 0.124, 'plainClay:#a24631', 8)
        }
    }
    const pitch = Math.atan2(ridge - eaves, back / 2)
    for (const u of [12.21, 18.67, 23.62, 27.24, 28.61, 34.71, 38.08, 39.54]) {
      const v = u === 34.71 ? 1.62 : 1.98
      rooflight(k, u, eaves + v * Math.tan(pitch), v, 0, pitch, u === 34.71 ? 0.75 : 1.004, 1.138)
    }
  })
}

// Innisfree, 1B. The shallow profile survives in the 2022 heights.
// The consent of June 2025 is for a replacement, with no matching
// completed exterior confirmed. Keep the recorded horizontal cladding.
export function innisfree(k: Kit, site: Feature) {
  const [x, z] = row(53.31, -1.7)
  const grade = k.scope === 'district' ? k.ground(...row(57.51, -1.7)) - foundationLevel(site) : 0
  k.at(x, grade, z, yaw, () => {
    const width = 10.83,
      depth = 7.64
    const brick = coat('gault:#bc986f')
    block(k, [0, width], [0, depth], [-0.48, 5.452], brick)
    block(k, [0, 6.04], [7.61, 9.75], [-0.49, 2.838], brick, coat('plain:#554d43'))
    for (const x of [0, width]) {
      k.at(x, 0, 0, x ? Math.PI / 2 : -Math.PI / 2, () => {
        const side = x ? 1 : -1
        k.tri([x ? 0 : -depth, 5.45, 0], [x ? depth : 0, 5.45, 0], [side * 3.665, 6.328, 0], brick.tint)
      })
    }
    roof(k, {
      along: 'u',
      u: [0, width],
      v: [0, depth],
      at: 3.665,
      eaves: 5.452,
      ridge: 6.328,
      ends: ['gable', 'gable'],
      over: 0.187,
      cover: coat('plain:#5a524e'),
    })
    k.box(width / 2, 3.91, 0.04, width, 2.76, 0.098, 'weatheredOak:#7a4330')
    for (let i = 1; i < 16; i++)
      k.box(width / 2, 2.543 + i * 0.171, 0.093, width, 0.014, 0.021, 'weatheredOak:#583b2e')
    k.box(width / 2, 5.354, 0.104, width + 0.15, 0.213, 0.231, 'enamel:#ece9e2')
    k.at(0, 0, 0.11, 0, () => {
      for (const u of [1.94, 5.3, 8.7]) glazed(k, u, 3.292, 2.549, 1.621, { lights: 3 })
    })
    k.box(width / 2, 2.466, 0.106, width + 0.24, 0.222, 0.44, 'enamel:#f0ede5')
    garageDoor(k, 1.84, 0.029, 2.671, 'enamel:#efebe4')
    houseDoor(k, 4.2, 0.094, 'enamel:#e6e0d9')
    glazed(k, 7.842, 0.64, 3.835, 1.625, { lights: 4 })
  })
}
