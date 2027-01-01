import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { climber, creeper } from '../defrevilleParts'
import { coat, sheet as bead, type Point } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { gravelUV, houseDoor, pave, sheet } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { paintYard } from '../yardParts'
import {
  base,
  depth,
  drive,
  garage,
  gate,
  half,
  line,
  origin,
  pots,
  setback,
  width,
  yard,
  yaw,
} from './plans/symondsLane'

const stock = coat('gault:#966746:#845c3d:0.48')
const white = '#e0dfd6',
  drip = 'metal:#393737',
  stone = 'stone:#acaa9d',
  sill = 'brick:#83543b'
const ridge = 7.175,
  eaves = 4.863,
  wing = 2 * half,
  centre = width - 2 * wing

function light(x: number, w: number, low: number, top: number, lights = 2): Hole {
  return { kind: 'window', x, w, low, top, lights, deep: 0.117 }
}
const door = (x: number, fanlight = false): Hole => ({
  kind: 'door',
  x,
  w: fanlight ? 1.116 : 1.057,
  low: 0.147,
  top: fanlight ? 2.384 : 2.265,
  lights: 0,
  deep: 0.142,
})

// The end windows have much finer glazing than the middle house.
// The thin bars cross four small panes vertically in the gables.
function wall(k: Kit, span: number, holes: Hole[], gable = false, smallPanes = true) {
  paintWall(k, {
    w: span,
    base: -0.54,
    tops: gable
      ? [
          [0, eaves],
          [half, ridge],
          [span, eaves],
        ]
      : [
          [0, eaves],
          [span, eaves],
        ],
    holes,
    paint: () => stock,
    sills: 'street',
  })
  for (const h of holes) {
    if (!h.lights) continue
    const { x, w, low, top, deep, lights } = h
    const z = -deep
    casement(k, x, low, w, top - low, z, lights, 'plain', white, Math.round(x * 14))
    if (smallPanes) {
      const n = lights * 2
      for (let i = 1; i < n; i++) {
        if ((i * lights) % n === 0) continue
        const u = x + w * (i / n - 0.5)
        bead(k, u - 0.011, u + 0.011, low + 0.04, top - 0.04, z + 0.023, white)
      }
      const rows = top - low > 0.81 ? 4 : 2
      for (let i = 1; i < rows; i++) {
        const y = low + (i * (top - low)) / rows
        bead(k, x - w / 2 + 0.037, x + w / 2 - 0.037, y - 0.011, y + 0.011, z + 0.026, white)
      }
    }
    k.box(x, low - 0.038, -0.023, w + 0.113, 0.069, 0.214, sill)
  }
}

function gableEnd(k: Kit, east: boolean, garden: boolean) {
  const hands = [1.311, half, wing - 1.311]
  const holes: Hole[] = garden
    ? [
        light(0.914, 0.475, 1.896, 2.473, 1),
        light(2.621, 1.524, 1.252, 2.485, 3),
        door(4.627),
        ...[1.61, 2.948, 4.269].map((x) => light(x, 0.987, 3.742, 4.966)),
      ]
    : [...hands.map((x) => light(x, 1.011, 1.257, 2.499)), light(half, 2.015, 3.781, 4.987, east ? 3 : 4)]
  wall(k, wing, holes, true)
  if (garden) {
    k.at(0, 0, -0.142, 0, () => houseDoor(k, 4.627, 0.147, east ? '#406151' : '#776a54', white))
    k.box(4.627, -0.097, 0.154, 1.216, 0.256, 0.539, sill)
  }
  for (const x of [0.206, wing - 0.206]) k.box(x, 4.738, 0.033, 0.623, 0.157, 0.159, stone)
}

