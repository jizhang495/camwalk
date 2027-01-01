import type { Vec2 } from '../../../geo'
import { almaFront } from '../alma'
import { trellis } from '../brunswickParts'
import { onFacet, type Hole } from '../homeFronts'
import { bayRing, homePlans } from '../homePlan'
import { alongEdge } from '../homeRoof'
import { bayHeads, openings, paintHome } from '../suburbanHome'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { brickWall, onGround, pier } from '../brickWalls'
import { on } from '../groveParts'
import { flat, railings } from '../hillsVillas'
import { coat } from '../homeFinish'
import { sheetSign } from '../kingStreetEast'
import { black, gault, stone } from '../pantonSouthParts'
import type { Place } from '../placePainters'
import { boardFence, cycleStand, gardenWall, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  board,
  church,
  churchLeaves,
  gates,
  hedge,
  ironwork,
  stands,
  tables,
  tableYaw,
  yard,
} from './plans/pantonSouth'

// Yard of the Panton Arms, forecourt of the church on Panton Street and the board
// and sign of The Alma, whose building is described with the houses of Russell Court.
// Yard with its iron gates, dark paving, red bench tables and lime tree, spring
// 2022: https://www.thepantonarms.co.uk/
// Braced ironwork along Panton Street and the asphalt apron, Mr Ignavy, 1 September 2020:
// https://commons.wikimedia.org/wiki/File:Panton_Arms_-_geograph.org.uk_-_6689923.jpg
// Church wall, gate and planting, October 2025:
// https://www.myprimitivemethodists.org.uk/content/chapels/cambridgeshire/a-g-cambridgeshire/cambridge-panton-street-primitive-methodist-chapel
// Service noticeboard and burgundy foliage over the wall, Hassocks5489,
// 10 October 2025 (CC0). https://commons.wikimedia.org/?curid=177141282
// Board, railings, brick coping and cycle stands, Smb1001, 12 March 2022:
// https://commons.wikimedia.org/wiki/File:Christian_Science_Church,_Panton_Street,_Cambridge.jpg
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

/** The October 2025 board has a metal heading and two pale sheets.
 * The small print changes over time. */
function noticeBoard(k: Kit) {
  terrain(k, () =>
    on(k, ...board, (w) => {
      const metal = 'metal:#b2b5b4'
      for (const x of [0, w]) k.box(x, 1.01, 0, 0.052, 2.09, 0.062, metal)
      k.box(w / 2, 1.63, 0, w, 0.844, 0.08, metal)
      sheetSign(
        k,
        [w / 2, 1.63, 0.045],
        w - 0.08,
        0.755,
        350,
        (ctx, width, height) => {
          ctx.scale(width / 440, height / 266)
          ctx.fillStyle = '#687881'
          ctx.fillRect(0, 0, 440, 266)
          ctx.fillStyle = '#273744'
          ctx.fillRect(0, 0, 440, 51)
          ctx.fillStyle = '#98a2a6'
          ctx.fillRect(9, 7, 422, 35)
          ctx.fillStyle = '#405261'
          ctx.textAlign = 'center'
          ctx.font = '500 19px Arial,sans-serif'
          ctx.fillText('CHRISTIAN SCIENCE CHURCH SERVICES', 220, 31, 402)
          for (const x of [132, 292]) {
            ctx.fillStyle = x === 132 ? '#cacdc4' : '#d3cec3'
            ctx.fillRect(x, 102, 125, 149)
            ctx.fillStyle = '#686f76'
            for (let i = 0; i < 13; i++) {
              const length = 62 + ((x + 17 * i) % 40)
              ctx.fillRect(x + 11, 112 + 10 * i, length, i === 0 || i === 6 ? 4 : 2)
            }
          }
          const reflection = ctx.createLinearGradient(170, 0, 250, 240)
          reflection.addColorStop(0, '#d5e8ff2b')
          reflection.addColorStop(1, '#283b512b')
          ctx.fillStyle = reflection
          ctx.fillRect(0, 0, 440, 266)
        },
        { roughness: 0.25 }
      )
      k.box(0.075, 1.562, 0.056, 0.036, 0.037, 0.024, metal)
    })
  )
}

