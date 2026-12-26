import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region, surveyedBuildings } from '../../client/src/geo/region'
import views from '../../client/src/geo/regionalBlockViews.json'
import { roofPieces } from '../../client/src/three/regional/homeBlockPaint'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { placeHomes } from '../../client/src/three/regional/places'
import { shopRows } from '../../client/src/three/regional/streetStudies'
import { terracePlots } from '../../client/src/three/regional/terracePlan'
import { assignments } from '../../tools/region/batches.mjs'

// Follow full IDs on the district map, including small detached wings behind
// the named streets. A nearby road is not necessarily in the same batch.
const districts = {
  Station: 'e10s4 e10s5 e10s6 e9s7 e10s7 e9s9 e9s10 e11s6 e11s7 e11s8 e11s9 e10s8 e10s9 e10s10 e10s11',
  Brooklands: 'e7s8 e6s9 e7s9 e7s10 e8s10 e7s11 e8s11 e7s12 e8s12 e5s12 e6s12 e5s13 e6s13 e6s14',
  Homerton: 'e7s13 e8s13 e7s14 e8s14 e7s15 e7s16 e9s14 e8s15 e9s15 e10s15',
  Chesterton: 'e6n11 e2n12 e13n10 e12n9 e11n8 e12n8 e11n7 e12n7 e13n7 e15n10 e16n10 e17n10 e15n5 e16n5 e15n4',
  Girton: 'w18n21 w17n21 w17n20 w18n23 w17n23 w17n22 w19n21 w19n20 w18n20 w16n20 w17n19 w16n19 w17n18 w16n18',
  Huntingdon: 'w12n18 w11n18 w8n18 w12n17 w9n17 w13n15 w12n15 w10n13',
  Eddington:
    'w15n17 w17n16 w17n15 w17n14 w17n13 w16n13 w17n12 w16n12 w18n11 w17n11 w16n11 w17n10 w15n10 w17n9 w16n9 w15n9',
  Churchill: 'w12n11 w10n11 w9n11 w8n11 w9n10 w13n10 w12n10 w11n10 w13n9 w12n9 w10n10 w11n9 w10n9',
  WestCambridge:
    'w19n8 w20n6 w19n6 w17n6 w20n5 w17n5 w16n5 w20n4 w17n4 w16n4 w16n7 w15n7 w16n6 w13n6 w12n6 w11n6 w13n5 w12n5 w11n5 w13n4 w12n4 w12s1 w12s4',
}
const published = new Set(views.map((v) => v.id))
// Howe Farm filled the last surveyed plot in w19n20. Retain coverage of the
// original batches and check that demolished footprints have no renderer.
const standing = new Set(region.buildings.map(({ id }) => id))
const owners = assignments({ ...region, buildings: surveyedBuildings }).filter(
  (entry) => entry.kind === 'buildings'
)
for (const [district, cells] of Object.entries(districts)) {
  const batches = new Set(cells.split(' '))
  const buildings = owners.filter((entry) => batches.has(entry.owner))
  test(district + ' keeps a single model on each standing footprint and none on demolished plots', () => {
    assert.deepEqual(new Set(buildings.map((b) => b.owner)), batches)
    const faults: string[] = []
    for (const {
      owner,
      feature: { id },
    } of buildings) {
      // A public model can add bespoke details to a block plan. A private
      // home must never also acquire a search result through a camera.
      const renderers = [
        published.has(id) || blockPlans.has(id),
        homePlans.has(id),
        placeHomes.has(id),
        shopRows.has(id),
        terracePlots.has(id),
      ].filter(Boolean).length
      if (renderers !== (standing.has(id) ? 1 : 0))
        faults.push(owner + ' ' + id + ' has ' + renderers + ' models')
    }
    assert.deepEqual(faults, [])
  })
  test(district + ' has finite roofs and openings contained by their walls', () => {
    for (const {
      feature: { id },
    } of buildings) {
      const block = blockPlans.get(id)
      if (!block) continue
      for (const volume of block.volumes) {
        const pieces = roofPieces(volume).flat()
        assert.ok(pieces.length, id)
        for (const { ring, plane } of pieces) {
          assert.ok(plane.every(Number.isFinite) && ring.flat().every(Number.isFinite), id)
        }
        for (const { p, q, openings } of volume.walls) {
          const width = Math.hypot(q[0] - p[0], q[1] - p[1])
          for (const { x, w, top, low } of openings) {
            assert.ok(w > 0 && x >= w / 2 && x + w / 2 <= width && top > low, id)
          }
        }
      }
    }
  })
}
