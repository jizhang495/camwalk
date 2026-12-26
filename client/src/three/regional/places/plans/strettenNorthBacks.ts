import { gardenBackPlan } from '../../gardenBackPlan'

// Stretten Avenue above Bateson Road. The western side of the allotments on the map sets
// the garden depth opposite the semis. Use the back corners and party walls on either side
// of the road, leaving the wider north end open beside the garage.
//
// Fenced east-facing back gardens and gates beside the houses are described by local agents
// (undated, read December 2026). The exact pairs with gates are estimates.
// https://www.zoopla.co.uk/for-sale/details/74940593/
// https://www.martinco.com/properties-for-sale/3-bedrooms-house-in-stretten-avenue-cambridge-cb4/100979003700/
//
// OSM 16 December 2026 and Environment Agency 1 m first and last returns, 11 December 2019.
// The survey shows groups of trees and some long boundaries. Individual lines, heights,
// finishes and gates are estimates.
export default gardenBackPlan(
  [-19, -1838, 109, -1698],
  [
    // East of w4076011, w175585099 to w175584097. Keep the footpath w973245699 and the
    // Bateson Road allotments w962755677 outside the return.
    ['privet', 1.78, [76.55, -1698.43], [85.33, -1724.9]],
    ['board', 1.76, [85.33, -1724.9], [101.39, -1773.74]],
    ['hedge', 1.91, [101.39, -1773.74], [107.89, -1798.69]],
    ['hedge', 1.91, [45.14, -1708.29], [76.55, -1698.43]],
    ['board', 1.76, [47.36, -1715.17], [78.74, -1705.05]],
    ['privet', 1.72, [50.51, -1721.53], [80.99, -1711.82]],
    ['stain', 1.68, [51.36, -1728.58], [83.12, -1718.24]],
    ['weathered', 1.55, [53.52, -1734.65], [85.33, -1724.9]],
    ['board', 1.76, [57.85, -1740.24], [87.14, -1730.39]],
    ['stain', 1.68, [57.99, -1747.7], [89.64, -1738]],
    ['gate', 1.64, [57.72, -1746.82], [57.99, -1747.7], [58.29, -1748.61]],
    ['weathered', 1.55, [61.87, -1753.31], [91.69, -1744.23]],
    ['board', 1.76, [62.21, -1760.33], [94.05, -1751.42]],
    ['stain', 1.68, [65.5, -1766.39], [95.86, -1756.92]],
    ['privet', 1.72, [66.84, -1773.35], [98.22, -1764.09]],
    ['board', 1.76, [68.05, -1780.03], [100.3, -1770.43]],
    ['hedge', 1.91, [70.27, -1786.5], [102.34, -1777.4]],
    ['weathered', 1.55, [75.25, -1800.45], [105.79, -1790.61]],
    ['stain', 1.68, [78.41, -1810.44], [107.89, -1798.69]],

    // Opposite row, w169320776 to w175583606. Leave the north garage at w169320778 and its
    // approaches clear.
    ['stain', 1.68, [-18.45, -1729.14], [-7.25, -1761.78]],
    ['privet', 1.72, [-7.25, -1761.78], [2.11, -1796.11]],
    ['hedge', 1.81, [2.11, -1796.11], [16.79, -1836.97]],
    ['privet', 1.72, [9.08, -1720.56], [-18.45, -1729.14]],
    ['stain', 1.68, [11.11, -1726.85], [-16.27, -1735.49]],
    ['weathered', 1.55, [13.93, -1733.56], [-13.97, -1742.22]],
    ['weathered', 1.43, [15.25, -1739.87], [-11.76, -1748.64]],
    ['stain', 1.68, [16.77, -1746.82], [-9.67, -1754.74]],
    ['board', 1.76, [17.15, -1753.57], [-7.25, -1761.78]],
    ['privet', 1.72, [18.75, -1760.27], [-5.45, -1768.37]],
    ['board', 1.76, [21.04, -1766.53], [-3.86, -1774.22]],
    ['stain', 1.68, [24.95, -1772.43], [-1.94, -1781.26]],
    ['gate', 1.64, [24.64, -1771.47], [24.95, -1772.43], [25.26, -1773.41]],
    ['board', 1.76, [25.34, -1779.25], [-0.18, -1787.72]],
    ['hedge', 1.91, [26.94, -1786.08], [1.63, -1794.36]],
    ['stain', 1.68, [31.75, -1791.48], [3.79, -1800.8]],
    ['privet', 1.72, [33.74, -1798.32], [6.19, -1807.48]],
    ['stain', 1.68, [35.93, -1804.71], [8.5, -1813.9]],
    ['hedge', 1.91, [42.24, -1812.28], [11.75, -1822.94]],
    ['board', 1.76, [39.77, -1823.55], [14.86, -1831.61]],
    ['stain', 1.68, [45.36, -1828.69], [16.79, -1836.97]],
  ]
)
