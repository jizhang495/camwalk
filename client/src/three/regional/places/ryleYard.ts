import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { pane, reveal, wall } from '../eddingtonElevations'
import { paintBlockPlan } from '../homeBlockPaint'
import { blockPlans, planBlock, type Wall } from '../homeBlockPlan'
import { sheet } from '../homeFinish'
import { balustrade } from '../homeModern'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, pave, glazed, type P3 } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { south } from '../streets/w1153597165'
import {
  angle,
  beds,
  benches,
  benchWidth,
  direction,
  origin,
  porch,
  ridge,
  ryleGround,
  seat,
} from './plans/ryleYard'

// Witherford Watson Mann's south lobby. The W01, W03 and W04 photographs
// by David Grandorge show the deep red brickwork turning across the soffit,
// two recessed seats and a sawn timber bench. Use the end grain visible in W04.
// https://architecturetoday.co.uk/ryle-yard/
const brick = 'brick:#cdbba4:#b8a68b:0.68'
const red = 'brick:#9d4437:#83382e:0.78'
const bronze = 'enamel:#3a302c'
const concrete = 'castConcrete:#d3c6af'
const soffit = 2.955
const base = -0.19
const wing = planBlock(south, [])
for (const side of wing.volumes[0].walls)
  if (side.source.includes(11) || side.source.includes(0)) side.foot = soffit

// The seven barred openings are open to view but the cycle room is private.
// Estimate the position of the racks and the bicycles behind the screens.
function cycles(k: Kit, width: number) {
  const start = 2.12
  const pitch = (width - start - 0.47) / 7
  const rear = -4.05
  wall(k, start, rear, width, rear, base, soffit, 'render:#6c625b')
  k.box((width + start) / 2, soffit - 0.04, rear / 2, width - start, 0.08, -rear, 'render:#776a5e')
  k.box((width + start) / 2, -0.04, rear / 2, width - start, 0.064, -rear, 'castConcrete:#655e56')
  wall(k, 2.89, 0, 2.89, rear, base, soffit, brick)
  wall(k, width, rear, width, 0, base, soffit, brick)
  let last = start
  for (let i = 0; i < 7; i++) {
    const x = start + pitch * (i + 0.635)
    const l = x - 1.069,
      r = x + 1.069
    wall(k, last, 0, l, 0, base, soffit, brick, last)
    reveal(k, x, (soffit + base) / 2, r - l, soffit - base, -0.248, 0, brick)
    last = r
    if (!wing.far && i % 2 === 0) k.at(x, 0.014, -1.48, i === 0 ? 1.98 : 1.37, () => lightBicycle(k, i + 3))
    for (let j = 0; j <= 14; j++) {
      const u = l + 0.032 + ((r - l - 0.064) * j) / 14
      if (j % 7) sheet(k, u - 0.011, u + 0.011, -0.108, 2.95, -0.21, bronze)
      else k.box(u, 1.421, -0.221, 0.049, 3.057, 0.041, bronze)
    }
    for (const y of [0.114, 1.009, 1.997, 2.837]) k.box(x, y, -0.236, r - l, 0.044, 0.043, bronze)
  }
  wall(k, last, 0, width, 0, base, soffit, brick, last)
}

// The angular back wall separates the sheltered seats from the store.
// Continue the face brick down the jambs and over the two deep sills.
function alcoves(k: Kit, length: number) {
  let last = 0
  for (const [i, x] of [1.794, 5.742].entries()) {
    const l = x - 0.886,
      r = x + 0.886
    wall(k, last, 0, l, 0, base, soffit, red, last)
    wall(k, l, 0, r, 0, base, 0.368, brick, l)
    wall(k, l, 0, r, 0, 2.392, soffit, red, l)
    reveal(k, x, 1.38, r - l, 2.024, -0.534, 0, red)
    k.box(x, 0.368, -0.263, r - l, 0.054, 0.574, brick)
    if (i) wall(k, l, -0.531, r, -0.531, 0.368, 2.392, red, l)
    else k.at(0, 0, -0.531, 0, () => glazed(k, x, 0.384, r - l, 2.001, { frame: bronze, sill: '' }))
    last = r
  }
  wall(k, last, 0, length, 0, base, soffit, red, last)
}

