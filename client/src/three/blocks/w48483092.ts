import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { panel } from '../wallPanel'
import { door, downpipe, pierced, sectional, type Opening } from '../regional/ironworksParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'

// Unit 11, Beehive Centre. Looking NW from the car park in December 2022:
// https://www.geograph.org.uk/photo/7371252
// https://retaildesignblog.net/2020/10/26/porcelanosa-premium-showroom/
// Timber facing and full-height glazing at the stepped entrance. The map
// records the round roof. Use the EA 7.1–8.7 m range across its 22 m span.
// Approximate curve, vertical joints, sample stock and service elevations.
const eaves = 7.1,
  ridge = 8.7,
  oak = 'matte:#946b4b',
  metal = 'metal:#90999b',
  iron = 'metal:#353c40'
const grain = ['#815f44', '#ad8360', '#966c4e', '#885f45', '#a67b56']

// Run transverse sections through each actual change of width, including
// both small returns, so the barrel and edge flashings meet the wall heads.
function barrel(k: Kit, points: Vec2[]) {
  const [x, z] = points[9],
    [X, Z] = points[0]
  const length = Math.hypot(X - x, Z - z)
  const stations = points.map(([u, v]) => Math.max(0, ((u - x) * (Z - z) - (v - z) * (X - x)) / length))
  stations[0] = stations[9] = 0
  const depth = Math.max(...stations)
  const cuts = [
    ...new Set([...stations, ...Array.from({ length: 15 }, (_, i) => (depth * (i + 1)) / 16)]),
  ].sort((a, b) => a - b)
  const height = (s: number) => eaves + 4 * (ridge - eaves) * (s / depth) * (1 - s / depth)
  for (let j = 1; j < cuts.length; j++) {
    const lo = cuts[j - 1],
      hi = cuts[j],
      mid = (lo + hi) / 2
    const front: P3[] = [],
      back: P3[] = []
    points.forEach(([u, v], i) => {
      const next = (i + 1) % points.length,
        [a, b] = points[next]
      const p = stations[i],
        q = stations[next]
      if (mid <= Math.min(p, q) || mid >= Math.max(p, q)) return
      const at = (s: number): P3 => [
        u + ((a - u) * (s - p)) / (q - p),
        height(s),
        v + ((b - v) * (s - p)) / (q - p),
      ]
      const left = p < q,
        f = at(lo),
        r = at(hi)
      front[left ? 1 : 0] = f
      back[left ? 1 : 0] = r
      const [A, B] = left ? [f, r] : [r, f]
      sheet(k, [[A[0], eaves, A[2]], [B[0], eaves, B[2]], B, A], i < 3 ? oak : metal)
      k.rod(...A, ...B, 0.085, iron, 6)
    })
    sheet(k, [front[0], front[1], back[1], back[0]], metal)
  }
}

// Full-height display with real shelf depth behind a single glass layer.
// Keep the two central leaves clear of the tile stands.
function showroom(k: Kit, w: number, h: number, d: number) {
  const pane = d - 0.12,
    cols = 8,
    step = w / cols
  panel(k, 0, h / 2, 0, w, h, 'matte:#ccc3b3')
  k.box(0, 0.037, d / 2, w, 0.07, d, 'stone:#d3cdc3')
  k.box(0, h - 0.04, d / 2, w, 0.08, d, 'matte:#e9e3d7')
  const samples = ['stone:#b7ad97', 'matte:#595652', 'stone:#d7d4cb', 'matte:#675747']
  for (let j = 0; j < cols; j++) {
    const x = (j + 0.5 - cols / 2) * step
    if (j === 3 || j === 4) {
      panel(k, x, 1.23, 0.045, step - 0.03, 2.36, 'glass:#45474a')
      k.box(x * 0.24, 1.15, pane + 0.09, 0.032, 0.88, 0.092, metal)
    } else {
      k.box(x, 0.29, 0.41, step - 0.1, 0.48, 0.65, 'matte:#b3a897')
      for (let t = 0; t < 2; t++) {
        k.box(x + (t - 0.5) * step * 0.43, 1.31, 0.43, step * 0.41, 1.58, 0.067, samples[(j + t) % 4], -0.14)
      }
      panel(k, x, 3.62, 0.028, step * 0.88, 1.83, samples[(j + 2) % 4])
    }
    k.box(x - step / 2, h / 2, pane, 0.072, h, 0.11, iron)
  }
  k.box(w / 2, h / 2, pane, 0.072, h, 0.11, iron)
  for (const y of [0.06, 2.46, h - 0.05]) k.box(0, y, pane, w, 0.084, 0.125, iron)
  panel(k, 0, h / 2, pane - 0.035, w, h, 'plateGlass:#a1b8c2')
}

