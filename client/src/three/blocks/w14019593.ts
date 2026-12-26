import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { blackletter } from '../regional/blackletter'
import { boatDoor, footing, railing } from '../regional/boathouseParts'
import { coat, slope, wall, type Light, type Look } from '../regional/defrevilleParts'
import { dim, sheet } from '../regional/homeFinish'
import { apron, blockwork, oars, seam, stand, type Grade } from '../regional/kimberleyBoats'
import { slipRail } from '../regional/kimberleyBoatsPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The low boathouse of the Cambridgeshire Rowing Association: grey blocks, four
// steel shutters and a deep blue board with white black letters. The front follows
// photographs of 19 April 2015 (https://www.geograph.org.uk/photo/4794450) and
// 17 October 2015 (https://www.geograph.org.uk/photo/4874703), the west side one
// of 13 July 2025 (https://www.geograph.org.uk/photo/8095112). The flat roof and
// its raised parts follow the height survey of December 2019. The walls behind
// have not been photographed and are estimates.
const block = blockwork('#9b9892')
const look: Look = { brick: block, red: block, stone: '#8f8b84', frame: '#4a4f53' }
const blue = '#2a69ad',
  steel = '#87929a',
  edge = '#a9afb2',
  pale = '#dbe7ef',
  line = '#4b4845'
const top = 4.18,
  head = 3.2
const plan: Vec2[] = [
  [0.39, 2.79],
  [0, 0],
  [10.72, 0],
  [11.26, 15.16],
  [25.4, 15.42],
  [26.54, 18.48],
  [1.24, 30.17],
  [-0.95, 24.71],
  [-0.76, 22.98],
  [-1.77, 22.83],
  [-4.55, 15.15],
  [-4.61, 2.81],
]

/** Blue board above a wall with its metal edge and the shadow below. */
function board(k: Kit, l: number, r: number, low = head, high = top - 0.04) {
  k.box((l + r) / 2, (low + high) / 2, 0.08, r - l, high - low, 0.14, blue)
  for (let x = l + 2.4; x < r - 0.6; x += 2.4)
    k.box(x, (low + high) / 2, 0.152, 0.012, high - low, 0.006, dim(blue, 0.8))
  k.box((l + r) / 2, high + 0.02, 0.07, r - l + 0.05, 0.05, 0.22, edge)
  k.box((l + r) / 2, low - 0.015, 0.07, r - l, 0.035, 0.17, '#33383c')
}
/** Dark course in the blocks, left out at the doors. */
function course(k: Kit, w: number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.03) k.box((from + a) / 2, 2.55, 0.001, a - from, 0.06, 0.012, line)
    from = b
  }
}
function shutters(
  k: Kit,
  foot: number,
  grade: Grade,
  a: Vec2,
  b: Vec2,
  doors: Vec2[],
  more: (w: number) => void
) {
  const lights = doors.map(
    ([l, r]): Light => ({
      x: (l + r) / 2,
      w: r - l,
      low: footing((x, v) => grade(a[0] + x, a[1] + v), (l + r) / 2, r - l),
      top: head,
      panes: 'open',
      head: 'none',
      deep: 0.2,
    })
  )
  wall(k, a, b, top - 0.1, look, {
    base: foot,
    lights,
    more: (w) => {
      for (const { x, w: wide, low, top } of lights) {
        boatDoor(k, x, low, top - 0.18, wide, steel, { look: 'roller', z: -0.15, dark: 0.74 })
        k.box(x, top - 0.09, -0.11, wide, 0.18, 0.14, dim(steel, 0.8))
        for (const s of [-1, 1])
          k.box(x + s * (wide / 2 - 0.03), (low + top) / 2, -0.1, 0.07, top - low, 0.12, dim(steel, 1.12))
      }
      course(k, w, doors)
      more(w)
    },
  })
}
/** Round lamp with a guard. */
function lamp(k: Kit, x: number, y = 2.92) {
  k.cyl(x, y, 0.06, 0.15, 0.15, 0.1, '#5a5e60', 14, Math.PI / 2)
  k.cyl(x, y, 0.09, 0.115, 0.115, 0.1, '#e6e5dc', 14, Math.PI / 2)
}

