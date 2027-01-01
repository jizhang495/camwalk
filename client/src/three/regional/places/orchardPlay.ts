import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { onGround as stand } from '../brickWalls'
import type { Place } from '../placePainters'
import { alongParts, hedge, pave, shrub, type P3 } from '../placeParts'
import { bench } from '../wychfieldParts'
import {
  boundary,
  rails,
  lamps,
  benches,
  flower,
  dots,
  sun,
  star,
  climber,
  rear,
  bars,
  postYaw,
  slide,
  slideYaw,
  seesaw,
  spring,
  spin,
  arch,
  rock,
  pyramid,
  web,
} from './plans/orchardPlay'

// Ring Fort Road, w206293321. Positions from the council's pitch aerial,
// fitted to the play photograph by Tom Huang on 28 October 2025.
// https://www.orchardpark.gov.uk/wp-content/uploads/sites/114/2026/06/Play-Park-Ring-Fort.jpg
// https://www.orchardpark.gov.uk/wp-content/uploads/sites/114/2025/09/astro2.jpg
const steel = 'metal:#bbc5c8',
  black = 'enamel:#27353a',
  blue = 'enamel:#1280c1',
  oak = 'weatheredOak:#90897b'
const aqua = 'asphalt:#74b9d6',
  mustard = 'asphalt:#d4a653',
  rose = 'asphalt:#ce536c'
const tau = 2 * Math.PI
function radial([x, z]: Vec2, a: number, r: number): Vec2 {
  return [x + r * Math.cos(a), z + r * Math.sin(a)]
}
function disc(k: Kit, p: Vec2, r: number, y: number, tint: string) {
  const n = r > 3 ? 48 : r > 0.5 ? 20 : 10
  k.convexGround(
    Array.from({ length: n }, (_, i) => radial(p, (-tau * i) / n, r)),
    y,
    tint
  )
}

function wetPour(k: Kit) {
  disc(k, sun, 5.027, -0.022, aqua)
  disc(k, sun, 3.67, -0.017, mustard)
  disc(k, dots, 5.125, -0.022, aqua)
  disc(k, dots, 0.91, -0.015, 'asphalt:#427fa8')
  for (let i = 0; i < 8; i++) {
    const a = (tau * i) / 8
    disc(k, radial(sun, a, 4.238), 0.471, -0.012, mustard)
    disc(k, radial(dots, a, 3.867), 0.958, -0.012, mustard)
    disc(k, radial(dots, a + tau / 16, 4.422), 0.34, -0.012, 'asphalt:#df9b9b')
  }
  // A zig-zag star in concentric bands, beneath the two climbing nets.
  disc(k, star, 7.56, -0.023, rose)
  disc(k, star, 7.294, -0.019, aqua)
  for (let i = 0; i < 12; i++) disc(k, radial(star, (tau * (i + 0.5)) / 12, 6.809), 0.35, -0.014, rose)
  for (let i = 0; i < 24; i++) {
    const at = (j: number, r: number) => radial(star, (tau * j) / 24, r * (j % 2 ? 0.852 : 1))
    for (const [j, color] of [rose, aqua, rose, aqua, rose, 'asphalt:#e0d3bc'].entries()) {
      const r = 6.63 - 0.903 * j
      k.convexGround([star, at(i + 1, r), at(i, r)], -0.015 + 0.003 * j, color)
    }
  }
}

function flowerPad(k: Kit) {
  disc(k, flower, 5.108, -0.022, rose)
  disc(k, flower, 4.934, -0.018, 'asphalt:#6a3644')
  const red = 'asphalt:#b4685f'
  // A row of round-ended outline and filled petals, with red flecks
  // and a smaller blue rosette in the middle.
  for (let i = 0; i < 8; i++) {
    const a = 0.109 + (tau * i) / 8
    const petal = (r: number, w: number, y: number, finish: string) => {
      const tip = radial(flower, a, r)
      const cap = Array.from({ length: 9 }, (_, n) => radial(tip, a + Math.PI * (0.5 - n / 8), w))
      k.convexGround([radial(flower, a + 0.207, 1.418), ...cap, radial(flower, a - 0.207, 1.418)], y, finish)
    }
    petal(4.112, 0.54, -0.012, aqua)
    petal(4.112, 0.422, -0.008, i % 2 ? 'asphalt:#d8cbb6' : 'asphalt:#6a3644')
    disc(k, radial(flower, a + 0.383, 2.476), 0.377, -0.006, red)
    disc(k, radial(flower, a, 1.411), 0.133, -0.004, red)
    disc(k, radial(flower, a + 0.214, 1.411), 0.108, -0.004, red)
    disc(k, radial(flower, a, 0.825), 0.131, -0.006, aqua)
  }
  disc(k, flower, 0.571, -0.009, aqua)
}