// The tucked-in porch of No. 2 has a small leaded pediment and a
// plain painted fanlight. The end cottages open on their side walks.
function middle(k: Kit, garden: boolean) {
  const x = centre / 2
  const holes: Hole[] = garden
    ? [
        light(1.295, 1.203, 1.121, 2.297),
        door(2.743),
        door(5.664),
        light(1.348, 1.145, 3.726, 4.648),
        light(4.284, 1.159, 3.726, 4.648),
        light(6.512, 1.075, 3.726, 4.648),
      ]
    : [
        light(1.466, 2.024, 1.239, 2.484, 4),
        door(x, true),
        light(centre - 1.466, 2.024, 1.239, 2.484, 4),
        light(1.466, 1.54, 3.773, 4.659, 3),
        light(centre - 1.466, 1.54, 3.773, 4.659, 3),
      ]
  wall(k, centre, holes, false, false)
  if (garden) {
    for (const u of [2.743, 5.664]) {
      k.at(0, 0, -0.142, 0, () => houseDoor(k, u, 0.147, white, white))
      k.box(u, -0.097, 0.154, 1.216, 0.256, 0.539, sill)
    }
    return
  }
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.214, -0.119, 1.127, 2.362, 0.121, white)
    k.box(0, 1.177, -0.052, 0.891, 2.028, 0.062, 'wood:#c5c9c7')
    for (const side of [-1, 1]) {
      for (const [y, h] of [
        [0.526, 0.603],
        [1.365, 0.689],
        [1.939, 0.222],
      ]) {
        k.box(0.217 * side, y, -0.013, 0.309, h, 0.033, 'wood:#d2d3ce')
      }
      const z = 0.397
      k.rod(side * 0.777, 2.498, z, 0, 2.821, z, 0.062, white, 4)
      k.box(side * 0.59, 2.121, 0, 0.092, 0.729, 0.112, white)
      const v = side * 0.813
      const roof: Point[] = [
        [v, 2.513, 0.449],
        [v, 2.513, -0.048],
        [0, 2.853, -0.048],
        [0, 2.853, 0.449],
      ]
      sheet(k, side > 0 ? roof : roof.reverse(), 'slate:#6a6a66')
    }
    k.box(0, 0.025, 0.129, 1.403, 0.313, 0.574, sill)
    k.box(0, 0.951, 0.019, 0.305, 0.071, 0.052, drip)
    k.box(-0.379, 1.271, 0.019, 0.055, 0.131, 0.052, drip)
    k.box(0, 2.302, -0.027, 0.906, 0.119, 0.034, 'glass:#575f65')
    k.box(0, 2.47, 0.201, 1.487, 0.067, 0.431, white)
    sheet(
      k,
      [
        [-0.69, 2.493, 0.339],
        [0.69, 2.493, 0.339],
        [0, 2.786, 0.339],
      ],
      white
    )
  })
  const trellis = centre - 0.14
  for (const dx of [-0.106, 0.106]) bar(k, trellis + dx, 1.907, 0.049, 0.031, 1.862, 0.048, 'wood:#715a46')
  for (let i = 0; i < 10; i++) bar(k, trellis, 1.032 + i * 0.199, 0.075, 0.301, 0.033, 0.037, 'wood:#89715a')
}

// Both triangular stair windows came from the earlier cottage.
// Each projecting light has two diagonally braced, divided panels.
function oriel(k: Kit, x: number) {
  const radius = 0.612,
    out = 0.513,
    len = Math.hypot(radius, out),
    low = 3.689,
    top = 4.726
  for (const side of [-1, 1]) {
    k.at(x, 0, out, side * Math.atan2(out, radius), () => {
      const u = (side * len) / 2
      casement(k, u, low, len, top - low, -0.017, 0, 'plain', white, 17)
      bar(k, u, (low + top) / 2, 0.046, len, 0.037, 0.049, white)
      for (const a of [low + 0.058, (low + top) / 2 + 0.009]) {
        for (const d of [-1, 1])
          k.rod(u + d * 0.318, a, 0.072, u - d * 0.318, a + 0.435, 0.072, 0.022, white, 4)
      }
      k.box(u, low - 0.039, 0.015, len + 0.044, 0.094, 0.098, white)
    })
    const cheek: Point[] = [
      [x + side * radius, low, 0],
      [x, low, out],
      [x, low - 0.731, 0.008],
    ]
    sheet(k, side > 0 ? cheek : cheek.reverse(), 'wood:#4d4138')
  }
  sheet(
    k,
    [
      [x - radius, top, 0],
      [x, top, out],
      [x + radius, top, 0],
    ],
    drip
  )
}

