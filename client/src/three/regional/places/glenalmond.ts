import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { magentaCourt, magentaFront, orchidTower, orchidWest } from '../glenalmondAvenue'
import { apartments } from '../glenalmondParts'
import {
  cyanEnd,
  cyanFront,
  cyanRoofs,
  cyanSide,
  cyanStair,
  firebrickFront,
  indigoEnd,
  indigoFront,
  indigoParking,
} from '../glenalmondRail'

// Kaleidoscope. OSM outlines at b4224293, Environment Agency 11 Dec 2019
// roof fits. The high ends on Aqua, Cyan and Indigo include a lighter
// upper floor. Orchid's stepped profile uses individual returns below.
// GrafiK's rendered fronts with scattered colour panels and glass balconies:
// https://spsenvirowall.co.uk/wp-content/uploads/2021/06/Kaleidoscope-Case-Study-1.pdf
// Orchid on the avenue: https://www.geograph.org.uk/photo/7220480 (2022).
// Sienna's brighter west side: https://www.cambridge2000.com/cambridge2000/html/2009/P40118079.html
// Application 21/02601/FUL (2021) proposed replacing timber at Aqua, Cyan and
// Orchid. Use render there. The present panel mix, bay counts, thresholds,
// courtyard faces and the extent of the upper cladding are estimates.
const warm = ['plaster:#a9b048', 'plaster:#dc843c', 'plaster:#b78964']
const cool = ['plaster:#6c9aa8', 'plaster:#b8ba53', 'plaster:#b48057', 'plaster:#cb674b']
const silver = 'metal:#92999c'

// Low wings and a separate upper storey towards the tracks. Retain the
// garden-side lobby positions at the ends of the paths below.
const cyanEaves = 18.55
const cyan = apartments({
  floors: 6,
  height: cyanEaves,
  accents: cool,
  faces: {
    0: cyanFront,
    1: cyanSide,
    2: cyanStair,
    3: cyanSide,
    4: cyanFront,
    5: cyanSide,
    6: cyanStair,
    7: cyanSide,
    8: cyanFront,
    9: cyanSide,
    10: cyanStair,
    11: cyanSide,
    12: cyanFront,
    13: cyanEnd,
    14: 'BfpwDfwBpfwwDwfBpfwwDfwB',
    15: 'ffpw',
  },
})
const indigo = apartments({
  floors: 5,
  height: 16.3,
  doorHead: 2.7,
  accents: cool,
  faces: { 0: indigoFront, 1: { ground: 'pDw', above: indigoEnd }, 2: 'BfpfwpB', 3: 'wfw' },
})

// Orchid, EA TL4555 1 m last-return DSM less DTM, P_10771, 11 December
// 2019. Along edge 0 from the west the roof drops at about 31 m, then
// rises at the return 38.6 m along. 150 cells within the eastern arm
// have median height 24.06 m. A seventh-floor flat supports eight levels.
// https://homes.bidwells.co.uk/properties/glenalmond-avenue-cambridge-cb2-8db5/rps_bid-CAL140036/
// Keep the two entrance bays, heads and shared foundation. Put the cuts
// between existing windows. Their continuation to the rear is estimated.
const orchid = { accents: warm, plaster: 'render:#f5f1e6', crown: 'render:#e9e7dd', doorHead: 2.64 }
const west = 12.1,
  link = 9.16,
  tower = 24.06

