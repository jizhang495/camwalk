import { rigid, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { blockPlans, type Opening, type Wall } from '../homeBlockPlan'
import { coat, panel, sheet } from '../homeFinish'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave } from '../placeParts'
import {
  board,
  clipped,
  halls,
  handrails,
  hedgeDepth,
  hedgeHeight,
  lamps,
  ramp,
  sapling,
  seats,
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
    sheet(k, 2.621, w, 0.692, 1.574, 0.073, '#26272a')
    for (let i = 0; i < 18; i++) sheet(k, 2.621, w, 0.705 + i * 0.049, 0.721 + i * 0.049, 0.079, '#474548')
    for (const x of [5.08, 9.64, 14.31]) {
      k.box(x, 1.132, 0.097, 1.808, 0.656, 0.041, '#14161b')
      sheet(k, x - 0.803, x + 0.803, 0.932, 1.373, 0.123, 'glass:#48494b')
    }
    k.box(2.607, 1.978, 0.085, 0.34, 0.479, 0.055, '#215d5f')
    k.sign(2.607, 1.978, 0.116, 0.247, 0.317, 'G', 'transparent', '#f4f3ec', 0, { border: false, weight: 700 })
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

// The stair end next to the arrival sign. Three storeys of tall glazing
// between pale fins above a recessed ground light and a blank storey.
// Estimate the precast profiles from the 2019 opening photograph.
function stair(k: Kit, wall: Wall) {
  const lights = wall.openings.filter((o) => o.letter === 'W')
  const left = lights[0].x - lights[0].w / 2
  const right = lights[0].x + lights[0].w / 2
  const end = wall.bays[3]
  for (let y = 0.304; y < 14.25; y += 0.15) {
    const cut = y < 2.47 || y > 5.32
    sheet(k, 0, cut ? left : end, y, y + 0.025, 0.042, '#b49c7d')
    if (cut) sheet(k, right, end, y, y + 0.025, 0.042, '#b49c7d')
  }
  const step = (right - left) / 4
  for (const { x, low, top, w, floor, deep } of lights) {
    const z = 0.085 - deep
    if (floor) {
      k.box(x, low - 0.261, 0.047, w, 0.482, 0.131, pale)
      k.box(x, low - 0.348, 0.165, w + 0.146, 0.14, 0.378, pale)
    }
    // Black metal louvres at the left light, transom above the sill.
    sheet(k, left, left + step - 0.07, low, top, z, dark)
    for (let y = low + 0.086; y < top - 0.19; y += 0.055)
      sheet(k, left + 0.123, left + step - 0.122, y, y + 0.019, z + 0.013, '#474c50')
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

function mainRange(k: Kit, wall: Wall, edge: number) {
  if (edge === 3) return stair(k, wall)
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
  if (![0, 1, 2, 4, 5].includes(edge)) return
  for (let i = edge === 4 ? 2 : 1; i < wall.bays.length - 1; i += 2) {
    const u = wall.bays[i]
    sheet(k, u - 0.038, u + 0.038, 0.04, 14.23, 0.046, edge < 4 ? '#877566' : '#584e47')
    k.box(u + 0.058, 7.141, 0.048, 0.084, 14.176, 0.068, edge < 4 ? '#bfae9b' : '#837264')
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
          for (const { cell } of wall.openings)
            k.box(cell[0] + 0.059, 15.687, 0.119, 0.104, 2.88, 0.318, '#724f41')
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
  // Low cast seats facing in pairs. One end folds down to form a
  // trapezoidal foot. The joints stay open on the long side.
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

export default {
  *paint(k) {
    elevations(k, 'w695857783', mainRange)
    yield
    elevations(k, 'w695857780', blockG)
    elevations(k, 'w695857781', (k, wall, edge) => {
      if (edge !== 0) return
      for (const o of wall.openings)
        if (o.letter === 'w') sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.low + 0.289, 0.028 - o.deep, dark)
    })
    yield
    arrival(k)
    yield
    lawn(k)
  },
} satisfies Place
