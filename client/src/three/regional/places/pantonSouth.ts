import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { on } from '../groveParts'
import { pier, railings } from '../hillsVillas'
import { black, gault, stone } from '../pantonSouthParts'
import type { Place } from '../placePainters'
import { boardFence, gardenWall, pave, shrub } from '../placeParts'
import { alma, church, gates, ironwork, tables, tableYaw, yard } from './plans/pantonSouth'

// Yard of the Panton Arms, forecourt of the church on Panton Street and the board
// and sign of The Alma, whose building is described with the houses of Russell Court.
// Yard with its iron gates, dark paving, red bench tables and lime tree, spring
// 2022: https://www.thepantonarms.co.uk/
// Braced ironwork along Panton Street and the asphalt apron, Mr Ignavy, 1 September 2020:
// https://commons.wikimedia.org/wiki/File:Panton_Arms_-_geograph.org.uk_-_6689923.jpg
// Church wall, gate and planting, October 2025:
// https://www.myprimitivemethodists.org.uk/content/chapels/cambridgeshire/a-g-cambridgeshire/cambridge-panton-street-primitive-methodist-chapel
// The Alma, 2017: https://pintsandpubs.wordpress.com/2017/02/20/cambridge-pubs-alma/
// Estimated: the walls round the south and east of the yard, the width of the
// gates, the places of the tables, and the depth of the church forecourt.
const wood = 'matte:#8f4a34'

/** Tall iron post with a ball. */
function post(k: Kit, [x, z]: Vec2) {
  terrain(k, () => {
    k.box(x, 1.05, z, gates.width, 2.35, gates.width, black)
    k.box(x, 2.23, z, 0.2, 0.055, 0.2, black)
    k.cyl(x, 2.29, z, 0.065, 0.11, 0.07, black, 8)
    k.ball(x, 2.4, z, 0.09, 0.095, 0.09, black)
  })
}

/** Lower crosses and a pair of curled ends over the top rail. */
function bracing(k: Kit, width: number) {
  k.box(0, 0.94, 0, width, 0.04, 0.05, black)
  for (const s of [-1, 1]) {
    const end = s * (width / 2 - 0.04)
    k.rod(end, 0.12, 0, -end, 0.94, 0, 0.025, black, 4)
    let x = end,
      y = 2
    for (let i = 0; i <= 8; i++) {
      const a = (i * Math.PI * 1.65) / 8
      const u = end - s * (0.2 - 0.093 * Math.cos(a)),
        v = 2.11 + 0.093 * Math.sin(a)
      k.rod(x, y, 0, u, v, 0, 0.014, black, 4)
      x = u
      y = v
    }
  }
}

/** The photographed leaves are closed. Swing both into the yard for access. */
function yardGate(k: Kit) {
  for (const [name, [a, b]] of ironwork) {
    railings(k, a, b, gates.height - 0.15, { pitch: 0.11, posts: 2.4 })
    terrain(k, () =>
      on(k, a, b, (w) => {
        const bays = name === 'yard-street' ? 2 : 1
        for (let i = 0; i < bays; i++) k.at(((i + 0.5) * w) / bays, 0, 0, 0, () => bracing(k, w / bays))
        if (name !== 'yard-street') return
        // The chalked hours are specific to 2020.
        const x = w / 2 + 0.66
        k.box(x, 1.43, 0.044, 0.76, 0.72, 0.032, black)
        k.sign(x, 1.49, 0.066, 0.66, 0.25, 'OPEN', 'transparent', '#eeeae4', 0, {
          font: 'Trebuchet MS,sans-serif',
          weight: 400,
          border: false,
          tracking: 0.08,
        })
        k.box(x, 1.36, 0.063, 0.48, 0.012, 0.006, '#ddd9d6')
      })
    )
  }
  for (const at of [gates.post, ...gates.hinges, gates.corner]) post(k, at)
}

function table(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0.02, z, tableYaw, () => {
      k.box(0, 0.73, 0, 1.75, 0.05, 0.7, wood)
      for (const v of [-0.62, 0.62]) k.box(0, 0.44, v, 1.75, 0.05, 0.25, wood)
      for (const u of [-0.62, 0.62]) {
        k.box(u, 0.38, 0, 0.05, 0.08, 1.4, wood)
        for (const s of [-1, 1]) k.box(u, 0.35, s * 0.38, 0.05, 0.86, 0.09, wood, s * -0.62)
      }
    })
  )
}

