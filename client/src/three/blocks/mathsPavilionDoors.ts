import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coursed,
  glass,
  panel,
  quad,
  ribbon,
  steel,
  stone,
  type PavilionEntrance,
} from '../regional/mathsCentreParts'
import type { P3 } from '../regional/placeParts'
import { linkHall, linkWall } from './mathsPavilionLinks'

// Street entrances of the six square pavilions. AccessAble, 12–19
// August 2024 (C, E, G, H), 2019 (F) and measurements only (D).
// The colours are those of the vestibules, also used in the CMS map.
// https://www.cms.cam.ac.uk/plans-downloads
type Lobby = 'C' | 'D' | 'G' | 'H'
type Wing = Lobby | 'E' | 'F'
const buff = 'stock:#fff6da:#c9af8a:0.86',
  iron = 'enamel:#323338',
  satin = 'metal:#928c84',
  bright = 'metal:#d9d9cb',
  screen = 'plateGlass:#799491',
  rose = '#c78492',
  plaster = '#e2dfd2',
  mat = 'matte:#8c6948'

// The survey gives clear widths of the working leaf, reader heights
// and the distance to the lift. The second screen in D gives 1.37 m
// with both leaves open. Keep all the university doors shut in game.
const openings = {
  C: { reader: 1.06, outer: 0.81, inner: 0.82, colour: '#f5a022' },
  D: { reader: 1.13, outer: 0.7, inner: 0.685, colour: '#d9bb51' },
  E: { reader: 1.08, outer: 0.805, inner: 0.805, colour: rose },
  F: { reader: 1.1, outer: 0.805, inner: 0.805, colour: plaster },
  G: { reader: 1.05, outer: 0.8, inner: 0.83, colour: '#af89c1' },
  H: { reader: 1.05, outer: 0.8, inner: 0.83, colour: '#4f9cd2' },
}
const lifts = {
  C: { distance: 6, width: 0.9 },
  D: { distance: 5, width: 0.89 },
  G: { distance: 7, width: 0.9 },
  H: { distance: 6, width: 0.89 },
}

// The working leaf includes two 66 mm stiles. Set the meeting rail
// relative to the left edge of the 1.52 m pair.
function meetingRail(clear: number) {
  return Math.round((clear + 0.132 - 0.76) * 1000) / 1000
}

function liftLobby(k: Kit, wing: Lobby, h: number) {
  const { distance, width } = lifts[wing],
    half = width / 2,
    light = 'light:#fffae4'
  // Frosted sidelights and a steel pair visible through the vestibule
  // in C, G and H. The same finish at D is an estimate.
  k.at(0, 0, -distance, 0, () => {
    k.box(0, h / 2, -0.108, 2.394, h, 0.072, iron)
    k.box(0, 2.149, 0.031, width + 0.21, 0.134, 0.201, 'metal:#b5ad9f')
    for (const s of [-1, 1]) {
      k.box((s * half) / 2, 1.041, 0.041, half - 0.008, 2.082, 0.074, 'metal:#aaa39e')
      k.box(s * (half + 0.05), 1.042, 0.079, 0.101, 2.084, 0.184, 'metal:#cdc6bb')
      k.box(s * 0.832, h / 2, 0.057, 0.493, h, 0.077, 'glass:#909c96')
      k.box(s * 0.832, 1.024, 0.115, 0.508, 0.134, 0.077, iron)
      k.cyl(s * 1.146, h / 2, 0.081, 0.071, 0.071, h, iron, 8)
    }
    k.box(0, 1.042, 0.078, 0.006, 2.084, 0.026, iron)
    k.box(0, 2.144, 0.139, 0.143, 0.067, 0.016, wing === 'C' ? light : 'light:#afbfea')
    k.box(0, 2.29, 0.061, 2.291, 0.151, 0.148, iron)
    k.box(0, 2.264, 0.162, 0.849, 0.088, 0.067, light)
    k.box(-half - 0.048, 1.005, 0.185, 0.084, 0.246, 0.035, satin)
    for (const y of [0.981, 1.03])
      k.cyl(
        -half - 0.048,
        y,
        0.207,
        0.016,
        0.016,
        0.011,
        wing === 'C' ? 'enamel:#783b3a' : bright,
        6,
        Math.PI / 2
      )
    k.box(0, 0.005, 0.139, width, 0.01, 0.124, bright)
    // Two green panels form a half-round landing.
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * i) / 8,
        b = (Math.PI * (i + 1)) / 8
      k.tri(
        [0, 0.012, 0.201],
        [1.117 * Math.cos(b), 0.012, 0.201 + 0.486 * Math.sin(b)],
        [1.117 * Math.cos(a), 0.012, 0.201 + 0.486 * Math.sin(a)],
        'glass:#508374'
      )
    }
    k.box(0, 0.013, 0.443, 0.014, 0.009, 0.487, 'metal:#454540')
  })
}

