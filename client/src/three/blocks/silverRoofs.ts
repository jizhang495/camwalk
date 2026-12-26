import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along, levelPoint, pitch, type Vertex } from './laundressMasonry'
import { plainSash, sashWindow } from './sashWindow'
import type { Elevation } from './types'

const tile = 'slate:#b57f68',
  slate = 'slate:#898994',
  fired = 'brick:#ce9175',
  lead = 'metal:#7f7d7d'
const profile = [0, 2.739, 4.235, 2.739, 0]
const stations = [0, 0.137, 0.5, 0.863, 1]

// The rear wall of the main range runs behind the paired service projections.
// Each house offsets the eaves from its own foundation to the shared 10.55 m
// cornice datum. Keep the shoulder and ridge on the same party lines too.
const back: Vec2[] = [
  [-110.53, 221.22],
  [-103.867, 219.645],
  [-96.37, 217.84],
  [-89.773, 216.436],
  [-81.77, 214.35],
  [-75.17, 212.74],
  [-68.5, 211.11],
]

function fireWall(k: Kit, front: Vec2, rear: Vec2, h: number, end: boolean) {
  const span = Math.hypot(rear[0] - front[0], rear[1] - front[1])
  k.at(front[0], h, front[1], Math.atan2(front[1] - rear[1], rear[0] - front[0]), () => {
    const thick = end ? 0.33 : 0.248
    // Fill the west end down to the wall. Other walls only need a
    // projecting curb and the deep stacks which straddle the pitch break.
    for (let i = 0; i < 4; i++) {
      const x = span * stations[i],
        u = span * stations[i + 1]
      const y = profile[i] + 0.152,
        v = profile[i + 1] + 0.152
      const angle = Math.atan2(v - y, u - x)
      k.box((x + u) / 2, (y + v) / 2, 0, Math.hypot(u - x, v - y) + 0.142, 0.307, thick, fired, 0, 0, angle)
      k.box(
        (x + u) / 2,
        (y + v) / 2 + 0.155,
        0,
        Math.hypot(u - x, v - y) + 0.06,
        0.067,
        thick + 0.04,
        '#975f4c',
        0,
        0,
        angle
      )
      if (end) {
        k.tri([x, -0.03, 0], [u, -0.03, 0], [u, v, 0], fired)
        k.tri([x, -0.03, 0], [u, v, 0], [x, y, 0], fired)
      }
    }
    const stack = span * 0.507,
      length = end ? 2.485 : 1.799
    k.box(stack, 4.079, 0, length, 2.801, 0.551, 'brick:#bd795e')
    k.box(stack, 5.186, 0, length + 0.123, 0.155, 0.703, 'brick:#965b49')
    k.box(stack, 5.496, 0, length + 0.176, 0.155, 0.709, fired)
    const pots = end ? 8 : 6
    for (let i = 0; i < pots; i++)
      k.cyl(stack + ((i + 0.5) / pots - 0.5) * length, 5.76, 0, 0.089, 0.109, 0.398, '#9c563f', 8)
  })
}

export function mansard(k: Kit, face: Elevation, house: number) {
  const { w, h, x, z, yaw } = face
  const inStreet = ([a, b]: Vec2): Vec2 => [
    (a - x) * Math.cos(yaw) - (b - z) * Math.sin(yaw),
    (a - x) * Math.sin(yaw) + (b - z) * Math.cos(yaw),
  ]
  const east = inStreet(back[house - 15]),
    west = inStreet(back[house - 16])
  const line = (u: number, p: Vec2) => stations.map((t, i) => levelPoint(along([u, 0], p, t), h + profile[i]))
  const a = line(-w / 2, east),
    b = line(w / 2, west)
  for (const i of [0, 1]) {
    const r = 4 - i
    const tint = i ? slate : tile
    pitch(k, a[i], b[i], b[i + 1], a[i + 1], tint)
    pitch(k, b[r], a[r], a[r - 1], b[r - 1], tint)
  }
  k.rod(...a[2], ...b[2], 0.076, '#665d56')
  fireWall(k, [-w / 2, 0], east, h, false)
  if (house === 16) fireWall(k, [w / 2, 0], west, h, true)
}

