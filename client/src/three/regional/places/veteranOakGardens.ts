import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { beside, blockPlans, type BlockPlan, type Volume, type Wall } from '../homeBlockPlan'
import { sheet, type Point } from '../homeFinish'
import { balustrade } from '../homeModern'
import { toWorld } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { shrub, sheet as surface } from '../placeParts'

// Veteran Oak Apartments. The projecting eaves fold with each change
// of direction, including the re-entrant corner at Oak. Main walls,
// inset balconies and floors come from the street study of Rudduck Way.
// https://www.geograph.org.uk/photo/6317755
// https://alisonbrooksarchitects.com/project/knights-park-cambridge/
function cornice(k: Kit, { ring, options }: Volume) {
  const eaves = options.eaves!
  // Unit vectors pointing out across each wall in the block's U,V frame.
  const outward = ring.map(([u, v], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    const length = Math.hypot(a - u, b - v)
    return [(b - v) / length, (u - a) / length]
  })
  // Mitre the two slopes and the metal drip around each corner.
  const ends = ring.map(([u, v], i) => {
    const [a, b] = outward[(i + ring.length - 1) % ring.length]
    const [x, z] = outward[i]
    const scale = 1 / (1 + a * x + b * z)
    const at = (out: number, up: number): Point => [
      u + (x + a) * out * scale,
      eaves + up,
      -v - (z + b) * out * scale,
    ]
    return [at(-0.03, -0.06), at(0.82, 0.13), at(1.48, 0.46), at(1.48, 0.55), at(-0.095, 0.46)]
  })
  const paint = ['#a39178', '#8e7e6c', 'metal:#d8d5c5', '#998c7e']
  for (const [i, a] of ends.entries()) {
    const b = ends[(i + 1) % ends.length]
    for (const [j, tint] of paint.entries()) surface(k, [a[j], b[j], b[j + 1], a[j + 1]], tint)
  }
}

// Picture 17 shows the rods in front of the recessed glazing, and a
// clear guard to the terrace above. Open on the ground floor.
// https://homes.bidwells.co.uk/properties/rudduck-way-cambridge-cambridgeshire2/rps_bid-CAM260415/
function bridge(k: Kit, { walls, floors, options }: Volume) {
  const terrace = options.eaves!
  for (const side of [1, 3]) {
    const { p, q } = walls[side]
    alongEdge(k, p, q, (w) => {
      for (const y of [floors[0] + 0.02, floors[1], terrace - 0.08])
        k.box(w / 2, y + 0.067, 0.018, w, 0.17, 0.17, 'metal:#b5a38b')
      const n = Math.round(w / 0.147)
      for (let i = 1; i < n; i++) {
        const x = (w * i) / n
        sheet(k, x - 0.014, x + 0.014, floors[0] + 0.13, terrace - 0.064, 0.102, i % 3 ? '#b8ae98' : '#756b5c')
      }
      balustrade(k, 0, w, terrace, 0.031, 'glass:#8a7b69')
      if (side === 1) {
        // One timber screen between the two private terraces.
        k.box(w * 0.48, terrace + 0.91, -1.54, 0.09, 1.82, 2.98, 'wood:#695c4c')
        k.box(w * 0.71, terrace + 0.25, -0.61, 1.48, 0.5, 0.49, '#524a44')
        for (let i = -1; i < 2; i++)
          clump(k, [w * 0.71 + i * 0.48, terrace + 0.4, -0.61], 0.58 + i * 0.07, 0.75, '#546339', {
            seed: 31 + i,
            cards: 10,
          })
      }
    })
  }
}