// Black screen, two closers and the slotted edging to the inset mat.
// The inner pulls and pale safety marks show through the street glazing.
function innerScreen(k: Kit, wing: Lobby) {
  const seam = -meetingRail(openings[wing].inner)
  quad(k, -0.759, 0.759, 0.049, 2.08, -3.07, screen)
  for (const m of [-1, 1]) {
    const handle = seam + m * 0.044
    k.rod(handle, 0.778, -3.183, handle, 1.453, -3.183, 0.014, bright, 6)
    for (const y of [0.778, 1.453]) k.rod(handle, y, -3.183, handle, y, -3.101, 0.014, bright, 6)
    k.box(m * 0.457, 2.041, -3.144, 0.292, 0.064, 0.088, bright)
    k.rod(m * 0.454, 2.049, -3.162, m * 0.592, 2.151, -3.244, 0.012, steel, 5)
    k.rod(m * 0.592, 2.151, -3.244, m * 0.692, 2.151, -3.116, 0.012, steel, 5)
    k.box(m * 0.868, 0.009, -1.324, 0.042, 0.016, 2.33, steel)
  }
  for (let i = -4; i <= 4; i++)
    for (const y of [0.895, 1.497]) quad(k, i * 0.15 - 0.034, i * 0.15 + 0.034, y, y + 0.018, -3.081, '#bec2bc')
  matEdge(k, -2.504)
  if (wing !== 'G') k.box(0.978, 1.07, -0.052, 0.091, 0.098, 0.064, bright)
}

// Small staggered tiles around the mat. Scale the paving courses to
// 14 cm, keeping the joints square to the threshold on every wing.
export function lobbyFloor(k: Kit, depth: number) {
  const far = -depth,
    near = 0.186,
    w = 1.208,
    tile = 'flags:#695a4d'
  k.box(0, -0.074, (near + far) / 2, 2 * w, 0.14, depth + near, '#60514b')
  const ring: P3[] = [
    [-w, 0, near],
    [w, 0, near],
    [w, 0, far],
    [-w, 0, far],
  ]
  const uv = ([x, , z]: P3): Vec2 => [2.88 * x, -3.21 * z]
  for (let i = 1; i <= 2; i++) {
    const a = ring[0],
      b = ring[i],
      c = ring[i + 1]
    k.tri(a, b, c, tile, [uv(a), uv(b), uv(c)])
  }
}

// Small white sticker on the fixed light above the card reader.
export function entryNotice(k: Kit, x: number, y: number) {
  k.box(x, y, 0.013, 0.158, 0.221, 0.017, '#c7d1bf')
  k.cyl(x, y + 0.037, 0.024, 0.049, 0.049, 0.009, '#8b3930', 12, Math.PI / 2)
  k.cyl(x, y + 0.037, 0.03, 0.04, 0.04, 0.008, '#e7dec2', 12, Math.PI / 2)
  k.box(x, y + 0.034, 0.036, 0.06, 0.014, 0.005, iron)
  k.box(x, y + 0.037, 0.04, 0.092, 0.011, 0.005, '#8b3930', 0, 0, -0.76)
  k.box(x, y - 0.045, 0.027, 0.098, 0.023, 0.006, '#4f685e')
}