export function dormer(k: Kit, x: number, h: number, paired: boolean, rear = false) {
  const w = paired ? 2.31 : 1.308
  k.at(x, h, -0.119, 0, () => {
    k.box(0, 1.203, -0.558, w, 1.976, 1.112, lead)
    k.box(0, 1.201, 0.008, w - 0.099, 1.787, 0.065, '#ede9dd')
    k.box(0, 0.324, 0.012, w + 0.137, 0.109, 0.223, '#c6c1b8')
    k.box(0, 2.189, -0.491, w + 0.189, 0.119, 1.35, '#e6e0d6')
    k.box(0, 2.284, -0.49, w + 0.221, 0.086, 1.375, lead)
    for (const u of paired ? [-0.521, 0.521] : [0]) {
      if (rear) plainSash(k, u, 1.219, 0.045, 0.972, 1.614)
      else sashWindow(k, u, 1.219, 0.044, 0.972, 1.614, 3)
    }
  })
}

// The cover aerial of the Mill Lane site analysis shows short cross ridges
// behind the shaped gables, meeting the slate part of the main mansard.
export function crossRoof(k: Kit, half: number, eave: number, rise: number) {
  const ridge = eave + rise
  for (const s of [-1, 1]) {
    const a = s < 0 ? -2.929 : -0.156
    const b = s < 0 ? -0.156 : -2.929
    pitch(k, [s * half, eave, a], [s * half, eave, b], [0, ridge, b], [0, ridge, a], tile)
  }
  k.box(0, ridge, -1.482, 0.131, 0.107, 2.611, '#985e4a')
}

// Three rounded crowns joined by two short pairs of steps. The shoulder
// radii and the total width change at the turret and east end.
export function shapedGable(k: Kit, x: number, h: number, width: number, tint: string) {
  const half: Vec2[] = [
    [0, 3.783],
    [0.137, 3.738],
    [0.26, 3.56],
    [0.335, 3.307],
    [0.367, 2.973],
    [0.459, 2.973],
    [0.459, 2.817],
    [0.568, 2.775],
    [0.678, 2.598],
    [0.771, 2.331],
    [0.814, 1.973],
    [0.816, 1.786],
    [0.89, 1.786],
    [0.89, 1.239],
    [1, 1.239],
    [1, 0],
  ]
  const contour = half
    .slice(1)
    .reverse()
    .concat(half.map(([u, y]) => [-u, y] as Vec2))
  k.at(x, h, 0, 0, () => {
    // The sashes sit in the wall plane. Enclose their cheeks where they
    // break through the steep clay lower pitch.
    k.box(0, 1.082, -0.574, 2.913, 2.166, 1.235, tint)
    crossRoof(k, 1.506, 2.129, 1.164)
    for (let i = 1; i < contour.length; i++) {
      const tip = ([u, v]: Vec2, d: number): Vertex => [(u * width) / 2, v, d]
      const a = tip(contour[i - 1], 0.102),
        b = tip(contour[i], 0.102)
      const c = tip(contour[i], -0.202),
        d = tip(contour[i - 1], -0.202)
      k.tri([0, 0, 0.102], a, b, tint)
      k.tri([0, 0, -0.202], c, d, tint)
      k.tri(a, d, c, '#985e4a')
      k.tri(a, c, b, '#985e4a')
      const dx = b[0] - a[0],
        dy = b[1] - a[1]
      k.box(
        a[0] + dx / 2,
        a[1] + dy / 2,
        -0.042,
        Math.hypot(dx, dy) + 0.019,
        0.074,
        0.372,
        '#9d604d',
        0,
        0,
        Math.atan2(dy, dx)
      )
    }
    for (const u of [-0.665, 0.665]) {
      k.box(u, 1.153, 0.127, 1.132, 1.682, 0.093, '#503d35')
      sashWindow(k, u, 1.158, 0.174, 1.021, 1.531, 3)
      k.box(u, 0.314, 0.196, 1.277, 0.107, 0.23, 'stone:#ae9581')
    }
    k.box(0, 0.204, 0.285, 0.256, 0.113, 0.309, 'metal:#403f41', 0.15)
  })
}
