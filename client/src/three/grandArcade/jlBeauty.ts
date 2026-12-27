import type { Kit } from '../kit'

type Point = [number, number, number]
const sides = [-1, 1]
const brass = 'metal:#edb776'
const gilt = '#e2ad70'
const white = '#fff8ec'
const black = '#201d24'
const wine = '#571c30'
const bronze = '#554034'
const warm = '!#fff1ca'
const cool = '!#f7fcff'
const blush = ['#f0c2a1', '#dc9980', '#c58262', '#ae624b', '#954334', '#743d36', '#542c2e']
const scents = ['#f5b3a5', '#deb666', '#8b455d', '#9cc4c9', '#314b72', '#efd5bb', '#9d857c']
const pastels = ['#e5cfcb', '#b3d7cf', '#c7bfdc', '#eee3c0', '#b4cfe1', '#e2d0da', '#a2ceb0']

function face(k: Kit, x: number, y: number, z: number, w: number, h: number, colour: string, shade = 1) {
  const a: Point = [x - w / 2, y - h / 2, z]
  const b: Point = [x + w / 2, y + h / 2, z]
  k.tri(a, [b[0], a[1], z], b, colour, undefined, [shade, shade, 1])
  k.tri(a, b, [a[0], b[1], z], colour, undefined, [shade, 1, 1])
}

// Three facets turn each corner of the burgundy and pearl counters.
function counter(k: Kit, body: string, trim: string, top: string) {
  const ring: Point[] = []
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const a = (i * Math.PI) / 2 + (j * Math.PI) / 6
      ring.push([
        (i === 0 || i === 3 ? 1.94 : -1.94) + 0.42 * Math.cos(a),
        0,
        (i < 2 ? -0.94 : 0.94) - 0.42 * Math.sin(a),
      ])
    }
  }
  let lower = ring
  for (const [y, colour] of [
    [0.09, trim],
    [0.87, body],
    [0.934, top],
  ] as const) {
    const upper = ring.map(([x, , z]): Point => [x, y, z])
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length
      k.tri(lower[i], lower[j], upper[i], colour, undefined, [0.6, 0.6, 1])
      k.tri(upper[i], lower[j], upper[j], colour, undefined, [1, 0.6, 1])
    }
    lower = upper
  }
  for (let i = 2; i < lower.length; i++) k.tri(lower[0], lower[i - 1], lower[i], top)
}

// A row of boxed stock, with individual coloured sleeves and paper labels.
function cartons(k: Kit, x: number, y: number, z: number, count: number, colours: string[], row = 0) {
  const h = [0.206, 0.161, 0.252, 0.191][row]
  k.box(x, y + h / 2, z, count * 0.136, h, 0.157, colours[row])
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) / 2) * 0.136
    const hue = Math.floor(i / (1 + (row % 3))) + 2 * row
    face(k, u, y + h / 2, z + 0.082, 0.13, h, colours[hue % colours.length], 0.52)
    face(k, u, y + 0.6 * h, z + 0.086, 0.074, 0.05, white)
  }
}

function palette(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.026, z, 0.766, 0.052, 0.368, black)
  for (let i = 0; i < 7; i++) {
    const u = x + (i - 3) * 0.104
    for (const s of sides) {
      const v = z + s * 0.082
      const tint = s < 0 ? blush[i] : scents[6 - i]
      const p = (a: number, b: number): Point => [u + a * 0.046, y + 0.055, v + b * 0.073]
      k.tri(p(-1, -1), p(-1, 1), p(1, 1), tint)
      k.tri(p(-1, -1), p(1, 1), p(1, -1), tint)
    }
  }
}

