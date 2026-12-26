import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { blocks, depth, front, line, nook, patios, piers, place, redWall, runs, wing } from './bagnallPlan'
import type { Block } from './bagnallPlan'
import { brickWall, onGround, pier } from './brickWalls'
import { broadTree } from './castleEndTrees'
import { downpipe, onLine, side, type Item } from './catharineParts'
import { floor, leaf, patch } from './coleridgeVillasParts'
import { lights, onEdge, room, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, shaded, sheet, type Point } from './homeFinish'
import { along, hedge } from './placeParts'
import { at, P } from './rossParts'

// Ruth Bagnall Court, Coleridge Road: four joined blocks of flats in buff brick under low metal
// roofs. Both higher blocks have their window bays flush with the brick, both lower ones let them
// stand out over the ground floor.
//   https://www.geograph.org.uk/photo/7127214 (John Sutton, 24 March 2022, CC BY-SA 2.0)
//   https://www.geograph.org.uk/photo/3147843 (John Sutton, 25 September 2012, CC BY-SA 2.0)
//   https://www.geograph.org.uk/photo/7051906 (John Sutton, 23 December 2021, CC BY-SA 2.0)
//   https://www.geograph.org.uk/photo/7151781 (N Chadwick, 25 June 2021, CC BY-SA 2.0)
//   https://www.geograph.org.uk/photo/6318883 (John Sutton, 12 November 2019, CC BY-SA 2.0)
// Seen there: the whole road front, the corner balconies and the first windows of the north
// front, the south gable, the piers, railings and hedge. Eaves and ridges are those of the
// Environment Agency survey of 11 December 2019. That survey has the north end of the roof up to
// two metres higher than the picture of 2022 allows, so the roof follows the picture there.
// Estimates: the back, the wing behind the north block, the ground floor behind the hedge and
// the rest of the north front.
const brick = coat('gault:#c4ab7c'),
  pale = coat('gault:#d9cbab'),
  white = coat('render:#e6e7e2'),
  metal = '#767e84',
  steel = '#8e969b',
  dark = '#3a3e41',
  timber = ['#85715e', '#907c67', '#776554', '#9a8670', '#7f6c5a'],
  weathered = ['#8f877e', '#9a928a', '#857d74', '#a39b92', '#8a8279'],
  sheeting = '#a2a8a8',
  capping = '#c3c7c6'
const storey = 2.83
/** Height of a floor over the ground floor. */
const level = (n: number) => n * storey
const headOf = (storeys: number) => level(storeys - 1) + 2.28

/** Brick with a pale course at each floor, and white panels over the head. */
function bands(storeys: number, head = 99): Bands {
  const list: Bands = []
  for (let n = 1; n < storeys; n++) list.push([level(n) - 0.11, brick], [level(n) + 0.11, pale])
  list.push([head, brick])
  if (head < 99) list.push([99, white])
  return list
}

/** Weathered boards with gaps between them, laid level. */
function slats(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  z: number,
  seed = 0,
  wood = timber,
  pitch = 0.098
) {
  sheet(k, l, r, low, top, z, '#3a322b')
  const n = Math.max(1, Math.round((top - low) / pitch)),
    step = (top - low) / n
  for (let i = 0; i < n; i++)
    k.box(
      (l + r) / 2,
      low + (i + 0.5) * step,
      z + 0.018,
      r - l,
      step * 0.78,
      0.03,
      wood[(i * 7 + Math.floor(seed) * 3 + ((i * i) % 3)) % wood.length]
    )
}
/** Three lights in metal frames. */
function glazing(k: Kit, l: number, r: number, low: number, top: number, z: number, seed: number, parts = 3) {
  sheet(k, l, r, low, top, z, room(seed))
  const f = 0.055,
    wide = (r - l) / parts
  for (let i = 0; i < parts; i++) {
    const x = l + (i + 0.5) * wide
    for (const t of [-1, 1])
      k.box(x + t * (wide / 2 - f / 2), (low + top) / 2, z + 0.03, f, top - low, 0.05, metal)
    for (const y of [low + f / 2, top - f / 2]) k.box(x, y, z + 0.028, wide - 2 * f, f, 0.046, metal)
    // Blinds and curtains hang in some of the rooms.
    if ((i * 5 + Math.round(seed * 3)) % 7 < 3)
      sheet(
        k,
        x - wide / 2 + f,
        x + wide / 2 - f,
        low + 0.12 + (Math.floor(seed * 7 + i) % 3) * 0.24,
        top - f,
        z + 0.008,
        '#b9b8b0'
      )
  }
}
/** Column of windows, panels and boards over all upper floors, in the frame of its wall. */
function column(k: Kit, l: number, r: number, storeys: number, top: number, z: number, seed: number) {
  const post = 0.07,
    [a, b] = [l + post, r - post],
    foot = level(1) - 0.3
  for (const x of [l + post / 2, r - post / 2])
    k.box(x, (foot + top) / 2, z + 0.055, post, top - foot, 0.11, metal)
  sheet(k, l, r, foot, top, z - 0.012, '#2b2a28')
  for (let n = 1; n < storeys; n++) {
    const y = level(n),
      last = n === storeys - 1,
      head = last ? top - 0.05 : y + 2.3
    slats(k, a, b, y - (n > 1 ? 0.44 : 0.3), y + 0.62, z, seed + n)
    // The panel under the glass: white at the top, clear between, dark on the first floor.
    const infill = last ? '#dcdfdb' : n === 1 && storeys > 3 ? 'glass:#2a3036' : '#b4b9b5'
    sheet(k, a, b, y + 0.62, y + 1.06, z + 0.02, infill)
    for (const h of [0.62, 1.06]) k.box((a + b) / 2, y + h, z + 0.045, b - a, 0.06, 0.07, metal)
    glazing(k, a, b, y + 1.09, head, z + 0.012, seed + n * 1.7)
    k.box((a + b) / 2, head + 0.035, z + 0.05, b - a, last ? 0.09 : 0.14, 0.085, metal)
  }
  k.box((l + r) / 2, foot - 0.05, z + 0.05, r - l, 0.12, 0.12, steel)
}

