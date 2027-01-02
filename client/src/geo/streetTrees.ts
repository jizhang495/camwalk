import type { Vec2 } from './index'

// Some imported points fall in traffic lanes. Estimate stem positions
// from the local kerbs, walks and planting strips. Keep the original
// seed and use one position for rendering, walking and route planning.
// Each row is the source X and Z, optionally followed by the stem Z and the stem X.
const positions: [number, number, number?, number?][] = [
  // Milton Road by Cook Close and Ramsden Square. The mature trees in
  // https://www.geograph.org.uk/photo/7097441 predate the 2024 works.
  // Centre the stems in the remaining verge between the road and track.
  [1785.3, -2496.3, -2495.29, 1786.24], // n8958023637
  [1804, -2514.2, -2512.76, 1805.33], // n8958023636
  [1818.5, -2527.8, -2526.47, 1819.73], // n8958023635
  [1831.5, -2535.4, -2536.66, 1830.34], // n13961953920
  // w3997769 between the college buildings. The planes stand at the kerb here, with the pavement
  // between them and the wall of the library, https://www.geograph.org.uk/photo/5525372 (2017).
  // The kerb follows residentialKerbs.ts.
  [-736.8, 400.2, 400.35],
  [-717.2, 400.2, 400.47],
  [-697.5, 400.3, 400.5],
  [-677.7, 400.6, 401.05],
  [-664, 400.8, 401.62],
  [-647, 400.8, 401.99],
  [-630.5, 401.3, 402.31],
  [-603.8, 401.8, 402.37],
  // w3997769, then w1590428804, west to east
  [-601, 393.6],
  [-593.9, 402.1, 405.8],
  [-575.3, 401.5, 405.97],
  [-557.6, 401.7, 406.07],
  [-548.8, 394.8],
  [-539.1, 403.6, 405.8],
  [-529.8, 394.3],
  [-521.6, 402.2, 405.41],
  [-512.7, 393.6],
  [-506.2, 402.4, 405.07],
  [-497, 393.3],
  [-485.8, 403.8, 404.61],
  [-477.5, 394, 393.22],
  [-468.8, 403.2, 404.23],
  [-461.7, 392.4],
  [-452.5, 402.4, 403.69],
  [-442.2, 393.5, 392.09],
  [-433.3, 402.5, 402.95],
  [-424.8, 393, 391.42],
  [-415.8, 401.4, 402.28],
  [-400, 401.4, 401.67],
  // w134757107, in the pedestrian paving on Burleigh Street
  [1050, -217.3],
  [1077, -196.7],
  // w4040907. The mapped points fall in the traffic lane of Perne Road. The
  // stems are estimated on the verge behind its west footway.
  [2450.2, 1661.9, 1661.1, 2446.2],
  [2454.1, 1644, 1643.1, 2449.6],
  // Mill Road at Romsey Mill Centre. The mapped point falls on the steps of the entrance w132852503.
  // The stem is estimated at the edge of its forecourt.
  [2111.3, 754.4, 754.3, 2109.2],
  // w3959599. Likewise at the north end of Vinery Road, behind the east footway.
  [2432, 138.3, 139.75, 2434.1],
  // w3128389. Planes of Sturton Street, behind the bollards of the park.
  // See places/plans/sturtonNorth.ts.
  [1505.5, -248.1, -250.22, 1506.51],
  [1480.8, -299.1, -301.06, 1484.59],
  [1476.4, -311, -310.39, 1481.01],
  [1473.9, -318.5, -319.14, 1477.55],
  // w1558096022. Planes along the raised walk of Maids' Causeway. The mapped points stand in the
  // middle of it. The stems are estimated beside its rails, on the outer side where the bank has room.
  [702.8, -413.8, -414.65],
  [716.6, -414.9, -415.65],
  [728.2, -415.8, -417.6],
  [742.5, -416.3, -418.7],
  [765.5, -419.2, -420.5],
  [780.5, -420.8, -421.6],
  // Tenison Road, w143954797. Keep the Citadel row beside the timber posts
  // and the western stems clear of the pavement, rail and bay windows.
  // See mawsonPlan.ts for the 2020 and 2023 views of the posts.
  [1310.1, 457.3, 458.63, 1313.17],
  [1304.6, 469.8, 471.18, 1307.8],
  [1299.1, 481.8, 483.32, 1302.62],
  [1268.3, 547.4, 545.95, 1265.42],
  [1220.1, 666, 664.54, 1216.56],
  // Brookgate, w329465080. Centres of the clipped hedges on the north apron,
  // 5.15 m from the axis. See places/plans/brookgate.ts.
  [1214, 1284.8, 1282.16, 1215.39],
  [1219.3, 1287.3, 1284.89, 1220.57],
  [1225.3, 1290.3, 1288.02, 1226.5],
  // East Road, w54621757. West side by the Civil Justice Centre w172412804.
  [1008.2, 41.3, 40.75, 1007.34],
  [1004.2, 46.9, 46.55, 1003.65],
  [1000.5, 52.3, 52.06, 1000.13],
  // Westbrook Centre, w1327071838 and w1030384246. The new planting
  // strips sit between the through traffic and the two cycle tracks.
  // https://www.greatercambridge.org.uk/news/milton-road-october-monthly-update
  [569.7, -1319.9, -1320.23, 568.79],
  [576.9, -1341.5, -1342.79, 573.37],
  [584.6, -1358.3, -1358.91, 582.95],
  [588.9, -1373.1, -1373.34, 588.23],
  [572.6, -1296.5, -1296.93, 571.32],
  [577.3, -1311.3, -1311.66, 576.21],
  [581.8, -1322.8, -1323.34, 580.32],
  [584.6, -1331.2, -1331.65, 583.36],
  [596.2, -1363.6, -1363.97, 595.18],
  [599.6, -1369.9, -1370.62, 597.61],
  // Past w179616799 and around the bend on w1327071846 and w45460795.
  // Clear both the entry and the separate cycle tracks.
  [631, -1415.1, -1416.1, 631.23],
  [615.6, -1411.5, -1414.03, 612.95],
  [621.4, -1417.5, -1420.06, 618.72],
  [633.2, -1428.3, -1431.25, 631.24],
  [646.6, -1438.8, -1440.98, 645.16],
  // The 34 cm gap between w45460795 and w126946606 contains the perimeter
  // rail. Use the garden margins at w166075655, clear of both entrances.
  [651.2, -1431.7, -1427.92, 653.71],
  [653.9, -1433.3, -1431.35, 658.79],
  // Milton Road beyond the boundary, w43341810 and w1327297866. The cycle
  // track diverges. Keep this row by the back of the flags, with its original spacing.
  [897.9, -1620, -1622.81, 895.7],
  [904.9, -1625.8, -1628.41, 902.86],
  [909.6, -1629.5, -1632.09, 907.58],
  [916.1, -1635.1, -1637.37, 914.33],
  [930.5, -1646.6, -1648.71, 928.85],
  [941.1, -1654.6, -1656.83, 939.4],
  [946.4, -1658.8, -1660.93, 944.77],
  [952.2, -1662.9, -1665.24, 950.41],
  // Further along w1030384245 and by the approach w128216352.
  [1133.2, -1845.4, -1844.45, 1134.93],
  [1134.2, -1847.5, -1846.48, 1136.05],
  [1137, -1853, -1851.89, 1139.02],
  [821.2, -1563.4, -1562.85, 820.54],
  // Pheasant Drive, w501347156 along the boundary of the green w501347268,
  // then w501347158. Keep the trees next to the drive, clear of its paving.
  [-2167.1, -1648.2, -1647.34, -2168.95],
  [-2169.4, -1654, -1652.99, -2171.57],
  [-2171.6, -1658.3, -1657.36, -2173.61],
  [-2174.5, -1663.7, -1662.91, -2176.19],
  [-2220.9, -1637.8, -1638.56, -2220.95],
  [-2246.9, -1636.5, -1637.02, -2246.93],
  // Turing Way, w501347173. North verge between flags and w501347210.
  [-2248.3, -1761.3, -1763.18, -2248.41],
  [-2240.3, -1761.8, -1763.64, -2240.41],
  [-2230.9, -1762.2, -1764.19, -2231.02],
  [-2210.2, -1763.6, -1765.4, -2210.31],
  [-2190.8, -1764.5, -1766.54, -2190.92],
  // South side of the bend at Eddington Avenue and the square, w501347136.
  [-2006.5, -1654.2, -1650.32, -2002.93],
  // Gough Way, w3997858. Grass strips w432924703 and w432924705
  // between the lane and w433457228. See the April 2026 view in goughGardens.ts.
  [-1439.9, 462.4, 461.79, -1440.23],
  [-1454.6, 470.3, 470.22, -1455.82],
  // Riverside, w3875326. On the wide paved margin inside the riverside rail.
  [1439.7, -784.8, -786.53, 1440.01],
  [1449.8, -782.6, -784.73, 1450.18],
  // Cromwell Road w1014648364 and Mill Road w143755556, on the kerb side
  // of each pavement. Ross Street w143755562 has space behind its west flags.
  [1998.4, 161, 160.39, 2000.01],
  [1809.9, 684.6, 684, 1810.15],
  [2014.8, 750.6, 750.51, 2012.47],
  [2015.3, 747.8, 748.19, 2012.68],
  // Swann’s Road w51285822, Abbey Walk w513363349 and Homerton Street
  // w28657610. Clear the near corner of w48204812 at Abbey Walk.
  [2294.5, -1114.9, -1112.54, 2291.31],
  [1545.8, -238.2, -238.97, 1546.66],
  [1176.9, 1670, 1667.1, 1176.82],
  // By the service lanes w1507192131 and w3994638. The latter has the wall
  // of the boathouse immediately to the east, so the stem goes on the west.
  [579.4, -1206.5, -1208.55, 578.8],
  [646.7, -1029.2, -1029.31, 643.76],
  // Inside the bend of w138996690, clear of both arms of the drive
  // and the Sidgwick Avenue footway on w3997769.
  [-807.9, 392.6, 389.33, -805.05],
  // Perse Way, w4072472. Between the carriageway and path w1354887906.
  [-82.5, -2211.7, -2211.52, -81.41],
  // Jesus Green, r464. Align the near plane with the southern row along
  // w58535168, https://www.geograph.org.uk/photo/8219008 (25 December 2025).
  [406.1, -864, -865.14, 405.97],
  // r463 and r471 interrupt the line between r489 and r455 on the map.
  // The photograph and clusters of high EA last returns suggest stems
  // about 5.5 m from the axis of w58535168, like their neighbours.
  [325.1, -902.8, -904.39, 325.86],
  [309.1, -910.5, -912.6, 308.72],
]

const key = (x: number, z: number) => Math.round(x * 10) * 131072 + Math.round(z * 10)
export const streetTrees = new Map<number, Vec2>(
  positions.map(([x, z, stem, across]) => [key(x, z), [across ?? x, stem ?? z]])
)
export function streetTree(x: number, z: number) {
  return streetTrees.get(key(x, z))
}
