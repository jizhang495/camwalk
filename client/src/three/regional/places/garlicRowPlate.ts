import type { Kit } from '../../kit'
import { coat, face, panel, type Point } from '../homeFinish'
import { paintWall } from '../homeFronts'
import { homePlans, lengthOf, type HomePlan } from '../homePlan'
import { eavesLine, overhangs, wallTop } from '../homeRoof'
import { terraceOpening } from '../homeTerrace'
import type { Place } from '../placePainters'
import { openings, paintHome, type HomeWallPainter } from '../suburbanHome'

// Alan Murray-Rust, 8 June 2021. https://www.geograph.org.uk/photo/6870719
// The cast plate spans about three and a half stretchers. Capitals G and R
// are taller, and the dark rim stands proud of the worn pale field.
function plate(k: Kit, x: number) {
  const y = 5.425,
    rim = 'enamel:#232326'
  k.box(x, y, 0.008, 0.775, 0.15, 0.018, rim)
  k.box(x, y, 0.018, 0.759, 0.134, 0.01, 'stone:#fff1cd')
  for (const s of [-1, 1]) {
    k.box(x, y + s * 0.071, 0.022, 0.775, 0.008, 0.013, rim)
    k.box(x + s * 0.3835, y, 0.022, 0.008, 0.134, 0.013, rim)
  }
  k.sign(x, y, 0.031, 0.741, 0.127, 'Garlic Row', 'transparent', '#050912', 0, {
    font: 'Georgia, "Times New Roman", serif',
    weight: 700,
    height: 1.21,
    tracking: 0.014,
    smallCaps: true,
    raised: true,
    border: false,
    pixelsPerMetre: 860,
  })
  for (const u of [-0.327, 0.054, 0.357]) {
    k.cyl(x + u, y, 0.025, 0.01, 0.01, 0.005, 'metal:#925f38', 8, Math.PI / 2)
    k.cyl(x + u, y, 0.03, 0.006, 0.006, 0.009, rim, 6, Math.PI / 2)
  }
}

// A rolled iron end on the existing front gutter. The run itself stays
// aligned with the next house. The end wall runs from rear to front.
function stopEnd(k: Kit, x: number, y: number, z: number) {
  const iron = 'enamel:#1d2229'
  const at = (i: number, depth: number, r: number): Point => [
    x + r * Math.cos((i * Math.PI) / 8),
    y - r * Math.sin((i * Math.PI) / 8),
    depth,
  ]
  for (let i = 0; i < 8; i++) {
    const l = at(i, z + 0.031, 0.072),
      r = at(i + 1, z + 0.031, 0.072)
    k.tri([x, y, z + 0.031], r, l, iron)
    k.tri(l, r, at(i, z - 0.013, 0.068), iron)
    k.tri(r, at(i + 1, z - 0.013, 0.068), at(i, z - 0.013, 0.068), iron)
  }
}

const garlicEnd: HomeWallPainter = (k, plan, edge, wall) => {
  const { w, tops, holes, phase = 0 } = wall
  // Both colours use the same Flemish bond. Three whole courses in the
  // shared 26-course, two-metre stock repeat pass just above the plate.
  const buff = coat('gault:#766f4f:#665638:0.53'),
    red = coat('gault:#432418:#705b3c:0.58'),
    bottom = 72 / 13,
    top = 75 / 13
  // Keep the planned low side sash and its recessed jambs.
  const paint = () => buff
  paintWall(k, {
    ...wall,
    tops: [
      [0, 2.95],
      [w, 2.95],
    ],
    paint,
  })
  for (const o of holes) terraceOpening(k, plan, o, paint, false)
  // Continue the existing lower string from Newmarket Road.
  panel(k, 0, w, 2.95, 3.19, 0, red, phase)
  panel(k, 0, w, 3.19, bottom, 0, buff, phase)
  panel(k, 0, w, bottom, top, 0, red, phase)
  const gable: Point[] = [
    [0, top, 0],
    [w, top, 0],
    ...tops
      .slice()
      .reverse()
      .map(([u, h]): Point => [u, h, 0]),
  ]
  face(
    k,
    gable,
    buff,
    gable.map(([u, h]) => [u + phase, h])
  )
  plate(k, w - 0.485)
  // Thin mortared rake and exposed tile edges. Carry the two pitches
  // right out over the front and rear gutters, keeping the terrace line.
  const line = eavesLine(plan.main, overhangs(plan, plan.main)).find((l) => l.edge === edge)!
  const { p, q } = edge
  const shift = ((line.p[0] - p[0]) * (q[0] - p[0]) + (line.p[1] - p[1]) * (q[1] - p[1])) / w
  const rake = wallTop(plan.main.planes, line)
  for (let i = 1; i < rake.length; i++) {
    const [a, u] = rake[i - 1],
      [b, v] = rake[i]
    const x = shift + (a + b) / 2,
      y = (u + v) / 2,
      length = Math.hypot(b - a, v - u),
      angle = Math.atan2(v - u, b - a)
    k.box(x, y - 0.033, line.out / 2, length, 0.038, line.out + 0.004, '#736144', 0, 0, angle)
    k.box(x, y - 0.006, line.out / 2, length, 0.016, line.out + 0.018, '#342b26', 0, 0, angle)
  }
  const [end, height] = rake[rake.length - 1]
  stopEnd(k, shift + end + 0.046, height + 0.011, line.out)
  return true
}

function endHome(k: Kit, plan: HomePlan) {
  const edge = plan.main.edges.find((e) => e.face === 'left')
  if (!edge) return paintHome(k, plan)
  // The tile cap joins the roof directly, without a timber bargeboard.
  // Mark that join on a drawing copy only. Keep the original openings
  // below the cap, since a fully joined edge normally omits side lights.
  const holes = openings(plan, plan.main, edge, k.scope === 'district')
  if (holes.some((o) => o.kind !== 'window' || !o.lights || o.top > 2.95)) return paintHome(k, plan)
  const cap = { from: 0, to: lengthOf(edge), low: plan.eaves - 0.06, top: plan.ridge, joined: true }
  const end = { ...edge, covers: [...edge.covers, cap] }
  const edges = plan.main.edges.map((e) => (e === edge ? end : e))
  const drawing = { ...plan, main: { ...plan.main, edges } }
  paintHome(k, drawing, false, (kit, home, e, wall) => e === end && garlicEnd(kit, home, e, { ...wall, holes }))
}

export default {
  homes: {
    w137342137(k, site) {
      const homes = homePlans.get(site.id)!
      endHome(k, homes[0])
      for (const plan of homes.slice(1)) paintHome(k, plan)
    },
  },
} satisfies Place