const model: BuildingDetail = {
  id: 'w48483092',
  name: 'Porcelanosa',
  view: [1865.2, -378.62, 1853.7, -391.2, 3.96],
  wall: oak,
  roof: metal,
  eaves,
  roofRise: 1.6,
  mass(k, site: Feature) {
    if (site.points.length !== 10) return false
    barrel(k, site.points)
    walls(k, site, eaves, (f, base, i) => {
      const { w } = f,
        half = w / 2,
        publicFace = i <= 2,
        entrance = i === 2
      const foot = Math.max(-0.065, threshold(k, site, f, 0) + 0.03)
      const holes: Opening[] = []
      if (entrance)
        holes.push({
          x: 0,
          y: foot,
          w: 10.66,
          h: 5.82 - foot,
          plain: true,
          deep: 1.44,
          lining: iron,
          fill: showroom,
        })
      if (i === 6) holes.push({ x: 0, y: foot, w: 3.88, h: 3.68, plain: true, fill: sectional('#6a6f6e') })
      if (i === 3 || i === 9)
        holes.push({
          x: i === 9 ? -11.3 : 10.7,
          y: foot,
          w: 1.16,
          h: 2.24,
          plain: true,
          fill: door('#515a5c', iron),
        })
      pierced(k, [-half, half], [base, eaves], publicFace ? oak : metal, holes)
      if (publicFace) {
        const n = Math.round(w / 0.19),
          pitch = w / n
        for (let j = 0; j < n; j++) {
          const x = (j + 0.5) * pitch - half
          const bottom = entrance && Math.abs(x) < 5.44 ? 5.82 : base
          panel(k, x, (eaves + bottom) / 2, 0.016, pitch - 0.018, eaves - bottom, grain[j % grain.length])
        }
        if (entrance) {
          k.sign(0, 6.49, 0.055, 9.85, 0.91, 'PORCELANOSA', 'transparent', '#f3f1e9', 0, {
            font: 'Arial',
            height: 0.96,
            tracking: 0.19,
            border: false,
            raised: true,
          })
          k.box(0, 5.84, 0.27, 11.08, 0.105, 0.75, iron)
        } else if (i === 0) {
          k.sign(0, 5.66, 0.055, 8.24, 0.54, 'TILES   KITCHENS   BATHROOMS', 'transparent', '#f0ede5', 0, {
            font: 'Arial',
            height: 0.92,
            tracking: 0.035,
            border: false,
          })
        }
      } else {
        for (let j = 1; j < Math.floor(w / 1.38); j++) {
          const x = -half + j * 1.38
          if (holes.some((o) => Math.abs(o.x - x) < o.w / 2 + 0.04)) continue
          panel(k, x, (eaves + base) / 2, 0.012, 0.038, eaves - base, 'metal:#697477')
        }
        k.box(0, eaves - 0.047, 0.053, w + 0.08, 0.13, 0.16, iron)
        if (i === 9 || i === 3) {
          for (const s of [-1, 1]) downpipe(k, s * (half - 0.47), base, eaves - 0.18, iron)
          for (const x of [-5.6, 0, 5.6]) {
            panel(k, x, 5.18, 0.034, 3.43, 0.95, 'metal:#475253')
            for (let j = 0; j < 5; j++) panel(k, x, 4.84 + j * 0.17, 0.046, 3.23, 0.06, metal)
          }
        }
      }
    })
    return true
  },
}
export default model
