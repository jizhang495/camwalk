import { rigid, type Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { along } from './placeParts'
import { at, fence, lamps, shelter, stop } from './places/plans/babbageStop'

// West along w53600488. Hugh Venables, Geograph 6004346 (9 November 2018)
// and 7254359 (11 August 2022). The shelter is in the later view only.
// Positions are estimated relative to w1575393570 and the plaza opposite.
const steel = 'metal:#b7bdbe',
  trim = 'metal:#80898d',
  pane = 'plateGlass:#a5bdc0'

/** Open towards -Z. Only the roof projects out over the through path. */
function waitingArea(k: Kit, width: number, depth: number) {
  const half = width / 2,
    lip = 1.23,
    span = depth + lip + 0.1,
    centre = span / 2 - lip
  for (const x of [-half, half]) {
    k.box(x, 1.16, 0, 0.1, 2.48, 0.1, steel)
    k.box(x, 1.19, depth / 2, 0.016, 2.12, depth - 0.09, pane)
    for (const y of [0.12, 2.26]) k.box(x, y, depth / 2, 0.05, 0.055, depth, trim)
    k.box(x, 1.2, -0.052, 0.03, 2.22, 0.008, 'enamel:#c8d270')
  }
  for (let i = 0; i <= 3; i++) {
    const x = -half + (i * width) / 3
    k.box(x, 1.16, depth, 0.09, 2.48, 0.09, steel)
    k.box(x, 2.365, centre, 0.072, 0.09, span, trim)
    if (i < 3) k.box(x + width / 6, 1.19, depth, width / 3 - 0.08, 2.12, 0.016, pane)
  }
  for (const y of [0.12, 2.26]) k.box(0, y, depth, width, 0.055, 0.05, trim)
  k.box(0, 2.43, centre, width + 0.18, 0.05, span, 'metal:#c7ccca')
  for (const z of [-lip, depth + 0.1]) k.box(0, 2.43, z, width + 0.24, 0.1, 0.05, steel)
  for (const x of [-half - 0.09, half + 0.09]) k.box(x, 2.43, centre, 0.06, 0.1, span - 0.052, steel)
}

/** Blue flag on the existing column. The case opens onto the pavement. */
function stopFlag(k: Kit) {
  k.cyl(0, 0.56, 0, 0.095, 0.105, 1.24, steel)
  k.cyl(0, 3.38, 0, 0.072, 0.087, 4.44, steel)
  for (const y of [2.48, 3.12]) {
    k.cyl(0, y, 0, 0.094, 0.094, 0.025, trim)
    k.box(0, y, -0.25, 0.03, 0.025, 0.48, trim)
  }
  k.box(0, 2.8, -0.278, 0.034, 0.62, 0.35, 'enamel:#185385')
  for (const s of [-1, 1])
    k.sign(s * 0.019, 3.064, -0.278, 0.344, 0.078, 'Bus stop', '#ecce55', '#243442', (s * Math.PI) / 2, {
      weight: 700,
      border: false,
    })
  // Route colours and paper behind the metal lip, without service names or times.
  k.box(0, 1.14, -0.15, 0.28, 1.12, 0.15, trim)
  k.box(0, 1.14, -0.226, 0.248, 1.08, 0.005, 'enamel:#2779a3')
  k.box(0, 0.956, -0.229, 0.225, 0.65, 0.002, '#e7e8df')
  for (const [i, tint] of ['#296da5', '#b55f44', '#e9bd50', '#375886'].entries())
    k.box(0, 0.69 + i * 0.053, -0.231, 0.21, 0.022, 0.002, tint)
}

function pairedLamp(k: Kit) {
  k.cyl(0, 0.59, 0, 0.075, 0.085, 1.3, trim, 10)
  k.cyl(0, 3.31, 0, 0.04, 0.06, 4.18, steel, 10)
  for (const s of [-1, 1]) {
    k.rod(0, 5.03, 0, 0, 5.16, s * 0.99, 0.027, trim)
    k.ball(0, 5.17, s * 0.98, 0.143, 0.055, 0.22, trim)
    k.box(0, 5.122, s * 0.98, 0.16, 0.02, 0.28, '#edeae0')
  }
}

export function babbageShelter(k: Kit) {
  const origin = at(0, 0),
    yaw = yawOf(origin, at(1, 0))
  k.at(origin[0], 0, origin[1], yaw, () => {
    const { east, west, front, back } = shelter
    const mid = (east + west) / 2
    rigid(k, k.ground(mid, (front + back) / 2), () =>
      k.at(mid, 0, front, 0, () => waitingArea(k, west - east, back - front))
    )
    rigid(k, k.ground(...stop), () => k.at(stop[0], 0, stop[1], 0, () => stopFlag(k)))
    for (const [t, r] of lamps) rigid(k, k.ground(t, r), () => k.at(t, 0.034, r, 0, () => pairedLamp(k)))
  })
  // The four horizontal boards follow the fall of the car park edge.
  along(k, [at(...fence[0]), at(...fence[1])], 2.4, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, 0.62, 0.015, 0.11, 1.38, 0.07, 'matte:#877b65')
    for (const y of [0.17, 0.52, 0.87, 1.22]) k.box(0, y, -0.03, size - 0.008, 0.14, 0.04, 'matte:#a89b81')
  })
}
