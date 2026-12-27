import type { Kit } from '../kit'

// Cambridge, second floor. Oak and white electronics counters, terracotta
// TV wall, dark lamp stands and slatted pendants from the store photographs.
// The stock, spacing and demo pictures are illustrative.
// https://uk.tortoisepath.com/place/john-lewis-partners-cambridge/
type Point = [number, number, number]
const oak = '#ba8553',
  chalk = '#f6f2e9',
  ink = '#21242a',
  slate = '#40434a'
const silver = 'metal:#c6c8c6',
  brass = 'metal:#c79852',
  glow = '!#fff2cc'
const sides = [-1, 1]

function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string, tilt = 0) {
  const a = w / 2,
    b = (Math.cos(tilt) * h) / 2,
    c = (Math.sin(tilt) * h) / 2
  const l: Point = [x - a, y - b, z - c],
    r: Point = [x + a, y + b, z + c]
  k.tri(l, [x + a, y - b, z - c], r, tint)
  k.tri(l, r, [x - a, y + b, z + c], tint)
}

function ticket(k: Kit, x: number, y: number, z: number) {
  panel(k, x, y, z, 0.143, 0.088, chalk)
  panel(k, x - 0.013, y + 0.016, z + 0.002, 0.096, 0.009, ink)
  panel(k, x + 0.029, y - 0.014, z + 0.002, 0.047, 0.016, slate)
}

// Recessed speaker cones, the glass in a washing-machine door and small
// controls need only a front face. Keep the highlight continuous at the rim.
function disc(k: Kit, x: number, y: number, z: number, r: number, colour: string, n = 8) {
  const point = (a: number): Point => [x + r * Math.cos(a), y + r * Math.sin(a), z]
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n,
      b = (2 * Math.PI * (i + 1)) / n
    k.tri([x, y, z], point(a), point(b), colour, undefined, [
      0.45,
      1 + 0.56 * Math.sin(a),
      1 + 0.56 * Math.sin(b),
    ])
  }
}

// A miniature mountain lake. Give each screen a different time of day.
const skies = [
  ['!#6cbdff', '!#325a9b', '!#183262', '!#44bcea'],
  ['!#ff9976', '!#9c4769', '!#421e46', '!#ae456d'],
  ['!#66f4e3', '!#007787', '!#0b2d54', '!#239cc6'],
  ['!#b687f4', '!#5945a3', '!#1a236d', '!#524fc8'],
]
function screen(k: Kit, w: number, kind: number, tilt = 0) {
  const [sky, rock, dark, water] = skies[kind % skies.length]
  const h = w * 0.5625,
    depth = w < 0.5 ? 0.011 : 0.036
  const c = Math.cos(tilt),
    s = Math.sin(tilt)
  k.box(0, (h * c) / 2, (h * s) / 2, w, h, depth, ink, tilt)
  function at(u: number, v: number, layer = 0): Point {
    const y = h * (0.026 + 0.948 * v)
    return [w * 0.97 * (u - 0.5) * (kind % 2 ? 1 : -1), y * c, y * s + depth * (0.64 + 0.12 * layer)]
  }
  function band(lo: number, hi: number, tint: string, bottom: number, top: number) {
    const a = at(0, lo),
      b = at(1, hi)
    k.tri(a, at(1, lo), b, tint, undefined, [bottom, bottom, top])
    k.tri(a, b, at(0, hi), tint, undefined, [bottom, top, top])
  }
  band(0.32, 1, sky, 1.53, 0.24)
  band(0, 0.32, water, 0.17, 1.27)
  const ridge = [0.54, 0.47, 0.82, 0.56, 0.39, 0.59]
  for (let i = 0; i < 5; i++) {
    const a = at(i / 5, 0.32, 1),
      b = at((i + 1) / 5, ridge[i + 1], 1)
    k.tri(a, at((i + 1) / 5, 0.32, 1), b, dark)
    k.tri(a, b, at(i / 5, ridge[i], 1), rock, undefined, [0.48, 1, 1.19])
  }
  k.tri(at(0.4, 0.82, 2), at(0.335, 0.71, 2), at(0.464, 0.739, 2), '!#fff5ec')
  if (w < 0.5) return
  const sun = (i: number) =>
    at(0.72 + 0.044 * Math.cos((i * Math.PI) / 5), 0.694 + 0.08 * Math.sin((i * Math.PI) / 5), 1)
  for (let i = 1; i < 9; i++) k.tri(sun(0), sun(i), sun(i + 1), glow)
  for (let i = 0; i < 5; i++) {
    const y = 0.296 - 0.038 * i
    k.tri(at(0.68 - i * 0.018, y, 1), at(0.788, y, 1), at(0.716, y - 0.014, 1), glow)
  }
}

