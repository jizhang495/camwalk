import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { lining } from './displayJoinery'

// Nos. 1 and 2 on the east side of the square. Local X runs south.
// https://commons.wikimedia.org/wiki/File:1-3_Market_Hill,_Cambridge.jpg
// Smb1001, 27 October 2021. Depths and the obscured south end are estimates.
const cream = '#f6f1e5',
  lead = 'metal:#3d3c40',
  stone = 'portland:#f5dfb8',
  edge = '#af936e'
const navy = '#122236',
  white = '#faf8f5',
  blue = '#183563'
const sides = [-1, 1]

export function marketCourses(k: Kit, w: number, corner: boolean) {
  k.box(0, 7.75, 0.009, w, 8.43, 0.025, 'brick:#e7cfbd:#9d7965:0.71')
  for (const y of [4.48, 7.18, 8.26, 10.87]) k.box(0, y, 0.042, w, y === 7.18 ? 0.277 : 0.141, 0.081, stone)
  k.box(0, 11.516, 0.067, w, 0.891, 0.15, '#f5efe2')
  k.box(0, 12, 0.076, w, 0.111, 0.37, lead)
  k.box(0, 3.569, 0.104, w, 0.11, 0.44, '#776759')
  for (const y of [3.46, 3.522]) k.box(0, y, 0.26, w, 0.044, 0.314, corner ? cream : stone)
  if (!corner) {
    const x = w / 2 - 0.098
    k.cyl(x, 7.77, 0.146, 0.058, 0.058, 8.43, lead, 8)
    for (const y of [4.705, 7.181, 9.724, 11.942]) k.cyl(x, y, 0.146, 0.077, 0.077, 0.084, lead, 8)
  }
}

// White timber windows with fine rectangular glazing bars in the northern bays.
export function marketLights(
  k: Kit,
  x: number,
  y: number,
  z: number,
  width: number,
  h: number,
  count: number,
  stoneCross = false
) {
  const pitch = width / count
  const trim = stoneCross ? stone : cream
  k.box(x, y, z, width + 0.204, h + 0.203, 0.163, trim)
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * pitch
    const span = pitch - (stoneCross ? 0.116 : 0.049)
    windowGlass(k, u, y, z + 0.086, span, h, i + count, false, 'glass:#93a0a6')
    for (const s of sides) k.box(u + (s * span) / 2, y, z + 0.106, 0.034, h + 0.034, 0.045, cream)
    panel(k, u, y, z + 0.115, 0.023, h, cream)
    for (const v of stoneCross ? [-0.32, -0.145, 0.201, 0.35] : [-0.166, 0.166])
      panel(k, u, y + v * h, z + 0.116, span, 0.024, cream)
  }
  if (stoneCross) k.box(x, y + h * 0.035, z + 0.123, width + 0.126, 0.111, 0.152, stone)
  for (const s of sides) k.box(x, y + (s * h) / 2, z + 0.111, width, 0.038, 0.049, cream)
}

type Point = [number, number, number]

function strip(k: Kit, a: Point[], b: Point[], finish: string) {
  for (let i = 1; i < a.length; i++) {
    k.tri(a[i - 1], a[i], b[i], finish)
    k.tri(a[i - 1], b[i], b[i - 1], finish)
  }
}

// The front and both cheeks draw in and roll back into the shop cornice.
// Keep the seams continuous across the taper, including the short end returns.
function orielBase(k: Kit) {
  const section = (y: number, width: number, depth: number): Point[] =>
    [
      [-1.46, 0],
      [-1.46, 0.14],
      [-0.79, 0.61],
      [0.79, 0.61],
      [1.46, 0.14],
      [1.46, 0],
    ].map(([x, z]) => [x * width, y, z * depth])
  let lower = section(3.535, 0.72, 0.51)
  for (const [y, width, depth] of [
    [3.666, 0.857, 0.722],
    [3.884, 0.957, 0.916],
    [4.128, 1, 1],
    [4.414, 1, 1],
  ]) {
    const upper = section(y, width, depth)
    strip(k, lower, upper, 'portland:#d8c3a0')
    lower = upper
  }
}