const slit = (mid: number, y: number, w = 0.66): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: y + 1.38,
  top: y + 2.18,
  deep: 0.09,
  paint: (k, o) => {
    lights(k, o, { frame: metal, parts: 1, glass: room(o.x + y) })
    k.box(o.x, o.low - 0.012, 0, w + 0.04, 0.05, 0.1, dim(metal, 0.7))
  },
})
/** Window of a room at the foot of a bay. */
const low = (from: number, to: number, parts = 3): Item => ({
  from,
  to,
  low: 0.55,
  top: 2.3,
  deep: 0.12,
  paint: (k, o) => {
    lights(k, o, { frame: metal, parts, transom: 0.98, glass: room(o.x * 2) })
    k.box(o.x, o.low - 0.02, -0.01, to - from + 0.06, 0.05, 0.16, steel)
  },
})
/** Column of windows set flush into the brick. */
const flush = (from: number, to: number, storeys: number, top: number): Item => ({
  from,
  to,
  low: level(1) - 0.41,
  top,
  deep: 0.17,
  paint: (k) => column(k, from, to, storeys, top, -0.15, from),
})
/** Shared entrance: timber door beside a glazed screen, deep under its canopy. */
const entrance = (mid: number): Item => ({
  from: mid - 1,
  to: mid + 1,
  top: 2.34,
  deep: 0.5,
  paint: (k, o: Opening) => {
    const z = -o.deep,
      oak = '#8f6440',
      h = o.top - o.low
    sheet(k, mid - 1, mid + 1, o.low, o.top, z, '#33383b')
    k.box(mid - 0.42, o.low + h / 2, z + 0.05, 1.02, h - 0.1, 0.06, oak)
    for (let i = 1; i < 8; i++)
      sheet(
        k,
        mid - 0.93 + i * 0.1275 - 0.005,
        mid - 0.93 + i * 0.1275 + 0.005,
        o.low + 0.08,
        o.top - 0.08,
        z + 0.082,
        dim(oak, 0.6)
      )
    sheet(k, mid - 0.24, mid - 0.09, o.low + 0.95, o.top - 0.3, z + 0.086, 'glass:#39444c')
    k.box(mid - 0.02, o.low + 1.15, z + 0.12, 0.03, 0.6, 0.04, '#c3c5c3')
    for (const x of [mid - 0.97, mid + 0.12, mid + 0.97])
      k.box(x, o.low + h / 2, z + 0.05, 0.06, h, 0.09, metal)
    sheet(k, mid + 0.15, mid + 0.94, o.low + 0.06, o.top - 0.05, z + 0.03, room(mid))
    k.box(mid + 0.545, o.low + 1, z + 0.05, 0.79, 0.05, 0.06, metal)
    k.box(mid, o.top - 0.03, z + 0.05, 2, 0.06, 0.09, metal)
    // Door bells beside the screen.
    k.box(mid + 0.985, o.low + 1.35, z + 0.25, 0.02, 0.34, 0.2, '#b8bbb9')
  },
})
function canopy(k: Kit, l: number, r: number, base = 0) {
  const m = (l + r) / 2,
    y = base + 2.52
  k.box(m, y + 0.12, 0.6, r - l, 0.24, 1.2, dark)
  k.box(m, y + 0.26, 0.61, r - l + 0.06, 0.04, 1.28, '#5b6165')
  sheet(k, l + 0.05, r - 0.05, y + 0.02, y + 0.03, 1.203, '#6d7377')
  k.cyl(m, y - 0.01, 0.6, 0.13, 0.13, 0.04, '#f1ead2', 12)
}

