import type { Kit } from '../kit'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'
import {
  ashlar,
  battlement,
  dormer,
  drain,
  gault,
  iron,
  joinery,
  lancet,
  lead,
  lights,
  portal,
  stack,
  tile,
  weathered,
} from './corpusCourts'

const rubble = 'rubble:#b5a58e'
const soot = 'stone:#9d8f7b'
const frame = '#4c4540'

// Four offset buttresses divide this range. The passage to Kwee Court
// lies between the northern pair.
// Compare the ground plan, The Courts of Corpus Christi, fig. 25.
function buttress(k: Kit, x: number) {
  k.box(x, 0.427, 0.069, 0.819, 0.906, 0.341, weathered)
  k.box(x, 1.849, 0.079, 0.649, 2.126, 0.263, ashlar)
  k.box(x, 2.914, 0.072, 0.685, 0.451, 0.239, soot, -0.397)
  k.box(x, 4.555, 0.048, 0.544, 3.131, 0.204, weathered)
  k.box(x, 6.103, 0.06, 0.575, 0.472, 0.181, ashlar, -0.508)
}

function court(k: Kit) {
  for (const x of [-9.567, -3.545, 2.548, 8.842]) buttress(k, x)
  portal(k, 5.632, 1.781, 2.913, 'gate', weathered)
  lancet(k, 5.714, 4.668, 1.467, 1.649, 2)
  // Uneven lower lights alternate with narrow stair slits. The top floor
  // has later white-painted frames as well as stone window dressings.
  for (const x of [-7.157, -0.848, 10.534]) {
    lancet(k, x, 1.02, 1.26, 1.679, 2, lead, weathered)
    lights(k, x, 4.368, 1.452, 1.843, 2, joinery, 'glass:#50555f', 5.272)
  }
  for (const x of [-5.049, 1.267, 3.617, 7.574, 12.43]) lights(k, x, 1.084, 0.419, 1.338, 1, weathered)
  lights(k, -10.157, 1.004, 0.422, 1.337, 1, weathered)
  lights(k, -5.254, 4.419, 0.784, 1.514, 1, soot)
  lights(k, 1.151, 4.545, 0.567, 1.375, 1, soot)
  lights(k, 12.594, 4.545, 0.666, 1.334, 1, soot)
  for (const x of [-8.862, 8.203]) drain(k, x, 6.673)
  for (const x of [-3.54, 8.848]) {
    k.box(x, 3.198, 0.196, 0.16, 0.312, 0.207, iron)
    k.box(x, 3.397, 0.284, 0.185, 0.339, 0.166, 'glass:#c3b79a')
    k.cyl(x, 3.639, 0.277, 0.038, 0.195, 0.188, iron, 4)
  }
}

function roof(k: Kit) {
  // South of the medieval ridge, a strip returning to Wilkins's Hall
  // rises to the 11.9 m maximum recorded in the survey.
  k.box(1.473, 8.031, -2.277, 24.318, 0.146, 5.58, tile, 0.499)
  k.box(1.473, 8.043, -6.421, 24.306, 0.143, 4.438, tile, -0.655)
  k.box(1.475, 9.419, -4.727, 24.339, 0.135, 0.174, tile)
  k.at(13.582, 0, 0, Math.PI / 2, () => k.tri([0, 6.681, 0], [8.186, 6.681, 0], [4.728, 9.394, 0], rubble))
  k.box(1.497, 6.688, 0.077, 24.289, 0.124, 0.249, iron)
  for (const x of [-8.835, -5.638, -2.665, 0.545, 3.247, 6.171, 9.682, 12.442]) dormer(k, x, 7.593, -1.532)
  for (const x of [-8.619, -5.603, -2.481, 0.665, 3.674, 6.82, 10.069])
    k.at(x, 0, -8.024, Math.PI, () => dormer(k, 0, 7.645, -1.004))
  stack(k, -4.165, -4.839, 8.533, 11.941, 1.236)
  stack(k, 10.475, -4.713, 8.562, 11.748, 1.014)

  k.box(-12.069, 5.685, -7.285, 3.042, 11.431, 14.593, gault)
  battlement(k, -12.069, 11.4, 3.054, gault, 3)
  k.box(-12.07, 4.002, 0.069, 3.057, 0.132, 0.235, weathered)
  portal(k, -12.086, 1.496, 2.891, 'board', weathered)
  lancet(k, -12.064, 4.819, 1.586, 2.652, 2, lead, weathered)
  k.box(-12.076, 10.769, 0.077, 3.042, 0.123, 0.214, weathered)
  for (let i = 0; i < 6; i++) k.box(-10.68, 4.71 + i * 1.033, 0.061, 0.265, 0.349, 0.141, ashlar)
  // Lower return over the access from Stable Yard.
  k.box(-8.884, 7.464, -11.292, 3.371, 1.562, 6.568, gault)
  k.box(-8.884, 8.266, -11.292, 3.497, 0.139, 6.721, 'slate:#989494')
}

