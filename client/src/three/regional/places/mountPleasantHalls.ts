import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { blockPlans, type Opening, type Wall } from '../homeBlockPlan'
import { coat, panel, sheet } from '../homeFinish'
import { toWorld } from '../homePlan'
import { courtDoor, coveredStair, entrance } from '../mountPleasantEntrance'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, lampColumn, pave } from '../placeParts'
import { frameAt } from '../solidSpans'
import { barFence, cycleStand } from '../stEdmundsCycles'
import { plot } from '../yardPlan'
import {
  arrivalLevel,
  board,
  borderHeight,
  borders,
  cabinets,
  clipped,
  column,
  courts,
  edge,
  eastGate,
  fences,
  halls,
  greenBox,
  handrails,
  hedgeDepth,
  hedgeHeight,
  lamps,
  notice,
  parkingWall,
  racks,
  railHeight,
  railYaw,
  ramp,
  road,
  roadLights,
  sapling,
  seats,
  sign,
  streetEdge,
  tables,
  yaw,
} from './plans/mountPleasantHalls'

// Local details on the surveyed buildings in streets/w860503966.
// The block kit has already cut the reveals. Work from the same jambs.
const dark = '#252e37'
const pale = '#eee4d1'

function room(k: Kit, o: Opening, i: number, court: boolean) {
  const { x, low, top, deep, w, floor } = o
  const left = x - w / 2,
    right = x + w / 2
  const z = 0.035 - deep
  const sill = low + (floor ? 0.316 : 0.084)
  sheet(k, left, right, low, sill, z, dark)
  sheet(k, left, right, top - 0.122, top, z, dark)
  if (court) {
    const wide = x + (i % 2 ? 0.295 : -0.295) * w
    sheet(k, wide - 0.032, wide + 0.032, sill, top, z + 0.023, dark)
  }
  // The blue curtains are most apparent in G. Leave several pulled
  // aside, and keep varied roller blinds on the other rooms.
  if ((i + floor) % 3 === 1) return
  const end = (i + floor) % 4 === 0 ? x + 0.29 * w : left + 0.31
  const height = top - (floor === 2 ? 0.37 : 0.18)
  sheet(k, left + 0.08, end, sill, height, z + 0.006, 'glass:#23637b')
  for (let u = left + 0.17; u < end; u += 0.196)
    sheet(k, u - 0.017, u + 0.017, sill, height, z + 0.011, 'glass:#264c62')
}

function blockG(k: Kit, wall: Wall, edge: number) {
  const court = edge === 1
  if (!court && edge !== 3) return
  const w = length(wall.p, wall.q)
  if (!court) {
    // Three slot lights in a continuous grille under the projecting
    // brickwork. The lower face returns around the service road corner.
    sheet(k, 3.541, w, 0.692, 1.574, 0.073, '#26272a')
    for (let i = 0; i < 18; i++) sheet(k, 3.541, w, 0.705 + i * 0.049, 0.721 + i * 0.049, 0.079, '#474548')
    for (const x of [5.88, 10.13, 14.69]) {
      k.box(x, 1.132, 0.097, 1.808, 0.656, 0.041, '#14161b')
      sheet(k, x - 0.803, x + 0.803, 0.932, 1.373, 0.123, 'glass:#48494b')
    }
    k.box(4.101, 2.197, 0.085, 0.371, 0.452, 0.055, '#215d5f')
    k.sign(4.101, 2.197, 0.12, 0.289, 0.346, 'G', 'transparent', '#f4f3ec', 0, { border: false, weight: 700 })
    k.box(w / 2, 2.857, 0.056, w, 0.066, 0.12, dark)
  }
  wall.openings.forEach((o, i) => {
    if (o.letter === 'D') {
      if (!court) return
      const x = o.x + o.w / 2 + 0.258
      k.box(x, 1.939, 0.071, 0.378, 0.336, 0.167, dark)
      k.box(x, 1.919, 0.166, 0.241, 0.191, 0.039, 'light:#fff0d2')
      k.box(o.x, 2.291, -0.023, o.w, 0.219, 0.038, dark)
      k.box(o.x - 0.578, 1.681, 0, 0.183, 0.152, 0.018, '#dbd8cb')
    } else room(k, o, i, court)
  })
}

// Horizontal courses stop at each of the landing lights. The two
// service-facing cores have the same fins on opposite ends of the court.
function courses(k: Kit, wall: Wall, start: number, end: number) {
  for (let y = 0.304; y < 14.17; y += 0.15) {
    const light = wall.openings.find((o) => o.letter === 'W' && o.low < y + 0.023 && o.top > y)
    sheet(k, start, light ? light.x - light.w / 2 : end, y, y + 0.023, 0.042, '#b49c7d')
    if (light) sheet(k, light.x + light.w / 2, end, y, y + 0.023, 0.042, '#b49c7d')
  }
}

