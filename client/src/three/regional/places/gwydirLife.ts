import { rng } from '../../../art/pixel'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { coat, face, panel, shaded, sheet, type Point } from '../homeFinish'
import type { Hole } from '../homeFronts'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { alongEdge, ridgeLine } from '../homeRoof'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import east from '../streets/w3128387'
import west from '../streets/w4678100'
import { openings } from '../suburbanHome'
import { bikes, bins, cars } from './plans/gwydirLife'

// Everyday things of Gwydir Street: the unbroken row of cars on the east side,
// wheeled bins and bicycles at the fronts, aerials on the chimneys and the white
// paint in the reveals of nearly every door and window. Seen on
// https://www.geograph.org.uk/photo/4829543 (16 February 2016),
// https://www.geograph.org.uk/photo/5252330 (13 January 2017),
// https://www.geograph.org.uk/photo/7258821 (17 August 2022) and
// https://www.geograph.org.uk/photo/7880562 (19 September 2024).
// Illustrative: the models and colours of the cars, and which homes have an
// aerial or put a bin out, but for those named in the plan.
const white = coat('render:#eceae2')

/**
 * Homes without white paint: 26 in reclaimed brick, 57 under its bare dark arch,
 * 47 with stone heads, the new homes behind the street and the one on Perowne Street.
 */
const bare = new Set([
  'w134412971',
  'w860363296',
  'w860363291',
  'w134412993',
  'w134412982',
  'w134412944',
  'w134412968',
  'w134412963',
  'w134412954',
  'w134560244',
])
const homes = [...east.homes, ...west.homes].flatMap((row) => row.homes.map(([id]) => id as string))

/** Paint on the front of a home, with X along it from the left and Y from its threshold. */
function onFront(k: Kit, plan: HomePlan, paint: (wide: number, holes: Hole[]) => void) {
  const { x, z, dx, dz } = plan.frame,
    base = foundationLevel(plan.site)
  rigid(k, base, () =>
    k.at(x, plan.datum - base, z, Math.atan2(-dz, dx), () => {
      for (const edge of plan.main.edges)
        if (edge.face === 'front')
          alongEdge(k, edge.p, edge.q, (wide) => paint(wide, openings(plan, plan.main, edge)))
    })
  )
}

