import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import eastModel from '../../client/src/three/blocks/w119880704'
import { Kit } from '../../client/src/three/kit'
import { dress, light, orange, russet, stoneDoor } from '../../client/src/three/regional/annsCourt'
import {
  arch,
  east,
  eastArches,
  eastFront,
  pavilionNorth,
  south,
  southFront,
} from '../../client/src/three/regional/annsCourtPlan'
import { ashlar, endGable, gableHalf, mainDoor, plinth } from '../../client/src/three/regional/annsLibrary'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { dormer, lead, white } from '../../client/src/three/regional/westRoadHouses'
import { hostel, onMap, stair, stairPosts, stairZ } from '../../client/src/three/regional/westRoadHousesPlan'
import { streetClear } from '../../client/src/three/streetPlan'

test('Both lobbies on Ann’s Court reach the doors and stop at the leaves', () => {
  const front = frameOf(south[1], south[2])
  const half = Math.hypot(south[1][0] - south[2][0], south[1][1] - south[2][1]) / 2
  for (const i of southFront.doors) {
    const x = southFront.bays[i] - half
    for (let step = -8; step <= 8; step++) assert.ok(streetClear(...front(x, step / 10), 0.32))
    assert.ok(!streetClear(...front(x, -southFront.depth), 0.32))
    for (const side of [-1, 1]) assert.ok(!streetClear(...front(x + side, -0.4), 0.32))
  }
})

test('The east doors and blind arch admit a walker up to the leaves and the window wall', () => {
  const front = frameOf(east[8], east[9])
  const half = Math.hypot(east[8][0] - east[9][0], east[8][1] - east[9][1]) / 2
  for (const along of eastFront.entrances) {
    const x = along - half
    for (let step = -7; step <= 8; step++) assert.ok(streetClear(...front(x, step / 10), 0.32))
    assert.ok(!streetClear(...front(x, -eastFront.depth), 0.32))
    for (const side of [-1, 1]) assert.ok(!streetClear(...front(x + side, -0.4), 0.32))
  }
  const end = frameOf(east[0], pavilionNorth[1])
  const centre =
    eastArches[1] - Math.hypot(east[0][0] - pavilionNorth[1][0], east[0][1] - pavilionNorth[1][1]) / 2
  assert.ok(streetClear(...end(centre, -0.25), 0.32))
  assert.ok(!streetClear(...end(centre, -arch.pier), 0.32))
  for (const side of [-1, 1]) assert.ok(!streetClear(...end(centre + (side * arch.wide) / 2, -0.25), 0.32))
})

test('The east door reveals meet the top corners of the rear panels', () => {
  const kit = new Kit('building')
  const back = -eastFront.depth
  const panels = new Set<string>(),
    returns = new Set<string>()
  kit.tri = (a, b, c, finish) => {
    if (finish !== orange) return
    const triangle = [a, b, c]
    if (!triangle.every((p) => p[2] === 0 || p[2] === back)) return
    const corners = triangle.every((p) => p[2] === back) ? panels : returns
    for (const [x, y, z] of triangle) if (z === back && y > 2 && y < 3) corners.add([x, y].join())
  }
  const site = region.buildings.find((b) => b.id === eastModel.id)!
  assert.ok(eastModel.mass!(kit, site))
  assert.equal(panels.size, 4)
  assert.deepEqual(returns, panels)
})

test('The Bartlam Library plinth projects past both brick returns of the north gable', () => {
  const kit = new Kit()
  let projection = 0
  kit.box = (_x, y, _z, w, _h, _d, finish) => {
    if (finish === ashlar && y < 1) projection = w / 2 - gableHalf
  }
  endGable(kit, -0.12, 1, [], [], [], -0.12)
  assert.ok(projection >= 0.005 && projection <= 0.07)
})

test('The landing of 23 West Road stands on posts and leaves room underneath', () => {
  const west = onMap(hostel)
  for (const [x, z] of stairPosts) assert.ok(!streetClear(...west(x, z), 0.32))
  assert.ok(streetClear(...west(stair.u1 - 0.6, stairZ), 0.32))
  assert.ok(streetClear(...west(stair.u1 + 0.9, stairZ), 0.32))
  assert.ok(!streetClear(...west(stair.foot - 0.8, stairZ), 0.32))
})

test('Dressed jambs and plinths leave the sides of the openings to the lining', () => {
  const opening = light(0, 1.3, -0.1, 2.75, 0, 1.3)
  const kit = new Kit()
  let jambs = 0,
    plinths = 0
  kit.box = (x, y, z, w, h, d, finish) => {
    if (Math.abs(y - 1) > h / 2) return
    const gap = Math.abs(x) - w / 2 - opening.w / 2
    if (finish === dress && Math.abs(gap) < 1e-6) {
      assert.ok(z - d / 2 >= 0, 'stone on the outer wall only')
      jambs++
    }
    if (finish === ashlar) {
      assert.ok(gap >= 0.005, 'plinth ends before the return')
      plinths++
    }
  }
  stoneDoor(kit, opening, 0.34, 3.5, 0, russet)
  mainDoor(kit, opening, 0)
  plinth(kit, -2, 2, -0.1, 1.3, [opening])
  assert.equal(jambs, 4)
  assert.equal(plinths, 2)
})

test('The lead cheeks fit inside the painted front of the West Road dormers', () => {
  const kit = new Kit()
  const cheeks: number[] = []
  let span = 0
  kit.box = (x, _y, _z, w, h, _d, finish) => {
    if (finish === white && x === 0 && h >= 1.5) span = Math.max(span, w)
  }
  kit.tri = (a, b, c, finish) => {
    if (finish === lead && a[0] === b[0] && b[0] === c[0]) cheeks.push(a[0])
  }
  dormer(kit, 1.4, 8, 9.5, 1.1, 'lead')
  assert.equal(cheeks.length, 2)
  for (const x of cheeks) assert.ok(span / 2 - Math.abs(x) >= 0.005)
})
