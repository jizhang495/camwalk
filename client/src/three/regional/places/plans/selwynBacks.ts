import { gardenBackPlan } from '../../gardenBackPlan'

// Selwyn Gardens w3997890. Follow the existing frontage hedges and the mature planting
// behind the houses. Leave the grounds at New Pinehurst undivided.
//
// No 6, Robert Davies Architects, April 2026, p. 3, places generous gardens either side,
// two drives to the south and shared gardens to the north. Mature hedges also appear in the
// sale details of No 9 (undated, read December 2026).
// https://docs.planning.org.uk/20260415/179/TD41URDXFK400/zk0att1h2xgwbx8h.pdf#page=3
// https://www.onthemarket.com/details/16434050/
//
// OSM 16 December 2026 and Environment Agency 1 m first and last returns, 11 December 2019.
// The survey shows groups of trees and some long boundaries. Individual lines, heights,
// finishes and gates are estimates.
export default gardenBackPlan(
  [-1127, 423, -954, 567],
  [
    // North villas. The high return behind Nos 6 and 5 skirts the trees along w148617109 and
    // w465648381. Pick up the hedge at w161867957, well clear of the west drive at
    // w161867965.
    ['privet', 1.8, [-1061.08, 460.54], [-1059.34, 451.74], [-1068.8, 440.9], [-1067.06, 426.95]],
    ['hedge', 1.91, [-1067.06, 426.95], [-1053.91, 428.86], [-1038.9, 423.47], [-1023.47, 425.22]],
    ['privet', 1.72, [-1023.47, 425.22], [-1001.91, 430.28]],
    ['hedge', 1.79, [-1027.47, 450.07], [-1023.47, 425.22]],
    ['board', 1.76, [-1001.91, 430.28], [-1004.89, 446.9], [-1009, 471.24]],

    // Keep the approach to the mews w206268508 open. The wider plot at w161867960 stops short
    // of the Pinehurst garages and the neighbouring gables.
    ['privet', 1.79, [-991.54, 462.02], [-988.52, 446.45], [-985.75, 435.73]],
    ['stain', 1.68, [-985.75, 435.73], [-970.89, 437.34]],
    ['hedge', 1.91, [-970.89, 437.34], [-954.46, 439.17]],
    ['stain', 1.68, [-954.46, 439.17], [-958.96, 460.9]],

    // Inside the bend, w161868211 and the pair beside it. Turn east behind w161868206 and
    // w161868212. Leave their drives and the shared grounds to the south clear.
    ['privet', 1.72, [-1051.66, 483.16], [-1055.06, 502.21], [-1056.29, 510.5]],
    ['board', 1.76, [-1056.29, 510.5], [-1041.28, 512.38]],
    ['hedge', 1.91, [-1036.03, 484.29], [-1039.06, 501.05], [-1041.28, 512.38]],
    ['stain', 1.68, [-1041.28, 512.38], [-1026.48, 517.63], [-1015.01, 520.78]],
    ['weathered', 1.55, [-1023.71, 496.34], [-1026.48, 517.63]],
    ['board', 1.76, [-1049.55, 525.61], [-1023.07, 530.49]],
    ['privet', 1.72, [-1023.07, 530.49], [-1025.03, 543.36]],
    ['stain', 1.68, [-1023.07, 530.49], [-1020.39, 519.3]],
    ['hedge', 1.83, [-1025.03, 543.36], [-1043.74, 540.6], [-1064.67, 537.46]],

    // The longer southern gardens at w161868213, w161868210, w161868207 and w161868208. End
    // at the old flank of the next block.
    ['privet', 1.78, [-1010.24, 491.36], [-1015.01, 520.78], [-1015.98, 533.02]],
    ['board', 1.76, [-1023.07, 530.49], [-1015.98, 533.02]],
    ['hedge', 1.87, [-1015.98, 533.02], [-996.35, 535.86], [-994.04, 536.93]],
    ['stain', 1.68, [-994.04, 536.93], [-980.67, 538.52]],
    ['privet', 1.72, [-980.67, 538.52], [-968.87, 538.78]],
    ['hedge', 1.91, [-985.97, 491.68], [-988.68, 509.25], [-994.04, 536.93]],
    ['board', 1.76, [-975.8, 506.69], [-980.67, 538.52]],
    ['stain', 1.68, [-962.73, 495.84], [-965.92, 516.99], [-968.87, 538.78]],

    // West of the bend. The back of No 9, w161867959, is close to the mapped wood w465648381.
    // Use boards along the house wall, broader hedges either side. Keep the garage and both
    // side drives clear.
    ['privet', 1.72, [-1075.12, 501.42], [-1093.98, 495.23], [-1113.36, 492.23]],
    ['hedge', 1.83, [-1113.36, 492.23], [-1117.28, 511.96]],
    ['privet', 1.82, [-1072.18, 519.79], [-1093.77, 516.31], [-1117.28, 511.96]],
    ['stain', 1.68, [-1117.28, 511.96], [-1118.31, 514.89], [-1120.26, 524.72], [-1121.29, 531.64]],
    ['hedge', 1.91, [-1080.82, 538.92], [-1099.63, 535.19], [-1121.29, 531.64]],
    ['privet', 1.72, [-1121.29, 531.64], [-1126.42, 558.26]],
    ['stain', 1.68, [-1126.42, 558.26], [-1102.85, 562.47], [-1081.55, 566.18]],
  ]
)