function mouldings(k: Kit, w: number, z: number, teeth: number) {
  for (const y of [4.439, 7.166, 8.031, 10.817]) {
    const head = y === 7.166 || y === 10.817
    k.box(0, y, z, w, 0.079, 0.221, stone)
    k.box(0, y - 0.056, z, w, 0.034, 0.175, '#896d4d')
    k.box(0, y - 0.09, z, w, 0.036, 0.202, stone)
    if (head) {
      k.box(0, y - 0.15, z, w, 0.088, 0.105, '#846849')
      for (let i = 0; i < teeth; i++)
        k.box(w * ((i + 0.5) / teeth - 0.5), y - 0.15, z + 0.063, 0.057, 0.085, 0.06, stone)
      k.box(0, y - 0.202, z, w, 0.035, 0.162, stone)
    }
  }
}

// A tapering raised ribbon is enough to read the curls of the cut stone.
export function scroll(k: Kit, x: number, y: number, z: number, r: number, s: number) {
  const curve = (radius: number, height: number): Point[] =>
    Array.from({ length: 15 }, (_, i) => {
      const a = i * 0.505
      const d = r * (radius - i * 0.052)
      return [x + s * Math.cos(a) * d, y + Math.sin(a) * d, z + height * r]
    })
  const ridge = curve(0.968, 0.32)
  strip(k, curve(0.822, 0), ridge, edge)
  strip(k, ridge, curve(1.132, 0), stone)
}

function arch(k: Kit, y: number) {
  const arc = (r: number, z: number): Point[] =>
    Array.from({ length: 11 }, (_, i) => {
      const a = (i * Math.PI) / 10
      return [r * Math.cos(a), y + (r - 0.095) * Math.sin(a), z]
    })
  const inner = arc(0.533, 0.658)
  const lip = arc(0.563, 0.729)
  const rim = arc(0.627, 0.714)
  strip(k, inner, lip, edge)
  strip(k, lip, rim, stone)
  strip(k, rim, arc(0.656, 0.602), '#c9ad89')
  // Dropped keystone, head and recessed centre.
  strip(
    k,
    [
      [-0.061, y + 0.427, 0.746],
      [0.061, y + 0.427, 0.746],
    ],
    [
      [-0.117, y + 0.631, 0.773],
      [0.117, y + 0.631, 0.773],
    ],
    stone
  )
  k.box(0, y + 0.646, 0.704, 0.269, 0.055, 0.172, stone)
  k.box(0, y + 0.546, 0.764, 0.075, 0.146, 0.018, edge)
  for (const s of sides) {
    scroll(k, s * 0.212, y + 0.546, 0.692, 0.091, -s)
    k.rod(s * 0.279, y + 0.55, 0.688, s * 0.523, y + 0.467, 0.688, 0.033, stone, 6)
  }
}