function landing(k: Kit, wall: Wall) {
  const { x, low, top, w } = wall.openings.find((o) => o.letter === 'W')!
  courses(k, wall, 0, wall.bays[1])
  for (let i = 0; i <= 4; i++)
    k.box(x + ((i - 2) * w) / 4, (low + top) / 2, -0.06, 0.139, top - low, 0.35, pale)
  for (const y of [low, top]) k.box(x, y, 0.017, w + 0.15, 0.11, 0.207, pale)
}

function stair(k: Kit, wall: Wall, west: boolean) {
  const lights = wall.openings.filter((o) => o.letter === 'W')
  const left = lights[0].x - lights[0].w / 2
  const right = lights[0].x + lights[0].w / 2
  const end = west ? wall.bays[4] : wall.bays[3]
  courses(k, wall, west ? wall.bays[1] : 0, end)
  const step = (right - left) / 4
  for (const { x, low, top, w, floor, deep } of lights) {
    const z = 0.085 - deep
    if (floor) {
      k.box(x, low - 0.261, 0.047, w, 0.482, 0.131, pale)
      k.box(x, low - 0.348, 0.165, w + 0.146, 0.14, 0.378, pale)
    }
    // Black metal louvres at the left light, transom above the sill.
    if (!west) {
      sheet(k, left, left + step - 0.07, low, top, z, dark)
      for (let y = low + 0.086; y < top - 0.19; y += 0.055)
        sheet(k, left + 0.123, left + step - 0.122, y, y + 0.019, z + 0.013, '#474c50')
    }
    sheet(k, left, right, top - 0.184, top, z + 0.011, dark)
    sheet(k, left, right, low + 0.291, low + 0.354, z + 0.013, dark)
    if (!floor) {
      // Curtain folds sit behind the three narrow mullions.
      for (let i = 1; i < 4; i++) {
        const a = left + i * step
        sheet(k, a + 0.061, a + 0.784, low + 0.393, top - 0.211, z - 0.021, 'glass:#22536c')
        for (let j = 1; j < 5; j++)
          sheet(k, a + j * 0.151, a + j * 0.151 + 0.024, low + 0.414, top - 0.228, z - 0.013, 'glass:#163947')
      }
    }
  }
  for (let i = 0; i <= 4; i++) {
    const x = left + i * step
    k.box(x, 9.772, 0.17, 0.123, 8.81, 0.358, pale)
    k.box(x - 0.033, 9.772, 0.361, 0.014, 8.81, 0.018, '#c9b99c')
  }
  k.box(lights[0].x, 14.117, 0.174, right - left + 0.12, 0.128, 0.381, pale)
  if (west) return
  // Shaded vertical joint with stack-bonded infills at the floor lines.
  const endJoint = wall.bays[4]
  const turned = { ...coat('gault:#665546:#958574:0.85'), turn: Math.PI / 2 }
  for (let i = 0; i < 5; i++) {
    const top = 2.746 + i * 2.83
    panel(k, end, endJoint, top - 0.626, top, 0.04, turned)
  }
  for (const x of [end, endJoint]) k.box(x, 7.19, 0.035, 0.097, 14.046, 0.179, '#66574c')
  const slot = wall.openings.find((o) => o.letter === 'g')!
  for (const y of [5.202, 7.932]) sheet(k, slot.x - 0.221, slot.x + 0.221, y, y + 0.83, -0.041, dark)
  k.box(8.09, 3.999, 0.202, 0.102, 0.112, 0.457, 'metal:#828481')
  k.box(8.09, 4.027, 0.472, 0.284, 0.07, 0.453, 'metal:#787979')
  k.box(8.09, 3.981, 0.5, 0.224, 0.023, 0.31, 'light:#ede9d9')
}

// A narrow opener and dark ventilating spandrel sit inside each deep
// brick reveal. Keep part of the kit's reflective glass in view between
// the blue curtains. Groups of rooms share a jamb but not the blinds.
function bedroom(k: Kit, o: Opening, index: number) {
  const { x, low, top, deep, w, floor } = o
  const l = x - w / 2,
    r = x + w / 2,
    z = 0.045 - deep
  const sill = low + (w > 1 ? 0.289 : 0.235)
  sheet(k, l, r, low, sill, z, '#181d22')
  sheet(k, l, r, top - 0.125, top, z, '#191e23')
  for (let i = 0; i < 3; i++) {
    const y = low + 0.063 + i * 0.047
    sheet(k, l + 0.084, r - 0.084, y, y + 0.013, z + 0.006, '#41474b')
  }
  const t = (index + 3 * floor) % 7
  const end = l + (t === 0 ? 0.24 : t < 4 ? w * 0.69 : w * 0.38)
  const curtain = t === 3 ? 'glass:#287395' : t === 6 ? 'glass:#41617e' : 'glass:#30536b'
  sheet(k, l + 0.063, end, sill, top - 0.111, z - 0.012, curtain)
  if (w < 1) return
  const split = r - 0.41
  sheet(k, split - 0.041, split + 0.041, sill, top, z + 0.013, '#121a20')
  sheet(k, split - 0.066, split - 0.048, sill + 0.024, top - 0.147, z, '#a9a687')
  sheet(k, r - 0.236, r - 0.058, sill, top - 0.126, z - 0.012, 'glass:#3c5765')
  if (t === 1 || t === 4) {
    const blind = top - (t === 1 ? 0.46 : 0.75)
    sheet(k, l + 0.068, split - 0.065, blind, top - 0.13, z + 0.012, 'glass:#808281')
  }
}

