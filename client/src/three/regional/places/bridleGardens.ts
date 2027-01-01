import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat, face, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gravelUV, hedge, pave } from '../placeParts'
import {
  at,
  beech,
  chairs,
  divide,
  gate,
  lane,
  lean,
  seat,
  shed,
  stand,
  tank,
  yaw,
} from './plans/bridleGardens'

// The walk up to No. 10, Grantchester. Flags at the drive turn in
// towards the door. Beyond the house, the bench faces the sheds.
// https://www.rightmove.co.uk/house-prices/details/67ea93ec-2603-49f1-92c8-bbaa0d09dd04
const cedar = 'weatheredOak:#7a6758'
const oak = 'weatheredOak:#9c8973'
const tar = 'metal:#393737'
type Pad = readonly [number, number, number, number]

function over(k: Kit, [x, z, w, d]: Pad, draw: (w: number, d: number) => void) {
  const [a, b] = at(x, z)
  rigid(k, k.ground(a, b), () => k.at(a, 0, b, yaw, () => draw(w, d)))
}

function border(k: Kit, x: number, z: number, w: number, h: number, tint: string) {
  const [a, b] = at(x, z)
  rigid(k, k.ground(a, b), () => leafyShrub(k, [a, -0.022, b], w, h, foliage(tint), { seed: x + z, sides: 7 }))
}

function fence(k: Kit, line: Vec2[], h: number, lattice: boolean) {
  along(k, line, 1.727, (span, _i, last) => {
    const solid = lattice ? h - 0.313 : h
    k.box(0, solid / 2 - 0.164, 0, span, solid + 0.325, 0.066, cedar)
    for (const end of last ? [-1, 1] : [-1])
      k.box((end * span) / 2, h / 2 - 0.126, 0, 0.088, h + 0.327, 0.087, oak)
    const n = Math.max(2, Math.round(span / 0.182))
    for (let i = 1; i < n; i++)
      k.box((i / n - 0.5) * span, solid / 2 - 0.067, 0, 0.017, solid + 0.122, 0.073, '#605248')
    k.box(0, h, 0, span, 0.043, 0.09, oak)
    if (!lattice) return
    k.box(0, solid, 0, span, 0.034, 0.081, oak)
    for (let i = 0; i < 5; i++) {
      const x = (i / 5 - 0.5) * span,
        dx = span / 5
      for (const end of [-1, 1])
        k.rod(x, end === 1 ? solid : h, 0, x + dx, end === 1 ? h : solid, 0, 0.014, oak, 4)
    }
  })
}

function* flags(k: Kit) {
  // The joints continue through the wider section beside the door.
  // Cut the last course on the oblique edge of Bridle Way.
  const verge = (x: number, z: number) => at(x, Math.min(z, 18.015 - x * 0.1195))
  const lay = (a: number, b: number, c: number, d: number, y: number, material: string) =>
    pave(k, [at(a, c), at(b, c), verge(b, d), verge(a, d)], y, material, gravelUV)
  const tint = ['stone:#a79685', 'stone:#ae9f90', 'stone:#a09383', 'stone:#aa9e89']
  for (let j = 0; j < 28; j++) {
    const z = 1.248 + j * 0.569
    const start = j < 5 ? -0.119 : 6.279
    const across = j < 5 ? 15 : 5
    const end = 9.478
    lay(start, end, z, z + 0.569, 0.005, '#877964')
    const span = (end - start) / across
    for (let i = 0; i < across; i++) {
      const x = start + i * span
      lay(x + 0.008, x + span - 0.008, z + 0.008, z + 0.561, 0.012, tint[(7 * i + 5 * j + i * j) % 4])
    }
    if (j % 5 === 4) yield
  }
}

