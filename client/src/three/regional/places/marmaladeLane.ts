import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { onGround as stand } from '../brickWalls'
import { homes } from '../marmaladeHomes'
import type { Place } from '../placePainters'
import { alongParts, hedge, pave, pitched, shrub } from '../placeParts'
import { frameAt } from '../solidSpans'
import { plot } from '../yardPlan'
import {
  back,
  cedar,
  cedarYaw,
  chairs,
  dividers,
  gardens,
  gate,
  grahamWall,
  lamps,
  pumps,
  seats,
  starrWall,
  stores,
  storeYaw,
} from './plans/marmaladeLane'

// The public walking route, as described by the residents. Site notes
// and seven gallery views are filed under the Common House, w647065055.
const iron = 'metal:#45494b',
  steel = 'metal:#b9b9ac',
  wood = 'weatheredOak:#bc8c58',
  oak = 'weatheredOak:#98673e',
  shadow = 'stock:#a6b5d0:#60574f:1',
  stone = 'castConcrete:#c7bcac',
  pavers = 'flags:#d6cebd'
const leaves = ['#556c38', '#71843d', '#658546', '#635832']

// Each air-source unit sits in a brick-sided enclosure. The grid is
// open so that the edge of the fan remains visible at walking height.
function heatPump(k: Kit) {
  k.box(0, 1.23, 0, 1.295, 0.103, 1.373, stone)
  for (const s of [-1, 1]) k.box(s * 0.556, 0.516, 0, 0.131, 1.35, 1.32, shadow)
  k.box(0, 0.107, 0, 1.05, 0.224, 1.286, 'castConcrete:#887d72')
  k.box(0, 0.633, 0.076, 0.919, 0.802, 0.641, 'metal:#94928a')
  k.cyl(-0.022, 0.632, 0.421, 0.333, 0.333, 0.06, 'metal:#333334', 24, Math.PI / 2)
  for (let j = 0; j < 4; j++)
    k.box(-0.021, 0.632, 0.467, 0.624, 0.055, 0.027, 'metal:#545553', 0, 0, (j * Math.PI) / 4)
  k.cyl(-0.021, 0.632, 0.489, 0.059, 0.059, 0.036, steel, 10, Math.PI / 2)
  for (let i = 0; i <= 14; i++) k.box((i - 7) * 0.069, 0.667, 0.619, 0.009, 1.017, 0.012, iron)
  for (let j = 0; j <= 15; j++) k.box(0, 0.174 + j * 0.067, 0.62, 1.008, 0.008, 0.013, iron)
}

function* thresholds(k: Kit) {
  for (const [i, { at, yaw }] of pumps.entries()) {
    stand(k, at, yaw, () => heatPump(k))
    const p = frameAt(at, yaw)
    const walk = i < 7 ? 2.837 : i < 18 ? 2.308 : 3.817
    const x = i === 4 ? 4.986 : i === 18 || i === 23 ? 4.901 : 3.583
    pave(k, plot(p(x, walk / 2 - 0.936), yaw, 2.053, walk), -0.021, pavers)
    pave(k, plot(p(1.573, 0.12), yaw, 1.608, 1.89), -0.017, 'soil:#655549')
    for (let j = 0; j < 3; j++)
      shrub(
        k,
        ...p(1.069 + j * 0.423, 0.232 + 0.167 * Math.sin(i + j)),
        0.437 + 0.16 * Math.cos(i * 7 + j),
        leaves[(i + j) % 4]
      )
    yield
  }
}

function nameplate(k: Kit, name: string) {
  for (const s of [-1, 1]) k.box(s * 0.941, 0.356, 0, 0.063, 0.938, 0.071, iron)
  k.box(0, 0.682, 0, 1.826, 0.276, 0.056, 'enamel:#e7e5d9')
  k.sign(0, 0.687, 0.037, 1.679, 0.226, name, '#ece9dc', '#27282a', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
  })
}

function store(k: Kit, w: number, d: number, court: boolean) {
  k.box(0, 1.036, 0, w, 2.462, d, shadow)
  k.box(0, 2.317, 0, w + 0.058, 0.141, d + 0.081, court ? steel : 'weatheredOak:#68543e')
  k.box(0, 2.381, 0, w - 0.147, 0.089, d - 0.097, 'foliage:#777843')
  // Slatted doors on the western stores. Steel mesh on the smaller
  // green-roofed store beside the Common House.
  const tint = court ? steel : wood
  for (const s of [-1, 1]) {
    k.at(s * (w / 2 - 0.061), 0, 0, (Math.PI / 2) * s, () => {
      k.box(0, 1.152, 0.066, d * 0.774, 2.214, 0.039, iron)
      for (let j = -7; j <= 7; j++)
        k.box(j * d * 0.051, 1.161, 0.099, court ? 0.027 : d * 0.042, 2.176, 0.046, tint)
      for (let j = 0; j < 5; j++) k.box(0, 0.246 + j * 0.458, 0.122, d * 0.774, 0.034, 0.047, tint)
    })
  }
  const n = Math.floor(w / 0.248)
  for (let i = 1; i < n; i++)
    for (const j of [0, 1, 2, 3]) {
      const x = (i / n - 0.5) * w + (j % 2) * 0.099
      panel(k, x, 1.464 + j * 0.187, d / 2 + 0.012, 0.142, 0.092, '#3f3934')
    }
}

