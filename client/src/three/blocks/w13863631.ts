import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  elevation,
  masonry,
  mix,
  opening,
  panel,
  sheet,
  stroke,
  type Opening,
  type Point,
} from './botolphMasonry'
import { arch, both, cord, iron, oak, pitch, slate, spire } from './sidneyCourts'
import type { BuildingDetail } from './types'

const red = 'brick:#deb6a9',
  stock = 'brick:#cf9f8d'
const weldon = 'stone:#fcefe0',
  light = 'stone:#fffbed',
  shade = 'stone:#d4c3ad'
const eave = 11.4,
  ridge = 13.6,
  walk = 2.976

// The measured 41 m side of the arcade stops at the return of SID013.
// The upper floors start nearly three metres farther back at the next
// vertex on Jesus Lane.
function arcade(k: Kit, w: number, base: number, count: number) {
  const step = (w - 0.484) / count
  const half = (step - 0.42) / 2
  const spring = count > 1 ? 2.127 : 2.35
  for (let i = 0; i <= count; i++) {
    const x = (i - count / 2) * step
    if (i === 0 || i === count) k.box(x, (spring + base) / 2, -0.12, 0.489, spring - base, 0.622, weldon)
    else k.cyl(x, (spring + base) / 2, -0.085, 0.192, 0.192, spring - base, weldon, 8)
    k.box(x, (0.251 + base) / 2, -0.064, 0.462, 0.251 - base, 0.501, shade)
    k.cyl(x, spring - 0.158, -0.083, 0.24, 0.24, 0.16, light, 8)
    k.box(x, spring - 0.002, -0.109, 0.524, 0.132, 0.523, light)
    k.box(x, (spring + 3.703) / 2, -0.168, 0.426, 3.703 - spring, 0.541, weldon)
    if (i < count) {
      arch(k, x + step / 2, half, spring, 3.354 - spring, 3.703, 0.102, -0.435, weldon, light, 'round')
      cord(k, x + 0.184, x + step - 0.184)
    }
  }
  k.box(0, 3.775, -0.17, w, 0.159, 0.576, shade)
  k.box(0, 3.873, -0.092, w, 0.128, 0.551, light)
  k.box(0, 4.141, -0.169, w, 0.425, 0.49, weldon)
  k.box(0, 4.364, -0.08, w, 0.119, 0.659, light)
}

// A fan of carved stone over the rectangular court windows.
function tympanum(k: Kit, x: number, y: number, r: number) {
  const v = (a: number, d: number): Point => [x + d * Math.cos(a), y + d * Math.sin(a), 0.087]
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 10,
      b = a + Math.PI / 10
    k.tri([x, y, 0.087], v(a, r), v(b, r), i % 2 ? weldon : light)
    sheet(k, v(a, r), v(a, r + 0.085), v(b, r + 0.085), v(b, r), shade)
    if (i % 2 === 0)
      stroke(k, x, y, x + 0.833 * r * Math.cos(b), y + 0.833 * r * Math.sin(b), 0.093, 0.039, shade)
  }
  k.cyl(x, y + 0.146, 0.108, 0.117, 0.117, 0.079, light, 8, Math.PI / 2)
}

function stoneLight(k: Kit, o: Opening, count: number, transom: boolean) {
  const { sill, head, x, w, depth } = o
  const h = head - sill,
    y = (head + sill) / 2
  const z = Math.max(0, -depth + 0.024)
  panel(k, x, y, -depth, w, h, 'glass:#3f4a53', 0.958, 0.579)
  for (let i = 0; i < count; i++)
    panel(k, x + ((i + 0.5 - count / 2) * w) / count, y, 0.009 - depth, 0.019, h, '#938775')
  for (const i of [1, 2, 3]) panel(k, x, sill + (h * i) / 4, 0.015 - depth, w, 0.018, '#998c79')
  for (let i = 0; i <= count; i++) {
    const u = x + w * (i / count - 0.5)
    panel(k, u, y, z + 0.012, 0.11, h + 0.094, weldon)
    stroke(k, u - 0.046, sill, u - 0.046, head, z + 0.016, 0.026, shade)
  }
  if (transom) panel(k, x, sill + 0.607 * h, z + 0.026, w + 0.106, 0.095, weldon)
  if (sill < 2) k.box(x, sill - 0.046, z + 0.011, w + 0.246, 0.124, 0.161, light)
  else panel(k, x, sill - 0.046, z + 0.035, w + 0.246, 0.124, light)
  panel(k, x, head + 0.072, z + 0.032, w + 0.263, 0.121, weldon)
}

