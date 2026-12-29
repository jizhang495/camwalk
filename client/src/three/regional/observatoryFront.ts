import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { limestone } from '../limestone'
import { carving } from './fitzwilliam'
import { block, curve, disc, face, rect } from './judgeParts'

// Mike Peel's south views, 29 September 2026. The four shafts are closer
// together at either side, with a wider gap in front of the door.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_39.jpg
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_40.jpg
export const ashlar = limestone('#cbb797')
export const cap = 'honedStone:#dfc99f'
// Behind the south portico, the stone is buff even in the diffuse
// shade of Hurn’s door detail. Keep the east residence paler.
export const facing = 'stone:#d8c29b'
export const lip = 'honedStone:#c7a374'
export const coping = limestone('#b4a487', 0.17)
const shade = 'honedStone:#9f8664'
const joinery = 'enamel:#edeada'
const lead = 'metal:#898780'
const red = 'enamel:#bc2a24'
const brass = 'metal:#c79c5e'

function pediment(k: Kit, x: number, y: number, z: number, half: number, rise: number, depth: number) {
  const lip = half > 3 ? 0.179 : 0.086
  face(
    k,
    [
      [x - half, y, z],
      [x + half, y, z],
      [x, y + rise, z],
    ],
    facing
  )
  const trim = 'honedStone:#ceb084'
  k.box(x, y, z - depth / 2, half * 2 + 0.136, lip, depth + 0.295, trim)
  const length = Math.hypot(half, rise)
  for (const s of [-1, 1]) {
    const u = x + (s * half) / 2
    const tilt = -s * Math.atan2(rise, half)
    k.box(u, y + rise / 2, z - depth / 2, length + 0.097, lip, depth + 0.263, trim, 0, 0, tilt)
    k.box(u, y + rise / 2 + lip * 0.59, z - depth / 2, length + 0.123, 0.043, depth + 0.29, lead, 0, 0, tilt)
    k.box(u, y + rise / 2 - lip * 0.73, z + 0.026, length, lip * 0.43, 0.082, shade, 0, 0, tilt)
  }
}

// Mark Hurn, 28 March 2007. Two panels on each leaf, a studded border,
// fanlight and two wall-mounted globe lamps beneath the portico.
// https://www.geograph.org.uk/photo/380258
export function mainDoor(k: Kit) {
  const half = 0.928,
    floor = 0.693,
    head = 3.339
  block(k, [-1.319, 1.319], [floor, 4.784], [-0.015, 0.134], lip, 'flrt')
  block(k, [-1.113, 1.113], [floor, 4.57], [0.09, 0.177], shade, 'flr')
  rect(k, -half, half, floor, 4.436, 0.191, '#4b231e')
  const studs = 'enamel:#91261e'
  const stud = (x: number, y: number) => {
    disc(k, x, y, 0.244, 0.037, studs, 6)
    rect(k, x - 0.017, x + 0.012, y + 0.011, y + 0.022, 0.25, 'enamel:#d8644f')
  }
  for (const s of [-1, 1]) {
    const u = (s * half) / 2
    block(k, [u - 0.454, u + 0.454], [floor + 0.016, head], [0.164, 0.237], red, 'flrt')
    for (const y of [1.389, 2.635]) {
      rect(k, u - 0.287, u + 0.287, y - 0.491, y + 0.491, 0.244, studs)
      block(k, [u - 0.231, u + 0.231], [y - 0.434, y + 0.434], [0.241, 0.268], red, 'flrtu')
    }
    for (const edge of [-1, 1]) {
      const a = u + 0.369 * edge
      for (let i = 0; i < 15; i++) stud(a, 0.795 + i * 0.174)
    }
    for (const y of [0.795, 2.013, 3.231]) for (let j = -1; j <= 1; j++) stud(u + 0.185 * j, y)
    for (const gap of [1.234, 1.289]) k.box(s * gap, 2.743, 0.172, 0.032, 4.142, 0.089, lip)
    k.box(s * 1.732, 3.346, 0.154, 0.039, 0.21, 0.344, lead)
    k.ball(s * 1.732, 3.568, 0.282, 0.13, 0.145, 0.13, 'glass:#c9bfa8')
  }
  k.ball(0.044, 1.799, 0.274, 0.049, 0.049, 0.058, brass)
  k.box(0.048, 1.958, 0.254, 0.061, 0.109, 0.05, brass)
  k.box(1.754, 2.526, 0.058, 0.693, 0.704, 0.097, '#f1ead7')
  for (const [y, len] of [
    [2.625, 0.211],
    [2.546, 0.262],
    [2.454, 0.214],
    [2.318, 0.096],
    [2.278, 0.147],
  ])
    rect(k, 1.754 - len, 1.754 + len, y, y + 0.011, 0.113, '#888581')
  k.box(0, head, 0.224, 1.871, 0.155, 0.105, red)
  const bottom = head + 0.075,
    top = 4.12
  rect(k, -half, half, bottom, top, 0.202, 'glass:#89939e')
  block(k, [-0.937, 0.937], [top, 4.236], [0.18, 0.246], red, 'frlu')
  block(k, [-1.079, 1.079], [4.236, 4.555], [0.18, 0.246], lip, 'frlu')
  for (const sign of [-1, 1])
    for (let i = -8; i <= 5; i++) {
      const p = i * 0.204
      const a = Math.max(-half, p),
        b = Math.min(half, p + top - bottom)
      if (b - a < 0.015) continue
      k.rod(sign * a, bottom + a - p, 0.244, sign * b, bottom + b - p, 0.244, 0.013, studs, 5)
    }
}

