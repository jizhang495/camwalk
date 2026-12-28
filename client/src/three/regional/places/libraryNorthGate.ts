import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { onGround } from '../brickWalls'
import { kerb, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { apron, eastBed, edge, end, gate, hedgeLine, jamb, openLeaf, threshold, westKerb, yaw } from './plans/libraryNorthGate'

// From the University Library drive, Smb1001, 16 October 2021.
// https://commons.wikimedia.org/wiki/File:Gates_to_Burrell%27s_Walk_from_UL.jpg
// Overthrow and paired scrolls, sps1955, 2011.
// https://commons.wikimedia.org/wiki/File:Cambridge_-_University_Library_-_Gateway_from_Burrell%27s_Walk.jpg
const iron = 'enamel:#232528', edgeIron = 'enamel:#343637'
const sides = [-1, 1]
type Point = [number, number, number]

// Forge a pair of C-scrolls from the same stem. The flat stock has depth
// so its edge still shows on the way through the gate.
function scrolls(k: Kit, x: number, y: number, r: number, rise = 1) {
  const n = r > 0.065 ? 14 : 10, gauge = r > 0.065 ? 0.015 : 0.012
  for (const s of sides) {
    let a = x, b = y
    for (let i = 1; i <= n; i++) {
      const t = i / n, angle = 2.19 * Math.PI * t
      const d = r * (1 - 0.76 * t)
      const u = x + s * (r - d * Math.cos(angle)), v = y + rise * d * Math.sin(angle)
      k.box((a + u) / 2, (b + v) / 2, 0, Math.hypot(u - a, v - b) + 0.004, gauge, 0.017, iron, 0, 0, Math.atan2(v - b, u - a))
      a = u
      b = v
    }
  }
}

function finial(k: Kit, x: number, y: number) {
  for (const d of [-1, 0, 1]) {
    const u = x + d * 0.037, h = y - Math.abs(d) * 0.022
    k.rod(x, y - 0.134, 0, u, h - 0.056, 0, 0.008, iron, 4)
    k.cyl(u, h - 0.033, 0, 0, 0.017, 0.066, edgeIron, 4)
  }
}

// Small hammered leaves in the forks of the scrolls on the close view.
function sprig(k: Kit, x: number, y: number, s: number) {
  k.rod(x, y, 0, x + s * 0.102, y + 0.143, 0, 0.005, iron, 4)
  for (const [u, v, du, dv] of [[0.028, 0.04, -0.012, 0.078], [0.042, 0.06, 0.089, 0.013], [0.069, 0.096, 0.067, 0.073]]) {
    const p: Point = [x + s * u, y + v, 0]
    const a: Point = [p[0] + s * du, p[1] + dv, 0]
    const mid: Point = [p[0] + s * du * 0.54, p[1] + dv * 0.54, 0.007]
    for (const side of sides) {
      const q: Point = [mid[0] + side * dv * 0.22, mid[1] - side * s * du * 0.22, 0]
      k.tri(p, q, mid, iron)
      k.tri(mid, q, a, edgeIron)
    }
  }
}

// A small parted shield. Reverse the colours again across the five-petal
// rose and pick out the ermine spots in the pale field.
function shield(k: Kit) {
  const red = 'enamel:#af3334', pale = 'enamel:#f2e7cc'
  const rim: Vec2[] = [[0, 0.1], [0.089, 0.1], [0.086, -0.036], [0.075, -0.071], [0.04, -0.085], [0, -0.11]]
  for (const s of sides) {
    for (let i = 1; i < rim.length; i++) {
      const [x, y] = rim[i - 1], [u, v] = rim[i]
      const a: Point = [s * x, y, 0.02], b: Point = [s * u, v, 0.02]
      k.tri([0, 0, 0.02], s < 0 ? a : b, s < 0 ? b : a, s < 0 ? pale : red)
      k.rod(...a, ...b, 0.004, iron, 4)
    }
  }
  const petal = (i: number): Point => {
    const a = Math.PI * i / 20, r = 0.039 + 0.007 * Math.cos(5 * a)
    return [r * Math.sin(a), 0.012 + r * Math.cos(a), 0.024]
  }
  for (let i = 0; i < 40; i++)
    k.tri([0, 0.012, 0.032], petal(i + 1), petal(i), i < 20 ? pale : red)
  for (const [x, y] of [[-0.067, 0.078], [-0.035, 0.064], [-0.059, 0.038], [-0.069, -0.006], [-0.052, -0.043], [-0.022, -0.065]]) {
    k.tri([x - 0.006, y - 0.009, 0.025], [x + 0.006, y - 0.009, 0.025], [x, y + 0.01, 0.025], iron)
    k.box(x, y + 0.004, 0.025, 0.013, 0.004, 0.003, iron)
  }
}

function overthrow(k: Kit) {
  k.box(0, 2.27, 0, 2 * edge + 0.06, 0.051, 0.072, iron)
  k.box(0, 2.395, 0, 1.216, 0.019, 0.027, edgeIron)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.239
    k.box(x, 2.347, 0, 0.012, 0.107, 0.021, iron)
    scrolls(k, x, 2.346, 0.053)
  }
  k.box(0, 2.704, 0, 0.019, 0.679, 0.023, iron)
  scrolls(k, 0, 2.464, 0.065, -1)
  scrolls(k, 0, 2.826, 0.098)
  scrolls(k, 0, 3.016, 0.061)
  for (const s of sides) {
    k.rod(0, 3.067, 0, s * 0.05, 3.012, 0, 0.008, iron, 4)
    sprig(k, s * 0.114, 2.715, s)
    sprig(k, s * 0.245, 2.56, s)
    k.rod(s * 0.72, 2.29, 0, s * 0.6, 2.395, 0, 0.011, iron, 4)
    k.rod(s * 0.4, 2.4, 0, s * 0.12, 2.682, 0, 0.011, iron, 4)
    k.rod(s * 0.027, 2.47, 0, s * 0.132, 2.726, 0, 0.009, iron, 4)
    scrolls(k, s * 0.31, 2.505, 0.109)
    scrolls(k, s * 0.19, 2.715, 0.061, -1)
    k.rod(s * 0.105, 2.675, 0, s * 0.213, 2.857, 0, 0.009, iron, 4)
    finial(k, s * 0.214, 2.953)
    k.at(0, 2.667, 0, s < 0 ? Math.PI : 0, () => shield(k))
  }
}

