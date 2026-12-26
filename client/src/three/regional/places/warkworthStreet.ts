import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { gauged } from '../bridgeLaneParts'
import { cornerKerb } from '../cornerKerb'
import { kerbside } from '../kerbside'
import { plate } from '../magdaleneRiver'
import { rails } from '../oldMaltings'
import { bush } from '../orchardPlants'
import type { Place } from '../placePainters'
import { along, gardenWall, pave } from '../placeParts'
import { outline } from '../quaysideParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { block, darkGlass, scanOf, tinted } from '../tramYardParts'
import { along as wall } from '../wallFrame'
import {
  bollards,
  cornerRail,
  doorShrub,
  gardenFence,
  gardenGate,
  gardenWalls,
  gatePiers,
  guest,
  guestFence,
  guestShrubs,
  lamp,
  north,
  rows,
  south,
  stairs,
  terraceHomes,
  yard,
} from '../warkworthPlan'
import { bays, bikes, cars, corners, kerbs, laburnum, lines, mouths, street } from './plans/warkworthStreet'
import { bikes as drawBikes, parked } from '../parkerFurniture'

// The road of Warkworth Street and what the kit for homes lacks on its two terraces: the walls
// beside the steps, basement windows below the bays and the red brickwork of No. 12.
// https://www.geograph.org.uk/photo/7533278 (5 July 2023), No. 12 and its neighbours
// https://www.geograph.org.uk/photo/7769605 (8 May 2024), steps, walls and railings
// https://www.geograph.org.uk/photo/6248583 (27 August 2019), No. 21 and the name of the street
// https://www.geograph.org.uk/photo/710694 (22 February 2008), No. 42 and the other name
const edges = kerbs[street]
const open = { [-1]: kerbOf(edges[-1], mouths[-1], []), 1: kerbOf(edges[1], mouths[1], []) }
const red = 'clay:#96553f',
  white = 'enamel:#ece9df',
  green = 'enamel:#1d5c4b',
  oldBrick = 'gault:#a99c80'
const levels = new Map<string, number>()
function levelOf(id: string) {
  let y = levels.get(id)
  if (y === undefined) levels.set(id, (y = foundationLevel(region.buildings.find((f) => f.id === id)!)))
  return y
}

/** Steps between rendered walls, a pier at their foot, and the basement window of each bay. */
function* fronts(k: Kit) {
  for (const { row, i, door, bay } of terraceHomes) {
    const { f, id, wall: back } = row
    rigid(k, levelOf(id), () =>
      wall(k, f.map([0, back]), f.map([f.w, back]), () => {
        const tint = (i * 5 + row.doors.length) % 7 === 2 ? 'render:#c9bd9f' : 'render:#e9e5da'
        for (const s of [-1, 1]) {
          const x = door + s * stairs.side
          for (let j = 0; j < 4; j++) {
            const top = stairs.floor + 0.12 - j * 0.27
            k.box(x, top / 2 - 0.15, 0.22 + j * 0.44, stairs.thick, top + 0.3, 0.45, tint)
          }
          // Its top slopes with the steps.
          const slope = Math.atan2(0.27, 0.44),
            long = 1.8 / Math.cos(slope)
          k.box(x, stairs.floor - 0.27, 0.9, stairs.thick + 0.02, 0.42, long, tint, slope)
          k.box(x, stairs.floor - 0.02, 0.9, stairs.thick + 0.08, 0.06, long, tint, slope)
          k.box(x, 0.42, stairs.out - 0.13, 0.27, 1.35, 0.27, tint)
          k.box(x, 1.12, stairs.out - 0.13, 0.35, 0.09, 0.35, tint)
        }
        // Two sashes low in the front of the bay.
        k.box(bay, 0.42, 0.803, 1.02, 0.62, 0.03, white)
        k.box(bay, 0.42, 0.812, 0.9, 0.5, 0.03, darkGlass)
        k.box(bay, 0.42, 0.82, 0.05, 0.5, 0.034, white)
        k.box(bay, 0.08, 0.84, 1.1, 0.06, 0.12, white)
      })
    )
    if (i % 5 === 4) yield
  }
}

