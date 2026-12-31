import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitched, sheet } from '../regional/placeParts'
import { deck, flush, fronted, lattice, wall } from '../regional/regentShopParts'
import { opening, panel, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 20 Arbury Road. The broad end of the nave faces the road. The four
// returns on either side of the cross distinguish it from a flat gable.
// https://camhct.uk/churches/cambridge-arbury-road-baptist-church/
// https://arburyroadbaptist.org/hire-our-building/
const brick = 'stock:#cbbdaa',
  cream = 'render:#e2d9bf',
  brown = '#674332',
  frame = 'metal:#453631',
  stone = 'stone:#c4bba8',
  iron = 'metal:#45413b',
  roof = 'slate:#756c62'
const peak = 12.324,
  ridgeX = 6.672,
  shelf = 5.947,
  rear = 8.927
const quarter = Math.PI / 2

function slit(k: Kit, o: Opening) {
  lattice(k, o, 1, 1, frame, 'plateGlass:#737d81')
  for (let i = 0; i <= 5; i++)
    k.box(o.x, o.sill + ((o.head - o.sill) * i) / 5, 0.024, o.w + 0.134, 0.115, 0.231, stone)
}

function folded(k: Kit, foot: number) {
  const top = (x: number) => peak - ((peak - shelf) * Math.abs(x - ridgeX)) / ridgeX
  const xs = [0, 1.451, 2.976, 4.497, 6.395, 6.947, 8.91, 10.496, 11.983, 13.257],
    zs = [0, 1.012, 2.051, 3.081, 4.502, 3.388, 2.487, 1.603, 0.787]
  for (const [i, z] of zs.entries()) {
    const a = xs[i],
      b = xs[i + 1],
      u = top(a),
      v = top(b),
      low = Math.min(u, v)
    if (i !== 4) {
      wall(k, [a, z], [b, z], [foot, low], brick)
      sheet(k, [[a, low, z], [b, low, z], u < v ? [b, v, z] : [a, u, z]], brick)
    }
    if (i === zs.length - 1) continue
    const end = zs[i + 1],
      light = i < 3 ? opening((end - z) / 2, 0.338, 0.571, 6.274 + i * 0.834, 0.118) : null
    wall(k, [b, z], [b, end], [foot, v], brick, {
      holes: light ? [light] : [],
      trim() {
        if (light) slit(k, light)
      },
    })
  }
  // The cross stands on the higher, back corner of the wedge-shaped fin.
  k.box(ridgeX, (peak + foot) / 2, 3.818, 0.552, peak - foot, 1.482, brick)
  for (const u of [6.396, 6.948])
    sheet(
      k,
      [
        [u, peak, 4.553],
        [u, peak, 2.728],
        [u, 13.388, 2.728],
      ],
      brick
    )
  sheet(
    k,
    [
      [6.396, peak, 4.553],
      [6.948, peak, 4.553],
      [6.948, 13.388, 2.728],
      [6.396, 13.388, 2.728],
    ],
    'metal:#857862'
  )
  k.box(ridgeX, 12.829, 2.741, 0.551, 1.127, 0.103, brick)
  k.box(ridgeX, 14.742, 2.851, 0.153, 2.963, 0.147, iron)
  k.box(ridgeX, 15.712, 2.851, 1.293, 0.163, 0.147, iron)
}

function naveRoof(k: Kit, r: Vec2[]) {
  const front: Point = [ridgeX, peak, 4.559],
    end: Point = [6.882, rear, -16.359]
  for (const side of [-1, 1]) {
    const [x, z] = side < 0 ? r[8] : r[1],
      [u, v] = side < 0 ? r[7] : r[2]
    const corner: Point = [x + side * 0.167, shelf, z + 0.169]
    // The ridge falls towards the hall and the side walls converge.
    // Subdivide both roof planes to follow this changing pitch.
    let edge = corner,
      centre = front
    for (let j = 1; j <= 12; j++) {
      const t = j / 12
      const next: Point = [
        corner[0] + (u + side * 0.193 - corner[0]) * t,
        shelf - 0.327 * t,
        corner[2] + (v - 0.162 - corner[2]) * t,
      ]
      const via: Point = [
        ridgeX + (end[0] - ridgeX) * t,
        peak + (rear - peak) * t,
        front[2] + (end[2] - front[2]) * t,
      ]
      sheet(k, [edge, next, via, centre], roof)
      k.rod(...edge, ...next, 0.081, iron, 6)
      if (j % 3 === 0) k.rod(next[0], next[1] - 0.097, next[2], via[0], via[1] - 0.093, via[2], 0.102, brown, 5)
      edge = next
      centre = via
    }
    k.rod(...corner, ...front, 0.133, 'metal:#928e86', 5)
    sheet(
      k,
      [
        [x, shelf, z],
        [u, shelf - 0.327, v],
        [x, shelf - 0.327, z],
      ],
      brick
    )
    sheet(k, [[u, shelf - 0.327, v], [6.882, shelf - 0.327, -16.359], end], brick)
  }
  k.rod(...front, ...end, 0.117, iron, 6)
}

function flank(k: Kit, a: Vec2, b: Vec2, base: number, west: boolean) {
  const span = Math.hypot(a[0] - b[0], a[1] - b[1])
  const high = Array.from({ length: 13 }, (_, i) => opening((span * (i + 1)) / 14, 0.376, 4.29, 5.442, 0.159))
  const doors = west ? [] : [2.108, 5.074, 8.04, 11.006, 13.972].map((x) => opening(x, 1.497, 0.494, 3.792))
  wall(k, a, b, [base, shelf - 0.327], brick, {
    holes: [...high, ...doors],
    trim() {
      for (const o of high) lattice(k, o, 1, 1, frame, 'plateGlass:#b4bbba')
      for (const o of doors) lattice(k, o, 3, 4, stone, 'plateGlass:#91989c')
      for (const x of [0.209, span - 0.209]) k.cyl(x, 2.747, 0.072, 0.058, 0.064, 5.844, iron, 6)
    },
  })
}

function rearHalls(k: Kit, r: Vec2[], foot: number) {
  // Two roof ridges, a low flat link and a transverse porch towards the court.
  const door = opening(4.839, 2.187, 0.113, 2.381, 0.144)
  const panes = [1.374, 2.736, 7.321, 8.713, 10.121, 11.546].map((x) => opening(x, 0.923, 0.542, 2.476))
  wall(k, r[6], r[7], [foot, 2.972], brick, {
    holes: [door, ...panes],
    trim(w) {
      for (const o of panes) lattice(k, o, 2, 2, frame, 'plateGlass:#9e9e93')
      lattice(k, door, 2, 1, '#95613b', 'plateGlass:#81857f')
      k.box(door.x, 0.317, -0.085, 2.106, 0.413, 0.118, brown)
      for (const s of [-1, 1]) k.box(door.x + s * 0.12, 1.249, 0.038, 0.053, 0.424, 0.037, 'metal:#bf8d56')
      k.box(w / 2, 2.962, 0, w + 0.224, 0.193, 0.332, frame)
    },
  })
  wall(k, r[2], r[3], [foot, 3.021], brick)
  for (const i of [3, 4, 5]) {
    wall(k, r[i], r[i + 1], [foot, 3.041], brick, {
      trim(w) {
        const n = Math.floor(w / 3.032)
        for (let j = 0; j < n; j++) flush(k, (w * (j + 0.5)) / n, 0.91, 1.546, 1.636, 3, 2, frame)
      },
    })
  }
  deck(k, [r[2], r[3], r[4], r[5], r[6], r[7]], 3.035, 'matte:#575550')
  wall(k, r[7], r[2], [foot, shelf - 0.327], brick)
  const tall: Vec2[] = [
    [-10.251, -18.278],
    [-0.842, -18.278],
    [-0.842, -30.093],
    [-10.213, -30.093],
  ]
  for (let i = 0; i < 4; i++)
    wall(k, tall[i], tall[(i + 1) % 4], [3.039, 5.924], cream, {
      trim(w) {
        if (i === 0) flush(k, w / 2, 3.178, 1.621, 2.489, 5, 7, brown)
        else for (let j = 0; j < 3; j++) flush(k, (w * (j + 1)) / 4, 3.39, 1.478, 1.913, 3, 4, brown)
      },
    })
  k.at(-5.546, 0, -24.139, quarter, () =>
    pitched(k, {
      w: 5.954,
      d: 4.704,
      eaves: 5.924,
      ridge: 9.087,
      finish: 'plainClay:#94654f',
      wall: cream,
      hips: [3.114, 2.851],
      over: 0.155,
      trim: frame,
    })
  )
  k.at(7.536, 0, -23.333, quarter, () =>
    pitched(k, {
      w: 6.856,
      d: 5.299,
      eaves: 3.047,
      ridge: 8.848,
      finish: roof,
      wall: brick,
      over: 0.097,
      trim: iron,
    })
  )
  k.box(-4.197, 1.562, -21.181, 12.978, 3.127, 0.176, cream)
  for (const x of [-8.469, -3.036, -1.129]) {
    k.box(x, 1.992, -21.03, 1.246, 0.963, 0.081, brown)
    panel(k, x, 1.992, -20.967, 1.147, 0.871, '#dfc4a3')
    for (let i = 0; i < 3; i++)
      panel(k, x + (i - 1) * 0.334, 2.064, -20.953, 0.28, 0.478, i === 1 ? '#799aa1' : '#638295')
  }
}

function worship(k: Kit) {
  // The church's What to expect page shows loose seats with clear aisles,
  // the east end screen and blue carpet. The photo dates from April 2014.
  // https://arburyroadbaptist.org/worship/what-to-expect/
  k.box(6.664, 0.229, -0.013, 7.184, 0.331, 3.167, '#536e79')
  k.box(6.645, 4.534, 1.328, 3.521, 2.644, 0.102, '#44362f')
  panel(k, 6.645, 4.534, 1.267, 3.346, 2.487, '#ebebe0')
  for (const x of [5.144, 8.142]) k.rod(x, 5.839, 1.333, x, 9.196, 1.333, 0.015, frame, 4)
  k.box(6.662, 7.373, 2.969, 0.104, 2.318, 0.182, brown)
  k.box(6.662, 7.732, 2.969, 1.399, 0.113, 0.189, brown)
  k.box(6.618, 0.841, -0.145, 1.724, 0.935, 0.67, '#426380')
  k.box(6.618, 1.337, -0.145, 1.834, 0.064, 0.743, brown)
  for (let row = 0; row < 7; row++)
    for (const bank of [4.577, 8.859]) {
      const z = -3.166 - row * 1.214
      k.box(bank, 0.344, z, 3.221, 0.063, 0.315, '#292727')
      for (let j = 0; j < 5; j++) {
        const x = bank + (j - 2) * 0.655
        const paint = row % 3 ? '#995f3d' : '#855131'
        k.box(x, 0.522, z, 0.54, 0.119, 0.485, paint)
        k.box(x, 0.788, z - 0.218, 0.539, 0.432, 0.089, paint, -0.133)
        for (const s of [-1, 1]) k.box(x + s * 0.202, 0.258, z, 0.042, 0.406, 0.327, '#332927')
      }
    }
}

export default {
  id: 'w129889892',
  name: 'Arbury Road Baptist Church',
  aliases: ['20 Arbury Road'],
  view: [1087.253, -1971.013, 1096.796, -1966.54, 5.629],
  wall: brick,
  roof,
  eaves: shelf,
  roofRise: peak - shelf,
  mass(k, site) {
    if (site.points.length !== 9) return false
    fronted(k, site, 4, (q, foot) => {
      const [x, z] = q[8]
      k.at(x, 0, z, Math.PI, () => {
        const r = q.map(([u, v]): Vec2 => [x - u, z - v])
        deck(k, r, 0.072, '#466576')
        folded(k, foot)
        flank(k, r[1], r[2], foot, false)
        flank(k, r[7], r[8], foot, true)
        naveRoof(k, r)
        rearHalls(k, r, foot)
        worship(k)
      })
    })
    return true
  },
} satisfies BuildingDetail
