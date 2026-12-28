import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { homePlans, longest } from '../../client/src/three/regional/homePlan'
import { pierced } from '../../client/src/three/regional/ironworksParts'
import clifton from '../../client/src/three/regional/places/cliftonMail'
import { openings } from '../../client/src/three/regional/suburbanHome'
import { isSolid } from './homeChecks'
import { Meter } from './placeMeter'

test('Huntingdon Road has continuous gault and sashes above the two-storey bays', () => {
  const homes = homePlans.get('w158291002')!
  assert.equal(homes.length, 3)
  for (const home of homes) {
    isSolid(home)
    assert.match(home.options.wall!, /^gault:/)
    const front = longest(home.main, 'front')!
    const sashes = openings(home, home.main, front).filter((o) => o.kind === 'window' && o.lights)
    assert.equal(sashes.filter((o) => o.low > 8).length, 3)
    assert.equal(sashes.filter((o) => o.low > 4 && o.top < 8).length, 1)
  }
})

test('A flush brick band crossing an opening takes the place of the wall behind it', () => {
  const k = new Kit('building')
  const area = new Map<string, number>()
  k.tri = (a, b, c, tint) => {
    if ([a, b, c].some((p) => p[2] !== 0)) return
    const twice = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
    area.set(tint, (area.get(tint) ?? 0) + Math.abs(twice) / 2)
  }
  const plain = 'stock:#c0aca6',
    band = 'stock:#e4e0cc'
  pierced(k, [-2, 2], [0, 3], plain, [{ x: 0, y: 1, w: 1, h: 1, plain: true }], [[1.25, 1.75, band]])
  assert.equal(area.get(band), 1.5)
  assert.equal(area.get(plain), 9.5)
})

test('The sorting hall has one continuous coated rail elevation, keeping the brick loading yard', () => {
  const site = region.buildings.find((f) => f.id === 'w143731093')!
  const k = new Meter(site.id)
  const sheets: Parameters<Kit['tri']>[] = []
  const tri = k.tri.bind(k)
  k.tri = (...args) => {
    sheets.push(args)
    tri(...args)
  }
  clifton.homes.w143731093(k, site)
  const rail = sheets.filter(([, , , tint]) => tint.startsWith('ribbedMetal:'))
  assert.equal(rail.length, 2)
  const panel = rail.flatMap(([a, b, c]) => [a, b, c])
  assert.ok(Math.min(...panel.map((p) => p[1])) <= 0)
  assert.equal(Math.max(...panel.map((p) => p[1])), 9.4)
  assert.ok(sheets.some(([, , , tint]) => tint.startsWith('brick:')))
})
