import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { inscription } from '../regional/kingStreetEast'
import { pikesGate, pillarBox } from '../regional/kingStreetEastPlan'
import {
  backWindows,
  black,
  box,
  door,
  gault,
  house,
  iron,
  joinery,
  lead,
  oldTile,
  pipe,
  stack,
  type Face,
  type Hole,
} from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { outline, pierced } from '../regional/quaysideParts'
import { strip } from '../regional/wallFrame'
import { elevation } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Jakenett's Almshouses, 90 and 94 King Street, founded in 1469 and rebuilt here in 1790.
// Listed Grade II. Openings, plaques and stacks follow photographs of 31 October 2015,
// 15 December 2017, 26 August 2018 and 23 August 2025.
// https://www.geograph.org.uk/photo/4913518
// https://www.geograph.org.uk/photo/5628017
// https://www.geograph.org.uk/photo/5628675
// https://www.geograph.org.uk/photo/5913584
// https://www.geograph.org.uk/photo/8137649
// The gable on Pike's Walk still carries a faded advertisement, seen on 26 December 2024.
// https://www.geograph.org.uk/photo/7954702
// The back of the range is an estimate from the 2022 surface.
const sides = [-1, 1],
  rubbed = ['#bd6242', '#ad5539', '#c97250', '#b55c40'],
  dark = ['#93452f', '#7f3a2a', '#a35439'],
  sill = '#2c2b29',
  stone = '#bd9f7a'

const windows = [-7.65, -1.75, 3.2, 8.3],
  doors = [-4.7, 6.2],
  plaques = [-4.7, 0.95]
const lights = (x: number): Hole[] => [
  { x, sill: 0.92, w: 1.36, h: 1.28 },
  { x, sill: 3.2, w: 1.36, h: 1.26 },
]

/** Bricks on edge, wider at the top, over an opening. */
function flatArch(k: Kit, x: number, y: number, w: number, h: number, n: number, flare = 0.16) {
  const spread = w + 2 * flare
  // Lime in the joints.
  plate(
    k,
    [
      [x - w / 2, y],
      [x + w / 2, y],
      [x + spread / 2, y + h],
      [x - spread / 2, y + h],
    ],
    [],
    '#b7a48f',
    0.006
  )
  for (let i = 0; i < n; i++) {
    const [a, b] = [i / n - 0.5, (i + 1) / n - 0.5],
      gap = 0.005
    plate(
      k,
      [
        [x + a * w + gap, y],
        [x + b * w - gap, y],
        [x + b * spread - gap, y + h],
        [x + a * spread + gap, y + h],
      ],
      [],
      rubbed[(i * 7 + n) % 4],
      0.012
    )
  }
}

/** Three narrow lights with arched heads in one white frame. */
function gothic(k: Kit, { x, sill: y, w, h }: Hole) {
  const each = (w - 0.12) / 3,
    z = -0.05
  k.box(x, y + h / 2, z - 0.03, w, h, 0.02, 'glass:#4a5560')
  k.box(x, y + h / 2, z - 0.016, w - 0.2, h - 0.1, 0.004, 'plateGlass:#8d979c')
  for (let i = 0; i < 3; i++) {
    const c = x + (i - 1) * each,
      half = each / 2 - 0.045,
      spring = y + h - 0.21
    // Frame of one light, cut to a blunt point.
    const head: Vec2[] = []
    for (let j = 0; j <= 8; j++) {
      const t = 1 - j / 4
      head.push([c + t * half, spring + 0.13 * (1 - Math.abs(t) ** 1.9)])
    }
    plate(
      k,
      [
        [c - each / 2, y],
        [c + each / 2, y],
        [c + each / 2, y + h],
        [c - each / 2, y + h],
      ],
      [[[c - half, y + 0.09], [c + half, y + 0.09], ...head]],
      joinery,
      z + 0.012
    )
    for (const u of [0.36, 0.68]) k.box(c, y + 0.05 + u * (h - 0.2), z, half * 2, 0.022, 0.03, joinery)
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.035), y + h / 2, z + 0.02, 0.07, h, 0.06, joinery)
    k.box(x + (s * each) / 2, y + h / 2, z + 0.02, 0.045, h - 0.06, 0.045, joinery)
    k.box(x, y + h / 2 + s * (h / 2 - 0.035), z + 0.02, w, 0.07, 0.06, joinery)
  }
  k.box(x, y - 0.035, 0.03, w + 0.14, 0.07, 0.16, sill)
}

