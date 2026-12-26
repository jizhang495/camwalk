import { band, envelope, graphite, louvres, panes, silver } from '../regional/babbageParts'
import { threshold } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// The west drum opposite Materials Science wraps from edge 18 through 0
// to 4. Keep it distinctly lower than the copper laboratory slab.
// https://oar.archi/wp-content/uploads/2022/12/CV-Anca-Mihalache-WEB.pdf#page=13
// https://www.admin.cam.ac.uk/reporter/documents/em/em-annual-report-2017.pdf#page=7
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-chemical-engineering-and-biotechnology-building
const eaves = 13.9,
  copper = 'metal:#9e5947',
  gold = 'metal:#c39869'
const detail: BuildingDetail = {
  id: 'w429862379',
  name: 'Department of Chemical Engineering & Biotechnology',
  aliases: ['Department of Chemical Engineering and Biotechnology', 'CEB'],
  view: [-2198, -560, -2185, -570, 7.4],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(k, site, eaves, copper, (face, i) => {
      const { w } = face
      if (i >= 18 || i < 5) {
        panel(k, 0, 6.97, 0.018, w, 13.8, graphite)
        for (const y of [4.2, 8.56, 12.95]) {
          k.box(0, y, 0.145, w + 0.13, 0.27, 0.54, gold)
          if (y === 4.2 && (i === 19 || i === 20)) band(k, i === 19 ? -0.41 : 0.41, 2.19, w - 0.912, 3.51, 3)
          else if (w > 1.3) band(k, 0, y - 2.01, w - 0.092, 3.51, Math.max(1, Math.round(w / 1.48)))
        }
        if (i === 20) {
          // The steps w603618789 meet W111-A at the join of two chords
          // (OSM n4290628491, 26 Dec 2026). Bisect the 0.44 rad turn.
          const u = -w / 2
          k.at(u, threshold(k, site, face, u), 0, -0.22, () => {
            k.box(0, 1.94, -0.081, 1.664, 3.958, 0.34, graphite)
            panel(k, 0, 1.214, 0.106, 1.04, 2.329, 'glass:#30464e')
            panel(k, 0, 3.182, 0.104, 1.536, 1.299, panes)
            for (const s of [-1, 1]) {
              k.box(s * 0.554, 1.217, 0.141, 0.068, 2.46, 0.124, silver)
              panel(k, s * 0.69, 1.214, 0.114, 0.154, 2.334, panes)
            }
            k.box(0.381, 1.093, 0.176, 0.036, 0.56, 0.126, silver)
            k.box(0, 2.429, 0.151, 1.67, 0.159, 0.164, silver)
            k.box(0, 2.786, 0.47, 3.97, 0.233, 1.87, graphite)
            k.sign(
              0,
              2.786,
              1.418,
              3.901,
              0.215,
              'Department of Chemical Engineering and Biotechnology',
              '#303b41',
              '#f1eee1'
            )
          })
        }
        const n = Math.ceil(w / 0.93)
        for (let j = 0; j < n; j++) {
          const u = w * ((j + 0.5) / n - 0.5)
          k.box(u, 8.44, 0.26, 0.113, 8.6, 0.41, (i + j) % 3 === 0 ? 'metal:#ac7452' : gold)
        }
        k.box(0, 13.49, 0.09, w + 0.09, 0.57, 0.42, graphite)
      } else if (w > 5) {
        const n = Math.max(1, Math.round(w / 5))
        for (let j = 0; j < n; j++) {
          const u = w * ((j + 0.5) / n - 0.5)
          if (i === 9 && j % 3 === 1) louvres(k, u, 2.11, w / n - 0.73, 3.22, 14)
          else band(k, u, 2.14, w / n - 0.66, 2.81, 3)
          for (const y of [6.52, 10.9]) band(k, u, y, w / n - 0.87, 2.74, 3)
          for (const s of [-1, 1])
            k.box(u + s * ((w / n) * 0.46), 7.14, 0.12, 0.156, 13.27, 0.313, 'metal:#b46e52')
        }
        if (i === 8) {
          k.box(0, 16.03, -23, w - 1.18, 4.36, 43.1, copper)
          k.box(0, 18.27, -23, w - 1.04, 0.14, 43.25, graphite)
          k.at(0, 0, -1.45, 0, () => louvres(k, 0, 15.88, 34.8, 2.36, 12, 'metal:#73483f'))
          for (let j = -13; j <= 13; j++) k.box(j * 1.82, 16.01, -1.399, 0.135, 4.17, 0.26, 'metal:#bc7960')
        }
      }
    })
    return true
  },
}
export default detail
