import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { flatWindow, pipe, tileRolls, vents } from './brackynFlats'
import {
  arms,
  birch,
  boundaries,
  cars,
  court,
  cycleBox,
  deep,
  entry,
  hut,
  hutFence,
  hutSize,
  hutStores,
  lamp,
  middle,
  porch,
  squares,
  store,
  wide,
} from './corriePlan'
import { paintBirch } from './birchVerges'
import { creeper } from './defrevilleParts'
import { casement, type Hole } from './homeFronts'
import { heightAt, toWorld, type Frame, type Plane } from './homePlan'
import { parkedCar } from './parking'
import { along, boardFence, gardenWall, hedge, lampColumn, pave, shrub } from './placeParts'
import { rake, soffit, soldiers } from './planBlocks'
import {
  box,
  coat,
  deck,
  eavesBoard,
  groundAt,
  hole,
  inPlan,
  paintRoofs,
  panel,
  pitched,
  sheet,
  wall,
  type Place,
  type Roof,
} from './vineryWork'

type Coat = ReturnType<typeof coat>

// Two designs of flats on the estate of Corrie Road and the former Scout hut
// beside the path to Rustat Road. The estate was built between the Ordnance
// Survey maps of 1973 and 1991. The pictures below were only looked at.
//
// Blocks of three storeys, each with a white boarded gable over its stairs:
// https://media.onthemarket.com/properties/10587571/1360290401/document-0.pdf
//   (number 42, front, east side and garden, in a brochure after June 2020)
// https://www.rightmove.co.uk/properties/166944080 (September 2025)
// https://www.rightmove.co.uk/properties/167591798 (the south block with the
//   next one, front, north side, back and a floor plan, September 2025)
// Flats of two storeys round a court:
// https://www.rightmove.co.uk/properties/88037622 (May 2026)
// https://www.rightmove.co.uk/properties/88463151 (May 2026)
// The Environment Agency survey flown on 11 December 2019 gives all heights.

const white = '#eeeeeb',
  black = '#1d1e20',
  lead = '#a9adb2'
const placeOf = (k: Kit, site: Feature, frame: Frame): Place => ({
  frame,
  level: foundationLevel(site),
  inStreet: k.scope === 'district',
})
/** Steady number from 0 to 1 for two whole numbers. */
const chance = (a: number, b: number) => {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return n - Math.floor(n)
}
const curtains = ['glass:#d5d2c8', 'glass:#c5c8cc', 'glass:#b9b6ae']

type Pane = { x: number; y: number; w: number; h: number; lights: number; arched?: true }
/** White window with curtains in most rooms and a thin sill. */
function whiteWindow(k: Kit, { x, y, w, h, lights, arched }: Pane, seed: number, z = -0.07) {
  casement(k, x, y, w, h, z, lights, 'plain', white, seed)
  const pick = Math.floor(chance(seed, Math.round(x * 10 + y * 7)) * 8)
  const pale = curtains[pick % 3]
  const [l, r, b, t] = [x - w / 2 + 0.05, x + w / 2 - 0.05, y + 0.05, y + h - 0.05]
  const part = w * (0.13 + 0.05 * (pick % 3))
  if (pick < 5) {
    sheet(k, l, l + part, b, t, z + 0.006, pale)
    if (w > 0.7) sheet(k, r - part, r, b, t, z + 0.006, pale)
  } else if (pick === 5) sheet(k, l, r, t - h * 0.4, t, z + 0.006, pale)
  if (arched) archedHead(k, x, w, y + h, z + 0.08)
  k.box(x, y - 0.02, 0.005, w + 0.07, 0.04, 0.1, white)
}
/** White corners which turn the head of a light into a shallow arch. */
function archedHead(k: Kit, x: number, w: number, top: number, z: number) {
  for (const s of [-1, 1]) {
    const at = (n: number, down: number): [number, number, number] => [x + s * n * (w / 2), top - down, z]
    const corner = at(1, 0.05)
    const arc = [at(0.05, 0.05), at(0.5, 0.065), at(0.8, 0.1), at(1, 0.15)]
    for (let i = 1; i < arc.length; i++)
      k.tri(...((s > 0 ? [corner, arc[i - 1], arc[i]] : [corner, arc[i], arc[i - 1]]) as [V3, V3, V3]), white)
  }
}
type V3 = [number, number, number]

type Masonry = {
  brick: Coat
  /** Tints and share of the darker bricks. */
  dark?: string[]
  share?: number
  plinth?: Coat
  /** Heights of the bands of bricks on end. */
  bands?: number[]
}
/** Darker bricks scattered over a wall, on the courses of the scan. */
function brindle(
  k: Kit,
  [w, foot, top]: [number, number, number],
  { dark, share = 0, bands = [], plinth }: Masonry,
  holes: Hole[],
  phase: number,
  seed: number,
  under?: (x: number) => number
) {
  if (!dark) return
  const tints = dark.map(coat)
  const from = Math.max(foot + 0.02, plinth ? plinthTop : -9)
  for (let n = Math.ceil((from + 0.03) * 13); (n + 1) / 13 < top; n++) {
    const y = (n + 0.5) / 13 - 0.008
    if (bands.some((b) => y > b - 0.04 && y < b + 0.255)) continue
    const light = 0.8 + 0.2 * Math.min(1, Math.max(0, (y - foot) / 0.75))
    for (let i = 0, x = n % 2 ? 0.01 : -0.105; x < w - 0.1; x += 0.23, i++) {
      // Neighbours often share their colour, as the bricks come off one stack.
      const pick = chance(n + seed, i) * 0.65 + chance(n * 3 + seed, i >> 1) * 0.35
      if (pick > share) continue
      const [a, b] = [Math.max(x, 0.006), Math.min(x + 0.216, w - 0.006)]
      if (b - a < 0.08 || (under && Math.min(under(a), under(b)) < y + 0.06)) continue
      if (holes.some((h) => b > h.x - h.w / 2 && a < h.x + h.w / 2 && y + 0.04 > h.low && y - 0.04 < h.top))
        continue
      const tint = tints[Math.floor(chance(i, n + seed * 3) * tints.length)]
      panel(k, a, b, y - 0.033, y + 0.033, 0.004, tint, phase, light)
    }
  }
  // Every third or fourth brick of a band is dark too.
  for (const y of bands)
    for (let i = 0, x = 0.02; x < w - 0.07; x += 1 / 13, i++)
      if (chance(i, y * 10 + seed) < share * 0.75)
        soldiers(k, x, x + 0.064, y + 0.004, y + 0.21, tints[i % tints.length], 0.008)
}
const plinthTop = 0.42