/** Paint down both sides of each opening, turned a little onto the wall, and under its head. */
function reveals(k: Kit, plan: HomePlan, paint = white, lip = 0.042) {
  const proud = 0.013
  onFront(k, plan, (_, holes) => {
    for (const o of holes) {
      if (!/^(window|door|round)$/.test(o.kind) || o.style === 'garage' || (o.kind === 'window' && !o.lights))
        continue
      const [a, b] = [o.low, o.kind === 'round' ? o.top - o.w / 2 : o.top],
        back = -o.deep + 0.002
      for (const s of [-1, 1]) {
        const u = o.x + s * (o.w / 2 - 0.003),
          v = o.x + s * (o.w / 2 + lip)
        if (lip) sheet(k, Math.min(u, v), Math.max(u, v), a, b, proud, paint.tint)
        const side: Point[] = [
          [u, b, proud],
          [u, a, proud],
          [u, a, back],
          [u, b, back],
        ]
        face(k, s < 0 ? side : side.reverse(), shaded(paint, 0.86), [
          [0, b],
          [0, a],
          [o.deep, a],
          [o.deep, b],
        ])
      }
      if (o.kind === 'round') continue
      const [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
      face(
        k,
        [
          [r, b - 0.003, proud],
          [l, b - 0.003, proud],
          [l, b - 0.003, back],
          [r, b - 0.003, back],
        ],
        shaded(paint, 0.6),
        [
          [r, 0],
          [l, 0],
          [l, o.deep],
          [r, o.deep],
        ]
      )
    }
  })
}

/**
 * The reclaimed bricks of No. 26, orange, near black and pale among the brown
 * ones, and the white frames flush with them:
 * https://www.geograph.org.uk/photo/8292949 (9 April 2026).
 */
const reclaimed = 'w134412971'
const odd = ['#a4684c', '#935a42', '#ab7355', '#4d4540', '#433d3a', '#cdbb98'].map((c) => 'matte:' + c)
function mixedBricks(k: Kit, plan: HomePlan) {
  const r = rng(26)
  const [long, high] = [0.225, 0.075]
  onFront(k, plan, (wide, holes) => {
    for (let i = 0; i * high < plan.eaves - 0.2; i++)
      for (let j = 0; j * long < wide - long; j++) {
        if (r(1) > 0.28) continue
        const u = j * long + (i % 2) * (long / 2) + 0.02,
          y = i * high + 0.02
        const free = holes.every(
          (o) =>
            Math.abs(u + long / 2 - o.x) > (o.w + long) / 2 + 0.08 ||
            y + high < o.low - 0.12 ||
            y > o.top + 0.08
        )
        if (free && u + long < wide)
          sheet(k, u, u + long - 0.012, y, y + high - 0.012, 0.005, odd[Math.floor(r(odd.length))])
      }
    for (const o of holes) {
      if (!/^(window|door)$/.test(o.kind)) continue
      const [l, t] = [o.w / 2 + 0.03, o.top + 0.03]
      for (const s of [-1, 1])
        k.box(o.x + s * (l - 0.035), (o.low + t) / 2, -0.01, 0.07, t - o.low, 0.06, '#eceae3')
      k.box(o.x, t - 0.035, -0.01, 2 * l, 0.07, 0.06, '#eceae3')
      if (o.kind === 'window') k.box(o.x, o.low - 0.03, 0.02, 2 * l + 0.08, 0.06, 0.12, '#eceae3')
    }
  })
}

/**
 * The former shop at No. 29 has white blinds behind the glass, a plain white door
 * and whitewashed bricks below the window. The cellar light of No. 27 lies under a
 * white wedge at the pavement, and its reveals are maroon:
 * https://www.geograph.org.uk/photo/858071 (24 June 2008).
 */
const [shop, maroon] = ['w860363301', 'w860363300']
function whitewash(k: Kit, plan: HomePlan) {
  const { shop: front } = plan.options
  if (!front) return
  const { stall = 0.55, door } = front
  onFront(k, plan, (_, holes) => {
    const o = holes.find(({ kind }) => kind === 'shop')
    if (!o) return
    const back = -o.deep,
      [l, r] = [o.x - o.w / 2 + 0.16, o.x + o.w / 2 - 0.16],
      head = o.top - 0.44,
      foot = o.low + stall
    // The door takes a metre at one end, as paintShop has it.
    const [a, b] = door === 'left' ? [l + 1, r] : [l, r - 1],
      [c, d] = door === 'left' ? [l, l + 1] : [r - 1, r]
    panel(k, a + 0.03, b, o.low - 0.1, foot - 0.03, back + 0.1, coat('painted:#e9e8e2'))
    sheet(k, a + 0.03, b, foot, head, back + 0.012, '#d9dad3')
    k.box((a + b) / 2, foot + (head - foot) * 0.52, back + 0.035, b - a, 0.045, 0.03, '#eceae3')
    sheet(k, c + 0.05, d - 0.05, o.low, o.low + 2.06, back + 0.014, '#e9e8e2')
    for (const s of [-1, 1])
      sheet(
        k,
        (c + d) / 2 + (s < 0 ? -0.33 : 0.04),
        (c + d) / 2 + (s < 0 ? -0.04 : 0.33),
        o.low + 0.2,
        o.low + 1.86,
        back + 0.017,
        '#dddcd5'
      )
    // Brackets under the ends of the cornice and beside the door.
    for (const u of [l - 0.08, door === 'left' ? d : c, r + 0.08])
      k.box(u, o.top - 0.12, 0.13, 0.1, 0.22, 0.12, '#829a8c')
  })
}
function wedge(k: Kit, plan: HomePlan) {
  onFront(k, plan, (_, holes) => {
    const [o] = holes.filter(({ kind, low }) => kind === 'window' && low < 2).sort((p, q) => q.w - p.w)
    if (!o) return
    const [t, f] = [o.w / 2 + 0.04, o.w / 2 - 0.12]
    const at = (u: number, y: number): Point => [o.x + u, y, 0.014]
    k.tri(at(-f, 0.03), at(f, 0.03), at(t, 0.4), white.tint)
    k.tri(at(-f, 0.03), at(t, 0.4), at(-t, 0.4), white.tint)
  })
}

/** Homes with an aerial, by the end of the front where its chimney stands. */
const aerials: [id: string, end: 0 | 1][] = [
  ['w860363220', 1],
  ['w860363218', 1],
  ['w860363216', 1],
  ['w860363214', 1],
  ['w860363234', 0],
  ['w860363236', 1],
  ['w860363230', 1],
  ['w860363232', 1],
  ['w860363187', 1],
  ['w860363191', 1],
  ['w860363195', 0],
  ['w860363199', 1],
  ['w860363203', 1],
  ['w860363205', 1],
  ['w860363207', 1],
  ['w860363209', 1],
  ['w52114044', 1],
  ['w860363305', 0],
  ['w860363307', 0],
  ['w860363295', 1],
  ['w860363297', 1],
  ['w860363257', 0],
  ['w860363263', 1],
  ['w860363264', 0],
  ['w860363284', 1],
  ['w860363282', 1],
  ['w860363278', 1],
  ['w860363276', 1],
]
/** Mast strapped to the side of the stack with a small array of rods. */
function aerial(k: Kit, plan: HomePlan, end: 0 | 1, i: number) {
  const steel = 'metal:#a9acab'
  const { pots = 4, stackRows = 1, stackIn = 0.32 } = plan.options
  // Same length as terraceStack gives it.
  const long = plan.options.stackLong ?? Math.max(0.6, 0.3 + Math.ceil(pots / stackRows) * 0.27),
    inset = plan.joined[end] ? 0 : stackIn
  const [x, z] = toWorld(plan.frame, [end ? plan.wide - inset : inset, ridgeLine(plan) + long / 2 + 0.05])
  const top = plan.ridge + (plan.options.stackHigh ?? 1.15),
    high = 1.25 + (i % 3) * 0.45
  rigid(k, plan.datum, () =>
    // Most of them point the same way, at the transmitter.
    k.at(x, 0, z, 0.35 + (i % 4 ? 0 : 1.3), () => {
      k.rod(0, top - 0.7, 0, 0, top + high, 0, 0.017, steel, 6)
      const y = top + high - 0.08
      k.box(0, y, 0.12, 0.022, 0.022, 1.15, steel)
      for (let n = 0; n < 8; n++) k.box(0, y, -0.4 + n * 0.145, 0.34 - n * 0.014, 0.012, 0.012, steel)
      for (const s of [-1, 1]) k.box(0, y + s * 0.11, -0.46, 0.42, 0.012, 0.012, steel)
      k.box(0, y, -0.46, 0.012, 0.26, 0.012, steel)
    })
  )
}

const shells = ['#2c2e30', '#24375a', '#2f5a3b']
function bin(k: Kit, [x, z, turn, kind]: (typeof bins)[number]) {
  const body = shells[kind]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      k.box(0, 0.3, 0, 0.47, 0.44, 0.5, body)
      k.box(0, 0.74, 0.01, 0.54, 0.46, 0.6, body)
      k.box(0, 0.965, 0.02, 0.58, 0.03, 0.66, body)
      k.box(0, 1.01, 0, 0.56, 0.07, 0.68, body, 0.06)
      // Handle and wheels at the wall, a paper label on the front.
      k.rod(-0.24, 1.0, -0.36, 0.24, 1.0, -0.36, 0.016, body, 6)
      for (const s of [-1, 1]) k.cyl(s * 0.24, 0.1, -0.24, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
      k.box(0.06, 0.74, 0.312, 0.13, 0.1, 0.004, '#c9c8c0')
    })
  )
}