// Above the two recessed entrances the pale, horizontally coursed
// panels return into the same opening as a bedroom and a narrow grille.
function pairedBay(k: Kit, o: Opening) {
  const { x, low, top, w } = o
  const side = x < 25 ? 1 : -1
  const left = x - 0.53 * side - 0.915
  const right = left + 1.83
  const vent = x - (w * 0.5 - 0.4) * side
  const tint = 'matte:#decfb7'
  k.box((left + right) / 2, (low + top) / 2, -0.071, right - left, top - low, 0.227, tint)
  for (let y = low + 0.134; y < top; y += 0.146) sheet(k, left, right, y, y + 0.023, 0.051, '#ad9e89')
  sheet(k, vent - 0.4, vent + 0.4, low, top, -0.141, '#18191d')
  for (let y = low + 0.061; y < top - 0.026; y += 0.064)
    sheet(k, vent - 0.35, vent + 0.35, y, y + 0.02, -0.132, '#494746')
  bedroom(k, { ...o, x: x + (w * 0.5 - 0.925) * side, w: 1.85 }, 5)
}

// The card-access lobbies are closed. Set their thresholds from street
// level rather than the lower court datum on the other side of the block.
function lobby(k: Kit, o: Opening) {
  const { x, w, top, deep } = o
  const floor = k.ground(x, 0.1) - blockPlans.get('w695857783')!.datum + 0.046
  const l = x - w / 2,
    r = x + w / 2,
    z = 0.118 - deep
  k.box(x, floor / 2 - 0.126, -0.23, w, floor + 0.252, 0.59, 'stone:#a89882')
  k.box(x, top - 0.147, -0.19, w + 0.067, 0.294, 0.64, '#28292c')
  k.box(x, top - 0.311, -0.18, 1.234, 0.039, 0.124, 'light:#f0e6c6')
  sheet(k, l, r, floor, top, z, '#20252c')
  const head = floor + 2.36
  panel(k, l, l + 1.27, floor, top - 0.297, z + 0.019, coat('painted:#a49885'))
  for (let y = floor + 0.14; y < top - 0.31; y += 0.149)
    sheet(k, l, l + 1.27, y, y + 0.012, z + 0.024, '#736656')
  k.sign(l + 0.65, floor + 2.674, z + 0.036, 0.452, 0.607, x < 25 ? 'E' : 'D', 'transparent', '#202123', 0, {
    border: false,
    weight: 700,
    font: 'Arial',
    height: 0.94,
  })
  for (let j = 0; j < 3; j++) {
    const u = l + 1.325 + 1.042 * j
    sheet(k, u, u + 0.965, floor + 0.176, head, z + 0.009, j === 2 ? 'glass:#35424a' : 'glass:#273642')
    sheet(k, u, u + 0.965, head + 0.081, top - 0.361, z + 0.013, 'glass:#222e35')
    for (const y of [0.922, 1.443]) sheet(k, u, u + 0.965, floor + y, floor + y + 0.051, z + 0.023, '#adaea3')
  }
  for (const u of [x + 0.028, x + 0.156])
    k.rod(u, floor + 0.74, z + 0.079, u, floor + 1.37, z + 0.079, 0.019, 'metal:#c6c1b8', 6)
}

// Three tall lights face Mount Pleasant. Blind slots continue below
// the fins on the lower street storey.
function cornerLights(k: Kit, wall: Wall) {
  const lights = wall.openings.filter((o) => o.letter === 'F')
  const first = lights[0],
    last = lights[lights.length - 1]
  const w = first.w,
    l = first.x - w / 2,
    bottom = first.low - 0.213,
    top = last.top + 0.09
  for (const o of lights) {
    sheet(k, l, l + w, o.low, o.top, 0.065 - o.deep, 'glass:#273640')
    k.box(o.x, o.low - 0.186, -0.035, w, 0.373, 0.237, pale)
  }
  k.box(first.x, top - 0.053, -0.024, w + 0.117, 0.106, 0.298, pale)
  for (let i = 0; i <= 3; i++) {
    const u = l + (i * w) / 3
    k.box(u, (top + bottom) / 2, -0.014, 0.149, top - bottom, 0.345, pale)
    if (i === 3) continue
    const c = u + w / 6
    panel(k, c - 0.241, c + 0.241, 3.15, 5.274, 0.021, coat('gault:#615142:#9c8c79:0.9'))
    sheet(k, c - 0.241, c - 0.172, 3.15, 5.274, 0.034, '#433c35')
    sheet(k, c - 0.241, c + 0.241, 5.201, 5.274, 0.033, '#433c35')
  }
}

