import assert from 'node:assert/strict'
import { test } from 'node:test'
import { withinCity } from '@camwalk/shared'
import { region } from '../../client/src/geo/region'
import views from '../../client/src/geo/regionalBlockViews.json'
import { radius } from '../../client/src/three/motor'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { roofPieces } from '../../client/src/three/regional/homeBlockPaint'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { duplicateOutlines } from '../../client/src/three/regional/outlines'
import { placeHomes } from '../../client/src/three/regional/places'
import { roadSection } from '../../client/src/three/regional/roadSection'
import { scenery } from '../../client/src/three/regional/scenery'
import { shopRows } from '../../client/src/three/regional/streetStudies'
import { terracePlots } from '../../client/src/three/regional/terracePlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { assignments } from '../../tools/region/batches.mjs'

// Survey #78. Follow the full building ID even if its street belongs to another
// batch. On the outer edge only the anchors inside the playable boundary count.
const districts = [
  [
    'Newnham and Grange Road',
    'w2s4 w3s4 w4s4 w5s4 w6s4 w7s4 w11s4 w6n2 w6s0 w7s1 w7s2 w7s3 w15n8 w13n22 w15n23',
  ],
  [
    'Castle Hill, Park Parade and Parkside',
    'w1n8 w2n8 w3n8 w4n7 w4n8 e3s0 e4s0 e5s0 e6s0 e7s0 e8s0 e0n7 e0n8 e1n6 e3n9 e3n10',
  ],
  [
    'Milton Road and Chesterton Road',
    'e4n10 e4n11 e5n10 e5n11 w1n15 e1n14 e2n13 e6n10 e7n10 e6n12 e7n13 e8n12 e8n10 e7n11 e8n8 e8n9',
  ],
  ['Cutter Ferry and Chesterton High Street', 'e8n6 e8n7 e9n8 e9n9 e9n10 e9n11 e10n11 e11n12 e12n12'],
  ['East Road and Beche Road', 'e9n1 e9n2 e9n4 e9n5 e10n4 e10n5 e11n4 e11n5 e12n4 e12n5'],
  [
    'Newmarket Road and Coldhams Lane',
    'e13n3 e13n4 e13n5 e13n6 e14n6 e14n7 e15n7 e15n8 e16n8 e13n1 e14n1 e15n1 e15n2 e16n1 e16n2 e17n1 e17s0 e18n1 e19s1 e20s1 e20s2',
  ],
  ['Brooks Road and Perne Road', 'e19s2 e19s3 e19s4 e19s5 e19s6 e19s7 e18s7 e18s8 e18s9 e18s10 e18s11'],
  ['Mill Road and Romsey', 'e9s1 e9s2 e10s2 e11s2 e12s2 e12s3 e13s3 e13s4 e13s5 e13s6'],
  [
    'Rustat and Cherry Hinton Road',
    'e12s6 e12s7 e12s8 e11s10 e12s10 e13s10 e13s11 e13s12 e13s13 e8s16 e9s12 e10s12 e11s12 e12s12 e12s13 e14s13 e14s15 e15s13 e15s14 e16s14',
  ],
]

// Rows in #61 extend beyond the #59 squares. They can arrive on either side
// of this change. Never give a neighbouring house a second renderer.
const adjoining = new Set([
  // e11s2
  'w134249231',
  'w134249232',
  'w134249233',
  'w134249234',
  'w134255454',
  'w37800469',
  'w37800821',
  'w37800829',
  'w37802804',
  'w37802805',
  'w37802806',
  'w827854938',
  'w827854939',
  'w827854940',
  'w827854941',
  'w860363211',
  // e13s3
  'w133497710',
  // e8n6
  'w578674149',
  'w578674150',
  'w578674151',
  'w578674158',
  // e8n7
  'w578674144',
  'w578674145',
  'w578674152',
  'w578674153',
  'w578674154',
  'w578674155',
  'w578674156',
  'w578674157',
  'w578674159',
  'w578674160',
  'w578674161',
  'w578674162',
  'w578674163',
  'w578674164',
  'w578674165',
  'w578674166',
  'w578674167',
  'w578674168',
  'w578674169',
  'w578674170',
  'w578674171',
  'w578674172',
  // e8n8
  'w170216401',
  'w170216418',
  'w170216460',
  // e9n1
  'w134385096',
  'w134385097',
  'w134385098',
  'w134641510',
  // e9n2
  'w3987097',
  'w3987100',
  'w3987103',
])

