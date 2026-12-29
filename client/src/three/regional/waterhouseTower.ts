import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { boards } from './jesusDoors'
import { archBehind, foldBack, passagePlaster, passageRoom, type Room } from './jesusPassage'
import { passages } from './jesusPassagePlan'
import {
  aloft,
  archDoor,
  archHole,
  lateHole,
  lateLight,
  lateStack,
  lateStone,
  openWall,
  rangeEdge,
  type ArchDoor,
  type LateLight,
} from './jesusRanges'
import {
  archLine,
  both,
  courtLead,
  courtPipe,
  courtString,
  courtWorn,
  haunches,
  level,
  lift,
  moulding,
  sheet,
  stepParapet,
  wall,
  type Arch,
} from './jesusWork'

// Square tower and stair turret of the range by Alfred Waterhouse in Second
// Court, 1869–70. Levels come from two photographs whose place follows from
// the corners of the outline, checked against the laser survey (tower 14.8 m).
// https://www.geograph.org.uk/photo/7254897 (3 June 2022)
// https://www.geograph.org.uk/photo/528572 (6 October 2002, from the north-east)
// https://cambridge2000.com/cambridge2000/html/0003/P3190305.html (2000)
// The court photograph shows short dark headers mixed through warm red
// faces, particularly above the stair lights. The rubbed arches are paler.
export const waterRed = 'mixedStock:#ca8970:#755342:0.93',
  waterDark = 'mixedStock:#a77160:#624638:0.87',
  waterArch = 'brick:#d7ac87:#ba8866:0.79'
export const waterDatum = 2.58
/** Main string, foot of the crenels and top of the merlons on the tower. */
const string = 13.45,
  crenel = 14.3,
  merlon = 14.85

/** Plain battlements with a stone cap on every step. */
function crenels(w: number): Vec2[] {
  const n = Math.max(2, Math.round((w + 0.32) / 0.94)),
    gap = 0.34,
    each = (w - (n - 1) * gap) / n,
    line: Vec2[] = []
  for (let i = 0; i < n; i++) {
    const l = i * (each + gap)
    if (i) line.push([l, crenel])
    line.push([l, merlon], [l + each, merlon])
    if (i < n - 1) line.push([l + each, crenel])
  }
  return line
}

/** The way under the tower between its two round arches. */
const cross: Room = { half: 1.2, high: 2.8, wall: passagePlaster }
const reveal = 0.7
/** Round arch of the way under the tower. The gates stand back at the court end. */
function passage(k: Kit, x: number, base: number, step: number, half: number, gates: boolean) {
  const arch: Arch = { half, spring: 1.55, rise: half * 0.98 },
    at = (g: number) => archLine(arch, base, g, 6),
    outer = at(0.24)
  haunches(k, x, outer, arch.spring + arch.rise + 0.24, waterRed)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [outer, at(0.12), at(0)], [0.03, 0.02, -0.25], lateStone)
    moulding(k, [at(0), at(0)], [-0.25, -reveal], waterDark)
    archBehind(k, arch, base, reveal, cross)
    if (gates)
      foldBack(k, half, -reveal, arch.spring, (s) => boards(k, arch, step + 0.03, 0, '#3b3029', [s]), '#2b2521')
    k.box(0, step - 0.07, -0.7, 2 * half + 0.3, 0.12, 1.5, 'flags:#bdb4a3')
  })
}
const passageHole = (x: number, base: number, half: number) => ({
  x,
  w: 2 * half + 0.48,
  low: base,
  high: 1.55 + half * 0.98 + 0.24,
})

const one = (x: number, sill: number, h: number, more: Partial<LateLight> = {}): LateLight => ({
  x,
  sill,
  h,
  lights: 1,
  w: 0.44,
  jamb: 0.2,
  panes: [1, 3],
  hood: 'none',
  ...more,
})

