import { fit, type LibraryFit } from './libraryFit'

// Collision needs the footprints at startup. The room painters load
// later and use named references to the same pieces, including the desks
// that carry special equipment on top of the standard furniture.
const west = -Math.PI / 2
const across = Math.PI / 2

// The arched entrance, train, little plane and reading circle are from the
// Cambridge Central Library gallery. Their positions are estimates. Keep
// the central route open right through the arch to the buggy parking area.
const arch = { x: 136.75, s: 117.3 }
const posts = [-1, 1].map((side) => fit(1, 'feature', arch.x, arch.s + side * 1.8, 0.41, 0.76, 2.7, west))
const engine = fit(1, 'feature', 147.7, 121.3, 4.1, 0.78, 0.9, -1.66)
const table = fit(1, 'feature', 140.05, 120.48, 1.9, 1.9, 0.78, 0.42)
const plane = fit(1, 'feature', 140.26, 123.56, 2.25, 1.58, 0.93)
const pillar = fit(1, 'feature', 142.8, 120.65, 0.55, 0.55, 3.06)
const stool = fit(1, 'feature', 144.98, 121.93, 1.25, 1.25, 0.55)
const beanbags = [
  fit(1, 'feature', 141.93, 122.95, 0.92, 0.92, 0.69),
  fit(1, 'feature', 154.04, 123.55, 0.92, 0.92, 0.69, -1.21),
]
const throne = fit(1, 'feature', 154.15, 120.96, 1.2, 1.02, 1.65, west)
const couches = [
  fit(1, 'feature', 151.8, 119.58, 1.34, 0.83, 0.79, 1.02),
  fit(1, 'feature', 151.75, 122.58, 1.34, 0.83, 0.79, 2.13),
]

export const libraryChildren: LibraryFit[] = [
  ...posts,
  engine,
  table,
  plane,
  pillar,
  stool,
  throne,
  ...couches,
  ...beanbags,
  fit(1, 'shelf', arch.x, 113.71, 3.1, 0.68, 1.48, west),
  fit(1, 'shelf', arch.x, 120.89, 3.1, 0.68, 1.48, west),
  fit(1, 'low', pillar.x, 122.03, 2.08, 0.68, 0.9, west),
  fit(1, 'round', 140.1, 114.86, 2.46, 1.1, 1),
  fit(1, 'display', 144.24, 114.86, 2.84, 0.85, 1.18),
  fit(1, 'low', 148.52, 114.86, 2.94, 0.68, 0.9),
  ...[140.16, 143.92, 147.68].map((x) => fit(1, 'low', x, 112.4, 3.65, 0.68, 0.9)),
  ...[139.5, 143.48, 147.46].map((x) => fit(1, 'shelf', x, 125.75, 3.86, 0.68, 1.48)),
  fit(1, 'display', 151.36, 125.67, 3.42, 0.85, 1.18),
]
export const childrenPlan = {
  west,
  arch,
  posts,
  engine,
  table,
  plane,
  pillar,
  stool,
  throne,
  couches,
  beanbags,
} as const

// The Collection is on the third floor. The council lists microfilm
// readers (including a digital one), newspapers, maps and directories.
// The arrangement, articles, map and view across the Cam are illustrative.
// https://www.cambridgeshire.gov.uk/residents/libraries-leisure-culture/local-studies/cambridgeshire-collection
// https://spacefinder.lib.cam.ac.uk/assets/photos/000-212-resized_Central_Library_3rd_floor.jpg
// https://libglibblog.wordpress.com/2017/01/16/visit-three-large-glass-plates-and-tiny-jam-jars-at-the-cambridge-central-library/
const screen = fit(3, 'feature', 77.67, 119.92, 2.34, 0.28, 2.24, 0, 'Cambridgeshire Collection')
const readers = fit(3, 'desk', 77.52, 122.1, 2.5, 2.05, 1.48, across)
const index = fit(3, 'feature', 83.1, 122.8, 2.58, 0.8, 1.23, -across)
const maps = fit(3, 'feature', 80.05, 127.18, 3.28, 0.86, 2.18)
const river = fit(3, 'feature', 99, 114.81, 3.6, 0.74, 2.08, Math.PI)

// Wide central approach from the lift. Continue either side of the
// reading table to the map chest without stepping over any chair feet.
export const libraryCollection: LibraryFit[] = [
  screen,
  readers,
  index,
  maps,
  river,
  fit(3, 'low', 82.43, 120.08, 2.26, 0.68, 0.9, 0, 'Directories'),
  fit(3, 'round', 80.05, 125.08, 2.46, 1.1, 1),
  fit(3, 'shelf', 83.1, 125.79, 3.22, 0.68, 1.48, -across, 'Local history'),
  fit(3, 'display', 76.8, 126.05, 2.85, 0.85, 1.18, across),
  fit(3, 'display', 96.07, 114.84, 2, 0.85, 1.18, Math.PI),
  fit(3, 'low', 101.94, 114.84, 2, 0.68, 0.9, Math.PI),
]
export const collectionPlan = { screen, readers, index, maps, river } as const

// The council's 2025 opening photograph shows the navy curtains, wheeled
// screen and tripod PA. Compress the proposed mobile layout under the eaves,
// with the middle left open between the workstations and workshop.
// https://www.cambridgeshire.gov.uk/image-library/20251121-114308.x87a3a8b0.jpg
// https://www.cambridgeshire.gov.uk/residents/libraries-leisure-culture/libraries/visit-a-library/everyspace-project/cambridge-everyspace-proposals
const drapes = [
  fit(3, 'feature', 112, 121.13, 2.16, 0.18, 2.72, west),
  fit(3, 'feature', 116.2, 121.24, 1.94, 0.18, 2.72, west),
  fit(3, 'feature', 125.99, 120.43, 3.38, 0.18, 2.72, west),
  fit(3, 'feature', 124.46, 122.21, 2.84, 0.18, 2.72),
  fit(3, 'feature', 119.43, 115.1, 1.42, 0.18, 2.72, west),
]
const tea = fit(3, 'feature', 108.11, 114.96, 2.34, 0.88, 2.1, Math.PI)
const trolley = fit(3, 'feature', 110.05, 114.87, 0.96, 0.64, 1, Math.PI)
const booths = [115.18, 117.85].map((x) => fit(3, 'feature', x, 115.12, 1.9, 1.26, 1.73, Math.PI))
const studio = fit(3, 'feature', 122.95, 115.24, 4.48, 1.68, 2.3, Math.PI)
const monitor = fit(3, 'feature', 125.11, 120.13, 1.68, 0.78, 1.94, west)
const speaker = fit(3, 'feature', 124.99, 121.58, 0.86, 0.84, 1.83, west)

export const libraryEverySpace: LibraryFit[] = [
  fit(3, 'computer', 109.05, 121.2, 5, 2.05, 1.28),
  fit(3, 'armchair', 111.23, 114.89, 0.88, 0.87, 0.8, 2.92),
  fit(3, 'armchair', 113.5, 114.89, 0.88, 0.87, 0.8, -2.92),
  fit(3, 'round', 114.08, 121.22, 2.46, 1.1, 1),
  // Two rows leave at least 1.25 m behind both pairs of workshop chairs.
  ...[118.57, 121.95].map((x) => fit(3, 'desk', x, 120.34, 2.5, 2.05, 1, west)),
  ...drapes,
  tea,
  trolley,
  ...booths,
  studio,
  monitor,
  speaker,
]
export const everySpacePlan = { west, drapes, tea, trolley, booths, studio, monitor, speaker } as const
