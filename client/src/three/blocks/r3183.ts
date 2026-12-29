import { terrain, type Kit } from '../kit'
import { eastCourt } from '../regional/churchillCourtPlan'
import { residence } from '../regional/churchillCollegeCourts'
import { brick, concrete, felt, rooms } from '../regional/churchillCollegeParts'
import { quad } from '../regional/churchillGlass'
import { foldedPane } from './collegeGlazing'
import type { BuildingDetail } from './types'

// South lawn looking west, John Sutton, 17 December 2020.
// https://commons.wikimedia.org/wiki/File:Churchill_College_on_a_December_morning_-_geograph.org.uk_-_6706912.jpg
// The near pair have about six courses of brick below the corner glass.
// The concrete carries straight through beneath the screen and its returns.
const stock = 'stock:#e1daca:#b8aa94:0.58'
const oak = 'wood:#ca945c'
const lining = 'wood:#91643a'
const hood = 'metal:#84a798'

function study(k: Kit, l: number, r: number, floor: number, drawn: number) {
  const out = 0.56,
    w = r - l,
    x = (l + r) / 2
  const y = 0.42 + floor * 2.82
  const sill = y + 0.555,
    head = y + 2.23
  k.box(x, y - 0.056, out / 2, w + 0.044, 0.272, out + 0.042, 'honedStone:#ccc2ac')
  quad(k, l, r, y + 0.08, sill, out, stock)
  const bottom = sill + 0.048,
    top = head - 0.064
  const centre = (top + bottom) / 2,
    h = top - bottom
  const post = 0.095
  // Square corner posts belong to both panes. Recess the glass in
  // both directions, with a timber stop at the edge of the wall.
  for (const s of [-1, 1]) {
    const end = s < 0 ? l : r
    k.box(end - (s * post) / 2, centre, out - post / 2, post, h, post, oak)
    k.at(end, 0, 0, (s * Math.PI) / 2, () => {
      const a = s < 0 ? 0 : -out
      quad(k, a, a + out, y + 0.08, sill, 0, stock)
      k.box(-s * 0.036, centre, -0.043, 0.072, h, 0.086, lining)
      const left = s < 0 ? 0.072 : post - out
      const width = out - post - 0.072
      const fold = s > 0 ? width * drawn : 0
      quad(k, left, left + width - fold, bottom, top, -0.039, 'glass:#708399')
      if (fold) foldedPane(k, left + width - fold, centre, -0.039, fold, h, 'glass:#fffbeb')
    })
  }
  const n = Math.round(w / 0.75)
  const pitch = (w - post) / n
  for (let i = 0; i < n; i++) {
    const a = l + post / 2 + i * pitch
    const b = a + pitch
    if (i) k.box(a, centre, out - 0.028, 0.065, h, 0.114, oak)
    const start = a + (i ? 0.0325 : post / 2)
    const end = b - (i + 1 < n ? 0.0325 : post / 2)
    if (i === 0 && drawn > 0.75) foldedPane(k, start, centre, out - 0.041, end - start, h, 'glass:#b4b1a5')
    else quad(k, start, end, bottom, top, out - 0.041, (floor + i) % 2 ? 'glass:#7397ba' : 'glass:#829aa9')
  }
  k.box(x, sill + 0.024, out / 2, w + 0.024, 0.048, out + 0.04, lining)
  k.box(x, head - 0.032, out / 2, w, 0.064, out, lining)
  // The projecting copper fold has a dark underside, visible above
  // the golden frames even on the high, backlit pair.
  k.box(x, head + 0.023, out / 2 + 0.05, w + 0.142, 0.046, out + 0.102, '#645646')
  k.box(x, head + 0.094, out / 2 + 0.05, w + 0.158, 0.126, out + 0.118, hood)
}

const lawnRooms: typeof rooms = (k, wall, base, options) => {
  if (wall.side !== 's' || wall.line !== 0 || wall.from !== 0 || wall.to !== 36.5)
    return rooms(k, wall, base, options)

  // Keep the western three modules, slab bands and roof. No passage
  // crosses this wall. The brickwork under the two nearest bays is blind.
  rooms(k, wall, base, { ...options, clear: [[wall.w / 2, wall.w]] })
  study(k, 20.3, 23.95, 0, 1)
  study(k, 22.3, 25.56, 1, 0.16)
  study(k, 20.68, 24.1, 2, 0.84)
  study(k, 33.21, 36.31, 1, 0.83)
  study(k, 33.21, 36.31, 2, 0.28)

  // A narrow light set back between oriels, and a small vent low
  // on the uninterrupted ground panel.
  k.box(29.97, 4.655, 0.022, 0.741, 1.58, 0.071, oak)
  quad(k, 29.667, 30.273, 3.926, 5.389, 0.064, 'glass:#495963')
  k.box(28.19, 0.68, 0.022, 0.35, 0.45, 0.054, lining)
  quad(k, 28.044, 28.336, 0.48, 0.878, 0.054, '#363533')
  for (let i = 0; i < 6; i++) k.box(28.19, 0.51 + i * 0.063, 0.064, 0.293, 0.021, 0.026, 'metal:#716754')
  k.box(30.47, 1.67, 0.042, 0.099, 2.5, 0.084, 'metal:#9f815a')
  // Return the plinth and slab ends through the small gap where the
  // grid turns north. The east elevation keeps its original bay layout.
  k.box(wall.w + 0.015, (base + 0.42) / 2, 0.015, 0.03, 0.42 - base, 0.03, concrete)
  for (const y of [3.08, 5.9]) k.box(wall.w + 0.0125, y, 0.0125, 0.025, 0.32, 0.025, concrete)
  if (k.scope === 'district')
    terrain(k, () =>
      k.convexGround(
        [
          [0, 0],
          [0, 0.67],
          [36.5, 0.67],
          [36.5, 0],
        ],
        -0.017,
        'looseGravel:#ae9f89'
      )
    )
}

// East Court, Churchill College, by Richard Sheppard, Robson and Partners, 1959 to 1968.
// Brick panels on concrete lips, copper hoods, timber lights and the stair tower on
// Storey's Way: "Churchill College from Madingley Road", 16 October 2021, Wikimedia
// Commons, and Geograph 5631397, 19 December 2017.
// Open walk below the ranges: Geograph 5273955 of North Court, 2 February 2017.
// Heights, stair heads and the low link: Environment Agency 1 m lidar, December 2019.
// Estimated: which study has which window, the ways into the small court and all inner walls.
const model: BuildingDetail = {
  id: 'r3183',
  name: 'East Court, Churchill College',
  view: [-938, -868, -957, -886, 4],
  wall: brick,
  roof: felt,
  eaves: 9.1,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== eastCourt.corners) return false
    residence(k, site, {
      ...eastCourt,
      seed: 1,
      paintRooms: lawnRooms,
      heads: [
        [35, -87.6, 37.6, -85],
        [31.7, -56.6, 34.3, -54],
        [29, -34.6, 31.6, -32],
        [10.7, -57.6, 13.1, -55],
        [3.5, -4.6, 6.1, -2],
      ],
    })
    return true
  },
}
export default model
