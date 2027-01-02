import { courtHouses, nicholsonFlats } from '../../blocks/nicholsonFlats'
import { terrain, type Kit } from '../../kit'
import { roadStencil } from '../../roadStencil'
import { length, yawOf } from '../../streetPlan'
import { busMarking } from '../busMarking'
import { bin, busShelter, busStop } from '../huntingdonFurniture'
import { dashes, mark, twenty } from '../laidPavement'
import { signal } from '../madingleyFurniture'
import { blisters, stationsOf, stripe } from '../madingleyRoad'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { strip } from '../ruralParts'
import { paintYard } from '../yardParts'
import { at, axis, binAt, cabin, flags, grounds, heads, lamps, panels, yaw } from './plans/arburyCourts'

// Continue the western section as far as the arburyTracks ribbon.
// Hugh Venables, 31 July 2019, looking towards the city.
// https://www.geograph.org.uk/photo/6387298
// https://www.greatercambridge.org.uk/projects/arbury-road
// GCP 5020087/HW/GA/101, revision F. Use the current paths and stops.
// No old mini-roundabout at Mere Way or refuge at Walker Court.
// Estimate the paint, lamp positions and pedestrian crossing approaches.
const yellow = 'marking:#e7ca77'
const kerb = 'stone:#c7bfb3'
const stations = stationsOf(axis)
const first: Record<string, number> = { w1572011765: 0, w37632870: 1, w1572011569: 5, w70296988: 7 }
const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { point, d } = section
  const start = stations[first[f.id] + i]
  const end = start + d
  const draw = (l: number, r: number, tint: string, y: number, a: number, b: number) => {
    const t = Math.max(0, (a - start) / d),
      u = Math.min(1, (b - start) / d)
    if (t < u) strip(k, section, l, r, tint, y, t, u)
  }
  strip(k, section, -2.65, 2.65, 'asphalt:#878482', -0.008)
  for (const side of [-1, 1]) {
    const inner = side * 2.6,
      outer = side * 4.5
    draw(inner, outer, 'asphalt:#a76f68', -0.006, 0, 356.07)
    if (end > 356.07) draw(inner, outer, 'asphalt:#878482', -0.008, 356.07, 361)
    // The two long cycle ways use straight chords between the junctions.
    // Carry the walking surface out to their mapped edges on the bends.
    const walks =
      side < 0
        ? [
            [0, 50.35, 6.49],
            [59.96, 118.2, 6.79],
            [118.2, 235.73, 7.74],
            [235.73, 286.6, 8.08],
            [286.6, 345.64, 6.61],
          ]
        : [
            [10.34, 318.45, 7.37],
            [331.62, 360.41, 6.64],
          ]
    for (const [s, t, outerEdge] of walks) draw(outer, side * outerEdge, 'asphalt:#96908e', -0.015, s, t)
    const edges =
      side < 0
        ? [
            [0, 50.35],
            [60.02, 348.43],
            [351.51, 355.39],
          ]
        : [
            [10.34, 319.46],
            [332.02, 348.43],
            [351.51, 356.07],
          ]
    const [a, b] = side < 0 ? [103.5, 116.85] : [41.1, 54.4]
    for (const [s, t] of edges) {
      draw(inner, inner + side * 0.104, kerb, -0.002, s, t)
      draw(outer, outer + side * 0.13, kerb, -0.001, s, t)
      const until = side < 0 && s < 345.7 ? Math.min(t, 345.43) : t
      for (const [p, q] of [
        [s, Math.min(until, a)],
        [Math.max(s, b), until],
      ]) {
        for (const r of [0.17, 0.309]) draw(inner - side * r, inner - side * (r + 0.055), yellow, 0.002, p, q)
      }
    }
    for (const s of side < 0
      ? [11, 56.2, 147.5, 219.3, 289.1, 343.7]
      : [4.2, 76.4, 146.6, 221.2, 282.7, 325.8]) {
      if (s < start || s >= end) continue
      const [x, , z] = point((s - start) / d, side * 3.55, 0)
      const turn = yawOf(f.points[i], f.points[i + 1])
      k.at(x, 0, z, turn + (side * Math.PI) / 2, () => roadStencil(k, true, 0.004))
    }
  }
}

function stop(k: Kit, side: number, s: number) {
  const place = (x: number, y: number) => at(s - side * y, side * (3.05 - x))
  terrain(k, () => {
    stripe(k, [place(-1.34, -6.64), place(-1.34, 6.64)], 0, 0.126, yellow)
    stripe(k, [place(1.32, -6.64), place(1.32, 6.64)], 0, 0.072, yellow, 0.91, 0.74)
    for (const y of [-6.64, 6.64]) stripe(k, [place(-1.34, y), place(1.32, y)], 0, 0.077, yellow, 0.74, 0.53)
    busMarking(k, (forward, right) => place(right, forward), yellow)
  })
}