type Side = {
  p: Vec2
  q: Vec2
  panes?: Pane[]
  /** Slopes over a gable. */
  gable?: Plane[]
  holes?: Hole[]
  /** Wall without the bands. */
  plain?: true
  more?: (w: number, foot: number) => void
}
/** Brick wall with its windows, bands and darker bricks. */
function brickWall(
  k: Kit,
  place: Place,
  side: Side,
  masonry: Masonry,
  top: number,
  seed: number,
  paint: (pane: Pane, seed: number) => void
) {
  const { p, q, panes = [], gable, holes = [], plain, more } = side
  const all = [...panes.map((o) => hole(o.x, o.w, o.y, o.y + o.h, 0.08)), ...holes]
  const { brick, plinth, bands = [] } = masonry
  const w = Math.hypot(q[0] - p[0], q[1] - p[1])
  const phase = (p[0] * (q[0] - p[0]) + p[1] * (q[1] - p[1])) / w
  const coats = (y: number) => (plinth && y < plinthTop ? plinth : brick)
  wall(k, place, p, q, { paint: coats, holes: all, top, under: gable }, (w, foot) => {
    const height =
      gable &&
      ((x: number) =>
        Math.min(
          ...gable.map((o) => heightAt(o, [p[0] + ((q[0] - p[0]) * x) / w, p[1] + ((q[1] - p[1]) * x) / w]))
        ))
    const peak = height ? Math.max(height(w / 2), top) : top
    const mine = plain ? { ...masonry, bands: [] } : masonry
    brindle(k, [w, foot, peak], mine, all, phase, seed, height)
    if (!plain) for (const y of bands) soldiers(k, 0, w, y, y + 0.215, brick)
    panes.forEach((o, i) => paint(o, seed + i))
    more?.(w, foot)
  })
}

// ---- Square blocks -------------------------------------------------------

const eaves = 8.05,
  fall = 0.68,
  over = 0.3
const high = eaves + (fall * deep) / 2,
  gutterAt = eaves - fall * over
const sills = [1.22, 3.85, 6.45],
  heads = [2.4, 5.02, 7.62]
/** Boarded gable over the recess, with the box of the stair window below it. */
const gableTop = 9.61,
  gableFall = 0.72,
  boardsFrom = 7.63
const oriel = { half: 0.81, foot: 5.2, w: 1.13, low: 5.5, top: 7.55, transom: 6.42 }
const lean = { u: [3.62, 8.98] as Vec2, edge: -1.9, back: 0.4, low: 2.35, fall: 0.65 }

export type Look = {
  masonry: Masonry
  tile: string
  door: string
  /** Dark boards instead of glass between the bars of the door. */
  solid?: true
  /** Side of the porch with its pipe, and pipes on the front or round the corners. */
  porchPipe: 'left' | 'right'
  frontPipes: boolean
  joints?: string
  seed: number
}
const fired: Look = {
  masonry: { brick: coat('gault:#c58059'), bands: [2.4, 5.02] },
  tile: 'concrete:#665849',
  door: '#54537f',
  porchPipe: 'right',
  frontPipes: true,
  joints: '#54372d',
  seed: 3,
}
const mottled: Look = {
  masonry: {
    brick: coat('gault:#ba815b'),
    dark: ['gault:#6c5d5f', 'gault:#7b5e52', 'gault:#986851', 'gault:#62595c', 'gault:#a4705a'],
    share: 0.45,
    plinth: coat('gault:#a66a52'),
    bands: [2.4, 5.02],
  },
  tile: 'concrete:#6c6151',
  door: '#22242a',
  solid: true,
  porchPipe: 'left',
  frontPipes: false,
  seed: 11,
}
const looks: Record<string, Look> = {
  w172658458: mottled,
  // Its brick shows from the garden of the south block. Its doors are on no picture.
  w172654072: { ...mottled, seed: 23 },
  w172654073: { ...fired, seed: 37 },
  w172654082: fired,
}
const verge = '#81483a'

/** Horizontal white boards over an outline, one row above the other. */
function boarding(k: Kit, [low, top]: Vec2, edges: (y: number) => Vec2[]) {
  const step = 0.15
  for (let y = low; y < top - 0.02; y += step) {
    const up = Math.min(top, y + step)
    const upper = edges(up - 1e-4)
    edges(y + 1e-4).forEach(([a, b], i) => {
      const [c, d] = upper[i] ?? [(a + b) / 2, (a + b) / 2]
      const [p, q, r, s]: V3[] = [
        [a, y, 0.014],
        [b, y, 0.014],
        [d, up, 0],
        [c, up, 0],
      ]
      k.tri(p, q, r, white)
      if (d - c > 0.01) k.tri(p, r, s, white)
      k.tri([a, y, 0], [b, y, 0], q, '#a9aaa8')
      k.tri([a, y, 0], q, p, '#a9aaa8')
    })
  }
}
/** Double door with upright bars and a pale plate without lettering. */
function barredDoor(k: Kit, x: number, step: number, w: number, z: number, { door, solid }: Look) {
  const h = 2.12
  sheet(k, x - w / 2, x + w / 2, step, step + h, z, solid ? '#17191c' : 'glass:#4c5563')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.03), step + h / 2, z + 0.03, 0.06, h + 0.06, 0.1, white)
  k.box(x, step + h + 0.03, z + 0.03, w + 0.12, 0.06, 0.1, white)
  const leaf = w / 2
  for (const s of [-1, 1]) {
    const m = x + (s * leaf) / 2
    for (const [y, high] of [
      [0.12, 0.24],
      [1.02, 0.12],
      [h - 0.05, 0.1],
    ])
      k.box(m, step + y, z + 0.025, leaf - 0.012, high, 0.05, door)
    for (const t of [-1, 1]) k.box(m + t * (leaf / 2 - 0.045), step + h / 2, z + 0.025, 0.09, h, 0.055, door)
    for (let i = 1; i < 5; i++)
      k.box(
        m + (i / 5 - 0.5) * (leaf - 0.1),
        step + h / 2,
        z + 0.02,
        solid ? 0.09 : 0.045,
        h - 0.1,
        0.035,
        door
      )
    k.box(x + s * 0.05, step + 1.08, z + 0.08, 0.03, 0.34, 0.03, 'metal:#c9c9c4')
  }
  k.box(x - leaf * 0.52, step + 1.02, z + 0.056, 0.42, 0.24, 0.02, '#d9d8d2')
}