function churchWall(k: Kit) {
  const brick = coat('gault:#b4a180:#706757:0.8')
  const blue = ['#514d52', '#67636a', '#45424a', '#5d5a5b']
  brickWall(k, church.north, { high: 0.88, brick, coping: stone, deep: 0.24 })
  for (const line of church.wall) {
    brickWall(k, line, { high: 0.91, brick, coping: '#635e5e', deep: 0.24, over: 0 })
    // Blue bullnose bricks, laid across the wall with a narrow recessed joint.
    terrain(k, () =>
      on(k, ...line, (w) => {
        const n = Math.round(w / 0.078)
        for (let i = 0; i < n; i++)
          k.rod((w * i) / n, 0.922, 0, (w * (i + 1)) / n - 0.004, 0.922, 0, 0.131, blue[i % 4], 8)
      })
    )
  }
  const yaw = yawOf(...church.gate)
  for (const [i, at] of church.gate.entries())
    onGround(k, at, yaw, () => {
      pier(k, 0.28, 0.28, -0.25, 1.08, brick)
      k.box(0, 1.098, 0, 0.338, 0.042, 0.338, stone)
      k.cyl(0, 1.183, 0, 0.148, 0.21, 0.129, '#58575e', 4, 0, Math.PI / 4)
      if (i)
        k.sign(0.065, 0.678, 0.146, 0.131, 0.158, 'SV', '#2b6591', '#eff2e3', 0, {
          border: false,
          height: 0.54,
        })
    })
  for (const [a, b] of churchLeaves)
    terrain(k, () =>
      on(k, a, b, (w) => {
        for (const x of [0, w]) k.box(x, 0.535, 0, 0.048, 1.012, 0.05, black)
        for (const y of [0.054, 1.014]) k.box(w / 2, y, 0, w, 0.05, 0.05, black)
        for (let i = 1; i < 13; i++) k.box((i * w) / 13, 0.535, 0, 0.015, 0.94, 0.026, black)
        for (const x of [0.14, w - 0.14]) k.box(x, 1.082, 0, 0.021, 0.13, 0.021, black)
        k.rod(0.1, 1.155, 0, w - 0.045, 1.155, 0, 0.019, black, 6)
      })
    )
  for (const line of stands)
    terrain(k, () => on(k, ...line, (w) => k.at(w / 2, 0, 0, Math.PI / 2, () => cycleStand(k, 0, 0))))
}

/** No. 60 has white louvred blinds in both sashes. They sit between
 * each painted frame and its glass, at the two depths of the sash. */
function blinds(k: Kit, x: number, low: number, top: number, w: number, deep: number) {
  const middle = (low + top) / 2
  for (const [b, t, z] of [
    [low + 0.09, middle - 0.05, -deep - 0.005],
    [middle + 0.058, top - 0.073, 0.027 - deep],
  ]) {
    const n = Math.round((t - b) / 0.056)
    for (let i = 0; i < n; i++) {
      const y = b + ((i + 0.5) * (t - b)) / n
      flat(k, x - w / 2 + 0.066, x + w / 2 - 0.066, y - 0.011, y + 0.011, z, 'matte:#c5c4b9')
    }
  }
}

// The October 2025 close view shows a second number on blue enamel.
function numberSixtyDoor(k: Kit, { x, w, low, top, deep }: Hole) {
  k.sign(x, top - 0.217, 0.048 - deep, 0.28, 0.19, '60', 'transparent', '#a3a59b', 0, {
    border: false,
    height: 0.85,
    weight: 400,
  })
  k.sign(x - w / 2 - 0.31, low + 1.19, 0.023, 0.153, 0.093, '60', '#243c5c', '#eeeeed', 0, {
    height: 0.85,
    border: false,
  })
  trellis(k, x + w / 2 + 0.189, 0.038, 0.245, low + 0.13, top - w / 2 - 0.175, 'matte:#bfb298')
  const metal = 'metal:#abb0aa'
  k.cyl(x, low + 1.507, 0.051 - deep, 0.023, 0.023, 0.045, metal, 6, Math.PI / 2)
  const point = (i: number) =>
    [
      x + 0.055 * Math.sin((i * Math.PI) / 4),
      low + 1.456 + 0.055 * Math.cos((i * Math.PI) / 4),
      0.074 - deep,
    ] as const
  for (let i = 0; i < 8; i++) k.rod(...point(i), ...point(i + 1), 0.0085, metal, 5)
}