// Open bronze rails and suspended lightboxes, seen at both ends of the hall.
// Cambridge, February 2025 https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
// https://www.tomfordbeauty.co.uk/store-locator
function canopy(k: Kit, kind: number) {
  const name = ['Charlotte Tilbury', 'CHANEL', 'NEOM', 'Dior', 'TOM FORD'][kind]
  if (!name) return
  const w = [2.56, 1.84, 1.55, 1.48, 2.11][kind]
  const trim = [brass, bronze, '#ad8a81', black, bronze][kind]
  const light = kind === 3 ? cool : warm
  const h = kind === 2 ? 2.32 : 2.55
  const foot = kind === 2 ? 0.934 : kind % 3 === 1 ? 2.204 : 2.188
  const rail = h - 0.217
  const serif = kind === 0 || kind === 3
  for (const y of [h - 0.19, h + 0.19]) k.box(0, y, 0, 4.258, 0.054, 0.264, trim)
  k.box(0, h, 0, w, 0.326, 0.24, light)
  for (const s of sides) {
    k.box(s * 2.08, (rail + foot) / 2, 0, 0.072, rail - foot, 0.098, trim)
    for (const x of [w / 2 + 0.047, 2.08]) k.box(s * x, h, 0, 0.094, 0.326, 0.264, trim)
    k.sign(
      0,
      h,
      s * 0.125,
      w - 0.13,
      0.286,
      name,
      'transparent',
      kind === 0 ? wine : black,
      s < 0 ? Math.PI : 0,
      {
        font: serif ? 'Georgia,serif' : 'Arial',
        weight: kind === 1 ? 700 : kind === 3 ? 400 : 500,
        tracking: serif ? 0 : 0.14,
        height: kind === 3 ? 1 : 0.88,
      }
    )
  }
}

function mirror(k: Kit, x: number, z: number, w: number, light: string) {
  face(k, x, 1.59, z, w, 1.056, light)
  face(k, x, 1.59, z + 0.003, w - 0.056, 1, '#d8e3e1', 0.25)
  const r = w / 2 - 0.034
  k.tri([x - r, 1.293, z + 0.006], [x + r, 1.8, z + 0.006], [x + r, 1.902, z + 0.006], '#d7dbdc')
}

// Visitors coming across the short aisles see the framed campaigns and
// illuminated tester stations end-on. All the artwork is coloured triangles.
function endDisplays(k: Kit, kind: number) {
  const perfume = kind % 3 === 1
  const home = kind % 3 === 2
  const base = perfume ? 0.95 : 0.934
  const trim = kind === 0 ? brass : home ? white : black
  const light = kind === 1 || kind === 3 ? cool : warm
  const colours = home ? pastels : perfume ? scents : blush
  for (const s of sides)
    k.at(s * 2.08, 0, 0, (s * Math.PI) / 2, () => {
      const z = perfume ? 0.23 : 0.284
      if (kind >= 5) {
        face(k, 0, 0.474, z, 1.45, 0.586, colours[2], 0.38)
        face(k, 0, 0.474, z + 0.004, 1.398, 0.534, trim, 0.62)
        cartons(k, 0, base, 0.116, 8, colours, 2)
        return
      }
      face(k, 0, 0.474, z, 1.45, 0.653, light)
      face(k, 0, 0.474, z + 0.004, 1.34, 0.553, trim)
      face(k, 0, 0.474, z + 0.008, 1.27, 0.493, home ? '!#a593bb' : perfume ? '!#43889e' : '!#cd785f', 0.084)
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 0.27
        const h = i === 1 ? 0.29 : 0.176
        face(k, x, 0.306 + h / 2, z + 0.012, 0.223, h, colours[i], 0.41)
        face(k, x, 0.306 + h * 0.54, z + 0.016, 0.129, 0.081, white)
        face(k, x, 0.336 + h, z + 0.012, home ? 0.218 : 0.116, 0.06, gilt)
      }
      if (!home) {
        k.box(0, base + 0.627, 0, 0.958, 1.254, 0.129, trim)
        mirror(k, 0, 0.069, 0.862, light)
      }
      cartons(k, 0, base, 0.161, 10, colours, 1)
    })
}

