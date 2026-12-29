import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { buttress, gable, masonry, slope, strip } from '../regional/barnabasChurch'
import { archLine, archRing, archTop, foil, plate, reveal, type Arch } from '../regional/bodleyMasonry'
import { sheet } from '../regional/placeParts'
import { panel, stroke } from './botolphMasonry'

// Tim Heaton, Hills Road, 22 October 2023, Geograph 7650524.
// Local zero is the original path centre at the west door. The porch
// shelters the last 1.8 m of that path. Its screen has a real opening.
export const brick = 'brick:#bd7962:#bca290:0.91'
const stone = 'portland:#eee6d5'
const weathered = 'portland:#c8bdab'
const shade = 'portland:#958b7c'
export const slate = 'slate:#686059'
const iron = 'metal:#312e2c'
const glass = 'glass:#39485b'

const circle = (x: number, y: number, r: number, count: number) =>
  Array.from({ length: count + 1 }, (_, j): Vec2 => {
    const a = ((j % count) * 2 * Math.PI) / count
    return [x + r * Math.cos(a), y + r * Math.sin(a)]
  })

// The three curved bars return on themselves to enclose three smaller
// lights in each wheel. The two windows have opposite handedness.
function wheel(k: Kit, x: number, y: number) {
  const radius = 0.715
  strip(k, circle(x, y, radius, 20), 0.047, -0.351, 0.144, stone)
  for (let j = 0; j < 3; j++) {
    const a = (j * 2 * Math.PI) / 3,
      c = radius * Math.cos(a),
      s = radius * Math.sin(a)
    const p = (u: number, v: number): Vec2 => [x + Math.sign(x) * (u * c - v * s), y + v * c + u * s]
    const turn = p(-0.041, 0.279)
    strip(
      k,
      [
        p(0, 0),
        p(-0.063, 0.154),
        turn,
        p(0.057, 0.375),
        p(0.27, 0.416),
        p(0.528, 0.431),
        p(0.717, 0.458),
        p(0.859, 0.513),
      ],
      0.036,
      -0.336,
      0.108,
      stone
    )
    strip(
      k,
      [
        turn,
        p(-0.15, 0.478),
        p(-0.095, 0.708),
        p(0.064, 0.813),
        p(0.27, 0.798),
        p(0.436, 0.699),
        p(0.5, 0.563),
        p(0.47, 0.427),
      ],
      0.027,
      -0.33,
      0.093,
      weathered
    )
  }
  k.cyl(x, y, -0.246, 0.061, 0.068, 0.105, weathered, 7, Math.PI / 2)
}

const west: Arch = { x: 0, w: 3.75, sill: 4.55, spring: 7.89, apex: 10.63 }

function westLight(k: Kit) {
  // Recess the glass behind both orders. The spandrels between the
  // wheels and the lancets also show glass in Heaton's photograph.
  const edge = archRing(west)
  reveal(k, archRing(west, 0.32, 0.18), archRing(west, 0.15, 0.065), 0, 0.142, stone)
  reveal(k, archRing(west, 0.15, 0.065), edge, -0.142, 0.132, weathered)
  reveal(k, edge, edge, -0.274, 0.162, shade)
  plate(k, edge, [], -0.436, glass)
  for (const [grow, back, wide] of [
    [0.381, -0.021, 0.064],
    [0.154, -0.17, 0.047],
    [0.031, -0.29, 0.039],
  ]) {
    const r = west.w / 2 + grow
    const stop = grow > 0.3 ? 7.76 : west.sill
    strip(
      k,
      [[r, stop], ...archLine(west, grow), [-r, stop]],
      wide,
      back,
      0.114,
      grow > 0.3 ? weathered : stone
    )
  }
  // Four shafts separate five lights. The raised fillet follows the
  // shafts to their springing, where the five pointed arches meet.
  const w = west.w / 5,
    spring = 7.807
  for (let i = -2; i <= 2; i++) {
    const x = i * w
    const head = archLine({ x, w, sill: west.sill, spring, apex: 8.322 }, 0, 4)
    strip(k, head, 0.05, -0.363, i % 2 ? 0.178 : 0.169, stone)
    if (i < 2) {
      const shaft = x + w / 2
      k.box(shaft, (west.sill + spring) / 2, -0.311, 0.121, spring - west.sill, 0.233, weathered)
      k.box(shaft, (west.sill + spring) / 2, -0.187, 0.061, spring - west.sill, 0.082, stone)
      k.box(shaft, spring, -0.224, 0.157, 0.076, 0.216, stone)
    }
    for (let j = 0; j < 11; j++) panel(k, x, 4.77 + j * 0.283, -0.418, 0.638, 0.014, '#9d9687')
    for (const s of [-1, 1]) {
      panel(k, x + 0.108 * s, 6.21, -0.423, 0.014, 3.32, '#afa795')
      strip(
        k,
        [
          [x + s * 0.34, 7.98],
          [x + s * 0.185, 7.91],
          [x + s * 0.128, 7.799],
        ],
        0.028,
        -0.357,
        0.129,
        weathered
      )
      if (Math.abs(i) === 1) {
        stroke(k, x, 5.68, x + 0.202 * s, 6.2, -0.402, 0.023, '#c0b7a2')
        stroke(k, x, 6.72, x + 0.202 * s, 6.2, -0.402, 0.023, '#c0b7a2')
      }
    }
  }
  for (const s of [-1, 1]) {
    wheel(k, 0.768 * s, 9.055)
    k.box(s * 2.25, 7.687, 0.062, 0.21, 0.159, 0.162, weathered)
    k.box(s * 2.092, 4.382, 0.096, 0.436, 0.233, 0.322, weathered)
  }
  k.box(0, 8.922, -0.289, 0.091, 1.226, 0.185, weathered)
  const crown = foil(0, 9.913, 0.42, 4, 0, 4)
  strip(k, [...crown, crown[0]], 0.048, -0.374, 0.147, weathered)
  k.box(0, 4.314, 0.05, 4.57, 0.124, 0.297, weathered)
}

