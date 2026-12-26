import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { onEdge, onFront, opening, wall, type Bands } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { black, datum, paintBlock, railing, storeys, white } from '../regional/robertsFlats'
import { fazeley } from '../regional/robertsFlatsPlan'
import type { BuildingDetail } from './types'

// Fazeley House, eight pairs of council flats on the green behind East Road, with the open stair and
// flat canopy at the corner where the deck of Amblecote joins. See ../regional/robertsFlats for both.
// The stair is in https://www.geograph.org.uk/photo/6671284 (2019) and
// https://www.geograph.org.uk/photo/7826237 (N Chadwick, 16 July 2023).
// The yard gates are in https://www.geograph.org.uk/photo/1624126 (18 December 2009).
// What stands below the landing is not visible in them. The brick store there is an estimate.
const bricks = coat('gault:#a98f5b'),
  brick: Bands = [[99, bricks]]
const cap = '#8f7b58',
  tread = '#a5a39b'
const [west, gable, south, north] = [-2.02, fazeley.start, -3.02, -10.62]

const model: BuildingDetail = {
  id: 'w3987107',
  name: 'Fazeley House',
  view: [1204, -142, 1198, -157, 4.4],
  mass(k, site) {
    const lift = datum - foundationLevel(site)
    onFront(k, site, 1, (s) => {
      const ground = (x: number, z: number) => s.grade(x, z) - lift
      k.at(0, lift, 0, 0, () => {
        paintBlock(k, s, {
          ...fazeley,
          ground: (x, side) => ground(x, side === 'windows' ? -0.6 : -11),
          open: true,
        })
        // Yards of the ground-floor flats: a wall with one boarded gate to each.
        const gates = Array.from({ length: 8 }, (_, i) => {
          const x = gable + 4.62 * (i + (i % 2 ? 0.84 : 0.16))
          return opening(x, 0.92, -1.1, 1.62, 0.12)
        })
        wall(k, s, [gable, -0.12], [39.8, -0.12], { tops: 1.8, bands: brick, ops: gates.map((g) => ({ ...g, x: g.x - gable })), base: -1.25 }, (w) => {
          for (const g of gates) {
            const x = g.x - gable,
              low = Math.max(-1.05, ground(g.x, 0.3) + 0.03)
            sheet(k, x - 0.46, x + 0.46, -1.1, 1.62, -0.1, '#3c2f28')
            for (let i = 0; i < 6; i++) k.box(x - 0.38 + i * 0.152, (low + 1.56) / 2, -0.075, 0.14, 1.56 - low, 0.03, i % 2 ? '#46372e' : '#4d3d33')
            k.box(x + 0.34, low + 1, -0.05, 0.05, 0.12, 0.03, black)
          }
          k.box(w / 2, 1.83, -0.11, w, 0.07, 0.27, cap)
        })
        k.box((gable + 39.8) / 2, 0.27, -0.35, 39.8 - gable, 3.05, 0.02, cap)
        for (let i = 0; i <= 8; i++) k.box(Math.min(39.72, gable + 4.62 * i), 0.27, -0.72, 0.11, 3.05, 0.98, '#9a8354')
        wall(k, s, [gable, -1.25], [gable, -0.12], { tops: 1.8, bands: brick, base: -1.25 })
        wall(k, s, [39.8, -0.12], [39.8, -1.25], { tops: 1.8, bands: brick, base: -1.25 })
        stair(k, s, ground)
      })
    })
    return true
  },
}