// Each fixed standard is a narrow open panel with its own smaller crest.
function standard(k: Kit, s: number) {
  const mid = s * (jamb + edge) / 2, w = edge - jamb
  for (const x of [s * jamb, s * edge]) k.box(x, 1.086, 0, 0.05, 2.34, 0.067, iron)
  for (const y of [0.038, 0.15, 0.91, 1.016, 2.215]) k.box(mid, y, 0, w, 0.032, 0.042, iron)
  k.box(mid, 1.427, 0, 0.018, 2.81, 0.021, iron)
  for (const [y, direction] of [[0.28, -1], [0.61, 1], [1.17, 1], [1.72, -1], [2.076, 1]]) {
    scrolls(k, mid, y, 0.085, direction)
    k.box(mid, y, 0, 0.034, 0.023, 0.035, edgeIron)
  }
  for (const d of sides) {
    k.rod(mid, 0.21, 0, mid + d * w / 2, 0.516, 0, 0.009, iron, 4)
    k.rod(mid, 1.807, 0, mid + d * w / 2, 2.018, 0, 0.009, iron, 4)
    k.rod(mid + d * w / 2, 2.283, 0, mid, 2.557, 0, 0.012, iron, 4)
  }
  scrolls(k, mid, 2.394, 0.124)
  scrolls(k, mid, 2.577, 0.088, -1)
  scrolls(k, mid, 2.751, 0.057)
  finial(k, mid, 2.937)
}

function leaf(k: Kit) {
  // The open leaf points into the library drive at right angles to the railings.
  k.at(-jamb, 0, 0.042, -Math.PI / 2, () => {
    const span = openLeaf - 0.042
    for (const y of [0.129, 0.756, 0.872, 2.16]) k.box(span / 2, y, 0, span, 0.035, 0.043, iron)
    for (let i = 0; i <= 15; i++) {
      const x = span * i / 15, size = i === 0 || i === 15 ? 0.046 : 0.019
      k.box(x, 1.142, 0, size, 2.122, size, iron)
      if (i < 15) k.box(x + span / 30, 0.422, 0, 0.012, 0.667, 0.015, iron)
    }
    for (const y of [0.26, 1.88]) k.cyl(0, y, 0, 0.036, 0.036, 0.168, edgeIron, 6)
    k.box(span - 0.036, 0.977, 0, 0.099, 0.187, 0.054, iron)
    k.box(span - 0.061, 1.024, 0.042, 0.139, 0.027, 0.038, edgeIron)
  })
}

function railing(k: Kit, s: number) {
  const width = end - edge, mid = s * (end + edge) / 2
  k.box(mid, 0.182, 0, width, 0.675, 0.253, 'stock:#9f8874:#938876:0.79')
  k.box(mid, 0.546, 0, width, 0.062, 0.293, 'stone:#d9c8ab')
  for (const y of [0.615, 1.53, 1.665]) k.box(mid, y, 0, width, 0.027, 0.035, iron)
  const n = 40, step = width / n
  for (let i = 1; i <= n; i++) {
    const x = s * (edge + i * step), size = i % 10 ? 0.017 : 0.035
    k.box(x, 1.121, 0, size, 1.154, size, iron)
    k.cyl(x, 1.723, 0, 0, 0.015, 0.081, edgeIron, 4)
    if (i % 4 === 2) scrolls(k, x, 1.597, 0.052)
  }
  // Pale backs of two notices, attached to the far side of the bars.
  const x = s * (edge + step * 4)
  k.box(x, 1.108, -0.039, 0.52, 0.463, 0.023, '#b1aea4')
  for (const u of [-0.211, 0.211])
    for (const y of [0.961, 1.256]) k.box(x + u, y, 0, 0.059, 0.017, 0.065, edgeIron)
}