function streetRooms(k: Kit, wall: Wall, edge: number) {
  if (edge === 4) cornerLights(k, wall)
  wall.openings.forEach((o, i) => {
    if (o.letter === 'T') coveredStair(k, o, blockPlans.get('w695857783')!.datum)
    else if (o.letter === 'U') courtDoor(k, o, blockPlans.get('w695857783')!.datum)
    else if (o.letter === 'I') lobby(k, o)
    else if (o.letter === 's') pairedBay(k, o)
    else if (o.letter !== 'F') bedroom(k, o, i)
  })
  for (const i of [4, 8, 12]) {
    const x = wall.bays[i]
    sheet(k, x - 0.035, x + 0.035, 0.04, 14.23, 0.028, '#493d34')
    k.box(x + 0.057, 7.141, 0.021, 0.072, 14.176, 0.048, '#857666')
  }
}

function mainRange(k: Kit, wall: Wall, edge: number) {
  if (edge === 4 || edge === 5) return streetRooms(k, wall, edge)
  if (edge === 3 || edge === 7) return stair(k, wall, edge === 7)
  if (edge === 0) landing(k, wall)
  if (edge === 2 || edge === 0) {
    for (const [i, o] of wall.openings.entries()) if (o.letter === 'w') room(k, o, i, true)
    if (edge === 2) {
      for (const i of [1, 3, 5]) {
        const l = wall.bays[i],
          r = wall.bays[i + 2]
        for (const h of [2.681, 5.449]) k.box((l + r) / 2, h, 0.052, r - l - 0.329, 0.137, 0.177, dark)
      }
    }
  }
  if (edge > 2) return
  for (let i = 1; i < wall.bays.length - 1; i += 2) {
    const u = wall.bays[i]
    const base = wall.openings.find((o) => o.letter === 'O' && Math.abs(o.x - u) < o.w / 2)?.top ?? 0.04
    sheet(k, u - 0.038, u + 0.038, base, 14.23, 0.046, '#877566')
    k.box(u + 0.058, (14.22 + base) / 2, 0.048, 0.084, 14.22 - base, 0.068, '#bfae9b')
  }
}

function elevations(k: Kit, id: string, paint: (k: Kit, wall: Wall, edge: number) => void) {
  const { frame, datum, volumes } = blockPlans.get(id)!
  rigid(k, datum, () => {
    for (const [i, v] of volumes.entries()) {
      for (const wall of v.walls) {
        const a = toWorld(frame, wall.p),
          b = toWorld(frame, wall.q)
        k.at(a[0], 0, a[1], yawOf(a, b), () => {
          if (!i) return paint(k, wall, wall.source[0])
          if (!wall.openings.length) return
          const w = length(a, b)
          // Timber top storey. Slender projecting blades and a dark cap.
          k.box(w / 2, 17.18, 0.074, w + 0.06, 0.096, 0.487, dark)
          for (const { cell, x, low, top, deep, w } of wall.openings) {
            k.box(cell[0] + 0.059, 15.687, 0.119, 0.104, 2.88, 0.318, '#854c38')
            sheet(k, x - w / 2, x + w / 2, top - 0.544, top, 0.034 - deep, '#322a2b')
            sheet(k, x - w / 2, x + w / 2, low, low + 0.271, 0.034 - deep, dark)
          }
        })
      }
    }
  })
}

// Free-standing wayfinding board. Keep the shield to a few colour fields.
function entranceSign(k: Kit) {
  const [a, b] = board
  const w = length(a, b)
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      for (const u of [-0.973, 0.973]) k.box(u, 0.428, 0, 0.077, 1.409, 0.079, dark)
      k.box(0, 1.554, 0, w, 1.209, 0.086, '#a9d6dd')
      const style = { font: 'Arial', border: false, height: 0.915, weight: 700, pixelsPerMetre: 384 }
      k.sign(-0.145, 1.955, 0.049, 1.922, 0.204, 'Mount Pleasant Halls', 'transparent', '#212a31', 0, style)
      k.sign(-0.448, 1.723, 0.049, 0.797, 0.099, 'St Edmund’s College', 'transparent', '#344b54', 0, {
        ...style,
        weight: 500,
      })
      k.sign(-0.493, 1.625, 0.049, 0.711, 0.079, 'University of Cambridge', 'transparent', '#526a73', 0, {
        ...style,
        weight: 400,
      })
      k.box(-0.976, 1.705, 0.052, 0.206, 0.181, 0.017, '#f2efe3')
      sheet(k, -1.065, -0.98, 1.629, 1.778, 0.064, '#4d5674')
      sheet(k, -0.977, -0.885, 1.629, 1.778, 0.064, '#963934')
      k.tri([-1.065, 1.63, 0.064], [-0.976, 1.555, 0.064], [-0.885, 1.63, 0.064], '#963934')
      for (const u of [-1.042, -0.998, -0.953, -0.911])
        for (const y of [1.66, 1.717, 1.754])
          sheet(k, u - 0.012, u + 0.012, y - 0.011, y + 0.011, 0.07, '#e5b249')
    })
  )
}

