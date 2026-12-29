import type { Vec2 } from '../../../geo'
import { foldedPane } from '../../blocks/collegeGlazing'
import { wallProfile } from '../../foundations'
import { later, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { paintBlockPlan } from '../homeBlockPaint'
import { planBlock, type Wall } from '../homeBlockPlan'
import { coat, face, flat, type Point } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import { clip, toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'

// Church Street, John Sutton, 13 October 2024, https://www.geograph.org.uk/photo/7898922.
// Keep the New Court council block from streets/w4008106, including the
// surveyed 6.3 / 7.2 m roof and edge 5 entrance. The photograph places the
// crest just left of halfway across the 7 m street end of the stepped plan.
// The 1 m EA surface resolves the ridge height better than its lateral offset.
// Buff and red firings are most pronounced under the boarding. Retain
// the home plan's target colour and joint gain on the three cut faces.
const finish = 'gault:#a67f48:#8e7657:0.91'
const baseStock = coat(finish)
const stock = { ...baseStock, tint: baseStock.tint.replace('stock:', 'mixedStock:') }
const frame = '#ebe9db'
const dark = '#383331'
const plan = planBlock(
  [
    'w131311042',
    'councilFlats',
    {
      front: 5,
      floors: 2,
      eaves: 6.3,
      ridge: 7.2,
      ridgeAt: 4.65,
      wall: finish,
      cover: 'concrete:#69503e',
      frame,
      trim: dark,
      gutter: '#302c29',
      door: '#486263',
      pitch: 3.2,
      glazing: 'top',
      canopy: 'slab',
      walls: { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['WwWWwW'], 5: ['WgW', 'WDW'] },
    },
  ],
  []
)

// Window sizes, sill heights and the narrow side lights are estimates.
// The small opening beyond the right edge of the photo keeps its old axis.
function openings(edge: number): Hole[] {
  const row =
    edge === 0
      ? [[0.89, 0.99]]
      : edge === 1
        ? [
            [2.62, 1.04],
            [5.02, 0.89],
            [7.78, 1.19],
          ]
        : [
            [2.56, 1.31],
            [5.25, 1.04],
          ]
  return row.flatMap(([x, w]) =>
    [0, 2.48].map(
      (floor): Hole => ({
        kind: 'window',
        x,
        w,
        low: floor + (w > 1.1 ? 0.82 : 1.03),
        top: floor + 2.14,
        deep: 0.13,
        lights: w > 1.1 ? 2 : 1,
      })
    )
  )
}

function casement(k: Kit, { x, w, low, top, deep, lights }: Hole, gable: boolean) {
  const h = top - low,
    mid = (top + low) / 2
  const paired = lights === 2
  const left = x - w / 2,
    right = x + w / 2
  const z = -deep
  const upper = low > 2
  const bar = 0.055
  // The fanlight opens only over the left pane of the pair.
  const divider = paired ? x - 0.015 : right
  const transom = top - 0.33
  for (const u of [left + bar / 2, right - bar / 2]) k.box(u, mid, z + 0.038, bar, h, 0.076, frame)
  if (paired) k.box(divider, mid, z + 0.038, bar, h - 2 * bar, 0.076, frame)
  for (const y of [low + bar / 2, top - bar / 2]) k.box(x, y, z + 0.038, w - bar * 2, bar, 0.076, frame)
  const end = divider - (paired ? bar / 2 : bar)
  const l = left + bar
  k.box((l + end) / 2, transom, z + 0.048, end - l, bar, 0.078, frame)
  const pane = (a: number, b: number, y0: number, y1: number, drape: number, colour: string) => {
    const y = (y0 + y1) / 2
    if (b - a > drape) windowGlass(k, (a + b - drape) / 2, y, z, b - a - drape, y1 - y0, 0, !upper, colour)
    if (drape) foldedPane(k, b - drape, y, z, drape, y1 - y0, upper ? 'glass:#a5a295' : 'glass:#797973')
  }
  pane(l, end, transom + bar / 2, top - bar, 0, upper ? 'glass:#263239' : 'glass:#454c4c')
  pane(
    l,
    end,
    low + bar,
    transom - bar / 2,
    gable && !upper ? end - l : 0,
    paired ? 'glass:#303638' : 'glass:#646d6b'
  )
  if (paired) {
    const inner = divider + bar / 2
    const drape = gable ? (upper ? 0.21 : right - bar - inner) : 0
    pane(inner, right - bar, low + bar, top - bar, drape, 'glass:#252a30')
  }
  // White lintel and a narrow dark projecting cill across the full reveal.
  k.box(x, top + 0.028, 0.012, w + 0.04, 0.056, 0.064, '#dedbcf')
  k.box(x, low - 0.027, -0.014, w + 0.081, 0.054, 0.24, dark)
  k.box(x, low + 0.019, -0.03, w, 0.038, 0.122, frame)
}

const boarding = 5.15
// Each lap replaces a band of the wall up to the real roof plane. The
// narrow shaded return under the lip closes it against the board below.
function boards(k: Kit, wall: Wall) {
  const pitch = 0.136
  const stain = ['#4a3930', '#463831', '#483934'].map((s) => flat(s))
  // The corner fillets also close the open ends of the laps.
  if (wall.source[0] !== 1) {
    const last = wall.stretches.at(-1)!
    for (const [x, y] of [
      [0, wall.stretches[0].y0],
      [last.x1, last.y1],
    ])
      k.box(x, (boarding + y) / 2, 0.004, 0.054, y - boarding, 0.052, dark)
  }
  for (const { x0, x1, y0, y1 } of wall.stretches) {
    const outline: Vec2[] = [
      [x0, boarding],
      [x1, boarding],
      [x1, y1],
      [x0, y0],
    ]
    for (let i = 0; boarding + i * pitch < Math.max(y0, y1); i++) {
      const y = boarding + i * pitch
      const row = clip(clip(outline, [0, 1, -y]), [0, -1, y + pitch])
      const z = (v: number) => 0.016 * (1 - (v - y) / pitch)
      face(
        k,
        row.map(([u, v]): Point => [u, v, z(v)]),
        stain[i % 3],
        row,
        row.map(([, v]) => 1 - (0.36 * (v - y)) / pitch)
      )
      const ends = row.filter(([, v]) => Math.abs(v - y) < 0.0001)
      if (ends.length < 2) continue
      const a = Math.min(...ends.map((p) => p[0])),
        b = Math.max(...ends.map((p) => p[0]))
      face(
        k,
        [
          [a, y, 0],
          [b, y, 0],
          [b, y, 0.016],
          [a, y, 0.016],
        ],
        flat('#211e1b'),
        [
          [a, 0],
          [b, 0],
          [b, 0.016],
          [a, 0.016],
        ]
      )
    }
  }
}

function corner(k: Kit) {
  k.box(0.94, 1.81, 0.018, 0.75, 0.36, 0.04, '#bcbcb0')
  const type = { font: 'Arial,sans-serif', weight: 700, height: 0.84, border: false }
  k.sign(0.94, 1.899, 0.043, 0.64, 0.093, 'NEW COURT', 'transparent', '#202226', 0, type)
  k.sign(0.97, 1.794, 0.044, 0.47, 0.067, 'The Foundation', 'transparent', '#292b2e', 0, type)
  k.sign(0.97, 1.724, 0.044, 0.47, 0.067, 'of Edward Storey', 'transparent', '#292b2e', 0, type)

  // The corner downpipe and the paired TV aerial above the western gutter.
  k.rod(-0.065, 0, -0.096, -0.065, 6.42, -0.096, 0.041, dark, 6)
  k.rod(-0.065, 6.42, -0.096, -0.32, 6.47, -0.096, 0.041, dark, 6)
  for (const y of [0.55, 2.98, 5.35]) k.box(-0.052, y, -0.096, 0.124, 0.04, 0.097, '#2b2624')
  const iron = 'metal:#444342'
  k.box(-0.035, 5.4, -0.22, 0.095, 0.086, 0.064, iron)
  k.rod(-0.06, 5.4, -0.22, -0.44, 6.35, -0.22, 0.017, iron, 5)
  k.rod(-0.44, 6.35, -0.22, -0.44, 7.18, -0.22, 0.017, iron, 5)
  for (const y of [6.62, 7.13]) {
    k.box(-1.03, y, -0.22, 1.22, 0.018, 0.018, iron)
    for (let i = 0; i < 9; i++) k.box(-0.63 - 0.124 * i, y, -0.22, 0.01, 0.012, 0.31, iron, 0.23)
    for (const side of [-1, 1]) k.rod(-0.58, y, -0.22, -0.61, y + side * 0.22, -0.22, 0.008, iron, 4)
  }
}

function chestertonGable(k: Kit) {
  const [main] = plan.volumes
  // Keep every edge in the eaves and verge calculations. Lift just the
  // standard infill on these three walls to make room for the cut faces.
  const front = main.walls.filter((w) => w.source.some((i) => i <= 2))
  const walls = main.walls.map((w) => (front.includes(w) ? { ...w, foot: plan.options.ridge! + 0.1 } : w))
  paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }] })
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    for (const wall of front)
      later(k, () =>
        alongEdge(k, wall.p, wall.q, (w) => {
          const edge = wall.source[0]
          const holes = openings(edge)
          const base =
            k.scope === 'district'
              ? wallProfile(toWorld(plan.frame, wall.p), toWorld(plan.frame, wall.q), plan.datum, -0.12).base
              : 0
          paintWall(k, {
            w,
            base,
            tops: [
              [0, boarding],
              [w, boarding],
            ],
            holes,
            paint: () => stock,
            sills: 'street',
          })
          boards(k, wall)
          for (const o of holes) casement(k, o, edge === 2)
          if (edge === 2) corner(k)
        })
      )
  })
}

export default { homes: { w131311042: chestertonGable } } satisfies Place