/** Dark board across the front with lanterns above it, and a sign to both directions of the street. */
function almaBoard(k: Kit) {
  const [a, b] = alma,
    board = '#26282a',
    ink = '#e8e2cc'
  terrain(k, () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, 2.95, 0.09, 11.8, 0.5, 0.16, 'matte:' + board)
      k.box(0, 3.23, 0.14, 12, 0.07, 0.3, 'matte:' + board)
      const style = { weight: 700, height: 0.66, border: false, tracking: 0.06 }
      k.sign(1.6, 2.95, 0.175, 3.2, 0.42, 'THE ALMA', board, ink, 0, style)
      for (const x of [-4.6, -0.6, 4.6]) {
        k.rod(x, 3.3, 0.1, x, 3.5, 0.42, 0.018, black, 5)
        k.cyl(x, 3.32, 0.42, 0.13, 0.08, 0.32, 'glass:#a9b7ae', 6)
        k.cyl(x, 3.53, 0.42, 0.02, 0.16, 0.12, black, 6)
      }
      k.rod(1.75, 5.1, 0, 1.75, 5.1, 0.95, 0.025, black, 5)
      k.box(1.75, 4.5, 0.55, 0.06, 1, 0.75, 'enamel:' + board)
      for (const s of [-1, 1])
        k.sign(1.75 + s * 0.036, 4.5, 0.55, 0.66, 0.34, 'THE ALMA', board, ink, (s * Math.PI) / 2, {
          weight: 700,
          height: 0.5,
          border: false,
        })
    })
  )
}

const link = (side: number, near: number, far: number): Vec2[] => {
  const at = ([x, z]: Vec2, out: number): Vec2 => [x + 0.208 * side * out, z + 0.978 * side * out]
  return [at([489.1, 839.4], near), at([489.1, 839.4], far), at([495.4, 838.1], far), at([495.4, 838.1], near)]
}

/** Yard between the modern rows north of Norwich Street, open to the street. Its tarmac is an estimate. */
const mews: Vec2[] = [
  [533.9, 914.4],
  [544.9, 911.9],
  [546.8, 922.1],
  [548.1, 929.5],
  [548.1, 930.2],
  [536, 932.1],
  [534.1, 922.7],
  [535.4, 922.4],
]

const place: Place = {
  *paint(k) {
    pave(k, yard, -0.016, 'setts:#8b8a86')
    // Follow the bend at 32 m on w148699122, under the edge of the raised flags.
    pave(k, [yard[0], yard[8], [508.75, 857.18], [508.4, 855.62], [505.25, 847.85]], -0.025, 'asphalt:#c6bbb3')
    pave(k, mews, -0.03, 'asphalt:#c6c1b7')
    // Tarmac and flags beside the short cycle path into Coronation Street
    for (const side of [-1, 1]) {
      pave(k, link(side, 1.3, 3), -0.034, 'asphalt:#c6c1b7')
      pave(k, link(side, 3, 4.45), -0.03, 'flags:#cfc6b5')
    }
    yield
    yardGate(k)
    yield
    gardenWall(k, [gates.corner, [512.1, 856.4]], 1.85, gault)
    boardFence(k, [yard[4], yard[5], yard[6]], 1.8)
    for (const at of tables) table(k, at)
    yield

    // Church
    const [south, north] = church.gate
    pave(k, [[504.2, 920.55], south, north, [503.8, 918.25]], -0.016, 'flags:#cfc6b5')
    for (const line of [...church.wall, church.north]) gardenWall(k, line, 0.85, gault, stone, 0.24)
    const yaw = yawOf(south, north)
    for (const at of church.gate) pier(k, at, yaw, 0.42, 1.15, gault, stone)
    for (const [a, b] of [
      [south, [510.62, 919.5]],
      [north, [510.2, 917.15]],
    ] as [Vec2, Vec2][])
      railings(k, a, b, 1, { pitch: 0.14, posts: 3 })
    yield
    // Notice board, blank because its text could not be read
    terrain(k, () =>
      k.at(509.2, 0, 921.3, yaw, () => {
        for (const x of [-0.85, 0.85]) k.box(x, 0.85, 0, 0.08, 1.8, 0.08, 'metal:#8d9292')
        k.box(0, 1.2, 0.02, 1.7, 0.85, 0.09, 'metal:#8d9292')
        k.box(0, 1.2, 0.07, 1.54, 0.69, 0.02, 'matte:#c9cdc9')
      })
    )
    for (const [x, z, size, tint] of [
      [510.6, 921.6, 1.1, '#6b3a3c'],
      [510.3, 920.3, 0.9, '#6b3a3c'],
      [507.4, 922.4, 1, '#5d7f45'],
      [509.4, 915.1, 1.2, '#5d7f45'],
      [506.4, 915.7, 1, '#6c8a4c'],
    ] as const)
      shrub(k, x, z, size, tint)
    yield
    almaBoard(k)
  },
}
export default place
