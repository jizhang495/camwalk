import type { Kit } from './kit'
import { opening, panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import { book, bookcase } from './blocks/pressDisplay'
import { BookPrints } from './blocks/pressPrints'
import { windowGlass } from './wallPanel'

// The west entrance of Hobson's Passage at Waterstones, 22 Sidney St.
// Local X is measured from the north end of w135595983. The surveyed
// passage below the building remains open; this is only the outer joinery.
// https://theedkins.co.uk/jo/walks/lahobson1b.jpg
// Mr Ignavy, 4 April 2018, https://www.geograph.org.uk/photo/5737489
// The angled returns and chequered apron are compressed to the surveyed shop line.
// https://www.geograph.org.uk/photo/4899873 shows the projecting blade.
const ashlar = 'portland:#d8c6ad',
  pale = 'portland:#ede0c9'
const shadow = 'portland:#988870',
  stone = 'portland:#c7b79f'
const oak = '#b8784a',
  mould = '#cf925e',
  walnut = '#512e23'
const bronze = 'metal:#b69157'
const lettering = { font: 'Arial,sans-serif', weight: 400, border: false, pixelsPerMetre: 520 }
const pane = 'plateGlass:#a1b7be'
const leftJamb = 0.233,
  northDoor = 0.405,
  southDoor = 0.571,
  rightJamb = 0.722

// Drape the black and ivory diamonds just above the 33 mm Sidney flags.
// The apron remains in the shop bay, clear of the slab by Hobson's Passage.
export function waterstonesThreshold(k: Kit, w: number) {
  const count = 23
  const step = (w * (rightJamb - leftJamb)) / count
  const half = step / 2
  k.place(true, () => {
    for (let i = 0; i < count; i++) {
      const x = w * leftJamb + i * step
      for (let j = 0; j < 3; j++) {
        const z = 0.086 + j * step
        const point = (u: number, v: number): [number, number, number] => [x + u * half, 0.041, z + v * half]
        const a = point(0, 1),
          b = point(1, 2),
          c = point(2, 1),
          d = point(1, 0)
        // The first course catches the warm shop light under the sill.
        const dark = j === 0 ? '#554945' : '#565056',
          ivory = j === 0 ? '#bca68d' : '#c8beb0'
        k.tri(a, b, c, dark)
        k.tri(a, c, d, dark)
        k.tri(a, point(0, 2), b, ivory)
        k.tri(b, point(2, 2), c, ivory)
        k.tri(c, point(2, 0), d, ivory)
        k.tri(d, point(0, 0), a, ivory)
      }
    }
  })
  // Keep the folding board against the north reveal, inside the 32 cm
  // walking radius. The lettering changes, so sketch an open book in chalk.
  const x = w * northDoor
  k.at(x, k.ground(x, 0.294) + 0.041, 0.294, 0, () => {
    k.box(0, 0.625, 0, 0.469, 0.891, 0.022, '#253035')
    for (const s of [-1, 1]) {
      k.box(s * 0.251, 0.558, 0, 0.044, 1.119, 0.044, mould, 0, 0, s * 0.034)
      stroke(k, 0, 0.884, 0.147 * s, 0.943, 0.015, 0.012, '#fff1dc')
      stroke(k, 0.147 * s, 0.943, 0.147 * s, 0.819, 0.015, 0.012, '#fff1dc')
      stroke(k, 0.147 * s, 0.819, 0, 0.76, 0.015, 0.012, '#fff1dc')
    }
    stroke(k, 0, 0.88, 0, 0.755, 0.015, 0.009, '#ffe7bd')
    for (const y of [0.183, 1.058]) k.box(0, y, 0.004, 0.5, 0.041, 0.034, oak)
    for (let i = 0; i < 6; i++) {
      const y = 0.677 - i * 0.064 - (i > 2 ? 0.051 : 0)
      const width = [0.315, 0.398, 0.265, 0.371, 0.309, 0.17][i]
      stroke(
        k,
        -width / 2,
        y,
        width / 2,
        y + 0.021,
        0.015,
        i % 3 ? 0.014 : 0.028,
        i % 3 ? '#dddace' : '#91cee1'
      )
    }
  })
}

// Cut-back pilaster between shop and passage. The upper console curls
// forward below a carved mask, with a narrower hanging leaf below it.
function consoleStone(k: Kit) {
  k.box(0, 1.824, 0.179, 0.492, 3.648, 0.183, ashlar)
  for (const s of [-1, 1]) {
    k.box(0.238 * s, 1.856, 0.261, 0.045, 3.682, 0.078, pale)
    k.cyl(0.212 * s, 1.886, 0.298, 0.018, 0.019, 3.665, stone, 8)
  }
  for (const y of [0.108, 3.628, 3.721, 3.88]) {
    const w = y < 1 ? 0.516 : 0.532 + (y - 3.582) * 0.52
    k.box(0, y, 0.224, w, 0.081, 0.214, y === 3.721 ? shadow : pale)
  }
  for (const s of [-1, 1]) {
    for (const [y, r, z] of [
      [2.807, 0.087, 0.333],
      [3.424, 0.143, 0.346],
    ]) {
      k.cyl(0.095 * s, y, z, r, r, 0.082, stone, 12, 0, 0, Math.PI / 2)
      k.cyl(0.141 * s, y, z, r * 0.57, r * 0.57, 0.031, pale, 12, 0, 0, Math.PI / 2)
    }
    k.box(0.108 * s, 3.078, 0.343, 0.044, 0.502, 0.101, ashlar, -0.159)
  }
  for (let i = -2; i <= 2; i++) {
    k.ball(i * 0.043, 2.65 + Math.abs(i) * 0.036, 0.329, 0.027, 0.144, 0.063, i % 2 ? ashlar : shadow)
    k.ball(i * 0.051, 3.314, 0.432, 0.029, 0.124, 0.056, i % 2 ? pale : stone)
    k.box(i * 0.058, 3.845, 0.384, 0.047, 0.192, 0.061, ashlar, 0.108, 0, -i * 0.16)
  }
  k.ball(0, 3.696, 0.383, 0.124, 0.154, 0.089, stone)
  k.ball(0, 3.697, 0.475, 0.027, 0.048, 0.019, pale)
  for (const s of [-1, 1]) {
    k.rod(0.024 * s, 3.749, 0.459, 0.087 * s, 3.758, 0.448, 0.013, pale, 6)
    k.ball(0.063 * s, 3.724, 0.454, 0.023, 0.011, 0.012, shadow)
    for (let i = 0; i < 3; i++)
      k.ball(s * (0.118 + i * 0.016), 3.74 - 0.055 * i, 0.395, 0.039, 0.046, 0.043, ashlar)
  }
}

const jackets = ['#8f4434', '#deac54', '#426475', '#ecd8a4', '#347578', '#c05337', '#4e3648']

function display(k: Kit, prints: BookPrints, centre: number, width: number, south: boolean) {
  k.box(centre, 0.225, 0.139, width, 0.381, 0.125, oak)
  for (const y of [0.073, 0.388, 2.305]) k.box(centre, y, 0.187, width, 0.064, 0.158, mould)
  for (const s of [-1, 1]) {
    const x = centre + s * width * 0.249
    k.box(x, 0.219, 0.207, width * 0.444, 0.218, 0.021, walnut)
    k.box(x, 0.219, 0.221, width * 0.423, 0.184, 0.013, '#daa67a')
    k.box(centre + s * width * 0.417, 1.35, 0.112, 0.017, 1.86, 0.044, bronze)
  }
  // Five ledges on the north side. The partly obscured south case
  // gets deeper gaps between the ledges above the low stacks.
  panel(k, centre, 1.35, 0.065, width, 1.92, south ? 'light:#774c2d' : 'light:#886036', 0.34, 0.93)
  // Look past the low stacks to a narrow bookcase. Its top shelf sits
  // behind the tilted jackets, with the spines facing towards the glass.
  if (south) bookcase(k, opening(centre - width * 0.107, width * 0.437, 0.068, 2.233, -0.071), 1, 5)
  const levels = south ? [0.446, 0.817, 1.259, 1.809] : [0.446, 0.789, 1.145, 1.518, 1.888]
  const counts = south ? [5, 6, 4, 5] : [5, 5, 5, 4, 6]
  const length = width * 0.84
  for (const [i, y] of levels.entries()) {
    const count = counts[i]
    k.box(centre, y, 0.141, length, 0.026, 0.144, oak)
    k.box(centre, y, 0.214, length, 0.013, 0.005, bronze)
    for (let j = 0; j < count; j++) {
      const index = 7 * i + 5 * j + (south ? 13 : 0)
      const x = centre + length * ((j + 0.5) / count - 0.5) + 0.027 * Math.sin(index)
      const base = y + 0.013
      if ((south && i === 0 && j % 2 === 0) || index % 11 === 4) {
        for (let n = 0; n < 3 + (index % 3); n++) {
          const cover = jackets[(index + n) % jackets.length]
          k.box(x + n * 0.006, y + 0.039 + n * 0.052, 0.15, 0.231, 0.052, 0.117, cover)
        }
      } else if ((index + 3 * i) % 8 === 2) {
        for (let n = 0; n < 5; n++) {
          const h = 0.214 + 0.031 * ((i + n) % 3)
          k.box(x + (n - 2) * 0.047, base + h / 2, 0.145, 0.045, h, 0.115, jackets[(i + n) % jackets.length])
        }
      } else {
        const h = 0.246 + (index % 4) * 0.019
        book(k, prints, x, base, 0.174 + (index % 3) * 0.015, h * 0.71, h, index)
      }
    }
  }
  for (const s of [-1, 1]) {
    const x = centre + width * 0.28 * s
    k.box(x, 2.233, 0.152, 0.134, 0.092, 0.106, walnut)
    k.box(x, 2.199, 0.207, 0.092, 0.038, 0.012, 'light:#ffda93')
  }
  k.box(centre, 1.345, 0.228, width - 0.124, 1.86, 0.007, pane)
}

function entrance(k: Kit, half: number) {
  // The solid surveyed wall sits just behind the doors. Bring the cases
  // forward and splay their end panels back to the two door leaves.
  const splay = 0.307,
    recess = 0.119
  const leaf = half - splay
  const end = Math.hypot(splay, recess)
  // The photo shows a warm stack on the left and a darker aisle behind
  // the right door. Keep these layers clear of the handles and glazing.
  panel(k, 0, 1.18, 0.062, 2 * half, 2.36, 'light:#87502d', 0.26, 0.89)
  panel(k, 0.372, 1.162, 0.068, 0.489, 1.704, '#35251f', 0.39, 1)
  panel(k, 0.668, 1.051, 0.073, 0.109, 2.083, '#774229')
  panel(k, 0.73, 1.061, 0.076, 0.022, 2.098, mould)
  panel(k, 0.139, 2.084, 0.083, 0.083, 0.042, 'light:#ffd283')
  for (let i = 0; i < 3; i++) {
    const y = 1.144 + i * 0.302
    k.box(-0.477, y, 0.081, 0.794, 0.035, 0.028, mould)
    for (let j = 0; j < 11; j++) {
      const h = 0.166 + ((i + j) % 3) * 0.039
      panel(k, -0.821 + 0.069 * j, y + h / 2 + 0.017, 0.081, 0.062, h, jackets[(i + 3 * j) % jackets.length])
    }
    panel(k, 0.419, 0.435 + 0.18 * i, 0.071, 0.393, 0.038, '#805132')
  }
  k.box(-0.572, 0.563, 0.079, 0.686, 0.759, 0.027, '#543423')
  k.box(-0.548, 0.933, 0.083, 0.729, 0.049, 0.031, mould)
  k.box(0, 0.063, 0.13, 2 * leaf, 0.068, 0.181, bronze)
  k.box(0, 1.184, 0.124, 0.072, 2.252, 0.079, oak)
  for (const s of [-1, 1]) {
    k.at(s * (leaf + splay / 2), 0, 0.109 + recess / 2, -s * Math.atan2(recess, splay), () => {
      k.box(0, 0.206, 0, end, 0.412, 0.085, oak)
      panel(k, 0, 1.352, -0.03, end, 1.896, 'light:#a96833', 0.45, 0.94)
      for (let i = 0; i < 4; i++) {
        const y = 0.686 + i * 0.422
        panel(k, 0, y, -0.019, end, 0.044, '#5f3c24')
        panel(k, s * 0.039, y + 0.062, -0.017, 0.032, 0.034, 'light:#ffda87')
      }
      k.box(0, 1.352, 0, end, 1.896, 0.007, pane)
      for (const y of [0.399, 2.273]) k.box(0, y, 0.019, end, 0.055, 0.08, mould)
    })
    const x = s * leaf * 0.5
    k.box(x, 1.178, 0.109, leaf - 0.062, 2.165, 0.007, pane)
    k.box(s * leaf, 1.183, 0.121, 0.102, 2.32, 0.099, oak)
    for (const y of [0.193, 1.021, 2.238]) k.box(x, y, 0.132, leaf - 0.064, 0.098, 0.084, oak)
    k.box(x, 0.118, 0.17, leaf - 0.097, 0.091, 0.023, bronze)
    k.box(s * 0.13, 1.099, 0.204, 0.025, 0.46, 0.036, bronze)
    for (const y of [0.889, 1.311]) k.box(s * 0.13, y, 0.154, 0.032, 0.03, 0.092, bronze)
  }
}

// The first Joshua Taylor sash in MarketPassage.tsx sits at 7.92 m
// along this wall frame. Its frontage turns gently away towards Market
// Street, from 8.5 to 8.9 m across. The reflected bay spacing is approximate.
function transom(k: Kit, left: number, right: number, tint: string) {
  const lo = 2.343,
    hi = 3.077,
    z = 0.083
  const l: [number, number] = [left - 7.92, 8.35 + left * 0.047]
  const r: [number, number] = [right - 7.92, 8.35 + right * 0.047]
  k.tri([left, lo, z], [right, lo, z], [right, hi, z], tint, [l, r, r], [1.14, 1.1, 0.62])
  k.tri([left, lo, z], [right, hi, z], [left, hi, z], tint, [l, r, l], [1.14, 0.62, 0.67])
}

function bookshop(k: Kit, w: number) {
  const left = w * leftJamb,
    right = w * rightJamb,
    wide = right - left,
    c = (left + right) * 0.5
  const north = w * northDoor,
    south = w * southDoor
  // One sheet of the Press bookshop's original illustrations serves both cases.
  const prints = new BookPrints()
  display(k, prints, (left + north) / 2, north - left, false)
  display(k, prints, (south + right) / 2, right - south, true)
  prints.hang(k)
  k.at((north + south) / 2, 0, 0, 0, () => entrance(k, (south - north) / 2))
  for (const x of [left, north, south, right]) {
    k.box(x, 1.196, 0.144, 0.133, 2.392, 0.202, oak)
    k.box(x, 1.196, 0.246, 0.034, 2.392, 0.041, mould)
  }
  // White lettering mounted in front of the continuous glazed transom.
  // Only the two major mullions carry through from the lower cases.
  transom(k, left, north, 'streetWindow:#cda566')
  transom(k, north, south, 'streetWindow:#a9947d')
  transom(k, south, right, 'streetWindow:#b58952')
  for (const x of [left, north, south, right]) k.box(x, 2.722, 0.189, 0.071, 0.73, 0.091, walnut)
  for (const s of [-1, 1]) {
    const jamb = c + s * wide * 0.293
    k.box(jamb, 2.716, 0.101, 0.091, 0.681, 0.029, oak)
    k.box(jamb - s * 0.246, 2.417, 0.124, 0.049, 0.054, 0.032, 'light:#f1b35f')
    const x = c + s * wide * 0.453
    k.box(x, 2.941, 0.137, 0.154, 0.137, 0.103, walnut, -0.35)
    k.box(x, 2.884, 0.174, 0.117, 0.046, 0.068, 'light:#ffe3ad', -0.35)
  }
  for (const y of [2.343, 3.077, 3.51]) k.box(c, y, 0.168, wide, 0.067, 0.168, oak)
  k.sign(c, 2.731, 0.261, wide * 0.681, 0.631, 'WATERSTONES', 'transparent', '#fffdf7', 0, {
    ...lettering,
    height: 0.87,
    raised: true,
    tracking: 0.17,
  })
  k.box(c, 3.301, 0.128, wide, 0.391, 0.127, oak)
  for (let j = 0; j < 10; j++) {
    const x = left + (wide * (j + 0.5)) / 10
    k.cyl(x, 3.298, 0.201, 0.161, 0.161, 0.029, walnut, 16, Math.PI / 2)
    k.cyl(x, 3.298, 0.222, 0.133, 0.133, 0.023, oak, 16, Math.PI / 2)
    // Short radial cuts leave the rim and centre of each rosette intact.
    for (let i = 0; i < 8; i++) {
      const dx = Math.cos((i * Math.PI) / 4),
        dy = Math.sin((i * Math.PI) / 4)
      stroke(k, x + dx * 0.039, 3.298 + dy * 0.039, x + dx * 0.107, 3.298 + dy * 0.107, 0.237, 0.025, '#894d2d')
    }
    for (const s of [-1, 1]) k.box(x + 0.241 * s, 3.301, 0.207, 0.05, 0.353, 0.069, mould)
  }
  for (const [y, h, d] of [
    [3.588, 0.11, 0.29],
    [3.706, 0.116, 0.177],
    [3.843, 0.149, 0.235],
  ])
    k.box(c, y, 0.112, wide, h, d, ashlar)
}

// 5737489 shows the tall four-light bays. 4899873 shows the smaller
// third-storey windows above them and the uninterrupted grey brick parapet.
const frame = '#303136',
  cream = 'honedStone:#e4ded3',
  iron = 'enamel:#28292d'

function casement(k: Kit, sill: number, width: number, height: number, seed: number, upper: boolean) {
  const y = sill + height / 2
  k.box(0, y, 0.053, width + 0.06, height + 0.06, 0.049, frame)
  windowGlass(
    k,
    0,
    y,
    0.082,
    width - 0.046,
    height - 0.06,
    seed,
    false,
    upper ? 'glass:#494b52' : 'glass:#80716a'
  )
  for (const side of [-1, 1]) {
    const x = side * (width / 2 + 0.105)
    k.box(x, y, 0.109, 0.21, height + 0.08, 0.174, cream)
    k.box(x - side * 0.087, y, 0.197, 0.044, height, 0.05, pale)
    k.box(side * width * 0.25, y, 0.099, 0.024, height, 0.034, frame)
  }
  const rows = upper ? 6 : 8
  for (let i = 1; i < rows; i++) k.box(0, sill + (height * i) / rows, 0.091, width, 0.027, 0.043, frame)
  k.box(0, y, 0.112, 0.081, height, 0.062, frame)
  for (const edge of [sill - 0.045, sill + height + 0.08])
    k.box(0, edge, 0.123, width + 0.444, 0.15, 0.206, cream)
  if (upper) {
    k.box(0, sill + height + 0.149, 0.16, 0.32, 0.338, 0.208, pale)
    k.box(0, sill + height + 0.294, 0.18, 0.402, 0.063, 0.258, cream)
  } else {
    k.box(0, sill + height + 0.178, 0.148, width + 0.51, 0.077, 0.242, stone)
    k.box(0, sill + height + 0.267, 0.174, width + 0.627, 0.108, 0.338, cream)
  }
}

// A stepped circular reveal keeps the glass behind the stone lip even at
// the oblique angle from Hobson's Passage. The leaf carving is simplified.
function roundel(k: Kit) {
  const point = (angle: number, r: number, z: number): Point => [r * Math.cos(angle), r * Math.sin(angle), z]
  const profile = [
    [0.39, 0.062],
    [0.39, 0.201],
    [0.436, 0.231],
    [0.533, 0.183],
    [0.565, 0.038],
  ]
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    for (let j = 1; j < profile.length; j++) {
      const [r, z] = profile[j - 1],
        [R, Z] = profile[j]
      sheet(k, point(a, r, z), point(a, R, Z), point(b, R, Z), point(b, r, z), j === 1 ? stone : cream)
    }
  }
  k.cyl(0, 0, 0.069, 0.397, 0.397, 0.025, 'glass:#616776', 24, Math.PI / 2)
  for (const a of [0, Math.PI / 2]) k.box(0, 0, 0.101, 0.786, 0.033, 0.032, frame, 0, 0, a)
  for (const s of [-1, 1]) {
    k.box(s * 0.508, -0.332, 0.118, 0.151, 0.713, 0.137, cream, 0, 0, s * 0.49)
    for (const [x, y, r] of [
      [0.684, -0.451, 0.116],
      [0.48, 0.159, 0.097],
      [0.367, 0.365, 0.081],
    ]) {
      k.cyl(s * x, y, 0.152, r, r, 0.115, pale, 12, Math.PI / 2)
      k.cyl(s * x, y, 0.219, r * 0.51, r * 0.51, 0.027, stone, 12, Math.PI / 2)
    }
  }
  for (let i = -2; i <= 2; i++)
    k.box(
      i * 0.099,
      0.527 - i * i * 0.013,
      0.202,
      0.092,
      0.295 - Math.abs(i) * 0.053,
      0.127,
      cream,
      0,
      0,
      -i * 0.226
    )
}

