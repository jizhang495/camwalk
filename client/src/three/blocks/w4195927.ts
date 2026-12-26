import type { BuildingDetail } from './types'
import { near } from './regionalDetails'
import { rigid } from '../kit'
import { stripLights } from '../regional/engineeringGlazing'
import { labEntrance } from '../regional/westLabEntries'
import { panel } from '../regional/westCambridgeLabs'

// Former CAPE building. The low office arc fronts the service bend, with the
// clean room and its plant behind the atrium. The 2006 contractor account
// distinguishes the two ranges. The EA return is dominated by the taller one.
// https://cleanroomtechnology.com/university-challenge-51401
// https://www.cam.ac.uk/news/opening-for-the-latest-west-cambridge-building
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/electrical-engineering-cape
const aluminium = 'metal:#cad0cc'
const ash = 'metal:#737c80'
const model: BuildingDetail = {
  id: 'w4195927',
  name: 'Electrical Engineering Division Building',
  view: [-1698.4, -726.8, -1682.05, -709.9, 4.3],
  wall: 'metal:#a1a5a2',
  roof: 'metal:#747a79',
  roofRise: 0,
  eaves: 8.75,
  facade(k, { a, w, h }) {
    // W048-A (OSM n1738329977, 26 Dec 2026) sits halfway along the
    // 5.6 m west-facing return. AccessAble records no canopy here.
    const porch = near(a, -1670.2, -712.7)
    const bowed = porch || near(a, -1671.7, -707.3) || near(a, -1692.4, -712.5) || (a[1] > -704 && a[0] < -1635)
    k.box(0, h - 0.07, 0.128, w + 0.05, 0.18, 0.3, aluminium)
    if (bowed) {
      // Carry the floor bands around each chord of the southern bow.
      const n = Math.round(w / 1.47)
      panel(k, 0, 4.31, 0.022, w - 0.055, 8.43, 'glass:#53737e')
      for (const y of [0.32, 3.85, 4.3, 7.94]) {
        if (porch && y < 1) continue
        k.box(0, y, 0.081, w + 0.065, 0.33, 0.17, ash)
      }
      for (let i = 0; i <= n; i++) {
        const x = w * (i / n - 0.5)
        const bottom = porch && Math.abs(x) < 2.55 ? 3.4 : 0.12
        k.box(x, (h + bottom) / 2, 0.082, 0.083, h - bottom, 0.17, aluminium)
        if (i < n) k.box(x + w / (2 * n), 6.27, 0.282, 0.075, 3.21, 0.55, aluminium)
      }
      if (porch) {
        // The forecourt lies 0.16 m above the building's median floor.
        rigid(k, k.scope === 'district' ? k.ground(0, 0.3) : 0, () => labEntrance(k, 'swing'))
        k.box(0, 3.462, 0.082, 4.207, 0.35, 0.196, aluminium)
        k.sign(0, 3.462, 0.191, 4.14, 0.297, 'Electrical Engineering', '#303f44', '#f5f4ed')
      }
    } else if (w > 4) {
      for (const base of [1.12, 5.47]) stripLights(k, w, base, 2.1, 1.86, ash, 'glass:#576c76')
    }
    return true
  },
  extra(k) {
    // Axes of the northern bar follow the 54 m edge from vertex 24 to 25.
    k.at(-1641.13, 8.75, -735.45, -0.259, () => {
      k.box(0, 1.82, 0, 53.96, 3.66, 15.42, ash)
      for (const s of [-1, 1]) {
        k.at(0, 0, 7.71 * s, s < 0 ? Math.PI : 0, () => {
          stripLights(k, 53.9, 1.08, 1.42, 1.87, aluminium, 'glass:#64777a')
          k.box(0, 3.58, 0.09, 54.2, 0.18, 0.25, aluminium)
        })
      }
      k.box(-1, 5.43, 0, 44.5, 3.66, 11.9, 'metal:#858f92')
      for (let i = 0; i < 11; i++) k.box(-1, 3.94 + i * 0.286, 0, 44.72, 0.09, 12.05, 'metal:#60696a')
      k.box(-1, 7.27, 0, 44.9, 0.16, 12.23, aluminium)
    })
    // Set the smaller plant housings back from the curved office windows.
    k.at(-1648, 8.75, -706, -0.259, () => {
      for (let i = -1; i <= 1; i++) {
        k.box(i * 8, 0.95, 0, 7.1, 1.92, 5.5, ash)
        k.box(i * 8, 1.94, 0, 7.3, 0.11, 5.69, aluminium)
      }
    })
  },
}
export default model
