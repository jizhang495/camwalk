import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import { test } from 'node:test'
import * as T from 'three'
import { streetViewDistance, terrainHeight } from '@camwalk/shared'
import type { Feature } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { crowd } from '../../client/src/three/People'
import bradfield from '../../client/src/three/regional/places/bradfieldCentre'
import { districtRoster, streetCast, type StreetLife } from '../../client/src/three/life/districtRoster'
import { motion, surveyPedestrians } from '../../client/src/three/life/pedestrians'
import { streetClear, nearest, roadWidth } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'

const root = new URL('../../client/src/three/life/streets/', import.meta.url)
const files = (await readdir(root)).filter((f) => /^w.*\.ts$/.test(f))
const sources: Record<string, StreetLife> = {}
for (const file of files) sources[file] = (await import(new URL(file, root).href)).default
const roster = districtRoster(sources)
const sharedPath = ({ tags }: Feature) =>
  tags.highway === 'cycleway' && /^(designated|yes|permissive)$/.test(tags.foot)
// These older scenes put people beside the mapped line of a path. They keep the limits of a pavement.
const beside = ['w1302270339', 'w486138182', 'w501347160', 'w501347180', 'w501347257']
const footpath = ({ id, tags }: Feature) => /^(footway|path)$/.test(tags.highway) && !beside.includes(id)
const streets = files.map((file) => {
  const way = region.roads.find((w) => w.id === file.slice(0, -3))!
  const scene = sources[file]
  return { way, scene, cast: streetCast(way, scene) }
})

test('Each street owns a mapped way, uses the flags or pedestrian paving and clears fixtures', () => {
  assert.deepEqual(roster.missing, [])
  for (const { way, scene, cast } of streets) {
    for (const [i, , start, end, phase, speed] of scene.walks) {
      const { d } = roadSection(way, i)
      assert.ok(
        Math.min(start, end) >= 0 &&
          Math.max(start, end) <= d &&
          start !== end &&
          phase >= 0 &&
          phase < 2 &&
          speed > 0,
        way.id
      )
    }
    for (const [i, , s] of scene.stops) assert.ok(s >= 0 && s <= roadSection(way, i).d, way.id)
    for (const p of cast) {
      if (p.action === 'sit') {
        // Allow furniture under a seated visitor. Keep buildings clear
        // and check the seat height against its actual surface below.
        assert.equal(p.length, 0)
        assert.ok(streetClear(p.x, p.z, 0.25, true), way.id)
        assert.ok(p.seatHeight > 0, way.id)
        continue
      }
      const n = Math.max(1, Math.ceil(p.length / 0.25))
      let previous = walkHeight(p.x, p.z)
      for (let j = 0; j <= n; j++) {
        const x = p.x + (p.dx * j) / n,
          z = p.z + (p.dz * j) / n
        const msg = way.id + ' ' + p.action + ' at ' + x + ', ' + z
        // Use the floor on which People draws this walker. A towpath
        // rail below the bridge should only stop someone on the towpath.
        const y = walkHeight(x, z)
        assert.ok(streetClear(x, z, 0.44, false, y), msg)
        assert.ok(Math.abs(y - previous) < 0.08, msg)
        previous = y
        if (way.tags.highway !== 'pedestrian') {
          // Include dropped kerbs and drives where the paving is flush.
          const offset =
            Math.sqrt(Math.min(...way.points.slice(1).map((b, i) => nearest(x, z, way.points[i], b)))) -
            roadWidth(way) / 2
          // On a path shared with cycles, stay off its middle instead. A footpath
          // has no kerb: keep both feet on its own width.
          const inside =
            offset < -0.3 && (footpath(way) || (sharedPath(way) && offset > 0.6 - roadWidth(way) / 2))
          if (footpath(way)) assert.ok(inside, msg)
          assert.ok(inside || (offset > 0.31 && offset < footWidth(way) - 0.28), msg)
        }
      }
    }
    if (!sharedPath(way)) continue
    const within = [...scene.walks, ...scene.stops].filter(([, r]) => Math.abs(r) < roadWidth(way) / 2)
    assert.ok(new Set(within.map(([, r]) => Math.sign(r))).size < 2, way.id + ' needs one side for cycles')
  }
})

test('At the lake each seated visitor has a bench beneath them', () => {
  const visitors = streets.find(({ way }) => way.id === 'w24368897')!.cast.filter((p) => p.action === 'sit')
  assert.ok(visitors.length)
  const rays = new Set(
    visitors.map(({ x, z, seatHeight }) => {
      const origin = new T.Vector3(x, terrainHeight(x, z) + seatHeight + 0.1, z)
      return new T.Raycaster(origin, new T.Vector3(0, -1, 0), 0, 0.12)
    })
  )
  const place = new Kit()
  for (const _ of bradfield.paint(place)) continue
  const furniture = new T.Mesh()
  place.visitGeometry({
    instance(geometry, matrix) {
      if (!rays.size) return
      furniture.geometry = geometry
      furniture.matrixWorld.copy(matrix)
      for (const ray of rays) {
        const [hit] = ray.intersectObject(furniture, false)
        if (hit && Math.abs(hit.distance - 0.1) < 0.01) rays.delete(ray)
      }
    },
    triangle() {},
  })
  assert.equal(rays.size, 0, 'visitor off the bench or on the wrong level')
})

