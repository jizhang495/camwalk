import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, merge, plot, type Edge, type Yard } from '../../yardPlan'
import { homes, links, plots, utility } from '../../ploughmanGardens'

export const flats = ['w694358302', 'w694358301']
export const studios = ['w860629811', 'w694358303']

// Origin at the corner of the gallery, facing the square. Positive
// depth runs from the four-storey wall towards the play surface.
export const galleryWidth = 8.362
export const reach = 1.196
export const yaw = Math.atan2(13.1, 23)
export const at = frameAt([-949.2, 4169.3], yaw)
const paving: NonNullable<Yard['paving']> = []
const shrubs: NonNullable<Yard['shrubs']> = []
const edges: Edge[] = []
export const low: Edge[] = []
const stone = 'flags:#cec7b9'
const lawn = 'grass:#839552'
function bed(x: number, z: number, w: number, d: number, finish: string, y = -0.032) {
  paving.push({ ring: plot(at(x, z), yaw, w, d), finish, y })
}
function rail(a: Vec2, b: Vec2) {
  low.push({ kind: 'rails', line: [a, b], height: 0.944, tint: 'castConcrete:#c2b7a2' })
}

// Keep the routes through to the Deacon Drive paths open on all four
// sides. The reverse view at 239 shows the gated return, two swing
// seats, low play equipment and a curving stripe in the surface.
function garden() {
  bed(10.183, 21.266, 27.842, 31.417, lawn)
  bed(8.508, 21.476, 24.068, 13.316, stone, -0.021)
  bed(2.76, 31.148, 12.296, 6.015, stone, -0.021)
  bed(3.267, 24.265, 7.621, 15.247, 'asphalt:#39383d', -0.008)
  bed(7.792, 29.625, 1.387, 4.521, 'asphalt:#39383d', -0.008)
  // Curves are laid as short quads, following the slope.
  for (let j = 0; j < 18; j++) {
    const p = (i: number, r: number) => {
      const t = -1.856 + i * 0.223
      return at(2.379 + Math.cos(t) * r, 27.12 + Math.sin(t) * r)
    }
    paving.push({
      ring: [p(j, 3.164), p(j, 3.948), p(j + 1, 3.948), p(j + 1, 3.164)],
      finish: 'asphalt:#529b89',
      y: 0.001,
    })
  }
  bed(13.099, 21.997, 12.019, 10.718, 'asphalt:#39383d', -0.008)
  bed(10.819, 21.997, 1.791, 10.708, 'asphalt:#529b89', 0.001)
  bed(18.752, 21.997, 0.683, 10.708, 'asphalt:#4b8aa0', 0.001)
  bed(19.107, 12.097, 2.685, 5.444, stone, -0.021)
  bed(22.262, 19.909, 3.571, 1.95, stone, -0.021)
  bed(6.754, 35.621, 19.55, 2.47, 'grass:#819249', -0.018)
  // The gate opens onto a separate approach inside the railings.
  // The side paths continue through the planted margins.
  rail(at(-3.638, 14.843), at(17.762, 14.843))
  rail(at(20.682, 9.433), at(20.682, 18.937))
  rail(at(20.682, 20.932), at(20.682, 27.901))
  rail(at(20.682, 27.901), at(8.947, 27.901))
  rail(at(8.947, 27.901), at(8.947, 34.183))
  rail(at(8.947, 34.183), at(0.418, 34.183))
  rail(at(-2.642, 34.183), at(-3.638, 34.183))
  rail(at(-3.638, 34.183), at(-3.638, 22.816))
  rail(at(-3.638, 20.743), at(-3.638, 14.843))
  // Gate shown open, with more than two metres left on the approach.
  low.push({
    kind: 'rails',
    line: [at(-2.642, 34.183), at(-2.114, 32.511)],
    height: 1.122,
    depth: 0.093,
    tint: 'enamel:#ab2520',
  })
  edges.push({ kind: 'privet', line: [at(3.714, 14.416), at(16.942, 14.416)], height: 0.914, tint: '#708b31' })
  for (const x of [4.496, 5.299, 7.204, 8.716, 10.129, 10.789, 12.629, 13.432, 14.817, 15.348, 16.942])
    shrubs.push([...at(x, 14.095), 0.913 + (x % 1) * 0.487, x % 1 > 0.5 ? '#607936' : '#829332'])
  for (const z of [
    10.31, 11.11, 12.294, 13.494, 14.97, 15.79, 17.39, 18.033, 21.899, 22.796, 23.533, 25.964, 26.607,
  ])
    shrubs.push([
      ...at(21.436 + (z % 1) * 0.415, z),
      0.817 + (z % 1) * 0.411,
      z % 1 > 0.45 ? '#677937' : '#809343',
    ])
}