function tubing(k: Kit, n: number, at: (i: number) => P3, r: number, tint: string) {
  let a = at(0)
  for (let i = 1; i <= n; i++) {
    const b = at(i / n)
    k.rod(...a, ...b, r, tint, 6)
    a = b
  }
}

// A pair of weathered square posts, with staggered blue D-shaped
// grips bolted through alternate faces. The nearer post has four
// stainless rails turning up at different heights.
function gripPost(k: Kit, high: number) {
  k.box(0, high / 2 - 0.036, 0, 0.132, high + 0.072, 0.132, oak)
  for (let i = 0; i < 8; i++) {
    const y = 0.328 + 0.128 * i + (i < 4 ? 0 : 0.464)
    k.at(0, y, 0, ((i % 4) * Math.PI) / 2, () => {
      tubing(
        k,
        8,
        (t) => [0.059 + 0.354 * Math.sin(t * Math.PI), 0.239 * (1 - Math.cos(t * Math.PI)), 0],
        0.018,
        i % 3 ? blue : 'enamel:#309fda'
      )
      for (const h of [0, 0.478]) k.rod(-0.078, h, 0, 0.079, h, 0, 0.033, black, 7)
    })
  }
}
function highBars(k: Kit) {
  for (const [u, v, y] of bars) {
    const d = Math.hypot(u, v),
      bend = 0.261
    k.at(0, 0, 0, Math.atan2(-v, u), () => {
      k.rod(0, y, 0, d - bend, y, 0, 0.026, steel, 9)
      tubing(
        k,
        7,
        (t) => [
          d - bend + bend * Math.sin((t * Math.PI) / 2),
          y - bend + bend * Math.cos((t * Math.PI) / 2),
          0,
        ],
        0.026,
        steel
      )
      k.rod(d, y - bend, 0, d, -0.05, 0, 0.026, steel, 9)
    })
  }
}
function slideFrame(k: Kit) {
  k.box(0, 0.954, -0.804, 0.84, 0.089, 0.73, oak)
  for (const s of [-1, 1]) {
    const x = s * 0.384
    for (const z of [-1.083, -0.493]) k.rod(x, -0.048, z, x, 1.821, z, 0.044, black, 7)
    k.box(x, 1.404, -0.792, 0.034, 0.47, 0.68, 'enamel:#eac145')
    k.rod(x, 0.04, -1.707, x, 1.617, -1.083, 0.036, steel, 6)
    k.rod(x, 1.154, -0.486, x, 0.369, 1.379, 0.067, blue, 7)
    k.rod(x, 0.369, 1.379, x, 0.307, 1.712, 0.067, blue, 7)
  }
  for (let j = 1; j <= 4; j++) k.box(0, 0.202 * j, -1.69 + j * 0.127, 0.746, 0.052, 0.197, oak)
  k.box(0, 0.593, 0.438, 0.736, 0.035, 2.017, steel, 0.399)
  k.box(0, 0.198, 1.514, 0.736, 0.035, 0.43, steel)
}