// The paired two-storey oriels have a flat centre, canted cheeks and
// arched fanlights. The diamond lead pattern uses the shared glass.
function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 7.646, 0.308, 1.58, 6.499, 0.602, stone)
    orielBase(k)
    for (const s of sides) {
      k.box(s * 1.431, 7.51, 0.057, 0.088, 6.81, 0.17, stone)
      k.at(s * 1.106, 0, 0.374, s * 0.638, () => {
        k.box(0, 7.648, -0.089, 0.852, 6.5, 0.195, stone)
        for (const y of [5.829, 9.37]) {
          for (const dx of [-0.162, 0.181]) {
            k.box(dx, y, 0.028, 0.239, 2.145, 0.036, cream)
            // The return panes have a narrow rectangular grid. Draw in
            // their own plane so diagonal leading cannot stretch at the bend.
            panel(k, dx, y, 0.05, 0.179, 2.033, 'glass:#65707c')
            panel(k, dx, y, 0.054, 0.01, 2.033, '#494747')
            for (let i = -5; i <= 5; i++) panel(k, dx, y + i * 0.17, 0.056, 0.179, 0.013, '#494747')
          }
          k.box(0, y + 0.619, 0.077, 0.837, 0.077, 0.169, stone)
          k.box(0, y + 0.558, 0.077, 0.837, 0.041, 0.137, edge)
        }
        mouldings(k, 0.894, 0.026, 7)
      })
    }
    mouldings(k, 1.645, 0.622, 13)
    for (const y of [4.538, 8.088]) {
      k.box(0, y + 0.859, 0.619, 1.047, 1.721, 0.052, cream)
      for (const s of sides) panel(k, s * 0.239, y + 0.862, 0.649, 0.42, 1.582, 'leaded:#565961')
      const point = (i: number): [number, number, number] => [
        0.502 * Math.cos((i * Math.PI) / 10),
        y + 1.737 + 0.407 * Math.sin((i * Math.PI) / 10),
        0.658,
      ]
      for (let i = 0; i < 10; i++) {
        const [a, b] = point(i),
          [c, d] = point(i + 1)
        k.tri([0, y + 1.737, 0.658], point(i), point(i + 1), 'glass:#504f4d')
        k.rod(a, b, 0.666, c, d, 0.666, 0.032, cream, 6)
      }
      for (const s of sides) {
        k.rod(0, y + 1.748, 0.68, s * 0.195, y + 1.93, 0.68, 0.017, cream, 6)
        k.rod(s * 0.195, y + 1.93, 0.68, 0, y + 2.13, 0.68, 0.017, cream, 6)
        k.rod(s * 0.195, y + 1.93, 0.68, s * 0.368, y + 1.999, 0.68, 0.017, cream, 6)
        k.box(s * 0.611, y + 1.177, 0.633, 0.089, 2.343, 0.154, stone)
        k.box(s * 0.549, y + 0.867, 0.654, 0.044, 1.737, 0.112, edge)
        k.box(s * 0.603, y + 1.733, 0.68, 0.143, 0.075, 0.135, stone)
      }
      k.box(0, y + 1.726, 0.669, 1.054, 0.052, 0.079, cream)
      arch(k, y + 1.737)
    }
  })
}

// Painted scroll brackets turn back into the pilasters under the fascia.
function fasciaBracket(k: Kit, x: number, paint: string) {
  k.box(x, 2.586, 0.337, 0.275, 0.069, 0.174, paint)
  k.box(x, 2.468, 0.355, 0.181, 0.192, 0.057, paint, 0.31)
  k.cyl(x, 2.526, 0.371, 0.045, 0.045, 0.213, paint, 10, 0, 0, Math.PI / 2)
  k.box(x, 2.369, 0.332, 0.21, 0.032, 0.088, paint)
}

