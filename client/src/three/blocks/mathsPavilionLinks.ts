import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  concrete,
  coursed,
  edge,
  foot,
  glass,
  panel,
  quad,
  ribbon,
  steel,
  timber,
  zinc,
} from '../regional/mathsCentreParts'
import { sheet, type P3 } from '../regional/placeParts'
import { level } from '../regional/places/plans/mathsBridge'

// Through the side glazing, the communal landings between each research
// pavilion and the central room. The survey of 2 September 2024 shows
// H and D from inside and labels both on the plan. All doors stay shut.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-a-central-core
// https://www.cms.cam.ac.uk/comfortable-design
type Wing = 'C' | 'D' | 'G' | 'H'
const iron = 'enamel:#343239',
  silver = 'metal:#d1ccbe',
  pane = 'plateGlass:#a4bbb4',
  paper = '#e4decf',
  tile = 'flags:#66584d',
  plaster = 'render:#ddd9ce',
  green = 'enamel:#298160'

// Intersections with the glass behind the eaves of A, in pavilion
// coordinates. The mapped outlines stop short of that wall. The end
// lights at D and G reach the curved frontage beyond the straight sides.
const ends: Record<Wing, Vec2> = {
  C: [15.304, 15.487],
  D: [15.052, 15.915],
  G: [15.518, 15.263],
  H: [14.859, 14.286],
}

export function linkWall(k: Kit, half: number, low: number) {
  for (const s of [-1, 1]) {
    const a = s < 0 ? -half : 4.04,
      b = s < 0 ? -4.04 : half
    coursed(k, a, b, [[s < 0 ? a : b - 2.05, s < 0 ? a + 2.05 : b]], low)
  }
  k.box(0, (low + 9.48) / 2, -0.064, 8.08, 10.12 - low, 0.128, plaster)
  ribbon(k, -half, half, 9.8, 11.3, [-4.75, -1.6, 1.6, 4.75])
  quad(k, -half, half, 11.3, 12, -0.06, panel)
}

function returnGlass(k: Kit, w: number, clear: boolean) {
  const a = -w / 2,
    b = w / 2,
    low = foot(k, a, b, 0.1) - 0.38,
    n = Math.ceil(w / 1.512)
  quad(k, a, b, low, level - 0.024, 0, glass)
  quad(k, a, b, level - 0.024, 8.19, 0, clear ? pane : glass)
  quad(k, a, b, 8.19, 8.999, 0, glass)
  for (let i = 0; i <= n; i++) k.box(a + (w * i) / n, (low + 9.08) / 2, 0.026, 0.061, 9.08 - low, 0.104, steel)
  for (const y of [level - 1.17, level - 0.2, level + 0.036, level + 1.04, 7.66, 8.19, 8.895])
    k.box(0, y, 0.026, w, 0.074, 0.102, steel)
  k.box(0, level - 0.128, 0.016, w, 0.197, 0.132, iron)
  // The guard rails stand clear of the long glass lights.
  for (const y of [0.35, 0.697, 1.023]) k.rod(a, level + y, -0.112, b, level + y, -0.112, 0.018, steel, 6)
  for (let i = 0; i <= n; i++)
    k.rod(a + (w * i) / n, level, -0.112, a + (w * i) / n, level + 1.025, -0.112, 0.02, steel, 6)
  k.box(0, 9.171, 0.25, w + 0.471, 0.298, 0.068, edge)
}

function landing(k: Kit, l: number, r: number, from: number, back: number) {
  const mid = (l + r) / 2,
    w = r - l,
    d = back - from,
    z = (from + back) / 2
  k.box(mid, level - 0.127, z, w, 0.247, d, concrete)
  k.box(mid, 9.155, z, w + 0.469, 0.314, d, zinc)
  k.box(mid, 8.967, z, w + 0.42, 0.074, d, timber)
  // Courses turn with the screen.
  const ring: P3[] = [
    [l, level, back],
    [r, level, back],
    [r, level, from],
    [l, level, from],
  ]
  const uv = ([x, , z]: P3): Vec2 => [2.88 * x, -3.21 * z]
  for (let i = 1; i <= 2; i++) {
    const a = ring[0],
      b = ring[i],
      c = ring[i + 1]
    k.tri(a, b, c, tile, [uv(a), uv(b), uv(c)])
  }
}