function smallGames(k: Kit) {
  stand(k, seesaw, postYaw, () => {
    for (const s of [-1, 1]) {
      k.box(0.152 * s, 0.222, 0, 0.059, 0.536, 0.135, steel)
      k.box(0, 0.521, 1.34 * s, 0.349, 0.053, 0.451, blue)
      tubing(
        k,
        10,
        (t) => [0, 0.579 + 0.158 * Math.sin(t * tau), 1.079 * s + 0.158 * Math.cos(t * tau)],
        0.016,
        blue
      )
    }
    k.box(0, 0.433, 0, 0.169, 0.142, 3.162, oak)
  })
  stand(k, spin, 0, () => {
    k.cyl(0, 0.62, 0, 0.021, 0.044, 1.344, black, 8)
    k.cyl(0, 0.182, 0, 0.212, 0.167, 0.047, 'enamel:#a4425a', 12)
    k.cyl(0, 1.226, 0, 0.224, 0.224, 0.027, steel, 12)
  })
  stand(k, arch, postYaw, () => {
    for (const x of [-0.739, 0.739])
      for (const z of [-0.353, 0.353]) {
        k.rod(x, -0.062, z, x, 1.014, z, 0.047, black, 8)
        k.box(x, 0.331, z, 0.174, 0.572, 0.086, blue)
      }
    for (const z of [-0.353, 0.353])
      tubing(
        k,
        6,
        (t) => [0.739 * Math.cos(t * Math.PI), 1.019 + 0.488 * Math.sin(t * Math.PI), z],
        0.057,
        'enamel:#159c99'
      )
    for (const x of [-0.517, 0, 0.517])
      k.box(x, 1.474 - 0.329 * Math.abs(x), 0, 0.444, 0.071, 0.767, 'enamel:#14938c', 0, 0, -0.814 * x)
  })
  stand(k, rock, postYaw, () => {
    k.cyl(0, 0.279, 0, 0.512, 0.512, 0.058, steel, 12)
    for (const s of [-1, 1]) {
      k.box(s * 0.285, 0.143, 0, 0.047, 0.357, 0.072, steel)
      k.box(s * 0.343, 0.49, 0, 0.241, 0.052, 0.557, oak)
      k.rod(s * 0.166, 0.308, 0, s * 0.166, 0.621, 0, 0.024, steel, 6)
      k.rod(s * 0.166, 0.621, -0.226, s * 0.166, 0.621, 0.226, 0.021, steel, 6)
    }
    k.box(0, 0.511, 0, 0.243, 0.444, 0.528, blue)
    k.cyl(0, 1.07, 0, 0.043, 0.049, 1.588, black, 9)
    k.cyl(0, 1.721, 0, 0.052, 0.053, 0.278, steel, 9)
  })
}

function ropeCone(k: Kit) {
  k.cyl(0, 1.244, 0, 0.041, 0.063, 2.657, steel, 8)
  const node = (angle: number, h: number): P3 => {
    const r = h < 1.232 ? 1.22 - 0.441 * h : (0.682 * (2.597 - h)) / 1.365
    return [r * Math.cos(angle), h, r * Math.sin(angle)]
  }
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10,
      b = (tau * (i + 1)) / 10
    k.rod(...node(a, 0.012), ...node(a, 1.232), 0.011, black, 5)
    k.rod(...node(a, 1.232), ...node(a, 2.597), 0.013, steel, 5)
    for (const y of [0.195, 0.481, 0.843, 1.232])
      k.rod(...node(a, y), ...node(b, y), y === 1.232 ? 0.029 : 0.011, y === 1.232 ? steel : black, 5)
  }
}
function ropeWalk(k: Kit) {
  const start = -2.815,
    end = 2.815
  for (const s of [-1, 1]) {
    const z = s * 0.915
    for (const x of [start, end]) k.rod(x, -0.049, z, x, s < 0 ? 1.843 : 0.632, z, 0.068, steel, 8)
    for (let j = 0; j < 4; j++) {
      const x = start + (2 * end * (j + 0.5)) / 4
      k.rod(x, -0.018, z, x, 0.493, z, 0.05, steel, 8)
    }
    const h = (t: number, r: number) => 0.426 - 0.291 * Math.sin(Math.PI * t) + r * (s < 0 ? 1.281 : 0.117)
    for (const f of s < 0 ? [0, 0.25, 0.5, 0.75, 1] : [0])
      tubing(k, 6, (t) => [start + 2 * end * t, h(t, f), z], 0.012, '#655d52')
    for (let j = 1; j < 10; j++) {
      const t = j / 10,
        x = start + 2 * end * t
      if (s < 0) k.rod(x, h(t, 0), z, x, h(t, 1), z, 0.012, '#776f63', 5)
      else k.rod(x, h(t, 0), -z, x, h(t, 0), z, 0.013, black, 5)
    }
  }
}