export function portico(k: Kit) {
  // The mapped flight w137226470 ends at this edge. Keep the inferred
  // five risers inside the plinth, clear of both the walk and the bases.
  const flags = limestone('#ab987d', 0.24)
  const gap: [number, number] = [-0.89, 1.006]
  for (const s of [-1, 1]) {
    const span = (half: number): [number, number] => (s < 0 ? [-half, gap[0]] : [gap[1], half])
    block(k, span(4.12), [-0.166, 0.53], [-0.385, 5.485], coping, 'flr')
    block(k, span(4.16), [0.53, 0.655], [-0.405, 5.505], flags, 'flrtu')
  }
  block(k, gap, [0.53, 0.655], [-0.405, 4.14], flags, 't')
  for (let i = 0; i < 5; i++) {
    const z = 5.49 - 0.27 * i
    const top = 0.655 - 0.144 * (4 - i)
    block(k, gap, [i === 0 ? -0.166 : top - 0.144, top], [z - 0.27, z], flags, 'ft')
  }
  // Dressed flags and the darker sill are visible through the columns.
  block(k, [-1.029, 1.029], [0.653, 0.691], [-0.147, 0.498], limestone('#857768', 0.27), 'flrt')
  for (const x of [-3.414, -1.533, 1.533, 3.414]) {
    const z = 4.892
    k.box(x, 0.719, z, 0.974, 0.128, 0.975, lip)
    carving(
      k,
      [
        [x, 0.781, z, 0.439, 0.439],
        [x, 5.343, z, 0.366, 0.366],
      ],
      'honedStone:#c4a174',
      40,
      0.054
    )
    k.cyl(x, 5.378, z, 0.415, 0.376, 0.091, lip, 20)
    k.cyl(x, 5.505, z, 0.494, 0.409, 0.169, lip, 20)
    k.box(x, 5.657, z, 1.019, 0.158, 1.019, lip)
  }
  k.box(0, 6.379, 2.545, 8.176, 1.294, 5.863, facing)
  k.box(0, 5.842, 2.558, 8.241, 0.198, 5.938, lip)
  k.box(0, 6.337, 2.573, 8.274, 0.077, 5.983, lip)
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.624
    block(k, [x - 0.132, x + 0.132], [6.365, 6.958], [5.433, 5.534], lip, 'flr')
    for (const d of [-0.059, 0.059])
      rect(k, x + d - 0.018, x + d + 0.018, 6.392, 6.911, 5.541, 'honedStone:#947951')
  }
  k.box(0, 7.004, 2.546, 8.453, 0.183, 6.12, lip)
  pediment(k, 0, 7.172, 5.526, 4.282, 1.395, 5.896)
}

// The little projection west of the portico is a single storey. The
// upper sash belongs to the main range and remains visible behind it.
export function westPorch(k: Kit, base: number) {
  k.box(0, (3.34 + base) / 2, 1.811, 3.421, 3.34 - base, 3.902, facing)
  k.box(0, 0.279, 1.84, 3.479, 0.322, 3.916, coping)
  for (const s of [-1, 1]) k.box(s * 1.496, 1.831, 3.765, 0.326, 2.929, 0.186, facing)
  k.box(0, 3.26, 1.832, 3.499, 0.179, 4.065, lip)
  pediment(k, 0, 3.408, 3.831, 1.779, 0.551, 3.989)
  block(k, [-0.352, 0.352], [1.898, 3.067], [3.755, 3.801], shade, 'flr')
  rect(k, -0.307, 0.307, 1.954, 3.012, 3.82, joinery)
  k.box(0, 1.772, 3.832, 1.035, 0.087, 0.195, lip)
}

