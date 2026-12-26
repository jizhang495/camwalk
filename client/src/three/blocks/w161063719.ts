import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cloisterWalks } from '../regional/jesusCloister'
import { archway, archwayDeep, archwayHole, type Archway } from '../regional/jesusDoors'
import { passagePlaster, passageRoom, type Room } from '../regional/jesusPassage'
import { passages } from '../regional/jesusPassagePlan'
import {
  along,
  both,
  collegeShift,
  copingTop,
  courtEdge,
  courtHole,
  courtLead,
  courtLight,
  courtParapet,
  courtPipe,
  courtQuoins,
  courtRoof,
  courtStone,
  courtString,
  courtWall,
  courtWorn,
  level,
  lift,
  lodgeBrown,
  openLeaf,
  overhead,
  parapetString,
  plinthCourse,
  sheet,
  stepParapet,
  tudorBrown,
  tudorPatch,
  wall,
  type CourtLight,
} from '../regional/jesusWork'
import type { BuildingDetail } from './types'

// Hall of Jesus College, rebuilt about 1500 over the buttery, with an oriel
// restored in 1871 on the side to Pump Court. It draws the four walks of the
// cloister as well, because they stand outside every outline.
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
// https://commons.wikimedia.org/wiki/File:Cambridge._Jesus_College,_Bird's_Eye_View_(3611517396).jpg
// The laser survey gives the ridge and the eaves. The Royal Commission lists
// the windows, the oriel and the timber cupola with its bell of 1709. No
// photograph of either long side was found, so sills, widths, gable steps and
// the size of the cupola are estimates.
const ridge = 12.7,
  eave = 10.18,
  plaster = 'plaster:#ddd5c3'
/** The dark entry at the east end leads from the cloister to Pump Court. */
const entry: Room = { half: 0.84, high: 2.72, wall: passagePlaster }
const bays = Array.from({ length: 6 }, (_, i) => 1.94 + 3.88 * i)
const tall = (x: number): CourtLight => ({
  x,
  sill: 5.5,
  h: 3.5,
  w: 1.3,
  arch: true,
  hood: 'stone',
  rise: 0.42,
  leaded: true,
  panes: [4, 13],
})
/** Two pierced spandrels over the lights, dark against the stone. */
function eyelets(k: Kit, o: CourtLight) {
  const w = o.w ?? 1,
    n = o.lights ?? 2
  for (let i = 1; i < n; i++) {
    const x = o.x - w / 2 + (i * w) / n,
      y = o.sill + o.h - 0.2
    for (const s of both)
      k.tri(
        [x + s * 0.05, y - 0.1, -0.075],
        [x + (s > 0 ? 0.2 : -0.05), y + (s > 0 ? 0.05 : 0.07), -0.075],
        [x + (s > 0 ? 0.05 : -0.2), y + (s > 0 ? 0.07 : 0.05), -0.075],
        '#3c3a34'
      )
  }
}

function cloisterFront(k: Kit, b: Feature, p: Vec2, q: Vec2): number {
  let sill = 0
  courtEdge(k, b, p, q, (w, base, step) => {
    // The bay of the dais has the largest window.
    const lights: CourtLight[] = [
      ...bays.slice(0, 5).map(tall),
      { ...tall(bays[5] - 0.1), w: 1.95, lights: 3, sill: 4.45, h: 4.6, transoms: [2.1] },
    ]
    const doors: Archway[] = [2.6, 21.7].map((x) => ({ x, half: 0.62, spring: 1.7, rise: 0.46, jamb: 0.24 })),
      holes = doors.map((d) => archwayHole(d, base))
    doors[1].room = entry
    sill = step(doors[1].x)
    courtWall(k, w, base, level(w, 3.6), plaster, [], holes, holes.slice(1))
    for (const d of doors) archway(k, d, base, step(d.x), plaster)
    courtWall(k, w, 3.6, level(w, parapetString), tudorBrown, lights)
    for (const o of lights) eyelets(k, o)
    courtParapet(k, w, { brick: tudorPatch })
    for (let i = 1; i < 6; i++) courtPipe(k, 3.88 * i, 4)
  })
  return sill
}

