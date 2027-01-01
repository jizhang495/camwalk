import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { stack } from './avocetVillas'
import { coat, type Coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { hoodedEntry } from './ospreyHouses'
import { pitched } from './placeParts'
import type { Link, Plot } from './ploughmanGardens'
import { ploughRoof } from './ploughmanRoofs'
import { light, metal, store, wall } from './railwayLights'
import { pipe, opening } from './renardLights'

const red = coat('brick:#b97a58:#d0b393:0.47')
const rose = coat('brick:#ab6e54:#cfb096:0.481')
const sand = coat('brick:#c28959:#d5b592:0.52')
const buff = coat('gault:#d0ab79:#dbc59e:0.52')
const pale = 'castConcrete:#e0c495'

export function ploughWall(
  k: Kit,
  w: number,
  h: number,
  brick: Coat,
  holes: Hole[],
  seed: number,
  peak?: number
) {
  if (!peak) return wall(k, w, h, brick, holes, seed)
  paintWall(k, {
    w,
    base: -0.451,
    tops: [
      [0, h],
      [w / 2, peak],
      [w, h],
    ],
    holes,
    paint: () => brick,
    sills: 'plain',
  })
  for (const [i, o] of holes.entries()) if (o.kind === 'window') light(k, o, seed + i * 3)
  for (const u of [0, w]) k.rod(u, h, 0.011, w / 2, peak, 0.011, 0.063, 'metal:#716966', 6)
}

// In front of the gables, two storeys of tall lights have a short
// stone panel between them. At No. 32 only the sills are picked out.
function upper(k: Kit, x: number, w: number, pair: boolean) {
  const lights: Hole[] = []
  for (let j = 0; j < (pair ? 1 : 2); j++) {
    const base = pair ? 2.781 : 2.834 + 2.681 * j
    const top = pair ? 4.958 : base + 2.211
    lights.push(opening(x, w, base + 0.049, top))
    k.box(x, base, -0.046, w + 0.068, 0.112, 0.226, pale)
    if (!pair) k.box(x, top + 0.149, -0.067, w + 0.028, 0.291, 0.17, pale)
  }
  return lights
}

export function ploughFront(
  k: Kit,
  w: number,
  brick: Coat,
  n: number,
  right: boolean,
  high: number,
  paired: boolean,
  peak?: number
) {
  const scale = (u: number) => w * (right ? u : 1 - u)
  const window = scale(paired ? 0.326 : 0.321)
  const entrance = scale(paired ? 0.737 : 0.642)
  const wide = paired ? 1.151 : 0.903
  const upperDoor = scale(paired ? 0.79 : 0.675)
  const upperGlass = paired ? 0.581 : 0.907
  const door = opening(entrance, paired ? 1.177 : 1.247, 0.093, 2.274, 'door')
  const study = opening(window, wide, 0.861, 2.274)
  const holes = [...upper(k, window, wide, paired), ...upper(k, upperDoor, upperGlass, paired), door, study]
  ploughWall(k, w, high, brick, holes, n, peak)
  k.box(window, 0.804, -0.059, wide + 0.064, 0.112, 0.204, pale)
  const side = right ? -1 : 1
  const centre = (window + entrance) / 2 + (side * (door.w - wide)) / 4
  const gap = Math.abs(window - entrance) - (door.w + wide) / 2
  if (gap > 0.125) stack(k, centre, gap)
  hoodedEntry(k, door, n, side, w * (paired ? 0.795 : 0.642), (window + entrance) / 2, centre)
  if (paired || !peak) pipe(k, right ? w - 0.192 : 0.192, high)
}

export function ploughBack(
  k: Kit,
  w: number,
  brick: Coat,
  n: number,
  right: boolean,
  high: number,
  pair: boolean,
  peak?: number
) {
  const x = (u: number) => w * (right ? 1 - u : u)
  const garden = opening(x(0.289), 1.104, 0.103, 2.256, 'door')
  const holes = [garden, opening(x(0.696), 1.483, 0.936, 2.253)]
  for (let j = 0; j < (pair ? 1 : 2); j++) {
    const y = 2.754 * (j + 1)
    holes.push(opening(x(0.269), 0.886, y + 0.949, y + 2.182), opening(x(0.708), 1.281, y + 0.871, y + 2.177))
  }
  ploughWall(k, w, high, brick, holes, n + 3, peak)
  panel(k, garden.x, 1.169, -garden.deep, 1.104, 2.163, metal)
  panel(k, garden.x, 1.443, 0.022 - garden.deep, 0.881, 1.394, 'glass:#677271', 0.913, 0.681)
  k.box(garden.x + 0.409, 1.063, 0.053 - garden.deep, 0.136, 0.044, 0.062, 'metal:#bcbeb1')
  if (!peak) pipe(k, x(0.071), high)
}

function flank(k: Kit, w: number, brick: Coat, n: number, high: number, left: boolean, peak?: number) {
  const end = n === 1 || n === 24 || n === 26 || n === 29 || n === 36
  const x = left ? w - 1.783 : 1.783
  const vents = end ? [1, 2].map((j) => opening(x, 0.637, 2.717 * j + 1.111, 2.717 * j + 2.097)) : []
  ploughWall(k, w, high, brick, vents, n, peak)
  if (!peak) pipe(k, left ? w - 0.232 : 0.232, high)
  // The small bank of meter doors is on the short return before
  // the garage. Keep their depth within the parked-car clearance.
  for (const i of [-1, 0, 1]) {
    const u = (left ? w - 1.154 : 1.154) + i * 0.488
    k.box(u, 0.961, 0.052, 0.458, 0.583, 0.137, metal)
    panel(k, u, 0.953, 0.123, 0.391, 0.517, 'metal:#414445')
    panel(k, u + 0.122, 1.114, 0.132, 0.043, 0.069, '#898780')
  }
}

export function ploughHouse(k: Kit, f: Feature, [, n, face, shape, right, detached]: Plot) {
  const points = [...f.points.slice(face), ...f.points.slice(0, face)]
  const pair = shape === 'semi',
    tall = shape === 'gable'
  const high = pair ? 5.482 : tall ? 7.927 : 8.095
  const ridge = tall ? 10.142 : 7.812
  const brick = pair ? sand : tall ? (n % 4 === 1 ? red : rose) : buff
  if (shape === 'flat') flatRoof(k, points, high - 0.029, 'metal:#837d71')
  else ploughRoof(k, points, high, ridge, tall, pair ? 2 : face === 2 && n >= 21 ? 4 : 0)
  for (const [j, a] of points.entries()) {
    edge(k, a, points[(j + 1) % 4], (w) => {
      if (j === 0) ploughFront(k, w, brick, n, right, high, pair, tall ? ridge : undefined)
      else if (j === 2) ploughBack(k, w, brick, n, right, high, pair, tall ? ridge : undefined)
      else if (detached || j === (right ? 1 : 3)) flank(k, w, brick, n, high, j === 3, pair ? ridge : undefined)
    })
  }
}

export function utilityBuilding(k: Kit, { points: p }: Feature) {
  const eaves = 3.185,
    ridge = 4.072
  ploughRoof(k, p, eaves, ridge, false, 0)
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % 4], (w) => {
      const vents = j === 2 ? [opening(w / 2, 2.724, 0.132, 2.628, 'door')] : []
      ploughWall(k, w, eaves, red, vents, 3, j % 2 ? ridge : undefined)
      for (const o of vents) {
        store(k, o)
        for (const x of [-0.673, 0.673]) {
          const u = o.x + x
          for (const y of [0.633, 2.119]) {
            panel(k, u, y, -0.071, 0.842, 0.45, 'metal:#222727')
            for (let i = -3; i <= 3; i++)
              k.box(u, y + i * 0.058, -0.056, 0.839, 0.031, 0.042, 'metal:#48504e', -0.226)
          }
        }
      }
    })
}

