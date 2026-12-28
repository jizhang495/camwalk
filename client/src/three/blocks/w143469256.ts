import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, opening, sliders } from '../regional/accordiaParts'
import { pierced, type Opening } from '../regional/ironworksParts'
import { threshold, walls } from '../regional/placeParts'
import { hip, mix, sash } from '../regional/shaftesburyVillas'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Newnham Mill. The 1972 listing describes the sack hoist in the west
// gable, long ridge vent and three windows with glazing bars.
// https://historicengland.org.uk/listing/the-list/list-entry/1331867
// The rear wing and the western steps in the wall follow OSM. EA 2022
// gives eaves and ridge. The new glazing and sign are estimates, as are
// the width and projection of the hoist over the mill approach.
const gault = 'stock:#cfcabe',
  slate = 'slate:#69727b',
  chalk = 'matte:#e3e2db'
// Stephen McKay, 27 May 2012, https://www.geograph.org.uk/photo/2972277
// The lowest pale strip meets the door head. The other two cross the
// sashes. Estimate the heights in whole courses of the shared stock.
const millStock = 'stock:#d9f8ff:#98a098:0.68'
const buff = 'stock:#e1ffff:#adbdb8:0.31'
const courses = [
  [30 / 13, 36 / 13, buff],
  [50 / 13, 56 / 13, buff],
  [76 / 13, 82 / 13, buff],
] as const
const red = 'stock:#e39280:#98a098:0.56'
const grey = 'stock:#a3becb:#98a098:0.61'
const iron = 'metal:#40494b',
  h = 7.4,
  ridge = 12

// Scattered red and grey faces in the mixed courses. The stock UVs run
// six stretcher/header pairs per 2 m, starting on source row 25.
function millBricks(k: Kit, width: number, openings: Opening[]) {
  const random = rng(143469256)
  const pairs = Math.ceil((width * 3) / 2)
  for (let row = 1; row < 13 * (h - 0.2); row++) {
    const y = (row + 0.5) / 13
    if (courses.some(([low, high]) => y > low && y < high)) continue
    for (let i = -pairs; i <= pairs; i++) {
      const pick = random()
      if (pick > 0.09) continue
      const header = random() < 0.5
      const w = header ? 1 / 9 : 2 / 9
      const x = i / 3 - (row % 2 ? 0 : 1 / 6) + (header ? 5 / 18 : 1 / 9)
      if (Math.abs(x) + w / 2 > width / 2 - 0.03) continue
      if (
        openings.some((o) => Math.abs(x - o.x) < (w + o.w) / 2 + 0.15 && y > o.y - 0.17 && y < o.y + o.h + 0.26)
      )
        continue
      panel(k, x, y, 0.012, w, 1 / 13, pick < 0.05 ? red : grey)
    }
  }
}