function hopper(k: Kit, x: number) {
  k.cyl(x, 3.399, 0.271, 0.061, 0.061, 6.507, lead, 8)
  for (const h of [0.36, 3.83, 6.16]) k.box(x, h, 0.217, 0.173, 0.065, 0.267, lead)
  k.box(x, 6.281, 0.27, 0.287, 0.314, 0.207, lead)
  k.box(x, 6.463, 0.282, 0.359, 0.081, 0.269, lead)
}

function sash(k: Kit, x: number, y: number, w: number, h: number, tall = false) {
  const half = w / 2
  block(
    k,
    [x - half - 0.064, x + half + 0.064],
    [y - h / 2 - 0.023, y + h / 2 + 0.031],
    [0.006, 0.064],
    shade,
    'flr'
  )
  // Keep the French windows clear of the outward face of the plinth.
  const foot = y - h / 2,
    top = y + h / 2
  const glass = x < 0 ? 'glass:#697371' : 'glass:#596a74'
  windowGlass(k, x, y, 0.102, w, h, 3, false, glass)
  for (const u of [x - half, x + half])
    block(k, [u - 0.029, u + 0.029], [foot, top], [0.038, 0.151], joinery, 'flr')
  for (const level of [foot, y, top]) rect(k, x - half, x + half, level - 0.028, level + 0.028, 0.149, joinery)
  rect(k, x - 0.011, x + 0.011, foot, top, 0.137, joinery)
  if (tall)
    for (const s of [-1, 1]) {
      const v = y + (s * h) / 4
      rect(k, x - half, x + half, v - 0.016, v + 0.016, 0.127, joinery)
    }
  block(
    k,
    [x - half - 0.14, x + half + 0.14],
    [y - h / 2 - 0.074, y - h / 2 + 0.009],
    [0.014, 0.197],
    cap,
    'flrtu'
  )
}

export function southFront(k: Kit, mid: number, w: number) {
  // Set out from the portico axis. Peel's portrait shows three regularly
  // spaced pairs and one farther out in each end pavilion.
  for (const s of [-1, 1]) {
    for (const span of [7.64, 11.078, 14.486, 21.895]) {
      const x = s * span - mid
      if (Math.abs(x) > w / 2) continue
      const outer = span > 20
      sash(k, x, 5.271, 1.029, 1.203)
      if (s < 0 && span === 14.486) continue
      sash(k, x, 2.056, 1.139, 2.448, true)
      for (const side of [-1, 1]) {
        const u = x + side * 0.652
        block(k, [u - 0.055, u + 0.055], [0.841, 3.328], [0.006, 0.127], lip, 'flr')
      }
      block(k, [x - 0.743, x + 0.743], [3.326, 3.449], [0.024, 0.197], lip, 'flru')
      if (span === 11.078) pediment(k, x, 3.521, 0.195, 0.88, 0.314, 0.222)
      else if (outer) k.box(x, 3.489, 0.122, 1.732, 0.065, 0.349, lip)
    }
    for (const span of [6.481, 13.129, 17.836]) {
      const x = s * span - mid
      if (Math.abs(x) < w / 2) hopper(k, x)
    }
    // Low lead covers punctuate the parapet in Peel’s west view.
    for (const span of [6.481, 13.129, 15.487, 17.836]) {
      const x = s * span - mid
      if (Math.abs(x) >= w / 2) continue
      const rim = curve(x, 6.801, 0.754, 0.238, 8)
      for (let j = 1; j < rim.length; j++) {
        const [a, y] = rim[j - 1],
          [b, h] = rim[j]
        face(
          k,
          [
            [a, 6.794, 0.049],
            [b, 6.794, 0.049],
            [b, h, 0.049],
            [a, y, 0.049],
          ],
          coping
        )
        face(
          k,
          [
            [a, y, 0.053],
            [b, h, 0.053],
            [b, h, -0.53],
            [a, y, -0.53],
          ],
          lead
        )
      }
    }
    for (const span of [5.874, 12.269, 18.476, 24.884]) {
      const x = s * span - mid
      if (Math.abs(x) < w / 2) block(k, [x - 0.31, x + 0.31], [0.396, 6.446], [0.002, 0.103], facing, 'flr')
    }
  }
}