function sideWall(k: Kit, east: boolean) {
  const x = east ? 4.081 : 4.261
  wall(k, depth, [
    light(east ? 5.586 : 2.678, 0.479, 1.797, 2.427, 1),
    door(x),
    light(x, 1.205, 3.678, 4.726, 0),
  ])
  oriel(k, x)
  k.at(0, 0, -0.142, 0, () => houseDoor(k, x, 0.147, east ? '#657570' : '#9caaa2', white))
  k.box(x, 2.414, 0.453, 1.539, 0.121, 1.042, 'wood:#c4c0af')
  k.box(x, 2.491, 0.453, 1.579, 0.047, 1.063, 'felt:#595650')
  k.box(x, 0.058, 0.489, 1.37, 0.201, 1.221, 'stone:#938978')
  k.box(x + 0.652, 2.059, 0.183, 0.171, 0.221, 0.152, drip)
  const down = east ? 5.931 : 2.297
  k.cyl(down, 2.516, 0.083, 0.058, 0.058, 5.321, 'metal:#495950', 8)
  k.rod(down, 4.525, 0.083, down, 4.719, 0.241, 0.056, 'metal:#495950', 6)
  k.rod(down, 2.813, 0.082, down + 0.473, 3.001, 0.096, 0.053, 'metal:#495950', 6)
}

function longWall(k: Kit, garden: boolean) {
  gableEnd(k, garden, garden)
  k.at(width - wing, 0, 0, 0, () => gableEnd(k, !garden, garden))
  k.at(wing, 0, 0, Math.PI / 2, () => wall(k, setback, []))
  k.at(width - wing, 0, -setback, -Math.PI / 2, () => wall(k, setback, []))
  k.at(wing, 0, -setback, 0, () => middle(k, garden))
  for (const x of [wing + 0.119, width - wing - 0.119]) {
    k.cyl(x, 2.302, -setback + 0.073, 0.047, 0.047, 4.924, drip, 7)
  }
}

