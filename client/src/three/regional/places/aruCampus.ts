import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Point } from '../homeFinish'
import { stand } from '../parkerFurniture'
import { along, gardenWall, hedge, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { plot } from '../yardPlan'
import {
  bench,
  blueBin,
  border,
  clipped,
  court,
  garden,
  labPosts,
  labYaw,
  ledge,
  passage,
  planters,
  porch,
  screen,
  seat,
  shrubs,
  swinhoeYaw,
  tables,
  works,
  yaw,
} from './plans/aruCampus'

const steel = 'metal:#999d9f'
const navy = 'metal:#292e44'

function planter(k: Kit, width: number, tree: boolean, i: number) {
  k.box(0, 0.025, 0, width - 0.084, 0.065, 0.424, '#413d35')
  k.box(0, 0.299, 0, width, 0.497, 0.519, steel)
  k.box(0, 0.552, 0, width - 0.052, 0.013, 0.467, '#453429')
  if (tree) k.cyl(0, 0.891, 0, 0.015, 0.024, 0.692, '#69513c', 6)
  const plants = width > 0.65 ? 2 : 1
  for (let j = 0; j < plants; j++) {
    leafyShrub(
      k,
      [(j + (1 - plants) / 2) * 0.414, tree ? 1.065 : 0.506, 0],
      tree ? 1.188 : 0.76,
      tree ? 1.009 : 0.557,
      foliage(tree ? '#79994c' : i % 2 ? '#a2af50' : '#89aa4b'),
      { seed: i + 0.37 * j, size: tree ? 0.232 : 0.192, cards: tree ? 114 : 53 }
    )
  }
}

function canopy(k: Kit) {
  k.cyl(0, 1.788, 0, 0.034, 0.038, 3.351, navy, 8)
  const ray = (i: number, r: number, y: number): Point => [
    Math.sin((i * Math.PI) / 4) * r,
    y,
    Math.cos((i * Math.PI) / 4) * r,
  ]
  const top: Point = [0, 3.414, 0]
  for (let i = 0; i < 8; i++) {
    const a = ray(i, 1.686, 2.592),
      b = ray(i + 1, 1.686, 2.592)
    const u = ray(i, 0.663, 3.019),
      v = ray(i + 1, 0.663, 3.019)
    k.tri(u, v, top, '#254d8c')
    k.tri(a, b, u, '#183e80')
    k.tri(u, b, v, '#183e80')
    k.rod(0, 2.263, 0, ...a, 0.019, navy, 4)
    k.rod(...a, ...b, 0.019, navy, 4)
    k.rod(...a, ...u, 0.014, navy, 4)
  }
  k.cyl(0, 3.424, 0, 0.054, 0.103, 0.077, steel, 8)
}

function table(k: Kit) {
  k.box(0, 0.372, 0, 0.627, 0.714, 0.568, 'metal:#696a69')
  k.box(0, 0.758, 0, 1.415, 0.047, 0.76, steel)
  for (const x of [-0.39, 0.39])
    for (const s of [-1, 1]) {
      k.box(x, 0.451, 0.577 * s, 0.412, 0.053, 0.406, '#80817e')
      for (const d of [-1, 1]) {
        const foot = x + d * 0.185
        k.box(foot, 0.205, 0.425 * s, 0.025, 0.47, 0.026, steel)
        k.box(foot, 0.397, 0.741 * s, 0.024, 0.859, 0.024, steel, 0.119 * s)
      }
      for (const y of [0.667, 0.772]) k.box(x, y, 0.782 * s, 0.407, 0.083, 0.024, steel)
    }
}

function laboratory(k: Kit) {
  // Pale setts in the service lane give way to asphalt in the passage.
  pave(
    k,
    [
      [1179.3, 2.2],
      [1170.1, 27.3],
      [1166.6, 24.4],
      [1174.9, -2.3],
    ],
    -0.022,
    'flags:#c8bcae'
  )
  pave(
    k,
    [
      [1205.6, 46.1],
      [1200.4, 57.5],
      [1195.6, 58],
      [1195, 54.5],
      [1164, 38.6],
      [1164.5, 30],
      [1166.6, 24.4],
      [1170.1, 27.3],
    ],
    -0.027,
    'asphalt:#7b7671'
  )
  const cap = 'render:#cebea5'
  stand(k, ledge, labYaw, () => {
    k.box(0, 0.172, 0, 11.572, 0.516, 1.398, 'brick:#8a543f')
    k.box(0, 0.478, 0, 11.605, 0.099, 1.447, cap)
    for (const x of [-2.981, 4.913]) {
      k.box(x, 0.615, 0.269, 0.794, 0.179, 0.375, '#8e543b')
      leafyShrub(k, [x, 0.682, 0.27], 0.686, 0.311, foliage('#8e9a5b'), { seed: x, size: 0.127, cards: 32 })
    }
  })
  stand(k, seat, labYaw, () => {
    k.box(0, 0.052, 0, 7.855, 0.282, 0.736, 'brick:#8a543f')
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.606
      k.box(x, 0.267, 0, 0.598, 0.175, 0.783, cap)
      k.box(x, 0.441, -0.369, 0.598, 0.186, 0.126, cap)
    }
  })
  for (const p of labPosts)
    stand(k, p, labYaw, () => {
      k.cyl(0, 0.364, 0, 0.066, 0.105, 0.867, '#a9a398', 8)
      k.cyl(0, 0.822, 0, 0.039, 0.069, 0.053, cap, 8)
    })
}

