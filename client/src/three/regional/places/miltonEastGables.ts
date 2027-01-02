import { rng } from '../../../art/pixel'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { conifer } from '../jesusGarden'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gravelUV, pave, shrub } from '../placeParts'
import { car, divisions, fir, frontage as f, hedgeLine, hedgeSize, lamp } from './plans/miltonEastGables'

// A black post with a single glazed lantern is tucked against the
// right end of the beech. It belongs to the drive, behind the track.
function lantern(k: Kit) {
  const [x, z] = lamp,
    iron = 'metal:#272824'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 1.721, 0, 0.043, 0.068, 3.578, iron, 7)
      k.cyl(0, 3.517, 0, 0.135, 0.062, 0.171, iron, 8)
      k.cyl(0, 3.761, 0, 0.178, 0.123, 0.394, 'glass:#b9baad', 4, 0, 0.79)
      for (const u of [-1, 1])
        for (const v of [-1, 1]) k.rod(u * 0.092, 3.547, v * 0.092, u * 0.133, 3.966, v * 0.133, 0.012, iron, 5)
      k.cyl(0, 4.019, 0, 0.034, 0.259, 0.154, iron, 4, 0, 0.79)
      k.cyl(0, 4.148, 0, 0.014, 0.039, 0.167, iron, 6)
    })
  )
}

// The last copper leaves stand proud of the clipped face. Follow the
// road side and curl round the end by the gatepost.
function beech(k: Kit) {
  clippedHedge(k, hedgeLine, hedgeSize.h, hedgeSize.d, '#c58350')
  const random = rng(129911798)
  const leaves = [foliage('#b67445'), foliage('#915637')]
  absolute(k, () => {
    for (let i = 0; i < 173; i++) {
      const [x, z] = i < 144 ? f(-1.78 + random(6.19), -12.168) : f(4.387, -12.111 + random(1.04))
      const y = k.ground(x, z) + 0.176 + random(hedgeSize.h - 0.291)
      leafSprays(k, [x, y, z], 0.207, leaves[i % 2], random, 5)
    }
  })
}

function garden(k: Kit) {
  beech(k)
  for (const [i, line] of divisions.entries())
    clippedHedge(k, line, 0.836, 0.656, i % 2 ? '#657d44' : '#6d7847')
  conifer(k, ...fir, 5.885, 0.946, 5505739, true, '#425e39')
  const clumps: [number, number, number, number, string][] = [
    [-38.53, -10.085, 3.059, 4.118, '#788544'],
    [-36.174, -9.857, 2.191, 3.563, '#9e9357'],
    [-30.694, -9.682, 2.112, 3.238, '#808c55'],
    [-13.78, -10.864, 2.365, 2.518, '#786947'],
    [-11.809, -8.01, 2.904, 3.513, '#486541'],
    [-10.859, -6.719, 2.345, 3.949, '#5b7036'],
    [-8.284, -9.675, 3.349, 3.981, '#475f41'],
    [-7.064, -9.77, 2.932, 4.261, '#58793d'],
    [-6.053, -7.532, 1.773, 2.173, '#94503e'],
    [-5.91, -10.434, 2.246, 2.761, '#afa478'],
    [9.126, -10.513, 2.944, 3.037, '#577049'],
    [9.142, -8.375, 2.659, 3.451, '#698246'],
    [9.531, -6.231, 3.327, 4.354, '#647049'],
  ]
  for (const [u, v, wide, h, colour] of clumps) {
    const [x, z] = f(u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.061, z], wide, h, foliage(colour), {
        seed: u + v,
        size: 0.613,
        cards: u > 0 ? 242 : 156,
      })
    )
  }
  for (const [u, v] of [
    [4.544, -8.614],
    [4.832, -9.283],
    [8.581, -8.868],
    [-6.446, -4.362],
    [-7.436, -3.15],
  ])
    shrub(k, ...f(u, v), 1.045, '#557443')
}

function drives(k: Kit) {
  pave(
    k,
    [
      f(4.566, -12.61),
      f(8.431, -12.541),
      f(8.84, -9.099),
      f(9.185, -0.032),
      f(0.106, -0.026),
      f(0.253, -5.747),
      f(2.798, -6.945),
      f(4.988, -9.26),
    ],
    0.008,
    'asphalt:#9a8e80'
  )
  // The hedge and roadside trees obscure the drives further north.
  // Estimate the openings at the door ends of the pairs.
  pave(
    k,
    [
      f(-34.8, -13.42),
      f(-31.86, -13.35),
      f(-32.436, -6.924),
      f(-35.475, -2.913),
      f(-35.49, -0.75),
      f(-39.17, -0.71),
      f(-39.15, -5.18),
      f(-35.21, -8.33),
    ],
    0.008,
    'gravel:#766857',
    gravelUV
  )
  for (const [u, w] of [
    [-24.739, 3.823],
    [-18.833, 3.916],
    [-5.004, 3.509],
  ]) {
    const v = -12.706 + u * 0.022
    pave(k, [f(u, v), f(u + w, v + 0.086), f(u + w, 0.032), f(u, 0.032)], 0.008, 'gravel:#766857', gravelUV)
  }
}

export default {
  *paint(k) {
    drives(k)
    parkedCar(k, car)
    yield
    garden(k)
    lantern(k)
  },
} satisfies Place
