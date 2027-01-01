import type { Feature, Vec2 } from '../../geo'
import { at, elevation, masonry, mix, opening, panel, stroke, type Point } from '../blocks/botolphMasonry'
import { framedPrint } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { chair } from './girtonReading'
import { flat, joinery } from './maltingHouse'
import { eaves, gableHead, iron, pitched, stack, white } from './maltingLaneParts'
import { brassLamps } from './millCornerHouses'
import { oval } from './millPanels'
import { banquette, diningTable } from './millRoadTables'
import { shopEntrance, windowBay } from './millSpiceWindows'
import { bottles, frontRoom, shade } from './millTownRooms'
import { apron } from './romseyShopParts'

// Newnham Road, beside the pyramid on the corner. Occupier change
// on 16 June 2026, with the old photos used for architecture only.
// https://www.geograph.org.uk/photo/6524198 (1 July 2020)
// https://www.geograph.org.uk/photo/2972578 (27 May 2012)
// https://www.geograph.org.uk/photo/5011499 (30 April 2016)
const brick = 'stock:#ae765c:#9c5844:0.31'
const timber = '#282327'
const paint = 'painted:#f4ecda'
const clear = 'plateGlass:#b5c4c5'
const copper = 'metal:#be8749'
const oak = 'board:#825736'
const sides = [-1, 1]

// Short painted half-circles under the four lights and the two
// shoulders. These are thin flat fillets on the face of the plaster.
function arch(k: Kit, x: number, y: number, z: number, w: number, rise: number) {
  const at = (i: number): Vec2 => [
    x + w * 0.5 * Math.cos((Math.PI * i) / 8),
    y + rise * Math.sin((Math.PI * i) / 8),
  ]
  for (let i = 0; i < 8; i++) stroke(k, ...at(i), ...at(i + 1), z, 0.068, timber)
}

function oriel(k: Kit, w: number) {
  const half = 1.568,
    low = 5.562,
    peak = 6.493
  // The main eave lies below the head of the white window. The
  // projecting gable rises through its covering to the cross roof.
  for (const s of sides) {
    const x = (s * (w / 2 + half)) / 2
    k.box(x, 4.05, 0.038, w / 2 - half, 2.087, 0.083, paint)
    for (const u of [half, w / 2 - 0.074]) k.box(s * u, 4.058, 0.103, 0.111, 2.094, 0.079, timber)
    k.box(x, 3.666, 0.111, 0.073, 1.31, 0.066, timber)
    for (const y of [3.047, 3.843, 4.332, 5.063]) k.box(x, y, 0.117, w / 2 - half, 0.084, 0.09, timber)
    arch(k, x, 4.347, 0.16, w / 2 - half - 0.138, 0.388)
    // Small projecting canopy and brackets on either side.
    k.box(x, 5.099, 0.211, w / 2 - half + 0.125, 0.088, 0.536, timber)
    k.rod(x, 4.645, 0.141, x, 5.063, 0.426, 0.039, timber, 6)
    k.box(s * (half - 0.052), 4.243, 0.106, 0.103, 2.58, 0.492, timber)
    k.box(s * 1.416, 4.406, 0.231, 0.18, 2.328, 0.218, timber)
    k.box(s * 1.51, 5.318, -0.361, 0.092, 0.521, 1.276, timber)
  }
  k.at(0, 0, 0.352, 0, () => {
    gableHead(k, half, low, peak, paint)
    k.box(0, 3.219, -0.048, 2 * half, 0.464, 0.095, paint)
    k.box(0, 3.04, 0, 2 * half, 0.078, 0.103, timber)
    k.box(0, 5.501, -0.04, 2 * half, 0.125, 0.17, timber)
    for (let i = -2; i <= 2; i++) {
      const u = i * 0.575
      arch(k, u, i % 2 ? 3.42 : 3.068, 0.012, 0.565, i % 2 ? -0.294 : 0.294)
      k.box(u + 0.287, 3.241, 0.011, 0.045, 0.368, 0.054, timber)
    }
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.411,
        height = (peak - low) * (1 - Math.abs(x) / half)
      k.box(x, low + height / 2, 0.052, 0.087, height, 0.073, timber)
    }
    const lights = opening(0, 2.856, 3.464, 5.458, 0.114)
    joinery(k, lights, { cols: 4, rows: 1, posts: 3, frame: 0.088 })
    k.box(0, 3.452, -0.028, 2.967, 0.098, 0.256, white)
    k.box(0, 5.021, -0.055, 2.742, 0.063, 0.104, white)
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.668
      panel(k, x, 5.211, -0.084, 0.598, 0.314, 'glass:#596169')
      oval(k, x, 5.212, -0.066, 0.157, 0.193, i % 2 ? 'glass:#7c5f44' : 'glass:#3c614f', 4)
    }
    // A short gable across the full roof, with a lead cap.
    const apex: Point = [0, peak + 0.03, 0.162]
    const back: Point = [0, peak + 0.03, -3.31]
    for (const s of sides) {
      const foot: Point = [s * (half + 0.141), low - 0.065, 0.162]
      flat(k, [foot, [foot[0], foot[1], -1.554], back, apex], 'slate:#836e61', [0, 1, 0])
      k.rod(...foot, ...apex, 0.078, timber, 6)
    }
    k.rod(...apex, ...back, 0.067, iron, 7)
  })
}

