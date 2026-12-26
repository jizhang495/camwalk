import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge, slope, wall, type Site } from './gwydirParts'
import { flat } from './homeFinish'
import { backWall } from './sturtonYardHouse'
import {
  black,
  boards,
  drain,
  front,
  letterBox,
  oldTile,
  outer,
  outside,
  plainDoor,
  run,
  white,
  windowAt,
  yardDoor,
  type Item,
} from './sturtonYardParts'
import { block, link } from './sturtonYardPlan'

// The flat white block between No. 21 and the north range, with its tiled
// corner, and the low link behind it. Neither is on the map. The outline comes
// from the measured floor plan, the two sides to the yard from the letting
// brochures named in sturtonYardParts.ts. The court behind the link and its
// little store are known from the plan alone.
/** Slab of felted roof between two corners, just inside the faces of the walls. */
const level = (k: Kit, [u, v]: Vec2, [w, z]: Vec2, y: number) =>
  k.box((u + w) / 2, y - 0.06, (v + z) / 2, w - u - 0.02, 0.12, z - v - 0.02, '#5a5c5e')
/** Tiled corner of the block: its west side, and the eaves over its front. */
const tiled = { west: 34.75, north: 10.9, eaves: 2.16, high: 2.98 }

export function whiteBlock(k: Kit, s: Site) {
  const west = run('west', block.west, block.north, block.south)
  front(
    k,
    s,
    west,
    {
      eaves: block.top,
      items: [
        yardDoor(5.66, 6.54, 2.36, { hinge: -1 }),
        windowAt(6.66, 7.86, 1.24, 2.36),
        windowAt(9.1, 9.68, 1.2, 2.3, { parts: 1 }),
        windowAt(9.82, 10.4, 1.2, 2.3, { parts: 1 }),
        plainDoor(11, 11.56, 2.4, '#3b4a54', 1),
      ],
    },
    (x) => {
      const low = outside(s, west, 8)
      letterBox(k, x(6.86), low + 0.98)
      k.box(x(11.86), low + 1.42, 0.06, 0.2, 0.26, 0.1, '#33383b')
      // Deep black edge of the felt roof.
      const [a, b] = [x(block.north), x(block.south)]
      k.box((a + b) / 2, block.top - 0.02, 0.1, Math.abs(b - a), 0.2, 0.26, black)
    }
  )
  const south = run('south', block.south, block.west, tiled.west)
  front(
    k,
    s,
    south,
    {
      eaves: block.top + 0.12,
      foot: 0.3,
      items: [windowAt(32.72, 33.58, 1.02, 2.2, { sill: 'white' })],
    },
    (x) => {
      const low = outside(s, south, 33)
      for (const u of [33.86, 34.4]) k.box(x(u), 2.32, 0.01, 0.17, 0.15, 0.03, black)
      drain(k, x(31.52), low, block.top - 0.1)
      k.box(
        x((block.west + tiled.west) / 2),
        block.top + 0.14,
        -0.08,
        tiled.west - block.west + 0.06,
        0.09,
        0.32,
        black
      )
    }
  )
  // The parapet turns the corner and ends against the tiles.
  const step = run('east', tiled.west, tiled.north, block.south)
  front(k, s, step, { eaves: block.top + 0.12, coats: [white] })
  const back = run('north', block.south - 0.26, block.west, tiled.west)
  front(k, s, back, { eaves: block.top + 0.12, base: block.top - 0.1, coats: [white] })

  const corner = run('south', block.south, tiled.west, block.east)
  const door: Item = yardDoor(36.36, 37.3, 2.06, { hinge: 1 })
  front(
    k,
    s,
    corner,
    { eaves: tiled.eaves, foot: 0.3, items: [windowAt(35.42, 35.98, 1.36, 1.98, { parts: 1 }), door] },
    (x) => {
      const low = outside(s, corner, 35.5)
      drain(k, x(34.86), low, tiled.eaves - 0.1)
      letterBox(k, x(36.2), low + 1.12)
      k.box(x(36.2), 1.74, 0.06, 0.12, 0.2, 0.1, '#d8dad8')
      const [a, b] = [x(tiled.west), x(block.east)]
      k.box((a + b) / 2, tiled.eaves - 0.1, 0.12, b - a, 0.14, 0.24, black)
    }
  )
  slope(
    k,
    s,
    [
      [tiled.west, tiled.eaves - 0.06, block.south + 0.22],
      [block.east + 0.02, tiled.eaves - 0.06, block.south + 0.22],
      [block.east + 0.02, tiled.high, tiled.north],
      [tiled.west, tiled.high, tiled.north],
    ],
    oldTile,
    tiled.eaves
  )
  // Closes the high side of the tiles over the felt.
  const crest = run('north', tiled.north, tiled.west, block.east)
  front(k, s, crest, { eaves: tiled.high, base: block.top - 0.1, coats: [flat('#a4a9ab')] })

  const y = block.top + 0.06
  level(k, [block.west - 0.22, block.north], [tiled.west, block.south - 0.02], y)
  level(k, [tiled.west, block.north], [block.east, tiled.north], y)
}

/** Low link from the north range to the back of No. 21, and the small court behind it. */
export function backCourt(k: Kit, s: Site) {
  const wallEnd = backWall(link.north)
  const side = run('north', link.north, link.west, wallEnd)
  front(k, s, side, {
    eaves: link.top,
    items: [yardDoor(37.5, 38.35, 2.06), windowAt(35.4, 36.6, 1.1, 2.1)],
  })
  k.box((link.west + wallEnd) / 2, link.top - 0.02, link.north - 0.06, wallEnd - link.west, 0.18, 0.2, black)
  level(k, [link.west, link.north - 0.14], [link.east, link.south], link.top + 0.06)
  // Garden wall on the boundary, and a felted store against it.
  const bounds = [run('north', -0.06, link.west, backWall(0)), run('south', 0.16, link.west, backWall(0))]
  for (const r of bounds) wall(k, s, r.p, r.q, { tops: 2.5, bands: [[99, outer]], phase: r.from })
  k.box((link.west + backWall(0)) / 2, 2.53, 0.05, backWall(0) - link.west, 0.08, 0.3, '#8c8474')
  const store = { east: 37.7, south: 1.6, top: 2.25 }
  const face1 = run('south', store.south, link.west, store.east)
  front(k, s, face1, {
    eaves: store.top,
    coats: [white],
    items: [plainDoor(35.1, 35.9, 2, boards), plainDoor(36.5, 37.3, 2, boards)],
  })
  front(k, s, run('east', store.east, 0.16, store.south), { eaves: store.top, coats: [white] })
  level(k, [link.west, 0.16], [store.east + 0.1, store.south + 0.12], store.top + 0.04)
  onEdge(k, face1.p, face1.q, (w) => k.box(w / 2, store.top - 0.03, 0.07, w, 0.14, 0.12, black))
}
