import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  BoxGeometry,
  BufferGeometry,
  Euler,
  Float32BufferAttribute,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  Raycaster,
  Vector3,
} from 'three'
import { withinCity } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import regionalBlockViews from '../../client/src/geo/regionalBlockViews.json'
import { Kit } from '../../client/src/three/kit'
import { lichfieldEnd } from '../../client/src/three/regional/lichfieldEnd'
import { gables } from '../../client/src/three/regional/perneGables'
import { house } from '../../client/src/three/regional/perneHouses'
import {
  centre,
  perneRoundabout,
  radius,
  splitterIslands,
} from '../../client/src/three/regional/perneRoundabout'
import { splitters } from '../../client/src/three/regional/places/plans/perneRoundabout'
import { crossesWall, streetClear, streetSurfaceClear } from '../../client/src/three/streetPlan'
import { terrace } from '../../client/src/three/regional/perneTerrace'
import { villas } from '../../client/src/three/regional/perneVillas'
import { scenery, type Scenery } from '../../client/src/three/regional/scenery'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
// Street-front endpoints and surveyed ridge heights. The west arc of
// the roundabout now divides the playable frontage from The Gables.
const models: [Scenery, number, number, number][] = [
  [terrace, 13, 14, 8.25],
  [gables, 1, 2, 8.25],
  [villas, 1, 2, 8.25],
  [lichfieldEnd, 3, 4, 8.7],
]
const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [x0, z0], i) => {
    const [x1, z1] = ring[(i + 1) % ring.length]
    return z0 > z !== z1 > z && x < x0 + ((z - z0) / (z1 - z0)) * (x1 - x0) ? !odd : odd
  }, false)
const gap = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.min(
    ...ring.map(([x0, z0], i) => {
      const [x1, z1] = ring[(i + 1) % ring.length]
      const [dx, dz] = [x1 - x0, z1 - z0]
      const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)))
      return Math.hypot(x - x0 - t * dx, z - z0 - t * dz)
    })
  )

const cube = new BoxGeometry().toNonIndexed()
/** The building as plain faces, with rays given in the frame of its street front. */
function raised(model: Scenery, left: number, right: number) {
  const b = site(model.id)
  let toMap!: (p: Vec2) => Vec2
  house(new Kit('building'), b, left, right, (h) => {
    toMap = h.toMap
  })
  const k = new Kit('building')
  const base = () => (k as unknown as { base: Matrix4 }).base
  const points: number[] = []
  k.tri = (...corners) => {
    for (const p of corners.slice(0, 3) as [number, number, number][])
      points.push(...new Vector3(...p).applyMatrix4(base()).toArray())
  }
  k.box = (x, y, z, w, h, d, _finish, rx = 0, ry = 0, rz = 0) => {
    const turn = new Quaternion().setFromEuler(new Euler(rx, ry, rz))
    const m = new Matrix4().compose(new Vector3(x, y, z), turn, new Vector3(w, h, d))
    const g = cube.clone().applyMatrix4(m.premultiply(base()))
    points.push(...g.attributes.position.array)
  }
  model.paint(k, b)
  // One-sided, so a face turned the wrong way counts as a hole.
  const root = new Mesh(
    new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points, 3)),
    new MeshBasicMaterial()
  )
  const cast = (from: Vector3, way: Vector3) =>
    new Raycaster(from, way.normalize()).intersectObject(root)[0]?.point
  const down = (p: Vec2) => {
    const [x, z] = toMap(p)
    return cast(new Vector3(x, 30, z), new Vector3(0, -1, 0))?.y ?? -Infinity
  }
  // Depth of the front at a height, positive towards the road.
  const front = (u: number, y: number) => {
    const [a, c] = [toMap([u, -12]), toMap([u, 0])]
    const hit = cast(new Vector3(a[0], y, a[1]), new Vector3(c[0] - a[0], 0, c[1] - a[1]))
    return hit ? 12 - Math.hypot(hit.x - a[0], hit.z - a[1]) : -Infinity
  }
  return { b, toMap, down, front }
}
const runs = (from: number, to: number, on: (u: number) => boolean) => {
  let count = 0,
    was = false
  for (let u = from; u <= to; u += 0.05) {
    const now = on(u)
    if (now && !was) count++
    was = now
  }
  return count
}

