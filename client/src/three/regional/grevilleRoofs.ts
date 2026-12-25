import { rigid, type Kit } from '../kit'
import { coat, face, panel, shaded, type Coat, type Point } from './homeFinish'
import { homePlans, roofHeight, type HomePlan } from './homePlan'
import { alongEdge, ridgeLine, wallTop } from './homeRoof'

// Three parts of the roofs of Greville Road which the house kit cannot draw.
//
// Chimneys: the elevations and plans of 1935 in the building report of the Mill
// Road History Society (April 2024, figures 8, 9 and 11) give stacks about 1.2 m
// wide along the ridge and 1.6 m deep, with pots in two rows. The corbelled heads
// are seen in https://www.geograph.org.uk/photo/6938570 (20 August 2021) and
// https://www.geograph.org.uk/photo/8183051.
// Gable: the first picture of that report shows the rebuilt end of No 39 in
// orange-red bricks over the old pale wall.
// Room in the roof of No 37: the height survey of 11 December 2019 has a small box
// behind the party wall. Its tiles and window are estimates.
const brick = coat('brick:#87634d'),
  band = coat('brick:#795644'),
  fresh = coat('brick:#a9604a')
/** The left house of each pair, with a stack on its right party wall. */
const stacks = [
  'w430040813',
  'w430040793',
  'w430040764',
  'w430040729',
  'w430040675',
  'w430040632',
  'w430041001',
  'w430040854',
  'w133973361',
  'w133973369',
  'w133973393',
  'w133973403',
  'w133973378',
  'w133973382',
  'w133973387',
  'w133973376',
  'w133973380',
  'w133973389',
]
const wide = 1.16,
  long = 1.56

function onHome(k: Kit, id: string, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)?.[0]
  if (!plan) return
  const { x, z, dx, dz } = plan.frame
  rigid(k, plan.datum, () => k.at(x, 0, z, Math.atan2(-dz, dx), () => paint(plan)))
}
/** Four upright faces around a rectangle, and the slab over them. */
function shaft(k: Kit, low: number, top: number, out: number, paint: Coat) {
  const [w, l] = [wide / 2 + out, long / 2 + out]
  for (let i = 0; i < 4; i++) {
    const [half, depth] = i % 2 ? [l, w] : [w, l]
    k.at(0, 0, 0, (i * Math.PI) / 2, () =>
      panel(k, -half, half, low, top, depth, i % 2 ? shaded(paint, 0.94) : paint)
    )
  }
  const slab: Point[] = [
    [-w, top, l],
    [w, top, l],
    [w, top, -l],
    [-w, top, -l],
  ]
  face(
    k,
    slab,
    shaded(paint, 0.9),
    slab.map(([u, , v]) => [u, v])
  )
  if (out)
    face(
      k,
      slab.map(([u, , v]): Point => [u, low, -v]),
      shaded(paint, 0.5),
      slab.map(([u, , v]) => [u, v])
    )
}
function stack(k: Kit, plan: HomePlan) {
  const v = ridgeLine(plan),
    top = plan.ridge + 1.4
  const around = [-0.5, 0.5].flatMap((s) =>
    [-0.5, 0.5].map((t) => roofHeight(plan.main.planes, [plan.wide + s * wide, v + t * long]))
  )
  k.at(plan.wide, 0, -v, 0, () => {
    shaft(k, Math.min(...around) - 0.3, top, 0, brick)
    // Three courses step out below the head, the last one runs up to the mortar.
    shaft(k, top - 0.44, top - 0.36, 0.04, band)
    shaft(k, top - 0.36, top - 0.28, 0.08, brick)
    shaft(k, top - 0.28, top - 0.08, 0.12, band)
    k.box(0, top + 0.02, 0, wide - 0.02, 0.07, long - 0.02, '#a39c90')
    const rows = (plan.options.pots ?? 6) / 2
    for (const s of [-1, 1])
      for (let i = 0; i < rows; i++) {
        const tall = (plan.seed + i * 5 + s) % 4 === 0
        const high = tall ? 0.48 : 0.36
        const z = (i - (rows - 1) / 2) * (1.26 / Math.max(2, rows - 1))
        k.cyl(s * 0.28, top + 0.04 + high / 2, z, 0.105, 0.125, high, '#a5553c', 8)
        k.cyl(s * 0.28, top + 0.03 + high, z, 0.125, 0.125, 0.04, '#97503a', 8)
      }
  })
}
function gable(k: Kit, { wide: end, depth, main }: HomePlan) {
  const [p, q]: [number, number][] = [
    [end, 0],
    [end, depth],
  ]
  const tops = wallTop(main.planes, { p, q })
  alongEdge(k, p, q, () =>
    face(
      k,
      tops.map(([u, y]): Point => [u, y, 0.014]),
      fresh,
      tops
    )
  )
}

/** Small flat-roofed room in the back slope, beside the party wall on the right. */
function dormer(k: Kit, plan: HomePlan) {
  const [v0, v1] = [ridgeLine(plan) + 0.1, plan.depth - 0.95]
  const [low, high] = [plan.eaves, plan.ridge - 0.14]
  const u1 = plan.wide - 0.3,
    u0 = u1 - 2.2
  const hung = { ...coat('tile:#5f463b'), drop: low }
  alongEdge(k, [u1, v1], [u0, v1], (w) => {
    panel(k, 0, w, low, high, 0, hung)
    k.box(w / 2, high - 0.74, 0.02, 1.36, 0.98, 0.05, '#f0efea')
    for (const s of [-1, 1]) k.box(w / 2 + s * 0.33, high - 0.74, 0.036, 0.6, 0.86, 0.04, 'glass:#354153')
  })
  alongEdge(k, [u1, v0], [u1, v1], (w) => panel(k, 0, w, low, high, 0, shaded(hung, 0.95)))
  alongEdge(k, [u0, v1], [u0, v0], (w) => panel(k, 0, w, low, high, 0, shaded(hung, 0.95)))
  k.box((u0 + u1) / 2, high + 0.04, -(v0 + v1 + 0.12) / 2, u1 - u0 + 0.22, 0.16, v1 - v0 + 0.12, '#5d5f61')
  k.box((u0 + u1) / 2, high + 0.02, -v1 - 0.13, u1 - u0 + 0.24, 0.2, 0.035, '#e9e8e1')
}

export function* paintGrevilleRoofs(k: Kit) {
  for (const id of stacks) {
    onHome(k, id, (plan) => stack(k, plan))
    yield
  }
  onHome(k, 'w430040845', (plan) => gable(k, plan))
  onHome(k, 'w133973380', (plan) => dormer(k, plan))
}