function arrival(k: Kit) {
  const f = halls,
    flags = 'flags:#c7bda7'
  // Pale paving stops at the bank around the sign. Follow the actual
  // ground as it falls from the street, without a raised walking surface.
  pave(
    k,
    [
      f(-9.82, -8.42),
      f(-6.22, -8.42),
      f(-4.29, 8.317),
      f(-3.275, 6.47),
      f(-0.024, 0),
      f(-0.079, 12),
      f(8.05, 12),
      f(8.05, 15.24),
      f(-0.14, 15.2),
      f(-0.2, 32.12),
      f(8, 32.1),
      f(8, 35.37),
      f(-0.16, 35.37),
      f(-3.1, 37.2),
      f(-7.57, 38.9),
      f(-7.57, 36.636),
      f(-24.92, 36.512),
      f(-24.92, 33.78),
      f(-14.5, 33.4),
      f(-10.96, 23.85),
    ],
    -0.013,
    flags
  )
  pave(
    k,
    [
      f(-3.74, 7.307),
      f(-1.92, -3.23),
      f(1.57, -8.78),
      f(4.256, -8.78),
      f(2.739, -4.94),
      f(8.01, -4.94),
      f(8.01, 0),
      f(0, 0),
      f(-0.1, 5.37),
    ],
    -0.007,
    flags
  )
  pave(
    k,
    [
      f(-22.51, 26.64),
      f(-13.46, 26.82),
      f(-12.28, 30.79),
      f(-24.76, 30.79),
      f(-24.76, 25.65),
      f(-22.51, 23.31),
    ],
    -0.013,
    flags
  )
  // Tactile strips at the foot of each pair of rails.
  for (const v of [9.836, 12.607])
    pave(k, [f(-5.98, v), f(-3.713, v), f(-3.713, v + 0.54), f(-5.98, v + 0.54)], -0.002, 'aggregate:#cfaa67')
  entranceSign(k)
  for (const line of [ramp, streetEdge]) {
    const lift = line === streetEdge ? 0.34 : 0
    gardenWall(k, line, 0.174 + lift, coat('gault:#837366').tint, 'stone:#d5c6a9', 0.238)
    along(k, line, 1.63, (w, _, last) => {
      for (const y of [0.299, 1.11]) k.box(0, y + lift, 0, w, 0.044, 0.051, dark)
      k.box(-w / 2, 0.694 + lift, 0, 0.055, 1.029, 0.057, dark)
      if (last) k.box(w / 2, 0.694 + lift, 0, 0.055, 1.029, 0.057, dark)
      const n = Math.round(w / 0.106)
      for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), 0.721 + lift, 0, 0.017, 0.854, 0.021, dark)
    })
  }
  for (const line of handrails)
    along(k, line, 1.89, (w, _, last) => {
      k.box(0, 0.892, 0, w, 0.039, 0.045, dark)
      k.cyl(-w / 2, 0.393, 0, 0.021, 0.022, 0.998, dark, 7)
      if (last) k.cyl(w / 2, 0.393, 0, 0.021, 0.022, 0.998, dark, 7)
    })
  // Low cast seats with folded-down ends. Leave the joints between
  // the three projecting benches and the two facing the drive open.
  for (const [a, b] of seats) {
    const x = (a[0] + b[0]) / 2,
      z = (a[1] + b[1]) / 2
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yawOf(a, b), () => {
        k.box(0, 0.387, 0, 3.337, 0.147, 0.461, 'concrete:#d0cfbf')
        for (const s of [-1, 1])
          k.box(1.454 * s, 0.119, 0, 0.214, 0.517, 0.461, 'concrete:#bdbdaf', 0, 0, -0.283 * s)
        k.box(0, 0.065, 0, 2.788, 0.11, 0.312, 'concrete:#acac9f')
      })
    )
  }
}