test('Cherry Hinton Road scenery is drawn whole, light and without unverified names', () => {
  for (const [model] of models) {
    const b = site(model.id)
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      const words: string[] = []
      let triangles = 0,
        plants = 0
      const { tri, box } = k
      k.tri = (...a) => {
        triangles++
        if (a[3].startsWith('grass:')) plants++
        for (const p of a.slice(0, 3) as number[][]) assert.ok(p.every(Number.isFinite), model.id)
        tri.apply(k, a)
      }
      k.box = (...a) => {
        triangles += 12
        if (a[6].startsWith('grass:')) plants++
        assert.ok(Math.min(a[3], a[4], a[5]) > 0, `${model.id} ${a.join(' ')}`)
        box.apply(k, a)
      }
      k.sign = (_x, _y, _z, _w, _h, text) => {
        words.push(text)
      }
      model.paint(k, b)
      assert.deepEqual(words, model === gables ? ['THE GABLES', 'DENTAL PRACTICE'] : [], model.id)
      // Gardens and the island belong to the walk, not to a building shown alone.
      if (scope === 'building') {
        assert.equal(plants, 0, model.id)
        assert.ok(triangles < 25000, `${model.id} ${triangles}`)
      }
    }
  }
})

test('Every roof is closed over its outline and keeps the surveyed ridge', () => {
  for (const [model, left, right, ridge] of models) {
    const { b, toMap, down } = raised(model, left, right)
    let top = 0,
      count = 0
    for (let u = -5; u < 36; u += 0.61)
      for (let v = 0.3; v < 15; v += 0.61) {
        const p = toMap([u, v])
        if (!inside(p, b.points) || gap(p, b.points) < 0.25) continue
        const y = down([u, v])
        count++
        assert.ok(y > 1.9, `${model.id} open at ${u.toFixed(2)}, ${v.toFixed(2)}: ${y}`)
        if (y < ridge + 0.35) top = Math.max(top, y)
      }
    assert.ok(count > 150, `${model.id} ${count}`)
    assert.ok(Math.abs(top - ridge) < 0.35, `${model.id} ${top}`)
  }
})

test('The terrace keeps seven bays on each floor, six arched doors and its stacks', () => {
  const { down, front } = raised(terrace, 13, 14)
  const long = 34.13
  for (const y of [1, 4.4])
    assert.equal(
      runs(0, long, (u) => front(u, y) > 0.18),
      7,
      `bays at ${y}`
    )
  assert.equal(
    runs(0, long, (u) => front(u, 1) < -0.25),
    6
  )
  assert.equal(
    runs(3, long, (u) => down([u, 4.15]) > 9),
    4
  )
})

test('The Gables steps its framed gable forward and the villas carry two bays over a veranda', () => {
  const a = raised(gables, 1, 2)
  assert.ok(a.front(6.45 + 0.46, 5.6) > 0.7 && Math.abs(a.front(10.2, 4.5)) < 0.1)
  // The low roof over the corner falls almost to the hedge.
  assert.ok(a.down([15, 0.1]) < 3 && a.down([15, 3.9]) > 5.4)
  const v = raised(villas, 1, 2)
  assert.equal(
    runs(0, 14.3, (u) => v.front(u, 4.3) > 0.4),
    2
  )
  // Posts, counted between the top of the front wall and the braces.
  assert.equal(
    runs(3, 14.8, (u) => v.front(u, 1.42) > 1.4),
    7
  )
  for (const u of [5, 9, 13]) assert.ok(Math.abs(v.down([u, -1.6]) - 2.4) < 0.25, `${u}`)
})

test('The island is one ring of blocks with 22 chevrons and a sign to each road', () => {
  const k = new Kit('district')
  const base = () => (k as unknown as { base: Matrix4 }).base
  let black = 0,
    yellow = 0
  const near = (x: number, y: number, z: number, room: number) => {
    const p = new Vector3(x, y, z).applyMatrix4(base())
    assert.ok(!withinCity(p.x, p.z), 'The planted centre is still beyond the walk')
    assert.ok(Math.hypot(p.x - centre[0], p.z - centre[1]) < radius + room)
  }
  k.tri = (a, b, c, finish) => {
    if (finish === 'paintedStock:#424346') black++
    for (const p of [a, b, c]) near(...(p as [number, number, number]), 0.01)
  }
  k.box = (x, y, z, _w, h, _d, finish) => {
    near(x, y, z, -1.5)
    if (finish === '#f0b81c' && h > 0.5) yellow++
  }
  perneRoundabout(k)
  assert.equal(black, 22 * 9 * 2)
  assert.equal(yellow, 4)
})

