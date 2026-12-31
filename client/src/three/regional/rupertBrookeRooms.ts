import { panel } from '../blocks/botolphMasonry'
import { bistro } from '../blocks/displayJoinery'
import { brassPendant } from '../blocks/stAndrewBar'
import { terrain, type Kit } from '../kit'
import { pubBar, pubSnug } from './kiteTaprooms'
import { tableForTwo } from './millBarnabasFittings'
import { bays, entrance, garden, island, tables } from './rupertBrookePlan'

// CAMRA records a central island bar. The council’s venue gallery and
// operator show timber floors, drop lights, beams and coloured banquettes.
// The arrangement is inferred so the doors, conservatory and bar connect.
// https://pubs.cambridge-camra.org.uk/viewnode.php?id=1749
// https://visitsouthcambs.co.uk/hospitality/the-rupert-brooke
const oak = '#865c41'
const basil = '#758451'
const rust = '#b35d38'
const cream = 'render:#e7decd'
const brass = 'metal:#b99d65'

function taps(k: Kit) {
  const w = island.width
  // Continue the plinth under the counter where the floor falls west.
  k.box(0, -0.015, -0.52, w - 0.12, 0.142, 1.72, oak)
  pubBar(k, w, '#4a6863', 3)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.092), 0.5, -0.68, 0.18, 1, 0.76, '#4a6863')
    k.box(s * (w / 2 - 0.18), 1.022, -0.71, 0.36, 0.076, 0.66, '#654636')
  }
  // The bottle rack can be walked around. A panelled return and mirror
  // finish its back, facing the passage to the service rooms.
  k.box(0, 0.52, -1.388, w, 0.99, 0.046, '#455d55')
  panel(k, 0, 1.581, -1.41, w - 0.16, 1.063, 'glass:#8a8a78')
  for (let i = -3; i <= 3; i++) k.box(i * 0.65, 1.135, -1.431, 0.037, 2.09, 0.043, oak)
  k.box(0, 1.028, -1.386, w + 0.03, 0.061, 0.2, oak)
  for (const s of [-1, 1]) {
    k.cyl(s * 1.63, 1.134, 0.19, 0.038, 0.05, 0.154, '#e9dfc4', 8)
    k.cyl(s * 1.63, 1.216, 0.19, 0.036, 0.036, 0.011, 'light:#ffd59d', 8)
  }
}

// Small framed river landscapes above the dining benches.
function print(k: Kit, sky: string, bank: string) {
  k.box(0, 1.68, 0.031, 1.224, 0.864, 0.062, '#5c4130')
  panel(k, 0, 1.68, 0.064, 1.149, 0.789, '#ebe2c9')
  panel(k, 0, 1.68, 0.068, 0.978, 0.626, sky, 0.81, 1)
  panel(k, 0, 1.499, 0.072, 0.978, 0.258, '#7a9591')
  for (const s of [-1, 1]) {
    k.tri([s * 0.489, 1.396, 0.076], [s * 0.489, 1.724, 0.076], [-s * 0.108, 1.625, 0.076], bank)
    k.tri([s * 0.232, 1.628, 0.079], [s * 0.336, 1.905, 0.079], [s * 0.428, 1.602, 0.079], '#465e53')
  }
}

