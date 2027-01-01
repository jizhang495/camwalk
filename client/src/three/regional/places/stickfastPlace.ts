import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { lampColumn, shrub } from '../placeParts'
import { at } from './plans/milneCourt'
import { column, sign } from './plans/stickfastPlace'
import type { Place } from '../placePainters'

// Stickfast Place. OSM, December 2026, maps paving stones between Milne
// Avenue and Gildenhowe, crossing the rear access w1178631260. See also
// Hill's June 2023 plan and the garage fronts in the street study.
// https://www.knightspark-eddington.co.uk/wp-content/uploads/2023/06/32501_HILL_Knights_Park_host_brochure_Update_v9_LR.pdf#page=6
// The axis passes 2.53 m from the end unit w1255756258. Only about 7.6 m
// separates the garage fronts from the rear doors along Florey Terrace.
// Infer a shared lane with flush margins. Colours and courses estimated.
type Edge = [left: number, right: number, margin?: number]
const milne: Edge = [-3.71, 3.32, 1.37]
const turn: Edge = [-3.52, 4.92]
const gildenhowe: Edge = [-3.56, 3.56, 1.4]

// Run a dark course along each pale margin. The mouths fit the dropped
// pavements of the two adjoining streets. Distances restart at the bend.
const edge = 'pavers:#d8d0c7',
  channel = 'pavers:#a59a87'
const mouth = [edge, channel, 'herringbone:#c8bdb1', channel, edge]
const lane = ['flags:#c8c6c0', channel, 'pavers:#c0ccd6', channel, 'flags:#c8c6c0']
function courses([l, r, margin = 1.58]: Edge) {
  return [l, l + margin, l + margin + 0.14, r - margin - 0.14, r - margin, r]
}

// John Sutton, 4 February 2026. On the approach from Milne Avenue
// the plate and grey lamp stand in the same run of grass. The darker
// margin against the NW end wall is narrower than the bed opposite.
// https://www.geograph.org.uk/photo/8247206
function entrance(k: Kit) {
  const [x, z] = sign
  const charcoal = 'enamel:#302e30'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -0.66, () => {
      for (const u of [-0.568, 0.568]) k.box(u, 0.46, 0, 0.068, 1.12, 0.075, charcoal)
      k.box(0, 0.92, 0, 1.2, 0.204, 0.051, charcoal)
      k.sign(0, 0.922, 0.03, 1.076, 0.146, 'STICKFAST PLACE', '#f5f4ec', '#262831', 0, {
        font: 'Georgia,serif',
        height: 0.75,
        weight: 690,
        border: false,
      })
    })
  )
  lampColumn(k, column[0], column[1], -Math.PI / 2 - 0.66, 4.02, 'metal:#949798')
  terrain(k, () => {
    k.cyl(column[0], 0.143, column[1], 0.088, 0.095, 0.41, '#2e3032', 9)
    // Follow the 3.12–4.43 m crossfall of the existing verge.
    const a = at(97.16, 3.12),
      b = at(99.25, 3.12),
      c = at(99.25, 4.43),
      d = at(97.48, 4.43)
    k.tri([a[0], 0.04, a[1]], [b[0], 0.04, b[1]], [c[0], 0.072, c[1]], 'grass:#90955c')
    k.tri([a[0], 0.04, a[1]], [c[0], 0.072, c[1]], [d[0], 0.072, d[1]], 'grass:#90955c')
  })
}

export default {
  *paint(k) {
    entrance(k)
    yield
    for (let i = 0; i < 18; i++) {
      const s = 89.18 - 0.012 * i
      shrub(k, ...at(s, 11.5 + 0.598 * i), 0.46 + Math.cos(i * 1.81) * 0.098, '#566530')
    }
    yield
    for (let i = 0; i < 4; i++) {
      shrub(k, ...at(86.14 + i * 0.71, 10.52), 0.42 + i * 0.045, '#4c552c')
      shrub(k, ...at(100.37 + i * 0.68, 9.96), i === 3 ? 0.68 : 0.82, i ? '#434e2d' : '#69412c')
    }
    for (let i = 0; i < 16; i++) {
      const [x, z] = at(98.41 + (i % 4) * 0.48, 10.91 + Math.floor(i / 4) * 0.57)
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.06, z], 0.63 + Math.sin(i) * 0.18, 0.82, i % 3 ? '#728074' : '#8c6246', {
          seed: i,
          cards: 9,
        })
      )
    }
    yield
    for (let i = 0; i < 6; i++)
      shrub(k, ...at(100.12, 14.32 + i * 0.75), 0.67 + Math.cos(i * 1.6) * 0.1, '#6e753f')
  },
  ribbon(k, _f, i, { point, d }) {
    const stations: [number, Edge][] =
      i === 0
        ? [
            [0, milne],
            [4.55, milne],
            [5.94, [-4.12, 3.76]],
            [8.84, [-4.69, 4.43]],
            [22.62, [-4.84, 4.43]],
            [d, turn],
          ]
        : [
            [0, turn],
            [4.1, [-2.92, 5.24]],
            [6, [-2.6, 5.2]],
            [11.77, [-2.75, 5.06]],
            [26.67, [-3.21, 4.68]],
            [41.47, [-3.47, 4.31]],
            [50.5, [-3.65, 4.08]],
            [52.65, gildenhowe],
            [d, gildenhowe],
          ]
    for (let j = 1; j < stations.length; j++) {
      const [a, start] = stations[j - 1],
        [b, end] = stations[j]
      const cycle = i === 0 && a === 5.94
      const y = cycle ? 0.003 : -0.013
      const left = courses(start).map((r) => point(a / d, r, y)),
        right = courses(end).map((r) => point(b / d, r, y))
      // The pale 2.9 m cycle track crosses the darker lane at grade.
      if (cycle) {
        const pale = 'flags:#d2d6dc'
        k.tri(left[0], left[5], right[5], pale)
        k.tri(left[0], right[5], right[0], pale)
        continue
      }
      const finishes = i === 0 && a < 5.94 ? mouth : lane
      for (const [n, finish] of finishes.entries()) {
        k.tri(left[n], left[n + 1], right[n + 1], finish)
        k.tri(left[n], right[n + 1], right[n], finish)
      }
    }
  },
} satisfies Place
