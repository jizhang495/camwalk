import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { brick, concrete, hood, slate } from '../regional/buckinghamCourt'
import { doorDepth, doorWall, lower, toward } from '../regional/buckinghamDecks'
import {
  carParkFront,
  flat,
  lawnFront,
  passageFront,
  rooflight,
  soldier,
  type Level,
} from '../regional/buckinghamRanges'
import { bush, gardenWall, pave } from '../regional/castleEndGround'
import { opening, panel, wall } from '../regional/magdaleneVillage'
import type { BuildingDetail } from './types'

// The south-east ranges of Buckingham Court: a higher bar over the car park
// and a lower one on the lawn, with the raised passage between them. The view
// of August 2000 shows this lawn front, its open corner and the car park door.
// Heights follow the 2022 surface. The higher bar ends two metres short of the
// mapped outline, where shrubs grow.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8092011.html
// https://commons.wikimedia.org/wiki/File:Magdalene_Cambridge_Buckingham_Court.jpg
// https://www.geograph.org.uk/photo/795466
export const low = { eaves: 5.1, ridge: 7 },
  high = { eaves: 7.38, ridge: 9.38 }
/** Balconies of the lower bar, then those of the higher bar above the passage. */
const garden: Level = { sill: 3.7, head: low.eaves, floor: 2.6, drip: 2.69 },
  first: Level = { sill: 3.37, head: 4.77, floor: 2.42, drip: 2.37 },
  top: Level = { sill: 6.05, head: high.eaves, floor: 5, drip: 5.04 }

/** The garage door under the passage, and the parapet of the passage above it. */
function carParkDoor(k: Kit, w: number, base: number) {
  const x = 0.03,
    wide = w - 0.24,
    head = 1.8
  panel(k, x, (base + head) / 2, -0.28, wide, head - base, '#1f1d1b', 0.8, 0.5)
  for (let i = 0; i <= 12; i++)
    k.box(x + (i / 12 - 0.5) * (wide - 0.04), (base + head) / 2, -0.262, 0.024, head - base, 0.03, '#141312')
  k.box(x + 0.1, (base + head) / 2, -0.25, 0.05, head - base, 0.05, '#282522')
  k.box(x + 0.02, base + 1.05, -0.22, 0.04, 0.12, 0.04, '#a5a39b')
  k.box(0, garden.sill + 0.02, -0.11, w, 0.075, 0.3, concrete)
  k.box(0, garden.drip, 0.018, w, 0.085, 0.05, '#8e959b')
  soldier(k, -w / 2, w / 2, garden.drip - 0.27)
}

const model: BuildingDetail = {
  id: 'w137992304',
  name: 'Buckingham Court south-east ranges',
  partOf: 'w137992302',
  view: [-181, -652.5, -186.3, -646.3, 2.8],
  wall: brick,
  roof: slate,
  eaves: low.eaves,
  roofRise: high.ridge - low.eaves,
  mass(k, site) {
    const [south, east, north, link, back, bar, joint, west] = site.points
    // The two bars and the link meet the end of the outline at these points.
    const [gate, start] = doorWall,
      end = toward(west, south, 20.9)
    const deck = lower - foundationLevel(site)

    // Lower bar: lawn, flight, passage and end
    lawnFront(k, site, east, north, low.eaves, garden, {
      open: 3,
      short: 1.5,
      ground: (x) => -0.2 + x * 0.022,
      bays: [
        { x: 9.5, s: -1 },
        { x: 12.9, s: 1 },
        { x: 20.8, s: -1 },
      ],
      pipes: [5.7, 17.2],
    })
    wall(
      k,
      site,
      start,
      east,
      low.eaves,
      brick,
      [opening(7.352, 1.5, garden.sill, low.eaves, 0.001)],
      (_, w, base) => {
        soldier(k, -w / 2, w / 2, garden.drip - 0.27)
        k.box(0.15 - w / 2, base + 0.62, 0.012, 0.17, 0.34, 0.02, '#d5d3cb')
        k.box(0.15 - w / 2, base + 0.62, 0.024, 0.1, 0.24, 0.01, '#23211f')
      }
    )
    wall(k, site, north, link, low.eaves, brick)
    passageFront(k, site, link, start, low.eaves, {
      deck,
      doors: [5.6, 13.6],
      strips: [2.6, 9.6, 17.4].map((x) => ({ x, w: 1.9 })),
      high: [4.2, 4.95],
    })
    hood(k, [east, north, link, start], low.eaves, low.ridge, 0.8)
    const pitchOf = (d: number) => low.eaves + 0.1 + ((d + 0.8) * (low.ridge - low.eaves - 0.1)) / 4.85
    rooflight(k, link, start, 4.2, 1.2, pitchOf)

    // Higher bar: car park, end, passage and the joint with the next range
    carParkFront(k, site, west, end, { eaves: high.eaves, first, strip: [6.2, 7.14] })
    wall(k, site, end, bar, high.eaves, brick, [], (_, w) => {
      soldier(k, -w / 2, w / 2, first.drip - 0.27)
      soldier(k, -w / 2, w / 2, top.drip - 0.27)
    })
    passageFront(k, site, bar, joint, high.eaves, {
      deck,
      doors: [6.2, 15.6],
      strips: [2, 9.4, 12.4, 18.9].map((x) => ({ x, w: 2.8 })),
      high: [4.32, 4.94],
      balconies: [
        { x: 1.75, s: 1 },
        { x: 9.2, s: -1 },
        { x: 12.6, s: 1 },
        { x: 19, s: -1 },
      ],
      upperLevel: top,
    })
    wall(k, site, joint, west, high.eaves, brick)
    hood(k, [west, end, bar, joint], high.eaves, high.ridge, 0.8)

    // The car park door closes the link. The passage runs on behind its parapet.
    wall(
      k,
      site,
      gate,
      start,
      garden.sill,
      brick,
      [opening(1.28, 2.21, k.scope === 'building' ? 0 : -0.6, 1.8, 0.3)],
      (_, w, base) => carParkDoor(k, w, base)
    )
    wall(k, site, bar, gate, garden.sill, brick, [], (_, w) => {
      k.box(0, garden.sill + 0.02, -0.11, w, 0.075, 0.3, concrete)
      soldier(k, -w / 2, w / 2, garden.drip - 0.27)
    })
    wall(
      k,
      site,
      toward(start, back, doorDepth),
      toward(gate, bar, doorDepth),
      garden.sill,
      brick,
      [],
      undefined,
      deck
    )
    flat(k, [gate, start, back, bar], deck, 'pavement:#c4bfb3')

    if (k.scope !== 'building') shrubs(k, south, end, bar, gate)
    return true
  },
}
export default model

/** A shrub bed fills the outline beyond the end of the higher bar. */
function shrubs(k: Kit, south: Vec2, end: Vec2, bar: Vec2, gate: Vec2) {
  pave(k, [south, gate, bar, end], 0.03, '#5f5040')
  gardenWall(k, [end, south, gate], { h: 0.22, depth: 0.2, tint: brick, cap: concrete, over: 0.03 })
  const at = (t: number, d: number): Vec2 => {
    const p = toward(south, gate, t)
    return toward(p, toward(end, bar, t), d)
  }
  for (const [t, d, r, h, seed] of [
    [1.1, 1.05, 0.95, 1.7, 11],
    [2.9, 1.15, 0.8, 1.2, 12],
    [4.7, 1, 0.95, 1.9, 13],
    [6.5, 1.1, 0.85, 1.3, 14],
  ])
    bush(k, ...at(t, d), r, h, seed)
}
