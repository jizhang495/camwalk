import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { stripe } from '../madingleyRoad'
import { slatBench } from '../matthewsGroundParts'
import { meshFence } from '../newStreetWorksParts'
import { ironFence, stand } from '../parkerFurniture'
import { piecesTree } from '../piecesTrees'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { tiled } from '../stationRoadParts'
import {
  bed,
  benches,
  bins,
  collegeWall,
  copper,
  courts,
  gate,
  lamps,
  mesh,
  meshHigh,
  nets,
  play,
  railing,
  shrubs,
  slide,
  surface,
  swings,
  wallHigh,
  yard,
  walk,
  type Bin,
} from './plans/miltonsWalk'

// The photographs stand in plans/miltonsWalk.ts.
const black = 'enamel:#1d2022',
  red = 'enamel:#b8332b',
  line = 'marking:#e4e3dc'
const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

/** Lines of one court: both side lines, service boxes and the short centre marks. */
function court(k: Kit, [a, b, c, d]: (typeof courts)[number]) {
  const at = (u: number, v: number) => mix(mix(a, b, u), mix(d, c, u), v)
  const inner = 1.37 / 10.97,
    service = 5.485 / 23.77
  terrain(k, () => {
    const draw = (p: Vec2, q: Vec2, wide = 0.06) => stripe(k, [p, q], 0, wide, line)
    for (const u of [0, inner, 1 - inner, 1]) draw(at(u, 0), at(u, 1))
    for (const v of [0, 1]) draw(at(0, v), at(1, v), 0.09)
    for (const v of [service, 1 - service]) draw(at(inner, v), at(1 - inner, v))
    draw(at(0.5, service), at(0.5, 1 - service))
  })
}
function net(k: Kit, [a, b]: [Vec2, Vec2]) {
  const wide = Math.hypot(b[0] - a[0], b[1] - a[1])
  along(k, [a, b], 20, () => {
    for (const s of [-1, 1]) k.cyl((s * wide) / 2, 0.52, 0, 0.04, 0.04, 1.1, black, 8)
    k.box(0, 0.95, 0, wide, 0.06, 0.02, '#e9e8e2')
    k.box(0, 0.12, 0, wide, 0.02, 0.012, '#23272a')
    for (let i = 1; i < 9; i++) k.box(0, 0.12 + i * 0.092, 0, wide, 0.008, 0.006, '#2a2e30')
    const n = Math.round(wide / 0.16)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * wide, 0.52, 0, 0.007, 0.8, 0.006, '#2a2e30')
  })
}
/** Four-wheeled container with a sloping lid. */
function container(k: Kit, { at, yaw, tint }: Bin) {
  stand(k, at, yaw, () => {
    k.box(0, 0.68, 0, 1.18, 0.86, 0.86, tint)
    k.box(0, 0.3, 0, 1.02, 0.18, 0.72, tint)
    k.box(0, 1.1, 0.02, 1.26, 0.06, 0.98, tint)
    k.box(0, 1.2, -0.05, 1.22, 0.05, 0.92, '#23282b', 0.17)
    for (const s of [-1, 1]) {
      k.box(s * 0.605, 1.18, -0.06, 0.03, 0.14, 0.86, tint)
      k.rod(s * 0.66, 0.95, -0.3, s * 0.66, 0.95, 0.3, 0.022, '#23282b', 6)
      for (const t of [-1, 1]) k.cyl(s * 0.45, 0.1, t * 0.32, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
    }
    k.box(0, 0.8, 0.436, 0.4, 0.26, 0.006, '#e6e6df')
  })
}
/** Slim grey column with a black lantern. */
function lamp(k: Kit, at: Vec2) {
  stand(k, at, 0, () => {
    k.cyl(0, 0.55, 0, 0.07, 0.08, 1.3, 'metal:#8d9294', 10)
    k.cyl(0, 2.75, 0, 0.038, 0.05, 3.3, 'metal:#8d9294', 10)
    k.cyl(0, 4.45, 0, 0.06, 0.09, 0.12, black, 10)
    k.cyl(0, 4.68, 0, 0.17, 0.12, 0.36, '#e9e5d3', 8)
    k.cyl(0, 4.92, 0, 0.08, 0.23, 0.14, black, 8)
    for (let i = 0; i < 4; i++) {
      const t = (i * Math.PI) / 2 + 0.4
      k.rod(
        0.12 * Math.cos(t),
        4.5,
        0.12 * Math.sin(t),
        0.18 * Math.cos(t),
        4.86,
        0.18 * Math.sin(t),
        0.012,
        black,
        4
      )
    }
  })
}
/** Red steel frame with two seats on chains. */
function swingFrame(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.rod(-1.6, 2.2, 0, 1.6, 2.2, 0, 0.05, red, 8)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) k.rod(s * 1.7, -0.03, t * 0.85, s * 1.55, 2.2, 0, 0.042, red, 8)
      k.rod(s * 1.63, 1.05, -0.42, s * 1.63, 1.05, 0.42, 0.028, red, 6)
      for (const t of [-1, 1])
        k.rod(s * 0.72 + t * 0.2, 2.2, 0, s * 0.72 + t * 0.2, 0.52, 0, 0.008, '#8d9294', 4)
      k.box(s * 0.72, 0.5, 0, 0.44, 0.04, 0.19, '#1c1e20')
    }
  })
}
function slideTower(k: Kit, at: Vec2, yaw: number) {
  const blue = 'enamel:#2c5fa8'
  stand(k, at, yaw, () => {
    for (const s of [-1, 1]) for (const z of [-1.1, -0.2]) k.cyl(s * 0.42, 0.98, z, 0.045, 0.045, 2, red, 8)
    k.box(0, 1.2, -0.65, 0.84, 0.05, 0.9, '#5d6366')
    for (const s of [-1, 1]) {
      k.box(s * 0.42, 1.55, -0.65, 0.03, 0.55, 0.86, blue)
      k.rod(s * 0.3, 1.36, -0.2, s * 0.3, 0.4, 1.6, 0.03, blue, 6)
      k.rod(s * 0.26, 1.2, -1.1, s * 0.26, 0, -1.55, 0.025, red, 6)
    }
    k.box(0, 0.76, 0.7, 0.58, 0.025, Math.hypot(1.8, 0.96), 'metal:#c7cbcc', Math.atan2(0.96, 1.8))
    for (let i = 1; i < 5; i++) k.box(0, i * 0.25, -1.1 - 0.45 * (1 - i / 5), 0.52, 0.03, 0.06, red)
  })
}