function bookBalcony(k: Kit) {
  const z = 0.517
  const top = (x: number) => 0.841 + 0.23 * Math.exp(-8 * x * x)
  k.box(0, 0, 0.289, 1.905, 0.082, 0.524, iron)
  for (const s of [-1, 1]) {
    for (const x of [0.922, 0.324]) k.box(s * x, top(x) / 2, z, 0.036, top(x), 0.039, iron)
    for (const y of [0.144, 0.841]) k.box(s * 0.922, y, 0.336, 0.038, 0.034, 0.389, iron)
    k.box(s * 0.922, 0.418, 0.325, 0.028, 0.825, 0.031, iron)
  }
  k.box(0, 0.144, z, 1.863, 0.034, 0.037, iron)
  // Raised centre and paired scrolls set between four square uprights.
  for (let i = -5; i < 5; i++) {
    const a = i * 0.185,
      b = (i + 1) * 0.185
    k.rod(a, top(a), z, b, top(b), z, 0.024, iron, 6)
  }
  for (const x of [-0.622, 0, 0.622]) {
    const h = top(x) - 0.144
    for (const s of [-1, 1]) {
      let u = x,
        v = 0.144
      for (let i = 1; i <= 10; i++) {
        const a = (i * Math.PI) / 10
        const next = x + s * 0.267 * Math.sin(a * 2),
          y = 0.144 + (h * i) / 10
        stroke(k, u, v, next, y, z, 0.028, iron)
        u = next
        v = y
      }
    }
    k.box(x, 0.144 + h / 2, z, 0.086, 0.086, 0.048, iron, 0, 0, Math.PI / 4)
  }
}