type Line = [string, number?, boolean?]
const jakenett: Line[] = [
  ['Thomas Jakenett', 1.2],
  ['formerly a Burgeſs of this town'],
  ['and Agnes his wife Founded an'],
  ['Almſhouſe in the reign of Edw. the 4th'],
  ["1469, on the South ſide in Gt. St. Mary's"],
  ['Church-Yard, which was taken'],
  ['down in conſequence of an Act of'],
  ['Parliament being granted for Paving'],
  ['and lighting the town of Cambridge,'],
  ['and was rebuilt on this ſpot in the'],
  ['Year 1790 at the joint expence of'],
  ['the Univerſity and the Inhabitants'],
  ["of Gt. St. Mary's Pariſh.", 1.15],
]
const merrill: Line[] = [
  ['JOSEPH MERRILL', 1.1, true],
  ['late of this Town, Gentleman,'],
  ['at his Deceaſe, in the Year 1805,'],
  ["bequeathed to the Truſtees of Storey's Charity"],
  ['Cambridge, the Sum of 1667 Pounds'],
  ['Stock in the three per Cent Conſolidated'],
  ['Bank Annuities.'],
  ['In Truſt', 1.5, true],
  ['that they cauſe the Dividends ariſing'],
  ['from the ſame to be diſtributed'],
  ['half yearly to the poor Inhabitants of'],
  ['theſe Almſhouſes.'],
]

/** A tablet in a niche with an arched surround of red brick. */
function tablet(k: Kit, x: number, lines: Line[], tones: string[]) {
  const y = 2.98,
    w = 0.86,
    h = 0.98,
    arch = 0.13,
    ring = outline({ x, sill: y, w, h, arch })
  plate(k, ring, [], stone, -0.07)
  inscription(k, x, y + h / 2 - 0.02, -0.066, w - 0.04, h - 0.13, '#3a332b', stone, lines)
  for (const s of sides)
    for (let i = 0; i < 11; i++) {
      const wide = i % 2 ? 0.13 : 0.24
      k.box(
        x + s * (w / 2 + wide / 2),
        y + 0.04 + i * 0.077,
        0.004,
        wide - 0.008,
        0.066,
        0.024,
        tones[i % tones.length]
      )
    }
  const R = (w * w) / 8 / arch + arch / 2,
    span = Math.asin(w / 2 / R) * 1.22,
    n = 13
  for (let i = 0; i < n; i++) {
    const t = ((2 * i + 1) / n - 1) * span,
      r = R + 0.11
    k.box(
      x + r * Math.sin(t),
      y + h - R + r * Math.cos(t),
      0.006,
      (2 * span * R) / n - 0.01,
      0.22,
      0.026,
      tones[(i * 5) % tones.length],
      0,
      0,
      -t
    )
  }
  k.box(x, y - 0.04, 0.03, w + 0.34, 0.07, 0.1, '#3a3431')
  k.box(x, y - 0.11, 0.015, w + 0.44, 0.07, 0.06, dark[1])
}

