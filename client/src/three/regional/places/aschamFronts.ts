import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'

// Gurney Way looks into the recess between the two low gable ends.
function corner(k: Kit, p: HomePlan) {
  const rear = p.wings[1]
  paintStack(k, { ...p, main: rear }, 8.62, 10.65, 7.74, 1)
  const stack = coat(p.options.stackWall!).tint
  for (const z of [-2.57, -10.65]) {
    const x = z < -5 ? 8.85 : p.wide
    k.box(x, 2.32, z, 0.23, 4.96, 0.73, stack)
    k.box(x, 5.64, z, 0.14, 1.7, 0.58, stack)
  }
  // Two columns of translucent blocks light the stair.
  k.box(p.wide, 1.87, -0.78, 0.085, 2.27, 0.434, '#dfd8ca')
  for (const d of [0.688, 0.877]) {
    for (let i = 0; i < 11; i++) {
      k.box(
        p.wide + 0.046,
        0.888 + 0.197 * i,
        -d,
        0.019,
        0.173,
        0.168,
        (i + Math.round(d * 10)) % 3 ? 'glass:#777f7a' : 'glass:#8e928a'
      )
    }
  }
}

function gate(k: Kit, p: HomePlan) {
  k.convexGround(
    [
      [6.39, -6.05],
      [12.14, -6.05],
      [12.14, -7.1],
      [6.39, -7.1],
    ],
    -0.013,
    'flags:#b3aa96'
  )
  // Continue the photographed stepped coping, leaving the full gate opening.
  for (const { kind, a, b, height } of p.garden!.items) {
    if (kind !== 'wall' || height > 1) continue
    const n = Math.round((b[1] - a[1]) / 0.49)
    for (let i = 1; i < n; i++) {
      k.box(a[0], height + 0.052, -a[1] - (i * (b[1] - a[1])) / n, 0.215, 0.112, 0.255, 'brick:#a8735c')
    }
  }
}

// Loose top growth sits on the clipped boundary already in the garden
// plan. Stop before the side gate, the piers and the garage opening.
function planting(k: Kit, house: HomePlan, red: HomePlan, brown: HomePlan) {
  let seed = 0
  function clump(p: HomePlan, u: number, v: number, base: number, size: number, tint: string) {
    const [x, z] = toWorld(p.frame, [u, v])
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, base, z], size, size * 0.825, foliage(tint), {
        seed: seed++,
        cards: 11,
        sides: 5,
        size: 0.16,
      })
    )
  }
  for (const { kind, a, b, height } of house.garden!.items) {
    if (kind !== 'hedge' || a[0] < 0) continue
    const n = Math.floor(Math.hypot(a[0] - b[0], a[1] - b[1]) / 0.74)
    for (let i = 1; i < n; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / n,
        z = a[1] + ((b[1] - a[1]) * i) / n
      clump(
        house,
        x,
        z,
        height - 0.46,
        0.763 + 0.096 * Math.cos(i * 1.653),
        z < -6 ? '#799037' : i % 3 ? '#879347' : '#677b30'
      )
    }
  }
  for (let i = 0; i < 10; i++)
    clump(
      red,
      0.49 + i * 0.532,
      -0.511,
      -0.043,
      0.42 + 0.128 * Math.sin(i * 2.2),
      i % 4 ? '#667843' : '#778167'
    )
  for (let i = 0; i < 6; i++)
    clump(
      brown,
      1.77 + i * 0.594,
      -4.32,
      -0.033,
      0.275 + 0.07 * Math.sin(i * 2.5),
      i % 2 ? '#6d513b' : '#766043'
    )
}

export default {
  paint(k) {
    const [house] = homePlans.get('w166075652')!
    const [red] = homePlans.get('w166075630')!
    const [brown] = homePlans.get('w166075647')!
    const local = ({ frame: f }: HomePlan, paint: () => void) =>
      k.at(f.x, 0, f.z, Math.atan2(-f.dz, f.dx), paint)
    planting(k, house, red, brown)
    rigid(k, house.datum, () => local(house, () => corner(k, house)))
    terrain(k, () => {
      local(house, () => gate(k, house))
      // Hardstanding widens in front of the garage drives, short of the tree beds.
      local(red, () =>
        k.convexGround(
          [
            [2.55, 6.71],
            [5.61, 6.71],
            [5.61, 0.81],
            [3.25, 0.81],
          ],
          -0.014,
          'aggregate:#cdb892'
        )
      )
      local(brown, () => {
        k.convexGround(
          [
            [0.32, 6.57],
            [5.87, 6.57],
            [5.87, 0.55],
            [0.32, 0.55],
          ],
          -0.014,
          'asphalt:#e6dfd0'
        )
        k.convexGround(
          [
            [1.22, 4.76],
            [5.28, 4.76],
            [5.28, 3.83],
            [1.22, 3.83],
          ],
          -0.006,
          'aggregate:#806957'
        )
      })
    })
  },
} satisfies Place