// Earlier dining premises, still fitted as a restaurant in the
// letting particulars. Avoid naming a new occupier of No. 35.
function oldRoom(k: Kit, w: number, base: number) {
  const window = opening(-0.845, 2.928, 0.431, 2.557)
  const door = opening(1.5, 1.662, 0.014, 2.574)
  masonry(k, w, base, 3.053, brick, [window, door], timber)
  k.at(window.x, 0, -0.416, 0, () =>
    windowBay(k, 0, window.w, window.sill, window.head, timber, null, clear, brick)
  )
  // Slim glazed sidelight and the dark separate door on the right.
  k.box(1.797, 1.284, -0.155, 1.054, 2.563, 0.073, timber)
  k.box(0.961, 1.293, -0.145, 0.565, 2.543, 0.046, paint)
  panel(k, 0.978, 1.482, -0.117, 0.501, 2.003, 'glass:#4b5153')
  for (const y of [0.455, 1.945, 2.484]) k.box(0.977, y, -0.093, 0.624, 0.064, 0.089, timber)
  k.box(1.808, 0.481, -0.103, 0.303, 0.089, 0.045, 'metal:#ada59a')
  k.box(1.424, 1.079, -0.057, 0.039, 0.204, 0.112, copper)
  k.box(1.5, 0.013, -0.019, 1.661, 0.055, 0.376, 'stone:#a89e8c')
  k.box(0, 2.787, 0.106, w, 0.39, 0.409, timber)
  k.box(0, 2.991, 0.163, w + 0.022, 0.085, 0.477, iron)
  brassLamps(k, 2.974, [-0.996, 0.044, 1.089])
  // Keep the furniture inside the angled left party wall.
  const oakSeat = '#b38a56'
  k.at(0, 0, -0.164, 0, () => {
    frontRoom(k, 0.1, 4.222, 3.64, '#c5b59d', 'weatheredOak:#80593e', () => {
      k.at(-0.937, 0, -3.199, 0, () => banquette(k, 1.813, oakSeat))
      for (const z of [-1.011, -2.566]) {
        k.box(-0.937, 0.719, z, 1.085, 0.057, 0.641, oak)
        k.box(-0.937, 0.365, z, 0.069, 0.723, 0.081, timber)
        k.box(-0.937, 0.025, z, 0.442, 0.05, 0.339, timber)
        for (const s of sides) k.at(-0.937 + s * 0.323, 0, z + 0.491, Math.PI, () => chair(k, oakSeat, timber))
      }
      for (const s of sides) k.at(-0.937 + s * 0.323, 0, -1.569, 0, () => chair(k, oakSeat, timber))
      // Fan above the dining area and a short service counter.
      k.cyl(0, 2.699, -1.972, 0.031, 0.031, 0.404, iron, 6)
      for (let i = 0; i < 3; i++)
        k.at(0, 2.476, -1.972, (i * Math.PI * 2) / 3, () =>
          k.box(0.344, 0, 0, 0.654, 0.023, 0.108, timber, 0.1)
        )
      k.cyl(0, 2.479, -1.972, 0.097, 0.111, 0.101, iron, 8)
      k.box(1.268, 0.479, -3.173, 1.438, 0.962, 0.541, oak)
      k.box(1.268, 0.987, -3.133, 1.469, 0.059, 0.687, timber)
      k.box(1.268, 1.519, -3.559, 1.409, 0.061, 0.153, oak)
    })
  })
  // Splayed brick return at the edge of the glass.
  k.box(-2.153, 1.412, -0.188, 0.361, 2.371, 0.053, timber)
}

