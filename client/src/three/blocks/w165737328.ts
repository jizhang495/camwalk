import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { foliage, leafCard, leafyShrub } from '../plants'
import { stone, leaded, fired } from './garretWindows'
import { bath as trim, border, honey, lights, red as masonry, shadow, worn } from './lathamLawn'
import { downpipe, lead, lantern, shield, climber, panel, roundel } from './trinityHall'
import { cantedBay, tudor } from './trinityHallBays'

const bath = 'stone:#d7b379',
  red = 'brick:#c48c6b'

// N Chadwick, Trinity Hall, 9 April 2016. https://www.geograph.org.uk/photo/5145224
// Three carved fields below the broad lights and one on each splay.
// Only the rhythm and relief can be read reliably at this angle.
function spandrel(k: Kit, x: number, w: number) {
  const y = 3.953
  k.box(x, y, 0.042, w, 0.48, 0.146, worn)
  panel(k, x, y, 0.12, w - 0.072, 0.416, shadow)
  panel(k, x, y, 0.124, w - 0.117, 0.35, trim)
  for (const s of [-1, 1]) {
    const u = x + s * w * 0.248
    k.tri([u - 0.084, y, 0.136], [u, y - 0.109, 0.138], [u + 0.084, y, 0.136], worn)
    k.tri([u - 0.084, y, 0.136], [u + 0.084, y, 0.136], [u, y + 0.109, 0.138], worn)
  }
  const count = 16
  const point = (i: number): [number, number, number] => {
    const t = (i * Math.PI * 2) / count,
      r = i % 2 ? 0.806 : 1
    return [x + r * w * 0.242 * Math.cos(t), y + r * 0.153 * Math.sin(t), 0.133]
  }
  for (let i = 0; i < count; i++) k.tri(point(i), point(i + 1), [x, y, 0.172], i % 2 ? trim : honey)
  roundel(k, x, y, 0.174, 0.034, worn)
}

// Cusps just below the little stone heads. The fretwork continues round
// both splays between the upper and lower rows of lights.
function orielFace(k: Kit, w: number, front: boolean) {
  const n = front ? 3 : 1,
    clear = w - (front ? 0.256 : 0.319),
    pitch = clear / n
  lights(k, 0, 4.531, 6.228, clear, n)
  lights(k, 0, 7.287, 8.973, clear, n, false)
  for (let i = 0; i < n; i++) {
    const u = pitch * (i + 0.5 - n / 2)
    spandrel(k, u, pitch - 0.048)
    for (const y of [6.228, 8.973]) {
      for (const s of [-1, 1]) {
        const px = (v: number) => u + s * pitch * v
        const arc = (p: number, q: number, r: number, v: number, tint: string) => {
          const a: [number, number, number] = [px(p), y + q, 0.119]
          const b: [number, number, number] = [px(r), y + v, 0.119]
          k.tri([px(0.357), y - 0.039, 0.119], s < 0 ? a : b, s < 0 ? b : a, tint)
        }
        arc(0.217, -0.079, 0.17, 0.008, worn)
        arc(0.377, -0.16, 0.217, -0.079, trim)
      }
    }
  }
  for (const y of [3.594, 4.291, 6.474, 7.034, 9.233]) {
    k.box(0, y, 0.039, w + 0.064, 0.149, 0.227, y === 4.291 ? honey : worn)
    if (y !== 4.291) k.box(0, y + 0.101, 0.083, w + 0.105, 0.058, 0.224, lead)
  }
  const count = front ? 10 : 5
  panel(k, 0, 6.782, 0.016, w, 0.319, worn)
  for (let i = 0; i < count; i++) {
    const u = ((i + 0.5) / count - 0.5) * w,
      r = (w / count) * 0.49
    for (const s of [-1, 1]) {
      k.tri(
        [u + s * r, 6.782, 0.023],
        [u, 6.782 + s * 0.118, 0.028],
        [u - s * r, 6.782, 0.023],
        s < 0 ? trim : shadow
      )
    }
    panel(k, u, 6.782, 0.031, 0.047, 0.063, honey)
  }
}