function bands(k: Kit, w: number) {
  for (const y of [3.882, 7.372, 10.685]) {
    panel(k, 0, y - 0.091, 0.029, w, 0.163, shade)
    k.box(0, y + 0.038, 0.052, w + 0.077, 0.116, 0.252, weldon)
  }
  k.box(0, eave, -0.027, w + 0.036, 0.095, 0.219, light)
}

// The scrolls on either side of the round crest are an important part of
// the skyline from both the cloister and the garden.
function dutchGable(k: Kit, x: number, w: number, window = false) {
  const profile = [
    [0, 2.244],
    [0.13, 2.201],
    [0.25, 2.063],
    [0.37, 1.82],
    [0.44, 1.544],
    [0.46, 1.339],
    [0.632, 1.339],
    [0.632, 1.055],
    [0.787, 0.961],
    [0.891, 0.802],
    [0.975, 0.465],
    [1, 0.008],
  ]
  k.at(x, 0, 0, 0, () => {
    for (const s of both) {
      let run = 0
      for (let i = 1; i < profile.length; i++) {
        const p = ([a, b]: number[]): Point => [(s * a * w) / 2, eave + b, 0.065]
        const a = p(profile[s < 0 ? i : i - 1]),
          b = p(profile[s < 0 ? i - 1 : i])
        if (b[0] > a[0]) sheet(k, [a[0], eave - 0.074, 0.065], [b[0], eave - 0.074, 0.065], b, a, red)
        // Wrap the coping over each scroll from the crest outwards.
        const next = run + s * Math.hypot(b[0] - a[0], b[1] - a[1])
        const u = s < 0 ? next : run,
          v = s < 0 ? run : next
        const back: Point = [b[0], b[1], -0.381]
        k.tri(a, b, back, weldon, [
          [u, 0],
          [v, 0],
          [v, 0.446],
        ])
        k.tri(a, back, [a[0], a[1], -0.381], weldon, [
          [u, 0],
          [v, 0.446],
          [u, 0.446],
        ])
        run = next
        stroke(k, a[0], a[1], b[0], b[1], 0.087, 0.141, light)
      }
    }
    if (window) {
      stoneLight(k, opening(0, 1.493, eave + 0.226, eave + 1.043, -0.157), 3, false)
      for (const s of both) k.box(s * 0.425, eave + 1.197, 0.139, 0.932, 0.109, 0.153, weldon, 0, 0, -s * 0.258)
    } else {
      k.cyl(0, eave + 0.858, 0.093, 0.407, 0.407, 0.158, light, 12, Math.PI / 2)
      k.cyl(0, eave + 0.858, 0.182, 0.272, 0.272, 0.038, 'glass:#29363f', 12, Math.PI / 2)
    }
    k.cyl(0, eave + 2.604, 0.043, 0.024, 0.146, 0.768, light, 8)
  })
}

function pier(k: Kit, x: number) {
  k.box(x, 7.876, 0.157, 0.386, 7.618, 0.61, weldon)
  for (const y of [4.284, 7.389, 10.617, 11.795]) k.box(x, y, 0.171, 0.508, 0.186, 0.729, light)
  k.cyl(x, 12.041, 0.172, 0.042, 0.197, 0.421, weldon, 8)
}

// The five panes of each bowed window turn independently. On the upper
// parapet the pierced limestone band is represented by two orders of diagonals.
function bow(k: Kit, x: number, w: number) {
  const frame = (i: number): Vec2 => [x + w * (i / 5 - 0.5), 0.28 + 0.377 * Math.sin((i * Math.PI) / 5)]
  for (let i = 0; i < 5; i++) {
    const [a, b] = frame(i),
      [u, v] = frame(i + 1)
    const span = Math.hypot(u - a, v - b)
    k.at((u + a) / 2, 0, (b + v) / 2, -Math.atan2(v - b, u - a), () => {
      panel(k, 0, 7.862, 0, span, 7.872, weldon)
      for (const y of [4.317, 7.69]) {
        panel(k, 0, y, 0.006, span * 0.863, 0.334, shade)
        panel(k, 0, y, 0.012, span * 0.781, 0.229, light)
        panel(k, 0, y + 1.413, 0.015, span, 1.669, 'glass:#434d56', 1, 0.618)
        panel(k, 0, y + 1.481, 0.022, 0.019, 1.572, '#908372')
        panel(k, -span / 2, y + 1.403, 0.047, 0.11, 1.823, light)
        panel(k, 0, y + 1.554, 0.055, span, 0.093, light)
        panel(k, 0, y + 0.517, 0.023, span, 0.104, shade)
      }
      panel(k, 0, 7.393, 0.039, span + 0.027, 0.161, light)
      panel(k, 0, 10.596, 0.041, span + 0.029, 0.142, light)
      panel(k, 0, 11.171, 0.028, span, 0.651, shade)
      for (const s of both)
        stroke(k, -span / 2, 11.177 + s * 0.277, span / 2, 11.177 - s * 0.277, 0.039, 0.085, light)
      k.box(0, 11.635, 0.014, span + 0.021, 0.157, 0.182, weldon)
    })
  }
}