export function linkHall(k: Kit, [l, r]: [number, number, number], from: number, wing: Wing) {
  const [left, right] = ends[wing],
    a = l + 0.25,
    // D's eastern corner at 9.28 belongs to the notch in the main
    // roof. Its link ends at the preceding vertex of the outline.
    b = wing === 'D' ? 4.395 : r - 0.25,
    width = b - a,
    back = Math.max(left, right) + 0.15
  const h = wing === 'H',
    d = wing === 'D',
    clear = h || d
  landing(k, a, b, from, back)
  for (const s of [-1, 1]) {
    const x = s < 0 ? a : b,
      end = (s < 0 ? left : right) + 0.108
    k.at(x, 0, (end + from) / 2, (s * Math.PI) / 2, () => returnGlass(k, end - from, clear))
  }
  if (!clear) return
  k.box((a + b) / 2, 8.527, (back + from) / 2, width, 0.812, back - from, plaster)
  const x = h ? -3.175 : 3.145,
    z = h ? 13.945 : 13.744
  k.at(x, level, z, Math.PI, () => {
    screen(k, h, x - b, x - a)
    k.box(0, 0.009, 1.373, 2.205, 0.018, 2.723, 'matte:#b19e8f')
    bridgeRoom(k, h)
    if (h) chairs(k)
  })
}
// Both screens have a single leaf. On H the release and pull are
// left of the opening. On D the hinge side faces the outside light.
function screen(k: Kit, h: boolean, a: number, b: number) {
  const hand = h ? -1 : 1,
    x = hand * 0.527,
    pull = hand * (h ? 0.395 : 0.353)
  quad(k, a, b, 0.037, 2.561, 0, pane)
  for (const xx of [a + 0.034, -0.524, 0.524, b - 0.034]) k.box(xx, 1.278, 0, 0.079, 2.556, 0.114, iron)
  const near = h ? -1.65 : 1.663
  k.box(near, 1.279, 0, 0.055, 2.558, 0.106, iron)
  for (const y of [0.032, 2.507]) k.box((a + b) / 2, y, 0, b - a, 0.064, 0.109, iron)
  k.box(0, 2.158, 0.006, 1.027, 0.075, 0.115, iron)
  for (const x of [-0.443, 0.443]) k.box(x, 1.076, 0.009, 0.073, 2.086, 0.083, iron)
  for (const y of [0.083, 2.079]) k.box(0, y, 0.009, 0.879, 0.081, 0.082, iron)
  for (const y of [0.85, 1.46]) k.rod(pull, y, 0.047, pull, y, 0.121, 0.014, silver, 7)
  k.rod(pull, 0.85, 0.121, pull, 1.46, 0.121, 0.014, silver, 7)
  k.cyl(0.432 * hand, 1.533, 0.057, 0.021, 0.021, 0.009, paper, 9, Math.PI / 2)
  for (let i = -4; i <= 4; i++)
    for (const y of [0.891, 1.439])
      quad(k, i * 0.149 - 0.039, i * 0.149 + 0.039, y, y + 0.016, 0.011, '#bab9ae')
  k.box(x, 1.184, 0.062, 0.099, 0.099, 0.039, silver)
  k.cyl(x, 1.184, 0.087, 0.021, 0.021, 0.023, h ? paper : '#a75c4f', 10, Math.PI / 2)
  k.box(x, 1.089, 0.074, 0.095, 0.084, 0.062, green)
  k.box(x, 1.087, 0.11, 0.068, 0.021, 0.011, paper)
  if (h) {
    // Large H on the fixed light behind the two red chairs.
    for (const u of [-2.093, -1.274]) quad(k, u - 0.052, u + 0.052, 0.762, 1.975, 0.009, iron)
    quad(k, -2.041, -1.326, 1.324, 1.422, 0.009, iron)
    k.box(0.046, 2.243, 0.073, 0.327, 0.194, 0.047, paper)
    k.sign(0.046, 2.243, 0.099, 0.301, 0.149, 'EXIT ↓', '#146044', '#f0fff0', 0, { border: false })
    k.box(0.046, 2.477, 0.073, 0.027, 0.28, 0.023, silver)
  } else k.box(0.328, 2.105, 0.101, 0.269, 0.091, 0.122, silver)
  k.cyl(0, 2.529, 1.366, 0.097, 0.098, 0.018, 'light:#fff1d3', 10)
  extinguishers(k, h ? 0.836 : -0.861)
}

