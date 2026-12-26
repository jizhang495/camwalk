import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { type Kit, terrain } from '../kit'
import {
  apron,
  arcade,
  both,
  brown,
  cap,
  casement,
  course,
  crown,
  deck,
  dormer,
  type Dormer,
  downpipe,
  dress,
  frame,
  glass,
  gutter,
  hipped,
  inset,
  iron,
  light,
  type Light,
  oak,
  panel,
  parapet,
  paving,
  pierced,
  russet,
  shaft,
  side,
  type Slope,
  stepAt,
  stoneDoor,
  tile,
  turned,
  wallLantern,
} from '../regional/annsCourt'
import {
  cloister,
  cloisterAt,
  cloisterBack,
  columnRadius,
  gableArch,
  lightWell,
  south,
} from '../regional/annsCourtPlan'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// South range of Ann's Court at Selwyn College, staircases Q and R, with a
// cloister towards the garden. Porphyrios Associates with CMC Architects, 2007
// to 2009. The court side follows the view of 20 July 2009, the garden side one
// of 9 April 2022 which shows its east third, the gable one of 30 April 2016.
// https://cambridge2000.com/cambridge2000/html/2009/P72035128e.html
// https://commons.wikimedia.org/wiki/File:Ann%27s_Court,_Selwyn_College.jpg
// https://www.geograph.org.uk/photo/5011040
const eaves = 10.3,
  top = 11.3,
  roof: Slope = { foot: 0.62, low: 10.3, top: 3.4, high: 15.25 }
/** Metres from the east end of the court front to the middle of each bay. */
const bays = [3.7, 8.6, 13.45, 18.3, 23.2, 28.1, 33, 37.85]
const doors = [1, 6]
/** Chimney slabs, by their map position along the range. */
const slabs = [-792, -784, -774, -764, -756.5]
const attic: Dormer = {
  w: 1.75,
  glazed: 1.05,
  lights: 2,
  low: 10.3,
  sill: 10.95,
  head: 12.15,
  eave: 12.6,
  apex: 13.35,
  timber: brown,
}

/** Two upper floors, the parapet and the attic, the same towards court and garden. */
function upper(k: Kit, w: number, xs: number[], round: (i: number) => boolean) {
  const first = xs.map((x): Light => light(x, 1.1, 4.55, 6.75, 0, 0.26)),
    second = xs.map((x): Light => light(x, 1.05, 7.9, 9.65, 0, 0.2, russet)),
    gaps = xs.map((x) => ({ x, w: 1.75 }))
  for (const o of first) {
    frame(k, o, 0.27, 0)
    casement(k, o, 2, [6.1], brown, brown, 1)
    k.box(o.x, 7.09, 0.05, 1.86, 0.08, 0.28, dress)
    k.box(o.x, 7.16, 0.09, 2, 0.07, 0.36, dress)
    k.box(o.x, 7.45, 0, 1.36, 0.52, 0.14, dress)
    k.box(o.x, 7.8, 0.03, 1.5, 0.18, 0.2, dress)
  }
  for (const o of second) casement(k, o, 2, [9.1], brown, brown, 2)
  course(k, -w / 2, w / 2, 9.9, 10.3, 0.3)
  course(k, -w / 2, w / 2, 4.2, 4.42, 0.12)
  parapet(k, -w / 2, w / 2, eaves, top, russet, gaps)
  xs.forEach((x, i) => {
    turned(k, x, 1.75, eaves + 0.08, top - 0.02)
    dormer(k, x, { ...attic, round: round(i) }, roof)
  })
  return [
    ...first,
    ...second,
    ...gaps.map((g): Light => light(g.x, g.w, eaves + 0.02, top - 0.1, 0, 0.34, russet)),
  ]
}