export function matEdge(k: Kit, z: number) {
  k.box(0, 0.007, z, 1.733, 0.014, 0.087, iron)
  for (let i = -19; i <= 19; i++) {
    const x = i * 0.044
    k.tri([x - 0.013, 0.017, z - 0.039], [x - 0.013, 0.017, z + 0.039], [x + 0.013, 0.017, z + 0.039], steel)
    k.tri([x + 0.013, 0.017, z + 0.039], [x + 0.013, 0.017, z - 0.039], [x - 0.013, 0.017, z - 0.039], steel)
  }
}

export function entryLeaf(k: Kit, a: number, b: number, right: boolean, paint: string) {
  for (const x of [a + 0.033, b - 0.033]) k.box(x, 1.062, 0, 0.066, 2.125, 0.086, paint)
  for (const y of [0.042, 2.083]) k.box((a + b) / 2, y, 0, b - a, 0.085, 0.084, paint)
  const x = right ? b - 0.041 : a + 0.041
  k.rod(x, 0.778, 0.113, x, 1.453, 0.113, 0.014, bright, 6)
  for (const y of [0.778, 1.453]) k.rod(x, y, 0.113, x, y, 0.031, 0.014, bright, 6)
}

export function entryReader(k: Kit, x: number, y: number) {
  k.box(x, y, 0.007, 0.079, 0.151, 0.064, bright)
  k.box(x, y, 0.039, 0.051, 0.138, 0.025, iron)
}

function hallWalls(k: Kit, wing: Lobby) {
  if (wing === 'C') {
    // Facing the door from inside, four notices on the left and a
    // taller cabinet on the right. The shallow box faces the vestibule.
    for (const m of [-1, 1])
      k.cyl(m * 1.145, 1.922, -3.981, 0.181, 0.181, 0.071, 'light:#fff2d4', 12, 0, 0, Math.PI / 2)
    k.box(1.147, 1.25, -3.934, 0.042, 0.642, 0.574, plaster)
    for (const y of [1.105, 1.398])
      for (const z of [-4.069, -3.801]) {
        k.box(1.122, y, z, 0.018, 0.251, 0.217, '#e4e2d8')
        k.box(1.107, y + 0.047, z, 0.012, 0.112, 0.19, y > 1.25 ? '#508361' : '#44586c')
      }
    k.box(-1.146, 1.047, -4.046, 0.084, 1.973, 0.703, satin)
    for (const y of [0.674, 1.305]) k.box(-1.092, y, -4.038, 0.021, 0.469, 0.343, plaster)
    k.box(1.125, 0.824, -0.767, 0.14, 0.597, 0.408, 'enamel:#973e39')
  }
  if (wing === 'G' || wing === 'H') {
    k.box(1.142, 1.242, -3.852, 0.049, 1.079, 0.674, 'matte:#815d42')
    k.box(1.11, 1.619, -3.666, 0.025, 0.264, 0.209, wing === 'G' ? '#49638c' : plaster)
    // A pale cupboard and a matching painted panel by the outer pair.
    for (const m of [-1, 1]) {
      k.box(m * 1.147, 1.061, -0.831, 0.041, 2.122, 0.746, m < 0 ? '#dfdacd' : openings[wing].colour)
      k.box(m * 1.102, 1.033, -1.137, 0.084, 0.022, 0.143, satin)
    }
  }
}

function vent(k: Kit, x: number, w: number) {
  k.at(x, 8.332, -0.075, 0, () => {
    k.box(0, 0, 0, w, 0.612, 0.043, satin, -0.39)
    k.box(0, 0.009, 0.038, w - 0.112, 0.505, 0.034, glass, -0.39)
  })
}

