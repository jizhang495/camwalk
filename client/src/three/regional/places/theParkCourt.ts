import type { Vec2 } from '../../../geo'
import { bistro } from '../../blocks/displayJoinery'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { stripe, yellow } from '../yardParts'
import { bins, hedges, posts, tables, westCourt } from './plans/theParkCourt'

const flags = 'flags:#c1b8af',
  iron = 'metal:#34353a',
  steel = 'metal:#c1beb8'
const kerb: Vec2[] = [
  [27.557, 4.151],
  [20.851, 4.488],
  [19.324, 5.921],
  [20.269, 20.467],
]
const paving = 0.067

function terrace(k: Kit) {
  pave(k, [...kerb, [23.443, 20.462], [22.538, 7.91], [27.553, 7.636]], 0.016, 'asphalt:#797470')
  pave(
    k,
    [[-0.026, -0.043], [27.557, -0.043], ...kerb, [-3.199, 20.496], [-3.201, 17.951], [-0.024, 17.934]],
    paving,
    flags
  )
  // Dark bands in the paving run past the doors and the return wall.
  for (const [x, z, u, v] of [
    [0.218, 17.291, 19.901, 17.291],
    [19.03, 4.512, 19.999, 17.41],
    [0.12, 7.293, 18.993, 7.293],
    [12.261, 0.05, 12.261, 4.637],
  ]) {
    stripe(
      k,
      [
        [x, z],
        [u, v],
      ],
      [0, Math.hypot(x - u, z - v)],
      0,
      { y: 0.076, finish: 'aggregate:#867d75', wide: 0.317 }
    )
  }
  for (let j = 1; j < kerb.length; j++) {
    const [x, z] = kerb[j - 1],
      [u, v] = kerb[j],
      d = Math.hypot(u - x, v - z)
    stripe(k, [kerb[j - 1], kerb[j]], [0, d], 0, { y: 0.083, finish: 'concreteBlock:#a69b90', wide: 0.162 })
    for (const r of [-0.336, -0.561])
      stripe(k, [kerb[j - 1], kerb[j]], [0, d], r, { y: 0.025, finish: yellow, wide: 0.084 })
  }
  for (const [l, r, b, f] of [
    [1.634, 10.861, 11.551, 16.837],
    [8.329, 11.318, 1.383, 4.332],
  ])
    pave(
      k,
      [
        [l, b],
        [r, b],
        [r, f],
        [l, f],
      ],
      0.081,
      'matte:#635444'
    )
  for (const line of hedges) hedge(k, line, 1.025, 0.733, '#687332')
}

function fittings(k: Kit) {
  for (const [i, [x, z]] of posts.entries()) {
    rigid(k, k.ground(x, z), () => {
      const last = i === posts.length - 1
      k.cyl(x, 0.504, z, 0.074, 0.078, 0.991, last ? steel : iron, 7)
      if (!last)
        for (let j = 0; j < 4; j++) k.cyl(x, 0.837 + j * 0.039, z, 0.079, 0.081, 0.029, 'light:#f0ddaa', 7)
    })
  }
  for (const [i, [x, z]] of bins.entries()) {
    rigid(k, k.ground(x, z), () => {
      const metal = i ? steel : 'metal:#18604e'
      k.cyl(x, 0.438, z, 0.223, 0.217, 0.754, metal, 9)
      k.cyl(x, 0.891, z, 0.211, 0.217, 0.171, iron, 9)
      k.cyl(x, 1.005, z, 0.168, 0.243, 0.094, metal, 9)
      for (const s of [-1, 1]) k.box(x + s * 0.188, 0.879, z, 0.067, 0.207, 0.202, metal)
    })
  }
  for (const [x, z, a] of tables)
    rigid(k, k.ground(x, z) + paving, () => k.at(x, 0, z, a, () => bistro(k, steel, 'metal:#9b8b79')))
}

export default {
  *paint(k) {
    k.at(...westCourt, () => terrace(k))
    yield
    k.at(...westCourt, () => fittings(k))
  },
} satisfies Place