function front(k: Kit, foot: number, grade: Grade) {
  // Main bays. The piers at both ends take their own thickness of blocks.
  shutters(
    k,
    foot,
    grade,
    [0, 0],
    [10.72, 0],
    [
      [1.36, 4.28],
      [4.34, 6.36],
      [6.42, 9.36],
    ],
    () => {
      for (const x of [4.31, 6.39]) k.box(x, (head + foot) / 2, -0.06, 0.1, head - foot, 0.14, '#6f787e')
      board(k, -0.06, 10.76)
      blackletter(k, 5.3, 3.5, 0.345, 'Cambridgeshire Rowing Association', pale, 0.16)
      lamp(k, 0.62)
      lamp(k, 10.05)
      k.box(0.62, 2.28, 0.02, 0.36, 0.26, 0.03, '#5d5148')
      sheet(k, 4.9, 5.22, 1.45, 1.66, -0.1, '#dfe2df')
    }
  )
  wall(k, [0.39, 2.79], [0, 0], top - 0.1, look, {
    base: foot,
    more: (w) => {
      course(k, w)
      board(k, 0, w + 0.06)
    },
  })
  // The west bay stands further back.
  shutters(k, foot, grade, [-4.61, 2.81], [0.39, 2.79], [[1.46, 4.18]], (w) => {
    board(k, -0.06, w, head - 0.06, top - 0.14)
    const y = 3.62
    oars(k, 2.52, y, 1.75, '#c6d7e4', { z: 0.165, turn: 0.33, blade: '#c6d7e4' })
    for (const [x, c, up] of [
      [1.98, 'R', -0.1],
      [2.52, 'C', 0.06],
      [3.06, 'A', -0.1],
    ] as const)
      blackletter(k, x, y - 0.1 + up, 0.22, c, pale, 0.175)
    lamp(k, 0.72, 2.9)
  })
}

function sides(k: Kit, foot: number, grade: Grade) {
  // West wall beside the path, with the board along its whole length.
  wall(k, plan[10], plan[11], top - 0.1, look, {
    base: foot,
    more: (w) => {
      course(k, w)
      board(k, 0, w + 0.06, head - 0.06, top - 0.14)
      // Paint over old writing.
      for (const [x, y, wide, high] of [
        [3.9, 1.55, 1.5, 0.55],
        [2.5, 1.5, 0.6, 0.5],
        [5.6, 1.7, 0.5, 0.35],
      ])
        sheet(k, x, x + wide, y, y + high, 0.004, '#c3c0b8')
      downpipe(k, w - 9.4, head - 0.1, foot + 0.3, '#7b7f80')
    },
  })
  const { u, stops, high } = slipRail
  const rail = (v: number): [number, number, number] => [u, grade(-5, v), v]
  for (const [i, b] of stops.slice(1).entries())
    railing(k, rail(stops[i]), rail(b), {
      high,
      bay: 1.5,
      bars: [0.5],
      tint: '#8d9294',
      thick: 0.05,
      ends: [!i, true],
    })
  for (const [a, b, lights] of [
    [2, 3, []],
    [3, 4, []],
    [4, 5, []],
    [
      5,
      6,
      [
        { x: 5.2, w: 2.7, top: 2.9 },
        { x: 16.2, w: 0.95, top: 2.15 },
      ],
    ],
    [6, 7, []],
    [7, 8, []],
    [8, 9, []],
    [9, 10, []],
  ] as [number, number, { x: number; w: number; top: number }[]][]) {
    const [p, q] = [plan[a], plan[b]]
    const long = Math.hypot(q[0] - p[0], q[1] - p[1])
    const at = (x: number): Vec2 => [
      p[0] + ((q[0] - p[0]) * x) / long + ((q[1] - p[1]) / long) * 0.3,
      p[1] + ((q[1] - p[1]) * x) / long - ((q[0] - p[0]) / long) * 0.3,
    ]
    const doors = lights.map(({ x, w, top }): Light => {
      const low = Math.min(grade(...at(x - w / 2)), grade(...at(x + w / 2))) + 0.01
      return { x, w, low, top: low + top, panes: 'open', head: 'none', deep: 0.12 }
    })
    wall(k, p, q, top - 0.1, look, {
      base: foot,
      lights: doors,
      more: (w) => {
        for (const { x, w: wide, low, top } of doors)
          boatDoor(k, x, low, top, wide, wide > 1 ? steel : '#3a5f8f', {
            look: wide > 1 ? 'roller' : 'boards',
            z: -0.09,
            leaves: 1,
          })
        k.box(w / 2, top - 0.1, 0.03, w + 0.06, 0.22, 0.1, '#6d7173')
      },
    })
  }
}