const model: BuildingDetail = {
  id: 'w143469256',
  name: 'Millworks',
  aliases: ['Newnham Mill', 'The Watermill'],
  view: [-241.8, 527.5, -232.4, 535.9, 4.1],
  eaves: h,
  roofRise: ridge - h,
  wall: gault,
  roof: slate,
  mass(k, site) {
    const p = site.points
    const back: Vec2 = [-240, 547]
    deck(k, p, h - 0.02, slate)
    hip(k, [p[10], p[11], back, p[9]], h, ridge, slate, 0, 0, gault)
    hip(k, [p[3], [-238.3, 559.5], p[7], p[8]], h, 10.5, slate, 0, 0, gault)
    // The plan ends with a shorter return at the wheel side.
    hip(k, [p[4], p[5], p[6], [-238.3, 559.5]], h, 8.85, slate, 0, 0, gault)
    const from = mix(p[11], back, 0.5),
      to = mix(p[10], p[9], 0.5)
    k.at(from[0], 0, from[1], -Math.atan2(to[1] - from[1], to[0] - from[0]), () => {
      k.box(8.23, 11.98, 0, 12.9, 0.77, 1.02, iron)
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++)
          k.box(8.23, 12.02 + j * 0.122, s * 0.535, 13.03, 0.054, 0.084, 'metal:#85898a')
      k.box(8.23, 12.4, 0, 13.34, 0.11, 1.34, slate)
      // Cantilevered weatherboard housing, including the hatch underneath.
      k.box(-0.44, 8.77, 0, 2.56, 3.08, 2.36, chalk)
      k.box(-0.79, 7.202, 0, 1.74, 0.072, 1.82, 'matte:#433b32')
      for (const s of [-1, 1]) {
        for (let j = 1; j < 18; j++) panel(k, -0.45, 7.23 + j * 0.17, s * 1.185, 2.55, 0.022, 'matte:#b9bab6')
        k.rod(-0.12, 6.12, s * 0.94, -1.44, 7.22, s * 0.94, 0.072, iron, 5)
      }
      k.at(-1.727, 0, 0, -Math.PI / 2, () => {
        for (let j = 1; j < 18; j++) panel(k, 0, 7.23 + j * 0.17, 0, 2.35, 0.022, 'matte:#b9bab6')
        k.box(0, 8.73, 0.026, 1.45, 2.04, 0.065, iron)
        for (let j = 0; j < 8; j++) panel(k, (j - 3.5) * 0.174, 8.75, 0.063, 0.158, 1.94, chalk)
        for (const s of [-1, 1]) k.box(0, 8.74 + s * 0.68, 0.079, 1.51, 0.09, 0.05, iron)
      })
      hip(
        k,
        [
          [-1.88, 1.32],
          [0.86, 1.32],
          [0.86, -1.32],
          [-1.88, -1.32],
        ],
        10.31,
        11.52,
        slate,
        0,
        0,
        chalk
      )
    })
    const bays = [0, 2, 0, 4, 2, 0, 1, 4, 2, 3, 3, 2, 0, 0]
    walls(k, site, h, (face, base, i) => {
      const { w } = face,
        n = bays[i],
        cuts: Opening[] = []
      for (let j = 0; j < n; j++) {
        const x = (w / n) * (j + 0.5 - n / 2)
        for (let floor = 0; floor < 3; floor++) {
          const primary = i === 10 || i === 9
          if (!floor && ((i === 10 && j === 1) || (i === 3 && j === 0))) {
            const foot = threshold(k, site, face, x) + 0.027
            cuts.push(opening(x, foot, 2.11, 2.36 - foot, sliders(2, 0, true), 0.34, iron))
            for (const side of [-1, 1]) k.box(x + side * 0.118, 1.1, -0.25, 0.031, 0.73, 0.06, 'metal:#c5ab79')
            if (i === 10) k.sign(x, 2.667, 0.124, 3.6, 0.47, 'MILLWORKS', '#304344', '#f2e6cd')
          } else if (!floor && (i === 3 || i === 7 || i === 4)) {
            cuts.push(opening(x, 0.31, 2.14, 1.92, sliders(3, 0, true), 0.185, iron))
          } else {
            cuts.push(
              sash(
                k,
                x,
                [0.65, 3.12, 5.75][floor],
                primary ? 1.48 : 1.1,
                [1.55, 1.54, 1.22][floor],
                false,
                primary ? 3 : 1
              )
            )
          }
        }
      }
      if (i === 10) {
        pierced(k, [-w / 2, w / 2], [base, h], millStock, cuts, courses)
        millBricks(k, w, cuts)
      } else pierced(k, [-w / 2, w / 2], [base, h], gault, cuts)
      if (w > 2.4) {
        k.box(0, h - 0.084, 0.069, w, 0.151, 0.174, iron)
        if (w > 7) k.box(w / 2 - 0.18, h / 2, 0.077, 0.106, h, 0.125, iron)
      }
    })
    return true
  },
}
export default model