// Two moulded chairs face across the lawn. Place the little iron
// table against the hedge, to the left of the paved approach.
function furniture(k: Kit) {
  const white = '#e9e4cf'
  for (const pos of chairs)
    over(k, pos, () => {
      k.box(0, 0.409, 0, 0.489, 0.064, 0.499, white)
      for (const s of [-1, 1]) {
        for (const a of [-1, 1])
          k.box(0.206 * a, 0.196, 0.202 * s, 0.062, 0.461, 0.054, white, s * 0.086, 0, a * 0.092)
        k.box(0, 0.628, 0.244 * s, 0.491, 0.052, 0.053, white, 0, 0, -0.073)
        k.box(0.191, 0.517, 0.237 * s, 0.048, 0.211, 0.044, white)
        k.box(-0.245, 0.646, 0.232 * s, 0.043, 0.464, 0.041, white, 0, 0, 0.133)
      }
      k.box(-0.271, 0.837, 0, 0.052, 0.121, 0.486, white, 0, 0, 0.133)
      for (const z of [-0.121, 0, 0.121]) k.box(-0.238, 0.613, z, 0.037, 0.369, 0.059, white, 0, 0, 0.133)
    })
  over(k, stand, () => {
    k.cyl(0, 0.721, 0, 0.395, 0.395, 0.043, tar, 12)
    for (const x of [-1, 1])
      for (const z of [-1, 1]) k.rod(x * 0.245, -0.034, z * 0.232, x * 0.132, 0.712, z * 0.131, 0.022, tar, 5)
    k.cyl(0, 0.846, 0, 0.176, 0.116, 0.217, '#b07b5f', 10)
    k.ball(0, 1.028, 0, 0.187, 0.148, 0.168, '#777b3b')
  })
}

function front(k: Kit) {
  furniture(k)
  fence(k, gate, 1.809, false)
  fence(k, lane, 1.655, true)
  hedge(k, beech, 1.39, 0.853, '#627633')
  border(k, 1.502, 15.368, 1.641, 1.504, '#7e8334')
  border(k, 3.217, 15.163, 1.177, 0.917, '#859342')
  border(k, 4.304, 1.793, 1.225, 0.862, '#616d32')
  border(k, 7.279, 1.916, 1.166, 1.278, '#4b6d30')
  border(k, 10.067, 8.183, 0.885, 1.462, '#607536')
  border(k, 10.217, 9.42, 1.267, 1.157, '#667b3c')
  border(k, 10.324, 10.769, 1.409, 1.32, '#536d38')
  for (const [x, z, tint] of [
    [0.384, 1.899, '#a36a4e'],
    [1.097, 1.746, '#ada894'],
    [1.682, 1.793, '#ae7e5f'],
    [4.079, 1.675, '#97604a'],
  ] as const) {
    const [a, b] = at(x, z)
    rigid(k, k.ground(a, b), () => {
      k.cyl(a, 0.146, b, 0.16, 0.118, 0.317, tint, 8)
      k.cyl(a, 0.306, b, 0.176, 0.169, 0.06, tint, 8)
      k.ball(a, 0.401, b, 0.169, 0.183, 0.171, '#556b2c')
      for (let i = 0; i < 6; i++)
        k.cyl(
          a + Math.sin(i) * 0.128,
          0.517 + 0.044 * Math.sin(i * 5),
          b + Math.cos(i) * 0.132,
          0.044,
          0.021,
          0.071,
          '#b3424b',
          5
        )
    })
  }
}

// The two single pitches fall in opposite directions. Keep each
// sloping fascia tight to its taller wall at the high edge.
function pentRoof(k: Kit, w: number, d: number, y: number, pitch: number, finish: string) {
  const end = coat(finish.startsWith('weatheredOak:') ? 'plank:#978c79' : finish)
  const rise = (w * Math.tan(pitch)) / 2
  const top = y - Math.abs(rise)
  k.box(0, top / 2 - 0.092, 0, w, top + 0.184, d, finish)
  const sign = Math.sign(pitch)
  k.box(sign * (w / 2 - 0.032), y, 0, 0.064, 2 * Math.abs(rise), d - 0.022, finish)
  for (const side of [-1, 1]) {
    const z = (side * d) / 2
    const a = (w * side) / 2
    const p: Point[] = [
      [-a, top, z],
      [a, top, z],
      [(sign * w) / 2, y + Math.abs(rise), z],
    ]
    face(
      k,
      p,
      end,
      p.map(([x, y]) => [x, y])
    )
  }
  k.box(0, y, 0, w + 0.217, 0.125, d + 0.194, tar, 0, 0, pitch)
}

