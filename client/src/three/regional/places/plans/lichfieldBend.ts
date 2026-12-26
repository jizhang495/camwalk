import { frontGuards } from '../../lichfieldFrontsPlan'
import type { PlacePlan } from '../../places'
import type { Yard } from '../../yardPlan'

// Front gardens, drives and cars on Lichfield Road from 37 to 67 and from 24 to 46, round the
// corner of Cowper Road. The street files w3374384.ts and w23911351.ts have the homes with their
// own walls and fences. The numbers in brackets are Geograph photographs of 2016 to 2026, and the
// survey is that of the Environment Agency of 11 December 2019.
//
// The exact places and the paint of the cars, which were there on one day, and the kinds of the
// shrubs are estimates.
export const yard: Yard = {
  cars: [
    // 37 (7990608)
    { at: [2090.6, 1547.5], yaw: -2.38, paint: 6, scale: 0.95 },
    // 39 (the survey and 7815384), 43 and 45
    { at: [2096.4, 1539.6], yaw: -2.38, paint: 4, scale: 0.95 },
    { at: [2110.7, 1537.2], yaw: -2.96, paint: 1, scale: 0.95 },
    { at: [2115.5, 1538.3], yaw: 2.82, paint: 2, scale: 0.884 },
    // 49, 51 and 53 (8097869 and 7144713)
    { at: [2126.9, 1543.7], yaw: 2.79, paint: 4, scale: 0.95 },
    { at: [2140.2, 1548.3], yaw: 2.78, paint: 6, scale: 0.884 },
    { at: [2142.5, 1549.6], yaw: 2.78, paint: 4, scale: 0.95 },
    // 57 (5008705)
    { at: [2157.3, 1555.7], yaw: 2.78, paint: 4, scale: 0.9 },
    { at: [2161.6, 1558.2], yaw: -1.93, paint: 2, scale: 0.95 },
    // 67
    { at: [2206, 1573.4], yaw: 2.79, paint: 1, scale: 0.9 },
    // 26 (7956530)
    { at: [2083.7, 1574.8], yaw: -0.83, paint: 3, scale: 0.884 },
    // 42 and 46, from the survey
    { at: [2175.2, 1580.1], yaw: -0.37, paint: 5, scale: 0.884 },
    { at: [2188, 1584.6], yaw: -0.33, paint: 0, scale: 0.95 },
  ],
  bins: [
    [2090.9, 1551.1, 0.76, '#27498f'],
    [2092.6, 1549.5, 0.76, '#4c5052'],
  ],
  shrubs: [
    [2093.3, 1547.8, 1.7, '#8a8f66'],
    [2094.3, 1546.8, 1.9, '#7c8a62'],
    [2095.8, 1545.3, 1.9, '#7f8d68'],
    [2096.9, 1544.4, 1.7, '#76855c'],
    [2102.1, 1540.9, 2.2, '#3f5a35'],
    [2149.6, 1553.9, 1.2, '#8f9a4a'],
    [2169.1, 1576.3, 1.5, '#5d7f45'],
    [2182.7, 1581.4, 1.8, '#6f8a45'],
    [2201.8, 1572.9, 1.9, '#4f7038'],
  ],
}

/** Plates with the names of the roads: 34 has the one of Cowper Road on its side fence, 55 the other. */
export const names: { at: [x: number, z: number]; yaw: number; y: number; text: string; wide: number }[] = [
  { at: [2138.08, 1565.67], yaw: 1.24, y: 0.76, text: 'COWPER ROAD', wide: 1.05 },
  { at: [2149.44, 1554.87], yaw: -0.36, y: 0.72, text: 'LICHFIELD ROAD', wide: 1.2 },
]

const { walls, solids } = frontGuards(yard)

export default {
  bounds: [2079, 1534, 2209, 1588],
  walls,
  solids: [...solids],
} satisfies PlacePlan
