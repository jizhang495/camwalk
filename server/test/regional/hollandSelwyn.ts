import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../../client/src/geo'
import { blockPlans, shown } from '../../../client/src/three/regional/homeBlockPlan'
import { homePlans, roofHeight, toLocal, toWorld } from '../../../client/src/three/regional/homePlan'
import { openings } from '../../../client/src/three/regional/suburbanHome'
import { streetClear } from '../../../client/src/three/streetPlan'

test('Bacchanalia has a walkable corner and a glazed door between the two displays', () => {
  const [shop] = homePlans.get('w136615543')!
  assert.ok(shop.options.splay && shop.options.splay.door)
  const displays = shop.main.edges.filter((edge) =>
    openings(shop, shop.main, edge).some((o) => o.kind === 'shop')
  )
  assert.ok(displays.some((edge) => edge.face === 'left' && !edge.splay))
  assert.ok(displays.some((edge) => edge.face === 'front' && !edge.splay))
  const cut = displays.find((edge) => edge.splay)
  assert.ok(cut)
  // A narrower opening would be glazed over without a door in paintShop.
  assert.ok(openings(shop, shop.main, cut).some((o) => o.kind === 'shop' && o.w > 1.35))
  assert.ok(streetClear(...toWorld(shop.frame, [0.2, 0.2])))
  assert.ok(!streetClear(...toWorld(shop.frame, [1, 1])))
})

test('The Dutch gables at Selwyn Gardens sit above the outer bays and the rear roofs meet', () => {
  const pair = ['w161867955', 'w161867962'].map((id) => blockPlans.get(id)!)
  for (const p of pair) {
    const front = p.volumes[0].walls.find((wall) => wall.source.includes(p.options.front!))!
    const bay = front.openings.find((o) => o.letter === 'C' && !o.floor)!
    const cap = p.options.add?.find((part) => (part.above ?? 0) > p.options.ridge!)
    assert.ok(cap && cap.at[0] < bay.x && bay.x < cap.at[1], p.id)
  }

  // Sample the shared wall in world coordinates. The fronts are slightly askew.
  const [a, b] = pair[1].site.points.slice(6, 8)
  for (let i = 0; i <= 20; i++) {
    const q: Vec2 = [a[0] + ((b[0] - a[0]) * i) / 20, a[1] + ((b[1] - a[1]) * i) / 20]
    const [west, east] = pair.map((p) => {
      const local = toLocal(p.frame, q)
      const part = shown(p.volumes[0].parts, local)!
      return p.datum + roofHeight(part.planes, local)
    })
    assert.ok(Math.abs(west - east) < 0.03, 'ridge or eaves part at ' + q)
  }
})