/** Front walls of the porch in the wall space of the block. */
function squarePorch(k: Kit, place: Place, look: Look, tiles: Roof[]) {
  const [l, r] = porch.u,
    front = -porch.out,
    centre = (middle[0] + middle[1]) / 2
  const step = groundAt(place, centre, front - 0.4) + 0.03
  const { masonry, seed } = look
  const under = tiles[0].planes
  const paint = (o: Pane, n: number) => whiteWindow(k, o, n)
  for (const [p, q] of [
    [
      [l, 0],
      [l, front],
    ],
    [
      [r, front],
      [r, 0],
    ],
  ] as [Vec2, Vec2][])
    brickWall(k, place, { p, q, gable: under, plain: true }, masonry, 2.4, seed + 50, paint)
  brickWall(
    k,
    place,
    {
      p: [l, front],
      q: [r, front],
      plain: true,
      holes: [hole(centre - l, 1.88, -0.3, step + 2.18, 0.1)],
      panes: [-1.66, 1.66].map((x) => ({ x: centre - l + x, y: 1, w: 0.5, h: 1.2, lights: 1, arched: true })),
      more(w, foot) {
        barredDoor(k, centre - l, step, 1.76, -0.09, look)
        k.box(centre - l, step - 0.08, 0.28, 2.1, 0.12, 0.76, 'flags:#aaa297')
        // Handrail on the left as one comes to the door.
        const [x, y] = [centre - l - 1.08, step + 0.98]
        k.rod(x, y, 0.02, x, y - 0.06, 0.95, 0.022, white, 7)
        k.rod(x, y - 0.06, 0.95, x, step - 0.2, 0.98, 0.022, white, 7)
        k.at(0, 0, 0.28, 0, () => pipe(k, look.porchPipe === 'left' ? 0.02 : w - 0.02, lean.low, foot))
      },
    },
    masonry,
    2.4,
    seed + 60,
    paint
  )
  eavesBoard(k, [lean.u[0] + 0.02, lean.edge], [lean.u[1] - 0.02, lean.edge], lean.low + 0.02, {
    board: white,
    gutter: black,
    high: 0.16,
    soffit: 0.3,
  })
  // Red tiles along both edges, and lead where the slope meets the walls.
  const plane = under[0]
  const run = -lean.edge
  for (const [i, u] of lean.u.entries()) {
    const s = i ? 1 : -1
    k.box(
      u,
      heightAt(plane, [0, lean.edge / 2]) - 0.05,
      run / 2,
      0.05,
      0.17,
      Math.hypot(run, run * lean.fall),
      verge,
      Math.atan(lean.fall)
    )
    const edge = i ? box([r, u], [lean.edge, 0]) : box([u, l], [lean.edge, 0])
    soffit({ k, frame: place.frame, level: 0, eaves: 0 }, edge, plane, 0.07, '#8d8d89')
    const side = middle[i] + (s * (Math.abs(u - middle[i]) + 0.05)) / 2
    k.box(side, heightAt(plane, [0, 0]) + 0.07, 0.03, Math.abs(u - middle[i]) + 0.1, 0.2, 0.05, lead)
  }
  k.box(centre, heightAt(plane, [0, lean.back]) + 0.05, 0.03 - lean.back, 4.58, 0.2, 0.05, lead)
}

/** Boarded gable and the box of the stair window, in the plane of the front. X runs from the left wall. */
function stairGable(k: Kit, seed: number) {
  const half = (middle[1] - middle[0]) / 2
  const { foot, w, low, top, transom } = oriel
  const width = (y: number) => Math.min(half, (gableTop - 0.05 - y) / gableFall)
  k.at(half, 0, 0, 0, () => {
    boarding(k, [foot, low], () => [[-oriel.half, oriel.half]])
    boarding(k, [low, top], () => [
      [-oriel.half, -w / 2],
      [w / 2, oriel.half],
    ])
    boarding(k, [top, boardsFrom], () => [[-oriel.half, oriel.half]])
    boarding(k, [boardsFrom, gableTop - 0.05], (y) => [[-width(y), width(y)]])
    for (const s of [-1, 1])
      k.at(s * oriel.half, 0, -0.2, (s * Math.PI) / 2, () => {
        sheet(k, -0.2, 0.2, foot, boardsFrom, 0, white)
        for (let y = foot + 0.15; y < boardsFrom; y += 0.15) sheet(k, -0.2, 0.2, y - 0.007, y, 0.002, '#b9bab8')
      })
    deck(k, [-oriel.half, oriel.half], [0, 0.4], foot, coat('board:#d9d9d5'), true)
    deck(k, [-half, half], [0, 0.4], boardsFrom, coat('board:#d2d1cb'), true)
    // Two opening lights over two fixed ones.
    const z = -0.06
    whiteWindow(k, { x: 0, y: low, w, h: transom - low, lights: 2 }, seed + 4, z)
    casement(k, 0, transom, w, top - transom, z, 2, 'plain', white, seed)
    for (const s of [-1, 1]) {
      archedHead(k, (s * w) / 4, w / 2 - 0.09, top, z + 0.076)
      k.box((s * w) / 4, transom + 0.05, z + 0.04, w / 2 - 0.05, 0.05, 0.085, white)
      k.box(s * (w / 2 - 0.012), (low + top) / 2, -0.03, 0.03, top - low, 0.08, white)
    }
    // Barge boards under the red tiles of the verge.
    const foots: Vec2 = [half + 0.15, gableTop - (half + 0.15) * gableFall]
    const peak: Vec2 = [0, gableTop]
    for (const [deepness, z0, z1, tint, lift] of [
      [0.23, 0.01, 0.075, white, 0],
      [0.09, 0.01, 0.13, verge, 0.045],
    ] as [number, number, number, string, number][]) {
      const up = ([x, y]: Vec2): Vec2 => [x, y + lift]
      rake(k, up([-foots[0], foots[1]]), up(peak), deepness, z0, z1, tint)
      rake(k, up(peak), up(foots), deepness, z0, z1, tint)
    }
  })
}

