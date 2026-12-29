import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  arcade,
  deck,
  downpipe,
  dress,
  iron,
  light,
  type Light,
  panel,
  parapet,
  pierced,
  shaft,
  side,
  stepAt,
  wallLantern,
} from '../regional/annsCourt'
import {
  ashlar,
  band,
  boxDormer,
  brick,
  brickHead,
  bronze,
  chimney,
  clock,
  eaves,
  endGable,
  flank,
  type Gap,
  gableHalf,
  gapLights,
  lanternRoom,
  mainDoor,
  plain,
  plinth,
  roof,
  shadow,
  streetGable,
  tall,
  top,
  volute,
} from '../regional/annsLibrary'
import { annsGround } from '../regional/annsGround'
import { endArch, library, loggia, loggiaAt, loggiaBack, northGable, seat } from '../regional/annsLibraryPlan'
import type { BuildingDetail } from './types'

// The Bartlam Library over the Quarry Whitehouse Auditorium, on the west side of
// Ann's Court at Selwyn College. Porphyrios Associates, opened in October 2021.
// The two west walls, the south gable, the loggia, the tower and the north
// gable follow photographs of 2021 and 2026, named in regional/annsLibrary.ts.
// The building is newer than the height survey. Its levels were solved from the
// photographs and are good to about 0.7 m, the gable on Grange Road to about 1 m.
const [w0, w1, s1, s2, s3, s4, s5, e6, l7, l8, t9, t10, t11, n12, n13, w14, w15, w16] = library
/** Outline of the main roof, without the tower and the loggia. */
const hall: [Vec2, Vec2, Vec2, Vec2] = [
  [-812.7, 181.1],
  [-814.3, 205.4],
  [-799.9, 206.05],
  [-799.3, 181.7],
]
const towerTop = 21.62

/** Blank walls on Grange Road beside the shaped gable, set back half a metre. */
function west(k: Kit, level: number) {
  side(k, w0, w1, level, (w, base) => {
    const at = (along: number) => along - w / 2,
      gap: Gap = { x: at(3.55), w: 1.7 },
      door = light(at(1), 1.05, base, 2.25, 0, 0.35, brick),
      foot = stepAt(k, w0, w1, door.x, level)
    pierced(k, -w / 2, w / 2, base, top, brick, [door, brickHead(k, door), ...gapLights([gap])])
    k.box(door.x, (foot + 2.25) / 2, -0.32, 1.05, 2.25 - foot, 0.07, bronze)
    k.box(door.x, foot - 0.05, -0.1, 1.1, 0.12, 0.6, dress)
    k.rod(door.x + 0.38, 0.95, -0.24, door.x + 0.38, 1.35, -0.24, 0.014, 'metal:#a5a49b', 6)
    eaves(k, -w / 2, w / 2, [gap], [0, 1])
    plinth(k, -w / 2, w / 2 + 0.06, base, 1.3, [door])
    downpipe(k, at(5.75), 11.1, base, [1.3])
    wallLantern(k, at(2.55), 2.95)
    // Small camera under the parapet of the photograph of 2026.
    const white = 'enamel:#d8dad8'
    k.box(at(4.5), 3.32, 0.055, 0.1, 0.14, 0.13, white)
    k.box(at(4.5), 3.38, 0.19, 0.1, 0.1, 0.23, white, 0.35)
    k.box(at(4.5), 3.34, 0.3, 0.075, 0.075, 0.02, bronze, 0.35)
    boxDormer(k, at(2.6), at(4.5), [at(3.55)])
    k.at(0, 0, 0.04, 0, () => volute(k, -w / 2, 1))
  })
  side(k, n13, w14, level, (w, base) => {
    const gap: Gap = { x: 0.15, w: 1.7 }
    pierced(k, -w / 2, w / 2, base, top, brick, gapLights([gap]))
    eaves(k, -w / 2, w / 2, [gap], [1, 0])
    plinth(k, -w / 2 - 0.06, w / 2, base)
    downpipe(k, 0.85 - w / 2, 11.1, base, [1.3])
    boxDormer(k, -0.8, 1.1, [0.15])
    k.at(0, 0, 0.04, 0, () => volute(k, w / 2, -1))
  })
  side(k, w15, w16, level, (w, base) => streetGable(k, w, base, 1))
  for (const [a, b] of [
    [w14, w15],
    [w16, w0],
  ])
    side(k, a, b, level, (w, base) => panel(k, -w / 2, w / 2, base, 15.05, 0, brick))
}