// Freestanding displays have two working faces. The perimeter fittings
// share the same merchandise and present only their +Z side.
function faces(k: Kit, wall: boolean, draw: (side: number) => void) {
  draw(1)
  if (!wall) k.at(0, 0, 0, Math.PI, () => draw(-1))
}

function television(k: Kit, wall: boolean, kind: number) {
  const width = wall ? 5.43 : 4.58,
    depth = wall ? 0.71 : 2.36
  k.box(0, 0.11, 0, width, 0.22, depth, ink)
  k.box(0, 0.281, 0, width, 0.122, depth, chalk)
  if (wall) k.box(0, 1.55, -0.267, width, 2.47, 0.135, '#ab512e')
  faces(k, wall, (side) => {
    for (const y of wall ? [0.342, 1.48] : [0.342]) {
      if (y > 1) k.box(0, y - 0.04, 0, width, 0.08, depth, slate)
      for (let i = -1; i <= 1; i++) {
        const w = width / 3 - 0.112
        k.at((i * width) / 3, y, wall ? -0.07 : 0.39, wall ? 0 : -i * 0.079, () => {
          for (const s of sides) k.box(w * 0.34 * s, 0.068, 0, 0.037, 0.15, 0.31, slate)
          k.at(0, 0.121, 0, 0, () => screen(k, w, kind + i + side + 2 + (y > 1 ? 1 : 0)))
          k.box(0, 0.038, wall ? 0.248 : 0.54, w * 0.62, 0.076, 0.099, ink)
          panel(k, 0, 0.04, wall ? 0.299 : 0.591, w * 0.57, 0.047, '#494b50')
          ticket(k, 0.39 * w, 0.044, wall ? 0.32 : 0.65)
        })
      }
    }
  })
}

function laptop(k: Kit, kind: number) {
  k.box(0, 0.009, 0, 0.356, 0.018, 0.248, kind % 2 ? silver : '#74787e')
  for (let i = 0; i < 5; i++) panel(k, 0, 0.019, -0.087 + 0.021 * i, 0.309, 0.016, ink, -Math.PI / 2)
  panel(k, 0, 0.019, 0.065, 0.122, 0.076, '#999a9c', -Math.PI / 2)
  k.at(0, 0.018, -0.115, 0, () => screen(k, 0.352, kind, -0.24))
}

function speaker(k: Kit, tint: string) {
  k.box(0, 0.149, 0, 0.46, 0.298, 0.195, tint)
  panel(k, 0, 0.148, 0.1, 0.423, 0.25, '#988778')
  for (const x of [-0.107, 0.107]) {
    disc(k, x, 0.154, 0.104, 0.084, ink)
    disc(k, x, 0.154, 0.106, 0.035, '#6c6664')
  }
  panel(k, 0, 0.256, 0.104, 0.084, 0.013, brass)
}

function technology(k: Kit, wall: boolean, kind: number) {
  const w = wall ? 5.46 : 4.61,
    d = wall ? 0.706 : 2.34
  k.box(0, 0.058, 0, w - 0.12, 0.116, d - 0.13, ink)
  k.box(0, 0.473, 0, w - 0.065, 0.718, d - 0.082, oak)
  k.box(0, 0.878, 0, w, 0.092, d, chalk)
  k.box(0, 1.182, wall ? -0.288 : 0, w - 0.18, 0.58, 0.075, chalk)
  faces(k, wall, (side) => {
    const count = wall ? 7 : 5
    for (let i = 0; i < count; i++) {
      const x = w * ((i + 0.5) / count - 0.5)
      k.at(x, 0.924, d / 2 - 0.314, -0.09, () => {
        if (side > 0) laptop(k, kind + i)
        else speaker(k, i % 2 ? ink : chalk)
      })
      ticket(k, x, 0.881, d / 2 + 0.003)
      // Printed cartons stowed below the demonstration shelf.
      k.box(x, 0.424, d / 2 - 0.022, w / count - 0.058, 0.58, 0.058, i % 3 ? chalk : slate)
      panel(k, x, 0.441, d / 2 + 0.011, 0.36, 0.258, i % 3 ? slate : chalk)
      panel(k, x, 0.212, d / 2 + 0.011, 0.19, 0.021, i % 3 ? ink : chalk)
      panel(k, x, 0.42, d / 2 + 0.013, 0.298, 0.136, skies[(i + kind) % 4][1])
    }
  })
  if (wall) k.box(0, 1.514, 0, w, 0.084, d, ink)
  const count = wall ? 4 : 2
  for (let i = 0; i < count; i++)
    k.at((i - (count - 1) / 2) * (wall ? 1.32 : 1.86), wall ? 1.556 : 0.924, wall ? 0 : 0.218, 0, () => {
      k.box(0, 0.12, 0, 0.13, 0.24, 0.095, silver)
      k.at(0, 0.22, 0, 0, () => screen(k, wall ? 1.034 : 0.735, i + kind))
    })
}