/** One of the four blocks of six flats. */
export function squareBlock(k: Kit, site: Feature) {
  const look = looks[site.id]
  const { masonry, seed, tile } = look
  const place = placeOf(k, site, squares[site.id])
  const crest = '#5c5145'
  const main = pitched({
    u: [0, wide],
    v: [0, deep],
    along: 'u',
    eaves,
    ridge: high,
    hips: [fall, fall],
    out: over,
    cover: tile,
    crest,
  })
  const [m0, m1] = middle,
    centre = (m0 + m1) / 2
  const roofs: Roof[] = [
    { ...main, ring: box([-over, wide + over], [0, deep + over]) },
    { ...main, ring: box([-over, m0], [-over, 0]) },
    { ...main, ring: box([m1, wide + over], [-over, 0]) },
    {
      ring: box([m0 - 0.15, m1 + 0.15], [-0.12, 2.6]),
      planes: [
        [gableFall, 0, gableTop - gableFall * centre],
        [-gableFall, 0, gableTop + gableFall * centre],
      ],
      cover: tile,
      crest: verge,
    },
  ]
  const slope: Plane = [0, lean.fall, lean.low - lean.fall * lean.edge]
  const tiles: Roof[] = [
    { ring: box(lean.u, [lean.edge, 0]), planes: [slope], cover: tile },
    { ring: box(middle, [0, lean.back]), planes: [slope], cover: tile },
  ]
  const row = (x: number, w: number, lights: number): Pane[] =>
    sills.map((y, i) => ({ x, y, w, h: heads[i] - y, lights }))
  const black2 = (x: number, y: number, z = 0.05) => k.box(x, y, z, 0.09, 0.11, 0.1, black)
  const front = (outer: number) => (w: number, foot: number) => {
    if (look.frontPipes) pipe(k, outer ? w - 0.1 : 0.1, gutterAt - 0.15, foot)
    else for (const y of heads) black2(outer ? 0.42 : w - 0.42, y - 0.3)
    if (look.joints) sheet(k, outer ? w - 0.36 : 0.35, outer ? w - 0.345 : 0.365, foot, 7.7, 0.006, look.joints)
  }
  const flank = (x: number, end: number) => (_: number, foot: number) => {
    pipe(k, x, gutterAt - 0.15, foot)
    if (end) pipe(k, end, gutterAt - 0.15, foot)
  }
  const inset = 0.35
  const sides: Side[] = [
    { p: [0, 0], q: [m0, 0], panes: row(2, 1.78, 3), more: front(0) },
    { p: [m0, 0], q: [m0, 0.4] },
    {
      p: [m0, 0.4],
      q: [m1, 0.4],
      plain: true,
      more() {
        k.at(0, 0, 0.4, 0, () => stairGable(k, seed))
        if (look.frontPipes)
          for (const x of [-1.4, 1.4]) for (const y of [5.07, 7.36]) black2(centre - m0 + x, y)
      },
    },
    { p: [m1, 0.4], q: [m1, 0] },
    { p: [m1, 0], q: [wide, 0], panes: row(2, 1.78, 3), more: front(1) },
    {
      p: [wide, 0],
      q: [wide, deep],
      panes: [...row(1.8, 1.2, 2), ...row(5.2, 0.9, 1)],
      more: flank(0.12, deep - 0.12),
    },
    { p: [wide, deep], q: [m1, deep], panes: row(2.06, 1.2, 2) },
    { p: [m1, deep], q: [m1, deep - inset] },
    { p: [m1, deep - inset], q: [m0, deep - inset], panes: [...row(1.1, 0.9, 1), ...row(3.5, 0.9, 1)] },
    { p: [m0, deep - inset], q: [m0, deep] },
    { p: [m0, deep], q: [0, deep], panes: row(m0 - 2.06, 1.2, 2) },
    {
      p: [0, deep],
      q: [0, 0],
      panes: [...row(deep - 1.8, 1.2, 2), ...row(deep - 5.2, 0.9, 1)],
      more: flank(deep - 0.12, 0),
    },
  ]
  inPlan(k, place, () => {
    paintRoofs(k, place, roofs, 0.1)
    paintRoofs(k, place, tiles)
    tileRolls(k, roofs)
    tileRolls(k, tiles)
    vents(k, roofs, [
      [6.85, deep / 2 - 0.12],
      [7.5, deep / 2 - 0.12],
    ])
    sides.forEach((side, i) =>
      brickWall(k, place, side, masonry, 7.9, seed + i * 9, (o, n) => whiteWindow(k, o, n))
    )
    const trim = { board: white, gutter: black, high: 0.19, soffit: over }
    for (const [p, q] of [
      [
        [-over, -over],
        [m0 - 0.05, -over],
      ],
      [
        [m1 + 0.05, -over],
        [wide + over, -over],
      ],
      [
        [wide + over, -over],
        [wide + over, deep + over],
      ],
      [
        [wide + over, deep + over],
        [-over, deep + over],
      ],
      [
        [-over, deep + over],
        [-over, -over],
      ],
    ] as [Vec2, Vec2][])
      eavesBoard(k, p, q, gutterAt, trim)
    // Ends of the eaves beside the gable, and their underside over the recess at the back.
    for (const u of [m0 - 0.03, m1 + 0.03]) k.box(u, gutterAt - 0.06, over / 2, 0.05, 0.28, over, white)
    deck(k, middle, [deep - inset, deep], gutterAt - 0.19, coat('board:#d2d1cb'), true)
    squarePorch(k, place, look, tiles)
    if (place.inStreet) approach(k, site.id)
  })
  if (place.inStreet) edges(k, site.id)
}

/** Path and planting in the plan of a block. */
function approach(k: Kit, id: string) {
  const patch = (u: Vec2, v: Vec2, finish: string, y = 0.012) =>
    pave(
      k,
      box(u, v).map(([a, b]): Vec2 => [a, -b]),
      y,
      finish
    )
  const plant = (list: [u: number, v: number, size: number, tint?: string][]) => {
    for (const [u, v, size, tint] of list) shrub(k, u, -v, size, tint)
  }
  if (id === 'w172658458') {
    patch([8.85, 13.5], [-1.35, -0.02], 'xuGravel:#a8987c')
    patch([12.62, 13.5], [-0.02, 3.5], 'xuGravel:#a8987c')
    plant([
      [9.75, -0.95, 1.55, '#4f7d3a'],
      [12, -0.4, 1.5, '#6e9a3f'],
      [2.7, -1, 1.5, '#5b7f4b'],
      [1.2, -1.2, 1.2, '#668c55'],
      [3.2, -2, 0.6, '#8a6a6c'],
      [0.3, -0.9, 1.1, '#55763f'],
    ])
    for (const [i, u] of [10.4, 11, 11.55].entries())
      k.box(
        u,
        groundAt({ frame: squares[id], level: 0, inStreet: false }, u, 0) + 0.12,
        0.35,
        0.5,
        0.18,
        0.2,
        i < 2 ? '#a5604a' : '#4f7d6b'
      )
    return
  }
  const [first, , last] = Object.keys(squares).slice(1)
  // Tarmac bays before the fronts, with a path to each porch.
  patch(
    id === last ? [5.2, wide + 2.6] : id === first ? [5.2, wide + 0.4] : [-0.4, wide],
    [-8.6, -3.4],
    'asphalt:#9b9690',
    0.01
  )
  patch([5.1, 7.5], [-3.5, -1.62], 'flags:#aaa297')
  plant(
    id === last
      ? [
          [1.2, -1.6, 1.6, '#6c8a3f'],
          [1.4, -4.2, 2.5, '#6f8f3e'],
          [1.7, -6.4, 2, '#7a9845'],
          [9.7, -0.8, 1, '#5e7f45'],
          [14.2, -1.4, 2.2, '#6b8a42'],
          [14.1, -3.6, 2.4, '#73923f'],
        ]
      : [
          [2.4, -0.9, 1.2, '#64843f'],
          [0.8, -1.6, 1.5, '#6c8a3f'],
          [10.4, -1, 1.4, '#7a9845'],
          [12, -1.3, 1.2, '#5e7f45'],
        ]
  )
}
/** Board fence with the joints between its boards on both faces. */
function boarded(k: Kit, line: Vec2[], high: number, tint: string) {
  boardFence(k, line, high, tint)
  along(k, line, 0.9, (size) => {
    for (let i = 0; i < 6; i++)
      k.box(((i + 0.5) / 6 - 0.5) * size, high / 2 + 0.08, 0, 0.012, high - 0.2, 0.036, '#4a3a2e')
  })
}
/** Walls, fences, hedges and cars, in map coordinates. */
function edges(k: Kit, id: string) {
  for (const { line, high, kind } of boundaries.filter((b) => b.id.startsWith(id))) {
    if (kind === 'wall')
      gardenWall(k, line, high - 0.06, coat('gault:#94705a').tint, coat('gault:#7a5c4c').tint)
    else if (kind === 'hedge') hedge(k, line, high, 1.1, '#587a40')
    else boarded(k, line, high, id === 'w172658458' ? '#6b6055' : '#93694a')
  }
  const from = Object.keys(squares).indexOf(id)
  // Cars are listed from the south block to the north one.
  const mine = [[], [5], [3, 4], [0, 1, 2]][from]
  for (const i of mine) parked(k, i)
}
const parked = (k: Kit, i: number) =>
  parkedCar(k, { centre: cars[i].at, yaw: cars[i].yaw, scale: 1, height: 1, paint: cars[i].paint })