test('Routes retain one compatible body across grid joins and leave the entire original walk outside view', () => {
  for (const { way, cast } of streets)
    for (const p of cast) {
      const actors = roster.at(p.x, p.z)!
      const [id, actor] = [...actors].find(([, a]) => a.plan.x === p.x && a.plan.z === p.z)!
      const old = surveyPedestrians[id]
      assert.equal(old.action, p.action)
      assert.equal(old.lane, p.lane)
      assert.ok(!old.surveyOnly)
      for (let j = 0; j <= 24; j++) {
        const x = p.x + (p.dx * j) / 24,
          z = p.z + (p.dz * j) / 24
        for (const dx of [-streetViewDistance, 0, streetViewDistance])
          for (const dz of [-streetViewDistance, 0, streetViewDistance]) {
            assert.equal(roster.at(x + dx, z + dz)?.get(id), actor, way.id)
            assert.ok(
              nearest(x + dx, z + dz, [old.x, old.z], [old.x + old.dx, old.z + old.dz]) > 330 ** 2,
              way.id
            )
          }
      }
    }
})

test('Oversubscribed streets report unplaced actors instead of replacing a local or growing the cast', () => {
  const file = 'w1113762764.ts'
  const scene: StreetLife = {
    walks: [],
    stops: Array.from({ length: 12 }, (_, i) => [1, 3.69, i + 9, 'photo', 0]),
  }
  const testRoster = districtRoster({ [file]: scene })
  const available = surveyPedestrians.filter((p) => !p.surveyOnly && p.action === 'photo')
  const [p] = streetCast(streets.find(({ way }) => way.id === 'w1113762764')!.way, scene)
  const slots = testRoster.at(p.x, p.z)!
  assert.ok(slots.size > 0 && slots.size <= available.length)
  assert.equal(testRoster.missing.length, scene.stops.length - slots.size)
  assert.ok(testRoster.missing.every((s) => s.includes('w1113762764 photo')))
})

test('Walking parties and people who stand still keep room between them, on one street and where two meet', () => {
  // Two walkers of this shared path keep 0.63 m between their lines.
  const closer: Record<string, number> = { w133762365: 0.6 }
  const parties = streets.flatMap(({ way, cast }) =>
    cast.map((p) => ({
      way: way.id,
      still: !p.speed,
      at: motion(p),
      west: Math.min(p.x, p.x + p.dx) - 1,
      east: Math.max(p.x, p.x + p.dx) + 1,
      north: Math.min(p.z, p.z + p.dz) - 1,
      south: Math.max(p.z, p.z + p.dz) + 1,
    }))
  )
  parties.forEach((a, i) => {
    for (const b of parties.slice(0, i)) {
      if (a.west > b.east || b.west > a.east || a.north > b.south || b.north > a.south) continue
      const least = (a.way === b.way && closer[a.way]) || 0.74
      for (let j = 0; j < (a.still && b.still ? 1 : 1800); j++) {
        const p = a.at(j / 5),
          q = b.at(j / 5)
        assert.ok((p.x - q.x) ** 2 + (p.z - q.z) ** 2 > least ** 2, a.way + ' and ' + b.way + ' at ' + j / 5)
      }
    }
  })
})

test('A regional walk, teleport and return use the same buffers and restore all city-centre colours and poses', (t) => {
  const people = crowd(true, roster)
  const ordinary = crowd(true, districtRoster({}))
  t.after(people.dispose)
  t.after(ordinary.dispose)
  const camera = new T.PerspectiveCamera(75, 16 / 9, 0.08, 310)
  const coat = people.group.children[0] as T.InstancedMesh
  const targets = people.group.children.map((c) => (c as T.InstancedMesh).instanceMatrix)
  assert.deepEqual(
    targets.map((m) => m.count),
    ordinary.group.children.map((c) => (c as T.InstancedMesh).instanceMatrix.count)
  )
  const visit = (x: number, z: number) => {
    camera.position.set(x, walkHeight(x, z) + 1.68, z)
    camera.updateMatrixWorld()
    people.update(6, camera, undefined, 131)
  }
  const snapshot = () => [
    coat.instanceMatrix.array.slice(0, 16 * coat.count),
    coat.instanceColor!.array.slice(0, 3 * coat.count),
  ]
  visit(8, -13)
  const centre = snapshot()
  for (const { way, cast } of streets) {
    if (!['w1113762764', 'w134757107', 'w1590428804'].includes(way.id)) continue
    const { x, z } = motion(cast[0])(131)
    visit(x, z)
    const transforms = snapshot()[0]
    assert.ok(coat.visible)
    assert.ok(
      transforms.some((u, i) => i % 16 === 12 && Math.hypot(u - x, transforms[i + 2] - z) < 0.1),
      way.id
    )
    people.group.children.forEach((c, i) => assert.equal((c as T.InstancedMesh).instanceMatrix, targets[i]))
  }
  for (const { way, cast } of streets) {
    for (const p of cast) {
      if (p.action !== 'sit') continue
      visit(p.x, p.z)
      // The hip joint sits about 10 cm above the local bench surface.
      const hip = terrainHeight(p.x, p.z) + p.seatHeight + 0.1
      const pose = snapshot()[0]
      assert.ok(
        pose.some((x, i) => i % 16 === 12 && Math.hypot(x - p.x, pose[i + 1] - hip, pose[i + 2] - p.z) < 0.012),
        way.id
      )
    }
  }
  visit(8, -13)
  assert.deepEqual(snapshot(), centre)
})
