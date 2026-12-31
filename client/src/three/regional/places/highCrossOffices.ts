import { rng } from '../../../art/pixel'
import type { Feature } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafSprays, leafyShrub } from '../../plants'
import { band, envelope, graphite, lobby, louvres, silver } from '../babbageParts'
import { boxAt } from '../laidStreet'
import { panelVan } from '../panelVan'
import { garageDoor, pave, pitched, threshold } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import { panel } from '../westCambridgeLabs'
import plan, { vanYaw, vans, yard } from './plans/highCrossOffices'

// West side of High Cross. OSM footprints and Environment Agency 2022
// composite roof ranges in b4224293. Atlas itself is in blocks/w164348268.
// Unverified tenants omitted. Doors and trim estimated.
// Across the road the 1992 office block faces the tent over the garden.
// Two floors and the glass frontage follow the November 2012 account.
// https://cambridgeshiregardenstrust.org.uk/wp-content/uploads/2019/11/cambridgeshire_gardens_trust_newsletter_2012_11-1.pdf#page=6
// https://www.openstreetmap.org/relation/2192009
// https://www.openstreetmap.org/way/164348268
const pale = 'metal:#c6cbc5'

function range(k: Kit, w: number, n: number, base: number) {
  for (let j = 0; j < n; j++) band(k, w * ((j + 0.5) / n - 0.5), base + 1.72, w / n - 0.58, 1.91, 3)
}

function store(k: Kit, site: Feature, h: number, gate: number, tint: string) {
  envelope(k, site, h, tint, ({ w }, i) => {
    if (i === gate) {
      garageDoor(k, 0, 0, Math.min(4.5, w - 1), graphite, silver)
      k.box(0, 2.49, 0.135, Math.min(4.9, w - 0.75), 0.16, 0.38, silver)
    } else if (w > 8) louvres(k, 0, h - 0.82, w / 2, 0.72, 5)
    for (let u = 1.42; u < w; u += 1.42) panel(k, u - w / 2, h / 2, 0.026, 0.044, h - 0.3, 'metal:#767e7e')
  })
}

// Hugh Venables, 25 June 2021. The bay spacing, two unlettered vans and
// planting along the path are estimates. Leave both service aisles clear.
// https://www.geograph.org.uk/photo/6886230
function parking(k: Kit) {
  pave(
    k,
    [yard(0, 0), yard(36.8, 0), yard(36.8, 11), yard(27.5, 32.8), yard(0.24, 32.8)],
    -0.027,
    'asphalt:#c2b3a8'
  )
  const mark = (x: number, y: number, w: number, d: number) =>
    pave(k, [yard(x, y), yard(x + w, y), yard(x + w, y + d), yard(x, y + d)], -0.014, 'marking:#ece5d7')
  for (let i = 0; i <= 10; i++) mark(0.64 + i * 2.5, 14.14, 0.09, 9.6)
  for (let i = 0; i < 10; i++) mark(0.73 + i * 2.5, 18.9, 2.41, 0.09)
  for (let i = 0; i < 6; i++) mark(14.86 + i * 2.5, 1.48, 0.09, 4.99)
}

// Brambles up to the edge of the footway, giving way to fine grass and
// seed heads on the sunny side. The clumps thin towards High Cross.
function* verge(k: Kit) {
  const random = rng(6886230),
    weed = rng(164348268)
  for (let i = 0; i < 32; i++) {
    absolute(k, () => {
      const at = (u: number, v: number): [number, number, number] => {
        const [x, z] = yard(u, v)
        return [x, k.ground(x, z) - 0.05, z]
      }
      if (i < 30) {
        const h = (1.28 + random(0.5)) * (i < 26 ? 1 : (31 - i) / 5)
        leafyShrub(k, at(-3.09 + random(0.64), i + 0.6), 2.38, h, foliage(i % 3 ? '#698747' : '#56743a'), {
          seed: i,
          cards: 112,
          size: 0.37,
        })
      }
      // Grass also grows through the joint between the asphalt and the
      // wall. Leave a break at the cabinet and service door.
      if (i < 26 && (i < 13 || i > 15))
        for (let j = 0; j < 4; j++)
          clump(k, at(i + weed(), 0.09 + weed(0.24)), 0.16 + weed(0.26), 0.3 + weed(0.22), '#728340', {
            seed: i + j,
            cards: 4,
          })
      for (let j = 0; j < (i < 25 ? 14 : 30); j++) {
        const u = j < 4 ? -4.04 + random(0.64) : -2.38 + random(2.63)
        clump(
          k,
          at(u, i + random()),
          0.18 + random(j < 4 ? 0.28 : 0.5),
          0.31 + random(0.35),
          j % 6 ? '#748942' : '#8e975f',
          {
            seed: i + j,
            cards: 4,
            spikes: j % 6 === 0,
          }
        )
      }
    })
    if (i % 5 === 4) yield
  }
}