/** Corners: south-west, south-east (behind the turret), north-east, north-west. */
export function waterTower(k: Kit, site: Feature, [sw, se, ne, nw]: Vec2[]) {
  const top = (w: number, foot: number) => {
    courtString(k, w, string, [], { h: 0.2, out: 0.15, tint: courtWorn })
    k.box(w / 2, string - 0.17, 0.02, w, 0.12, 0.12, waterDark)
    stepParapet(k, string, crenels(w), { brick: waterRed, low: foot, thick: 0.32, string: false })
  }
  const sills: Vec2 = [0, 0]
  // Court front: passage, two pairs of narrow lights and a transomed window at the top.
  rangeEdge(k, site, waterDatum, sw, se, (w, base, step) => {
    const x = 2.45,
      half = 0.86,
      set = [
        ...[1.62, 3.02].flatMap((x) => [one(x, 4.22, 1.5), one(x, 7.6, 1.32)]),
        one(2.3, 10.85, 1.95, {
          lights: 2,
          w: 1.16,
          jamb: 0.24,
          panes: [1, 2],
          hood: 'label',
          transoms: [1.02],
          rib: 0.3,
        }),
      ]
    openWall(k, w, base, string, waterRed, set.map(lateHole), passageHole(x, base, half))
    for (const o of set) lateLight(k, o, waterRed)
    passage(k, x, base, step(x), half, true)
    sills[0] = step(x)
    for (const y of [4.95, 8.25]) k.box(2.32, y, -0.02, 0.62, 1.7, 0.07, waterRed)
    for (const y of [3.7, 7.23, 10.72]) courtString(k, w, y, [], { h: 0.11, out: 0.07, tint: lateStone })
    courtString(k, w, 9.54, [], { h: 0.16, out: 0.13, tint: courtWorn })
    courtPipe(k, 0.62, base, 14.1)
    top(w, 14)
  })
  // North front, which steps out a little, with the other end of the passage.
  rangeEdge(k, site, waterDatum, ne, nw, (w, base, step) => {
    const x = w / 2,
      half = 0.95,
      set = [
        one(x, 4.1, 1.62, { lights: 2, w: 1.28, jamb: 0.25, hood: 'label' }),
        one(x, 7.5, 1.45, { lights: 2, w: 1.28, jamb: 0.25, rise: 0.5, hood: 'arch' }),
        one(x, 10.9, 1.7, { lights: 2, w: 1.16, jamb: 0.24, hood: 'label' }),
      ]
    openWall(k, w, base, string, waterRed, set.map(lateHole), passageHole(x, base, half))
    for (const o of set) lateLight(k, o, waterRed)
    passage(k, x, base, step(x), half, false)
    sills[1] = step(x)
    for (const y of [3.7, 7.23, 10.72]) courtString(k, w, y, [], { h: 0.11, out: 0.07, tint: lateStone })
    courtString(k, w, 9.54, [], { h: 0.16, out: 0.13, tint: courtWorn })
    // Corbel table under the string.
    for (let i = 0; i < 9; i++) k.box(((i + 0.5) * w) / 9, string - 0.34, 0.05, 0.2, 0.3, 0.14, waterDark)
    for (const x of [0.35, w - 0.35]) courtPipe(k, x, base, 12.9)
    top(w, 14)
  })
  for (const [a, b] of [
    [nw, sw],
    [se, ne],
  ])
    rangeEdge(k, site, waterDatum, a, b, (w) => {
      wall(k, w, 9.4, level(w, string), waterRed)
      top(w, 14)
    })
  passageRoom(k, passages.second, waterDatum - foundationLevel(site), [reveal, reveal], cross, sills)
  aloft(k, site, waterDatum, () => {
    sheet(k, lift(sw, 14.05), lift(se, 14.05), lift(ne, 14.05), lift(nw, 14.05), courtLead)
  })
}