/** Red pilasters, courses, hoods and the arched window in the gable of No. 12. */
function centrepiece(k: Kit) {
  const { l, w, row, door, bay } = terraceHomes[11],
    eaves = row.high,
    top = 13.8
  const course = (x: number, y: number, wide: number, high = 0.13) => block(k, x, y, 0.006, wide, high, 0.035, red)
  rigid(k, levelOf(row.id), () =>
    wall(k, row.f.map([l, row.wall]), row.f.map([l + w, row.wall]), () => {
      const [d, b] = [door - l, bay - l]
      // Toothed strips at both party walls, from the ground to the gable.
      for (const s of [-1, 1])
        for (let i = 0; i < 46; i++) {
          const wide = i % 2 ? 0.27 : 0.4
          block(k, w / 2 + s * (w / 2 - wide / 2 - 0.05), i * 0.23 + 0.115, 0.006, wide, 0.23, 0.035, red)
        }
      const [from, to] = [0.42, w - 0.42]
      course((from + to) / 2, 5.62, to - from)
      // Courses that rise over the windows of the first floor.
      const hoods = [b, d].map((x) => ({ x, sill: 6.4, w: 1.5, h: 1.68, arch: 0.17 }))
      const stops = [from, hoods[0].x - 0.75, hoods[0].x + 0.75, hoods[1].x - 0.75, hoods[1].x + 0.75, to]
      for (let i = 0; i < 6; i += 2) if (stops[i + 1] - stops[i] > 0.05) course((stops[i] + stops[i + 1]) / 2, 7.95, stops[i + 1] - stops[i])
      k.at(0, 0, 0.022, 0, () => {
        tinted(k, red, (tint) => {
          for (const hood of hoods) gauged(k, hood, tint, 0.14)
          gauged(k, { x: d, sill: 1.3, w: 1.45, h: 3.12, arch: 0.2 }, tint, 0.24)
        })
      })
      // Gable: a course at its foot, one at the window and two along the verges.
      course(w / 2, eaves - 0.1, w - 0.3)
      k.box(w / 2, eaves + 0.05, 0.05, w - 0.5, 0.07, 0.1, 'stone:#c2b596')
      course(w / 2, 10.27, hoods[1].x - hoods[0].x - 1.36)
      const rise = top - eaves - 0.1,
        slant = Math.atan2(rise, w / 2),
        light = { x: w / 2, sill: 11.35, w: 0.66, h: 0.94, arch: 0.33 }
      const half = (y: number) => ((top - y) / rise) * (w / 2) - 0.5
      for (const s of [-1, 1]) {
        const reach = half(light.sill + 0.61)
        course(w / 2 + (s * (reach + 0.42)) / 2, light.sill + 0.61, reach - 0.42)
        for (const [drop, high] of [
          [0.42, 0.14],
          [0.72, 0.07],
        ]) {
          const long = Math.hypot(rise - drop, ((rise - drop) / rise) * (w / 2)) - 0.1,
            x = ((rise - drop) / rise) * (w / 4)
          k.at(w / 2 + s * x, eaves + 0.1 + (rise - drop) / 2, 0.012, 0, () =>
            k.box(0, 0, 0, long, high, 0.035, scanOf(red), 0, 0, -s * slant)
          )
        }
      }
      // Red bricks at the crown and the feet of its pale arch
      block(k, w / 2, light.sill + 1.12, 0.006, 0.17, 0.3, 0.05, red)
      for (const s of [-1, 1]) block(k, w / 2 + s * 0.44, light.sill + 0.69, 0.006, 0.22, 0.15, 0.045, red)
      plate(k, outline(light), [], white, 0.03)
      plate(k, outline({ ...light, sill: light.sill + 0.06, w: 0.54, h: 0.82, arch: 0.27 }), [], darkGlass, 0.036)
            k.box(w / 2, light.sill - 0.04, 0.06, 0.82, 0.09, 0.14, 'stone:#cfc4ad')
    })
  )
}