function front(k: Kit, f: Face) {
  const { w, base, grade } = f,
    holes = windows.flatMap(lights),
    entries = doors.map((x): Hole => ({ x, sill: base + 0.01, w: 1.02, h: grade(x) + 2.12 - base })),
    niches = plaques.map((x): Hole => ({ x, sill: 2.98, w: 0.86, h: 0.98, arch: 0.13 }))
  pierced(k, box(w, base, 4.9), [...holes, ...entries, ...niches], gault, 0.09)
  holes.forEach((o, i) => {
    gothic(k, o)
    if (i % 2) flatArch(k, o.x, 4.47, 1.4, 0.2, 15, 0.1)
    else flatArch(k, o.x, 2.21, 1.4, 0.3, 15, 0.2)
  })
  for (const { x } of entries) {
    const foot = grade(x),
      head = foot + 2.12
    door(k, x, foot, 0.86, head - 0.07, black, { panels: 3, z: -0.06, flap: false })
    for (const s of sides) k.box(x + s * 0.47, (foot + head) / 2, 0, 0.09, head - foot, 0.13, joinery)
    k.box(x, head - 0.035, 0, 1.02, 0.08, 0.13, joinery)
    flatArch(k, x, head + 0.01, 1.04, 0.29, 11, 0.16)
    k.box(x + 0.85, foot + 2.3, 0.03, 0.19, 0.15, 0.06, iron)
  }
  tablet(k, plaques[0], merrill, dark)
  tablet(k, plaques[1], jakenett, rubbed)
  // Two oversailing courses below the gutter.
  k.box(0, 4.76, 0.02, w, 0.08, 0.05, gault)
  k.box(0, 4.85, 0.04, w, 0.09, 0.09, gault)
  k.box(0, 4.98, 0.17, w + 0.06, 0.1, 0.12, iron)
  pipe(k, -0.05, grade(-0.05) - 0.02, 4.9)
  k.cyl(w / 2 - 0.2, 2.5, 0.06, 0.02, 0.02, 4.4, iron, 5)
  for (const x of [-6.4, 0.6, 7.3]) k.box(x, 0.3, 0.006, 0.23, 0.15, 0.02, '#232323')
  // Cast plate at the corner of Pike's Walk.
  k.box(-w / 2 + 0.72, 4.52, 0.015, 1.02, 0.19, 0.03, '#1f1f1f')
  k.sign(-w / 2 + 0.72, 4.52, 0.032, 0.98, 0.16, 'KING STREET', '#eeece4', '#1b1b1b', 0, {
    border: false,
    weight: 600,
    height: 0.72,
    tracking: 0.03,
    pixelsPerMetre: 420,
  })
  // Roof windows in the slope of 38 degrees, stacks on the ridge.
  for (const x of [-5.0, 5.4]) {
    const tilt = Math.atan2(2.3, 2.9),
      run = 1.5
    k.at(x, 4.9 + run * (2.3 / 2.9) + 0.06, -run, 0, () => {
      k.box(0, 0, 0, 0.82, 1.1, 0.09, '#cfd2d0', tilt - Math.PI / 2)
      k.box(0, 0.04, 0.03, 0.66, 0.92, 0.06, 'glass:#7f909c', tilt - Math.PI / 2)
    })
  }
  stack(k, 0.35, -2.9, 6.6, 9.1, 0.95, 0.75, 2, 'stock:#b2b0a6')
  k.box(0.35, 7.3, -2.9, 1.06, 1.1, 0.86, 'stock:#b2b0a6')
  stack(k, w / 2 - 0.42, -3.1, 6, 10.3, 0.8, 1.35, 3, 'stock:#a8a69e')
}

/** The brick end on Pike's Walk with its ghost of an advertisement for bicycles. */
function gable(k: Kit, { w, base }: Face, ring: Vec2[]) {
  // Three beds of brick share their edges, so nothing lies in one plane twice.
  const low = 2.15,
    high = 4.12,
    from = -w / 2,
    to = w / 2,
    top = ring.slice(2)
  plate(
    k,
    [
      [from, base],
      [to, base],
      [to, low],
      [from, low],
    ],
    [],
    gault
  )
  plate(
    k,
    [
      [from, low],
      [to, low],
      [to, high],
      [from, high],
    ],
    [],
    'stock:#dcc8b4'
  )
  plate(k, [[from, high], [to, high], ...top], [], gault)
  // Traces of the painted words, as far as the 2017 and 2024 photographs show them.
  const faded = { border: false, weight: 700, tracking: 0.05, pixelsPerMetre: 200 }
  k.sign(0, 3.72, 0.006, w - 0.5, 0.62, 'CENTAUR CYCLES', 'transparent', '#7c7059', 0, {
    ...faded,
    height: 0.86,
  })
  k.sign(0.1, 3.17, 0.006, 3.4, 0.3, 'ARE THE BEST THE', 'transparent', '#826f57', 0, { ...faded, height: 0.8 })
  k.sign(0, 2.68, 0.006, w - 0.9, 0.5, 'WORLD PRODUCES', 'transparent', '#7e6d56', 0, { ...faded, height: 0.8 })
  k.box(0, low, 0.006, w, 0.05, 0.02, 'portland:#c9c4b4')
  // Tiles end in a mortared edge.
  for (let i = 1; i < top.length; i++)
    strip(
      k,
      [top[i - 1][0], top[i - 1][1] + 0.02, 0.03],
      [top[i][0], top[i][1] + 0.02, 0.03],
      0.07,
      0.12,
      '#6d6458'
    )
}

function letterBox(k: Kit) {
  const [x, z] = pillarBox,
    red = 'enamel:#b3211c'
  // The slot faces the street.
  k.at(x, 0.02, z, Math.PI, () => {
    k.cyl(0, 0.11, 0, 0.27, 0.28, 0.26, 'enamel:#1d1c1c', 20)
    k.cyl(0, 0.79, 0, 0.23, 0.23, 1.12, red, 20)
    k.cyl(0, 1.38, 0, 0.27, 0.255, 0.08, red, 20)
    k.cyl(0, 1.47, 0, 0.17, 0.265, 0.11, red, 20)
    k.cyl(0, 1.54, 0, 0.05, 0.17, 0.04, red, 20)
    k.box(0, 1.17, 0.205, 0.3, 0.075, 0.07, red)
    k.box(0, 1.155, 0.23, 0.24, 0.035, 0.028, '#241a19')
    k.box(0, 0.93, 0.218, 0.15, 0.2, 0.03, '#ece8dc')
    k.box(0, 0.6, 0.212, 0.3, 0.78, 0.03, red)
  })
}