// The Cambridge entrance photo shows the gold bulb strips, illuminated
// arch and wine-red curved make-up bar. https://www.johnlewis.com/our-shops/cambridge
// Dior's contrasting colours follow the Oxford Street counter.
// https://www.retail-week.com/stores/john-lewis-new-look-beauty-hall/5036450.article
function makeup(k: Kit, kind: number) {
  const tilbury = kind === 0
  const base = tilbury ? wine : kind === 3 ? black : kind % 2 ? '#70443c' : '#35535a'
  counter(k, base, tilbury ? brass : cool, tilbury ? '#edbd94' : white)
  k.box(0, 1.542, 0, 2.19, 1.216, 0.175, tilbury ? gilt : base)
  k.box(0, 2.182, 0, 2.285, 0.064, 0.396, tilbury ? brass : base)
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      face(k, 0, 2.181, 0.202, 2.167, 0.026, warm)
      for (const j of sides) {
        mirror(k, j * 0.51, 0.091, 0.947, tilbury ? warm : cool)
        palette(k, j * 1.215, 0.934, 1.046)
        k.box(j * 1.357, 1.034, 0.409, 1.216, 0.2, 0.421, base)
        face(k, j * 1.357, 1.083, 0.624, 1.17, 0.018, warm)
        cartons(k, j * 1.357, 1.134, 0.414, 8, tilbury ? scents : pastels, 2)
        if (kind < 5) cartons(k, j * 1.357, 0.934, 0.731, 8, blush, 1)
        if (!tilbury) {
          face(k, j * 1.04, 1.571, 0.096, 0.044, 1.049, cool)
          face(k, j * 1.168, 0.486, 1.364, 1.41, 0.574, '#e1d8cd', 0.58)
          continue
        }
        for (let i = 0; i < 11; i++) {
          const bulb = (a: number): Point => [
            j * 1.04 + 0.037 * Math.cos(a),
            1.079 + i * 0.1 + 0.037 * Math.sin(a),
            0.096,
          ]
          for (let b = 1; b < 5; b++)
            k.tri(bulb(0), bulb((b * Math.PI) / 3), bulb(((b + 1) * Math.PI) / 3), warm)
        }
        // Fine gold rays fan from a lozenge on the curved cabinet.
        for (let i = 0; i < 7; i++) {
          const p: Point = [j * 1.86, 0.157 + i * 0.101, 1.365]
          const end: Point = [p[0], p[1] + 0.012 * j, p[2]]
          k.tri([0, 0.46, p[2]], p, end, gilt)
          k.tri([0, 0.46, p[2]], end, [0, 0.46 + 0.008 * j, p[2]], gilt)
        }
        k.tri([0, 0.46 - 0.26 * j, 1.37], [j * 0.125, 0.46, 1.37], [0, 0.46 + 0.26 * j, 1.37], gilt)
      }
      k.box(0, 0.998, 0.801, 1.403, 0.128, 0.476, base)
      face(k, 0, 0.991, 1.044, 1.345, 0.033, warm)
      const count = kind < 5 ? 9 : 5
      for (let i = 0; i < count; i++) {
        const x = (i - (count - 1) / 2) * (1.26 / count)
        k.box(x, 1.127, 0.867, 0.052, 0.13, 0.052, brass)
        k.box(x, 1.216, 0.867, 0.033, 0.051, 0.033, i % 2 ? '#c1264c' : blush[i % 7])
      }
    })
}

function bottle(k: Kit, x: number, y: number, z: number, i: number) {
  const h = i % 2 ? 0.123 : 0.156
  k.box(x, y + h / 2, z, 0.105, h, 0.071, scents[i % 7])
  k.box(x, y + h + 0.023, z, 0.077, 0.046, 0.051, i % 2 ? brass : black)
  face(k, x, y + h * 0.54, z + 0.038, 0.073, 0.061, white)
}

// Lit display edges and stepped black trays.
function fragrance(k: Kit, kind: number) {
  const chanel = kind === 1
  const base = chanel ? '#eee8df' : kind === 4 ? bronze : kind % 2 ? '#aba496' : '#455d74'
  k.box(0, 0.058, 0, 4.417, 0.116, 2.558, black)
  k.box(0, 0.469, 0, 4.612, 0.706, 2.622, base)
  k.box(0, 0.852, 0, 4.632, 0.06, 2.652, chanel ? cool : brass)
  k.box(0, 0.916, 0, 4.7, 0.068, 2.722, black)
  k.box(0, 1.112, 0, 3.973, 0.324, 0.796, black)
  k.box(0, 1.681, 0, 0.696, 0.814, 0.184, cool)
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      face(k, 0, 0.471, 1.314, 1.583, 0.696, black)
      face(k, 0, 0.471, 1.318, 1.345, 0.507, bronze, 0.38)
      face(k, 0, 0.471, 1.322, 1.306, 0.468, black)
      for (const j of sides) {
        const x = j * 1.275
        k.box(x, 1.007, 0.785, 1.298, 0.114, 0.555, '#453643')
        face(k, x, 1.014, 1.066, 1.24, 0.021, warm)
        cartons(k, x, 1.274, 0.23, 9, j < 0 ? scents : blush, 2)
        if (kind < 5) cartons(k, x, 1.064, 0.613, 8, scents, 1)
        for (let i = 0; i < 4; i++) bottle(k, x + (i - 1.5) * 0.261, 1.064, 0.83, i + (j + 1))
      }
      palette(k, 0, 0.95, 1.024)
      face(k, 0, 1.681, 0.096, 0.649, 0.767, chanel ? '!#e6aca8' : '!#ad8f6d', 0.26)
      face(k, 0, 1.632, 0.1, 0.337, 0.331, chanel ? '#f8d083' : black, 0.32)
      face(k, 0, 1.632, 0.104, 0.218, 0.149, white)
      face(k, -0.138, 1.632, 0.104, 0.015, 0.292, warm, 0.35)
      face(k, 0, 1.821, 0.1, 0.13, 0.048, gilt)
      face(k, 0, 1.887, 0.1, 0.196, 0.084, black)
    })
}