export function diningGable(k: Kit, b: Feature) {
  const [rear, wing, yard, left, right] = b.points as Vec2[]
  const high = 5.08,
    ridge = 7.7
  const a = mix(left, yard, 0.442),
    z = mix(right, rear, 0.442)
  const roof = 'plain:#94684e'
  const red = 'stock:#c78263'
  elevation(k, b, left, right, (w, base) => {
    // Paving continues up to the two recessed entrances at the bend.
    apron(k, [-w / 2, w / 2], 1.08)
    oldRoom(k, w, base)
    oriel(k, w)
  })
  // Side gables over the pyramid and the flat neighbour. The front
  // and rear returns are skewed, so take the ridge from both edges.
  for (const [p, q, top] of [
    [yard, left, a],
    [right, rear, z],
  ] as const) {
    elevation(k, b, p, q, (w, base) => {
      const joint = p === right ? 3.964 : 2.865
      k.at(0, 0, -0.024, 0, () => masonry(k, w, base, joint, red))
      masonry(k, w, joint, high, red)
      const t = length(p, top) - w / 2
      flat(
        k,
        [
          [-w / 2, high, 0],
          [w / 2, high, 0],
          [t, ridge, 0],
        ],
        red,
        [0, 0, 1]
      )
    })
  }
  pitched(
    k,
    [at(left, high), at(right, high)],
    [at(yard, high), at(rear, high)],
    [at(a, ridge), at(z, ridge)],
    roof
  )
  const [u, v] = mix(a, z, 0.123)
  k.at(u, 0, v, yawOf(a, z), () => {
    stack(k, [0, 0], [1.251, 0.684], [6.889, 8.083], red, [
      [0.294, '#a95339'],
      [0.32, '#9f4d35'],
    ])
  })
  // Single-storey service triangle behind the ridge.
  elevation(k, b, rear, yard, (w) => {
    const lights = [opening(-1.181, 0.677, 3.62, 4.644), opening(0.918, 0.828, 3.62, 4.644)]
    masonry(k, w, 2.846, high, red, lights)
    for (const o of lights) joinery(k, o, { cols: 2, rows: 2 })
  })
  eaves(k, [rear, yard], high, 0.128)
  for (const [p, q] of [
    [rear, wing],
    [wing, yard],
  ] as const)
    elevation(k, b, p, q, (w, base) => masonry(k, w, base, 3.098, red))
  flat(k, [at(rear, 3.098), at(wing, 3.098), at(yard, 3.098)], 'matte:#696a69', [0, 1, 0])
}

// 37 Newnham Road, Sala Thong since 16 June 2026. The two rows
// leave the recessed entrance and a central aisle unobstructed.
// The operator illustrates a warm brick room with brass lamps,
// upholstered seats and pale stone tops. Arrangement is an estimate.
function diningRoom(k: Kit) {
  const seat = '#542f31'
  for (const s of sides) {
    k.at(s * 3.134, 0, -2.542, (-s * Math.PI) / 2, () => {
      banquette(k, 4.459, seat)
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 1.426
        k.at(x, 0, 0.698, 0, () => diningTable(k, 1.011, 'stone:#cbc2b2'))
        for (const side of sides) k.at(x + side * 0.286, 0, 1.275, Math.PI, () => chair(k, '#724330', timber))
        shade(k, x, 0.642, 2.131, copper)
        framedPrint(k, x, 1.773, -0.267, 0.763, i % 2 ? 0.674 : 0.917, i + (s + 1))
      }
    })
  }
  k.box(-1.537, 0.51, -5.473, 3.081, 1.02, 0.632, oak)
  k.box(-1.537, 1.041, -5.473, 3.181, 0.054, 0.681, 'stone:#cdc1aa')
  for (const y of [1.449, 1.968]) {
    k.box(-1.537, y, -5.861, 2.966, 0.047, 0.194, timber)
    for (const x of [-2.322, -0.789]) bottles(k, x, y + 0.023, -5.812, 8)
  }
  k.box(1.927, 1.138, -5.925, 1.121, 2.277, 0.081, timber)
  panel(k, 1.927, 1.268, -5.878, 0.903, 1.546, 'glass:#58433a')
  k.box(2.338, 1.102, -5.817, 0.031, 0.246, 0.111, copper)
}

