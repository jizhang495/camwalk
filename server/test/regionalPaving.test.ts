import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { eachRegionalFootway, raisedFootway, roadSection } from '../../client/src/three/regional/footways'
import { streetClear } from '../../client/src/three/streetPlan'
import { surfaceBuilder, surfaceHeight } from '../../client/src/three/surfaceIndex'
import { poles } from '../../client/src/three/regional/places/plans/gwydirStreet'
import { footWidth, profiles } from '../../client/src/three/regional/roadSection'

test('Slab courses follow the kerb continuously through bends and dropped crossings', () => {
  const widths = new Set<number>()
  for (const id of ['w1113762764', 'w3128387', 'w1590428804', 'w894616968']) {
    const f = region.roads.find((b) => b.id === id)!
    const { stations } = profiles.get(f)!
    const width = footWidth(f)
    for (const side of [-1, 1]) {
      const corners = new Map<string, number[]>()
      let last = 0,
        phase: number | undefined,
        joins = 0
      for (let i = 0; i < f.points.length - 1; i++) {
        const section = roadSection(f, i)
        let pair = 0
        const seen = raisedFootway(f, i, side, section, {
          tri(a, b, c, material, uv) {
            if (!material.startsWith('pavement:')) return
            assert.ok(uv)
            const [[u, v], [p, q], [r, s]] = uv
            phase ??= u
            assert.ok(Math.abs(u - phase - last) < 1e-6)
            assert.ok(r > u)
            if (pair++ % 2 === 0) {
              assert.equal(p, u)
              assert.equal(q, s)
              assert.ok(Math.abs(q - v - (width === 1.48 ? 2 : 3) * 0.58) < 1e-6)
            } else {
              assert.equal(p, r)
              assert.equal(v, s)
              last = r - phase
            }
            for (const [j, pt] of [a, b, c].entries()) {
              const key = pt.map((x) => x.toFixed(5)).join(',')
              const previous = corners.get(key)
              if (previous) {
                assert.deepEqual(uv[j], previous)
                joins++
              } else corners.set(key, uv[j])
            }
          },
        })
        assert.ok(seen, id)
        assert.ok(pair > 0 && pair % 2 === 0)
        assert.ok(Math.abs(last - stations[i + 1]) < 1e-6)
      }
      assert.ok(joins > 2)
      widths.add(width)
    }
  }
  assert.deepEqual([...widths].sort(), [1.48, 1.88])
})

test('Stone joints run over the lip of each kerb along the way, including ramps', () => {
  const k = new Kit()
  for (const id of ['w1113762764', 'w4040788', 'w4235444']) {
    const road = region.roads.find((f) => f.id === id)!
    const { stations } = profiles.get(road)!
    for (const side of [-1, 1]) {
      const caps = new Map<string, number[]>()
      let shared = 0,
        last = 0
      k.tri = (a, b, c, tint, uv) => {
        if (!tint.startsWith('stone:')) return
        assert.ok(uv)
        for (const [i, point] of [a, b, c].entries()) {
          const key = point.map((n) => n.toFixed(5)).join(',')
          const cap = caps.get(key)
          if (cap) {
            assert.deepEqual(cap, uv[i], id)
            if (tint === 'stone:#807a6f') shared++
          }
          if (tint === 'stone:#b2ada3') {
            caps.set(key, uv[i])
            last = Math.max(last, uv[i][0])
          }
        }
      }
      for (let i = 0; i < road.points.length - 1; i++) raisedFootway(road, i, side, roadSection(road, i), k)
      assert.ok(shared > 2, id)
      assert.ok(Math.abs(last - stations.at(-1)!) < 1e-6, id)
    }
  }
})

test('Both Gwydir pavements continue through the Cottages pinch to the cycle link', () => {
  let last: number[][] | undefined
  for (const id of ['w1113762764', 'w3128387', 'w177429419']) {
    const road = region.roads.find((r) => r.id === id)!
    for (let i = 0; i < road.points.length - 1; i++) {
      const { point, half, d } = roadSection(road, i)
      const width = footWidth(road)
      const corners = (t: number) => [-half - width, -half, half, half + width].map((r) => point(t, r, 0))
      if (last) {
        const start = corners(0)
        last.forEach(([x, , z], j) => assert.ok(Math.hypot(start[j][0] - x, start[j][2] - z) < 1e-6, id))
      }
      last = corners(1)
      for (let j = 0; j <= Math.ceil(d * 4); j++) {
        const t = Math.min(j / (4 * d), 1)
        const [x, , z] = point(t, -half, 0)
        const [u, , v] = point(t, half, 0)
        assert.ok(Math.hypot(x - u, z - v) > 4.35, id)
        for (const side of [-1, 1]) {
          const [px, , pz] = point(t, side * (half + width / 2), 0)
          // Three telegraph poles stand behind the kerb. People pass between them and the fronts.
          const pole = poles.some(({ at }) => Math.hypot(at[0] - px, at[1] - pz) < 1)
          const [qx, , qz] = point(t, side * (half + width * 0.67), 0)
          assert.ok(pole ? streetClear(qx, qz, 0.46) : streetClear(px, pz, 0.51), [id, i, j / 4, px, pz].join())
        }
      }
    }
  }
})

test('Devonshire tarmac and divider meet the lower Carter ramp at walking height around the bend', () => {
  const road = region.roads.find((f) => f.id === 'w3217814')!
  const path = region.roads.find((f) => f.id === 'w416387004')!
  const walk = surfaceBuilder(),
    line = surfaceBuilder(),
    support = surfaceBuilder()
  for (const i of [8, 9])
    raisedFootway(
      road,
      i,
      -1,
      roadSection(road, i),
      {
        tri(a, b, c, finish) {
          if (finish.startsWith('marking:')) line.add(a, b, c)
          if (finish.startsWith('asphalt:')) walk.add(a, b, c)
        },
      },
      support.quad
    )
  const paint = line.finish(),
    asphalt = walk.finish(),
    top = support.finish()
  for (const i of [4, 5]) {
    const { point, half } = roadSection(path, i)
    for (const t of [0.05, 0.5, 0.95]) {
      const at = (surface: typeof top, offset: number) => {
        const [x, , z] = point(t, -half - offset, 0)
        return surfaceHeight(surface, x, z, -1)
      }
      assert.equal(at(top, -0.1), -1) // Leave the cycle lane clear.
      // Sample 1 mm inside the strip to allow for Float32 edge coordinates.
      assert.ok(Math.abs(at(paint, 0.001) + 0.017) < 0.0001)
      for (const offset of [0.025, 0.12, 0.8]) {
        const h = at(offset < 0.05 ? paint : asphalt, offset)
        assert.ok(h >= -0.018)
        assert.ok(Math.abs(h - at(top, offset)) < 1e-6)
      }
    }
  }
})

// A street file can name a road without any footway, and its width is 0.
test('Every raised footway has finite corners', () => {
  let count = 0
  eachRegionalFootway((...corners) => {
    count++
    assert.ok(corners.flat().every(Number.isFinite), String(corners))
  })
  assert.ok(count > 1000)
})