test('Approach islands clear the roundabout, face upwards and block exactly their raised parts', () => {
  const k = new Kit('district')
  const base = () => (k as unknown as { base: Matrix4 }).base
  let yellow = 0,
    flat = 0
  const place = (p: number[]) => new Vector3(...(p as [number, number, number])).applyMatrix4(base())
  const check = (p: Vector3, raised = true) => {
    // Every raised vertex in the playable part has a matching solid.
    if (raised && withinCity(p.x, p.z))
      assert.ok(!streetSurfaceClear(p.x, p.z, 0.01), `${p.x.toFixed(2)}, ${p.z.toFixed(2)}`)
    assert.ok(Math.hypot(p.x - centre[0], p.z - centre[1]) > radius + 5)
  }
  k.tri = (a, b, c) => {
    const [p, q, r] = [a, b, c].map((v) => place(v as number[]))
    for (const v of [p, q, r]) check(v)
    const up = q.sub(p).cross(r.sub(p))
    if (Math.abs(a[1] - b[1]) + Math.abs(b[1] - c[1]) > 1e-6) return
    flat++
    assert.ok(up.y > 0)
  }
  k.convexGround = (ring, y) => {
    for (const [x, z] of ring) check(place([x, y, z]), y > 0.1)
  }
  k.box = (x, y, z, _w, h, _d, finish) => {
    check(place([x, y, z]))
    if (finish === '#f0b81c' && h > 0.5) yellow++
  }
  splitterIslands(k)
  assert.equal(yellow, 2 * splitters.length)
  assert.equal(flat, 6 * 8 * 2)
  for (const [index, { at, parts, gap: crossing, signs }] of splitters.entries()) {
    if (index === 1) {
      // Only the eastern arm is wholly outside the playable area.
      for (const { edge } of parts) for (const [u, v] of edge) assert.ok(!withinCity(...at(u, v)))
      continue
    }
    for (const u of signs) assert.ok(!streetSurfaceClear(...at(u, 0), 0))
    if (crossing) {
      const mid = crossing[0] + crossing[1] / 2
      for (let z = -2; z <= 2; z += 0.2)
        assert.ok(streetClear(...at(mid, z), 0.4), 'Flush crossing at ' + at(mid, z))
      assert.ok(!crossesWall(at(mid, -2), at(mid, 2)))
      assert.ok(crossesWall(at(mid, 0), at(signs[0], 0)))
    }
  }
  // The mapped west crossing is slightly off the middle of the gap.
  const path = region.roads.find((f) => f.id === 'w1457467462')!.points
  for (let i = 1; i < path.length; i++) {
    const [x, z] = path[i - 1],
      [u, v] = path[i]
    for (let n = 0; n <= 32; n++) assert.ok(streetClear(x + ((u - x) * n) / 32, z + ((v - z) * n) / 32, 0.33))
  }
})

test('The three western plots and their gardens are inside the walk and The Gables remains outside', () => {
  for (const [model] of models) {
    const k = new Kit('district')
    const base = () => (k as unknown as { base: Matrix4 }).base
    const side = (x: number, y: number, z: number) => {
      const p = new Vector3(x, y, z).applyMatrix4(base())
      assert.equal(withinCity(p.x, p.z), model !== gables, `${model.id} ${p.x.toFixed(2)}, ${p.z.toFixed(2)}`)
    }
    let pieces = 0
    k.tri = (...corners) => {
      pieces++
      for (const [x, y, z] of corners.slice(0, 3) as [number, number, number][]) side(x, y, z)
    }
    // Glazing bars and other shapes which all streets share.
    k.stamp = ({ attributes: { position } }, place) => {
      pieces += position.count / 3
      for (let i = 0; i < position.count; i++) {
        const p = new Vector3().fromBufferAttribute(position, i).applyMatrix4(place)
        side(p.x, p.y, p.z)
      }
    }
    // Corners of the turned box.
    k.box = (x, y, z, w, h, d, _finish, rx = 0, ry = 0, rz = 0) => {
      pieces++
      for (const s of [-0.5, 0.5])
        for (const t of [-0.5, 0.5])
          for (const u of [-0.5, 0.5]) {
            const p = new Vector3(s * w, t * h, u * d).applyEuler(new Euler(rx, ry, rz))
            side(x + p.x, y + p.y, z + p.z)
          }
    }
    model.paint(k, site(model.id))
    assert.ok(pieces > 1000, model.id)
  }
})