function sinclair(k: Kit) {
  // Two paving runs meet beyond the top of the retaining wall.
  pave(
    k,
    [
      works(6.291, -0.13),
      works(6.202, -7.446),
      works(8.421, -9.053),
      works(8.6, -11.581),
      works(14.354, -12.064),
      works(13.947, -19.65),
      works(31.137, -20.903),
      works(37.383, -20.952),
      works(37.289, -0.997),
      works(29.11, -1.112),
      works(20.609, -0.457),
      works(19.971, 1.712),
      works(8.815, 1.113),
    ],
    -0.028,
    'flags:#a59c80'
  )
  pave(
    k,
    [garden[1], screen[0], screen[1], works(37.2, -8.826), works(37.199, -4.967), works(20.476, -4.39)],
    -0.019,
    'asphalt:#c0ac8a'
  )
  pave(
    k,
    [works(21.196, -4.497), works(21.348, -4.512), works(21.348, -7.56), works(21.196, -7.559)],
    -0.012,
    'brick:#88513e'
  )
  pave(
    k,
    [works(17.934, -6.318), works(17.938, -6.481), works(21.19, -6.939), works(21.19, -6.787)],
    -0.012,
    'brick:#88513e'
  )
  gardenWall(k, garden, 0.542, 'brick:#998a67', '#5a564a', 0.196)
  hedge(k, clipped, 1.956, 0.943, '#728b3e')
  along(k, screen, 1.86, (w, i, last) => {
    const oak = i === 0 ? '#5f4939' : '#665240'
    const n = Math.round(w / 0.153)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) * w) / n - w / 2
      k.box(x, 0.935, 0, 0.083, 2.019, 0.044, oak)
    }
    for (const y of [0.388, 0.945, 1.652]) k.box(0, y, -0.053, w, 0.087, 0.055, '#765b43')
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.985, -0.106, 0.089, 2.07, 0.115, '#514130')
  })
}

