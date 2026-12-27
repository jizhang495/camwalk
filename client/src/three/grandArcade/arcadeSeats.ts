import { bench } from '../arcadePlan'
import { escalator, terrace } from './courtFixtures'
import { escalatorPoint } from './escalators'
import { jlUnits } from './jlDeck'
import { jlHeights, jlIslands } from './jlPlan'
import { first } from './levels'
import { shopFixtures } from './retailLayout'
import { shopPoint } from './retailTypes'
import { upperRetail } from './upperRetail'
import type { Visitor } from './visitor'

type Activity = 'sit' | 'phone' | 'read' | 'coffee'
export const arcadeSeats: Visitor[] = []

// Sit back from opposite edges of the slatted bench, leaving the middle
// of the concourse clear even at the tips of the shoes.
function reader(side: number, along: number, action: Activity) {
  arcadeSeats.push({
    section: 'hall',
    x: bench.x + side * (bench.width / 2 - 0.184),
    s: bench.s + along,
    yaw: (side * Math.PI) / 2,
    base: 0,
    seat: bench.height,
    action,
  })
}
reader(-1, -0.7, 'read')
reader(1, 0.61, 'phone')

// courtFurniture.seating turns each table independently within the
// terrace. Sit a few cm forward and to one side on the armless chairs
// so the boots fit between the chair legs and the table pedestal.
function costa(side: number, row: number, action: Activity) {
  const turn = (side + row) * 0.135
  const u = -row * side * 0.077 + (row ? 0.08 : 0.06)
  const z = -side * (row ? 0.57 : 0.59)
  const [x, s] = escalatorPoint(
    escalator,
    terrace.x + side * 1.04 + u * Math.cos(turn) + z * Math.sin(turn),
    terrace.z + row * 2.037 + z * Math.cos(turn) - u * Math.sin(turn)
  )
  const yaw = escalator.yaw + turn + (side < 0 ? Math.PI : 0) + side * (row ? 0.4 : 0.55)
  arcadeSeats.push({ section: 'court', x, s, yaw, base: 0, seat: 0.5045, action })
}
costa(-1, 1, 'coffee')
costa(1, 0, 'phone')
costa(-1, 0, 'read')
costa(1, -1, 'coffee')

// The brow bar on the Church Walk bridge has its own raised deck.
// Read while waiting, with the second chair free beside the attendant.
arcadeSeats.push({
  section: 'church',
  x: 99.43 - 0.862,
  s: 86.75 - 0.094,
  yaw: 0,
  base: first + 0.134,
  seat: 0.525,
  action: 'read',
})

// Everyman's double-sided banquettes run outwards from the aisle,
// three on each side. Sit forward of the patterned cushions so feet
// clear the plinth and keep the drinks ledges free at the ends.
const cinema = upperRetail.find((room) => room.id === 'upper-cinema')!
const sofas = shopFixtures(cinema).filter((fixture) => fixture.kind === 'island')
function lounge(index: number, along: number, turn: number, action: Activity, rear = false) {
  const sofa = sofas[index]
  const [x, s] = shopPoint(cinema, sofa.u + along, sofa.d + (rear ? 0.56 : -0.56))
  arcadeSeats.push({
    section: 'shop:upper-cinema',
    x,
    s,
    yaw: cinema.yaw + (rear ? Math.PI : 0) + turn,
    base: cinema.base,
    seat: 0.451,
    action,
  })
}
// Friends on the first red sofa, a few other guests waiting for the show.
lounge(0, -0.28, 0.26, 'sit')
lounge(0, 0.56, -0.23, 'coffee')
lounge(3, -0.51, -0.08, 'phone')
lounge(4, 0.37, -0.13, 'read')
lounge(1, 0.48, 0.16, 'coffee', true)

// Ori Caffè and the Espresso Bar use the same pair of shell chairs
// at each table. Sit 3 cm back from the cushion centre to clear the
// plinth. Readers face forward, others turn a little to rest an arm.
function cafe(level: 1 | 3, table: number, side: number, action: Activity) {
  const { x, s } = jlUnits[level + 1].filter((unit) => unit.display === 'table')[table]
  arcadeSeats.push({
    section: level === 1 ? 'first' : 'third',
    x: x + side * 0.636,
    s: s - side * 0.024,
    yaw: (-side * Math.PI) / 2 + (action === 'read' ? 0.11 : 0.3),
    base: jlHeights[level + 1],
    seat: 0.472,
    action,
  })
}
cafe(1, 3, -1, 'coffee')
cafe(1, 0, 1, 'read')
cafe(1, 4, -1, 'phone')
// A pair sharing a window table upstairs.
cafe(3, 2, 1, 'coffee')
cafe(3, 2, -1, 'coffee')
cafe(3, 5, 1, 'read')

// The personal styling chair sits on a shallow platform. In Furniture
// take the centre cushion, between the chaise and the folded throw.
const [stylingX, stylingS] = jlIslands[4]
const yaw = Math.PI - 0.761
const [sofaX, sofaS] = jlIslands[16]
arcadeSeats.push(
  {
    section: 'first',
    x: stylingX - 1.196 + Math.sin(yaw) * 0.22,
    s: stylingS + 0.372 - Math.cos(yaw) * 0.22,
    yaw,
    base: first + 0.032,
    seat: 0.432,
    action: 'phone',
  },
  {
    section: 'third',
    x: sofaX - 0.53,
    s: sofaS + 0.365,
    yaw: -0.07,
    base: jlHeights[4] + 0.014,
    seat: 0.466,
    action: 'sit',
  }
)