// Four accessible bays by B. The hatched strips sit in the private
// parking apron, short of the through route along the service drive.
function parking(k: Kit) {
  const f = halls
  pave(
    k,
    [f(-1.16, 34.36), f(-7.54, 35.8), f(-7.54, 48.71), f(-0.19, 48.71), f(-0.19, 35.36)],
    -0.009,
    'flags:#c6baa7'
  )
  pave(k, [f(-23.28, 26.65), f(-6.72, 26.65), f(-6.72, 33.55), f(-23.28, 33.55)], -0.008, 'herringbone:#aa8d79')
  gardenWall(k, parkingWall, 0.677, coat('brick:#94533f:#cab7a0:1').tint, 'stone:#dacdb6', 0.237)
  const stripe = (u: number, v: number, a: number, b: number) => {
    const p = f(u, v),
      q = f(a, b)
    pave(k, plot(f((u + a) / 2, (v + b) / 2), yawOf(p, q), length(p, q), 0.093), 0.002, '#e5e1cf')
  }
  // The access survey gives 2.32 by 4.71 m. Offset from the near
  // corner in half-bay widths for the side and rear markings.
  const mark = (i: number) => -8.49 - i * 1.16
  const rear = 28.58
  for (const i of [0, 1, 3, 4, 6, 8, 9, 11, 12]) stripe(mark(i), rear, mark(i), 33.29)
  for (const v of [rear - 1.16, rear, 33.29]) stripe(mark(0), v, mark(12), v)
  for (const i of [0, 3, 8, 11]) {
    for (let j = 0; j < 4; j++) {
      const near = rear + (j * 4.71) / 4,
        far = rear + ((j + 1) * 4.71) / 4
      stripe(mark(i), near, mark(i + 1), far)
      stripe(mark(i + 1), near, mark(i), far)
    }
  }
  for (let i = 0; i < 12; i++) {
    stripe(mark(i), rear - 1.16, mark(i + 1), rear)
    stripe(mark(i + 1), rear - 1.16, mark(i), rear)
  }
  for (const i of [2, 5, 7, 10]) {
    const [x, z] = f(mark(i), 33.39)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.408, 0, 0.443, 0.278, 0.019, '#e9e4cf')
        k.sign(-0.093, 0.41, 0.018, 0.203, 0.207, 'P', '#335777', '#f7f6eb', 0, {
          border: false,
          font: 'Arial',
          height: 0.93,
        })
        for (let j = 0; j < 3; j++) k.box(0.106, 0.448 - j * 0.044, 0.012, 0.142, 0.016, 0.009, '#325479')
      })
    )
  }
  for (const v of [31.27, 34.76])
    pave(k, [f(-2.81, v), f(-2.81, v + 0.51), f(-0.46, v + 0.51), f(-0.46, v)], -0.002, 'aggregate:#d8b679')
}

function lawn(k: Kit) {
  const f = halls
  const flags = 'flags:#b6ab96'
  pave(
    k,
    [f(7.798, 12), f(27.85, 12), f(27.81, 15.88), f(11.656, 15.88), f(11.656, 32.938), f(7.745, 32.938)],
    -0.013,
    flags
  )
  pave(k, [f(7.75, 31.968), f(11.656, 32.89), f(27.86, 32.89), f(27.81, 35.35), f(7.75, 35.35)], -0.008, flags)
  pave(k, [f(25.94, 15.78), f(27.88, 15.78), f(27.79, 33.04), f(25.94, 33.04)], -0.006, flags)
  for (const [i, line] of clipped.entries()) {
    hedge(k, line, hedgeHeight(i), hedgeDepth(i), i % 6 < 3 ? '#567a4b' : '#719459')
  }
  for (const [x, z] of lamps)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 0.414, 0, 0.056, 0.09, 1.052, dark, 8)
        k.cyl(0, 2.622, 0, 0.039, 0.051, 3.496, dark, 8)
        for (const s of [-1, 1]) k.rod(0, 4.305, 0, s * 0.17, 4.712, 0, 0.012, dark, 6)
        k.cyl(0, 4.771, 0, 0.269, 0.344, 0.087, dark, 16)
        k.cyl(0, 4.705, 0, 0.28, 0.243, 0.048, 'light:#eee9db', 16)
      })
    )
  for (const [x, z] of tables)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 0.578, 0, 0.442, 0.442, 0.046, '#b8a690', 16)
        for (const u of [-0.23, 0.23])
          for (const v of [-0.23, 0.23]) k.cyl(u, 0.244, v, 0.014, 0.014, 0.646, dark, 6)
      })
    )
  const [x, z] = sapling
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      for (const s of [-1, 1]) k.cyl(0.25 * s, 0.438, 0, 0.044, 0.053, 1.225, '#807348', 7)
      k.box(0, 0.98, 0, 0.561, 0.083, 0.136, '#837349')
    })
  )
}