/** Keep the eight houses in the streamed row. These details only decorate
 * the rightmost front and its bay, visible beside the church in both views. */
function numberSixty(k: Kit) {
  const plan = homePlans.get('w172026893')![7]
  const { frame, datum, main, bay, options } = plan
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      for (const edge of main.edges) {
        if (edge.face !== 'front') continue
        alongEdge(k, edge.p, edge.q, () => {
          for (const hole of openings(plan, main, edge)) {
            if (hole.kind === 'window') blinds(k, hole.x, hole.low, hole.top, hole.w, hole.deep)
            if (hole.kind === 'round') numberSixtyDoor(k, hole)
          }
        })
      }
      if (!bay) return
      const line = bayRing(bay, bay.centre)
      const top = bayHeads(plan, bay).lower
      for (let i = 1; i < line.length; i++)
        onFacet(k, line[i - 1], line[i], (w) =>
          blinds(k, w / 2, top - (options.tall?.[0] ?? 1.65) - 0.02, top, w - (bay.pier ?? 0.13), 0.07)
        )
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
  homes: {
    w151073510(k, site) {
      for (const plan of homePlans.get(site.id)!) {
        paintHome(k, plan, false, plan.id === 'w151073510-2' ? almaFront : undefined)
      }
    },
  },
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

    numberSixty(k)
    yield

    // Church
    const [south, north] = church.gate
    pave(k, [[504.2, 920.55], south, north, [503.8, 918.25]], -0.016, 'flags:#cfc6b5')
    churchWall(k)
    yield
    noticeBoard(k)
    thicket(k, hedge, 1.04, 2.78, {
      core: ['#405935', '#405735'],
      tints: ['#97b184', '#a3bb89', '#879e76'],
      rough: 0.14,
      sprays: 18,
      size: 0.42,
    })
    for (const [x, z, size, tint] of [
      [510.8, 922.1, 1.32, '#536636'],
      [508.65, 921.24, 1.53, '#564040'],
      [507.4, 922.25, 1.22, '#5d7f45'],
      [509.9, 915.82, 1.46, '#8b8a43'],
      [508.95, 915.43, 1.12, '#617142'],
    ] as const)
      shrub(k, x, z, size, tint)
    // The wine-coloured growth sits over the coping immediately south of
    // the gate. Leave the path and most of the glazed case clear.
    onGround(k, [511.16, 920.21], yawOf(...church.gate), () => {
      leafyShrub(k, [0, -0.03, 0], 1.34, 1.73, foliage('#593039'), { seed: 6, size: 0.31, cards: 118 })
      leafyShrub(k, [0, 1.04, 0.26], 1.68, 0.86, foliage('#723642'), { seed: 2, size: 0.24, cards: 146 })
    })
    onGround(k, [502.78, 915.52], 0, () => {
      leafyShrub(k, [0, 0, 0], 0.9, 1.55, foliage('#588040'), { seed: 2, cards: 85 })
      const { tints, light = 1 } = foliage('#db5822')
      for (let i = 0; i < 18; i++) {
        const a = i * 2.4
        leafCard(
          k,
          (u, v) => [
            0.275 * Math.cos(a) + 0.05 * u,
            1.04 + 0.073 * (i % 5) + 0.16 * v,
            0.28 * Math.sin(a) + 0.075 * v,
          ],
          tints[i % 4],
          [light * 0.7, light]
        )
      }
    })
  },
}
export default place