function upperFront(k: Kit, w: number) {
  // The pale brick darkens unevenly above the stone ledge, especially
  // below the bracket. Keep the same metre UVs through every course.
  const brick = 'paintedStock:#c7c3c0'
  const column = (i: number) => {
    const x = (w * i) / 24
    const mark = 0.13 * Math.cos(i * 4.3) - (x > 10.1 ? 0.08 : 0)
    const points: Point[] = [
      [x, 4.26, 0.037],
      [x, 4.67 - mark, 0.037],
      [x, 5.51 - mark, 0.037],
      [x, 14.7, 0.037],
    ]
    return { points, tint: [0.606 + mark, 0.849 + mark * 0.65, 1 + mark * 0.16, 1] }
  }
  let left = column(0)
  for (let i = 1; i <= 24; i++) {
    const right = column(i)
    for (let j = 0; j < 3; j++) {
      const a = left.points[j],
        b = right.points[j],
        c = right.points[j + 1],
        d = left.points[j + 1]
      k.tri(a, b, c, brick, undefined, [left.tint[j], right.tint[j], right.tint[j + 1]])
      k.tri(a, c, d, brick, undefined, [left.tint[j], right.tint[j + 1], left.tint[j + 1]])
    }
    left = right
  }
  // Pale pentagonal box on the pier between the last window and the blade.
  k.cyl(w * 0.708, 5.407, 0.112, 0.221, 0.221, 0.164, '#938c7f', 5, -Math.PI / 2)
  k.cyl(w * 0.708, 5.407, 0.213, 0.207, 0.207, 0.044, '#e9e6d6', 5, -Math.PI / 2)
  for (const [i, u] of [0.191, 0.372, 0.59].entries()) {
    const x = w * u
    k.at(x, 0, 0, 0, () => {
      casement(k, 4.358, 1.486, 2.979, 4 + i, false)
      casement(k, 10.352, 1.311, 2.389, 9 + i, true)
    })
    k.at(x, 8.267, 0, 0, () => roundel(k))
    k.at(x, 4.32, 0, 0, () => bookBalcony(k))
  }
}