function divide([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 {
  return [x + (u - x) * t, z + (v - z) * t]
}

// Estimated private paths. Centre each pair on a lobby and the back edge
// of the nearest pavement, staying off the kerb. Sienna and the round
// building already abut the pavement and need no second run of flags.
const paths: [Vec2, Vec2][] = [
  // East and west of the loop, Magenta and Sepia.
  [
    [1031.29, 1571.59],
    [1027.3, 1573.28],
  ],
  [
    [1047.54, 1534.72],
    [1045.87, 1530.67],
  ],
  [
    [1066.85, 1559.82],
    [1081.62, 1558.5],
  ],
  [
    [999.74, 1609.66],
    [1003.31, 1617.98],
  ],
  [
    [1019.51, 1586.52],
    [1023.03, 1585.03],
  ],
  [
    [984.5, 1599.55],
    [978.81, 1602.02],
  ],
  // Amber and Aqua.
  [
    [1037.2, 1644.17],
    [1041, 1642.9],
  ],
  [
    [1011.26, 1624.62],
    [1010.97, 1623.94],
  ],
  [
    [1051.53, 1631.64],
    [1058.95, 1613.89],
  ],
  // Fitzwilliam Road and the turning head in front of Orchid.
  [
    [996.71, 1556.59],
    [994.41, 1550.66],
  ],
  [
    [971.48, 1566.35],
    [969.19, 1560.45],
  ],
  [
    [1059.8, 1514.75],
    [1058.16, 1520.8],
  ],
  // The three Emerald ranges and the service road by Firebrick.
  [
    [1116.94, 1503.09],
    [1117.5, 1506.65],
  ],
  [
    [1091.95, 1480.17],
    [1092.24, 1480.18],
  ],
  [
    [1092.55, 1458.73],
    [1093.03, 1458.75],
  ],
  [
    [1113.93, 1445.87],
    [1108.7, 1446.6],
  ],
  [
    [1117.37, 1470.13],
    [1116.27, 1470.29],
  ],
  [
    [1123.04, 1529.43],
    [1126.93, 1528.13],
  ],
  // The inner garden paths to Indigo and Cyan.
  [
    [1119.8, 1554.9],
    [1120.24, 1552.3],
  ],
  [
    [1094.41, 1610.66],
    [1090.7, 1607.8],
  ],
  [
    [1083.04, 1636.2],
    [1082.23, 1635.83],
  ],
  [
    [1071.67, 1661.73],
    [1067, 1660.5],
  ],
]

export default {
  *paint(k) {
    // The clipped hedge screens the ramp to Magenta. Keep its foot clear.
    hedge(
      k,
      [
        [1046.67, 1535.08],
        [1023.28, 1544.73],
      ],
      1.16,
      0.68,
      '#48613b'
    )
    yield
    for (const [[x, z], [u, v]] of paths) {
      const d = Math.hypot(u - x, v - z)
      const a = (u - x) / d
      const b = (v - z) / d
      const point = (s: number, w: number): Vec2 => [x + a * s - b * w, z + b * s + a * w]
      pave(k, [point(-0.4, -0.82), point(d, -0.82), point(d, 0.82), point(-0.4, 0.82)], -0.024, 'flags:#cfc6b6')
      yield
    }
  },
  homes: {
    // Early phase. Sienna faces east, across the narrow road to Sepia.
    w126121783: apartments({
      floors: 4,
      height: 11.7,
      accents: warm,
      faces: {
        0: 'wfB',
        1: 'fwBfwDfwBwwBwfDwBfw',
        2: 'Bfw',
        3: 'pwwBpfpwBfppwBwpwf',
      },
    }),
    w126121780: apartments({
      floors: 4,
      height: 11.8,
      accents: cool,
      faces: {
        1: 'wf',
        2: 'BwpfDwfBpwfB',
        3: 'pwBDpfBw',
        6: 'wfBwf',
        9: 'fpBwDw',
      },
    }),
    w126121771: apartments({
      floors: 4,
      height: 11.7,
      accents: warm,
      faces: {
        1: 'BwwBfwf',
        2: 'wfpBwwpBwwpBwwf',
        4: 'ffBwfBwfwBwfBwf',
        6: 'fpBwBpf',
        7: 'fwBpwf',
        9: 'wBwwDfpwBffw',
        10: 'BfpwDwwfpwDwB',
      },
    }),
    // The mapped north edge includes the ramp. The 2022 TL4555 surface
    // model puts the wall about 4.8 m behind it on both sides of the court.
    r2274300(k, site) {
      const outline = site.points.slice()
      outline[8] = divide(outline[8], outline[7], 4.8 / 53.67)
      outline[9] = divide(outline[9], outline[0], 4.8 / 9.55)
      apartments({
        outline,
        floors: 5,
        height: 14.9,
        plaster: 'render:#f4f1e7',
        accents: cool,
        court: 'wpfB',
        courtFaces: { 3: magentaCourt },
        faces: {
          0: 'pfw',
          3: 'fwDfwpf',
          5: 'ww',
          6: 'pfBwwBffBwwBp',
          7: 'fwBpwfwDpfwwBpff',
          8: magentaFront,
        },
      })(k, site)
    },
    w171045218: apartments({
      floors: 4,
      height: 13.1,
      accents: warm,
      crown: silver,
      faces: {
        0: 'fwBpfwBpfwBpfw',
        4: 'BwpwDfpwBwpwDfw',
        5: 'ww',
      },
    }),
    // The three Emerald wings face inwards around the turning lane. The
    // narrow north-facing stair projection on the short block is kept clear.
    w326976679: apartments({
      floors: 4,
      height: 12.1,
      accents: cool,
      faces: {
        0: 'fwDfwpfwDfw',
        3: 'wwfp',
        4: 'BpfwBwfBpfwB',
        5: 'ff',
      },
    }),
    w326976680: apartments({
      floors: 4,
      height: 12.1,
      accents: cool,
      faces: {
        0: 'pfw',
        1: 'BpfwBwwBpfwB',
        2: 'ffw',
        3: 'fwDpfwwpfDwf',
      },
    }),
    w326976677: apartments({
      floors: 4,
      height: 12.7,
      accents: cool,
      faces: {
        0: 'BpfDwB',
        2: 'fw',
        3: '.',
        4: 'f',
        5: '.',
        6: 'wfw',
      },
    }),
    w326976678(k, site) {
      const [a, b, c, d, e, f, g, h] = site.points
      const front = divide(a, b, 9 / 11)
      const back = divide(e, f, 6 / 12)
      const turn = divide(e, f, 4 / 12)
      apartments({
        ...orchid,
        floors: 4,
        height: west,
        outline: [a, front, back, f, g, h],
        adjoining: { 1: link },
        faces: { 0: 'BfwpfDwfp', 1: '.', 2: 'wfBwwp', 5: orchidWest },
      })(k, site)
      apartments({
        ...orchid,
        floors: 3,
        height: link,
        outline: [front, b, turn, back],
        adjoining: { 1: tower, 3: west },
        faces: { 0: 'wB', 2: 'Bp' },
      })(k, site)
      apartments({
        ...orchid,
        floors: 8,
        height: tower,
        outline: [b, c, d, e, turn],
        adjoining: { 4: link },
        faces: { 0: orchidTower, 1: 'Bfpf', 2: 'wwDwpB', 3: 'fpww', 4: '.' },
      })(k, site)
    },
    // Three free-standing blocks between the loop and the busway.
    w326978969: apartments({
      floors: 5,
      height: 15.2,
      accents: ['plaster:#bb5547', ...warm],
      faces: {
        0: 'Bfw',
        1: { ground: 'fpwDwpwf', above: firebrickFront },
        2: 'pfw',
        3: 'BfpwBwfB',
      },
    }),
    w326978970(k, site) {
      indigo(k, site)
      indigoParking(k, site)
    },
    // Malachite's surveyed folds describe the round tower, including two
    // particularly short facets. The balconies look away from the bend.
    w331111613: apartments({
      floors: 7,
      height: 20.2,
      accents: cool,
      faces: {
        0: '.',
        1: 'f',
        2: '.',
        3: 'p',
        4: '.',
        5: 'f',
        6: 'B',
        7: 'f',
        8: 'p',
        9: 'B',
        10: 'f',
        11: '.',
        12: 'p',
        13: 'f',
        14: 'w',
        15: 'f',
        16: 'D',
      },
    }),
    // The projections of the long Cyan range point towards the busway.
    w266126415(k, site) {
      cyan(k, site)
      cyanRoofs(k, site, cyanEaves)
    },
    w266128151: apartments({
      floors: 7,
      height: 21.5,
      crown: silver,
      accents: cool,
      faces: {
        0: 'Bfw',
        1: 'wfBf',
        2: 'wpf',
        3: 'fpwBfw',
        4: 'fwDw',
        5: 'wpf',
      },
    }),
  },
} satisfies Place