// The timber shed, low rendered store and green tank sit against
// the side boundary. Keep their different heights legible from the
// lawn, with no opening through to the adjoining garden.
function outbuildings(k: Kit) {
  over(k, shed, (w, d) => {
    const timber = 'weatheredOak:#9c9181'
    pentRoof(k, w, d, 2.197, -0.077, timber)
    const side = -w / 2
    for (let i = 1; i < 14; i++) k.box(side, 0.147 * i, 0, 0.017, 0.012, d, '#705d4c')
    for (const z of [d / 2, 0, -d / 2]) k.box(side, 0.986, z, 0.073, 2.243, 0.076, oak)
    for (const z of [-2.644, -1.854, 0.689, 1.434, 2.217]) {
      k.box(side - 0.022, 1.689, z, 0.065, 0.728, 0.634, cedar)
      k.box(side - 0.063, 1.699, z, 0.034, 0.616, 0.527, 'glass:#555855')
    }
    for (const z of [-0.684, 2.889]) {
      k.box(side - 0.037, 0.958, z, 0.091, 2.049, 0.731, timber)
      for (let j = 0; j < 5; j++)
        k.box(side - 0.089, 1.009, z - 0.302 + 0.15 * j, 0.022, 1.929, 0.024, '#796757')
      for (const y of [0.242, 1.746]) k.box(side - 0.106, y, z - 0.206, 0.041, 0.046, 0.324, tar)
    }
  })
  over(k, lean, (w, d) => {
    pentRoof(k, w, d, 2.158, 0.217, 'render:#b8b091')
  })
  over(k, tank, (w, d) => {
    const green = 'metal:#36534e'
    k.box(0, 0.06, 0, w + 0.142, 0.224, d + 0.16, 'stone:#968777')
    k.box(0, 0.666, 0, w, 0.969, d, green)
    k.rod(0, 1.115, -d / 2, 0, 1.115, d / 2, w * 0.486, green, 12)
    for (let i = 0; i < 4; i++) {
      const z = d * (i / 3 - 0.5) * 0.911
      k.box(0, 0.648, z, w + 0.056, 0.951, 0.061, '#45645d')
      k.rod(0, 1.11, z - 0.039, 0, 1.11, z + 0.039, w * 0.518, '#45645d', 10)
    }
    k.cyl(0, 1.692, 0.141, 0.11, 0.11, 0.095, tar, 7)
  })
}

function garden(k: Kit) {
  fence(k, divide, 1.41, true)
  over(k, seat, (w, d) => {
    for (const z of [-0.76, 0.76])
      for (const x of [-0.218, 0.218])
        k.box(x, x < 0 ? 0.389 : 0.167, z, 0.063, x < 0 ? 0.985 : 0.49, 0.071, oak)
    for (let i = 0; i < 5; i++) k.box(-w / 2 + 0.072 + i * 0.124, 0.436, 0, 0.102, 0.057, d, oak)
    for (let i = 0; i < 16; i++) k.box(-0.216, 0.64, -0.786 + i * 0.104, 0.041, 0.401, 0.06, cedar)
    k.box(-0.214, 0.869, 0, 0.073, 0.076, d, oak)
  })
  border(k, -0.723, -15.261, 2.833, 3.329, '#65823c')
  border(k, -0.911, -17.674, 2.173, 2.433, '#435a2d')
}

function* paint(k: Kit) {
  yield* flags(k)
  front(k)
  yield
  outbuildings(k)
  yield
  garden(k)
}
export default { paint } satisfies Place
