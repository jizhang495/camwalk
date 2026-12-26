import { frontGuards } from '../../lichfieldFrontsPlan'
import type { PlacePlan } from '../../places'
import { post, type Yard } from '../../yardPlan'

// Front gardens, drives and cars of the pairs on Cowper Road, 57 to 75 and 56 to 74. The street
// file w3995583.ts has the homes with their own walls and fences. The numbers in brackets are
// Geograph photographs of 2021 to 2025, and the survey is that of the Environment Agency of
// 11 December 2019.
//
// The exact places and the paint of the cars, which were there on one day, and the kinds of the
// shrubs are estimates.
export const yard: Yard = {
  cars: [
    // 75 and 73 (7956534)
    { at: [2140.3, 1608.4], yaw: -0.24, paint: 2, scale: 0.95 },
    { at: [2139.2, 1613], yaw: 2.93, paint: 3, scale: 0.95 },
    // 63, and 61 (8339344)
    { at: [2129.4, 1649.8], yaw: -0.25, paint: 6, scale: 0.884 },
    { at: [2128.2, 1654.1], yaw: 1.33, paint: 0, scale: 0.95 },
    // 57 (8181566)
    { at: [2125.4, 1667.3], yaw: 1.32, paint: 2, scale: 0.95 },
    // 56a, 74, 60 and 64, from the survey and 7664461
    { at: [2109.1, 1665.9], yaw: -1.83, paint: 4, scale: 0.884 },
    { at: [2128.2, 1592.4], yaw: -1.8, paint: 1, scale: 0.95 },
    { at: [2113.9, 1647.7], yaw: -1.81, paint: 2, scale: 0.884 },
    { at: [2116.8, 1635.5], yaw: -1.81, paint: 6, scale: 0.95 },
  ],
  bins: [
    [2126, 1672.3, -1.82, '#27498f'],
    [2125.8, 1673, -1.82, '#2f6b3d'],
    [2130.3, 1658.4, -1.81, '#2b2d2f'],
  ],
  shrubs: [
    [2136.1, 1626.1, 1.5, '#6f8a45'],
    [2136.9, 1622.5, 1.4, '#8c9a55'],
    [2111.4, 1658.4, 2.2, '#a39a45'],
    [2110.9, 1662.8, 2.4, '#6b6b42'],
    [2120.1, 1628, 1.7, '#5d7f45'],
    [2124.4, 1612.5, 1.6, '#6f8a45'],
  ],
}

/** Lamp with the give way sign beside the front corner of 34. */
export const sign: [x: number, z: number] = [2138.5, 1567.4]

const { walls, solids } = frontGuards(yard)

export default {
  bounds: [2106, 1566, 2148, 1692],
  walls,
  solids: [...solids, ['lamp', post(sign, 0.2), 6]],
} satisfies PlacePlan
