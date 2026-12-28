import { rigid, terrain, type Kit } from '../../kit'
import { footwayBack, forecourt } from '../footwayBack'
import { raisedBack } from '../footways'
import { sheet } from '../homeFinish'
import { homePlans, toLocal, toWorld, type HomePlan } from '../homePlan'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'

// Both corners of Cowper Road, looking east along Cherry Hinton Road.
// John Sutton, 8 January 2022, https://www.geograph.org.uk/photo/7063913
// The green strip, sloping tile hood and the red window cards are visible.
// Estimate the trim and the card designs. Omit business and contact details.
const white = '#e8eae5'
const green = '#648635'
const glass = 'plateGlass:#96b2b9'

function westFront(k: Kit, width: number, first: number) {
  // One shallow hood ties the two openings together above the entrance.
  k.box(width / 2, 3.14, 0.19, width, 0.07, 0.53, 'plainClay:#492e22', 0.55)
  k.box(width / 2, 3.28, -0.005, width, 0.055, 0.075, 'metal:#433c37')
  k.box(width / 2, 2.99, 0.4, width + 0.04, 0.095, 0.09, white)
  for (const x of [0.09, first, width - 0.09]) {
    k.box(x, 1.52, 0.045, x === first ? 0.34 : 0.18, 2.88, 0.13, white)
    k.box(x, 2.83, 0.09, 0.32, 0.17, 0.19, white)
  }
  for (const [a, b] of [
    [0.21, first - 0.19],
    [first + 0.19, width - 0.21],
  ]) {
    k.box((a + b) / 2, 2.68, 0.116, b - a, 0.24, 0.055, green)
  }
  k.sign(first / 2, 2.68, 0.149, first - 0.55, 0.2, 'FRUIT & VEGETABLES', green, white, 0, {
    border: false,
  })

  // The right light has a deep pale reveal at its far end. The dark back,
  // side lining and single pane fit inside the existing 120 mm recess.
  const left = first + 0.31,
    right = width - 0.31
  sheet(k, left, right, 0.89, 2.49, -0.067, 'glass:#1a2932')
  for (const x of [left + 0.84, right - 1.18]) k.box(x, 1.51, -0.048, 0.035, 1.24, 0.031, 'metal:#56605c')
  k.box((right + left) / 2, 2.14, -0.045, right - left, 0.049, 0.036, 'metal:#44514f')
  sheet(k, right - 0.63, right, 0.89, 2.49, -0.058, '#a3b0ac')
  k.box(right - 0.63, 1.69, -0.035, 0.043, 1.6, 0.078, '#788282')
  k.box((right + left) / 2, 0.886, 0.021, right - left, 0.043, 0.15, 'metal:#334643')
  // Packing cartons on the other sill and a little blue notice on the door.
  for (const [x, h] of [
    [0.69, 0.34],
    [1.22, 0.24],
  ]) {
    k.box(x, 0.82 + h / 2, -0.036, 0.5, h, 0.109, '#947458')
    k.box(x, 0.82 + h / 2, 0.023, 0.057, h, 0.009, '#c4a67c')
  }
  k.box(1.48, 1.45, 0.04, 2.31, 1.25, 0.008, glass)
  k.box(first - 0.81, 1.38, -0.081, 0.39, 0.16, 0.015, '#367997', 0, 0, 0.11)
}

// No. 239 has a grid of cards to the left of the door and one tall red
// board to its right. Keep the shop door and transom visible between them.
function eastFront(k: Kit, width: number) {
  const colours = ['#e6b643', '#5f423a', '#296e60', '#d97045']
  const left = width / 2 - 1.58,
    right = width / 2 + 1.58
  // Posters on the outside of the window. Keep red visible between them.
  const red = '#921810'
  sheet(k, left - 1, left + 1, 0.43, 2.32, -0.062, red)
  for (let row = 0; row < 4; row++) {
    const y = 0.5 + row * 0.44
    for (let column = 0; column < 4; column++) {
      const x = left + (column - 1.5) * 0.47
      sheet(k, x - 0.15, x + 0.15, y, y + 0.245, -0.054, '#efdfbc')
      sheet(k, x - 0.12, x - 0.015, y + 0.03, y + 0.22, -0.046, colours[(column + row) % 4])
      sheet(k, x + 0.02, x + 0.13, y + 0.07, y + 0.15, -0.046, '#93281c')
    }
  }
  sheet(k, right - 0.82, right + 0.82, 0.42, 2.32, -0.062, red)
  for (const y of [1.44, 1.78, 2.12]) {
    sheet(k, right - 0.67, right + 0.67, y, y + 0.095, -0.053, '#ebe4ce')
    sheet(k, right - 0.38, right + 0.38, y - 0.08, y - 0.035, -0.053, '#dcab42')
  }
  k.box(width / 2, 2.58, 0.03, width - 0.66, 0.23, 0.06, '#dfd6bf')
  k.box(width / 2, 2.58, 0.075, width * 0.57, 0.19, 0.05, '#d97d38')
}

function streetPlate(k: Kit, plan: HomePlan) {
  const board = plan.options.walls?.left?.board
  const edge = plan.main.edges.find((e) => e.face === 'left')
  if (!board || !edge) return
  const [, at, y, wide] = board
  alongEdge(k, edge.p, edge.q, (length) => {
    const dark = 'metal:#2a2721'
    for (const side of [-1, 1])
      k.box(at * length + side * wide * 0.4, y / 2, 0.025, 0.047, y - 0.21, 0.046, dark)
    // Cable along the wall below the pair of sashes, down at the corner.
    k.box(length / 2, 3.52, 0.025, length, 0.028, 0.035, dark)
    k.box(length - 0.12, 2.4, 0.025, 0.043, 2.25, 0.035, dark)
    k.box(length - 0.59, 2.86, 0.045, 0.32, 0.28, 0.09, '#d6d4be')
  })
}

function front(k: Kit, plan: HomePlan, paint: () => void) {
  const { x, z, dx, dz } = plan.frame
  rigid(k, plan.datum, () => k.at(x, 0, z, Math.atan2(-dz, dx), paint))
}

export default {
  paint(k) {
    const row = homePlans.get('w171768719')!
    const west = row[8]
    const east = homePlans.get('w171770879')![0]
    // Both aprons exceed the house painter's 6 m limit. Run up to the
    // dropped kerbs on Cherry Hinton Road. The west footway of Cowper
    // Road already crosses the last two metres of the west shopfront.
    const back = footwayBack('w436110096', 1)
    terrain(k, () => {
      const pave = (plan: HomePlan, right: number, left: number) => {
        const fronts = [right, left].map((x) => toWorld(plan.frame, [x, 0.04]))
        // Only the road end of the corner drops to the crossing. Against
        // the shop it meets the raised Cowper Road pavement instead.
        const join = ([x, y, z]: P3): P3 => {
          const wall = toLocal(plan.frame, [x, z])[1] > -0.1
          return [x, wall && y < 0 ? raisedBack - 0.003 : y, z]
        }
        forecourt(back, fronts, (a, b, c) => k.tri(join(a), join(b), join(c), 'pavement:#b7aba0'))
      }
      pave(west, 5.85, 0)
      pave(east, east.wide, -1.55)
    })
    front(k, west, () => westFront(k, west.wide + row[9].wide, west.wide))
    front(k, east, () => {
      eastFront(k, east.wide)
      streetPlate(k, east)
    })
  },
} satisfies Place
