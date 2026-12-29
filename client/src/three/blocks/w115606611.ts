import type { Kit } from '../kit'
import { coat, panel, sheet, soldiers } from '../regional/homeFinish'
import { arched, cornice } from '../regional/pumpingStationLights'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The iron arch on Riverside is in front of the flat-headed west light.
// Tim Heaton, 13 August 2024, https://www.geograph.org.uk/photo/7851565
const buff = coat('gault:#95866e:#544a41:0.78')
const header = coat('brick:#925b3d:#664834:0.6')
const steel = 'enamel:#708687'
const pipe = 'enamel:#272625'

// Two top-hung vents over a finer rectangular grid. Keep the leading edges
// of the metal off the panes and leave a shadow behind the soldier course.
function electric(k: Kit, x: number) {
  const low = 1.06,
    high = 3.8,
    left = x - 0.59,
    right = x + 0.59,
    step = (high - low) / 5
  sheet(k, left, right, low, high - step, 0.014, 'glass:#0b1014')
  sheet(k, left, right, high - step, high, 0.014, 'glass:#121d24')
  for (const u of [left, x, right]) {
    k.box(u, (low + high) / 2, 0.031, 0.031, high - low, 0.042, steel)
    k.box(u, high - step / 2, 0.052, 0.055, step, 0.025, steel)
  }
  for (let j = 1; j < 4; j++) k.box(x, low + j * step, 0.031, 1.18, 0.021, 0.035, steel)
  for (const y of [high - step, high]) k.box(x, y, 0.043, 1.22, 0.06, 0.048, steel)
  for (const u of [x - 0.295, x + 0.295]) {
    // The shallow opening lights have a bright lip and dark hinge line.
    k.box(u, high - step + 0.048, 0.055, 0.53, 0.022, 0.026, '#a3aeab')
    k.box(u, high - 0.05, 0.054, 0.53, 0.017, 0.021, '#353f3e')
    for (const side of [-1, 1])
      k.box(u + side * 0.259, high - step / 2, 0.052, 0.014, step - 0.112, 0.029, '#889c98')
  }
  soldiers(
    k,
    [
      [left - 0.025, 3.83, 0.06],
      [right + 0.025, 3.83, 0.06],
      [right + 0.025, 4.04, 0.06],
      [left - 0.025, 4.04, 0.06],
    ],
    header,
    0.21,
    0,
    1.23
  )
  k.box(x, 3.824, 0.027, 1.23, 0.012, 0.064, '#594033')
  k.box(x, 1.047, 0.068, 1.35, 0.103, 0.16, 'stock:#cfc1a6')
}

// The 1937 cornice steps back over individual recessed panels. Continue the
// courses through the piers and plain parapet, with a narrow return at each jamb.
function electricRange(k: Kit, w: number, south: boolean) {
  const bays = south ? [0.177, 0.49, 0.791] : [0.498]
  const width = south ? 1.97 : 2.14
  let from = south ? -0.107 : 0
  const end = south ? w : w + 0.107
  function jamb(x: number, side: number, high = 4.395) {
    k.at(x, 0, 0, (side * Math.PI) / 2, () => panel(k, 0, -side * 0.105, 0.464, high, 0, buff))
  }
  jamb(south ? w : 0, south ? 1 : -1, 5.28)
  panel(k, from, end, 4.395, 5.28, 0.105, buff)
  k.box(w / 2, 5.16, 0.115, w + 0.23, 0.034, 0.029, 'stock:#726859')
  k.box(w / 2, 5.299, 0.05, w + 0.245, 0.04, 0.14, 'stock:#ae9f82')
  k.box(w / 2, 0.421, 0.045, w, 0.087, 0.13, 'brick:#ad7965')
  for (const f of bays) {
    const x = f * w,
      left = x - width / 2,
      right = x + width / 2
    panel(k, from, left, 0.464, 4.395, 0.105, buff)
    jamb(left, 1)
    jamb(right, -1)
    for (let j = 0; j < 3; j++) {
      const depth = 0.036 + j * 0.034
      const bottom = 4.17 + 0.075 * j
      // The projecting courses leave a dark horizontal bed at each step.
      k.box(x, bottom + 0.015, depth / 2, width, 0.03, depth, '#422f25')
      k.box(x, bottom + 0.0525, depth / 2, width, 0.045, depth, 'brick:#956c53')
    }
    electric(k, x)
    from = right
  }
  panel(k, from, end, 0.464, 4.395, 0.105, buff)
  // Two small fittings on the corner pier, one on each return.
  const lamp = south ? 0.4 : w - 0.35
  const height = south ? 4.35 : 4.83
  k.box(lamp, height, 0.142, 0.16, 0.16, 0.08, pipe)
  k.box(lamp, height + 0.05, 0.211, 0.173, south ? 0.101 : 0.205, 0.08, 'enamel:#b4b3a2', 0.26)
  if (!south) return
  // Rainwater hopper between the second and third lights.
  const x = w * 0.643
  k.box(x, 4.83, 0.16, 0.143, 0.32, 0.16, pipe)
  k.box(x, 4.93, 0.17, 0.172, 0.05, 0.177, 'brick:#ac7054')
  k.cyl(x, 4.58, 0.213, 0.197, 0.08, 0.28, pipe, 8)
  k.box(x, 4.73, 0.21, 0.415, 0.062, 0.306, pipe)
  k.cyl(x, 2.24, 0.212, 0.064, 0.064, 4.48, pipe, 10)
  for (const y of [0.76, 2.32, 4.34]) {
    k.cyl(x, y, 0.212, 0.082, 0.082, 0.066, pipe, 10)
    k.box(x, y, 0.134, 0.175, 0.048, 0.09, pipe)
  }
}

// West range from the approach to Equiano Bridge. Historic England
// 1006896, revised 10 August 2026, describes two generations of lights.
// https://historicengland.org.uk/listing/the-list/list-entry/1006896
export default {
  id: 'w115606611',
  name: 'Museum of Technology gas and electric engine houses',
  partOf: 'w115607786',
  view: [1724.7, -977, 1735.9, -974.7, 3.23],
  extra(k, { points: p }) {
    along(k, p[1], p[2], (w) => {
      cornice(k, w, 5.88, 3)
      for (let i = 0; i < 3; i++) arched(k, ((i + 0.5) * w) / 3, 0.94, 4.07, 1.8, 2)
    })
    along(k, p[2], p[3], (w) => {
      const end = 10.47
      cornice(k, end, 5.88, 3)
      for (let i = 0; i < 3; i++) arched(k, ((i + 0.5) * end) / 3, 1.03, 4.07, 1.8, 2)
      k.at(end, 0, 0, 0, () => electricRange(k, w - end, false))
    })
    along(k, p[3], p[0], (w) => electricRange(k, w, true))
  },
} satisfies BuildingDetail