// The first leaf of E opens by itself. The narrow extension gives
// 1.37 m clear in both frames. At F only the 0.80 m leaf opens.
function mainDoor(k: Kit, wing: Wing) {
  const e = wing === 'E',
    spec = openings[wing],
    colour = spec.colour,
    floor = k.ground(0, 0.05) + 0.047
  const h = 7.79 - floor,
    courtyard = e || wing === 'F',
    frame = courtyard ? satin : wing === 'C' ? 'enamel:#bcc7d0' : 'enamel:#c1b8a8',
    depth = courtyard ? 6.751 : lifts[wing].distance + 0.15
  k.at(0, floor, -0.195, 0, () => {
    // The terrain is lower than the photographed sill. Darken the high
    // strip behind the header so daylight still reaches the entry below.
    quad(k, -1.18, 1.18, 0.036, 2.164, 0, screen)
    quad(k, -1.18, 1.18, 2.164, h, 0, courtyard ? 'glass:#393a40' : 'glass:#536262')
    for (const x of [-1.139, -0.807, 0.811, 1.139]) k.box(x, h / 2, 0, 0.076, h, 0.119, frame)
    for (const y of [0.029, 2.162, h - 0.038]) k.box(0, y, 0, 2.372, 0.075, 0.115, frame)
    k.box(0.978, 1.089, -0.005, 0.303, 0.297, 0.067, frame)
    entryReader(k, 0.978, spec.reader)
    if (courtyard || wing === 'D') k.box(0.977, 1.416, 0.012, 0.158, 0.221, 0.017, '#dad5bf')
    else entryNotice(k, 0.977, 1.416)
    for (let i = -4; i <= 4; i++)
      for (const y of [0.895, 1.497])
        quad(k, i * 0.15 - 0.034, i * 0.15 + 0.034, y, y + 0.018, 0.013, '#babdb6')
    if (courtyard) k.box(0, -0.071, -3.322, 2.417, 0.142, 7.017, 'pavement:#4c403c')
    else lobbyFloor(k, depth)
    k.box(0, 0.006, -1.324, 1.694, 0.012, 2.272, courtyard ? mat : 'matte:#694934')
    k.box(0, h + 0.038, courtyard ? -3.406 : -depth / 2, 2.436, 0.087, courtyard ? 6.82 : depth, plaster)
    for (const m of [-1, 1]) {
      k.box(1.229 * m, h / 2, courtyard ? -3.365 : -depth / 2, 0.102, h, depth, colour)
      k.box(1.158 * m, 0.058, -1.626, 0.043, 0.117, 3.149, '#69555b')
    }
    for (const z of [0.031, -3.07])
      k.at(0, 0, z, 0, () => {
        const finish = z > 0 ? frame : iron
        const clear = z > 0 ? spec.outer : spec.inner
        // On the survey views from inside C, G and H the wider leaf
        // is on the left. The two screens are opposite handed.
        const meet = meetingRail(clear) * (z < 0 && !courtyard ? -1 : 1)
        entryLeaf(k, -0.76, meet, true, finish)
        if (wing !== 'F') entryLeaf(k, meet + 0.003, 0.76, false, finish)
        else k.box(0.194, 1.065, 0, 0.053, 2.134, 0.089, finish)
      })
    for (const x of [-0.994, 0.994]) k.box(x, 1.069, -3.071, 0.456, 2.14, 0.112, colour)
    k.box(0, (2.117 + h) / 2, -3.071, 2.396, h - 2.117, 0.117, colour)
    k.box(0, 2.029, -3.004, 0.369, 0.074, 0.066, steel)
    k.box(0, 2.057, -0.336, 0.516, 0.036, 0.158, 'light:#fff1d8')
    if (courtyard) {
      k.box(0, 1.406, -6.754, 2.391, 2.972, 0.091, 'castConcrete:#ccc2af')
      k.box(0, 1.109, -6.677, 0.957, 2.252, 0.084, iron)
      k.box(-0.3, 1.393, -6.632, 0.122, 1.168, 0.026, glass)
    } else {
      innerScreen(k, wing)
      liftLobby(k, wing, h)
      hallWalls(k, wing)
    }
    if (e) {
      k.box(-1.117, 0.913, -1.843, 0.145, 0.707, 0.613, 'enamel:#8f332f')
      k.box(-1.034, 0.891, -1.843, 0.021, 0.158, 0.139, '#dad4bd')
      k.box(1.148, 1.453, -0.766, 0.032, 0.486, 0.319, plaster)
    }
  })
  entryHead(k, e || wing === 'G', e || wing === 'C' || wing === 'H')
}