function candle(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.074, z, 0.082, 0.075, 0.148, colour, 8)
  face(k, x, y + 0.073, z + 0.081, 0.075, 0.06, white)
  face(k, x, y + 0.156, z, 0.007, 0.019, black)
}

// NEOM's October 2026 install between Beauty and Home Fragrance has
// curved render and illuminated candle stands. Dimensions estimated.
// Natalie Best, shared at https://uk.linkedin.com/in/olivermennell
function candles(k: Kit, kind: number) {
  const neom = kind === 2
  const base = neom ? '#e6d7da' : kind < 9 ? '#99ada3' : '#e6d7bb'
  const trim = neom ? '#cbadb8' : kind < 9 ? '#697a76' : '#bda175'
  counter(k, base, warm, white)
  k.box(0, 1.067, 0, 3.75, 0.266, 1.112, trim)
  k.box(0, 1.228, 0, 3.842, 0.056, 1.132, warm)
  if (kind < 9) {
    k.box(0, 1.629, 0, 3.195, 0.746, 0.097, trim)
    k.box(0, 1.641, 0, 3.244, 0.046, 0.602, white)
    k.box(0, 2.025, 0, 3.244, 0.046, 0.602, white)
  }
  for (const s of sides)
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      if (kind < 9) {
        face(k, 0, 2.025, 0.305, 3.196, 0.026, warm)
        cartons(k, 0, 1.664, 0.158, 7, pastels, 1)
        for (const j of sides) cartons(k, j * 1.032, 1.664, 0.158, 6, pastels, j < 0 ? 2 : 3)
      }
      for (const j of sides) {
        cartons(k, 1.218 * j, 1.256, 0.227, 8, pastels)
        cartons(k, j * 1.544, 0.934, 1.041, 5, pastels)
        face(k, j * 1.028, 0.484, 1.364, 1.738, 0.543, white)
        face(k, j * 1.028, 0.484, 1.368, 1.701, 0.506, base, 0.67)
      }
      for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * 0.408
        const h = 0.095 + (i % 3) * 0.052
        k.cyl(x, 0.934 + h / 2, 0.901, 0.144, 0.144, h, '!' + pastels[i], 8)
        candle(k, x, 0.934 + h, 0.901, pastels[4 + (i % 3)])
      }
      for (const j of sides) {
        const x = j * 0.27
        bottle(k, x, 1.256, 0.397, j + 2)
        for (let i = -3; i <= 3; i++) {
          const u = x + 0.041 * i
          k.tri([x, 1.411, 0.397], [u + 0.006, 1.642, 0.398], [u - 0.006, 1.642, 0.398], black)
        }
      }
    })
}

const counters = [makeup, fragrance, candles]
export function beauty(k: Kit, kind: number) {
  counters[kind % counters.length](k, kind)
  endDisplays(k, kind)
  canopy(k, kind)
}

