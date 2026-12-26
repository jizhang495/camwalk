import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { bar } from '../hillsVillas'
import { coat } from '../homeFinish'
import { homePlans, toLocal } from '../homePlan'
import { turretOver } from '../homeVilla'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import plan, { cornerHouse, gate } from './plans/greshamRoad'

// The 2012 appraisal identifies the second long gault wall. The college
// records a gated parking area behind 3 and 4 St Paul's Road. Estimate
// the height, coping, ironwork and entrance from the run to w1044451727.
// https://www.greatercambridgeplanning.org/media/oi2fbcnx/new-town-and-glisson-road-conservation-area-appraisal.pdf#page=28
// https://www.cai.cam.ac.uk/discover/strategy-and-policies/policies/car-parking-policy
const brick = coat('gault:#a19271').tint,
  coping = 'stone:#b1a993',
  metal = 'metal:#374d45'

function garageGate(k: Kit, h: number) {
  // The four doors face the yard on edge 2. Continue its drive under
  // the closed gate and just under the back of the raised footway.
  pave(
    k,
    [
      [916.82, 559.76],
      [920.45, 563.76],
      [917.56, 566.38],
      [919.2, 573.8],
      [910.4, 578.4],
      [906.27, 569.94],
    ],
    -0.03,
    'asphalt:#aaa59b'
  )
  along(k, gate, Infinity, (w) => {
    for (const side of [-1, 1]) {
      const span = w / 2 - 0.32
      k.at(side * (span / 2 + 0.045), 0, 0, 0, () => {
        for (const x of [-span / 2, span / 2]) k.box(x, h / 2 + 0.04, 0, 0.072, h - 0.08, 0.075, metal)
        for (const y of [0.14, h - 0.1]) k.box(0, y, 0, span, 0.065, 0.05, metal)
        for (let i = 1; i < 14; i++) bar(k, (i / 14 - 0.5) * span, 0.14, h - 0.02, 0, metal, 0.016)
      })
    }
    k.box(0, 1.04, 0, 0.22, 0.19, 0.11, metal)
  })
}

// Iona, 1895. Fig. 26 and the two splays in the mapped outline.
// https://capturingcambridge.org/wp-content/uploads/2021/06/1315CCR100AMC217AnneCooper7.pdf#page=11
// The wider bay already has brickwork and windows in the street study.
// Fit only its cap, matching the other turret's estimated rise and slate.
function secondTurret(k: Kit) {
  const house = homePlans.get(cornerHouse)?.[0]
  if (!house?.bay || house.site.points.length !== 16) return
  const { frame, bay } = house
  const wing = house.wings.find((w) => w.place === 'front' && w.ring.every(([u]) => u < 0))
  if (!wing?.wing) return
  const eaves = wing.wing.eaves
  const [l, p, q, r] = house.site.points.slice(5, 9).map((point) => toLocal(frame, point))
  const rim: Vec2[] = [
    [l[0], 0],
    [p[0], -p[1]],
    [q[0], -q[1]],
    [r[0], 0],
  ]
  const centre = (p[0] + q[0]) / 2
  rigid(k, house.datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () =>
      turretOver(k, house, { ...bay, centre }, rim, eaves)
    )
  )
}

export default {
  *paint(k) {
    secondTurret(k)
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'gate') garageGate(k, height)
      else gardenWall(k, line, height - 0.06, brick, coping, depth - 0.06)
      yield
    }
  },
} satisfies Place