type Ridge = {
  /** Line of the roof over the walls, from one eave to the other. */
  profile: Vec2[]
  /** Both ends along the ridge, with their overhangs. */
  ends: Vec2
  /** Ends which are seen. */
  verges: [boolean, boolean]
  /** Head of the walls and their two lines. */
  head: number
  walls: Vec2
}
/** Ridge with two shallow slopes that bend a little on the way down. */
const shape = (from: number, to: number, eaves: number, ridge: number): Vec2[] => {
  const m = (from + to) / 2,
    bend = eaves + (ridge - eaves) * 0.56
  return [
    [from, eaves],
    [(from + m) / 2, bend],
    [m - 0.45, ridge - 0.025],
    [m + 0.45, ridge - 0.025],
    [(to + m) / 2, bend],
    [to, eaves],
  ]
}
/** Metal roof with standing ribs. `turned` runs its ridge into the plot. */
function metalRoof(k: Kit, { profile, ends: [e0, e1], verges, head, walls }: Ridge, turned = false) {
  const p = (e: number, [t, y]: Vec2, down = 0): Point => (turned ? at([t, e], y - down) : at([e, t], y - down))
  const quad = (a: Point, b: Point, c: Point, d: Point, tint: string) => {
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
  }
  const last = profile.length - 1,
    thick = 0.2
  for (let i = 0; i < last; i++) {
    const [a, b] = [profile[i], profile[i + 1]]
    quad(p(e0, a), p(e1, a), p(e1, b), p(e0, b), sheeting)
    const n = Math.round((e1 - e0) / 0.5)
    for (let j = 1; j < n; j++) {
      const e = e0 + ((e1 - e0) * j) / n,
        [q, r] = [p(e, a), p(e, b)]
      k.rod(q[0], q[1] + 0.012, q[2], r[0], r[1] + 0.012, r[2], 0.024, '#8f9596', 4)
    }
    // Underside, seen where the roof hangs over a gable.
    for (const [seen, near, far] of [
      [verges[0], e0, e0 + 2.4],
      [verges[1], e1, e1 - 1.1],
    ] as const)
      if (seen) quad(p(near, a, thick), p(near, b, thick), p(far, b, thick), p(far, a, thick), '#7f7d76')
  }
  // Eaves: ends of the ribs, gutter, board and a sloping soffit back to the wall.
  for (const [i, wall] of [
    [0, walls[0]],
    [last, walls[1]],
  ]) {
    const [t, y] = profile[i],
      out = Math.sign(t - wall)
    const [a, b] = [p(e0, [t + out * 0.05, y - 0.075]), p(e1, [t + out * 0.05, y - 0.075])]
    k.rod(...a, ...b, 0.075, dark, 8)
    quad(p(e0, [t, y - 0.01]), p(e1, [t, y - 0.01]), p(e1, [t, y - 0.24]), p(e0, [t, y - 0.24]), '#b9b19f')
    quad(p(e0, [t, y - 0.24]), p(e1, [t, y - 0.24]), p(e1, [wall, head]), p(e0, [wall, head]), '#8d8b84')
  }
  // Verges: pale metal cap over a grey board.
  verges.forEach((seen, n) => {
    if (!seen) return
    const e = n ? e1 : e0,
      sense = n ? 1 : -1
    for (let i = 0; i < last; i++) {
      const [a, b] = [profile[i], profile[i + 1]],
        turn = Math.atan2(b[1] - a[1], b[0] - a[0]),
        run = Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.02,
        m: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const board = (off: number, deep: number, high: number, up: number, tint: string) => {
        const [x, y, z] = p(e + sense * off, [m[0] - Math.sin(turn) * up, m[1] + Math.cos(turn) * up])
        if (turned) k.box(x, y, z, run, high, deep, tint, 0, 0, turn)
        else k.box(x, y, z, deep, high, run, tint, turn)
      }
      board(0.02, 0.09, 0.3, 0.02, capping)
      board(-0.09, 0.08, 0.2, -0.2, '#6d6c68')
    }
  })
}