export default {
  *paint(k) {
    parking(k)
    yield
    for (const centre of vans) {
      pave(k, boxAt(centre, vanYaw, 4.41, 1.72), -0.019, 'asphalt:#584f46')
      panelVan(k, centre, vanYaw, -0.027, '#b9c0c6')
    }
    yield
    for (const [id, line, depth, height] of plan.walls) {
      thicket(k, line, depth, height, { rough: 0.12, sprays: id === 'brambles' ? 14 : 7, size: 0.5 })
      yield
    }
    // The hedge behind the vans is overgrown along its top.
    for (let i = 0; i < 7; i++) {
      const [x, z] = yard(i < 2 ? 27.8 : 28.35, -2.46 + i * 1.42)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 1.62, z], 2.53, 2.14 + 0.26 * Math.sin(i * 2.1), foliage('#577342'), {
          seed: i,
          size: 0.52,
          cards: 125,
        })
      )
    }
    yield
    // Low side branches reach over the path. Give each a fringe of
    // hanging leaves where it is seen from underneath.
    const random = rng(1215537439),
      leaves = foliage('#48622c')
    for (const [x, z, height, crown] of plan.trees) {
      rigid(k, k.ground(x, z), () => {
        for (const side of [-1, 1]) {
          const u = x + side * crown * 0.13,
            v = z - crown * 0.16,
            y = Math.max(3.62, height * 0.51) + random(0.42),
            r = crown * 0.25
          k.rod(x, y - 1.37, z, u, y, v, 0.069, 'bark:#49392e', 6)
          k.ball(u, y, v, r * 0.57, r * 0.6, r * 0.56, leaves.core)
          leafSprays(k, [u, y, v], r, leaves, random, 98)
        }
      })
      yield
    }
    yield* verge(k)
  },
  homes: {
    r2192009(k, site) {
      // The south hip is visible beyond the car park in Geograph 6886230.
      // The EA survey puts its ridge 6.2 m behind the long wall.
      const eaves = 5.76
      envelope(k, site, eaves, 'brick:#bc8e76', (face, i, court) => {
        const { w } = face
        if (!court && i >= 3 && i <= 16) {
          if (i === 10) lobby(k, site, face, 0)
          else band(k, 0, 1.81, w - 0.12, 2.65, 2)
          band(k, 0, 4.67, w - 0.12, 2.09, 2)
          k.box(0, 3.32, 0.122, w + 0.064, 0.25, 0.39, 'metal:#698584')
        } else if (w > 3) {
          const n = Math.round(w / 3.4)
          range(k, w, n, 0)
          range(k, w, n, 2.91)
          if (!court && i === 22) {
            // The upper strip is dark between lights, with a pale blind
            // visible in the sixth bay from the west.
            panel(k, 0, 4.54, 0.012, w, 2.07, 'metal:#4b4340')
            panel(k, w * (5.5 / n - 0.5), 4.65, 0.055, w / n - 0.98, 1.59, '#75858d')
            k.box(0, 5.48, 0.21, w + 0.45, 0.26, 0.44, 'metal:#493c38')
            k.at(0, 0, -6.2, 0, () =>
              pitched(k, {
                w: w / 2,
                d: 6.2,
                eaves,
                ridge: 7.89,
                hips: [6.2, 6.2],
                finish: 'concreteTile:#594341',
                wall: 'brick:#bc8e76',
                trim: graphite,
                over: 0.58,
              })
            )
          } else k.box(0, 5.68, 0.159, w, 0.11, 0.41, pale)
          if (!court && i === 18) k.box(0, 6.68, -7, w * 0.76, 1.94, 5.64, 'metal:#919998')
        }
      })
    },
    w1187640412(k, site) {
      // The yard end sits below the hedge. The 1 m last returns show
      // a higher spine and three short raised sections above the stores.
      const metal = 'metal:#a6a9a3'
      envelope(k, site, 3.02, metal, (face, i) => {
        const { w } = face
        if (i < 2 || i > 5) return
        if (i !== 5) {
          band(k, 0, 2.11, w - 0.86, 0.91, Math.round(w / 1.46))
          return
        }
        for (const u of [-11.5, 0, 11.5])
          garageDoor(k, u, threshold(k, site, face, u), 4.82, 'metal:#7b8688', pale)
        k.box(0, 2.81, 0.52, w - 1.18, 0.19, 1.25, graphite)
        // Distances along the loading face, then inwards from its wall.
        const raised = (x: number, z: number, width: number, d: number, top: number) => {
          const cap = top - 0.06
          k.box(x, (cap + 3) / 2, z, width, cap - 3, d, metal)
          k.box(x, cap, z, width + 0.13, 0.12, d + 0.13, graphite)
        }
        raised(-1.5, -8.54, 32.48, 10.9, 3.85)
        raised(11.81, -16.22, 6.84, 2.31, 6.17)
        for (const [x, width] of [
          [-5.68, 10.4],
          [11.04, 8.78],
        ]) {
          raised(x, -1.54, width, 3.08, 6.2)
          band(k, x, 4.41, width - 0.86, 1.13, Math.round(width / 1.46))
        }
      })
    },
    w1187640413(k, site) {
      // No separate survey fit. Step down from the adjoining bay.
      envelope(k, site, 4.31, 'brick:#ae806b', ({ w }, i) => {
        if (i >= 2 && i <= 3) return
        if (i === 4) garageDoor(k, 0, 0, 5.12, graphite, silver)
        if (w > 5) louvres(k, 0, 3.24, w * 0.68, 0.91, 6)
      })
    },
    w164348291: (k, site) => store(k, site, 2.91, 3, 'metal:#8a9594'),
    w164348353: (k, site) => store(k, site, 3.1, 0, 'metal:#aeb6b6'),
    w164348234(k, site) {
      envelope(k, site, 6.9, pale, (face, i) => {
        const { w } = face
        if (w < 5) {
          band(k, 0, 3.5, w - 0.16, 6.23, 2)
          return
        }
        for (const y of [1.86, 5.02]) band(k, 0, y, w - 0.23, 2.47, Math.round(w / 1.45))
        for (let j = 0; j <= 8; j++) k.box((w - 0.13) * (j / 8 - 0.5), 3.51, 0.127, 0.113, 6.78, 0.277, silver)
        for (const y of [3.45, 6.68]) k.box(0, y, 0.189, w, 0.195, 0.51, graphite)
        if (i === 8 || i === 15) lobby(k, site, face, i === 8 ? w * 0.373 : -w * 0.373)
      })
    },
  },
} satisfies Place