// A rolled green or brass shade, with a warm white reflector underneath.
function bell(k: Kit, r: number, colour: string) {
  const point = (i: number, radius: number, y: number): Point => [
    radius * r * Math.cos((i * Math.PI) / 4),
    y * r,
    radius * r * Math.sin((i * Math.PI) / 4),
  ]
  for (let i = 0; i < 8; i++) {
    const a = point(i, 1, 0),
      b = point(i + 1, 1, 0)
    const c = point(i, 0.63, 0.72),
      d = point(i + 1, 0.63, 0.72)
    k.tri([0, 0, 0], a, b, '!#ffda91')
    k.tri(a, c, b, colour)
    k.tri(c, d, b, colour)
    k.tri(c, [0, r * 0.97, 0], d, colour)
  }
}

// A lit fabric shade with a warmer edge at the top. The opal cores
// inside the wooden strips use the same sides without the end caps.
function drum(k: Kit, foot: number, h: number, r: number, taper: number, tint: string, open = false) {
  const bottom: Point[] = [],
    top: Point[] = []
  for (let i = 0; i < 8; i++) {
    const x = r * Math.cos((i * Math.PI) / 4),
      z = r * Math.sin((i * Math.PI) / 4)
    bottom.push([x, foot, z])
    top.push([x * taper, foot + h, z * taper])
  }
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    k.tri(bottom[i], top[i], top[j], tint, undefined, [1.13, 0.66, 0.66])
    k.tri(bottom[i], top[j], bottom[j], tint, undefined, [1.13, 0.66, 1.13])
    if (!open && i > 0 && i < 7) {
      k.tri(bottom[0], bottom[i], bottom[j], glow)
      k.tri(top[0], top[j], top[i], tint)
    }
  }
}

function lamp(k: Kit, colour: string, style: number) {
  if (style === 2) {
    // Tripod legs meet just inside the linen drum.
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, (i * Math.PI * 2) / 3, () => {
        k.box(0.083, 0.224, 0, 0.024, 0.474, 0.024, oak, 0, 0, 0.358)
      })
    drum(k, 0.435, 0.27, 0.203, 0.84, glow)
  } else if (style === 1) {
    k.cyl(0, 0.139, 0, 0.118, 0.148, 0.278, colour, 6)
    drum(k, 0.273, 0.233, 0.199, 1, '!#ffe0ad')
  } else {
    k.box(0, 0.016, 0, 0.204, 0.032, 0.196, colour)
    k.box(0.068, 0.237, 0, 0.024, 0.469, 0.024, brass, 0, 0, -0.295)
    k.at(0.136, 0.296, 0, 0, () => bell(k, 0.176, colour))
  }
}

// Bent strips of timber around an opal core. The floor version flares
// into a pear shape below the same narrow collar as the pendant.
function ribbed(k: Kit, colour: string, floor: boolean) {
  const profile = floor
    ? [
        [0.128, 0],
        [0.292, 0.179],
        [0.31, 0.376],
        [0.147, 0.793],
        [0.109, 1.078],
      ]
    : [
        [0.214, 0],
        [0.343, 0.124],
        [0.343, 0.356],
        [0.214, 0.48],
      ]
  const height = profile[profile.length - 1][1]
  drum(k, 0, height, floor ? 0.12 : 0.201, floor ? 0.829 : 1, glow, true)
  for (let i = 0; i < 20; i++) {
    const edge = (j: number, side: number): Point => {
      const a = ((i + side * 0.164) * Math.PI) / 10
      const [r, h] = profile[j]
      return [r * Math.cos(a), h, r * Math.sin(a)]
    }
    for (let j = 1; j < profile.length; j++) {
      const p = edge(j - 1, -1),
        q = edge(j, 1)
      k.tri(p, edge(j, -1), q, colour)
      k.tri(p, q, edge(j - 1, 1), colour)
    }
  }
  for (const [r, h] of [profile[0], profile[profile.length - 1]]) {
    const ring: [number, number][] = []
    for (let i = 0; i < 8; i++) ring.push([r * Math.cos((i * Math.PI) / 4), r * Math.sin((i * Math.PI) / 4)])
    k.convexGround(ring, h, h || floor ? colour : '!#ffd79a')
  }
}

