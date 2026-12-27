import { escalator } from './courtFixtures'
import { escalatorPoint } from './escalators'
import { jlHeights, jlIslands } from './jlPlan'
import { first } from './levels'
import { lionEscalator } from './lionFixtures'
import type { Visitor } from './visitor'

export const departmentVisitors: Visitor[] = []

const partner = { uniform: 0x26453d }
const beauty = { uniform: 0x312933 }
const bag = { bag: true }
const floors = ['lower', 'ground', 'first', 'second', 'third'] as const

// Offsets from the centres of the stock islands in the hall frame. At the
// long edges leave room for a hand or shopping bag in front of the visitor.
// Partners turn towards their customer, keeping the cross aisles clear.
function display(
  level: -1 | 0 | 1 | 2 | 3,
  island: number,
  dx: number,
  ds: number,
  yaw: number,
  role: Pick<Visitor, 'bag' | 'uniform'> = {}
) {
  const [x, s] = jlIslands[island]
  departmentVisitors.push({
    section: floors[level + 1],
    base: jlHeights[level + 1],
    x: x + dx,
    s: s + ds,
    yaw,
    action: role.uniform === undefined ? 'browse' : 'staff',
    ...role,
  })
}

// Lower ground. Folded shirts, luggage, trainers and the nursery equipment.
display(-1, 4, 1.12, -1.91, -2.81)
display(-1, 4, -0.15, -2.04, 1.82, partner)
display(-1, 14, -1.31, 1.88, 0.18, bag)
display(-1, 16, 0.45, 1.94, -0.12)
display(-1, 10, -0.88, -1.83, 2.78)
display(-1, 0, -1.41, -1.96, 2.99, bag)
display(-1, 8, 0.71, -1.95, 2.25, partner)

// Ground. Make-up mirrors, fragrance testers, candles and the Cookshop.
display(0, 0, 0.37, -1.94, 2.91, bag)
display(0, 0, 1.67, -2.05, -1.88, beauty)
display(0, 1, -0.97, -2.02, -2.99)
display(0, 2, 1.18, -1.93, 3.03)
display(0, 3, 2.97, -0.21, -1.64, bag)
display(0, 5, 0.86, 1.91, -0.2)
display(0, 5, -0.45, 2.01, 1.16, beauty)
display(0, 6, -1.08, 1.95, 0.38)
display(0, 8, 1.43, -1.99, -3.07, bag)
display(0, 10, 1.26, -1.96, 2.46, partner)
display(0, 11, -0.63, 1.98, -0.14)
display(0, 13, -0.29, 1.97, 0.22, bag)

// First. Handbags, clothes rails and the watches in the glass cabinet.
display(1, 1, -0.7, -1.89, 2.86, bag)
display(1, 3, 0.84, -1.98, -2.87)
display(1, 3, -0.41, -2.03, 1.87, partner)
display(1, 5, 1.22, -1.92, -3.01)
display(1, 7, -1.5, 1.93, 0.42, bag)
display(1, 10, -1.1, 1.96, 0.36, partner)
display(1, 13, 0.42, 1.95, -0.26)

// Second. Compare laptops, lights and coffee machines.
display(2, 0, -0.64, -2.01, 2.88)
display(2, 1, 1.31, 1.94, -0.46, bag)
display(2, 3, -1.4, -1.94, 2.92)
display(2, 5, -0.58, 1.91, 0.43, partner)
display(2, 7, 0.68, 1.99, -0.2)
display(2, 11, -0.39, -1.9, 2.68, bag)
display(2, 11, 0.93, -2.02, -1.85, partner)
display(2, 14, 0.17, 1.98, 0.08)

// Third. Leave both sides of the room sets visible from the escalators.
display(3, 1, 0.43, -1.98, -2.87)
display(3, 1, -0.86, -2.06, 1.79, partner)
display(3, 3, 1.06, -1.93, -3.04, bag)
display(3, 6, -0.85, 1.99, 0.24)
display(3, 10, 1.44, -1.89, 2.36, partner)
display(3, 11, -0.72, -1.96, 2.87)
display(3, 12, 0.67, -1.93, -2.99, bag)

// The display recesses lining the dogleg and the side walls of the store.
departmentVisitors.push(
  { section: 'approaches', base: 0, x: -18.16, s: 74.85, yaw: -1.44, action: 'browse', bag: true },
  { section: 'approaches', base: 0, x: -18.03, s: 73.6, yaw: -2.74, action: 'staff', ...beauty },
  { section: 'approaches', base: 0, x: -20.07, s: 62.4, yaw: -1.31, action: 'browse' },
  { section: 'lower', base: jlHeights[0], x: -62.64, s: 30.5, yaw: -1.72, action: 'browse' },
  { section: 'first', base: first, x: -17.39, s: 34.3, yaw: 1.48, action: 'browse', bag: true },
  { section: 'third', base: jlHeights[4], x: -62.52, s: 23.7, yaw: -1.32, action: 'browse' }
)

// Ori Caffè and the Espresso Bar share a raised plinth between the counters.
const [barX, barS] = jlIslands[8]
for (const level of [1, 3])
  departmentVisitors.push({
    section: floors[level + 1],
    base: jlHeights[level + 1] + 0.13,
    x: barX - (level === 1 ? 0.29 : 1.22),
    s: barS + 0.04,
    yaw: level === 1 ? -0.09 : 0.18,
    action: 'staff',
    uniform: level === 1 ? 0x196764 : 0x4f4654,
  })

// The Costa hatch is on the side of the rising flight. In Lion Yard
// the drinks till faces the square and the brow bar sits on the bridge.
const [x, s] = escalatorPoint(escalator, -0.98, 2.05)
departmentVisitors.push(
  { section: 'court', base: 0, x, s, yaw: escalator.yaw - Math.PI / 2, action: 'staff', uniform: 0x872338 },
  {
    section: 'yard',
    base: lionEscalator.base,
    x: 109.04,
    s: 100.23,
    yaw: 3.04,
    action: 'staff',
    uniform: 0x587337,
  },
  { section: 'church', base: first + 0.134, x: 99.43, s: 86.93, yaw: -1.41, action: 'staff', uniform: 0x533343 }
)