function kwee(k: Kit) {
  // The southern end is hidden behind w148880395. The rough stone and
  // the neighbouring sash-windowed portion are distinct in the 2012 view.
  const width = 13.118
  k.box(width / 2, 3.33, -0.018, width, 6.754, 0.115, rubble)
  k.box(width / 2, 6.671, 0.064, width, 0.157, 0.241, iron)
  k.box(1.426, 3.338, 0.051, 2.828, 6.742, 0.078, gault)
  lights(k, 1.35, 1.051, 1.142, 1.694, 2, frame, lead)
  lights(k, 1.314, 4.056, 1.228, 1.903, 2, joinery, 'glass:#59565b', 5.024)
  buttress(k, 3.016)
  buttress(k, 9.975)
  for (const x of [4.112, 5.843, 6.524, 8.369, 11.722]) {
    lancet(k, x, 4.506, 0.353, 1.416, 1, lead, soot)
  }
  for (const x of [5.733, 11.597]) lights(k, x, 0.964, 1.211, 1.46, 2, weathered, 'glass:#42444b')
  portal(k, 8.184, 1.539, 2.765, 'gate', weathered)
  if (k.scope === 'district')
    wallIvy(
      k,
      396,
      [
        [3.313, 0.136],
        [3.948, 2.109],
        [4.634, 3.281],
        [7.191, 3.804],
        [9.398, 3.446],
        [9.672, 0.219],
        [9.226, 1.101],
        [8.769, 2.985],
        [5.217, 2.679],
        [4.476, 0.332],
      ],
      '#516935',
      { size: 0.528, each: 1, out: () => 0.055 }
    )
}

function stableYard(k: Kit, w: number) {
  k.box(0, 3.339, 0.01, w, 6.764, 0.085, gault)
  k.box(0, 7.447, -0.095, w, 1.616, 0.258, gault)
  portal(k, -2.167, 1.13, 2.582, 'board', weathered)
  for (const x of [-1.779, 1.25]) {
    lights(k, x, 4.356, 1.164, 1.496, 2, weathered, 'glass:#52535b')
    lights(k, x, 7.078, 1.142, 1.023, 2, weathered)
  }
  lights(k, 0.762, 1.179, 1.34, 1.452, 2, frame, lead)
  drain(k, 2.817, 7.99)
}

export default {
  id: 'w148880396',
  name: 'West range of Corpus Christi Old Court',
  view: [61.269, 66.962, 39.621, 71.507, 4.693],
  wall: 'plaster:#a99f90',
  roof: tile,
  roofRise: 0,
  facade(k, { w, x, z }) {
    if (x > 39 && w > 26) {
      court(k)
      roof(k)
    } else if (x < 32 && z < 76) {
      // The simplified line hides a 10 cm jog at the corner of w148880395.
      // Follow the exposed wall from (29.21,58.87) to (31.48,71.79).
      k.at(-w / 2, 0, 0, -0.007563, () => kwee(k))
    } else if (x < 28) stableYard(k, w)
    return true
  },
} satisfies BuildingDetail