function stazione(k: Kit, x: number, w: number) {
  // Only the narrow lobby is visible from the square. The dining room is
  // downstairs. A wine rack and host's desk behind the panels are estimates.
  k.at(x, 0.102, 0.209, 0, () => {
    const walnut = '#69412d',
      brass = 'metal:#b59756'
    lining(k, 1.98, 2.45, 3.94, 'render:#c39470', 'weatheredOak:#82543b')
    k.box(0, 0.005, -0.449, 1.415, 0.01, 0.815, '#392828')
    k.box(0.537, 0.462, -1.54, 0.653, 0.924, 0.502, walnut)
    k.box(0.537, 0.954, -1.54, 0.715, 0.074, 0.574, brass)
    k.box(0.537, 1.046, -1.53, 0.501, 0.051, 0.344, navy, -0.27)
    for (const side of sides) k.box(0.537 + side * 0.119, 1.076, -1.53, 0.219, 0.01, 0.319, cream, -0.27)
    // The oblique view from No. 2 looks directly at the wall over the
    // host's stand. Set the day's menu behind a brass picture light.
    k.at(0.926, 1.593, -1.729, -Math.PI / 2, () => {
      k.box(0, 0, 0, 1.046, 0.843, 0.053, walnut)
      panel(k, 0, 0, 0.029, 0.965, 0.761, '#28302e')
      k.sign(0, 0.236, 0.036, 0.469, 0.109, 'MENU', 'transparent', cream, 0, { border: false })
      for (let i = 0; i < 5; i++) {
        panel(k, -0.067, 0.084 - i * 0.083, 0.034, i % 2 ? 0.582 : 0.432, 0.021, cream)
        panel(k, 0.313, 0.084 - i * 0.083, 0.034, 0.069, 0.021, cream)
      }
      k.box(0, 0.426, 0.097, 0.716, 0.061, 0.174, brass)
      k.box(0, 0.388, 0.149, 0.648, 0.014, 0.038, '!#ffd283')
    })
    // Brass rail drops away towards the stairs at the back.
    k.rod(-0.877, 1.026, -0.71, -0.877, 1.026, -1.992, 0.037, brass)
    k.rod(-0.877, 1.026, -1.992, -0.877, 0.036, -3.67, 0.037, brass)
    k.box(0.295, 1.284, -3.846, 1.185, 1.775, 0.09, walnut)
    for (let row = 0; row < 3; row++) {
      const y = 0.761 + row * 0.432
      k.box(0.295, y, -3.69, 1.208, 0.046, 0.262, '#ac7650')
      for (let j = 0; j < 6; j++) {
        const u = j * 0.18 - 0.156,
          tint = (j + row) % 3 ? '#3c4934' : '#452930'
        k.cyl(u, y + 0.132, -3.65, 0.049, 0.058, 0.219, tint, 7)
        k.cyl(u, y + 0.284, -3.65, 0.021, 0.023, 0.092, tint, 6)
        panel(k, u, y + 0.124, -3.593, 0.074, 0.097, j % 2 ? cream : '#ca9b56')
      }
    }
    k.rod(-0.324, 2.45, -1.67, -0.324, 1.934, -1.67, 0.012, brass)
    k.cyl(-0.324, 1.93, -1.67, 0.085, 0.194, 0.174, brass)
    k.ball(-0.324, 1.836, -1.67, 0.09, 0.073, 0.09, '!#ffd797')
  })
  // Retain the five fanlights, dark lower panels and existing pull bars.
  const glass = 'plateGlass:#7c9196'
  k.box(x, 0.534, 0.133, w, 1.068, 0.257, navy)
  k.box(x, 1.867, 0.133, w, 0.2, 0.257, navy)
  k.box(x, 2.964, 0.133, w, 1.151, 0.257, navy)
  k.box(x, 1.418, 0.214, 1.436, 0.7, 0.011, glass)
  k.box(x, 1.418, 0.225, 0.139, 0.7, 0.074, navy)
  for (const side of sides) {
    k.box(x + side * (w / 4 + 0.359), 1.728, 0.133, w / 2 - 0.718, 1.321, 0.257, navy)
    for (const u of [0.1495, 0.4485]) k.box(x + side * u, 2.178, 0.227, 0.062, 0.422, 0.069, navy)
  }
  k.box(x, 3.028, 0.301, w, 0.842, 0.176, navy)
  k.sign(x, 3.168, 0.4, w * 0.762, 0.46, 'Stazione', 'transparent', cream, 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 400,
    height: 0.895,
  })
  k.sign(x + 0.188, 2.815, 0.4, w * 0.58, 0.281, 'restaurant', 'transparent', cream, 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 400,
  })
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.299, 2.178, 0.224, 0.241, 0.422, glass)
  for (const s of sides) {
    k.box(x + s * 0.976, 1.285, 0.257, 0.239, 2.57, 0.207, navy)
    fasciaBracket(k, x + s * 0.976, navy)
    k.box(x + s * 0.39, 0.542, 0.269, 0.642, 0.669, 0.067, '#192b39')
    for (const edge of sides) {
      k.box(x + s * 0.39 + edge * 0.321, 1.442, 0.269, 0.044, 0.69, 0.067, navy)
      k.box(x + s * 0.39, 1.442 + edge * 0.335, 0.269, 0.682, 0.044, 0.067, navy)
    }
    k.box(x + s * 0.072, 1.008, 0.323, 0.028, 0.419, 0.062, 'metal:#bf9e68')
  }
  k.box(x - 0.967, 1.375, 0.378, 0.439, 0.69, 0.051, navy)
  panel(k, x - 0.967, 1.375, 0.409, 0.381, 0.591, '#d6d6ca')
  for (let i = 0; i < 5; i++) panel(k, x - 0.967, 1.559 - i * 0.08, 0.416, 0.277, 0.016, '#636468')
}