/** Name of the street in white letters on two dark plates, between the roof of the bay and the sill above it. */
function name(k: Kit, id: string, a: Vec2, b: Vec2, x: number, y: number) {
  rigid(k, levelOf(id), () =>
    wall(k, a, b, () => {
      const style = { font: 'Arial,sans-serif', border: false, height: 0.72, weight: 700, pixelsPerMetre: 240 }
      k.sign(x, y, 0.03, 1.55, 0.21, 'WARKWORTH', '#26282a', '#e9e7e0', 0, style)
      k.sign(x + 0.12, y - 0.24, 0.03, 1, 0.21, 'STREET', '#26282a', '#e9e7e0', 0, style)
    })
  )
}

/** Former gas lamp: a fluted green post with a square lantern. */
function gasLamp(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.5, () => {
      k.cyl(0, 0.35, 0, 0.075, 0.1, 0.75, green, 10)
      k.cyl(0, 0.75, 0, 0.1, 0.1, 0.06, green, 10)
      k.cyl(0, 1.6, 0, 0.042, 0.06, 1.7, green, 10)
      k.cyl(0, 2.46, 0, 0.08, 0.045, 0.1, green, 10)
      k.box(0, 2.3, 0, 0.62, 0.03, 0.03, green)
      k.cyl(0, 2.82, 0, 0.21, 0.11, 0.5, '#cfd3c4', 4, 0, Math.PI / 4)
      for (const s of [-1, 1])
        for (const t of [-1, 1]) k.rod(s * 0.078, 2.56, t * 0.078, s * 0.15, 3.08, t * 0.15, 0.012, green, 4)
      k.cyl(0, 3.17, 0, 0.05, 0.25, 0.18, green, 4, 0, Math.PI / 4)
      k.cyl(0, 3.33, 0, 0.02, 0.06, 0.16, green, 6)
    })
  )
}

const quad = (f: typeof north, l: number, near: number, r: number, far: number): Vec2[] =>
  ([[l, near], [r, near], [r, far], [l, far]] as Vec2[]).map((p) => f.map(p))

/** Ground between the kerbs at the mouth of Mud Lane */
const apron: Vec2[] = [
  [831.6, -54.4],
  [839.4, -61.4],
  [843.4, -60.6],
  [846, -66],
  [842.2, -72.6],
  [838.9, -66.8],
  [833.4, -69.4],
  [831.4, -71.9],
  [829.2, -72.6],
  [831.2, -67.6],
  [826.9, -59.2],
]

