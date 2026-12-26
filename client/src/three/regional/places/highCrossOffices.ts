import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { band, envelope, graphite, lobby, louvres, silver } from '../babbageParts'
import { garageDoor } from '../placeParts'
import type { Place } from '../placePainters'
import { panel } from '../westCambridgeLabs'

// West side of High Cross. OSM footprints and Environment Agency 2022
// composite roof ranges in b4224293. Keep the Atlas wings together without
// glazing party walls. Unverified tenants omitted. Doors and trim estimated.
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

export default {
  homes: {
    r2192009(k, site) {
      // Re-entrant east porch and an asymmetric double court. The
      // measured eaves and high points are 6.1 and 7.7 m respectively.
      envelope(k, site, 6.45, 'brick:#bc8e76', (face, i, court) => {
        const { w } = face
        if (!court && i >= 3 && i <= 16) {
          if (i === 10) lobby(k, site, face, 0)
          else band(k, 0, 1.81, w - 0.12, 2.65, 2)
          band(k, 0, 4.89, w - 0.12, 2.19, 2)
          k.box(0, 3.32, 0.122, w + 0.064, 0.25, 0.39, 'metal:#698584')
        } else if (w > 3) {
          const n = Math.round(w / 3.4)
          range(k, w, n, 0)
          range(k, w, n, 3.04)
          k.box(0, 5.96, 0.159, w, 0.11, 0.41, pale)
          if (!court && (i === 18 || i === 22)) k.box(0, 7.01, -7, w * 0.76, 1.28, 5.64, 'metal:#919998')
        }
      })
    },
    w164348268(k, site) {
      envelope(k, site, 6.7, 'brick:#a16c59', (face, i) => {
        if ([7, 8, 9, 10, 11].includes(i)) return
        const { w } = face
        if (w < 3) return
        const n = Math.round(w / 4.2)
        range(k, w, n, 3.15)
        if (i === 3) lobby(k, site, face, 0)
        else if (i === 6) louvres(k, 0, 1.74, w - 1.11, 2.14, 11)
        else range(k, w, n, 0)
        k.box(0, 3.23, 0.124, w, 0.19, 0.32, pale)
        if (i === 1) k.box(0, 6.92, -3.6, 29.76, 0.5, 2.72, 'glass:#67888d')
      })
    },
    w1187640412(k, site) {
      envelope(k, site, 5.88, 'metal:#a6a9a3', ({ w }, i) => {
        if (i < 2 || i > 5) return
        if (i === 5) {
          for (const u of [-11.5, 0, 11.5]) garageDoor(k, u, 0, 4.82, 'metal:#7b8688', pale)
          k.box(0, 3.14, 0.52, w - 1.18, 0.19, 1.25, graphite)
        }
        band(k, 0, 4.41, w - 0.86, 1.13, Math.round(w / 1.46))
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
