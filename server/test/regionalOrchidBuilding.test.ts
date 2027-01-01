import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { terrainHeight } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import type { Kit } from '../../client/src/three/kit'
import glenalmond from '../../client/src/three/regional/places/glenalmond'
import { Faces, look } from './homeChecks'

const site = region.buildings.find((b) => b.id === 'w326976678')!

function orchid() {
  const faces = new Faces()
  glenalmond.homes.w326976678(faces as unknown as Kit, site)
  return faces
}

test('Orchid steps down to a short link before the tall east return', () => {
  const faces = orchid()
  // EA TL4555, P_10771, 11 December 2019. Heights at metre cell centres
  // on the west return, main range, both ends of the link and the tower.
  for (const [x, z, height] of [
    [1042.7, 1510.17, 12.07],
    [1066.71, 1509.87, 12.05],
    [1073.8, 1507.08, 9.13],
    [1075.82, 1506.14, 9.2],
    [1079.85, 1505.26, 24.05],
    [1088.64, 1512.52, 24.03],
  ]) {
    const hit = look(faces, new Vector3(x, 30, z), new Vector3(0, -1, 0))
    assert.ok(hit.front && Math.abs(30 - hit.distance - height) < 0.2, 'roof at ' + [x, z])
  }
  // Look from the link at the two exposed walls above its roof.
  for (const side of [-1, 1]) {
    const ray = new Vector3(35.6, 0, -14.9).normalize().multiplyScalar(side)
    const hit = look(faces, new Vector3(1073.8, 10.7, 1507.08), ray)
    assert.ok(hit.front && hit.distance > 3 && hit.distance < 4)
  }
})

test('Both Orchid lobbies keep their original bays and the common terrain datum', () => {
  const faces = orchid()
  for (const [edge, t] of [
    [0, 0.5],
    [3, 2.5 / 6],
  ]) {
    const [a, b] = site.points[edge]
    const [u, v] = site.points[edge + 1]
    const x = a + (u - a) * t
    const z = b + (v - b) * t
    const out = new Vector3(b - v, 0, u - a).normalize()
    const sill = terrainHeight(x + 0.3 * out.x, z + 0.3 * out.z) - foundationLevel(site) + 0.04
    // Aim off centre to miss the handles. Only the door is recessed.
    const depth = (y: number) => {
      const p = new Vector3(x + 0.45 * out.z, y, z - 0.45 * out.x).addScaledVector(out, 0.5)
      return look(faces, p, out.clone().negate()).distance - 0.5
    }
    for (const y of [sill - 0.02, 2.66]) assert.ok(Math.abs(depth(y)) < 0.01)
    for (const y of [sill + 0.02, 2.62]) assert.ok(Math.abs(depth(y) - 0.34) < 0.02)
  }
})

test('The five paths by the railway still lead to recessed, closed lobbies at walking level', () => {
  // Approach the doors from the ends of the garden and service-road paving.
  for (const [id, edge, ends] of [
    [
      'w266126415',
      14,
      [
        [1094.41, 1610.66],
        [1083.04, 1636.2],
        [1071.67, 1661.73],
      ],
    ],
    ['w326978970', 1, [[1119.8, 1554.9]]],
    ['w326978969', 1, [[1123.04, 1529.43]]],
  ] as const) {
    const building = region.buildings.find((b) => b.id === id)!
    const faces = new Faces()
    glenalmond.homes[id](faces as unknown as Kit, building)
    const [a, b] = building.points[edge]
    const [u, v] = building.points[edge + 1]
    const out = new Vector3(b - v, 0, u - a).normalize()
    for (const [x, z] of ends) {
      const floor = terrainHeight(x + out.x * 0.3, z + out.z * 0.3) - foundationLevel(building)
      for (const height of [0.16, 1.62]) {
        const p = new Vector3(x + 0.45 * out.z, floor + height, z - 0.45 * out.x).addScaledVector(out, 0.5)
        const hit = look(faces, p, out.clone().negate())
        assert.ok(hit.front && hit.distance > 0.7 && hit.distance < 1.3, id + ' path to ' + [x, z])
      }
    }
  }
})
