import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { avocetVilla } from '../avocetVillas'
import { kinsmanFlats } from '../kinsmanFlats'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { railwayFlats } from '../railwayFlats'
import { paintYard } from '../yardParts'
import { offset, plot } from '../yardPlan'
import {
  avocet,
  benchYaw,
  bin,
  bollards,
  britannia,
  courts,
  forester,
  gardenRail,
  green,
  hornet,
  lamps,
  links,
  passages,
  planting,
  seat,
  villas,
  westYaw,
} from './plans/railwayGreen'

const homes: NonNullable<Place['homes']> = { w620818160: kinsmanFlats, w860629832: railwayFlats }
villas.forEach((id, i) => {
  homes[id] = (k, site) => avocetVilla(k, site, i)
})

function bed(k: Kit, from: Vec2, to: Vec2, w: number, h: number, tint: string) {
  along(k, [from, to], w * 0.723, (s, i) => {
    const y = k.ground(0, 0)
    rigid(k, y, () =>
      leafyShrub(k, [0, 0, 0], s * 1.58, h * (0.852 + 0.069 * (i % 4)), foliage(tint), {
        seed: 37 * i,
        cards: 22,
      })
    )
  })
}

// The country park path has a rougher hedge along its outer edge and
// a cut grass strip. Keep its full width all the way round the bend.
const path: Vec2[] = [
  [-1128.5, 4036.9],
  [-1109.7, 4063.9],
  [-1088.3, 4111.1],
  [-1064.5, 4169.1],
]
function grass(k: Kit, seed: number) {
  // Narrow tufts vary in height and spacing along the cut verge.
  for (let i = 0; i < 4; i++) {
    const n = seed * 17 + i
    const x = (i - 1.5) * 0.338 + 0.101 * Math.sin(n * 2.31)
    const z = 0.294 * Math.cos(n * 3.704)
    const h = 0.341 + 0.112 * Math.sin(n * 4.57)
    clump(k, [x, -0.042, z], h, 0.314 + 0.065 * (n % 3), n % 3 ? '#979248' : '#85823e', {
      cards: 4,
      seed: n,
    })
  }
}
function* meadow(k: Kit) {
  for (let band = 0; band < 4; band++) {
    for (let i = 0; i < 94; i++) {
      const r = [2.844, -2.801, -5.413, -11.329][band] + (band < 2 ? 0.391 : 1.232) * Math.sin(i * 2.453)
      const at = offset(path, 1.458 * i + band * 0.273, r)
      stand(k, at, westYaw, () => {
        grass(k, i + band * 103)
        if (!band && i % 3 !== 0)
          leafyShrub(
            k,
            [0, 0, 0.581],
            2.134,
            0.848 + 0.205 * Math.cos(i),
            foliage(i % 2 ? '#61723a' : '#6f7541'),
            {
              seed: i,
              cards: 26,
            }
          )
      })
    }
    yield
  }
  for (let i = 0; i < 61; i++)
    stand(k, avocet(-7 + i * 1.83, 11.863 + Math.sin(i * 2.335)), westYaw, () => grass(k, i + 401))
}

function lamp(k: Kit) {
  const black = 'metal:#25272a'
  k.cyl(0, 2.678, 0, 0.044, 0.07, 5.738, black, 8)
  k.cyl(0, 0.231, 0, 0.088, 0.091, 0.703, black, 8)
  k.rod(0, 5.32, -0.138, 0, 5.568, 0.21, 0.035, black, 7)
  k.rod(0, 5.568, 0.21, 0, 5.676, 0.466, 0.033, black, 7)
  k.rod(0, 5.676, 0.466, 0, 5.724, 0.72, 0.033, black, 7)
  k.cyl(0, 5.722, 0.763, 0.164, 0.279, 0.113, black, 12)
  k.cyl(0, 5.659, 0.763, 0.286, 0.274, 0.054, black, 12)
  k.cyl(0, 5.613, 0.763, 0.227, 0.218, 0.038, 'light:#ece8d4', 12)
}

