import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, sheet, stack, type P3 } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Merton House Cottage has a low north eave and a long tiled roof
// rising behind the smaller porch. Keep the doors to the house closed.
// https://www.geograph.org.uk/photo/6413637
// https://scambs.moderngov.co.uk/documents/s63183/2269%20-%20Grantchester.pdf
const wall = 'render:#b4a088'
const roof = 'agedClay:#845d43'
const brick = 'brick:#994b34'
const frame = '#e5e2d8'
const lead = '#423e34'
const eaves = 2.683
const ridge = 7.107

function casement(k: Kit, x: number, y: number, w: number, h: number, count: number) {
  k.box(x, y, 0.014, w + 0.167, h + 0.152, 0.043, '#6b5e4f')
  k.box(x, y, 0.038, w, h, 0.056, 'glass:#484641')
  for (let i = 0; i <= count; i++) k.box(x + (i / count - 0.5) * w, y, 0.073, 0.057, h, 0.075, frame)
  for (let i = 0; i < count; i++) k.box(x + ((i + 0.5) / count - 0.5) * w, y, 0.081, 0.024, h, 0.054, frame)
  for (const [u, b] of [
    [-0.5, 0.065],
    [-0.142, 0.024],
    [0.183, 0.047],
    [0.5, 0.063],
  ])
    k.box(x, y + u * h, 0.089, w + 0.08, b, 0.087, frame)
  k.box(x, y - h / 2 - 0.091, 0.104, w + 0.191, 0.086, 0.246, 'stone:#887b5e')
  // Segmental brick head with a narrow raised outer course.
  const edge = (u: number) => y + h / 2 + 0.19 - 0.108 * u * u
  for (let i = 0; i < 11; i++) {
    const a = i / 5.5 - 1,
      b = (i + 1) / 5.5 - 1
    k.rod(
      x + a * (w / 2 + 0.117),
      edge(a),
      0.068,
      x + b * (w / 2 + 0.117),
      edge(b),
      0.068,
      0.034,
      'brick:#835641',
      5
    )
  }
}

function front(k: Kit) {
  // The right-hand eave steps back where the porch meets the tall gable.
  const x = 2.516
  const gable: [number, number, number][] = [
    [-0.143, 4.217, 0.12],
    [x, 6.789, 0.12],
    [3.536, 5.372, 0.12],
    [5.8, 3.53, -1.961],
    [7.186, 2.511, -1.961],
  ]
  k.box(1.767, 1.938, -2.058, 3.534, 4.858, 4.116, wall)
  k.tri([0, 4.367, 0], [3.534, 4.367, 0], [x, 6.789, 0], wall)
  k.tri([3.534, 4.367, 0], [3.534, 5.372, 0], [x, 6.789, 0], wall)
  k.box(3.469, 4.832, -2.881, 0.128, 1.071, 5.762, wall)
  for (let i = 0; i < gable.length - 1; i++) {
    const [a, u, z] = gable[i],
      [b, v, t] = gable[i + 1]
    const face: P3[] = [
      [a, u, z],
      [b, v, t],
      [b, v, -8.031],
      [a, u, -8.031],
    ]
    sheet(k, face, roof)
    k.rod(a, u, z, b, v, t, 0.078, '#968769', 6)
  }
  k.box(x, 6.794, -3.935, 0.182, 0.148, 8.139, roof)
  k.box(5.297, 0.966, -3.051, 3.542, 3.119, 1.941, wall)
  sheet(
    k,
    [
      [3.532, 2.51, -2.079],
      [3.532, 5.368, -2.079],
      [5.8, 3.53, -2.079],
      [7.068, 2.51, -2.079],
    ],
    wall
  )
  casement(k, 2.522, 4.36, 1.129, 1.224, 2)
  k.at(0, 0, -2.072, 0, () => casement(k, 3.993, 1.628, 1.247, 1.22, 2))
  k.cyl(3.566, 2.457, 0.142, 0.051, 0.051, 5.211, frame, 7)
  k.rod(3.566, 5.063, 0.142, 3.25, 5.473, 0.122, 0.052, frame, 7)
  k.rod(3.566, 2.322, 0.142, 3.569, 2.622, -1.974, 0.053, frame, 7)
  stack(k, 2.519, -1.308, 5.693, 7.73, brick, 2)
}

