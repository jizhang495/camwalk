import { bridgeStart, hallEnd, hallHalf, hallSpring, hallStart } from '../arcadePlan'
import type { Kit } from '../kit'
import { leftBays, rightBays } from './bays'
import { first, rectangle, second } from './levels'
import { galleryLights, galleryPaving, galleryRail } from './mallGallery'
import { andrewsFascia, andrewsHead, hallPierDepth } from './upperGalleries'

// St Andrew's arm seen from the bridge. The upper lights, screens and
// rails differ on the two sides. The open galleries begin at the turn.
// https://www.geograph.org.uk/photo/6947479
// https://www.chapmantaylor.com/news/uniqlo-opens-first-cambridge-store-at-grand-arcade
const buff = 'portland:#f6d8ac',
  sill = 'portland:#e9c18f',
  plinth = 'stone:#b8aa9b',
  bronze = 'metal:#333943',
  silver = 'metal:#d0d4d3',
  lamp = '!#fff1ce'
const head = 4.24,
  coping = hallSpring - 0.19

// Wall space, +Z into the concourse. Set the pitch of the perforations
// independently of bay width. The short wide slots run in horizontal rows.
function panel(
  k: Kit,
  x: number,
  z: number,
  w: number,
  low: number,
  high: number,
  tint: string,
  bottom: number,
  top: number
) {
  const l = x - w / 2,
    r = x + w / 2,
    u = Math.round(w * 6) / 19,
    v = Math.round((high - low) * 20) / 23
  k.tri(
    [l, low, z],
    [r, low, z],
    [r, high, z],
    tint,
    [
      [0, 0],
      [u, 0],
      [u, v],
    ],
    [bottom, bottom, top]
  )
  k.tri(
    [l, low, z],
    [r, high, z],
    [l, high, z],
    tint,
    [
      [0, 0],
      [u, v],
      [0, v],
    ],
    [bottom, top, top]
  )
}

function pier(k: Kit, width: number, right: boolean, index: number) {
  const depth = hallPierDepth(right)
  k.box(0, 0.42, -depth / 2, width, 0.84, depth, plinth)
  k.box(0, (coping + 0.84) / 2, -depth / 2, width, coping - 0.84, depth, buff)
  if (width < 0.4) return
  // Small louvred vent in the polished brown stone.
  k.box(0, 0.368, 0.012, 0.204, 0.117, 0.028, bronze)
  for (let i = -2; i <= 2; i++) k.box(0, 0.368 + i * 0.019, 0.029, 0.188, 0.008, 0.014, 'metal:#9d9d98', -0.36)
  // Black flush plates opposite the wall-mounted downlights.
  if (right) k.box(0, 3.51, 0.009, 0.2, 0.432, 0.023, bronze)
  else {
    k.box(0, 3.83, 0.04, 0.17, 0.486, 0.109, bronze)
    k.box(0, 3.584, 0.053, 0.114, 0.012, 0.066, lamp)
    if (index % 2) {
      // The thin perforated blades are conspicuous seen from the bridge.
      k.box(0, 5.04, 0.406, 0.45, 0.046, 0.827, bronze)
      k.box(0, 5.04, 0.406, 0.412, 0.052, 0.782, 'perforated:#dfdee0')
      k.box(0, 5.153, 0.209, 0.035, 0.034, 0.418, bronze)
      k.box(0, 5.095, 0.399, 0.035, 0.148, 0.034, bronze)
    }
  }
}

function rightBay(k: Kit, w: number, index: number) {
  const bottom = 4.92,
    lintel = 13.21,
    upper = 12.32,
    opening = w * (index < 3 ? 0.49 : 0.57),
    jamb = (w - opening) / 2
  // Stepped limestone over the display, then slotted oak returns to a
  // tall double light. Frosted lower panes above the three UNIQLO bays.
  k.box(0, (head + bottom) / 2, -0.177, w, bottom - head, 0.304, sill)
  k.box(0, bottom - 0.165, -0.035, w, 0.33, 0.108, buff)
  k.box(0, (lintel + coping) / 2, -0.164, w, coping - lintel, 0.291, buff)
  const recessed = index % 2 === 1
  const frost = index < 3 || index === 4
  panel(k, 0, -0.215, opening, bottom, 9.16, frost ? 'glass:#b3d8e7' : 'glass:#5e7b85', 0.72, 1.69)
  panel(k, 0, -0.216, opening, 9.16, upper, recessed ? 'glass:#526674' : 'glass:#91a7b2', 1.31, 0.82)
  panel(k, 0, -0.101, opening, upper, lintel, 'perforated:#ffc184', 1.43, 0.93)
  for (const side of [-1, 1]) {
    const x = (side * opening) / 2,
      mid = x + (side * jamb) / 2
    panel(k, mid, -0.101, jamb, bottom, lintel, 'perforated:#ffbe82', 1.14, 1.56)
    k.box(x, (bottom + upper) / 2, -0.144, 0.119, upper - bottom, 0.204, '#b97a49')
    k.box(mid, (bottom + lintel) / 2, -0.098, 0.018, lintel - bottom, 0.021, '#966545')
    for (const y of [8.9, 9.42, upper]) k.box(mid, y, -0.087, jamb, 0.022, 0.034, '#966545')
  }
  k.box(0, upper - 0.071, -0.145, opening, 0.142, 0.198, '#cc935c')
  k.box(0, 7.04, -0.184, 0.055, 4.24, 0.104, bronze)
  k.box(0, 9.16, -0.126, opening, 0.518, 0.184, '#536271')
  for (const y of [8.9, 9.42]) k.box(0, y, -0.066, opening, 0.046, 0.121, silver)
  if (recessed) {
    k.box(0, 9.95, -0.065, opening, 1.041, 0.016, 'plateGlass:#bed8e3')
    k.box(0, 10.48, -0.061, opening, 0.048, 0.1, '#deb37f')
  } else k.box(0, 10.85, -0.182, 0.054, 2.96, 0.094, bronze)
}

