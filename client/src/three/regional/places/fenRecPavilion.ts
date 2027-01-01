import { panel } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { pickets } from '../bramptonGarden'
import { club, block } from '../fenRecClub'
import { archBand, pierced, type Hole } from '../groveParts'
import { bench } from '../kiteFurniture'
import { kiteGlass } from '../kiteJoinery'
import type { Place } from '../placePainters'
import { along, glazed, sheet, type P3 } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import {
  east,
  farGoal,
  fence,
  floor,
  front,
  gate,
  goal,
  latch,
  line,
  posts,
  rail,
  seat,
  yard,
  yaw,
} from './plans/fenRecPavilion'

// Views from both sides of the west doors give the line of the
// fanlight, pickets and blue practice hoop in the same photograph.
// https://fenditton-pc.gov.uk/the-parish/the-pavilion/
const stock = 'stock:#d9bb7e:#b5754d:0.22'
const oak = 'weatheredOak:#785139'
const light = '#edeadd'
const iron = 'metal:#333331'
const door = '#653d2b'
const turn = Math.PI / 2
const west = 12.954
const centre = -4.554
const rise = 4.39
const slope = 0.441
const ridge = (z: number) => rise - Math.abs(z - centre) * slope

// The gallery has no horizontal ceiling. The same roof extends out
// over the posts and the room has a white lining between the trusses.
function roof(k: Kit) {
  for (const s of [-1, 1]) {
    const z = centre + s * 4.869,
      e = ridge(z)
    const edge: P3[] = [
      [-0.197, e, z],
      [13.172, e, z],
      [13.172, rise, centre],
      [-0.197, rise, centre],
    ]
    sheet(k, s > 0 ? edge : edge.reverse(), 'concreteTile:#81563e')
    sheet(
      k,
      edge
        .slice()
        .reverse()
        .map(([x, y, v]): P3 => [x, y - 0.049, v]),
      oak
    )
    const inside = s > 0 ? front - 0.164 : -8.998
    const ceiling: P3[] = [
      [6.72, ridge(inside) - 0.111, inside],
      [12.793, ridge(inside) - 0.111, inside],
      [12.793, rise - 0.111, centre],
      [6.72, rise - 0.111, centre],
    ]
    sheet(k, s > 0 ? ceiling.reverse() : ceiling, light)
    k.box(6.486, e - 0.041, z, 13.424, 0.146, 0.064, oak)
    k.box(6.486, e - 0.021, z + s * 0.083, 13.449, 0.094, 0.098, iron)
    for (const x of [-0.174, 13.148])
      k.box(x, (rise + e) / 2 - 0.015, (z + centre) / 2, 0.087, 0.139, 5.335, oak, Math.atan(s * slope))
  }
  k.box(6.47, rise, centre, 13.374, 0.102, 0.219, '#744731')
  k.box(6.481, 2.258, line, 13.159, 0.166, 0.145, oak)
  for (let i = 0; i < 24; i++) k.box(0.07 + 0.557 * i, 2.51, -0.587, 0.063, 0.122, 2.029, oak, Math.atan(slope))
}

function whiteDoors(k: Kit) {
  const head = 2.226,
    r = 0.879
  const hole: Hole = { x: 0, w: 2 * r, y: 0.014, h: head - 0.014, rise: r, deep: 0.097, lining: light }
  // Two skins leave a real arch and a reveal on both faces.
  function end(inside: boolean) {
    const material = inside ? block : stock
    const l = inside ? -4.592 : centre - front,
      rgt = inside ? front - centre : 4.592
    const h = 1.935,
      top = rise - h * slope
    pierced(k, [-h, h], [inside ? -0.026 : -0.489, top], material, [hole])
    sheet(
      k,
      [
        [-h, top, 0],
        [h, top, 0],
        [0, rise, 0],
      ],
      material
    )
    for (const [a, b] of [
      [l, -h],
      [h, rgt],
    ])
      sheet(
        k,
        [
          [a, -0.489, 0],
          [b, -0.489, 0],
          [b, rise - Math.abs(b) * slope, 0],
          [a, rise - Math.abs(a) * slope, 0],
        ],
        material
      )
    archBand(k, hole, 0.044, inside ? light : door)
  }
  end(false)
  k.at(0, 0, -0.194, Math.PI, () => end(true))
  for (const s of [-1, 1]) {
    const x = (s * r) / 2
    for (const d of [-1, 1]) k.box(x + (d * (r - 0.089)) / 2, head / 2, -0.097, 0.091, head, 0.097, light)
    for (const y of [0.091, head - 0.079]) k.box(x, y, -0.097, r, 0.134, 0.091, light)
    panel(k, x, head / 2, -0.094, r - 0.156, head - 0.192, kiteGlass)
    for (const z of [-0.174, -0.025]) {
      k.box(s * 0.059, 1.072, z, 0.041, 0.146, 0.032, 'metal:#aaa7a0')
      k.box(s * 0.112, 1.094, z, 0.131, 0.023, 0.035, 'metal:#bab7ac')
    }
  }
  k.box(0, head, -0.097, 1.77, 0.079, 0.134, door)
  for (let i = 0; i < 8; i++) {
    const at = (j: number): P3 => [
      r * Math.cos((j * Math.PI) / 8),
      head + r * Math.sin((j * Math.PI) / 8),
      -0.097,
    ]
    k.tri([0, head, -0.097], at(i), at(i + 1), kiteGlass)
  }
  k.box(0, 0.008, -0.074, 1.769, 0.073, 0.281, 'stone:#baaf98')
  k.box(0, 3.073, -0.267, 2.003, 0.241, 0.141, '#bcb4a7')
  k.box(-1.017, 2.456, -0.263, 0.018, 1.212, 0.023, '#bdb7ae')
}

