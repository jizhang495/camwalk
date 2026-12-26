import type { Kit } from '../kit'
import { band, envelope, graphite, louvres } from '../regional/babbageParts'
import { threshold } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { labEntrance, labServiceDoor } from '../regional/westLabEntries'
import type { BuildingDetail } from './types'

// The 2013 department account shows grain boundaries picked out in relief.
// Step the diagonal joints by courses, with a projecting header beside a
// dark recess. The actual pattern and the number of grains are estimates.
// https://www.msm.cam.ac.uk/wp-content/uploads/sites/11/2026/11/Material_Eyes_Issue25_Autumn2013.pdf#page=2
// https://marksmulian.co.uk/pdf11/bpcambridge.pdf#page=7
// https://www.msm.cam.ac.uk/about-us/department/
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-materials-science-and-metallurgy
function grains(k: Kit, w: number) {
  const pitch = (w - 0.6) / 5
  for (let j = 0; j < 5; j++) {
    for (let row = 0; row < 43; row++) {
      const v = row / 42
      const x = (j - 2) * pitch + Math.round((Math.abs(v - 0.48) - 0.24) * pitch * 2) * 0.224 * (j % 2 ? 1 : -1)
      const y = 0.6 + row * 0.3
      panel(k, x, y, 0.022, 0.45, 0.294, 'brick:#894937')
      panel(k, x + 0.338, y, 0.048, 0.22, 0.291, 'brick:#d0906b')
    }
  }
}

const eaves = 16
const detail: BuildingDetail = {
  id: 'w269589749',
  name: 'Department of Materials Science and Metallurgy',
  view: [-2190.3, -615.5, -2203, -603, 7.6],
  eaves,
  roofRise: 0,
  mass(k, site) {
    envelope(k, site, eaves, 'brick:#bc795d', (face, i) => {
      const { w } = face
      if (i === 0 || i === 9) {
        grains(k, w)
        band(k, 0, 14.33, w - 1.6, 1.7, Math.round(w / 1.55))
      } else if (w > 6) {
        const n = i === 10 ? 17 : Math.round(w / 5.5)
        for (let j = 0; j < n; j++) {
          const span = w / n,
            x = span * (j + 0.5) - w / 2
          if (i === 10 || i === 6) {
            if (i === 6 || j < 13 || j > 14) band(k, x, 2.09, span - 0.56, 3.25, 3)
          } else if (j % 3 === 1) louvres(k, x, 2.2, span - 1.18, 2.15, 10, 'metal:#855444')
          for (const y of [6.38, 10.17, 13.94]) {
            if ((i === 11 || i === 1) && j % 4 === 0) continue
            band(k, x, y, span * 0.692, 2.44, 3)
          }
          k.box(x + span * 0.45, 9.92, 0.118, 0.278, 11.8, 0.355, 'brick:#a5624e')
        }
        if (i === 7) {
          // Private W107-B (n2747726332), distinct from the main doors.
          const u = -1.39
          k.at(u, threshold(k, site, face, u), 0, 0, () => labServiceDoor(k))
        }
        if (i === 10) {
          // W107-A (OSM n2747726357, 26 Dec 2026) falls between bays
          // 13 and 14 from the east. Keep the sheltered entrance unsigned.
          const entry = 30.46
          k.at(entry, threshold(k, site, face, entry), 0, 0, () => labEntrance(k, 'sliding'))
          for (const s of [-1, 1]) {
            const edge = w * ((14 + s) / n - 0.5) - s * 0.28
            const jamb = entry + s * 2.56
            band(k, (edge + jamb) / 2, 2.09, Math.abs(edge - jamb), 3.25, 2)
          }
          k.box(entry, 4, 1.08, 16.53, 0.27, 2.33, graphite)
          k.box(0, 18.66, -14.6, 77.8, 5.36, 15.82, 'metal:#797977')
          for (let j = -9; j <= 9; j++) k.box(j * 4.03, 21.39, -14.6, 3.9, 0.11, 11.73, 'glass:#44505e')
          k.at(0, 0, -6.691, 0, () => louvres(k, 0, 18.51, 75.53, 4.37, 19))
        }
      }
    })
    return true
  },
}
export default detail