const place: Place = {
  *paint(k) {
    for (const { at: centre, towards, paint, scale } of cars)
      parkedCar(k, {
        centre,
        yaw: Math.atan2(towards[0], towards[1]),
        scale,
        height: paint % 2 ? 1.05 : 0.982,
        paint,
      })
    yield
    for (const item of bins) bin(k, item)
    for (const [x, z, turn, seed] of bikes)
      terrain(k, () => k.at(x, 0, z, turn, () => rigid(k, k.ground(0, 0), () => lightBicycle(k, seed))))
    yield
    for (const [i, id] of homes.entries()) {
      const [first] = homePlans.get(id)!
      if (id === reclaimed) mixedBricks(k, first)
      if (id === shop) whitewash(k, first)
      if (id === maroon) {
        reveals(k, first, coat('render:#74303a'), 0)
        wedge(k, first)
        continue
      }
      if (bare.has(id)) continue
      for (const plan of homePlans.get(id) ?? []) {
        // The painted fronts have it from their own coat.
        const { wall = '', lintel = '' } = plan.options
        if (lintel.startsWith('render') && !/^(render|painted)/.test(wall)) reveals(k, plan)
      }
      if (i % 24 === 23) yield
    }
    for (const [i, [id, end]] of aerials.entries()) aerial(k, homePlans.get(id)![0], end, i)
  },
}
export default place