const portal: Arch = { x: 0, w: 2, sill: 0.1, spring: 2.17, apex: 3.45 }
// Open along the bottom. The paving and threshold are in hillsChurch.
function passage(k: Kit, outside: Vec2[], inside: Vec2[], front: number, back: number, finish: string) {
  for (let i = 1; i < outside.length; i++) {
    const j = (i + 1) % outside.length
    sheet(
      k,
      [
        [...outside[i], front],
        [...outside[j], front],
        [...inside[j], back],
        [...inside[i], back],
      ],
      finish
    )
  }
}

function leaves(k: Kit) {
  const hole = archRing(portal)
  passage(k, hole, hole, 0, -0.102, weathered)
  plate(k, hole, [], -0.102, 'weatheredOak:#875833')
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.15,
      top = archTop(portal, x)
    panel(k, x, (0.1 + top) / 2, -0.092, i ? 0.013 : 0.031, top - 0.1, '#30261d')
  }
  for (const s of [-1, 1]) {
    for (const y of [0.5, 2.22]) {
      k.box(s * 0.636, y, -0.076, 0.694, 0.061, 0.048, iron)
      k.box(s * 0.338, y, -0.065, 0.083, 0.151, 0.05, iron, 0, 0, 0.71)
      k.cyl(s * 0.938, y, -0.064, 0.032, 0.032, 0.19, iron, 7)
    }
    k.box(s * 0.128, 1.239, -0.075, 0.104, 0.137, 0.056, iron, 0, 0, 0.75)
    k.cyl(s * 0.13, 1.239, -0.034, 0.025, 0.025, 0.057, 'metal:#ad8a53', 8, Math.PI / 2)
    strip(k, circle(s * 0.13, 1.158, 0.081, 9), 0.017, -0.041, 0.044, iron)
  }
}

// The two small pierced circles in the apex are separate from the
// curvilinear tracery. The cross has an open ring behind the arms.
function gableHead(k: Kit) {
  const frame: Vec2[] = [
    [-1.382, 11.77],
    [1.382, 11.77],
    [0, 13.24],
  ]
  const holes = [-1, 1].map((s) => foil(s * 0.529, 12.145, 0.26, 3, Math.PI / 2))
  plate(k, frame, holes, 0.069, weathered)
  for (const hole of holes) reveal(k, hole, hole, 0.069, 0.14, shade)
  plate(k, frame, [], -0.071, '#302f2e')
  strip(k, [...frame, frame[0]], 0.056, 0.004, 0.138, stone)
  k.box(0, 12.432, 0.121, 0.123, 1.284, 0.15, stone)
  k.box(0, 14.314, -0.056, 0.143, 1.326, 0.196, stone)
  k.box(0, 14.537, -0.056, 0.89, 0.129, 0.196, stone)
  strip(k, circle(0, 14.537, 0.31, 16), 0.047, -0.109, 0.094, weathered)
}