function pendant(k: Kit, drop: number, colour: string, form: 'cage' | 'bell' | 'drum') {
  const stem = drop - (form === 'cage' ? 0.48 : form === 'drum' ? 0.323 : 0.264)
  panel(k, 0, -stem / 2, 0, 0.014, stem, ink)
  k.at(0, 0, 0, Math.PI / 2, () => panel(k, 0, -stem / 2, 0, 0.014, stem, ink))
  k.at(0, -drop, 0, 0, () => {
    if (form === 'cage') ribbed(k, colour, false)
    else if (form === 'drum') drum(k, 0, 0.323, 0.286, 0.89, colour)
    else bell(k, 0.275, colour)
  })
  ticket(k, 0, 0.114 - stem, 0.01)
}

// Cartons with the profile of the lamp printed on the front.
function lampBox(k: Kit, x: number, z: number, depth: number, tint: string) {
  k.box(x, 0.427, z - depth / 2 - 0.003, 0.412, 0.59, depth, chalk)
  panel(k, x, 0.349, z, 0.031, 0.159, ink)
  panel(k, x, 0.263, z, 0.164, 0.023, ink)
  k.tri([x - 0.136, 0.417, z], [x + 0.136, 0.417, z], [x + 0.084, 0.563, z], tint)
  k.tri([x - 0.136, 0.417, z], [x + 0.084, 0.563, z], [x - 0.084, 0.563, z], tint)
}

function lighting(k: Kit, wall: boolean, kind: number) {
  const w = wall ? 5.45 : 3.04,
    d = wall ? 0.716 : 2.208
  const rail = wall ? 2.869 : 3.327
  const colours = ['#1f6661', '#dac84f', '#b65842', '#244045']
  k.box(0, 0.066, 0, wall ? w : 4.59, 0.132, wall ? d : 2.377, ink)
  k.box(0, 0.501, 0, w - 0.094, 0.738, d - 0.137, '#2c3636')
  k.box(0, 0.896, 0, w, 0.052, d, slate)
  for (const s of sides) k.box(s * (w / 2 - 0.036), (0.922 + rail) / 2, 0, 0.056, rail - 0.922, 0.071, ink)
  k.box(0, rail + 0.029, 0, w, 0.058, 0.111, ink)
  const lights = wall ? 5 : 4
  for (let i = 0; i < lights; i++) {
    const cage = wall ? i % 2 === 1 : i === 0 || i === 3
    const colour = cage
      ? [oak, slate, '#e8dbbf', '#546365'][(i + kind) % 4]
      : (i + kind) % 2
        ? brass
        : '#21524f'
    const x = (i - (lights - 1) / 2) * (wall ? 0.986 : 0.713)
    const tier = (i * 3 + kind) % 4
    if (!wall && cage) {
      // Across each end, stagger the fittings in plan as well as height.
      // The slatted shades face opposite aisles on alternate islands.
      const side = Math.sign(x)
      const hand = kind % 2 ? side : -side
      k.at(x, rail - 0.044, 0, 0.456, () => {
        k.box(0, 0.022, 0, 0.075, 0.044, 1.951, ink)
        k.at(0, 0, hand * 0.901, (side * Math.PI) / 2, () => pendant(k, 0.917 + tier * 0.082, colour, 'cage'))
        k.at(0, 0, -hand * 0.901, (side * Math.PI) / 2, () =>
          pendant(k, hand > 0 ? 0.59 : 1.409, hand > 0 ? brass : '#21524f', 'bell')
        )
        pendant(k, hand > 0 ? 1.354 : 0.617, '!#ffdfa8', 'drum')
      })
    } else {
      const drop = (wall ? 0.716 : 0.944) + tier * 0.122
      k.at(x, rail, 0, 0, () => pendant(k, drop, colour, cage ? 'cage' : 'bell'))
    }
  }
  if (!wall) {
    // The low end plinths carry the two standing lamps, within the same
    // footprint as the side panels of the other electrical displays.
    const hand = kind % 2 ? 1 : -1
    for (const s of sides)
      k.at(0, 0, 0, (s * Math.PI) / 2, () => lampBox(k, hand * 0.743, 1.94, 0.432, colours[kind % 4]))
    k.at(hand * 1.907, 0.132, 0.286, 0, () => ribbed(k, kind % 2 ? oak : '#c9b699', true))
    k.at(-hand * 1.907, 0.132, -0.286, 0, () => {
      k.box(0, 0.029, 0, 0.41, 0.058, 0.391, brass)
      k.box(0, 0.69, 0, 0.033, 1.38, 0.033, brass)
      drum(k, 1.272, 0.402, 0.296, 0.84, '!#ffdfa8')
    })
  }
  faces(k, wall, (side) => {
    const count = wall ? 6 : 3
    for (let i = 0; i < count; i++) {
      const x = w * ((i + 0.5) / count - 0.5)
      const tint = colours[(i + kind + 1 + side) % colours.length]
      const style = (i + kind + 1 + side) % 3
      k.at(x, 0.922, wall ? 0 : 0.77, 0, () => lamp(k, tint, style))
      ticket(k, x, 0.87, d / 2 + 0.003)
      lampBox(k, x, d / 2 - 0.007, 0.09, tint)
    }
  })
}