// Keep the public pavement continuous past the recessed gate.
function forecourt(k: Kit) {
  const flags = 'flags:#b4a389'
  const f = halls
  pave(
    k,
    [
      ...fences[0].slice(1, -1),
      edge(59.63),
      road(61.05, 21.89),
      road(42.5, 18),
      road(22.2, 14.9),
      road(1.4, 12.4),
      road(-4.1, 10.6),
      road(-7.6, 6.7),
      road(-8.6, 3.6),
      road(-9.54, -2.65),
      road(-9.84, -38.49),
      f(4.19, -9.02),
      f(4.19, -5.88),
    ],
    -0.015,
    'aggregate:#898379'
  )
  pave(k, [road(2.91, 3.4), road(47.79, 3.4), road(47.79, 5.84), road(2.91, 5.84)], -0.013, flags)
  pave(k, [f(6.64, -5.28), f(13.02, -5.28), f(13.02, -2.48), f(7.87, -2.48)], -0.016, flags)
  {
    const s = 10.44
    pave(
      k,
      [
        road(s - 2.57, -0.26),
        road(s + 2.57, -0.26),
        road(s + 2.57, 4.11),
        road(s + 1.18, 5.19),
        edge(s + 1.18, 0.38),
        edge(s - 1.18, 0.38),
        road(s - 1.18, 5.19),
        road(s - 2.57, 4.11),
      ],
      -0.007,
      flags
    )
    pave(
      k,
      [edge(s - 1.08, -0.26), edge(s + 1.08, -0.26), edge(s + 1.08, 0.41), edge(s - 1.08, 0.41)],
      -0.002,
      'aggregate:#d3c197'
    )
  }
  for (const { at, yaw, bikes } of racks)
    pave(k, plot(at, yaw, bikes.length * 1.02 + 0.29, 2.23), -0.008, 'herringbone:#897764')
  for (const [i, line] of courts.entries())
    gardenWall(k, line, i > 2 ? 1.9 : 1.33, coat('gault:#776653:#bcaa8e:1').tint, 'stone:#e4d2ad', 0.235)
  for (const [i, line] of borders.entries()) {
    const h = borderHeight[i]
    hedge(k, line, h, 1.06, i ? '#6b874f' : '#567543')
    // Coarser leaves break up the clipped corner hedge.
    along(k, line, i ? 0.69 : 1.07, (_, j) => {
      rigid(k, k.ground(0, 0), () =>
        clump(
          k,
          [0, h - 0.138, i ? 0.269 : 0.41],
          0.224 + (j % 5) * 0.036,
          0.59,
          j % 3 ? '#7f944d' : '#687c42',
          { seed: j * 5, cards: 5 }
        )
      )
    })
  }
}

function* perimeter(k: Kit) {
  for (const line of fences) {
    for (let i = 1; i < line.length; i++) {
      barFence(k, ...line[i - 1], ...line[i], railHeight, 0.145, 'metal:#707884')
      yield
    }
  }
  // Retain the smaller locked approach by Block E.
  along(k, eastGate, 2, (wide) => {
    const w = wide / 2
    for (const x of [-w + 0.081, -0.044, 0.044, w - 0.081]) k.box(x, 0.93, 0, 0.067, 1.68, 0.077, dark)
    for (const y of [0.125, 0.851, 1.728]) k.box(0, y, 0, wide - 0.168, 0.067, 0.074, dark)
    for (const side of [-1, 1]) {
      for (let j = 1; j <= 6; j++) k.box(side * (0.058 + j * 0.127), 0.92, 0, 0.022, 1.563, 0.023, dark)
      k.box(side * 0.174, 0.994, 0.055, 0.209, 0.248, 0.038, dark)
      k.rod(side * 0.182, 0.913, 0.114, side * 0.182, 1.092, 0.114, 0.014, 'metal:#9aa09d', 6)
    }
    // Reader and call button on the approach side of the gate.
    k.box(-w, 1.073, 0.084, 0.144, 0.309, 0.082, 'metal:#b0b2b0')
    k.box(-w, 0.99, 0.137, 0.09, 0.103, 0.043, '#171c1f')
    k.box(-w, 0.9, -0.064, 0.113, 0.133, 0.083, '#305848')
    k.cyl(-w, 1.14, 0.139, 0.023, 0.023, 0.031, '#575b58', 8, Math.PI / 2)
  })
  yield
  entrance(k)
  yield
  for (const {
    at: [x, z],
    yaw,
    bikes,
    forecourt,
  } of racks) {
    const frame = frameAt([x, z], yaw)
    for (const [i, parked] of bikes.entries()) {
      const along = (i - (bikes.length - 1) / 2) * 1.02
      const [u, v] = frame(along, 0)
      rigid(k, forecourt ? arrivalLevel(forecourt[0], forecourt[1] - along) : k.ground(u, v), () =>
        k.at(u, 0, v, yaw + Math.PI / 2, () => cycleStand(k, Math.abs(Math.round(x)) + i * 5, parked))
      )
      yield
    }
  }
}