function doors(k: Kit) {
  const doorX = 9.526
  const holes: Hole[] = [
    { x: 7.641, w: 0.946, y: 0.066, h: 2.1 },
    { x: doorX, w: 1.472, y: 0.011, h: 2.155 },
    { x: 11.667, w: 0.946, y: 0.066, h: 2.1 },
  ]
  pierced(k, [0, west], [-0.416, ridge(front)], stock, holes)
  k.at(0, 0, -0.192, Math.PI, () =>
    pierced(
      k,
      [-west, -6.73],
      [-0.056, ridge(front)],
      block,
      holes.map((v) => ({ ...v, x: -v.x, deep: 0.092 }))
    )
  )
  for (const { x, w } of holes) {
    if (x !== doorX) {
      panel(k, x, 1.092, -0.089, w - 0.085, 1.939, kiteGlass)
      for (const s of [-1, 1]) k.box(x + (s * (w - 0.105)) / 2, 1.119, -0.094, 0.107, 2.1, 0.124, door)
      for (const y of [0.152, 0.679, 2.092]) k.box(x, y, -0.094, w, y === 0.679 ? 0.061 : 0.154, 0.128, door)
      k.box(x, 0.081, -0.013, w + 0.082, 0.071, 0.218, 'brick:#86563e')
      continue
    }
    for (const s of [-1, 1]) {
      const u = x + (s * w) / 4
      for (const side of [-1, 1]) k.box(u + side * (w / 4 - 0.052), 1.087, -0.092, 0.103, 2.15, 0.08, door)
      for (const y of [0.092, 0.712, 2.088]) k.box(u, y, -0.092, 0.594, 0.148, 0.073, door)
      k.box(u, 0.404, -0.097, 0.602, 0.52, 0.034, 'weatheredOak:#79402a')
      panel(k, u, 1.39, -0.092, 0.567, 1.273, kiteGlass)
      for (let i = 0; i < 6; i++) panel(k, u + (i - 2.5) * 0.079, 1.395, -0.082, 0.005, 1.248, '#5e5a51')
      for (let i = 0; i < 13; i++) panel(k, u, 0.861 + i * 0.091, -0.08, 0.562, 0.004, '#696258')
    }
    k.box(x, 0.652, -0.156, w - 0.056, 0.061, 0.058, '#2e2923')
    for (const z of [-0.154, -0.025]) k.box(x + 0.067, 1.027, z, 0.149, 0.033, 0.049, 'metal:#a5a098')
  }
  // The changing wing is opaque. A narrow high window separates
  // the first door from the main room.
  for (const x of [1.504, 4.584]) {
    k.box(x, 1.113, 0.021, 0.961, 2.195, 0.055, door)
    k.box(x, 1.433, 0.053, 0.431, 0.546, 0.032, 'glass:#484339')
    k.box(x - 0.342, 0.973, 0.072, 0.138, 0.043, 0.08, 'metal:#948e7b')
  }
  glazed(k, 5.987, 1.261, 0.978, 0.812, { frame: oak, lights: 2 })
  k.box(2.713, 1.814, 0.031, 0.363, 0.431, 0.056, '#5e5f64')
  k.box(2.713, 1.814, 0.062, 0.29, 0.349, 0.013, '#beb9a6')
}