export function entryHead(k: Kit, openCentre: boolean, openSides: boolean) {
  // Two tilting vents and the pale panel in the course above.
  for (const h of [7.895, 8.735, 9.6]) k.box(0, h, -0.08, 2.36, 0.21, 0.32, stone)
  quad(k, -1.18, 1.18, 8, 8.63, -0.237, 'glass:#4c4044')
  quad(k, -1.18, 1.18, 8.84, 9.5, -0.198, panel)
  if (openCentre) {
    for (const x of [-0.586, 0.586]) vent(k, x, 1.151)
  } else k.box(0, 8.319, -0.201, 0.056, 0.644, 0.087, steel)
  if (openSides) {
    for (const s of [-1, 1]) {
      vent(k, s * 3.212, 1.634)
      vent(k, s * 6.011, 1.349)
    }
  }
}

export function entryBays(k: Kit, half: number, low: number) {
  // Five openings, with the two broad ones at the corners. Stop the
  // stone sill bands at the central door instead of drawing across it.
  coursed(
    k,
    -half,
    -1.18,
    [
      [-half, -5.311],
      [-4.053, -2.371],
    ],
    low,
    2,
    buff
  )
  coursed(
    k,
    1.18,
    half,
    [
      [2.371, 4.053],
      [5.311, half],
    ],
    low,
    2,
    buff
  )
}

function openingLight(k: Kit, x: number, y: number) {
  k.box(x, y, 0.123, 1.179, 1.361, 0.068, satin, -0.224)
  k.box(x, y + 0.013, 0.169, 1.074, 1.229, 0.038, glass, -0.224)
}

function upperLouvres(k: Kit, wing: Lobby) {
  k.box(0, 13.889, 0.079, 0.874, 1.824, 0.051, iron)
  for (let i = 0; i < 23; i++) {
    const y = 13.007 + i * 0.079
    quad(k, -0.432, 0.432, y, y + 0.037, 0.114, steel)
  }
  // Eight lights in the upper ribbon. The survey shows the seventh
  // open on G and the eighth on H.
  if (wing === 'G') openingLight(k, 3.156, 14.02)
  if (wing === 'H') openingLight(k, 4.418, 14.02)
}

export function entryRibbon(k: Kit, half: number, low: number, wing?: Wing) {
  // The pale plinth hides the lowest bank of basement lights at the
  // street elevation. The garden side retains the exposed lower floor.
  for (const s of [-1, 1]) {
    for (const [a, b] of [
      [2.371, 4.053],
      [5.311, half],
    ]) {
      k.box((s * (a + b)) / 2, (low + 6.004) / 2, -0.112, b - a, 6.254 - low, 0.038, 'matte:#aea598')
    }
  }
  ribbon(k, -half, half, 9.8, 11.3, [-4.657, -1.784, 1.784, 4.657])
  if (wing === 'E') for (const x of [-1.121, 0.119]) openingLight(k, x, 10.489)
  if (wing === 'G' || wing === 'C') openingLight(k, (5 * half) / 12, 10.489)
  if (wing === 'G') openingLight(k, -half / 12, 10.489)
  quad(k, -half, half, 11.3, 12, -0.06, panel)
  quad(k, -1.18, 1.18, 9.7, 9.8, -0.06, panel)
}

export function entryDoor(k: Kit, half: number, low: number, wing: Wing) {
  entryBays(k, half, low)
  mainDoor(k, wing)
  entryRibbon(k, half, low, wing)
  // A half-drawn blind marks the single light west of G.
  if (wing === 'G') {
    k.box(-3.212, 7.116, -0.15, 1.481, 1.076, 0.024, '#c9cbbf')
    for (let i = 0; i < 16; i++) k.box(-3.212, 6.602 + 0.065 * i, -0.129, 1.49, 0.02, 0.026, '#999d99')
  }
}

export function outerEntrance(wing: Lobby): PavilionEntrance {
  return {
    wall: (k, half, low, terrace) => (terrace ? linkWall(k, half, low) : entryDoor(k, half, low, wing)),
    upper: (k) => upperLouvres(k, wing),
    hall: (k, outline, from) => linkHall(k, outline, from, wing),
  }
}