function lobby(k: Kit) {
  const [[left], [, back], [right], [a, b], [c, d]] = porch
  wall(k, 0, 0, 0.42, 0, base, soffit, brick)
  wall(k, 2.316, 0, left, 0, base, soffit, brick, 2.316)
  wall(k, 0.42, 0, 2.316, 0, base, 0.102, brick, 0.42)
  wall(k, 0.42, 0, 2.316, 0, 2.739, soffit, brick, 0.42)
  reveal(k, 1.368, 1.42, 1.896, 2.637, -0.251, 0, brick)
  k.at(0, 0, -0.25, 0, () => glazed(k, 1.368, 0.102, 1.896, 2.637, { frame: bronze, sill: '', lights: 3 }))
  wall(k, left, 0, left, -back, base, soffit, red)
  wall(k, right, -back, a, -b, base, soffit, red)
  k.at(a, 0, -b, Math.atan2(d - b, c - a), () => alcoves(k, Math.hypot(c - a, d - b)))

  // Estimate the lobby screen from the ground floor plan. A glimpse of
  // the lift doors and the communal mailboxes, with no access to the flats.
  const w = right - left,
    mid = (left + right) / 2
  wall(k, left, -back, right, -back, 2.485, soffit, red)
  wall(k, left, -back, right, -back, base, 0.042, concrete)
  pane(k, mid, 1.225, -back - 0.019, w, 2.51, 'plateGlass:#a9b1af')
  for (const u of [left + 0.046, mid - 0.923, mid, mid + 0.923, right - 0.046])
    k.box(u, 1.223, -back, 0.074, 2.534, 0.097, bronze)
  for (const y of [0.008, 2.452]) k.box(mid, y, -back, w, 0.088, 0.102, bronze)
  for (const side of [-1, 1])
    k.box(mid + side * 0.103, 1.079, -back + 0.122, 0.034, 0.519, 0.044, 'metal:#999691')
  k.at(mid, 0, -back, 0, () => {
    k.box(0, -0.052, -1.82, w, 0.081, 3.72, concrete)
    k.box(0, 2.546, -1.82, w, 0.12, 3.72, 'render:#a18670')
    k.box(0, 1.244, -3.67, w, 2.511, 0.082, 'render:#9c7f68')
    for (const side of [-1, 1]) {
      k.box((side * w) / 2, 1.217, -1.83, 0.084, 2.561, 3.66, red)
      k.box(0.469 + side * 0.328, 1.05, -3.552, 0.642, 2.1, 0.114, 'metal:#746d62')
    }
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 4; j++)
        k.box(-1.263 + 0.376 * i, 0.916 + 0.197 * j, -3.51, 0.359, 0.178, 0.23, i === 1 ? '#635448' : '#756254')
    k.cyl(0, 2.479, -1.517, 0.139, 0.139, 0.036, 'light:#ffedb8', 12)
  })

  const { x, z, depth, length } = seat
  const y = k.scope === 'district' ? k.ground(x, -z) - wing.datum + 0.012 : 0
  k.box(x, y + 0.008, -z, length - 0.025, 0.151, depth - 0.028, brick)
  for (let i = 0; i < 2; i++)
    for (const j of [-1, 0, 1])
      k.box(
        x,
        y + 0.185 + i * 0.204,
        -z + (j * depth) / 3,
        length,
        0.198,
        depth / 3 - 0.006,
        i ? 'plank:#bf8e5a' : 'plank:#a17246'
      )
}

