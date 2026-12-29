import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { cycle } from '../madingleyFurniture'
import { kerb, lip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { paintYard } from '../yardParts'
import plan, {
  bay,
  cars,
  exit,
  first,
  gate,
  last,
  light,
  notice,
  pitch,
  pylon,
  reader,
  reflector,
  yaw,
} from './plans/civilParking'

const pale = 'enamel:#d6d7d2',
  steel = 'metal:#989d9c',
  dark = 'enamel:#323538',
  red = 'enamel:#bd2739',
  white = 'marking:#ebe8d9'

// The flare meets w4195855 on both sides. Split around the existing asphalt
// of w502369625 after the bend so the bays add only the missing width.
function approach(k: Kit) {
  const west = [
    exit(1.95, -9.4),
    exit(1.89, -6.66),
    exit(2.06, -5.28),
    exit(2.45, -4.21),
    exit(3.07, -3.42),
    exit(4.15, -2.75),
    exit(5.29, -2.49),
    exit(6.3, -2.45),
    bay(0, -2.45),
    bay(last, -2.45),
  ]
  const east = [
    exit(2.77, 11.8),
    exit(2.45, 7.6),
    exit(2.46, 6.74),
    exit(2.54, 5.9),
    exit(2.75, 5.18),
    exit(3.1, 4.55),
    exit(3.58, 4.03),
    exit(4.36, 3.58),
    exit(5.32, 3.34),
    exit(8.3, 3.38),
    bay(first, 3.9),
    bay(first, 9.1),
    bay(last, 9.1),
  ]
  pave(
    k,
    [
      ...west,
      bay(last, -1.72),
      bay(0.14, -1.72),
      bay(0.14, 1.72),
      bay(last, 1.72),
      ...east.slice().reverse(),
      exit(2.42, 11.8),
      exit(1.58, 0),
      exit(1.61, -9.4),
    ],
    -0.009,
    'asphalt:#b4aaa1'
  )
  pave(
    k,
    [exit(-1.45, -1.96), exit(7.35, -1.96), exit(7.35, -1.31), exit(-1.45, -1.31)],
    -0.004,
    'asphalt:#c4a695'
  )
  terrain(k, () => {
    const verge = (line: Vec2[], side: 1 | -1) => {
      const edge = { line, lift: line.map(() => 1) }
      kerb(k, edge, side, false, 'pavement:#c7bda7')
      lip(k, edge, side, 0.36, -0.06, 'grass:#7d954e')
    }
    verge(west, -1)
    verge(east, 1)
    stripe(k, [bay(first, 4.2), bay(last, 4.2)], 0, 0.06, white)
    for (let s = first; s <= last; s += pitch) stripe(k, [bay(s, 4.23), bay(s, 8.9)], 0, 0.065, white)
    stripe(k, [exit(10.82, gate), bay(0, gate), bay(last, gate)], 0, 0.085, white)
    cycle(k, ...exit(8.15, -1.65), yaw)
    stripe(k, [exit(9.45, -1.23), exit(9.45, -2.1)], 0, 0.075, white)
    stripe(k, [exit(9.2, -1.82), exit(9.45, -2.1), exit(9.7, -1.82)], 0, 0.075, white)
    for (const [x, z] of [exit(5.05, 0.48), exit(3.12, -2.3)])
      k.at(x, 0, z, yaw, () => {
        k.box(0, -0.007, 0, 0.49, 0.014, 0.54, 'metal:#634f42')
        k.box(0, 0, 0, 0.44, 0.008, 0.49, 'metal:#947362')
      })
    const [drainX, drainZ] = exit(3.82, 3.6)
    k.at(drainX, 0, drainZ, yaw + 0.53, () => {
      k.box(0, -0.01, 0, 0.36, 0.02, 0.45, dark)
      for (let i = -3; i <= 3; i++) k.box(0, 0.002, i * 0.061, 0.36, 0.009, 0.027, 'metal:#725c4d')
    })
  })
}

function upright(k: Kit, [x, z]: Vec2, angle: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle, draw))
}