function aprons() {
  bed(13.061, 1.54, 26.919, 3.139, stone)
  bed(-2.913, -10.097, 5.918, 26.135, lawn)
  bed(-2.969, -10.112, 1.73, 26.077, stone, -0.017)
  bed(-1.005, -10.8, 2.151, 2.83, stone, -0.017)
  bed(28.284, 20.585, 3.971, 25.816, stone)
  bed(42.736, 20.608, 3.732, 25.513, stone)
  bed(37.196, 35.018, 14.625, 4.95, lawn)
  for (const [x, w] of [
    [0.026, 8.241],
    [12.13, 3.932],
    [18.865, 7.453],
  ]) {
    rail(at(x, 2.078), at(x + w, 2.078))
    bed(x + w / 2, 1.672, w, 0.888, 'aggregate:#8e7852', -0.014)
    for (let i = 0.348; i < w; i += 0.827)
      shrubs.push([...at(x + i, 1.657), 0.546 + (i % 1) * 0.316, '#75853b'])
  }
  for (const z of [9.143, 17.064, 24.391]) {
    bed(28.014, z + 3.255, 1.881, 6.454, 'aggregate:#907755', -0.018)
    for (let i = 0; i < 8; i++)
      shrubs.push([
        ...at(27.949 + 0.303 * Math.sin(i), z + 0.44 + i * 0.799),
        0.828 + 0.181 * Math.cos(i),
        '#6e873b',
      ])
  }
  for (const z of [-43.551, -29.874]) bed(23.622, z, 1.961, 5.675, 'herringbone:#afa79b')
}

garden()
aprons()

export const seat = at(19.632, 12.183)
export const hoop = at(13.236, 18.083)
export const swing = at(4.14, 26.857)
export const spring = at(1.014, 24.834)
export const spinner = at(0.477, 29.583)
export const yards = merge({ paving, edges, shrubs }, homes)
const { solids, walls } = guards({ ...yards, edges: [...(yards.edges ?? []), ...low] })
for (const { n, ring, roof } of links)
  solids.push(['garage-' + n, ring, roof === 'flat' ? 5.511 : roof === 'hip' ? 6.57 : 6.733])
solids.push(['gallery', plot(at(galleryWidth / 2, reach / 2), yaw, galleryWidth, reach), 11.884])
solids.push(['bench', plot(seat, yaw, 0.512, 2.459), 0.486])
solids.push(['loop', plot(hoop, yaw, 1.171, 0.534), 1.494])
for (const end of [-1, 1]) {
  solids.push(['swing-frame-' + end, plot(at(4.14, 26.857 + end * 1.734), yaw, 2.168, 0.147), 2.179])
  solids.push(['swing-seat-' + end, plot(at(4.14, 26.857 + end * 0.813), yaw, 0.397, 0.613), 2.132])
}
solids.push(['spring', plot(spring, yaw, 0.438, 1.162), 0.913])
solids.push(['spinner', plot(spinner, yaw, 0.873, 0.553), 0.692])
export const trees = [
  [12.487, 8.889, 7.753, 2.154],
  [22.169, 22.217, 6.572, 2.255],
  [3.144, 32.415, 5.593, 1.891],
  [-4.888, -17.937, 4.381, 1.333],
  [6.193, 36.033, 4.218, 1.138],
  [15.862, 36.038, 4.675, 1.311],
].map(([x, z, h, w]) => ({ p: at(x, z), h, w }))

export default {
  bounds: [-967, 4014, -854, 4205],
  homes: [...flats, ...studios, ...plots.map((p) => p[0]), utility],
  walls,
  solids,
  trees: trees.map(({ p: [x, z], h, w }) => [x, z, h, w]),
} satisfies PlacePlan