const buildings = assignments(region).filter((e) => e.kind === 'buildings' && withinCity(...e.anchor))

test('The five paved passages leave space for a walker through both thresholds', () => {
  // Follow the visible paving. The source line can run through a party wall
  // or trace the perimeter of the passage, as it does at Selwyn.
  const drive = roadSection(region.roads.find((r) => r.id === 'w1494372473')!, 0)
  function approach(t: number, offset: number): [number, number] {
    const [x, , z] = drive.point(t, offset, 0)
    return [x, z]
  }
  const lanes: [string, [number, number][]][] = [
    [
      'Causewayside',
      [
        approach(-2.71 / drive.d, -0.245),
        approach(0, 1.985),
        approach(1, 2.075),
        approach(1 + 2.48 / drive.d, -0.37),
      ],
    ],
    [
      'Selwyn',
      [
        [-820.3, 332.4],
        [-817.3, 332.6],
        [-808.8, 333.2],
        [-802.6, 333.7],
      ],
    ],
    [
      'Varsity House',
      [
        [1442.049, -413.71],
        [1440.37, -413.338],
        [1428.85, -410.785],
        [1427.258, -410.433],
        [1426.116, -410.179],
      ],
    ],
    [
      'Winstanley Court',
      [
        [1987.631, -16.726],
        [1975.347, -22.081],
      ],
    ],
    [
      'Ditchburn',
      [
        [1378.5, 299.4],
        [1385, 301.9],
      ],
    ],
  ]
  for (const [name, points] of lanes) {
    for (let i = 1; i < points.length; i++) {
      const [x0, z0] = points[i - 1]
      const [x1, z1] = points[i]
      const steps = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.04)
      for (let j = 0; j <= steps; j++) {
        const x = x0 + ((x1 - x0) * j) / steps
        const z = z0 + ((z1 - z0) * j) / steps
        assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), name + ' blocked at ' + [x, z])
      }
    }
  }
})

const blocks = new Set(views.map((v) => v.id))
const duplicates = duplicateOutlines(region.buildings)
function rendererCount(id: string) {
  // A public block may use the flats kit for the massing behind its detail.
  return [
    blocks.has(id) || blockPlans.has(id),
    homePlans.has(id),
    placeHomes.has(id),
    shopRows.has(id),
    terracePlots.has(id),
    scenery.has(id),
  ].filter(Boolean).length
}

for (const [area, cells] of districts) {
  const batches = new Set(cells.split(' '))
  const sites = buildings.filter((b) => batches.has(b.owner))
  test(area + ' keeps a single model on each surveyed outline', () => {
    assert.deepEqual(new Set(sites.map((s) => s.owner)), batches)
    const faults: string[] = []
    for (const {
      owner,
      feature: { id },
    } of sites) {
      const count = rendererCount(id)
      if (duplicates.has(id)) {
        // The complete Hope Street terrace and its outer way have identical
        // rings. The complete relation draws both, including the return.
        if (count || rendererCount(duplicates.get(id)!) !== 1) faults.push(owner + ' ' + id + ' duplicate')
      } else if (count !== 1 && !(count === 0 && adjoining.has(id)))
        faults.push(owner + ' ' + id + ' has ' + count + ' models')
    }
    assert.deepEqual(faults, [])
  })
  test(area + ' has finite fitted roofs and openings contained by their walls', () => {
    for (const {
      feature: { id },
    } of sites) {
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
          for (const { x, w, top, low } of openings)
            assert.ok(w > 0 && x >= w / 2 && x + w / 2 <= width && top > low, id)
        }
      }
    }
  })
}