// The capped piers of the nave rise straight from the porch roof.
// The shorter ones step out to a weathered brick plinth at the path.
function pier(k: Kit, x: number, w: number, d: number, base: number, h: number) {
  const short = h < 4
  const stem = short ? 0.707 : base
  const wide = short ? w - 0.074 : w
  const out = short ? d - 0.064 : d
  if (short) {
    k.box(x, (base + stem) / 2, d / 2, w, stem - base, d, 'brick:#9a6757:#a89789:0.83')
    k.box(x, stem, d / 2, w + 0.004, 0.107, d + 0.012, weathered)
  }
  k.box(x, (stem + h) / 2, out / 2, wide, h - stem, out, brick)
  k.box(x, h - 0.076, out / 2, wide + 0.039, 0.084, out + 0.052, shade)
  k.box(x, h, out / 2, wide + 0.056, 0.116, out + 0.08, weathered)
  const a = x - wide / 2,
    b = x + wide / 2,
    y = h + 0.05
  const high = y + (short ? 0.314 : 0.148)
  slope(
    k,
    [
      [a, y, out],
      [b, y, out],
      [b, high, 0],
      [a, high, 0],
    ],
    weathered
  )
  sheet(
    k,
    [
      [b, y, out],
      [b, y, 0],
      [b, high, 0],
    ],
    shade
  )
  sheet(
    k,
    [
      [a, y, 0],
      [a, y, out],
      [a, high, 0],
    ],
    shade
  )
}

export function westGable(k: Kit, base: number) {
  const end: Vec2[] = [
    [-4.31, 8.85],
    [0, 13.75],
    [4.31, 8.85],
  ]
  masonry(
    k,
    [[-4.31, base], [4.31, base], ...end.slice().reverse()],
    [
      archRing(portal),
      archRing(west, 0.32, 0.18),
      [
        [-1.382, 11.77],
        [1.382, 11.77],
        [0, 13.24],
      ],
    ],
    brick
  )
  gable(k, end, { finish: weathered, thick: 0.189 })
  westLight(k)
  // The apex of the porch rises into the splayed window sill. Carry
  // the flashing across the reveal to the actual glass plane.
  for (const s of [-1, 1]) {
    const at = (y: number) => (s * 1.59 * (4.939 - y)) / (4.939 - 3.267)
    slope(
      k,
      [
        [at(4.37), 4.37, 0],
        [at(4.485), 4.485, -0.142],
        [at(4.55), 4.55, -0.274],
        [at(4.55), 4.55, -0.436],
        [0, 4.939, -0.436],
        [0, 4.939, 0],
      ],
      'metal:#514d46'
    )
  }
  leaves(k)
  gableHead(k)
  for (const s of [-1, 1]) {
    pier(k, s * 3.849, 0.856, 0.597, 3.31, 6.459)
    for (const i of [0, 1, 2])
      k.box(
        s * (4.31 - (i % 2 ? 0.243 : 0.141)),
        8.61 - i * 0.31,
        0.031,
        i % 2 ? 0.486 : 0.282,
        0.302,
        0.115,
        i % 2 ? stone : weathered
      )
  }
}

export function aisleEnd(k: Kit, l: number, r: number, x: number, base: number, north: boolean) {
  const e: Vec2[] = [
    [l, north ? 4.34 : 6.617],
    [r, north ? 6.617 : 4.34],
  ]
  const a: Arch = { x, w: 1.382, sill: 1.409, spring: 2.652, apex: 3.534 }
  const edge = archRing(a, 0.15, 0.142)
  masonry(k, [[l, base], [r, base], e[1], e[0]], [edge], brick)
  reveal(k, edge, archRing(a), 0, 0.292, weathered)
  plate(k, archRing(a), [], -0.292, glass)
  strip(k, archLine(a, 0.211), 0.062, -0.012, 0.156, stone)
  const spring = 2.452
  for (const s of [-1, 1]) {
    const head = archLine({ ...a, x: x + (s * a.w) / 4, w: a.w / 2, spring, apex: 2.884 }, 0, 4)
    strip(k, head, 0.045, -0.269, s < 0 ? 0.144 : 0.136, stone)
    k.box(x + s * 0.7, (a.sill + spring) / 2, -0.189, 0.094, spring - a.sill, 0.181, weathered)
    k.box(x + s * 0.891, 2.591, 0.094, 0.172, 0.138, 0.213, shade)
  }
  k.box(x, (a.sill + spring) / 2, -0.179, 0.117, spring - a.sill, 0.197, stone)
  strip(k, circle(x, 3.041, 0.301, 14), 0.043, -0.238, 0.149, weathered)
  gable(k, e, { finish: weathered, thick: 0.136, kneelers: false })
  const u = north ? l + 0.256 : r - 0.256
  buttress(k, u, 0.49, 0.464, 1.263, 2.889, brick)
  k.box(u, 4.228, 0.051, 0.666, 0.313, 0.182, stone)
  k.box(x, 1.221, 0.032, 1.91, 0.124, 0.243, weathered)
}

