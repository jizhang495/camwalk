import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  backEaves,
  brick,
  casement,
  dark,
  drain,
  eave,
  frontEaves,
  hipped,
  main,
  roofs,
  sides,
  slate,
  spread,
  white,
} from '../regional/cromwellCourt'
import { shopBack, shopsId } from '../regional/kingStreetNorthPlan'
import { box, door, pierced, type Hole } from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { leaf } from '../regional/quaysideParts'
import { elevation, mix } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Cromwell Court, flats of Sidney Sussex College, built in the 1980s according to the
// King Street appraisal of the city council. Architect and exact year were not found.
// https://www.greatercambridgeplanning.org/media/teyn0xkk/king-street.pdf
// https://www.geograph.org.uk/photo/3821142 (26 October 2013, tower from the east)
// https://www.geograph.org.uk/photo/3951794 (19 February 2014, rounded stair)
// https://www.geograph.org.uk/photo/4161835 (21 June 2014, corner of Belmont Place)
// https://www.geograph.org.uk/photo/4326711 (6 December 2014, corner window)
// The photographs show the front, the tower and the stair. Roofs follow the public laser
// survey. Windows and doors on the west, north and court sides are estimates in the
// manner of the front.
const top = main.y - 0.2
/** Four storeys and the corner window, to the east. */
const tower: Vec2[] = [
  [548.75, -380.95],
  [556.85, -381.2],
  [557.5, -392.6],
  [548.95, -392.9],
]
const high = { y: 11.68, slope: 0.25, over: 0.55 }
/** Rounded stair on Belmont Place, and the lift head behind it. */
const stair: Vec2[] = [
  [557.2, -383.3],
  [558, -383.9],
  [558.8, -384.7],
  [559.2, -385.9],
  [559.1, -387.5],
  [558.4, -388.8],
  [557.4, -389.5],
]
const lift: Vec2[] = [
  [553.6, -389.25],
  [553.4, -383.6],
]
const crown = 14.4
const courts: Vec2[][] = [
  [
    [525.1, -393.5],
    [533.7, -391.9],
    [533.2, -383.4],
    [524.4, -383.1],
  ],
  [
    [540.3, -390.9],
    [548.8, -389.5],
    [548.5, -383.9],
    [539.6, -383.5],
  ],
]
const floors = [0.95, 3.75, 6.5]
const bays = (w: number, n: number) => Array.from({ length: n }, (_, i) => ((i + 0.5) / n - 0.5) * w)
const openings = (xs: number[], sills: number[], w = 1.4, h = 1.3) =>
  sills.flatMap((sill) => xs.map((x): Hole => ({ x, sill, w, h })))

/** Round the corners of a line once more. */
const rounded = (line: Vec2[]) => [
  line[0],
  ...line
    .slice(1)
    .flatMap((p, i): Vec2[] => [
      ...(i ? [mix(line[i], p, 0.25)] : []),
      ...(i < line.length - 2 ? [mix(line[i], p, 0.75)] : []),
    ]),
  line[line.length - 1],
]