// Bicycle seen upside down from the library. The painted divider extends
// a little onto the drive, clear of the Lerner bays and kerb.
function approach(k: Kit) {
  const white = 'marking:#dcd3bb'
  const wheel = (x: number, i: number): Vec2 =>
    [x + 0.118 * Math.cos(i * Math.PI / 7), -187.02 + 0.205 * Math.sin(i * Math.PI / 7)]
  for (const x of [-601.25, -600.77])
    stripe(k, Array.from({ length: 15 }, (_, i) => wheel(x, i)), 0, 0.04, white)
  const crank: Vec2 = [-601, -186.99], seat: Vec2 = [-600.89, -186.69]
  const fork: Vec2 = [-601.18, -186.7], rear: Vec2 = [-600.77, -187.02]
  stripe(k, [rear, seat, crank, rear], 0, 0.034, white)
  stripe(k, [crank, fork, seat], 0, 0.034, white)
  stripe(k, [[-601.25, -187.02], fork, [-601.16, -186.58], [-601.26, -186.58]], 0, 0.036, white)
  stripe(k, [[-600.94, -186.65], [-600.81, -186.65]], 0, 0.044, white)
  stripe(k, [[-600.19, -187.28], [-600.21, -185.34]], 0, 0.084, white)
  kerb(k, { line: westKerb, lift: [0, 0.48, 0.89, 1, 1, 1, 1, 1, 0.91, 0.45, 0] }, 1)
  const bend: Vec2[] = [...westKerb.slice(0, 6), [-602.1, -186.94]]
  const yellow = 'marking:#cd9e42'
  for (const offset of [-0.19, -0.309]) stripe(k, bend, offset, 0.06, yellow)
  stripe(k, [[-604.6, -188.19], [-604.58, -188.37]], 0, 0.063, yellow)
  stripe(k, [[-602, -186.93], [-601.79, -186.954]], 0, 0.06, yellow)
  k.box(-601.865, -0.008, -186.737, 0.337, 0.01, 0.273, 'matte:#24211e')
  for (let i = -3; i <= 3; i++)
    k.box(-601.865, -0.002, -186.737 + i * 0.04, 0.317, 0.011, 0.014, 'metal:#706d61')
}

export default {
  *paint(k) {
    pave(k, apron, -0.0135, 'asphalt:#c1b19d')
    // The paler, worn repair across the approach and the newer material
    // by the cycle stencil. Heights are below the paint.
    pave(k, [
      [-600.7, -189.99], [-597.98, -189.81], [-597.65, -188.65], [-597.33, -187.36],
      [-597.2, -186.77], [-597.9, -186.5], [-599.63, -186.5], [-600.41, -186.97],
      [-601.48, -187.33], [-602.37, -187.95], [-601.73, -188.56],
    ], -0.01, 'asphalt:#dec8b0')
    pave(k, threshold, -0.007, 'asphalt:#c7b9a9')
    terrain(k, () => approach(k))
    onGround(k, gate, yaw, () => overthrow(k))
    yield
    for (const s of sides) {
      onGround(k, gate, yaw, () => standard(k, s))
      yield
      onGround(k, gate, yaw, () => railing(k, s))
      yield
    }
    onGround(k, gate, yaw, () => leaf(k))
    yield
    // Garden backdrop beyond the shared cycle path. Keep both verges clear.
    thicket(k, hedgeLine, 0.9, 1.95, { core: ['#425932', '#516538'], rough: 0.035, sprays: 14, size: 0.32 })
    yield
    thicket(k, eastBed, 0.81, 0.78, { sprays: 23, size: 0.33 })
    onGround(k, gate, yaw, () => {
      leafyShrub(k, [-4.54, 0, 0.19], 1.13, 2.75, foliage('#537438'), { seed: 38, cards: 340, size: 0.34 })
      for (const [x, w, h] of [[2.68, 1.24, 0.69], [3.23, 1.48, 1.4], [4.07, 1.57, 1.27], [4.85, 1.68, 1.64]])
        leafyShrub(k, [x, 0, 0.68], w, h, foliage('#587149'), { seed: x, cards: 176, size: 0.36 })
      // Low trailing stems on bare patches in front of the west wing.
      for (let i = 0; i < 7; i++) {
        const h = [0.37, 0.6, 0.69, 0.52, 0.73, 0.51, 0.32][i]
        const hue = ['#915538', '#8a663e', '#735739'][i % 3]
        leafyShrub(k, [-4.07 + i * 0.303, 0, 0.39], 0.75, h, foliage(hue), { seed: i, size: 0.28, cards: 71 })
      }
    })
  },
} satisfies Place