// Estimate the silhouette of the small hooded figure on the porch
// corbel. Detail in the face and hands cannot be resolved.
function finial(k: Kit) {
  k.box(0, 4.682, 0.125, 0.442, 0.172, 0.394, shade)
  k.cyl(0, 4.853, 0.159, 0.271, 0.169, 0.227, weathered, 8)
  k.cyl(0, 5.245, 0.132, 0.153, 0.203, 0.608, stone, 8)
  for (const s of [-1, 1]) k.rod(s * 0.14, 5.412, 0.208, s * 0.041, 5.263, 0.318, 0.048, weathered, 6)
  k.ball(0, 5.627, 0.137, 0.126, 0.154, 0.128, stone)
}

export function porch(k: Kit, base: number) {
  const end: Vec2[] = [
    [-1.59, 3.267],
    [0, 4.939],
    [1.59, 3.267],
  ]
  // The porch pairs have two independent arched heads directly
  // below the coping, unlike the circular lights in the aisles.
  const windows = [-3.202, -2.488, 2.488, 3.202].map(
    (x): Arch => ({ x, w: 0.565, sill: 1.393, spring: 2.416, apex: 2.883 })
  )
  const over = archRing(portal, 0.273, 0)
  masonry(
    k,
    [[-4.19, base], [4.19, base], [4.19, 3.267], end[2], end[1], end[0], [-4.19, 3.267]],
    [over, ...windows.map((a) => archRing(a, 0.066, 0.11, 4))],
    brick
  )
  const bore = archRing(portal)
  const inner = archRing(portal, 0.133, 0)
  passage(k, over, inner, 0, -0.17, stone)
  passage(k, inner, bore, -0.17, -0.322, weathered)
  passage(k, bore, bore, -0.322, -1.8, shade)
  for (const [grow, d] of [
    [0.056, -0.325],
    [0.153, -0.179],
    [0.308, -0.019],
  ]) {
    const stop = grow > 0.3 ? portal.spring - 0.094 : 0.146
    strip(
      k,
      [[1 + grow, stop], ...archLine(portal, grow), [-1 - grow, stop]],
      0.053,
      d,
      0.139,
      grow > 0.3 ? shade : stone
    )
  }
  gable(k, end, { finish: stone, thick: 0.141, kneelers: false })
  for (const o of windows) {
    const hole = archRing(o, 0, 0, 4)
    reveal(k, archRing(o, 0.066, 0.11, 4), hole, 0, 0.269, weathered)
    plate(k, hole, [], -0.269, 'glass:#393735')
    strip(k, archLine(o, 0.038, 4), 0.046, -0.136, 0.208, stone)
  }
  for (const s of [-1, 1]) {
    const x = s * 4.19
    const mid = s * 2.845
    k.box(mid, 1.867, -0.019, 0.143, 1.146, 0.246, stone)
    k.box(mid, 2.403, 0.05, 0.21, 0.092, 0.199, weathered)
    k.box(mid, 1.238, 0.038, 1.624, 0.132, 0.234, stone)
    k.box(mid, 1.121, 0.021, 1.601, 0.071, 0.152, shade)
    k.box(s * 1.31, 2.058, 0.102, 0.185, 0.143, 0.241, weathered)
    k.box(s * 1.135, 0.436, 0.059, 0.266, 0.593, 0.188, weathered)
    k.box(s * 2.89, 3.281, -0.889, 2.606, 0.129, 1.855, weathered)
    k.box(x - s * 0.082, (base + 3.254) / 2, -0.902, 0.164, 3.254 - base, 1.792, brick)
    pier(k, s * 1.84, 0.418, 0.3, base, 2.815)
    pier(k, s * 3.945, 0.486, 0.3, base, 2.815)
    slope(
      k,
      [
        [s * 1.59, 3.267, 0],
        [s * 1.59, 3.267, -1.8],
        [0, 4.939, -1.8],
        [0, 4.939, 0],
      ],
      slate
    )
  }
  finial(k)
}
