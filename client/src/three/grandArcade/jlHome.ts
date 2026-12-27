import { BufferGeometry, Euler, Float32BufferAttribute, Matrix4, Vector3 } from 'three'
import type { Kit } from '../kit'
import { plate } from '../Stonework'

// John Lewis Cambridge, floor 3. The corner sofa, oak sled table, loose
// cushions and paper tickets follow the photographed room sets. Specific
// kitchen, bedroom and dining arrangements are illustrative.
// https://www.johnlewis.com/our-shops/cambridge
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
const oak = '#bf8b5f'
const walnut = '#724832'
const cream = '#f2e8d6'
const ink = '#29262a'
const brass = 'metal:#d5a658'
const sides = [-1, 1]
const sets = [
  { wood: oak, fabric: '#b7b2ac', accent: '#285152', trim: '#d8aba6', rug: '#858788' },
  { wood: walnut, fabric: '#304953', accent: '#a5503a', trim: '#f5c557', rug: '#c5ab91' },
  { wood: '#d8a871', fabric: '#779182', accent: '#423440', trim: '#ebc9ba', rug: '#c3b8af' },
]
type Palette = (typeof sets)[number]

// Three octagonal rings with a crown on either face. All the upholstery
// shares this 48 triangle stamp. The normal rolls off at the welt and
// stays soft even on the very shallow mattress and throw cushions.
function upholstery() {
  const ring = [
    [0.39, 0.5],
    [-0.39, 0.5],
    [-0.5, 0.39],
    [-0.5, -0.39],
    [-0.39, -0.5],
    [0.39, -0.5],
    [0.5, -0.39],
    [0.5, 0.39],
  ]
  const positions = [0, -0.5, 0, 0, 0.5, 0],
    normals = positions.slice()
  const indices: number[] = []
  for (const r of [-1, 0, 1]) {
    const w = r ? 0.9 : 1
    for (const [x, z] of ring) {
      positions.push(x * w, 0.37 * r, z * w)
      normals.push((x * 2) ** 7, 2.2 * r, (z * 2) ** 7)
    }
  }
  for (let i = 0; i < 8; i++) {
    const a = 2 + i,
      b = 2 + ((i + 1) % 8)
    indices.push(0, a, b, 1, b + 16, a + 16)
    for (const j of [0, 8]) indices.push(a + j, a + j + 8, b + j, b + j, a + j + 8, b + j + 8)
  }
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(positions, 3))
  shape.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  shape.normalizeNormals()
  return shape.setIndex(indices)
}
const pad = upholstery()
function cushion(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  colour: string,
  tilt = 0,
  yaw = 0,
  roll = 0
) {
  const pose = new Matrix4().makeRotationFromEuler(new Euler(tilt, yaw, roll, 'YXZ'))
  pose.scale(new Vector3(w, h, d)).setPosition(x, y, z)
  k.stamp(pad, pose, colour)
}

function ticket(k: Kit, x: number, y: number, z: number) {
  function paper(low: number, high: number, w: number, tint: string) {
    const offset = tint === cream ? 0 : 0.002
    const a = z - 0.18 * low + offset,
      b = z - 0.18 * high + offset
    k.tri([x - w, y + low, a], [x + w, y + low, a], [x + w, y + high, b], tint)
    k.tri([x - w, y + low, a], [x + w, y + high, b], [x - w, y + high, b], tint)
  }
  paper(0, 0.162, 0.06, cream)
  paper(0.12, 0.147, 0.059, '#7c3832')
  paper(0.081, 0.09, 0.038, ink)
}

function disc(k: Kit, x: number, y: number, z: number, r: number, tint: string, upright = false) {
  const n = upright ? 24 : 12
  const rim = (i: number): [number, number, number] => {
    const angle = (2 * Math.PI * i) / n
    const u = x + r * Math.cos(angle),
      v = r * Math.sin(angle)
    return upright ? [u, y + v, z] : [u, y, z - v]
  }
  for (let i = 2; i < n; i++) k.tri(rim(0), rim(i - 1), rim(i), tint)
}

