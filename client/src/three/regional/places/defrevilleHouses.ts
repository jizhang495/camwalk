import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { atHome } from '../atHome'
import { climber, creeper, on, spandrels, wall } from '../defrevilleParts'
import { coat, face, panel } from '../homeFinish'
import { glass, onFacet } from '../homeFronts'
import { bayRing, frontBays, type HomePlan } from '../homePlan'
import { homeGables, placeDormer } from '../homeVillaPlan'
import type { Place } from '../placePainters'
import { windowHead } from '../suburbanHome'
import { arch } from '../tenisonMasonry'

// What makes the photographed kit homes their own.
//   10 and 12 De Freville Avenue: black boards and a brick gablet on the dormers, the
//   clematis and the shrub between the doors, iron gates, and the blind arch in the
//   south wall. Agent's pictures of spring 2025,
//   https://www.rightmove.co.uk/properties/161106332
//   71 and 73: red panels between the floors of both bays. 67: round heads over the
//   middle window and the one in the gable. 65: the blind oval. 13 December 2015,
//   https://www.geograph.org.uk/photo/6026772
//   13 and 15 Humberstone Road: creepers round the bays, on page 6 of the De Freville
//   Conservation Area Appraisal of May 2020,
//   https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The climbers are kept as they were then, and the depth of the blind arch is an estimate.
const ink = '#29292b',
  white = '#f0eee6',
  red = coat('brick:#8f4a38')
const ivy = ['#6f9440', '#5d8236', '#83a64e', '#4f7330'],
  lime = ['#a7b84c', '#8fa33e', '#b9c463', '#7d9438'],
  blossom = ['#ecdce0', '#7f9150', '#e4c9d2', '#6c8544', '#efe4e6']

/** Boards of a gabled dormer and the patterned brick between them. */
function gablet(k: Kit, plan: HomePlan) {
  const dormer = plan.options.dormers![0]
  if (Array.isArray(dormer)) return
  const about = placeDormer(plan, dormer)!
  const { u0, u1, low, apex, front } = about
  const mid = (u0 + u1) / 2,
    half = (u1 - u0) / 2
  k.at(0, 0, -front, 0, () => {
    const paint = coat('gault:#a08457')
    face(
      k,
      [
        [u0 + 0.05, low - 0.02, 0.016],
        [u1 - 0.05, low - 0.02, 0.016],
        [mid, apex - 0.02, 0.016],
      ],
      paint,
      [
        [0, 0],
        [2 * half - 0.1, 0],
        [half - 0.05, apex - low],
      ]
    )
    // Three carved bricks.
    for (const [x, y] of [
      [-0.16, 0.13],
      [0.16, 0.13],
      [0, 0.33],
    ])
      k.box(mid + x, low + y, 0.02, 0.11, 0.11, 0.03, '#6d583b', 0, 0, Math.PI / 4)
    const rise = apex - low + 0.12,
      run = half + 0.2
    const long = Math.hypot(rise, run),
      turn = Math.atan2(rise, run)
    for (const s of [-1, 1]) {
      k.box(mid + (s * run) / 2, low + rise / 2 - 0.02, 0.1, long, 0.17, 0.05, ink, 0, 0, -s * turn)
      k.box(mid + (s * run) / 2, low + rise / 2 + 0.05, 0.02, long + 0.04, 0.05, 0.26, ink, 0, 0, -s * turn)
      // The foot is cut to a small block.
      k.box(mid + s * (run - 0.05), low - 0.07, 0.08, 0.17, 0.12, 0.1, ink)
    }
  })
}

