import { rigid, terrain, type Kit } from '../../kit'
import { footwayBack, forecourt } from '../footwayBack'
import { blockPlans, type Opening } from '../homeBlockPlan'
import { sheet } from '../homeFinish'
import { balustrade } from '../homeModern'
import type { Place } from '../placePainters'
import { along } from '../wallFrame'

// Travelodge, Newmarket Road. N Chadwick, 3 June 2016.
// https://www.geograph.org.uk/photo/5219958
// The narrower screen has extra crossbars. In the wider one, the rails
// sit behind the mullions. Estimate the divisions from the 6.18 m return.
const frame = 'enamel:#373d41'
function stairGlazing(k: Kit, floors: number[]) {
  const low = 4.58
  const top = floors.at(-1)! - 0.45
  const middle = (low + top) / 2
  for (const [l, r, tint, rails] of [
    [0.7, 2.6, 'lamplitGlass:#83959f', false],
    [3.05, 5.58, 'lamplitGlass:#887e70', true],
  ] as const) {
    sheet(k, l, r, low, top, 0.04, tint)
    sheet(k, l, r, low, top, 0.16, 'plateGlass:#a5bcc2')
    for (const x of [l, (l + r) / 2, r]) k.box(x, middle, 0.17, 0.069, top - low, 0.084, frame)
    for (const y of [low, top]) k.box((l + r) / 2, y, 0.12, r - l, 0.085, 0.21, frame)
    for (const y of floors.slice(2, -1)) {
      k.box((l + r) / 2, y - 0.12, 0.09, r - l, 0.22, 0.12, 'enamel:#4a4d4c')
      if (rails) balustrade(k, l + 0.04, r - 0.04, y, 0.114, '#604f41', 1.02)
      else sheet(k, l, r, y + 0.51, y + 0.57, 0.18, frame)
      sheet(k, l, r, y + 1.07, y + 1.14, 0.19, frame)
    }
  }
  k.box(1.01, middle, 0.17, 0.054, top - low, 0.084, frame)
}

// Keep the flight inside the existing solid. Only the paved apron in
// front of the bottom riser is walkable. Depth and five rises estimated.
function entrance(k: Kit, { x, w, top, deep }: Opening, datum: number) {
  const l = x - w / 2
  const r = x + w / 2
  const toe = k.ground(x, 0) - datum + 0.03
  const steps = 5
  const rise = 0.15
  const landing = toe + steps * rise
  for (let i = 0; i < steps; i++) {
    const front = -0.3 * i
    const back = i === steps - 1 ? -deep : front - 0.3
    const high = toe + (i + 1) * rise
    // Carry the risers to the building datum below the sloping pavement.
    k.box(x, high / 2, (front + back) / 2, w, high, front - back, 'stone:#bab7b0')
    sheet(k, l, r, high - 0.036, high, front + 0.009, '#d9d7cf')
  }
  const rail = 'metal:#c2c3c1'
  for (const u of [l + 0.12, x + 1.24, r - 0.12]) {
    for (const [y, z] of [
      [toe + rise, -0.1],
      [landing, -1.3],
    ])
      k.box(u, y + 0.46, z, 0.039, 0.92, 0.039, rail)
    k.rod(u, toe + rise + 0.92, -0.1, u, landing + 0.92, -1.3, 0.024, rail, 6)
  }
  // The double doors occupy the first two of the six lights between the 160 mm end posts.
  const bay = (w - 0.16) / 6
  const meeting = l + 0.08 + bay
  for (const u of [meeting - bay / 2, meeting + bay / 2]) {
    k.box(u, landing + 0.085, -deep + 0.09, bay, 0.17, 0.048, frame)
    k.box(u, landing + 1.02, -deep + 0.09, bay, 0.095, 0.048, frame)
  }
  for (const u of [meeting - 0.12, meeting + 0.12])
    k.box(u, landing + 1, -deep + 0.136, 0.035, 0.42, 0.067, rail)
  k.box(x, top + 0.13, 0.31, w + 0.34, 0.26, 0.78, frame)
  k.sign(x, 4, 0.08, 4.68, 0.83, 'Travelodge', '#30383e', '#f7f6ee', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.8,
  })
  for (const u of [x - 2, x, x + 2]) k.box(u, top - 0.013, 0.38, 0.16, 0.023, 0.12, 'light:#fff0d5')
}

export default {
  *paint(k) {
    const { site, datum, volumes } = blockPlans.get('w238100179')!
    const { floors, walls } = volumes[0]
    const [door] = walls.find((wall) => wall.source.includes(18))!.openings
    const [a, b] = site.points.slice(18, 20)
    rigid(k, datum, () =>
      along(k, a, b, () => {
        stairGlazing(k, floors)
        entrance(k, door, datum)
      })
    )
    yield
    // The night view gives no paving bond. Estimate a flagged apron as
    // wide as the projection, meeting the back of the south pavement.
    const back = footwayBack('w367718570', -1)
    terrain(k, () => forecourt(back, [a, b], (p, q, r) => k.tri(p, q, r, 'flags:#c1beb6')))
  },
} satisfies Place