// The north opening belongs to Vinyl. The 2018 picture shows an older
// tenant, so only the stone surround and dark recessed entrance follow it.
function clubBay(k: Kit, w: number) {
  const x = w * 0.121,
    width = w * 0.202 - 0.32
  k.box((w * leftJamb) / 2, 1.984, 0.019, w * leftJamb, 3.968, 0.051, ashlar)
  k.box(x, 1.19, 0.061, width, 2.38, 0.041, '#262327')
  for (const side of [-1, 1]) {
    const centre = x + side * width * 0.25
    panel(k, centre, 1.36, 0.085, width * 0.46, 1.793, 'glass:#292730')
    k.box(x + side * (width / 2 - 0.056), 1.196, 0.127, 0.116, 2.392, 0.163, frame)
    k.box(x + side * 0.109, 1.121, 0.111, 0.027, 0.45, 0.039, 'metal:#9c938d')
  }
  k.box(x, 2.778, 0.133, width, 0.834, 0.169, frame)
  k.sign(x, 2.778, 0.223, width * 0.48, 0.424, 'VINYL', 'transparent', '#f5ebe0', 0, lettering)
  k.box(x, 3.23, 0.123, width, 0.086, 0.249, cream)
}

export function waterstonesFront(k: Kit, w: number) {
  upperFront(k, w)
  clubBay(k, w)
  bookshop(k, w)
  const left = 11.834,
    right = 14.731,
    centre = (left + right) / 2,
    opening = right - left
  const start = rightJamb * w
  for (const [a, b] of [
    [start, left],
    [right, w - 0.012],
  ]) {
    // The joints stop at the moulded edges, without projecting through
    // the hollow opening. The first stone is darkened at pavement level.
    k.box((a + b) / 2, 1.953, 0.041, b - a, 3.907, 0.115, shadow)
    for (let i = 0; i < 11; i++) {
      const colour = i === 0 ? 'portland:#ac9f8b' : i % 3 === 0 ? ashlar : pale
      k.box((a + b) / 2, (i + 0.5) * 0.356, 0.087, b - a, 0.351, 0.164, colour)
    }
    for (const x of [a + 0.048, b - 0.051]) k.box(x, 1.942, 0.173, 0.055, 3.873, 0.053, stone)
  }
  k.at(11.252, 0, 0, 0, () => consoleStone(k))
  k.box(centre, 3.858, 0.098, opening, 0.201, 0.159, ashlar)
  // The moulded cornice runs continuously from the club to the passage.
  k.box(w / 2, 4.08, 0.038, w, 0.354, 0.095, ashlar)
  for (const [y, h, d] of [
    [3.966, 0.062, 0.23],
    [4.087, 0.161, 0.146],
    [4.156, 0.031, 0.277],
    [4.225, 0.061, 0.339],
    [4.291, 0.076, 0.412],
  ])
    k.box(w / 2, y, 0.118, w, h, d, y === 4.291 ? 'portland:#a4a08d' : y === 4.156 ? shadow : ashlar)
  k.rod(0.017, 3.963, 0.182, w - 0.017, 3.963, 0.182, 0.085, stone, 12)
  // The passage sign is lettered in Hugh Venables' Geograph 3363287
  // but looks blank in 5737489. Keep it secondary to the glazed fascia.
  const board = '#29292e'
  k.box(centre, 3.286, 0.078, opening, 0.98, 0.202, board)
  for (const y of [2.827, 3.747]) k.box(centre, y, 0.189, opening, 0.051, 0.083, walnut)
  for (const x of [left + 0.022, right - 0.022]) k.box(x, 3.286, 0.182, 0.042, 0.935, 0.054, walnut)
  k.sign(centre, 3.309, 0.185, opening * 0.806, 0.348, 'WATERSTONES', board, '#cec9bc', 0, {
    ...lettering,
    tracking: 0.079,
  })
  k.sign(centre - 0.692, 3.106, 0.186, 0.577, 0.116, 'Cambridge', board, '#cec9bc', 0, lettering)
  // Painted return follows the slight skew of the covered link. A flat
  // framed panel leaves the ground and passage centre clear.
  k.at(11.94, 0, -0.17, 1.537, () => {
    k.box(1.854, 1.347, 0, 3.676, 2.081, 0.023, 'wood:#384932')
    for (const y of [0.313, 2.381]) k.box(1.854, y, 0.012, 3.712, 0.044, 0.047, walnut)
    for (const x of [0.008, 3.701]) k.box(x, 1.347, 0.012, 0.045, 2.108, 0.047, walnut)
  })
}