function signs(k: Kit) {
  upright(k, pylon, yaw, () => {
    const ink = '#212526',
      font = 'Arial,sans-serif'
    k.box(0, 0.03, 0, 0.44, 0.12, 0.17, dark)
    k.box(0, 0.74, 0, 0.48, 1.32, 0.18, 'stone:#efe9dd')
    k.box(0, 2.12, 0, 0.49, 1.44, 0.18, 'enamel:#82979e')
    k.sign(0, 2.66, 0.094, 0.43, 0.108, 'Car Park 2', 'transparent', ink, 0, { font, height: 0.64 })
    k.sign(0, 2.54, 0.094, 0.43, 0.108, 'Deliveries', 'transparent', ink, 0, { font, height: 0.64 })
    k.sign(0, 1.64, 0.094, 0.35, 0.34, 'P', ink, '#f6f6ee', 0, { font, border: true })
    // Small van pictogram on the upper plaque.
    k.box(0, 2.16, 0.093, 0.35, 0.34, 0.01, pale)
    k.box(0, 2.16, 0.099, 0.32, 0.31, 0.01, 'enamel:' + ink)
    k.box(0.034, 2.17, 0.106, 0.17, 0.097, 0.008, pale)
    k.box(-0.086, 2.156, 0.106, 0.071, 0.07, 0.008, pale)
    k.box(-0.086, 2.171, 0.111, 0.043, 0.026, 0.006, dark)
    for (const x of [-0.085, 0.076]) k.cyl(x, 2.12, 0.111, 0.022, 0.022, 0.01, pale, 8, Math.PI / 2)
  })
  upright(k, notice, -0.55, () => {
    for (const x of [-0.19, 0.19]) k.box(x, 0.38, -0.035, 0.033, 0.88, 0.045, steel)
    k.box(0, 0.72, 0, 0.5, 0.24, 0.03, 'enamel:#14669f')
    k.sign(0, 0.72, 0.019, 0.49, 0.235, 'Exit Only', '#14669f', '#f4f5ee', 0, {
      font: 'Arial,sans-serif',
      height: 0.47,
    })
  })
  upright(k, reflector, yaw, () => {
    k.box(0, 0.32, 0, 0.064, 0.76, 0.044, steel)
    k.box(0, 0.725, 0, 0.105, 0.11, 0.05, dark)
    for (const side of [-1, 1]) k.box(side * 0.03, 0.725, 0.027, 0.025, 0.11, 0.008, pale, 0, 0, -side * 0.4)
  })
}

function barrier(k: Kit) {
  upright(k, reader, yaw, () => k.box(0, 0.27, 0, 0.15, 0.66, 0.17, steel))
  terrain(k, () => {
    const [x, z] = exit(8.82, gate)
    k.at(x, 0, z, yaw, () => {
      k.box(0, 0.034, 0, 0.48, 0.132, 4, dark)
      for (const side of [-1, 1]) {
        k.box(0, 0.052, side * 2, 0.14, 0.036, 0.009, pale)
        for (let i = -5; i <= 5; i++) k.box(side * 0.24, 0.054, i * 0.368, 0.009, 0.034, 0.075, pale)
      }
    })
  })
  for (const rear of [false, true])
    upright(k, exit(rear ? 10.5 : 7.14, gate), yaw, () => {
      k.box(0, 0.125, 0, 0.28, 0.068, 0.34, dark)
      k.box(0, 0.517, 0, 0.24, 0.737, 0.31, steel)
      k.box(0, 0.904, 0, 0.248, 0.036, 0.314, red)
      k.box(0, 0.95, 0, 0.25, 0.058, 0.318, pale)
      k.box(0, 0.986, 0, 0.224, 0.016, 0.29, steel)
      for (const side of [-1, 1]) {
        k.box(0, 0.52, side * 0.158, 0.173, 0.67, 0.009, 'metal:#adb0ae')
        k.box(-0.08, 0.734, side * 0.164, 0.009, 0.12, 0.007, dark)
      }
      k.cyl(0.124, 0.92, 0, 0.096, 0.096, 0.1, dark, 10, 0, 0, Math.PI / 2)
      // Both booms stay raised above their cabinets. Alternate reflective bands
      // on the front arm and leave the thinner, more distant one white.
      const strips = rear ? 1 : 17,
        step = ((rear ? 5.7 : 5.4) - 0.92) / strips
      if (!rear)
        for (const y of [2.15, 4.24]) {
          const x = 0.16 - (y - 0.92) * 0.042
          k.cyl(x - 0.049, y, 0, 0.038, 0.038, 0.048, dark, 8, 0, 0, Math.PI / 2)
          k.cyl(x - 0.069, y, 0.018, 0.031, 0.031, 0.046, red, 8, Math.PI / 2)
        }
      for (let i = 0; i < strips; i++) {
        const a = i * step,
          b = a + step
        k.rod(
          0.16 - a * 0.042,
          0.92 + a,
          0,
          0.16 - b * 0.042,
          0.92 + b,
          0,
          rear ? 0.027 : 0.036,
          rear || i % 2 ? pale : red,
          6
        )
      }
    })
}

