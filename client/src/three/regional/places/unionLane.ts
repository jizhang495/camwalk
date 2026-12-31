import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import { gauged } from '../bridgeLaneParts'
import { pitch, plate, rect, wall, type Point } from '../magdaleneRiver'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { leaf, pierced, type Hole } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { bayAt, bayOut, gates, grounds, half, projection, railings } from './plans/unionLane'

// The nine tall gables follow the bend from Union Lane to Scotland Road.
// 05/0069/REM, 20 April 2005, §§2.2, 8.19. EA TL4555 sets the roof heights.
// https://democracy.cambridge.gov.uk/Data/Planning/20050420/Agenda/Item%204.5%20-%20Land%20at%20Corner%20of%20Scotland%20Road.pdf#page=2
// https://www.rightmove.co.uk/house-prices/details/7c5d01b1-d87a-4bc7-9d76-aba2da0e5e54 (15 December 2025)
// https://www.rightmove.co.uk/house-prices/details/d0f88501-da2a-4f91-9e5d-9084f865db4b (12 June 2020)
const brick = 'mixedStock:#f1e6c8:#d1c6ad:0.28'
const stone = 'portland:#eddcb6'
const frame = 'enamel:#f0f1ed'
const lead = 'metal:#696972'
const cover = 'slate:#817b7c'
const black = 'enamel:#27252a'
const eaves = 7.864
const ridge = 9.823

const midpoint = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const corner = ([x, z]: Vec2, y: number): Point => [x, y, z]

type Light = Hole & { n: number }
function light(x: number, y: number, w: number, n = 2, h = 1.177): Light {
  return { x, sill: y - h / 2, w, h, n }
}

function casements(k: Kit, ring: Vec2[], lights: Light[], seed: number) {
  pierced(k, ring, lights, brick, 0.156)
  for (const { x, sill, w, h, n } of lights) {
    const y = sill + h / 2
    panel(k, x, y, -0.169, w + 0.02, h + 0.02, '#3f3b36')
    windowGlass(k, x, y, -0.133, w, h, seed++, sill < 2)
    if (seed % 4 === 1) panel(k, x - w * 0.323, y, -0.117, w * 0.305, h, '#8b8c88')
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.035), y, -0.068, 0.075, h, 0.09, frame)
      k.box(x, y + s * (h / 2 - 0.033), -0.071, w - 0.14, 0.069, 0.091, frame)
    }
    for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, y, -0.072, 0.082, h - 0.127, 0.082, frame)
    k.box(x, sill - 0.029, -0.021, w + 0.075, 0.066, 0.324, stone)
  }
}

// The doors sit at the back of deep, open arches. Render the real void
// and all the intrados so both cheeks are visible on the pavement approach.
function entrance(k: Kit, w: number, top: number, depth: number, shade: string) {
  const opening = { x: 0, sill: 0.038, w: 1.455, h: 2.384, arch: 0.708 }
  pierced(k, rect(-w / 2, -0.23, w / 2, top), [opening], brick, depth)
  gauged(k, opening, stone, 0.241)
  for (const s of [-1, 1]) k.box(0.86 * s, 1.714, 0.025, 0.287, 0.123, 0.092, stone)
  k.box(0, 2.506, 0.026, 0.211, 0.365, 0.086, stone)
  k.at(0, 0, -depth, 0, () => {
    panel(k, 0, 1.268, -0.027, 1.58, 2.542, '#3c3b35')
    k.box(-0.219, 1.134, 0.016, 0.883, 2.157, 0.063, shade)
    for (const y of [0.471, 1.564]) k.box(-0.218, y, 0.058, 0.688, 0.728, 0.032, shade)
    for (const x of [-0.689, 0.267, 0.675]) k.box(x, 1.158, 0.047, 0.067, 2.223, 0.097, frame)
    k.box(0.458, 1.52, 0.026, 0.338, 1.275, 0.041, 'glass:#66736c')
    for (const y of [0.853, 2.171]) k.box(0.458, y, 0.055, 0.357, 0.057, 0.069, frame)
    k.box(-0.214, 0.957, 0.069, 0.264, 0.054, 0.035, 'metal:#ad9f75')
    k.box(0.151, 1.054, 0.097, 0.118, 0.037, 0.063, 'metal:#c2c1b6')
  })
  k.box(0, 0.022, -depth / 2, 1.493, 0.062, depth + 0.09, 'flags:#beaf96')
}

function gutter(k: Kit, x: number, w: number, h: number) {
  k.box(x, h - 0.032, 0.074, w, 0.142, 0.162, black)
  k.box(x, h + 0.048, 0.149, w, 0.078, 0.114, lead)
}

