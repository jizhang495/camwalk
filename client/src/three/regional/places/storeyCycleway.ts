import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { lamp } from '../huntingdonFurniture'
import { every, kerbed, path, redLane, stone, taper, white } from '../huntingdonRoad'
import { bench } from '../kiteFurniture'
import { cycle } from '../madingleyFurniture'
import { bend, blisters, dropped, kerb, lip, low, strip, stripe } from '../madingleyRoad'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { stand } from '../yardParts'
import { at, elizabeth, gr, inbound, lights, markers, outbound, seat, start, yaw } from './plans/storeyCycleway'

// Geograph 6788230, Tiger, 27 March 2021. The outbound red strip,
// verge trees, collection pillar, lamp and flag are in the same view.
// https://www.geograph.org.uk/photo/6788230
// The opposite stop was checked in OSM on 25 June 2026. It has a bench
// and display but no shelter. Fit the bypass between w1292714671 and
// the boarding island. The visible colours, lane widths, extent of the
// island and the intervals between lamp columns are estimates.
// See also the council's record of the earlier bench removal on p. 3:
// https://democracy.cambridge.gov.uk/documents/s45600/APPENDIX%20C%20-%20Completed%20EIP%20Schemes%20Sheet%204.pdf

const north = taper(
  start,
  -4,
  -430,
  -4.8,
  -365,
  -5.05,
  -290,
  -4.82,
  -155,
  -5.26,
  -72,
  -5.34,
  -52,
  -7.03,
  -21,
  -7.1,
  -5,
  -5.1,
  0,
  -4.68
)
const south = taper(
  start,
  4,
  -434,
  5.17,
  -310,
  5.25,
  -176,
  4.93,
  -146,
  4.74,
  -75,
  4.63,
  -51,
  4.56,
  -17,
  4.75,
  0,
  4.68
)
const outer = (side: number, s: number) => (side < 0 ? north(s) : south(s))
const along = (side: number, a: number, b: number) => every(a, b).map((s) => at(s, outer(side, s)))
const red = 'asphalt:#a5665c',
  iron = 'metal:#34383b',
  steel = 'metal:#8b9295'
const both = [-1, 1] as const

function* lanes(k: Kit) {
  for (const [a, b, tint] of [
    [start, -140, 'asphalt:#aba9a6'],
    [-140, 0, 'asphalt:#b9b5ae'],
  ] as const) {
    pave(k, [...along(-1, a, b), ...along(1, a, b).reverse()], -0.011, tint)
    yield
    for (const side of both) {
      // The inbound strip follows the outer edge around the platform.
      const edge = along(side, a, b)
      terrain(k, () =>
        strip(
          k,
          edge,
          side < 0 ? 0.03 : -1.5,
          side < 0 ? 1.5 : -0.03,
          -0.003,
          -0.003,
          a === start ? redLane : red
        )
      )
      yield
    }
  }
  for (const side of both) {
    // Leave the Howes Place turn, Horse Chestnut Avenue and both service
    // drives open. The mapped footways continue across the garden paths.
    const gaps =
      side < 0
        ? [
            [start, start + 4.1],
            [-162.1, -156.6],
          ]
        : [
            [-431, -425.3],
            [-301.6, -295.45],
          ]
    let last = start
    for (const [a, b] of [...gaps, [0, 0]]) {
      if (a > last) {
        const run = along(side, last, a)
        const stops = [run[0], run.at(-1)!]
        if (side < 0 && last > -164) stops.push(at(-34, north(-34)))
        terrain(k, () => {
          const e = dropped(run, stops)
          kerb(k, low(e, 0.53), side, false, stone)
          lip(
            k,
            low(e, 0.25),
            side,
            side < 0 ? 1.68 : 0.32,
            side < 0 ? -0.004 : -0.019,
            side < 0 ? path : 'grass:#7b9454'
          )
          stripe(k, run, -side * 1.5, 0.106, white)
        })
        yield
      }
      if (b > a) terrain(k, () => stripe(k, along(side, a, b), -side * 1.5, 0.11, white, 0.8, 0.92))
      last = b
    }
    // Repeated cycle symbols in the direction of travel.
    for (const s of side < 0
      ? [-435, -375, -315, -254, -195, -151, -95, -43, -16]
      : [-418, -363, -308, -246, -186, -131, -79, -26]) {
      terrain(k, () => cycle(k, ...at(s, outer(side, s) - side * 0.8), yaw(s) + (side * Math.PI) / 2))
      yield
    }
  }
  terrain(k, () => {
    stripe(
      k,
      every(start, 0).map((s) => at(s, 0)),
      0,
      0.102,
      white,
      3.2,
      4.5
    )
    for (const s of [-408, -350, -290, -189, -137, -90, -50, -16])
      for (const side of both)
        strip(
          k,
          [at(s - 0.24, outer(side, s)), at(s + 0.24, outer(side, s))],
          side > 0 ? -0.37 : 0.06,
          side > 0 ? -0.06 : 0.37,
          0,
          0,
          'grate:#55585a'
        )
  })
  yield
}