function court(k: Kit, w: number, base: number) {
  // Two pairs and one single bow, separated by three gabled bays.
  const gables = [-16.457, -3.162, 10.098]
  const panes = gables.flatMap((x) => [opening(x, 1.512, 4.414, 5.913), opening(x, 1.512, 7.786, 9.304)])
  const landing = opening(19.285, 1.672, 4.754, 6.392)
  const attic = opening(19.285, 1.672, 8.162, 9.56)
  const doors = [-12.217, 0.946, 14.11].map((x) => opening(x, 1.193, 0.176, 2.78, 0.226))
  const corridor = [-18.116, -6.817, 4.529, 9.451, 19.182].map((x) => opening(x, 1.344, 1.342, 2.946))
  masonry(k, w, base, eave, red, [...panes, landing, attic, ...doors, ...corridor])
  for (const o of panes) {
    stoneLight(k, o, 3, true)
    tympanum(k, o.x, o.head + 0.104, 0.848)
  }
  for (const o of [landing, attic, ...corridor]) stoneLight(k, o, 2, true)
  for (const o of doors) {
    oak(k, o.x, o.sill, -0.221, o.w, o.head - o.sill)
    k.box(o.x, o.head + 0.104, 0.041, o.w + 0.398, 0.161, 0.147, light)
  }
  let previous = -w / 2
  for (const o of doors) {
    const edge = o.x - o.w / 2
    k.box((edge + previous) / 2, 0.72, 0.016, edge - previous, 1.132, 0.058, shade)
    previous = o.x + o.w / 2
  }
  k.box((w / 2 + previous) / 2, 0.72, 0.016, w / 2 - previous, 1.132, 0.058, shade)
  bands(k, w)
  for (const x of gables) {
    dutchGable(k, x, 3.961)
    k.box(x - 2.307, 5.382, 0.113, 0.108, 10.642, 0.102, iron)
    k.box(x - 2.307, 10.216, 0.14, 0.289, 0.353, 0.209, iron)
  }
  for (const x of [-11.556, -8.23, 1.726, 5.052, 14.993]) bow(k, x, 3.313)
  for (const x of [-13.219, -9.892, -6.567, 0.063, 3.389, 6.715, 13.33, 16.656]) pier(k, x)
}

function stack(k: Kit, x: number, z: number) {
  k.box(x, 13.009, z, 1.207, 4.106, 0.782, red)
  for (const y of [14.423, 15.083]) k.box(x, y, z, 1.379, 0.13, 0.965, weldon)
  for (const d of [-0.405, 0, 0.405]) {
    k.cyl(x + d, 15.422, z, 0.155, 0.155, 0.647, '#a75b40', 6)
  }
}

function garden(k: Kit, w: number, base: number, centres: number[], projecting = false) {
  const panes = centres.flatMap((x) => [
    opening(x, 1.142, 1.11, 2.843),
    opening(x, 1.247, 4.734, 6.497),
    opening(x, 1.171, 8.342, 9.781),
  ])
  masonry(k, w, base, eave, red, panes)
  for (const [i, o] of panes.entries()) stoneLight(k, o, 2, i % 3 !== 2)
  bands(k, w)
  if (projecting) {
    dutchGable(k, 0, 3.117)
    for (const x of both) k.box(x * (w / 2 - 0.153), 7.368, 0.034, 0.306, 6.454, 0.191, weldon)
  }
}

