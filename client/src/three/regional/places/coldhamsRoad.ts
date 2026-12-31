import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { works } from '../coldhamsWorks'
import { showroom } from '../newmarketShowroom'

// OSM 16 December 2026: loading courts, frontages and service accesses.
// EA 2022 composite: local eaves / ridge ranges. Only w133378407 and
// w133378412 have fitted ridge directions. All other pitches, bay positions,
// colours, unit divisions and apron edges are estimates. Names omitted.
//
// Bidwells, Unit 22 Coral Park (2026), pp.1–2. Henley Road trading estate:
// paired horizontal windows, brown profiled sheet over masonry, red roller
// shutter, translucent roof panels. The measured clear eaves are inside.
// https://s3-eu-west-1.amazonaws.com/agents-society-assets-files/ef233e2c782342e239b0a382edb72ff4-unit-22-coral-park-cambridge-preliminary-details.pdf
// Coldhams Road industrial estate, JLL (Feb 2023) and Bidwells (May 2024).
// Use the grey recladding, blue shutters and separate pedestrian doors as
// local precedents only. The unit numbers do not fix individual OSM IDs.
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2023/02/JLL-Coldhams-Road-Unit-3-Final.pdf
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2024/05/Coldhams-Road-Brochure.pdf

const dark = 'metal:#4f575d',
  grey = 'metal:#a6a8a2',
  blue = 'enamel:#315e8c'
const red = 'brick:#a26950',
  buff = 'gault:#c5a17d',
  brown = 'metal:#765546'
const coral = { brick: red, sheet: brown, shutter: 'enamel:#ae3530' }

