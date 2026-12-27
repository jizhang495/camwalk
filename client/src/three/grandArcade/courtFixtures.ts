import type { Vec2 } from '../../geo'
import { escalatorPair, escalatorPoint } from './escalators'
import { first } from './levels'

// The seating, escalators and upper landing share the same slight turn
// off the St Andrew’s hall. Work in the local frame looking uphill (+Z).
export const escalator = escalatorPair({
  id: 'w273015950-escalators',
  x: 9.46,
  s: 71.84,
  yaw: 0.21,
  width: 3.6,
  depth: 12.8,
  base: 0,
  rise: first,
  enclosed: true,
})
const point = (x: number, z: number) => escalatorPoint(escalator, x, z)
const x = -5.45,
  z = -1.775
export const costaHatch = point(-2.58, 1.975)
export const costaAisle: Vec2[] = [point(-8.8, z), point(x, z), point(-2.58, z), costaHatch]

type Placement = { x: number; z: number; yaw: number }
function place(frame: Placement, u: number, v: number, turn = 0): Placement {
  const c = Math.cos(frame.yaw),
    s = Math.sin(frame.yaw)
  return { x: frame.x + u * c + v * s, z: frame.z + v * c - u * s, yaw: frame.yaw + turn }
}

// Four pairs of chairs leave a cross aisle through both long sides.
// Use the same centres and turns for the models, occupants and walk.
function table(side: number, row: number) {
  const centre = { x: side * 1.32, z: row * 2.06, yaw: (side + row) * 0.08 }
  const chairs = [-1, 1].map((end) => ({
    ...place(centre, -side * end * 0.077, end * 0.61, (end > 0 ? Math.PI : 0) + side * 0.183),
    armchair: end === side,
  }))
  // On the armless chair, sit forward and turn a little to clear the pedestal.
  const guest = place(centre, 0.157, -side * 0.57, (side < 0 ? Math.PI : 0) + side * 0.4)
  return { ...centre, side, row, chairs, guest }
}
const tables = [table(-1, 1), table(1, 1), table(-1, -1), table(1, -1)]
const width = 4.2,
  depth = 6.45
const toe = 0.09
const w = (width - toe) / 2,
  d = (depth - toe) / 2
const cross = (1.8 + toe) / 2,
  end = (1.5 + toe) / 2
// The short end facing the service hatch has a third entrance. Long
// runs supply the corner posts shared with the two end returns.
const rails = [
  { x: 0, z: -d, yaw: Math.PI, length: 2 * w, count: 3, logo: true, first: false, last: false },
  ...[-1, 1].map((side) => ({
    x: (side * (w + end)) / 2,
    z: d,
    yaw: 0,
    length: w - end,
    count: 1,
    logo: false,
    first: side > 0,
    last: side < 0,
  })),
  ...tables.map(({ side, row }) => ({
    x: side * w,
    z: (row * (d + cross)) / 2,
    yaw: (side * Math.PI) / 2,
    length: d - cross,
    count: 2,
    logo: side < 0 && row > 0,
    first: true,
    last: true,
  })),
]
export const terrace = { x, z, width, depth, tables, rails }

function fixture(name: string, l: number, r: number, front: number, back: number, height: number, at = point) {
  return {
    id: 'w273015950-' + name,
    points: [at(l, back), at(l, front), at(r, front), at(r, back)],
    height,
  }
}

function furniture(name: string, frame: Placement, w: number, d: number, h: number) {
  return fixture('costa-' + name, -w / 2, w / 2, -d / 2, d / 2, h, (u, v) => {
    const p = place(frame, u, v)
    return point(x + p.x, z + p.z)
  })
}

const kiosk = [
  fixture('costa', -4.65, -1.8, 3.3, 7.5, 4.55),
  fixture('costa-return', 1.8, 3.72, 2.67, 7.5, 4.55),
  fixture('costa-back', -1.8, 1.8, escalator.depth / 2, 7.5, 4.55),
  fixture('court-pier', -5.47, -4.69, 3.34, 4.12, 13.5),
]

export const courtFixtures = [
  ...rails.map((rail, i) => furniture('rail-' + i, rail, rail.length + toe, toe, 1.06)),
  ...tables.flatMap((table, i) => [
    furniture('table-' + i, table, 0.78, 0.78, 0.758),
    ...table.chairs.map((chair, j) =>
      furniture('chair-' + i + '-' + j, place(chair, 0, -0.03), 0.54, 0.53, chair.armchair ? 0.87 : 1.39)
    ),
  ]),
  ...kiosk,
]

// The floor shade only needs one soft patch per group of seats. Keep
// these boxes aligned with the escalator frame used by mallFloor.
export const courtShadows = [
  ...tables.map((table, i) => furniture('shade-' + i, { ...table, yaw: 0 }, 0.9, 1.86, 0.87)),
  ...kiosk,
  fixture(
    'escalators',
    -escalator.width / 2,
    escalator.width / 2,
    -escalator.depth / 2,
    escalator.depth / 2,
    first
  ),
]