// The returns on the projecting end gables meet the centre roof in
// four valleys. Split them at the ridge so each tile course runs
// parallel with its own gutter.
function roof(k: Kit) {
  const over = 0.158,
    lip = 0.095,
    run = half + over,
    mid = -depth / 2
  const drop = eaves - (over * (ridge - eaves)) / half
  const front = lip,
    back = -depth - lip
  const tile = 'pantile:#b05c3e'
  function section(x: number, side: number, a: number, b: number, ra = a, rb = b) {
    const end = x + side * run
    const l: Point = [end, drop, a],
      r: Point = [end, drop, b],
      p: Point = [x, ridge, ra],
      q: Point = [x, ridge, rb]
    sheet(k, side > 0 ? [r, l, p, q] : [l, r, q, p], tile)
    k.box(end + side * 0.051, drop - 0.055, (a + b) / 2, 0.084, 0.096, b - a, drip)
    k.box(end - side * 0.093, drop - 0.051, (a + b) / 2, 0.216, 0.084, b - a, stone)
  }
  for (const sign of [-1, 1]) {
    const x = sign === 1 ? width - half : half
    section(x, sign, back, front)
    section(x, -sign, back, mid - run, back, mid)
    section(x, -sign, mid + run, front, mid, front)
    k.rod(x, ridge, back, x, ridge, front, 0.07, '#955437', 6)
    for (const z of [front, back]) {
      for (const t of [-1, 1]) k.rod(x, ridge - 0.063, z, x + t * run, drop - 0.063, z, 0.061, '#7b6152', 4)
    }
    const left = half + run,
      right = width - left,
      z = mid + sign * run
    const l: Point = [left, drop, z],
      r: Point = [right, drop, z],
      p: Point = [half, ridge, mid],
      q: Point = [width - half, ridge, mid]
    sheet(k, sign > 0 ? [l, r, q, p] : [r, l, p, q], tile)
    k.box(width / 2, drop - 0.049, z + sign * 0.041, right - left, 0.107, 0.104, drip)
    k.box(width / 2, drop - 0.053, z - sign * 0.086, right - left, 0.076, 0.199, 'wood:#563a32')
    for (const u of [left, right])
      k.rod(u, drop + 0.013, z, u === left ? half : width - half, ridge + 0.007, mid, 0.039, 'metal:#6b5650', 5)
  }
  k.rod(half, ridge, mid, width - half, ridge, mid, 0.069, '#a3593a', 6)
  for (const x of [2.877, 10.181, 16.278]) {
    const height = x < 4 ? 8.661 : x < 11 ? 8.442 : 8.519
    k.box(x, (6.444 + height) / 2, mid, 0.861, height - 6.444, 0.546, stock.tint)
    k.box(x, height - 0.11, mid, 0.914, 0.142, 0.641, 'brick:#795041')
    k.box(x, height - 0.018, mid, 0.927, 0.071, 0.645, sill)
    for (const u of [x - 0.227, x + 0.227]) k.cyl(u, height + 0.045, mid, 0.139, 0.129, 0.125, '#97735a', 8)
    if (x < 4) continue
    k.rod(x + 0.469, height - 0.697, mid, x + 0.469, height + 1.021, mid, 0.023, drip, 5)
    k.rod(x - 0.345, height + 1.11, mid, x + 0.539, height + 1.018, mid, 0.018, drip, 4)
    for (let i = 0; i < 5; i++)
      k.rod(
        x - 0.339 + i * 0.168,
        height + 1.107 - i * 0.017,
        mid - 0.191,
        x - 0.339 + i * 0.168,
        height + 1.107 - i * 0.017,
        mid + 0.191,
        0.014,
        drip,
        4
      )
  }
}

// The trained vine leaves the three opening lights of No. 3 clear.
function vine(k: Kit) {
  // The June 2026 view shows separate stems between the three lower
  // lights. The older winter photograph leaves most of the bricks bare.
  const greens = ['#629349', '#899f50', '#637d44', '#779556']
  for (const x of [15.682, 17.428]) {
    k.rod(x - 0.083, 0.181, 0.065, x, 2.87, 0.109, 0.024, 'wood:#64533a', 5)
    climber(
      k,
      [
        [x - 0.086, 0.278],
        [x + 0.089, 1.064],
        [x - 0.081, 2.024],
        [x, 2.899],
      ],
      0.238,
      29,
      greens,
      0.296
    )
  }
  climber(
    k,
    [
      [14.44, 2.643],
      [15.88, 2.948],
      [17.062, 2.845],
      [17.933, 2.745],
    ],
    0.36,
    52,
    greens,
    0.347
  )
  creeper(
    k,
    [
      [14.358, 0.823],
      [15.729, 0.853],
      [16.639, 0.764],
    ],
    0.174,
    41,
    greens,
    0.241
  )
}

function house(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    longWall(k, false)
    k.at(width, 0, -depth, Math.PI, () => longWall(k, true))
    k.at(0, 0, -depth, -Math.PI / 2, () => sideWall(k, false))
    k.at(width, 0, 0, Math.PI / 2, () => sideWall(k, true))
    roof(k)
    vine(k)
    // Black number plate and a small downlight above the gravel.
    k.box(0.226, 1.671, 0.022, 0.183, 0.136, 0.042, drip)
    k.box(0.226, 1.671, 0.045, 0.013, 0.077, 0.011, white)
    k.box(0.226, 1.635, 0.045, 0.061, 0.012, 0.011, white)
    k.box(0.358, 4.469, 0.112, 0.232, 0.166, 0.211, drip)
    k.box(0.358, 4.467, 0.221, 0.191, 0.127, 0.018, 'glass:#bebba5')
    for (const x of [6.511, 8.318, 11.232, 13.054]) {
      bead(k, x - 0.074, x + 0.074, 1.307, 2.416, -setback - 0.08, '#b5aca1')
    }
  })
}