function south(k: Kit, level: number) {
  side(k, s2, s3, level, (_, base) => {
    const door = light(0.4, 1.7, base, 3.3, 0, 0.42)
    endGable(k, base, 1.35, [], [door])
    mainDoor(k, door, stepAt(k, s2, s3, door.x, level))
    for (const s of [-1, 1]) wallLantern(k, door.x + s * 1.75, 2.75, 0.5)
  })
  side(k, w1, s1, level, (w, base) => flank(k, -w / 2, w / 2, base, 1, 1.5))
  side(k, s4, s5, level, (w, base) => flank(k, -w / 2, w / 2, base, -1, 2.1))
  for (const [a, b] of [
    [s1, s2],
    [s3, s4],
  ])
    side(k, a, b, level, (w, base) => {
      panel(k, -w / 2, w / 2, base, 14.7, 0, brick)
      band(k, -w / 2, w / 2, 5.16, 5.44, 0.16)
      plinth(k, -w / 2, w / 2, base)
    })
}

function north(k: Kit, level: number) {
  side(k, n12, n13, level, (w, base) => {
    k.at(0, 0, northGable.out, 0, () => {
      const ground = [-1.95, 0, 1.95].map((x) => light(x, 1.25, 1.35, 3.65, 0, 0.3))
      endGable(k, base, 1, [], [], ground, base)
    })
    k.at(0, 0, -0.3, 0, () => chimney(k))
    const door = light(5.35, 1.05, base, 2.3, 0, 0.35, brick),
      foot = stepAt(k, n12, n13, door.x, level)
    flank(k, -w / 2, -gableHalf, base, 1, 1.5)
    flank(k, gableHalf, w / 2, base, -1, 1.5, door)
    k.box(door.x, (foot + 2.3) / 2, -0.32, 1.05, 2.3 - foot, 0.07, bronze)
    k.box(door.x, foot - 0.05, -0.05, 1.2, 0.12, 0.7, dress)
    k.box(door.x, 2.37, 0.02, 1.35, 0.14, 0.14, dress)
  })
}

const arch = (x: number): Light =>
  light(x, loggia.open, loggia.spring, loggia.spring, loggia.open / 2, loggia.deep)
/** Brick below the springing of an arch, with stone foot and impost. */
function abutment(k: Kit, l: number, r: number, base: number) {
  const x = (l + r) / 2,
    w = r - l,
    d = loggia.deep
  k.at(x, 0, -d / 2, 0, () => {
    shaft(k, w, d, base, loggia.spring, brick)
    k.box(0, (base + 1.24) / 2, 0, w + 0.1, 1.24 - base, d + 0.1, ashlar)
    k.box(0, loggia.spring - 0.14, 0, w + 0.06, 0.08, d + 0.06, dress)
    k.box(0, loggia.spring - 0.05, 0, w + 0.14, 0.11, d + 0.14, dress)
  })
}
function column(k: Kit, x: number, base: number) {
  const r = loggia.column,
    z = -loggia.deep / 2,
    y = loggia.spring
  k.box(x, (base + 0.2) / 2, z, 0.56, 0.2 - base, 0.56, dress)
  k.cyl(x, 0.26, z, r + 0.01, r + 0.06, 0.12, dress, 16)
  k.cyl(x, (0.3 + y - 0.24) / 2, z, r * 0.9, r, y - 0.54, dress, 16)
  k.cyl(x, y - 0.27, z, r + 0.02, r + 0.02, 0.05, dress, 16)
  k.cyl(x, y - 0.17, z, r + 0.07, r - 0.01, 0.14, dress, 16)
  k.box(x, y - 0.05, z, 0.58, 0.11, 0.58, dress)
}

