import type { Kit } from './kit'
import { panel, sheet } from './blocks/botolphMasonry'
import { bindings } from './blocks/pressPrints'
import { ellipse } from './regional/millPanels'

const brass = 'metal:#be914d'
const oak = '#b58b61'
const walnut = '#6f422c'
const floor = 0.221
const party = 0.62

// In local metres the north and south boundaries run 0.475 and 0.734 m
// to the left per metre of depth. Follow both into the bend, with the
// estimated party wall between the two next-door entrances.
function room(k: Kit, l: number, r: number, dl: number, dr: number, depth: number, head: number, wall: string) {
  const backL = l - dl * depth,
    backR = r - dr * depth
  const nominal = head - floor
  const mid = (head + floor) / 2
  k.box((backL + backR) / 2, mid, -depth, backR - backL + 0.075, nominal, 0.084, wall)
  for (const [x, slope] of [
    [l, dl],
    [r, dr],
  ]) {
    const span = depth * Math.hypot(1, slope)
    k.at(x - (slope * depth) / 2, mid, -depth / 2, Math.atan(slope), () => {
      k.box(0, 0, 0, 0.088, nominal + 0.016, span + 0.08, wall)
      k.box(0, 0.066 - nominal / 2, 0, 0.129, 0.132, span, walnut)
      k.box(0, nominal / 2 - 0.049, 0, 0.158, 0.098, span, '#dec79f')
    })
  }
  sheet(k, [l, head, 0], [backL, head, -depth], [backR, head, -depth], [r, head, 0], '#f2e4c8', 0.89, 0.64)
  const woods = ['#956b4c', '#9f7757', '#ac815b', '#997154', '#aa805a']
  const n = Math.ceil((r - l) / 0.2)
  for (let i = 0; i < n; i++) {
    const a = l + (i / n) * (r - l)
    const b = backL + (i / n) * (backR - backL)
    sheet(
      k,
      [a, floor, 0],
      [a + (r - l) / n, floor, 0],
      [b + (backR - backL) / n, floor, -depth],
      [b, floor, -depth],
      woods[i % 5],
      1,
      0.57
    )
  }
}

// The low table is just visible behind the display cubbies. The chairs
// and cases leave the door side of the room clear.
function readingChair(k: Kit, x: number, z: number, yaw: number) {
  k.at(x, floor, z, yaw, () => {
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) k.box(s * 0.247, 0.194, t * 0.213, 0.043, 0.392, 0.043, walnut)
      k.box(s * 0.265, 0.456, 0, 0.083, 0.364, 0.562, '#897758')
    }
    k.box(0, 0.381, 0.024, 0.492, 0.138, 0.53, '#b5a080')
    k.box(0, 0.605, -0.211, 0.572, 0.584, 0.149, '#9e8b6a', -0.136)
    k.box(0.067, 0.596, -0.076, 0.292, 0.314, 0.132, '#af5650', -0.208, 0, 0.087)
  })
}

function bookShelves(k: Kit, seed: number) {
  const wood = '#d0ad7a'
  k.box(0, 1.008, 0, 1.445, 2.016, 0.053, '#66503e')
  for (const x of [-0.723, 0, 0.723]) k.box(x, 1.008, 0.164, 0.039, 2.016, 0.32, wood)
  k.box(0, 0.296, 0.156, 1.431, 0.592, 0.294, oak)
  for (const s of [-1, 1]) {
    k.box(s * 0.359, 0.303, 0.308, 0.64, 0.498, 0.017, wood)
    k.box(s * 0.122, 0.471, 0.332, 0.091, 0.021, 0.044, brass)
  }
  for (let i = 0; i <= 4; i++) {
    const y = 0.604 + 0.35 * i
    k.box(0, y, 0.172, 1.488, 0.031, 0.352, wood)
    if (i === 4) continue
    for (let j = 0; j < 8; j++) {
      const index = seed + 3 * i + 7 * j
      const x = (j - 3.5) * 0.171
      const h = 0.226 + 0.046 * Math.sin(index)
      const tint = bindings[index % bindings.length]
      if (index % 3) {
        k.box(x, y + h / 2 + 0.015, 0.158, 0.139, h, 0.145, tint)
        panel(k, x, y + h * 0.843, 0.232, 0.106, 0.016, '#f2dec0')
        if (index % 2) ellipse(k, x, y + h * 0.517, 0.232, 0.041, 0.041, '#e7b476', 8)
      } else {
        for (let t = 0; t < 3; t++)
          k.box(
            x + 0.006 * (t % 2),
            y + 0.041 + 0.048 * t,
            0.162,
            0.141,
            0.044,
            0.192,
            bindings[(index + t) % bindings.length]
          )
      }
    }
  }
}

