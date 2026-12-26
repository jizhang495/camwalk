import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import pond from '../../client/src/three/regional/places/plans/hauserPond'

test('The Hauser Forum crossing follows the surveyed deck above the pond', () => {
  // Bilinear samples from EA TL45nw, 11 December 2019, last-return DSM
  // less 5.38 m. At the lower landing the bare-earth return is 8.708 m.
  for (const [x, z, deck] of [
    [-1866.12, -528, 10.893],
    [-1867.52, -523, 10.751],
    [-1868.5, -519.5, 10.65],
    [-1868.98, -516, 10.504],
    [-1869.53, -512, 10.335],
    [-1870.2, -507.1, 10.156],
    [-1870.32, -506, 10.151],
    [-1870.97, -500, 9.917],
    [-1871.63, -494, 9.673],
    [-1872.28, -488, 9.348],
    [-1872.8, -483.2, 9.192],
  ]) {
    const height = terrainHeight(x, z)
    assert.ok(Math.abs(height - deck) < 0.04, 'deck at ' + [x, z] + ' is ' + height)
  }
})

test('Both approaches meet the landing and the side steps return to the level boardwalk', () => {
  const check = (x: number, z: number, u: number, v: number, slope: number) => {
    const distance = Math.hypot(u - x, v - z)
    const n = Math.ceil(distance * 10)
    let previous = terrainHeight(x, z)
    for (let i = 1; i <= n; i++) {
      const a = x + ((u - x) * i) / n
      const b = z + ((v - z) * i) / n
      const height = terrainHeight(a, b)
      assert.ok(Math.abs(height - previous) < (slope * distance) / n, 'abrupt grade at ' + [a, b])
      previous = height
    }
  }
  // The original 1 m survey ends at z = -528. Include the join with
  // the surrounding 16 m survey on the square and at Coton Path.
  check(-1860.5, -545.5, -1868.5, -519.5, 0.1)
  check(-1868.5, -519.5, -1870.2, -507.1, 0.1)
  check(-1870.2, -507.1, -1872.8, -483.2, 0.1)
  check(-1872.8, -483.2, -1873.3, -479, 0.1)
  check(-1870.4, -506, -1874.1, -506.4, 0.65)
  for (let x = -1875; x >= -1910; x--) {
    const z = -506.4 + ((x + 1874.1) * 4.2) / 36
    assert.ok(Math.abs(terrainHeight(x, z) - 9.1) < 0.03, 'boardwalk at ' + [x, z])
  }
})

test('The solid edges follow the change of level at the boardwalk steps', () => {
  // A solid sits at the height of its midpoint. At the uphill end the
  // timber must still stand above the 29 cm automatic step.
  for (const [name, line, , height] of pond.walls) {
    if (name !== 'boardwalk-north' && !name.startsWith('treads-')) continue
    for (let i = 1; i < line.length; i++) {
      const [x, z] = line[i - 1]
      const [u, v] = line[i]
      const top = terrainHeight((x + u) / 2, (z + v) / 2) + height
      const high = Math.max(terrainHeight(x, z), terrainHeight(u, v))
      assert.ok(top - high > (name === 'boardwalk-north' ? 0.29 : 0.9), name + ' at ' + [x, z])
    }
  }
})