// A lightbox and two banks of product shelving under a shallow lit soffit.
// The shelf layouts are estimates, keeping the actual Cambridge fascia names.
export function beautyWall(k: Kit, kind: number) {
  const i = kind % 3
  const home = i === 2
  const mac = i === 1
  const trim = kind >= 3 ? '#5b4e42' : home ? '#c39e86' : black
  const body = mac ? '#39363d' : home ? '#ecd9c2' : white
  const colours = home ? pastels : mac ? blush : scents
  const name = ['LANCÔME', 'M·A·C', 'HOME FRAGRANCE'][i]
  k.box(0, 0.068, 0, 5.454, 0.136, 0.618, trim)
  k.box(0, 0.398, 0, 5.584, 0.524, 0.703, body)
  k.box(0, 0.691, 0, 5.6, 0.062, 0.735, trim)
  k.box(0, 1.671, -0.303, 5.566, 1.898, 0.112, body)
  k.box(0, 2.793, 0, 5.6, 0.394, 0.742, trim)
  k.box(0, 2.579, 0.169, 5.473, 0.034, 0.296, warm)
  if (kind < 3)
    k.sign(0, 2.793, 0.375, home ? 3.216 : 1.86, 0.302, name, 'transparent', white, 0, {
      font: mac || home ? 'Arial' : 'Georgia,serif',
      weight: 500,
      height: 0.92,
      tracking: mac ? 0.18 : 0.12,
    })
  for (const side of sides) {
    const x = side * 1.704
    k.box(side * 2.75, 1.659, -0.018, 0.084, 1.874, 0.652, trim)
    face(k, side * 2.75, 1.658, 0.311, 0.024, 1.769, warm)
    for (const u of [0.684, 1.713]) face(k, side * u, 0.398, 0.354, 0.01, 0.524, trim)
    for (let j = 0; j < 4; j++) {
      const y = 0.823 + j * 0.426
      k.box(x, y - 0.02, -0.025, 1.974, 0.04, 0.452, trim)
      face(k, x, y - 0.02, 0.204, 1.92, 0.016, warm)
      cartons(k, x - side * 0.212, y, -0.086, 10, colours, j)
      const u = x + side * 0.692
      if (home) candle(k, u, y, 0.044, colours[j])
      else bottle(k, u, y, 0.044, j + 2)
    }
  }
  k.box(0, 1.663, -0.124, 1.36, 1.839, 0.269, warm)
  const tint = home ? '!#dcc7ee' : mac ? '!#bf446a' : '!#f2b0ae'
  face(k, 0, 1.656, 0.014, 1.287, 1.734, tint, 0.21)
  // A fan of light behind the featured product, printed on the backboard.
  for (const s of sides)
    for (let j = 0; j < 5; j++) {
      const p: Point = [s * 0.643, 0.814 + j * 0.355, 0.018]
      k.tri([0, 1.552, 0.018], p, [p[0], p[1] + 0.257, p[2]], tint, undefined, [
        1.42,
        0.21 + 0.16 * j,
        0.34 + 0.16 * j,
      ])
    }
  if (mac) {
    k.box(0, 1.281, 0.082, 0.337, 0.559, 0.163, black)
    k.box(0, 1.686, 0.082, 0.271, 0.25, 0.125, brass)
    face(k, -0.117, 1.289, 0.167, 0.021, 0.476, '#805d75', 0.16)
    face(k, 0, 1.488, 0.167, 0.337, 0.028, gilt)
    face(k, 0, 1.958, 0.061, 0.211, 0.297, '#ce183d', 0.61)
    face(k, -0.06, 1.96, 0.065, 0.022, 0.26, '#ff879a', 0.22)
    k.tri([-0.1055, 2.1065, 0.061], [0.1055, 2.1065, 0.061], [0.1055, 2.272, 0.061], '#ce183d')
  } else if (home) {
    k.cyl(0, 1.54, 0.094, 0.279, 0.249, 0.581, '#efd7b8', 8)
    face(k, 0, 1.54, 0.365, 0.306, 0.186, white)
    k.tri([-0.049, 1.829, 0.094], [0.049, 1.829, 0.094], [0.022, 2.056, 0.094], warm)
  } else {
    k.box(0, 1.508, 0.098, 0.709, 0.673, 0.18, '#cb785f')
    k.box(0, 1.898, 0.083, 0.183, 0.107, 0.152, brass)
    k.box(0, 2.046, 0.083, 0.333, 0.189, 0.164, black)
    face(k, 0, 1.508, 0.192, 0.652, 0.601, '#ffba94', 0.14)
    face(k, 0, 1.508, 0.196, 0.481, 0.317, gilt)
    face(k, 0, 1.508, 0.2, 0.44, 0.276, white)
    face(k, -0.284, 1.508, 0.197, 0.022, 0.559, warm, 0.32)
    face(k, -0.119, 2.046, 0.169, 0.023, 0.164, '#947a76', 0.12)
  }
  if (home) cartons(k, 0, 0.722, 0.177, 6, pastels)
  else palette(k, 0, 0.722, 0.177)
}