// Keep the tapers alike across the department so Kit can instance the
// ceramics and lamp shades at different sizes in the same batches.
function shade(k: Kit, x: number, y: number, z: number, r: number, h: number) {
  k.cyl(x, y, z, r * 0.75, r, h, '!#ffdda0', 10)
}
function bowl(k: Kit, x: number, y: number, z: number, r: number, h: number, colour: string) {
  k.cyl(x, y, z, r, r * 0.5, h, colour, 8)
}

function lamp(k: Kit, x: number, y: number, z: number) {
  k.cyl(x, y + 0.019, z, 0.113, 0.113, 0.038, ink, 8)
  k.cyl(x, y + 0.18, z, 0.012, 0.012, 0.307, brass, 8)
  shade(k, x, y + 0.385, z, 0.192, 0.224)
  disc(k, x, y + 0.5, z, 0.144, cream)
}

function rug(k: Kit, set: Palette) {
  k.box(0, 0.007, 0, 4.53, 0.014, 2.53, set.rug)
  for (const s of sides) {
    plate(k, s * 2.096, 0.016, 0, 0.082, 2.53, cream)
    plate(k, s * 2.176, 0.016, 0, 0.025, 2.53, set.accent)
  }
}

// A single woven runner over the back, seat and leading edge. The two
// narrow stripes follow the bends without separate layers of geometry.
function drape(k: Kit, path: [number, number][], colour: string) {
  const edges = [-0.237, -0.195, -0.17, 0.17, 0.195, 0.237]
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      [u, v] = path[i]
    for (let j = 1; j < edges.length; j++) {
      const a = edges[j - 1],
        b = edges[j],
        tint = j % 2 ? colour : cream
      k.tri([x, y, a], [x, y, b], [u, v, b], tint)
      k.tri([x, y, a], [u, v, b], [u, v, a], tint)
    }
  }
}

function living(k: Kit, set: Palette) {
  rug(k, set)
  const { wood, fabric, accent, trim } = set
  // A left-hand chaise extends the third seat onto the rug.
  k.at(-0.53, 0.014, -0.66, 0, () => {
    for (const s of sides) for (const z of [-0.4, 0.36]) k.box(s * 1.22, 0.079, z, 0.064, 0.158, 0.064, walnut)
    k.box(0, 0.219, 0, 2.796, 0.19, 0.956, fabric)
    k.box(-0.89, 0.219, 0.917, 0.956, 0.19, 1.02, fabric)
    k.box(0, 0.535, -0.423, 2.79, 0.61, 0.18, fabric)
    for (const s of sides) {
      k.box(-0.89 + s * 0.372, 0.079, 1.306, 0.064, 0.158, 0.064, walnut)
      cushion(k, s * 1.333, 0.455, 0, 0.199, 0.498, 1.02, fabric)
      cushion(k, s * 0.87, 0.672, -0.31, 0.88, 0.24, 0.58, fabric, -1.73)
    }
    cushion(k, 0, 0.672, -0.31, 0.885, 0.24, 0.58, fabric, -1.73)
    for (const i of [-1, 0, 1]) {
      const long = i === -1
      cushion(k, i * 0.824, 0.381, long ? 0.54 : 0.059, 0.842, 0.202, long ? 1.88 : 0.885, fabric)
    }
    cushion(k, -0.935, 0.66, -0.012, 0.41, 0.197, 0.453, accent, -1.87, 0.24, -0.21)
    cushion(k, -0.58, 0.63, 0.047, 0.426, 0.182, 0.38, cream, -1.92, -0.06, 0.18)
    k.at(0.841, 0, 0, -Math.PI / 2, () =>
      drape(
        k,
        [
          [-0.49, 0.85],
          [-0.407, 0.965],
          [-0.303, 0.972],
          [-0.217, 0.913],
          [-0.178, 0.681],
          [-0.153, 0.486],
          [0.072, 0.49],
          [0.437, 0.468],
          [0.515, 0.394],
          [0.529, 0.103],
        ],
        accent
      )
    )
    cushion(k, 0.93, 0.65, -0.016, 0.42, 0.196, 0.45, trim, -1.89, -0.31, 0.1)
  })
  // Slim black steel sleds and a square-edged oak top.
  k.at(0.22, 0.014, 0.544, 0, () => {
    for (const s of sides) {
      for (const t of sides) k.box(s * 0.556, 0.187, t * 0.28, 0.026, 0.374, 0.027, ink)
      k.box(s * 0.556, 0.015, 0, 0.026, 0.03, 0.585, ink)
    }
    k.box(0, 0.396, 0, 1.234, 0.052, 0.692, wood)
    k.box(-0.266, 0.438, -0.02, 0.313, 0.032, 0.221, cream, 0, -0.12)
    k.box(-0.248, 0.474, -0.02, 0.291, 0.041, 0.186, accent, 0, 0.17)
    ticket(k, 0.364, 0.422, 0.17)
  })
  k.cyl(1.533, 0.216, 0.673, 0.34, 0.34, 0.398, fabric, 10)
  k.cyl(1.533, 0.436, 0.673, 0.336, 0.336, 0.046, trim, 10)
  k.cyl(1.55, 0.039, -0.708, 0.221, 0.221, 0.05, ink, 10)
  k.rod(1.55, 0.047, -0.708, 1.307, 1.67, -0.659, 0.021, ink, 8)
  shade(k, 1.307, 1.545, -0.659, 0.257, 0.315)
}

