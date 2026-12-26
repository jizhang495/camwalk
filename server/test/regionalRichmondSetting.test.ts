import assert from 'node:assert/strict'
import { test } from 'node:test'
import { offsetAt, type Offsets, type Ruler } from '../../client/src/three/regional/laidStreet'
import { places } from '../../client/src/three/regional/places'
import { backs, johns, kerbs, lane, park, terrace } from '../../client/src/three/regional/richmondStreets'
import { streetClear } from '../../client/src/three/streetPlan'

type Side = [name: string, street: Ruler, kerb: Offsets, back: Offsets, from: number, to: number]
const sides: Side[] = [
  ['Richmond Terrace, houses', terrace, kerbs.terraceEast, backs.terraceEast, 8, 98],
  ['Richmond Terrace, Beaufort Place', terrace, kerbs.terraceWest, backs.terraceWest, 8, 98],
  ["St John's Road, 1 to 12", johns, kerbs.johnsWest, backs.johnsWest, 8, 84],
  ["St John's Road, 13 to 22", johns, kerbs.johnsEast, backs.johnsEast, 8, 82],
  ['Lane, turrets', lane, kerbs.laneNorth, backs.laneNorth, 7, 21],
  ['New Park Street, Bishop Bateman Court', park, kerbs.parkSouth, backs.parkSouth, 12, 84],
  ['New Park Street, houses of 1996', park, kerbs.parkNorth, backs.parkNorth, 30, 58],
  ['New Park Street, school', park, kerbs.parkSchool, backs.parkSchool, 84, 110],
]

test('Every pavement round Richmond Terrace leaves room to walk past its walls, bins and lamps', () => {
  for (const [name, street, kerb, back, from, to] of sides)
    for (let s = from; s <= to; s++) {
      const [a, b] = [offsetAt(kerb, s), offsetAt(back, s)]
      assert.ok(Math.abs(b) - Math.abs(a) > 0.6, name + ' is ' + (Math.abs(b) - Math.abs(a)) + ' wide at ' + s)
      const free = Array.from({ length: 12 }, (_, i) => a + ((b - a) * i) / 11).some((r) =>
        streetClear(...street.at(s, r), 0.3)
      )
      assert.ok(free, name + ' is shut at ' + s)
    }
})

test('Parked cars stay inside the kerbs and leave a lane beside them', () => {
  const rows: [string, Ruler, Offsets, Offsets][] = [
    ['richmondTerrace', terrace, kerbs.terraceWest, kerbs.terraceEast],
    ['johnsRoad', johns, kerbs.johnsEast, kerbs.johnsWest],
    ['newParkStreet', park, kerbs.parkNorth, kerbs.parkSouth],
  ]
  for (const [place, street, near, far] of rows) {
    const cars = places.get(place)!.solids!.filter(([name]) => name.startsWith('car-'))
    assert.ok(cars.length > 2, place)
    for (const [name, outline] of cars)
      for (const [x, z] of outline) {
        // Nearest point of the street, by hand: rulers only measure from a distance to a place.
        let best = { d: Infinity, s: 0 }
        for (let s = 0; s < street.long; s += 0.1) {
          const p = street.at(s, 0),
            d = Math.hypot(p[0] - x, p[1] - z)
          if (d < best.d) best = { d, s }
        }
        const kerb = Math.abs(offsetAt(near, best.s)),
          other = Math.abs(offsetAt(far, best.s))
        // Cars stand on the left of these lines.
        const [ax, az] = street.at(best.s, -best.d)
        const right = Math.hypot(ax - x, az - z) < 0.3 ? -best.d : best.d
        assert.ok(right > -kerb, `${place} ${name} stands on the kerb`)
        assert.ok(other - right > 1.8, `${place} ${name} leaves ${other - right} m of road`)
      }
  }
})