// A narrow dark strip separates the slab drives from the grey block
// paving. The last few metres of the junction remain asphalt.
function blockPaving(k: Kit, axis: Vec2[], first: number, last: number) {
  const p = (s: number, r: number) => offset(axis, s, r)
  const strip = (r: number, l: number, y: number, finish: string, a = first, b = last) =>
    pave(k, [p(a, r), p(b, r), p(b, l), p(a, l)], y, finish)
  strip(-2.938, 2.938, -0.001, 'herringbone:#9ca6a9')
  for (const side of [-1, 1]) strip(side * 2.943, side * 2.824, 0.004, 'stone:#e1d6bf')
  strip(-2.816, 2.816, 0.005, 'stone:#e1d5bf', last - 0.167, last)
}
function surface(k: Kit) {
  blockPaving(
    k,
    [
      [-1094.2, 4032.6],
      [-1074.9, 4084.5],
    ],
    2.183,
    50.84
  )
  blockPaving(
    k,
    [
      [-1074.9, 4084.5],
      [-1055.7, 4132.1],
    ],
    4.716,
    46.216
  )
  // Join the Kinsman stores and private lobby to the existing path.
  pave(
    k,
    [
      [-1108.34, 3922.99],
      [-1126.64, 3935.41],
      [-1128.2, 3933.1],
      [-1109.9, 3920.68],
    ],
    -0.022,
    'flags:#c5b6a5'
  )
  for (const {
    ring: [a, b],
  } of links) {
    const u = Math.sin(westYaw) * 4.966,
      v = Math.cos(westYaw) * 4.966
    pave(k, [a, b, [b[0] + u, b[1] + v], [a[0] + u, a[1] + v]], -0.016, 'flags:#d7c9ae')
  }
  pave(
    k,
    [avocet(0.012, -9.672), avocet(0.002, 1.066), avocet(-3.034, 1.066), avocet(-3.045, -9.656)],
    -0.014,
    'flags:#cec3af'
  )
  pave(
    k,
    [avocet(39.77, 1.184), avocet(45.722, 1.184), avocet(45.718, -8.922), avocet(39.775, -8.922)],
    -0.016,
    'flags:#d9cbae'
  )
}

function furnishings(k: Kit) {
  for (const p of lamps) stand(k, p, westYaw, () => lamp(k))
  stand(k, hornet, westYaw + Math.PI / 2, () => {
    const black = 'metal:#26262b'
    for (const x of [-0.439, 0.439]) k.box(x, 0.363, 0, 0.059, 1.008, 0.072, black)
    k.box(0, 0.833, 0, 1.248, 0.242, 0.091, black)
    k.box(0, 0.833, 0.048, 1.209, 0.211, 0.016, '#ebe9df')
    k.sign(0, 0.833, 0.061, 1.131, 0.158, 'HORNET ROAD', 'transparent', '#23222b', 0, { weight: 500 })
  })
  for (const p of bollards)
    stand(k, p, westYaw, () => {
      k.box(0, 0.32, 0, 0.185, 1.04, 0.184, 'matte:#96846b')
      k.box(0, 0.807, 0, 0.19, 0.023, 0.189, 'matte:#766149')
    })
  stand(k, seat, benchYaw, () => {
    const plank = 'matte:#926d4d'
    for (const x of [-0.718, 0.718]) k.box(x, 0.141, 0, 0.066, 0.694, 0.416, 'metal:#454444')
    for (let j = 0; j < 4; j++) k.box(0, 0.482, -0.209 + j * 0.14, 1.784, 0.051, 0.125, plank)
    for (const x of [-0.719, 0.719]) k.box(x, 0.662, -0.237, 0.05, 0.539, 0.054, 'metal:#454444', -0.113)
    for (let i = 0; i < 3; i++)
      k.box(0, 0.664 + i * 0.107, -0.243 - i * 0.011, 1.781, 0.095, 0.046, plank, -0.113)
  })
  stand(k, bin, benchYaw, () => {
    k.box(0, 0.366, 0, 0.47, 0.894, 0.468, 'matte:#4f4a43')
    k.box(0, 0.891, 0, 0.361, 0.153, 0.352, '#2c2d2c')
    k.box(0, 1.015, 0, 0.482, 0.124, 0.482, 'matte:#48443e')
    for (const side of [-1, 1]) k.box(side * 0.205, 0.91, 0, 0.06, 0.276, 0.441, 'matte:#46413b')
  })
}