export default {
  *paint(k) {
    // The tarmac loops round the flower and back to the two openings.
    // Keep the verge and the grass around the trees beside the pitch.
    pave(
      k,
      [
        [-134.25, -3375.82],
        [-131.52, -3378.71],
        [-129.38, -3378.94],
        [-125.36, -3378.36],
        [-122.32, -3375.49],
        [-118.76, -3374.71],
        [-113.71, -3378.86],
        [-111.39, -3379.01],
        [-106.17, -3373.52],
        [-102.81, -3371.22],
        [-101.23, -3366.32],
        [-101.77, -3362.21],
        [-105.67, -3359.76],
        [-116.33, -3355.93],
        [-120.37, -3353.58],
        [-123.35, -3351.51],
        [-126.96, -3350.78],
        [-131.51, -3347.77],
        [-136.97, -3346.01],
        [-139.12, -3345.64],
        [-142.98, -3347.51],
        [-144.8, -3350.82],
        [-144.72, -3353.23],
        [-144.12, -3356.68],
        [-141.83, -3359.49],
        [-137.67, -3360.97],
        [-133.8, -3361.55],
        [-132.89, -3363.06],
        [-134.07, -3370.06],
      ],
      -0.03,
      'asphalt:#898886'
    )
    terrain(k, () => wetPour(k))
    yield
    terrain(k, () => flowerPad(k))
    yield
    for (const line of rails)
      yield* alongParts(k, line, 2.456, (w, _, last) => {
        for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.513, 0, 0.113, 1.237, 0.113, oak)
        for (const y of [0.136, 0.868]) k.box(0, y, 0, w, 0.047, 0.052, black)
        const n = Math.round(w / 0.145)
        for (let i = 1; i < n; i++) k.box(w * (i / n - 0.5), 0.502, 0, 0.022, 0.723, 0.022, black)
      })
    hedge(k, boundary, 2.254, 1.48, '#75693f')
    yield
    for (const [x, z] of boundary.slice(1, -1)) {
      shrub(k, x, z, 2.464, '#52643c')
      yield
    }
    for (const [p, a] of benches) stand(k, p, a, () => bench(k, 2.23, 'metal:#bcc5bc'))
    yield
    for (const at of lamps)
      stand(k, at, 0, () => {
        const paint = 'enamel:#305c87'
        k.cyl(0, 2.394, 0, 0.038, 0.064, 5.11, paint, 8)
        k.cyl(0, 4.971, 0, 0.172, 0.117, 0.124, '#d4d9d6', 10)
        k.cyl(0, 5.048, 0, 0.083, 0.218, 0.077, paint, 10)
      })
    yield
    stand(k, spring, 0.37, () => {
      tubing(
        k,
        24,
        (t) => [0.101 * Math.cos(t * 4 * tau), t * 0.39 - 0.012, 0.101 * Math.sin(t * 4 * tau)],
        0.017,
        blue
      )
      k.cyl(0, 0.398, 0, 0.342, 0.336, 0.044, 'enamel:#cb5359', 14)
      for (const s of [-1, 1])
        tubing(
          k,
          6,
          (t) => [s * 0.204, 0.413 + 0.108 * Math.sin(t * Math.PI), 0.106 * Math.cos(t * Math.PI)],
          0.014,
          steel
        )
    })
    yield
    stand(k, climber, postYaw, () => gripPost(k, 2.77))
    yield
    stand(k, climber, postYaw, () => highBars(k))
    yield
    stand(k, rear, postYaw, () => {
      gripPost(k, 3.19)
      for (const x of [0.05, 2.148]) k.rod(x, -0.08, -1.96, 1.099, 2.39, -1.96, 0.073, oak, 7)
      k.rod(0, 2.39, 0, 1.099, 2.39, -1.96, 0.044, steel, 7)
    })
    yield
    stand(k, slide, slideYaw, () => slideFrame(k))
    yield
    smallGames(k)
    yield
    stand(k, pyramid, 0, () => ropeCone(k))
    yield
    stand(k, web, postYaw, () => ropeWalk(k))
    yield
  },
} satisfies Place