function gableStore(k: Kit) {
  k.box(0, 1.057, 0, 4.642, 2.452, 5.34, shadow)
  k.box(0, 1.407, 0, 4.668, 0.696, 5.359, 'stock:#fff6e3:#c9ac87:1')
  pitched(k, {
    w: 2.32,
    d: 2.67,
    ridge: 3.946,
    eaves: 2.332,
    wall: wood,
    trim: iron,
    finish: 'slate:#727880',
    over: 0.052,
    verge: 0.068,
  })
  for (let i = 0; i < 2; i++) {
    k.at((i ? 1 : -1) * 2.332, 0, 0, ((i ? 1 : -1) * Math.PI) / 2, () => {
      k.box(0, 1.077, 0.024, 1.981, 2.336, 0.078, oak)
      for (let j = -9; j <= 9; j++) k.box(j * 0.104, 1.133, 0.069, 0.064, 2.254, 0.066, wood)
      k.box(0.054, 1.085, 0.138, 0.032, 0.208, 0.048, steel)
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++)
          for (let r = 0; r < 3; r++)
            k.box(
              s * (1.187 + j * 0.339 + (r % 2) * 0.123),
              0.678 + r * 0.185,
              0.042,
              0.126,
              0.089,
              0.12,
              '#a79885'
            )
    })
  }
}

function* storesAndGates(k: Kit) {
  for (const [i, [p, w, d]] of stores.entries()) {
    stand(k, p, storeYaw, () => store(k, w, d, i === 2))
    yield
  }
  // The ridge runs from the white gable towards Starr End.
  stand(k, cedar, cedarYaw - Math.PI / 2, () => gableStore(k))
  yield
  for (const [line, h] of [
    [grahamWall, 0.531],
    [starrWall, 2.01],
  ] as const) {
    yield* alongParts(k, line, 2.547, (w) => {
      k.box(0, h / 2 - 0.076, 0, w + 0.017, h + 0.135, 0.207, shadow)
      k.box(0, h, 0, w + 0.021, 0.077, 0.244, 'stock:#959fac')
    })
  }
  stand(k, [621.405, -3489.683], -1.449, () => nameplate(k, 'GRAHAM ROAD'))
  stand(k, [702.529, -3502.827], cedarYaw, () => nameplate(k, 'STARR END'))
  yield
  for (const line of dividers) {
    yield* alongParts(k, line, 2.443, (w) => {
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.035), 0.548, 0, 0.062, 1.425, 0.091, wood)
      for (let j = 0; j < 13; j++)
        k.box(0, 0.098 + j * 0.094, 0.046, w, 0.068, 0.036, j % 3 ? wood : 'weatheredOak:#ad8055')
    })
  }
}

// Newer residents' photos show planting, chairs and cable drums on
// the plaza. The low brick seats in the earlier views still define
// its edges. Leave the middle open all the way down the Lane.
function* furnishings(k: Kit) {
  for (const [i, [p, yaw, w]] of seats.entries()) {
    stand(k, p, yaw, () => {
      k.box(0, 0.172, 0, w, 0.49, 0.397, shadow)
      for (let j = 0; j < 2; j++) k.box(-w * 0.087, 0.458, 0.21 * (j - 0.5), w * 0.766, 0.061, 0.197, wood)
    })
    const at = frameAt(p, yaw)
    pave(k, plot(at(0.058, -0.613), yaw, w - 0.173, 0.798), -0.014, 'soil:#5f5042')
    for (let n = -1; n <= 1; n++)
      shrub(k, ...at(n * w * 0.24, -0.678), 0.648 + 0.138 * Math.sin(i + n), leaves[(n + i + 1) % 4])
    yield
  }
  for (const p of lamps)
    stand(k, p, 0, () => {
      k.cyl(0, 0.395, 0, 0.073, 0.075, 0.996, iron, 9)
      k.cyl(0, 0.829, 0, 0.074, 0.074, 0.082, 'light:#f4eacc', 9)
      k.cyl(0, 0.921, 0, 0.071, 0.084, 0.103, iron, 9)
    })
  yield
  for (const [i, p] of chairs.entries()) {
    stand(k, p, i * 0.85, () => {
      for (const y of [0.066, 0.733]) k.cyl(0, y, 0, 0.573, 0.573, 0.066, wood, 20)
      k.cyl(0, 0.395, 0, 0.287, 0.287, 0.633, oak, 14)
      for (const s of [-1, 1])
        k.at(s * 0.753, 0, 0, (s * Math.PI) / 2, () => {
          for (const x of [-0.176, 0.176])
            for (const z of [-0.179, 0.177]) k.box(x, 0.189, z, 0.031, 0.546, 0.031, iron)
          for (let j = -2; j <= 2; j++) k.box(0, 0.451, j * 0.093, 0.434, 0.035, 0.077, wood)
          for (const x of [-0.176, 0.176]) k.box(x, 0.671, 0.201, 0.026, 0.527, 0.027, iron)
          for (let j = 0; j < 3; j++) k.box(0, 0.702 + 0.073 * j, 0.202, 0.449, 0.062, 0.04, wood)
        })
    })
    yield
  }
}