export function meditationRoom(k: Kit, w: number) {
  const right = w - 0.125
  room(k, 0.28, right, 0.403, party, 5.45, 2.669, '#ddccad')
  for (const [a, b] of [
    [0.198, 0.28],
    [0.716, 0.822],
  ])
    k.box(((a + b) * w) / 2, 1.422, -0.056, (b - a) * w, 2.509, 0.146, '#e6c582')
  k.box(w * 0.88, floor + 0.006, -0.539, 0.796, 0.012, 0.748, '#75614c')
  for (const [i, x] of [-0.88, 3.196].entries()) k.at(x, floor, -5.356, 0, () => bookShelves(k, 7 * i))
  k.at(right - party * 2.247, floor, -2.247, Math.atan(party) - Math.PI / 2, () => {
    k.at(0, 0, 0.08, 0, () => bookShelves(k, 4))
  })
  // A radiating disc echoes the Brahma Kumaris blade outside.
  k.box(1.148, 1.685, -5.378, 1.328, 1.09, 0.058, oak)
  panel(k, 1.148, 1.685, -5.346, 1.247, 1.006, '#9e3e34', 0.88, 1.11)
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12
    const r = i % 2 ? 0.343 : 0.423
    k.box(
      1.148 + r * 0.5 * Math.sin(a),
      1.685 + r * 0.5 * Math.cos(a),
      -5.339,
      0.029,
      r,
      0.008,
      '#f8ba69',
      0,
      0,
      -a
    )
  }
  ellipse(k, 1.148, 1.685, -5.331, 0.109, 0.109, '!#fff6be', 14)

  readingChair(k, 0.393, -3.613, 0.626)
  readingChair(k, 2.212, -3.68, -0.663)
  k.cyl(1.312, 0.676, -3.368, 0.392, 0.392, 0.048, oak, 16)
  k.cyl(1.312, 0.449, -3.368, 0.065, 0.151, 0.441, walnut, 8)
  k.cyl(1.312, 0.791, -3.368, 0.058, 0.089, 0.187, '#95acaa', 8)
  for (let i = -2; i <= 2; i++) {
    const y = 1.042 + 0.053 * Math.sin(i * 2)
    k.rod(1.312, 0.861, -3.368, 1.312 + 0.067 * i, y, -3.368, 0.006, '#58663b', 5)
    k.ball(1.312 + 0.067 * i, y, -3.368, 0.054, 0.037, 0.043, i % 2 ? '#ae3c3d' : '#efaf8d')
  }
  for (const x of [0.272, 2.708, 4.994]) {
    k.box(x, 2.61, -1.63, 0.052, 0.09, 2.43, '#c2ae92')
    for (const z of [-0.602, -1.602, -2.602]) {
      k.cyl(x, 2.511, z, 0.044, 0.077, 0.132, '#e9d4b2', 8)
      k.cyl(x, 2.444, z, 0.073, 0.073, 0.009, '!#ffe5ba', 8)
    }
  }
}

const cloth = ['#d39744', '#883c4e', '#546668', '#ab582f', '#6c475c', '#e2bc84', '#315864']