function gallery(k: Kit) {
  const board = 'weatheredOak:#765335'
  for (const x of posts) {
    const foot = k.ground(x, line) - floor
    k.box(x, (2.21 + foot) / 2, line, 0.115, 2.228 - foot, 0.112, board)
    k.box(x, foot + 0.079, line, 0.135, 0.174, 0.132, 'metal:#554d47')
  }
  const z = line,
    mid = (rail[0] + rail[1]) / 2
  k.box(mid, 0.93, z, rail[1] - rail[0], 0.111, 0.053, door)
  k.box(rail[1], 0.93, (front + z) / 2, 0.069, 0.111, z - front, door)
  k.box(rail[0], 0.431, z, 0.096, 1.132, 0.102, door)
  k.box(rail[1], 0.408, front + 0.126, 0.079, 1.152, 0.084, door)
  k.box(rail[1], 0.408, z, 0.083, 1.153, 0.086, door)
  k.box(12.955, 1.006, line + 0.062, 0.074, 2.668, 0.074, iron)
  k.rod(12.955, 2.281, line + 0.062, 12.955, 2.176, 0.389, 0.049, iron, 7)
}

function building(k: Kit) {
  roof(k)
  k.at(0, 0, front, 0, () => doors(k))
  k.at(west, 0, centre, turn, () => whiteDoors(k))
  k.at(0, 0, centre, -turn, () => {
    sheet(
      k,
      [
        [-4.592, -0.413, 0],
        [front - centre, -0.413, 0],
        [front - centre, ridge(front), 0],
        [0, rise, 0],
        [-4.592, ridge(-9.146), 0],
      ],
      stock
    )
    for (const x of [-2.197, 0.841]) glazed(k, x, 1.468, 1.428, 0.559, { lights: 3, frame: door })
  })
  k.at(west / 2, 0, -9.146, Math.PI, () => {
    k.box(0, 0.986, -0.087, west, 2.766, 0.174, stock)
    for (const x of [1.771, 4.577]) glazed(k, x, 1.471, 1.452, 0.549, { frame: door, lights: 3 })
    for (const x of [-5.824, 5.917]) k.box(x, 0.94, 0.071, 0.081, 2.656, 0.082, iron)
  })
  gallery(k)
  club(k)
}

// From the gallery only the blank reverse of the board is seen.
// The court side has the target, hoop and two diagonal braces.
function hoop(k: Kit) {
  const blue = 'metal:#35628a',
    rim = 'metal:#bd5939'
  k.cyl(0, 1.747, 0, 0.073, 0.074, 3.593, blue, 9)
  k.box(0, 3.463, 0.384, 1.427, 0.925, 0.067, '#eae9dc')
  for (const s of [-1, 1]) {
    k.box(s * 0.288, 3.275, 0.431, 0.044, 0.466, 0.023, iron)
    k.box(0, 3.275 + s * 0.215, 0.431, 0.612, 0.043, 0.023, iron)
    k.box(s * 0.694, 3.463, 0.382, 0.047, 0.922, 0.091, iron)
    k.box(0, 3.463 + s * 0.443, 0.382, 1.427, 0.045, 0.091, iron)
    k.rod(0, 2.94, 0, s * 0.49, 3.553, 0.325, 0.021, blue, 5)
  }
  k.rod(0, 3.541, 0, 0, 3.541, 0.387, 0.066, blue, 7)
  k.box(0, 3.03, 0.518, 0.113, 0.048, 0.177, rim)
  const node = (i: number) => [0.227 * Math.sin((i * Math.PI) / 6), 0.815 + 0.227 * Math.cos((i * Math.PI) / 6)]
  for (let i = 0; i < 12; i++) {
    const [x, z] = node(i),
      [X, Z] = node(i + 1)
    k.rod(x, 3.05, z, X, 3.05, Z, 0.012, rim, 5)
  }
}

function fiveBar(k: Kit) {
  // The parish describes the gate on the approach from Church Street.
  // Fold its five rails back beside the stone path, clear of fire access.
  const wood = 'weatheredOak:#907657'
  along(k, gate, 5, (w) => {
    k.box(-w / 2, 0.58, 0, 0.171, 1.427, 0.165, wood)
    for (const x of [-w / 2 + 0.154, 0.274, w / 2 - 0.06]) k.box(x, 0.611, 0.013, 0.105, 1.145, 0.089, wood)
    for (let i = 0; i < 5; i++) k.box(0.048, 0.166 + i * 0.23, 0.013, w - 0.18, 0.092, 0.044, wood)
    k.box(0.043, 0.626, -0.041, w - 0.112, 0.083, 0.056, wood, 0, 0, 0.208)
    for (const y of [0.264, 0.991]) k.box(-w / 2 + 0.188, y, 0.052, 0.471, 0.087, 0.052, 'metal:#675c50')
  })
  stand(k, latch, yaw, () => k.box(0, 0.576, 0, 0.166, 1.453, 0.166, wood))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* pickets(k, fence)
    fiveBar(k)
    bench(k, seat, yaw)
    yield
    stand(k, goal, yaw + turn - 0.073, () => hoop(k))
    stand(k, farGoal, yaw - turn - 0.073, () => hoop(k))
  },
  homes: {
    w94342171: (k) => rigid(k, floor, () => k.at(east[0], 0, east[1], yaw, () => building(k))),
  },
} satisfies Place