const eavesOf = (storeys: number) => headOf(storeys) + 0.16
/** White boards over the brick of a gable, up to the roof. */
function gable(profile: Vec2[], walls: Vec2, back: number, flip: boolean): Vec2[] {
  const heights = (t: number) => {
    const i = Math.max(
        1,
        profile.findIndex(([x]) => x >= t - 1e-6)
      ),
      [a, b] = [profile[i - 1], profile[i]]
    return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]) - back
  }
  const ts = [
    walls[0],
    ...profile.map(([x]) => x).filter((x) => x > walls[0] + 0.1 && x < walls[1] - 0.1),
    walls[1],
  ]
  const points = ts.map((t): Vec2 => [t - walls[0], heights(t)])
  if (!flip) return points
  const w = walls[1] - walls[0]
  return points.map(([x, y]): Vec2 => [w - x, y]).reverse()
}
const roofOf = ({ v, storeys }: Block, ridge: number) => shape(v[0] - 0.8, v[1] + 0.8, eavesOf(storeys), ridge)
const ridges = { north: 12.15, high: 12.4, low: 9.75, south: 9.75 }
/** Both lower blocks share their ground floor level and so lie under one roof. */
const lineOf = (name: keyof typeof blocks) => roofOf(blocks[name], ridges[name])

/** Paint in the frame of the whole court, with heights over the ground floor of one block. */
function onCourt(k: Kit, site: Feature, { lift }: Block, paint: (s: Site) => void) {
  onLine(k, site, ...line, (s) =>
    k.at(0, lift, 0, 0, () =>
      paint({ ...s, grade: (x, z) => s.grade(x, z) - lift, foot: (p, q) => s.foot(p, q) - lift })
    )
  )
}
/** Road front of one block. */
function roadFront(k: Kit, s: Site, b: Block, from = b.u[0]) {
  const { u, v, storeys, bays, out, slits } = b,
    head = headOf(storeys),
    mid = (bays[0][1] + bays[1][0]) / 2
  const items: Item[] = [entrance(mid - from)]
  for (let n = 0; n < storeys; n++) for (const x of slits) items.push(slit(x - from, level(n)))
  bays.forEach(([l, r], i) => {
    if (b === blocks.north && !i) return
    items.push(low(l - from + 0.12, r - from - 0.12))
  })
  if (!out) for (const [l, r] of bays) items.push(flush(l - from, r - from, storeys, head - 0.02))
  side(k, s, P([from, v[0]]), P([u[1], v[0]]), { tops: head, bands: bands(storeys), items }, () => {
    canopy(k, bays[0][1] - from + (out ? 0.05 : -0.1), bays[1][0] - from - (out ? 0.05 : -0.1), 0)
    k.box(mid - from + 0.35, level(1) + 0.75, 0.05, 0.1, 0.24, 0.1, dark)
    if (b === blocks.north) {
      // A dark pierced screen closes the room under the first bay.
      const [l, r] = [bays[0][0] - from + 0.1, bays[0][1] - from - 0.15]
      sheet(k, l, r, 0.1, 2.32, 0.012, '#24282a')
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 8; j++)
          k.box(
            l + ((i + 0.5 + (j % 2) * 0.3) * (r - l - 0.1)) / 9,
            0.32 + j * 0.25,
            0.016,
            0.12,
            0.1,
            0.012,
            '#a9aba2',
            0,
            0,
            0.5
          )
      for (const x of [l, r]) k.box(x, 1.2, 0.03, 0.06, 2.3, 0.06, metal)
      k.box((l + r) / 2, 2.32, 0.03, r - l, 0.06, 0.06, metal)
    }
    if (!out) return
    for (const [l, r] of bays) boxBay(k, l - from, r - from, storeys, head, out)
  })
}
/** Window bay that stands out from the first floor upwards. */
function boxBay(k: Kit, l: number, r: number, storeys: number, head: number, out: number) {
  const foot = level(1) - 0.3
  k.at(0, 0, out, 0, () => column(k, l, r, storeys, head, 0, l))
  for (const [x, turn] of [
    [l, -1],
    [r, 1],
  ] as const)
    k.at(x, 0, turn < 0 ? 0 : out, (turn * Math.PI) / 2, () => {
      slats(k, 0, out, foot, head, 0, 2)
      k.box(out / 2, foot - 0.05, 0.02, out, 0.12, 0.06, steel)
      for (let n = 2; n < storeys; n++) k.box(out / 2, level(n) - 0.34, 0.03, out, 0.09, 0.05, metal)
    })
  // Ceiling over the rooms on the ground floor.
  const y = foot - 0.09
  k.tri([l, y, 0], [r, y, out], [r, y, 0], '#c7c6bf')
  k.tri([l, y, 0], [l, y, out], [r, y, out], '#c7c6bf')
  k.cyl((l + r) / 2 + 0.3, y - 0.01, out / 2, 0.1, 0.1, 0.03, '#f1ead2', 10)
}
/** Back of one block: the same bays beside a glazed stair. */
function rearFront(k: Kit, s: Site, b: Block, to = b.u[1]) {
  const { u, v, storeys, bays, slits } = b,
    head = headOf(storeys)
  const x = (q: number) => u[1] - q,
    mid = x((bays[0][1] + bays[1][0]) / 2)
  const items: Item[] = []
  for (const q of slits) for (let n = 0; n < storeys; n++) items.push(slit(x(q), level(n)))
  for (const [l, r] of bays) items.push(low(x(r) + 0.12, x(l) - 0.12), flush(x(r), x(l), storeys, head - 0.02))
  items.push({
    from: mid - 0.6,
    to: mid + 0.6,
    low: 2.75,
    top: head - 0.25,
    deep: 0.12,
    paint: (kit, o) => {
      lights(kit, o, { frame: metal, parts: 2, bars: storeys * 2 - 1, glass: 'glass:#46535b' })
      kit.box(mid, o.low - 0.02, -0.01, 1.26, 0.05, 0.16, steel)
    },
  })
  items.push(leaf(mid, 1.05, 2.2, '#4a5257', { frame: metal, lights: 1, light: 0.3 }))
  side(
    k,
    s,
    P([u[1], v[1]]),
    P([u[0], v[1]]),
    { tops: head, bands: bands(storeys), items: items.filter((i) => i.from > 0.05 && i.to < to - u[0] - 0.05) },
    () => {
      k.box(mid, 2.5, 0.4, 1.7, 0.14, 0.8, dark)
    }
  )
}