function gateAndPots(k: Kit) {
  const [gx, gz] = gate
  rigid(k, k.ground(gx, gz), () =>
    k.at(gx, 0, gz, yaw, () => {
      const rail = 'metal:#aaa99e'
      k.box(0, 0.764, 0, 4.162, 1.491, 0.061, '#99998e')
      for (let i = 0; i < 5; i++) k.box(-2.025 + 1.011 * i, 0.99, 0, 0.045, 2.122, 0.122, rail)
      for (const y of [0.059, 0.807, 1.504, 1.919]) k.box(0, y, 0, 4.172, 0.043, 0.113, rail)
      for (let i = 0; i < 16; i++) {
        const x = -1.914 + i * 0.252
        for (const s of [-1, 1]) {
          const a = Math.max(x - 0.255, -2.026),
            b = Math.min(x + 0.255, 2.023)
          const y = 1.711 + s * (a - x) * 0.821,
            top = 1.711 + s * (b - x) * 0.821
          const strip: Point[] = [
            [a, y - 0.022, 0],
            [b, top - 0.022, 0],
            [b, top + 0.022, 0],
            [a, y + 0.022, 0],
          ]
          sheet(k, strip, rail)
          sheet(k, strip.reverse(), rail)
        }
      }
      k.box(0.099, 0.992, 0.063, 0.186, 0.046, 0.071, rail)
    })
  )
  pots.forEach(([x, z], i) => {
    const h = i < 4 ? 0.394 : 0.701
    const r = i < 4 ? 0.216 : 0.149
    const c = i < 4 ? ['#884e36', '#897a4b', '#4d6551', '#a56342'][i] : 'stone:#ac9676'
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, h / 2, z, r, r * 0.764, h, c, 9)
      k.cyl(x, h - 0.044, z, r + 0.023, r + 0.023, 0.047, c, 8)
      k.cyl(x, h + 0.001, z, r * 0.817, r * 0.817, 0.009, '#49331f', 7)
      if (i >= 4) return
      for (let j = 0; j < 6; j++) {
        const a = j * 1.71
        leafCard(
          k,
          (u, v) => [
            x + 0.13 * u * Math.sin(a) + 0.121 * v * Math.cos(a),
            h + 0.227 * v,
            z + 0.116 * u * Math.cos(a),
          ],
          '#597b31'
        )
      }
    })
  })
}

function washingLine(k: Kit) {
  const [[x, z], [u, v]] = line
  const y = k.ground(x, z),
    b = k.ground(u, v)
  rigid(k, y, () => {
    for (const [p, q, h] of [
      [x, z, 0],
      [u, v, b - y],
    ]) {
      k.cyl(p, h + 1.063, q, 0.036, 0.043, 2.291, 'wood:#9c7d5a', 6)
    }
    const wire = 'metal:#aaaa96'
    const mid = 2.054 + (b - y) / 2
    k.rod(x, 2.039, z, (x + u) / 2, mid - 0.108, (z + v) / 2, 0.011, wire, 4)
    k.rod((x + u) / 2, mid - 0.108, (z + v) / 2, u, b - y + 2.069, v, 0.011, wire, 4)
  })
}