function pumpFront(k: Kit, b: Feature, p: Vec2, q: Vec2) {
  courtEdge(k, b, p, q, (w, base) => {
    const lights = Array.from({ length: 5 }, (_, i) => tall(1.94 + 3.88 * i)),
      low = lights.map(({ x }): CourtLight => ({ x, sill: 1.35, h: 1.2, lights: 1, w: 0.55 }))
    courtWall(k, w, base, level(w, parapetString), lodgeBrown, [...low, ...lights])
    for (const o of lights) eyelets(k, o)
    plinthCourse(k, w, base, [], 0.8)
    courtString(k, w, 4.6)
    for (let i = 1; i < 5; i++) courtPipe(k, 3.88 * i, base)
  })
}

/** Three-sided window of the high table, on a plain square foot of brick. */
function oriel(k: Kit, b: Feature, right: Vec2, left: Vec2): number {
  let sill = 0
  const shelf = 4.55,
    crown = 9.5
  // Seen from Pump Court the east corner is on the left.
  courtEdge(k, b, right, left, (w, base, step) => {
    const door: Archway = {
      x: 1.5,
      half: 0.55,
      spring: 1.7,
      rise: 0.42,
      jamb: 0.22,
      room: entry,
      gates: true,
    }
    const hole = archwayHole(door, base)
    sill = step(door.x)
    wall(openLeaf(k, w, [hole]), w, base, level(w, shelf), lodgeBrown, [hole])
    archway(k, door, base, step(door.x), lodgeBrown)
    plinthCourse(k, w, base, [[door.x - 0.77, door.x + 0.77]], 0.8)
    courtString(k, w, shelf)
    courtQuoins(k, w, -1, 0.85, shelf - 0.1)
  })
  courtEdge(k, b, left, [left[0], left[1] + 0.6], (w, base) => {
    wall(k, w, base, level(w, shelf), lodgeBrown)
    plinthCourse(k, w, base, [], 0.8)
    courtString(k, w, shelf)
  })
  const ring: Vec2[] = [
    [right[0], right[1] + 0.55],
    along(right, left, 0.62),
    along(left, right, 0.62),
    [left[0], left[1] + 0.55],
  ]
  for (let i = 1; i < 4; i++)
    courtEdge(k, b, ring[i - 1], ring[i], (w) => {
      const lights = i === 2 ? 2 : 1,
        o: CourtLight = {
          x: w / 2,
          sill: shelf + 0.5,
          h: 3.75,
          w: i === 2 ? w - 0.62 : w - 0.42,
          lights,
          jamb: 0.13,
          rise: 0.34,
          arch: true,
          hood: 'none',
          leaded: true,
          panes: [i === 2 ? 5 : 3, 13],
          transoms: [1.75],
        }
      wall(k, w, shelf, level(w, crown), courtStone, [courtHole(o)])
      courtLight(k, o, courtStone)
      if (i === 2) eyelets(k, o)
      courtString(k, w, shelf + 0.18, [], { h: 0.16, out: 0.1 })
      courtString(k, w, crown, [], { h: 0.18, out: 0.14 })
      const m = w / 2,
        half: Vec2[] =
          i === 2
            ? [
                [0, 10.35],
                [0.34, 10.35],
                [0.34, 10],
                [0.82, 10],
                [0.82, 10.35],
                [m, 10.35],
              ]
            : [
                [0, 10.35],
                [0.2, 10.35],
                [0.2, 10],
                [m, 10],
              ]
      stepParapet(k, crown, [...half, ...half.map(([x, y]): Vec2 => [w - x, y]).reverse()], {
        brick: courtStone,
        thick: 0.24,
        string: false,
        low: 9.6,
      })
      for (const x of [0, w]) k.cyl(x, (shelf + crown) / 2, 0, 0.09, 0.09, crown - shelf, courtStone, 8)
    })
  overhead(k, b, () => {
    // The sloping stone shelf, then the lead behind the battlements.
    const [r, s, t, l] = ring.map((v) => lift(v, shelf + 0.12))
    k.tri(lift(right, shelf + 0.04), s, r, courtWorn)
    k.tri(lift(left, shelf + 0.04), l, t, courtWorn)
    const [e, f, g, h] = ring.map((v) => lift(v, 9.85))
    sheet(k, e, f, g, h, courtLead)
  })
  return sill
}