/** Tall boarded screen on a gable, in two parts with metal edges. */
function screen(k: Kit, l: number, r: number, storeys: number, top: number) {
  for (let n = 1; n < storeys; n++) {
    const low = level(n) - 0.24,
      high = n === storeys - 1 ? top - 0.2 : level(n + 1) - 0.4
    slats(k, l, r, low, high, 0.02, n)
    for (const x of [l, l + (r - l) / 3, l + (2 * (r - l)) / 3, r])
      k.box(x, (low + high) / 2, 0.06, x === l || x === r ? 0.05 : 0.035, high - low, 0.045, '#4c4640')
    k.box((l + r) / 2, low - 0.08, 0.05, r - l + 0.02, 0.15, 0.1, steel)
  }
  k.box((l + r) / 2, top - 0.1, 0.05, r - l + 0.02, 0.19, 0.1, steel)
}

function ground(k: Kit, site: Feature, b: Block) {
  if (k.scope === 'building') return
  const own = ([a]: Vec2) => a > b.u[0] - 1.6 && a < b.u[1]
  const flags = 'pavers:#aaa295'
  const mid = (b.bays[0][1] + b.bays[1][0]) / 2
  onLine(k, site, ...line, () => {
    floor(
      k,
      [
        [b.u[0], 3.32],
        [b.u[1], 3.32],
        [b.u[1], -b.v[0] - 0.02],
        [b.u[0], -b.v[0] - 0.02],
      ],
      0.006,
      'soil:#6f6350'
    )
    floor(
      k,
      [
        [mid - 1.18, 3.34],
        [mid + 1.18, 3.34],
        [mid + 1.18, -b.v[0] + 0.5],
        [mid - 1.18, -b.v[0] + 0.5],
      ],
      0.014,
      flags
    )
  })
  for (const [l, r] of runs.filter(([l, r]) => (l + r) / 2 > b.u[0] - 1.6 && (l + r) / 2 <= b.u[1])) {
    const [p, q] = [place([l + 0.02, front.rail]), place([r - 0.02, front.rail])]
    along(k, [p, q], 2.05, (w, i, last) => {
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.58, 0, 0.055, 1.24, 0.055, '#a3a9aa')
      for (const y of [0.14, 1.06]) k.box(0, y, 0, w, 0.035, 0.03, '#858c8f')
      const n = Math.round(w / 0.13)
      for (let j = 1; j < n; j++) k.box(-w / 2 + (j * w) / n, 0.6, 0, 0.014, 0.9, 0.014, '#7b8285')
    })
    hedge(
      k,
      [place([l + 0.12, front.hedge]), place([r - 0.12, front.hedge])],
      front.high - 0.06,
      front.deep,
      '#6d964f'
    )
  }
  for (const u of piers.filter((u) => own([u, 0])))
    onGround(k, place([u, front.rail]), yawOf(...line), () => {
      pier(k, front.pier, front.pier, -0.2, 1.2, brick)
      k.box(0, 1.25, 0, front.pier + 0.1, 0.11, front.pier + 0.1, '#b7b0a0')
    })
  for (const run of patios.filter((run) => own(run[1]) && run[1][0] >= b.u[0]))
    brickWall(k, run.map(place), { high: front.wallHigh, brick, coping: '#b7b0a0' })
}
const trees: Partial<Record<string, { u: number; h: number; r: number; tints: string[] }>> = {
  w132702991: { u: 17, h: 6.2, r: 1.55, tints: ['#a3bb70', '#93ad63', '#b2c47a', '#86a157'] },
  w132703004: { u: 31.1, h: 5.8, r: 1.4, tints: ['#a3bb70', '#93ad63', '#b2c47a', '#86a157'] },
  w132703012: { u: 44, h: 5.6, r: 1.5, tints: ['#98b46a', '#88a35c', '#a6bc74', '#7d9954'] },
}
function plant(k: Kit, b: Block) {
  const t = trees[b.id]
  if (!t || k.scope === 'building') return
  broadTree(k, {
    at: place([t.u, -1.75]),
    girth: 0.09,
    h: t.h,
    clear: 1.9,
    r: t.r,
    tight: 0.9,
    tints: t.tints,
    bark: '#7c7568',
    limbs: 11,
    sprays: 52,
    size: 0.36,
    stems: 1,
  })
}