/** Open arches towards the court, a terrace above them and the wall behind. */
function court(k: Kit, level: number) {
  const { first, pitch, count, open, spring, deep, ceiling } = loggia,
    rail = 6.05,
    floor = 5.5
  const over = (l: number, r: number, corner: -1 | 1) => {
    parapet(k, l, r, floor, rail, brick, [], 0.32)
    band(k, l, r, 4.98, 5.26, 0.16, corner < 0 ? [1, 0] : [0, 1])
  }
  side(k, l7, l8, level, (w, base) => {
    const xs = Array.from({ length: count }, (_, i) => loggiaAt(i))
    arcade(k, -w / 2, w / 2, spring, rail, xs.map(arch), 0.28, brick, { from: deep - w / 2, top: ceiling })
    over(-w / 2, w / 2, -1)
    abutment(k, -w / 2, xs[0] - open / 2, base)
    abutment(k, xs[3] + open / 2, w / 2, base)
    for (let i = 1; i < count; i++) column(k, (xs[i - 1] + xs[i]) / 2, base)
  })
  side(k, e6, l7, level, (w, base) => {
    const x = endArch.along - w / 2
    arcade(k, -w / 2, w / 2, spring, rail, [arch(x)], 0.28, brick, { to: w / 2 - deep, top: ceiling })
    over(-w / 2, w / 2, 1)
    abutment(k, -w / 2, x - open / 2, base)
    abutment(k, x + open / 2, w / 2, base)
  })
  const ring = [loggiaBack, e6, l7, l8]
  deck(k, ring, ceiling, 'plaster:#e2dccd', true)
  deck(k, ring, floor, 'flags:#b9ae98')
  // Two round lights for the room below stand on the terrace.
  for (const z of [195.4, 199.6]) {
    k.cyl(-797.7, floor + 0.09, z, 0.62, 0.66, 0.2, 'metal:#7f8a92', 18)
    k.cyl(-797.7, floor + 0.2, z, 0.52, 0.58, 0.06, 'glass:#46535b', 18)
  }

  side(k, e6, loggiaBack, level, (w, base) => {
    const at = (along: number) => along - w / 2
    const rooms = Array.from({ length: count }, (_, i) =>
        light(at(first + i * pitch), 1.3, 5.85, 8.85, 0, 0.3)
      ),
      door = light(at(3.3), 1.05, base, 2.3, 0, 0.2, brick),
      glazed = [
        light(at(6.35), 1.6, base, 3.35, 0, 0.25, brick),
        light(at(9.2), 1.6, base, 3.35, 0, 0.25, brick),
      ]
    const gaps = [1, 2, 3].map((i): Gap => ({ x: at(first + i * pitch - 0.1), w: 1.7 }))
    pierced(k, -w / 2, w / 2, base, top, brick, [...rooms, door, ...glazed, ...gapLights(gaps)])
    for (const o of rooms) tall(k, o, 0.3)
    for (const x of [1, 2, 3]) wallLantern(k, at(first + (x - 0.5) * pitch), 7.9, 0.36)
    plain(k, { ...door, sill: 0.04 }, 1, [])
    for (const o of glazed) {
      plain(k, { ...o, sill: 0.04 }, 2, [2.45])
      for (const s of [-1, 1])
        k.rod(o.x + s * 0.1, 0.95, -0.12, o.x + s * 0.1, 1.45, -0.12, 0.015, 'metal:#a5a49b', 6)
    }
    // Stone seat along the wall between the doors.
    k.box(at(seat.along), 0.43, seat.d / 2, seat.w, 0.1, seat.d, dress)
    for (const x of [4.1, 5.1]) k.box(at(x), 0.2, 0.22, 0.16, 0.42, 0.4, dress)
    eaves(k, -w / 2, w / 2, gaps)
    boxDormer(
      k,
      at(3.55),
      at(11.5),
      gaps.map((g) => g.x),
      1.5
    )
  })
  side(k, s5, e6, level, (w, base) => {
    const gap: Gap = { x: 2.55 - w / 2, w: 1.5 }
    pierced(k, -w / 2, w / 2, base, top, brick, gapLights([gap]))
    eaves(k, -w / 2, w / 2, [gap], [1, 0])
    plinth(k, -w / 2 - 0.06, w / 2, base)
    downpipe(k, 0.7 - w / 2, 11.1, base, [1.3])
    boxDormer(k, gap.x - 0.9, gap.x + 0.9, [gap.x])
  })
  // Short wall between the tower and the north gable.
  side(k, t11, n12, level, (w, base) => {
    const gap: Gap = { x: -0.3, w: 1.5 },
      o = light(-0.2, 1.2, 7.6, 9.3, 0, 0.24, brick)
    pierced(k, -w / 2, w / 2, base, top, brick, [o, ...gapLights([gap])])
    plain(k, o, 1, [])
    eaves(k, -w / 2, w / 2, [gap], [0, 1])
    plinth(k, -w / 2, w / 2 + 0.06, base, 1.4)
    downpipe(k, 0.75, 11.1, base, [1.4])
    boxDormer(k, -1.2, 0.6, [-0.3])
  })
}