/** Iron gate which stands open into the garden. */
function gate(k: Kit, plan: HomePlan, hinge: 0 | 1) {
  const garden = plan.garden!
  const g = garden.gates[0]
  const line = garden.items.find((i) => /wall|privet/.test(i.kind))!
  const high = 0.95,
    wide = 0.86
  terrain(k, () =>
    k.at(g[hinge], 0, -line.a[1] - 0.08, hinge ? Math.PI * 0.56 : Math.PI * 0.44, () => {
      const bars = 8
      for (const y of [0.1, 0.42, high - 0.1]) k.box(wide / 2, y, 0, wide, 0.03, 0.022, ink)
      for (let i = 0; i <= bars; i++) {
        const x = (i / bars) * wide,
          top = high + 0.12 * Math.sin((Math.PI * i) / bars)
        k.box(x, top / 2 + 0.03, 0, i % bars ? 0.016 : 0.035, top - 0.06, i % bars ? 0.016 : 0.035, ink)
      }
      for (let i = 0; i < 6; i++) {
        const [a, b] = [i, i + 1].map((n): Vec2 => [(n / 6) * wide, high + 0.12 * Math.sin((Math.PI * n) / 6)])
        k.rod(a[0], a[1], 0, b[0], b[1], 0, 0.013, ink, 4)
      }
    })
  )
}

/** The broad breast on the end wall of 12 with its blind arch. */
function blindArch(k: Kit, plan: HomePlan) {
  const brick = coat('gault:#c2ae7c'),
    look = { brick, red: brick, stone: '#c9bd98' }
  const [near, far, out] = [1.5, 6.6, 0.24]
  const { wide } = plan
  const hole = { x: 3, w: 1.15, sill: 0.02, head: 5.35, rise: 0.575 }
  // Under the slopes of the gable, with its middle in the shaft of the stack.
  const top = (v: number) => 6.2 + 0.622 * Math.min(v, 9 - v) - 0.12
  wall(
    k,
    [wide + out, near],
    [wide + out, far],
    [
      [0, top(near)],
      [4.5 - near, top(4.5)],
      [far - near, top(far)],
    ],
    look,
    { lights: [{ x: hole.x, w: hole.w, low: hole.sill, top: hole.head, panes: 'open', deep: out }] }
  )
  on(k, [wide + out, near], [wide + out, far], () => {
    spandrels(k, hole, brick, out)
    arch(k, hole, 0.215, coat('gault:#b3a070').tint)
  })
  on(k, [wide, near], [wide + out, near], (w) => panel(k, 0, w, -0.16, top(near), 0, brick))
  on(k, [wide + out, far], [wide, far], (w) => panel(k, 0, w, -0.16, top(far), 0, brick))
}

/** Sunk panel of red brick in the stone between the floors, on each side of a bay. */
function bayPanels(k: Kit, plan: HomePlan, framed = true) {
  for (const bay of frontBays(plan)) {
    const ring = bayRing(bay, bay.centre)
    for (let i = 1; i < ring.length; i++)
      onFacet(k, ring[i - 1], ring[i], (l) => {
        const w = l * (i === 2 ? 0.66 : 0.56)
        if (framed) k.box(l / 2, 3.13, 0.004, w + 0.1, 0.4, 0.03, '#a99b74')
        panel(k, l / 2 - w / 2, l / 2 + w / 2, 2.98, 3.28, framed ? 0.022 : 0.012, red)
      })
  }
}

