import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import {
  bridgeArcadeOpen,
  deep,
  eightPosts,
  nineFrame,
  nineId,
  ninePosts,
  pearceFrame,
  pearceId,
  pearcePosts,
  sideRail,
} from '../../client/src/three/regional/bridgeArcadePlan'
import { openGround } from '../../client/src/three/regional/estatePlan'
import {
  breast,
  eastFrames,
  eastId,
  forecourtOpen,
  lowFrame,
  lowId,
  shed,
  way,
} from '../../client/src/three/regional/forecourtPlan'
import { axes } from '../../client/src/three/regional/quaysidePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const building = (id: string) => region.buildings.find((b) => b.id === id)!
const clear = (line: Vec2[], what: string) => {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2)
    for (let j = 0; j <= n; j++) {
      const p: Vec2 = [a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]
      assert.ok(streetClear(...p), `${what} is blocked at ${p.map((v) => v.toFixed(2))}`)
    }
  }
}
const shut = (p: Vec2, what: string) =>
  assert.ok(!streetClear(...p), `${what} is open at ${p.map((v) => v.toFixed(2))}`)

test('Navigation reads the open ground floors of all four buildings', () => {
  for (const list of [bridgeArcadeOpen, forecourtOpen]) {
    assert.equal(list.size, 2)
    for (const [site, floor] of list) assert.equal(openGround.get(site), floor, site.id)
  }
})

test('The covered walk under 6 to 9 Bridge Street is open between its posts and closed at the shops', () => {
  const F = nineFrame(building(nineId).points).F,
    P = pearceFrame(building(pearceId).points).F
  clear([F.map([-1, 1.3]), F.map([F.w - 0.1, 1.3])], 'The walk under 8 and 9')
  clear([P.map([0.1, 1.3]), P.map([12.4, 1.3]), P.map([12.4, -0.9])], 'The walk under 6 and 7')
  for (const [frame, posts] of [
    [F, [...ninePosts, ...eightPosts]],
    [P, pearcePosts],
  ] as const) {
    for (const [l, r] of posts) shut(frame.map([(l + r) / 2, 0.21]), 'A post')
    for (let s = 1; s < frame.w - 1; s += 1.5) shut(frame.map([s, deep + 0.1]), 'A shop front')
  }
  // The rail beside the path keeps people off the wall of the wing.
  const p = building(nineId).points,
    side = axes(p[4], p[5]),
    far = F.local(p[4])[1],
    d = (sideRail.from + sideRail.to) / 2
  shut(side.map([(side.w * (far - d)) / far, -sideRail.out]), 'The rail')
})

test('A way leads through the southern arch from Chapel Court to the Forecourt', () => {
  const { court, yard, gable, arch } = eastFrames(building(eastId).points)
  clear([court.map([way.court, -1.2]), yard.map([arch, -1.2])], 'The way through')
  for (const s of [25, 29.5]) shut(court.map([s, 0.3]), 'A glazed arch')
  shut(gable.map([(breast.l + breast.r) / 2, 0.2]), 'The chimney breast')
})

test('Three cart bays of the Forecourt range are open and the sliding doors are shut', () => {
  const { map } = lowFrame(building(lowId).points),
    { l, r, end, deep, posts, half } = shed
  for (const s of [2.5, 7.4, 12.2]) clear([map([s, -1.2]), map([s, deep - 0.6])], 'A bay')
  for (const s of posts) shut(map([s, half]), 'A post')
  for (const p of [map([l - 0.05, 2]), map([r + 0.05, 2]), map([7, deep + 0.05]), map([(r + end) / 2, 0.1])])
    shut(p, 'A wall of the shed')
})
