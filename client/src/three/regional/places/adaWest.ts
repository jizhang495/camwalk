import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { envelope, graphite, lobby, louvres, silver } from '../babbageParts'
import { garageDoor } from '../placeParts'
import type { Place } from '../placePainters'
import { panel } from '../westCambridgeLabs'

// TTSP specifies black cladding and planting at the entrance. John Sutton's
// 2017 view shows colour bands. Roof levels 10.4–11.4 m follow the EA
// composite (2022). Estimate the east entrance position, seams and plant.
// The three circular and three rectangular forms to the west have no
// accepted height fit. Keep the individual outlines, estimate the machinery
// silhouettes and avoid labels or a destination in this service yard.
// https://www.ttsp.com/projects/west-cambridge-data-centre
// https://www.geograph.org.uk/photo/5537625
// https://www.openstreetmap.org/way/305726393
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
        for (let j = 1; j < 32; j++) {
          const u = w * (j / 32 - 0.5)
          k.box(u, 5.33, 0.054, 0.054, 10, 0.117, 'metal:#434b4e')
        }
        if (i === 0) {
          panel(k, 0, 3.52, 0.135, w, 6.58, 'foliage:#527042')
          for (let j = 0; j < 15; j++) {
            const x = w * ((j + 0.5) / 15 - 0.5)
            panel(
              k,
              x,
              5.1 + (j % 3) * 0.17,
              0.15,
              w / 15 - 0.028,
              2.83,
              ['foliage:#65924b', 'foliage:#537a3c', 'foliage:#7d984c'][j % 3]
            )
          }
          k.at(-8.4, 0, 0.148, 0, () => lobby(k, site, face, 0))
        } else {
          k.at(0, 0, 0.13, 0, () => louvres(k, 0, 6.31, w * 0.71, 3.53, 18, 'metal:#667176'))
        }
        for (let j = 0; j < 4; j++)
          panel(k, 0, 7.84 + j * 0.21, 0.215, w, 0.111, ['#948350', '#a28b57', '#a66449', '#783e38'][j])
        if (i === 1) k.box(0, 10.85, -17.5, 24.8, 1.04, 23.6, graphite)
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
