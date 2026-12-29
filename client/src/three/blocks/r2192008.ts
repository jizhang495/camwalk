import { ShapeUtils, Vector2 } from 'three'
import { band, graphite, lobby, panes, silver } from '../regional/babbageParts'
import { pondElevation } from '../regional/ifmTerrace'
import { threshold, walls, type P3 } from '../regional/placeParts'
import { panel } from '../regional/westCambridgeLabs'
import { labServiceDoor } from '../regional/westLabEntries'
import type { BuildingDetail, Elevation } from './types'

// Arup, 2009. On the south side of Charles Babbage Road the 52.8 m face
// looks north, with the open courtyard set behind this range. Sika's
// January 2012 cover shows the dark exterior and orange glazed panels.
// https://www.cambridge2000.com/cambridge2000/html/2009/P40718095.html
// https://www.eng.cam.ac.uk/uploads/pages/files/issue-8engnl.pdf#page=13
// https://pol.sika.com/dms/getdocument.get/67d83c66-c1a3-3480-873e-1538ef6f9d8f/SaW_Institute%20of%20Manufacture_Uniwersytet%20Cambridge.pdf#page=2
const eaves = 7.7
const detail: BuildingDetail = {
  id: 'r2192008',
  name: 'Alan Reece Building',
  aliases: ['Institute for Manufacturing', 'IfM'],
  view: [-2074.5, -657.31, -2059, -637, 4.9],
  eaves,
  roofRise: 0,
  mass(k, site) {
    // Keep the hole through the roof, but leave edge 3 open for the terrace.
    const rings = [site.points, ...(site.holes ?? [])]
    const [outside, ...inside] = rings.map((ring) => ring.map((p) => new Vector2(...p)))
    const roof = rings.flat().map(([x, z]): P3 => [x, eaves, z])
    for (const [a, b, c] of ShapeUtils.triangulateShape(outside, inside))
      k.tri(roof[a], roof[c], roof[b], 'metal:#898f91')

    const elevation = (face: Elevation, base: number, i: number, court: boolean) => {
      const { w } = face
      k.box(0, eaves, 0, w + 0.022, 0.13, 0.22, graphite)
      if (!court && i === 3) return pondElevation(k, site, face, base)
      k.box(0, (eaves + base) / 2, -0.07, w + 0.012, eaves - base, 0.14, 'plaster:#dcd6c7')
      k.box(0, (0.22 + base) / 2, 0.012, w, 0.22 - base, 0.045, 'stone:#868788')
      const frontage = !court && i === 1
      const count = frontage ? 11 : Math.round(w / 4.2)
      panel(k, 0, 5.79, 0.021, w, 3.66, court ? '#b99069' : '#644535')
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5),
          span = w / count
        // The private step heads and footway w164365675 meet the two
        // faces of the reception range. Centre the closed glazing between
        // the lines on each side. There is no open passage through IfM.
        if (frontage && j === 5) {
          lobby(k, site, face, 0.35)
          const floor = threshold(k, site, face, 0.35)
          for (const s of [-1, 1]) panel(k, 0.35 + s * 1.928, floor + 1.42, 0.094, 0.389, 2.782, panes)
        } else if (court && i === 0 && (j === 1 || j === 2)) {
          const entry = -1.61,
            s = j === 1 ? -1 : 1
          const edge = x + s * (span / 2 - 0.235)
          const jamb = entry + s * 1.81
          band(k, (edge + jamb) / 2, 1.89, Math.abs(edge - jamb), 2.57, 2)
          if (j === 1) lobby(k, site, face, entry)
        } else if (!court && i === 2 && j === 13) {
          // W074-B at OSM n1762160378, checked 26 Dec 2026.
          const u = 23.28
          k.at(u, threshold(k, site, face, u), 0, 0, () => labServiceDoor(k))
        } else band(k, x, 1.89, span - 0.47, 2.57, 3)
        band(k, x, 5.73, span * 0.65, 2.14, 2)
        k.box(x, 6.87, 0.28, span * 0.74, 0.1, 0.69, graphite)
        for (const s of [-1, 1]) panel(k, x + s * span * 0.42, 5.79, 0.035, 0.09, 3.65, '#805331')
        if (!court) panel(k, x + span * 0.41, 5.73, 0.051, span * 0.13, 2.11, 'glass:#d2853d')
      }
      k.box(0, 3.89, 0.1, w, 0.19, 0.42, graphite)
      if (frontage) {
        k.box(0, 3.47, 0.88, 13.9, 0.173, 1.96, silver)
        for (const s of [-1, 1]) k.box(s * 6.9, 1.79, 0.125, 0.14, 3.54, 0.27, graphite)
      }
    }
    for (const ring of rings)
      walls(k, site, eaves, (face, base, i) => elevation(face, base, i, ring !== site.points), ring)
    return true
  },
}
export default detail
