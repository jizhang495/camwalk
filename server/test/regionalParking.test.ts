import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight, withinCity } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { parkedCar } from '../../client/src/three/regional/parking'
import { parkedCars, burleighStands, parkingGuards } from '../../client/src/three/regional/parkingPlan'
import { footWidth, localFootway, roadSection } from '../../client/src/three/regional/roadSection'
import { nearest, regionalFurniture, streetClear } from '../../client/src/three/streetPlan'

// Mapped outlines which cover a footway, with or without parked cars. The homes
// beside Langham Road are drawn too far north, so w172791799 stands on the south
// side. The corner houses w172791766 and w172788328 reach the carriageway of Gisborne
// Road. 2A Vinery Road, w134016453, and Vinery House, w132854414, reach the kerb,
// and so do corners of w579045606 and w580266526 on Manhattan Drive, and the older
// terrace w170463190 at the Coleridge Road end of Hobart Road. On Ross Street the
// corner building of Mill Road, w1093985822, is drawn up to the kerb.
// Albert House, w52528294, stands in the north footway of Young Street.
const onPavement = (way: string, side: number, x: number, z: number) =>
  (way === 'w4196885' && side > 0 && x > 2467 && x < 2480.5) ||
  (way === 'w4196884' && side > 0 && ((x > 2165.5 && x < 2172.5) || (x > 2252 && x < 2261))) ||
  (way === 'w775132614' && side < 0 && z > 757 && z < 784) ||
  // The street is drawn a little wider than the gap between its old houses.
  (way === 'w143954794' && z > 448 && z < 536) ||
  (way === 'w3994652' && side < 0 && ((x > 1063 && x < 1064) || (x > 1140 && x < 1141.2))) ||
  (way === 'w4196804' && side < 0 && x > 2040 && x < 2049) ||
  (way === 'w143755562' && side > 0 && z > 732.5 && z < 745.5) ||
  (way === 'w3987020' && side < 0 && x > 1456 && x < 1469)
// Old houses, gardens and street trees reach into the drawn footways of Hobart,
// Mawson and Glisson Roads and Norwich Street. On Sturton Street north of Sleaford Street the fronts of
// w134271460 and w50926432 do, and the garden walls of Oswald Terrace. The flats
// w1000934605 stand 1.1 m from the kerb of the Corrie Road loop. The map draws
// the fronts of 31 to 45 Suez Road up to 1 m too near the kerb. The same two homes on
// Manhattan Drive and three rows of St Matthew's Gardens stand in the footway.
// The poles of York Street stand on a footway which is 1.2 m wide on the map.
// So do the poles and lamps of Young Street, where the lecture theatre and the old
// school on the north side narrow the other footway.
// Geldart Street is drawn 1.4 m wider than it is, so the old wall at the Sturton Street
// corner and the vicarage w52116758 stand in its south footway.
// Somewhere across each of them there has to be room for a walker.
const narrowed = new Set([
  'w1014648362',
  'w4196808',
  'w1113762765',
  'w1113730546',
  'w4241932',
  'w3994652',
  'w884149320',
  'w143954794',
  'w3241020',
  'w4040799',
  'w3987020',
  'w54373347',
])
// The same holds for a few short lengths, each a circle on the map. On Hobart Road:
// w170463197, which faces that terrace, and the hedge at the closed junction with Suez Road.
// On Gisborne Road: the corner gardens of w172791766, w172788363 and w172788328. The height
// survey has those houses 3.5 m further from the road than the map.
const narrows: [x: number, z: number, reach: number][] = [
  [2043, 1097.4, 4.6],
  [2212, 1131.2, 2.2],
  [2166, 1484.3, 1.5],
  [2174.5, 1473.4, 1.5],
  [2241, 1398.2, 2],
  [2251.2, 1384.8, 2.5],
  // Petworth Street begins in the middle of Sturton Street, beside a parked car.
  [1493.7, -267.2, 0.6],
]
const narrowedAt = (x: number, z: number) => narrows.some(([u, v, r]) => Math.hypot(x - u, z - v) < r)

test('The parked rows keep both footways, through lanes and the Burleigh aisle open', () => {
  for (const obstacle of parkingGuards) {
    assert.ok(regionalFurniture.includes(obstacle))
    assert.equal(streetClear(...obstacle.centre), false)
  }
  for (const id of new Set(parkedCars.map((car) => car.way))) {
    const road = region.roads.find((f) => f.id === id)!
    for (let i = 0; i < road.points.length - 1; i++) {
      const { d, point, half } = roadSection(road, i)
      for (let j = 0; j < d; j += 0.25)
        for (const side of [-1, 0, 1]) {
          const [x, , z] = point(j / d, side * (half + footWidth(road) / 2), 0)
          if (onPavement(id, side, x, z) && !streetClear(x, z, 0.46, true)) continue
          const room = side ? 0.46 : 0.77
          // A street can run on past the edge of the map, where nobody walks.
          if (!withinCity(x, z, room)) continue
          // Step round a pillar box by the wall or a signal post by the kerb.
          // A footway behind a verge can narrow to the kerb at a house on the corner.
          const offsets = [0.5, 0.42, 0.67].map((t) => footWidth(road) * t)
          if (footWidth(road) > 2) offsets.push(localFootway / 2)
          const across =
            side && (narrowed.has(id) || narrowedAt(x, z))
              ? Array.from({ length: 29 }, (_, n) => 0.05 * (n + 1))
              : []
          const open = (offs: number[], r: number) =>
            offs.some((off) => {
              const [u, , v] = point(j / d, side * (half + off), 0)
              return streetClear(u, v, r)
            })
          assert.ok(open(offsets, room) || open(across, 0.33), [id, i, j, side, x, z].join())
        }
    }
  }
  const aisle = region.roads.find((f) => f.id === 'w134757107')!
  for (const rack of burleighStands)
    for (const p of rack.points) assert.ok(nearest(...p, aisle.points[0], aisle.points[1]) > 2.04 ** 2)
})

test('All four tyres sit on the grade and the static car shell stays inside its kerb', () => {
  for (const car of parkedCars) {
    const k = new Kit()
    const {
      centre: [x, z],
      yaw,
      scale,
    } = car
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const road = region.roads.find((f) => f.id === car.way)!
    const { half } = roadSection(road, car.segment)
    const contacts = new Set<number>()
    let n = 0
    k.at = (u, y, v, turn, draw) => {
      assert.deepEqual([u, v, turn], [x, z, yaw])
      draw()
    }
    k.tri = (a, b, d) => {
      for (const [u, y, v] of [a, b, d]) {
        n++
        const X = x + c * u + s * v,
          Z = z - s * u + c * v
        assert.ok(Number.isFinite(X + y + Z))
        assert.ok(
          nearest(X, Z, road.points[car.segment], road.points[car.segment + 1]) < (half + 0.025) ** 2,
          car.way
        )
        assert.ok(Math.abs(v) < 2.205 * scale)
        const clearance = y - terrainHeight(X, Z) + 0.009
        assert.ok(clearance > -0.01 && clearance < 1.61)
        if (clearance < 0.01) contacts.add(Math.sign(u) + Math.sign(v) * 10)
      }
    }
    parkedCar(k, car)
    assert.equal(contacts.size, 4)
    assert.ok(n > 500 && n / 3 < 920)
  }
})