function diningFront(k: Kit, w: number, base: number) {
  apron(k, [-w / 2, w / 2], 1.08)
  const rise = 0.143
  const span = 6.675
  const head = 2.908
  const bay = 2.184
  const recess = span / 2 - bay
  const width = 1.021
  const upper = 2.204
  const frame = '#ddd9cc'
  masonry(k, w, base, 4.06, brick, [opening(0, span, 0.106, head, 0.361)], brick)
  k.at(0, rise - 0.085, -0.11, 0, () =>
    frontRoom(k, 0, 6.882, 5.997, 'brick:#aa7253', 'weatheredOak:#8b6c4b', () => diningRoom(k))
  )

  // The step is in the reveal. A pane turns back from each low
  // display window to the single glazed door between sidelights.
  k.box(0, rise - 0.047, -0.316, 2 * recess, 0.106, 0.694, 'stone:#ada591')
  k.at(0, rise, -1.063, 0, () => shopEntrance(k, 0, width, timber, null, head - rise, 0.287))
  for (const s of sides) {
    const x = s * (recess + bay / 2)
    k.at(x, 0, -0.321, 0, () => windowBay(k, 0, bay, 0.369, head, frame, null, clear, 'stock:#845643'))
    k.box(x, upper, -0.031, bay, 0.042, 0.071, frame)
    const side = (s * (recess + width / 2)) / 2
    const trim = recess - width / 2
    k.box(side, (rise + head) / 2, -0.943, trim, head - rise, 0.011, clear)
    k.box(s * recess, (head + rise) / 2, -0.487, 0.009, head - rise, 0.91, clear)
    for (const y of [rise + 0.057, upper, head - 0.029]) {
      k.box(side, y, -0.928, trim, 0.057, 0.069, frame)
      k.box(s * recess, y, -0.474, 0.051, 0.052, 0.916, frame)
    }
    k.box(s * recess, (head + rise) / 2, -0.917, 0.062, head - rise, 0.089, frame)
  }
  // Retain the dark signboard of the 2016 elevation. Estimate the
  // current lettering from the operator, never the old Rice Boat name.
  k.box(0, 3.154, 0.047, w - 0.042, 0.481, 0.133, timber)
  k.sign(-0.111, 3.161, 0.119, 3.597, 0.407, 'SALA THONG', timber, '#e4c06d', 0, {
    border: false,
    tracking: 0.09,
  })
  k.sign(2.721, 3.138, 0.119, 1.666, 0.203, 'THAI RESTAURANT', timber, '#d6bb88', 0, { border: false })
  k.sign(-3.621, 1.309, 0.024, 0.222, 0.218, '37', '#202737', '#e0ddd4', 0)
  k.box(0, 3.417, 0.083, w, 0.052, 0.22, 'metal:#605b57')
  k.box(0, 3.939, -0.081, w, 0.247, 0.153, brick)
  k.box(0, 4.072, 0.013, w + 0.035, 0.081, 0.304, 'stone:#716e63')
  for (const x of [-3.183, -1.766, -0.147, 1.313, 2.978]) {
    k.box(x, 3.581, 0.085, 0.047, 0.222, 0.175, iron)
    k.box(x, 3.566, 0.228, 0.139, 0.089, 0.129, timber, 0.278)
  }
}

export function salaThong(k: Kit, b: Feature) {
  const [rear, yard, left, right] = b.points as Vec2[]
  elevation(k, b, left, right, (w, base) => diningFront(k, w, base))
  for (const [p, q] of [
    [right, rear],
    [rear, yard],
    [yard, left],
  ] as const)
    elevation(k, b, p, q, (w, base) => masonry(k, w, base, 3.822, brick))
  // The EA returns are close to level at about four metres.
  flat(k, [at(left, 3.822), at(right, 3.822), at(rear, 3.822), at(yard, 3.822)], 'matte:#716f6b', [0, 1, 0])
}