function shawls(k: Kit) {
  k.box(0, 1.978, 0.203, 2.388, 0.036, 0.038, brass)
  for (const s of [-1, 1]) k.box(s * 1.128, 1.977, 0.126, 0.033, 0.039, 0.233, brass)
  for (let i = 0; i < 12; i++) {
    const x = (i - 5.5) * 0.183
    const h = 1.112 + 0.207 * Math.sin(7 * i)
    const edge = 1.982 - h
    k.box(x, 1.982 - h / 2, 0.209, 0.179, h, 0.11, cloth[i % 7])
    k.box(x + 0.045, 1.982 - h / 2, 0.276, 0.046, h - 0.012, 0.029, cloth[i % 7])
    for (const y of [edge + 0.078, edge + 0.142, 1.843])
      k.box(x, y, 0.296, 0.176, 0.024, 0.011, cloth[(i + 3) % 7])
    for (const s of [-1, 0, 1]) k.box(x + s * 0.063, edge - 0.034, 0.249, 0.019, 0.083, 0.017, '#dfc493')
  }
  for (const s of [-1, 1]) k.box(s * 1.06, 0.162, 0.245, 0.056, 0.323, 0.371, walnut)
  k.box(0, 0.333, 0.23, 2.357, 0.042, 0.414, oak)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 3 + (i % 2); j++)
      k.box(
        (i - 2.5) * 0.372 + 0.009 * (j % 2),
        0.383 + j * 0.061,
        0.237,
        0.344,
        0.057,
        0.331,
        cloth[(i * 3 + j) % 7]
      )
}

export function nomadsRoom(k: Kit, w: number) {
  const right = w - 0.301
  room(k, 0.106, right, party, 0.735, 4.893, 3.023, '#bb916e')
  k.box(w * 0.397, 1.615, -0.022, w * 0.041, 2.817, 0.074, '#e7d7ba')
  k.box(w * 0.66, 0.355, -0.104, w * 0.507, 0.31, 0.273, walnut)
  k.box(w * 0.227, floor + 0.006, -0.529, 1.104, 0.012, 0.726, '#844633')
  k.at(right - 0.735 * 2.027, floor, -2.027, Math.atan(0.735) - Math.PI / 2, () => shawls(k))

  // A little stepped counter with tiers of brass bowls and folded cloth.
  k.box(-1.032, 0.694, -3.541, 1.369, 0.951, 0.632, walnut)
  k.box(-1.032, 1.177, -3.541, 1.445, 0.064, 0.678, oak)
  for (const s of [-1, 1]) {
    k.box(-1.032 + s * 0.33, 0.717, -3.214, 0.596, 0.758, 0.033, '#875437')
    k.box(-1.032 + s * 0.33, 0.717, -3.196, 0.486, 0.649, 0.016, walnut)
  }
  for (let i = 0; i < 3; i++) {
    const x = -1.517 + i * 0.261
    for (let j = 0; j <= i; j++) k.cyl(x, 1.259 + j * 0.032, -3.419, 0.121, 0.072, 0.094, brass, 10)
    k.cyl(x, 1.307 + i * 0.032, -3.419, 0.102, 0.102, 0.006, '#633a23', 10)
    k.box(-0.623, 1.239 + i * 0.066, -3.532, 0.307, 0.063, 0.344, cloth[i])
  }
  k.at(-1.467, floor, -4.837, 0, () => shawls(k))
  // Coloured lanterns hang at staggered heights along the aisle.
  for (const [i, d] of [0.91, 1.807, 2.723, 3.947].entries()) {
    const x = 1.684 - d * party
    const h = 2.282 + (i % 2) * 0.231
    k.rod(x, h + 0.146, -d, x, 3.024, -d, 0.009, brass, 5)
    k.cyl(x, h, -d, 0.18, 0.18, 0.262, i % 2 ? '!#ef9d58' : '!#ead086', 8)
    for (const s of [-1, 1]) {
      k.cyl(x, h + s * 0.16, -d, 0.19, 0.109, 0.073, brass, 8, s > 0 ? Math.PI : 0)
      k.box(x + s * 0.128, h, -d + 0.126, 0.014, 0.263, 0.013, brass)
    }
  }
}