function ivy(k: Kit) {
  const leaf = foliage('#ada239')
  // The yellow-green climber turns along the sill and climbs the
  // wide pier. Leave the four clearly exposed lights unobstructed.
  k.at(0, 0, 0.116, 0, () => {
    climber(k, -2.152, 0.548, 3.501, '#a9a348')
    climber(k, 0.428, 0.834, 3.523, '#b8a326')
    climber(k, 0.304, 0.601, 3.264, '#909135')
  })
  for (let i = 0; i < 62; i++) {
    const x = -2.138 + i * 0.054,
      y = 0.754 + 0.157 * Math.cos(i * 0.561) + 0.111 * Math.sin(i * 3.716)
    const span = 0.343 + 0.108 * Math.sin(i * 2.437)
    leafCard(
      k,
      (u, v) => [
        x + 0.13 * u + span * v * Math.sin(i * 1.267),
        y + span * v + 0.137 * u * Math.cos(i * 2.29),
        0.261 + 0.066 * v + 0.082 * Math.cos(i * 2.31),
      ],
      leaf.tints[i % 4],
      [0.62, 1.17]
    )
  }
  // Dark broad leaves below the bright creeper at the foot of the bay.
  leafyShrub(k, [-1.154, -0.178, 0.354], 0.812, 0.923, foliage('#335b46'), {
    size: 0.464,
    seed: 4.1,
    cards: 39,
  })
  // A taller, sparsely leafed fan beside the bay, still showing its stems.
  for (let i = 0; i < 9; i++) {
    const x = 2.054 + (i - 4) * 0.149,
      h = 3.3 - 0.019 * (i - 4) ** 2 + 0.297 * Math.sin(i * 4.43)
    const z = 0.312 + 0.081 * Math.sin(i * 2.39)
    k.tri([2.01, -0.17, z], [2.06, -0.17, z], [x, h, z + 0.058], '#665541')
    for (let j = 0; j < 7; j++) {
      const v = 0.132 + j * 0.143,
        angle = i * 2.79 + j * 2.4
      leafCard(
        k,
        (a, b) => [
          2.03 + (x - 2.03) * v + 0.103 * a + 0.279 * b * Math.cos(angle),
          h * v + 0.383 * b - 0.04 * a,
          z + 0.063 * b + 0.057 * Math.sin(angle),
        ],
        leaf.tints[(i + j) % 4],
        [0.66, 1.13]
      )
    }
  }
}

// Only the flat-parapet east bay. The survey turns the corner just beyond
// its planted right pier. Keep the corner, side door and flues independent.
function lawnBay(k: Kit, w: number, h: number) {
  panel(k, 0, (h + 0.516) / 2, 0.014, w, h - 0.516, masonry)
  downpipe(k, -w / 2 + 0.154, 13.273)
  const centre = -0.244
  k.box(centre, 2.278, 0.021, 3.831, 2.48, 0.095, trim)
  k.at(0, 0, 0.059, 0, () => {
    lights(k, -1.036, 1.319, 3.079, 2.184, 4)
    lights(k, 1.131, 1.319, 3.079, 0.668, 1)
    // Pale horizontal blinds cover three lower lights. Keep the
    // darker single opening across the wide pier and all the cames.
    for (let i = 0; i < 22; i++) {
      const y = 1.354 + i * 0.075
      panel(k, -0.765, y, 0.044, 1.631, 0.064, i < 14 ? 'glass:#98a6af' : 'glass:#84909a')
      panel(k, 1.131, y, 0.044, 0.598, 0.059, 'glass:#555e62')
    }
  })
  k.box(centre, 3.445, 0.062, 3.964, 0.158, 0.274, worn)
  k.box(centre, 3.532, 0.089, 4.044, 0.062, 0.305, lead)
  for (const s of [-1, 1]) {
    k.box(centre + s * 1.857, 2.123, 0.105, 0.121, 2.502, 0.187, worn)
    k.box(centre + s * 1.067, 3.366, 0.228, 0.188, 0.519, 0.218, trim, 0.697)
  }
  cantedBay(k, centre, 3.532, 9.271, 2.195, 0.681, 0.738, trim, (width, middle) => orielFace(k, width, middle))
  // The attic stays under the flat parapet seen from the wider lawn.
  lights(k, centre, 11.477, 12.761, 2.207, 3, false, false)
  k.box(0, 11.276, 0.066, w, 0.115, 0.171, stone)
  border(k, -w / 4, -0.17, w / 2)
  border(k, w / 4, -0.133, w / 2)
  ivy(k)
}