// Maccreanor Lavington's pale frame encloses the first two storeys on
// Veteran Oak Gardens. Inside the court the same piers rise to a canopy
// over the gallery. Use the post lines and deck levels from the flat plan.
// https://www.maccreanorlavington.com/work/detail/nw-cambridge-ryle-yard/
function galleries(k: Kit, face: Wall, datum: number) {
  const decks = face.openings.filter((o) => o.letter === 'A')
  for (const {
    x,
    cell: [l, r],
    level,
    floor,
  } of decks) {
    k.box((l + r) / 2, level - 0.221, 0.626, r - l, 0.044, 1.221, 'plank:#a99479')
    if (decks.some((d) => d.floor > floor && d.x === x)) continue
    const top = level + 3.176
    k.box((l + r) / 2, top - 0.115, 0.664, r - l, 0.23, 1.328, concrete)
    k.box((l + r) / 2, top - 0.249, 0.634, r - l, 0.041, 1.239, 'plank:#988067')
    if (floor === 3) balustrade(k, l, r, top, 1.26, '#413a32')
    // Brick casing around the gallery posts supplied by the block plan.
    const post = (u: number) => {
      const y = k.ground(u, 1.24) - datum - 0.074
      k.box(u, (top + y) / 2, 1.24, 0.193, top - y, 0.194, brick)
    }
    post(l + 0.06)
    if (!decks.some((d) => d.floor === 1 && Math.abs(d.cell[0] - r) < 0.01)) post(r - 0.06)
  }
  // At the east return the last bay is enclosed above the ground floor.
  // The solid end to the gallery supports the roof guard at the turn.
  const l = Math.max(...decks.map((o) => o.cell[1])),
    r = face.bays.at(-1)!
  if (r - l < 1) return
  const sill = Math.min(...decks.map((o) => o.level))
  const top = sill + 3 * 3.16
  wall(k, l, 1.302, r, 1.302, sill, top, brick)
  for (let i = 0; i <= 3; i++) {
    const y = sill + i * 3.16
    k.box((l + r) / 2, y - 0.095, 0.652, r - l, 0.191, 1.304, concrete)
    k.box((l + r) / 2, y - 0.068, 1.271, r - l, 0.184, 0.132, concrete)
    if (i < 3) k.at(r, 0, 1.26, Math.PI / 2, () => balustrade(k, 0, 1.26, y, 0, '#413a32'))
  }
  wall(k, l, 0, l, 1.302, sill, top, brick)
  for (const u of [l + 0.076, r - 0.076]) k.box(u, (sill + top) / 2, 1.219, 0.154, top - sill, 0.174, brick)
  balustrade(k, l, r, top, 1.26, '#413a32')
}
function piers(k: Kit, face: Wall, levels: number[], datum: number) {
  const end = face.bays.at(-1)!
  const high = levels[2]
  for (const u of face.bays) {
    const y = k.ground(u, 0.046) - datum - 0.1
    k.box(Math.max(0.084, Math.min(u, end - 0.084)), (high + y) / 2, 0.046, 0.168, high - y, 0.104, concrete)
  }
  for (const y of [levels[1], high]) k.box(end / 2, y - 0.032, 0.051, end, 0.156, 0.124, concrete)
}

// The existing pedestrian ring of Ridgeway Corner meets Market Square
// on its short southern side. The cycleway and footpath keep their own
// strips over these grey pavers. The herringbone marks the lobby axis.
function forecourt(k: Kit, ring: Vec2[]) {
  pave(k, ring.slice(0, -1), -0.034, 'pavers:#c3bdb4')
  pave(
    k,
    [ridge(69.96, 0), ridge(81.32, 0), ridge(81.32, 10.46), ridge(69.96, 10.68)],
    -0.026,
    'herringbone:#d6c7ac'
  )
  pave(k, [ridge(69.86, 0), ridge(70.14, 0), ridge(70.14, 10.68), ridge(69.86, 10.68)], -0.016, concrete)
}

// Two paths on either side of the planted strips. Leave the gap in
// the middle open and meet the cycleway at the Veteran Oak end.
function paths(k: Kit) {
  const finish = 'pavers:#bcb6ae'
  pave(
    k,
    [
      ridge(-22.08, 0),
      ridge(67.05, 0),
      ridge(69.89, 3.8),
      ridge(69.88, 10.77),
      ridge(20.09, 10.15),
      ridge(-22.08, 8.19),
    ],
    -0.035,
    finish
  )
  pave(
    k,
    [
      ridge(-22.08, 0),
      [-2156.8, -1746.1],
      [-2150.4, -1748],
      [-2134.1, -1754.4],
      [-2122.8, -1757.4],
      [-2118.9, -1757.3],
      [-2139.8, -1747.4],
      [-2155.5, -1740],
    ],
    -0.034,
    finish
  )
  // The lower east return looks onto the service drive. The
  // private court and its entrances are not through routes.
  pave(
    k,
    [
      [-2151.5, -1731.4],
      [-2136.2, -1738.6],
      [-2116.6, -1747.9],
      [-2108.1, -1748.4],
      [-2105.2, -1741],
      [-2115.9, -1740.7],
      [-2145.9, -1727],
      [-2148.2, -1724],
    ],
    -0.036,
    'pavers:#b3b0a9'
  )
}