// ---- Flats round the court ------------------------------------------------

const lowEaves = 5.05,
  lowFall = 0.503,
  lowOver = 0.25
const rows = [1.05, 3.6],
  paneHigh = 1.15
const buff: Masonry = {
  brick: coat('gault:#b98a68'),
  dark: ['gault:#94674e', 'gault:#80604f', 'gault:#a87a5c'],
  share: 0.27,
}
const dark = { board: '#33261f', frame: '#46302c', door: '#4d2f28', lead: '#8f9296' }
const roofing = { cover: 'concrete:#5b5146', crest: '#4d443b' }

type Bay = [x: number, w: number, lights: number]
/** The same windows on both floors. */
const both = (...bays: Bay[]): Pane[] =>
  bays.flatMap(([x, w, lights]) => rows.map((y): Pane => ({ x, y, w, h: paneHigh, lights })))
const three = 1.95,
  two = 1.25,
  slim = 0.55

/** Tall stair window of two columns with a double rail in the middle. */
function stairWindow(k: Kit, x: number, seed: number) {
  const [low, top, w] = [2.8, 4.8, 1.7]
  casement(k, x, low, w, 0.98, -0.08, 2, 'plain', dark.frame, seed)
  casement(k, x, low + 1.02, w, 0.98, -0.08, 2, 'plain', dark.frame, seed + 1)
  k.box(x, low + 1, -0.03, w, 0.08, 0.07, dark.frame)
  k.box(x, low - 0.022, 0, w + 0.05, 0.045, 0.2, dark.frame)
  return top
}
const stairHole = (x: number) => hole(x, 1.7, 2.8, 4.8, 0.09)
/** Door in the brown frame, with a lamp over it. */
function plainDoor(k: Kit, x: number, step: number) {
  k.box(x, step + 1.03, -0.05, 0.75, 2.06, 0.05, dark.door)
  for (const s of [-1, 1]) k.box(x + s * 0.35, step + 1.05, -0.03, 0.06, 2.1, 0.09, dark.frame)
  k.box(x, step + 2.07, -0.03, 0.75, 0.07, 0.09, dark.frame)
  k.box(x + 0.24, step + 1, -0.01, 0.1, 0.03, 0.05, 'metal:#b9b8b2')
  k.box(x, step - 0.04, 0.2, 0.95, 0.1, 0.5, 'flags:#a8a096')
  k.box(x, 2.5, 0.07, 0.2, 0.13, 0.12, '#d8d6cf')
}

/** Glazed doors with side lights in the recess, the window over them and a small tiled roof. */
function courtDoor(k: Kit, place: Place, p: Vec2, q: Vec2, seed: number, wallOn: 1 | -1) {
  const w = arms.range[0] - entry.v,
    mid = w / 2
  const step = groundAt(place, ...p) + 0.05
  brickWall(
    k,
    place,
    {
      p,
      q,
      holes: [hole(mid, w - 0.08, -0.3, 2.24, 0.08), hole(mid, w - 0.12, 3.72, 4.76, 0.08)],
      more() {
        flatWindow(k, mid, 3.72, w - 0.12, 1.04, 3, seed, -0.08)
        const h = 2.24 - step
        sheet(k, 0.04, w - 0.04, step, 2.24, -0.07, 'glass:#39424a')
        // Side light, door and a fixed part on the other side, with solid panels at the foot.
        const posts = [0.07, 0.52, 1.32, w - 0.07]
        for (const x of posts) k.box(x, step + h / 2, -0.03, 0.09, h, 0.08, dark.door)
        for (const [i, x] of posts.slice(1).entries()) {
          const [a, b] = [posts[i], x]
          for (const [y, high] of [
            [0.12, 0.24],
            [0.86, 0.14],
            [h - 0.05, 0.1],
          ])
            k.box((a + b) / 2, step + y, -0.035, b - a, high, 0.06, dark.door)
        }
        k.box(0.62, step + 1.1, 0.03, 0.03, 0.5, 0.03, 'metal:#c4c3bd')
        k.box(mid, step - 0.05, 0.6, w, 0.1, 1.5, 'flags:#aaa297')
        k.box(mid, step + 0.006, 0.55, 1.3, 0.012, 0.8, '#34322f')
        const [top, slope, out] = [3.08, 0.68, 1.02]
        const here: Place = { frame: { x: 0, z: 0, dx: 1, dz: 0 }, level: 0, inStreet: false }
        const canopy: Roof = {
          ring: box([0, w], [-out, 0]),
          planes: [[0, slope, top]],
          cover: 'concrete:#6b4a40',
        }
        paintRoofs(k, here, [canopy])
        tileRolls(k, [canopy])
        const low = top - slope * out
        k.box(mid, low - 0.09, out - 0.02, w, 0.17, 0.04, dark.board)
        k.box(mid, low - 0.03, out + 0.04, w, 0.07, 0.09, black)
        deck(k, [0, w], [-out, 0], low - 0.16, coat('board:#4a3a33'), true)
        k.box(mid, top + 0.07, 0.03, w, 0.18, 0.05, dark.lead)
        const lean = Math.atan(slope)
        const side = (x: number, tint: string, high: number, lift: number) =>
          k.box(x, (top + low) / 2 + lift, out / 2, 0.05, high, Math.hypot(out, top - low) + 0.05, tint, lean)
        side(wallOn > 0 ? w - 0.02 : 0.02, dark.lead, 0.16, 0.07)
        k.ball(mid, low - 0.2, 0.5, 0.09, 0.05, 0.09, '#dcdad2')
      },
    },
    buff,
    4.95,
    seed,
    () => {}
  )
}

