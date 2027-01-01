import type { Feature } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { box, on } from '../churchillCollegeGrids'
import { buff, cloister, cloisterGarden, gardenFront, poolFront } from '../girtonCloister'
import { chapelRooms, early, hospitalRoof } from '../girtonDormers'
import { archive } from '../girtonDuke'
import { russet, tiles } from '../girtonJoinery'
import { chair, table } from '../girtonReading'
import { stanley } from '../girtonStanley'
import { ranges, red } from '../girtonWaterhouse'
import { pave, pitched, walls } from '../placeParts'
import type { Place } from '../placePainters'
import { glass, hole, level, pierced, quad } from '../wychfieldParts'
import { campbell, courtTables, laurels } from './plans/girtonCourts'

// Girton College, Huntingdon Road. The early rooms, Stanley Library and
// Old Wing form the group west of Tower Drive. Later ranges run in the other
// direction towards Woodlands. See also blocks/w155223719 and its site notes.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334 (1984)
// https://www.girton.cam.ac.uk/news/150-years-girton (October 2023)
// Mapped projections, party walls and steps from the CamWalk OSM extract at
// b4224293. EA 2022 1 m composite bounds where present. The precise rhythm of
// openings, private doors, roof junctions, materials and plant are estimates.
// No new route through any enclosed rooms, including the glazed cloister.

// The court was replanted in 2018. The College's July 2022 programme
// shows the laurel bed flanked by dark metal folding chairs.
function* campbellCourt(k: Kit) {
  pave(k, box(campbell, -4.6, -24.39, 19.48, -9.38), 0.023, 'herringbone:#cab18b')
  const stand = (u: number, v: number, draw: () => void) => {
    const [x, z] = on(campbell, u, v)
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, campbell.yaw, draw))
  }
  const [l, back, r, front] = laurels
  stand((l + r) / 2, (back + front) / 2, () => {
    k.box(0, 0.063, 0, r - l, 0.13, front - back, 'matte:#624e3d')
    for (let j = 0; j < 8; j++)
      leafyShrub(
        k,
        [((j % 4) - 1.5) * 1.13, 0.096, j < 4 ? 0.54 : -0.54],
        1.58,
        1.17,
        foliage(j % 3 ? '#8b9f4e' : '#738c42'),
        { seed: j + 7, cards: 38 }
      )
  })
  yield
  for (const [u, v] of courtTables) {
    stand(u, v, () => {
      const metal = 'metal:#434140'
      table(k, 1.54, 0.76, 'matte:#7c7771', metal, 0.71)
      for (const s of [-1, 1])
        for (const t of [-1, 1])
          k.at(0.42 * s, 0, 0.584 * t, t > 0 ? Math.PI + s * 0.13 : -s * 0.16, () => chair(k, '#474545', metal))
    })
    yield
  }
  for (let i = 0; i < 16; i++)
    stand(2.1 + 0.83 * i, -9.56, () =>
      clump(k, [0, 0.03, 0], 0.34 + 0.046 * (i % 4), 0.77, i % 3 ? '#8da16c' : '#929187', {
        seed: i,
        cards: 10,
      })
    )
}

// Small service buildings around the turn of Orchard Drive. Use mapped
// openings towards the yard rather than a row of domestic windows. Eaves and
// ridge for w61737337, w155223745, w155223746 and w155223764 are estimates.
function service(
  h: number,
  ridge: number,
  edge: number,
  n: number,
  depth: number,
  doors: number[],
  tint: string
) {
  return (k: Kit, site: Feature) => {
    walls(k, site, h, ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      quad(k, l, r, base, h, 0, tint)
      k.box(0, h - 0.09, 0.012, w, 0.16, 0.22, 'metal:#545b59')
      if (i !== edge) return
      const pitch = w / n
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n / 2) * pitch,
          span = Math.min(pitch - 0.36, 3.65)
        if (doors.includes(j)) {
          const top = Math.min(h - 0.25, 3.06)
          quad(k, x - span / 2, x + span / 2, base, top, 0.022, 'metal:#626863')
          for (let b = 1; b < 11; b++)
            quad(k, x - span / 2, x + span / 2, (b * top) / 11, (b * top) / 11 + 0.042, 0.043, '#454947')
          for (const s of [-1, 1])
            k.box(x + (s * span) / 2, (base + top) / 2, 0.078, 0.11, top - base, 0.19, 'metal:#40403c')
          k.box(x, top + 0.061, 0.041, span + 0.29, 0.15, 0.19, 'metal:#464543')
        } else {
          quad(k, x - span * 0.37, x + span * 0.37, h - 1.35, h - 0.48, 0.024, 'glass:#535f63')
          for (const s of [-1, 0, 1])
            k.box(x + s * span * 0.37, h - 0.91, 0.05, 0.063, 0.91, 0.082, 'metal:#deddd1')
          k.box(x, h - 1.38, 0.04, span * 0.79, 0.085, 0.16, 'stone:#ccc8b9')
        }
      }
      if (h < ridge)
        k.at(0, 0, -depth / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: depth / 2,
            eaves: h,
            ridge,
            finish: 'metal:#7a7672',
            wall: tint,
            trim: '#545b59',
            over: 0.17,
          })
        )
    })
    level(k, site.points, h, 'metal:#686863')
  }
}

