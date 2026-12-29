import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { gardenWall, hedge, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { masonry } from '../yardParts'
import { offset } from '../yardPlan'
import { hedges, ivy, lamp, maple, shrubs, walls } from './plans/chestertonCourt'
import { lanternPost } from './winstanleyCourt'

// John Sutton, Church Street, 13 October 2024, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7898922
// The flagged link turns from the door in edge 2 of w131311055 towards
// the existing cross path from w131311042. The middle is estimated.
// Pair the mitres to keep the 1.35 m walk clear of both end walls.
const link: [Vec2, Vec2][] = [
  [
    [1482.059, -1376.149],
    [1480.821, -1375.611],
  ],
  [
    [1482.83, -1374.376],
    [1481.65, -1373.704],
  ],
  [
    [1487.245, -1368.26],
    [1486.115, -1367.52],
  ],
  [
    [1494.444, -1356.091],
    [1493.256, -1355.449],
  ],
  [
    [1498.464, -1347.887],
    [1497.204, -1347.39],
  ],
]

// The lowest forks overlap a band of the upper windows behind the maple.
// Fill between the regional tree's main limbs, leaving the trunk clear
// above the clipped hedge. Keep the green summer palette.
function lowerCrown(k: Kit) {
  const [x, z] = maple
  const ground = k.ground(x, z)
  const { tints } = foliage('#829848')
  absolute(k, () => {
    for (let i = 0; i < 42; i++) {
      const a = i * 2.4
      const c = Math.cos(a),
        s = Math.sin(a)
      const y = ground + 4.15 + 0.123 * i
      const reach = 3.68 + 0.67 * Math.sin(i * 1.79)
      const rise = 1.24 + 0.62 * Math.cos(i * 0.73)
      leafCard(
        k,
        (u, v) => [x + c * reach * v - s * u * 0.58, y + rise * v + 0.74 * u, z + s * reach * v + c * u * 0.58],
        tints[i % tints.length],
        [0.71, 1.2]
      )
    }
  })
}

// Narrow sprays reach over the brick on edge below the gable windows.
function trailers(k: Kit) {
  hedge(k, ivy, 1, 0.46, '#486233')
  const { tints } = foliage('#60793b')
  absolute(k, () => {
    for (let i = 0; i < 63; i++) {
      const s = 0.08 + i * 0.089
      const a = Math.sin(i * 2.48)
      const tint = tints[i % tints.length]
      const foot = k.ground(...offset(ivy, s, 0.27))
      const tip = (along: number, y: number, out: number): [number, number, number] => {
        const [x, z] = offset(ivy, s + along, out)
        return [x, foot + y, z]
      }
      leafCard(k, (u, v) => tip(0.09 * u, 0.954 + 0.04 * a * v + 0.035 * u, 0.14 + 0.37 * v), tint)
      if (i % 3 !== 1)
        leafCard(
          k,
          (u, v) => tip(0.074 * u + 0.061 * a * v, 0.955 - (0.15 + 0.061 * a) * v, 0.488 + 0.06 * v),
          tint
        )
    }
  })
}

export default {
  *paint(k) {
    for (let i = 1; i < link.length; i++) {
      const [a, b] = link[i - 1],
        [c, d] = link[i]
      pave(k, [a, b, d, c], -0.014, 'flags:#b7a996')
    }
    lanternPost(k, lamp, 2.28)
    lowerCrown(k)
    yield
    for (const line of walls) {
      gardenWall(k, line, 0.83, masonry('gault:#867955:#94886c:0.56'), masonry('brick:#814733:#694232:0.87'))
      yield
    }
    for (const line of hedges) {
      thicket(k, line, 0.99, 1.93, {
        core: ['#425b2f', '#4b6132', '#4e662d'],
        tints: foliage('#627a40').tints,
        rough: 0.046,
        size: 0.44,
        sprays: 4.4,
      })
      yield
    }
    for (const bush of shrubs) shrub(k, ...bush)
    yield
    trailers(k)
  },
} satisfies Place
