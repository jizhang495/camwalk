import type { Kit } from '../kit'
import { origin, pavilion, yaw, yew, lawnSide } from '../regional/scholarsGardenPlan'
import { hedge, pave, sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// White garden pavilion in the middle of the yew hedge between the two halves of the
// Scholars' Garden, which Sylvia Crowe laid out in 1952:
// https://www.parksandgardens.org/places/st-johns-college-cambridge
//
// The front shows in one photograph, taken in July 2011 at dusk and looked at only:
// https://www.patrickcomerford.com/2011/07/midsummer-night-of-shakespeare-at-saint.html
// It has a low hipped roof of pale sheets with raised seams, a white fascia, slim white
// posts, upright white boards, a wide boarded opening in the middle and a dark brick base
// behind a strip of paving. A bush hides the north end, which is drawn like the south one.
// The Environment Agency survey of 2022 gives 2.7 m for the roof and 2.1 m for the hedge,
// and shows the hedge ending against both ends of the building.
// Estimates: the back and both ends, the leaves of the doors, and every size but the
// outline and those two heights.
const white = 'matte:#e9e7df',
  shade = 'matte:#b9b7af',
  joint = 'matte:#8f8e88',
  sheets = 'metal:#8d979c',
  seam = 'metal:#a3adb1',
  base = 'brick:#8b6a60'

/** Upright boards from l to r on the current wall, with a shadow line at each joint. */
function boards(k: Kit, l: number, r: number, low: number, high: number, z: number, wide = 0.125) {
  k.box((l + r) / 2, (low + high) / 2, z - 0.03, r - l, high - low, 0.06, white)
  const n = Math.max(1, Math.round((r - l) / wide))
  for (let i = 1; i < n; i++)
    k.box(l + ((r - l) * i) / n, (low + high) / 2, z + 0.001, 0.012, high - low, 0.006, joint)
}

function roof(k: Kit) {
  const { w, d, eaves: y, ridge } = pavilion,
    hip = d / 2
  const [a, b, c, e]: P3[] = [
      [0, y, 0],
      [w, y, 0],
      [w, y, -d],
      [0, y, -d],
    ],
    l: P3 = [hip, ridge, -hip],
    r: P3 = [w - hip, ridge, -hip]
  sheet(k, [a, b, r, l], sheets)
  sheet(k, [c, e, l, r], sheets)
  sheet(k, [b, c, r], sheets)
  sheet(k, [e, a, l], sheets)
  // Raised seams run up both slopes and end on the ridge or on a hip.
  const n = 6
  for (let i = 1; i < n; i++) {
    const x = (w * i) / n,
      run = Math.min(hip, x, w - x),
      top = y + ((ridge - y) * run) / hip
    for (const back of [false, true])
      k.rod(x, y + 0.01, back ? -d : 0, x, top + 0.01, back ? run - d : -run, 0.018, seam, 5)
  }
  for (const [p, q] of [
    [a, l],
    [b, r],
    [c, r],
    [e, l],
    [l, r],
  ])
    k.rod(...p, ...q, 0.03, seam, 6)
  // Fascia on all four sides over a boarded underside.
  for (const z of [-0.02, 0.02 - d]) k.box(w / 2, y - 0.085, z, w, 0.17, 0.04, white)
  for (const x of [0.02, w - 0.02]) k.box(x, y - 0.085, -d / 2, 0.04, 0.17, d - 0.08, white)
  k.box(w / 2, y - 0.15, -d / 2, w - 0.08, 0.03, d - 0.08, shade)
}

function paint(k: Kit) {
  const { w, d, over, floor, eaves } = pavilion,
    head = eaves - 0.165,
    wide = w - 2 * over,
    deep = d - 2 * over
  k.box(w / 2, floor / 2 - 0.2, -d / 2, wide + 0.08, floor + 0.4, deep + 0.08, base)
  // The wall stands a little behind the posts.
  k.at(w / 2, 0, -over - 0.09, 0, () => {
    const half = wide / 2,
      door = 1.3
    for (const s of [-1, 1]) {
      const [l, r] = s < 0 ? [-half + 0.09, -door] : [door, half - 0.09]
      boards(k, l, r, floor, head, 0)
      k.box(s * (half - 0.045), (floor + head) / 2, 0.045, 0.09, head - floor, 0.09, white)
      k.box(s * (door + 0.02), (floor + head) / 2, 0.035, 0.09, head - floor, 0.07, white)
    }
    // Four boarded leaves close the opening, a hand's breadth behind the walls.
    k.box(0, (floor + head) / 2, -0.1, 2 * door, head - floor, 0.02, 'matte:#4c4a46')
    for (let i = 0; i < 4; i++) {
      const l = -door + 0.03 + (i * (2 * door - 0.06)) / 4
      boards(k, l + 0.012, l + (2 * door - 0.06) / 4 - 0.012, floor + 0.02, head - 0.02, -0.03)
    }
    for (const x of [-0.07, 0.07]) k.box(x, 1.15, -0.015, 0.025, 0.14, 0.03, 'metal:#5b5d5c')
  })
  for (const s of [-1, 1])
    k.at(w / 2 + s * (wide / 2 - 0.02), 0, -d / 2 - 0.02, (s * Math.PI) / 2, () =>
      boards(k, 0.05 - deep / 2, deep / 2 - 0.05, floor, head, 0)
    )
  k.at(w / 2, 0, over - d + 0.02, Math.PI, () => boards(k, 0.02 - wide / 2, wide / 2 - 0.02, floor, head, 0))
}

const model: BuildingDetail = {
  id: 'w1564060125',
  name: 'Scholars’ Garden Pavilion, St John’s College',
  aliases: ['Scholars’ Garden', 'St John’s College Scholars’ Garden'],
  view: [-364.6, -555.4, -370.6, -550, 1.5],
  wall: white,
  roof: sheets,
  eaves: pavilion.eaves,
  roofRise: pavilion.ridge - pavilion.eaves,
  mass(k) {
    k.at(origin[0], 0, origin[1], yaw, () => paint(k))
    k.at(origin[0], 0, origin[1], yaw, () => roof(k))
    if (k.scope === 'building') return true
    const { w } = pavilion
    pave(
      k,
      [lawnSide(0.2, -0.3), lawnSide(w - 0.2, -0.3), lawnSide(w - 0.2, 0.75), lawnSide(0.2, 0.75)],
      -0.01,
      'flags:#cfc8b8'
    )
    for (const line of yew.lines) hedge(k, line, yew.height, yew.depth, '#587548')
    return true
  },
}
export default model