function* garden(k: Kit) {
  const f = frameAt([673.7, -3465.8], Math.atan2(3, 17.7))
  // The shared terrace is visible beyond the gate.
  pave(k, [f(0, 0), f(17.85, 0), f(17.85, 4.891), f(0, 4.891)], -0.028, 'flags:#d0c5ae')
  pave(
    k,
    [f(6.118, 4.843), f(7.726, 4.843), [689.237, -3443.364], [687.928, -3443.064]],
    -0.029,
    'aggregate:#e0c599'
  )
  yield* alongParts(k, gate, 4, (w) => {
    k.box(0, 0.635, 0, w, 1.506, 0.056, oak)
    for (let j = 0; j < 34; j++) k.box((j / 34 - 0.483) * w, 0.659, -0.037, 0.077, 1.532, 0.048, wood)
    k.box(0, 1.426, 0, w + 0.044, 0.086, 0.139, wood)
    k.box(-0.136, 0.952, -0.07, 0.044, 0.165, 0.062, iron)
  })
  for (let i = 1; i < gardens.length; i++) {
    hedge(k, gardens.slice(i - 1, i + 1), 1.215, 0.344, leaves[i % 4])
    yield
  }
  // Raised planting beds and the two old oaks are visible above
  // the private edge on the south side.
  for (let i = 0; i < 4; i++) {
    const p: Vec2 = [652.93 + i * 2.344, -3438.842 - 0.514 * i],
      a = 0.186
    stand(k, p, a, () => {
      k.box(0, 0.138, 0, 1.597, 0.466, 5.114, oak)
      k.box(0, 0.365, 0, 1.428, 0.023, 4.986, 'soil:#654a39')
    })
    const at = frameAt(p, a)
    for (let j = 0; j < 6; j++)
      shrub(k, ...at(0.298 * (j % 2 ? 1 : -1), 0.749 * (j - 2.5)), 0.924, leaves[(i + j) % 4])
    yield
  }
}

function* paving(k: Kit) {
  // Narrow paved terraces and the wider central square step out from
  // the south-facing garden doors of the Topper Street homes.
  for (let i = 0; i < 11; i++) {
    const x = i * 6.14
    pave(
      k,
      [back(x, 0), back(x + 6.14, 0), back(x + 6.14, 2.168), back(x, 2.168)],
      -0.032,
      'herringbone:#c1b498'
    )
  }
  pave(
    k,
    [
      back(15, 2.145),
      back(65.34, 2.145),
      [688.513, -3487.482],
      [680.39, -3480.4],
      [662.639, -3484.49],
      [645.783, -3479.37],
      [640.651, -3479.38],
    ],
    -0.029,
    pavers
  )
  pave(
    k,
    [
      [670.83, -3485.151],
      [686.386, -3487.3],
      [688.231, -3483.93],
      [685.836, -3479.6],
      [671.798, -3477.279],
    ],
    -0.025,
    'setts:#d0c5b3'
  )
  pave(
    k,
    [
      [688.963, -3506.6],
      [702.525, -3508.313],
      [705.061, -3493.329],
      [688.847, -3490.879],
    ],
    -0.026,
    'aggregate:#d0c8b9'
  )
  yield
  for (const i of [2, 3, 5, 6, 7, 8]) {
    const x = 6.14 * i + 3.56
    for (let j = -1; j <= 1; j++)
      shrub(
        k,
        ...back(x + j * 0.761, 2.934 + 0.191 * Math.sin(j + i)),
        0.822 + 0.15 * Math.sin(i),
        leaves[(j + i) % 4]
      )
    yield
  }
}

export default {
  homes,
  ribbon(k, f, index, { point, d, half }) {
    const lane = f.id === 'w668066637' && index > 0
    const w = lane ? 1.679 : half
    const material = lane ? 'asphalt:#787574' : 'flags:#dad1bf'
    const n = Math.ceil(d / 3.394)
    for (let i = 0; i < n; i++) {
      const a = i / n,
        b = (i + 1) / n,
        y = lane ? -0.013 : -0.011
      const p = point(a, -w, y),
        q = point(a, w, y),
        r = point(b, w, y),
        s = point(b, -w, y)
      k.tri(p, q, r, material)
      k.tri(p, r, s, material)
    }
  },
  *paint(k) {
    yield* paving(k)
    yield* thresholds(k)
    yield* storesAndGates(k)
    yield* furnishings(k)
    yield* garden(k)
  },
} satisfies Place