export default {
  ribbon(k, f, index, section) {
    if (!index) kerbMarks(k, f.id, edges, lines, bays, open)
    kerbside(k, f, index, section, -1, open[-1])
    kerbside(k, f, index, section, 1, open[1])
  },
  *paint(k) {
    // Paving of both rows of areas, of Warkworth House and round the new houses at the corner.
    const slabs = 'flags:#b3ada0',
      tarmac = 'asphalt:#aeaaa2'
    // They start at the walls along the pavement, which are not parallel to the map's outlines.
    const area = (f: typeof north, l: number, first: number, r: number, last: number, far: number) =>
      pave(
        k,
        (
          [
            [l, first],
            [r, last],
            [r, far],
            [l, far],
          ] as Vec2[]
        ).map((p) => f.map(p)),
        0.012,
        slabs
      )
    area(north, -0.4, -1.67, north.w + 0.4, -0.38, 1.25)
    yield
    area(south, 0.05, 0.45, south.w + 0.4, 0.95, 2.85)
    pave(k, quad(south, south.w + 0.05, 0.6, south.w + 2.2, 11), 0.008, tarmac)
    pave(k, quad(guest.f, 0, -1.6, 23.1, 1.25), 0.012, slabs)
    pave(k, quad(guest.f, 20.6, 0.4, 23.1, 13.6), 0.011, slabs)
    pave(
      k,
      ([[2, 4.3], [23.4, 4.3], [23.4, 6.2], [20, 6], [16.25, 6], [16.25, 8.3], [11.3, 8.3], [11.3, 5.6], [2, 5.35]] as Vec2[]).map((p) =>
        yard.map(p)
      ),
      0.008,
      tarmac
    )
    pave(k, quad(yard, 22.35, 13.5, 24.4, 17.8), 0.008, tarmac)
    pave(k, apron, -0.015, tarmac)
    for (const corner of corners) cornerKerb(k, corner)
    pave(k, quad(yard, 19.95, 6.2, 23.1, 13.4), 0.014, '#5b4d3c')
    yield
    yield* fronts(k)
    centrepiece(k)
    yield
    name(k, rows[0].id, north.map([0, 1.2]), north.map([north.w, 1.2]), north.w - 1.15, 5.41)
    name(k, rows[1].id, south.map([0, 2.8]), south.map([south.w, 2.8]), south.w - 0.95, 5.41)

    // Low wall of Warkworth House, with shrubs behind it.
    for (const line of guestFence)
      gardenWall(k, line.map((p) => guest.f.map(p)), 0.62, scanOf('gault:#a99f88'), 'stone:#b9ad99', 0.24)
    for (const [s, d, high, wide] of guestShrubs) {
      const [x, z] = guest.f.map([s, d])
      bush(k, x, z, high, wide, ['#4f6d38', '#64824a', '#3f5a2f'])
    }
    yield
    // Garden walls of the Old Maltings and No. 43, their gate, piers and boards.
    for (const { line, high } of gardenWalls)
      gardenWall(k, line, high, scanOf(oldBrick), scanOf('gault:#96886e'), 0.23)
    for (const [i, [x, z]] of gatePiers.entries())
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, Math.atan2(23.1, 14.2), () => {
          k.box(0, i ? 1.25 : 1.1, 0, 0.42, i ? 2.7 : 2.4, 0.42, scanOf('gault:#cdb28f'))
          k.box(0, i ? 2.62 : 2.32, 0, 0.5, 0.08, 0.5, 'stone:#cfc7b6')
        })
      )
    along(k, gardenGate, 1.2, (size) => {
      k.box(0, 1, 0, size - 0.06, 1.95, 0.05, green)
      for (let i = -3; i <= 3; i++) k.box((i / 7) * size, 1, 0, 0.014, 1.93, 0.06, '#16463a')
    })
    along(k, gardenFence, 1.8, (size) => {
      const n = Math.max(1, Math.round(size / 0.13))
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * size, 0.92, 0, 0.12, 1.82, 0.022, 'matte:#a99f8b')
      k.box(-size / 2, 0.95, 0, 0.09, 1.95, 0.09, 'matte:#9b917d')
    })
    yield
    // White railings and clipped shrubs at the corner, and the round one beside the door.
    for (let i = 1; i < cornerRail.length; i++) {
      const [a, b] = [cornerRail[i - 1], cornerRail[i]]
      rigid(k, k.ground((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), () => wall(k, a, b, (w) => rails(k, w, 0, 1.08, white, 0.12, false)))
    }
    for (const [s, d, high, wide] of [
      [20.9, 8.2, 1, 1.1],
      [22, 8.6, 1.05, 1.2],
      [22.75, 9.8, 0.95, 0.9],
      [22.8, 11.4, 1, 0.9],
      [22.8, 12.7, 0.95, 0.8],
      [...doorShrub, 1.7, 1.6],
    ]) {
      const [x, z] = yard.map([s, d])
      bush(k, x, z, high, wide, ['#3f6b35', '#4f7d40', '#33582b'])
    }
    bush(k, ...laburnum, ['#6b8a3d', '#7f9c48', '#59772f'], 1, '#d8bf3a')
    yield
    parked(k, cars)
    drawBikes(k, bikes)
    yield
    gasLamp(k, lamp)
    for (const [x, z] of bollards)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, 0, () => {
          k.cyl(0, 0.46, 0, 0.05, 0.065, 1, 'metal:#2b2c2d', 10)
          k.cyl(0, 0.97, 0, 0.03, 0.055, 0.05, 'metal:#2b2c2d', 10)
        })
      )
  },
} satisfies Place