// The recessed garages are drawn with the house they adjoin. Their
// rails, doors and upper lights sit inside the same ring as the guard.
export function lowerBay(k: Kit, { ring, n, roof }: Link) {
  const flat = roof === 'flat'
  const high = flat ? 5.511 : 5.117
  const brick = flat ? buff : n % 4 === 1 ? red : rose
  const [a, b, c, d] = ring
  if (flat) flatRoof(k, ring, high - 0.027, 'metal:#7c776d')
  else if (roof === 'hip') {
    const length = Math.hypot(a[0] - d[0], a[1] - d[1])
    edge(k, a, b, (w) =>
      k.at(w / 2, 0, -length / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: length / 2,
          hips: [1.451, 0],
          eaves: high,
          ridge: 6.57,
          over: 0.118,
          verge: 0.046,
          trim: metal,
          wall: brick.tint,
          finish: 'slate:#777274',
        })
      )
    )
    edge(k, d, a, (w) => wall(k, w, high, brick, [], n))
  } else ploughRoof(k, ring, high, 6.733, false, 0)

  edge(k, a, b, (w) => {
    const count = w > 6 ? 2 : 1,
      bay = w / count
    const windows: Hole[] = [],
      doors: Hole[] = []
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * bay
      doors.push(opening(x, Math.min(2.587, bay - 0.593), 0.086, 2.257, 'door'))
      for (const dir of [-1, 1]) {
        const centre = x + dir * bay * 0.251
        const wide = dir === -1 ? 0.865 : 0.647
        windows.push(opening(centre, wide, 2.762, 4.898))
        k.box(centre, 2.718, -0.057, wide + 0.061, 0.098, 0.223, pale)
      }
      k.box(x, 2.367, -0.063, bay - 0.401, 0.185, 0.171, metal)
    }
    wall(k, w, high, brick, [...windows, ...doors], n + 1)
    for (const door of doors) store(k, door, true)
    pipe(k, w - 0.132, high)
  })
  edge(k, c, d, (w) => {
    const bays = w > 6 ? 2 : 1
    const doors: Hole[] = [],
      windows: Hole[] = []
    for (let j = 0; j < bays; j++) {
      const x = ((j + 0.5) * w) / bays
      doors.push(opening(x - 0.552, 1.043, 0.117, 2.269, 'door'))
      windows.push(opening(x + 0.491, 1.053, 3.432, 4.868))
    }
    wall(k, w, high, brick, [...doors, ...windows], n + 4)
    for (const door of doors) store(k, door)
  })
}