function bedroom(k: Kit, set: Palette) {
  rug(k, set)
  const { wood, fabric, accent, trim } = set
  k.box(0, 0.17, 0.03, 1.78, 0.315, 2.104, wood)
  k.box(0, 0.664, -1.072, 1.983, 1.3, 0.156, fabric)
  for (let i = -3; i <= 3; i++) k.box(i * 0.274, 1.005, -0.972, 0.26, 0.58, 0.056, fabric)
  cushion(k, 0, 0.425, 0.033, 1.835, 0.263, 2.105, cream)
  cushion(k, 0, 0.586, 0.366, 1.94, 0.234, 1.61, trim)
  cushion(k, 0, 0.697, -0.201, 1.88, 0.119, 0.332, cream)
  k.at(0, 0, 0.761, 0, () =>
    drape(
      k,
      [
        [-0.98, 0.364],
        [-0.98, 0.624],
        [-0.886, 0.692],
        [0, 0.714],
        [0.886, 0.692],
        [0.98, 0.624],
        [0.98, 0.364],
      ],
      accent
    )
  )
  for (const s of sides) {
    cushion(k, s * 0.435, 0.704, -0.77, 0.84, 0.217, 0.534, cream, -0.91)
    cushion(k, s * 0.414, 0.709, -0.541, 0.724, 0.183, 0.393, fabric, -0.82)
    k.at(s * 1.506, 0.014, -0.706, 0, () => {
      k.box(0, 0.271, 0, 0.638, 0.542, 0.488, wood)
      for (const j of [0.158, 0.396]) {
        k.box(0, j, 0.25, 0.58, 0.209, 0.028, cream)
        k.box(0, j, 0.284, 0.129, 0.018, 0.042, brass)
      }
      lamp(k, 0, 0.542, -0.032)
    })
  }
  ticket(k, -1.716, 0.556, -0.527)
}