/** Half of the flats round the court. Both halves share one plan and one set of slopes. */
export function courtWing(k: Kit, site: Feature) {
  const west = site.id === 'w172658454'
  const place = placeOf(k, site, court)
  const [w0, w1] = arms.west,
    [e0, e1] = arms.east,
    [r0, r1] = arms.range
  const { joint, gable, north, south } = arms
  const pitch = { eaves: lowEaves, out: lowOver, ...roofing }
  const rise = (span: number) => lowEaves + (lowFall * span) / 2
  const range = pitched({
    ...pitch,
    u: [gable, e1],
    v: arms.range,
    along: 'u',
    ridge: rise(r1 - r0),
    hips: [undefined, lowFall],
  })
  const part = (u: Vec2): Roof => ({ ...range, ring: box(u, [r0 - lowOver, r1 + lowOver]) })
  const arm = west
    ? pitched({
        ...pitch,
        u: arms.west,
        v: [south[0], (r0 + r1) / 2],
        along: 'v',
        ridge: rise(w1 - w0),
        verge: [0.08, 0],
      })
    : pitched({ ...pitch, u: arms.east, v: [south[1], north], along: 'v', ridge: rise(e1 - e0) })
  const roofs = [part(west ? [gable - 0.08, joint] : [joint, e1 + lowOver]), arm]
  const inner = entry.back
  const mid = (r0 + r1) / 2
  const seed = west ? 5 : 71

  const gableEnd =
    (ridge: number, extra?: (w: number, foot: number) => void) =>
    (w: number, foot: number): void => {
      const end = (s: number): Vec2 => [s < 0 ? -lowOver : w + lowOver, lowEaves - lowOver * lowFall]
      rake(k, end(-1), [w / 2, ridge], 0.07, 0, 0.09, '#867a6c')
      rake(k, [w / 2, ridge], end(1), 0.07, 0, 0.09, '#867a6c')
      // Bricks step out under the ends of the eaves.
      for (const s of [-1, 1])
        for (const [i, out] of [0.08, 0.16, lowOver].entries())
          k.box(
            s < 0 ? -out / 2 : w + out / 2,
            lowEaves - 0.66 + i * 0.15,
            -0.11,
            out,
            0.15,
            0.22,
            buff.brick.tint
          )
      extra?.(w, foot)
    }
  const line = (x: number) => (_: number, foot: number) =>
    sheet(k, x - 0.011, x + 0.011, foot, 4.75, 0.006, '#5d4234')
  const down = (x: number) => (_: number, foot: number) => pipe(k, x, 4.8, foot)
  const all =
    (...parts: ((w: number, foot: number) => void)[]) =>
    (w: number, foot: number) =>
      parts.forEach((part) => part(w, foot))
  const doorAt = (u: number) => groundAt(place, u, r1 + 0.4) + 0.04

  const sides: Side[] = west
    ? [
        { p: [w0, 0], q: [w1, 0], gable: arm.planes, more: gableEnd(rise(w1 - w0)) },
        { p: [w1, 0], q: [w1, entry.v], panes: both([2.95, three, 3]), more: all(line(0.62), down(0.98)) },
        { p: [w1, entry.v], q: [w1 - inner, entry.v] },
        {
          p: [w1 - inner, r0],
          q: [joint, r0],
          panes: both([8.45 - w1 + inner, three, 3]),
          more() {
            k.box(inner + 0.35, 1.72, 0.012, 0.26, 0.22, 0.02, '#2f7d73')
            k.box(inner + 3.75, 2.55, 0.02, 0.16, 0.12, 0.05, '#2b2725')
          },
        },
        {
          p: [joint, r1],
          q: [gable, r1],
          panes: [
            ...both([joint - 9.07, two, 2], [joint - 6.47, two, 2], [joint - 5.02, slim, 1]),
            { x: joint - 2.05, y: rows[1], w: slim, h: paneHigh, lights: 1 },
          ],
          holes: [hole(joint - 2.05, 0.77, -0.3, doorAt(2) + 2.1, 0.08)],
          more: all(down(joint - gable - 0.12), () => plainDoor(k, joint - 2.05, doorAt(2))),
        },
        {
          p: [gable, r1],
          q: [gable, r0],
          panes: both([2.2, three, 3], [5.55, two, 2]),
          gable: range.planes.slice(0, 2),
          more: gableEnd(rise(r1 - r0), (w, foot) => {
            line(0.75)(w, foot)
            k.box(4.05, 2.62, 0.03, 0.13, 0.13, 0.08, '#d6d3ca')
            k.box(6.7, 2.62, 0.03, 0.13, 0.13, 0.08, '#d6d3ca')
          }),
        },
        { p: [gable, r0], q: [w0, r0] },
        {
          p: [w0, r0],
          q: [w0, 0],
          panes: both([r0 - 2.75, slim, 1], [r0 - 1.45, two, 2]),
          holes: [stairHole(1.35)],
          more: all(down(0.28), () => void stairWindow(k, 1.35, 12)),
        },
      ]
    : [
        {
          p: [joint, r0],
          q: [e0 + inner, r0],
          panes: both([13.6 - joint, three, 3]),
          more: all(line(0.55), (_, foot) => {
            // White box of the cables with their grey duct.
            k.box(0.95, 3.18, 0.05, 0.17, 0.22, 0.1, '#dcdcd8')
            k.cyl(0.95, (3.1 + foot) / 2, 0.05, 0.028, 0.028, 3.1 - foot, '#8b8d8f', 7)
          }),
        },
        { p: [e0 + inner, entry.v], q: [e0, entry.v] },
        { p: [e0, entry.v], q: [e0, south[1]], more: down(0.6) },
        {
          p: [e0, south[1]],
          q: [e1, south[1]],
          panes: both([(e1 - e0) / 2, three, 3]),
          gable: arm.planes,
          more: gableEnd(rise(e1 - e0)),
        },
        {
          p: [e1, south[1]],
          q: [e1, north],
          panes: [
            ...both([4.25, two, 2], [5.7, slim, 1]),
            { x: 8.68, y: rows[1], w: slim, h: paneHigh, lights: 1 },
          ],
          holes: [hole(8.68, 0.77, -0.3, 2.14, 0.08)],
          more: all(down(0.2), down(north - south[1] - 0.2), () => plainDoor(k, 8.68, 0.04)),
        },
        {
          p: [e1, north],
          q: [e0, north],
          panes: both([1.85, three, 3], [4.75, two, 2]),
          gable: arm.planes,
          more: gableEnd(rise(e1 - e0), line(0.75)),
        },
        { p: [e0, north], q: [e0, r1], more: () => ivy(k, r1) },
        {
          p: [e0, r1],
          q: [joint, r1],
          panes: both([e0 - 10.77, slim, 1]),
          holes: [stairHole(1.35)],
          more: all(down(0.2), () => void stairWindow(k, 1.35, 33)),
        },
      ]
  inPlan(k, place, () => {
    paintRoofs(k, place, roofs, 0.095)
    tileRolls(k, roofs)
    vents(k, roofs, west ? [[4.2, mid + 1.2]] : [[13.2, mid + 1.1]])
    sides.forEach((side, i) =>
      brickWall(k, place, side, buff, 4.95, seed + i * 13, (o, n) => {
        flatWindow(k, o.x, o.y, o.w, o.h, o.lights, n, -0.08)
        // Bricks on end over the lower windows, and over the upper ones in a gable.
        if (o.y < 2 || side.gable)
          soldiers(
            k,
            o.x - o.w / 2 - 0.05,
            o.x + o.w / 2 + 0.05,
            o.y + o.h,
            o.y + o.h + 0.215,
            buff.brick,
            0.009
          )
      })
    )
    if (west) courtDoor(k, place, [w1 - inner, entry.v], [w1 - inner, r0], 8, 1)
    else courtDoor(k, place, [e0 + inner, r0], [e0 + inner, entry.v], 19, -1)
    deck(k, west ? [w1 - inner, w1] : [e0, e0 + inner], [entry.v, r0], 4.79, coat('board:#4a3a33'), true)
    const o = lowOver
    const edge = lowEaves - lowFall * o
    const runs: [Vec2, Vec2][] = west
      ? [
          [
            [w1 + o, -0.08],
            [w1 + o, r0 - o],
          ],
          [
            [w1 + o, r0 - o],
            [joint, r0 - o],
          ],
          [
            [joint, r1 + o],
            [gable - 0.08, r1 + o],
          ],
          [
            [gable - 0.08, r0 - o],
            [w0 - o, r0 - o],
          ],
          [
            [w0 - o, r0 - o],
            [w0 - o, -0.08],
          ],
        ]
      : [
          [
            [joint, r0 - o],
            [e0 - o, r0 - o],
          ],
          [
            [e0 - o, r0 - o],
            [e0 - o, south[1] - 0.08],
          ],
          [
            [e1 + o, south[1] - 0.08],
            [e1 + o, north + 0.08],
          ],
          [
            [e0 - o, north + 0.08],
            [e0 - o, r1 + o],
          ],
          [
            [e0 - o, r1 + o],
            [joint, r1 + o],
          ],
        ]
    for (const [p, q] of runs)
      eavesBoard(k, p, q, edge, { board: dark.board, gutter: black, high: 0.17, soffit: o })
    if (west) {
      binStore(k, place)
      if (place.inStreet) cycles(k, place)
    }
    if (place.inStreet) courtGround(k, west)
  })
  if (place.inStreet && west) {
    lampColumn(k, ...lamp, 2.6, 5, 'metal:#a3a7a8')
    paintBirch(k, birch.at, birch.h)
    parked(k, cars.length - 1)
  }
}
/** Ivy over the wall beside the north gable. */
function ivy(k: Kit, near: number) {
  const w = arms.north - near
  const tints = ['#7f9a5c', '#6d8a4c', '#8ba566', '#5f7c43']
  const strand = (x: number, top: number, lean: number, wide: number, count: number) =>
    creeper(
      k,
      [
        [x, 0.1],
        [x + lean, top],
      ],
      wide,
      count,
      tints,
      0.36,
      -0.02
    )
  strand(w * 0.55, 3, 0.1, 1.5, 420)
  strand(w * 0.4, 4.3, 0.3, 0.8, 190)
  strand(w * 0.75, 3.7, -0.1, 0.7, 150)
}