// Mark Hurn, 21 March 2007. The French windows have narrow sidelights
// and five rows with a shallow head. Above, the louvres flank a wider
// central pane. Only the east front is visible in this photograph.
// https://www.geograph.org.uk/photo/372511
function eastLights(k: Kit, x: number) {
  for (const [foot, top, half] of [
    [0.223, 3.119, 0.978],
    [4.602, 5.88, 0.836],
  ]) {
    const lower = foot < 1
    const glass = lower ? 'glass:#343d40' : x < 0 ? 'glass:#495d72' : 'glass:#40515a'
    const height = top - foot
    windowGlass(k, x, (foot + top) / 2, 0.102, half * 2, height, 3, lower, glass)
    for (const s of [-1, 1]) {
      const edge = x + s * half
      const stile = x + s * (lower ? 0.629 : 0.531)
      // The jamb and stout outer stiles return behind the finer bars.
      block(k, [edge - 0.05, edge + 0.05], [foot, top], [0.006, 0.203], joinery, 'flr')
      block(k, [stile - 0.042, stile + 0.042], [foot, top], [0.098, 0.176], joinery, 'flr')
      const bar = x + s * (lower ? 0.318 : 0.697)
      rect(k, bar - 0.014, bar + 0.014, foot, top, 0.133, joinery)
    }
    for (const y of lower ? [0.866, 1.448, 2.032, 2.614] : [5.22])
      rect(k, x - half, x + half, y - 0.019, y + 0.019, 0.143, joinery)
    for (const y of [foot, top])
      block(k, [x - half, x + half], [y - 0.04, y + 0.04], [0.063, 0.174], joinery, 'ftu')
    block(k, [x - half - 0.106, x + half + 0.106], [foot - 0.104, foot - 0.039], [0.006, 0.222], cap, 'flrtu')
  }
  // The sill runs beneath both shutters, with a fine drip at the head.
  block(k, [x - 1.823, x + 1.823], [4.432, 4.506], [0.038, 0.243], cap, 'flrtu')
  block(k, [x - 1.825, x + 1.825], [5.91, 5.967], [0.005, 0.219], joinery, 'flrtu')
}

// The red entrance sits back inside pale stone jambs, under a stepped
// lintel. The landing and meeting stile are partly hidden in Hurn’s view.
function eastEntrance(k: Kit, x: number) {
  const paint = 'enamel:#9c2d23'
  const stone = limestone('#cebc9c', 0.13)
  rect(k, x - 0.811, x + 0.811, 0.011, 3.314, 0.093, '#312e2b')
  for (const s of [-1, 1]) {
    const a = x + s * 0.812,
      b = x + s * 1.425
    block(k, [Math.min(a, b), Math.max(a, b)], [-0.11, 3.32], [0.005, 0.301], stone, 'flr')
    const jamb = x + s * 0.772
    block(k, [jamb - 0.041, jamb + 0.041], [0.024, 3.317], [0.091, 0.207], joinery, 'flr')
    const u = x + s * 0.364
    rect(k, u - 0.356, u + 0.356, 0.028, 2.377, 0.115, paint)
    rect(k, u - 0.278, u + 0.278, 1.105, 2.288, 0.125, 'glass:#293b40')
    block(k, [u - 0.29, u + 0.29], [1.073, 1.112], [0.11, 0.154], paint, 'ftu')
    rect(k, u - 0.348, u + 0.348, 2.518, 3.177, 0.108, 'glass:#364447')
  }
  k.box(x, 0.005, 0.152, 1.621, 0.066, 0.305, coping)
  k.box(x, 2.446, 0.145, 1.504, 0.144, 0.111, joinery)
  k.box(x, 2.845, 0.124, 0.034, 0.663, 0.044, joinery)
  k.box(x, 3.23, 0.153, 1.514, 0.106, 0.122, joinery)
  block(k, [x - 1.494, x + 1.494], [3.282, 3.37], [0.012, 0.36], cap, 'flru')
  block(k, [x - 1.522, x + 1.522], [3.37, 3.623], [0.012, 0.322], stone, 'flr')
  block(k, [x - 1.6, x + 1.6], [3.623, 3.686], [0.01, 0.436], cap, 'flrtu')
  block(k, [x - 1.547, x + 1.547], [3.686, 3.977], [0.012, 0.362], coping, 'flr')
}

