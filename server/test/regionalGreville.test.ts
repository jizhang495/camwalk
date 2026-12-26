import assert from 'node:assert/strict'
import { test } from 'node:test'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import {
  avenue,
  heading,
  kerb,
  lamps,
  on,
  posts,
  type Spot,
} from '../../client/src/three/regional/places/plans/grevilleRoad'
import study from '../../client/src/three/regional/streets/w101836401'

const inVerge = (segment: number, side: number, s: number) =>
  study.verges.some(([i, t, from, to]) => i === segment && t === side && s > from + 0.2 && s < to - 0.2)
/** Metres along one segment and to the right of it. */
const from = (segment: number, [x, z]: readonly [number, number]) => {
  const [ox, oz] = on([segment, 0, 0]),
    [dx, dz] = heading(segment)
  return [(x - ox) * dx + (z - oz) * dz, (z - oz) * dx - (x - ox) * dz]
}

test('Posts, poles and maples of Greville Road stand in its verges', () => {
  for (const [segment, s, r] of posts) assert.ok(inVerge(segment, Math.sign(r), s), `post ${segment} ${s}`)
  for (const [segment, side, s, kind] of study.posts)
    assert.ok(inVerge(segment, side, s), `${kind} ${segment} ${s}`)
  for (const {
    at: [x, z],
  } of avenue)
    assert.ok(
      [1, 2, 3].some((segment) => {
        const [s, r] = from(segment, [x, z])
        return Math.abs(Math.abs(r) - kerb - 0.8) < 0.1 && inVerge(segment, Math.sign(r), s)
      }),
      `maple at ${x}, ${z}`
    )
})

test('A car can cross the verge to every drive of Greville Road', () => {
  const things: Spot[] = [...posts, ...lamps, ...study.posts.map(([i, side, s]): Spot => [i, s, side * kerb])]
  let drives = 0
  for (const { homes } of study.homes)
    for (const [id] of homes)
      for (const { garden, frame } of [homePlans.get(id)!].flat())
        for (const gate of garden!.gates) {
          if (gate[1] - gate[0] < 2.2) continue
          drives++
          const ends = gate.map((u) => toWorld(frame, [u, -3]))
          const open = [1, 2, 3].some((segment) => {
            const [a, b] = ends.map((p) => from(segment, p))
            const [low, high] = [a[0], b[0]].sort((p, q) => p - q),
              side = Math.sign(a[1])
            if (low < -1 || Math.abs(a[1]) > 14) return false
            const free = (s: number) =>
              !study.verges.some(([i, t, from, to]) => i === segment && t === side && s > from && s < to) &&
              things.every(([i, at, r]) => i !== segment || Math.sign(r) !== side || Math.abs(at - s) > 0.2)
            for (let s = low; s + 2.2 <= high + 0.01; s += 0.1)
              if (Array.from({ length: 12 }, (_, n) => s + n * 0.2).every(free)) return true
            return false
          })
          assert.ok(open, `${id} has a verge or a post across its drive`)
        }
  assert.ok(drives > 15, `${drives} drives`)
})
