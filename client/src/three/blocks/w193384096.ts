import type { Kit } from '../kit'
import { blockPlans, type Wall } from '../regional/homeBlockPlan'
import { sheet } from '../regional/homeFinish'
import { yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Abbey College seen across the guided busway, Hugh Venables, 5 June 2016.
// https://commons.wikimedia.org/wiki/File:New_Abbey_College_building_-_geograph.org.uk_-_5163570.jpg
// Each screen reads down from the head of the third floor. Dots leave
// the recessed glass in the w4196842 study clear. The cuts are estimates.
const north = [
  ['.r.b.', 'rrybo', 'oybbo', '.o.r.', 'boryy', 'ryorb', '.o.r.'],
  ['.o.r.', 'ryroo', 'ryyry', '.b.y.', 'roryr', 'yyorr', '.r.o.'],
]
const south = [
  ['.y.r.', 'bryoy', 'ororb', '.r.r.', 'rryoo', 'yyyrb', '.o.r.'],
  ['.y.r.', 'boryy', 'rroyb', '.o.r.', 'rrbyy', 'byboo', '.y.b.'],
]
const paint: Record<string, string> = {
  r: 'enamel:#c51c37',
  b: 'enamel:#891631',
  o: 'enamel:#df511c',
  y: 'enamel:#f3b934',
}

function screens(k: Kit, wall: Wall, pair: string[][]) {
  const { openings, patches } = wall
  const surround = patches.find((p) => p.finish.startsWith('render:'))!
  const { x0, x1, y0 } = surround
  // A narrow projecting sill casts a shadow onto the timber at ground level.
  k.box((x0 + x1) / 2, y0 + 0.05, 0.062, x1 - x0, 0.13, 0.18, 'render:#f5f4ef')
  for (const light of openings.filter((o) => o.letter === 'n')) {
    const l = light.x - light.w / 2 + 0.05
    const r = light.x + light.w / 2 - 0.05
    // Opaque lower panel within the grey frame of each top light.
    sheet(k, l, r, light.low + 0.05, light.low + 0.7, -0.055, '#a8b1b6')
    sheet(k, l, r, light.low + 0.7, light.low + 0.74, -0.055, '#474d55')
  }

  const panes = openings.filter((o) => o.letter === 'w')
  const [top, mid, low] = [3, 2, 1].map((floor) => panes.find((o) => o.floor === floor)!)
  const ys = [
    top.top,
    top.low,
    (top.low + mid.top) / 2,
    mid.top,
    mid.low,
    (mid.low + low.top) / 2,
    low.top,
    low.low,
  ]
  const first = panes.filter((o) => o.floor === 1)
  for (const [i, rows] of pair.entries()) {
    const xs = first.slice(i * 3, i * 3 + 3).flatMap(({ x, w }) => [x - w / 2, x + w / 2])
    // Each cassette is just two triangles. Keep the joints on the
    // jambs and floor lines even if the bay widths change.
    for (const [j, row] of rows.entries())
      for (let c = 0; c < row.length; c++)
        if (row[c] !== '.') sheet(k, xs[c], xs[c + 1], ys[j + 1], ys[j], 0.063, paint[row[c]])
  }
}

export default {
  id: 'w193384096',
  name: 'Abbey College Cambridge',
  // Public cycle and walking path west of both guideways.
  view: [988.75, 1951.14, 1040.4, 1936.6, 8.6],
  extra(k, site) {
    const { walls } = blockPlans.get(site.id)!.volumes[0]
    for (const edge of [12, 16]) {
      const wall = walls.find((w) => w.source.includes(edge))!
      const a = site.points[edge]
      k.at(a[0], 0, a[1], yawOf(a, site.points[edge + 1]), () => screens(k, wall, edge === 12 ? north : south))
    }
  },
} satisfies BuildingDetail
