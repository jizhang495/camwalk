import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { envelope, graphite, lobby, louvres, silver } from '../babbageParts'
import { garageDoor } from '../placeParts'
import type { Place } from '../placePainters'
import { panel } from '../westCambridgeLabs'

// TTSP specifies black cladding and planting at the entrance. Roof levels
// 10.4–11.4 m follow the EA composite (2022). Estimate the east entrance
// position, extent of planting, seams and plant.
// The three circular and three rectangular forms to the west have no
// accepted height fit. Keep the individual outlines, estimate the machinery
// silhouettes and avoid labels or a destination in this service yard.
// https://www.ttsp.com/projects/west-cambridge-data-centre
// https://www.geograph.org.uk/photo/5537625
// https://www.openstreetmap.org/way/305726393

// John Sutton, 15 September 2017. Read left to right from the field, down
// from the coping. The last six east bays meet the first five on the north.
// Use the same paint on both faces and let the north return fall into shade.
const east = ['C.YP.Y', '.CP.CS', 'PY.YS.', '.PCSYC', '..Y.CP']
const north = ['SCPSP', 'YS.C.', '.PYSC', 'P.CYS', 'CY.P.']
const eastBays = 19,
  plantedBays = 7
const paint: Record<string, string> = {
  C: 'matte:#f46d53', // coral
  P: 'matte:#f69d74', // peach
  Y: 'matte:#ffc02f', // yellow
  S: 'matte:#efd067', // straw
}
const charcoal = ['matte:#43494d', 'matte:#454b4e', 'matte:#41484b']

function cladding(k: Kit, w: number, onEast: boolean) {
  const bays = onEast ? eastBays : 17,
    width = w / bays,
    height = (10.33 - 0.23) / 7
  for (let row = 0; row < 7; row++) {
    const pattern = (onEast ? east : north)[row] ?? ''
    const start = onEast ? bays - pattern.length : 0
    // Omit the lower four courses behind the planting. Leave room for
    // folded trim at both ends and the narrow shadow joint between panels.
    for (let j = onEast && row >= 3 ? plantedBays : 0; j < bays; j++) {
      const tint = paint[pattern[j - start]] ?? charcoal[(j * 7 + row * 5 + j * row) % 3]
      const left = j * width - w / 2 + (j === 0 ? 0.1 : 0)
      const right = (j + 1) * width - w / 2 - (j === bays - 1 ? 0.1 : 0)
      panel(
        k,
        (left + right) / 2,
        10.33 - (row + 0.5) * height,
        0.09,
        right - left - 0.032,
        height - 0.032,
        tint
      )
    }
  }
  // A single folded corner trim closes the gap between the two sheets.
  k.box(w / 2, 5.28, 0, 0.2, 10.1, 0.2, graphite)
  if (onEast) k.box(-w / 2, 5.28, 0, 0.2, 10.1, 0.2, graphite)
}

function plant(k: Kit, site: Feature, h: number, finish: string) {
  envelope(k, site, h, finish, ({ w }, i) => {
    if (i === 1) garageDoor(k, 0, 0, w - 0.76, graphite, silver)
    else louvres(k, 0, h * 0.55, w - 0.65, h * 0.57, 12, 'metal:#848d92')
    k.box(0, h - 0.25, 0.046, w, 0.12, 0.17, silver)
    if (i === 3) k.box(0, h + 0.15, -3.5, w - 1.37, 0.36, 5, graphite)
  })
}
function drum(k: Kit, site: Feature, h: number) {
  envelope(k, site, h, 'metal:#b9c0c1', ({ w }, i) => {
    for (const y of [0.54, h / 2, h - 0.65]) k.box(0, y, 0.042, w + 0.043, 0.087, 0.131, 'metal:#81898c')
    if (i === 0) {
      k.box(0, h / 2, 0.13, 0.122, h, 0.132, graphite)
      k.cyl(0, h + 0.153, -1.91, 0.53, 0.67, 0.35, silver, 12)
    }
  })
}
export default {
  homes: {
    w305726393(k, site) {
      envelope(k, site, 10.4, 'metal:#30363a', (face, i) => {
        const { w } = face
        if (i < 2) cladding(k, w, i === 0)
        if (i === 0) {
          // Keep the living wall at the lobby, clear of the exposed charcoal.
          const planted = (w * plantedBays) / eastBays
          panel(k, (planted - w) / 2, 3.52, 0.135, planted, 6.58, 'foliage:#527042')
          for (let j = 0; j < 6; j++) {
            const x = (planted * (j + 0.5)) / 6 - w / 2
            panel(
              k,
              x,
              5.1 + (j % 3) * 0.17,
              0.15,
              planted / 6 - 0.028,
              2.83,
              ['foliage:#65924b', 'foliage:#537a3c', 'foliage:#7d984c'][j % 3]
            )
          }
          k.at(-8.4, 0, 0.148, 0, () => lobby(k, site, face, 0))
        } else if (i === 1) {
          // Two dark grilles beyond the coloured return, above the yard.
          for (const x of [0.23, 0.4])
            k.at(x * w, 0, 0.13, 0, () => louvres(k, 0, 5.12, w * 0.14, 1.35, 7, 'metal:#667176'))
          k.box(0, 10.85, -17.5, 24.8, 1.04, 23.6, graphite)
        } else {
          for (let j = 1; j < 32; j++) {
            const u = w * (j / 32 - 0.5)
            k.box(u, 5.33, 0.054, 0.054, 10, 0.117, 'metal:#434b4e')
          }
          k.at(0, 0, 0.13, 0, () => louvres(k, 0, 6.31, w * 0.71, 3.53, 18, 'metal:#667176'))
        }
      })
    },
    w359146210: (k, b) => plant(k, b, 3.26, 'metal:#727776'),
    w359146247: (k, b) => plant(k, b, 3.34, 'metal:#747e7d'),
    w359146248: (k, b) => plant(k, b, 3.26, 'metal:#798481'),
    w359146619: (k, b) => drum(k, b, 4.75),
    w359146643: (k, b) => drum(k, b, 4.82),
    w359146651: (k, b) => drum(k, b, 4.76),
  },
} satisfies Place