function kitchen(k: Kit, set: Palette) {
  const { wood, accent } = set
  k.box(0, 1.167, -0.308, 4.47, 2.334, 0.1, wood)
  k.box(0, 0.466, -0.007, 4.441, 0.776, 0.56, ink)
  k.box(0, 0.089, -0.019, 4.335, 0.178, 0.48, accent)
  k.box(0, 0.877, 0.011, 4.52, 0.055, 0.661, cream)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.63
    k.box(x, 0.478, 0.288, 0.618, 0.737, 0.054, accent)
    k.box(x, 0.76, 0.332, 0.22, 0.02, 0.045, brass)
    if (i < 0 || i === 3) {
      k.box(x, 1.958, -0.091, 0.616, 0.751, 0.386, accent)
      k.box(x, 1.641, 0.121, 0.203, 0.02, 0.037, brass)
    }
  }
  // Integrated oven under the hob, a marble splashback and lit oak niche.
  k.box(-1.26, 0.506, 0.322, 0.572, 0.61, 0.042, ink)
  k.box(-1.26, 0.447, 0.348, 0.498, 0.377, 0.016, '#3b4249')
  k.box(-1.26, 0.676, 0.361, 0.493, 0.029, 0.027, 'metal:#aeafae')
  k.box(-1.26, 0.912, 0.007, 0.642, 0.015, 0.485, ink)
  for (const s of sides)
    for (const t of sides) disc(k, -1.26 + s * 0.159, 0.922, 0.007 + t * 0.116, 0.09, '#49494d')
  k.box(0, 1.259, -0.232, 4.368, 0.71, 0.053, '#d9d6ce')
  k.box(0, 1.58, -0.05, 4.368, 0.024, 0.073, '!#fff1c8')
  for (const y of [1.604, 1.94, 2.299]) k.box(0.63, y, -0.081, 1.859, 0.042, 0.36, wood)
  for (let i = 0; i < 5; i++) {
    k.cyl(-0.051 + i * 0.337, 1.72, -0.052, 0.074, 0.074, 0.19, i % 2 ? cream : '#986750', 8)
    k.box(-0.051 + i * 0.337, 2.015, -0.056, 0.287, 0.108, 0.24, i % 2 ? set.trim : cream)
  }
  k.box(0.14, 0.909, 0.038, 0.716, 0.014, 0.436, 'metal:#939798')
  k.box(0.14, 0.92, 0.038, 0.61, 0.009, 0.331, '#575b5e')
  k.box(0.14, 1.04, -0.158, 0.031, 0.264, 0.032, brass)
  k.box(0.14, 1.164, -0.057, 0.03, 0.031, 0.224, brass)
  k.box(0.14, 1.123, 0.044, 0.03, 0.107, 0.03, brass)
  ticket(k, 1.934, 0.905, 0.236)
}

function fitted(k: Kit, set: Palette) {
  k.box(0, 0.017, 0, 4.654, 0.034, 2.53, set.wood)
  k.at(0, 0.034, -0.837, 0, () => kitchen(k, set))
  // Door and handle samples dress the side facing the opposite aisle.
  const finishes = [ink, set.accent, set.fabric, cream, walnut]
  finishes.forEach((tint, i) => {
    const x = (i - 2) * 0.833
    k.box(x, 1.22, -1.218, 0.792, 1.895, 0.049, tint)
    k.box(x - 0.289, 1.15, -1.26, 0.021, 0.313, 0.052, brass)
  })
  k.box(0, 0.47, 0.766, 3.06, 0.874, 0.819, set.accent)
  k.box(0, 0.935, 0.766, 3.173, 0.064, 0.906, cream)
  for (let i = -2; i <= 2; i++) k.box(0.598 * i, 0.527, 1.18, 0.573, 0.755, 0.034, set.wood)
  k.box(-0.48, 0.986, 0.794, 0.539, 0.037, 0.324, set.wood, 0, -0.178)
  bowl(k, 0.72, 1.032, 0.783, 0.17, 0.13, cream)
  ticket(k, 0.17, 0.967, 1.106)
}

function dining(k: Kit, set: Palette) {
  rug(k, set)
  const { wood, accent } = set
  k.at(-0.43, 0.014, 0, 0, () => {
    k.box(0, 0.733, 0, 2.18, 0.068, 1.017, wood)
    for (const s of sides)
      for (const t of sides) {
        k.box(0.934 * s, 0.353, 0.427 * t, 0.084, 0.706, 0.084, wood)
        k.at(0.517 * s, 0, 0.842 * t, t > 0 ? Math.PI : 0, () => {
          for (const a of sides)
            for (const b of sides) k.box(a * 0.183, 0.214, b * 0.185, 0.039, 0.428, 0.039, ink)
          k.box(0, 0.452, 0, 0.511, 0.089, 0.463, accent)
          k.box(0, 0.668, -0.219, 0.486, 0.421, 0.056, wood, -0.161)
        })
        k.cyl(0.517 * s, 0.778, 0.278 * t, 0.142, 0.142, 0.023, cream, 10)
        plate(k, 0.517 * s - 0.217 * t, 0.771, 0.278 * t, 0.083, 0.192, set.trim)
        plate(k, 0.517 * s + 0.196 * t, 0.772, 0.278 * t, 0.014, 0.205, brass)
      }
    k.cyl(0, 0.925, 0, 0.06, 0.12, 0.316, accent, 10)
    for (let i = 0; i < 7; i++)
      k.at(0, 1.063, 0, i * 2.4, () => {
        const green = i % 2 ? '#5c7845' : '#446343'
        const h = 0.16 + 0.04 * i
        k.tri([0, 0, 0], [0.127, 0.14, 0.086], [0.216, h, 0], green)
        k.tri([0, 0, 0], [0.216, h, 0], [0.121, 0.153, -0.074], green)
      })
  })
  k.at(1.678, 0.014, 0, -Math.PI / 2, () => consoleTable(k, set, 1.848))
}