// A six-metre span across the boarded gable. The west wall turns
// towards the lawn and carries a side door and two pairs of leaves.
function garageRange(k: Kit) {
  const {
    centre: [x, z],
    wide,
    long,
    high,
  } = garage
  const u = wide / 2,
    v = long / 2,
    h = 2.342
  const boards = 'wood:#4d3b30',
    shade = 'wood:#30261f'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw + Math.PI, () => {
      k.box(0, -0.121, 0, wide, 0.629, long, 'brick:#8d7155')
      k.box(0, (h + 0.176) / 2, 0, wide, h - 0.176, long, boards)
      for (const s of [-1, 1]) {
        const gable: Point[] = [
          [-u, h, s * v],
          [u, h, s * v],
          [0, high, s * v],
        ]
        sheet(k, s > 0 ? gable : gable.reverse(), boards)
        const a = u + 0.16,
          b = v + 0.138,
          drop = h - (0.16 * (high - h)) / u
        const roof: Point[] = [
          [s * a, drop, b],
          [s * a, drop, -b],
          [0, high, -b],
          [0, high, b],
        ]
        sheet(k, s > 0 ? roof : roof.reverse(), 'pantile:#865649')
        k.box(s * a, drop - 0.049, 0, 0.094, 0.11, 2 * b, drip)
        k.rod(s * a, drop - 0.047, b, 0, high - 0.044, b, 0.059, boards, 4)
      }
      k.rod(0, high, -v - 0.141, 0, high, v + 0.141, 0.053, '#8b5949', 6)
      for (let y = 0.336; y < high - 0.037; y += 0.166) {
        const span = wide * Math.min(1, (high - y) / (high - h))
        bar(k, 0, y, v + 0.008, span, 0.021, 0.031, shade)
      }
      k.box(-0.092, 1.524, v + 0.046, 1.229, 1.183, 0.076, shade)
      casement(k, -0.092, 0.993, 1.109, 1.072, v + 0.089, 2, 'plain', '#534233', 34)
      for (const side of [-1, 1]) bar(k, -0.092 + 0.271 * side, 1.525, v + 0.128, 0.026, 1.054, 0.038, shade)
      for (const y of [1.245, 1.505, 1.766]) bar(k, -0.092, y, v + 0.129, 1.109, 0.024, 0.046, shade)
      k.box(-1.265, 1.971, v + 0.092, 0.141, 0.213, 0.138, 'wood:#975851')
      k.box(-1.265, 2.097, v + 0.092, 0.183, 0.045, 0.191, shade)
      k.box(-1.265, 2.019, v + 0.164, 0.046, 0.037, 0.013, shade)
      k.at(u, 0, v, Math.PI / 2, () => {
        for (let y = 0.336; y < h - 0.071; y += 0.166) bar(k, long / 2, y, 0.005, long, 0.023, 0.033, shade)
        k.cyl(0.092, 1.081, 0.153, 0.042, 0.042, 2.466, drip, 6)
        for (const [c, w] of [
          [0.646, 0.872],
          [2.72, 2.366],
          [5.701, 2.313],
        ]) {
          k.box(c, 1.048, 0.053, w + 0.087, 2.162, 0.073, shade)
          k.box(c, 1.014, 0.087, w, 2.081, 0.063, boards)
          const n = w > 1 ? 14 : 6
          for (let j = 1; j < n; j++) bar(k, c - w / 2 + (w * j) / n, 1.014, 0.126, 0.016, 2.082, 0.019, shade)
          if (w > 1) {
            bar(k, c, 1.014, 0.147, 0.052, 2.082, 0.031, shade)
            for (const side of [-1, 1]) k.box(c + side * 0.089, 0.917, 0.157, 0.061, 0.086, 0.059, drip)
          }
        }
        k.box(0.587, 1.399, 0.141, 0.402, 0.419, 0.031, '#b4b3a5')
        k.box(0.932, 0.953, 0.158, 0.063, 0.096, 0.058, drip)
      })
    })
  )
}

export default {
  homes: { w179316408: house },
  // A single unkerbed lane, paved at the junction and changing to
  // gravel where it runs into the cottage forecourt.
  ribbon(k, way, index, { point, half }) {
    const a = point(0, -half, -0.009),
      b = point(0, half, -0.009),
      c = point(1, half, -0.009),
      d = point(1, -half, -0.009)
    sheet(k, [a, b, c, d], roadFinish(way, false, index))
  },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.015, 'looseGravel:#b59977', gravelUV)
    yield
    gateAndPots(k)
    washingLine(k)
    yield
    garageRange(k)
  },
} satisfies Place