function roof(k: Kit) {
  const felt = coat('felt:#6d6c69')
  for (const ring of [
    [plan[1], plan[2], [10.82, 2.8], plan[0]],
    [plan[11], [10.82, 2.8], plan[3], plan[10]],
    [plan[10], plan[3], plan[4], plan[5], [16.91, 22.93], [-0.76, 22.93], plan[9]],
    [[-0.76, 22.93], [16.91, 22.93], plan[6], plan[7]],
  ] as Vec2[][])
    slope(
      k,
      ring.map(([u, v]) => [u, top - 0.1, -v]),
      felt
    )
  // Raised lights near the back, and the higher store at the corner.
  const raised = ([a, b]: Vec2, [c, d]: Vec2, high: number, finish: string) => {
    k.box((a + b) / 2, (top + high) / 2 - 0.1, -(c + d) / 2, b - a, high - top + 0.1, d - c, finish)
    k.box((a + b) / 2, high - 0.03, -(c + d) / 2, b - a + 0.16, 0.08, d - c + 0.16, '#83878a')
  }
  raised([3.6, 7.4], [16.5, 19.2], 5.05, '#97948d')
  raised([11.6, 15], [17.2, 19.6], 5.05, '#97948d')
  raised([19.4, 25.1], [15.75, 18.3], 5.1, '#a19d95')
  for (const [u, v] of [
    [2.8, 6.2],
    [7.6, 6.4],
    [-1.8, 9.2],
    [4.2, 11.4],
    [8.2, 11.6],
  ]) {
    k.box(u, top + 0.02, -v, 1.3, 0.24, 1.3, '#8d9092')
    k.box(u, top + 0.16, -v, 1.14, 0.05, 1.14, 'glass:#9fb0b6')
  }
}

const model: BuildingDetail = {
  id: 'w14019593',
  name: 'Cambridgeshire Rowing Association boathouse',
  view: [825.18, -849.85, 828.87, -858.72, 2.8],
  wall: block.tint,
  roof: 'slate:#6d6c69',
  eaves: 4.1,
  mass(k, site) {
    stand(k, site, 'association', (grade, slip) => {
      const foot = Math.min(-0.3, ...plan.map(([u, v]) => grade(u, v - 0.3))) - 0.3
      front(k, foot, grade)
      sides(k, foot, grade)
      roof(k)
      // Tarmac runs down to the water between the two concrete landings.
      for (const ring of [
        [
          [0, 0],
          [-8.4, -4.3],
          [-5.63, -6.02],
          [9.95, -14.45],
          [10.3, -6.5],
          [10.5, 0],
        ],
        [
          [0, 0],
          [0.4, 2.8],
          [-4.6, 2.8],
          [-8.4, -4.3],
        ],
      ] as Vec2[][])
        apron(k, slip, ring, 'asphalt:#a5a2a0', 0.004)
      seam(k, slip, [-8.2, -4.55], [9.9, -14.2], 0.45, 'plaster:#a8a292')
      seam(k, slip, [-6.6, -3.2], [9.9, -12.2], 0.9, 'asphalt:#b4b0ab')
    })
    return true
  },
}
export default model