/** Half round fanlight under a stone ring over a window of the kit. */
function roundHead(k: Kit, u: number, wide: number, head: number, stone: string, z = 0) {
  const r = wide / 2,
    n = 8
  const at = (i: number, by: number): [number, number] => {
    const t = Math.PI * (1 - i / n)
    return [u + by * Math.cos(t), head + by * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [at(i, r), at(i + 1, r), at(i + 1, r + 0.17), at(i, r + 0.17)]
    k.tri([u, head, z + 0.02], [...b, z + 0.02], [...a, z + 0.02], glass)
    k.tri([...a, z + 0.05], [...b, z + 0.05], [...c, z + 0.05], stone)
    k.tri([...a, z + 0.05], [...c, z + 0.05], [...d, z + 0.05], stone)
    k.tri([...d, z + 0.05], [...c, z + 0.05], [...c, z], stone)
    k.tri([...d, z + 0.05], [...c, z], [...d, z], stone)
    const [e, f] = [at(i, r - 0.05), at(i + 1, r - 0.05)]
    k.tri([...e, z + 0.03], [...f, z + 0.03], [...b, z + 0.03], white)
    k.tri([...e, z + 0.03], [...b, z + 0.03], [...a, z + 0.03], white)
  }
  k.box(u, head - 0.01, z + 0.025, wide, 0.05, 0.03, white)
}

function* paint(k: Kit) {
  const [ten, twelve] = ['w161576984', 'w430319345']
  atHome(k, ten, (plan) => {
    gablet(k, plan)
    gate(k, plan, 0)
    creeper(
      k,
      [
        [3.35, 0.3],
        [3.45, 1.5],
        [3.9, 2.7],
        [4.7, 3.3],
      ],
      0.75,
      260,
      blossom,
      0.28
    )
  })
  yield
  atHome(k, twelve, (plan) => {
    gablet(k, plan)
    gate(k, plan, 1)
    blindArch(k, plan)
    climber(
      k,
      [
        [0.02, 0.2],
        [0, 1.2],
        [0.05, 2.5],
      ],
      0.72,
      90,
      lime,
      0.24
    )
  })
  yield
  for (const id of ['w430319541', 'w161580423']) atHome(k, id, (plan) => bayPanels(k, plan))
  atHome(k, 'w161580451', (plan) => {
    const stone = '#d8bf8c'
    roundHead(k, 0.22 * plan.wide, 0.85, windowHead(plan, 1), stone, 0.03)
    const { about } = homeGables(plan)[0]
    k.at((about.u0 + about.u1) / 2, 0, -about.front, 0, () => roundHead(k, 0, 0.6, about.base + 1.17, stone))
  })
  atHome(k, 'w161580437', ({ wide }) => {
    k.at(wide / 2, 8.35, 0.02, 0, () => {
      const at = (i: number, by: number): [number, number, number] => {
        const t = (i * Math.PI) / 6
        return [0.21 * by * Math.cos(t), 0.36 * by * Math.sin(t), 0.012]
      }
      for (let i = 0; i < 12; i++) k.tri([0, 0, 0.012], at(i, 1), at(i + 1, 1), '#c3c6c6')
    })
  })
  yield
  // 13 is green from the left end across its bay to the door. On 15 the leaves climb
  // to the gutter at both sides of the bay.
  atHome(k, 'w671819151', () => {
    const run = (line: Vec2[], wide: number, n: number, z = 0.05) => climber(k, line, wide, n, ivy, 0.34, z)
    run(
      [
        [0.05, 0.2],
        [0, 2],
        [0.15, 3.7],
      ],
      0.9,
      110
    )
    run(
      [
        [0.5, 3.1],
        [1.5, 3.05],
        [2.4, 3.2],
      ],
      0.75,
      110,
      0.84
    )
    run(
      [
        [2.9, 3.2],
        [3.6, 3.35],
        [4.35, 2.9],
      ],
      1,
      100
    )
    run(
      [
        [3.1, 0.3],
        [3.25, 1.6],
        [3.2, 2.8],
      ],
      0.65,
      80
    )
  })
  yield
  atHome(k, 'w671819149', (plan) => {
    bayPanels(k, plan, false)
    const run = (line: Vec2[], wide: number, n: number, z = 0.05) => climber(k, line, wide, n, ivy, 0.34, z)
    run(
      [
        [2.75, 0.3],
        [2.7, 2],
        [2.85, 4],
        [3, 5.9],
      ],
      1.15,
      190
    )
    run(
      [
        [1.7, 3],
        [2.4, 3.4],
      ],
      0.7,
      40
    )
    run(
      [
        [6.3, 0.3],
        [6.35, 2.4],
        [6.25, 4.6],
        [6.2, 6],
      ],
      0.8,
      150
    )
  })
}
export default { paint } satisfies Place
