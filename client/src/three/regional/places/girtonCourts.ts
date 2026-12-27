import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { burnt, clay, hood, lights, ranges, red } from '../girtonWaterhouse'
import { pitched, sheet, walls } from '../placeParts'
import type { Place } from '../placePainters'
import { hole, level, pierced, quad } from '../wychfieldParts'

// Girton College, Huntingdon Road. The early rooms, Stanley Library and
// Old Wing form the group west of Tower Drive. Later ranges run in the other
// direction towards Woodlands. See also blocks/w155223719 and its site notes.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334 (1984)
// https://www.girton.cam.ac.uk/news/150-years-girton (October 2023)
// Mapped projections, party walls and steps from the CamWalk OSM extract at
// b4224293. EA 2022 1 m composite bounds where present. The precise rhythm of
// openings, private doors, roof junctions, materials and plant are estimates.
// No new route through any enclosed rooms, including the glazed cloister.

function cloister(k: Kit, site: Feature) {
  // The lower run joins the tall hall wall and turns back to the steps.
  // No EA estimate on this narrow outline.
  ranges(k, site, {
    eaves: 3.66,
    ridge: 4.83,
    floors: 1,
    bays: { 0: 1 },
    roofs: [
      [7, 3, 0, 0],
      [2, 2.64, 1.5, 0, 0, 0.94],
    ],
    side(k, { w }, base, i) {
      if (i !== 7 && i !== 1) return false
      const n = i === 7 ? 22 : 15,
        pitch = w / n
      const openings = []
      for (let j = 0; j < n; j++) {
        const x = (j + 0.5 - n / 2) * pitch
        const pane = hole(x, pitch - 0.65, 0.63, 2.15, 0.24)
        openings.push(pane)
        lights(k, pane, 3, clay, 'glass:#344347')
        hood(k, x, 2.86, pitch - 0.63, 0.44, clay)
        if (j > 0) {
          k.box(x - pitch / 2, (base + 2.97) / 2, 0.064, 0.38, 2.97 - base, 0.23, red)
          k.box(x - pitch / 2, 2.82, 0.066, 0.49, 0.16, 0.31, clay)
        }
      }
      pierced(k, [-w / 2, w / 2], [base, 3.66], openings, red)
      k.box(0, 3.51, 0.05, w, 0.14, 0.21, burnt)
      return true
    },
  })
}

// Allies and Morrison, library and archive, RIBA award 2006. The brick
// archive faces the garden, at right angles to its lower glazed link.
// https://www.alliesandmorrison.com/projects/girton-library-and-archive
// The original library is w155223753. The north-east part of this new roof
// climbs towards Campbell Court. The slope and screen spacing are estimated.
function archive(k: Kit, site: Feature) {
  const lead = 'metal:#7a7e7c',
    frame = 'metal:#594f47',
    terra = 'matte:#b06045'
  const h = 3.3
  walls(k, site, h, ({ w }, base, i) => {
    const left = -w / 2,
      right = w / 2
    if (i === 8 || i === 2 || i === 0) {
      quad(k, left, right, base, 0.28, 0, red)
      quad(k, left, right, 0.28, 3.12, 0, 'glass:#53626c')
      const n = Math.ceil(w / 1.46)
      for (let j = 0; j <= n; j++) {
        const x = left + (j * w) / n
        k.box(x, 1.68, 0.046, 0.068, 2.9, 0.13, frame)
        if (j < n && i === 0)
          for (let row = 0; row < 7; row++)
            k.box(x + w / (2 * n), 1.39 + row * 0.24, 0.15, w / n - 0.04, 0.193, 0.095, terra)
      }
      k.box(0, 3.2, 0.055, w, 0.22, 0.25, lead)
    } else if (i === 10 || i === 11) {
      const glass = hole(i === 11 ? -w * 0.21 : 0, i === 11 ? 5.48 : 3.77, 0.26, 2.65, 0.24)
      pierced(k, [left, right], [base, h], [glass], red)
      lights(k, glass, 2, frame, 'glass:#526064')
    } else quad(k, left, right, base, h, 0, red)
  })
  level(k, site.points, h, 'matte:#787d56')
  const [x, z] = site.points[11],
    [u, v] = site.points[0],
    w = Math.hypot(u - x, v - z),
    d = 8.97
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    sheet(
      k,
      [
        [0, h, 0],
        [w, h, 0],
        [w, 4.5, -d],
        [0, 4.5, -d],
      ],
      lead
    )
    for (const a of [0, w]) {
      const p: [number, number, number] = [a, h, 0],
        q: [number, number, number] = [a, h, -d],
        r: [number, number, number] = [a, 4.5, -d]
      sheet(k, a ? [p, q, r] : [r, q, p], red)
    }
    k.at(w / 2, 0, -d, Math.PI, () => quad(k, -w / 2, w / 2, h, 4.5, 0, red))
    for (let j = 0; j < 34; j++) k.box(((j + 0.5) * w) / 34, 3.93, -d / 2, 0.038, 0.059, 9.03, lead, 0.133)
  })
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
        eaves: 10.1,
        ridge: 13.1,
        bays: { 1: 'www..wwwwwwwwwwwwwwwwwwww', 7: 6, 9: 2, 11: 4, 15: 'wwwdwww', 16: 2, 17: 'www..', 18: 2 },
        roofs: [
          [1, 7.94, 1.49, 0, 7],
          [9, 10, 0, 0, 0, 2.92],
          [15, 7.12, 0, 0, 2, 2.84],
        ],
      }),
    w155223723: (k, b) =>
      ranges(k, b, {
        eaves: 10,
        ridge: 13.1,
        bays: { 5: 2, 8: 2, 9: 'd', 10: 15, 12: 7, 13: 2, 14: 2, 16: 5, 18: 2 },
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
    // Stanley Library. Canted end with dark leaded panes looking over the lawn.
    w155223765: (k, b) =>
      ranges(k, b, {
        eaves: 11.5,
        ridge: 15.2,
        hall: true,
        floors: 2,
        bays: { 0: 1, 1: 1, 2: 1, 4: 'www.', 6: 4 },
        roofs: [
          [6, 9.15, 0, 0],
          [1, 4, 0, 0, 0, 1.22],
        ],
      }),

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
        bays: { 0: 1, 1: 1, 12: 6, 14: 'wwwdww.' },
        roofs: [],
      }),

    // East of Tower Drive. Match the projected bays on the inside of
    // Woodlands Court and the paired stair ends looking onto Orchard Drive.
    w155223732: (k, b) =>
      ranges(k, b, {
        eaves: 10.5,
        ridge: 12.9,
        bays: { 0: 5, 2: 2, 4: 4, 6: 2, 8: 'www...', 10: '..dww', 11: 6, 12: 1, 14: 2, 15: 'd.', 16: 4 },
        roofs: [
          [0, 7.91, 0, 46.3, 5],
          [2, 5.9, 0, 0, 0, 2.15],
          [6, 5.9, 0, 0, 0, 2.15],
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