function timberSeat(k: Kit) {
  const end = benchWidth / 2
  const wood = ['wood:#905e41', 'wood:#8b593e', 'wood:#905b38', 'wood:#88573f']
  k.box(0, 0.205, 0, benchWidth - 0.29, 0.423, 0.572, 'wood:#513e35')
  for (let i = 0; i < 4; i++) {
    const y = 0.068 + 0.096 * i
    for (const s of [-1, 1]) {
      k.box(s * (end - 0.173), y, 0, 0.346, 0.091, 0.809, wood[i])
      k.box(0, y, s * 0.295, benchWidth - 0.699, 0.091, 0.033, wood[(i + 2) % 4])
    }
  }
  for (let i = 0; i < 5; i++) k.box(0, 0.449, (i - 2) * 0.163, benchWidth, 0.094, 0.155, wood[(i + 2) % 4])
}

function plantedStrip(k: Kit, ring: Vec2[]) {
  pave(k, ring, 0.237, 'grass:#758346')
  along(k, [...ring, ring[0]], 2.2, (w) => {
    k.box(0, 0.102, 0, w, 0.391, 0.157, concrete)
    k.box(0, 0.323, 0, w - 0.007, 0.073, 0.221, 'castConcrete:#ded7c6')
  })
  const at = ([x, z]: Vec2, [a, b]: Vec2, t: number): Vec2 => [x + (a - x) * t, z + (b - z) * t]
  const colours = ['#699041', '#6e823c', '#8e9241', '#596f39']
  for (let i = 0; i < 52; i++) {
    const u = (i + 0.5) / 52
    const a = at(ring[0], ring[1], u)
    const b = at(ring[3], ring[2], u)
    for (const row of [0, 1, 2]) {
      const seed = 1.81 * i + 2.54 * row
      const [x, z] = at(a, b, (row + 0.52 + 0.148 * Math.sin(seed)) / 3)
      rigid(k, k.ground(x, z), () => {
        clump(k, [x, 0.238, z], 0.383 + 0.102 * Math.cos(7 * seed), 1.34, colours[(i + row) % 4], {
          cards: 8,
          seed,
        })
      })
    }
  }
}

export default {
  ribbon(k, f, i) {
    if (!i) forecourt(k, f.points)
  },
  homes: {
    w501347120(k, site) {
      paintBlockPlan(k, wing)
      const { x, z, dx, dz } = wing.frame
      const width = Math.hypot(site.points[1][0] - x, site.points[1][1] - z)
      k.at(x, 0, z, Math.atan2(-dz, dx), () => cycles(k, width))
      k.at(origin[0], 0, origin[1], angle, () => lobby(k))
      // A fan from the west pier stays in the cutaway, including the
      // short return at the right of the doors. Use the same vertices for
      // the brick soffit and the clay paving under the bench.
      const ring = ryleGround(site).ceilings[0]
      const top = ([a, b]: Vec2): P3 => [a, soffit, b]
      for (let i = 2; i < ring.length; i++)
        k.tri(top(ring[0]), top(ring[i]), top(ring[i - 1]), red, [ring[0], ring[i], ring[i - 1]])
      terrain(k, () => {
        for (let i = 2; i < ring.length; i++)
          k.convexGround([ring[0], ring[i - 1], ring[i]], 0.012, 'brick:#958379')
      })
    },
  },
  *paint(k) {
    paths(k)
    for (const [x, z] of benches)
      rigid(k, k.ground(x, z) - 0.034, () => k.at(x, 0, z, direction, () => timberSeat(k)))
    yield
    for (const ring of beds) {
      plantedStrip(k, ring)
      yield
    }
    for (const id of ['w583164335', 'w583164336']) {
      const p = blockPlans.get(id)!
      if (p.far) continue
      const v = p.volumes[0]
      for (const face of v.walls) {
        if (face.kind !== 'outer') continue
        const [a, b] = toWorld(p.frame, face.p),
          [c, d] = toWorld(p.frame, face.q)
        rigid(k, p.datum, () =>
          k.at(a, 0, b, Math.atan2(b - d, c - a), () => {
            if (face.openings.some((o) => o.letter === 'A')) galleries(k, face, p.datum)
            else piers(k, face, v.floors, p.datum)
          })
        )
        yield
      }
    }
  },
} satisfies Place