function crossing(k: Kit) {
  const facing = -0.779
  terrain(k, () => {
    for (const [i, p] of heads.entries()) {
      const turn = facing + ((i === 2 ? 1 : -1) * Math.PI) / 2
      signal(k, ...p, turn)
      // GCP records low-level heads on the cycle approaches. The
      // far-side repeater by the pedestrian crossing has no extra head.
      if (i !== 1)
        k.at(p[0], 0, p[1], turn, () => {
          k.box(0, 1.72, 0.116, 0.19, 0.531, 0.123, '#27272a')
          for (const [j, tint] of ['!#cd3727', '#503315', '#193b31'].entries())
            k.cyl(0, 1.87 - 0.153 * j, 0.185, 0.059, 0.059, 0.015, tint, 10, Math.PI / 2)
        })
    }
    for (const side of [-1, 1]) blisters(k, at(348.51, side * 4.94), at(351.41, side * 4.94), side * 0.86)
    // Dropped kerbs on the unmarked pedestrian crossings across the
    // two side roads, n8629939882 and n6789549554.
    for (const [u, v, r] of [
      [-4, 9.72, 0.83],
      [3.4, 9.76, -0.83],
      [321.4, 11.83, 0.83],
      [329.15, 11.88, -0.83],
    ])
      blisters(k, at(u, v - 1.06), at(u, v + 1.06), r, 'tactile:#bca17d')
  })
  for (const s of [348.51, 351.41]) dashes(k, [at(s, -4.57), at(s, 4.57)], 0.14, 0.48, 0.11)
  mark(k, [at(345.7, -4.5), at(345.7, 0.03)], 0.205)
  mark(k, [at(368.44, 4.5), at(368.44, -0.03)], 0.205)
}

// Screen around the garages by the west gable, set back from the
// pedestrian route. Wide piers divide the perforated brick panels.
function screen(k: Kit) {
  for (let i = 1; i < panels.length; i++) {
    const p = panels[i - 1],
      q = panels[i],
      w = length(p, q)
    stand(k, p, yawOf(p, q), () => {
      const brick = 'stock:#b5986f:#826f51:0.68'
      k.box(w / 2, 0.34, 0, w, 0.935, 0.212, brick)
      k.box(w / 2, 1.65, 0, w, 0.18, 0.216, brick)
      k.box(w / 2, 1.775, 0, w + 0.09, 0.086, 0.275, 'castConcrete:#877966')
      for (const x of [0, w / 2, w]) k.box(x, 0.89, 0, 0.269, 1.82, 0.263, brick)
      for (let j = 0; j < 4; j++) {
        const y = 0.826 + j * 0.187
        k.box(w / 2, y, 0, w, 0.087, 0.205, brick)
        for (let n = 0; n < 13; n++)
          k.box(((n + 0.29 + (j % 2) * 0.42) * w) / 13, y + 0.094, 0, 0.167, 0.104, 0.202, brick)
      }
    })
  }
}

export default {
  ribbon,
  homes: {
    w881298460: nicholsonFlats,
    w881757787: nicholsonFlats,
    w881757769: nicholsonFlats,
    w881765398: nicholsonFlats,
    w881298459: courtHouses,
    w881298461: courtHouses,
    w159074208: courtHouses,
    w881757786: courtHouses,
    w881757785: courtHouses,
    w128796359: courtHouses,
    w128796367: courtHouses,
    w881757761: courtHouses,
    w881757722: courtHouses,
    w881765396: courtHouses,
    w881765395: courtHouses,
    w881765394: courtHouses,
  },
  *paint(k) {
    stop(k, 1, 47.75)
    stop(k, -1, 110.17)
    for (const side of [-1, 1]) twenty(k, (x, y) => at(143.54 - side * y, side * (1.28 - x)))
    yield
    crossing(k)
    for (const [i, p] of flags.entries()) stand(k, p, yaw + ((i ? -1 : 1) * Math.PI) / 2, () => busStop(k))
    stand(k, cabin, yaw + Math.PI, () => busShelter(k, 3.2, 1.14))
    stand(k, binAt, yaw, () => bin(k, '#30383c'))
    yield
    for (const { point, turn } of lamps) column(k, point, turn, 6.66)
    screen(k)
    yield* paintYard(k, grounds)
  },
} satisfies Place
