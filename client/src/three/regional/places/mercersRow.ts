import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { works } from '../coldhamsWorks'

// Swanns Road, Mercers Row and the eastern yards. December 16 2026 OSM
// extract, regional EA 2022 composite. Keep the mapped volumes, including
// the returns through the loading yards. The council's 2024 Design Review
// Panel pack for 24/03964/FUL shows the brick frontage, green sheeted shed
// and concrete apron in the existing site photos (p.17). The proposed
// replacement units are not evidence for what stands on these footprints.
// https://democracy.cambridge.gov.uk/documents/s68263/24-03964-FUL%20Mercers%20Row%20Appendix%202%20Design%20Review%20Panel.pdf
// The exact finishes, entrance and shutter positions, roof folds and extent
// of each apron are estimates. Keep the fronts unlettered. Only w171931863
// lacks a height range. No openings through the collision outline.

const red = 'brick:#ae795f',
  buff = 'gault:#c5a581'
const pale = 'metal:#c0c4bc',
  dark = 'metal:#58676d',
  green = 'metal:#697e70'

export default {
  homes: {
    // The long west hall, two-span showroom and shared wall of the
    // narrower pair facing the side driveway off the bend (w120447072).
    w146611932: works({
      eave: 1,
      heights: [7, 8.1],
      lights: 6,
      brick: buff,
      sheet: 'metal:#a29e91',
      shutter: dark,
      walls: { 0: 'GP.OOD', 1: '', 2: 'L..L', 3: '...H..HH..P' },
    }),
    w144873185: works({
      eave: 1,
      heights: [6.8, 8.1],
      spans: 2,
      lights: 5,
      brick: red,
      sheet: pale,
      shutter: 'enamel:#26485e',
      walls: { 0: 'SSSDSSGP', 1: 'L..HH..L', 2: '.HP..H.', 3: '' },
    }),
    w144965325: works({
      eave: 1,
      heights: [8.3, 10],
      lights: 5,
      brick: 'brick:#966454',
      sheet: dark,
      shutter: 'enamel:#b24437',
      walls: { 0: 'SDOG', 1: '', 2: 'P.H', 3: 'H..L..H' },
    }),
    w798807092: works({
      eave: 3,
      heights: [8.5, 9.8],
      lights: 3,
      brick: red,
      sheet: 'metal:#8795a0',
      shutter: 'metal:#d2d7d7',
      walls: { 0: 'PGW', 1: 'OO.H..HL', 2: 'L..', 3: '' },
    }),
    // Depot. The uninterrupted edge 8 faces Mercers Row across a
    // narrow strip. Group the loading doors inside the service court.
    w144965330: works({
      eave: 8,
      heights: [6.1, 7.2],
      spans: 2,
      lights: 5,
      brick: buff,
      sheet: pale,
      shutter: 'metal:#547882',
      walls: { 0: 'P', 1: '.H.', 2: 'GGW', 4: 'PGG', 6: 'L', 7: 'G..WP', 8: 'WWH..H..L.H', 9: 'WH.' },
    }),
    // L-shaped one-storey shell. The level lidar return is 6 m,
    // one metre above the mapped height. Follow the survey here.
    w145247499: works({
      eave: 3,
      heights: [6, 6],
      brick: 'painted:#d4cbb8',
      sheet: 'metal:#577480',
      shutter: 'enamel:#c56337',
      roof: 'matte:#707676',
      walls: { 0: 'SWDSW', 1: '.HH.', 2: '.L..H.P', 3: '..H..L.H..', 4: '.W.', 5: '..H.WP' },
    }),
    // Irregular hut opposite the machinery halls. Height estimated.
    w171931863: works({
      eave: 2,
      heights: [3.6, 3.6],
      brick: buff,
      sheet: green,
      shutter: dark,
      walls: { 1: 'H', 2: 'WPW', 4: 'G', 5: 'L', 7: 'W', 9: 'P.' },
    }),
    w171931901: works({
      eave: 1,
      heights: [5.8, 7],
      brick: red,
      sheet: 'metal:#a09a85',
      shutter: green,
      walls: { 0: 'WO', 1: 'H.H', 2: 'P..', 3: 'OGP' },
    }),
    w171931859: works({
      eave: 6,
      heights: [6.3, 8],
      lights: 7,
      brick: 'brick:#916453',
      sheet: green,
      shutter: 'metal:#536962',
      roof: 'metal:#536e64',
      walls: { 0: '.L..H...L.P', 3: 'HP.', 6: 'GP.GG...GGL', 7: 'H..L.' },
    }),
    w171931911: works({
      eave: 0,
      heights: [8.2, 9.4],
      lights: 3,
      brick: red,
      sheet: 'metal:#7e8e88',
      shutter: dark,
      walls: { 0: '.GGL.', 1: 'H..', 2: 'L..H', 3: 'PG.W' },
    }),
  },
  // Flush hardstanding beneath the mapped service routes. Keep the
  // asphalt, footways and kerb returns of w3875388 above it.
  *paint(k) {
    pave(
      k,
      [
        [2169.8, -1220.6],
        [2197.9, -1244.1],
        [2204.9, -1244.2],
        [2228.5, -1261.5],
        [2234.7, -1241],
        [2218, -1228],
        [2209, -1215.4],
        [2174, -1215.4],
      ],
      -0.035,
      'asphalt:#aba9a2'
    )
    yield
    pave(
      k,
      [
        [2264, -1259.5],
        [2293, -1278],
        [2311, -1249],
        [2294, -1227],
        [2291, -1217],
        [2282, -1215.4],
        [2275, -1224],
        [2283, -1229],
        [2268, -1249],
      ],
      -0.037,
      'pavement:#c4bfb5'
    )
    yield
    pave(
      k,
      [
        [2307, -1329.6],
        [2316, -1316],
        [2303, -1303],
        [2292, -1319],
      ],
      -0.035,
      'asphalt:#a9a6a0'
    )
    yield
    pave(
      k,
      [
        [2306, -1285],
        [2350, -1318],
        [2379.4, -1297],
        [2361, -1275],
        [2344, -1244],
        [2332, -1249],
      ],
      -0.036,
      'pavement:#b7b4ad'
    )
  },
} satisfies Place