function endBay(k: Kit, w: number, base: number) {
  const panes = [
    opening(-w * 0.318, 1.16, 4.711, 6.354),
    opening(w * 0.318, 1.16, 4.711, 6.354),
    opening(-1.367, 1.463, 8.291, 9.785),
    opening(1.367, 1.463, 8.291, 9.785),
  ]
  masonry(k, w, 3.872, eave, stock, panes)
  for (const [i, o] of panes.entries()) stoneLight(k, o, 2, i < 2)
  bands(k, w)
  dutchGable(k, 0, w * 0.63, true)
  k.box(0, 5.449, 0.209, 2.986, 2.918, 0.631, weldon)
  k.at(0, 0, 0.541, 0, () => stoneLight(k, opening(0, 2.578, 4.579, 6.528, -0.022), 5, true))
  for (const s of both) spire(k, s * 1.172, 6.928, 0.335)
  arcade(k, w, base, 3)
  k.at(0, 0, -1.456, 0, () => {
    masonry(k, w, base, 3.812, red)
    oak(k, 0, 0.113, 0.037, 1.324, 2.479)
  })
  k.box(0, 0.046, -0.731, w, 0.151, 1.668, 'flags:#c2b69d')
  if (base < -0.029) k.box(0, (base + 0.003) / 2, -0.738, w, 0.003 - base, 1.628, shade)
  k.box(0, 3.775, -0.764, w, 0.226, 1.783, weldon)
}

export default {
  id: 'w13863631',
  name: 'Sidney Sussex Cloister Court arcade',
  view: [153.208, -403.515, 177.457, -417.635, 5.974],
  wall: red,
  roof: slate,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const p = site.points
    const rear = mix(p[26], p[23], walk / 10.967)
    elevation(k, site, p[1], p[0], (w, base) => {
      arcade(k, w, base, 12)
      k.box(0, 0.058, -walk / 2, w, 0.154, walk + 0.167, 'flags:#c5b8a0')
      if (base < -0.019) k.box(0, (base + 0.003) / 2, -walk / 2, w, 0.003 - base, walk + 0.127, shade)
      k.box(0, 3.839, -walk / 2, w, 0.341, walk + 0.115, 'flags:#cfc1aa')
    })
    elevation(k, site, p[3], rear, (w, base) => {
      court(k, w, base)
      for (const x of [-17.949, -12.874, -7.394, 0.029, 6.414, 12.944, 19.996]) stack(k, x, -4.01)
    })
    elevation(k, site, p[4], p[3], (w, base) => {
      garden(k, w, base, [-2.433, 0, 2.433])
      dutchGable(k, 0, 5.774, true)
    })
    elevation(k, site, p[3], p[1], (w, base) => arcade(k, w, base, 1))
    elevation(k, site, p[26], p[24], (w, base) => masonry(k, w, base, eave, red))
    elevation(k, site, p[24], p[23], (w, base) => endBay(k, w, base))
    for (const [i, j, offsets] of [
      [23, 21, [0]],
      [20, 19, [0]],
      [15, 14, [0]],
      [13, 12, [-0.93, 0.93]],
      [11, 10, [-2.21, 0, 2.21]],
      [9, 8, [-1.406, 1.406]],
      [7, 6, [-1.985, 0, 1.985]],
      [5, 4, [-3.176, -0.974, 1.318, 3.435]],
    ] as [number, number, number[]][]) {
      elevation(k, site, p[i], p[j], (w, base) => garden(k, w, base, offsets, i === 11 || i === 7))
    }
    for (const [i, j] of [
      [21, 20],
      [14, 13],
      [12, 11],
      [10, 9],
      [8, 7],
      [6, 5],
    ]) {
      elevation(k, site, p[i], p[j], (w, base) => masonry(k, w, base, eave, red))
    }
    for (let i = 19; i > 15; i--) {
      elevation(k, site, p[i], p[i - 1], (w, base) => {
        const y = 1.06 + (19 - i) * 0.756
        const slits = [opening(0, 0.368, y, y + 1.177), opening(0, 0.368, y + 4.81, y + 5.987)]
        masonry(k, w, base, eave, stock, slits)
        for (const o of slits) stoneLight(k, o, 1, false)
        k.box(0, eave, 0.021, w + 0.178, 0.179, 0.207, weldon)
      })
    }
    // Short hips leave the scalloped brickwork proud of the slate at both ends.
    const north = mix(p[3], p[4], 0.5),
      south = mix(rear, p[23], 0.5),
      start = mix(north, south, 0.05),
      end = mix(south, north, 0.05)
    pitch(k, p[3], rear, start, end, eave, ridge)
    pitch(k, p[4], p[3], start, start, eave, ridge)
    pitch(k, rear, p[23], end, end, eave, ridge)
    const station = (i: number) =>
      i === 4
        ? start
        : i === 23
          ? end
          : mix(start, end, ((p[i][0] - p[1][0]) * 0.503 + (p[i][1] - p[1][1]) * 0.864) / 44.285)
    for (let i = 23; i > 4; i--) {
      const a = station(i),
        b = station(i - 1)
      pitch(k, p[i], p[i - 1], a, b, eave, ridge)
    }
    return true
  },
} satisfies BuildingDetail