function back(k: Kit, w: number, top: number, full: boolean) {
  const openings: Hole[] = []
  for (const y of full ? [1.321, 4.173, 6.864] : [1.321, 4.173]) {
    for (const x of w > 4 ? [-w * 0.238, w * 0.238] : [0]) {
      const a = y < 2 && x < 0
      openings.push({ x, sill: a ? 0.122 : y - 0.581, w: a ? 1.813 : 1.273, h: a ? 2.164 : 1.163 })
    }
  }
  pierced(k, rect(-w / 2, -0.264, w / 2, top), openings, brick, 0.131)
  for (const o of openings) {
    leaf(k, o.x, o.sill + o.h / 2, -0.123, o.w + 0.018, o.h + 0.018, 2, 1, frame, 0.068)
    k.box(o.x, o.sill - 0.027, -0.032, o.w + 0.096, 0.064, 0.268, stone)
  }
  gutter(k, 0, w, top)
}

// Meet the cross-ridge where the upper corners of the gable reach the
// main roof. The paired south gables have three lights all the way down.
function gable(k: Kit, width: number, depth: number, seed: number, paired = false) {
  const r = width / 2
  const upper = [
    light(0, 4.157, paired ? 1.58 : 1.284, paired ? 3 : 2),
    light(0, 6.871, paired ? 1.58 : 1.284, paired ? 3 : 2),
  ]
  if (paired) upper.unshift(light(0, 1.437, 1.58, 3))
  else entrance(k, width, 2.86, depth + 0.231, seed % 3 === 0 ? 'enamel:#5f735a' : 'enamel:#26362e')
  const sill = paired ? -0.229 : 2.86
  casements(
    k,
    [
      [-r, sill],
      [r, sill],
      [r, eaves],
      [0, ridge],
      [-r, eaves],
    ],
    upper,
    seed
  )

  for (const side of [-1, 1]) {
    const outside = side * r
    k.box(
      outside - side * 0.041,
      eaves / 2 - 0.108,
      -depth / 2 - 0.017,
      0.082,
      eaves + 0.216,
      depth + 0.024,
      brick
    )
    const t = r + 0.087,
      cornerY = eaves - 0.052,
      peakY = ridge + 0.093
    pitch(
      k,
      [
        [0, peakY, 0.169],
        [side * t, cornerY, 0.169],
        [side * t, cornerY, -depth - 0.081],
        [0, peakY, -depth - 4.96],
      ],
      cover
    )
    k.box(
      (side * t) / 2,
      (peakY + cornerY) / 2 - 0.055,
      0.094,
      Math.hypot(t, peakY - cornerY),
      0.128,
      0.138,
      black,
      0,
      0,
      -side * Math.atan2(peakY - cornerY, t)
    )
  }
}

function terrace(k: Kit, w: number, seed: number) {
  const bay = bayAt - w / 2
  const left = bay - half,
    right = bay + half
  plate(k, rect(-w / 2, -0.238, left, eaves), [], brick)
  const x = (w / 2 + right) / 2
  casements(
    k,
    rect(right, -0.238, w / 2, eaves),
    [light(x, 1.421, 1.135, 2, 0.934), light(x, 4.151, 0.954, 2, 1.032), light(x, 6.819, 0.954, 2, 1.031)],
    seed * 4
  )
  k.at(bay, 0, projection, 0, () => gable(k, half * 2, projection, seed))
  gutter(k, (left - w / 2) / 2, w / 2 + left, eaves)
  gutter(k, x, w / 2 - right, eaves)
  k.cyl(right + 0.083, 3.872, 0.078, 0.047, 0.047, 7.878, black, 6)
}

function pairedGables(k: Kit, w: number) {
  for (const side of [-1, 1]) {
    k.at((side * w) / 4, 0, 0.386, 0, () => gable(k, w / 2, 0.386, 11 + side, true))
  }
  k.cyl(0, 3.915, 0.427, 0.056, 0.056, 7.899, black, 6)
}

