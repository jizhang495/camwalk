import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump } from '../../plants'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// Chesterton Mill. Entrance court, paved terraces and drifts of grasses
// from the estate brochure, November 2024, pp. 1, 4–6
// https://www.chestertonmill.com/media/wzokspog/cm-brochure-nov2024.pdf
// The edges of the courts follow the mapped offices and covered cycle
// stores. Side paths, surface colours, bed sizes and species estimated.

function grasses(k: Kit, [x, z]: Vec2, [u, v]: Vec2) {
  const n = Math.ceil(Math.hypot(u - x, v - z) / 0.32)
  absolute(k, () => {
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        a = x + t * (u - x) + 0.17 * Math.cos(i * 4),
        b = z + t * (v - z) + 0.16 * Math.sin(i * 3.6)
      clump(k, [a, k.ground(a, b) - 0.023, b], 0.32 + 0.052 * (i % 4), 0.69, i % 3 ? '#a6a465' : '#d2b776', {
        cards: 9,
        spikes: i % 3 === 0,
        seed: i * 1.92,
      })
    }
  })
}
export default {
  *paint(k) {
    // Let the service road show through both the entrance and the bend.
    pave(
      k,
      [
        [-231.1, -1664.5],
        [-224.8, -1663.3],
        [-222.5, -1675.9],
        [-216.2, -1678.3],
        [-208.9, -1675.9],
        [-212.6, -1659.3],
        [-207.3, -1658.2],
        [-208.4, -1653],
        [-211.7, -1650.9],
        [-211.9, -1649.5],
        [-209.2, -1649],
        [-210.8, -1641.1],
        [-204.3, -1634.8],
        [-187.8, -1631.1],
        [-186.5, -1635.1],
        [-173.2, -1631.3],
        [-171.6, -1636.8],
        [-165.08, -1635.15],
        [-162.52, -1617.52],
        [-203.48, -1625.21],
        [-222.14, -1627.62],
        [-232.86, -1628.65],
        [-228.8, -1652.4],
        [-233.2, -1653.2],
      ],
      -0.037,
      'aggregate:#c1b39b'
    )
    yield
    // Paving from the Studio round to the lower face of the Stockroom.
    pave(
      k,
      [
        [-224.8, -1663.3],
        [-227.1, -1659.07],
        [-231.4, -1659.6],
        [-232, -1656.8],
        [-225.9, -1655.7],
        [-229.4, -1630.64],
        [-233.1, -1628.7],
        [-228.8, -1652.4],
        [-233.2, -1653.2],
        [-231.1, -1664.5],
      ],
      -0.027,
      'flags:#d5ccba'
    )
    yield
    // The enclosed terrace at the base of the white-capped tower.
    pave(
      k,
      [
        [-201.5, -1657.4],
        [-198.4, -1673.3],
        [-190, -1672.02],
        [-189.1, -1659.1],
        [-180.3, -1657.1],
        [-178.74, -1653.92],
        [-182.23, -1641.1],
        [-194.9, -1641.7],
        [-195.8, -1643.2],
        [-189.9, -1647],
        [-195.3, -1648.8],
        [-195.6, -1650.6],
        [-194.5, -1656.1],
      ],
      -0.031,
      'herringbone:#c4ad91'
    )
    yield
    // Long planted strip outside the Longhouse and a shorter return
    // alongside the entrance. Break both strips at doors and corners.
    pave(
      k,
      [
        [-225.37, -1649.22],
        [-224.05, -1648.95],
        [-225.73, -1640.83],
        [-227.05, -1641.1],
      ],
      -0.021,
      'aggregate:#8b8067'
    )
    grasses(k, [-224.72, -1648.7], [-226.35, -1641.34])
    grasses(k, [-177.23, -1626.74], [-170.56, -1625.43])
    yield
    grasses(k, [-190.87, -1643.2], [-186.22, -1642.27])
    for (const [x, z] of [
      [-224.58, -1636.68],
      [-224.09, -1636.44],
      [-223.74, -1636.98],
      [-184.87, -1642.63],
      [-184.52, -1643.02],
    ])
      shrub(k, x, z, 0.46, '#687f4a')
  },
} satisfies Place
