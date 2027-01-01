import type { Kit } from '../kit'
import { endWall } from '../regional/goughWayParts'
import { panel } from '../regional/hughesHall'
import { sheet, type P3 } from '../regional/placeParts'
import { buff as brick } from '../regional/wolfsonCourtEastParts'
import { fieldWall } from '../regional/wolfsonFieldParts'
import { cap, deck, frame, from, lead, metal, pipe, range, shell, stone } from '../regional/wolfsonParts'
import type { BuildingDetail } from './types'

// S, T and V Blocks round the Western Field of Wolfson College, by Brewer Smith and Brewer in
// the 1990s. Three storeys of rooms, with an octagon over the crossing of the ranges.
// Seen: the corner of the court with its door, both walls beside it and the octagon in a
// photograph of 21 July 2000 and in the college guide of 2025, which also has the corner of T
// and V towards Fuchs House and a plan with the letters.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=17
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3851-1024x683.jpg
// https://www.cambridge2000.com/cambridge2000/html/0007/P7211799.html
// https://www.wolfson.cam.ac.uk/sites/default/files/2025-08/wolfson_accommodation_guide_2025-2026.pdf
// Seen: the west end of S Block above the garden wall of a new house in Pearce Close, 2025.
// https://www.rightmove.co.uk/properties/162067718
// Measured: eaves 9.1 m, ridges 10.3 m, gables, octagon. Environment Agency lidar, December 2019.
// Estimated: bays of the north and west sides and the other two ends.
const [h, storey, ridge] = [9.2, 2.7, 10.35]
const bays = { h, storey }

/** Glazed octagon on a brick foot, a lead roof with a small lantern, and a vane. */
function octagon(k: Kit) {
  const side = 2.05,
    out = side * 1.2071,
    foot = 10.5,
    top = 13.1
  const ring = (r: number, y: number, i: number): P3 => {
    const a = ((i - 0.5) * Math.PI) / 4
    return [r * Math.sin(a), y, r * Math.cos(a)]
  }
  for (let i = 0; i < 8; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      k.box(0, (foot + h) / 2, out - 0.15, side, foot - h, 0.3, brick)
      panel(k, -side / 2, side / 2, foot, top, out - 0.1, 'glass:#87979c')
      for (const y of [foot + 0.08, top - 0.12]) k.box(0, y, out - 0.06, side, 0.24, 0.2, stone)
      for (const x of [-0.94, -0.32, 0.32, 0.94])
        k.box(x, (foot + top) / 2, out - 0.04, 0.16, top - foot, 0.18, stone)
    })
    const [r, R] = [0.62, 2.9]
    sheet(k, [ring(R, top, i), ring(R, top, i + 1), ring(r, 14.95, i + 1), ring(r, 14.95, i)], metal)
    sheet(k, [ring(0.72, 16.2, i), ring(0.72, 16.2, i + 1), [0, 17.05, 0]], metal)
    k.rod(...ring(R + 0.018, top, i), ...ring(r + 0.01, 14.969, i), 0.018, lead, 4)
    k.rod(...ring(R, top, i), ...ring(R, top, i + 1), 0.056, lead, 5)
  }
  k.cyl(0, 15.02, 0, 0.72, 0.72, 0.16, lead, 8)
  k.cyl(0, 15.65, 0, 0.5, 0.5, 1.1, 'glass:#87979c', 8)
  for (let i = 0; i < 8; i++) {
    const [x, , z] = ring(0.54, 0, i)
    k.box(x, 15.65, z, 0.09, 1.1, 0.09, lead)
  }
  k.rod(0, 17, 0, 0, 18.3, 0, 0.03, frame, 5)
  // Two small pennants above a brass ball and the compass arms.
  k.ball(0, 17.279, 0, 0.104, 0.104, 0.104, 'metal:#b3873c')
  k.box(0, 17.537, 0, 1.318, 0.038, 0.038, frame)
  k.box(0, 17.537, 0, 0.038, 0.038, 1.318, frame)
  for (const [y, w] of [
    [18.204, 0.617],
    [17.757, 0.801],
  ]) {
    const finish = 'metal:#d0c7ae'
    k.box(-w * 0.37, y, 0, w * 0.74, 0.17, 0.039, finish)
    for (const side of [-1, 1]) {
      for (const z of [-0.018, 0.018]) {
        const a: P3 = [-w * 0.739, y, z],
          b: P3 = [-w, y + side * 0.085, z],
          c: P3 = [-w * 0.739, y + side * 0.085, z]
        if (z * side < 0) k.tri(a, b, c, finish)
        else k.tri(c, b, a, finish)
      }
    }
  }
}

const model: BuildingDetail = {
  id: 'w24620470',
  name: 'S, T and V Blocks, Wolfson College',
  partOf: 'w24620505',
  view: [-1206.5, 587.5, -1226, 599.5, 5],
  wall: brick,
  roof: metal,
  eaves: h,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 17) return false
    const wall =
      (letters: string, ...pipes: number[]) =>
      (w: number) => {
        range(k, w, letters, bays)
        for (const x of pipes) pipe(k, x * w, h, 0.32)
      }
    const plain = (w: number) => k.box(w / 2, h - 0.36, 0.06, w + 0.1, 0.72, 0.2, lead)
    const end = (w: number) => endWall(k, w, h, ridge, storey)
    shell(k, p, [-0.35, h], brick, [
      wall('wswws', 0.205),
      null,
      null,
      null,
      end,
      null,
      null,
      plain,
      plain,
      plain,
      wall('wwsww', 0.4),
      end,
      wall('wsw', 0.02),
      wall('wwswwsw', 0.29),
      wall('wsw'),
      end,
      wall('wsw'),
    ])
    // V faces across the lower lawn. The two entrances to T serve V as
    // well. Both are card-controlled, set just around the corner from the
    // longer walls. S adjoins R at the far end of the northern lawn.
    from(k, p[2], p[3], (w) => fieldWall(k, w, 1, { count: 5, bays: [0, 3], studies: [2], pipes: [2] }))
    from(k, p[3], p[4], (w) =>
      fieldWall(k, w, 4, { count: 7, bays: [], entry: 0, studies: [2, 4], pipes: [3, 5] })
    )
    from(k, p[5], p[6], (w) =>
      fieldWall(k, w, 7, { count: 7, bays: [], entry: 6, studies: [1, 4], pipes: [2, 4] })
    )
    from(k, p[6], p[7], (w) =>
      fieldWall(k, w, 3, { count: 10, bays: [2, 7], studies: [4, 8], pipes: [1, 5, 9] })
    )
    deck(k, p, h, metal)
    // X runs west along the north side of T Block, Z north from it.
    from(k, p[5], p[6], () => {
      const roof = { eaves: h + 0.02, ridge, finish: metal, wall: brick, over: 0.16, trim: lead }
      cap(k, [21.55, 34.85, -28.3, 35.2], 'z', { ...roof, hips: [0, 6.6] })
      cap(k, [0, 45.6, -12.35, 0], 'x', roof)
      cap(k, [28.2, 46.15, 21.85, 35.25], 'x', roof)
      k.at(28.2, 0, -6.2, 0, () => octagon(k))
    })
    return true
  },
}
export default model
