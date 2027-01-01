import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { onGround } from '../brickWalls'
import { nameplate } from '../castleEndGround'
import { boxAt } from '../laidStreet'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { beside, strip, thicket, tuft } from '../ruralParts'
import { far, gardenFence, gardenTree, hedgeHeights, near, turn, verges } from './plans/bridleWay'

// The oblique iron drain at the entrance and a few breaks in the
// surface in 3424005. Treat the extent of later repairs as an estimate.
function entrance(k: Kit, line: Vec2[]) {
  const repair = (s: number, r: number, w: number, d: number, tint: string) => {
    const ring: Vec2[] = []
    for (let j = 0; j < 11; j++) {
      const a = (j * (Math.PI * 2)) / 11
      const f = 0.5 + 0.096 * Math.sin(5.61 * j + s)
      const { x, z } = beside(line, s + w * f * Math.cos(a), r + d * f * Math.sin(a))
      ring.push([x, z])
    }
    pave(k, ring, -0.008, 'aggregate:' + tint, gravelUV)
  }
  repair(5.51, -0.36, 1.27, 2.89, '#87817b')
  repair(6.7, -0.67, 0.23, 0.32, '#6b625c')
  repair(7.47, 0.42, 0.48, 0.61, '#958b7d')
  repair(9.73, 1.47, 0.54, 0.42, '#817770')
  const { x, z, yaw } = beside(line, 6.75, -1.62)
  const angle = yaw - 0.3
  pave(k, boxAt([x, z], angle, 0.58, 0.52), -0.005, 'aggregate:#7b736a')
  pave(k, boxAt([x, z], angle, 0.494, 0.429), 0.001, 'grate:#52493f')
}

export default {
  // The asphalt runs out into ragged gravel shoulders, with a short
  // drain on the left as the lane leaves Coton Road (Geograph 3424005).
  ribbon(k, way, i, section) {
    const { half, d } = section
    strip(k, section, -half, half, 'asphalt:#bcb5a8', -0.012)
    const n = Math.ceil(d / 1.72)
    for (const side of [-1, 1]) {
      const edge = (j: number) => side * (half + 0.166 + 0.093 * Math.sin(5.1 * i + 3.92 * j + side))
      const inside = (j: number) => side * (half - 0.059 - 0.043 * Math.sin(13 * i + 2.6 * j + side))
      for (let j = 0; j < n; j++)
        strip(
          k,
          section,
          [inside(j), inside(j + 1)],
          [edge(j), edge(j + 1)],
          'aggregate:#948570',
          -0.007,
          j / n,
          (j + 1) / n
        )
    }
    if (i === 0) entrance(k, way.points)
  },
  *paint(k) {
    nameplate(k, ...near, turn - Math.PI, 'BRIDLE WAY', 1.14)
    nameplate(k, ...far, turn + 0.18, 'BRIDLE WAY', 1.21, 'weatheredOak:#b0a084')
    yield
    // The crown over the bend spreads into the lane. The EA surface
    // still rises over 5 m at the outer edge above the clipped hedge.
    onGround(k, gardenTree, 0, () => {
      k.rod(0, 2.18, 0, -2.22, 3.7, -0.68, 0.078, 'weatheredOak:#625948', 6)
      const random = rng(4159734)
      k.rod(-1.12, 2.95, -0.34, -1.71, 4.42, -1.12, 0.045, 'weatheredOak:#625948', 5)
      leafSprays(k, [-2.17, 3.81, -0.64], 1.37, foliage('#70854d'), random, 94)
      leafSprays(k, [-1.68, 4.59, -1.07], 1.29, foliage('#62793b'), random, 81)
      leafSprays(k, [-0.36, 4.43, -0.1], 1.65, foliage('#5a7540'), random, 90)
    })
    onGround(k, [-1965.2, 2492.56], 0, () =>
      leafyShrub(k, [0, 0, 0], 2.36, 3.33, foliage('#526932'), { seed: 83, cards: 115 })
    )
    yield
    along(k, gardenFence, 2, (w) => {
      for (const y of [0.31, 0.92]) k.box(0, y, 0, w, 0.09, 0.045, 'weatheredOak:#7e745d')
      const count = Math.round(w / 0.164)
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        k.box(x, 0.566, 0.042, 0.103, 1.291, 0.037, 'weatheredOak:#af9e84')
      }
    })
    pave(
      k,
      [
        [-1961.3, 2492.13],
        [-1962.58, 2493.94],
        [-1963.75, 2495.84],
        [-1964.86, 2494.07],
      ],
      -0.022,
      'looseGravel:#a69a83',
      gravelUV
    )
    yield
    for (const [i, line] of verges.entries()) {
      thicket(k, i < 2 ? line : [...line].reverse(), 1.26, hedgeHeights[i], {
        sprays: 5.6,
        size: 0.8,
        rough: i === 2 ? 0.14 : 0.073,
        core: i === 2 ? ['#43562e', '#516237', '#495e31'] : undefined,
      })
      yield
      // Different shrubs grow through the clipped garden boundaries.
      if (i === 0 || i === 2) {
        const colours = i ? ['#607834', '#819438', '#678043'] : ['#719146', '#607c37', '#917738']
        for (let j = 0; j < 6; j++) {
          const { x, z } = beside(line, 0.93 + j * 1.46, i ? -0.19 : 0.2)
          onGround(k, [x, z], 0, () =>
            leafyShrub(k, [0, 0.51, 0], 1.47, 1.58 + 0.16 * Math.cos(j * 2.27), foliage(colours[j % 3]), {
              seed: 53 * i + j,
              cards: 57,
            })
          )
        }
        yield
      }
      const len = line.slice(1).reduce((d, [x, z], j) => d + Math.hypot(x - line[j][0], z - line[j][1]), 0)
      for (let j = 0; j * 0.233 < len; j++) {
        const { x, z } = beside(line, j * 0.233, (i < 2 ? 1 : -1) * (0.94 + 0.38 * Math.sin(j * 8.735)))
        tuft(k, x, z, 0.192 + 0.062 * Math.cos(j * 5.7), j % 3 ? '#778945' : '#8b9954')
      }
      yield
    }
  },
} satisfies Place
