import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import {
  bollardOut,
  bollards,
  columnOut,
  columns,
  east,
  frame,
  middle,
  screen,
  shops,
  south,
  type Shop,
} from '../../client/src/three/regional/beehivePlan'
import { streetClear } from '../../client/src/three/streetPlan'

const list: Shop[] = Object.values(shops)
const site = (id: string) => region.buildings.find((b) => b.id === id)!
const open = (p: Vec2, r = 0.33) => streetClear(...p, r)

test('the shops of the Beehive Centre draw finite shapes within their budget', async () => {
  // Letters on the boards, as dated photographs show them. The first shop has none of its own.
  const names: Record<string, RegExp | undefined> = {
    w48425607: /Gymfinity/,
    w48425606: /home store/,
    w48425610: /next|HOME/,
    w48425609: /CARPETS/,
    w48425608: /Dreams/,
    w615942514: /Tapi/,
    w136660829: /hobby/,
    w194617269: /pets/,
  }
  for (const { id } of list) {
    const { default: model }: { default: BuildingDetail } = await import(
      `../../client/src/three/blocks/${id}.ts`
    )
    const k = new Kit('district')
    const words: string[] = []
    let n = 0
    const finite = (...p: number[]) => assert.ok(p.every(Number.isFinite), id)
    k.at = (x, y, z, yaw, inner) => (finite(x, y, z, yaw), inner())
    k.place = (_level, inner) => inner()
    k.ground = () => foundationLevel(site(id))
    k.box = (x, y, z, w, h, d, finish) => {
      finite(x, y, z)
      assert.ok(Math.min(w, h, d) > 0, `${id}: ${finish} ${[x, y, z, w, h, d]}`)
      n += 12
    }
    k.cyl = (_x, _y, _z, _a, _b, _h, _tint, sides = 12) => (n += 4 * sides)
    k.rod = (...p) => (finite(...p.slice(0, 7).map(Number)), (n += 4 * (p[8] ?? 8)))
    k.tri = (...p) => (finite(...p.slice(0, 3).flat().map(Number)), n++)
    k.convexGround = () => (n += 2)
    k.sign = (...p) => (words.push(p[5]), (n += 2))
    assert.equal(model.mass!(k, site(id)), true, id)
    if (process.env.COUNT) console.log(id, n, words.length)
    assert.ok(n > 1000 && n < (id === 'w48425606' ? 28000 : 16000), `${id}: ${n} triangles`)
    const name = names[id]
    if (name)
      assert.ok(
        words.some((w) => name.test(w)),
        id
      )
    else assert.deepEqual(words, [], id)
  }
})

test('people walk along the shops, between the columns to every door and through the yard gate', () => {
  for (const shop of list) {
    const at = frame(shop.row)
    for (const s of columns(shop)) assert.ok(!open(at(s, columnOut)), `${shop.id} column ${s}`)
    for (const s of bollards(shop)) assert.ok(!open(at(s, bollardOut)), `${shop.id} bollard ${s}`)
    const [a, b] = shop.piers.map((i) => i * shop.bay)
    // The pavement between the wall and the columns, and the mapped path outside the kerb.
    for (let s = a + 1; s < b - 1; s += 0.5)
      for (const out of [1.2, 4.3])
        // Both rows stop short of the corner between Next Home and Gymfinity Kids. The café beside
        // B&M stands 2 m from its corner.
        assert.ok(
          open(at(shop.row === east ? Math.min(Math.max(s, 8), east.long - 4.5) : Math.max(s, 29.5), out)),
          `${shop.id} ${s}, ${out}`
        )
    if (!shop.board) continue
    const door = (shop.board.piers[0] + 0.5) * shop.bay
    for (let out = 0.5; out < 6; out += 0.25) assert.ok(open(at(door, out)), `${shop.id} door, ${out}`)
  }
  const yard = frame(middle)
  const gate = (screen.gate[0] + screen.gate[1]) / 2
  for (let out = -6; out < 4; out += 0.5) assert.ok(open(yard(gate, out), 0.6), `gate ${out}`)
  assert.ok(!open(yard(screen.ends[0] + 2, -screen.back)), 'screen beside Tapi')
  assert.ok(!open(yard(screen.ends[1] - 2, -screen.back)), 'screen beside Hobbycraft')
})

test('B&M is solid, although the map has no outline for it', () => {
  const at = frame(east)
  for (const [s, d] of [[2, 2], [20, 20], [40, 40], [0, 15], [1, 44]] as Vec2[]) // prettier-ignore
    assert.ok(!open(at(s, -d)), `${s}, ${d}`)
  assert.ok(open(at(-1.2, -20)), 'footway along the east end')
})

test('the two long sheds keep one line through all their shops', () => {
  for (const shop of list) {
    const ring = site(shop.id).points
    const at = frame(shop.row)
    // Both ends of the drawn front lie on corners of the mapped outline.
    for (const s of shop.walls) {
      // This end belongs to B&M.
      if (shop.row === east && s === 0) continue
      const [x, z] = at(s, 0)
      assert.ok(Math.min(...ring.map(([u, v]) => Math.hypot(u - x, v - z))) < 0.12, `${shop.id} at ${s}`)
    }
  }
  assert.ok(Math.abs(south.long - 86.93) < 0.05)
})