function swinhoe(k: Kit) {
  // Keep the ramp to Ruskin and the walk to Mumford continuous.
  pave(
    k,
    [
      passage(36.44, 9.184),
      passage(-10.512, 9.896),
      passage(-10.45, 27.772),
      passage(-13.604, 28.204),
      passage(-17.879, 28.141),
      passage(-18.234, -20.831),
      passage(-10.604, -22.991),
      passage(-10.548, 2.157),
      passage(0.147, 2.039),
      passage(-0.037, -0.034),
      passage(33.412, -0.054),
      passage(33.275, 1.819),
      passage(36.554, 1.88),
    ],
    -0.018,
    'flags:#c0ac91'
  )
  const bed = (width: number, depth: number) => {
    k.box(0, 0.179, 0, width, 0.586, depth, 'brick:#ac6f48')
    k.box(0, 0.498, 0, width + 0.054, 0.079, depth + 0.058, 'brick:#9c6240')
    k.box(0, 0.54, 0, width - 0.184, 0.031, depth - 0.18, '#463326')
  }
  for (const [i, p] of porch.entries())
    stand(k, p, swinhoeYaw, () => {
      bed(1.444, 2.222)
      for (let j = -1; j <= 1; j++)
        leafyShrub(k, [0, 0.448, j * 0.701], 1.511, 0.512, foliage('#829436'), {
          seed: 0.714 + i + j,
          size: 0.216,
          cards: 84,
        })
    })
  stand(k, blueBin, swinhoeYaw, () => {
    k.cyl(0, 0.435, 0, 0.222, 0.215, 0.884, 'metal:#254388', 10)
    k.cyl(0, 0.074, 0, 0.227, 0.221, 0.223, '#313539', 10)
    k.cyl(0, 0.933, 0, 0.244, 0.242, 0.108, 'metal:#203979', 10)
    k.box(0, 0.762, 0.209, 0.194, 0.174, 0.017, '#212527')
  })
  stand(k, border, swinhoeYaw, () => bed(11.978, 2.442))
  hedge(k, [passage(2.032, 1.822), passage(12.681, 1.822)], 0.917, 1.163, '#59743b')
  pave(k, plot(shrubs, swinhoeYaw, 10.87, 2.546), -0.001, '#594733')
  hedge(k, [passage(20.612, 1.866), passage(28.863, 1.866)], 0.475, 0.816, '#679347')
}

export default {
  *paint(k) {
    swinhoe(k)
    yield
    sinclair(k)
    yield
    laboratory(k)
    yield
    // The grass ends at the teaching court. Butt the flags under the
    // drums and leave a covered drain and a grate around the mapped tree.
    pave(
      k,
      [
        court(3.418, 1.33),
        court(34.262, 1.369),
        court(36.336, 14.004),
        court(33.452, 20.37),
        court(34.634, 37.966),
        court(25.12, 39.047),
        court(23.821, 47.283),
        court(16.917, 45.417),
        court(15.08, 36.899),
        court(8.589, 35.862),
        court(3.196, 38.78),
        court(0.086, 38.72),
        court(3.387, 21.699),
        court(-3.711, 19.669),
        court(-2.442, 13.33),
        court(2.57, 14.087),
      ],
      -0.019,
      'flags:#c7c3bb'
    )
    const tree = court(17.315, 17.344)
    pave(k, plot(tree, yaw, 1.687, 1.687), -0.006, 'metal:#676561')
    pave(k, plot(tree, yaw, 0.961, 0.961), -0.001, '#514330')
    pave(k, plot(court(22.035, 32.047), yaw, 0.531, 0.365), -0.003, 'metal:#4b4b4b')
    yield
    stand(k, bench, yaw, () => {
      for (const s of [-1, 1]) k.box(1.571 * s, 0.182, 0, 0.133, 0.499, 0.426, navy)
      k.box(0, 0.368, 0, 3.468, 0.069, 0.316, navy)
      for (let i = -4; i <= 4; i++) k.box(0, 0.432, 0.058 * i, 3.746, 0.063, 0.046, '#a89176')
    })
    for (const [i, [at, w, tree]] of planters.entries()) stand(k, at, yaw, () => planter(k, w, tree, i))
    yield
    for (const p of tables)
      stand(k, p, yaw, () => {
        table(k)
        canopy(k)
      })
  },
} satisfies Place