function court(k: Kit, w: number, base: number, level: number) {
  const xs = bays.map((b) => b - w / 2)
  const lights = upper(k, w, xs, (i) => i % 2 === 0)
  const ground = xs.map(
    (x, i): Light =>
      doors.includes(i) ? light(x, 1.3, base, 2.75, 0, 1.3, russet) : light(x, 1.1, 0.9, 2.6, 0, 0.24)
  )
  pierced(k, -w / 2, w / 2, base, top, russet, [...ground, ...lights])
  ground.forEach((o, i) => {
    if (doors.includes(i)) {
      stoneDoor(k, o, 0.34, 3.5, stepAt(k, south[1], south[2], o.x, level), russet)
      wallLantern(k, o.x + (i === 1 ? -1.5 : 1.5), 2.6)
    } else {
      frame(k, o, 0.22, 0.2)
      casement(k, o, 2, [], brown, brown, 3)
    }
  })
  // The plinth and its stone line stop at the doorcases.
  const stops = [-w / 2, ...doors.flatMap((i) => [xs[i] - 1, xs[i] + 1]), w / 2]
  for (let i = 0; i < stops.length; i += 2) course(k, stops[i], stops[i + 1], 0.55, 0.68, 0.1)
  for (const at of [0.25, 6.1, 15.9, 25.7, 35.4, w - 0.2]) downpipe(k, at - w / 2, 9.9, base, [4.3, 0.6])
  // Railing round the basement lights.
  const { from, to, out } = lightWell
  const l = from - w / 2,
    r = to - w / 2
  panel(k, l, r, base, 0.12, out, 'stone:#a8a195')
  k.box((l + r) / 2, 0.07, out - 0.08, r - l, 0.14, 0.18, dress)
  k.box((l + r) / 2, 0.05, out / 2 - 0.05, r - l, 0.03, out - 0.1, 'matte:#2f3132')
  for (const y of [0.9, 0.24]) {
    k.box((l + r) / 2, y, out - 0.08, r - l, 0.035, 0.035, iron)
    for (const x of [l, r]) k.box(x, y, out / 2, 0.035, 0.035, out - 0.1, iron)
  }
  const n = Math.round((r - l) / 0.13)
  for (let i = 0; i <= n; i++) k.box(l + ((r - l) * i) / n, 0.54, out - 0.08, 0.018, 0.72, 0.018, iron)
  for (const x of [l, r]) for (let i = 1; i < 7; i++) k.box(x, 0.54, i * 0.13, 0.018, 0.72, 0.018, iron)
}

function garden(k: Kit, w: number, base: number) {
  const xs = bays.map((b) => w / 2 - b).reverse()
  const lights = upper(k, w, xs, (i) => i % 2 === 1)
  pierced(k, -w / 2, w / 2, 3.6, top, russet, lights)
  for (const at of [0.2, w - 35.4, w - 25.7, w - 15.9, w - 6.1]) downpipe(k, at - w / 2, 9.9, 4.42)
  const { count, wide, spring, wall, deep } = cloister
  const arches = Array.from(
    { length: count },
    (_, i): Light => light(cloisterAt(i), wide, spring, spring, wide / 2, wall)
  )
  const l = cloisterAt(0) - wide / 2,
    r = cloisterAt(count - 1) + wide / 2
  arcade(k, -w / 2, w / 2, spring, 3.6, arches, 0.22, russet, { from: -w / 2 + wall, top: 3.4 })
  // Brick ends below the springing of the first and last arch.
  for (const [a, b] of [
    [-w / 2, l],
    [r, w / 2],
  ]) {
    panel(k, a, b, base, spring, 0, russet)
    k.at(0, 0, -wall, Math.PI, () => panel(k, -b, -a, base, spring, 0, russet))
    const jamb = a < 0 ? b : a
    k.at(jamb, 0, -wall / 2, a < 0 ? Math.PI / 2 : -Math.PI / 2, () =>
      panel(k, -wall / 2, wall / 2, base, spring, 0, russet)
    )
    k.box(jamb + (a < 0 ? -0.12 : 0.12), spring - 0.09, -wall / 2, 0.36, 0.18, wall + 0.1, dress)
  }
  for (let i = 0; i < count - 1; i++) {
    const x = cloisterAt(i) + cloister.pitch / 2,
      z = -wall / 2
    k.cyl(x, (base + spring - 0.2) / 2, z, columnRadius * 0.9, columnRadius, spring - 0.2 - base, dress, 14)
    k.box(x, 0.02, z, 0.52, 0.2, 0.5, dress)
    k.cyl(x, 0.16, z, columnRadius, 0.25, 0.09, dress, 14)
    k.cyl(x, spring - 0.32, z, 0.22, 0.2, 0.05, dress, 14)
    k.cyl(x, spring - 0.16, z, 0.255, columnRadius * 0.92, 0.12, dress, 14)
    k.box(x, spring - 0.05, z, 0.54, 0.11, wall + 0.08, dress)
  }
  // Back wall of the cloister: a window behind every second arch, oak doors at the east end.
  k.at(0, 0, -deep, 0, () => {
    const rooms = arches
      .filter((_, i) => i % 2 === 0)
      .map(
        (o, i): Light => (i === 8 ? light(o.x, 1.5, base, 2.45, 0, 0.2) : light(o.x, 1.05, 0.9, 2.3, 0, 0.2))
      )
    pierced(k, -w / 2, w / 2, base, 3.4, russet, rooms)
    rooms.forEach((o, i) => {
      frame(k, i === 8 ? { ...o, sill: 0.04 } : o, 0.18, i === 8 ? 0 : 0.14)
      if (i < 8) return casement(k, o, 2, [], brown, brown, 4)
      panel(k, o.x - 0.75, o.x + 0.75, base, 2.45, -0.2, iron)
      for (const s of both) {
        k.box(o.x + s * 0.37, 1.24, -0.16, 0.7, 2.36, 0.06, oak)
        panel(k, o.x + s * 0.3 - 0.07, o.x + s * 0.3 + 0.07, 0.95, 2.05, -0.125, glass)
      }
    })
  })
}

