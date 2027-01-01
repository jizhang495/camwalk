import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { clump } from '../plants'
import { stand } from './parkerFurniture'
import { hedge, pave } from './placeParts'
import { blocks, gardenSeat, screens, porches } from './places/plans/renardRiverside'

const [first, , , , last, westEnd, charger, north] = blocks
const westCourt = westEnd.at
const westGarden = westEnd.park
const chargerCourt = charger.at
const chargerGarden = charger.park
const northCourt = north.at
const porch = porches[3].at

function brickCourt(k: Kit, ring: Vec2[], yaw: number) {
  const u = Math.cos(yaw)
  const v = Math.sin(yaw)
  pave(k, ring, -0.017, 'herringbone:#dfdcd3', ([x, z]) => [x * u - z * v, z * u + x * v])
}

// Long summer grass sits just outside the black estate rail.
function margin(k: Kit, block: typeof first, start: number, end: number, d: number) {
  for (let i = 0; start + i * 1.405 < end; i++) {
    const u = start + i * 1.405
    for (const side of [0, 1]) {
      const at = block.park(u + side * 0.645, d + side * 0.792 + 0.31 * Math.sin(i * 1.89))
      stand(k, at, block.backYaw, () => {
        const height = 0.518 + 0.163 * Math.sin(i * 0.621 + side)
        const seed = 53 * i + side
        clump(k, [0, 0, 0], height, 1.046, i % 3 ? '#b3a865' : '#938d46', { cards: 8, seed })
        clump(k, [0.519, 0, 0.137], height * 0.672, 0.765, '#a29652', {
          cards: 6,
          spikes: true,
          seed: seed + 7,
        })
      })
    }
  }
}

function gardens(k: Kit) {
  // Two low brick walls flank the path beside No. 54. Continue between
  // them and turn out at the sitting area. There is no gate across it.
  pave(
    k,
    [
      porch(-10.702, 2.573),
      porch(-9.365, 2.573),
      porch(-9.365, -26.634),
      porch(-7.056, -26.634),
      porch(-7.056, -28.994),
      porch(-10.702, -28.994),
    ],
    -0.011,
    'flags:#e5dec6'
  )
  const brick = 'brick:#b2654b:#cda68b'
  for (const { at, span, into } of screens) {
    const w = span - 0.218
    stand(k, at, porches[3].yaw, () => {
      for (const x of [-span / 2, span / 2]) {
        k.box(x, 0.401, 0, 0.241, 1.267, 0.241, brick)
        k.box(x, 1.051, 0, 0.269, 0.062, 0.268, '#b06851')
      }
      k.box(0, 0.132, 0, w, 0.487, 0.191, brick)
      for (const y of [0.393, 0.912]) k.box(0, y, 0, w, 0.033, 0.037, 'metal:#454741')
      const n = Math.ceil(w / 0.126)
      for (let i = 1; i < n; i++) k.box(w * (i / n - 0.5), 0.651, 0, 0.021, 0.508, 0.022, 'metal:#454741')
    })
    hedge(k, [at, into], 0.885, 0.553, '#598039')
  }
  stand(k, gardenSeat, charger.backYaw, () => seat(k))
  hedge(k, [chargerGarden(-11.836, -0.911), chargerGarden(-11.836, 4.178)], 0.533, 0.505, '#60843b')
  hedge(k, [chargerGarden(0.486, 3.28), chargerGarden(8.491, 3.28)], 0.498, 0.69, '#668341')
}

// A high curved back, radiating slats and square grey planters mark
// the pale bench in the views from 60 and 68 Charger Road.
function seat(k: Kit) {
  const wood = 'matte:#bca777'
  for (const s of [-1, 1]) {
    for (const z of [-0.226, 0.226]) k.box(s * 0.961, 0.239, z, 0.065, 0.678, 0.069, wood)
    k.box(s * 0.96, 0.605, 0, 0.085, 0.056, 0.576, wood)
    const x = s * 1.327
    k.box(x, 0.201, 0, 0.507, 0.547, 0.513, '#66655d')
    k.box(x, 0.478, 0, 0.467, 0.027, 0.471, '#544532')
    clump(k, [x, 0.494, 0], 0.451, 0.357, s > 0 ? '#8a9a4c' : '#977c53', {
      cards: 15,
      spikes: true,
      seed: s + 14,
    })
  }
  for (const z of [-0.165, 0.001, 0.167]) k.box(0, 0.463, z, 2.011, 0.067, 0.151, wood)
  for (const y of [0.568, 0.755]) k.box(0, y, -0.22, 1.965, 0.046, 0.047, wood)
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.157
    const y = 0.778 + 0.205 * Math.cos(x * Math.PI * 0.529)
    k.rod(x * 0.89, 0.529, -0.248, x, y, -0.272, 0.026, wood, 5)
    if (i < 6)
      k.rod(
        x,
        y,
        -0.272,
        x + 0.157,
        0.778 + 0.205 * Math.cos((x + 0.157) * Math.PI * 0.529),
        -0.272,
        0.046,
        wood,
        6
      )
  }
}

export function* renardGardens(k: Kit) {
  // Keep the route at the centre of each court on the mapped surface.
  brickCourt(
    k,
    [
      westCourt(-1.729, 15.429),
      westCourt(-1.729, 1.159),
      westCourt(-0.976, -0.011),
      westCourt(24.757, -0.011),
      westCourt(30.221, -2.587),
      westCourt(47.827, -3.962),
      last.at(-1.256, -0.019),
      last.at(-1.256, 10.097),
      westCourt(12.577, 14.444),
    ],
    westEnd.yaw
  )
  hedge(k, [westCourt(2.117, 12.972), westCourt(19.814, 11.723)], 0.472, 0.852, '#89643c')
  hedge(k, [westGarden(0.809, 3.558), westGarden(15.582, 3.558)], 0.464, 0.529, '#658141')
  yield
  brickCourt(
    k,
    [
      chargerCourt(-6.201, 14.109),
      chargerCourt(-6.201, 1.131),
      chargerCourt(-1.53, -0.013),
      chargerCourt(24.015, -0.013),
      porch(-12.45, 2.422),
      porch(-7.179, 2.41),
      porch(-7.179, -0.01),
      porch(7.371, -0.016),
      northCourt(-3.412, -0.013),
      northCourt(26.424, -0.013),
      northCourt(26.424, 12.976),
      chargerCourt(33.24, 14.786),
    ],
    charger.yaw
  )
  for (const x of [-11.367, -6.491, -2.964, 3.112, 6.879])
    pave(
      k,
      [porch(x, 3.923), porch(x + 0.088, 3.923), porch(x + 0.088, 7.054), porch(x, 7.054)],
      -0.01,
      'flags:#eee9d2'
    )
  yield
  gardens(k)
  hedge(k, [first.park(0.35, 3.38), first.park(15.374, 3.38)], 0.503, 0.746, '#627536')
  yield
  margin(k, first, -3.796, 24.22, 9.46)
  yield
  margin(k, charger, -13.85, 22.56, 11.38)
  yield
  margin(k, north, -3.67, 27.573, 10.23)
}