export default {
  id: 'r2298535',
  name: 'Cromwell Court',
  aliases: ['Cromwell Court, Sidney Sussex College'],
  view: [565.6, -373.6, 558.8, -384.6, 6],
  wall: brick,
  roof: slate,
  mass(k, site) {
    // Both models count their heights from the level of the shops.
    const shops = region.buildings.find((b) => b.id === shopsId) ?? site,
      rise = k.scope === 'district' ? foundationLevel(shops) - foundationLevel(site) : 0
    k.at(0, rise, 0, 0, () => {
      const wall = (a: Vec2, b: Vec2, paint: (w: number, base: number, grade: (x: number) => number) => void) =>
        elevation(k, shops, a, b, paint)
      const upper = (a: Vec2, b: Vec2, paint: (w: number) => void) =>
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
          paint(Math.hypot(b[0] - a[0], b[1] - a[1]))
        )
      const glaze = (holes: Hole[]) => {
        for (const o of holes) casement(k, o.x, o.sill, o.sill + o.h, o.w)
      }

      // West side, along the way to the garden.
      const nw: Vec2 = [517.9, -402.2],
        west: Vec2 = [517.3, -393.8],
        south: Vec2 = [516.7, -383.5]
      wall(nw, west, (w, base) => {
        const holes = openings(bays(w, 2), floors)
        pierced(k, box(w, base, top), holes, brick)
        glaze(holes)
      })
      wall(west, south, (w, base, grade) => {
        const x = 3.6,
          foot = grade(x) + 0.12,
          entry: Hole = { x, sill: base + 0.01, w: 1.5, h: foot + 2.3 - base },
          holes = [...openings(bays(w, 3), floors.slice(1)), ...openings(bays(w, 3).slice(0, 2), [floors[0]])]
        pierced(k, box(w, base, top), [...holes, entry], brick)
        glaze(holes)
        // Glazed doors, an estimate. The steps from the street end here.
        for (const s of sides) leaf(k, x + s * 0.37, foot + 1.13, -0.09, 0.74, 2.22, 1, 2, white, 0.09)
        k.box(x, foot + 2.27, -0.07, 1.5, 0.08, 0.1, white)
        k.box(x, foot - 0.08, 0.2, 1.7, 0.16, 0.6, 'flags:#b9b4a9')
        k.box(x, foot + 2.55, 0.45, 2.1, 0.1, 0.9, white)
        k.box(x, foot + 2.61, 0.45, 2.16, 0.05, 0.96, dark)
      })
      wall(south, shopBack[0], (w, base) => {
        const holes = openings([0.2], floors.slice(1))
        pierced(k, box(w, base, top), holes, brick)
        glaze(holes)
        drain(k, w / 2 - 0.2, 0.1, top)
      })
      // The wall stands a little before the attic of the shops.
      upper(shopBack[0], [517.3, -380.42], (w) => plate(k, box(w, 5.8, top), [], brick))
      // Low wall round the strip beside it, with an iron gate at the head of the steps.
      const yard: Vec2[] = [west, [516, -393.9], [514.9, -383.8], [516, -383.8], south]
      yard.slice(1).forEach((b, i) =>
        wall(yard[i], b, (w, base, grade) => {
          const lid = grade(0) + 1.12
          if (i === 2) {
            for (let j = 0; j <= 8; j++) k.box((j / 8 - 0.5) * (w - 0.1), lid - 0.5, -0.1, 0.02, 1, 0.02, dark)
            for (const y of [0.06, 0.98]) k.box(0, lid - y, -0.1, w - 0.08, 0.04, 0.03, dark)
            return
          }
          k.box(0, (base + lid) / 2, -0.115, w, lid - base, 0.23, brick)
          k.box(0, lid + 0.03, -0.115, w + 0.05, 0.07, 0.29, 'portland:#c9c3b5')
        })
      )

      // The long back, on the drive.
      const ne: Vec2 = [557.7, -396.1]
      wall(ne, nw, (w, base, grade) => {
        const xs = bays(w, 11),
          doors = [xs[3], xs[8]],
          holes = [
            ...openings(xs, floors.slice(1)),
            ...openings(
              xs.filter((x) => !doors.includes(x)),
              [floors[0]]
            ),
          ],
          entries = doors.map((x): Hole => ({ x, sill: base + 0.01, w: 1, h: grade(x) + 2.2 - base }))
        pierced(k, box(w, base, top), [...holes, ...entries], brick)
        glaze(holes)
        for (const { x } of entries) {
          door(k, x, grade(x), 1, grade(x) + 2.2, '#3d4a4f', { glazed: true, frame: white })
          k.box(x, grade(x) + 2.4, 0.35, 1.7, 0.08, 0.7, white)
        }
        for (const x of [-w / 2 + 0.3, xs[5] - 1.83, w / 2 - 0.3]) drain(k, x, 0, top)
      })

      // Belmont Place: a door at the head of the ramp, the round stair and the end of the back range.
      const corner: Vec2 = [556.8, -381.2]
      const under = high.y - 0.2
      wall(corner, stair[0], (w, base, grade) => {
        const foot = grade(0) + 0.2,
          entry: Hole = { x: 0.15, sill: base + 0.01, w: 1.1, h: foot + 2.25 - base }
        pierced(
          k,
          [
            [-w / 2, base],
            [w / 2, base],
            [w / 2, under],
            [-w / 2 + 1, under],
            [-w / 2 + 1, 10.1],
            [-w / 2, 10.1],
          ],
          [entry],
          brick
        )
        leaf(k, entry.x, foot + 1.1, -0.09, 1.1, 2.2, 1, 2, white, 0.1)
        k.box(entry.x, foot + 2.38, 0.35, 1.5, 0.1, 0.7, white)
        leaf(k, -w / 2 + 0.5, (10.1 + under) / 2, -0.06, 1, under - 10.1, 1, 1, white, 0.09)
        k.box(-w / 2 + 0.5, 10.07, 0.02, 1.06, 0.06, 0.2, white)
        // Pale paving of the ramp, rising to the threshold.
        k.box(0.1, foot - 0.12, 0.8, w, 0.22, 1.7, 'flags:#dcd8ce')
        k.box(-1.75, foot - 0.2, 0.85, 1.7, 0.22, 1.7, 'flags:#dcd8ce', 0, 0, 0.09)
      })
      const round = rounded(stair)
      round
        .slice(1)
        .forEach((b, i) => wall(round[i], b, (w, base) => plate(k, box(w + 0.01, base, crown), [], brick)))
      const shaft = [stair[stair.length - 1], ...lift, stair[0]]
      shaft.slice(1).forEach((b, i) => upper(shaft[i], b, (w) => plate(k, box(w, 11.4, crown), [], brick)))
      wall(stair[stair.length - 1], ne, (w, base) => {
        const step = -w / 2 + 3.15,
          holes = [...openings([-w / 2 + 1.75], [...floors, 9.35], 1), ...openings([w / 2 - 1.7], floors)]
        pierced(
          k,
          [
            [-w / 2, base],
            [w / 2, base],
            [w / 2, top],
            [step, top],
            [step, under],
            [-w / 2, under],
          ],
          holes,
          brick
        )
        glaze(holes)
        drain(k, step + 0.2, 0, top)
      })

      // Upper floors of the tower over the roofs.
      const [sw, se, tne, tnw] = tower
      upper(sw, se, (w) => {
        plate(
          k,
          [
            [-w / 2, 5.9],
            [w / 2, 5.9],
            [w / 2, 10.1],
            [w / 2 - 0.85, 10.1],
            [w / 2 - 0.85, under],
            [-w / 2, under],
          ],
          [],
          brick
        )
        leaf(k, w / 2 - 0.425, (10.1 + under) / 2, -0.06, 0.85, under - 10.1, 1, 1, white, 0.09)
        k.box(w / 2 - 0.42, 10.07, 0.02, 0.92, 0.06, 0.2, white)
        k.box(w / 2 - 0.05, (10.1 + under) / 2, -0.05, 0.1, under - 10.1, 0.1, white)
      })
      upper(tne, tnw, (w) => {
        const holes = openings(bays(w, 2), [9.7])
        pierced(k, box(w, 8.2, under), holes, brick)
        glaze(holes)
      })
      upper(tnw, sw, (w) => {
        const holes = openings(bays(w, 3), [10])
        pierced(k, box(w, 8.2, under), holes, brick)
        glaze(holes)
      })

      // Roofs, and the low ones over the common rooms in the two courts.
      roofs(k, [shopBack[1], shopBack[0]])
      const cap = spread(tower, high.over)
      hipped(k, cap, high)
      cap.forEach((p, i) => eave(k, p, cap[(i + 1) % 4], high.y, high.over))
      const drum = spread([...round.slice(0, -1), stair[stair.length - 1], ...lift], 0.32)
      hipped(k, drum, { y: crown + 0.1, slope: 0.3 })
      drum.forEach((p, i) => {
        const q = drum[(i + 1) % drum.length]
        if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.05) eave(k, p, q, crown + 0.1, 0.32)
      })
      eave(k, backEaves[2], backEaves[3], main.y, main.over)
      eave(k, backEaves[1], backEaves[2], main.y, main.over)
      eave(k, backEaves[3], mix(frontEaves[0], frontEaves[3], 0.6), main.y, 0.8)
      courts.forEach((ring, j) => {
        const low = spread(ring, -0.02).reverse()
        hipped(k, low, { y: 4.75 + 0.2 * j, slope: 0.32 }, { paint: 'slate:#73767a' })
        ring.forEach((a, i) => {
          const b = ring[(i + 1) % 4]
          upper(a, b, (w) => {
            const holes = openings(bays(w, i % 2 ? 2 : 3), [6.5])
            pierced(k, box(w, 4.5, top), holes, brick)
            glaze(holes)
            // The boards of two walls meet in the corner without crossing.
            k.box(0, main.y - 0.1, 0.44, w - (i % 2 ? 0.94 : 0.9), 0.2, 0.06, white)
            k.box(0, main.y - 0.2, 0.22, w - 0.9, 0.03, 0.44, white)
          })
        })
      })
    })
    return true
  },
} satisfies BuildingDetail