// The door at No. 3 faces the junction diagonally. Turn back the
// flanking walls to the two ends of the narrow splay.
function splay(k: Kit, a: Vec2, b: Vec2, c: Vec2) {
  function trim(end: Vec2): Vec2 {
    const t = 1.151 / Math.hypot(end[0] - b[0], end[1] - b[1])
    return [b[0] + (end[0] - b[0]) * t, b[1] + (end[1] - b[1]) * t]
  }
  const l = trim(a),
    r = trim(c)
  wall(k, l, r, (w) => {
    entrance(k, w, 2.871, 0.667, 'enamel:#223129')
    casements(k, rect(-w / 2, 2.871, w / 2, eaves), [light(0, 4.16, 0.628, 1), light(0, 6.837, 0.628, 1)], 13)
    k.box(0, 2.904, 0.048, 0.114, 0.221, 0.146, black)
    gutter(k, 0, w, eaves)
  })
  pitch(k, [corner(l, eaves), corner(r, eaves), corner(b, eaves)], lead)
  wall(k, a, l, (w) => {
    casements(
      k,
      rect(-w / 2, -0.218, w / 2, eaves),
      [light(-0.294, 4.155, 0.776, 1), light(-0.294, 6.857, 0.776, 1)],
      15
    )
    gutter(k, 0, w, eaves)
    k.cyl(-w / 2 + 0.088, 3.9, 0.083, 0.044, 0.044, 7.87, black, 6)
  })
  wall(k, r, c, (w) => {
    casements(
      k,
      rect(-w / 2, -0.218, w / 2, eaves),
      [light(-0.135, 1.409, 0.988), light(-0.135, 4.162, 0.988), light(-0.135, 6.851, 0.988)],
      12
    )
    gutter(k, 0, w, eaves)
  })
}

function longRoof(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, top = eaves, height = ridge) {
  const left = midpoint(a, d),
    right = midpoint(b, c)
  pitch(k, [corner(a, top), corner(b, top), corner(right, height), corner(left, height)], cover)
  pitch(k, [corner(d, top), corner(c, top), corner(right, height), corner(left, height)], cover)
  wall(k, left, right, (w) => k.box(0, height, 0, w + 0.028, 0.102, 0.141, lead))
  wall(k, c, d, (w) => back(k, w, top, top > 7))
}
function end(k: Kit, a: Vec2, b: Vec2, edge: number, peak: number, opposite = edge) {
  wall(k, a, b, (w) => {
    plate(
      k,
      [
        [-w / 2, -0.246],
        [w / 2, -0.246],
        [w / 2, opposite],
        [0, peak],
        [-w / 2, edge],
      ],
      [],
      brick
    )
    for (const side of [-1, 1]) {
      const h = side === 1 ? opposite : edge
      k.box(
        (side * w) / 4,
        (peak + h) / 2,
        0.051,
        Math.hypot(w / 2, peak - h) + 0.126,
        0.154,
        0.169,
        lead,
        0,
        0,
        -side * Math.atan2(peak - h, w / 2)
      )
    }
  })
}

// The three houses in the drive have a lower front roof over each door.
// On the adjoining slope the roof runs out over a wider, two-storey bay.
function shortFront(k: Kit, w: number, no: number) {
  const hand = no === 14 ? -1 : 1
  const x = hand * (w / 2 - 1.352)
  const bay = -hand * 1.352
  const span = w - 2.704
  const peak = 9.179,
    low = 3.871,
    high = 5.483
  const l = bay - span / 2,
    r = bay + span / 2
  k.at(x, 0, 0, 0, () => {
    entrance(k, 2.704, low, 0.853, 'enamel:#364033')
    gutter(k, 0, 2.704, low)
    k.cyl(1.239 * hand, 1.93, 0.071, 0.046, 0.046, 3.901, black, 6)
  })
  const run = 4.246
  const porch = (v: number): number => low - (v * (peak - low)) / run
  pitch(
    k,
    [
      [x - 1.352, low, 0],
      [x + 1.352, low, 0],
      [x + 1.352, peak, -run],
      [x - 1.352, peak, -run],
    ],
    cover
  )
  k.at(x, porch(-1.594) + 0.062, -1.594, 0, () => {
    const angle = Math.atan2(peak - low, run)
    k.box(0, 0, 0, 0.903, 0.102, 1.179, lead, angle)
    k.box(0, 0.05, 0.071, 0.741, 0.045, 1.018, 'glass:#77848c', angle)
  })
  k.at(bay, 0, bayOut, 0, () => {
    casements(
      k,
      rect(-span / 2, -0.26, span / 2, high),
      [light(0, 1.379, 1.664, 3, 0.946), light(0, 4.186, 1.664, 3, 1.124)],
      no
    )
    gutter(k, 0, span, high)
    for (const side of [-1, 1])
      k.box(side * (span / 2 - 0.033), 2.641, -bayOut / 2 - 0.008, 0.066, 5.694, bayOut + 0.016, brick)
  })
  // Close the rake beside the entrance, above the lower slope.
  const divide = hand === 1 ? r : l
  const topAtWall = high + ((peak - high) * bayOut) / (run + bayOut)
  k.at(divide, 0, 0, (hand * Math.PI) / 2, () =>
    plate(
      k,
      [
        [0, low],
        [run * hand, peak],
        [0, topAtWall],
      ],
      [],
      brick
    )
  )
  pitch(
    k,
    [
      [l, high, bayOut],
      [r, high, bayOut],
      [r, peak, -run],
      [l, peak, -run],
    ],
    cover
  )
  k.box(0, peak + 0.015, -run, w + 0.048, 0.084, 0.138, lead)

  // A lead-clad cheek and flashing surround each single dormer.
  k.at(bay, 0, -0.797, 0, () => {
    k.box(0, 7.475, -1.039, 1.612, 1.986, 2.081, lead)
    k.box(0, 8.508, -1.048, 1.726, 0.099, 2.28, lead)
    leaf(k, 0, 7.451, 0.031, 1.308, 1.354, 2, 1, frame, 0.063)
    k.box(0, 7.447, 0.088, 0.078, 1.336, 0.063, frame)
    k.box(0, 6.729, 0.104, 1.524, 0.128, 0.204, stone)
  })
}