function porch(k: Kit) {
  const x = 5.876
  k.box(x, 1.048, -3.013, 2.481, 3.008, 1.976, 'render:#d6cbb5')
  k.at(x, 0, -3.022, Math.PI / 2, () =>
    pitched(k, {
      w: 1.005,
      d: 1.241,
      eaves: 2.562,
      ridge: 3.513,
      over: 0.132,
      verge: 0.151,
      wall: 'render:#d6cbb5',
      finish: roof,
      trim: '#9f896e',
    })
  )
  k.box(x, 2.236, -2.009, 0.317, 0.721, 0.069, 'glass:#443f34')
  k.box(x, 1.855, -1.981, 0.438, 0.062, 0.118, '#aea18a')
  k.box(x + 1.238, 1.014, -3.102, 0.066, 2.047, 0.904, '#514539')
  k.box(x + 1.28, 1.532, -3.113, 0.044, 0.756, 0.62, 'glass:#484744')
}

function cottage(k: Kit) {
  // The main roof extends behind both gables and across the side wing.
  const width = 8.136
  k.box(4.068, 1.065, -8.083, 8.136, 3.232, 8.212, wall)
  k.box(-0.434, 1.067, -9.724, 0.871, 3.232, 4.926, wall)
  k.at(width / 2, 0, -8.083, 0, () =>
    pitched(k, {
      w: width / 2,
      d: 4.106,
      eaves,
      ridge,
      over: 0.148,
      verge: 0.095,
      trim: lead,
      wall,
      finish: roof,
    })
  )
  // The south wall steps out beneath the back half of the roof.
  const side = -0.869
  const cut = -7.261
  const h = ridge - ((8.083 + cut) * (ridge - eaves)) / 4.106
  k.box(-0.432, (eaves + h) / 2, cut - 0.064, 0.872, h - eaves, 0.127, wall)
  k.tri([side, h, cut], [side, eaves, cut], [side, ridge, -8.083], wall)
  k.tri([side, eaves, cut], [side, eaves, -12.189], [side, ridge, -8.083], wall)
  for (const [z, y] of [
    [cut, h],
    [-12.189, eaves],
  ])
    sheet(
      k,
      [
        [-0.941, ridge, -8.083],
        [-0.094, ridge, -8.083],
        [-0.094, y, z],
        [-0.941, y, z],
      ],
      roof
    )
  stack(k, 3.89, -6.331, 5.109, 8.64, brick, 2)
  k.at(8.133, 0, 0, Math.PI / 2, () => {
    casement(k, 4.79, 1.271, 0.426, 1.066, 1)
    casement(k, 7.036, 1.352, 0.415, 1.069, 1)
    casement(k, 7.961, 4.771, 0.975, 1.396, 2)
  })
  k.at(8.133, 0, -12.186, Math.PI, () => {
    for (const u of [1.601, 4.638, 7.387]) plainSash(k, u, 1.402, 0.013, 0.919, 1.179)
  })
  k.at(-0.871, 0, -12.188, -Math.PI / 2, () => {
    plainSash(k, 2.438, 1.376, 0.019, 0.979, 1.267)
    plainSash(k, 4.111, 4.464, 0.019, 0.879, 1.236)
  })
}

export default {
  id: 'w179316449',
  name: 'Merton House Cottage',
  view: [-1623.314, 2432.512, -1660, 2438.4, 4.21],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1659.189, 2442.744) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], () => {
        cottage(k)
        front(k)
        porch(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