export function northBlock(k: Kit, site: Feature) {
  const b = blocks.north
  if (site.points.length !== 6) return false
  onCourt(k, site, b, (s) => {
    const { u, storeys } = b,
      head = headOf(storeys),
      profile = lineOf('north'),
      layers = bands(storeys),
      gabled = bands(storeys, head)
    roadFront(k, s, b, nook.u)
    for (const x of [nook.u + 0.45, u[1] - 0.16])
      onEdge(k, P([0, 0]), P([20, 0]), () => downpipe(k, x, -0.1, head - 0.15, 0.08, dark))
    // Corner balconies between the two brick walls of the recess.
    const under = gable(profile, [0, depth], 0.2, true),
      topAt = (v: number) => {
        const i = under.findIndex(([x]) => x >= depth - v - 1e-6),
          [p, q] = [under[Math.max(0, i - 1)], under[i]]
        return p[0] === q[0] ? q[1] : p[1] + ((q[1] - p[1]) * (depth - v - p[0])) / (q[0] - p[0])
      }
    const inner = topAt(nook.v)
    side(k, s, P([u[0], nook.v]), P([nook.u, nook.v]), { tops: inner, bands: gabled })
    const doors: Item[] = [1, 2, 3].map((n) => ({
      from: 0.12,
      to: 1.42,
      low: level(n) + 0.04,
      top: level(n) + 2.15,
      deep: 0.1,
      paint: (kit, o) => lights(kit, o, { frame: '#3d4347', parts: 2, glass: room(n * 1.3) }),
    }))
    side(k, s, P([nook.u, nook.v]), P([nook.u, 0]), {
      tops: [
        [0, inner],
        [nook.v - 0.001, topAt(0.001)],
        [nook.v, topAt(0.001)],
      ],
      bands: gabled,
      items: doors,
    })
    balconies(k, topAt(0) - 0.02)
    // North front from the wing to the balconies.
    const w = depth - nook.v
    const north: Item[] = []
    for (let n = 0; n < storeys; n++) {
      const x = (v: number) => depth - v
      north.push(slit(x(4.75), level(n)), slit(x(10.6), level(n)))
    }
    north.push(low(depth - 8.7, depth - 6.95, 2), flush(depth - 8.8, depth - 6.85, storeys, head - 0.02))
    side(k, s, P([u[0], depth]), P([u[0], nook.v]), {
      tops: under.filter(([x]) => x < w - 0.05).concat([[w, inner]]),
      bands: gabled,
      items: north,
    })
    // South end, which stands before the next block, and the wall over the wing.
    side(k, s, P([u[1], 0]), P([u[1], blocks.high.v[0] + 0.02]), { tops: head, bands: layers })
    side(k, s, P([u[1], depth]), P([u[0], depth]), {
      tops: head,
      bands: layers,
      items: [0, 1, 2, 3].map((n) => slit(1.55, level(n))),
    })
    metalRoof(k, { profile, ends: [u[0] - 0.55, u[1] + 0.3], verges: [true, true], head, walls: [0, depth] })
    backWing(k, s)
  })
  ground(k, site, b)
  if (k.scope !== 'building')
    brickWall(
      k,
      redWall.u.map((u) => place([u, redWall.v])),
      { high: redWall.high, brick: coat('brick:#8a4f3f'), coping: 'stone:#8f877a' }
    )
  return true
}
function balconies(k: Kit, top: number) {
  const [l, r, v] = [blocks.north.u[0], nook.u, nook.v],
    m = (l + r) / 2
  const post = '#939ba0'
  k.box(l + 0.08, top / 2, -0.08, 0.14, top, 0.14, post)
  for (const n of [1, 2, 3]) {
    const y = level(n)
    k.box(m, y - 0.1, -v / 2, r - l - 0.02, 0.16, v - 0.02, '#8a9196')
    k.box(m, y - 0.1, -0.02, r - l, 0.2, 0.06, post)
    k.box(l + 0.02, y - 0.1, -v / 2, 0.06, 0.2, v, post)
    onEdge(k, P([l + 0.03, v]), P([l + 0.03, 0.12]), (w) => {
      slats(k, 0.04, w, y + 0.06, y + 0.98, 0, n, weathered)
      for (const x of [0.02, w / 3, (2 * w) / 3]) k.box(x, y + 0.6, -0.03, 0.045, 1.2, 0.045, post)
      k.box(w / 2, y + 1.18, -0.01, w, 0.05, 0.06, '#a4a29a')
      sheet(k, w, 0.04, y + 0.06, y + 0.98, -0.012, '#77706a')
    })
    onEdge(k, P([l + 0.15, 0.03]), P([r, 0.03]), (w) => {
      slats(k, 0, w - 0.04, y + 0.06, y + 0.98, 0, n + 1, weathered)
      for (const x of [w - 0.03]) k.box(x, y + 0.6, -0.03, 0.045, 1.2, 0.045, post)
      k.box(w / 2, y + 1.18, -0.01, w, 0.05, 0.06, '#a4a29a')
    })
  }
  // Ceiling of the top balcony and louvres round the store on the ground floor.
  const louvre = (w: number) => {
    sheet(k, 0, w, -0.35, level(1) - 0.2, 0, '#4b5052')
    for (let y = 0.12; y < level(1) - 0.25; y += 0.13)
      k.box(w / 2, y, 0.03, w - 0.04, 0.085, 0.03, '#a2a7a8', 0.35)
    for (const x of [0.02, w - 0.02]) k.box(x, 1.25, 0.03, 0.05, 2.8, 0.06, post)
  }
  onEdge(k, P([l, v]), P([l, 0]), louvre)
  onEdge(k, P([l, 0]), P([r, 0]), louvre)
}
function backWing(k: Kit, s: Site) {
  const { u, v } = wing,
    storeys = 3,
    head = headOf(storeys),
    layers = bands(storeys),
    gabled = bands(storeys, head),
    long = v[1] - v[0]
  const profile = shape(u[0] - 0.8, u[1] + 0.8, eavesOf(storeys), 9.5)
  const flank = (from: number[], columns: Vec2[], door?: number): Item[] => [
    ...from.flatMap((x) => [0, 1, 2].map((n) => slit(x, level(n)))),
    ...columns.flatMap(([l, r]) => [low(l + 0.1, r - 0.1), flush(l, r, storeys, head - 0.02)]),
    ...(door ? [leaf(door, 1.05, 2.2, '#4a5257', { frame: metal, lights: 1, light: 0.3 })] : []),
  ]
  // Its corner stands out beyond the north block, towards the road.
  const corner = blocks.north.u[0] - u[0],
    ends = gable(profile, u, 0.2, false)
  side(k, s, P([u[0], v[0]]), P([blocks.north.u[0], v[0]]), {
    tops: [ends[0], [corner, ends[0][1] + ((ends[1][1] - ends[0][1]) * corner) / ends[1][0]]],
    bands: gabled,
  })
  side(k, s, P([u[0], v[1]]), P([u[0], v[0]]), {
    tops: head,
    bands: layers,
    items: flank(
      [1.3, 7.2, 13.1],
      [
        [2.4, 5.1],
        [9.3, 12],
      ]
    ),
  })
  // The part of the north block which stands back beside the wing.
  side(k, s, P([u[1], v[0]]), P([u[1], v[1]]), {
    tops: head,
    bands: layers,
    items: flank(
      [1.4, 7.2, 13.1],
      [
        [2.4, 5.1],
        [9.3, 12],
      ],
      6.1
    ),
  })
  side(
    k,
    s,
    P([u[1], v[1]]),
    P([u[0], v[1]]),
    {
      tops: gable(profile, u, 0.2, true),
      bands: gabled,
      items: [6.1, 11.2].flatMap((x) => [0, 1, 2].map((n) => slit(x, level(n)))),
    },
    () => screen(k, 2, 5, storeys, head)
  )
  for (const x of [0.2, long - 0.2])
    onEdge(k, P([u[1], v[0]]), P([u[1], v[1]]), () => downpipe(k, x, -0.1, head - 0.1, 0.08, dark))
  metalRoof(k, { profile, ends: [v[0] - 0.35, v[1] + 0.55], verges: [true, true], head, walls: u }, true)
}