// The boarding island leaves the public path and cycle bypass separate.
// The inset is clear at n9514771832, the mapped unmarked crossing.
function* boarding(k: Kit) {
  const ring = bend(
    [
      ...at(-55.7, -3.48),
      0.31,
      ...at(-51.75, -5.18),
      0.61,
      ...at(-21, -5.23),
      0.74,
      ...at(-17.45, -3.58),
      0.52,
      ...at(-19.64, -2.98),
      0.6,
      ...at(-52.2, -2.98),
      0.65,
    ],
    true
  )
  kerbed(k, ring, 'pavers:#bcb1a3')
  yield
  // Yellow backs visible in the photograph. This island separates traffic
  // heading in the same direction, unlike the keep-left refuge to the south.
  for (const { point, angle } of markers)
    stand(k, point, angle, () => {
      k.box(0, 0.06, 0, 0.25, 0.14, 0.35, iron)
      k.box(0, 0.29, 0, 0.14, 0.36, 0.2, 'enamel:#dda619')
      k.box(0, 0.72, 0, 0.16, 0.69, 0.33, 'enamel:#efbd1f')
    })
  terrain(k, () => {
    blisters(k, at(-35.1, -7.26), at(-33.1, -7.26), -0.82, 'tactile:#d1b386')
    k.at(0, 0.009, 0, 0, () => blisters(k, at(-35.1, -5), at(-33.1, -5), 0.82, 'tactile:#d1b386'))
    stripe(k, [at(-49, -2.68), at(-24, -2.68)], 0, 0.11, 'marking:#d7b860')
  })
  bench(k, seat, yaw(-40.1), 1.68)
  stop(k, inbound, yaw(-31.15) - Math.PI / 2, true)
  yield
  // The second platform is a patch of asphalt in the grass, with the
  // postbox behind it. The bus stop pole stands beside a separate lamp.
  pave(k, [at(8.58, 5.13), at(10.68, 5.16), at(10.9, 7.25), at(8.58, 7.25)], 0.001, 'asphalt:#8a8176')
  stop(k, outbound, yaw(9.68) + Math.PI / 2, false)
  stand(k, gr, yaw(7.25) + Math.PI / 2, () => {
    letterBox(k, false)
    k.sign(0, 0.607, 0.237, 0.142, 0.085, 'G R', '#ad3026', '#da7361', 0, {
      font: 'Georgia,serif',
      height: 0.86,
      border: false,
    })
  })
  stand(k, elizabeth, yaw(-429.78), () => letterBox(k))
  yield
}

function stop(k: Kit, point: Vec2, angle: number, display: boolean) {
  stand(k, point, angle, () => {
    const paper = '#eeeade',
      size = { font: 'Arial,sans-serif', height: 0.65, border: false }
    k.box(0, 1.46, 0, 0.082, 3.06, 0.083, iron)
    k.box(-0.246, 2.63, 0, 0.45, 0.65, 0.065, iron)
    for (const side of both) {
      k.at(-0.246, 2.63, 0, side < 0 ? Math.PI : 0, () => {
        k.box(0, 0, 0.035, 0.428, 0.614, 0.011, paper)
        k.box(0, 0.195, 0.044, 0.428, 0.218, 0.01, 'enamel:#b51325')
        k.sign(0, 0.211, 0.052, 0.39, 0.126, 'bus stop', '#b51325', '#f8f4ed', 0, size)
        k.sign(0, 0.055, 0.048, 0.428, 0.08, 'All Souls Lane', '#223860', paper, 0, size)
        // T2 now serves both stops alongside the 5 and 6 in Tiger's view.
        // https://bustimes.org/stops/0500CCITY174 and https://bustimes.org/stops/0500CCITY209
        k.sign(0, -0.113, 0.048, 0.355, 0.104, '5   6   T2', paper, '#235f49', 0, size)
      })
    }
    // Timetables face people waiting on the pavement and platform.
    k.at(0, 1.24, 0, display ? 0 : -Math.PI / 2, () => {
      k.box(0, 0, 0.08, 0.238, 0.78, 0.1, steel)
      k.box(0, 0, 0.139, 0.2, 0.69, 0.018, paper)
      for (let i = 0; i < 9; i++)
        k.box(0, 0.28 - i * 0.065, 0.15, 0.169, i % 3 ? 0.008 : 0.024, 0.004, i % 3 ? '#888786' : '#295b70')
    })
    if (display) {
      k.box(0.35, 2.31, 0, 0.7, 0.28, 0.11, iron)
      k.box(0.35, 2.31, 0.059, 0.66, 0.23, 0.016, '#15181a')
      k.sign(0.35, 2.31, 0.07, 0.6, 0.17, 'City centre', '#15181a', '#daa553', 0, size)
    }
  })
}

export default {
  *paint(k) {
    yield* lanes(k)
    yield* boarding(k)
    for (const [s, r] of lights) {
      stand(k, at(s, r), yaw(s) + (r > 0 ? Math.PI : 0), () => lamp(k))
      yield
    }
    for (const s of [-405, -331, -229, -167, -117, -58, -42, -16]) {
      shrub(k, ...at(s, s < -270 ? -10.25 : -11.4), 1.37, '#547343')
      yield
    }
  },
} satisfies Place