function townHouse(k: Kit, site: Feature, no: number, edge: number) {
  const p = site.points
  const a = p[edge],
    b = p[(edge + 1) % 4],
    c = p[(edge + 2) % 4],
    d = p[(edge + 3) % 4]
  const lift = k.scope === 'building' ? 0 : k.ground(1446, -1589) - foundationLevel(site)
  k.at(0, lift, 0, 0, () => {
    longRoof(k, a, b, c, d)
    wall(k, a, b, (w) => terrace(k, w, no))
    if (no === 9) end(k, b, c, eaves, ridge)
    if (no === 10) end(k, d, a, eaves, ridge)
  })
}

function bend(k: Kit, site: Feature, no: number) {
  const [a, b, c, d, e, f] = site.points
  const lift = k.scope === 'building' ? 0 : k.ground(1446, -1589) - foundationLevel(site)
  k.at(0, lift, 0, 0, () => {
    longRoof(k, f, a, d, e)
    longRoof(k, a, b, c, d)
    if (no === 3) splay(k, f, a, b)
    else {
      wall(k, f, a, (w) => terrace(k, w, 2))
      wall(k, a, b, (w) => pairedGables(k, w))
    }
  })
}

function drive(k: Kit, site: Feature, no: number) {
  const [c, d, a, b] = site.points
  const lift = k.scope === 'building' ? 0 : k.ground(1450, -1626) - foundationLevel(site)
  k.at(0, lift, 0, 0, () => {
    const top = 5.36,
      peak = 9.179
    const left = midpoint(a, d),
      right = midpoint(b, c)
    pitch(k, [corner(d, top), corner(c, top), corner(right, peak), corner(left, peak)], cover)
    wall(k, c, d, (w) => back(k, w, top, false))
    wall(k, a, b, (w) => shortFront(k, w, no))
    if (no === 12) end(k, b, c, 3.871, peak, top)
    if (no === 16) end(k, d, a, top, peak, 5.483)
  })
}

// Narrow iron bars, with a slight outward kick above the high rail.
// The return leaves lie open on the right of the three direct paths.
function grille(k: Kit, w: number, leaf: boolean) {
  const h = leaf ? 0.879 : 1.112
  const n = Math.round(w / 0.149)
  for (const y of [0.171, h - 0.231]) k.box(0, y, 0, w, 0.041, 0.028, black)
  k.box(-w / 2, h / 2 - 0.014, 0, 0.049, h + 0.089, 0.045, black)
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    k.box(x, h / 2 - 0.065, 0, 0.019, h - 0.183, 0.022, black)
    k.box(x, h - 0.08, 0.018, 0.019, 0.176, 0.023, black, 0.226)
  }
}

export default {
  homes: {
    w879060150: (k, s) => townHouse(k, s, 9, 0),
    w879060151: (k, s) => townHouse(k, s, 7, 0),
    w879060152: (k, s) => townHouse(k, s, 5, 0),
    w131664709: (k, s) => bend(k, s, 3),
    w131664708: (k, s) => bend(k, s, 2),
    w879060149: (k, s) => townHouse(k, s, 4, 3),
    w879060148: (k, s) => townHouse(k, s, 6, 3),
    w879060147: (k, s) => townHouse(k, s, 8, 3),
    w879060146: (k, s) => townHouse(k, s, 10, 3),
    w879060155: (k, s) => drive(k, s, 12),
    w879060156: (k, s) => drive(k, s, 14),
    w131664706: (k, s) => drive(k, s, 16),
  },
  *paint(k) {
    yield* paintYard(k, grounds)
    for (const line of railings) yield* alongParts(k, line, 2.563, (w) => grille(k, w, false))
    for (const line of gates) yield* alongParts(k, line, 1.252, (w) => grille(k, w, true))
  },
} satisfies Place