export function eyewear(k: Kit, x: number, span: number) {
  for (const side of sides) k.box(x + side * span * 0.398, 1.399, 0.119, 0.027, 2.243, 0.049, lead)
  k.box(x, 2.421, 0.146, span * 0.78, 0.023, 0.099, '!#ffeed5')
  for (let i = 0; i < 4; i++) {
    const y = 0.669 + i * 0.393
    k.box(x, y, 0.178, span * 0.84, 0.051, 0.194, '#ded7c9')
    for (let j = -1; j <= 1; j++) {
      const u = x + j * span * 0.23
      const rim = (i + j) % 2 ? '#201f1d' : '#975942'
      for (const s of sides) {
        k.box(u + s * 0.062, y + 0.106, 0.226, 0.1, 0.073, 0.018, rim)
        panel(k, u + s * 0.062, y + 0.106, 0.238, 0.079, 0.053, 'glass:#a7b6bc')
      }
      k.box(u, y + 0.112, 0.223, 0.034, 0.014, 0.019, rim)
      k.box(u, y + 0.07, 0.17, 0.063, 0.098, 0.088, '#a19382')
    }
  }
}

function optician(k: Kit, x: number, w: number, coast: boolean) {
  k.box(x, 3.043, 0.212, w, 0.931, 0.407, white)
  if (coast) fasciaBracket(k, x + w / 2, white)
  k.sign(x, 3.043, 0.426, w * 0.835, 0.578, 'Optical Express', 'transparent', blue, 0, {
    border: false,
    font: 'Arial,sans-serif',
    height: 0.808,
  })
  k.box(x, 0.148, 0.128, w, 0.296, 0.256, lead)
  k.box(x, 0.302, 0.163, w, 0.081, 0.337, white)
  for (const s of sides) k.box(x + s * (w / 2 - 0.107), 1.401, 0.175, 0.213, 2.36, 0.304, white)
  const opening = w - 0.407
  const span = coast ? opening * 0.68 : opening
  if (coast) {
    // Reinterpret the dated coastal display as graphic planes. Omit
    // the advertising claim and all copy from the temporary campaign.
    panel(k, x, 1.451, 0.089, span, 2.275, '#9ec8cc')
    panel(k, x, 1.145, 0.099, span, 1.474, '#344955')
    for (let i = 0; i < 12; i++) {
      const a = x + (i / 12 - 0.5) * span,
        b = a + span / 12
      const v = 1.31 + 0.16 * Math.sin(i * 0.885)
      k.tri([a, 1.018, 0.119], [b, 1.018, 0.119], [(a + b) / 2, v, 0.119], i % 2 ? '#1a2831' : '#273437')
      for (const row of [0, 1, 2]) {
        const y = 1.764 - row * 0.172 + 0.046 * Math.cos(i * 1.84 + row)
        k.tri(
          [a, y, 0.108],
          [b, y - 0.043, 0.108],
          [b - span * 0.024, y + 0.035, 0.108],
          (i + row) % 3 ? '#62909c' : '#c5e5dc'
        )
      }
    }
    k.box(x, 0.687, 0.14, span, 0.679, 0.095, '#153c7c')
  } else {
    eyewear(k, x, span)
  }
  k.box(x, 1.452, 0.289, opening, 2.287, 0.009, 'plateGlass:#a0bdc5')
}