function extinguishers(k: Kit, x: number) {
  k.box(x, 0.061, 0.196, 0.438, 0.099, 0.311, '#574f4a')
  k.box(x, 0.341, 0.076, 0.411, 0.639, 0.039, '#574f4a')
  for (const s of [-1, 1]) {
    const u = x + 0.106 * s,
      red = 'enamel:#a11b1c'
    k.cyl(u, 0.343, 0.203, 0.082, 0.082, 0.468, red, 10)
    k.cyl(u, 0.597, 0.203, 0.042, 0.082, 0.055, red, 10)
    k.box(u, 0.636, 0.193, 0.126, 0.03, 0.038, steel)
    k.box(u, 0.417, 0.286, 0.091, 0.144, 0.009, '#d7c6a9')
    k.box(u, 0.665, 0.103, 0.161, 0.082, 0.011, '#e1d89c')
    k.box(u, 0.67, 0.112, 0.052, 0.061, 0.009, red)
  }
}

function chairs(k: Kit) {
  for (const x of [-1.519, -2.174]) {
    k.box(x, 0.425, 0.363, 0.518, 0.111, 0.463, 'matte:#bd2529')
    k.box(x, 0.733, 0.159, 0.564, 0.257, 0.069, 'matte:#aa1722')
    for (const s of [-1, 1]) {
      const u = x + s * 0.303
      for (const z of [0.151, 0.58]) k.cyl(u, 0.319, z, 0.013, 0.013, 0.638, silver, 6)
      k.box(u, 0.623, 0.365, 0.053, 0.054, 0.449, '#d29751')
    }
  }
  // The tallest pot stands next to the fire equipment.
  for (const [z, h] of [
    [0.553, 1.88],
    [1.074, 1.181],
    [1.535, 0.894],
  ]) {
    k.cyl(0.963, 0.144, z, 0.169, 0.111, 0.287, '#414b42', 8)
    k.cyl(0.963, 0.276, z, 0.146, 0.146, 0.033, '#523e31', 8)
    k.rod(0.963, 0.281, z, 0.941, h * 0.723, z - 0.023, 0.021, '#775737', 6)
    leafyShrub(k, [0.966, h * 0.421, z], h * 0.38, h * 0.61, foliage('#537646'), { cards: 26 })
  }
}
// Short section of the central room visible through the inner screen.
// One of the exposed concrete ribs slopes up to the roof beside each door.
function rib(k: Kit, h: boolean) {
  const sign = h ? -1 : 1
  k.at(h ? 0.125 : -0.884, 0, h ? -1.287 : -1.497, h ? 0 : 1.218, () => {
    const beam = h ? 1.861 : 1.749
    const shape: Vec2[] = [
      [-1.118, 0],
      [1.118, 0],
      [1.118, beam],
      [0.775, beam],
      [-0.659, 0.441],
      [-1.118, 0.441],
    ]
    const side = (z: number): P3[] => shape.map(([x, y]) => [x * sign, y, z])
    const near = side(0.166),
      far = side(-0.166)
    const stone = 'castConcrete:#bfb5a5'
    k.box(sign * 0.956, (beam + 2.633) / 2, 0, 0.401, 2.633 - beam, 0.426, stone)
    for (const index of [
      [0, 1, 2, 3, 4],
      [0, 4, 5],
    ]) {
      const face = index.map((i) => near[i]),
        back = index.map((i) => far[i])
      sheet(k, h ? face.reverse() : face, stone)
      sheet(k, h ? back : back.reverse(), stone)
    }
    for (let i = 1; i < near.length; i++) {
      const strip = [near[i - 1], far[i - 1], far[i], near[i]]
      sheet(k, h ? strip.reverse() : strip, stone)
    }
  })
}
function bridgeRoom(k: Kit, h: boolean) {
  const l = h ? -4.952 : -1.241,
    r = h ? 4.042 : 6.851,
    mid = (l + r) / 2,
    w = r - l,
    end = h ? 4.717 : 5.714,
    start = h ? 1.058 : 2.32
  k.box(mid, -0.052, -(end + start) / 2, w, 0.103, end - start + 0.021, tile)
  k.box(mid, 2.681, -(end + 0.681) / 2, w, 0.18, end - 0.622, timber)
  k.box(mid, 1.326, -end, w, 2.663, 0.084, plaster)
  for (const x of [l, r]) k.box(x, 1.332, -(end + start) / 2, 0.107, 2.676, end - start + 0.106, glass)
  rib(k, h)
  // Timber disc and table behind the nearer jamb.
  const x = h ? 2.883 : 1.432,
    z = h ? -2.839 : -1.698
  k.cyl(x, 2.432, z, 1.029, 1.029, 0.053, '#876344', 16)
  k.cyl(x, 2.404, z, 0.088, 0.088, 0.028, 'light:#ffe5b4', 8)
  k.cyl(x, 2.532, z, 0.016, 0.016, 0.187, iron, 6)
  k.box(x, 0.752, z, 1.212, 0.038, 0.831, '#d8cbb1')
  for (const dx of [-0.51, 0.51])
    for (const dz of [-0.314, 0.314]) k.cyl(x + dx, 0.372, z + dz, 0.023, 0.023, 0.744, silver, 6)
  k.cyl(x - 0.072, 0.824, z + 0.149, 0.068, 0.046, 0.109, paper, 8)
  k.box(x - 0.027, 0.783, z + 0.179, 0.479, 0.019, 0.419, '#344461')
  for (const s of [-1, 1]) {
    const u = x + s * 0.632
    k.box(x, 0.424, z + s * 0.63, 0.432, 0.048, 0.417, '#ce9e6a')
    k.box(x, 0.682, z + s * 0.811, 0.452, 0.178, 0.04, '#dda86b')
    for (const dx of [-0.181, 0.181]) {
      k.cyl(x + dx, 0.373, z + s * 0.795, 0.015, 0.015, 0.744, silver, 5)
      k.cyl(x + dx, 0.207, z + s * 0.465, 0.015, 0.015, 0.414, silver, 5)
    }
    k.box(u, 1.153, -end + 0.143, 0.967, 0.897, 0.17, h ? '#344977' : '#927655')
  }
  if (!h) {
    k.box(0.022, 0.009, -0.408, 0.917, 0.018, 0.796, 'grate:#a19383')
    k.box(1.635, 0.166, -0.19, 2.016, 0.228, 0.149, steel)
    k.cyl(2.142, 1.326, -3.873, 0.98, 0.98, 2.653, steel, 16)
    for (const y of [0.751, 1.304, 1.857, 2.402]) k.cyl(2.142, y, -3.873, 0.993, 0.993, 0.021, iron, 16)
  }
}