function leftBay(k: Kit, w: number) {
  const lintel = 11.83
  k.box(0, (lintel + coping) / 2, -0.076, w, coping - lintel, 0.103, buff)
  k.box(0, lintel + 0.28, -0.035, w, 0.56, 0.103, sill)
  k.box(0, coping - 0.56, -0.016, 0.041, 1.12, 0.026, '#967f69')
  panel(k, 0, -0.125, w, head, lintel, 'glass:#546570', 1.23, 0.86)
  // Tubular silver rails stand off the curtain wall. Light grazes the
  // timber screens immediately above the lower and upper rails.
  const screen = w * 0.738
  for (const x of [-screen / 2, screen / 2]) k.box(x, 8.035, -0.056, 0.109, lintel - head, 0.146, bronze)
  for (const [low, high] of [
    [4.34, 4.67],
    [4.67, 5.47],
    [5.47, 9.39],
    [9.39, 9.72],
    [9.72, 10.55],
  ])
    panel(k, 0, -0.084, screen, low, high, 'perforated:#edbd90', low === 4.34 || low === 9.39 ? 1.93 : 1, 0.9)
  for (const y of [4.34, 5.47, 9.39]) {
    k.rod(-w / 2, y, -0.008, w / 2, y, -0.008, 0.058, silver)
    for (const side of [-1, 1]) k.box(side * (w / 2 - 0.023), y, -0.035, 0.046, 0.18, 0.174, bronze)
    if (y !== 5.47) k.box(0, y + 0.057, -0.05, screen - 0.14, 0.033, 0.028, lamp)
  }
  for (const y of [6.45, 7.43, 8.41, 10.55]) k.box(0, y, -0.069, screen, 0.021, 0.041, '#906246')
}

// Two walkways across the central atrium, each with an open graphite
// balustrade, timber capping and narrow vertical lights on the standards.
// https://www.geograph.org.uk/photo/6922894
// https://www.geograph.org.uk/photo/6499387
function bridge(k: Kit, deck: number) {
  const span = 2 * hallHalf,
    depth = hallEnd - bridgeStart,
    z = -(hallEnd + bridgeStart) / 2,
    underside = deck - 0.57
  k.box(0, underside + 0.097, z, span, 0.146, depth, '#fff4de')
  k.box(0, underside + 0.365, z, span, 0.39, depth - 0.214, '#fff4de')
  galleryPaving(k, rectangle(-hallHalf, hallHalf, bridgeStart, hallEnd), deck)
  for (const edge of [-1, 1]) {
    const face = z + edge * (depth / 2 - 0.13)
    k.at(0, 0, face, edge < 0 ? Math.PI : 0, () => galleryRail(k, span, deck, true))
    // Acoustic panels in the soffit, in two rows either side of the spots.
    const back = z + edge * 0.74
    for (let i = -8; i <= 8; i++) {
      const x = i * 0.455
      k.convexGround(
        [
          [x - 0.17, back - 0.17],
          [x + 0.17, back - 0.17],
          [x + 0.17, back + 0.17],
          [x - 0.17, back + 0.17],
        ],
        underside + 0.011,
        'perforated:#fff6e5'
      )
    }
  }
  for (let i = -2; i <= 2; i++) {
    k.box(i * 1.59, underside + 0.027, z, 0.2, 0.031, 0.2, '#8a7b63')
    k.cyl(i * 1.59, underside + 0.01, z, 0.08, 0.08, 0.02, lamp, 8)
  }
}

export function gallery(k: Kit) {
  for (const side of [-1, 1]) {
    const bays = side > 0 ? rightBays : leftBays,
      yaw = (-side * Math.PI) / 2
    for (const [i, s] of bays.entries()) {
      const a = Math.max(hallStart, s - 0.25),
        b = Math.min(hallEnd, s + 0.25)
      k.at(side * hallHalf, 0, -(a + b) / 2, yaw, () => pier(k, b - a, side > 0, i))
      if (s >= bridgeStart) continue
      const next = bays[i + 1],
        w = next - s - 0.5
      k.at(side * hallHalf, 0, -(s + next) / 2, yaw, () => {
        if (side > 0) rightBay(k, w, i)
        else leftBay(k, w)
      })
    }
    const z = -(hallStart + hallEnd) / 2
    k.box(side * (hallHalf + 0.01), coping + 0.07, z, 0.24, 0.14, hallEnd - hallStart, buff)
    const length = hallEnd - bridgeStart - 0.5,
      end = -(hallEnd + bridgeStart) / 2,
      top = first - 0.02
    k.box(side * (hallHalf + 0.067), 0.42, end, 0.125, 0.84, length, plinth)
    k.box(side * (hallHalf + 0.067), (top + 0.84) / 2, end, 0.125, top - 0.84, length, buff)
  }
  bridge(k, first)
  bridge(k, second)
  const middle = (bridgeStart + hallEnd) / 2
  for (const x of [-2.82, 0, 2.82]) galleryLights(k, x, andrewsHead, middle)
  const { centres, soffit, depth } = andrewsFascia
  for (const s of centres)
    k.box(0, (andrewsHead + soffit) / 2, -s, hallHalf * 2, andrewsHead - soffit, depth, buff)
  k.box(
    0,
    (hallSpring + andrewsHead) / 2,
    -middle,
    hallHalf * 2,
    hallSpring - andrewsHead,
    hallEnd - bridgeStart,
    buff
  )
}
