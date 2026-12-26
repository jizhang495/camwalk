import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { wallProfile } from '../foundations'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans, type BlockPlan, type Wall } from '../regional/homeBlockPlan'
import { coat, face, panel, shaded } from '../regional/homeFinish'
import { court, courtYaw, party } from '../regional/places/plans/signetLandings'

// 1–7 Signet Court. The dated directions and the Unit 1 photograph
// locate the vehicle opening on Swann's Road. The footway is separate.
// https://www.wavefx.co.uk/download/wavefx_map.pdf#page=1
// https://media.rightmove.co.uk/292k/291920/164691914/291920_4304FH_DOC_00_0000.pdf#page=2
// https://propertylinkassets.estatesgazette.com/images/20220805/1-106542443.pdf#page=2
// On the 16 December 2026 map w1304923077 shares a node with each
// elevation and turns inside the corner beside 8–12. Estimate the
// lining and fittings. Keep the EA 2022 roof bars and the drive.
// https://www.openstreetmap.org/way/1304923077

// The two adjoining open bays in the plan supply the collision floor.
// Draw open mouths here and line their common space once. The street
// plan itself is also used by the motor and must remain unchanged.
function mouths(wall: Wall): Wall {
  if (!wall.openings.some((o) => o.letter === 'U')) return wall
  const side = wall.source.includes(5)
  const openings = wall.openings.map((o) => {
    if (o.letter !== 'U') return o
    if (!side) return { ...o, letter: 'O' }
    const start = o.x - o.w / 2
    return { ...o, letter: 'O', x: (start + party) / 2, w: party - start }
  })
  if (side) {
    // Carry the upper office windows over the entrance only. Beyond
    // the party wall the hipped roof next door rises against this face.
    for (const o of wall.openings) if (o.floor && o.letter === 'W') openings.push({ ...o, x: 4.84 })
  }
  return { ...wall, openings }
}

function turn(k: Kit, plan: BlockPlan) {
  const side = plan.volumes[0].walls.find((w) => w.source.includes(5))!
  const bay = side.openings.find((o) => o.letter === 'U')!
  const start = bay.x - bay.w / 2
  const end = Math.hypot(side.q[0] - side.p[0], side.q[1] - side.p[1])
  const { top, deep } = bay
  const foot =
    k.scope === 'district' ? wallProfile(court(start, 0), court(end, deep), plan.datum, -0.14).base : 0
  const brick = coat('gault:#bd9b70')
  const course = coat('brick:#92513b')
  const [x, z] = court(0, 0)
  k.at(x, 0, z, courtYaw, () => {
    // Brickwork returns behind the opening, then follows the party
    // wall to the narrow mouth under the first bay of edge 6.
    const lining = (l: number, r: number) => {
      panel(k, l, r, foot, top, 0, shaded(brick, 0.74))
      panel(k, l, r, foot, 0.24, 0.009, shaded(course, 0.79))
    }
    k.at(0, 0, -deep, 0, () => lining(start, end))
    k.at(start, 0, 0, Math.PI / 2, () => lining(0, deep))
    k.at(0, 0, -0.022, Math.PI, () => lining(-end, -party))
    face(
      k,
      [
        [end, top, 0],
        [start, top, 0],
        [start, top, -deep],
        [end, top, -deep],
      ],
      shaded(coat('render:#b7b3ac'), 0.72),
      [
        [end, 0],
        [start, 0],
        [start, deep],
        [end, deep],
      ]
    )
    // The No. 7 particulars mention external lighting. Estimate the
    // positions of two shallow fittings between the brick heads.
    panel(k, start - 0.12, party, top, top + 0.19, 0.021, { ...course, turn: Math.PI / 2 })
    for (const u of [5.46, 10.88]) {
      k.box(u, top - 0.028, -deep / 2, 0.7, 0.053, 0.206, 'metal:#484b49')
      k.box(u, top - 0.062, -deep / 2, 0.631, 0.024, 0.154, 'light:#eee9d3')
    }
  })
}

export default {
  id: 'w171931900',
  name: 'Signet Court',
  view: [2286.39, -1134.02, 2277.1, -1126.97, 3.4],
  eaves: 8.3,
  roofRise: 2.6,
  wall: 'gault:#bd9b70',
  roof: 'concrete:#564740',
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    paintBlockPlan(k, {
      ...plan,
      volumes: [{ ...main, walls: main.walls.map(mouths) }, ...rest],
      // signetLandings fits the entire footway to the walls. Keep
      // just the separate vehicle crossing in the block painter.
      paths: [],
      under: plan.under.filter((cut) => cut.through),
    })
    turn(k, plan)
    return true
  },
} satisfies BuildingDetail