// Venables shows loose low growth along both kerbs, separate from the
// straighter hedge behind the cars. Keep the low yellow-green edge below
// the face of the notice and leave the cycle side of the island clear.
function* beds(k: Kit) {
  for (const [name, line, depth, height] of plan.walls) {
    if (name === 'row')
      thicket(k, line.slice().reverse(), depth, height, {
        core: ['#807343', '#736639', '#927542'],
        tints: ['#d8ac6c', '#cfa465', '#b3be83'],
        rough: 0.07,
        sprays: 5,
        size: 0.46,
      })
    else
      thicket(k, line, depth, height, {
        core: ['#60733f', '#526933', '#69814a'],
        tints: ['#b0be78', '#97ac75', '#a7bf87', '#81975e'],
        rough: name === 'west' ? 0.14 : 0.23,
        sprays: 8,
        size: 0.5,
      })
    yield
  }
  thicket(k, [exit(10.85, 4.52), exit(8.2, 4.21), exit(6.78, 4.83), exit(6.2, 6.44)], 1.07, 0.44, {
    core: ['#859038', '#76853d'],
    tints: ['#c7cd72', '#c9c46a', '#bfc875'],
    rough: 0.18,
    size: 0.32,
    sprays: 13,
  })
  thicket(k, [exit(6.62, 7.01), exit(6.21, 8.75), exit(5.67, 11.72)], 1.8, 0.66, {
    core: ['#5d7437', '#637c43'],
    rough: 0.27,
    size: 0.47,
    sprays: 8,
  })
  yield

  // Small groups of daisies on the mown verge at the foot of the pylon.
  const rand = rng(7723378)
  for (const [s, r, n] of [
    [5.2, -4.84, 8],
    [5.73, -3.69, 6],
    [6.32, -3.19, 9],
    [6.78, -4.71, 11],
    [7.3, -5.8, 8],
  ]) {
    for (let i = 0; i < n; i++) {
      const [x, z] = exit(s + rand(0.59) - 0.295, r + rand(0.72) - 0.36)
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, -0.066, z], 0.109, 0.14, '#90ae56', { seed: i, cards: 4 })
        for (let j = 0; j < 3; j++) {
          const u = x + rand(0.14) - 0.07,
            v = z + rand(0.14) - 0.07
          const y = 0.02 + rand(0.035),
            d = 0.011 + rand(0.009)
          k.tri([u - 0.004, -0.066, v], [u + 0.004, -0.066, v], [u, y, v], 'matte:#648335')
          k.tri([u - d, y, v], [u, y + d * 0.45, v + d], [u + d, y, v], 'matte:#f5eedb')
          k.tri([u + d, y, v], [u, y + d * 0.69, v - d], [u - d, y, v], 'matte:#eee4c3')
        }
      })
    }
  }
}

export default {
  *paint(k) {
    approach(k)
    yield
    barrier(k)
    signs(k)
    yield
    upright(k, light, yaw, () => {
      k.cyl(0, 2.13, 0, 0.028, 0.057, 4.42, 'metal:#555756', 8)
      k.box(0, 4.34, 0, 0.58, 0.04, 0.047, dark)
      for (const side of [-1, 1]) {
        k.box(0.22 * side, 4.35, 0, 0.32, 0.067, 0.2, dark)
        k.box(0.22 * side, 4.391, 0, 0.274, 0.018, 0.164, dark)
        k.box(0.22 * side, 4.31, 0, 0.273, 0.018, 0.16, '#e8e4d2')
      }
    })
    yield* paintYard(k, { cars })
    yield* beds(k)
  },
} satisfies Place
