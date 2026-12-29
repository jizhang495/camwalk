import { rng } from '../../../art/pixel'
import { city, type Vec2 } from '../../../geo'
import { clareBank } from '../../clareBankPlan'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub, type Foliage } from '../../plants'
import { length } from '../../roadPlan'
import { broadTree } from '../castleEndTrees'
import type { Place } from '../placePainters'
import { hedge } from '../placeParts'
import { onWall } from '../tennisCourtWall'
import garden, { bench, lawnTree, shrubs } from './plans/clareBankGarden'

// The Cam is at a fixed level. Drape a tapered leafy core beneath the
// crest, with individual sprays following it down to the scattered tips.
// The local origin is at the lip of the coping, facing the river.
function trailingIvy(k: Kit, width: number, drop: number, seed: number, { core, tints, light = 1 }: Foliage) {
  const rand = rng(Math.round(seed * 100))
  const n = Math.ceil(width / 0.25)
  let fall = 0
  for (let i = 0; i < n; i++) {
    const x = (i / n - 0.5) * width
    const end = ((i + 1) / n - 0.5) * width
    const next = Math.sin((Math.PI * (i + 1)) / n) * drop * (0.42 + rand(0.38))
    const a: [number, number, number] = [x, -fall, 0.032]
    const b: [number, number, number] = [end, -next, 0.032]
    const c: [number, number, number] = [end, 0.08, 0]
    const d: [number, number, number] = [x, 0.08, 0]
    const ua: Vec2 = [x, -fall],
      ub: Vec2 = [end, -next],
      uc: Vec2 = [end, 0.08],
      ud: Vec2 = [x, 0.08]
    k.tri(a, b, c, core, [ua, ub, uc], [0.92, 0.92, 1.48])
    k.tri(a, c, d, core, [ua, uc, ud], [0.92, 1.48, 1.48])
    for (let j = 0; j < 7; j++) {
      const t = rand()
      const along = x + t * (end - x)
      const y = 0.09 - (j === 0 ? 1 : rand()) * (fall + (next - fall) * t)
      const lean = rand(0.4) - 0.2
      const reach = 0.25 + rand(0.23)
      leafCard(
        k,
        (u, v) => [along + 0.13 * u + lean * v, y - reach * v, 0.043 + 0.08 * v],
        tints[(i + j) % tints.length],
        [0.8 * light, 1.45 * light]
      )
    }
    fall = next
  }
}

// The winter and March views show bare stretches of coping between trailing
// plants. In July 2023 the leaves spill over the wall in much broader mounds.
// Place them along the surveyed line, keeping the square return uncovered.
function* riverPlants(k: Kit) {
  const wall = city.walls.find((f) => f.id === clareBank.id)!
  const line: Vec2[] = wall.points
    .slice(1, 5)
    .reverse()
    .map(([x, z]) => [x - 0.18, z])
  const corner = length(line[0], line[1]) + length(line[1], line[2])
  const groups: [fromCorner: number, wide: number, drop: number, rise: number, tint: string][] = [
    [-1.19, 1.74, 1.45, 0.83, '#78964c'],
    [0.24, 2.05, 2.18, 0.98, '#668840'],
    [2.39, 1.48, 0.81, 0.67, '#84a155'],
    [4.08, 2.27, 1.32, 0.93, '#8da25e'],
    [5.74, 1.92, 1.78, 0.77, '#759144'],
    [7.31, 2.3, 1.02, 0.89, '#97a856'],
    [9.07, 1.65, 0.71, 0.72, '#87994c'],
    [12.49, 1.43, 0.65, 0.48, '#799448'],
    [14.57, 1.76, 0.87, 0.63, '#acaa60'],
    [17.67, 2.01, 1.07, 0.58, '#74924d'],
    [22.12, 1.68, 0.89, 0.59, '#77834a'],
    [24.59, 1.24, 0.82, 0.43, '#95a15c'],
  ]
  for (const [d, wide, drop, rise, tint] of groups) {
    const run = corner - d
    const { x, z, yaw } = onWall(line, run)
    const leaves = foliage(tint)
    absolute(k, () => {
      k.at(x, clareBank.low, z, yaw, () => trailingIvy(k, wide, drop, run, leaves))
      leafyShrub(k, [x + 0.27, clareBank.low - 0.17, z], wide * 0.69, rise, leaves, {
        seed: run,
        size: 0.31,
        cards: 39,
      })
    })
    yield
  }
}

export default {
  *paint(k) {
    yield* riverPlants(k)
    broadTree(k, {
      at: lawnTree,
      h: 10.67,
      clear: 3.12,
      r: 3.48,
      girth: 0.174,
      tints: ['#a1b46b', '#869952', '#acac59', '#758848'],
      bark: '#5e5547',
      stems: 2,
      limbs: 12,
      sprays: 52,
      size: 0.79,
    })
    yield
    for (const [name, line, depth, height] of garden.walls) {
      hedge(k, line, height, depth, name === 'beech' ? '#a6a564' : '#76864a')
      // Sparse tips catch light along the clipped face. Keep them above
      // the dividing wall and inside the garden.
      if (name === 'beech')
        absolute(k, () => {
          const [[ax, az], [bx, bz]] = line
          const rand = rng(2481)
          for (let i = 0; i < 160; i++) {
            const t = rand(1)
            const x = ax + (bx - ax) * t
            const z = az + (bz - az) * t - depth * 0.455
            const y = k.ground(x, z) + height - (i % 3 ? rand(1.42) : 0.14)
            leafCard(k, (u, v) => [x + 0.16 * u, y + 0.25 * v, z - 0.072 * v], i % 2 ? '#919863' : '#8b8959')
          }
        })
      yield
    }
    for (const [i, [[x, z], width, height, tint]] of shrubs.entries()) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], width, height, foliage(tint ?? '#6b8246'), {
          seed: i * 2.2,
          size: Math.min(0.91, 0.27 + 0.095 * height),
          cards: Math.round(width * (height > 6 ? 92 : 78)),
        })
      )
      yield
    }
    const {
      at: [x, z],
      yaw,
      length,
    } = bench
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        const timber = '#b87954',
          iron = 'enamel:#30342e'
        for (const u of [-0.87, 0.87]) {
          k.box(u, 0.39, 0, 0.06, 0.06, 0.48, iron)
          for (const v of [-0.19, 0.19]) {
            const low = k.ground(u, v) - k.ground(0, 0) - 0.04
            const top = v < 0 ? 0.77 : 0.41
            k.box(u, (top + low) / 2, v, 0.048, top - low, 0.048, iron)
          }
        }
        for (const v of [-0.15, 0, 0.15]) k.box(0, 0.45, v, length, 0.06, 0.136, timber)
        k.box(0, 0.727, -0.157, length, 0.122, 0.036, timber)
      })
    )
  },
} satisfies Place