/** Octagonal stair turret with a slate spire and a weather vane. */
export function waterTurret(k: Kit, site: Feature, x: number, z: number, turn: number) {
  const ring = (r: number): Vec2[] =>
    Array.from({ length: 8 }, (_, i) => {
      const t = turn + (Math.PI / 4) * i
      return [x + r * Math.cos(t), z + r * Math.sin(t)]
    })
  const foot = ring(1.86),
    head = ring(1.74),
    slit = { w: 0.34, jamb: 0.17, panes: [1, 4] as [number, number], leaded: true, rib: 0.05 }
  const door: ArchDoor = { half: 0.5, spring: 1.72, rise: 0.4, frame: 0.24, hood: true, leaf: '#6f7f88' }
  // Faces run anticlockwise on the map, so that each one looks outdoors. The first looks south-east.
  // All slits stand above each other on the face towards the lawn.
  const slits: LateLight[] = [one(0.77, 3.35, 1.2, slit), one(0.77, 9.78, 1.3, slit)]
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8,
      behind = i > 3 && i < 7
    // Eight faces up to the string, then the slightly narrower belfry stage.
    rangeEdge(k, site, waterDatum, foot[j], foot[i], (w, base, step) => {
      const set = i === 2 ? slits : [],
        first = i === 0,
        low = behind ? 9.5 : base
      const more = first ? [archHole(w / 2, base, step(w / 2), door)] : []
      wall(k, w, low, level(w, 13.3), waterRed, [...set.map(lateHole), ...more])
      for (const o of set) lateLight(k, { ...o, x: w / 2 }, waterRed)
      if (first) archDoor(k, w / 2, base, step(w / 2), door, waterRed)
      const gap: Vec2[] = i === 2 ? [[w / 2 - 0.34, w / 2 + 0.34]] : []
      for (const y of [3.7, 7.23])
        if (!behind) courtString(k, w, y, y < 7 ? gap : [], { h: 0.11, out: 0.07, tint: lateStone })
      courtString(k, w, 9.54, [], { h: 0.16, out: 0.12, tint: courtWorn })
      courtString(k, w, 10.72, gap, { h: 0.1, out: 0.06, tint: lateStone })
      courtString(k, w, 13.35, [], { h: 0.22, out: 0.14, tint: courtWorn })
    })
    rangeEdge(k, site, waterDatum, head[j], head[i], (w) => {
      const set = i % 2 ? [one(w / 2, 14.05, 1.3, { ...slit, w: 0.36 })] : []
      wall(k, w, 13.3, level(w, 16.5), waterRed, set.map(lateHole))
      for (const o of set) lateLight(k, o, waterRed)
      courtString(k, w, 15.85, [], { h: 0.2, out: 0.11, tint: courtWorn })
      courtString(k, w, 16.46, [], { h: 0.13, out: 0.12, tint: lateStone })
    })
  }
  aloft(k, site, waterDatum, () => {
    const eave = ring(1.6),
      bell = ring(1.42),
      tip = 21.4
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8,
        w = Math.hypot(eave[j][0] - eave[i][0], eave[j][1] - eave[i][1]),
        n = Math.hypot(bell[j][0] - bell[i][0], bell[j][1] - bell[i][1])
      const slate = 'slate:#b5b7af'
      sheet(k, lift(eave[j], 16.5), lift(eave[i], 16.5), lift(bell[i], 17.15), lift(bell[j], 17.15), slate, [
        [0, 0],
        [w, 0],
        [(w + n) / 2, 0.75],
        [(w - n) / 2, 0.75],
      ])
      k.tri(lift(bell[j], 17.15), lift(bell[i], 17.15), [x, tip, z], slate, [
        [(w - n) / 2, 0.75],
        [(w + n) / 2, 0.75],
        [w / 2, 4.9],
      ])
      k.rod(...lift(bell[i], 17.17), x, tip, z, 0.028, '#81847f', 4)
      // Underside of the eaves.
      k.tri(lift(eave[i], 16.5), lift(eave[j], 16.5), [x, 16.5, z], courtWorn)
    }
    // Lead cap, ball and vane.
    k.cyl(x, tip + 0.02, z, 0.06, 0.16, 0.5, courtLead, 8)
    k.ball(x, tip + 0.36, z, 0.11, 0.11, 0.11, courtLead)
    const iron = 'enamel:#2a2c2e'
    k.rod(x, tip + 0.3, z, x, tip + 2.05, z, 0.022, iron, 5)
    for (const [y, l] of [
      [0.85, 0.3],
      [1.12, 0.22],
    ])
      for (const [u, v] of [
        [1, 0],
        [0, 1],
      ])
        k.rod(x - u * l, tip + y, z - v * l, x + u * l, tip + y, z + v * l, 0.012, iron, 4)
    k.box(x - 0.12, tip + 1.62, z, 0.5, 0.05, 0.02, iron, 0, 0.5, 0)
    k.box(x + 0.12, tip + 1.68, z - 0.07, 0.26, 0.24, 0.02, iron, 0, 0.5, 0)
  })
}

/** Tall stack across the ridge, with a stone band and a row of pale pots. */
export function waterStack(k: Kit, x: number, z: number, yaw: number, size: number, deep: number, top: number) {
  lateStack(k, x, z, 10, top, {
    size,
    deep,
    yaw,
    tint: waterRed,
    dark: waterDark,
    band: 11.95,
    pots: Math.max(2, Math.round(Math.max(size, deep) / 0.36)),
    potHigh: 0.41,
    pot: '#e8c690',
  })
  // A thin weathering overhangs the darker, corbelled brick cap.
  k.box(x, top + 0.025, z, size + 0.33, 0.085, deep + 0.33, 'portland:#d7c4a4', 0, yaw)
}