test('The Lichfield Road view has a canted east bay and a flush western gable', () => {
  const { front } = raised(lichfieldEnd, 3, 4)
  assert.ok(front(2.66, 3.8) > 0.7)
  assert.ok(Math.abs(front(10.07, 3.8)) < 0.1)
  assert.ok(Math.abs(front(10.07, 7.14)) < 0.15)
})

test('Garden gaps and the veranda stay open around solid walls, posts, bays and trees', () => {
  const cases: [Scenery, number, number, Vec2[], Vec2[]][] = [
    [
      terrace,
      13,
      14,
      [
        [3, 8.5],
        [22, 8.1],
        [-6.2, -7.2],
        [6.6, 5],
        [32, 5.6],
        [9.3, 6.3],
        [2, 0.32],
      ],
      [
        [13.3, 8.5],
        [19.8, 8.5],
        [28.9, 8.5],
      ],
    ],
    [
      villas,
      1,
      2,
      [
        [8, 7.9],
        [-3.6, 7.9],
        [6.45, 1.55],
        [2.08, 1.59],
        [5, 0.49],
        [-3, -7],
        [6, -11],
      ],
      [
        [0, 7.9],
        [7.2, 0.8],
        [12.65, 1.55],
      ],
    ],
    [
      lichfieldEnd,
      3,
      4,
      [
        [4.05, 4.37],
        [2.66, 0.69],
        [5.115, 1.49],
        [-3.54, 3.22],
      ],
      [
        [12.44, 4.42],
        [10.07, 0.69],
        [6.4, 1.49],
      ],
    ],
  ]
  for (const [model, left, right, blocked, open] of cases) {
    house(new Kit('building'), site(model.id), left, right, ({ toMap }) => {
      for (const [x, z] of blocked) {
        const p = toMap([x, -z])
        assert.ok(!streetClear(...p, 0), model.id + ' missing solid at ' + p)
      }
      for (const [x, z] of open) {
        const p = toMap([x, -z])
        assert.ok(streetClear(...p, 0.33), model.id + ' blocked at ' + p)
      }
    })
  }
})

test('Only the surveyed plots and existing inner scenery are inside, and scenery has no map pin', () => {
  // Adkins Corner has a test of its own. So does the scenery inside the walk:
  // the marquee and the shrubs behind Jesus Lane, the private buildings on the library drive
  // the two garden buildings beside the Sidgwick Site, the railings at its south gate and
  // a glasshouse of St John's College and the small outbuildings in yards and lanes. A new one belongs
  // in this list only with its test.
  const inner = [
    ...['w1410122090', 'w1410122091', 'w135449871', 'w158932429', 'w119695177', 'w771358344'],
    ...['w133762413', 'w133762405', 'w133762414', 'w133762445', 'w1270874293', 'w133762450', 'w133762465'],
    ...['w137878715', 'w137878717', 'w171230693', 'w171282507', 'w171421247', 'w171421258'],
    ...['w171900530', 'w171900535', 'w171900555', 'w171900567', 'w921518309', 'w1300739719'],
  ]
  const rest = [...scenery.keys()].filter((id) => id !== 'r10326739' && !inner.includes(id))
  assert.deepEqual(rest.sort(), models.map(([model]) => model.id).sort())
  for (const id of scenery.keys()) {
    const western = [terrace.id, villas.id, lichfieldEnd.id].includes(id)
    if (!inner.includes(id)) for (const p of site(id).points) assert.equal(withinCity(...p), western, id)
    assert.ok(!regionalBlockViews.some((view) => view.id === id), id)
  }
})
