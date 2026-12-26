import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { homePlans, toWorld } from '../homePlan'
import { kerbside, type Kerbside } from '../kerbside'
import { streetParking } from '../parking'
import { boardFence } from '../placeParts'
import type { Place } from '../placePainters'
import {
  bollards as drawBollards,
  drivesOn,
  marksOn,
  pear,
  pierWall,
  planks,
  plantedBed,
  streetSigns,
} from '../rossRoad'
import type { Edge } from '../sturtonEdges'
import {
  bays,
  bed,
  bollards,
  east,
  end,
  fences,
  frontLine,
  fronts,
  gates,
  lines,
  on,
  onto,
  signs,
  tree,
  west,
  westPaving,
} from './plans/rossStreet'

// The surface of Ross Street north of St Philip's Road. Photographs:
// - tarmac pavements, cars half on them inside broken white marks and double yellow
//   lines before 113: https://www.geograph.org.uk/photo/7667480 (December 2023) and
//   https://www.geograph.org.uk/photo/5231450 (December 2016)
// - yellow lines at the mouth of Bill Briggs Court:
//   https://www.geograph.org.uk/photo/8092207 (18 June 2025)
// - planted bed with a pear before 64, and the gable of 64 with red courses and a pale board:
//   https://www.geograph.org.uk/photo/6307402 (27 October 2019) and
//   https://www.geograph.org.uk/photo/5624391 (10 December 2017)
// - raised table before 179 with white triangles on its ramp:
//   https://www.geograph.org.uk/photo/5280979 (13 February 2017)
// Estimated: the exact ends of bays and lines, the boards between the terraces, the fences of
// the back gardens, and the north ramp of the table.
const way = 'w143755560'
const marks = marksOn(way, { [-1]: west, 1: east })

/** Dropped kerbs in front of the drives of the council houses. */
let dropped: ReturnType<typeof drivesOn> | undefined
const drives = () => (dropped ??= drivesOn(way, { west: 2130, east: 2290, north: 210, south: 400 }))
const side = (edge: Edge, drives: Vec2[], mouths: Vec2[] = []): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open: [[0, 5], ...mouths, [end - 6, end]],
  drives,
})

const boards = [
  ['#6b5a49', '#63533f', '#735f4b'],
  ['#5d4436', '#553d31', '#654b3b'],
]

const timber = ['#8a7558', '#7d6b53', '#94805f']

/** Red courses and a pale board on the south gable of 64, 7 m wide. */
function gable(k: Kit) {
  const home = [...homePlans.near({ west: 2085, east: 2106, north: 550, south: 572 })]
    .filter((p) => p.site.id === 'w129692324')
    .at(-1)!
  const [a, b] = [toWorld(home.frame, [home.wide, 0]), toWorld(home.frame, [home.wide, home.depth])]
  absolute(k, () =>
    k.at(a[0], home.datum, a[1], yawOf(a, b), () => {
      for (const y of [0.92, 3.36, 5.18]) k.box(home.depth / 2, y, 0.012, home.depth, 0.075, 0.03, 'brick:#a4553d')
      k.box(2.55, 3.93, 0.02, 1.75, 0.42, 0.04, 'render:#d6cfb8')
      k.cyl(3.55, 4.36, 0.03, 0.2, 0.2, 0.05, '#d9d6cb', 20, Math.PI / 2)
    })
  )
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, side(westPaving, drives().west, [[70.5, 78]]))
    kerbside(k, f, index, section, 1, side(east, drives().east))
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      for (const [which, from, to] of lines) marks.double(k, which, from, to)
      for (const [which, from, to] of bays) marks.bay(k, which, from, to, onto)
      marks.band(k, 286.8, 292.6, 'asphalt:#a9a7a4', -0.006)
      marks.teeth(k, 285.5, 286.8, [-1.9, 0.1, 2.1])
      marks.teeth(k, 293.9, 292.6, [-1.9, 0.1, 2.1])
    })
    yield
    terrain(k, () =>
      gates.forEach(([, from, to, high], i) =>
        planks(k, on(...from), on(...to), high, boards[i % boards.length])
      )
    )
    terrain(k, () => {
      for (const [a, b] of fronts) pierWall(k, frontLine(a), frontLine(b), 0.86, 'brick:#7f4f40')
    })
    yield
    plantedBed(k, bed)
    broadTree(k, { ...pear, ...tree })
    drawBollards(k, bollards)
    streetSigns(k, signs)
    gable(k)
    yield
    terrain(k, () => fences.forEach(([, line], i) => boardFence(k, line, 1.65, timber[i % timber.length])))
  },
}
export default place
