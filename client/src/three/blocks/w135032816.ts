import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { alleyYards } from '../regional/mawsonLanes'
import { cut, reveal, ring } from '../regional/tenisonMasonry'
import {
  apron,
  bayBand,
  bayPlan,
  buff,
  cantedBay,
  dark,
  dentils,
  downpipe,
  elevation,
  glazing,
  gutter,
  iron,
  mainRange,
  masonry,
  mix,
  opening,
  panel,
  quad,
  redShade,
  room,
  run,
  sash,
  sashPaint,
  slate,
  stack,
  wing,
  yellow,
  type Bay,
  type Point,
  type Quad,
} from '../regional/millTenisonShops'
import { shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 78 and 80 Mill Road. One footprint and one shop, but two quite different
// buildings above it: a red three-storey front with white bays at 80, and a
// low yellow one at 78. The survey blends their heights. The split and the
// heights here come from photographs of August 2015, December 2020 and
// December 2023. The product posters are plain coloured panels.
// https://www.geograph.org.uk/photo/6713650
// https://capturingcambridge.org/mill-road-area/mill-road/78-mill-road/
const redBrick = 'brick:#f8c4b4',
  gault = 'stock:#f8f6da',
  freestone = '#c4b89f',
  plum = 'enamel:#5a1f3f',
  orange = '#ee7f22',
  frame = '#3a3c40',
  pier = '#303236'
const datum = 9.98
const split = 1.2
const tall = { eaves: 9.2, ridge: 11.3 },
  low = { eaves: 6.7, ridge: 8.6 }
const bay: Bay = { width: 2.32, splay: 0.42, depth: 0.56, sill: 4.32, head: 6.42, cols: [1, 1], rows: 2 }

/** Coved cornice, flaring out in steps to a wide flat top. */
function crown(k: Kit, x: number) {
  bayBand(k, x, bay, bay.head, 0.1, 0.03, sashPaint)
  const lower = bayPlan(x, bay, 0.03),
    upper = bayPlan(x, bay, 0.2)
  for (let j = 0; j < 4; j++) {
    const a = j / 4,
      b = (j + 1) / 4
    // A quarter circle in section, hollow side outwards.
    const at = (i: number, t: number): Point => {
      const [u, z] = mix(lower[i], upper[i], 1 - Math.cos((t * Math.PI) / 2))
      return [u, bay.head + 0.1 + 0.3 * Math.sin((t * Math.PI) / 2), z]
    }
    for (let i = 0; i < 3; i++) quad(k, at(i, a), at(i + 1, a), at(i + 1, b), at(i, b), '#dedad0')
  }
  bayBand(k, x, bay, bay.head + 0.4, 0.1, 0.22, sashPaint)
  bayBand(k, x, bay, bay.head + 0.5, 0.035, 0.24, '#8d4a3f')
  bayBand(k, x, bay, bay.head + 0.535, 0.09, 0.29, '#e4e1d8')
}

function no80(k: Kit) {
  // Drawn about its own centre, 7.4 m wide.
  const w = split + 6.255
  const bays = [-1.6, 1.72]
  const pairs = bays.map((x) => x + 0.02)
  const lower = bays.map((x) => opening(x, 1.95, bay.sill - 0.05, bay.head + 0.1, 0.3))
  const upper = pairs.flatMap((x) => [-0.53, 0.53].map((d) => opening(x + d, 0.86, 7.16, 8.6, 0.1)))
  masonry(k, w, 3.4, tall.eaves, redBrick, [...lower, ...upper], '#7f5f55')
  for (const o of lower) {
    cantedBay(k, o.x, bay)
    crown(k, o.x)
    bayBand(k, o.x, bay, bay.sill - 0.16, 0.16, 0.05, sashPaint)
  }
  for (const o of upper) sash(k, o, 1, { head: 0, sill: freestone, curtain: 0.62 })
  for (const x of pairs) {
    // Paired stone lintels, lower at the ends, on a round shaft.
    k.box(x, 8.76, -0.01, 2.46, 0.22, 0.14, freestone)
    for (const s of [-1, 0, 1]) k.box(x + s * 1.09, 8.61, -0.01, s ? 0.28 : 0.3, 0.1, 0.14, freestone)
    k.box(x, 7.88, -0.07, 0.19, 1.44, 0.1, freestone)
    k.cyl(x, 7.86, 0.005, 0.065, 0.07, 1.16, freestone, 12)
    k.cyl(x, 8.48, 0.005, 0.12, 0.07, 0.14, freestone, 12)
    k.cyl(x, 7.24, 0.005, 0.08, 0.12, 0.14, freestone, 12)
    k.box(x, 7.1, 0.0, 2.3, 0.09, 0.2, freestone)
  }
  // Blank stone tablet. Its inscription is not legible in the photographs.
  k.box(0.05, 5.62, 0.02, 0.56, 0.24, 0.05, '#d3d0c6')
  k.box(0.05, 5.62, 0.02, 0.44, 0.31, 0.045, '#d3d0c6')
  dentils(k, w, 8.89, 0.24, redShade, 0.16)
  gutter(k, w, tall.eaves - 0.03, '#514a47')
  downpipe(k, w / 2 - 0.12, tall.eaves - 0.04, 4.2)
  k.rod(w / 2 - 0.12, 6.0, 0.08, w / 2 - 0.62, 6.25, 0.1, 0.038, iron, 7)
}

function no78(k: Kit) {
  const w = 6.255 - split
  const lights = [-1.63, 0.72].map((x) => opening(x, 0.93, 4.42, 5.95, 0.1))
  const half = w / 2,
    gain = 1.9
  // The stock scan is much darker than this pale brick, so lift it.
  const rect = (l: number, r: number, foot: number, top: number): Vec2[] => [
    [l, foot],
    [r, foot],
    [r, top],
    [l, top],
  ]
  cut(
    k,
    rect(-half, half, 3.4, low.eaves),
    lights.map((o) => ring(o)),
    gault,
    0,
    gain
  )
  for (const o of lights) reveal(k, ring(o), 0, -o.depth, gault, gault, gain)
  for (const o of lights) sash(k, o, 1, { head: 0.23, ears: 0.2, curtain: 0.55, sill: '#d8d2c2' })
  // The top of the wall oversails between a row of stepped brackets.
  const shadow = '#5f5743'
  k.box(0, 6.475, 0.04, w, 0.35, 0.09, shadow)
  cut(k, rect(-half, half, 6.3, 6.66), [], gault, 0.087, gain)
  for (const x of [-2.3, -0.94, 0.02, 1.55]) {
    k.box(x, 6.13, 0.04, 0.25, 0.4, 0.092, shadow)
    cut(k, rect(x - 0.125, x + 0.125, 5.93, 6.3), [], gault, 0.0875, gain)
    // Two short courses step back under each bracket.
    for (const [y, w, out] of [
      [5.885, 0.19, 0.066],
      [5.8, 0.12, 0.044],
    ]) {
      k.box(x, y, out / 2, w, 0.066, out, shadow)
      cut(k, rect(x - w / 2, x + w / 2, y - 0.024, y + 0.032), [], gault, out + 0.002, gain)
    }
  }
  k.box(0, low.eaves - 0.04, 0.09, w, 0.05, 0.06, '#d9d6cb')
  gutter(k, w, low.eaves - 0.01, '#2c3b38')
}

// Keep one shopping floor behind both buildings. The short checkout
// run, produce island and basket stack are estimates for the Local.
function groceryFloor(k: Kit, l: number, r: number) {
  room(k, { l: l + 0.65, r: r - 0.65, depth: 5.27, head: 3.2, tint: '#cbc6b9', floor: '#aaa69e' })
  const grocery = ['#b8452f', '#d8a43a', '#6d8b3f', '#ece6d6', '#8c5b36', '#d2712c']
  for (const x of [-3.87, -0.32, 3.23]) {
    k.at(x, 0.025, -5.07, 0, () => shelves(k, 3.32, frame, grocery))
    k.box(x, 2.235, -4.97, 3.32, 0.22, 0.18, orange)
    k.box(x, 2.102, -4.864, 3.22, 0.037, 0.05, 'light:#fcf7df')
  }
  for (const x of [-4.1, -1.34, 1.39, 4.21]) k.box(x, 3.158, -2.65, 0.155, 0.056, 3.83, 'light:#fbf6e8')

  // Three low checkout screens, scanners and bagging ledges below the
  // strip of window vinyl. Keep the far entrance clear of any furniture.
  const steel = 'metal:#bac2c7'
  for (const x of [-2.87, -1.64, -0.41]) {
    k.box(x, 0.446, -0.822, 1.063, 0.842, 0.59, frame)
    k.box(x, 0.89, -0.822, 1.14, 0.046, 0.66, steel)
    k.box(x - 0.197, 0.927, -0.775, 0.401, 0.028, 0.337, pier)
    k.box(x + 0.305, 0.95, -0.667, 0.396, 0.074, 0.288, '#858b91')
    k.box(x - 0.197, 1.121, -1.018, 0.093, 0.416, 0.082, steel)
    k.box(x - 0.197, 1.371, -0.992, 0.491, 0.351, 0.075, pier, -0.15)
    k.box(x - 0.197, 1.379, -0.947, 0.436, 0.283, 0.018, '#b6ccc8', -0.15)
    k.box(x - 0.197, 1.445, -0.942, 0.421, 0.098, 0.012, orange, -0.15)
    k.box(x + 0.305, 1.036, -0.68, 0.156, 0.099, 0.148, pier, -0.32)
  }
  k.box(-1.57, 2.311, -1.12, 2.24, 0.314, 0.089, plum)
  for (const x of [-2.42, -0.72]) k.box(x, 2.834, -1.12, 0.018, 0.732, 0.018, steel)
  k.sign(-1.57, 2.311, -1.071, 2.05, 0.249, 'Self checkout', 'transparent', '#fff5ed', 0, {
    weight: 600,
    height: 0.82,
    border: false,
  })

  // Raised crates of apples and citrus below a price rail.
  k.box(1.11, 0.473, -2.638, 2.63, 0.896, 1.02, '#51423a')
  for (const [i, tint] of ['#81a043', '#ea9a2c', '#b53c30', '#e1c353'].entries()) {
    const x = 0.131 + i * 0.652
    k.box(x, 0.981, -2.638, 0.629, 0.12, 0.952, '#302f2e')
    panel(k, x, 0.985, -2.157, 0.173, 0.072, '#feecd3')
    for (let j = 0; j < 6; j++)
      k.ball(
        x + ((j % 3) - 1) * 0.176,
        1.083 + (j % 2) * 0.012,
        -2.313 - Math.floor(j / 3) * 0.198,
        0.091,
        0.086,
        0.104,
        tint
      )
  }
  k.at(5.148, 0.025, -2.683, -Math.PI / 2, () => shelves(k, 2.854, frame, grocery, 3))
  k.box(4.873, 0.122, -0.601, 0.723, 0.194, 0.48, frame)
  k.box(4.873, 0.592, -0.601, 0.641, 0.746, 0.41, '#bf5b21')
  for (let i = 0; i < 8; i++) k.box(4.873, 0.472 + i * 0.068, -0.601, 0.696, 0.043, 0.47, orange)
  k.box(4.873, 0.972, -0.601, 0.615, 0.012, 0.402, '#5b3a34')
}

// The December 2020 photograph shows croissants on a panel by the
// cash machine. Suggest the folded pastry with curved bands and
// a few scored edges, keeping the lower part of this window clear.
function pastry(k: Kit, x: number, y: number, z: number, scale: number, angle: number) {
  k.at(x, y, z, 0, () => {
    const edge = (i: number, side: number): Point => {
      const a = (i - 5) * 0.271
      const radius = 0.264 + side * 0.131 * Math.cos(a)
      const u = Math.sin(a) * radius * scale,
        v = (Math.cos(a) * radius - 0.21) * scale
      return [Math.cos(angle) * u - Math.sin(angle) * v, Math.sin(angle) * u + Math.cos(angle) * v, 0]
    }
    for (let i = 0; i < 10; i++) {
      const a = edge(i, -1),
        b = edge(i, 1),
        c = edge(i + 1, 1),
        d = edge(i + 1, -1)
      k.tri(a, b, c, i % 2 ? '#f6bf67' : '#d88b3e')
      k.tri(a, c, d, i % 2 ? '#b05b29' : '#d17132')
    }
  })
}

function shop(k: Kit, w: number) {
  const l = -w / 2,
    r = w / 2
  groceryFloor(k, l, r)
  const light = (sill: number, head: number, transom?: number) => (s: number) => {
    k.box(0, sill / 2 - 0.01, 0.0, s, sill + 0.02, 0.15, pier)
    glazing(k, s, sill, head, frame, { stile: 0.05, rail: 0.06, transom })
  }
  const head = 3.16
  // Cash machine in a plum surround at the 82 end.
  run(k, [-5.55, 0.02], [-3.98, 0.02], light(0.62, head))
  panel(k, -4.77, 1.88, 0.02, 1.45, 2.44, '#4b1a35')
  panel(k, -4.72, 1.6, 0.03, 1.0, 1.5, orange)
  k.box(-4.72, 1.38, 0.05, 0.62, 0.72, 0.09, '#8d9196')
  panel(k, -4.72, 1.411, 0.097, 0.546, 0.526, pier)
  panel(k, -4.766, 1.496, 0.102, 0.333, 0.248, dark)
  panel(k, -4.72, 1.66, 0.103, 0.5, 0.05, '#e7c04a')
  for (let i = 0; i < 4; i++) {
    for (const x of [-4.956, -4.571]) panel(k, x, 1.573 - i * 0.05, 0.104, 0.028, 0.016, '#ecdfca')
    panel(k, -4.78, 1.295 - i * 0.032, 0.106, 0.128, 0.016, '#c7cacb')
  }
  k.box(-4.518, 1.448, 0.121, 0.063, 0.198, 0.046, frame)
  panel(k, -4.518, 1.49, 0.146, 0.051, 0.029, '#dcbc42')
  k.box(-4.72, 1.106, 0.12, 0.37, 0.039, 0.09, '#c7cacb')
  panel(k, -4.72, 1.106, 0.166, 0.296, 0.016, pier)
  run(k, [-3.98, 0.02], [-2.38, 0.02], light(0.62, head))
  // The product panel hangs in the top of the bay, with the checkout
  // visible underneath. The adjacent cash machine keeps its full surround.
  panel(k, -3.18, 2.51, -0.083, 1.368, 0.904, '#864727')
  pastry(k, -3.466, 2.654, -0.075, 1.064, 0.372)
  pastry(k, -2.907, 2.693, -0.074, 0.927, -0.316)
  pastry(k, -3.159, 2.32, -0.067, 1.325, -0.158)
  for (const x of [-3.652, -2.708]) k.box(x, 3.043, -0.083, 0.012, 0.162, 0.012, frame)
  run(k, [-2.38, 0.02], [-0.84, 0.02], light(0.62, head))
  run(k, [-0.84, 0.02], [0.58, 0.02], light(0.62, head))
  for (const x of [-1.6, -0.1]) panel(k, x, 1.02, 0.02, 1.36, 0.16, '#6c6f70')
  run(k, [1.54, 0.02], [2.95, 0.02], light(0.62, head, 2.66))
  // Rounded orange hours notice. Only the blocks of small print are
  // suggested. Keep the actual lettering on the main fascia.
  panel(k, 2.25, 1.56, 0.014, 1, 1.266, orange)
  for (const s of [-1, 1]) {
    const y = 1.56 + s * 0.633
    quad(
      k,
      [1.75, y, 0.014],
      [2.75, y, 0.014],
      [2.636, y + s * 0.117, 0.014],
      [1.864, y + s * 0.117, 0.014],
      orange
    )
  }
  panel(k, 2.12, 1.446, 0.019, 0.74, 0.682, '#5a1f3f')
  panel(k, 2.25, 2.061, 0.019, 0.756, 0.061, '#fff9ea')
  for (let i = 0; i < 6; i++) {
    const w = [0.399, 0.295, 0.545, 0.509, 0.48, 0.193][i]
    panel(k, 1.828 + w / 2, 1.703 - i * 0.091, 0.023, w, i === 1 ? 0.041 : 0.024, '#efdfca')
  }
  run(k, [4.42, 0.02], [5.55, 0.02], light(0.62, head, 2.66))
  // Both closed sliding leaves meet below the clear transom.
  k.box(3.685, 2.66, 0.0, 1.42, 0.1, 0.16, frame)
  k.box(3.685, 3.12, 0.0, 1.42, 0.08, 0.12, frame)
  panel(k, 3.685, 2.9, 0, 1.38, 0.38, 'plateGlass:#a1b7be')
  for (const x of [2.99, 4.38]) k.box(x, 1.58, 0, 0.08, 3.16, 0.14, frame)
  for (const x of [3.3475, 4.0225]) {
    k.at(x, 0, -0.075, 0, () => glazing(k, 0.675, 0.045, 2.61, frame, { stile: 0.044, rail: 0.09 }))
    for (const y of [0.98, 1.45]) panel(k, x, y, -0.089, 0.581, 0.043, '#d2d4cd')
  }
  k.box(3.685, 0.02, 0.0, 1.42, 0.05, 0.3, '#85847f')
  for (const [a, b] of [
    [l + 0.02, -5.55],
    [0.58, 1.54],
    [5.55, r - 0.02],
  ])
    k.box((a + b) / 2, 1.66, 0.02, b - a, 3.3, 0.18, pier)
  k.box(0.95, 1.15, 0.13, 0.32, 0.3, 0.09, '#17181a')
  for (const x of [-0.45, 0.06]) k.box(x, 0.36, 0.2, 0.46, 0.62, 0.24, '#d9dad7')
  // Lining between the glass and the underside of the fascia.
  k.box(0, 3.26, 0, w - 0.04, 0.22, 0.12, frame)
  // One forward box fascia ties the two buildings together.
  k.box(0, 3.72, 0.13, w - 0.02, 0.9, 0.36, plum)
  k.box(0, 4.19, 0.14, w, 0.045, 0.42, '#3e1329')
  quad(k, [l, 4.21, 0.34], [r, 4.21, 0.34], [r, 4.3, 0], [l, 4.3, 0], 'metal:#6d6e70')
  const text = { font: 'Arial,"Helvetica Neue",sans-serif', weight: 700, border: false, pixelsPerMetre: 280 }
  k.sign(-2.55, 3.72, 0.315, 5.5, 0.62, 'Open every day 7am - 11pm', 'transparent', '#f1ede8', 0, {
    ...text,
    height: 0.68,
  })
  k.sign(2.82, 3.72, 0.315, 2.95, 0.7, 'Sainsbury’s', 'transparent', orange, 0, { ...text, height: 0.78 })
  k.sign(5.12, 3.72, 0.315, 1.4, 0.7, 'Local', 'transparent', '#f1ede8', 0, {
    ...text,
    weight: 400,
    height: 0.78,
  })
}

const model: BuildingDetail = {
  id: 'w135032816',
  name: 'Sainsbury’s Mill Road',
  aliases: ['78 Mill Road', '80 Mill Road', 'Sainsbury’s Local Mill Road', 'Sainsburys Mill Road'],
  view: [1301.6, 406.65, 1297.5, 412.95, 4.3],
  wall: redBrick,
  roof: slate,
  eaves: tall.eaves,
  roofRise: tall.ridge - tall.eaves,
  mass(k, site) {
    const p = site.points
    const [a, b, c, d]: Vec2[] = [p[3], p[4], p[5], p[2]]
    const up = datum - foundationLevel(site)
    const t = 0.5 + split / 12.51
    const s = mix(a, b, t),
      e = mix(d, c, t)
    const left: Quad = [a, s, e, d],
      right: Quad = [s, b, c, e]
    // Both gables of 80 are rendered where they stand above their neighbours.
    const high = mainRange(k, site, left, {
      eaves: tall.eaves + up,
      ridge: tall.ridge + up,
      wall: redBrick,
      gables: [buff, buff],
      // The shop runs through under the party wall.
      right: { foot: 3.4 },
      rear: [
        opening(-1.6, 0.9, 4.3, 5.8, 0.1),
        opening(-1.6, 0.9, 7.1, 8.3, 0.1),
        opening(1.4, 0.9, 7.1, 8.3, 0.1),
      ],
    })
    mainRange(k, site, right, {
      eaves: low.eaves + up,
      ridge: low.ridge + up,
      wall: yellow,
      left: { foot: 3.4 },
      rear: [opening(0, 0.9, 4.3, 5.7, 0.1)],
    })
    const yaw = yawOf(a, b)
    const chimney = {
      w: 0.56,
      d: 1.25,
      foot: tall.ridge - 0.7,
      top: tall.ridge + 0.95,
      brick: redBrick,
      pots: 4,
    }
    stack(k, mix(high.left, high.right, 0.045), yaw, chimney)
    stack(k, mix(high.right, high.left, 0.045), yaw, chimney)
    wing(k, site, [p[1], p[6], p[7], p[0]], {
      eaves: 3.7,
      brick: yellow,
      form: 'flat',
      lights: [[[-0.8, 1.2, 0.9, 1.1]], [[1.4, 1.2, 0.9, 1.1]], [[0.6, 1.2, 0.9, 1.1]]],
      doors: [-1.6],
    })
    elevation(k, site, a, b, (w) => {
      k.at(0, up, 0, 0, () => {
        k.at((-w / 2 + split) / 2, 0, 0, 0, () => no80(k))
        k.at((w / 2 + split) / 2, 0, 0, 0, () => no78(k))
      })
      shop(k, w)
    })
    apron(k, site, a, b, 'w1530338643')
    alleyYards(k)
    return true
  },
}
export default model
