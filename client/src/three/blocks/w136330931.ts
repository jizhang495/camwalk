import type { Vec2 } from '../../geo'
import { streetThreshold } from '../coreFrontage'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { along, type Vertex } from './laundressMasonry'
import { crossRoof, dormer } from './silverRoofs'
import { highSash, streetWall } from './silverShops'
import type { BuildingDetail, Elevation } from './types'

const id = 'w136330931',
  red = 'brick:#c8896c',
  dark = 'brick:#b1755d'
const iron = 'metal:#3f403f',
  stock = 'stock:#c4ac8e'
const eaves = 7.498,
  r = 1.317,
  rise = 1.21,
  spring = 2.267

function elevation(a: Vec2, b: Vec2): Elevation {
  const [x, z] = along(a, b, 0.5)
  return {
    a,
    b,
    x,
    z,
    h: eaves,
    w: Math.hypot(a[0] - b[0], a[1] - b[1]),
    yaw: Math.atan2(a[1] - b[1], b[0] - a[0]),
  }
}

// The mapped footway crosses a solid building. Keep both gates visibly
// closed until there is a corresponding opening in the walking surface.
function entrance(k: Kit, face: Elevation, x: number, grade: number, street: boolean) {
  const ring = street ? 0.303 : 0.237
  const tint = street ? red : stock
  const z = street ? 0.063 : 0.005
  const lintel = grade + spring + rise + 0.122
  k.box(0, (eaves + lintel) / 2, z - 0.114, face.w, eaves - lintel, 0.228, tint)
  for (const s of [-1, 1]) {
    const w = face.w / 2 - r - s * x
    k.box(x + s * (r + w / 2), lintel / 2 - 0.365, z - 0.114, w, lintel + 0.73, 0.228, tint)
  }
  k.at(x, grade, 0, 0, () => {
    const curve = (i: number, t: number, z: number): Vertex => {
      const theta = (i * Math.PI) / 17
      return [Math.cos(theta) * (r + t), spring + Math.sin(theta) * (rise + t), z]
    }
    for (let i = 0; i < 17; i++) {
      const a = curve(i, 0, z),
        b = curve(i + 1, 0, z)
      const c = curve(i, 0, 0.224),
        d = curve(i + 1, 0, 0.224)
      const e = curve(i, ring, 0.224),
        f = curve(i + 1, ring, 0.224)
      const stone = street ? (i % 2 ? '#b27255' : '#a96851') : '#ac9680'
      const y = lintel - grade
      k.tri(a, [a[0], y, z], [b[0], y, z], tint)
      k.tri(a, [b[0], y, z], b, tint)
      k.tri(a, c, d, '#643e31')
      k.tri(a, d, b, '#643e31')
      k.tri(c, e, f, stone)
      k.tri(c, f, d, stone)
      k.rod(...e, ...f, 0.034, street ? '#83533c' : '#998976', 5)
    }
    for (const s of [-1, 1]) {
      const u = s * (r + ring / 2)
      k.box(u, spring / 2, 0.103, ring, spring + 0.131, 0.196, tint)
      k.box(u, 0.23, 0.129, ring + 0.093, 0.599, 0.212, street ? dark : 'stone:#948677')
      if (street)
        for (let i = 0; i < 7; i++)
          k.box(u, 0.666 + i * 0.237, 0.177, ring + 0.032, 0.205, 0.111, i % 2 ? dark : red)
      k.box(u, spring, 0.14, ring + 0.111, 0.159, 0.214, tint)
      k.box((s * r) / 2, 0.423, 0.12, r - 0.075, 0.827, 0.059, '#333539')
      for (let i = 0; i <= 8; i++) {
        const t = (r * (i + 0.154)) / 9
        const h = spring + Math.sqrt(1 - (t / r) ** 2) * rise
        k.box(s * t, h / 2, 0.153, i === 0 ? 0.056 : 0.027, h, 0.042, iron)
      }
    }
    for (const y of [0.835, 1.892, 2.221]) k.box(0, y, 0.166, 2 * r, 0.045, 0.057, iron)
    k.box(0, 1.211, 0.181, 0.174, 0.226, 0.043, 'metal:#6e5940')
    k.box(0, -0.017, 0.119, r * 2, 0.115, 0.237, '#977357')
  })
}