function washer(k: Kit, tint: string) {
  k.box(0, 0.424, 0, 0.603, 0.848, 0.558, tint)
  k.cyl(0, 0.384, 0.299, 0.237, 0.237, 0.048, silver, 12, Math.PI / 2)
  disc(k, 0, 0.384, 0.325, 0.199, '#273540', 12)
  k.tri([-0.179, 0.445, 0.327], [-0.069, 0.554, 0.327], [0.106, 0.5, 0.327], '#8c9aa3')
  panel(k, 0, 0.757, 0.281, 0.587, 0.127, slate)
  panel(k, 0.152, 0.752, 0.284, 0.123, 0.026, '!#75d2ee')
  disc(k, -0.09, 0.757, 0.284, 0.047, silver)
  panel(k, -0.09, 0.782, 0.286, 0.008, 0.021, ink)
}

function oven(k: Kit) {
  k.box(0, 0.424, 0, 0.605, 0.848, 0.558, ink)
  panel(k, 0, 0.409, 0.281, 0.518, 0.394, '#38404b')
  panel(k, 0, 0.728, 0.281, 0.598, 0.142, silver)
  panel(k, 0, 0.73, 0.284, 0.131, 0.054, ink)
  panel(k, 0, 0.73, 0.287, 0.068, 0.014, '!#ffb050')
  k.box(0, 0.596, 0.301, 0.528, 0.036, 0.055, silver)
  for (const x of [-0.192, 0.192]) panel(k, x, 0.733, 0.284, 0.058, 0.043, slate)
}

function appliances(k: Kit, wall: boolean) {
  const w = wall ? 5.46 : 4.6,
    d = wall ? 0.72 : 2.39
  k.box(0, 0.062, 0, w, 0.124, d, slate)
  k.box(0, 0.531, 0, w - 0.044, 0.814, wall ? 0.062 : d - 1.24, oak)
  k.box(0, 0.987, 0, w, 0.056, d, silver)
  if (wall) {
    // Backlit coffee capsule display above the four machines.
    k.box(0, 1.428, -0.276, w - 0.35, 0.826, 0.083, ink)
    panel(k, 0, 1.752, -0.23, w - 0.48, 0.061, glow)
    for (let i = -2; i <= 2; i++)
      for (const side of sides)
        disc(
          k,
          i * 0.34 + side * 1.28,
          1.531,
          -0.229,
          0.105,
          ['#9e635b', brass, '#778995', '#ac734c', '#c0a8bc'][i + 2]
        )
  }
  faces(k, wall, () => {
    const count = wall ? 8 : 7
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 0.645
      k.at(x, 0.124, d / 2 - 0.338, 0, () => {
        if (i < 3) washer(k, i === 1 ? slate : chalk)
        else oven(k)
      })
      ticket(k, x, 0.075, d / 2 + 0.003)
    }
    // Coffee machines with projecting brew heads and steel drip trays.
    for (const x of [-1.59, -0.53, 0.53, 1.59]) {
      k.at(x, 1.015, wall ? 0 : 0.788, 0, () => {
        k.box(0, 0.192, -0.086, 0.246, 0.384, 0.21, x > 0 ? ink : silver)
        k.box(0, 0.032, 0.087, 0.229, 0.064, 0.161, slate)
        k.box(0, 0.302, 0.089, 0.159, 0.119, 0.153, ink)
        panel(k, 0, 0.308, 0.168, 0.079, 0.025, glow)
        k.box(0, 0.237, 0.135, 0.038, 0.064, 0.046, silver)
      })
    }
  })
}

const sections = [television, technology, lighting, appliances]

export function electrical(k: Kit, kind: number) {
  sections[kind % sections.length](k, false, Math.floor(kind / sections.length))
}

export function electricalWall(k: Kit, kind: number) {
  sections[kind % sections.length](k, true, Math.floor(kind / sections.length))
}