/** Brick store beside the west arm, under one roof with the covered way between them. */
function binStore(k: Kit, place: Place) {
  const { u, v, high } = store
  const slope = 0.48,
    o = 0.2
  const roof = pitched({
    u,
    v: [v[0], 0],
    along: 'v',
    eaves: high,
    ridge: high + (slope * (u[1] - u[0])) / 2,
    out: o,
    verge: [0.08, 0],
    ...roofing,
  })
  paintRoofs(k, place, [roof], 0.09)
  tileRolls(k, [roof])
  const mid = (v[0] + v[1]) / 2
  const sides: Side[] = [
    {
      p: [u[0], v[0]],
      q: [u[1], v[0]],
      gable: roof.planes,
      more(w) {
        const end = (s: number): Vec2 => [s < 0 ? -o : w + o, high - o * slope]
        const peak: Vec2 = [w / 2, high + (slope * w) / 2]
        rake(k, end(-1), peak, 0.07, 0, 0.09, '#867a6c')
        rake(k, peak, end(1), 0.07, 0, 0.09, '#867a6c')
      },
    },
    { p: [u[1], v[0]], q: [u[1], v[1]] },
    {
      p: [u[1], v[1]],
      q: [u[0], v[1]],
      holes: [hole(1.6, 0.9, -0.3, 2.08, 0.08)],
      more() {
        k.box(1.6, 1, -0.05, 0.88, 2.14, 0.05, dark.door)
      },
    },
    { p: [u[0], v[1]], q: [u[0], v[0]] },
  ]
  sides.forEach((side, i) => brickWall(k, place, side, buff, high - 0.05, 90 + i * 7, () => {}))
  const edge = high - o * slope
  const trim = { board: dark.board, gutter: black, high: 0.16, soffit: o }
  eavesBoard(k, [u[1] + o, v[0] - 0.08], [u[1] + o, 0], edge, trim)
  eavesBoard(k, [u[0] - o, 0], [u[0] - o, v[0] - 0.08], edge, trim)
  deck(k, u, [v[1], 0], edge - 0.14, coat('board:#4a3a33'), true)
  // Brown boarded door closes the west end of the way.
  const wide = -v[1]
  k.box(0.2, 1.08, wide / 2, 0.06, 2.4, wide, dark.door)
  for (let i = 1; i < 7; i++) k.box(0.165, 1.05, (wide * i) / 7, 0.01, 2.1, 0.012, '#2c1b17')
  k.box((u[0] + u[1]) / 2, groundAt(place, 3, mid) + 0.01, wide / 2, u[1] - u[0], 0.05, wide, 'flags:#a39c91')
}
/** Dark ribbed steel box for bicycles on the lawn behind the range. */
function cycles(k: Kit, place: Place) {
  const { u, v, high } = cycleBox
  const [w, d] = [u[1] - u[0], v[1] - v[0]]
  const y = groundAt(place, (u[0] + u[1]) / 2, v[0])
  const steel = 'metal:#4b5055'
  k.at((u[0] + u[1]) / 2, y, -(v[0] + v[1]) / 2, 0, () => {
    k.box(0, high / 2 - 0.05, 0, w, high, d, steel)
    k.box(0, high - 0.02, 0, w + 0.08, 0.06, d + 0.08, 'metal:#3a3f43')
    for (let i = 0; i <= 22; i++)
      for (const s of [-1, 1])
        k.box((i / 22 - 0.5) * (w - 0.06), high / 2 - 0.05, s * (d / 2 + 0.012), 0.05, high - 0.1, 0.025, steel)
    for (let i = 0; i <= 6; i++)
      for (const s of [-1, 1])
        k.box(s * (w / 2 + 0.012), high / 2 - 0.05, (i / 6 - 0.5) * (d - 0.06), 0.025, high - 0.1, 0.05, steel)
  })
}
/** Tarmac court with its bays, kerb, paths and beds, in the plan of the flats. */
function courtGround(k: Kit, west: boolean) {
  const patch = (u: Vec2, v: Vec2, finish: string, y: number) =>
    pave(
      k,
      box(u, v).map(([a, b]): Vec2 => [a, -b]),
      y,
      finish
    )
  const plant = (list: [u: number, v: number, size: number, tint: string][]) => {
    for (const [u, v, size, tint] of list) shrub(k, u, -v, size, tint)
  }
  const [r0] = arms.range
  if (!west) {
    patch([15.2, arms.east[0] + 0.1], [entry.v + 0.2, r0 - 0.3], 'flags:#aaa297', 0.014)
    plant([
      [11.6, 6.8, 0.9, '#6f8c5f'],
      [14, 6.9, 1, '#64824f'],
      [15.6, 5, 0.9, '#6f8c5f'],
    ])
    return
  }
  patch([8.8, 15.2], [-4.9, 4.9], 'asphalt:#8f8b86', 0.012)
  for (const u of [10, 12.4, 14.8]) patch([u - 0.045, u + 0.045], [0.4, 4.85], '#e3e2dc', 0.02)
  patch([arms.west[1] - 0.05, 8.8], [entry.v + 0.25, r0 - 0.25], 'flags:#aaa297', 0.014)
  patch([8.1, 9.3], [4.9, entry.v + 0.3], 'flags:#aaa297', 0.014)
  patch([5.3, 8.8], [-1.1, -0.1], 'flags:#a39c91', 0.014)
  plant([
    [10.6, 6.3, 1.25, '#7f9670'],
    [11.7, 5.9, 1.05, '#738c62'],
    [10, 5.5, 0.85, '#86987a'],
    [7, 1.2, 0.8, '#6c7f4e'],
    [7.2, 4.2, 0.7, '#7a8a5a'],
    [6.6, -2.1, 2, '#4f7040'],
    [6.9, -3.6, 1.7, '#587a45'],
  ])
}