function stair(k: Parameters<typeof railing>[0], s: Parameters<typeof wall>[1], ground: (x: number, z: number) => number) {
  const deck = storeys.deck,
    inner = -0.6,
    landing = -4.3
  // Landing and link along the end wall.
  k.box((west + gable) / 2, deck - 0.13, (south + landing) / 2, gable - west, 0.24, south - landing, '#a7a69e')
  k.box((inner + gable) / 2, deck - 0.13, (landing + north) / 2, gable - inner, 0.24, landing - north, '#a7a69e')
  const edges: [Vec2, Vec2][] = [
    [[gable, north], [inner, north]],
    [[inner, north], [inner, landing]],
    [[west, landing], [west, south]],
    [[0.36, south], [gable, south]],
  ]
  for (const [p, q] of edges)
    onEdge(k, p, q, (w) => {
      railing(k, w, deck)
      k.box(w / 2, deck - 0.14, 0.02, w, 0.34, 0.09, white)
    })
  // One straight flight with white fronts to the steps.
  const foot = Math.min(1.4, ground((west + inner) / 2, north) + 0.04),
    count = 24,
    run = (landing - north - 0.1) / (count - 1),
    rise = (deck - foot) / count,
    x = (west + inner) / 2,
    wide = inner - west - 0.1
  for (let i = 0; i < count - 1; i++) {
    const y = foot + (i + 1) * rise,
      z = north + 0.1 + (i + 0.5) * run
    k.box(x, y - 0.05, z, wide, 0.1, run + 0.02, tread)
    k.box(x, y - rise / 2, z - run / 2 - 0.005, wide + 0.04, rise + 0.03, 0.04, white)
    for (const t of [west + 0.05, inner - 0.07]) k.box(t, y - 0.16, z, 0.08, 0.4, run + 0.02, white)
  }
  const [z0, z1] = [north + 0.1, landing]
  for (const t of [west + 0.04, inner - 0.06])
    for (const h of [0.95, 0.82, 0.12]) k.rod(t, foot + h + rise, z0, t, deck + h, z1, 0.022, black, 5)
  for (let i = 0; i <= 38; i++) {
    const f = i / 38,
      y = foot + rise + f * (deck - foot - rise)
    for (const t of [west + 0.04, inner - 0.06]) k.box(t, y + 0.5, z0 + f * (z1 - z0), 0.014, 0.8, 0.014, black)
  }
  // Brick store and the brick core that carries the canopy.
  const door = opening(1.2, 0.9, Math.max(-0.2, ground(1.2, north) + 0.04), 2.35 + Math.max(0, ground(1.2, north)), 0.15)
  const room: Vec2[] = [
    [gable, -10.2],
    [inner + 0.12, -10.2],
    [inner + 0.12, -3.4],
    [gable, -3.4],
  ]
  for (let i = 0; i < 3; i++)
    wall(k, s, room[i], room[i + 1], { tops: deck - 0.24, bands: brick, ops: i ? [] : [door], base: -1.25 }, () => {
      if (i) return
      sheet(k, door.x - 0.45, door.x + 0.45, door.low, door.top, -0.13, '#2f4a3c')
      k.box(door.x + 0.3, door.low + 1, -0.1, 0.04, 0.14, 0.05, 'metal:#b9b5a8')
    })
  // The end of the first recess, below the deck.
  wall(k, s, [gable, -8.7], [gable, -10.2], { tops: deck - 0.24, bands: brick, base: -1.25 })
  const core: Vec2[] = [
    [gable, -8.3],
    [0.95, -8.3],
    [0.95, -5.2],
    [gable, -5.2],
  ]
  for (let i = 0; i < 3; i++) wall(k, s, core[i], core[i + 1], { tops: 7.46, bands: brick, base: deck - 0.02 })
  // Flat canopy: felt over a white board with a black edge, on thin iron posts.
  const [l, r, f, b] = [west - 0.22, gable + 0.02, south + 0.1, north - 0.28]
  const at = (y: number, h: number, out: number, tint: string) => k.box((l + r) / 2, y, (f + b) / 2, r - l + 2 * out, h, f - b + 2 * out, tint)
  k.box((l + r) / 2 + 0.0, 7.56, (f + b) / 2, r - l - 0.1, 0.2, f - b - 0.1, '#d9d6cb')
  at(7.57, 0.17, 0, white)
  at(7.685, 0.07, 0.03, black)
  const posts: Vec2[] = [
    ...[north + 0.02, -8.7, -6.8, -4.9, south - 0.04].map((z): Vec2 => [west + 0.02, z]),
    ...[-0.5, 1.2].map((x0): Vec2 => [x0, north + 0.02]),
    [gable - 0.1, north + 0.02],
    ...[-0.5, 1.2, gable - 0.1].map((x0): Vec2 => [x0, south - 0.04]),
    [inner - 0.02, -6.4],
    [inner - 0.02, -8.5],
  ]
  for (const [px, pz] of posts) {
    const low = px < inner - 0.1 && pz < landing ? -1.1 : deck - 0.3
    k.box(px, (low + 7.5) / 2, pz, 0.075, 7.5 - low, 0.075, black)
  }
}
export default model