export function highBlock(k: Kit, site: Feature) {
  const b = blocks.high
  if (site.points.length !== 4) return false
  onCourt(k, site, b, (s) => {
    const { u, v, storeys } = b,
      head = headOf(storeys),
      profile = lineOf('high'),
      gabled = bands(storeys, head)
    roadFront(k, s, b)
    rearFront(k, s, b)
    // Gables over the roofs beside it. The rest of these walls lies between the blocks.
    side(k, s, P([u[0], v[1]]), P([u[0], v[0]]), {
      tops: gable(profile, v, 0.2, true),
      bands: gabled,
      base: 9.6,
    })
    const south = gable(profile, v, 0.2, false)
    side(k, s, P([u[1], v[0]]), P([u[1], v[1]]), { tops: south, bands: gabled, base: 7.4 })
    onEdge(k, P([u[1], v[1] - 0.12]), P([u[1], v[1]]), (w) =>
      patch(
        k,
        [
          [0, -0.3],
          [w, -0.3],
          [w, 7.6],
          [0, 7.6],
        ],
        shaded(brick, 0.95)
      )
    )
    downpipes(k, b, [u[1] - 0.2])
    metalRoof(k, { profile, ends: [u[0] - 0.02, u[1] + 0.4], verges: [false, true], head, walls: v })
  })
  ground(k, site, b)
  plant(k, b)
  return true
}
function downpipes(k: Kit, b: Block, us: number[]) {
  const head = headOf(b.storeys)
  for (const u of us) {
    onEdge(k, P([u, b.v[0]]), P([u + 1, b.v[0]]), () => {
      downpipe(k, 0, -0.05, head - 0.35, 0.08, dark)
      k.rod(0, head - 0.36, 0.08, 0, head - 0.08, 0.72, 0.045, dark, 7)
    })
    onEdge(k, P([u, b.v[1]]), P([u - 1, b.v[1]]), () => {
      downpipe(k, 0, -0.05, head - 0.35, 0.08, dark)
      k.rod(0, head - 0.36, 0.08, 0, head - 0.08, 0.72, 0.045, dark, 7)
    })
  }
}
export function lowBlock(k: Kit, site: Feature) {
  const b = blocks.low
  if (site.points.length !== 4) return false
  onCourt(k, site, b, (s) => {
    const { u, v, storeys } = b,
      head = headOf(storeys)
    roadFront(k, s, b)
    rearFront(k, s, b)
    // Its north end stands before the higher block.
    side(k, s, P([u[0], blocks.high.v[0] + 0.02]), P([u[0], v[0]]), { tops: head, bands: bands(storeys) })
    downpipes(k, b, [u[0] + 0.3, u[1]])
    metalRoof(k, { profile: lineOf('low'), ends: [u[0] - 0.3, u[1]], verges: [true, false], head, walls: v })
  })
  ground(k, site, b)
  plant(k, b)
  return true
}
export function southBlock(k: Kit, site: Feature) {
  const b = blocks.south
  if (site.points.length !== 4) return false
  onCourt(k, site, b, (s) => {
    const { u, v, storeys } = b,
      head = headOf(storeys),
      profile = lineOf('south')
    roadFront(k, s, b)
    rearFront(k, s, b)
    // South gable: boarded screens before the balconies, then small windows.
    side(
      k,
      s,
      P([u[1], v[0]]),
      P([u[1], v[1]]),
      {
        tops: gable(profile, v, 0.2, false),
        bands: bands(storeys, head),
        items: [0, 1, 2].map((n) => slit(6.6, level(n), 0.72)),
      },
      () => screen(k, 2.35, 5.35, storeys, head)
    )
    downpipes(k, b, [u[1] - 0.14])
    metalRoof(k, { profile, ends: [u[0], u[1] + 0.55], verges: [false, true], head: head, walls: v })
    // Aerial on the ridge.
    k.rod(u[1] - 1.6, 9.5, -7, u[1] - 1.6, 12.3, -7, 0.022, '#8f9394', 5)
    for (let i = 0; i < 6; i++)
      k.rod(
        u[1] - 2.2 + i * 0.2,
        12.1,
        -7.25 + i * 0.02,
        u[1] - 2.2 + i * 0.2,
        12.1,
        -6.75 - i * 0.02,
        0.008,
        '#8f9394',
        3
      )
    k.rod(u[1] - 2.3, 12.1, -7, u[1] - 1.1, 12.1, -7, 0.012, '#8f9394', 4)
  })
  ground(k, site, b)
  plant(k, b)
  return true
}