/** Stepped brick gable at each end of the roof, above the ranges beside it. */
function gable(k: Kit, b: Feature, p: Vec2, q: Vec2) {
  courtEdge(k, b, p, q, (w) => {
    const run = (w / 2 - 0.62) / 5,
      half: Vec2[] = []
    for (let i = 0; i < 6; i++) {
      const y = copingTop + 0.12 + i * 0.52
      half.push([i ? (i - 1) * run + run : 0, y])
      if (i < 5) half.push([(i + 1) * run, y])
    }
    half.push([w / 2, copingTop + 0.12 + 5 * 0.52])
    stepParapet(k, parapetString, [...half, ...half.map(([x, y]): Vec2 => [w - x, y]).reverse()], {
      brick: tudorPatch,
      low: 9.7,
      string: false,
    })
  })
}

/** Octagonal timber cupola under a leaded ogee. */
function cupola(k: Kit, b: Feature, x: number, z: number) {
  const white = 'matte:#d8d3c4',
    dark = '#2b2d2d',
    foot = ridge - 0.5
  overhead(k, b, () =>
    k.at(x, 0, z, 0.02, () => {
      k.box(0, foot + 0.4, 0, 1.75, 1.1, 1.75, courtLead)
      k.box(0, foot + 0.98, 0, 1.95, 0.09, 1.95, white)
      const y = foot + 1.02
      k.cyl(0, y + 0.25, 0, 0.84, 0.84, 0.5, white, 8, 0, Math.PI / 8)
      k.cyl(0, y + 1.1, 0, 0.66, 0.66, 1.3, dark, 8, 0, Math.PI / 8)
      for (let i = 0; i < 8; i++) {
        const t = (i * Math.PI) / 4,
          side = 0.84 * 2 * Math.sin(Math.PI / 8)
        // Posts on the angles, louvres between them.
        k.cyl(
          0.8 * Math.cos(t + Math.PI / 8),
          y + 1.1,
          0.8 * Math.sin(t + Math.PI / 8),
          0.07,
          0.07,
          1.3,
          white,
          6
        )
        k.at(0, 0, 0, t, () => {
          for (let j = 0; j < 5; j++)
            k.box(0, y + 0.66 + j * 0.19, 0.69, side - 0.12, 0.03, 0.16, '#8c8a80', 0.6)
          k.box(0, y + 1.66, 0.74, side, 0.2, 0.08, white)
        })
      }
      k.cyl(0, y + 1.81, 0, 0.98, 0.9, 0.13, white, 8, 0, Math.PI / 8)
      // The ogee of lead in short lifts.
      const line: Vec2[] = [
        [0.94, 1.87],
        [0.9, 2.06],
        [0.78, 2.28],
        [0.56, 2.48],
        [0.35, 2.64],
        [0.2, 2.84],
        [0.1, 3.1],
        [0.05, 3.32],
      ]
      for (let i = 1; i < line.length; i++) {
        const [r, a] = line[i - 1],
          [s, c] = line[i]
        k.cyl(0, y + (a + c) / 2, 0, s, r, c - a + 0.004, courtLead, 8, 0, Math.PI / 8)
      }
      k.ball(0, y + 3.38, 0, 0.09, 0.09, 0.09, 'metal:#d9b04c')
      k.rod(0, y + 3.4, 0, 0, y + 4.05, 0, 0.016, '#2a2c2c', 5)
      k.box(0.14, y + 3.86, 0, 0.36, 0.13, 0.012, 'metal:#d9b04c')
    })
  )
}

export default {
  id: 'w161063719',
  name: 'Hall, Jesus College',
  aliases: ['Cloister Court', 'Jesus College Hall', 'Pump Court'],
  partOf: 'w161063724',
  // From Pump Court.
  view: [432, -613, 440.5, -597.4, 6],
  wall: tudorBrown,
  mass: (k, b) => {
    const p = b.points,
      north: Vec2 = [p[1][0], p[3][1]]
    const south = cloisterFront(k, b, p[5], p[0])
    pumpFront(k, b, p[3], p[4])
    const sill = oriel(k, b, p[1], p[2])
    passageRoom(k, passages.entry, collegeShift(b), [archwayDeep, archwayDeep], entry, [south, sill], {
      beam: undefined,
      ceiling: passagePlaster,
    })
    // One parapet runs behind the oriel to the east gable.
    courtEdge(k, b, north, p[4], (w) => courtParapet(k, w, { brick: tudorPatch }))
    gable(k, b, p[0], p[1])
    gable(k, b, p[4], p[5])
    overhead(k, b, () => courtRoof(k, [p[5], p[0], north, p[4]], ridge, { eave, inset: 0.2 }))
    cupola(k, b, 431.7, -592.9)
    cloisterWalks(k, b)
    return true
  },
} satisfies BuildingDetail