function sideDoor(k: Kit, w: number) {
  k.box(0, 1.445, 0.043, w, 2.909, 0.114, bath)
  k.cyl(0, 2.017, 0.084, 0.699, 0.699, 0.138, '#523323', 16, Math.PI / 2)
  k.box(0, 1.039, 0.111, 1.413, 2.073, 0.126, '#513024')
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.149
    const h = 2.012 + Math.sqrt(0.673 ** 2 - x ** 2)
    k.box(x, h / 2, 0.172, 0.141, h, 0.056, i % 2 ? '#583021' : '#623725')
  }
  k.cyl(0.514, 1.141, 0.201, 0.043, 0.043, 0.076, 'metal:#d09d55', 8, Math.PI / 2)
  k.box(0, 2.934, 0.103, w, 0.124, 0.164, bath)
  k.box(0, 3.29, 0.084, 0.688, 0.698, 0.22, bath)
  shield(k, 0, 3.294, 0.288, 0.234)
  k.box(0, 3.689, 0.144, 0.944, 0.147, 0.247, stone)
  lantern(k, 0, 2.674)
  k.box(0, 0.061, 0.102, w, 0.139, 0.27, stone)
}

export default {
  id: 'w165737328',
  name: 'Trinity Hall · Latham east oriel',
  view: [-174.776, -206.875, -169.034, -214.543, 5.521],
  wall: fired,
  roof: 'slate:#83756b',
  // This end has a high plain attic parapet, unlike the gables to the west.
  eaves: 13.353,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (z < -219) return true
    k.box(0, h - 0.037, 0.011, w + 0.016, 0.139, 0.193, stone)
    k.box(0, h + 0.071, 0.037, w + 0.041, 0.069, 0.246, lead)
    if (w < 1.82) {
      sideDoor(k, w)
      return true
    }
    k.box(0, 0.26, 0.033, w, 0.528, 0.116, red)
    k.box(0, 0.542, 0.077, w, 0.096, 0.157, bath)
    if (x < -167) {
      lawnBay(k, w, h)
    } else if (w < 3) {
      // The chamfers are in the survey. Keep the corner flush to each face.
      for (const y of [3.576, 7.181, 10.663, 11.257]) k.box(0, y, 0.067, w + 0.087, 0.11, 0.18, stone)
      for (const y of [3.692, 7.297, 10.779]) k.box(0, y, 0.084, w + 0.114, 0.062, 0.259, lead)
      tudor(k, 0, 2.098, 1.193, 1.793, 2)
      tudor(k, 0, 5.738, 1.212, 1.658, 2)
      leaded(k, 0, 9.219, 0.724, 1.349, 1, bath)
      leaded(k, 0, 12.107, 0.719, 1.298, 1, stone)
    } else {
      // The high brick flank beside Cherry Tree Court is largely blind.
      downpipe(k, -1.991, h)
      for (const y of [5.657, 9.126]) leaded(k, -0.747, y, 1.114, 1.486, 2, bath)
      leaded(k, 1.378, 12.036, 1.057, 1.412, 2, stone)
      k.box(0, 11.269, 0.046, w, 0.113, 0.187, stone)
    }
    return true
  },
  extra(k, _, h) {
    for (const [x, z, span] of [
      [-168.94, -218.118, 1.247],
      [-164.348, -217.983, 0.763],
    ]) {
      k.at(x, h, z, -0.637, () => {
        k.box(0, 0.893, 0, span, 1.923, 1.081, fired)
        k.box(0, 1.817, 0, span + 0.182, 0.163, 1.283, stone)
      })
    }
  },
} satisfies BuildingDetail