function consoleTable(k: Kit, set: Palette, w: number) {
  k.box(0, 0.095, 0, w - 0.22, 0.19, 0.413, ink)
  k.box(0, 0.504, 0, w, 0.673, 0.526, set.wood)
  for (let i = -1; i <= 1; i++) {
    k.box((w * i) / 3, 0.49, 0.272, w / 3 - 0.031, 0.565, 0.039, set.fabric)
    k.box((w * i) / 3, 0.636, 0.308, 0.132, 0.021, 0.033, brass)
  }
  lamp(k, -w * 0.31, 0.84, 0)
  ticket(k, 0.127, 0.84, 0.114)
  k.cyl(w * 0.306, 0.951, 0, 0.06, 0.12, 0.222, set.accent, 10)
}

function media(k: Kit, set: Palette) {
  consoleTable(k, set, 3.161)
  // Thin frame and the abstract print above the sideboard.
  k.box(0, 1.849, -0.31, 1.88, 1.215, 0.063, set.wood)
  k.box(0, 1.849, -0.271, 1.795, 1.128, 0.022, cream)
  disc(k, -0.357, 1.92, -0.25, 0.375, set.accent, true)
  k.box(0.22, 1.684, -0.22, 0.978, 0.263, 0.026, set.trim, 0, 0, -0.358)
  k.box(0.276, 2.061, -0.211, 0.324, 0.321, 0.024, set.fabric, 0, 0, 0.296)
  for (const s of sides) {
    const x = s * 2.161
    k.cyl(x, 0.037, 0, 0.244, 0.244, 0.074, ink, 10)
    k.cyl(x, 0.952, 0, 0.02, 0.02, 1.854, brass, 8)
    shade(k, x, 1.787, 0, 0.31, 0.411)
  }
}

function storage(k: Kit, set: Palette, open: boolean) {
  k.box(0, 1.276, -0.311, 5.331, 2.552, 0.1, set.wood)
  for (let i = -3; i <= 3; i++) k.box(i * 0.878, 1.276, 0.014, 0.054, 2.552, 0.605, set.wood)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.878
    if ((open && i !== 0 && i !== 5) || (!open && i === 2)) {
      for (let j = 0; j <= 4; j++) {
        const y = 0.054 + 0.601 * j
        k.box(x, y, 0.023, 0.831, 0.056, 0.574, set.wood)
        if (j === 4) continue
        if (open && (i + j) % 3 === 0) {
          bowl(k, x, y + 0.131, 0.041, 0.237, 0.206, j % 2 ? set.accent : cream)
        } else if (open) {
          bowl(k, x - 0.154, y + 0.152, 0.035, 0.151, 0.248, j % 2 ? cream : set.accent)
          k.cyl(x + 0.174, y + 0.189, 0.034, 0.079, 0.079, 0.322, j % 2 ? set.trim : cream, 8)
        } else {
          cushion(k, x, y + 0.111, 0.033, 0.691, 0.186, 0.51, set.fabric)
          cushion(k, x, y + 0.285, 0.033, 0.67, 0.183, 0.493, set.trim)
        }
      }
    } else {
      k.box(x, 1.272, 0.015, 0.821, 2.492, 0.568, i % 2 ? cream : set.fabric)
      k.box(x + (i % 2 ? -0.341 : 0.341), 1.264, 0.326, 0.022, 0.503, 0.053, brass)
    }
  }
}

const islands = [living, fitted, bedroom, dining]
export function home(k: Kit, kind: number) {
  const set = sets[Math.floor(kind / 4) % sets.length]
  islands[kind % 4](k, set)
}

export function homeWall(k: Kit, kind: number) {
  const set = sets[Math.floor(kind / 4) % sets.length]
  switch (kind % 4) {
    case 0:
      return media(k, set)
    case 1:
      return kitchen(k, set)
    case 2:
      return storage(k, set, false)
    case 3:
      return storage(k, set, true)
  }
}