export default {
  *paint(k) {
    yield* campbellCourt(k)
    yield* cloisterGarden(k)
  },
  homes: {
    w155223718: cloister,

    // Early court. The short ends of Old Wing abut Orchard and Hospital.
    // Private steps w155223798 meet the middle of edge 7 and w155223782
    // reaches the third bay of the rear wall (edge 22).
    w155223721: (k, b) =>
      ranges(k, b, {
        eaves: 10.1,
        ridge: 13.9,
        bays: { 1: 3, 3: 2, 5: 1, 7: 'wdw', 9: 1, 11: 2, 13: 1, 16: 3, 18: 3, 22: 'wwd' },
        roofs: [
          [1, 9.25, 0, 35.7, 3],
          [7, 6.2, 0, 0, 0, 2.81],
          [16, 10, -0.03, 0, 0, 3.4],
          [22, 6, 0, 0, 0, 2.6],
        ],
      }),
    w155223722: (k, b) =>
      ranges(k, b, {
        eaves: 7.51,
        ridge: 13.1,
        floors: 2,
        cover: tiles,
        wall: russet,
        side(k, { w, h }, base, i) {
          if (i !== 1) return false
          early(k, w, base, h, false)
          return true
        },
        bays: { 7: 6, 9: 2, 11: 4, 15: 'wwwdwww', 16: 2, 17: 'www..', 18: 2 },
        roofs: [
          [1, 7.94, 1.49, 0, 7],
          [9, 10, 0, 0, 0, 2.92],
          [15, 7.12, 0, 0, 2, 2.84],
        ],
      }),
    w155223723: (k, b) =>
      ranges(k, b, {
        eaves: 7.51,
        ridge: 13.1,
        floors: 2,
        cover: hospitalRoof,
        wall: russet,
        side(k, { w, h }, base, i) {
          if (i !== 10) return false
          early(k, w, base, h, true)
          return true
        },
        bays: { 5: 2, 8: 2, 9: 'd', 12: 7, 13: 2, 14: 2, 16: 5, 18: 2 },
        roofs: [
          [10, 7.55, 8.2, 0, 5],
          [14, 11, 0, 0, 0, 2.44],
          [16, 5.6, 0, 0, 0, 2.3],
          [8, 13.5, 0, 0, 0, 2.9],
        ],
      }),
    w155223724: (k, b) =>
      ranges(k, b, {
        eaves: 10.1,
        ridge: 12.9,
        bays: { 2: 2, 4: 1, 6: 'wdw', 8: 2, 10: 3, 11: 4, 12: 2, 14: 9 },
        roofs: [
          [14, 7.36, 6.69, 0, 4],
          [2, 7.63, 0, 0, 0, 2.44],
          [6, 7.5, 0, 0, 0, 2.63],
          [11, 7.14, 0, 0, 0, 2.74],
        ],
      }),
    w155223765: stanley,

    // Lower ranges on the service side of the cloister.
    w155223725: (k, b) =>
      ranges(k, b, {
        eaves: 3.8,
        ridge: 6.4,
        floors: 1,
        bays: { 1: 3, 3: 1, 4: 2, 6: 'wdw', 7: 'wwww..' },
        roofs: [
          [7, 10.11, 0, 0],
          [1, 7.6, 0, 0, 0, 2.43],
          [3, 8, 0, 0, 0, 1.31],
        ],
      }),
    w155223728: (k, b) =>
      ranges(k, b, {
        eaves: 5.3,
        ridge: 8,
        floors: 1,
        bays: { 1: 1, 3: 1, 8: 1, 9: 'wwd', 12: 2, 15: 2, 16: 2, 17: 4 },
        roofs: [
          [17, 7.04, 0, 0],
          [9, 12.91, 0, 0, 0, 2.6],
        ],
      }),
    w155223755: service(3.3, 3.3, 1, 4, 5.3, [], red),
    w155223763: (k, b) =>
      ranges(k, b, {
        eaves: 6.7,
        ridge: 9.5,
        floors: 2,
        bays: { 5: 1, 10: 2, 11: 1, 13: 2, 17: 1, 19: 2, 21: 'wwwwdww', 22: 2 },
        roofs: [
          [9, 9.61, 16.6, 0, 2],
          [21, 7.6, 0, 0, 1, 2.71],
          [13, 6.36, 0, 0, 0, 1.81],
        ],
      }),
    w155223730: (k, b) =>
      ranges(k, b, {
        eaves: 8.3,
        ridge: 8.3,
        floors: 2,
        // Centre the door on the private steps w155223787. The bay spacing is estimated.
        wall: buff,
        bays: { 0: 1, 1: 1 },
        side(k, { w }, base, i) {
          if (i === 7) {
            const slit = hole(0, 0.413, 3.68, 1.93, 0.198)
            pierced(k, [-w / 2, w / 2], [base, 8.3], [slit], buff)
            glass(k, slit, -0.189, { frame: '#bfa98e', bar: 0.039 })
            return true
          }
          if (i === 12) {
            gardenFront(k, w, base)
            return true
          }
          if (i !== 14) return false
          poolFront(k, w, base)
          return true
        },
        roofs: [],
      }),

    // East of Tower Drive. Match the projected bays on the inside of
    // Woodlands Court and the paired stair ends looking onto Orchard Drive.
    w155223732: (k, b) =>
      ranges(k, b, {
        eaves: 7.85,
        ridge: 12.9,
        floors: 2,
        cover: tiles,
        wall: russet,
        side: (k, { w, h }, base, i) => chapelRooms(k, w, base, h, i),
        bays: { 10: '..dww', 12: 1, 14: 2, 15: 'd.' },
        roofs: [
          [0, 7.91, 0, 46.3, 5],
          [14, 10, 3.47, 0, 0, 2.56],
        ],
      }),
    w155223735: (k, b) =>
      ranges(k, b, {
        eaves: 10.3,
        ridge: 12.9,
        // The private steps on w155223788 come up to the last bay of edge 17.
        bays: { 1: 2, 3: 7, 5: 2, 7: 'wwwwd', 9: 2, 13: 2, 15: 4, 17: 'wwwd', 19: 6, 21: 3 },
        roofs: [
          [3, 7.5, 19.63, 26.64, 5],
          [1, 6.1, 0, 0, 0, 2.29],
          [5, 6.1, 0, 0, 0, 2.29],
          [13, 8, 0, 0, 0, 2.21],
          [17, 10.9, 0, 0, 0, 2.47],
        ],
      }),
    w155223737: (k, b) =>
      ranges(k, b, {
        eaves: 9.5,
        ridge: 12.5,
        later: true,
        bays: { 0: 1, 2: 2, 4: 7, 6: 3, 8: 8, 10: 2, 13: 2, 15: '..wwwwwwwwwwwwwww', 17: 2 },
        roofs: [
          [15, 8.29, 2.5, 14.42, 4],
          [2, 6, 0, 0, 0, 2.52],
          [6, 6, 0, 0, 0, 2.65],
          [10, 6, 0, 0, 0, 2.52],
        ],
      }),
    w155223738: archive,
    w155223740: (k, b) =>
      ranges(k, b, {
        eaves: 3.1,
        ridge: 5.1,
        floors: 1,
        bays: { 3: 'wwdwwwww...', 5: 'wwwwwwwdwwwww..' },
        roofs: [
          [5, 7, 0, -9.44],
          [1, 2.16, 3.45, 0, 0, 0.83],
        ],
      }),

    // Ash Court return, pool and gym. Leave attached walls blank.
    w155223764: service(5.73, 6.22, 0, 3, 7.92, [0], red),
    w273081503: service(3.2, 4, 1, 7, 4.71, [], red),
    w274229458: service(3, 3, 3, 17, 2.97, [2, 15], red),
    w155223745: service(2.76, 3.45, 1, 1, 5.1, [0], 'brick:#925947'),
    w155223746: service(2.53, 2.53, 1, 2, 2.7, [0, 1], 'metal:#807d78'),
    w61568822: service(3.8, 6.1, 0, 6, 9.45, [0, 1, 4], 'brick:#a16651'),
    w61737337: service(3.13, 4.47, 0, 9, 6.41, [0, 2, 3, 5, 8], 'metal:#7d8177'),
  },
} satisfies Place