const place: Place = {
  *paint(k) {
    tiled(k, yard, -0.012, 'asphalt:#a99f93')
    tiled(k, walk, -0.013, 'asphalt:#a99f93')
    tiled(k, surface, -0.012, 'asphalt:#7d8488')
    tiled(k, play, -0.012, 'matte:#4f7d69')
    pave(k, bed, -0.02, 'aggregate:#5d4d3f')
    yield
    along(k, collegeWall, 2.6, (size, i, last) => {
      k.box(0, wallHigh / 2 - 0.2, 0, size + 0.02, wallHigh + 0.4, 0.4, 'stock:#b9ab93')
      k.box(0, 0.12, 0, size + 0.02, 0.5, 0.47, 'stock:#a3967f')
      k.box(0, wallHigh + 0.02, 0, size + 0.02, 0.1, 0.5, 'stock:#9c907c')
      k.box(0, wallHigh + 0.1, 0, size + 0.02, 0.09, 0.36, 'stock:#9c907c')
      if (last || i % 5 === 0)
        k.box(size / 2 - 0.2, wallHigh / 2 - 0.15, 0.03, 0.46, wallHigh + 0.24, 0.5, 'stock:#aea08a')
    })
    yield
    for (const rail of railing) {
      ironFence(k, rail)
      yield
    }
    for (const one of courts) court(k, one)
    for (const one of nets) net(k, one)
    yield
    for (let i = 1; i < mesh.length; i++) {
      meshFence(k, mesh.slice(i - 1, i + 1), meshHigh, black, '#33383a')
      yield
    }
    // The gate stands open against the mesh.
    stand(k, gate[0], 1.3, () => {
      for (const y of [0.12, 1.05, 2]) k.box(0.68, y, 0, 1.36, 0.05, 0.05, black)
      for (const x of [0.02, 1.34]) k.box(x, 1.06, 0, 0.05, 1.94, 0.05, black)
    })
    shrubs.forEach(([x, z, size], i) => shrub(k, x, z, size, ['#4f7038', '#5f7f43', '#6d7f4c'][i % 3]))
    yield
    lamps.forEach((p) => lamp(k, p))
    bins.forEach((bin) => container(k, bin))
    for (const [at, yaw] of swings) swingFrame(k, at, yaw)
    slideTower(k, ...slide)
    for (const [at, yaw] of benches) slatBench(k, at, yaw)
    yield
    // N Chadwick, 28 July 2023, https://www.geograph.org.uk/photo/7866473
    // The burgundy crown lines up with the west tree of the pair beside
    // the fence. The EA peak is 18.9 m. Summer spread and species uncertain.
    piecesTree(k, {
      at: copper,
      height: 19.4,
      clear: 4.6,
      radius: 9.1,
      girth: 0.35,
      colours: ['#603840', '#573542', '#693c46', '#533542'],
    })
  },
}
export default place
