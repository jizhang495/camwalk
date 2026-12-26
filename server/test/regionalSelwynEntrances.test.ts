import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Kit } from '../../client/src/three/kit'
import { dress, light, russet, stoneDoor } from '../../client/src/three/regional/annsCourt'
import { south, southFront } from '../../client/src/three/regional/annsCourtPlan'
import { ashlar, mainDoor, plinth } from '../../client/src/three/regional/annsLibrary'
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
