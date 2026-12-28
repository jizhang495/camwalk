import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { foliage, leafCard, leafyShrub } from '../plants'
import { block, plate, reveal, ribbon, type Pt } from '../regional/bodleyMasonry'
import { bath, border, gable, honey, lights, red, shadow, worn } from './lathamLawn'
import { climber, downpipe, lead, panel, roundel } from './trinityHall'

// The light plinth and west wing surrounds differ from the buff ashlar
// on the stair. Deep projecting cornices are visibly greyer at the edges.
const pale = limestone('#bab19a', 0.16)
const damp = limestone('#776b5a', 0.48)
const exposed = limestone('#948d78', 0.39)

// West end of Latham Lawn, N Chadwick, 9 April 2016.
// https://www.geograph.org.uk/photo/5145224
// The short return at p7–6 meets the westernmost oriel of w165737340.
// Carry the high parapet behind the low gable, keeping a narrow overlap
// along the party wall. The original map ring still controls movement.
export function westRoof(p: Vec2[]) {
  const along = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  return [...p.slice(0, 7), along(p[6], p[7], 0.18), along(p[10], p[9], 1.51), ...p.slice(9)]
}

function facing(k: Kit, a: Vec2, b: Vec2, detail: (width: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => detail(Math.hypot(dx, dz)))
}

// The entrance is almost edge-on. Its projecting jambs, stepped bases and
// dark recessed door are clearer than the outline of the carved stone.
function porch(k: Kit, w: number) {
  const opening: Pt[] = [
    [-0.619, 0.17],
    [0.619, 0.17],
    ...Array.from(
      { length: 13 },
      (_, i): Pt => [0.619 * Math.cos((i * Math.PI) / 12), 2.096 + 0.417 * Math.sin((i * Math.PI) / 12)]
    ),
  ]
  plate(
    k,
    [
      [-w / 2, -0.19],
      [w / 2, -0.19],
      [w / 2, 3.314],
      [-w / 2, 3.314],
    ],
    [opening],
    0,
    worn
  )
  reveal(k, opening, opening, 0, 0.184, shadow)
  plate(k, opening, [], -0.185, '#35281e')
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.136
    const top = 2.096 + 0.417 * Math.sqrt(1 - ((Math.abs(x) + 0.064) / 0.619) ** 2)
    block(k, x, 0.179, top, 0.128, -0.185, -0.163, i % 2 ? '#533523' : '#4a3022')
  }
  k.cyl(0.364, 1.128, -0.135, 0.051, 0.045, 0.065, 'metal:#988061', 8, Math.PI / 2)
  ribbon(k, opening.slice(2), 0.123, -0.034, 0.117, honey)
  k.box(0, 0.037, 0.119, 1.688, 0.175, 0.774, exposed)
  k.box(0, 0.151, 0.018, 1.47, 0.146, 0.511, pale)
  for (const s of [-1, 1]) {
    const x = s * 1.022
    block(k, s * 0.679, 0.126, 2.096, 0.119, -0.026, 0.101, honey)
    block(k, x, -0.148, 0.206, 0.482, -0.01, 0.353, damp, true)
    block(k, x, 0.206, 0.521, 0.448, -0.01, 0.332, pale, true)
    block(k, x, 0.521, 0.702, 0.411, -0.01, 0.305, exposed, true)
    block(k, s * (w / 2 - 0.197), 0.51, 0.673, 0.405, -0.024, 0.101, pale, true)
    k.cyl(x, 1.412, 0.141, 0.137, 0.169, 1.487, bath, 10)
    for (const y of [0.697, 0.811, 2.082, 2.191]) k.box(x, y, 0.143, 0.414, 0.097, 0.437, y < 1 ? worn : honey)
    k.box(x, 2.564, 0.111, 0.318, 0.689, 0.327, bath)
    for (let i = -1; i <= 1; i++) block(k, x + i * 0.085, 2.283, 2.782, 0.039, 0.248, 0.308, worn)
    k.box(x, 2.858, 0.11, 0.469, 0.136, 0.404, honey)
    for (let i = 0; i < 7; i++) panel(k, s * (w / 2 - 0.197), 0.347 + i * 0.38, 0.008, 0.379, 0.016, shadow)
    k.box(s * 0.961, 3.495, 0.125, 1.358, 0.153, 0.331, exposed, 0, 0, -s * 0.352)
    k.box(s * 0.961, 3.589, 0.127, 1.407, 0.064, 0.349, lead, 0, 0, -s * 0.352)
  }
  for (const y of [2.949, 3.129, 3.282])
    k.box(0, y, 0.104, w + 0.049, 0.16, y === 3.129 ? 0.318 : 0.408, y === 3.129 ? worn : exposed)
  k.box(0, 3.364, 0.107, w + 0.092, 0.047, 0.447, lead)
  // A restrained relief. Neither the arms nor the lettering are legible.
  const shield: Pt[] = [
    [-0.294, 3.965],
    [-0.237, 3.538],
    [0, 3.413],
    [0.237, 3.538],
    [0.294, 3.965],
  ]
  plate(k, shield, [], 0.301, exposed)
  reveal(k, shield, shield, 0.033, -0.268, shadow)
  roundel(k, 0, 3.748, 0.305, 0.129, damp)
  k.cyl(0, 4.137, 0.174, 0.052, 0.121, 0.229, exposed, 8)
  for (const s of [-1, 1]) {
    ribbon(
      k,
      [
        [s * 0.207, 3.494],
        [s * 0.455, 3.64],
        [s * 0.372, 3.893],
        [0, 4.149],
      ],
      0.13,
      0.059,
      0.232,
      worn
    )
    for (const y of [3.702, 3.878]) {
      k.cyl(s * 0.396, y, 0.218, 0.096, 0.118, 0.157, exposed, 8, Math.PI / 2)
      roundel(k, s * 0.396, y, 0.301, 0.051, damp)
    }
  }
}