function tower(k: Kit, level: number) {
  const crown = (w: number) => {
    band(k, -w / 2, w / 2, 20.35, 20.6, 0.12, [1, 1])
    band(k, -w / 2, w / 2, 21.12, 21.36, 0.14, [1, 1])
    band(k, -w / 2, w / 2, 21.36, towerTop, 0.27, [1, 1])
  }
  const slit = (x: number, sill: number, w = 0.6, h = 1.1) => light(x, w, sill, sill + h, 0, 0.24, brick)
  const wall = (a: Vec2, b: Vec2, from: number | undefined, lights: Light[], more?: (base: number) => void) =>
    side(k, a, b, level, (w, base) => {
      pierced(k, -w / 2, w / 2, from ?? base, 21.4, brick, lights)
      for (const o of lights) plain(k, o, 1, [])
      crown(w)
      if (from === undefined) {
        // Smooth stone foot in five courses, a little proud of the brick.
        k.box(0, (base + 3.86) / 2, -0.03, w + 0.12, 3.86 - base, 0.18, ashlar)
        k.box(0, 3.92, -0.04, w + 0.1, 0.12, 0.16, dress)
        k.box(0, (base + 0.42) / 2, -0.02, w + 0.2, 0.42 - base, 0.24, ashlar)
        for (const y of [1.12, 1.82, 2.52, 3.22]) k.box(0, y, 0.058, w + 0.1, 0.03, 0.014, shadow)
      }
      more?.(base)
    })
  wall(t9, t10, undefined, [slit(0, 5.9), slit(0, 11.2)], () => {
    clock(k, 0, 18.25)
    // Bronze plate in a stone frame.
    k.box(0, 2.02, 0.07, 1.1, 1.62, 0.06, ashlar)
    k.box(0, 2.02, 0.1, 0.66, 1.05, 0.05, bronze)
    for (let i = 0; i < 6; i++) k.box(0, 1.65 + i * 0.15, 0.128, 0.46, 0.03, 0.012, 'metal:#6a5d50')
    for (const s of [-1, 1]) k.box(s * 0.36, 2.02, 0.105, 0.07, 1.19, 0.05, dress)
    for (const s of [-1, 1]) k.box(0, 2.02 + s * 0.56, 0.105, 0.79, 0.07, 0.05, dress)
  })
  wall(t10, t11, undefined, [slit(1.1, 7), slit(1.1, 12.9)], () => wallLantern(k, 1.9, 3.1))
  wall(t11, loggiaBack, 11.5, [], () => clock(k, 0, 18.25))
  wall(loggiaBack, t9, undefined, [slit(0.3, 12.9), slit(-0.2, 5.62, 0.95, 2.1)])
  const ring = [t11, loggiaBack, t9, t10]
  deck(k, ring, towerTop - 0.02, 'portland:#c9c3b4')
  const [x, z]: Vec2 = [-797.15, 188.15]
  k.box(x, towerTop + 0.08, z, 4.3, 0.22, 4.9, dress)
  lanternRoom(k, x, z, towerTop + 0.17)
}

const model: BuildingDetail = {
  id: 'w970679163',
  name: 'Bartlam Library and Quarry Whitehouse Auditorium',
  aliases: ['Bartlam Library', 'Quarry Whitehouse Auditorium'],
  view: [-776, 196.5, -794.7, 189, 10],
  mass(k, building) {
    if (building.points.length !== library.length) return false
    const level = foundationLevel(building)
    west(k, level)
    south(k, level)
    north(k, level)
    court(k, level)
    tower(k, level)
    roof(k, hall, [(n12[0] + n13[0]) / 2, 181.35], [-808.1, 206.4])
    // Narrow leads behind the parapets.
    deck(k, hall, 11.5, 'matte:#5d6569')
    k.rod(-806.6, 15.9, 203.6, -806.6, 17.3, 203.6, 0.03, iron, 6)
    if (k.scope !== 'building') annsGround(k)
    return true
  },
}
export default model