export default {
  homes: {
    // Retail park. Edge 2 faces the NW footway w922956873 and the car park.
    // Edge 0 takes deliveries. The long walls meet one another and the
    // next units w42232572 and w42232562, so keep all four blind.
    // https://www.cambridgeretailpark.co.uk/wp-content/uploads/2023/11/B1055_CRP_Map.pdf
    w42232573: works({
      eave: 1,
      heights: [8.2, 10],
      brick: 'painted:#c5bcb0',
      sheet: dark,
      shutter: 'enamel:#246e72',
      lights: 4,
      walls: { 0: 'P.G.L', 1: '', 2: showroom, 3: '' },
    }),
    w42232575: works({
      eave: 3,
      heights: [8.1, 10],
      brick: 'gault:#b69e7e',
      sheet: 'metal:#dbdad3',
      shutter: 'metal:#5f6870',
      lights: 4,
      walls: { 0: 'L.P.G', 1: '', 2: 'OSDSO', 3: '' },
    }),

    // The short north and long south terraces both face Henley Road,
    // with the loading apron in the west. Preserve the rear of the
    // northern terrace and the cutback at the southern end of the other.
    w226419703: works({
      ...coral,
      eave: 0,
      heights: [6.9, 8.5],
      lights: 12,
      spans: 2,
      // The end of footway w1408672533 meets edge 5 at 4.0 m from
      // the west corner. Centre the first personnel door on that path.
      walls: { 0: 'L...H...HP...H...L', 1: 'L..PHH.', 2: 'GGW', 4: 'PGGP.GG.WWGPGG.DOO', 5: 'P.PHH' },
    }),
    w226419709: works({
      ...coral,
      eave: 0,
      heights: [6.8, 8.4],
      lights: 19,
      walls: {
        0: 'H...P...L...H...P...H...L...P..',
        1: '.H.WP.',
        2: 'OOPGOOPGGPOOWDPGGPOOOPWG',
        3: '.HW',
        4: 'ODGOGDGGDWO',
        5: 'OO.H.',
      },
    }),
    // Narrow stores opening into the two branches of the service court.
    w1368472897: works({
      eave: 1,
      heights: [3.3, 3.3],
      brick: buff,
      sheet: grey,
      shutter: 'metal:#656869',
      walls: { 0: 'L', 1: 'GGGPGGGGLG', 3: '..H..H..' },
    }),
    w1368472916: works({
      eave: 0,
      heights: [3.2, 3.2],
      brick: 'brick:#9e7057',
      sheet: dark,
      shutter: 'metal:#798181',
      walls: { 0: 'PGGLGGGPGG', 1: 'L', 2: '.H..HH..L' },
    }),
    // No survey range. Match the single-storey stores to the south.
    w1368472898: works({
      eave: 1,
      heights: [3.3, 3.6],
      brick: buff,
      sheet: 'metal:#a4ada9',
      shutter: dark,
      walls: { 0: 'L', 1: 'GPGGG', 3: 'H..H.' },
    }),

    // The small north-east court. The gabled two-storey range and shed
    // below it meet the same lane. Leave the western end of w133378405
    // blind where the single-storey annex abuts it. The lidar median of
    // that annex is 4.5 m. Allow a slight rise for its mapped gable.
    w133378407: works({
      eave: 1,
      heights: [5.2, 6.8],
      brick: red,
      sheet: 'metal:#b4b6ad',
      shutter: blue,
      walls: { 0: '.H', 1: 'W..WL.W.', 2: 'WPW', 3: 'OOPW.OPOO' },
    }),
    w133378405: works({
      eave: 1,
      heights: [4.9, 6.2],
      brick: buff,
      sheet: grey,
      shutter: dark,
      lights: 3,
      walls: { 0: 'H..', 1: '.H.P', 2: '', 3: 'GPGW.' },
    }),
    w133390999: works({
      eave: 1,
      heights: [4.3, 4.7],
      brick: 'brick:#926a58',
      sheet: 'metal:#7c817b',
      shutter: blue,
      walls: { 0: '', 1: 'W.H', 2: 'GP', 3: 'WWH' },
    }),
    w1368472904: works({
      eave: 1,
      heights: [3.7, 5.7],
      brick: 'gault:#bda587',
      sheet: 'metal:#6b7779',
      shutter: 'metal:#a0afae',
      lights: 4,
      walls: { 1: 'GGW.WPG', 2: 'L..', 3: 'HH...H.', 4: 'WG' },
    }),
    w133378406: works({
      eave: 7,
      heights: [4.6, 6],
      spans: 2,
      brick: buff,
      sheet: dark,
      shutter: blue,
      lights: 5,
      walls: { 0: 'L..', 1: 'H.G', 2: 'G.P', 3: 'OWPGG..', 4: 'WPG', 6: 'GGW', 7: 'P..H..HH.' },
    }),
    // The rail-side ridge runs with the long north-east eave. Keep
    // the portion of edge 3 touching the smaller building blind.
    w133378412: works({
      eave: 1,
      heights: [3.9, 7.4],
      brick: red,
      sheet: 'metal:#9a9485',
      shutter: 'metal:#596561',
      lights: 6,
      walls: { 0: 'L..', 1: '.HH..P.HH.', 2: 'WPG.', 3: 'GPGH.G....' },
    }),
    // No survey range. Estimate a slightly taller workshop on the return.
    w1368472912: works({
      eave: 4,
      heights: [4.6, 6.2],
      brick: buff,
      sheet: grey,
      shutter: blue,
      lights: 3,
      walls: { 0: '.H..L', 3: '', 4: 'WWPGG', 5: 'G.H.' },
    }),

    // Converted industrial units at the two short loops. No freestanding
    // steeple at the mapped one-storey church or doors on the party wall.
    w133484011: works({
      eave: 4,
      heights: [3.8, 3.8],
      brick: 'brick:#a66b53',
      sheet: 'matte:#dfd4bb',
      shutter: 'enamel:#275b66',
      roof: 'matte:#737773',
      walls: { 0: '', 1: '', 2: '', 3: 'H.P', 4: 'HH.HH.W', 5: 'WDW' },
    }),
    w133378410: works({
      eave: 3,
      heights: [2.9, 6.1],
      brick: 'gault:#b2a183',
      sheet: 'metal:#87847c',
      shutter: 'metal:#4f6069',
      lights: 3,
      walls: { 1: 'PG', 2: 'H..H', 3: 'L.H.P.', 4: '', 5: '', 6: '', 7: 'GWPW.' },
    }),
    // No range on either the island unit or the north-south range.
    w133378411: works({
      eave: 0,
      heights: [4.3, 5.4],
      brick: buff,
      sheet: 'metal:#59636b',
      shutter: 'enamel:#736759',
      walls: { 0: 'P.G.', 1: 'H.H', 2: 'SSDS', 3: '.WW' },
    }),
    w133378408: works({
      eave: 2,
      heights: [5.9, 6.9],
      brick: red,
      sheet: 'metal:#b2b4ac',
      shutter: dark,
      lights: 3,
      walls: { 0: '.L..H.P', 1: 'GPW', 2: 'WOWDOOW', 3: 'H..' },
    }),
    w133378409: works({
      eave: 0,
      heights: [5.4, 6.4],
      brick: 'brick:#aa7155',
      sheet: 'metal:#867f75',
      shutter: 'enamel:#455b56',
      lights: 3,
      walls: { 0: 'HH.H.', 1: '.L.', 2: 'GWPW', 4: 'W', 5: 'H.' },
    }),

    // Workshop west of the museum arrival on Rene Court.
    w133374376: works({
      eave: 5,
      heights: [4.4, 6.2],
      brick: 'brick:#9d684f',
      sheet: grey,
      shutter: 'metal:#4b666f',
      walls: { 0: 'H..P', 1: 'G.W', 3: 'WPW', 4: 'L.', 5: '.HH..' },
    }),
    // Both service kiosks lack height samples. Dimensions above ground
    // are estimates from the two small single-storey utility footprints.
    w1368472935: works({
      eave: 0,
      heights: [2.65, 2.65],
      brick: red,
      sheet: 'metal:#797b6d',
      shutter: dark,
      walls: { 0: 'LP', 3: 'L' },
    }),
    w1368472936: works({
      eave: 0,
      heights: [2.5, 2.5],
      brick: buff,
      sheet: 'metal:#636e65',
      shutter: dark,
      walls: { 0: 'P', 2: 'L' },
    }),
  },
  // Hardstanding follows the mouths of the drives. Stay below paths
  // and road ribbons, retaining the original raised walks and drop kerbs.
  *paint(k) {
    const yard = 'asphalt:#a6a3a0',
      concrete = 'pavement:#bcb7ad'
    pave(
      k,
      [
        [2025.2, -455],
        [2025.2, -497],
        [2048, -549],
        [2061, -533],
      ],
      -0.033,
      concrete
    )
    yield
    pave(
      k,
      [
        [2044, -551],
        [2068, -607],
        [2083, -615],
        [2101, -643],
        [2068, -570],
        [2104, -555],
        [2095, -524],
      ],
      -0.035,
      yard
    )
    yield
    pave(
      k,
      [
        [2179, -673],
        [2204, -674.7],
        [2195, -649],
        [2210.6, -636],
        [2206, -622],
        [2176, -635],
        [2162, -638],
      ],
      -0.035,
      concrete
    )
    yield
    pave(
      k,
      [
        [2175, -636],
        [2166, -609],
        [2208, -592],
        [2206, -582],
        [2161, -603],
        [2152, -614],
        [2159, -633],
      ],
      -0.033,
      yard
    )
    yield
    pave(
      k,
      [
        [2151, -604],
        [2154, -588],
        [2184, -573],
        [2171, -549],
        [2150, -558],
        [2130, -568],
      ],
      -0.035,
      yard
    )
    yield
    pave(
      k,
      [
        [2110, -507],
        [2124, -536],
        [2140, -537],
        [2167, -523],
        [2150, -487],
        [2125, -480],
        [2125, -495],
        [2107, -496],
      ],
      -0.033,
      concrete
    )
    yield
    pave(
      k,
      [
        [2104, -477],
        [2112, -496],
        [2112, -465],
        [2104, -455],
      ],
      -0.035,
      yard
    )
    yield
    pave(
      k,
      [
        [2105, -428],
        [2134, -439],
        [2149, -442],
        [2143, -414.7],
        [2137, -415],
        [2140, -428],
        [2132, -430],
        [2120, -428],
        [2117, -419],
        [2105, -418],
      ],
      -0.034,
      yard
    )
  },
} satisfies Place