export function endFront(k: Kit, w: number, east: boolean) {
  const rise = east ? 0.098 : 0
  for (const s of [-1, 1]) {
    const x = rise + s * 4.127
    if (east) eastLights(k, x)
    else {
      sash(k, x, 1.671, 2.007, 2.896, true)
      sash(k, x, 5.241, 1.687, 1.278)
    }
    block(k, [x - 1.071, x + 1.071], [3.131, 3.252], [0.063, 0.197], joinery, 'flru')
    for (const side of [-1, 1]) {
      const a = x + side * 0.648
      if (!east) rect(k, a - 0.029, a + 0.029, 0.243, 3.127, 0.137, joinery)
      const b = x + side * 1.324
      block(k, [b - 0.452, b + 0.452], [4.591, 5.903], [0.009, 0.119], joinery, 'flru')
      for (let i = 0; i < 14; i++) {
        const y = 4.621 + 0.093 * i
        rect(k, b - 0.407, b + 0.407, y, y + 0.034, 0.122, 'enamel:#777c79')
      }
    }
    const a = rise + s * 1.874,
      b = s * (w / 2 - 0.801)
    const sides: [number, number] = [Math.min(a, b), Math.max(a, b)]
    // Deep horizontal beds run right between the projecting piers.
    // Keep the blocks behind the sashes, including the bottom row.
    rect(k, sides[0], sides[1], 0.344, 4.529, 0.008, shade)
    for (let i = 0; i < 10; i++) {
      const y = 0.342 + 0.42 * i
      block(k, sides, [y, y + 0.398], [0.006, 0.046], limestone('#c7b799', 0.04 * (i % 3)), 'ftu')
    }
    const edge = s * (w / 2 - 0.459)
    block(k, [edge - 0.412, edge + 0.412], [0.382, 6.43], [0.009, 0.205], ashlar, 'flr')
  }
  hopper(k, -w / 2 + 0.58)
  if (!east) {
    sash(k, rise, 2.056, 1.139, 2.448, true)
    sash(k, rise, 5.271, 1.029, 1.203)
    return
  }
  const x = rise
  // Hurn's side light picks out the pale projecting cornice and the
  // ends of small stone supports below the darker parapet coping.
  const edge = w / 2 + 0.098
  block(k, [-edge, edge], [6.249, 6.357], [0.041, 0.384], cap, 'flrtu')
  block(k, [-edge, edge], [6.357, 6.416], [0.072, 0.426], coping, 'flrtu')
  for (let i = 0; i < 22; i++) {
    const u = (i - 10.5) * (w / 22)
    block(k, [u - 0.062, u + 0.062], [6.178, 6.249], [0.006, 0.293], cap, 'flru')
  }
  for (const s of [-1, 1]) {
    const u = x + s * 0.708
    block(k, [u - 0.079, u + 0.079], [4.107, 6.12], [0.012, 0.208], cap, 'flr')
  }
  block(k, [x - 0.787, x + 0.787], [5.863, 6.131], [0.012, 0.208], cap, 'flru')
  eastEntrance(k, x)
  k.box(x, 4.067, 0.423, 3.337, 0.199, 1.048, coping)
  k.box(x, 3.973, 0.607, 3.39, 0.056, 0.854, cap)
  sash(k, x, 4.995, 1.193, 1.68)
  for (const y of [4.222, 4.882]) k.box(x, y, 0.948, 1.632, 0.038, 0.032, joinery)
  for (let i = -3; i < 6; i++) {
    const p = i * 0.308
    const a = Math.max(-0.79, p - 0.936),
      b = Math.min(0.79, p)
    if (b - a < 0.016) continue
    for (const s of [-1, 1])
      k.rod(
        x + s * a,
        4.229 + (p - a) * 0.692,
        0.941,
        x + s * b,
        4.229 + (p - b) * 0.692,
        0.941,
        0.011,
        joinery,
        5
      )
  }
  for (const s of [-1, 1]) {
    const a = x + s * 0.793
    k.box(a, 4.891, 0.501, 0.038, 0.038, 0.913, joinery)
    for (let j = 0; j < 6; j++) k.box(a, 4.54, 0.941 - 0.145 * j, 0.026, 0.677, 0.026, joinery)
  }
}

// Mark Hurn, 27 March 2007. Six pale, individually capped pots are
// recorded on one stack. Positions and the shorter stacks are estimates.
// https://www.geograph.org.uk/photo/379003
export function chimney(k: Kit, x: number, z: number, n: number, top: number) {
  const w = 0.373 * n + 0.168
  k.at(x, 0, z, Math.PI / 2, () => {
    k.box(0, (top + 6.66) / 2, 0, w, top - 6.66, 0.531, ashlar)
    k.box(0, top - 0.098, 0, w + 0.119, 0.184, 0.644, cap)
    k.box(0, top, 0, w + 0.149, 0.069, 0.675, coping)
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * 0.373
      k.cyl(u, top + 0.24, 0, 0.142, 0.164, 0.431, cap, 4, 0, Math.PI / 4)
      k.box(u, top + 0.464, 0, 0.221, 0.049, 0.221, shade)
      k.box(u, top + 0.507, 0, 0.243, 0.052, 0.251, coping)
    }
  })
}