function utilities(k: Kit) {
  for (const [[x, z], turn, w, h, tint] of cabinets) {
    const body = 'enamel:' + tint
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, turn, () => {
        k.box(0, h / 2 - 0.05, 0, w, h + 0.1, 0.481, body)
        k.box(0, h, 0, w + 0.029, 0.059, 0.51, body)
        k.box(0, 0.071, 0, w + 0.024, 0.164, 0.493, '#5d5c50')
        if (w > 1) k.box(0, h / 2, 0.244, 0.01, h - 0.113, 0.016, '#404338')
        k.box(-0.06, h * 0.51, 0.256, 0.038, 0.126, 0.022, '#3f433c')
        for (let j = 0; j < 4; j++)
          sheet(k, -w * 0.419, -w * 0.094, h - 0.094 - j * 0.032, h - 0.082 - j * 0.032, 0.249, '#51594a')
        k.box(w * 0.34, h - 0.173, 0.248, 0.116, 0.105, 0.019, '#cfccb7')
      })
    )
  }
  // The green enclosure on the paved apron has an arched front and a
  // sloping lid. Keep the gate and the public footway to either side clear.
  const [gx, gz] = greenBox
  rigid(k, k.ground(gx, gz), () =>
    k.at(gx, 0, gz, railYaw, () => {
      const green = 'enamel:#29533f'
      k.box(0, 0.49, 0, 1.43, 1.11, 1.11, green)
      k.box(0, 1.093, 0, 1.48, 0.178, 1.15, 'enamel:#37624e', 0.164)
      k.box(0, 0.305, 0.56, 0.94, 0.42, 0.083, green)
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 10,
          b = a + Math.PI / 10
        k.rod(
          0.466 * Math.cos(a),
          0.496 + 0.466 * Math.sin(a),
          0.58,
          0.466 * Math.cos(b),
          0.496 + 0.466 * Math.sin(b),
          0.58,
          0.019,
          '#173529',
          5
        )
      }
      k.box(0, 0.5, 0.608, 0.98, 0.032, 0.031, '#193826')
      k.box(0.51, 0.843, 0.564, 0.226, 0.164, 0.017, '#225489')
      for (const y of [0.808, 0.851, 0.876]) k.box(0.51, y, 0.58, 0.157, 0.013, 0.012, '#ddddda')
      k.box(-0.536, 0.849, 0.569, 0.109, 0.09, 0.016, '#d4d5cb')
    })
  )
  for (const p of [column, ...roadLights]) lampColumn(k, ...p, railYaw, 10.35, 'metal:#bbb6a8')
  // The blue restriction plate faces approaching traffic. Only its
  // location heading is readable in the junction photograph.
  const [x, z] = sign
  const steel = 'metal:#9c9c94',
    blue = '#196290',
    white = '#ecece7'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, railYaw - 0.91, () => {
      k.cyl(0, 1.847, 0, 0.038, 0.044, 3.926, steel, 8)
      k.box(0, 3.427, 0.062, 1.358, 0.961, 0.06, white)
      k.box(0, 3.427, 0.097, 1.302, 0.905, 0.017, blue)
      k.sign(0, 3.758, 0.119, 1.179, 0.151, 'VICTORIA ROAD', 'transparent', white, 0, {
        border: false,
        weight: 700,
        font: 'Arial',
        height: 0.924,
        pixelsPerMetre: 510,
      })
      k.cyl(-0.348, 3.343, 0.112, 0.217, 0.217, 0.017, '#b63539', 20, Math.PI / 2)
      k.cyl(-0.348, 3.343, 0.124, 0.172, 0.172, 0.016, white, 20, Math.PI / 2)
      k.box(-0.348, 3.343, 0.141, 0.217, 0.086, 0.012, dark)
      for (const s of [-1, 1])
        k.cyl(-0.348 + s * 0.067, 3.286, 0.138, 0.027, 0.027, 0.017, dark, 8, Math.PI / 2)
      for (const [i, w] of [0.56, 0.41, 0.61, 0.55].entries()) {
        const y = 3.576 - i * 0.113
        for (const s of [-1, 1]) k.box(0.254 + s * w * 0.28, y, 0.114, w * 0.43, 0.037, 0.012, white)
      }
      k.box(0, 3.076, 0.114, 0.29, 0.035, 0.012, white)
      k.tri([0.091, 2.999, 0.125], [0.209, 3.077, 0.125], [0.091, 3.155, 0.125], white)
      k.box(0.321, 2.794, 0.059, 0.683, 0.252, 0.053, blue)
    })
  )
  const [u, v] = notice
  rigid(k, k.ground(u, v), () =>
    k.at(u, 0, v, railYaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.628, 1.152, 0, 0.053, 2.534, 0.067, steel)
      // The pale blue information panel is visible in the view from
      // Victoria Road. Its small print is indistinct.
      k.box(0, 2.024, 0.059, 1.392, 0.774, 0.044, 'metal:#a4b2ac')
      k.box(0, 2.024, 0.085, 1.361, 0.741, 0.015, 'matte:#8ab1bf')
      k.box(-0.013, 2.278, 0.099, 1.227, 0.062, 0.013, '#467889')
      for (let j = 0; j < 4; j++)
        k.box(-0.237, 2.163 - j * 0.093, 0.099, 0.742 - (j % 2) * 0.139, 0.018, 0.009, '#698a92')
      k.box(0.384, 2.018, 0.099, 0.377, 0.36, 0.011, '#a0bfc4')
    })
  )
}

export default {
  *paint(k) {
    elevations(k, 'w695857783', mainRange)
    yield
    elevations(k, 'w695857780', blockG)
    elevations(k, 'w695857781', (k, wall, edge) => {
      if (edge !== 0) return
      for (const o of wall.openings) if (o.letter === 'w') room(k, o, Math.round(o.x), true)
    })
    yield
    forecourt(k)
    yield
    yield* perimeter(k)
    utilities(k)
    yield
    arrival(k)
    yield
    parking(k)
    yield
    lawn(k)
  },
} satisfies Place
