import type { Vec2 } from '../../geo'
import { solidLine, solidPost, type Solid } from './solidSpans'

// Hedges and shrubs of St Matthew's Gardens which belong to the entrance blocks and to
// the four pavilions of the lawn. Places are map points. This file holds no drawing
// code, because the route planner loads it.
//
// Places, lengths and heights are from the Environment Agency survey of 11 December 2019,
// moved onto the outlines of the map. Seen in photographs:
// - the tall hedge before 235 to 249: https://www.geograph.org.uk/photo/4813578 (20 June 2015)
//   and https://www.geograph.org.uk/photo/5655022 (29 August 2017, with a copper length in it)
// - the low hedges before 1 to 15: https://www.geograph.org.uk/photo/5708613 (16 March 2018)
// - the beds round the pavilions: https://www.geograph.org.uk/photo/7354502 (2 December 2022)
// The survey blurs single shrubs, so the number in each bed and most colours are estimates.
// The bed north of the north-west pavilion stands up to 1.2 m further south than in the survey,
// because the mapped path runs through it.

const green = '#668a42',
  copper = '#b3855f',
  bright = '#93a146'

export type Hedge = { line: Vec2[]; height: number; depth: number; tint: string }
/** Clipped hedges between the railings and the entrance lawn, by building. */
export const lodgeHedges: Record<string, Hedge[]> = {
  w884149437: [
    {
      line: [
        [1616.7, -309],
        [1619.3, -308.85],
      ],
      height: 1.15,
      depth: 0.85,
      tint: green,
    },
    {
      line: [
        [1620.6, -308.75],
        [1622.4, -308.6],
      ],
      height: 1,
      depth: 0.85,
      tint: bright,
    },
  ],
  w884149422: [
    {
      line: [
        [1623.8, -270.9],
        [1624, -274.7],
      ],
      height: 1.35,
      depth: 1.1,
      tint: green,
    },
    {
      line: [
        [1626.6, -277.35],
        [1628.5, -278.15],
        [1632.1, -279.75],
      ],
      height: 1.75,
      depth: 1.3,
      tint: green,
    },
    {
      line: [
        [1632.1, -279.75],
        [1635.4, -280.85],
      ],
      height: 1.68,
      depth: 1.25,
      tint: copper,
    },
    {
      line: [
        [1635.4, -280.85],
        [1638.4, -281.8],
        [1640.2, -283.3],
      ],
      height: 1.72,
      depth: 1.3,
      tint: green,
    },
  ],
}

const gold = '#aeb23a',
  sage = '#76845e',
  leafy = '#55682f',
  bronze = '#84503f'
export type Shrub = [x: number, z: number, width: number, height: number, tint: string]
/** Loose shrubs beside the hedges and in the beds round the pavilions, by building. */
export const lodgeShrubs: Record<string, Shrub[]> = {
  w884149437: [
    [1619.95, -308.85, 1.23, 0.75, gold],
    [1623.3, -309.2, 1.43, 0.8, gold],
    [1624.5, -310.3, 1.69, 0.95, leafy],
  ],
  w884149422: [
    [1624.4, -269.3, 1.82, 0.95, leafy],
    [1624.9, -267.7, 1.69, 0.8, sage],
    [1625.6, -266.3, 1.82, 1.1, leafy],
  ],
  // North-west
  w884149327: [
    [1638.8, -333.4, 1.43, 0.85, gold],
    [1640, -333.8, 1.82, 1.05, leafy],
    [1641.3, -334.3, 1.69, 0.95, sage],
    [1642.7, -334.75, 1.82, 1, leafy],
    [1644.1, -335.3, 1.69, 0.95, bronze],
    [1648.9, -332.9, 1.69, 0.8, sage],
    [1650.4, -331.6, 1.95, 0.95, gold],
    [1649.9, -329.6, 2.21, 1.45, leafy],
    [1648.9, -327.8, 1.82, 0.95, bronze],
    [1647.9, -323.4, 1.69, 0.9, leafy],
    [1646.6, -321.7, 2.08, 1.2, sage],
    [1648.2, -321.4, 1.82, 1, gold],
    [1645, -323.2, 1.43, 0.7, leafy],
    [1641.3, -318.7, 1.69, 0.85, leafy],
    [1642.9, -318.5, 1.82, 1, gold],
    [1644.5, -318.2, 1.82, 1.05, leafy],
  ],
  // South-west
  w884149328: [
    [1653.6, -283.9, 1.69, 0.9, gold],
    [1655.2, -284.4, 1.95, 1.2, leafy],
    [1656.8, -284.7, 2.08, 1.3, bronze],
    [1658.4, -284.1, 1.82, 1.1, leafy],
    [1659.2, -281.8, 1.82, 1.1, sage],
    [1660.8, -282, 1.82, 1, gold],
    [1662.6, -282.4, 1.95, 1.15, leafy],
    [1668.5, -281.4, 2.21, 1.45, leafy],
    [1669.8, -280.3, 2.47, 1.75, sage],
    [1668.4, -278.6, 2.21, 1.5, leafy],
    [1667.2, -276.9, 1.82, 1.05, gold],
    [1669.6, -274.6, 2.08, 1.25, bronze],
    [1665.9, -272.6, 1.69, 0.95, leafy],
    [1660.7, -270.8, 1.82, 0.9, leafy],
    [1659, -270.9, 1.56, 0.7, gold],
  ],
  // North-east. The survey has only low cover here.
  w884149326: [
    [1690.4, -336.8, 1.56, 0.65, leafy],
    [1692, -337.4, 1.69, 0.75, gold],
    [1694, -336.6, 1.69, 0.75, leafy],
    [1695.3, -338.1, 1.69, 0.75, sage],
    [1679, -340.9, 1.69, 0.65, sage],
    [1677.3, -340.7, 1.82, 0.7, leafy],
    [1679.2, -346.9, 1.82, 0.95, leafy],
    [1677.7, -347, 1.82, 0.9, bronze],
  ],
  // South-east
  w884149325: [
    [1699.9, -292.9, 1.69, 0.8, leafy],
    [1699.4, -291.4, 1.82, 0.9, gold],
    [1700.4, -290, 1.82, 0.9, sage],
    [1701, -297.9, 1.69, 0.95, leafy],
    [1702.1, -299.2, 1.82, 1, bronze],
    [1705.3, -298.7, 1.82, 1.05, leafy],
    [1705.6, -300.2, 1.82, 1.05, sage],
    [1705.7, -301.6, 1.82, 1.05, leafy],
    [1697.9, -286.6, 2.08, 1.35, leafy],
    [1699.4, -285.9, 1.82, 1.05, gold],
    [1703, -285.4, 1.95, 1.1, leafy],
    [1704.5, -285.3, 1.82, 1, bronze],
  ],
}

/** Hedges stop a walker, and so do the stems of the shrubs. */
export const matthewsPlantingEdges: Solid[] = [
  ...Object.entries(lodgeHedges).flatMap(([id, hedges]) =>
    hedges.flatMap(({ line, depth, height }, i) => solidLine(`${id}-hedge-${i}`, line, depth * 0.9, height))
  ),
  ...Object.entries(lodgeShrubs).flatMap(([id, shrubs]) =>
    shrubs.map(([x, z, width, height], i) => solidPost(`${id}-shrub-${i}`, [x, z], width * 0.55, height))
  ),
]