export function brasserie(k: Kit, grade: (x: number, z: number) => number) {
  terrain(k, () => {
    function floor(l: number, r: number, back: number, front: number, tint: string, y = 0.036) {
      k.convexGround(
        [
          [l, front],
          [r, front],
          [r, back],
          [l, back],
        ],
        y,
        tint
      )
    }
    floor(1.35, 17.16, -3.56, 2.7, 'weatheredOak:#bc9168')
    floor(2.74, 9.05, 2.7, 7.05, 'weatheredOak:#bb9569')
    floor(9.05, 16.48, 2.7, 8.12, 'weatheredOak:#bb9569')
    floor(entrance - 0.88, entrance + 0.88, 5.74, 7.23, 'flags:#bfb7a6', 0.044)
    // Follow the splayed end of the forecourt wall back to Broadway.
    k.convexGround(
      [
        [1.88, 8.4],
        [5.06, 11.65],
        [9.05, 11.65],
        [9.05, 7.05],
        [1.88, 7.05],
      ],
      0.028,
      'flags:#cfbfaa'
    )
    floor(9.05, 17.08, 8.18, 11.65, 'flags:#cfbfaa', 0.028)
  })
  k.box(9.25, 2.72, -0.45, 15.71, 0.2, 6.17, '#dfd7c9')
  k.box(9.62, 2.715, 2.626, 13.84, 0.196, 0.162, cream)
  k.box(9.25, 1.07, -3.5, 15.85, 3.1, 0.16, cream)
  k.box(17.1, 1.07, -0.45, 0.16, 3.1, 6.23, cream)
  for (const x of [2.8, 9.05, 16.42]) k.box(x, 1.19, 2.63, 0.18, 3.2, 0.21, oak)
  k.box(9.62, 2.5, 2.6, 14, 0.24, 0.24, oak)
  for (const x of [3.32, 6.16, 8.86, 11.44, 14.87]) k.box(x, 2.563, -0.47, 0.143, 0.13, 6.13, '#754c34')
  for (const x of [8.86, 11.44]) k.at(x, 0, 0.82, 0, () => brassPendant(k, 2.5, '#4f6662'))
  for (const x of [10.97, 14.57]) k.box(x, 2.715, 5.42, 0.15, 0.19, 5.47, oak)
  k.box(9.25, 0.326, -3.394, 15.64, 1.16, 0.05, '#63796e')
  k.box(9.25, 0.925, -3.35, 15.64, 0.09, 0.11, oak)
  k.box(16.993, 0.326, -0.443, 0.05, 1.16, 5.96, '#63796e')
  k.box(16.952, 0.925, -0.443, 0.11, 0.09, 5.96, oak)
  for (let i = 0; i < 17; i++) k.box(1.76 + i * 0.936, 0.323, -3.35, 0.04, 1.131, 0.044, '#51675e')
  for (const x of [3.05, 6.23, 14.15])
    k.at(x, 0, -3.42, 0, () => print(k, x < 5 ? '#ddb68a' : '#acc2c4', '#818d51'))
  for (const z of [-1.8, 0.91])
    k.at(17.02, 0, z, -Math.PI / 2, () => print(k, z < 0 ? '#dbb486' : '#c1ccbf', '#9f823f'))
  for (const x of [4.64, 8.04, 12.32, 15.72]) {
    k.box(x, 1.712, -3.363, 0.098, 0.35, 0.107, brass)
    k.cyl(x, 1.892, -3.22, 0.097, 0.161, 0.201, 'light:#f3ddbc', 9)
  }
  k.box(9.82, 0.804, -3.304, 1.27, 2.57, 0.092, oak)
  for (const y of [0.5, 1.528]) panel(k, 9.82, y, -3.253, 1.025, 0.847, '#76503b', 0.75, 0.92)
  k.ball(10.29, 1.035, -3.18, 0.051, 0.051, 0.051, brass)
  k.at(island.x, grade(island.x, island.z), island.z, 0, () => taps(k))
  for (const [i, [x, z]] of bays.entries())
    k.at(x, grade(x, z), z, i ? -Math.PI / 2 : Math.PI / 2, () => pubSnug(k, i ? basil : rust))
  for (const [i, [x, z]] of tables.entries()) {
    k.at(x, grade(x, z), z, 0, () => {
      const seat = i % 3 ? basil : rust
      if (z > 3 || i === 1) tableForTwo(k, seat, '#e4dccb', '#9d563b')
      else bistro(k, oak, seat)
    })
    k.at(x, 0, z, 0, () => brassPendant(k, z > 3 ? 2.62 : 2.5, i % 2 ? '#536662' : '#86614c'))
  }
  for (const [x, z] of garden) k.at(x, grade(x, z), z, 0, () => bistro(k, oak, '#75978b'))
}