function stair(k: Kit, p: Vec2[]) {
  facing(k, p[9], p[7], (w) => {
    porch(k, w)
    k.box(0, 5.112, -0.076, w, 3.819, 0.153, red)
    k.box(0, 4.734, 0.031, w + 0.021, 0.114, 0.161, bath)
    lights(k, 0, 5.298, 6.437, 1.982, 3, false, false)
    gable(k, 0, w + 0.018, 7.016, 8.992, 1.467)
    block(k, 0, 7.202, 7.782, 0.843, 0.031, 0.126, bath, true)
    panel(k, 0, 7.492, 0.133, 0.698, 0.415, worn)
  })
  facing(k, p[7], p[6], (w) => {
    k.box(0, 3.394, -0.092, w + 0.023, 7.244, 0.184, red)
    for (let i = 0; i < 8; i++) {
      const length = i % 2 ? 0.619 : 1.051
      block(k, (length - w) / 2, i * 0.357, i * 0.357 + 0.339, length, -0.012, 0.041, i % 2 ? bath : worn)
    }
    k.box(0, 0.595, 0.033, w + 0.076, 0.169, 0.171, pale)
    k.box(0, 3.364, 0.037, w + 0.087, 0.047, 0.233, lead)
    for (const y of [2.924, 3.254, 4.734]) k.box(0, y, 0.017, w + 0.082, 0.136, y < 4 ? 0.209 : 0.138, bath)
    lights(k, 0.026, 3.677, 4.487, 0.607, 1, false, false)
    k.box(0, 6.998, 0.046, w + 0.086, 0.121, 0.171, lead)
  })
}

// The Gatehouse parapet turns through the corner above the stair. The
// upper paired lights are shorter, with a blank panel over the end bay.
function range(k: Kit, w: number, h: number, count: number) {
  panel(k, 0, (h - 0.211) / 2, 0.009, w, h + 0.211, red)
  for (const y of [9.887, 10.739, 11.965, h - 0.044]) {
    k.box(0, y, 0.055, w + 0.012, 0.118, 0.137, y > 11 ? lead : exposed)
    if (y < 12) k.box(0, y + 0.048, 0.079, w + 0.015, 0.034, 0.166, lead)
  }
  for (let j = 0; j < count; j++) {
    const x = w * ((j + 0.5) / count - 0.5)
    for (const y of [1.068, 3.424, 5.842, 8.249, 10.901]) {
      if (count === 1 && y > 8 && y < 10) continue
      const height = y > 10 ? 0.925 : 1.322
      lights(k, x, y, y + height, 1.203, 2, false, false)
      // Pale outward faces on the reveal, keeping the darker inner light.
      for (const s of [-1, 1]) panel(k, x + s * 0.6015, y + height / 2, 0.172, 0.125, height, pale)
      panel(k, x, y + height + 0.068, 0.179, 1.431, 0.132, exposed)
      panel(k, x, y - 0.067, 0.211, 1.457, 0.137, pale)
    }
  }
}

// Dense foliage trained across the head of the lowest pair of lights.
// The small pot is below the sill, clear of both the door and its steps.
function trainedIvy(k: Kit, x: number, width: number) {
  const leaf = foliage('#38573c')
  const n = Math.ceil(width * 26)
  k.box(x, 2.728, 0.233, width, 0.034, 0.042, '#5a4c34')
  for (let i = 0; i < n; i++) {
    const a = i * 2.399,
      u = x + width * ((i + 0.5) / n - 0.5)
    const height = 0.436 + Math.sin(a) * 0.245
    leafCard(
      k,
      (s, v) => [
        u + 0.173 * s + 0.139 * v * Math.cos(a),
        3.145 - height * (1 - v) + 0.076 * Math.cos(a * 2),
        0.26 + 0.061 * v + 0.045 * Math.sin(a),
      ],
      leaf.tints[i % 4],
      [0.72, 1.085]
    )
  }
}

export function lathamWestStair(k: Kit, p: Vec2[], h: number) {
  const shell = westRoof(p)
  facing(k, p[12], p[10], (w) => {
    range(k, w, h, 2)
    trainedIvy(k, w / 2 - 0.614, 1.228)
    k.at(0, 0, 0.123, 0, () => climber(k, w / 2 - 0.713, 1.133, 3.152, '#39573b'))
  })
  facing(k, p[10], p[9], (w) => {
    range(k, w, h, 1)
    downpipe(k, -w / 2 + 0.045, 10.663)
    for (const y of [3.111, 5.83, 7.949]) k.box(-w / 2 + 0.045, y, 0.186, 0.211, 0.088, 0.135, lead)
    border(k, -0.267, 0.003, w - 0.631)
    trainedIvy(k, -0.092, w - 0.16)
    k.at(0, 0, 0.132, 0, () => climber(k, -0.887, 0.895, 3.116, '#375333'))
    k.cyl(0.412, 0.218, 0.402, 0.243, 0.177, 0.438, '#874e38', 10)
    k.cyl(0.412, 0.404, 0.402, 0.263, 0.263, 0.089, '#a36b4e', 10)
    leafyShrub(k, [0.412, 0.418, 0.402], 0.572, 0.392, foliage('#57683d'), { seed: 17, cards: 19 })
  })
  facing(k, p[9], shell[8], (w) => range(k, w, h, 0))
  facing(k, shell[8], shell[7], (w) => range(k, w, h, 0))
  stair(k, p)
}