function gable(k: Kit, w: number, base: number) {
  const o = light(
    gableArch.along - w / 2,
    gableArch.wide,
    base,
    2.35,
    gableArch.wide / 2,
    cloister.wall,
    russet
  )
  arcade(k, -w / 2, w / 2, base, top, [o], 0.24, russet, { from: w / 2 - cloister.deep, to: w / 2, top: 3.4 })
  for (const s of both) k.box(o.x + s * (o.w / 2 + 0.1), 2.27, 0, 0.3, 0.17, 0.2, dress)
  course(k, -w / 2, w / 2, 9.9, 10.3, 0.3)
  course(k, -w / 2, w / 2, 4.2, 4.42, 0.12)
  parapet(k, -w / 2, w / 2, eaves, top, russet)
  downpipe(k, w / 2 - 0.2, 9.9, base, [4.3])
  // Small cameras at both corners.
  for (const x of [-w / 2 + 0.35, w / 2 - 0.3]) {
    k.box(x, 3.75, 0.12, 0.05, 0.05, 0.24, 'enamel:#d8d8d4')
    k.box(x, 3.7, 0.26, 0.11, 0.11, 0.3, 'enamel:#e6e6e2', 0.25)
  }
}

const model: BuildingDetail = {
  id: 'w119880705',
  name: 'Ann’s Court South Range',
  partOf: 'w119880704',
  view: [-778, 195, -774, 216.4, 6],
  mass(k, building) {
    if (building.points.length !== 4) return false
    const level = foundationLevel(building)
    const [se, ne, nw, sw] = south
    side(k, ne, nw, level, (w, base) => court(k, w, base, level))
    side(k, nw, sw, level, (w, base) => gable(k, w, base))
    side(k, sw, se, level, (w, base) => garden(k, w, base))
    // Above the cloister and behind the parapet.
    deck(k, [cloisterBack[0], sw, se, cloisterBack[1]], 3.4, 'plaster:#ddd7c8', true)
    deck(k, south, eaves, gutter)
    const ring: Vec2[] = [ne, nw, sw, se]
    const t = hipped(
      k,
      ring,
      [roof.foot, roof.foot, roof.foot, 0.1],
      [roof.top, 2.6, roof.top, 1.7],
      roof.low,
      roof.high,
      tile
    )
    crown(k, t, roof.high)
    // Five slabs of brick across the roof, with open flues along the top.
    const middle = inset(ring, [5.8, 0, 5.7, 0])
    const yaw = yawOf(sw, se)
    for (const x of slabs) {
      const f = (x - middle[0][0]) / (middle[1][0] - middle[0][0]),
        z = middle[0][1] + f * (middle[1][1] - middle[0][1])
      k.at(x, 0, z, yaw, () => {
        shaft(k, 1.7, 5.5, 12.6, 17.35, russet)
        k.box(0, 16.75, 0, 1.78, 0.2, 5.58, dress)
        cap(k, 1.7, 5.5, 17.7)
        k.box(0, 17.7, 0, 1.3, 0.06, 5.1, gutter)
        for (let i = 0; i < 5; i++) k.box(0, 17.74, (i - 2) * 0.95, 0.62, 0.05, 0.62, 'matte:#24201d')
      })
    }
    if (k.scope !== 'building')
      terrain(k, () => {
        k.convexGround([cloisterBack[0], sw, se, cloisterBack[1]], 0.025, paving)
        for (const i of doors) apron(k, ne, nw, bays[i])
      })
    return true
  },
}
export default model