// Continue the arch between the mapped mouths. The old wood-block pavement
// drops into the yard. Its staggered joints need only a top surface.
function tunnel(k: Kit, start: Vec2, end: Vec2, front: number, back: number) {
  const axis = elevation(start, end),
    run = axis.w,
    dy = back - front
  k.at(start[0], front, start[1], axis.yaw, () => {
    const slope = Math.atan2(dy, run),
      length = Math.hypot(run, dy)
    for (const s of [-1, 1]) {
      k.box(
        run / 2,
        dy / 2 + spring / 2 - 0.064,
        s * (r + 0.091),
        length + 0.172,
        spring + 0.21,
        0.193,
        'stock:#a09078',
        0,
        0,
        slope
      )
      k.box(run / 2, dy / 2 + 0.341, s * r, length, 0.657, 0.069, 'brick:#825641', 0, 0, slope)
    }
    const point = (i: number, t: number): Vertex => [
      (run + 0.12) * t - 0.06,
      dy * t + spring + rise * Math.sin((i * Math.PI) / 17),
      r * Math.cos((i * Math.PI) / 17),
    ]
    for (let i = 0; i < 17; i++) {
      const a = point(i, 0),
        b = point(i + 1, 0),
        c = point(i + 1, 1),
        d = point(i, 1)
      const u = i * 0.237,
        v = u + 0.237
      k.tri(a, b, c, 'stock:#887968', [
        [0, u],
        [0, v],
        [run, v],
      ])
      k.tri(a, c, d, 'stock:#887968', [
        [0, u],
        [run, v],
        [run, u],
      ])
    }
    k.box(run / 2, dy / 2 - 0.038, 0, length, 0.089, 2 * r, '#584234', 0, 0, slope)
    const block = (x: number, z: number): Vertex => [x, (dy * x) / run + 0.018, z]
    const wood = ['#946e52', '#89664b', '#93765b', '#a37f61']
    for (let i = 0; i < 8; i++) {
      const z = -r + (i * r) / 4
      for (let j = 0; j < 24 + (i % 2); j++) {
        const x = ((j - (i % 2) * 0.5) * run) / 24
        const p = Math.max(0, x) + 0.006,
          q = Math.min(run, x + run / 24) - 0.006
        const a = block(p, z),
          b = block(p, z + r / 4 - 0.011),
          c = block(q, z + r / 4 - 0.011),
          d = block(q, z)
        const tint = wood[(i * 3 + j * j + j * 2) % 4]
        k.tri(a, b, c, tint)
        k.tri(a, c, d, tint)
      }
    }
  })
}

function pediment(k: Kit, x: number, h: number) {
  k.at(x, h, 0, 0, () => {
    const w = 3.329
    k.box(0, -0.361, 0.062, w, 5.842, 0.102, dark)
    k.box(0, 1.266, -0.627, w, 2.597, 1.44, dark)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.1), -0.362, 0.109, 0.236, 5.87, 0.153, red)
    k.box(0, -3.21, 0.137, w + 0.123, 0.173, 0.212, '#8c5240')
    k.box(0, 0.097, 0.184, w + 0.172, 0.127, 0.282, '#975542')
    const rise = 1.114
    k.tri([-w / 2, 2.554, 0.113], [w / 2, 2.554, 0.113], [0, 2.554 + rise, 0.113], dark)
    k.tri([w / 2, 2.554, -0.251], [-w / 2, 2.554, -0.251], [0, 2.554 + rise, -0.251], dark)
    crossRoof(k, 1.68, 2.541, 0.998)
    for (const s of [-1, 1]) {
      k.box(
        (s * w) / 4,
        2.554 + rise / 2,
        -0.07,
        Math.hypot(w / 2, rise) + 0.178,
        0.132,
        0.566,
        '#904d38',
        0,
        0,
        -s * Math.atan2(rise, w / 2)
      )
    }
    k.box(0, 2.514, 0.138, w + 0.126, 0.141, 0.181, red)
    highSash(k, 0, -1.951, 1.105, 1.985, 0.129)
    highSash(k, 0, 1.366, 1.071, 1.698, 0.134)
  })
}

export default {
  id,
  name: '20 Silver Street',
  view: [-82.337, 197.735, -80.316, 206.423, 4.882],
  eaves,
  mass(k, b) {
    const [east, mouth, west, left, exit, , right] = b.points
    const front = elevation(east, west),
      rear = elevation(left, right)
    const offset = ({ x, z, yaw }: Elevation, [a, c]: Vec2) => (a - x) * Math.cos(yaw) - (c - z) * Math.sin(yaw)
    const u = offset(front, mouth),
      v = offset(rear, exit)
    const grade = streetThreshold(k, id, front, u),
      yard = streetThreshold(k, id, rear, v)
    const h = eaves
    for (const side of [elevation(west, left), elevation(right, east)]) {
      const base = k.scope === 'building' ? 0 : wallFooting(side.a, side.b, foundationLevel(b), 0)
      k.at(side.x, 0, side.z, side.yaw, () =>
        k.box(0, (base + h) / 2, -0.096, side.w + 0.043, h - base, 0.192, stock)
      )
    }
    k.at(front.x, 0, front.z, front.yaw, () => {
      streetWall(k, front, 20, red, [-1.903])
      highSash(k, -1.903, 2.216, 1.229, 1.936)
      dormer(k, -1.903, h, false)
      entrance(k, front, u, grade, true)
      pediment(k, u, h)
    })
    k.at(rear.x, 0, rear.z, rear.yaw, () => {
      entrance(k, rear, v, yard, false)
      for (const x of [v, 1.511]) highSash(k, x, h - 2.13, 1.113, 1.844, 0.02)
      highSash(k, 1.511, 1.64, 1.16, 1.812, 0.019)
      dormer(k, 1.478, h, false, true)
      k.box(0, h - 0.075, 0.063, rear.w, 0.17, 0.199, iron)
      k.box(2.976, h / 2 - 0.178, 0.088, 0.094, h + 0.354, 0.111, iron)
    })
    tunnel(k, mouth, exit, grade, yard)
    return true
  },
} satisfies BuildingDetail