function greenEdge(k: Kit) {
  for (const { corners } of passages) pave(k, corners, -0.008, 'flags:#cbbca7')
  // Paths to the two galleries remain open between the clipped beds.
  for (const [a, b] of [
    [-0.411, 4.871],
    [8.782, 19.061],
    [23.275, 34.306],
  ]) {
    hedge(k, [green(a, 2.577), green(b, 2.577)], 0.712, 0.755, '#68773b')
    bed(k, green(a, 2.981), green(b, 2.981), 0.797, 0.434, '#758747')
  }
  along(k, gardenRail, 1.534, (w, _i, end) => {
    for (const y of [0.253, 0.543]) k.box(0, y, 0, w + 0.017, 0.031, 0.032, 'metal:#47474a')
    for (const x of end ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.188, 0, 0.052, 0.785, 0.054, 'metal:#47474a')
  })
  for (const { at } of planting) {
    stand(k, at, benchYaw, () => {
      for (const s of [-1, 1]) k.cyl(0.329 * s, 0.432, 0, 0.033, 0.042, 1.124, '#b89462', 7)
      k.box(0, 0.918, 0.039, 0.739, 0.063, 0.048, '#b18f5f')
    })
    pave(k, plot(at, benchYaw, 1.052, 0.866), -0.01, 'aggregate:#967358')
  }
  bed(k, britannia(3.671, 0.372), britannia(10.873, 0.371), 0.735, 0.506, '#425c32')
  bed(k, britannia(4.593, 0.803), britannia(9.438, 0.836), 0.698, 0.362, '#7c854c')
  bed(k, britannia(14.262, 0.479), britannia(23.924, 0.486), 0.863, 0.485, '#50673b')
  bed(k, britannia(25.329, -0.117), britannia(25.325, -8.927), 0.774, 0.392, '#626d3a')
  bed(k, britannia(23.938, -14.976), britannia(23.976, -21.571), 0.686, 0.431, '#65733c')
}

export default {
  homes,
  *paint(k) {
    surface(k)
    yield
    greenEdge(k)
    yield
    furnishings(k)
    yield
    yield* paintYard(k, courts)
    for (const [a, b] of [
      [0.42, 3.457],
      [17.15, 19.61],
      [36.48, 39.651],
    ])
      bed(k, avocet(a, 0.703), avocet(b, 0.726), 0.944, 0.518, '#88834c')
    bed(k, avocet(38.995, 1.28), avocet(41.705, 0.437), 1.042, 0.487, '#8c926b')
    bed(k, avocet(40.784, -0.816), avocet(40.865, -3.609), 0.74, 0.61, '#717d52')
    bed(k, avocet(41.071, -5.863), avocet(41.237, -8.447), 1.246, 0.941, '#596b34')
    bed(k, avocet(44.72, -4.326), avocet(44.478, -8.277), 1.335, 0.417, '#7a8938')
    bed(k, forester(0.25, 0.591), forester(3.437, 0.768), 0.838, 0.316, '#7a8143')
    bed(k, forester(19.718, 1.08), forester(21.881, 1.016), 0.742, 0.429, '#748242')
    yield
    yield* meadow(k)
  },
} satisfies Place