// Two slatted doors at the end of w501347202. The pair is wider than
// three of the bays above. The private entrance to their right remains.
function parking(k: Kit, foot: number) {
  for (const x of [2.04, 5.66]) {
    const head = 2.28
    sheet(k, x - 1.65, x + 1.65, foot, head, 0.023, '#3b332e')
    for (let i = 1; i <= 4; i++) {
      const y = head - 0.17 - i * 0.4
      for (const side of [-1, 1])
        sheet(k, x + 0.804 * side - 0.757, x + 0.804 * side + 0.757, y, y + 0.069, 0.048, '#866d4b')
    }
    for (const side of [-1, 1])
      k.box(x + 1.671 * side, (foot + head) / 2, 0.065, 0.122, head - foot, 0.17, 'metal:#978775')
    k.box(x, head + 0.126, 0.072, 3.48, 0.252, 0.19, '#605242')
    k.box(x, head + 0.12, 0.17, 0.31, 0.076, 0.04, '#c6bc9c')
  }
  k.box(3.88, 2.691, 0.11, 7.56, 0.36, 0.26, 'stone:#baaa95')
}

// At Beech the upper bars lean alternately, with a wider gap at the
// head of each pair. Use thin folded strips on the repeated windows.
function grille(k: Kit, x: number, y: number, w: number) {
  const l = x - w / 2,
    top = y + 1.08
  const paint = '#776046'
  sheet(k, l, l + w, top - 0.04, top, -0.049, paint)
  sheet(k, l, l + w, y + 0.06, y + 0.083, -0.049, paint)
  const n = Math.round(w / 0.147)
  for (let i = 0; i < n; i++) {
    const a = l + (w * (i + 0.5)) / n
    const b = a + (i % 2 ? 0.035 : -0.035)
    surface(
      k,
      [
        [a - 0.011, y + 0.07, -0.051],
        [a + 0.011, y + 0.07, -0.051],
        [b + 0.011, top, -0.051],
        [b - 0.011, top, -0.051],
      ],
      paint
    )
  }
}

function details(k: Kit, plan: BlockPlan, wall: Wall) {
  const beech = plan.id === 'w640386511'
  const edge = wall.source[0]
  if (beech && edge === 0) parking(k, k.ground(3.85, 0.054) - plan.datum - 0.13)
  for (const { letter, x, w, low, top, floor } of wall.openings) {
    if (letter !== 'F' && letter !== 'R') continue
    const r = w / 2
    const y = floor === 4 ? plan.options.eaves! - 0.055 : plan.volumes[0].floors[floor + 1] - 0.11
    sheet(k, x - r, x + r, top, y, 0.016, '#847463')
    if (!floor) continue
    // The recessed loggias already have rails in paintBlockPlan.
    if (letter === 'F') grille(k, x, low, w)
    if (beech && edge === 0 && ((floor === 4 && x < 2) || (floor === 2 && x > 13))) {
      k.box(x, low + 1.02, 0.062, 0.59, 0.168, 0.207, '#524139')
      for (let i = -1; i <= 1; i++)
        clump(k, [x + i * 0.17, low + 1.08, 0.11], 0.17, 0.82, i ? '#b34643' : '#702135', {
          seed: plan.seed + i,
          cards: 6,
        })
    }
  }
}

function planting(k: Kit, plan: BlockPlan) {
  const ash = plan.id === 'w640386510'
  const wall = plan.volumes[0].walls.find((w) => w.source.includes(ash ? 6 : 0))!
  const length = ash ? 15 : 7
  for (let i = 0; i < length; i++) {
    const p = beside(wall, (ash ? 0.46 : 9.98) + i * 0.62, 0.86)
    const [x, z] = toWorld(plan.frame, p)
    shrub(k, x, z, 0.56 + 0.082 * Math.sin(2.14 * i), ash ? '#6c7c52' : '#556333')
  }
}

export default {
  *paint(k) {
    for (const id of ['w640386509', 'w640386510', 'w640386511']) {
      const plan = blockPlans.get(id)!
      const { frame, volumes } = plan
      const at = (draw: () => void) =>
        rigid(k, plan.datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), draw))
      at(() => {
        cornice(k, volumes[0])
        if (volumes[1]) bridge(k, volumes[1])
      })
      if (id !== 'w640386509') planting(k, plan)
      yield
      for (const wall of volumes[0].walls)
        if (wall.recess) {
          at(() => alongEdge(k, wall.p, wall.q, () => details(k, plan, wall)))
          yield
        }
    }
  },
} satisfies Place