/** Black palisade gate in two leaves, closed, between the gable and Milton House. */
function gate(k: Kit, site: Parameters<NonNullable<BuildingDetail['mass']>>[1]) {
  elevation(k, site, pikesGate[1], pikesGate[0], (w, _, grade) => {
    const n = Math.round(w / 0.13)
    for (let i = 0; i <= n; i++) {
      const x = -w / 2 + (w * i) / n,
        post = i % Math.round(n / 4) === 0
      k.box(x, grade(x) + (post ? 1.02 : 1), 0, post ? 0.08 : 0.028, post ? 2 : 1.86, post ? 0.08 : 0.028, iron)
    }
    for (const y of [0.18, 1.1, 1.72]) k.box(0, grade(0) + y, 0.02, w, 0.05, 0.03, iron)
  })
}

const a: Vec2 = [555.9, -363.6],
  b: Vec2 = [535.3, -363.3],
  c: Vec2 = [535.12, -356.65],
  corner: Vec2 = [556.8, -356.3],
  d: Vec2 = [556.65, -357.55]

export default {
  id: 'w136341489',
  name: 'Jakenett’s Almshouses',
  aliases: ["Jakenett's Almshouses", 'Jakenetts Almshouses', '90 King Street', '94 King Street'],
  view: [549.6, -372.6, 548.6, -363.5, 3],
  wall: gault,
  roof: 'slate:#8c6f5c',
  mass(k, site) {
    house(k, site, {
      quad: [a, b, c, d],
      section: [
        [0, 4.95],
        [2.95, 7.25],
        [6.2, 4.4],
      ],
      roof: [oldTile],
      wall: gault,
      over: 0.16,
      front: (f) => front(k, f),
      left: (f, ring) => gable(k, f, ring),
      right: true,
      back: ({ w, base }) => {
        plate(k, box(w, base, 4.4), [], gault)
        k.at(-w / 2 + 3.6, 0, 0, 0, () => backWindows(k, 4.4, [1.1, 3], 1))
      },
    })
    // A stack stands on the point of the gable.
    elevation(k, site, d, a, (w) => stack(k, 0.1, -0.42, 6.9, 9.35, 1.0, 0.72, 2, 'stock:#b2aea2'))
    // The end bay runs on a little under a longer slope.
    house(k, site, {
      quad: [d, [554.35, -357.55], [554.4, -356.2], corner],
      section: [
        [0, 4.35],
        [1.3, 3.5],
      ],
      roof: [oldTile],
      wall: gault,
      over: 0,
      left: true,
      right: true,
      back: true,
    })
    // Wing to Milton House, across the yard.
    house(k, site, {
      quad: [
        [543, -360.4],
        [543.2, -352.3],
        [549.8, -351.6],
        [549.6, -360.4],
      ],
      section: [
        [0, 5],
        [3.3, 7.2],
        [6.5, 4.8],
      ],
      roof: [oldTile],
      wall: gault,
      over: 0,
      right: true,
      front: ({ w, base }) => {
        plate(k, box(w, base, 5), [], gault)
        k.at(w / 2 - 2.4, 0, 0, 0, () => backWindows(k, 3.6, [1.1, 3.4], 1))
      },
      back: ({ w, base }) => {
        plate(k, box(w, base, 4.8), [], gault)
        k.at(-w / 2 + 2.4, 0, 0, 0, () => backWindows(k, 3.6, [1.1, 3.3], 1))
      },
    })
    // Low store beside the yard of the pub.
    house(k, site, {
      quad: [
        [539.2, -356.95],
        [536.65, -356.95],
        [536.9, -354.4],
        [539.4, -354.4],
      ],
      section: [
        [0, 2.7],
        [2.5, 2.4],
      ],
      roof: ['felt:#66686a'],
      wall: gault,
      over: 0,
      left: true,
      right: true,
      back: ({ grade }) => {
        door(k, 0, grade(0), 0.8, grade(0) + 1.95, '#3c4542', { z: 0.03 })
        k.box(0, 2.42, 0.04, 2.6, 0.12, 0.1, lead)
      },
    })
    gate(k, site)
    if (k.scope === 'district') letterBox(k)
    return true
  },
} satisfies BuildingDetail