// ---- Former Scout hut -------------------------------------------------------

const pale: Masonry = {
  brick: coat('gault:#bca67f'),
  dark: ['gault:#a58d69', 'gault:#ad9676'],
  share: 0.25,
}
const green = '#2f5a45'
/** Single hall under a low sheet roof, with two flat stores and a fence of green mesh. */
export function scoutHut(k: Kit, site: Feature) {
  const place = placeOf(k, site, hut)
  const [w, d] = hutSize
  const low = 2.72,
    ridge = 4.45
  const slope = (ridge - low) / (w / 2)
  const o = 0.28
  const roof = pitched({
    u: [0, w],
    v: [0, d],
    along: 'v',
    eaves: low,
    ridge,
    out: o,
    verge: 0.16,
    cover: 'zinc:#7b8083',
    crest: '#7c8183',
  })
  const step = groundAt(place, 3.8, -0.4) + 0.03
  const end = (more?: () => void) => () => {
    const foot = (s: number): Vec2 => [s < 0 ? -o : w + o, low - o * slope]
    for (const [a, b] of [
      [foot(-1), [w / 2, ridge]],
      [[w / 2, ridge], foot(1)],
    ] as [Vec2, Vec2][])
      rake(k, a, b, 0.17, 0.1, 0.17, '#cfcdc4')
    more?.()
  }
  const tall = (x: number): Pane => ({ x, y: 0.95, w: 0.9, h: 1.35, lights: 1 })
  const sides: Side[] = [
    {
      p: [0, 0],
      q: [w, 0],
      gable: roof.planes,
      holes: [hole(3.8, 2, -0.3, 2.28, 0.6)],
      more: end(() => {
        // Dark doors at the back of the porch, a flood light and a bar over it.
        k.box(3.8, step + 1.12, -0.6, 2, 2.4, 0.06, '#2b2a28')
        for (const s of [-1, 1]) {
          k.box(3.8 + s * 0.48, step + 1.05, -0.555, 0.9, 2.06, 0.04, '#3a3a36')
          k.box(3.8 + s * 0.08, step + 1.05, -0.52, 0.03, 0.3, 0.03, 'metal:#a9a8a2')
        }
        k.box(3.8, step - 0.06, -0.25, 2, 0.12, 0.75, 'flags:#a29c92')
        k.ball(3.8, 3.5, 0.1, 0.17, 0.17, 0.12, '#e9e8e2')
        k.box(3.8, 3.02, 0.05, 1, 0.07, 0.08, '#3b3936')
        pipe(k, w - 0.12, 2.6, -0.1, '#c9c5b8', 0.034)
      }),
    },
    { p: [w, 0], q: [w, d], panes: [3, 7.6, 12.2, 16.8].map(tall) },
    { p: [w, d], q: [0, d], gable: roof.planes, more: end() },
    { p: [0, d], q: [0, 0], panes: [3.1, 7.7, 12.3, 16.9].map(tall) },
  ]
  inPlan(k, place, () => {
    paintRoofs(k, place, [roof], 0.06)
    sides.forEach((side, i) =>
      brickWall(k, place, side, pale, low - 0.08, 131 + i * 17, (o, n) => whiteWindow(k, o, n, -0.08))
    )
    const trim = { board: '#cfcdc4', gutter: '#b9b8b0', high: 0.16, soffit: o }
    const edge = low - o * slope
    eavesBoard(k, [w + o, -0.16], [w + o, d + 0.16], edge, trim)
    eavesBoard(k, [-o, d + 0.16], [-o, -0.16], edge, trim)
    for (const [i, { u, v, high }] of hutStores.entries()) {
      const ring = box(u, v)
      ring.forEach((p, n) =>
        brickWall(
          k,
          place,
          { p, q: ring[(n + 1) % 4] },
          i ? { brick: coat('board:#6f7466') } : pale,
          high - 0.1,
          180 + n,
          () => {}
        )
      )
      const [um, vm] = [(u[0] + u[1]) / 2, (v[0] + v[1]) / 2]
      k.box(um, high - 0.05, -vm, u[1] - u[0] + 0.16, 0.12, v[1] - v[0] + 0.16, 'felt:#6d6e6c')
    }
  })
  if (!place.inStreet) return
  along(
    k,
    hutFence.map((p) => toWorld(hut, p)),
    2.4,
    (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.95, 0, 0.06, 1.95, 0.06, green)
      for (let y = 0.1; y < 1.85; y += 0.2) k.box(0, y, 0, size, 0.012, 0.012, green)
      for (let x = 0.12; x < size; x += 0.12) k.box(x - size / 2, 0.95, 0, 0.007, 1.75, 0.007, green)
    }
  )
}