// Trace the silhouette and raised rim of the arms, leaving the unresolvable
// heraldry and inscription blank. Scrolls flank the shield, crest and ribbon.
function cartouche(k: Kit) {
  k.box(0, 5.832, 0.088, 1.214, 1.368, 0.133, stone)
  k.at(0, 5.796, 0.153, 0, () => {
    const shield = (f: number, z: number): Point[] =>
      [
        [-0.273, 0.199],
        [-0.246, -0.091],
        [-0.162, -0.229],
        [0, -0.332],
        [0.162, -0.229],
        [0.246, -0.091],
        [0.273, 0.199],
        [0, 0.244],
        [-0.273, 0.199],
      ].map(([x, y]) => [x * f, y * f, z])
    const rim = shield(1, 0.128)
    const face = shield(0.876, 0.096)
    strip(k, shield(1.12, 0), rim, edge)
    strip(k, rim, face, stone)
    for (let i = 1; i < face.length; i++) k.tri(face[i - 1], face[i], [0, 0, 0.108], 'portland:#e1c9a1')
    for (const s of sides) {
      scroll(k, s * 0.399, -0.322, 0.003, 0.149, s)
      scroll(k, s * 0.424, 0.243, 0.003, 0.13, s)
      scroll(k, s * 0.101, 0.45, 0.003, 0.104, -s)
      k.rod(s * 0.411, -0.195, 0.024, s * 0.348, 0.174, 0.044, 0.068, stone, 6)
      k.rod(s * 0.288, 0.21, 0.049, s * 0.128, 0.361, 0.049, 0.045, stone, 6)
      k.rod(s * 0.376, -0.361, 0.034, 0, -0.472, 0.037, 0.048, stone, 6)
    }
    k.box(0, 0.342, 0.04, 0.427, 0.063, 0.133, stone)
  })
}

export function marketOne(k: Kit, w: number) {
  marketCourses(k, w, true)
  for (const side of sides) oriel(k, side * 2.584)
  cartouche(k)
  k.box(0, 9.184, 0.072, 1.352, 2.307, 0.165, stone)
  k.box(0, 9.223, 0.168, 0.993, 1.908, 0.059, cream)
  for (const s of sides) panel(k, s * 0.227, 9.048, 0.204, 0.379, 1.467, 'leaded:#64717b')
  panel(k, 0, 9.955, 0.201, 0.841, 0.28, 'glass:#635651')
  panel(k, 0, 9.955, 0.21, 0.838, 0.024, cream)
  k.box(0, 7.919, 0.07, 1.227, 0.167, 0.112, stone)
  for (const s of sides) {
    panel(k, s * 0.247, 9.891, 0.21, 0.024, 0.142, cream)
    scroll(k, s * 0.178, 7.925, 0.127, 0.132, -s)
    k.rod(s * 0.196, 7.832, 0.131, s * 0.552, 8.009, 0.14, 0.037, stone, 6)
  }
  k.box(0, 8.042, 0.135, 1.456, 0.085, 0.219, stone)
  k.box(0, 9.771, 0.187, 1.243, 0.089, 0.173, stone)
  // Low dormer between the two existing, much taller gables.
  marketLights(k, 0, 12.39, 0.046, 1.156, 0.583, 2)
  k.tri([-0.814, 12.747, 0.099], [0.814, 12.747, 0.099], [0, 13.277, 0.099], cream)
  for (const s of sides) k.rod(s * 0.813, 12.735, 0.157, 0, 13.291, 0.157, 0.068, cream, 6)
  const first = w * 0.282
  stazione(k, -w / 2 + first / 2, first)
  const bay = (w - first) / 2
  for (let i = 0; i < 2; i++) optician(k, -w / 2 + first + (i + 0.5) * bay, bay, i === 0)
}
